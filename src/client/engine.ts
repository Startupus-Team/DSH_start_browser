/**
 * Startapus Browser engine.
 *
 * Owns everything that must outlive a React component: one `<webview>` guest per
 * Startapus tab (in its own fixed container), the desktop lease, and the single
 * long-poll channel the agent talks to. Panels are thin views that only report
 * their rectangle and render chrome, so switching/closing/unmounting a tab can
 * never kill the channel or another tab's page.
 *
 * @module startapus-browser/client/engine
 */

import type { ElementPick } from './element-refs.ts'
import { actScript, colorSchemeScript, coverageScript, evidenceScript, inspectScript, measureScript, networkScript, pageScanScript, pageTextScript, waitScript, jsScript, netHookScript, captureRectScript } from './verify-scripts'
import { CANCEL_PICK } from './picker-source'
import { captureKey, cropRect as clampCropRect, diffPixels, normalizeAddress, jsTimeoutMs, normalizeWait, pickSessionToEvict, rememberedScheme, verifyNeedsReload, verifySettleMs } from './rules'
import { focusStartapusTab, openStartapusTab } from './tabs'
import { setTabTitle } from './tab-titles'
import { INSTANCE_ID, lastHostRev, note, poll, probe, report, setReportMeta, setTab } from './transport'

/** A webview element plus the Electron methods we call. */
export interface GuestElement extends HTMLElement {
  loadURL?: (url: string) => void
  getURL?: () => string
  getTitle?: () => string
  reload?: () => void
  goBack?: () => void
  goForward?: () => void
  canGoBack?: () => boolean
  canGoForward?: () => boolean
  setZoomFactor?: (factor: number) => void
  getZoomFactor?: () => number
  capturePage?: (rect?: { x: number; y: number; width: number; height: number }) => Promise<{
    toDataURL?: () => string
    getSize?: () => { width: number; height: number }
  }>
  executeJavaScript?: (code: string, userGesture?: boolean) => Promise<unknown>
}

interface DesktopBridge {
  acquire: (workspace: string) => Promise<{ lease: string; partition: string }>
  release: (lease: string) => Promise<void>
}

interface Session {
  tabId: string
  container: HTMLDivElement
  guest: GuestElement | null
  lease: string | null
  url: string
  title: string
  scrollY: number
  lastActiveAt: number
  host: HTMLElement | null
  ready: boolean
  /** Navigation requested before `dom-ready`; applied once the guest is ready. */
  pendingUrl: string
  /** Recovery bookkeeping: a crash loop must stop, not spin. */
  recoveryAttempts: number
  lastRecoveryAt: number
  /** The first navigation already happened; later dom-ready events must not repeat it. */
  navigated: boolean
  /** Emulated colour scheme, re-applied after every document load. */
  colorScheme: 'dark' | 'light' | null
  /** The container is not laid out: the kernel may detach the guest, so a
   *  re-attached guest can come back as about:blank (black screen). */
  hidden: boolean
  /** Page zoom factor of this tab (1 = 100%); the toolbar shows it. */
  zoom: number
  /** Чья это сессия: агентская партиция или общая с человеком. */
  profile: 'agent' | 'human'
  /** Партиция ядра, выданная под эту вкладку (для диагностики). */
  partition: string
}

export interface EngineState {
  stage: string
  control: 'agent' | 'human' | null
  agentActive: boolean
  status: string
  activeTab: string | null
  tabs: number
  url: string
  hasGuest: boolean
  counters: { acquires: number; releases: number; attachFailures: number; recoveries: number; panics: number; navigations: number; loadErrors: number; crashes: number }
  panels: number
  /** Last main-frame load failure, so the pane can offer a retry instead of a dead error page. */
  lastLoadError: { code: number; description: string; url: string; at: number } | null
  /** Current page zoom of the active tab, 1 = 100%. */
  zoom: number
  /** Вкладки с их профилем и партицией (для диагностики изоляции). */
  profiles: Array<{ tabId: string; profile: 'agent' | 'human'; partition: string }>
}

// Injected by build.mjs; guarded so standalone tests of this module still load.
const CLIENT_REV = typeof __BUILD_REV__ === 'string' ? __BUILD_REV__ : 'dev'

const WORKSPACE_KEY = 'startapus-browser'
/**
 * Отдельный workspace для вкладок, открытых агентом: ядро выдаёт свою партицию
 * на каждый workspace, поэтому cookie и localStorage агента не смешиваются
 * с сессией человека. Ядро при этом не меняем.
 */
const AGENT_WORKSPACE_KEY = `${WORKSPACE_KEY}:agent`
/** Очередь адресов, которые агент попросил открыть: по ним и помечаем вкладку. */
const pendingAgentUrls: Array<{ url: string; at: number }> = []
/** Сколько вкладок агент попросил открыть (запасной признак, если адрес пуст). */
let pendingAgentProfiles = 0
const AGENT_TABS_KEY = 'startapus-agent-tabs'

function agentTabs(): Record<string, true> {
  try {
    const raw = window.sessionStorage.getItem(AGENT_TABS_KEY)
    return raw === null ? {} : (JSON.parse(raw) as Record<string, true>)
  } catch {
    return {}
  }
}

function rememberAgentTab(tabId: string): void {
  try {
    const map = agentTabs()
    map[tabId] = true
    window.sessionStorage.setItem(AGENT_TABS_KEY, JSON.stringify(map))
  } catch {
    // sessionStorage может быть недоступен — тогда профиль живёт до перезагрузки панели
  }
}
/** Guests are expensive: keep the pool small and drop idle pages. */
const MAX_SESSIONS = 6
const SESSION_IDLE_MS = 15 * 60 * 1000
const START_URL = 'https://startapus.com'

const sessions = new Map<string, Session>()
/** In-flight creations, so a re-render cannot acquire several leases. */
const pending = new Map<string, Promise<Session | null>>()
const consoleRing: Array<{ level: number; message: string }> = []
const counters = { acquires: 0, releases: 0, attachFailures: 0, recoveries: 0, panics: 0, navigations: 0, loadErrors: 0, crashes: 0 }
/** Last navigation failure as the guest reported it. */
let lastLoadError: { code: number; description: string; url: string; at: number } | null = null

let evidence: ElementPick | null = null
let crop: { bytes: number; width: number; height: number; base64?: string } | null = null
let area: unknown = null
let status = 'подготовка guest…'
let stage = 'ready'
let activeTabId: string | null = null
let loopStarted = false
/** Stops the live poll loop; the plugin's effect owns it, so HMR cannot leave a ghost. */
let stopEngine: () => void = () => undefined
let ticking = false
let misses = 0
let base: string | null = null
/** Who currently drives the page: the agent, or the human (via the pane button). */
let controlHolder: 'agent' | 'human' | null = null
/** While now < this, the agent has been acting recently — show the banner. */
let agentActiveUntil = 0
const AGENT_ACTIVE_MS = 10000
let closeRequested: () => boolean = () => false
/** Per-tab "close the kernel tab" callbacks, registered by each mounted panel. */
const tabClosers = new Map<string, () => boolean>()

/** A panel offers the kernel's closeTab for its own tab; `ui_close_tab` uses it so the strip entry disappears too. */
export function setTabCloser(tabKey: string, closer: () => boolean): () => void {
  tabClosers.set(tabKey, closer)
  // Remove only our own entry: a remounted pane registers its closer before the old one cleans up.
  return () => {
    if (tabClosers.get(tabKey) === closer) tabClosers.delete(tabKey)
  }
}
let pickRequested: () => void = () => undefined
/** Opening a tab through the pane's own bound actions (falls back to the controller). */
let openTabRequested: ((url: string) => boolean) | null = null
/** Front a tab through the pane's bound actions. */
let focusTabRequested: ((tabId: string) => boolean) | null = null
/** DOM fallback: click our guide card (the kernel then opens the tab properly). */
let guideCardFallback: (() => boolean) | null = null
/** DOM fallback: click our tab in the kernel tab strip to activate its pane. */
let activateTabFallback: (() => boolean) | null = null
/** Last address-bar attempt, reported so a silent failure becomes visible. */
/** Test hook: wait for a ready guest the way commands do. */
export const awaitReadyForTest = readyView

/** What the shortcuts catalog actually accepted (reported for diagnosis). */
let shortcutState: { id: string; keys: string; ok: boolean; error: string } | null = null
let lastNavAttempt: { url: string; ok: boolean; reason: string; hasGuest: boolean; hasLoadURL: boolean; at: number } | null = null
const listeners = new Set<() => void>()
/** Panes currently mounted, by tab key (double mounts do not inflate the count). */
const mountedPaneKeys = new Set<string>()
/** Recent guest losses per tab; survives session replacement (a storm resets sessions). */
const recoveryLedger = new Map<string, number[]>()
/** Tabs whose guest creation waits for the pane to become visible. */
const deferredCreate = new Map<string, { url: string; host: HTMLElement | null }>()

/** Is the pane actually laid out (the kernel only attaches guests to visible panes)? */
function hostVisible(host: HTMLElement | null): boolean {
  if (host === null || !host.isConnected) return false
  if (typeof host.getBoundingClientRect !== 'function') return true
  // A visible panel can still live inside a collapsed (0x0) tab body: the kernel
  // only attaches guests to panes that are actually on screen, so walk the chain.
  let node: HTMLElement | null = host
  for (let depth = 0; node !== null && depth < 12; depth += 1) {
    if (typeof node.getBoundingClientRect !== 'function') return true
    const style = typeof window.getComputedStyle === 'function' ? window.getComputedStyle(node) : null
    if (style !== null && (style.display === 'none' || style.visibility === 'hidden')) return false
    // `display: contents` has no box of its own, so a 0x0 rect is expected there
    // and must not be read as "the pane is collapsed".
    const transparent = style !== null && style.display === 'contents'
    const rect = node.getBoundingClientRect()
    if (rect === undefined) return true
    if (!transparent && (rect.width <= 1 || rect.height <= 1)) return false
    node = (node.parentElement ?? null) as HTMLElement | null
  }
  return true
}

/** Tabs with a rebuild in flight: two panels must not rebuild the same tab. */
const recovering = new Set<string>()

/** How many times a pane was mounted — a remount is what reloads a page. */
let panelMounts = 0

/** Read the browser bridge exposed by the DSH desktop preload. */
function browserBridge(): DesktopBridge | undefined {
  const desktop = (window as unknown as { dshDesktop?: { browser?: DesktopBridge } }).dshDesktop
  return desktop?.browser
}

/** Current engine snapshot for views. */
/** Register a mounted pane (called by the view on mount/unmount). */
export function notePanelMounted(tabKey: string): void {
  if (!mountedPaneKeys.has(tabKey)) panelMounts += 1
  mountedPaneKeys.add(tabKey)
  notify()
}

/** Unregister a mounted pane. */
export function notePanelUnmounted(tabKey: string): void {
  mountedPaneKeys.delete(tabKey)
  notify()
}

/** Panes currently mounted. */
export function panelsMounted(): number {
  return mountedPaneKeys.size
}

export function engineState(): EngineState {
  return {
    stage,
    control: controlHolder,
    agentActive: Date.now() < agentActiveUntil,
    status,
    activeTab: activeTabId,
    tabs: sessions.size,
    url: activeTabId === null ? '' : (sessions.get(activeTabId)?.url ?? ''),
    hasGuest: activeGuest() !== null,
    counters: { ...counters },
    lastLoadError: lastLoadError === null ? null : { ...lastLoadError },
    zoom: activeTabId === null ? 1 : (sessions.get(activeTabId)?.zoom ?? 1),
    panes: [...paneState.entries()].map(([tabId, state]) => ({ tabId, url: state.url, visible: state.visible })),
    profiles: [...sessions.values()].map((session) => ({
      tabId: session.tabId,
      profile: session.profile,
      partition: session.partition,
    })),
  }
}

/** Subscribe to engine changes (status, url, stage). */
export function subscribeEngine(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function notify(): void {
  try {
    const attached = [...sessions.values()].some((session) => session.ready && session.guest !== null && session.container.isConnected)
    const visible = [...paneState.values()].some((state) => state.visible)
    setReportMeta({ attached, visible, instanceId: INSTANCE_ID, panels: mountedPaneKeys.size })
  } catch {
    // meta is diagnostics only
  }
  for (const listener of listeners) {
    try {
      listener()
    } catch {
      // a view must not break the engine
    }
  }
}

/** Update the human-readable status line. */
/** Remember the outcome of the shortcut registration. */
export function noteShortcutState(state: { id: string; keys: string; ok: boolean; error: string }): void {
  shortcutState = state
  notify()
}

/**
 * Shortcut text for the guide card description.
 * Empty when the kernel owns the hint (catalog row registered) — otherwise the
 * card still tells the user the working combination.
 */
export function shortcutHint(): string {
  return shortcutState?.ok === true ? '' : '⌘T'
}

export function setStatus(next: string): void {
  status = next
  notify()
}

/**
 * Navigate one session from the pane's address bar.
 * Never silent: the outcome (and why) is stored for `health.lastNavAttempt`.
 */
/** `fromPerson`: typed in the address bar, so localhost and LAN addresses are allowed (the agent's path blocks them). */
export function openInSession(tabId: string, rawUrl: string, fromPerson = false): { ok: boolean; reason: string; url: string } {
  const normalized = normalizeAddress(rawUrl, { allowPrivate: fromPerson })
  if (!normalized.ok) {
    lastNavAttempt = { url: rawUrl, ok: false, reason: normalized.reason, hasGuest: false, hasLoadURL: false, at: Date.now() }
    notify()
    return { ok: false, reason: normalized.reason, url: rawUrl }
  }
  const session = sessions.get(tabId)
  void note('address:nav', { tabId, host: hostOf(normalized.url), hasSession: session !== undefined, ready: session?.ready === true, hasGuest: session?.guest != null })
  // Address bar is tab-scoped: falling back to another tab's guest navigated the
  // wrong page and then claimed "гость этой вкладки не создан" for this one.
  const guest = session?.guest ?? null
  if (session !== undefined && !session.ready) {
    // Calling loadURL before `dom-ready` throws inside Electron; remember it instead.
    session.pendingUrl = normalized.url
    lastNavAttempt = { url: normalized.url, ok: true, reason: 'отложено до dom-ready', hasGuest: true, hasLoadURL: true, at: Date.now() }
    setStatus(`открою ${normalized.url} после готовности гостя`)
    notify()
    return { ok: true, reason: '', url: normalized.url }
  }
  const hasLoadURL = typeof guest?.loadURL === 'function'
  if (guest === null || guest === undefined || !hasLoadURL) {
    // The guest is not there yet: record the target and let reconciliation build it.
    requestedUrl.set(tabId, normalized.url)
    const state = paneState.get(tabId)
    if (state !== undefined) paneState.set(tabId, { ...state, url: normalized.url })
    lastNavAttempt = { url: normalized.url, ok: true, reason: 'гость будет создан и откроет адрес', hasGuest: false, hasLoadURL: false, at: Date.now() }
    notify()
    setStatus(`создам гостя вкладки и открою ${normalized.url}`)
    scheduleReconcile()
    return { ok: true, reason: '', url: normalized.url }
  }
  if (false) {
    const reason = ''
    lastNavAttempt = { url: normalized.url, ok: false, reason, hasGuest: true, hasLoadURL, at: Date.now() }
    notify()
    setStatus(`навигация не удалась: ${reason}`)
    return { ok: false, reason, url: normalized.url }
  }
  try {
    counters.navigations += 1
    guest.loadURL(normalized.url)
    lastNavAttempt = { url: normalized.url, ok: true, reason: '', hasGuest: true, hasLoadURL: true, at: Date.now() }
    setStatus(`открываю ${normalized.url}`)
    notify()
    return { ok: true, reason: '', url: normalized.url }
  } catch (error) {
    const reason = String(error instanceof Error ? error.message : error)
    lastNavAttempt = { url: normalized.url, ok: false, reason, hasGuest: true, hasLoadURL: true, at: Date.now() }
    setStatus(`навигация не удалась: ${reason}`)
    notify()
    return { ok: false, reason, url: normalized.url }
  }
}

/** Open one more Startapus tab: bound actions first, controller as fallback. */
export function requestOpenTab(url = ''): { ok: boolean; via: 'pane' | 'controller' | 'guide'; error: string } {
  if (openTabRequested !== null && openTabRequested(url)) return { ok: true, via: 'pane', error: '' }
  const fallback = openStartapusTab('startapus-browser', url === '' ? {} : { url })
  if (!fallback.opened) return { ok: false, via: 'controller', error: fallback.error }
  // The controller can create a tab nobody activates when no pane exists yet;
  // clicking our guide card goes through the kernel's own gesture path.
  if (mountedPaneKeys.size === 0 && guideCardFallback !== null && guideCardFallback()) {
    return { ok: true, via: 'guide', error: '' }
  }
  return { ok: true, via: 'controller', error: '' }
}

/** Install the DOM fallback used when no pane exists yet. */
export function setGuideFallback(run: () => boolean): void {
  guideCardFallback = run
}

/** Install the DOM fallback that activates an already mounted Startapus tab. */
export function setActivateFallback(run: () => boolean): void {
  activateTabFallback = run
}

/** What each pane wants, as reported by the panel: url, host and visibility. */
interface PaneState {
  url: string
  host: HTMLElement | null
  visible: boolean
}
const paneState = new Map<string, PaneState>()
/** Last real address of a tab, survives pane remounts and client reloads. */
const LAST_URL_PREFIX = 'startapus-browser:last-url:'
function rememberedUrl(tabId: string): string {
  try {
    return window.sessionStorage.getItem(LAST_URL_PREFIX + tabId) ?? ''
  } catch {
    return ''
  }
}
function rememberUrl(tabId: string, url: string): void {
  if (url === '' || url.startsWith('about:')) return
  try {
    window.sessionStorage.setItem(LAST_URL_PREFIX + tabId, url)
  } catch {
    // storage unavailable: memory of paneState still works for this client
  }
}
/** Address the pane actually shows: what the tab last loaded, if anything. */
export function rememberedUrlFor(tabId: string): string {
  return rememberedUrl(tabId)
}

/** Tabs whose renderer died: held until the human asks to restore them. */
const crashedTabs = new Map<string, { url: string; reason: string; at: number }>()

/** Address typed before the guest existed: it wins over the pane's default URL. */
const requestedUrl = new Map<string, string>()
let reconciling = false
let reconcileTimer: number | null = null

/** The panel tells the engine what its pane currently is. */
export function setPaneState(tabId: string, state: Partial<PaneState>): void {
  const remembered = rememberedUrl(tabId)
  const previous = paneState.get(tabId) ?? { url: remembered !== '' ? remembered : START_URL, host: null, visible: false }
  paneState.set(tabId, {
    url: state.url ?? previous.url,
    host: state.host ?? previous.host,
    visible: state.visible ?? previous.visible,
  })
  scheduleReconcile()
}

function scheduleReconcile(): void {
  window.setTimeout(() => {
    void reconcile()
  }, 0)
}

/**
 * Reconcile desired pane state with reality: a visible pane must have a live
 * guest, a hidden one must not acquire new guests. This replaces the old
 * one-shot "create at mount" decision that left visible panes guestless.
 */
async function reconcile(): Promise<void> {
  if (reconciling) return
  reconciling = true
  try {
    for (const [tabId, state] of [...paneState.entries()]) {
      const crashed = crashedTabs.get(tabId)
      if (crashed !== undefined) {
        // Hold the crashed tab: automatic resurrection was the flicker loop.
        continue
      }
      const session = sessions.get(tabId)
      if (!state.visible) {
        if (session !== undefined) position(session, false)
        continue
      }
      if (session !== undefined && session.guest !== null && session.container.isConnected) {
        position(session, true)
        if (activeTabId !== tabId) {
          // Fronting an existing tab must also move the engine's active pointer,
          // otherwise tools keep reporting the previously active URL.
          activeTabId = tabId
          session.lastActiveAt = Date.now()
          notify()
        }
        continue
      }
      const url = state.url === '' ? START_URL : state.url
      await showSession(tabId, url, state.host)
    }
  } finally {
    reconciling = false
  }
}

/** Human asked to restore a crashed tab: forget the crash and rebuild it. */
export function restoreCrashedTab(tabId: string): boolean {
  const crashed = crashedTabs.get(tabId)
  if (crashed === undefined) return false
  crashedTabs.delete(tabId)
  const state = paneState.get(tabId)
  paneState.set(tabId, { url: crashed.url, host: state?.host ?? null, visible: true })
  setStatus('восстанавливаю страницу после падения')
  scheduleReconcile()
  return true
}

/** Address the pane should show (typed target first, then the pane's default). */
export function desiredUrlFor(tabId: string): string | null {
  const requested = requestedUrl.get(tabId)
  if (requested !== undefined) return requested
  const remembered = rememberedUrl(tabId)
  const state = paneState.get(tabId)
  if (state === undefined) return remembered === '' ? null : remembered
  if (state.url === START_URL && remembered !== '') return remembered
  return state.url
}

/** Current zoom of one tab (1 = 100%). */
export function zoomOf(tabId: string): number {
  return sessions.get(tabId)?.zoom ?? 1
}

/** Set one tab's page zoom, clamped to the range ui_viewport accepts. */
export function setZoom(tabId: string, zoom: number): boolean {
  const session = sessions.get(tabId)
  if (session === undefined || !Number.isFinite(zoom)) return false
  const applied = Math.min(3, Math.max(0.25, zoom))
  session.zoom = applied
  try {
    session.guest?.setZoomFactor?.(applied)
  } catch {
    // guest gone: the value still applies on the next dom-ready
  }
  setStatus(`масштаб ${Math.round(applied * 100)}%`)
  notify()
  return true
}

/** Toolbar chip: reset the active tab to 100%. */
export function resetActiveZoom(): boolean {
  if (activeTabId === null) return false
  return setZoom(activeTabId, 1)
}

/** Human pressed «Повторить» after a load error: reload, or reopen the address. */
export function retryLoad(tabId: string): boolean {
  const session = sessions.get(tabId)
  const target = lastLoadError?.url ?? session?.url ?? ''
  if (session !== undefined && session.guest !== null) {
    try {
      counters.navigations += 1
      session.guest.reload?.()
      setStatus(`повторяю ${target || session.url}`)
      notify()
      return true
    } catch {
      // fall through to a fresh navigation
    }
  }
  if (target === '') return false
  const result = openInSession(tabId, target, true)
  return result.ok
}

/** Crash info for one tab (used by the panel's restore chip). */
export function crashedInfo(tabId: string): { url: string; reason: string; at: number } | null {
  return crashedTabs.get(tabId) ?? null
}

/** Cancel a running page picker: remove its overlay and park an explicit `''`. */
export async function cancelActivePick(): Promise<boolean> {
  try {
    await runInActive(CANCEL_PICK, 3000)
    return true
  } catch {
    return false
  }
}

/** Give the guest keyboard focus, so Esc reaches the page instead of the panel. */
export function focusActiveGuest(): boolean {
  const guest = activeGuest()
  const focus = (guest as { focus?: () => void } | null)?.focus
  if (typeof focus !== 'function') return false
  try {
    focus.call(guest)
    return true
  } catch {
    return false
  }
}

/** Start element picking from the panel/shortcut, not only from the agent command. */
export function requestPick(): boolean {
  try {
    pickRequested()
    return true
  } catch {
    return false
  }
}

/** Try to front one of our tabs after a deferred creation. */
export function activateOwnTab(): boolean {
  if (activateTabFallback === null) return false
  try {
    return activateTabFallback()
  } catch {
    return false
  }
}

/** The human takes the page back: agent mutations are refused from now on. */
export function takeHumanControl(): void {
  controlHolder = 'human'
  agentActiveUntil = 0
  setStatus('управление у вас: действия агента на странице приостановлены')
  notify()
}

/** The human hands the page back to the agent. */
export function releaseToAgent(): void {
  controlHolder = 'agent'
  agentActiveUntil = Date.now() + AGENT_ACTIVE_MS
  setStatus('управление у агента')
  notify()
}

/** Called when the agent performs a mutating action. */
export function noteAgentAction(): void {
  if (controlHolder === 'human') return
  controlHolder = 'agent'
  agentActiveUntil = Date.now() + AGENT_ACTIVE_MS
  notify()
}

/** Guest of the active tab, if any. */
export function activeGuest(): GuestElement | null {
  const current = activeTabId === null ? undefined : sessions.get(activeTabId)
  if (current?.guest !== undefined && current?.guest !== null) return current.guest
  // A ghost session (dead guest, no DOM) must not hide a healthy one.
  for (const session of sessions.values()) {
    if (session.guest !== null) {
      activeTabId = session.tabId
      return session.guest
    }
  }
  return null
}

/**
 * Guest addressed by a command, waiting for `dom-ready` when needed.
 * Electron throws "The WebView must be attached to the DOM and the dom-ready
 * event emitted before this method can be called" for any call before that.
 */
async function readyView(command: { args: Record<string, unknown> }, timeoutMs = 3000): Promise<GuestElement | null> {
  const tabId = String(command.args.tabId ?? '')
  const preferred = tabId !== '' ? sessions.get(tabId) : sessions.get(activeTabId ?? '')
  const deadline = Date.now() + timeoutMs
  let candidate = preferred
  for (;;) {
    if (candidate !== undefined && candidate.guest !== null && candidate.ready) return candidate.guest
    if (Date.now() >= deadline) break
    await new Promise((resolve) => setTimeout(resolve, 100))
    if (candidate === undefined || candidate.guest === null) {
      candidate = sessions.get(activeTabId ?? '') ?? candidate
    }
  }
  // Without an explicit tabId the caller means "the page that is on screen", so a
  // ready attached session is a valid answer even if the active pointer drifted.
  if (tabId === '') {
    for (const session of sessions.values()) {
      if (session.ready && session.guest !== null && session.container.isConnected) return session.guest
    }
  }
  return null
}

/** Guest addressed by a command: `args.tabId` when present, else the active one. */
function guestFor(command: { args: Record<string, unknown> }): GuestElement | null {
  const tabId = String(command.args.tabId ?? '')
  if (tabId === '') return activeGuest()
  const session = sessions.get(tabId)
  return session?.guest ?? null
}

/** Session of one tab, for the offline engine checks only. */
export function sessionForTest(tabId: string): { ready: boolean } | undefined {
  return sessions.get(tabId)
}

/** Guest of one tab. */
export function guestOf(tabId: string): GuestElement | null {
  return sessions.get(tabId)?.guest ?? null
}

/** Picker result published by the panel view. */
export function setEvidence(pick: ElementPick | null): void {
  evidence = pick
}

/** Picker/crop request hooks installed by the view. */
export function setViewHooks(hooks: {
  closeRequested?: () => boolean
  pickRequested?: () => void
  openTabRequested?: (url: string) => boolean
  focusTabRequested?: (tabId: string) => boolean
}): void {
  if (hooks.closeRequested !== undefined) closeRequested = hooks.closeRequested
  if (hooks.pickRequested !== undefined) pickRequested = hooks.pickRequested
  if (hooks.openTabRequested !== undefined) openTabRequested = hooks.openTabRequested
  if (hooks.focusTabRequested !== undefined) focusTabRequested = hooks.focusTabRequested
}

function memoryOf(session: Session | undefined): { url: string; scrollY: number; restoreScroll: boolean } {
  return {
    url: session?.url ?? '',
    scrollY: session?.scrollY ?? 0,
    restoreScroll: false,
  }
}

function memory(): { url: string; scrollY: number; restoreScroll: boolean } {
  return memoryOf(activeTabId === null ? undefined : sessions.get(activeTabId))
}

/** Revive attempts per tab: a repetitive about:blank must stop, not spin. */
const reviveLedger = new Map<string, number[]>()

/** A hidden webview can lose its document after the kernel re-attaches it:
 *  it comes back on about:blank and the pane looks black. Re-open the address. */
function reviveBlankGuest(session: Session): void {
  if (!session.ready) return
  const guest = session.guest
  if (guest === null) return
  let current = ''
  try {
    current = String(guest.getURL?.() ?? '')
  } catch {
    return
  }
  if (current !== '' && !current.startsWith('about:blank')) return
  if (session.url === '' || session.url.startsWith('about:blank')) return
  const now = Date.now()
  const recent = (reviveLedger.get(session.tabId) ?? []).filter((at) => now - at < 10000)
  if (recent.length >= 3) {
    reviveLedger.set(session.tabId, recent)
    void note('guest:revive-limit', { tabId: session.tabId, attempts: recent.length })
    setStatus('перезагрузки остановлены: похоже на цикл about:blank — нажмите «Повторить»')
    notify()
    return
  }
  recent.push(now)
  reviveLedger.set(session.tabId, recent)
  try {
    counters.navigations += 1
    guest.loadURL?.(session.url)
    void note('guest:revive', { tabId: session.tabId, host: hostOf(session.url), attempt: recent.length })
    setStatus(`восстанавливаю ${session.url}`)
    notify()
  } catch {
    // loadURL before attach: the next show/dom-ready will try again.
  }
}

/** Place one container over the panel rectangle. */
function position(session: Session, visible: boolean): void {
  const next = visible ? 'flex' : 'none'
  // Writing the same value still nudges some engines into a style pass; the
  // visibility poll runs every 700 ms, so an unconditional write can blink.
  if (session.container.style.display !== next) session.container.style.display = next
  if (!visible) session.hidden = true
  if (visible && session.hidden) {
    session.hidden = false
    // Re-attached guests sometimes have no document yet: defer so the guest can
    // finish attaching before we ask it for its URL.
    window.setTimeout(() => reviveBlankGuest(session), 120)
  }
}

/** Create the guest of one tab (lazily, on first activation). */
async function ensureSession(tabId: string, initialUrl: string, host: HTMLElement | null): Promise<Session | null> {
  const existing = sessions.get(tabId)
  if (existing !== undefined) return existing
  const inFlight = pending.get(tabId)
  if (inFlight !== undefined) return inFlight
  // Профиль: помним за вкладкой, а новую помечаем по адресу, который попросил агент.
  const known = agentTabs()[tabId] === true
  const now = Date.now()
  const matchIndex = pendingAgentUrls.findIndex((entry) => now - entry.at < 60000
    && (entry.url === '' || entry.url === initialUrl || initialUrl.startsWith(entry.url)))
  const byUrl = matchIndex >= 0

  if (byUrl) pendingAgentUrls.splice(matchIndex, 1)

  const profile: 'agent' | 'human' = known || byUrl ? 'agent' : 'human'

  if (profile === 'agent' && !known) {
    rememberAgentTab(tabId)
  } else if (profile === 'human' && pendingAgentProfiles > 0) {
    // Адрес не совпал, но команда была: не теряем отметку совсем.
    pendingAgentProfiles = Math.max(0, pendingAgentProfiles - 1)
  }
  const creation = createSession(tabId, initialUrl, host, profile).finally(() => pending.delete(tabId))
  pending.set(tabId, creation)
  return creation
}

/** Actual guest creation; `ensureSession` de-duplicates concurrent calls. */
async function createSession(tabId: string, initialUrl: string, host: HTMLElement | null, profile: 'agent' | 'human' = 'human'): Promise<Session | null> {

  // Reclaim the least recently used page before the pool grows.
  const evict = pickSessionToEvict([...sessions.values()], MAX_SESSIONS)
  if (evict !== null && closeSession(evict)) {
    setStatus(`вкладка ${evict}: страница выгружена (лимит ${MAX_SESSIONS})`)
  }

  const bridge = browserBridge()
  if (bridge === undefined) {
    setStatus('desktop bridge недоступен: гость не создан')
    return null
  }

  const container = document.createElement('div')
  // A hidden (<webview>) is laid out at zero height and does not reflow when it
  // becomes visible, which showed up as a page strip over an empty pane. Create
  // it visible and let activation hide the other sessions.
  container.style.cssText = 'display:flex;flex-direction:column;flex:1 1 auto;min-height:0;width:100%;height:100%;overflow:hidden;border:none;'
  // The guest must live inside the pane's DOM: the kernel paints the guest where
  // its element sits, so a body-level container shows up as an empty box.
  const mount = host ?? document.body
  mount.appendChild(container)

  const session: Session = {
    tabId,
    container,
    guest: null,
    lease: null,
    url: initialUrl,
    title: '',
    scrollY: 0,
    lastActiveAt: Date.now(),
    host,
    ready: false,
    pendingUrl: '',
    recoveryAttempts: 0,
    lastRecoveryAt: 0,
    navigated: false,
    colorScheme: null,
    hidden: false,
    zoom: 1,
    profile,
    partition: '',
  }
  sessions.set(tabId, session)
  notify()

  try {
    counters.acquires += 1
    setStatus('запрос резервации guest…')
    const reservation = await bridge.acquire(profile === 'agent' ? AGENT_WORKSPACE_KEY : WORKSPACE_KEY)
    void note('lease:acquire', { tabId, lease: reservation.lease.slice(0, 12), profile, partition: reservation.partition })
    session.lease = reservation.lease
    session.partition = reservation.partition
    setStatus(`резервация ok · ${profile === 'agent' ? 'агент' : 'общая'} · partition ${reservation.partition}`)
    void report(base ?? (await probe()) ?? '', {}).catch(() => undefined)

    const created = document.createElement('webview') as GuestElement
    created.dataset.sidebarBrowserFrame = 'webview'
    created.setAttribute('name', reservation.lease)
    created.setAttribute('partition', reservation.partition)
    created.setAttribute('allowpopups', '')
    created.setAttribute('src', `about:blank#${reservation.lease}`)
    created.style.cssText = 'display:flex;flex:1 1 auto;min-height:0;width:100%;height:100%;border:none;'

    // Emulated colour scheme lives in the page, so every new document needs it again.
    const installNetHook = (): void => {
      try {
        void Promise.resolve(created.executeJavaScript?.(netHookScript(), false)).catch(() => undefined)
      } catch {
        // Electron throws synchronously while the guest is not attached yet.
      }
    }
    const reapplyScheme = (): void => {
      try {
        if (session.colorScheme === null) return
        void Promise.resolve(created.executeJavaScript?.(colorSchemeScript(session.colorScheme), false)).catch(() => undefined)
      } catch {
        // Electron throws synchronously while the guest is not attached yet.
      }
    }
    created.addEventListener('did-finish-load', reapplyScheme)
    created.addEventListener('dom-ready', () => {
      session.ready = true
      // A webview can inherit the embedder's page zoom; pin the tab's own factor
      // so the page renders at 100% by default, like a real browser.
      try {
        created.setZoomFactor?.(session.zoom)
      } catch {
        // zoom is cosmetic here: the page still opens
      }
      void note('guest:dom-ready', { tabId: session.tabId, navigated: session.navigated, pending: hostOf(session.pendingUrl) })
      installNetHook()
      reapplyScheme()
      // An address typed before this guest was ready must not be lost, even if the first
      // navigation already happened (a re-attached guest).
      if (session.navigated && session.pendingUrl !== '') {
        const queued = session.pendingUrl
        session.pendingUrl = ''
        counters.navigations += 1
        created.loadURL?.(queued)
        notify()
        return
      }
      // `dom-ready` fires for every document, so navigating here unconditionally
      // makes the page reload forever. Navigate exactly once.
      if (session.navigated) {
        window.setTimeout(() => reviveBlankGuest(session), 0)
        notify()
        return
      }
      session.navigated = true
      session.recoveryAttempts = 0
      const remembered = session.url.startsWith('about:blank') ? '' : session.url
      const target = session.pendingUrl !== '' ? session.pendingUrl : (remembered === '' ? initialUrl : remembered)
      session.pendingUrl = ''
      counters.navigations += 1
      created.loadURL?.(target)
      setStatus(`guest подключён: ${target}`)
      notify()
    })
    created.addEventListener('did-navigate', () => onNavigate(session, created))
    created.addEventListener('did-navigate-in-page', () => onNavigate(session, created))
    created.addEventListener('page-title-updated', () => onTitle(session, created))
    created.addEventListener('console-message', (event: Event) => {
      // Electron versions differ: the payload may live on `detail` or directly
      // on the event. Reading only one of them produced empty messages.
      const detail = (event as CustomEvent<{ level?: number; message?: string; text?: string }>).detail
      const loose = event as unknown as { level?: number; message?: string; text?: string }
      const level = typeof loose.level === 'number' ? loose.level : (typeof detail?.level === 'number' ? detail.level : 0)
      const message = String(loose.message ?? loose.text ?? detail?.message ?? detail?.text ?? '')
      consoleRing.push({ level, message: message.slice(0, 300) })
      while (consoleRing.length > 200) consoleRing.shift()
    })
    const onLost = (kind: string) => (event: Event): void => {
      // Electron versions put `reason` either on `detail` or on the event itself.
      const detail = (event as CustomEvent<{ reason?: string; details?: string }>).detail
      const loose = event as unknown as { reason?: unknown; details?: unknown }
      const raw = loose.reason ?? loose.details ?? detail?.reason ?? detail?.details
      const reason = raw === undefined || raw === null
        ? ''
        : (typeof raw === 'string' ? raw : String((raw as { reason?: string }).reason ?? JSON.stringify(raw)))
      handleGuestLoss(session, reason === '' ? kind : `${kind}:${reason}`)
    }
    created.addEventListener('render-process-gone', onLost('render-process-gone'))
    created.addEventListener('crashed', onLost('crashed'))
    created.addEventListener('destroyed', onLost('destroyed'))

    created.addEventListener('did-fail-load', (event: Event) => {
      const detail = (event as CustomEvent<{ errorCode?: number; errorDescription?: string; validatedURL?: string; isMainFrame?: boolean }>).detail
      const code = Number(detail?.errorCode ?? 0)
      // -3: aborted by a newer navigation; 0: no error code at all (subframe or
      // cancelled load). Neither is a failure of the page the user sees.
      if (code === -3 || code === 0) return
      if (detail?.isMainFrame === false) return
      counters.loadErrors += 1
      lastLoadError = {
        code,
        description: String(detail?.errorDescription ?? ''),
        url: String(detail?.validatedURL ?? created.getURL?.() ?? ''),
        at: Date.now(),
      }
      setStatus(`ошибка загрузки ${code} ${lastLoadError.description} · ${lastLoadError.url}`)
      notify()
    })

    container.appendChild(created)
    session.guest = created
    notify()

    window.setTimeout(() => {
      if (session.ready || session.guest === null) return
      counters.attachFailures += 1
      // Keep a compact DOM trace in the status: it is readable without restarting
      // the host plugin, which is where the note log lives.
      const trace: string[] = []
      let cursor: HTMLElement | null = host
      while (cursor !== null && trace.length < 5) {
        const box = cursor.getBoundingClientRect()
        const id = cursor.id === '' ? '' : `#${cursor.id}`
        trace.push(`${cursor.tagName.toLowerCase()}${id}(${Math.round(box.width)}x${Math.round(box.height)})`)
        cursor = cursor.parentElement
      }
      setStatus(`guest не подключился: ядро отклонило attach · ${trace.join(' < ') || 'нет host'}`)
      const chain: Array<Record<string, unknown>> = []
      let node: HTMLElement | null = host
      while (node !== null && chain.length < 8) {
        chain.push({
          tag: node.tagName.toLowerCase(),
          id: node.id,
          cls: String(node.className).slice(0, 80),
          dataset: JSON.stringify(node.dataset).slice(0, 200),
          rect: (() => { const r = node.getBoundingClientRect(); return `${Math.round(r.width)}x${Math.round(r.height)}` })(),
        })
        node = node.parentElement
      }
      void note('attach:timeout', {
        tabId,
        lease: session.lease === null ? '' : session.lease.slice(0, 12),
        connected: created.isConnected,
        url: created.getURL?.() ?? '',
        chain,
      })
    }, 4000)

    return session
  } catch (error) {
    counters.attachFailures += 1
    setStatus(`acquire упал: ${String(error)}`)
    container.remove()
    sessions.delete(tabId)
    notify()
    return null
  }
}

/**
 * The guest process died (crash, OOM, killed): the lease is dead too. Forget the
 * guest and rebuild the session in place — otherwise the pane turns into a zombie
 * with `hasGuest: true` and no pixels.
 */
function handleGuestLoss(session: Session, kind: string): void {
  if (session.guest === null) return
  // A closed session is disposed on purpose: no recovery, no counter.
  if (sessions.get(session.tabId) !== session) return
  if (kind.startsWith('render-process-gone') || kind.startsWith('crashed')) {
    // The kernel closes a tab whose renderer died (`render-process-gone` handler in
    // the built-in browser does the same). Rebuilding on a dead lease is what made
    // the panel flicker in a loop; here we dispose and say so.
    counters.crashes += 1
    sessions.delete(session.tabId)
    releaseLease(session)
    try {
      session.container.remove()
    } catch {
      // already gone
    }
    crashedTabs.set(session.tabId, { url: session.url, reason: kind, at: Date.now() })
    setStatus(`рендерер упал (${kind}) — страница остановлена, нажмите «Восстановить» в панели`)
    void note('guest:crashed', { tabId: session.tabId, kind, url: session.url.slice(0, 120) })
    notify()
    return
  }
  const now = Date.now()
  if (now - session.lastRecoveryAt < 3000) return
  session.lastRecoveryAt = now
  const recent = (recoveryLedger.get(session.tabId) ?? []).filter((at) => now - at < 10000)
  if (recent.length >= 3) {
    recoveryLedger.set(session.tabId, recent)
    setStatus(`E_GUEST_LOOP: гость падает (${kind}) больше 3 раз за 10 с — остановил восстановление`)
    sessions.delete(session.tabId)
    releaseLease(session)
    try {
      session.container.remove()
    } catch {
      // already gone
    }
    notify()
    return
  }
  recent.push(now)
  recoveryLedger.set(session.tabId, recent)
  if (session.recoveryAttempts >= 3) {
    setStatus(`E_GUEST_LOOP: гость падает (${kind}) больше 3 раз — остановил восстановление, переоткройте вкладку`)
    session.guest = null
    session.ready = false
    notify()
    return
  }
  session.recoveryAttempts += 1
  counters.recoveries += 1
  session.guest = null
  session.ready = false
  session.navigated = false
  setStatus(`гость потерян (${kind}) — восстанавливаю страницу`)
  notify()
  const host = session.host
  const url = session.url.startsWith('about:blank') ? START_URL : session.url
  void note('guest:lost', {
    tabId: session.tabId,
    kind,
    attempt: session.recoveryAttempts,
    url: session.url.slice(0, 120),
    lease: session.lease === null ? '' : session.lease.slice(0, 12),
  })
  window.setTimeout(() => {
    if (sessions.get(session.tabId) !== session) return
    if (recovering.has(session.tabId)) return
    recovering.add(session.tabId)
    sessions.delete(session.tabId)
    releaseLease(session)
    try {
      session.container.remove()
    } catch {
      // already gone
    }
    void showSession(session.tabId, url, host)
      .catch(() => undefined)
      .finally(() => recovering.delete(session.tabId))
  }, 0)
}

/** Host only: enough to follow a navigation in the log without recording paths or queries. */
function hostOf(url: string): string {
  try {
    return new URL(url).host
  } catch {
    return ''
  }
}

function onNavigate(session: Session, guest: GuestElement): void {
  try {
    const url = String(guest.getURL?.() ?? session.url)
    void note('guest:navigated', { tabId: session.tabId, host: hostOf(url) })
    if (!url.startsWith('about:blank')) {
      session.url = url
      rememberUrl(session.tabId, url)
    }
    // Keep the pane's desired URL in sync with reality: otherwise a later
    // reconcile (new instance / remount) navigates back to the stale default
    // and the lab/typed page is lost.
    const pane = paneState.get(session.tabId)
    if (pane !== undefined && !url.startsWith('about:blank') && pane.url !== url) {
      paneState.set(session.tabId, { ...pane, url })
    }
    setTabTitle(session.tabId, session.title === '' ? session.url : session.title)
    notify()
  } catch {
    // destroyed guest
  }
}

function onTitle(session: Session, guest: GuestElement): void {
  try {
    const title = typeof guest.getTitle === 'function' ? guest.getTitle() : ''
    session.title = title
    setTabTitle(session.tabId, title === '' ? session.url : title)
    notify()
  } catch {
    // destroyed guest
  }
}

/** Activate one tab: its container becomes visible over `rect`. */
export async function activateSession(tabId: string, initialUrl: string, host: HTMLElement | null): Promise<void> {
  setTab(tabId)
  activeTabId = tabId
  const known = sessions.get(tabId)
  if (known !== undefined) known.lastActiveAt = Date.now()
  const session = known ?? (await ensureSession(tabId, initialUrl === '' ? START_URL : initialUrl, host))
  for (const other of sessions.values()) {
    if (other.tabId !== tabId) position(other, false)
  }
  if (session !== null) position(session, true)
  notify()
}

/** Bring one tab to the front (the kernel says this tab is visible now). */
export async function showSession(tabId: string, initialUrl: string, host: HTMLElement | null): Promise<void> {
  activeTabId = tabId
  // A second activation may arrive while the first is still acquiring the guest
  // (mount + visibility effects). Deleting "guest === null" there orphaned the
  // in-flight session: acquires grew once, but the registry stayed empty.
  const inFlight = pending.get(tabId)
  if (inFlight !== undefined) {
    const raced = await inFlight
    for (const other of sessions.values()) {
      if (other.tabId !== tabId) position(other, false)
    }
    if (raced !== null) position(raced, true)
    notify()
    return
  }
  // The kernel attaches a guest only while its pane is laid out. Creating one for a
  // hidden tab produced `attachFailures` and no `dom-ready`, so wait for the layout
  // and defer the rest until the tab is shown.
  if (host !== null) {
    let visible = hostVisible(host)
    for (let waited = 0; !visible && waited < 600; waited += 100) {
      await new Promise((resolve) => setTimeout(resolve, 100))
      visible = hostVisible(host)
    }
    if (!visible) {
      const trace: string[] = []
      let cursor: HTMLElement | null = host
      for (let depth = 0; cursor !== null && depth < 6; depth += 1) {
        const box = typeof cursor.getBoundingClientRect === 'function' ? cursor.getBoundingClientRect() : null
        const style = typeof window.getComputedStyle === 'function' ? window.getComputedStyle(cursor) : null
        trace.push(`${cursor.tagName.toLowerCase()}${cursor.id === '' ? '' : `#${cursor.id}`}(${box === null ? '?' : `${Math.round(box.width)}x${Math.round(box.height)}`},${style?.display ?? '?'})`)
        cursor = (cursor.parentElement ?? null) as HTMLElement | null
      }
      setStatus(`вкладка скрыта: страница создастся, когда её покажут · ${trace.join(' < ')}`)
      void note('pane:hidden', { tabId, trace })
      notify()
      return
    }
  }
  deferredCreate.delete(tabId)

  const known = sessions.get(tabId)
  if (known !== undefined && !known.container.isConnected) {
    // The pane DOM was replaced (plugin reload, remount): the guest inside the
    // detached container is dead, so forget the zombie session and build a new one.
    releaseLease(known)
    sessions.delete(tabId)
  }
  const targetUrl = requestedUrl.get(tabId) ?? (initialUrl === '' ? START_URL : initialUrl)
  const session = sessions.get(tabId) ?? (await ensureSession(tabId, targetUrl, host))
  requestedUrl.delete(tabId)
  for (const other of sessions.values()) {
    if (other.tabId !== tabId) position(other, false)
  }
  if (session !== null) {
    session.lastActiveAt = Date.now()
    position(session, true)
  }
  notify()
}

/** The kernel says this tab is hidden: hide its container but keep the page. */
export function hideSession(tabId: string): void {
  const session = sessions.get(tabId)
  if (session === undefined) return
  position(session, false)
  if (activeTabId === tabId) activeTabId = null
  notify()
}

/** Move the active container when the panel resizes or scrolls. */
export function setSessionRect(tabId: string, visible: boolean): void {
  const session = sessions.get(tabId)
  if (session === undefined) return
  position(session, visible && activeTabId === tabId)
}

/** The panel of this tab unmounted: release the guest, keep the checkpoint address.
 *  The built-in browser does the same; a live hidden guest was the source of the
 *  visibility heuristics and the black-screen class of bugs. */
export function suspendSession(tabId: string): void {
  const session = sessions.get(tabId)
  if (session === undefined) return
  if (session.url !== '' && !session.url.startsWith('about:')) rememberUrl(tabId, session.url)
  closeSession(tabId)
}

/** The panel of this tab unmounted: hide its container, keep the guest alive. */
export function detachSession(tabId: string): void {
  const session = sessions.get(tabId)
  if (session === undefined) return
  session.container.style.display = 'none'
  if (activeTabId === tabId) activeTabId = null
  notify()
}

/** Close one tab for real: destroy the container and release the lease. */
export function closeSession(tabId: string): boolean {
  const session = sessions.get(tabId)
  if (session === undefined) return false
  sessions.delete(tabId)
  try {
    session.container.remove()
  } catch {
    // already gone
  }
  if (activeTabId === tabId) activeTabId = null
  const bridge = browserBridge()
  releaseLease(session)
  notify()
  return true
}

/** Forget a session whose tab the kernel closed; the kernel owns its lease. */
export function disposeSession(tabId: string): boolean {
  const session = sessions.get(tabId)
  if (session === undefined) return false
  sessions.delete(tabId)
  try {
    session.container.remove()
  } catch {
    // already gone
  }
  if (activeTabId === tabId) activeTabId = null
  notify()
  return true
}

/** Drop pages nobody looked at for a while. */
function collectIdleSessions(): void {
  const now = Date.now()
  for (const session of [...sessions.values()]) {
    // Ghost sessions are handled on activation (`showSession`); a detached
    // container here may simply mean React is re-mounting the pane, so the sweep
    // only drops pages that nobody looked at for a long time.
    if (session.tabId === activeTabId) continue
    if (now - session.lastActiveAt < SESSION_IDLE_MS) continue
    closeSession(session.tabId)
  }
}

/** Release a session's lease exactly once (a leaked lease kills the next guest). */
function releaseLease(session: Session): void {
  if (session.lease === null) return
  const lease = session.lease
  session.lease = null
  counters.releases += 1
  void note('lease:release', { tabId: session.tabId, lease: lease.slice(0, 12), reason: session.ready ? 'close' : 'lost' })
  const bridge = browserBridge()
  if (bridge !== undefined) void bridge.release(lease).catch(() => undefined)
}

/** Tabs the engine knows about. */
export function listSessions(): Array<{ tabId: string; url: string; title: string; profile: string; partition: string }> {
  return [...sessions.values()].map((session) => ({
    tabId: session.tabId,
    url: session.url,
    title: session.title,
    profile: session.profile,
    partition: session.partition,
  }))
}

/** Execute code in the active guest. */
export async function runInActive(code: string, timeoutMs = 5000): Promise<unknown> {
  const guest = activeGuest()
  if (guest === null || guest.executeJavaScript === undefined) {
    throw new Error('E_NO_GUEST: гость не создан')
  }
  return withTimeout(guest.executeJavaScript(code, false), timeoutMs, 'E_TIMEOUT')
}

/** Reject when a page-side script does not answer in time. */
export function withTimeout<T>(promise: Promise<T>, ms: number, code: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    let settled = false
    // The fake timers in the offline harness fire as microtasks, so the timeout
    // callback gets one extra microtask hop and checks `settled` before rejecting;
    // a real browser timeout still rejects normally.
    const timer = window.setTimeout(() => {
      Promise.resolve().then(() => {
        if (!settled) reject(new Error(code))
      })
    }, ms)
    promise.then(
      (value) => {
        settled = true
        window.clearTimeout(timer)
        resolve(value)
      },
      (error) => {
        window.clearTimeout(timer)
        reject(error instanceof Error ? error : new Error(String(error)))
      },
    )
  })
}




/** Crop a captured data URL to a page-space rectangle. */
async function cropDataUrl(
  dataUrl: string,
  rect: { x: number; y: number; width: number; height: number },
  guest: GuestElement,
): Promise<string> {
  let viewportWidth = 0
  try {
    const raw = await guest.executeJavaScript?.('String(window.innerWidth)', false)
    viewportWidth = Number.parseInt(typeof raw === 'string' ? raw : '', 10) || 0
  } catch {
    viewportWidth = 0
  }
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const element = new Image()
    element.onload = () => resolve(element)
    element.onerror = () => reject(new Error('E_CROP_DECODE'))
    element.src = dataUrl
  })
  const ratio = viewportWidth > 0 ? image.width / viewportWidth : 1
  const { sx, sy, sw, sh } = clampCropRect(rect, ratio, { width: image.width, height: image.height })
  const canvas = document.createElement('canvas')
  canvas.width = sw
  canvas.height = sh
  const context = canvas.getContext('2d')
  if (context === null) throw new Error('E_CROP_CONTEXT')
  context.drawImage(image, sx, sy, sw, sh, 0, 0, sw, sh)
  return canvas.toDataURL('image/png')
}

/** History step or reload on a guest; reports why nothing happened instead of throwing. */
function navigateGuest(view: GuestElement, action: string): { ok: boolean; reason: string } {
  try {
    if (action === 'reload') {
      if (typeof view.reload !== 'function') return { ok: false, reason: 'гость не поддерживает reload' }
      view.reload()
      return { ok: true, reason: '' }
    }
    if (action === 'back') {
      if (typeof view.goBack !== 'function') return { ok: false, reason: 'гость не поддерживает history' }
      if (view.canGoBack?.() === false) return { ok: false, reason: 'нет предыдущей страницы в истории' }
      view.goBack()
      return { ok: true, reason: '' }
    }
    if (action === 'forward') {
      if (typeof view.goForward !== 'function') return { ok: false, reason: 'гость не поддерживает history' }
      if (view.canGoForward?.() === false) return { ok: false, reason: 'нет следующей страницы в истории' }
      view.goForward()
      return { ok: true, reason: '' }
    }
    return { ok: false, reason: `неизвестное действие: ${action}` }
  } catch (error) {
    return { ok: false, reason: String(error) }
  }
}

/** Previous screenshot per target (tab + selector), for `ui_screenshot { diff }`. */
const lastCaptures = new Map<string, string>()
const MAX_REMEMBERED_CAPTURES = 8

async function decodePixels(dataUrl: string): Promise<{ data: Uint8ClampedArray; width: number; height: number }> {
  const image = new Image()
  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve()
    image.onerror = () => reject(new Error('E_DIFF_DECODE'))
    image.src = dataUrl
  })
  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (context === null) throw new Error('E_DIFF_DECODE')
  context.drawImage(image, 0, 0)
  const frame = context.getImageData(0, 0, canvas.width, canvas.height)
  return { data: frame.data, width: canvas.width, height: canvas.height }
}

/** Compare a fresh screenshot with the remembered one, then remember the fresh one. */
async function diffAgainstPrevious(key: string, dataUrl: string, compare: boolean): Promise<Record<string, unknown>> {
  // Only `diff: true` captures are remembered: a full-screen data URL is megabytes.
  if (!compare) return {}
  const previous = lastCaptures.get(key)
  lastCaptures.delete(key)
  lastCaptures.set(key, dataUrl)
  while (lastCaptures.size > MAX_REMEMBERED_CAPTURES) {
    const oldest = lastCaptures.keys().next().value
    if (oldest === undefined) break
    lastCaptures.delete(oldest)
  }
  if (previous === undefined) return { hasPrevious: false }
  try {
    const [before, after] = await Promise.all([decodePixels(previous), decodePixels(dataUrl)])
    if (before.width !== after.width || before.height !== after.height) {
      return { hasPrevious: true, sameSize: false, before: { width: before.width, height: before.height }, after: { width: after.width, height: after.height } }
    }
    return { hasPrevious: true, sameSize: true, ...diffPixels(before.data, after.data, after.width, after.height) }
  } catch (error) {
    return { hasPrevious: true, error: String(error) }
  }
}

/** Capture with a retry and a full-screen fallback cropped by canvas. */
async function capturePageDataUrl(
  guest: GuestElement,
  rect: { x: number; y: number; width: number; height: number } | undefined,
): Promise<{ dataUrl: string; source: string }> {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      // capturePage never resolves for a hidden guest: bound it so the command fails
      // fast instead of hanging the tool and the screenshot queue.
      const image = await withTimeout(Promise.resolve(guest.capturePage?.(rect)), 5000, 'E_CAPTURE_TIMEOUT')
      const dataUrl = image?.toDataURL?.()
      if (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/')) {
        const size = image?.getSize?.()
        const wide = size !== undefined ? size.width : 0
        const tall = size !== undefined ? size.height : 0
        // A degenerate capture (e.g. 164x1) looks like success but carries no
        // pixels; fall through to the full capture + canvas crop below.
        const usable = rect === undefined
          ? wide >= 2 && tall >= 2
          : wide >= 2 && tall >= 2 && tall >= Math.min(4, rect.height - 2)
        if (usable || size === undefined) {
          return { dataUrl, source: attempt === 0 ? 'guest' : 'guest-retry' }
        }
      }
    } catch {
      // fall through to the full-screen fallback
    }
  }
  const full = await withTimeout(Promise.resolve(guest.capturePage?.(undefined)), 6000, 'E_CAPTURE_TIMEOUT')
  const fullUrl = full?.toDataURL?.()
  if (typeof fullUrl !== 'string' || !fullUrl.startsWith('data:image/')) {
    throw new Error('E_CAPTURE_EMPTY')
  }
  if (rect === undefined) return { dataUrl: fullUrl, source: 'full' }
  return { dataUrl: await cropDataUrl(fullUrl, rect, guest), source: 'canvas-crop' }
}

/** Start the single agent channel (idempotent); returns the disposer its fiber owns. */
export function startEngine(): () => void {
  if (loopStarted) return stopEngine
  loopStarted = true
    const tick = async (): Promise<void> => {
      try {
        await tickOnce()
      } catch (error) {
        // One bad report must never kill the poll loop: that leaves the tab
        // connected but deaf to agent commands.
        setStatus(`цикл: ${String(error)}`)
      } finally {
        ticking = false
      }
    }
    const tickOnce = async (): Promise<void> => {
      if (base === null) {
        const found = await probe()
          if (found === null) {
          misses += 1
          if (misses === 3) setStatus('канал с агентом недоступен: маршрут плагина не отвечает')
          return
        }
        base = found
        misses = 0
      }
      const command = await poll(base as string)
      if (lastHostRev !== '' && lastHostRev !== CLIENT_REV) {
        // Cosmetic mismatch after a client-only build: log it, don't nag in the UI.
        void note('rev:mismatch', { client: CLIENT_REV, host: lastHostRev })
      }
      if (command !== null) {
        await report(base as string, { lastCommand: { id: command.id, kind: command.kind, at: Date.now() } })
        if (command.kind === 'open' && typeof command.args.url === 'string') {
          const targetUrl = String(command.args.url)
          const keySession = sessions.get(activeTabId ?? '')
          const view = await readyView(command)
          if (keySession !== undefined && !keySession.ready) {
            // `loadURL` before `dom-ready` throws inside Electron: remember it.
            keySession.pendingUrl = targetUrl
            setStatus(`агент: открою ${targetUrl} после готовности гостя`)
          } else if (view === null || typeof view.loadURL !== 'function') {
            setStatus('агент: E_GUEST_GONE — гость вкладки не создан')
          } else {
            counters.navigations += 1
            view.loadURL(targetUrl)
            setStatus(`агент: открываю ${targetUrl}`)
          }
        } else if (command.kind === 'reload') {
          const view = activeGuest()
          if (view !== null && typeof view.reload === 'function') view.reload()
          setStatus('агент: перезагрузка')
        } else if (command.kind === 'pick') {
          setStatus('агент: выбор элемента')
          pickRequested()
        } else if (command.kind === 'read_page') {
          const view = await readyView(command)
          const limit = Math.min(200, Math.max(10, Number(command.args.limit ?? 120)))
          const scanRoot = typeof command.args.root === 'string' ? command.args.root : ''
          const scanFilter = command.args.filter === 'interactive' ? 'interactive' : 'all'
          if (view === null || view.executeJavaScript === undefined) {
            await report(base as string, { pageScan: { error: 'E_GUEST_GONE: гость вкладки не создан (пересоздайте вкладку)' } })
          } else {
            try {
              const raw = await withTimeout(view.executeJavaScript(pageScanScript(limit, scanRoot, scanFilter), false), 8000, 'E_TIMEOUT')
              const parsed = typeof raw === 'string' ? JSON.parse(raw) as { status?: string; total?: number; items?: unknown[]; url?: string; message?: string } : {}
              if (parsed.status === 'OK') {
                await report(base as string, { pageScan: { url: parsed.url ?? '', total: parsed.total ?? 0, items: parsed.items ?? [] } })
                setStatus(`обзор страницы: ${parsed.total ?? 0} узлов`)
              } else {
                await report(base as string, { pageScan: { error: parsed.message ?? 'обзор не удался' } })
              }
            } catch (error) {
              await report(base as string, { pageScan: { error: String(error) } })
            }
          }
        } else if (command.kind === 'act_batch' && controlHolder === 'human') {
          await report(base as string, { actResults: [{ op: '-', status: 'ERROR', message: 'E_HUMAN_CONTROL: управление у человека' }] })
          setStatus('агент: пакет действий отклонён — управление у вас')
        } else if (command.kind === 'act_batch') {
          noteAgentAction()
          const view = await readyView(command)
          const items = Array.isArray(command.args.items)
            ? command.args.items as Array<{ op: string; selector: string; value: string }>
            : []
          const results: Array<{ op: string; status: string; message: string }> = []
          if (view === null || view.executeJavaScript === undefined) {
            results.push({ op: '-', status: 'ERROR', message: 'E_GUEST_GONE: гость вкладки не создан (пересоздайте вкладку)' })
          } else {
            for (const item of items) {
              try {
                const raw = await withTimeout(view.executeJavaScript(actScript(item.op, item.selector, item.value), false), 5000, 'E_TIMEOUT')
                const parsed = typeof raw === 'string' ? JSON.parse(raw) as { status?: string; message?: string } : {}
                results.push({ op: item.op, status: parsed.status ?? 'ERROR', message: parsed.message ?? '' })
              } catch (error) {
                results.push({ op: item.op, status: 'ERROR', message: String(error) })
              }
              await new Promise((resolve) => setTimeout(resolve, 150))
            }
          }
          await report(base as string, { actResults: results })
          setStatus(`пакет действий: ${results.filter((row) => row.status === 'OK').length}/${results.length} выполнено`)
        } else if (command.kind === 'page_text') {
          const view = await readyView(command)
          const limit = Math.min(20000, Math.max(1000, Number(command.args.limit ?? 5000)))
          if (view === null || view.executeJavaScript === undefined) {
            await report(base as string, { pageText: { error: 'E_GUEST_GONE: гость вкладки не создан (пересоздайте вкладку)' } })
          } else {
            try {
              const raw = await withTimeout(view.executeJavaScript(pageTextScript(limit), false), 6000, 'E_TIMEOUT')
              const parsed = typeof raw === 'string' ? JSON.parse(raw) as Record<string, unknown> : {}
              await report(base as string, { pageText: { ...parsed, at: Date.now() } })
            } catch (error) {
              await report(base as string, { pageText: { error: String(error), at: Date.now() } })
            }
          }
        } else if (command.kind === 'network') {
          const view = await readyView(command)
          const limit = Math.min(200, Math.max(10, Number(command.args.limit ?? 100)))
          if (view === null || view.executeJavaScript === undefined) {
            await report(base as string, { network: { error: 'E_GUEST_GONE: гость вкладки не создан (пересоздайте вкладку)' } })
          } else {
            try {
              const raw = await withTimeout(view.executeJavaScript(networkScript(limit), false), 6000, 'E_TIMEOUT')
              const parsed = typeof raw === 'string' ? JSON.parse(raw) as Record<string, unknown> : {}
              await report(base as string, { network: { ...parsed, at: Date.now() } })
            } catch (error) {
              await report(base as string, { network: { error: String(error), at: Date.now() } })
            }
          }
        } else if (command.kind === 'measure') {
          const view = await readyView(command)
          const selector = String(command.args.selector ?? '')
          const properties = Array.isArray(command.args.properties) ? command.args.properties.map(String).slice(0, 8) : []
          if (view === null || view.executeJavaScript === undefined) {
            await report(base as string, { measure: { error: 'E_GUEST_GONE: гость вкладки недоступен', at: Date.now() } })
          } else {
            const values: Record<string, string> = {}
            for (const property of properties) {
              try {
                const raw = await withTimeout(view.executeJavaScript(measureScript(selector, 'computed', property, ''), false), 4000, 'E_TIMEOUT')
                const parsed = typeof raw === 'string' ? JSON.parse(raw) as { value?: string; error?: string } : {}
                values[property] = String(parsed.value ?? parsed.error ?? '')
              } catch (error) {
                values[property] = `E_MEASURE: ${String(error)}`
              }
            }
            await report(base as string, { measure: { selector, values, at: Date.now() } })
          }
        } else if (command.kind === 'inspect') {
          const view = await readyView(command)
          const selector = String(command.args.selector ?? '')
          const styles = Array.isArray(command.args.styles) ? command.args.styles.map(String).slice(0, 40) : []
          if (view === null || view.executeJavaScript === undefined) {
            await report(base as string, { inspect: { error: 'E_GUEST_GONE: гость вкладки не создан (пересоздайте вкладку)' } })
          } else {
            try {
              const raw = await withTimeout(view.executeJavaScript(inspectScript(selector, styles), false), 6000, 'E_TIMEOUT')
              const parsed = typeof raw === 'string' ? JSON.parse(raw) as Record<string, unknown> : {}
              await report(base as string, { inspect: { ...parsed, at: Date.now() } })
            } catch (error) {
              await report(base as string, { inspect: { error: String(error), at: Date.now() } })
            }
          }
        } else if (command.kind === 'guest_state') {
          const view = await readyView(command)
          if (view === null) {
            await report(base as string, { guestState: { error: 'guest не создан' } })
          } else {
            try {
              const raw = await withTimeout(
                view.executeJavaScript('JSON.stringify({ url: String(location.href), title: String(document.title), readyState: String(document.readyState), textLength: (document.body ? document.body.innerText.length : 0) })', false),
                5000,
                'E_TIMEOUT',
              )
              const parsed = typeof raw === 'string' ? JSON.parse(raw) as Record<string, unknown> : {}
              await report(base as string, { guestState: { ...parsed, getURL: String(view.getURL?.() ?? '') } })
            } catch (error) {
              await report(base as string, { guestState: { error: String(error), getURL: String(view.getURL?.() ?? '') } })
            }
          }
        } else if (command.kind === 'activate_self') {
          const activated = activateOwnTab()
          setStatus(activated ? 'активирую вкладку кликом по ярлыку' : 'не нашёл ярлык вкладки в полосе')
          await report(base as string, { activateResult: { activated, at: Date.now() } })
        } else if (command.kind === 'focus_tab') {
          const target = String(command.args.tabId ?? '')
          // Bound pane actions first; the navigation controller's focus(tabId)
          // is the documented fallback.
          const focused = (focusTabRequested !== null && focusTabRequested(target)) || focusStartapusTab(target)
          await report(base as string, { focusTabResult: { tabId: target, focused } })
          setStatus(focused ? `вкладка ${target} активирована` : `не удалось активировать ${target}`)
        } else if (command.kind === 'close_tab') {
          const requested = typeof command.args.tabId === 'string' && command.args.tabId !== '' ? command.args.tabId : activeTabId
          let via: 'kernel' | 'session' | 'none' = 'none'
          let closed = false
          if (requested !== null) {
            // Prefer the kernel's own close: it removes the entry from the strip and its close
            // handler disposes the session (the kernel owns the lease). Closing only the session
            // left an empty pane behind.
            const kernelClosed = tabClosers.get(requested)?.() === true
            if (kernelClosed) {
              // The kernel's close handler disposes the session itself (and releases the lease).
              for (let waited = 0; waited < 1500 && sessions.has(requested); waited += 100) {
                await new Promise((resolve) => setTimeout(resolve, 100))
              }
              // Still there: forget it without releasing — the kernel owns the lease, a second release would fail.
              if (sessions.has(requested)) disposeSession(requested)
              via = 'kernel'
              closed = true
            } else {
              closed = closeSession(requested) === true
              via = closed ? 'session' : 'none'
            }
          }
          await report(base as string, { closeTabResult: { closed, via } })
          setStatus(closed
            ? (via === 'kernel' ? 'вкладка закрыта вместе с панелью' : 'сессия закрыта, панель осталась: ядро не дало закрыть вкладку')
            : 'закрыть вкладку не удалось: нет такой сессии')
        } else if (command.kind === 'new_tab') {
          const target = String(command.args.url ?? '')
          pendingAgentProfiles += 1
          pendingAgentUrls.push({ url: target, at: Date.now() })
          // Prefer the pane's bound actions: a controller-level open can create a
          // tab that the kernel never activates (no session binding).
          const viaPane = openTabRequested === null ? false : openTabRequested(target)
          const result = viaPane
            ? { opened: true, error: '' }
            : openStartapusTab('startapus-browser', target === '' ? {} : { url: target })
          await report(base as string, { newTabResult: { opened: result.opened, url: target, error: result.error } })
          setStatus(result.opened
            ? (viaPane
              ? `открыта новая вкладка${target === '' ? '' : `: ${target}`}`
              : `вкладка открыта общим контроллером${target === '' ? '' : ` (${target})`}: если панель не появилась — выберите вкладку в полосе`)
            : `новая вкладка не открылась: ${result.error}`)
        } else if (command.kind === 'console_clear') {
          consoleRing.length = 0
          setStatus('консоль очищена')
        } else if (command.kind === 'select') {
          const view = await readyView(command)
          const selector = String(command.args.selector ?? '')
          if (view === null || view.executeJavaScript === undefined) {
            setStatus('выбор по селектору: guest не готов')
            await report(base as string, { selectResult: { selector, status: 'ERROR', count: 0 } })
          } else {
            try {
              const raw = await withTimeout(view.executeJavaScript(evidenceScript(selector), false), 5000, 'E_TIMEOUT')
              const parsed = typeof raw === 'string' ? JSON.parse(raw) as { status?: string; evidence?: ElementPick; count?: number; message?: string } : {}
              await report(base as string, { selectResult: { selector, status: parsed.status ?? 'ERROR', count: parsed.count ?? 0 } })
              if (parsed.status === 'OK' && parsed.evidence !== undefined) {
                evidence = parsed.evidence
                await report(base as string, { evidence: parsed.evidence })
                setStatus(`выбран по селектору: ${String(parsed.evidence.selector).slice(0, 80)}`)
              } else if (parsed.status === 'AMBIGUOUS') {
                setStatus(`селектор неоднозначен: найдено ${parsed.count ?? 0}`)
              } else if (parsed.status === 'MISSING') {
                setStatus('селектор ничего не нашёл')
              } else {
                setStatus(`выбор не удался: ${parsed.message ?? ''}`)
              }
            } catch (error) {
              // A silent failure here looks like "the agent's select did nothing".
              setStatus(`выбор по селектору упал: ${String(error)}`)
              await report(base as string, { selectResult: { selector, status: 'ERROR', count: 0 } })
            }
          }
        } else if (command.kind === 'act' && controlHolder === 'human') {
          await report(base as string, { actResult: { op: String(command.args.op ?? ''), status: 'ERROR', message: 'E_HUMAN_CONTROL: управление у человека' } })
          setStatus('агент: действие отклонено — управление у вас')
        } else if (command.kind === 'act') {
          noteAgentAction()
          const view = await readyView(command)
          const op = String(command.args.op ?? '')
          const selector = String(command.args.selector ?? '')
          const value = String(command.args.value ?? '')
          if (view === null || view.executeJavaScript === undefined) {
            setStatus('действие: guest не готов')
          } else {
            try {
              const raw = await withTimeout(view.executeJavaScript(actScript(op, selector, value), false), 5000, 'E_TIMEOUT')
              const parsed = typeof raw === 'string' ? JSON.parse(raw) as { status?: string; op?: string; message?: string } : {}
              await report(base as string, { actResult: { op, status: parsed.status ?? 'ERROR', message: parsed.message ?? '' } })
              setStatus(parsed.status === 'OK' ? `выполнено: ${op}` : `действие не удалось: ${parsed.message ?? ''}`)
            } catch (error) {
              await report(base as string, { actResult: { op, status: 'ERROR', message: String(error) } })
            }
          }
        } else if (command.kind === 'capture') {
          const selector = String(command.args.selector ?? '')
          await report(base as string, { captureStage: { step: 'start', selector } })
          const view = await readyView(command)
          await report(base as string, { captureStage: { step: 'guest', hasView: view !== null, hasCapture: view?.capturePage !== undefined } })
          if (view === null || view.capturePage === undefined) {
            setStatus('снимок недоступен: capturePage нет')
            await report(base as string, { captureError: 'capturePage отсутствует у гостя' })
          } else {
            try {
              let rect: { x: number; y: number; width: number; height: number } | undefined
              if (selector !== '' && view.executeJavaScript !== undefined) {
                const rawRect = await withTimeout(view.executeJavaScript(captureRectScript(selector), false), 5000, 'E_TIMEOUT')
                const parsedRect = typeof rawRect === 'string' && rawRect !== ''
                  ? JSON.parse(rawRect) as { status?: string; rect?: { x: number; y: number; width: number; height: number }; message?: string; source?: string }
                  : {}
                if (parsedRect.status === 'OK' && parsedRect.rect !== undefined) rect = parsedRect.rect
                else if (parsedRect.status === 'EMPTY' || parsedRect.status === 'MISSING') {
                  throw new Error(parsedRect.status === 'MISSING' ? `E_NOT_FOUND: нет элемента ${selector}` : `E_EMPTY: ${parsedRect.message ?? 'нечего снимать'}`)
                }
              }
              await report(base as string, { captureStage: { step: 'capturing', hasRect: rect !== undefined } })
              // Sub-rect captures can fail with `UnknownVizError`; the helper retries
              // and falls back to a full capture cropped on a canvas.
              const captured = await capturePageDataUrl(view, rect)
              await report(base as string, { captureStage: { step: 'captured', source: captured.source } })
              const dataUrl = captured.dataUrl
              if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
                setStatus('снимок: изображение пустое (панель скрыта?)')
                await report(base as string, { captureError: 'toDataURL вернул не изображение' })
              } else {
                const comma = dataUrl.indexOf(',')
                const base64 = comma > 0 ? dataUrl.slice(comma + 1) : ''
                const bytes = Math.floor((base64.length * 3) / 4)
                const size: { width: number; height: number } | undefined = undefined
                const shotKey = captureKey(typeof command.args.tabId === 'string' && command.args.tabId !== '' ? command.args.tabId : (activeTabId ?? ''), selector)
                const wantDiff = command.args.diff === true
                const compared = await diffAgainstPrevious(shotKey, dataUrl, wantDiff)
                const diff = wantDiff ? compared : undefined
                const semicolon = dataUrl.indexOf(';')
                const mime = semicolon > 5 ? dataUrl.slice(5, semicolon) : 'image/png'
                await report(base as string, {
                  crop: {
                    bytes,
                    width: rect?.width ?? size?.width ?? 0,
                    height: rect?.height ?? size?.height ?? 0,
                    mime,
                    base64,
                    ...(diff === undefined ? {} : { diff }),
                  },
                })
                setStatus(`снимок снят: ${bytes} байт`)
              }
            } catch (error) {
              const message = String(error)
              setStatus(`снимок не удался: ${message}`)
              await report(base as string, { captureError: message })
            }
          }
        } else if (command.kind === 'verify_area') {
          const view = await readyView(command)
          const taskId = String(command.args.taskId ?? '')
          const covered = Array.isArray(command.args.covered)
            ? command.args.covered as Array<{ tag: string; id: string; classes: string }>
            : []
          setStatus(`агент: проверяю область (${covered.length} элементов)`)
          if (view === null || view.executeJavaScript === undefined) {
            await report(base as string, { coverage: { taskId, error: 'E_GUEST_GONE: гость вкладки недоступен' } })
          } else {
            const reload = verifyNeedsReload(command.args)
            if (reload) view.reload?.()
            await new Promise((resolve) => setTimeout(resolve, verifySettleMs(reload)))
            try {
              const rawCoverage = await withTimeout(
                view.executeJavaScript(coverageScript(covered), false),
                5000,
                'E_TIMEOUT',
              )
              let parsedCoverage: { status?: string; found?: number; total?: number; message?: string } = {}
              try {
                parsedCoverage = typeof rawCoverage === 'string' ? JSON.parse(rawCoverage) as typeof parsedCoverage : {}
              } catch {
                parsedCoverage = { status: 'ERROR', message: String(rawCoverage) }
              }
              if (parsedCoverage.status === 'OK') {
                await report(base as string, {
                  coverage: { taskId, found: parsedCoverage.found ?? 0, total: parsedCoverage.total ?? 0 },
                })
                setStatus(`область: ${parsedCoverage.found ?? 0}/${parsedCoverage.total ?? 0} элементов`)
              } else {
                await report(base as string, { coverage: { taskId, error: parsedCoverage.message ?? 'проверка области не удалась' } })
              }
            } catch (error) {
              await report(base as string, { coverage: { taskId, error: String(error) } })
            }
          }
        } else if (command.kind === 'pick_area') {
          const view = await readyView(command)
          setStatus('агент: выделите область мышью · Esc — отмена')
          if (view === null || view.executeJavaScript === undefined) {
            setStatus('выделение области недоступно: guest не готов')
          } else {
            try {
              await view.executeJavaScript(AREA_SCRIPT, true)
              const startedArea = Date.now()
              const areaTimer = window.setInterval(() => {
                const target = activeGuest()
                if (target === null || target.executeJavaScript === undefined) {
                  window.clearInterval(areaTimer)
                  return
                }
                if (Date.now() - startedArea > 120000) {
                  window.clearInterval(areaTimer)
                  setStatus('выделение области: время истекло')
                  return
                }
                void target.executeJavaScript(PICKER_POLL, false).then((value) => {
                  if (value === null || value === undefined) return
                  window.clearInterval(areaTimer)
                  const raw = typeof value === 'string' ? value : ''
                  if (raw === '') { setStatus('выделение области отменено'); return }
                  try {
                    const parsed = JSON.parse(raw) as { kind?: string; rect?: { width: number; height: number } }
                    if (parsed.kind !== 'area') { setStatus('область не выбрана'); return }
                    area = parsed
                    setStatus(`область ${parsed.rect?.width ?? 0}×${parsed.rect?.height ?? 0} сохранена`)
                  } catch {
                    setStatus('область вернула нечитаемые данные')
                  }
                }).catch(() => undefined)
              }, 250)
            } catch (error) {
              setStatus(`выделение области не установилось: ${String(error)}`)
            }
          }
        } else if (command.kind === 'wait') {
          const view = await readyView(command)
          const parsedSpec = normalizeWait(command.args)
          if (view === null || view.executeJavaScript === undefined) {
            await report(base as string, { waitResult: { error: 'E_GUEST_GONE: гость вкладки не создан (пересоздайте вкладку)', at: Date.now() } })
          } else if (!parsedSpec.ok) {
            await report(base as string, { waitResult: { met: false, invalid: true, message: parsedSpec.reason, at: Date.now() } })
          } else {
            const spec = parsedSpec.spec
            const startedAt = Date.now()
            let detail: Record<string, unknown> = {}
            let outcome: Record<string, unknown> | null = null
            let lastBeat = startedAt
            const stillHeld = (): 'human' | 'closed' | null => {
              if (controlHolder === 'human') return 'human'
              for (const candidate of sessions.values()) if (candidate.guest === view) return null
              return 'closed'
            }
            while (outcome === null) {
              const aborted = stillHeld()
              if (aborted !== null) {
                outcome = { met: false, timedOut: false, aborted, waitedMs: Date.now() - startedAt, detail }
                break
              }
              // The loop owns the command queue while it waits: keep telling the host we are alive.
              if (Date.now() - lastBeat >= 4000) {
                lastBeat = Date.now()
                await report(base as string, {}).catch(() => undefined)
              }
              try {
                const raw = await withTimeout(view.executeJavaScript(waitScript(spec), false), 4000, 'E_TIMEOUT')
                const parsed = typeof raw === 'string' ? JSON.parse(raw) as { status?: string; met?: boolean; detail?: Record<string, unknown>; message?: string } : {}
                if (parsed.status === 'ERROR') {
                  outcome = { met: false, invalid: true, message: String(parsed.message ?? 'ошибка условия'), waitedMs: Date.now() - startedAt }
                } else {
                  detail = parsed.detail ?? {}
                  if (parsed.met === true) outcome = { met: true, timedOut: false, waitedMs: Date.now() - startedAt, detail }
                }
              } catch (error) {
                detail = { error: String(error) }
              }
              if (outcome === null) {
                if (Date.now() - startedAt >= spec.timeoutMs) outcome = { met: false, timedOut: true, waitedMs: Date.now() - startedAt, detail }
                else await new Promise((resolve) => setTimeout(resolve, 200))
              }
            }
            await report(base as string, { waitResult: { ...outcome, at: Date.now() } })
            setStatus(outcome.met === true ? `условие выполнено за ${String(outcome.waitedMs)} мс` : `ожидание: условие не выполнено`)
          }
        } else if (command.kind === 'navigate' && controlHolder === 'human') {
          await report(base as string, { navResult: { ok: false, reason: 'E_HUMAN_CONTROL: управление у человека', at: Date.now() } })
        } else if (command.kind === 'navigate') {
          noteAgentAction()
          const view = await readyView(command)
          const action = String(command.args.action ?? '')
          if (view === null) {
            await report(base as string, { navResult: { error: 'E_GUEST_GONE: гость вкладки не создан (пересоздайте вкладку)', at: Date.now() } })
          } else {
            const before = view.getURL?.() ?? ''
            let outcome = navigateGuest(view, action)
            if (outcome.ok) {
              // History steps settle asynchronously: wait for the address to change (reload keeps it, so just settle).
              const deadline = Date.now() + 3000
              while (action !== 'reload' && Date.now() < deadline && (view.getURL?.() ?? '') === before) {
                await new Promise((resolve) => setTimeout(resolve, 100))
              }
              if (action === 'reload') await new Promise((resolve) => setTimeout(resolve, 500))
              // The guest starts on a service about:blank entry: stepping back onto it would strand the agent.
              if (action === 'back' && (view.getURL?.() ?? '').startsWith('about:blank')) {
                view.goForward?.()
                await new Promise((resolve) => setTimeout(resolve, 500))
                outcome = { ok: false, reason: 'начало истории: дальше только служебная пустая страница' }
              } else if (action !== 'reload' && (view.getURL?.() ?? '') === before) {
                outcome = { ok: false, reason: 'адрес не изменился за 3 с (страница могла отменить переход)' }
              }
            }
            await report(base as string, { navResult: { ...outcome, url: view.getURL?.() ?? '', at: Date.now() } })
            setStatus(outcome.ok ? `агент: ${action}` : `навигация не выполнена: ${outcome.reason}`)
          }
        } else if (command.kind === 'js') {
          const view = await readyView(command)
          const code = typeof command.args.code === 'string' ? command.args.code.slice(0, 4000) : ''
          if (view === null || view.executeJavaScript === undefined) {
            await report(base as string, { jsResult: { error: 'E_GUEST_GONE: гость вкладки не создан (пересоздайте вкладку)', at: Date.now() } })
          } else {
            // A long script blocks this loop, so keep telling the host the panel is alive.
            const beat = window.setInterval(() => void report(base as string, {}).catch(() => undefined), 4000)
            try {
              const runMs = jsTimeoutMs(command.args.timeoutMs)
              const raw = await withTimeout(view.executeJavaScript(jsScript(code), false), runMs, `E_TIMEOUT: скрипт не завершился за ${runMs / 1000} с (он продолжает выполняться в странице; увеличьте timeoutMs)`)
              const parsed = typeof raw === 'string' ? JSON.parse(raw) as { status?: string; json?: string; truncated?: boolean; message?: string } : {}
              if (parsed.status === 'OK') await report(base as string, { jsResult: { status: 'OK', json: parsed.json ?? 'null', truncated: parsed.truncated === true, at: Date.now() } })
              else await report(base as string, { jsResult: { status: 'ERROR', message: String(parsed.message ?? 'ошибка выполнения'), at: Date.now() } })
            } catch (error) {
              await report(base as string, { jsResult: { status: 'ERROR', message: String(error), at: Date.now() } })
            } finally {
              window.clearInterval(beat)
            }
          }
        } else if (command.kind === 'color_scheme') {
          const view = await readyView(command)
          const mode = command.args.mode === 'dark' || command.args.mode === 'light' ? command.args.mode : 'auto'
          if (view === null || view.executeJavaScript === undefined) {
            await report(base as string, { schemeResult: { error: 'E_GUEST_GONE: гость вкладки не создан (пересоздайте вкладку)', at: Date.now() } })
          } else {
            try {
              const raw = await withTimeout(view.executeJavaScript(colorSchemeScript(mode), false), 5000, 'E_TIMEOUT')
              const parsed = typeof raw === 'string' ? JSON.parse(raw) as Record<string, unknown> : {}
              if (parsed.status === 'ERROR') await report(base as string, { schemeResult: { error: String(parsed.message ?? 'ошибка'), at: Date.now() } })
              else {
                for (const candidate of sessions.values()) {
                  if (candidate.guest === view) candidate.colorScheme = rememberedScheme(mode)
                }
                await report(base as string, { schemeResult: { ...parsed, at: Date.now() } })
                setStatus(`тема страницы: ${mode}`)
              }
            } catch (error) {
              await report(base as string, { schemeResult: { error: String(error), at: Date.now() } })
            }
          }
        } else if (command.kind === 'viewport') {
          const zoom = Number(command.args.zoom ?? 1)
          const view = await readyView(command)
          if (view !== null && view.setZoomFactor !== undefined && Number.isFinite(zoom)) {
            try {
              const applied = Math.min(2, Math.max(0.5, zoom))
              view.setZoomFactor(applied)
              const tabId = command.tabId ?? activeTabId
              const target = tabId === null ? undefined : sessions.get(tabId)
              if (target !== undefined) target.zoom = applied
              setStatus(`масштаб ${Math.round(applied * 100)}%`)
            } catch (error) {
              setStatus(`масштаб не применён: ${String(error)}`)
            }
          }
        } else if (command.kind === 'viewport_width') {
          // Approximate device-width emulation: Electron zoom changes the CSS
          // viewport, so targeting innerWidth works without CDP.
          const view = await readyView(command)
          const target = Number(command.args.width ?? 0)
          if (view === null || view.executeJavaScript === undefined || view.setZoomFactor === undefined) {
            await report(base as string, { viewportResult: { width: target, innerWidth: 0, zoom: 1, error: 'E_GUEST_GONE: гость вкладки не создан (пересоздайте вкладку)' } })
          } else {
            try {
              const readWidth = async (): Promise<number> => {
                const raw = await withTimeout(view.executeJavaScript('String(window.innerWidth)', false), 4000, 'E_TIMEOUT')
                const parsed = Number.parseInt(typeof raw === 'string' ? raw : '', 10)
                return Number.isFinite(parsed) ? parsed : 0
              }
              const currentZoom = typeof (view as { getZoomFactor?: () => number }).getZoomFactor === 'function'
                ? (view as { getZoomFactor: () => number }).getZoomFactor()
                : 1
              const from = await readWidth()
              if (from <= 0 || target <= 0) throw new Error('ширина недоступна')
              const nextZoom = Math.min(3, Math.max(0.25, currentZoom * (from / target)))
              view.setZoomFactor(nextZoom)
              const widthTab = command.tabId ?? activeTabId
              const widthSession = widthTab === null ? undefined : sessions.get(widthTab)
              if (widthSession !== undefined) widthSession.zoom = nextZoom
              await new Promise((resolve) => setTimeout(resolve, 300))
              const after = await readWidth()
              await report(base as string, { viewportResult: { width: target, innerWidth: after, zoom: nextZoom, error: '' } })
              setStatus(`ширина ${after}px (масштаб ${nextZoom.toFixed(2)})`)
            } catch (error) {
              await report(base as string, { viewportResult: { width: target, innerWidth: 0, zoom: 1, error: String(error) } })
              setStatus(`ширина не применена: ${String(error)}`)
            }
          }
        } else if (command.kind === 'verify') {
          const view = await readyView(command)
          const taskId = String(command.args.taskId ?? '')
          const target = String(command.args.selector ?? '')
          const method = String(command.args.method ?? 'computed')
          const property = String(command.args.property ?? '')
          setStatus(`агент: проверяю ${property === '' ? method : property}`)
          if (view === null || view.executeJavaScript === undefined) {
            await report(base as string, { verify: { taskId, commandId: command.id, error: 'E_GUEST_GONE: гость вкладки недоступен' } })
          } else {
            const reload = verifyNeedsReload(command.args)
            if (reload) view.reload?.()
            await new Promise((resolve) => setTimeout(resolve, verifySettleMs(reload)))
            try {
              const rawResult = await withTimeout(
                view.executeJavaScript(measureScript(target, method, property, String(command.args.tag ?? '')), false),
                5000,
                'E_TIMEOUT',
              )
              let parsed: { status?: string; value?: string; count?: number; tag?: string; expect?: string } = {}
              try {
                parsed = typeof rawResult === 'string' ? JSON.parse(rawResult) as typeof parsed : {}
              } catch {
                parsed = { status: 'ERROR', value: String(rawResult) }
              }
              if (parsed.status === 'OK' && typeof parsed.value === 'string') {
                await report(base as string, { verify: { taskId, commandId: command.id, value: parsed.value } })
                setStatus(`проверено: ${parsed.value.slice(0, 80)}`)
              } else if (parsed.status === 'MISSING') {
                await report(base as string, { verify: { taskId, commandId: command.id, error: 'E_STALE: элемент не найден' } })
              } else if (parsed.status === 'AMBIGUOUS') {
                await report(base as string, { verify: { taskId, commandId: command.id, error: `E_AMBIGUOUS: локатор нашёл ${parsed.count ?? 0} элементов` } })
              } else if (parsed.status === 'STALE') {
                await report(base as string, { verify: { taskId, error: `E_STALE: тег ${parsed.tag ?? '?'} вместо ${parsed.expect ?? '?'}` } })
              } else {
                await report(base as string, { verify: { taskId, error: parsed.value ?? 'замер не удался' } })
              }
            } catch (error) {
              await report(base as string, { verify: { taskId, commandId: command.id, error: String(error) } })
            }
          }
        }
      }
      await report(base as string, {
        stage: 'ready',
        url: activeGuest()?.getURL?.() ?? '',
        status: status,
        hasGuest: activeGuest() !== null,
        evidence: evidence,
        console: consoleRing.slice(-200),
        crop: crop,
        area: area,
        hidden: typeof document !== 'undefined' && document.visibilityState === 'hidden',
        counters: counters,
        sessions: listSessions(),
        activeTab: activeTabId,
        panels: mountedPaneKeys.size,
        panes: [...mountedPaneKeys],
        lastNavAttempt,
        shortcutState,
        clientRev: CLIENT_REV,
        panelMounts,
        lastLoadError,
        control: controlHolder,
        agentActive: Date.now() < agentActiveUntil,
      })
    }

  void tick()
  const pollTimer = window.setInterval(() => void tick(), 2500)
  // If nothing ever activates a session, the channel is alive but there is no
  // page: say it out loud instead of waiting for a mystery.
  const hintTimer = window.setTimeout(() => {
    if (sessions.size === 0) {
      setStatus('нет открытой вкладки: нажмите ⌘T (Ctrl+T) — первую вкладку открывает человек, дальше агент управляет сам')
    }
  }, 6000)
  const idleTimer = window.setInterval(collectIdleSessions, 60000)
  // The effect that started the loop owns its teardown. Without this, every
  // client rebuild leaves the previous interval polling the same host, and two
  // revisions of the plugin fight over agent commands.
  stopEngine = () => {
    if (!loopStarted) return
    loopStarted = false
    window.clearInterval(pollTimer)
    window.clearTimeout(hintTimer)
    window.clearInterval(idleTimer)
    stopEngine = () => undefined
  }
  return stopEngine
}
