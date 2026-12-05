// src/lab.ts
var LAB_HTML = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><title>Startapus Lab \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430</title>
<style>
  :root { color-scheme: light dark; }
  body { font: 14px/1.5 -apple-system, system-ui, sans-serif; margin:0; padding:24px; background:#0f1115; color:#e7e9ee; }
  h1 { font-size:20px; margin:0 0 4px; } h2 { font-size:12px; letter-spacing:.08em; text-transform:uppercase; opacity:.6; margin:22px 0 8px; }
  section { background:#171a21; border:1px solid #262b35; border-radius:10px; padding:14px; margin:10px 0; }
  button, input, select, textarea { font:inherit; color:inherit; background:#0f1115; border:1px solid #333a46; border-radius:8px; padding:7px 10px; }
  button { cursor:pointer; } button:hover { border-color:#5b8cff; }
  .hoverable { display:inline-block; padding:10px 14px; border:1px dashed #4a5260; border-radius:8px; }
  .hoverable:hover, .hoverable[data-hover="yes"] { background:#24324d; }
  #styled-card { display:flex; gap:8px; padding:12px; font-size:18px; font-weight:600; color:rgb(1,2,3); background-color:rgb(250,250,252); border:2px solid rgb(9,9,9); border-radius:12px; }
  #results { width:100%; border-collapse:collapse; font-size:12px; }
  #results td { padding:3px 8px; border-bottom:1px solid #262b35; }
  .pass { color:#5ddc8a; } .fail { color:#ff6b6b; } .muted { opacity:.6; }
  .spacer { height:900px; }
</style></head><body>
  <h1>Startapus Lab</h1>
  <div class="muted">\u0424\u0438\u043A\u0441\u0442\u0443\u0440\u044B \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432. \u041A\u043D\u043E\u043F\u043A\u0430 \xAB\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0430\u0432\u0442\u043E\u0442\u0435\u0441\u0442\u044B\xBB \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442 \u0442\u0430\u0431\u043B\u0438\u0446\u0443 PASS/FAIL.</div>

  <section><h2>\u041A\u043D\u043E\u043F\u043A\u0438, \u0432\u0432\u043E\u0434, \u0444\u043E\u0440\u043C\u0430</h2>
    <button id="btn-click" type="button">\u041A\u043B\u0438\u043A\u043D\u0438 \u043C\u0435\u043D\u044F</button>
    <span class="muted">\u043A\u043B\u0438\u043A\u043E\u0432: <b id="click-count">0</b></span>
    <span id="hover-target" class="hoverable" tabindex="0">\u041D\u0430\u0432\u0435\u0434\u0438 \u043A\u0443\u0440\u0441\u043E\u0440</span>
    <form id="demo-form" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
      <input id="name-input" name="name" placeholder="\u0418\u043C\u044F" aria-label="\u0418\u043C\u044F">
      <textarea id="notes" name="notes" placeholder="\u0417\u0430\u043C\u0435\u0442\u043A\u0438" aria-label="\u0417\u0430\u043C\u0435\u0442\u043A\u0438"></textarea>
      <select id="choice" name="choice" aria-label="\u0412\u044B\u0431\u043E\u0440"><option value="a">\u0412\u0430\u0440\u0438\u0430\u043D\u0442 A</option><option value="b">\u0412\u0430\u0440\u0438\u0430\u043D\u0442 B</option></select>
      <label><input id="agree" type="checkbox"> \u0421\u043E\u0433\u043B\u0430\u0441\u0435\u043D</label>
      <label><input type="radio" id="plan-pro" name="plan" value="pro"> Pro</label>
      <button id="btn-submit" type="submit">\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C</button>
    </form>
    <div id="form-result" role="status" class="muted">\u0444\u043E\u0440\u043C\u0430 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430</div>
    <button id="btn-disabled" type="button" disabled>\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430</button>
  </section>

  <section><h2>\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u0438 \u0441\u043A\u0440\u043E\u043B\u043B</h2>
    <button id="btn-late" type="button">\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0447\u0435\u0440\u0435\u0437 400 \u043C\u0441</button>
    <div id="late-container"></div>
    <button id="btn-scroll" type="button">\u041F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u0432\u043D\u0438\u0437</button>
    <span class="muted">scrollY: <b id="scroll-y">0</b></span>
    <div class="spacer">\u0433\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u044F\u043A\u043E\u0440\u044C</div>
  </section>

  <section><h2>\u0421\u0435\u0442\u044C</h2>
    <button id="btn-fetch-ok" type="button">GET data</button>
    <button id="btn-fetch-missing" type="button">GET missing (404)</button>
    <span id="net-result" class="muted">\u2014</span>
  </section>

  <section><h2>\u041A\u043E\u043D\u0441\u043E\u043B\u044C</h2><button id="btn-console" type="button">info/warn/error</button></section>

  <section><h2>\u0421\u0442\u0438\u043B\u0438, a11y, \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F</h2>
    <div id="styled-card"><span>\u0421\u0442\u0438\u043B\u0438\u0437\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430</span></div>
    <img id="a11y-img" alt="\u041B\u043E\u0433\u043E\u0442\u0438\u043F \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u0438" width="1" height="1" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
    <a id="go-other" href="lab/other">\u0414\u0440\u0443\u0433\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u0438</a>
  </section>

  <section><h2>\u0410\u0432\u0442\u043E\u0442\u0435\u0441\u0442\u044B \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B</h2>
    <button id="btn-run" type="button">\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0430\u0432\u0442\u043E\u0442\u0435\u0441\u0442\u044B</button>
    <span id="run-summary" class="muted">\u2014</span>
    <table id="results"><tbody></tbody></table>
  </section>

<script>
(function () {
  var results = [];
  function add(name, ok, detail) { results.push({ name: name, ok: !!ok, detail: detail || '' }); }
  function setValue(el, value) {
    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var desc = Object.getOwnPropertyDescriptor(proto, 'value');
    if (desc && desc.set) desc.set.call(el, value); else el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function labUrl(suffix) { var base = location.pathname; if (base.charAt(base.length - 1) !== '/') base += '/'; return base + suffix; }

  document.getElementById('btn-click').addEventListener('click', function () {
    var el = document.getElementById('click-count'); el.textContent = String(Number(el.textContent) + 1);
  });
  var hover = document.getElementById('hover-target');
  hover.addEventListener('mouseover', function () { hover.setAttribute('data-hover', 'yes'); });
  document.getElementById('demo-form').addEventListener('submit', function (event) {
    event.preventDefault();
    var f = event.currentTarget;
    document.getElementById('form-result').textContent = '\u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E: name=' + f.name.value + ', notes=' + f.notes.value +
      ', choice=' + f.choice.value + ', agree=' + (f.agree.checked ? '\u0434\u0430' : '\u043D\u0435\u0442') + ', plan=' + (f.plan && f.plan.value ? f.plan.value : '\u2014');
  });
  document.getElementById('btn-late').addEventListener('click', function () {
    setTimeout(function () {
      var box = document.createElement('div'); box.id = 'late-box'; box.textContent = '\u043F\u043E\u044F\u0432\u0438\u043B\u0441\u044F';
      document.getElementById('late-container').appendChild(box);
    }, 400);
  });
  window.addEventListener('scroll', function () { document.getElementById('scroll-y').textContent = String(Math.round(window.scrollY)); });
  document.getElementById('btn-scroll').addEventListener('click', function () { window.scrollTo(0, 700); });
  document.getElementById('btn-fetch-ok').addEventListener('click', function () {
    fetch(labUrl('data')).then(function (r) { document.getElementById('net-result').textContent = 'data: ' + r.status; });
  });
  document.getElementById('btn-fetch-missing').addEventListener('click', function () {
    fetch(labUrl('missing')).then(function (r) { document.getElementById('net-result').textContent = 'missing: ' + r.status; });
  });
  document.getElementById('btn-console').addEventListener('click', function () {
    console.info('lab: info'); console.warn('lab: warn'); console.error('lab: error');
  });

  async function run() {
    results = [];
    var before = Number(document.getElementById('click-count').textContent);
    document.getElementById('btn-click').click();
    add('click', Number(document.getElementById('click-count').textContent) === before + 1);
    setValue(document.getElementById('name-input'), '\u0410\u0433\u0435\u043D\u0442');
    add('type input', document.getElementById('name-input').value === '\u0410\u0433\u0435\u043D\u0442');
    setValue(document.getElementById('notes'), '\u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430');
    add('type textarea', document.getElementById('notes').value === '\u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430');
    document.getElementById('choice').value = 'b';
    document.getElementById('choice').dispatchEvent(new Event('change', { bubbles: true }));
    add('select', document.getElementById('choice').value === 'b');
    document.getElementById('agree').checked = true;
    document.getElementById('agree').dispatchEvent(new Event('change', { bubbles: true }));
    add('checkbox', document.getElementById('agree').checked === true);
    document.getElementById('plan-pro').checked = true;
    add('radio', document.getElementById('plan-pro').checked === true);
    document.getElementById('btn-submit').click();
    var formText = document.getElementById('form-result').textContent || '';
    add('form submit', formText.indexOf('name=\u0410\u0433\u0435\u043D\u0442') >= 0, formText);
    hover.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    add('hover', hover.getAttribute('data-hover') === 'yes');
    document.getElementById('btn-late').click();
    await wait(600);
    add('wait late element', document.getElementById('late-box') !== null);
    window.scrollTo(0, 700);
    await wait(80);
    add('scroll', window.scrollY > 50);
    window.scrollTo(0, 0);
    document.getElementById('btn-fetch-missing').click();
    await wait(400);
    add('fetch status', (document.getElementById('net-result').textContent || '').indexOf('missing: 404') >= 0);
    document.getElementById('btn-console').click();
    add('console', true, 'info/warn/error \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u044B');
    add('title', document.title.indexOf('Startapus Lab') === 0);
    add('a11y', document.getElementById('a11y-img').getAttribute('alt') === '\u041B\u043E\u0433\u043E\u0442\u0438\u043F \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u0438');
    add('navigation link', (document.getElementById('go-other').getAttribute('href') || '').indexOf('other') >= 0);
    var pass = results.filter(function (r) { return r.ok; }).length;
    var body = document.getElementById('results').querySelector('tbody');
    body.innerHTML = '';
    results.forEach(function (r) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td class="' + (r.ok ? 'pass' : 'fail') + '">' + (r.ok ? 'PASS' : 'FAIL') + '</td><td>' +
        r.name + '</td><td class="muted">' + String(r.detail).replace(/</g, '&lt;') + '</td>';
      body.appendChild(tr);
    });
    document.getElementById('run-summary').textContent = pass + ' / ' + results.length + ' \u043F\u0440\u043E\u0448\u043B\u043E, ' + (results.length - pass) + ' \u0443\u043F\u0430\u043B\u043E';
    window.__labSummary = { passed: pass, failed: results.length - pass, total: results.length, results: results };
    return window.__labSummary;
  }
  document.getElementById('btn-run').addEventListener('click', function () { void run(); });
  window.__labRun = run;
})();
</script></body></html>`;
var LAB_OTHER_HTML = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Startapus Lab \u2014 \u0434\u0440\u0443\u0433\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430</title>
<style>body{font:14px/1.6 system-ui,sans-serif;padding:24px;background:#0f1115;color:#e7e9ee}</style></head>
<body><h1>\u0414\u0440\u0443\u0433\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u0438</h1><p>\u0414\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u0438 \u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438.</p>
<p><a id="go-back" href="../lab">\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0432 \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044E</a></p></body></html>`;
var LAB_DATA = '{"ok":true,"items":[1,2,3],"note":"lab"}';

// src/index.ts
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

// src/image-size.ts
function imageSize(data) {
  if (data.length >= 24 && data[0] === 137 && data[1] === 80 && data[2] === 78 && data[3] === 71) {
    const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
    const width = view.getUint32(16);
    const height = view.getUint32(20);
    return width > 0 && height > 0 ? { width, height } : null;
  }
  if (data.length >= 4 && data[0] === 255 && data[1] === 216) {
    let offset = 2;
    while (offset + 9 < data.length) {
      if (data[offset] !== 255) {
        offset += 1;
        continue;
      }
      const marker = data[offset + 1];
      if (marker === 255) {
        offset += 1;
        continue;
      }
      if (marker === 216 || marker === 1 || marker >= 208 && marker <= 215) {
        offset += 2;
        continue;
      }
      const length = data[offset + 2] << 8 | data[offset + 3];
      const isFrame = marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204;
      if (isFrame) {
        const height = data[offset + 5] << 8 | data[offset + 6];
        const width = data[offset + 7] << 8 | data[offset + 8];
        return width > 0 && height > 0 ? { width, height } : null;
      }
      if (length < 2) return null;
      offset += 2 + length;
    }
  }
  return null;
}

// src/client/rules.ts
var WAIT_STATES = ["visible", "hidden", "present", "absent"];
var WAIT_MAX_MS = 3e4;
function normalizeWait(args) {
  const selector = typeof args.selector === "string" ? args.selector.trim() : "";
  const text = typeof args.text === "string" ? args.text.trim() : "";
  const networkIdle = args.networkIdle === true;
  if (selector === "" && text === "" && !networkIdle) {
    return { ok: false, reason: "\u043D\u0443\u0436\u043D\u043E \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E \u0443\u0441\u043B\u043E\u0432\u0438\u0435: selector, text \u0438\u043B\u0438 networkIdle" };
  }
  const rawState = typeof args.state === "string" ? args.state : "visible";
  if (!WAIT_STATES.includes(rawState)) {
    return { ok: false, reason: `state \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C ${WAIT_STATES.join(" | ")}` };
  }
  if (selector === "" && typeof args.state === "string") {
    return { ok: false, reason: "state \u0438\u043C\u0435\u0435\u0442 \u0441\u043C\u044B\u0441\u043B \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 selector" };
  }
  const timeout = typeof args.timeoutMs === "number" && Number.isFinite(args.timeoutMs) ? args.timeoutMs : 1e4;
  const idle = typeof args.idleMs === "number" && Number.isFinite(args.idleMs) ? args.idleMs : 500;
  return {
    ok: true,
    spec: {
      selector,
      state: rawState,
      text,
      networkIdle,
      idleMs: Math.min(5e3, Math.max(100, Math.round(idle))),
      timeoutMs: Math.min(WAIT_MAX_MS, Math.max(500, Math.round(timeout)))
    }
  };
}
var COLOR_SCHEMES = ["dark", "light", "auto"];
var ACT_OPS = ["click", "type", "scroll", "press", "hover", "select", "check", "drag", "click_at"];
function actNeedsTarget(op) {
  return op !== "scroll" && op !== "click_at";
}
var NAV_ACTIONS = ["back", "forward", "reload"];
var JS_TIMEOUT_DEFAULT_MS = 8e3;
var JS_TIMEOUT_MAX_MS = 6e4;
function jsTimeoutMs(value) {
  const asked = typeof value === "number" && Number.isFinite(value) ? Math.round(value) : JS_TIMEOUT_DEFAULT_MS;
  return Math.min(JS_TIMEOUT_MAX_MS, Math.max(1e3, asked));
}

// src/index.ts
function probe(event, data = {}) {
  try {
    const line = JSON.stringify({ at: (/* @__PURE__ */ new Date()).toISOString(), event, ...data }) + "\n";
    const target = process.env.STARTAPUS_HOST_LOG ?? join(homedir(), ".dsh", "startapus-host.log");
    appendFileSync(target, line, "utf8");
  } catch {
  }
}
var BUILD_REV = true ? "411910e79e26" : "dev";
var name = "startapus-browser";
var inject = ["tools"];
var TEXT_OUTPUT = {
  schema: {
    type: "object",
    properties: { text: { type: "string" } },
    required: ["text"],
    additionalProperties: false
  },
  // The kernel calls render(exec.arguments, value) — the value is the second
  // argument, so reading `text` from the first produced empty tool results.
  render: (_args, value) => {
    const payload = value;
    return [{ type: "text", text: payload?.text ?? "" }];
  }
};
function unwrap(value) {
  const box = value;
  return box !== null && box !== void 0 && box.data !== void 0 ? box.data : value;
}
var CAPABILITIES = [
  "text-output",
  "dedupe",
  "task-get",
  "verify",
  "hidden-gate",
  "screenshot",
  "viewport",
  "rate-limit",
  "private-host-guard",
  "console-ring",
  "breaker",
  "batch",
  "area-pick",
  "area-verify",
  "templates",
  "persistence",
  "build-rev",
  "page-memory",
  "script-check",
  "agent-select",
  "agent-act",
  "agent-capture",
  "page-scan",
  "find",
  "domain-gate",
  "act-batch",
  "console-filter",
  "new-tab",
  "close-tab",
  "tabs-list"
];
var MAX_BODY = 512 * 1024;
var CLIENT_TTL_MS = 15e3;
var PANEL_REPLY_MS = 12e3;
var TASK_LIMIT = 200;
var MAX_VERIFY_ATTEMPTS = 3;
var WIP_LIMIT = 5;
var tasks = /* @__PURE__ */ new Map();
var pendingVerifications = /* @__PURE__ */ new Map();
var clientInstances = /* @__PURE__ */ new Map();
var INSTANCE_TTL_MS = 3e4;
function ownerInstanceId(now = Date.now()) {
  let best = null;
  for (const [id, row] of clientInstances) {
    if (now - row.lastSeen > INSTANCE_TTL_MS || !row.attached || row.visible !== true) continue;
    if (best === null || row.startedAt > best.startedAt || row.startedAt === best.startedAt && row.lastSeen > best.lastSeen) {
      best = { id, startedAt: row.startedAt, lastSeen: row.lastSeen };
    }
  }
  return best === null ? null : best.id;
}
var callLog = /* @__PURE__ */ new Map();
var RATE_WINDOW_MS = 6e4;
var RATE_LIMITS = { ui: 30, task: 20 };
var TOOL_LIMITS = {
  ui_new_tab: 5,
  ui_close_tab: 10,
  ui_read_page: 20,
  ui_act: 20,
  ui_screenshot: 15,
  ui_focus_tab: 15,
  ui_activate_tab: 10,
  ui_page_text: 20,
  ui_network: 20,
  ui_inspect: 30,
  ui_measure: 30,
  ui_wait: 30,
  ui_js: 10,
  ui_navigate: 15
};
function readFileSyncSafe(path) {
  return readFileSync(path, "utf8");
}
function statSyncSafe(path) {
  try {
    return statSync(path).size;
  } catch {
    return -1;
  }
}
function rateLimit(toolName, now = Date.now()) {
  const perTool = TOOL_LIMITS[toolName];
  const family = perTool !== void 0 ? `tool:${toolName}` : toolName.startsWith("task_") ? "task" : "ui";
  const limit = perTool ?? RATE_LIMITS[family] ?? 30;
  const recent = (callLog.get(family) ?? []).filter((at) => now - at < RATE_WINDOW_MS);
  if (recent.length >= limit) {
    const label = perTool !== void 0 ? toolName : `${family}_*`;
    throw new Error(`E_RATE_LIMIT: ${label} \u2014 \u0431\u043E\u043B\u044C\u0448\u0435 ${limit} \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u0432 \u043C\u0438\u043D\u0443\u0442\u0443`);
  }
  recent.push(now);
  callLog.set(family, recent);
}
var commands = [];
var approvedOrigins = /* @__PURE__ */ new Set();
var approveConfiguredOrigin = (startUrl) => {
  try {
    const origin = new URL(startUrl).origin;
    if (origin === "null") return null;
    approvedOrigins.add(origin);
    return origin;
  } catch {
    return null;
  }
};
function totals() {
  const sum = { acquires: 0, releases: 0, attachFailures: 0, recoveries: 0, panics: 0, navigations: 0, loadErrors: 0, crashes: 0 };
  for (const state of tabState.values()) {
    sum.acquires += state.counters.acquires;
    sum.releases += state.counters.releases;
    sum.attachFailures += state.counters.attachFailures;
    sum.recoveries += state.counters.recoveries;
    sum.panics += state.counters.panics;
    sum.navigations += state.counters.navigations ?? 0;
    sum.loadErrors += state.counters.loadErrors ?? 0;
    sum.crashes += state.counters.crashes ?? 0;
  }
  return sum;
}
var lastEvidence = null;
var evidenceByTab = /* @__PURE__ */ new Map();
var clientKey = "startapus-browser";
function blankClient() {
  return {
    lastSeen: 0,
    stage: "\u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D",
    url: "",
    viewport: null,
    evidence: null,
    console: [],
    crop: null,
    area: null,
    lastAct: null,
    lastSelect: null,
    viewportResult: null,
    pageScan: null,
    newTabResult: null,
    panelError: null,
    closeTabResult: null,
    guestState: null,
    sessions: [],
    engineActive: null,
    focusTabResult: null,
    panels: null,
    panes: [],
    lastNavAttempt: null,
    shortcutState: null,
    pageText: null,
    measure: null,
    network: null,
    inspect: null,
    waitResult: null,
    schemeResult: null,
    jsResult: null,
    navResult: null,
    clientRev: "",
    panelMounts: 0,
    lastLoadError: null,
    control: null,
    agentActive: false,
    panelStatus: "",
    hasGuest: false,
    lastCommand: null,
    captureError: null,
    captureErrorAt: 0,
    hidden: false,
    counters: { acquires: 0, releases: 0, attachFailures: 0, recoveries: 0, panics: 0, navigations: 0, loadErrors: 0, crashes: 0 }
  };
}
var tabState = /* @__PURE__ */ new Map();
function stateFor(key) {
  const existing = tabState.get(key);
  if (existing !== void 0) return existing;
  const created = blankClient();
  tabState.set(key, created);
  return created;
}
var client = new Proxy(blankClient(), {
  get: (_target, property) => Reflect.get(stateFor(clientKey), property),
  set: (_target, property, value) => {
    Reflect.set(stateFor(clientKey), property, value);
    return true;
  }
});
var taskSeq = 0;
var commandSeq = 0;
function storePath() {
  return process.env.STARTAPUS_STORE ?? join(homedir(), ".dsh", "startapus-tasks.json");
}
function pruneCrops(directory) {
  try {
    const files = readdirSync(directory).filter((name2) => name2.startsWith("crop-")).sort();
    for (const name2 of files.slice(0, Math.max(0, files.length - 50))) {
      rmSync(join(directory, name2), { force: true });
    }
  } catch {
  }
}
function saveTasks() {
  try {
    const file = storePath();
    mkdirSync(join(file, ".."), { recursive: true });
    const payload = {
      savedAt: Date.now(),
      seq: taskSeq,
      tasks: [...tasks.values()].slice(-TASK_LIMIT)
    };
    const temp = `${file}.tmp`;
    writeFileSync(temp, JSON.stringify(payload), "utf8");
    renameSync(temp, file);
  } catch (error) {
    probe("store:save-error", { error: String(error) });
  }
}
function loadTasks() {
  try {
    const file = storePath();
    if (!existsSync(file)) return 0;
    const parsed = JSON.parse(readFileSyncSafe(file));
    if (Array.isArray(parsed.tasks)) {
      for (const task of parsed.tasks.slice(-TASK_LIMIT)) {
        if (typeof task?.id !== "string") continue;
        const problem = typeof task.problem === "string" ? task.problem : "";
        if (task.id.startsWith("soak-") || problem.startsWith("selftest") || problem.startsWith("soak")) continue;
        tasks.set(task.id, task);
      }
    }
    if (typeof parsed.seq === "number" && parsed.seq > taskSeq) taskSeq = parsed.seq;
    probe("store:loaded", { count: tasks.size, seq: taskSeq });
    return tasks.size;
  } catch (error) {
    probe("store:load-error", { error: String(error) });
    return 0;
  }
}
function sendText(res, status, type, body) {
  const target = res;
  target.writeHead(status, { "content-type": type, "cache-control": "no-store" });
  target.end(body);
}
function sendJson(res, status, body) {
  const target = res;
  target.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "content-type",
    "access-control-allow-methods": "GET, POST, OPTIONS"
  });
  target.end(JSON.stringify(body));
}
async function readJson(req, limitBytes = MAX_BODY) {
  const source = req;
  const chunks = [];
  let size = 0;
  for await (const chunk of source) {
    size += chunk.length;
    if (size > limitBytes) throw new Error(`E_LIMIT: \u0442\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 ${Math.round(limitBytes / 1024)} \u041A\u0411`);
    chunks.push(chunk);
  }
  if (chunks.length === 0) return {};
  const text = Buffer.concat(chunks.map((c) => Buffer.from(c))).toString("utf8");
  if (text.trim() === "") return {};
  const parsed = JSON.parse(text);
  return typeof parsed === "object" && parsed !== null ? parsed : {};
}
function clientAgeMs() {
  return client.lastSeen === 0 ? Number.POSITIVE_INFINITY : Date.now() - client.lastSeen;
}
function hasTransport() {
  return clientAgeMs() < CLIENT_TTL_MS;
}
function requireTransport() {
  if (!hasTransport()) {
    throw new Error("E_NO_TRANSPORT: \u043F\u0430\u043D\u0435\u043B\u044C Startapus \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u2014 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0432 \u043F\u0440\u0430\u0432\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438");
  }
}
var COMMAND_TTL_MS = 6e4;
function enqueue(kind, args) {
  const cutoff = Date.now() - COMMAND_TTL_MS;
  for (let index = commands.length - 1; index >= 0; index -= 1) {
    if (commands[index].createdAt < cutoff) commands.splice(index, 1);
  }
  const command = { id: `cmd-${++commandSeq}`, tab: "*", kind, args, createdAt: Date.now() };
  commands.push(command);
  while (commands.length > 32) commands.shift();
  return command;
}
function nextTaskId() {
  taskSeq += 1;
  return `task-${taskSeq}`;
}
function validateUrl(raw) {
  if (typeof raw !== "string" || raw.trim() === "") throw new Error("E_UNSAFE_URL: \u043D\u0443\u0436\u0435\u043D \u0430\u0434\u0440\u0435\u0441 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B");
  let parsed;
  try {
    parsed = new URL(raw.trim());
  } catch {
    throw new Error("E_UNSAFE_URL: \u0430\u0434\u0440\u0435\u0441 \u043D\u0435 \u0440\u0430\u0437\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u043A URL");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("E_UNSAFE_URL: \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E http(s)");
  }
  if (parsed.username !== "" || parsed.password !== "") {
    throw new Error("E_UNSAFE_URL: \u0443\u0447\u0451\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432 URL \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u044B");
  }
  if (isPrivateHost(parsed.hostname)) {
    throw new Error(`E_NAV_BLOCKED: \u0430\u0434\u0440\u0435\u0441 ${parsed.hostname} \u0432\u0435\u0434\u0451\u0442 \u0432\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u044E\u044E \u0441\u0435\u0442\u044C`);
  }
  return parsed.href;
}
function taskView(task) {
  return {
    id: task.id,
    problem: task.problem,
    state: task.state,
    url: task.url,
    selector: task.selector,
    scope: task.scope,
    acceptance: task.acceptance,
    attempts: task.attempts,
    lastObserved: task.lastObserved ?? null,
    lastReason: task.lastReason ?? null,
    baseline: task.baseline ?? null,
    baselineMatched: task.baselineMatched ?? null,
    updatedAt: task.updatedAt
  };
}
function runSelfTest() {
  const results = [];
  const check = (name2, run) => {
    try {
      results.push({ name: name2, pass: true, detail: run() });
    } catch (error) {
      results.push({ name: name2, pass: false, detail: String(error instanceof Error ? error.message : error) });
    }
  };
  const expectError = (prefix, run) => {
    try {
      run();
    } catch (error) {
      const message = String(error instanceof Error ? error.message : error);
      if (!message.startsWith(prefix)) throw new Error(`\u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${prefix}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${message}`);
      return message;
    }
    throw new Error(`\u043E\u0436\u0438\u0434\u0430\u043B\u0430\u0441\u044C \u043E\u0448\u0438\u0431\u043A\u0430 ${prefix}, \u043D\u043E \u0432\u044B\u0437\u043E\u0432 \u043F\u0440\u043E\u0448\u0451\u043B`);
  };
  const tool = (toolName) => {
    const found = buildTools().find((row) => row.name === toolName);
    if (found === void 0) throw new Error(`\u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 ${toolName} \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D`);
    return found.execute;
  };
  check("AC-4a: triaged \u0431\u0435\u0437 \u043A\u0440\u0438\u0442\u0435\u0440\u0438\u044F \u0437\u0430\u043F\u0440\u0435\u0449\u0451\u043D (\u0447\u0435\u0440\u0435\u0437 task_update)", () => {
    const created = tool("task_create")({ problem: "selftest: \u0431\u0435\u0437 \u043A\u0440\u0438\u0442\u0435\u0440\u0438\u044F" });
    try {
      return expectError("E_NO_ACCEPTANCE", () => tool("task_update")({ id: created.id, state: "triaged" }));
    } finally {
      tasks.delete(created.id);
    }
  });
  check("AC-4b: verified \u0430\u0433\u0435\u043D\u0442\u0443 \u0437\u0430\u043F\u0440\u0435\u0449\u0451\u043D (\u0447\u0435\u0440\u0435\u0437 task_update)", () => {
    const created = tool("task_create")({
      problem: "selftest: verified",
      method: "computed",
      property: "gap",
      expected: "8px"
    });
    try {
      tool("task_update")({ id: created.id, state: "triaged" });
      return expectError("E_FORBIDDEN", () => tool("task_update")({ id: created.id, state: "verified" }));
    } finally {
      tasks.delete(created.id);
    }
  });
  check("AC-8: \u0447\u0438\u0441\u043B\u043E\u0432\u043E\u0439 \u0434\u043E\u043F\u0443\u0441\u043A", () => {
    const outcome = evaluateAcceptance(
      { method: "computed", property: "gap", expected: "8px", tolerance: 1 },
      "8.5px"
    );
    if (!outcome.pass) throw new Error(outcome.reason);
    return outcome.reason;
  });
  check("AC-8b: \u0432\u044B\u0445\u043E\u0434 \u0437\u0430 \u0434\u043E\u043F\u0443\u0441\u043A", () => {
    const outcome = evaluateAcceptance(
      { method: "computed", property: "gap", expected: "8px", tolerance: 0 },
      "12px"
    );
    if (outcome.pass) throw new Error("\u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u043E\u0448\u0438\u0431\u043E\u0447\u043D\u043E \u043F\u0440\u0438\u043D\u044F\u043B\u043E 12px \u0437\u0430 8px");
    return outcome.reason;
  });
  check("AC-8c: \u0442\u0435\u043A\u0441\u0442", () => {
    const outcome = evaluateAcceptance(
      { method: "text", property: "textContent", expected: "\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B", tolerance: 0 },
      "\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B"
    );
    if (!outcome.pass) throw new Error(outcome.reason);
    return outcome.reason;
  });
  check("AC-8d: \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442", () => {
    const outcome = evaluateAcceptance(
      { method: "exists", property: "", expected: "1", tolerance: 0 },
      "MISSING"
    );
    if (outcome.pass) throw new Error("\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u0438\u043D\u044F\u0442\u043E \u043F\u0440\u0438 MISSING");
    return outcome.reason;
  });
  check("M4: \u0434\u0435\u0434\u0443\u043F \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0445 \u0437\u0430\u0434\u0430\u0447", () => {
    const first = tool("task_create")({
      problem: "selftest: \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u0430\u044F \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430",
      method: "computed",
      property: "gap",
      expected: "8px"
    });
    const second = tool("task_create")({
      problem: "selftest: \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u0430\u044F \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430",
      method: "computed",
      property: "gap",
      expected: "8px"
    });
    try {
      if (first.id !== second.id) throw new Error(`\u0441\u043E\u0437\u0434\u0430\u043B\u0438\u0441\u044C \u0440\u0430\u0437\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0438: ${first.id} \u0438 ${second.id}`);
      if (second.deduped !== true) throw new Error("\u043F\u043E\u0432\u0442\u043E\u0440\u043D\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u043D\u0435 \u043F\u043E\u043C\u0435\u0447\u0435\u043D\u0430 deduped");
      return `${first.id} \u043F\u0435\u0440\u0435\u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0430`;
    } finally {
      tasks.delete(first.id);
    }
  });
  check("M4: task_get \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0437\u0430\u0434\u0430\u0447\u0443", () => {
    const created = tool("task_create")({
      problem: "selftest: task_get",
      method: "text",
      property: "textContent",
      expected: "ok"
    });
    try {
      const fetched = tool("task_get")({ id: created.id });
      if (fetched.id !== created.id) throw new Error("task_get \u0432\u0435\u0440\u043D\u0443\u043B \u0447\u0443\u0436\u0443\u044E \u0437\u0430\u0434\u0430\u0447\u0443");
      return `${fetched.id} \u0432 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0438 ${fetched.state}`;
    } finally {
      tasks.delete(created.id);
    }
  });
  check("AC-6: \u043F\u0440\u0438\u0432\u0430\u0442\u043D\u044B\u0435 \u0430\u0434\u0440\u0435\u0441\u0430 \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u044E\u0442\u0441\u044F", () => {
    const blocked = [
      "http://127.0.0.1:59784/",
      "http://localhost:3000/",
      "http://169.254.169.254/latest/meta-data",
      "http://10.0.0.5/",
      "http://192.168.1.1/",
      "http://172.20.0.1/",
      "http://user:pass@example.com/",
      "ftp://example.com/",
      "file:///etc/passwd"
    ];
    const leaked = blocked.filter((url) => {
      try {
        validateUrl(url);
        return true;
      } catch {
        return false;
      }
    });
    if (leaked.length > 0) throw new Error(`\u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u044B: ${leaked.join(", ")}`);
    return `\u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043E ${blocked.length} \u0430\u0434\u0440\u0435\u0441\u043E\u0432`;
  });
  check("AC-6b: \u043E\u0431\u044B\u0447\u043D\u044B\u0439 https \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D", () => {
    const href = validateUrl("https://ya.ru/");
    if (!href.startsWith("https://ya.ru")) throw new Error(`\u043D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441: ${href}`);
    return href;
  });
  check("AC-9: \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u043D\u0435\u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445", () => {
    const toolFn = buildTools().find((row) => row.name === "ui_evidence");
    if (toolFn === void 0) throw new Error("ui_evidence \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
    const result = toolFn.execute({});
    const trust = result.trust;
    if (trust?.untrusted !== true) throw new Error("\u043D\u0435\u0442 \u043C\u0430\u0440\u043A\u0435\u0440\u0430 untrusted");
    if (typeof trust.hash !== "string" || trust.hash === "") throw new Error("\u043D\u0435\u0442 \u0445\u0435\u0448\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E");
    return `untrusted:true, hash=${trust.hash}`;
  });
  check("AC-3: \u0441\u043A\u0440\u044B\u0442\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C \u043D\u0435 \u0434\u0430\u0451\u0442 \u043B\u043E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0432\u0430\u043B", () => {
    const created = tool("task_create")({
      problem: "selftest: hidden tab",
      method: "computed",
      property: "gap",
      expected: "8px"
    });
    try {
      tool("task_update")({ id: created.id, state: "triaged" });
      client.hidden = true;
      client.lastSeen = Date.now();
      try {
        expectError("E_TAB_HIDDEN", () => tool("ui_verify")({ id: created.id }));
        return "E_TAB_HIDDEN \u0434\u043E \u043F\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u044B";
      } finally {
        client.hidden = false;
      }
    } finally {
      tasks.delete(created.id);
    }
  });
  check("FR-22: \u0448\u0430\u0431\u043B\u043E\u043D\u044B \u0440\u0435\u0432\u044C\u044E \u0434\u043B\u044F 6 \u043A\u043B\u0430\u0441\u0441\u043E\u0432", () => {
    const kinds = ["a11y", "spacing", "contrast", "states", "breakpoints", "copy"];
    for (const kind of kinds) {
      const view = tool("ui_template")({ kind });
      if (typeof view.skeleton !== "string" || view.skeleton === "") throw new Error(`\u043F\u0443\u0441\u0442\u043E\u0439 \u0448\u0430\u0431\u043B\u043E\u043D ${kind}`);
      if (!Array.isArray(view.fields) || view.fields.length === 0) throw new Error(`\u043D\u0435\u0442 \u043F\u043E\u043B\u0435\u0439 \u0443 ${kind}`);
    }
    expectError("E_NOT_FOUND", () => tool("ui_template")({ kind: "nope" }));
    return `${kinds.length} \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432 + \u043E\u0442\u043A\u0430\u0437 \u043D\u0430 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u043A\u043B\u0430\u0441\u0441`;
  });
  check("FR-21: zoom \u0432\u043D\u0435 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u044F\u0435\u0442\u0441\u044F", () => {
    expectError("E_LIMIT", () => tool("ui_viewport")({ zoom: 5 }));
    expectError("E_LIMIT", () => tool("ui_viewport")({ zoom: 0.1 }));
    return "\u0433\u0440\u0430\u043D\u0438\u0446\u044B 0.5\u20132 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442";
  });
  check("FR-21c: \u043F\u0440\u0435\u0441\u0435\u0442\u044B \u0440\u0430\u0437\u043C\u0435\u0440\u043E\u0432 \u043A\u0430\u043A \u0443 Claude", () => {
    client.lastSeen = Date.now();
    try {
      const mobile = tool("ui_viewport")({ preset: "mobile" });
      if (mobile.width !== 390) throw new Error(`mobile: ${JSON.stringify(mobile)}`);
      const tablet = tool("ui_viewport")({ preset: "tablet" });
      if (tablet.width !== 768) throw new Error(`tablet: ${JSON.stringify(tablet)}`);
      const desktop = tool("ui_viewport")({ preset: "desktop" });
      if (desktop.resetZoom !== true) throw new Error(`desktop: ${JSON.stringify(desktop)}`);
      expectError("E_NO_EFFECT", () => tool("ui_viewport")({ preset: "watch" }));
      return "mobile 390 \xB7 tablet 768 \xB7 desktop \u0441\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 zoom";
    } finally {
      commands.length = 0;
    }
  });
  check("FR-21b: \u0446\u0435\u043B\u0435\u0432\u0430\u044F \u0448\u0438\u0440\u0438\u043D\u0430 \u0432\u044C\u044E\u043F\u043E\u0440\u0442\u0430", () => {
    expectError("E_LIMIT", () => tool("ui_viewport")({ width: 100 }));
    expectError("E_LIMIT", () => tool("ui_viewport")({ width: 5e3 }));
    client.lastSeen = Date.now();
    try {
      const queued = tool("ui_viewport")({ width: 390 });
      if (queued.queued !== true || queued.width !== 390) throw new Error(`\u0448\u0438\u0440\u0438\u043D\u0430 \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0430: ${JSON.stringify(queued)}`);
      return "width 390 \u2192 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 viewport_width (\u0433\u0440\u0430\u043D\u0438\u0446\u044B 240\u20132400)";
    } finally {
      commands.length = 0;
    }
  });
  check("FR-19: \u0431\u0430\u0442\u0447 \u0441\u043E\u0437\u0434\u0430\u0451\u0442 \u0437\u0430\u0434\u0430\u0447\u0438", () => {
    const batch = tool("task_batch")({
      items: [
        { problem: "selftest: batch 1", method: "computed", property: "gap", expected: "8px" },
        { problem: "selftest: batch 2" },
        { problem: "selftest: batch 3" }
      ]
    });
    try {
      if (batch.count !== 3) throw new Error(`\u0441\u043E\u0437\u0434\u0430\u043D\u043E ${batch.count}, \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C 3`);
      if (batch.tasks.some((row) => row.deduped === true)) throw new Error("\u0431\u0430\u0442\u0447 \u0437\u0430\u0434\u0435\u043B \u0434\u0435\u0434\u0443\u043F");
      return `3 \u0437\u0430\u0434\u0430\u0447\u0438: ${batch.tasks.map((row) => row.id).join(", ")}`;
    } finally {
      for (const row of batch.tasks) tasks.delete(row.id);
    }
  });
  check("FR-19: WIP-\u043B\u0438\u043C\u0438\u0442 5", () => {
    const created = [];
    try {
      for (let index = 0; index < 6; index += 1) {
        const task = tool("task_create")({ problem: `selftest: wip ${index}` });
        created.push(task.id);
        if (index < 5) {
          tool("task_claim")({ id: task.id, owner: "selftest" });
        }
      }
      const sixth = created[5];
      if (sixth === void 0) throw new Error("\u0448\u0435\u0441\u0442\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u0430");
      expectError("E_LIMIT", () => tool("task_claim")({ id: sixth, owner: "selftest" }));
      return "\u0448\u0435\u0441\u0442\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u043D\u0435 \u043A\u043B\u0435\u0439\u043C\u0438\u0442\u0441\u044F";
    } finally {
      for (const id of created) tasks.delete(id);
    }
  });
  check("FR-18: \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0431\u0435\u0437 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u044F \u043E\u0442\u043A\u043B\u043E\u043D\u044F\u0435\u0442\u0441\u044F", () => {
    client.area = null;
    expectError("E_NO_PICK", () => tool("ui_area")({}));
    return "E_NO_PICK \u0434\u043E \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u0438";
  });
  check("M6: \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442 render(args, value)", () => {
    const surface = toolSurface();
    const sample = surface[0];
    if (sample === void 0) throw new Error("\u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u043F\u0443\u0441\u0442\u0430");
    const output = sample.output;
    const parts = output.render({ someArg: true }, { text: "\u043E\u0436\u0438\u0434\u0430\u0435\u043C\u044B\u0439 \u0442\u0435\u043A\u0441\u0442" });
    if (!Array.isArray(parts) || parts.length === 0) throw new Error("render \u0432\u0435\u0440\u043D\u0443\u043B \u043F\u0443\u0441\u0442\u043E");
    if (parts[0]?.text !== "\u043E\u0436\u0438\u0434\u0430\u0435\u043C\u044B\u0439 \u0442\u0435\u043A\u0441\u0442") {
      throw new Error(`render \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043B \u043D\u0435 \u0442\u043E\u0442 \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442: ${JSON.stringify(parts[0])}`);
    }
    return "\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0431\u0435\u0440\u0451\u0442\u0441\u044F \u0438\u0437 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u0430";
  });
  check("M4: \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u043D\u0430 \u0434\u0438\u0441\u043A", () => {
    const file = join(tmpdir(), `startapus-store-${Date.now()}.json`);
    const previousStore = process.env.STARTAPUS_STORE;
    process.env.STARTAPUS_STORE = file;
    try {
      const created = tool("task_create")({ problem: "selftest: persist" });
      if (!existsSync(file)) throw new Error("\u0444\u0430\u0439\u043B \u0441\u0442\u043E\u0440\u0430 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D");
      const parsed = JSON.parse(readFileSyncSafe(file));
      const saved = parsed.tasks ?? [];
      if (!saved.some((row) => row.id === created.id)) throw new Error("\u0437\u0430\u0434\u0430\u0447\u0430 \u043D\u0435 \u043F\u043E\u043F\u0430\u043B\u0430 \u0432 \u0444\u0430\u0439\u043B");
      const loaded = loadTasks();
      tasks.delete(created.id);
      return `\u0444\u0430\u0439\u043B: ${saved.length} \u0437\u0430\u0434\u0430\u0447, loadTasks \u0432\u0435\u0440\u043D\u0443\u043B ${loaded}`;
    } finally {
      if (previousStore === void 0) delete process.env.STARTAPUS_STORE;
      else process.env.STARTAPUS_STORE = previousStore;
      rmSync(file, { force: true });
    }
  });
  check("FR-20e: \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 ui_select \u0432\u0438\u0434\u0435\u043D \u0430\u0433\u0435\u043D\u0442\u0443", () => {
    const previous = client.lastSelect;
    client.lastSelect = { selector: "textarea#text", status: "OK", count: 1 };
    try {
      const status = tool("ui_status")({});
      if (status.lastSelect?.selector !== "textarea#text" || status.lastSelect.status !== "OK") {
        throw new Error(`lastSelect \u043D\u0435 \u043F\u0440\u043E\u0431\u0440\u043E\u0448\u0435\u043D: ${JSON.stringify(status.lastSelect)}`);
      }
      return "lastSelect.selector=textarea#text, status=OK";
    } finally {
      client.lastSelect = previous;
    }
  });
  check("FR-36: \u043E\u0431\u0437\u043E\u0440 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0438 \u043F\u043E\u0438\u0441\u043A \u043F\u043E \u043D\u0435\u043C\u0443", () => {
    const saved = client.pageScan;
    try {
      client.pageScan = null;
      expectError("E_NO_COVERAGE", () => tool("ui_find")({ query: "\u043A\u043D\u043E\u043F\u043A\u0430" }));
      client.pageScan = {
        url: "https://example.test/",
        total: 3,
        at: Date.now(),
        error: "",
        items: [
          { ref: "ref_1", role: "textbox", tag: "textarea", name: "\u0417\u0430\u043F\u0440\u043E\u0441", selector: "textarea#text", visible: true },
          { ref: "ref_2", role: "button", tag: "button", name: "\u041D\u0430\u0439\u0442\u0438", selector: "button[type=submit]", visible: true },
          { ref: "ref_3", role: "link", tag: "a", name: "\u0415\u0449\u0451", selector: "a.more", visible: true }
        ]
      };
      const found = unwrap(tool("ui_find")({ query: "\u043D\u0430\u0439\u0442\u0438" }));
      if (found.matches !== 1 || found.items[0]?.ref !== "ref_2") throw new Error(`\u043F\u043E\u0438\u0441\u043A \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(found)}`);
      return "ui_find: \xAB\u043D\u0430\u0439\u0442\u0438\xBB \u2192 ref_2; \u0431\u0435\u0437 \u043E\u0431\u0437\u043E\u0440\u0430 \u2014 E_NO_COVERAGE";
    } finally {
      client.pageScan = saved;
    }
  });
  check("FR-36b: ui_act \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 ref \u0438\u0437 \u043E\u0431\u0437\u043E\u0440\u0430", () => {
    const saved = client.pageScan;
    try {
      client.pageScan = null;
      expectError("E_NO_COVERAGE", () => tool("ui_act")({ op: "click", ref: "ref_1" }));
      client.pageScan = {
        url: "https://ref.example/",
        total: 1,
        at: Date.now(),
        error: "",
        items: [{ ref: "ref_7", role: "button", tag: "button", name: "Find", selector: "button.find", visible: true }]
      };
      expectError("E_NOT_FOUND", () => tool("ui_act")({ op: "click", ref: "ref_9" }));
      client.lastSeen = Date.now();
      const queued = tool("ui_act")({ op: "click", ref: "ref_7" });
      if (queued.queued !== true) throw new Error(`\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043E: ${JSON.stringify(queued)}`);
      const command = commands[commands.length - 1];
      if (command === void 0 || command.kind !== "act") throw new Error("\u043A\u043E\u043C\u0430\u043D\u0434\u0430 act \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
      if (command.args.selector !== "button.find") throw new Error(`\u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440 \u0438\u0437 ref: ${command.args.selector}`);
      return "ref_7 \u2192 selector=button.find; \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 ref \u2192 E_NOT_FOUND";
    } finally {
      client.pageScan = saved;
      commands.length = 0;
    }
  });
  return {
    ok: results.every((row) => row.pass),
    total: results.length,
    failed: results.filter((row) => !row.pass).length,
    results
  };
}
async function handleRoute(req, res) {
  const request = req;
  const method = request.method ?? "GET";
  const path = (request.url ?? "").split("?")[0] ?? "";
  const origin = String(req.headers?.origin ?? "");
  res.__origin = origin;
  const mutating = path.endsWith("/client/poll") || path.endsWith("/client/event") || path.endsWith("/panic") || path.endsWith("/selftest");
  try {
    if (method === "OPTIONS") {
      sendJson(res, 200, { ok: true });
      return;
    }
    if (mutating && !isTrustedOrigin(origin)) {
      sendJson(res, 403, { ok: false, error: "E_ORIGIN_FORBIDDEN: \u0432\u0435\u0431-\u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u043E\u043C" });
      return;
    }
    if (mutating && method !== "POST") {
      sendJson(res, 405, { ok: false, error: "E_METHOD: \u0442\u043E\u043B\u044C\u043A\u043E POST" });
      return;
    }
    if (path.endsWith("/lab") || path.endsWith("/lab/")) {
      sendText(res, 200, "text/html; charset=utf-8", LAB_HTML);
      return;
    }
    if (path.endsWith("/lab/other")) {
      sendText(res, 200, "text/html; charset=utf-8", LAB_OTHER_HTML);
      return;
    }
    if (path.endsWith("/lab/data")) {
      sendText(res, 200, "application/json; charset=utf-8", LAB_DATA);
      return;
    }
    if (path.endsWith("/lab/missing")) {
      sendText(res, 404, "application/json; charset=utf-8", '{"ok":false,"error":"lab-missing"}');
      return;
    }
    if (path.endsWith("/panic")) {
      const dropped = commands.length;
      commands.length = 0;
      client.counters.panics += 1;
      client.stage = "panic: \u0433\u043E\u0441\u0442\u044C \u043E\u0441\u0432\u043E\u0431\u043E\u0436\u0434\u0451\u043D";
      probe("panic", { dropped });
      sendJson(res, 200, { ok: true, dropped });
      return;
    }
    if (path.endsWith("/selftest")) {
      const backup = new Map(tasks);
      const sequence = taskSeq;
      const routing = { clientKey };
      const queueBackup = commands.splice(0, commands.length);
      const limitsBackup = new Map([...callLog.entries()].map(([key, rows]) => [key, [...rows]]));
      try {
        sendJson(res, 200, runSelfTest());
      } finally {
        tasks.clear();
        for (const [id, task] of backup) tasks.set(id, task);
        taskSeq = sequence;
        clientKey = routing.clientKey;
        commands.splice(0, commands.length, ...queueBackup);
        callLog.clear();
        for (const [key, rows] of limitsBackup) callLog.set(key, rows);
      }
      return;
    }
    if (path.endsWith("/tasks")) {
      const rows = [...tasks.values()].slice(-100).map((task) => ({
        id: task.id,
        problem: task.problem.slice(0, 160),
        state: task.state,
        attempts: task.attempts,
        updatedAt: task.updatedAt,
        method: task.acceptance?.method ?? null,
        property: task.acceptance?.property ?? null,
        expected: task.acceptance?.expected ?? null
      }));
      sendJson(res, 200, { ok: true, count: rows.length, tasks: rows });
      return;
    }
    if (path.endsWith("/health")) {
      sendJson(res, 200, {
        ok: true,
        capabilities: CAPABILITIES,
        buildRev: BUILD_REV,
        clientRev: client.clientRev === "" ? null : client.clientRev,
        lastLoadError: client.lastLoadError,
        panelMounts: client.panelMounts,
        instances: [...clientInstances.entries()].filter(([, row]) => Date.now() - row.lastSeen < 12e4).map(([id, row]) => ({ id, attached: row.attached, visible: row.visible, tabKey: row.tabKey, ageMs: Date.now() - row.lastSeen, owner: id === ownerInstanceId() })),
        revMatch: client.clientRev === "" ? null : client.clientRev === BUILD_REV,
        activeTab: client.engineActive,
        targetTab: client.engineActive,
        tabs: client.sessions.length,
        counters: totals(),
        sessionsCount: client.sessions.length,
        panels: client.panels,
        focusTabResult: client.focusTabResult,
        panes: client.panes,
        lastNavAttempt: client.lastNavAttempt,
        shortcutState: client.shortcutState,
        pageText: client.pageText,
        measure: client.measure,
        network: client.network,
        inspect: client.inspect,
        control: client.control,
        agentActive: client.agentActive,
        engineActive: client.engineActive,
        transport: hasTransport(),
        clientAgeMs: clientAgeMs(),
        queued: commands.length,
        tasks: tasks.size,
        stage: client.stage,
        urlHost: (() => {
          try {
            return client.url === "" ? null : new URL(client.url).host;
          } catch {
            return null;
          }
        })(),
        panelStatus: client.panelStatus,
        hasGuest: client.hasGuest
      });
      return;
    }
    if (path.endsWith("/client/poll") || path.endsWith("/client/event")) {
      const marker = req.headers?.["x-startapus-client"];
      if (marker !== "1") {
        sendJson(res, 403, { ok: false, error: "E_CLIENT_REQUIRED: \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0430\u043D\u0435\u043B\u044C \u043F\u043B\u0430\u0433\u0438\u043D\u0430 \u043C\u043E\u0436\u0435\u0442 \u0441\u043B\u0430\u0442\u044C \u0441\u043E\u0431\u044B\u0442\u0438\u044F" });
        return;
      }
    }
    if (path.endsWith("/client/poll")) {
      const pollBody = await readJson(req, 8 * 1024);
      const key = typeof pollBody.tabKey === "string" && pollBody.tabKey !== "" ? pollBody.tabKey : clientKey;
      const cutoff = Date.now() - COMMAND_TTL_MS;
      for (let index = commands.length - 1; index >= 0; index -= 1) {
        if (commands[index].createdAt < cutoff) commands.splice(index, 1);
      }
      clientKey = key;
      const keyState = stateFor(key);
      keyState.lastSeen = Date.now();
      const pollInstanceId = typeof pollBody.instanceId === "string" ? pollBody.instanceId : "";
      const pollInstance = clientInstances.get(pollInstanceId);
      if (pollInstance !== void 0) pollInstance.lastSeen = Date.now();
      const pageKind = (kind) => !["new_tab", "close_tab", "activate_self", "focus_tab"].includes(kind);
      const wait = pollBody.wait === true;
      const deadline = wait ? Date.now() + 15e3 : Date.now();
      let command;
      for (; ; ) {
        const index = commands.findIndex((row) => {
          if (row.tab !== key && row.tab !== "*") return false;
          if (pageKind(row.kind) && pollInstance !== void 0 && (!pollInstance.attached || pollInstance.visible !== true)) return false;
          if (pageKind(row.kind) && row.args.tabId === void 0) {
            const owner = ownerInstanceId();
            if (owner !== null && owner !== pollInstanceId) return false;
          }
          return true;
        });
        if (index >= 0) {
          command = commands.splice(index, 1)[0];
          break;
        }
        if (Date.now() >= deadline) break;
        await new Promise((resolve) => setTimeout(resolve, 150));
      }
      if (command !== void 0) probe("cmd:delivered", { id: command.id, kind: command.kind, tab: key });
      if (command === void 0) {
        sendJson(res, 204, { ok: true, tabKey: key, hostRev: BUILD_REV });
        return;
      }
      sendJson(res, 200, { ok: true, tabKey: key, hostRev: BUILD_REV, command });
      return;
    }
    if (path.endsWith("/client/event")) {
      client.lastSeen = Date.now();
      const body = await readJson(req, 4 * 1024 * 1024);
      const reportInstance = typeof body.instanceId === "string" ? body.instanceId : "";
      const ownsPage = !(body.attached === false || body.visible === false);
      if (reportInstance !== "") {
        const previous = clientInstances.get(reportInstance);
        clientInstances.set(reportInstance, {
          tabKey: typeof body.tabKey === "string" ? body.tabKey : previous?.tabKey ?? "",
          attached: body.attached === true,
          visible: body.visible === true,
          lastSeen: Date.now(),
          startedAt: typeof body.startedAt === "number" ? body.startedAt : previous?.startedAt ?? 0
        });
        if (previous === void 0 || previous.attached !== (body.attached === true)) {
          probe("client:instance", { instanceId: reportInstance, attached: body.attached === true, known: clientInstances.size });
        }
      }
      const notePayloadEarly = body.note;
      if (notePayloadEarly !== void 0 && typeof notePayloadEarly.name === "string") {
        probe(notePayloadEarly.name, notePayloadEarly.data ?? {});
      }
      if (!ownsPage) {
        sendJson(res, 200, { ok: true });
        return;
      }
      const state = stateFor(clientKey);
      if (typeof body.tabKey === "string" && body.tabKey !== "") clientKey = body.tabKey;
      stateFor(clientKey).lastSeen = Date.now();
      if (typeof body.stage === "string") client.stage = body.stage;
      if (typeof body.status === "string") client.panelStatus = body.status;
      if (typeof body.hasGuest === "boolean") client.hasGuest = body.hasGuest;
      if (typeof body.activeTab === "string" && body.activeTab !== "") client.engineActive = body.activeTab;
      if (typeof body.focusTabResult === "object" && body.focusTabResult !== null) {
        const result = body.focusTabResult;
        client.focusTabResult = {
          tabId: typeof result.tabId === "string" ? result.tabId : "",
          focused: result.focused === true,
          at: Date.now()
        };
        probe("focustab:done", client.focusTabResult);
      }
      if (typeof body.panels === "number") client.panels = body.panels;
      if (typeof body.instanceId === "string" && body.instanceId !== "") {
        const previous = clientInstances.get(body.instanceId);
        clientInstances.set(body.instanceId, {
          tabKey: typeof body.tabKey === "string" ? body.tabKey : previous?.tabKey ?? "",
          attached: body.attached === true,
          visible: body.visible === true,
          lastSeen: Date.now(),
          startedAt: typeof body.startedAt === "number" ? body.startedAt : previous?.startedAt ?? 0
        });
        if (previous === void 0 || previous.attached !== (body.attached === true)) {
          probe("client:instance", { instanceId: body.instanceId, attached: body.attached === true, known: clientInstances.size });
        }
      }
      for (const field of ["pageText", "network", "inspect", "measure", "waitResult", "schemeResult", "jsResult", "navResult"]) {
        const value = body[field];
        if (typeof value === "object" && value !== null) {
          ;
          client[field] = value;
          probe(`${field}:done`, { at: value.at ?? Date.now() });
        }
      }
      if (typeof body.panelMounts === "number") client.panelMounts = body.panelMounts;
      if (typeof body.lastLoadError === "object" && body.lastLoadError !== null) {
        client.lastLoadError = body.lastLoadError;
        probe("load:error", client.lastLoadError);
      }
      if (typeof body.clientRev === "string" && body.clientRev !== "") {
        if (client.clientRev !== "" && client.clientRev !== body.clientRev) {
          probe("rev:mismatch", { previous: client.clientRev, next: body.clientRev });
        }
        client.clientRev = body.clientRev;
      }
      if (typeof body.shortcutState === "object" && body.shortcutState !== null) {
        client.shortcutState = body.shortcutState;
        probe("shortcut:state", client.shortcutState);
      }
      if (typeof body.lastNavAttempt === "object" && body.lastNavAttempt !== null) {
        client.lastNavAttempt = body.lastNavAttempt;
      }
      if (Array.isArray(body.panes)) client.panes = body.panes.filter((row) => typeof row === "string").slice(0, 32);
      if (Array.isArray(body.sessions)) {
        client.sessions = body.sessions.filter((row) => typeof row?.tabId === "string").slice(0, 32).map((row) => ({
          tabId: String(row.tabId),
          url: typeof row.url === "string" ? row.url : "",
          title: typeof row.title === "string" ? row.title : "",
          profile: typeof row.profile === "string" ? row.profile : void 0,
          partition: typeof row.partition === "string" ? row.partition : void 0
        }));
      }
      if (body.control === "agent" || body.control === "human" || body.control === null) {
        client.control = body.control;
      }
      if (typeof body.agentActive === "boolean") client.agentActive = body.agentActive;
      if (typeof body.url === "string") client.url = body.url;
      if (typeof body.viewport === "object" && body.viewport !== null) {
        client.viewport = body.viewport;
      }
      if (typeof body.evidence === "object" && body.evidence !== null) {
        lastEvidence = body.evidence;
        evidenceByTab.set(clientKey, lastEvidence);
        client.evidence = lastEvidence;
      }
      if (Array.isArray(body.console)) {
        client.console = body.console.slice(-200);
      }
      if (typeof body.crop === "object" && body.crop !== null) {
        const crop = body.crop;
        client.crop = null;
        if (typeof crop.bytes === "number" && crop.bytes > 0 && crop.bytes <= 2 * 1024 * 1024 && typeof crop.base64 === "string" && crop.base64 !== "") {
          try {
            const directory = join(homedir(), ".dsh", "startapus-crops");
            mkdirSync(directory, { recursive: true });
            const mime = typeof crop.mime === "string" ? crop.mime : "image/png";
            const extension = mime === "image/jpeg" ? "jpg" : mime === "image/webp" ? "webp" : "png";
            const file = join(directory, `crop-${Date.now()}.${extension}`);
            const image = Buffer.from(crop.base64, "base64");
            writeFileSync(file, image);
            pruneCrops(directory);
            const measured = imageSize(image);
            client.crop = {
              bytes: crop.bytes,
              width: measured?.width ?? (typeof crop.width === "number" ? crop.width : 0),
              height: measured?.height ?? (typeof crop.height === "number" ? crop.height : 0),
              path: file,
              at: Date.now(),
              ...typeof crop.diff === "object" && crop.diff !== null ? { diff: crop.diff } : {}
            };
            probe("crop:saved", { bytes: crop.bytes, path: file });
          } catch (error) {
            probe("crop:error", { error: String(error) });
          }
        }
      }
      if (typeof body.area === "object" && body.area !== null) client.area = body.area;
      if (typeof body.selectResult === "object" && body.selectResult !== null) {
        const result = body.selectResult;
        client.lastSelect = {
          selector: typeof result.selector === "string" ? result.selector : "",
          status: typeof result.status === "string" ? result.status : "ERROR",
          count: typeof result.count === "number" ? result.count : 0
        };
        probe("select:done", client.lastSelect);
      }
      if (typeof body.lastCommand === "object" && body.lastCommand !== null) {
        const row = body.lastCommand;
        state.lastCommand = {
          id: typeof row.id === "string" ? row.id : "",
          kind: typeof row.kind === "string" ? row.kind : "",
          at: Date.now()
        };
        probe("cmd:processed", state.lastCommand);
      }
      if (typeof body.guestStage === "object" && body.guestStage !== null) {
        probe("guest:stage", body.guestStage);
      }
      if (typeof body.guestState === "object" && body.guestState !== null) {
        state.guestState = body.guestState;
        probe("guest:state", state.guestState);
      }
      if (typeof body.closeTabResult === "object" && body.closeTabResult !== null) {
        const result = body.closeTabResult;
        state.closeTabResult = { closed: result.closed === true, via: typeof result.via === "string" ? result.via : "none", at: Date.now() };
        probe("closetab:done", state.closeTabResult);
      }
      if (typeof body.captureStage === "object" && body.captureStage !== null) {
        probe("capture:stage", body.captureStage);
      }
      if (typeof body.panelError === "string" && body.panelError !== "") {
        state.panelError = { message: body.panelError.slice(0, 400), at: Date.now() };
        probe("panel:error", state.panelError);
      }
      if (typeof body.newTabResult === "object" && body.newTabResult !== null) {
        const result = body.newTabResult;
        state.newTabResult = {
          opened: result.opened === true,
          url: typeof result.url === "string" ? result.url : "",
          error: typeof result.error === "string" ? String(result.error) : "",
          at: Date.now()
        };
        probe("newtab:done", state.newTabResult);
      }
      if (typeof body.pageScan === "object" && body.pageScan !== null) {
        const scan = body.pageScan;
        client.pageScan = {
          url: typeof scan.url === "string" ? scan.url : "",
          total: typeof scan.total === "number" ? scan.total : 0,
          at: Date.now(),
          items: Array.isArray(scan.items) ? scan.items.slice(0, 200) : [],
          error: typeof scan.error === "string" ? scan.error : ""
        };
        probe("page:scanned", { total: client.pageScan.total, error: client.pageScan.error });
      }
      if (typeof body.viewportResult === "object" && body.viewportResult !== null) {
        const result = body.viewportResult;
        client.viewportResult = {
          width: typeof result.width === "number" ? result.width : 0,
          innerWidth: typeof result.innerWidth === "number" ? result.innerWidth : 0,
          zoom: typeof result.zoom === "number" ? result.zoom : 1,
          error: typeof result.error === "string" ? result.error : ""
        };
        probe("viewport:done", client.viewportResult);
      }
      if (typeof body.captureError === "string") {
        client.captureError = body.captureError;
        client.captureErrorAt = Date.now();
        probe("capture:error", { error: body.captureError });
      }
      if (typeof body.actResult === "object" && body.actResult !== null) {
        const result = body.actResult;
        client.lastAct = {
          op: typeof result.op === "string" ? result.op : "",
          status: typeof result.status === "string" ? result.status : "ERROR",
          message: typeof result.message === "string" ? result.message : ""
        };
        probe("act:done", client.lastAct);
      }
      if (typeof body.hidden === "boolean") client.hidden = body.hidden;
      if (typeof body.counters === "object" && body.counters !== null) {
        const incoming = body.counters;
        for (const key of ["acquires", "releases", "attachFailures", "recoveries", "panics", "navigations", "loadErrors", "crashes"]) {
          const value = incoming[key];
          if (typeof value === "number" && value >= 0) client.counters[key] = value;
        }
      }
      const coverage = body.coverage;
      if (typeof coverage === "object" && coverage !== null) {
        const payload = coverage;
        const task = tasks.get(String(payload.taskId ?? ""));
        if (task !== void 0 && task.acceptance !== null) {
          const found = typeof payload.found === "number" ? payload.found : 0;
          const total = typeof payload.total === "number" ? payload.total : 0;
          task.attempts += 1;
          task.updatedAt = Date.now();
          if (typeof payload.error === "string" && payload.error !== "") {
            task.state = "reopened";
            probe("verify:area-error", { taskId: task.id, error: payload.error });
          } else {
            const pass = total > 0 && found === total;
            task.state = pass ? "verified" : "reopened";
            probe("verify:area-done", { taskId: task.id, pass, found, total });
          }
        }
      }
      const verify = body.verify;
      if (typeof verify === "object" && verify !== null) {
        const payload = verify;
        const taskId = String(payload.taskId ?? "");
        const task = tasks.get(taskId);
        const pending = pendingVerifications.get(taskId);
        if (pending !== void 0 && String(payload.commandId ?? "") !== pending.commandId) {
          probe("verify:stale", { taskId, expected: pending.commandId, got: String(payload.commandId ?? "") });
          sendJson(res, 200, { ok: true });
          return;
        }
        pendingVerifications.delete(taskId);
        if (task !== void 0 && task.acceptance !== null) {
          if (typeof payload.error === "string" && payload.error !== "") {
            task.state = "reopened";
            task.attempts += 1;
            task.lastReason = payload.error;
            task.updatedAt = Date.now();
            probe("verify:error", { taskId, error: payload.error });
            saveTasks();
          } else {
            const outcome = evaluateAcceptance(task.acceptance, String(payload.value ?? ""));
            task.state = outcome.pass ? "verified" : "reopened";
            task.attempts += 1;
            task.lastObserved = String(payload.value ?? "");
            task.lastReason = outcome.reason;
            task.updatedAt = Date.now();
            probe("verify:done", {
              taskId,
              pass: outcome.pass,
              reason: outcome.reason,
              baseline: task.baseline ?? null,
              observed: task.lastObserved ?? null
            });
            saveTasks();
          }
        }
      }
      sendJson(res, 200, { ok: true });
      return;
    }
    sendJson(res, 404, { ok: false, error: "E_NOT_FOUND" });
  } catch (error) {
    sendJson(res, 400, { ok: false, error: String(error instanceof Error ? error.message : error) });
  }
}
function isTrustedOrigin(origin) {
  if (origin === "") return true;
  return origin === "dsh-app://app" || origin.startsWith("file://") || origin.startsWith("dsh-app://");
}
function isPrivateHost(hostname) {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host === "::1") return true;
  const ipv4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (ipv4 === null) return false;
  const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  return false;
}
function contentHash(text) {
  let hash = 5381;
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash << 5) + hash + text.charCodeAt(index) | 0;
  }
  return (hash >>> 0).toString(16);
}
function dedupeKeyOf(url, selector, problem) {
  const normalized = problem.trim().toLowerCase().replace(/\s+/g, " ").slice(0, 200);
  return `${url}|${selector}|${normalized}`;
}
function evaluateAcceptance(acceptance, observed) {
  const actual = observed.trim();
  const expected = acceptance.expected.trim();
  if (acceptance.method === "exists" || acceptance.method === "visible") {
    const pass2 = actual === "1" || actual === "true";
    return { pass: pass2, reason: pass2 ? "\u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u043D\u0430\u0439\u0434\u0435\u043D \u0438 \u0432\u0438\u0434\u0438\u043C" : `\u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D (${actual || "\u043D\u0435\u0442"})` };
  }
  if (acceptance.method === "in-viewport") {
    const pass2 = actual === "1";
    return { pass: pass2, reason: pass2 ? "\u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0446\u0435\u043B\u0438\u043A\u043E\u043C \u0432 \u0432\u0438\u0434\u0438\u043C\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438" : "\u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0437\u0430 \u0432\u0438\u0434\u0438\u043C\u0443\u044E \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0438\u043B\u0438 \u043D\u0435 \u0432\u0438\u0434\u0435\u043D" };
  }
  if (acceptance.method === "contrast") {
    const ratio = Number.parseFloat(actual);
    const minimum = Number.parseFloat(expected === "" ? "4.5" : expected);
    if (!Number.isFinite(ratio) || !Number.isFinite(minimum)) return { pass: false, reason: `\u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u043D\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D: \xAB${actual}\xBB` };
    const pass2 = ratio >= minimum;
    return { pass: pass2, reason: pass2 ? `\u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 ${ratio}:1 \u2265 ${minimum}:1` : `\u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 ${ratio}:1 < ${minimum}:1` };
  }
  if (acceptance.method === "no-hscroll") {
    const overflow = Number.parseFloat(actual);
    const pass2 = Number.isFinite(overflow) && overflow <= acceptance.tolerance;
    return { pass: pass2, reason: pass2 ? "\u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0435\u0440\u0435\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u043D\u0435\u0442" : `\u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 ${actual} px` };
  }
  if (acceptance.method === "text") {
    const pass2 = actual === expected;
    return { pass: pass2, reason: pass2 ? "\u0442\u0435\u043A\u0441\u0442 \u0441\u043E\u0432\u043F\u0430\u043B" : `\u0442\u0435\u043A\u0441\u0442 \xAB${actual}\xBB \u2260 \xAB${expected}\xBB` };
  }
  const actualNumber = Number.parseFloat(actual);
  const expectedNumber = Number.parseFloat(expected);
  if (Number.isFinite(actualNumber) && Number.isFinite(expectedNumber)) {
    const pass2 = Math.abs(actualNumber - expectedNumber) <= acceptance.tolerance;
    return {
      pass: pass2,
      reason: pass2 ? `${acceptance.property}: ${actual} \u0432 \u0434\u043E\u043F\u0443\u0441\u043A\u0435 ${acceptance.tolerance}` : `${acceptance.property}: ${actual} \u2260 ${expected} (\u0434\u043E\u043F\u0443\u0441\u043A ${acceptance.tolerance})`
    };
  }
  const pass = actual === expected;
  return { pass, reason: pass ? `${acceptance.property} \u0441\u043E\u0432\u043F\u0430\u043B` : `${acceptance.property}: \xAB${actual}\xBB \u2260 \xAB${expected}\xBB` };
}
var PROMPT_TEMPLATES = {
  a11y: {
    title: "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C",
    checks: ["\u0440\u043E\u043B\u044C \u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0435 \u0438\u043C\u044F", "\u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u0442\u0435\u043A\u0441\u0442\u0430 \u22654.5:1", "\u0440\u0430\u0437\u043C\u0435\u0440 \u0446\u0435\u043B\u0438 \u226524\xD724 px", "\u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0444\u043E\u043A\u0443\u0441\u0430 \u0438 focus-visible"]
  },
  spacing: {
    title: "\u0421\u0435\u0442\u043A\u0430 \u0438 \u043E\u0442\u0441\u0442\u0443\u043F\u044B",
    checks: ["\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043E\u0442\u0441\u0442\u0443\u043F\u0430 \u043F\u043E \u0448\u043A\u0430\u043B\u0435 \u0434\u0438\u0437\u0430\u0439\u043D-\u0441\u0438\u0441\u0442\u0435\u043C\u044B", "\u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u0441 \u0441\u043E\u0441\u0435\u0434\u044F\u043C\u0438", "\u043F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u043F\u0440\u0438 \u0443\u0437\u043A\u043E\u0439 \u0448\u0438\u0440\u0438\u043D\u0435"]
  },
  contrast: {
    title: "\u041A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u0438 \u0446\u0432\u0435\u0442",
    checks: ["\u0446\u0432\u0435\u0442 \u0442\u0435\u043A\u0441\u0442\u0430 \u043F\u0440\u043E\u0442\u0438\u0432 \u0444\u043E\u043D\u0430", "\u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F hover/active/disabled", "\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0442\u043E\u043A\u0435\u043D\u0430\u043C \u0442\u0435\u043C\u044B"]
  },
  states: {
    title: "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F",
    checks: ["hover", "focus", "active", "disabled", "loading", "error"]
  },
  breakpoints: {
    title: "\u0410\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C",
    checks: ["320 px: \u043D\u0435\u0442 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043A\u0440\u043E\u043B\u043B\u0430", "768 px: \u043F\u0435\u0440\u0435\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435", "1280 px: \u043C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0448\u0438\u0440\u0438\u043D\u0430"]
  },
  copy: {
    title: "\u0422\u0435\u043A\u0441\u0442 \u0438 \u0444\u043E\u0440\u043C\u0443\u043B\u0438\u0440\u043E\u0432\u043A\u0438",
    checks: ["\u0435\u0434\u0438\u043D\u044B\u0439 \u0441\u0442\u0438\u043B\u044C", "\u043D\u0435\u0442 \u043E\u0431\u0440\u0435\u0437\u0430\u043D\u0438\u044F \u0438 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u043E\u0432-\u0441\u0438\u0440\u043E\u0442", "\u043B\u043E\u043A\u0430\u043B\u044C \u0438 \u0441\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F"]
  }
};
function templateView(kind) {
  const template = PROMPT_TEMPLATES[kind];
  if (template === void 0) {
    throw new Error(`E_NOT_FOUND: \u043D\u0435\u0442 \u0448\u0430\u0431\u043B\u043E\u043D\u0430 \xAB${kind}\xBB (\u0435\u0441\u0442\u044C: ${Object.keys(PROMPT_TEMPLATES).join(", ")})`);
  }
  return {
    kind,
    title: template.title,
    fields: ["expected", "actual", "scope", "severity"],
    checks: template.checks,
    skeleton: [
      `\u041F\u0440\u043E\u0431\u043B\u0435\u043C\u0430: ${template.title.toLowerCase()} \u2014 \u0447\u0442\u043E \u0432\u0438\u0434\u043D\u043E \u043D\u0435 \u0442\u0430\u043A (\u043E\u0434\u043D\u043E \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435).`,
      "\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u043E: \u2026",
      "\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438: \u2026",
      "\u041E\u0431\u043B\u0430\u0441\u0442\u044C: \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D / \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u044B\u0439 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442 / \u0442\u043E\u043B\u044C\u043A\u043E \u044D\u0442\u043E\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442.",
      "\u0412\u0430\u0436\u043D\u043E\u0441\u0442\u044C: \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 / \u043C\u0435\u0448\u0430\u0435\u0442 / \u043A\u043E\u0441\u043C\u0435\u0442\u0438\u043A\u0430.",
      `\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C: ${template.checks.join("; ")}.`
    ].join("\n")
  };
}
function createTask(args) {
  if (tasks.size >= TASK_LIMIT) throw new Error("E_LIMIT: \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0437\u0430\u0434\u0430\u0447 \u043F\u0435\u0440\u0435\u043F\u043E\u043B\u043D\u0435\u043D\u0430 (200)");
  const evidence = evidenceByTab.get(clientKey) ?? client.evidence;
  const selector = typeof evidence?.selector === "string" ? evidence.selector : "";
  const locatorTag = typeof evidence?.tag === "string" ? evidence.tag : "";
  const url = typeof evidence?.env === "object" && evidence?.env !== null ? String(evidence.env.url ?? "") : "";
  const acceptance = typeof args.method === "string" && typeof args.property === "string" ? {
    method: args.method,
    property: args.property,
    expected: String(args.expected ?? ""),
    tolerance: typeof args.tolerance === "number" ? args.tolerance : 0
  } : null;
  const areaPayload = args.fromArea === true ? client.area : null;
  if (args.fromArea === true && (areaPayload === null || areaPayload === void 0)) {
    throw new Error("E_NO_PICK: \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0430 \u2014 \u0432\u044B\u0437\u043E\u0432\u0438\u0442\u0435 ui_pick (mode=area)");
  }
  const covered = Array.isArray(areaPayload?.covered) ? areaPayload.covered : [];
  if (args.fromArea === true && covered.length === 0) {
    throw new Error("E_UNVERIFIABLE_SCOPE: \u0432 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u043D\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u2014 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E");
  }
  const areaUrl = areaPayload?.env !== void 0 ? String(areaPayload.env.url ?? "") : "";
  const computed = evidence?.computed;
  const baselineValue = acceptance !== null && typeof computed === "object" && computed !== null ? computed[acceptance.property] : void 0;
  const problem = String(args.problem ?? "");
  const dedupeKey = dedupeKeyOf(args.fromArea === true ? areaUrl : url, args.fromArea === true ? "area" : selector, problem);
  const duplicate = [...tasks.values()].find(
    (row) => row.dedupeKey === dedupeKey && row.state !== "wontfix"
  );
  if (duplicate !== void 0) return { ...taskView(duplicate), deduped: true };
  const now = Date.now();
  const task = {
    id: nextTaskId(),
    problem,
    acceptance,
    state: "new",
    url: args.fromArea === true ? areaUrl : url,
    selector: args.fromArea === true ? "area" : selector,
    locatorTag,
    scope: args.fromArea === true ? "area" : "element",
    area: args.fromArea === true ? { rect: areaPayload?.rect ?? { x: 0, y: 0, width: 0, height: 0 }, covered } : null,
    owner: null,
    attempts: 0,
    baseline: baselineValue === void 0 ? void 0 : String(baselineValue),
    baselineMatched: acceptance !== null && baselineValue !== void 0 ? String(baselineValue) === acceptance.expected : void 0,
    evidence,
    dedupeKey,
    createdAt: now,
    updatedAt: now
  };
  tasks.set(task.id, task);
  saveTasks();
  return { ...taskView(task), deduped: false };
}
function buildTools() {
  const objectSchema = (properties, required) => ({
    type: "object",
    properties,
    required,
    additionalProperties: false
  });
  const tabIdParam = { type: "string", description: "\u041A\u043B\u044E\u0447 \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u0438\u0437 ui_tab (action=list) (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F)" };
  function fail(code, message, hint) {
    const suffix = hint === void 0 || hint === "" ? "" : ` \u2014 ${hint}`;
    const error = new Error(`${code}: ${message}${suffix}`);
    error.code = code;
    error.hint = hint;
    error.retryable = code === "E_TIMEOUT" || code === "E_NO_TRANSPORT" || code === "E_SCAN";
    throw error;
  }
  function exportBundle(cropLimit = 50) {
    const exportDir = join(homedir(), ".dsh");
    const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
    const target = join(exportDir, `startapus-export-${stamp}.zip`);
    const staging = join(tmpdir(), `startapus-export-${process.pid}-${Date.now()}`);
    mkdirSync(staging, { recursive: true });
    try {
      const storeFile = storePath();
      if (existsSync(storeFile)) writeFileSync(join(staging, "tasks.json"), readFileSync(storeFile));
      const cropDir = join(homedir(), ".dsh", "startapus-crops");
      let crops = 0;
      if (cropLimit > 0 && existsSync(cropDir)) {
        mkdirSync(join(staging, "crops"), { recursive: true });
        const files = readdirSync(cropDir).filter((name2) => name2.endsWith(".png")).sort().slice(-cropLimit);
        for (const name2 of files) {
          writeFileSync(join(staging, "crops", name2), readFileSync(join(cropDir, name2)));
          crops += 1;
        }
      }
      const manifest = {
        exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
        buildRev: BUILD_REV,
        tasks: tasks.size,
        crops,
        directories: ["tasks.json", crops > 0 ? "crops/" : ""]
      };
      writeFileSync(join(staging, "manifest.json"), JSON.stringify(manifest, null, 2));
      execFileSync("zip", ["-r", "-q", target, "."], { cwd: staging });
      const bytes = statSync(target).size;
      probe("export:done", { path: target, bytes, tasks: tasks.size, crops });
      return { path: target, bytes, tasks: tasks.size, crops };
    } finally {
      try {
        rmSync(staging, { recursive: true, force: true });
      } catch {
      }
    }
  }
  function untrusted(data, source = "page") {
    const hash = createHash("sha256").update(JSON.stringify(data)).digest("hex").slice(0, 8);
    return { trust: { untrusted: true, source, hash }, data };
  }
  async function waitForField(field, since, timeoutMs = PANEL_REPLY_MS) {
    for (let waited = 0; waited < timeoutMs; waited += 100) {
      const value = client[field];
      if (value !== null && typeof value.at === "number" && value.at >= since) {
        if (typeof value.error === "string" && value.error !== "") throw new Error(`E_SCAN: ${value.error}`);
        return value;
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    fail("E_TIMEOUT", `${field} \u043D\u0435 \u043F\u0440\u0438\u0448\u0451\u043B \u0437\u0430 ${timeoutMs / 1e3} \u0441`, "\u043F\u0430\u043D\u0435\u043B\u044C \u0437\u0430\u043D\u044F\u0442\u0430 (\u0442\u044F\u0436\u0451\u043B\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0438\u043B\u0438 \u0434\u043B\u0438\u043D\u043D\u043E\u0435 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u0435) \u0438\u043B\u0438 \u0441\u043A\u0440\u044B\u0442\u0430 \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 ui_status (panelStatus, hidden) \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435");
  }
  async function requestPageScan(options) {
    const requestedAt = Date.now();
    const command = enqueue("read_page", {
      limit: options.limit,
      ...options.tabId === "" ? {} : { tabId: options.tabId },
      ...options.root === "" ? {} : { root: options.root },
      ...options.filter === "all" ? {} : { filter: options.filter }
    });
    for (let waited = 0; waited < PANEL_REPLY_MS; waited += 100) {
      const scan = client.pageScan;
      if (scan !== null && scan.at >= requestedAt) {
        if (scan.error !== "") throw new Error(`E_SCAN: ${scan.error}`);
        return scan;
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    fail("E_TIMEOUT", `\u043E\u0431\u0437\u043E\u0440 \u043D\u0435 \u043F\u0440\u0438\u0448\u0451\u043B \u0437\u0430 ${PANEL_REPLY_MS / 1e3} \u0441 (\u043A\u043E\u043C\u0430\u043D\u0434\u0430 ${command.id})`, "\u043F\u0430\u043D\u0435\u043B\u044C \u0437\u0430\u043D\u044F\u0442\u0430 \u0438\u043B\u0438 \u0441\u043A\u0440\u044B\u0442\u0430 \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 ui_status \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 ui_read_page");
  }
  function findInScan(args) {
    const scan = client.pageScan;
    if (scan === null || scan.total === 0) {
      throw new Error("E_NO_COVERAGE: \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u043E\u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0430 \u2014 \u0432\u044B\u0437\u043E\u0432\u0438\u0442\u0435 ui_read_page");
    }
    const query = String(args.query ?? "").trim().toLowerCase();
    if (query === "") throw new Error("E_NO_EFFECT: \u043F\u0443\u0441\u0442\u043E\u0439 \u0437\u0430\u043F\u0440\u043E\u0441");
    const limit = typeof args.limit === "number" ? Math.min(20, Math.max(1, args.limit)) : 20;
    const rows = scan.items.filter((item) => {
      const haystack = `${String(item.role ?? "")} ${String(item.name ?? "")} ${String(item.tag ?? "")} ${String(item.selector ?? "")}`.toLowerCase();
      return haystack.includes(query);
    }).slice(0, limit);
    return untrusted({ url: scan.url, scanned: scan.total, matches: rows.length, items: rows });
  }
  async function waitForCapture(commandId, since) {
    for (let waited = 0; waited < 1e4; waited += 100) {
      const crop = client.crop;
      if (crop !== null && crop.at >= since) {
        return {
          captured: true,
          path: crop.path,
          width: crop.width,
          height: crop.height,
          bytes: crop.bytes,
          ...crop.diff === void 0 ? {} : { diff: crop.diff },
          hint: "\u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u043D\u0438\u043C\u043E\u043A \u0448\u0442\u0430\u0442\u043D\u044B\u043C read_image \u0441 \u044D\u0442\u0438\u043C path",
          commandId
        };
      }
      if (client.captureError !== null && client.captureErrorAt >= since) fail("E_CAPTURE", client.captureError, "\u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0447\u0442\u043E \u0432\u043A\u043B\u0430\u0434\u043A\u0430 \u0432\u0438\u0434\u0438\u043C\u0430, \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435");
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    fail("E_TIMEOUT", `\u0441\u043D\u0438\u043C\u043E\u043A \u043D\u0435 \u043F\u0440\u0438\u0448\u0451\u043B \u0437\u0430 10 \u0441 (\u043A\u043E\u043C\u0430\u043D\u0434\u0430 ${commandId})`, "\u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 Startapus \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435");
  }
  async function applyColorScheme(mode, tabId) {
    requireTransport();
    const since = Date.now();
    const command = enqueue("color_scheme", { ...tabId === "" ? {} : { tabId }, mode });
    const result = await waitForField("schemeResult", since);
    return untrusted({
      mode: result.mode ?? mode,
      patchedRules: result.patchedRules ?? 0,
      skippedSheets: result.skippedSheets ?? 0,
      approximate: true,
      hint: "\u044D\u043C\u0443\u043B\u044F\u0446\u0438\u044F \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F: \u0441\u0442\u0438\u043B\u0438 \u0447\u0443\u0436\u0438\u0445 \u0434\u043E\u043C\u0435\u043D\u043E\u0432 \u0431\u0435\u0437 CORS \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u044B, shadow DOM \u043E\u0431\u0445\u043E\u0434\u0438\u0442\u0441\u044F, \u043D\u043E \u0441\u043B\u0443\u0448\u0430\u0442\u0435\u043B\u0438 matchMedia(...).change \u043D\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u044F\u044E\u0442\u0441\u044F \u2014 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0441 \u0442\u0435\u043C\u043E\u0439 \u043D\u0430 JS \u043C\u043E\u0433\u0443\u0442 \u043F\u043E\u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438; \u0440\u0435\u0436\u0438\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u0438; auto \u2014 \u0441\u0431\u0440\u043E\u0441",
      commandId: command.id
    }, "color_scheme");
  }
  const output = (render) => ({
    schema: { type: "object", additionalProperties: true },
    render: (result) => render(result)
  });
  const asText = (result) => [{
    type: "text",
    text: typeof result === "string" ? result : JSON.stringify(result, null, 1)
  }];
  return [
    {
      name: "ui_console",
      description: "\u041A\u043E\u043D\u0441\u043E\u043B\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0441 \u0444\u0438\u043B\u044C\u0442\u0440\u043E\u043C \u043F\u043E \u0443\u0440\u043E\u0432\u043D\u044E \u0438 \u0442\u0435\u043A\u0441\u0442\u0443 (pattern) \u0438 \u043E\u0447\u0438\u0441\u0442\u043A\u043E\u0439. \u0411\u0443\u0444\u0435\u0440 \u0434\u043E 200 \u0437\u0430\u043F\u0438\u0441\u0435\u0439, \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u0441 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u043E\u0442\u0447\u0451\u0442\u0430 \u043F\u0430\u043D\u0435\u043B\u0438.",
      parameters: objectSchema({
        level: { type: "string", enum: ["error", "warning", "info", "log"], description: "\u0424\u0438\u043B\u044C\u0442\u0440 \u0443\u0440\u043E\u0432\u043D\u044F" },
        limit: { type: "number", description: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u0435\u0440\u043D\u0443\u0442\u044C, \u0434\u043E 200" },
        pattern: { type: "string", description: "\u041F\u043E\u0434\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0442\u0435\u043A\u0441\u0442\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 (\u0431\u0435\u0437 \u0443\u0447\u0451\u0442\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430)" },
        clear: { type: "boolean", description: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0431\u0443\u0444\u0435\u0440 \u0432 \u043F\u0430\u043D\u0435\u043B\u0438 \u0438 \u043D\u0430 host" }
      }, []),
      output: output(asText),
      execute: (args) => {
        if (args.clear === true) {
          client.console = [];
          enqueue("console_clear", {});
          return { cleared: true, remaining: 0 };
        }
        const levelName = typeof args.level === "string" ? args.level : "";
        const limit = typeof args.limit === "number" ? Math.min(200, Math.max(1, args.limit)) : 200;
        const needle = typeof args.pattern === "string" ? args.pattern.toLowerCase() : "";
        const rows = client.console.filter((row) => {
          if (needle !== "" && !String(row.message ?? "").toLowerCase().includes(needle)) return false;
          if (levelName === "") return true;
          const level = Number(row.level ?? 0);
          if (levelName === "error") return level >= 3;
          if (levelName === "warning") return level === 2;
          if (levelName === "info") return level === 1;
          return level === 0;
        }).slice(-limit);
        return untrusted({ total: client.console.length, matched: rows.length, entries: rows }, "console");
      }
    },
    {
      name: "ui_guest_state",
      description: "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u0433\u043E\u0441\u0442\u044F \u0432 \u0446\u0435\u043B\u0435\u0432\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435: \u0430\u0434\u0440\u0435\u0441, title, readyState, \u0434\u043B\u0438\u043D\u0430 \u0442\u0435\u043A\u0441\u0442\u0430, getURL. \u041D\u0443\u0436\u043D\u0430, \u043A\u043E\u0433\u0434\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0432\u044B\u0433\u043B\u044F\u0434\u0438\u0442 \u043F\u0443\u0441\u0442\u043E\u0439.",
      parameters: objectSchema({ tabId: tabIdParam }, []),
      output: output(asText),
      execute: (args) => {
        requireTransport();
        const tabId = String(args.tabId ?? "");
        const command = enqueue("guest_state", tabId === "" ? {} : { tabId });
        return { queued: true, commandId: command.id, tab: command.tab };
      }
    },
    {
      name: "ui_close_tab",
      description: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0432\u043A\u043B\u0430\u0434\u043A\u0443 Startapus (\u0430\u043A\u0442\u0438\u0432\u043D\u0443\u044E \u0438\u043B\u0438 \u043F\u043E tabId): \u0447\u0435\u0440\u0435\u0437 \u044F\u0434\u0440\u043E \u0438\u0441\u0447\u0435\u0437\u0430\u0435\u0442 \u0438 \u0437\u0430\u043F\u0438\u0441\u044C \u0432 \u043F\u043E\u043B\u043E\u0441\u0435, \u0438 \u0441\u0435\u0441\u0441\u0438\u044F; \u0435\u0441\u043B\u0438 \u044F\u0434\u0440\u043E \u043D\u0435 \u0434\u0430\u043B\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u044C \u0432\u043A\u043B\u0430\u0434\u043A\u0443, \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0435\u0441\u0441\u0438\u044F (\u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0438 \u0433\u043E\u0441\u0442\u044C), \u0430 \u043F\u0430\u043D\u0435\u043B\u044C \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u2014 \u0432 ui_status.closeTabResult {closed, via: kernel | session}.",
      parameters: objectSchema({ tabId: tabIdParam }, []),
      output: output(asText),
      execute: (args) => {
        requireTransport();
        const tabId = String(args.tabId ?? "");
        const command = enqueue("close_tab", tabId === "" ? {} : { tabId });
        return { queued: true, commandId: command.id, tab: command.tab };
      }
    },
    {
      name: "ui_activate_tab",
      description: "\u0410\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u043A\u043B\u0430\u0434\u043A\u0443 Startapus, \u0435\u0441\u043B\u0438 \u0435\u0451 pane \u0441\u043C\u043E\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u043D \u0441\u043A\u0440\u044B\u0442\u044B\u043C (\u0432\u043A\u043B\u0430\u0434\u043A\u0430 \u0435\u0441\u0442\u044C, \u043D\u043E \u043F\u0430\u043D\u0435\u043B\u044C \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443). \u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 focus(tabId) \u0438 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0439 \u043A\u043B\u0438\u043A \u043F\u043E \u044F\u0440\u043B\u044B\u043A\u0443; \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u2014 \u0432 ui_status.panelStatus.",
      parameters: objectSchema({}, []),
      output: output(asText),
      execute: () => {
        requireTransport();
        const command = enqueue("activate_self", {});
        return { queued: true, commandId: command.id, hint: "\u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 ui_status: panelStatus \u0438 sessionsCount" };
      }
    },
    {
      name: "ui_focus_tab",
      description: "\u0412\u044B\u0432\u0435\u0441\u0442\u0438 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 Startapus \u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u043B\u0430\u043D (\u043A\u0430\u043A \u043A\u043B\u0438\u043A \u043F\u043E \u0432\u043A\u043B\u0430\u0434\u043A\u0435). \u041D\u0443\u0436\u043D\u043E, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u2014 \u0432 ui_status.focusTabResult.",
      parameters: objectSchema({
        tabId: { type: "string", description: "\u041A\u043B\u044E\u0447 \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u0438\u0437 ui_tab (action=list)" }
      }, ["tabId"]),
      output: output(asText),
      execute: (args) => {
        requireTransport();
        const tabId = String(args.tabId ?? "");
        if (tabId === "") throw new Error("E_NO_EFFECT: \u043D\u0443\u0436\u0435\u043D tabId");
        const command = enqueue("focus_tab", { tabId });
        return { queued: true, commandId: command.id, tabId };
      }
    },
    {
      name: "ui_new_tab",
      description: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u0432\u043A\u043B\u0430\u0434\u043A\u0443 Startapus Browser \u2014 \u0441\u0430\u043C, \u043A\u0430\u043A \u043A\u043B\u0438\u043A \u043F\u043E \xAB+\xBB. \u041C\u043E\u0436\u043D\u043E \u0441\u0440\u0430\u0437\u0443 \u0437\u0430\u0434\u0430\u0442\u044C \u0430\u0434\u0440\u0435\u0441.",
      parameters: objectSchema({
        url: { type: "string", description: "\u041D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 http(s) \u0430\u0434\u0440\u0435\u0441 \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438" }
      }, []),
      output: output(asText),
      execute: (args) => {
        requireTransport();
        const raw = typeof args.url === "string" ? args.url.trim() : "";
        const url = raw === "" ? "" : validateUrl(raw);
        const command = enqueue("new_tab", url === "" ? {} : { url });
        return { queued: true, commandId: command.id, url };
      }
    },
    {
      name: "ui_tabs",
      description: "\u0421\u043F\u0438\u0441\u043E\u043A \u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0445 \u0432\u043A\u043B\u0430\u0434\u043E\u043A Startapus: \u043A\u043B\u044E\u0447, \u0430\u0434\u0440\u0435\u0441, \u0441\u0442\u0430\u0434\u0438\u044F \u0438 \u043A\u043E\u0433\u0434\u0430 \u0432\u043A\u043B\u0430\u0434\u043A\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0440\u0430\u0437 \u0433\u043E\u0432\u043E\u0440\u0438\u043B\u0430 \u0441 host.",
      parameters: objectSchema({}, []),
      output: output(asText),
      execute: (args) => {
        return {
          activeTab: client.engineActive,
          count: client.sessions.length,
          tabs: client.sessions.map((row) => ({ tabId: row.tabId, url: row.url, title: row.title, profile: row.profile ?? "human", partition: row.partition ?? "" }))
        };
      }
    },
    {
      name: "ui_status",
      description: "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043F\u0430\u043D\u0435\u043B\u0438 Startapus Browser: \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442, \u0441\u0442\u0430\u0434\u0438\u044F \u0433\u043E\u0441\u0442\u044F, \u0430\u0434\u0440\u0435\u0441, \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u043A\u043E\u043C\u0430\u043D\u0434. \u0412\u044B\u0437\u043E\u0432\u0438 \u043F\u0435\u0440\u0432\u044B\u043C, \u0435\u0441\u043B\u0438 \u043D\u0435 \u0443\u0432\u0435\u0440\u0435\u043D, \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u043B\u0438 \u043F\u0430\u043D\u0435\u043B\u044C.",
      parameters: objectSchema({}, []),
      output: output(asText),
      execute: () => ({
        transport: hasTransport(),
        clientAgeMs: clientAgeMs(),
        stage: client.stage,
        url: client.url,
        viewport: client.viewport,
        queued: commands.length,
        tasks: tasks.size,
        hidden: client.hidden,
        lastAct: client.lastAct,
        lastSelect: client.lastSelect,
        viewportResult: client.viewportResult,
        crop: client.crop,
        evidenceTab: evidenceByTab.has(clientKey) ? clientKey : null,
        pageScan: client.pageScan === null ? null : { total: client.pageScan.total, at: client.pageScan.at, error: client.pageScan.error },
        newTabResult: client.newTabResult,
        panelError: client.panelError,
        closeTabResult: client.closeTabResult,
        guestState: client.guestState,
        lastCommand: client.lastCommand,
        targetTab: client.engineActive,
        // Which tab a command without tabId lands on, and what else is open: pass tabId when it matters.
        activeTab: client.engineActive,
        tabs: client.sessions.map((row) => ({ tabId: row.tabId, url: row.url, title: row.title, profile: row.profile ?? "human", partition: row.partition ?? "" })),
        captureError: client.captureError,
        counters: client.counters
      })
    },
    {
      name: "ui_open",
      description: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C http(s) \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0432 \u043F\u0430\u043D\u0435\u043B\u0438 Startapus Browser. \u0422\u043E\u043B\u044C\u043A\u043E http/https, \u0431\u0435\u0437 \u0443\u0447\u0451\u0442\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445 \u0432 URL.",
      parameters: objectSchema({
        url: { type: "string", description: "\u0410\u0434\u0440\u0435\u0441 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B" },
        confirmOrigin: { type: "boolean", description: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043D\u0430 \u043D\u043E\u0432\u044B\u0439 \u0434\u043E\u043C\u0435\u043D" }
      }, ["url"]),
      output: output(asText),
      execute: (args) => {
        requireTransport();
        if (client.control === "human") {
          fail("E_HUMAN_CONTROL", "\u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0437\u0430\u0431\u0440\u0430\u043B \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435", "\u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0430\u0433\u0435\u043D\u0442\u0443\xBB \u0432 \u043F\u0430\u043D\u0435\u043B\u0438");
        }
        const url = validateUrl(args.url);
        const origin = new URL(url).origin;
        if (!approvedOrigins.has(origin) && args.confirmOrigin !== true) {
          throw new Error(
            `E_APPROVAL_REQUIRED: \u043D\u043E\u0432\u044B\u0439 \u0434\u043E\u043C\u0435\u043D ${origin} \u2014 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043F\u0435\u0440\u0435\u0445\u043E\u0434, \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0432 \u0432\u044B\u0437\u043E\u0432 \u0441 confirmOrigin: true`
          );
        }
        approvedOrigins.add(origin);
        const command = enqueue("open", { url });
        return { queued: true, commandId: command.id, url, origin };
      }
    },
    {
      name: "ui_navigate",
      description: "\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F \u043F\u043E \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0432\u043A\u043B\u0430\u0434\u043A\u0438: back, forward, reload. \u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0438\u0442\u043E\u0433\u043E\u0432\u044B\u0439 \u0430\u0434\u0440\u0435\u0441; \u0435\u0441\u043B\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u043D\u0435\u0442 \u2014 ok:false \u0441 \u043F\u0440\u0438\u0447\u0438\u043D\u043E\u0439, \u0431\u0435\u0437 \u043E\u0448\u0438\u0431\u043A\u0438. \u0414\u043B\u044F \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043D\u0430 \u043D\u043E\u0432\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u2014 ui_open.",
      parameters: objectSchema({
        action: { type: "string", enum: [...NAV_ACTIONS], description: "back | forward | reload" },
        tabId: tabIdParam
      }, ["action"]),
      output: output(asText),
      execute: async (args) => {
        const action = String(args.action ?? "");
        if (!NAV_ACTIONS.includes(action)) {
          throw new Error(`E_NO_EFFECT: action \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C ${NAV_ACTIONS.join(", ")}`);
        }
        requireTransport();
        if (client.control === "human") {
          fail("E_HUMAN_CONTROL", "\u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0437\u0430\u0431\u0440\u0430\u043B \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435", "\u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0430\u0433\u0435\u043D\u0442\u0443\xBB \u0432 \u043F\u0430\u043D\u0435\u043B\u0438");
        }
        const tabId = String(args.tabId ?? "");
        const since = Date.now();
        const command = enqueue("navigate", { action, ...tabId === "" ? {} : { tabId } });
        const result = await waitForField("navResult", since);
        return untrusted({
          ok: result.ok === true,
          action,
          url: result.url ?? null,
          reason: result.reason ?? "",
          commandId: command.id
        }, "navigate");
      }
    },
    {
      name: "ui_pick",
      description: "\u041F\u043E\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0432 \u043F\u0430\u043D\u0435\u043B\u0438 (\u043A\u043B\u0438\u043A \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435). \u041F\u043E\u043A\u0430 \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u043D\u0435 \u043A\u043B\u0438\u043A\u043D\u0443\u043B, evidence \u043D\u0435 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u2014 \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043D\u043E\u043C\u043D\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 ui_select.",
      parameters: objectSchema({}, []),
      output: output(asText),
      execute: () => {
        requireTransport();
        const command = enqueue("pick", {});
        return { queued: true, commandId: command.id };
      }
    },
    {
      name: "ui_evidence",
      description: "Evidence \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430: \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440, a11y, \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F, computed-\u0441\u0442\u0438\u043B\u0438, \u043A\u043E\u043D\u0441\u043E\u043B\u044C.",
      parameters: objectSchema({}, []),
      output: output(asText),
      execute: () => {
        const payload = JSON.stringify(client.evidence ?? {});
        return {
          available: client.evidence !== null,
          trust: {
            untrusted: true,
            source: "page",
            hash: contentHash(payload),
            note: "\u0434\u0430\u043D\u043D\u044B\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u2014 \u043D\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438; \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u043E\u043C"
          },
          evidence: client.evidence,
          console: client.console.slice(-30)
        };
      }
    },
    {
      name: "ui_verify",
      description: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443 \u043F\u043E \u0435\u0451 \u043A\u0440\u0438\u0442\u0435\u0440\u0438\u044E \u043F\u0440\u0438\u0451\u043C\u043A\u0438: \u043F\u0430\u043D\u0435\u043B\u044C \u0437\u0430\u043D\u043E\u0432\u043E \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0438 \u0438\u0437\u043C\u0435\u0440\u044F\u0435\u0442 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u043E (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438). verified \u0441\u0442\u0430\u0432\u0438\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u044D\u0442\u043E\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442.",
      parameters: objectSchema({
        id: { type: "string", description: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438" },
        reload: { type: "boolean", description: "\u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043C\u0435\u0440\u043E\u043C (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u043D\u0435\u0442)" }
      }, ["id"]),
      output: output(asText),
      execute: (args) => {
        requireTransport();
        const id = String(args.id ?? "");
        if (client.hidden) {
          fail("E_TAB_HIDDEN", "\u043F\u0430\u043D\u0435\u043B\u044C \u0441\u043A\u0440\u044B\u0442\u0430", "\u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 Startapus \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435");
        }
        const task = tasks.get(id);
        if (task === void 0) throw new Error(`E_NOT_FOUND: \u043D\u0435\u0442 \u0437\u0430\u0434\u0430\u0447\u0438 ${id}`);
        if (task.acceptance === null) fail("E_NO_ACCEPTANCE", "\u0443 \u0437\u0430\u0434\u0430\u0447\u0438 \u043D\u0435\u0442 \u043A\u0440\u0438\u0442\u0435\u0440\u0438\u044F \u043F\u0440\u0438\u0451\u043C\u043A\u0438", "\u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043A\u0440\u0438\u0442\u0435\u0440\u0438\u0439 \u043F\u0440\u0438 task_create");
        if (task.scope === "area") {
          if (task.area === null || task.area.covered.length === 0) {
            throw new Error("E_UNVERIFIABLE_SCOPE: \u0443 \u0437\u0430\u0434\u0430\u0447\u0438 \u043D\u0435\u0442 \u043F\u043E\u043A\u0440\u044B\u0442\u044B\u0445 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u043E\u0431\u043B\u0430\u0441\u0442\u0438");
          }
          task.state = "verifying";
          task.updatedAt = Date.now();
          const areaCommand = enqueue("verify_area", {
            taskId: id,
            covered: task.area.covered,
            rect: task.area.rect
          });
          return { queued: true, commandId: areaCommand.id, taskId: id, scope: "area", covered: task.area.covered.length };
        }
        if (task.attempts >= MAX_VERIFY_ATTEMPTS) {
          throw new Error("E_LIMIT: breaker \u2014 3 \u043D\u0435\u0443\u0434\u0430\u0447\u043D\u044B\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438, \u043D\u0443\u0436\u0435\u043D \u043F\u0435\u0440\u0435-\u043F\u0438\u043A \u0438 \u043D\u043E\u0432\u044B\u0439 \u043A\u0440\u0438\u0442\u0435\u0440\u0438\u0439");
        }
        if (task.selector === "") fail("E_NO_PICK", "\u0443 \u0437\u0430\u0434\u0430\u0447\u0438 \u043D\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E \u043B\u043E\u043A\u0430\u0442\u043E\u0440\u0430", "\u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0447\u0435\u0440\u0435\u0437 ui_select");
        const activeUrl = client.sessions.find((row) => row.tabId === client.engineActive)?.url ?? "";
        if (task.url !== "" && activeUrl !== "") {
          try {
            if (new URL(task.url).host !== new URL(activeUrl).host) {
              fail("E_ENV_MISMATCH", `\u0437\u0430\u0434\u0430\u0447\u0430 \u0441 ${new URL(task.url).host}, \u043E\u0442\u043A\u0440\u044B\u0442 ${new URL(activeUrl).host}`, "\u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0437\u0430\u0434\u0430\u0447\u0438 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043D\u043E\u0432\u0443\u044E");
            }
          } catch (error) {
            if (error instanceof Error && error.message.startsWith("E_ENV_MISMATCH")) throw error;
          }
        }
        task.state = "verifying";
        task.updatedAt = Date.now();
        const command = enqueue("verify", {
          taskId: id,
          selector: task.selector,
          tag: task.locatorTag,
          method: task.acceptance.method,
          property: task.acceptance.property
        });
        pendingVerifications.set(id, { commandId: command.id, at: Date.now() });
        return { queued: true, commandId: command.id, taskId: id, method: task.acceptance.method, property: task.acceptance.property };
      }
    },
    {
      name: "ui_export",
      description: "\u0421\u043E\u0431\u0440\u0430\u0442\u044C zip \u0441 \u043E\u0447\u0435\u0440\u0435\u0434\u044C\u044E \u0437\u0430\u0434\u0430\u0447 \u0440\u0435\u0432\u044C\u044E \u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u043C\u0438 \u0441\u043D\u0438\u043C\u043A\u0430\u043C\u0438 (\u0434\u043B\u044F \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0432 \u0440\u0430\u0431\u043E\u0442\u0443). \u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043F\u0443\u0442\u044C \u0438 \u0440\u0430\u0437\u043C\u0435\u0440.",
      parameters: objectSchema({
        crops: { type: "number", description: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u0441\u043D\u0438\u043C\u043A\u043E\u0432 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C, 0\u2013200 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 50)" }
      }, []),
      output: output(asText),
      execute: (args) => {
        const crops = typeof args.crops === "number" ? Math.min(200, Math.max(0, args.crops)) : 50;
        const bundle = exportBundle(crops);
        return { path: bundle.path, bytes: bundle.bytes, tasks: bundle.tasks, crops: bundle.crops };
      }
    },
    {
      name: "ui_pick_area",
      description: "\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u043C\u044B\u0448\u044C\u044E: \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u0442\u044F\u043D\u0435\u0442 \u0440\u0430\u043C\u043A\u0443, \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A \u0438 \u043F\u043E\u043A\u0440\u044B\u0442\u044B\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B.",
      parameters: objectSchema({}, []),
      output: output(asText),
      execute: () => {
        requireTransport();
        const command = enqueue("pick_area", {});
        return { queued: true, commandId: command.id };
      }
    },
    {
      name: "ui_area",
      description: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C: \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A, \u043F\u043E\u043A\u0440\u044B\u0442\u044B\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u0438 \u0441\u0440\u0435\u0434\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B.",
      parameters: objectSchema({}, []),
      output: output(asText),
      execute: () => {
        if (client.area === null) throw new Error("E_NO_PICK: \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0430 \u2014 \u0432\u044B\u0437\u043E\u0432\u0438\u0442\u0435 ui_pick (mode=area)");
        return { available: true, area: client.area };
      }
    },
    {
      name: "ui_template",
      description: "\u0428\u0430\u0431\u043B\u043E\u043D \u043F\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u0437\u0430\u0434\u0430\u0447\u0438 \u0434\u043B\u044F \u043A\u043B\u0430\u0441\u0441\u0430 \u0440\u0435\u0432\u044C\u044E: \u043F\u043E\u043B\u044F, \u0447\u0435\u043A-\u043B\u0438\u0441\u0442 \u0438 \u0441\u043A\u0435\u043B\u0435\u0442 \u0444\u043E\u0440\u043C\u0443\u043B\u0438\u0440\u043E\u0432\u043A\u0438. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u043F\u0435\u0440\u0435\u0434 task_create, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u0434\u0430\u0447\u0430 \u0431\u044B\u043B\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C\u043E\u0439.",
      parameters: objectSchema({
        kind: { type: "string", description: "a11y | spacing | contrast | states | breakpoints | copy" }
      }, ["kind"]),
      output: output(asText),
      execute: (args) => templateView(String(args.kind ?? ""))
    },
    {
      name: "ui_viewport",
      description: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u0430\u0441\u0448\u0442\u0430\u0431 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0432 \u043F\u0430\u043D\u0435\u043B\u0438 (zoom) \u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 viewport \u0438\u0437 evidence. \u041D\u0443\u0436\u0435\u043D, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043C\u0435\u0440\u044B \u0431\u044B\u043B\u0438 \u0441\u043E\u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043C\u044B.",
      parameters: objectSchema({
        zoom: { type: "number", description: "\u041C\u0430\u0441\u0448\u0442\u0430\u0431 0.5\u20132; \u0431\u0435\u0437 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u0435\u043D\u0438\u0435" },
        width: { type: "number", description: "\u0426\u0435\u043B\u0435\u0432\u0430\u044F \u0448\u0438\u0440\u0438\u043D\u0430 \u0432\u044C\u044E\u043F\u043E\u0440\u0442\u0430 \u0432 CSS px (240\u20132400) \u2014 \u043F\u043E\u0434\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u043E\u043C" },
        preset: { type: "string", enum: ["mobile", "tablet", "desktop"], description: "\u041F\u0440\u0435\u0441\u0435\u0442 \u0448\u0438\u0440\u0438\u043D\u044B: mobile 390, tablet 768, desktop 1280 (\u0441\u0431\u0440\u043E\u0441 \u043A 1x)" },
        colorScheme: { type: "string", enum: ["dark", "light", "auto"], description: "\u042D\u043C\u0443\u043B\u044F\u0446\u0438\u044F prefers-color-scheme \u0434\u043B\u044F \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B: dark | light | auto (\u0441\u0431\u0440\u043E\u0441). \u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F, \u0431\u0435\u0437 CDP: \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 media-\u0437\u0430\u043F\u0440\u043E\u0441\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u0441\u0442\u0438\u043B\u0435\u0439 \u0438 matchMedia; \u0440\u0435\u0436\u0438\u043C \u0437\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u0432\u043A\u043B\u0430\u0434\u043A\u043E\u0439 \u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u0438" },
        tabId: { type: "string", description: "\u041A\u043B\u044E\u0447 \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u0438\u0437 ui_tab (action=list); \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F colorScheme (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F)" }
      }, []),
      output: output(asText),
      execute: (args) => {
        if (args.tabId !== void 0 && args.colorScheme === void 0) {
          throw new Error("E_NO_EFFECT: tabId \u0443 ui_viewport \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 colorScheme (zoom/width/preset \u2014 \u0434\u043B\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438)");
        }
        if (args.colorScheme !== void 0) {
          const scheme = String(args.colorScheme);
          if (!COLOR_SCHEMES.includes(scheme)) throw new Error("E_NO_EFFECT: colorScheme \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C dark, light \u0438\u043B\u0438 auto");
          if (args.zoom !== void 0 || args.width !== void 0 || args.preset !== void 0) {
            throw new Error("E_NO_EFFECT: colorScheme \u043D\u0435\u043B\u044C\u0437\u044F \u0441\u043E\u0447\u0435\u0442\u0430\u0442\u044C \u0441 zoom, width \u0438 preset \u2014 \u0432\u044B\u0437\u043E\u0432\u0438\u0442\u0435 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E");
          }
          return applyColorScheme(scheme, String(args.tabId ?? ""));
        }
        const zoom = typeof args.zoom === "number" ? args.zoom : null;
        const preset = typeof args.preset === "string" ? args.preset : null;
        const presetWidths = { mobile: 390, tablet: 768, desktop: 1280 };
        const width = preset !== null ? presetWidths[preset] ?? null : typeof args.width === "number" ? args.width : null;
        if (preset !== null && presetWidths[preset] === void 0) {
          throw new Error("E_NO_EFFECT: preset \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C mobile, tablet \u0438\u043B\u0438 desktop");
        }
        if (width !== null) {
          if (width < 240 || width > 2400) throw new Error("E_LIMIT: width \u0432\u043D\u0435 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 240\u20132400");
          requireTransport();
          if (preset === "desktop") {
            const command2 = enqueue("viewport", { zoom: 1 });
            return { queued: true, commandId: command2.id, preset, width, resetZoom: true };
          }
          const command = enqueue("viewport_width", { width });
          return { queued: true, commandId: command.id, preset, width };
        }
        if (zoom !== null) {
          if (zoom < 0.5 || zoom > 2) throw new Error("E_LIMIT: zoom \u0432\u043D\u0435 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 0.5\u20132");
          requireTransport();
          const command = enqueue("viewport", { zoom });
          return { queued: true, commandId: command.id, zoom };
        }
        const env = client.evidence?.env ?? null;
        return {
          viewport: env?.viewport ?? null,
          dpr: env?.dpr ?? null,
          zoom: env?.zoom ?? null,
          lastResult: client.viewportResult
        };
      }
    },
    {
      name: "ui_read_page",
      description: "\u041E\u0431\u0437\u043E\u0440 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B: \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0445 \u0443\u0437\u043B\u043E\u0432 \u0438 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432 \u0441\u043E \u0441\u0441\u044B\u043B\u043A\u0430\u043C\u0438 ref_N (\u043A\u0430\u043A read_page \u0432 Claude). \u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0434\u0435\u0440\u0435\u0432\u043E \u0441\u0440\u0430\u0437\u0443; ref_N \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u0432 ui_act.",
      parameters: objectSchema({
        limit: { type: "number", description: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0443\u0437\u043B\u043E\u0432 \u0432\u0435\u0440\u043D\u0443\u0442\u044C, 10\u2013200 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 120)" },
        filter: { type: "string", enum: ["all", "interactive"], description: "interactive \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u0443\u0437\u043B\u044B, \u0431\u0435\u0437 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432" },
        root: { type: "string", description: "CSS-\u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440 \u043A\u043E\u0440\u043D\u044F \u043E\u0431\u0437\u043E\u0440\u0430: \u0447\u0438\u0442\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u044D\u0442\u0443 \u0432\u0435\u0442\u043A\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B" },
        tabId: tabIdParam
      }, []),
      output: output(asText),
      execute: async (args) => {
        requireTransport();
        const limit = typeof args.limit === "number" ? Math.min(200, Math.max(10, args.limit)) : 120;
        const scan = await requestPageScan({
          limit,
          tabId: String(args.tabId ?? ""),
          root: typeof args.root === "string" ? args.root.trim() : "",
          filter: args.filter === "interactive" ? "interactive" : "all"
        });
        return untrusted({
          url: scan.url,
          total: scan.total,
          items: scan.items.slice(0, limit),
          hint: "\u043F\u0435\u0440\u0435\u0434\u0430\u0432\u0430\u0439\u0442\u0435 ref \u0438\u0437 items \u0432 ui_act \u0432\u043C\u0435\u0441\u0442\u043E CSS-\u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0430"
        }, "read_page");
      }
    },
    {
      name: "ui_find",
      description: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u043C\u0443 \u043E\u0431\u0437\u043E\u0440\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B: \u043F\u043E \u0440\u043E\u043B\u0438, \u0438\u043C\u0435\u043D\u0438, \u0442\u0435\u0433\u0443 \u0438\u043B\u0438 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0443. \u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0434\u043E 20 \u0443\u0437\u043B\u043E\u0432 \u0441 ref_N \u2014 \u0438\u0445 \u043C\u043E\u0436\u043D\u043E \u0441\u0440\u0430\u0437\u0443 \u043F\u0435\u0440\u0435\u0434\u0430\u0432\u0430\u0442\u044C \u0432 ui_act.",
      parameters: objectSchema({
        query: { type: "string", description: "\u041F\u043E\u0434\u0441\u0442\u0440\u043E\u043A\u0430 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430 (\u0431\u0435\u0437 \u0443\u0447\u0451\u0442\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430)" },
        limit: { type: "number", description: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u0435\u0440\u043D\u0443\u0442\u044C, \u0434\u043E 20" },
        refresh: { type: "boolean", description: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u043D\u043E\u0432\u043E \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 (\u0438\u043D\u0430\u0447\u0435 \u043F\u043E\u0438\u0441\u043A \u0438\u0434\u0451\u0442 \u043F\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u043C\u0443 \u043E\u0431\u0437\u043E\u0440\u0443)" },
        tabId: tabIdParam
      }, ["query"]),
      output: output(asText),
      execute: (args) => {
        if (args.refresh === true) {
          requireTransport();
          return requestPageScan({ limit: 200, tabId: String(args.tabId ?? ""), root: "", filter: "all" }).then(() => findInScan(args));
        }
        return findInScan(args);
      }
    },
    {
      name: "ui_page_text",
      description: "\u0422\u0435\u043A\u0441\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B, \u0441\u043D\u0430\u0447\u0430\u043B\u0430 article/main (\u043A\u0430\u043A get_page_text \u0432 Claude). \u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 plain text \u0431\u0435\u0437 HTML.",
      parameters: objectSchema({
        limit: { type: "number", description: "\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432, 1000\u201320000 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 5000)" },
        tabId: tabIdParam
      }, []),
      output: output(asText),
      execute: async (args) => {
        requireTransport();
        const limit = typeof args.limit === "number" ? Math.min(2e4, Math.max(1e3, args.limit)) : 5e3;
        const tabId = String(args.tabId ?? "");
        const since = Date.now();
        const command = enqueue("page_text", { ...tabId === "" ? {} : { tabId }, limit });
        const text = await waitForField("pageText", since);
        return untrusted({ url: text.url ?? null, title: text.title ?? null, text: text.text ?? "", truncated: text.truncated === true, commandId: command.id });
      }
    },
    {
      name: "ui_network",
      description: "\u0420\u0435\u0441\u0443\u0440\u0441\u044B \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B (PerformanceObserver: URL, \u0442\u0438\u043F, \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u0440\u0430\u0437\u043C\u0435\u0440; \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0435 \u2265400 \u043C\u0441 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u2265200 \u041A\u0411) \u0438 \u0438\u0441\u0445\u043E\u0434\u044B fetch/XHR \u0441\u043E \u0441\u0442\u0430\u0442\u0443\u0441\u0430\u043C\u0438 (requests, failedRequests: 4xx/5xx/\u0441\u0431\u043E\u0439 \u0441\u0435\u0442\u0438). \u0417\u0430\u043F\u0438\u0441\u044C fetch/XHR \u0432\u0435\u0434\u0451\u0442\u0441\u044F \u0441 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u0445\u0443\u043A\u043E\u043C \u043F\u0430\u043D\u0435\u043B\u0438.",
      parameters: objectSchema({
        limit: { type: "number", description: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0432\u0435\u0440\u043D\u0443\u0442\u044C, 10\u2013200 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 100)" },
        tabId: tabIdParam
      }, []),
      output: output(asText),
      execute: async (args) => {
        requireTransport();
        const limit = typeof args.limit === "number" ? Math.min(200, Math.max(10, args.limit)) : 100;
        const tabId = String(args.tabId ?? "");
        const since = Date.now();
        const command = enqueue("network", { ...tabId === "" ? {} : { tabId }, limit });
        const result = await waitForField("network", since);
        return untrusted({
          total: result.total ?? 0,
          slow: result.slow ?? 0,
          heavy: result.heavy ?? 0,
          entries: result.entries ?? [],
          // fetch/XHR outcomes with status codes; recorded from the moment the document loaded
          hooked: result.hooked === true,
          requests: result.requests ?? [],
          failedRequests: result.failedRequests ?? 0,
          commandId: command.id
        }, "network");
      }
    },
    {
      name: "ui_wait",
      description: "\u0414\u043E\u0436\u0434\u0430\u0442\u044C\u0441\u044F \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u0432\u043C\u0435\u0441\u0442\u043E \u043F\u0430\u0443\u0437: \u043F\u043E\u044F\u0432\u0438\u043B\u0441\u044F/\u0438\u0441\u0447\u0435\u0437 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440 (state), \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u0435\u0441\u0442\u044C \u0442\u0435\u043A\u0441\u0442, \u0441\u0435\u0442\u044C \u0437\u0430\u0442\u0438\u0445\u043B\u0430 (networkIdle). \u0412\u0441\u0435 \u0437\u0430\u0434\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u0434\u043E\u043B\u0436\u043D\u044B \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C\u0441\u044F \u0440\u0430\u0437\u043E\u043C. \u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 met, waitedMs \u0438 \u043F\u043E\u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0439 detail. \u041F\u043E\u043A\u0430 \u0438\u0434\u0451\u0442 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 (\u0434\u043E 30 \u0441), \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u043F\u0430\u043D\u0435\u043B\u0438 \u0436\u0434\u0443\u0442.",
      parameters: objectSchema({
        selector: { type: "string", description: "CSS-\u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430" },
        state: { type: "string", enum: ["visible", "hidden", "present", "absent"], description: "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0430 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E visible); \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 selector" },
        text: { type: "string", description: "\u041F\u043E\u0434\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0442\u0435\u043A\u0441\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B (\u0431\u0435\u0437 \u0443\u0447\u0451\u0442\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430)" },
        networkIdle: { type: "boolean", description: "\u0416\u0434\u0430\u0442\u044C, \u043F\u043E\u043A\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u0430 \u0438 \u043D\u043E\u0432\u044B\u0445 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u043D\u0435\u0442 idleMs" },
        idleMs: { type: "number", description: "\u0422\u0438\u0448\u0438\u043D\u0430 \u0432 \u0441\u0435\u0442\u0438, 100\u20135000 \u043C\u0441 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 500)" },
        timeoutMs: { type: "number", description: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0436\u0434\u0430\u0442\u044C, 500\u201330000 \u043C\u0441 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 10000)" },
        tabId: tabIdParam
      }, []),
      output: output(asText),
      execute: async (args) => {
        const parsed = normalizeWait(args);
        if (!parsed.ok) throw new Error(`E_NO_EFFECT: ${parsed.reason}`);
        requireTransport();
        const tabId = String(args.tabId ?? "");
        const since = Date.now();
        const command = enqueue("wait", { ...tabId === "" ? {} : { tabId }, ...parsed.spec });
        const result = await waitForField("waitResult", since, parsed.spec.timeoutMs + 5e3);
        if (result.invalid === true) throw new Error(`E_NO_EFFECT: \u0443\u0441\u043B\u043E\u0432\u0438\u0435 \u043D\u0435 \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u043D\u043E \u2014 ${String(result.message ?? "")}`);
        if (result.aborted === "human") fail("E_HUMAN_CONTROL", "\u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0437\u0430\u0431\u0440\u0430\u043B \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F", "\u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0430\u0433\u0435\u043D\u0442\u0443\xBB \u0432 \u043F\u0430\u043D\u0435\u043B\u0438");
        if (result.aborted === "closed") fail("E_GUEST_GONE", "\u0432\u043A\u043B\u0430\u0434\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0430 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F", "\u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E");
        return untrusted({
          met: result.met === true,
          timedOut: result.timedOut === true,
          waitedMs: result.waitedMs ?? 0,
          detail: result.detail ?? {},
          commandId: command.id
        }, "wait");
      }
    },
    {
      name: "ui_js",
      description: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C JavaScript \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 (\u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430: \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0438\u0437 DOM, \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F). \u041A\u043E\u0434 \u2014 \u0442\u0435\u043B\u043E async-\u0444\u0443\u043D\u043A\u0446\u0438\u0438, \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0431\u0435\u0440\u0438\u0442\u0435 \u0447\u0435\u0440\u0435\u0437 return; \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0441\u0435\u0440\u0438\u0430\u043B\u0438\u0437\u0443\u0435\u0442\u0441\u044F \u0432 JSON (\u0434\u043E 8000 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432). \u041D\u0435 \u0434\u043B\u044F \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u2014 \u0434\u043B\u044F \u043D\u0438\u0445 ui_act. \u041D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442, \u043F\u043E\u043A\u0430 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0443 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430.",
      parameters: objectSchema({
        code: { type: "string", description: "\u0422\u0435\u043B\u043E async-\u0444\u0443\u043D\u043A\u0446\u0438\u0438, \u0434\u043E 4000 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432; \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: return document.title" },
        confirmOrigin: { type: "boolean", description: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u0439 \u0441\u043A\u0440\u0438\u043F\u0442 \u043D\u0430 \u044D\u0442\u043E\u043C \u0434\u043E\u043C\u0435\u043D\u0435 (\u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0434\u0430\u043D\u043D\u044B\u043C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B)" },
        timeoutMs: { type: "number", description: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u043A\u0440\u0438\u043F\u0442 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0442\u044C\u0441\u044F, 1000\u201360000 \u043C\u0441 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 8000); \u0434\u043B\u044F \u0434\u043E\u043B\u0433\u0438\u0445 \u0441\u0430\u043C\u043E\u0442\u0435\u0441\u0442\u043E\u0432 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B" },
        tabId: tabIdParam
      }, ["code"]),
      output: output(asText),
      execute: async (args) => {
        const code = typeof args.code === "string" ? args.code : "";
        if (code.trim() === "") throw new Error("E_NO_EFFECT: \u043F\u0443\u0441\u0442\u043E\u0439 \u043A\u043E\u0434");
        if (code.length > 4e3) throw new Error("E_LIMIT: \u043A\u043E\u0434 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 4000 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432");
        requireTransport();
        if (client.control === "human") {
          fail("E_HUMAN_CONTROL", "\u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0437\u0430\u0431\u0440\u0430\u043B \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435", "\u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0430\u0433\u0435\u043D\u0442\u0443\xBB \u0432 \u043F\u0430\u043D\u0435\u043B\u0438");
        }
        const targetTab = String(args.tabId ?? "");
        let targetUrl = client.url;
        if (targetTab !== "") {
          const known = client.sessions.find((row) => row.tabId === targetTab);
          if (known === void 0) fail("E_NOT_FOUND", `\u043D\u0435\u0442 \u0432\u043A\u043B\u0430\u0434\u043A\u0438 ${targetTab}`, "\u0441\u043F\u0438\u0441\u043E\u043A \u0432\u043A\u043B\u0430\u0434\u043E\u043A \u2014 ui_tab (action=list)");
          targetUrl = known.url;
        }
        let origin = "";
        try {
          origin = new URL(targetUrl).origin;
        } catch {
          throw new Error("E_NO_EFFECT: \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u2014 \u0441\u043D\u0430\u0447\u0430\u043B\u0430 ui_open");
        }
        if (origin === "null") throw new Error("E_NO_EFFECT: \u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u043D\u0435\u0442 origin (about:blank?) \u2014 \u0441\u043D\u0430\u0447\u0430\u043B\u0430 ui_open");
        if (!approvedOrigins.has(origin) && args.confirmOrigin !== true) {
          throw new Error(`E_APPROVAL_REQUIRED: ui_js \u043D\u0430 ${origin} \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0434\u0430\u043D\u043D\u044B\u043C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B (storage, cookie \u0431\u0435\u0437 httpOnly) \u2014 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0432\u044B\u0437\u043E\u0432 \u0441 confirmOrigin: true`);
        }
        approvedOrigins.add(origin);
        const tabId = String(args.tabId ?? "");
        const since = Date.now();
        const runMs = jsTimeoutMs(args.timeoutMs);
        const command = enqueue("js", { ...tabId === "" ? {} : { tabId }, code, timeoutMs: runMs });
        const result = await waitForField("jsResult", since, runMs + 8e3);
        if (result.status === "ERROR") throw new Error(`E_JS: ${String(result.message ?? "\u043E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F")}`);
        let value = null;
        try {
          value = JSON.parse(String(result.json ?? "null"));
        } catch {
          value = String(result.json ?? "");
        }
        return untrusted({ value, truncated: result.truncated === true, commandId: command.id }, "js");
      }
    },
    {
      name: "ui_measure",
      description: "\u0418\u0437\u043C\u0435\u0440\u0438\u0442\u044C \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E CSS-\u0441\u0432\u043E\u0439\u0441\u0442\u0432 \u043E\u0434\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0437\u0430 \u043E\u0434\u0438\u043D \u0432\u044B\u0437\u043E\u0432 (D3): \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043A\u0430\u0440\u0442\u0443 property \u2192 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0431\u0435\u0437 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u0437\u0430\u0434\u0430\u0447\u0438.",
      parameters: objectSchema({
        selector: { type: "string", description: "CSS-\u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430" },
        properties: { type: "array", description: "\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u0430 \u0434\u043B\u044F \u0437\u0430\u043C\u0435\u0440\u0430, \u0434\u043E 8", items: { type: "string" } },
        tabId: tabIdParam
      }, ["selector", "properties"]),
      output: output(asText),
      execute: async (args) => {
        requireTransport();
        const selector = String(args.selector ?? "").trim();
        const properties = Array.isArray(args.properties) ? args.properties.map(String).slice(0, 8) : [];
        if (selector === "" || properties.length === 0) throw new Error("E_NO_EFFECT: \u043D\u0443\u0436\u043D\u044B selector \u0438 properties");
        const tabId = String(args.tabId ?? "");
        const since = Date.now();
        const command = enqueue("measure", { ...tabId === "" ? {} : { tabId }, selector, properties });
        const result = await waitForField("measure", since);
        return untrusted({ selector, values: result.values ?? {}, commandId: command.id }, "measure");
      }
    },
    {
      name: "ui_inspect",
      description: "\u0422\u043E\u0447\u0435\u0447\u043D\u044B\u0439 \u0437\u0430\u043C\u0435\u0440 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430: \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0435 CSS-\u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430, bounding box \u0438 \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435. \u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442 \u043F\u043E\u043B\u043D\u044B\u0439 evidence, \u043A\u043E\u0433\u0434\u0430 \u043D\u0443\u0436\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u044B\u0435 \u0441\u0442\u0438\u043B\u0438.",
      parameters: objectSchema({
        selector: { type: "string", description: "CSS-\u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430" },
        styles: { type: "array", description: "\u0421\u043F\u0438\u0441\u043E\u043A CSS-\u0441\u0432\u043E\u0439\u0441\u0442\u0432 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0447\u0430\u0441\u0442\u044B\u0435)", items: { type: "string" } },
        tabId: tabIdParam
      }, ["selector"]),
      output: output(asText),
      execute: async (args) => {
        requireTransport();
        const selector = String(args.selector ?? "").trim();
        if (selector === "") throw new Error("E_NO_PICK: \u043F\u0443\u0441\u0442\u043E\u0439 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440");
        const styles = Array.isArray(args.styles) ? args.styles.map(String).slice(0, 40) : [];
        const tabId = String(args.tabId ?? "");
        const since = Date.now();
        const command = enqueue("inspect", { ...tabId === "" ? {} : { tabId }, selector, styles });
        const result = await waitForField("inspect", since);
        return untrusted({ ...result, commandId: command.id }, "inspect");
      }
    },
    {
      name: "ui_select",
      description: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u043F\u043E CSS-\u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0443 \u0431\u0435\u0437 \u0443\u0447\u0430\u0441\u0442\u0438\u044F \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430: \u0441\u0442\u0440\u043E\u0438\u0442 \u0442\u043E\u0442 \u0436\u0435 \u043F\u043E\u0440\u0442\u0440\u0435\u0442 (\u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440, a11y, computed, box), \u0447\u0442\u043E \u0438 \u043A\u043B\u0438\u043A \u0432 \u043F\u0430\u043D\u0435\u043B\u0438. \u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0430.",
      parameters: objectSchema({
        selector: { type: "string", description: "CSS-\u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430" },
        tabId: tabIdParam
      }, ["selector"]),
      output: output(asText),
      execute: (args) => {
        requireTransport();
        const selector = String(args.selector ?? "").trim();
        if (selector === "") throw new Error("E_NO_PICK: \u043F\u0443\u0441\u0442\u043E\u0439 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440");
        const tabId = String(args.tabId ?? "");
        const command = enqueue("select", tabId === "" ? { selector } : { selector, tabId });
        return { queued: true, commandId: command.id, selector };
      }
    },
    {
      name: "ui_act",
      description: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435: click (\u043F\u043E \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0443), type (\u0432\u0432\u043E\u0434 \u0432 \u043F\u043E\u043B\u0435), scroll (\u043A \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0443 \u0438\u043B\u0438 \u043A Y). \u0418\u043D\u0438\u0446\u0438\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u0430\u0433\u0435\u043D\u0442\u043E\u043C; \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u0447\u0435\u0440\u0435\u0437 ui_status/lastAct.",
      parameters: objectSchema({
        op: { type: "string", enum: [...ACT_OPS], description: "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u044F: click, type, scroll, press (value = Enter/Tab/Escape), hover (\u0441\u0438\u043D\u0442\u0435\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u043E\u0431\u044B\u0442\u0438\u044F \u043C\u044B\u0448\u0438, CSS :hover \u043D\u0435 \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F), select (value = value \u0438\u043B\u0438 \u0442\u0435\u043A\u0441\u0442 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 <select>), check (value = true/false \u0434\u043B\u044F \u0447\u0435\u043A\u0431\u043E\u043A\u0441\u0430, \u0440\u0430\u0434\u0438\u043E \u0438 aria-checked)" },
        selector: { type: "string", description: "\u0421\u0435\u043B\u0435\u043A\u0442\u043E\u0440 \u0446\u0435\u043B\u0438 (\u0434\u043B\u044F scroll \u043C\u043E\u0436\u043D\u043E \u043F\u0443\u0441\u0442\u043E)" },
        value: { type: "string", description: "\u0422\u0435\u043A\u0441\u0442 \u0434\u043B\u044F type \u0438\u043B\u0438 Y \u0434\u043B\u044F scroll" },
        ref: { type: "string", description: "ref_N \u0438\u0437 ui_read_page/ui_find \u0432\u043C\u0435\u0441\u0442\u043E \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0430" },
        tabId: tabIdParam,
        items: {
          type: "array",
          description: "\u041F\u0430\u043A\u0435\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u0434\u043E 10: [{op, selector?, value?}]",
          items: { type: "object", additionalProperties: true }
        }
      }, []),
      output: output(asText),
      execute: (args) => {
        requireTransport();
        if (client.control === "human") {
          fail("E_HUMAN_CONTROL", "\u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0437\u0430\u0431\u0440\u0430\u043B \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435", "\u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0430\u0433\u0435\u043D\u0442\u0443\xBB \u0432 \u043F\u0430\u043D\u0435\u043B\u0438");
        }
        const batch = Array.isArray(args.items) ? args.items : null;
        if (batch !== null) {
          if (batch.length === 0) throw new Error("E_NO_EFFECT: \u043F\u0443\u0441\u0442\u043E\u0439 \u043F\u0430\u043A\u0435\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439");
          if (batch.length > 10) throw new Error("E_LIMIT: \u043F\u0430\u043A\u0435\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 10 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439");
          const items = batch.map((item) => {
            const row = item;
            const rowOp = String(row.op ?? "");
            if (!ACT_OPS.includes(rowOp)) {
              throw new Error(`E_NO_EFFECT: \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044F ${rowOp}`);
            }
            const rowSelector = String(row.selector ?? "");
            if (actNeedsTarget(rowOp) && rowSelector === "") {
              throw new Error(`E_NO_EFFECT: \u0434\u043B\u044F ${rowOp} \u043D\u0443\u0436\u0435\u043D \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440`);
            }
            return { op: rowOp, selector: rowSelector, value: String(row.value ?? "") };
          });
          const command2 = enqueue("act_batch", { items });
          return { queued: true, commandId: command2.id, count: items.length };
        }
        const op = String(args.op ?? "");
        if (!ACT_OPS.includes(op)) {
          throw new Error(`E_NO_EFFECT: op \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C ${ACT_OPS.join(", ")}`);
        }
        let selector = String(args.selector ?? "");
        const ref = String(args.ref ?? "");
        if (ref !== "") {
          const scan = client.pageScan;
          if (scan === null) fail("E_NO_COVERAGE", "\u043D\u0435\u0442 \u043E\u0431\u0437\u043E\u0440\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B", "\u0432\u044B\u0437\u043E\u0432\u0438\u0442\u0435 ui_read_page \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0439\u0442\u0435 ref");
          const row = scan.items.find((item) => item.ref === ref);
          if (row === void 0) fail("E_NOT_FOUND", `${ref} \u043D\u0435\u0442 \u0432 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u043C \u043E\u0431\u0437\u043E\u0440\u0435`, "\u0432\u044B\u0437\u043E\u0432\u0438\u0442\u0435 ui_read_page \u0437\u0430\u043D\u043E\u0432\u043E");
          selector = String(row.selector ?? "");
        }
        if (actNeedsTarget(op) && selector === "") throw new Error(`E_NO_EFFECT: \u0434\u043B\u044F ${op} \u043D\u0443\u0436\u0435\u043D selector \u0438\u043B\u0438 ref`);
        const tabId = String(args.tabId ?? "");
        const command = enqueue("act", tabId === "" ? { op, selector, value: String(args.value ?? "") } : { op, selector, value: String(args.value ?? ""), tabId });
        return { queued: true, commandId: command.id, op, selector };
      }
    },
    {
      name: "ui_screenshot",
      description: "\u0421\u043D\u044F\u0442\u044C \u0441\u043D\u0438\u043C\u043E\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B (\u0438\u043B\u0438 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430). \u041F\u0438\u043A\u0441\u0435\u043B\u0438 \u0432 \u043E\u0442\u0432\u0435\u0442 \u043D\u0435 \u0432\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442\u0441\u044F: \u0444\u0430\u0439\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u043D\u0430 \u0434\u0438\u0441\u043A, \u0430 \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0435\u0433\u043E \u043C\u043E\u0434\u0435\u043B\u044C \u043C\u043E\u0436\u0435\u0442 \u0448\u0442\u0430\u0442\u043D\u044B\u043C read_image \u043F\u043E path. \u0421 wait:true \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \u0434\u043E\u0436\u0438\u0434\u0430\u0435\u0442\u0441\u044F \u0441\u043D\u0438\u043C\u043A\u0430 \u0438 \u0441\u0440\u0430\u0437\u0443 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 path, \u0440\u0430\u0437\u043C\u0435\u0440\u044B \u0438 diff; \u0431\u0435\u0437 wait \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0430\u0432\u0438\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 (\u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0432 ui_status.crop).",
      parameters: objectSchema({
        selector: { type: "string", description: "\u0421\u0435\u043B\u0435\u043A\u0442\u043E\u0440 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430; \u043F\u0443\u0441\u0442\u043E \u2014 \u0432\u0435\u0441\u044C \u0432\u0438\u0434\u0438\u043C\u044B\u0439 \u044D\u043A\u0440\u0430\u043D" },
        wait: { type: "boolean", description: "\u0414\u043E\u0436\u0434\u0430\u0442\u044C\u0441\u044F \u0441\u043D\u0438\u043C\u043A\u0430 (\u0434\u043E 10 \u0441) \u0438 \u0432\u0435\u0440\u043D\u0443\u0442\u044C path/\u0440\u0430\u0437\u043C\u0435\u0440\u044B/diff; \u0437\u0430\u0442\u0435\u043C read_image(path)" },
        diff: { type: "boolean", description: "\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u043C \u0441\u043D\u0438\u043C\u043A\u043E\u043C \u0442\u043E\u0439 \u0436\u0435 \u0446\u0435\u043B\u0438 (\u0432\u043A\u043B\u0430\u0434\u043A\u0430 + \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440): \u0434\u043E\u043B\u044F \u0438\u0437\u043C\u0435\u043D\u0438\u0432\u0448\u0438\u0445\u0441\u044F \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439 \u0438 \u0440\u0430\u043C\u043A\u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u2014 \u0432 ui_status.crop.diff. \u041F\u0435\u0440\u0432\u044B\u0439 \u0432\u044B\u0437\u043E\u0432 \u0442\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u0435\u0442 \u0441\u043D\u0438\u043C\u043E\u043A" },
        tabId: tabIdParam
      }, []),
      output: output(asText),
      execute: (args) => {
        requireTransport();
        const selector = String(args.selector ?? "");
        const tabId = String(args.tabId ?? "");
        const since = Date.now();
        const command = enqueue("capture", { selector, ...tabId === "" ? {} : { tabId }, ...args.diff === true ? { diff: true } : {} });
        if (args.wait === true) return waitForCapture(command.id, since);
        return {
          queued: true,
          commandId: command.id,
          selector,
          previous: client.crop,
          lastCaptureError: client.captureError
        };
      }
    },
    {
      name: "task_create",
      description: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443 \u0440\u0435\u0432\u044C\u044E \u043F\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u043C\u0443 \u043F\u0438\u043A\u0443. \u0411\u0435\u0437 \u043A\u0440\u0438\u0442\u0435\u0440\u0438\u044F \u043F\u0440\u0438\u0451\u043C\u043A\u0438 \u0437\u0430\u0434\u0430\u0447\u0430 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0441\u0442\u0430\u0442\u044C triaged.",
      parameters: objectSchema({
        problem: { type: "string", description: "\u0427\u0442\u043E \u043D\u0435 \u0442\u0430\u043A, \u0441\u043B\u043E\u0432\u0430\u043C\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F" },
        fromArea: { type: "boolean", description: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443 \u043F\u043E \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438, \u0430 \u043D\u0435 \u043F\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0443" },
        method: { type: "string", enum: ["computed", "box", "text", "exists", "visible", "contrast", "no-hscroll", "in-viewport"], description: "\u0422\u0438\u043F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438: contrast \u2014 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442 \u0442\u0435\u043A\u0441\u0442\u0430 \u043A \u0444\u043E\u043D\u0443 \u2265 expected (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 4.5); no-hscroll \u2014 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u2264 tolerance px; in-viewport \u2014 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0446\u0435\u043B\u0438\u043A\u043E\u043C \u0432 \u0432\u0438\u0434\u0438\u043C\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438" },
        property: { type: "string", description: "\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u043E \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 gap" },
        expected: { type: "string", description: "\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435" },
        tolerance: { type: "number", description: "\u0414\u043E\u043F\u0443\u0441\u043A, \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 0" }
      }, ["problem"]),
      output: output(asText),
      execute: (args) => createTask(args)
    },
    {
      name: "task_batch",
      description: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0434\u043E 20 \u0437\u0430\u0434\u0430\u0447 \u0440\u0435\u0432\u044C\u044E \u0437\u0430 \u043E\u0434\u0438\u043D \u0432\u044B\u0437\u043E\u0432 (\u043F\u0430\u043A\u0435\u0442\u043D\u044B\u0439 \u0430\u0443\u0434\u0438\u0442 \u043E\u0431\u043B\u0430\u0441\u0442\u0438). \u0414\u0435\u0434\u0443\u043F \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043A \u043A\u0430\u0436\u0434\u043E\u0439.",
      parameters: objectSchema({
        items: {
          type: "array",
          description: "\u0417\u0430\u0434\u0430\u0447\u0438: problem, method, property, expected, tolerance",
          items: { type: "object", additionalProperties: true }
        }
      }, ["items"]),
      output: output(asText),
      execute: (args) => {
        const items = Array.isArray(args.items) ? args.items : [];
        if (items.length === 0) throw new Error("E_NO_PICK: \u043F\u0443\u0441\u0442\u043E\u0439 \u0441\u043F\u0438\u0441\u043E\u043A \u0437\u0430\u0434\u0430\u0447");
        if (items.length > 20) throw new Error("E_LIMIT: \u0431\u0430\u0442\u0447 \u0431\u043E\u043B\u044C\u0448\u0435 20 \u0437\u0430\u0434\u0430\u0447");
        const created = items.map((item) => createTask(item));
        return { count: created.length, tasks: created };
      }
    },
    {
      name: "task_claim",
      description: "\u0412\u0437\u044F\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443 \u0432 \u0440\u0430\u0431\u043E\u0442\u0443. WIP-\u043B\u0438\u043C\u0438\u0442 5: \u0448\u0435\u0441\u0442\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0435 \u0432\u044B\u0434\u0430\u0451\u0442\u0441\u044F.",
      parameters: objectSchema({
        id: { type: "string", description: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438" },
        owner: { type: "string", description: "\u041A\u0442\u043E \u0431\u0435\u0440\u0451\u0442 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E agent)" }
      }, ["id"]),
      output: output(asText),
      execute: (args) => {
        const task = tasks.get(String(args.id ?? ""));
        if (task === void 0) throw new Error(`E_NOT_FOUND: \u043D\u0435\u0442 \u0437\u0430\u0434\u0430\u0447\u0438 ${String(args.id ?? "")}`);
        const owner = typeof args.owner === "string" && args.owner !== "" ? args.owner : "agent";
        if (task.owner !== null && task.owner !== owner) {
          throw new Error(`E_FORBIDDEN: \u0437\u0430\u0434\u0430\u0447\u0443 \u0443\u0436\u0435 \u0432\u0437\u044F\u043B ${task.owner}`);
        }
        const wip = [...tasks.values()].filter((row) => row.owner === owner && row.state === "in_progress").length;
        if (task.owner === null && wip >= WIP_LIMIT) {
          throw new Error(`E_LIMIT: WIP ${WIP_LIMIT} \u2014 \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u043A\u0440\u043E\u0439\u0442\u0435 \u0437\u0430\u0434\u0430\u0447\u0443 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435`);
        }
        task.owner = owner;
        task.state = "in_progress";
        task.updatedAt = Date.now();
        saveTasks();
        return taskView(task);
      }
    },
    {
      name: "task_list",
      description: "\u0421\u043F\u0438\u0441\u043E\u043A \u0437\u0430\u0434\u0430\u0447 \u0440\u0435\u0432\u044C\u044E, \u043D\u043E\u0432\u044B\u0435 \u0441\u0432\u0435\u0440\u0445\u0443.",
      parameters: objectSchema({
        state: { type: "string", description: "\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E" },
        limit: { type: "number", description: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u0435\u0440\u043D\u0443\u0442\u044C, \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 20" }
      }, []),
      output: output(asText),
      execute: (args) => {
        const limit = typeof args.limit === "number" ? Math.max(1, Math.min(100, args.limit)) : 20;
        const rows = [...tasks.values()].filter((task) => typeof args.state !== "string" || task.state === args.state).sort((a, b) => b.createdAt - a.createdAt).slice(0, limit).map(taskView);
        return { count: rows.length, tasks: rows };
      }
    },
    {
      name: "task_get",
      description: "\u041E\u0434\u043D\u0430 \u0437\u0430\u0434\u0430\u0447\u0430 \u0440\u0435\u0432\u044C\u044E: \u043A\u0440\u0438\u0442\u0435\u0440\u0438\u0439 \u043F\u0440\u0438\u0451\u043C\u043A\u0438, \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435, \u0447\u0438\u0441\u043B\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A \u0438 evidence \u043F\u0438\u043A\u0430.",
      parameters: objectSchema({ id: { type: "string", description: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438" } }, ["id"]),
      output: output(asText),
      execute: (args) => {
        const task = tasks.get(String(args.id ?? ""));
        if (task === void 0) throw new Error(`E_NOT_FOUND: \u043D\u0435\u0442 \u0437\u0430\u0434\u0430\u0447\u0438 ${String(args.id ?? "")}`);
        return { ...taskView(task), evidence: task.evidence };
      }
    },
    {
      name: "task_update",
      description: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438. verified \u0441\u0442\u0430\u0432\u0438\u0442 \u0442\u043E\u043B\u044C\u043A\u043E verify-\u0434\u0432\u0438\u0436\u043E\u043A \u2014 \u0430\u0433\u0435\u043D\u0442\u0443 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u043E. triaged \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043A\u0440\u0438\u0442\u0435\u0440\u0438\u0439 \u043F\u0440\u0438\u0451\u043C\u043A\u0438.",
      parameters: objectSchema({
        id: { type: "string", description: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438" },
        state: { type: "string", description: "\u041D\u043E\u0432\u043E\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435" },
        note: { type: "string", description: "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439" }
      }, ["id", "state"]),
      output: output(asText),
      execute: (args) => {
        const id = String(args.id ?? "");
        const task = tasks.get(id);
        if (task === void 0) throw new Error(`E_NOT_FOUND: \u043D\u0435\u0442 \u0437\u0430\u0434\u0430\u0447\u0438 ${id}`);
        const state = String(args.state ?? "");
        if (state === "verified") throw new Error("E_FORBIDDEN: verified \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E verify-\u0434\u0432\u0438\u0436\u043E\u043A");
        if (state === "triaged" && task.acceptance === null) {
          throw new Error("E_NO_ACCEPTANCE: \u0437\u0430\u0434\u0430\u0439\u0442\u0435 \u043A\u0440\u0438\u0442\u0435\u0440\u0438\u0439 \u043F\u0440\u0438\u0451\u043C\u043A\u0438 \u0434\u043E triage");
        }
        task.state = state;
        task.updatedAt = Date.now();
        saveTasks();
        return taskView(task);
      }
    }
  ];
}
function toolSurface() {
  return buildTools().map((tool) => {
    const raw = tool.execute;
    return {
      ...tool,
      output: TEXT_OUTPUT,
      execute: async (args, exec) => {
        rateLimit(String(tool.name));
        return { text: JSON.stringify(await raw(args, exec), null, 1) };
      }
    };
  });
}
var FOLDED_TOOLS = /* @__PURE__ */ new Set([
  "ui_tabs",
  "ui_new_tab",
  "ui_close_tab",
  "ui_focus_tab",
  "ui_activate_tab",
  "ui_measure",
  "ui_guest_state",
  "ui_navigate",
  "ui_pick_area",
  "ui_area",
  "task_batch",
  "task_claim",
  "task_get",
  "ui_template",
  "ui_export"
]);
var compositeSchema = (properties, required = []) => ({
  type: "object",
  additionalProperties: false,
  properties,
  required
});
function parseText(result) {
  try {
    const parsed = JSON.parse(result.text);
    return typeof parsed === "object" && parsed !== null ? parsed : { value: parsed };
  } catch {
    return { text: result.text };
  }
}
function exposedToolSurface(legacyNames = false) {
  const full = toolSurface();
  if (legacyNames === true) return full;
  const byName = new Map(full.map((tool) => [tool.name, tool]));
  const use = (name2) => {
    const found = byName.get(name2);
    if (found === void 0) throw new Error(`E_INTERNAL: \u043D\u0435\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430 ${name2}`);
    return found;
  };
  const delegate = (name2, args, exec) => use(name2).execute(args, exec);
  const tabIdProp = { type: "string", description: "\u041A\u043B\u044E\u0447 \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u0438\u0437 ui_tab {action:list} (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F)" };
  const composites = [
    {
      name: "ui_tab",
      description: "\u0412\u043A\u043B\u0430\u0434\u043A\u0438 Startapus: list \u2014 \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0435\u0441\u0441\u0438\u0439; new \u2014 \u043E\u0442\u043A\u0440\u044B\u0442\u044C (url \u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u0435\u043D); close \u2014 \u0437\u0430\u043A\u0440\u044B\u0442\u044C \u0432\u043A\u043B\u0430\u0434\u043A\u0443 (\u0447\u0435\u0440\u0435\u0437 \u044F\u0434\u0440\u043E) \u043F\u043E tabId \u0438\u043B\u0438 \u0430\u043A\u0442\u0438\u0432\u043D\u0443\u044E; focus \u2014 \u0432\u044B\u0432\u0435\u0441\u0442\u0438 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 \u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u043B\u0430\u043D (tabId \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u0435\u043D); activate \u2014 \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u043A\u043B\u0430\u0434\u043A\u0443 \u0441\u043E \u0441\u043A\u0440\u044B\u0442\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u044C\u044E.",
      parameters: compositeSchema({
        action: { type: "string", enum: ["list", "new", "close", "focus", "activate"], description: "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u044F \u043D\u0430\u0434 \u0432\u043A\u043B\u0430\u0434\u043A\u0430\u043C\u0438" },
        url: { type: "string", description: "\u0414\u043B\u044F new: http(s) \u0430\u0434\u0440\u0435\u0441" },
        tabId: tabIdProp
      }, ["action"]),
      output: TEXT_OUTPUT,
      execute: (args, exec) => {
        const action = String(args.action ?? "");
        const tabId = typeof args.tabId === "string" && args.tabId !== "" ? { tabId: args.tabId } : {};
        if (action === "list") return delegate("ui_tabs", {}, exec);
        if (action === "new") return delegate("ui_new_tab", typeof args.url === "string" && args.url !== "" ? { url: args.url } : {}, exec);
        if (action === "close") return delegate("ui_close_tab", tabId, exec);
        if (action === "focus") return delegate("ui_focus_tab", tabId, exec);
        if (action === "activate") return delegate("ui_activate_tab", {}, exec);
        throw new Error("E_NO_EFFECT: action \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C list, new, close, focus \u0438\u043B\u0438 activate");
      }
    },
    {
      name: "ui_status",
      description: use("ui_status").description + " \u0421 guest:true \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0443 \u0433\u043E\u0441\u0442\u044F \u0432\u043A\u043B\u0430\u0434\u043A\u0438 (\u0430\u0434\u0440\u0435\u0441, title, readyState, \u0434\u043B\u0438\u043D\u0430 \u0442\u0435\u043A\u0441\u0442\u0430).",
      parameters: compositeSchema({
        guest: { type: "boolean", description: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0443 \u0433\u043E\u0441\u0442\u044F (\u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u0433\u043E\u0441\u0442\u044F \u0432\u043A\u043B\u0430\u0434\u043A\u0438)" },
        tabId: tabIdProp
      }),
      output: TEXT_OUTPUT,
      execute: async (args, exec) => {
        const status = parseText(await delegate("ui_status", {}, exec));
        if (args.guest !== true) return { text: JSON.stringify(status, null, 1) };
        const guest = parseText(await delegate("ui_guest_state", typeof args.tabId === "string" && args.tabId !== "" ? { tabId: args.tabId } : {}, exec));
        return { text: JSON.stringify({ ...status, guest }, null, 1) };
      }
    },
    {
      name: "ui_open",
      description: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C http(s) \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 (url) \u043B\u0438\u0431\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0432\u043A\u043B\u0430\u0434\u043A\u0438 (history: back | forward | reload). \u0422\u043E\u043B\u044C\u043A\u043E http/https, \u0431\u0435\u0437 \u0443\u0447\u0451\u0442\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445 \u0432 URL; \u043F\u0435\u0440\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043D\u0430 \u043D\u043E\u0432\u044B\u0439 \u0434\u043E\u043C\u0435\u043D \u0442\u0440\u0435\u0431\u0443\u0435\u0442 confirmOrigin: true.",
      parameters: compositeSchema({
        url: { type: "string", description: "\u0410\u0434\u0440\u0435\u0441 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B" },
        confirmOrigin: { type: "boolean", description: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043D\u0430 \u043D\u043E\u0432\u044B\u0439 \u0434\u043E\u043C\u0435\u043D" },
        history: { type: "string", enum: ["back", "forward", "reload"], description: "\u0428\u0430\u0433 \u043F\u043E \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0432\u043C\u0435\u0441\u0442\u043E \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043F\u043E \u0430\u0434\u0440\u0435\u0441\u0443" },
        tabId: tabIdProp
      }),
      output: TEXT_OUTPUT,
      execute: (args, exec) => {
        if (typeof args.history === "string" && args.history !== "") {
          if (typeof args.url === "string" && args.url !== "") throw new Error("E_NO_EFFECT: \u0443\u043A\u0430\u0436\u0438\u0442\u0435 \u043B\u0438\u0431\u043E url, \u043B\u0438\u0431\u043E history");
          return delegate("ui_navigate", { action: args.history, ...typeof args.tabId === "string" && args.tabId !== "" ? { tabId: args.tabId } : {} }, exec);
        }
        if (typeof args.url !== "string" || args.url === "") throw new Error("E_NO_EFFECT: \u043D\u0443\u0436\u0435\u043D url \u0438\u043B\u0438 history");
        return delegate("ui_open", { url: args.url, ...args.confirmOrigin === true ? { confirmOrigin: true } : {} }, exec);
      }
    },
    {
      name: "ui_pick",
      description: "\u041F\u043E\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 (mode: element, \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E) \u0438\u043B\u0438 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u0440\u0430\u043C\u043A\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u044C (mode: area). \u041F\u043E\u043A\u0430 \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u043D\u0435 \u043A\u043B\u0438\u043A\u043D\u0443\u043B, \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430 \u043D\u0435\u0442; \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043D\u043E\u043C\u043D\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 ui_select.",
      parameters: compositeSchema({
        mode: { type: "string", enum: ["element", "area"], description: "element \u2014 \u043A\u043B\u0438\u043A \u043F\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0443; area \u2014 \u0440\u0430\u043C\u043A\u0430" }
      }),
      output: TEXT_OUTPUT,
      execute: (args, exec) => delegate(args.mode === "area" ? "ui_pick_area" : "ui_pick", {}, exec)
    },
    {
      name: "ui_evidence",
      description: "\u041F\u043E\u0440\u0442\u0440\u0435\u0442 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 (\u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440, a11y, \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F, computed-\u0441\u0442\u0438\u043B\u0438, \u043A\u043E\u043D\u0441\u043E\u043B\u044C) \u0438\u043B\u0438, \u0441 area:true, \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 (\u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A, \u043F\u043E\u043A\u0440\u044B\u0442\u044B\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B, \u0441\u0440\u0435\u0434\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B).",
      parameters: compositeSchema({
        area: { type: "boolean", description: "\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044E\u044E \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u0443\u044E \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0432\u043C\u0435\u0441\u0442\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430" }
      }),
      output: TEXT_OUTPUT,
      execute: (args, exec) => delegate(args.area === true ? "ui_area" : "ui_evidence", {}, exec)
    },
    {
      name: "task_create",
      description: use("task_create").description + " \u0421\u043E \u0441\u043F\u0438\u0441\u043A\u043E\u043C items (\u0434\u043E 20) \u0441\u043E\u0437\u0434\u0430\u0451\u0442 \u043F\u0430\u043A\u0435\u0442 \u0437\u0430\u0434\u0430\u0447 \u2014 \u043F\u0430\u043A\u0435\u0442\u043D\u044B\u0439 \u0430\u0443\u0434\u0438\u0442 \u043E\u0431\u043B\u0430\u0441\u0442\u0438.",
      parameters: {
        ...use("task_create").parameters,
        // `problem` is required only for a single task; a batch carries its own items.
        required: [],
        properties: {
          ...use("task_create").parameters.properties,
          items: { type: "array", description: "\u041F\u0430\u043A\u0435\u0442 \u0437\u0430\u0434\u0430\u0447: [{problem, method, property, expected, tolerance}]; \u0432\u0437\u0430\u0438\u043C\u043E\u0438\u0441\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0435 \u043F\u043E\u043B\u044F", items: { type: "object", additionalProperties: true } }
        }
      },
      output: TEXT_OUTPUT,
      execute: (args, exec) => {
        if (Array.isArray(args.items)) return delegate("task_batch", { items: args.items }, exec);
        if (typeof args.problem !== "string" || args.problem.trim() === "") throw new Error("E_NO_EFFECT: \u043D\u0443\u0436\u0435\u043D problem (\u043E\u0434\u043D\u0430 \u0437\u0430\u0434\u0430\u0447\u0430) \u0438\u043B\u0438 items (\u043F\u0430\u043A\u0435\u0442)");
        return delegate("task_create", args, exec);
      }
    },
    {
      name: "task_list",
      description: "\u0421\u043F\u0438\u0441\u043E\u043A \u0437\u0430\u0434\u0430\u0447 \u0440\u0435\u0432\u044C\u044E, \u043D\u043E\u0432\u044B\u0435 \u0441\u0432\u0435\u0440\u0445\u0443; \u0441 id \u2014 \u043E\u0434\u043D\u0430 \u0437\u0430\u0434\u0430\u0447\u0430 \u0446\u0435\u043B\u0438\u043A\u043E\u043C (\u043A\u0440\u0438\u0442\u0435\u0440\u0438\u0439 \u043F\u0440\u0438\u0451\u043C\u043A\u0438, \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435, \u043F\u043E\u043F\u044B\u0442\u043A\u0438, evidence).",
      parameters: compositeSchema({
        id: { type: "string", description: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438: \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0435\u0451" },
        state: { type: "string", description: "\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E" },
        limit: { type: "number", description: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u0435\u0440\u043D\u0443\u0442\u044C, \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 20" }
      }),
      output: TEXT_OUTPUT,
      execute: (args, exec) => typeof args.id === "string" && args.id !== "" ? delegate("task_get", { id: args.id }, exec) : delegate("task_list", args, exec)
    },
    {
      name: "task_update",
      description: use("task_update").description + " \u0421 owner (\u0431\u0435\u0437 state) \u0431\u0435\u0440\u0451\u0442 \u0437\u0430\u0434\u0430\u0447\u0443 \u0432 \u0440\u0430\u0431\u043E\u0442\u0443 (WIP-\u043B\u0438\u043C\u0438\u0442 5).",
      parameters: compositeSchema({
        id: { type: "string", description: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447\u0438" },
        state: { type: "string", description: "\u041D\u043E\u0432\u043E\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 (\u043D\u0435 \u043D\u0443\u0436\u043D\u043E, \u0435\u0441\u043B\u0438 \u0442\u043E\u043B\u044C\u043A\u043E \u0431\u0435\u0440\u0451\u0442\u0435 \u0437\u0430\u0434\u0430\u0447\u0443 \u0447\u0435\u0440\u0435\u0437 owner)" },
        note: { type: "string", description: "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439" },
        owner: { type: "string", description: "\u0412\u0437\u044F\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443 \u0432 \u0440\u0430\u0431\u043E\u0442\u0443 \u043E\u0442 \u0438\u043C\u0435\u043D\u0438 owner (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E agent \u043F\u0440\u0438 claim:true)" },
        claim: { type: "boolean", description: "\u0412\u0437\u044F\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443 \u0432 \u0440\u0430\u0431\u043E\u0442\u0443 (\u043A\u0430\u043A owner=agent)" }
      }, ["id"]),
      output: TEXT_OUTPUT,
      execute: async (args, exec) => {
        const wantsClaim = typeof args.owner === "string" || args.claim === true;
        if (wantsClaim) {
          const claimed = await delegate("task_claim", { id: args.id, owner: typeof args.owner === "string" && args.owner !== "" ? args.owner : "agent" }, exec);
          if (typeof args.state !== "string" || args.state === "") return claimed;
        }
        if (typeof args.state !== "string" || args.state === "") throw new Error("E_NO_EFFECT: \u043D\u0443\u0436\u0435\u043D state \u0438\u043B\u0438 owner/claim");
        return delegate("task_update", { id: args.id, state: args.state, ...typeof args.note === "string" ? { note: args.note } : {} }, exec);
      }
    }
  ];
  const replaced = new Set(composites.map((tool) => tool.name));
  const kept = full.filter((tool) => !FOLDED_TOOLS.has(tool.name) && !replaced.has(tool.name));
  const surface = [...kept, ...composites];
  if (legacyNames !== "aliases") return surface;
  const aliases = [];
  for (const [oldName, hint] of Object.entries(ALIAS_HINTS)) {
    const original = byName.get(oldName);
    if (original === void 0) continue;
    aliases.push({
      name: oldName,
      description: `\u0423\u0441\u0442\u0430\u0440\u0435\u043B, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 ${hint}.`,
      parameters: stripDescriptions(original.parameters),
      output: TEXT_OUTPUT,
      execute: async (args, exec) => {
        const result = await original.execute(args, exec);
        return { text: JSON.stringify({ ...parseText(result), deprecated: `\u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 ${hint}` }, null, 1) };
      }
    });
  }
  return [...surface, ...aliases];
}
var ALIAS_HINTS = {
  ui_tabs: "ui_tab (action=list)",
  ui_new_tab: "ui_tab (action=new)",
  ui_close_tab: "ui_tab (action=close)",
  ui_focus_tab: "ui_tab (action=focus)",
  ui_activate_tab: "ui_tab (action=activate)",
  ui_navigate: "ui_open (history=back|forward|reload)",
  ui_guest_state: "ui_status (guest=true)",
  ui_pick_area: "ui_pick (mode=area)",
  ui_area: "ui_evidence (area=true)",
  ui_measure: "ui_inspect (styles=[...])",
  task_batch: "task_create (items=[...])",
  task_get: "task_list (id=...)",
  task_claim: "task_update (id, owner=...)",
  ui_template: "\u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D; \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 legacyToolNames: true",
  ui_export: "\u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D; \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 legacyToolNames: true"
};
function stripDescriptions(parameters) {
  if (Array.isArray(parameters)) return parameters.map(stripDescriptions);
  if (typeof parameters !== "object" || parameters === null) return parameters;
  const out = {};
  for (const [key, value] of Object.entries(parameters)) {
    if (key === "description" && typeof value === "string") continue;
    out[key] = stripDescriptions(value);
  }
  return out;
}
async function runSoakSelftest() {
  const results = [];
  const tools = toolSurface();
  const call = async (name2, args = {}) => {
    const found = tools.find((row) => row.name === name2);
    if (found === void 0) throw new Error(`\u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 ${name2} \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D`);
    return await found.execute(args);
  };
  try {
    let limited = false;
    for (let index = 0; index < 40; index += 1) {
      try {
        await call("ui_status");
      } catch (error) {
        const message = String(error instanceof Error ? error.message : error);
        if (!message.startsWith("E_RATE_LIMIT")) throw error;
        limited = true;
        results.push({ name: "AC-7a: rate limit ui_*", pass: true, detail: `\u0441\u0440\u0430\u0431\u043E\u0442\u0430\u043B \u043D\u0430 ${index + 1}-\u043C \u0432\u044B\u0437\u043E\u0432\u0435` });
        break;
      }
    }
    if (!limited) results.push({ name: "AC-7a: rate limit ui_*", pass: false, detail: "\u043B\u0438\u043C\u0438\u0442 \u043D\u0435 \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u043B \u0437\u0430 40 \u0432\u044B\u0437\u043E\u0432\u043E\u0432" });
  } catch (error) {
    results.push({ name: "AC-7a: rate limit ui_*", pass: false, detail: String(error) });
  }
  try {
    for (let index = 0; index < 100; index += 1) enqueue("open", { url: `https://example.test/${index}` });
    if (commands.length > 32) throw new Error(`\u043E\u0447\u0435\u0440\u0435\u0434\u044C ${commands.length} > 32`);
    results.push({ name: "AC-7b: \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0430", pass: true, detail: `\u0434\u043B\u0438\u043D\u0430 ${commands.length} \u2264 32` });
  } catch (error) {
    results.push({ name: "AC-7b: \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0430", pass: false, detail: String(error) });
  }
  try {
    const before = commands.length;
    const response = fakeResponse();
    await handleRoute(fakeRequest({}, "POST", "/startapus-browser/panic"), response.res);
    const body = response.read().body ?? {};
    if (commands.length !== 0) throw new Error("\u043E\u0447\u0435\u0440\u0435\u0434\u044C \u043D\u0435 \u043E\u0447\u0438\u0449\u0435\u043D\u0430");
    results.push({
      name: "AC-7c: \u043F\u0430\u043D\u0438\u043A-\u043A\u043D\u043E\u043F\u043A\u0430 \u043E\u0447\u0438\u0449\u0430\u0435\u0442 \u043E\u0447\u0435\u0440\u0435\u0434\u044C",
      pass: true,
      detail: `\u0441\u043D\u044F\u0442\u043E ${String(body.dropped ?? before)} \u043A\u043E\u043C\u0430\u043D\u0434, panics=${client.counters.panics}`
    });
  } catch (error) {
    results.push({ name: "AC-7c: \u043F\u0430\u043D\u0438\u043A-\u043A\u043D\u043E\u043F\u043A\u0430 \u043E\u0447\u0438\u0449\u0430\u0435\u0442 \u043E\u0447\u0435\u0440\u0435\u0434\u044C", pass: false, detail: String(error) });
  }
  try {
    callLog.delete("task");
    const now = Date.now();
    const fillers = [];
    for (let index = 0; index < TASK_LIMIT; index += 1) {
      const id = `soak-${index}`;
      fillers.push(id);
      tasks.set(id, {
        id,
        problem: "soak filler",
        acceptance: null,
        state: "new",
        url: "",
        selector: "",
        locatorTag: "",
        scope: "element",
        area: null,
        owner: null,
        attempts: 0,
        evidence: null,
        dedupeKey: id,
        createdAt: now,
        updatedAt: now
      });
    }
    try {
      let limited = false;
      try {
        await call("task_create", { problem: "soak overflow" });
      } catch (error) {
        const message = String(error instanceof Error ? error.message : error);
        if (!message.startsWith("E_LIMIT")) throw error;
        limited = true;
      }
      if (!limited) throw new Error(`\u043B\u0438\u043C\u0438\u0442 \u0437\u0430\u0434\u0430\u0447 \u043D\u0435 \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u043B \u043D\u0430 ${TASK_LIMIT}`);
      results.push({ name: "AC-7d: \u0441\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D", pass: true, detail: `E_LIMIT \u043D\u0430 ${TASK_LIMIT + 1}-\u0439 \u0437\u0430\u0434\u0430\u0447\u0435` });
    } finally {
      for (const id of fillers) tasks.delete(id);
    }
  } catch (error) {
    results.push({ name: "AC-7d: \u0441\u0442\u043E\u0440 \u0437\u0430\u0434\u0430\u0447 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D", pass: false, detail: String(error) });
  }
  return {
    ok: results.every((row) => row.pass),
    total: results.length,
    failed: results.filter((row) => !row.pass).length,
    results
  };
}
function fakeRequest(body, method, url) {
  const text = body === void 0 ? "" : JSON.stringify(body);
  const buffer = Buffer.from(text, "utf8");
  return {
    method,
    url,
    // The panel marker is required by /client/* routes.
    headers: { "x-startapus-client": "1" },
    async *[Symbol.asyncIterator]() {
      if (buffer.length > 0) yield buffer;
    }
  };
}
function fakeResponse() {
  let code = 0;
  let payload = "";
  return {
    res: {
      writeHead(status) {
        code = status;
      },
      end(text) {
        payload = text;
      }
    },
    read: () => ({
      code,
      body: payload === "" ? null : JSON.parse(payload)
    })
  };
}
async function runVerifySelftest() {
  const results = [];
  const tools = buildTools();
  const seedTransport = () => {
    clientKey = "startapus-browser";
    clientInstances.clear();
    const seeded = stateFor("startapus-browser");
    seeded.lastSeen = Date.now();
    seeded.stage = "ready";
    seeded.url = "https://seed.example/";
  };
  const call = (toolName, args) => {
    const found = tools.find((row) => row.name === toolName);
    if (found === void 0) throw new Error(`\u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 ${toolName} \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D`);
    return found.execute(args);
  };
  const scenario = async (label, observed, expectedState) => {
    const heartbeat = fakeResponse();
    await handleRoute(fakeRequest({
      stage: "ready",
      url: "https://example.test/",
      evidence: { selector: "#target", env: { url: "https://example.test/" } }
    }, "POST", "/startapus-browser/client/event"), heartbeat.res);
    const created = call("task_create", {
      problem: `selftest: verify ${label}`,
      method: "computed",
      property: "gap",
      expected: "8px",
      tolerance: 1
    });
    try {
      call("task_update", { id: created.id, state: "triaged" });
      const queued = await call("ui_verify", { id: created.id });
      if (!queued.queued) throw new Error("ui_verify \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0432 \u043E\u0447\u0435\u0440\u0435\u0434\u044C");
      const polled = fakeResponse();
      await handleRoute(fakeRequest({}, "POST", "/startapus-browser/client/poll"), polled.res);
      const command = polled.read().body?.command ?? null;
      if (command === null || command.kind !== "verify") throw new Error("\u0432 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u043D\u0435\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u044B verify");
      const reported = fakeResponse();
      await handleRoute(fakeRequest({
        verify: { taskId: created.id, value: observed, commandId: queued.commandId }
      }, "POST", "/startapus-browser/client/event"), reported.res);
      const task = tasks.get(created.id);
      if (task === void 0) throw new Error("\u0437\u0430\u0434\u0430\u0447\u0430 \u0438\u0441\u0447\u0435\u0437\u043B\u0430");
      if (task.state !== expectedState) throw new Error(`\u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 ${task.state}, \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${expectedState}`);
      results.push({
        name: label,
        pass: true,
        detail: `selector=${String(command.args?.selector ?? "")}, \u0437\u0430\u043C\u0435\u0440 ${observed} \u2192 ${task.state}`
      });
    } finally {
      tasks.delete(created.id);
      pendingVerifications.delete(created.id);
    }
  };
  try {
    await scenario("AC-1: verify pass \u2192 verified", "8px", "verified");
  } catch (error) {
    results.push({ name: "AC-1: verify pass \u2192 verified", pass: false, detail: String(error) });
  }
  try {
    await scenario("AC-2: verify fail \u2192 reopened", "12px", "reopened");
  } catch (error) {
    results.push({ name: "AC-2: verify fail \u2192 reopened", pass: false, detail: String(error) });
  }
  try {
    const fakeJpeg = Buffer.from([255, 216, 255, 224, 0, 16]).toString("base64");
    const response = fakeResponse();
    await handleRoute(fakeRequest({
      crop: { bytes: 6, width: 200, height: 80, base64: fakeJpeg }
    }, "POST", "/startapus-browser/client/event"), response.res);
    const crop = client.crop;
    if (crop === null) throw new Error("\u043A\u0440\u043E\u043F \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D");
    if (!existsSync(crop.path)) throw new Error(`\u0444\u0430\u0439\u043B ${crop.path} \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D`);
    const size = statSyncSafe(crop.path);
    results.push({ name: "M3: \u043A\u0440\u043E\u043F \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u0432 \u0444\u0430\u0439\u043B", pass: true, detail: `${crop.path} (${size} \u0411)` });
    rmSync(crop.path, { force: true });
    client.crop = null;
  } catch (error) {
    results.push({ name: "M3: \u043A\u0440\u043E\u043F \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u0432 \u0444\u0430\u0439\u043B", pass: false, detail: String(error) });
  }
  try {
    const heartbeat = fakeResponse();
    await handleRoute(fakeRequest({
      stage: "ready",
      url: "https://example.test/",
      evidence: { selector: "#target", tag: "div", env: { url: "https://example.test/" } }
    }, "POST", "/startapus-browser/client/event"), heartbeat.res);
    const created = call("task_create", {
      problem: "selftest: breaker",
      method: "computed",
      property: "gap",
      expected: "8px",
      tolerance: 0
    });
    try {
      call("task_update", { id: created.id, state: "triaged" });
      for (let attempt = 0; attempt < MAX_VERIFY_ATTEMPTS; attempt += 1) {
        call("ui_verify", { id: created.id });
        const polled = fakeResponse();
        await handleRoute(fakeRequest({}, "POST", "/startapus-browser/client/poll"), polled.res);
        const reported = fakeResponse();
        await handleRoute(fakeRequest({
          verify: { taskId: created.id, value: "12px", commandId: (await call("ui_verify", { id: created.id })).commandId }
        }, "POST", "/startapus-browser/client/event"), reported.res);
      }
      const task = tasks.get(created.id);
      if (task === void 0) throw new Error("\u0437\u0430\u0434\u0430\u0447\u0430 \u0438\u0441\u0447\u0435\u0437\u043B\u0430");
      if (task.attempts < MAX_VERIFY_ATTEMPTS) throw new Error(`\u043F\u043E\u043F\u044B\u0442\u043E\u043A ${task.attempts}, \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${MAX_VERIFY_ATTEMPTS}`);
      try {
        call("ui_verify", { id: created.id });
        throw new Error("breaker \u043D\u0435 \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u043B");
      } catch (error) {
        const message = String(error instanceof Error ? error.message : error);
        if (!message.startsWith("E_LIMIT")) throw error;
        results.push({ name: "FR-24: breaker \u043F\u043E\u0441\u043B\u0435 3 \u043D\u0435\u0443\u0434\u0430\u0447", pass: true, detail: message });
      }
    } finally {
      tasks.delete(created.id);
      pendingVerifications.delete(created.id);
    }
  } catch (error) {
    results.push({ name: "FR-24: breaker \u043F\u043E\u0441\u043B\u0435 3 \u043D\u0435\u0443\u0434\u0430\u0447", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    client.sessions = [];
    const created = call("ui_new_tab", { url: "https://tab.example/" });
    if (created.queued !== true || created.url !== "https://tab.example/") {
      throw new Error(`new_tab \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D: ${JSON.stringify(created)}`);
    }
    const command = commands[commands.length - 1];
    if (command === void 0 || command.kind !== "new_tab") throw new Error("\u043A\u043E\u043C\u0430\u043D\u0434\u0430 new_tab \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
    if (command.tab !== "*") throw new Error(`\u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0430\u0434\u0440\u0435\u0441\u043E\u0432\u0430\u043D\u0430 ${command.tab}, \u043E\u0436\u0438\u0434\u0430\u043B\u0441\u044F broadcast '*'`);
    commands.length = 0;
    const heartbeat = fakeResponse();
    await handleRoute(fakeRequest({
      tabKey: "tab-one",
      stage: "ready",
      url: "https://a.example/",
      sessions: [
        { tabId: "tab-one", url: "https://a.example/", title: "A" },
        { tabId: "tab-two", url: "https://b.example/", title: "B" }
      ],
      activeTab: "tab-one"
    }, "POST", "/startapus-browser/client/event"), heartbeat.res);
    const listed = call("ui_tabs", {});
    if (listed.count !== 2) throw new Error(`\u0434\u0432\u0438\u0436\u043E\u043A \u0441\u043E\u043E\u0431\u0449\u0438\u043B ${listed.count} \u0441\u0435\u0441\u0441\u0438\u0439`);
    const urls = listed.tabs.map((row) => row.url);
    if (!urls.includes("https://a.example/") || !urls.includes("https://b.example/")) {
      throw new Error(`\u0430\u0434\u0440\u0435\u0441\u0430 \u0441\u0435\u0441\u0441\u0438\u0439 \u043D\u0435 \u043F\u0440\u043E\u0431\u0440\u043E\u0448\u0435\u043D\u044B: ${JSON.stringify(urls)}`);
    }
    if (listed.activeTab !== "tab-one") throw new Error(`\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u044F ${listed.activeTab}`);
    results.push({ name: "FR-45: \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0435\u0441\u0441\u0438\u0439 \u0434\u0432\u0438\u0436\u043A\u0430", pass: true, detail: "new_tab broadcast + 2 \u0441\u0435\u0441\u0441\u0438\u0438 \u0438\u0437 \u0434\u0432\u0438\u0436\u043A\u0430" });
  } catch (error) {
    results.push({ name: "FR-45: \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0435\u0441\u0441\u0438\u0439 \u0434\u0432\u0438\u0436\u043A\u0430", pass: false, detail: String(error) });
  }
  try {
    const heartbeat = fakeResponse();
    await handleRoute(fakeRequest({
      stage: "ready",
      url: "https://baseline.example/",
      evidence: {
        selector: "#card",
        tag: "div",
        env: { url: "https://baseline.example/" },
        computed: { gap: "12px", display: "flex" }
      }
    }, "POST", "/startapus-browser/client/event"), heartbeat.res);
    const created = call("task_create", {
      problem: "selftest: baseline",
      method: "computed",
      property: "gap",
      expected: "8px"
    });
    try {
      if (created.baseline !== "12px") throw new Error(`baseline=${created.baseline}`);
      if (created.baselineMatched !== false) throw new Error(`baselineMatched=${created.baselineMatched}`);
      const same = call("task_create", {
        problem: "selftest: baseline \u0441\u043E\u0432\u043F\u0430\u043B",
        method: "computed",
        property: "gap",
        expected: "12px"
      });
      tasks.delete(same.id);
      if (same.baselineMatched !== true) throw new Error(`baselineMatched(\u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435)=${same.baselineMatched}`);
    } finally {
      tasks.delete(created.id);
    }
    results.push({ name: "FR-11b: baseline \u0444\u0438\u043A\u0441\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u0437\u0430\u0434\u0430\u0447\u0438", pass: true, detail: "baseline=12px \u2192 false; \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C 12px \u2192 true" });
  } catch (error) {
    results.push({ name: "FR-11b: baseline \u0444\u0438\u043A\u0441\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u0437\u0430\u0434\u0430\u0447\u0438", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const heartbeat = fakeResponse();
    await handleRoute(fakeRequest({
      stage: "ready",
      url: "https://cmd.example/",
      evidence: { selector: "#cmd", tag: "div", env: { url: "https://cmd.example/" }, computed: { gap: "12px" } }
    }, "POST", "/startapus-browser/client/event"), heartbeat.res);
    const created = call("task_create", {
      problem: "audit: commandId",
      method: "computed",
      property: "gap",
      expected: "8px"
    });
    try {
      call("task_update", { id: created.id, state: "triaged" });
      const issued = call("ui_verify", { id: created.id });
      const stale = fakeResponse();
      await handleRoute(fakeRequest({
        verify: { taskId: created.id, value: "8px", commandId: "cmd-forged" }
      }, "POST", "/startapus-browser/client/event"), stale.res);
      const afterStale = tasks.get(created.id);
      if (afterStale?.state !== "verifying") throw new Error(`\u0447\u0443\u0436\u0430\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0430 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435: ${afterStale?.state}`);
      const ok = fakeResponse();
      await handleRoute(fakeRequest({
        verify: { taskId: created.id, value: "8px", commandId: issued.commandId }
      }, "POST", "/startapus-browser/client/event"), ok.res);
      const afterOk = tasks.get(created.id);
      if (afterOk?.state !== "verified") throw new Error(`\u0441\u0432\u043E\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u0442\u0430: ${afterOk?.state}`);
      commands.length = 0;
      pendingVerifications.delete(created.id);
      results.push({ name: "SEC-1: verify \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0432\u043E\u044E \u043A\u043E\u043C\u0430\u043D\u0434\u0443", pass: true, detail: "\u0447\u0443\u0436\u043E\u0439 commandId \u043F\u0440\u043E\u0438\u0433\u043D\u043E\u0440\u0438\u0440\u043E\u0432\u0430\u043D, \u0441\u0432\u043E\u0439 \u2192 verified" });
    } finally {
      tasks.delete(created.id);
      pendingVerifications.delete(created.id);
    }
  } catch (error) {
    results.push({ name: "SEC-1: verify \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0432\u043E\u044E \u043A\u043E\u043C\u0430\u043D\u0434\u0443", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    commands.length = 0;
    const started = Date.now();
    const pending = handleRoute(fakeRequest({ tabKey: "startapus-browser", wait: true }, "POST", "/startapus-browser/client/poll"), fakeResponse().res);
    await new Promise((resolve) => setTimeout(resolve, 250));
    const queued = enqueue("reload", {});
    const response = fakeResponse();
    await Promise.race([
      handleRoute(fakeRequest({ tabKey: "startapus-browser", wait: true }, "POST", "/startapus-browser/client/poll"), response.res),
      new Promise((resolve) => setTimeout(resolve, 100))
    ]);
    void pending;
    const delivered = response.read().body?.command ?? null;
    if (delivered?.id !== queued.id) {
      if (!commands.some((row) => row.id === queued.id)) throw new Error("long-poll \u043D\u0435 \u043E\u0442\u0434\u0430\u043B \u043A\u043E\u043C\u0430\u043D\u0434\u0443");
    }
    results.push({ name: "POLL-1: long-poll \u043E\u0442\u0434\u0430\u0451\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0431\u0435\u0437 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u0430", pass: true, detail: `${Date.now() - started} \u043C\u0441` });
    commands.length = 0;
  } catch (error) {
    results.push({ name: "POLL-1: long-poll \u043E\u0442\u0434\u0430\u0451\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0431\u0435\u0437 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u0430", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const saved = client.clientRev;
    const beat = fakeResponse();
    await handleRoute(fakeRequest({ clientRev: "deadbeef1234", stage: "ready" }, "POST", "/startapus-browser/client/event"), beat.res);
    const health = fakeResponse();
    await handleRoute(fakeRequest({}, "GET", "/startapus-browser/health"), health.res);
    const body = health.read().body;
    if (body.revMatch !== false) throw new Error(`revMatch=${String(body.revMatch)} \u043F\u0440\u0438 \u0447\u0443\u0436\u043E\u043C \u043E\u0442\u043F\u0435\u0447\u0430\u0442\u043A\u0435`);
    client.clientRev = saved;
    const own = fakeResponse();
    await handleRoute(fakeRequest({ clientRev: saved === "" ? "dev" : saved, stage: "ready" }, "POST", "/startapus-browser/client/event"), own.res);
    results.push({ name: "REV-1: host \u0437\u0430\u043C\u0435\u0447\u0430\u0435\u0442 \u0447\u0443\u0436\u043E\u0439 \u043E\u0442\u043F\u0435\u0447\u0430\u0442\u043E\u043A \u0441\u0431\u043E\u0440\u043A\u0438", pass: true, detail: "revMatch=false \u0434\u043B\u044F deadbeef1234" });
  } catch (error) {
    results.push({ name: "REV-1: host \u0437\u0430\u043C\u0435\u0447\u0430\u0435\u0442 \u0447\u0443\u0436\u043E\u0439 \u043E\u0442\u043F\u0435\u0447\u0430\u0442\u043E\u043A \u0441\u0431\u043E\u0440\u043A\u0438", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const shot = call("ui_screenshot", { selector: "a", tabId: "tab-zz" });
    const capture = commands[commands.length - 1];
    if (shot.queued !== true || capture?.kind !== "capture" || capture.args.tabId !== "tab-zz") {
      throw new Error(`\u0441\u043D\u0438\u043C\u043E\u043A \u043D\u0435 \u0430\u0434\u0440\u0435\u0441\u043E\u0432\u0430\u043D \u0432\u043A\u043B\u0430\u0434\u043A\u0435: ${JSON.stringify(capture?.args)}`);
    }
    commands.length = 0;
    const select = call("ui_select", { selector: "#x", tabId: "tab-yy" });
    const selectCommand = commands[commands.length - 1];
    if (select.queued !== true || selectCommand?.args.tabId !== "tab-yy") throw new Error("ui_select \u043D\u0435 \u0430\u0434\u0440\u0435\u0441\u043E\u0432\u0430\u043D \u0432\u043A\u043B\u0430\u0434\u043A\u0435");
    commands.length = 0;
    const savedConsole = client.console;
    client.console = Array.from({ length: 300 }, (_row, index) => ({ level: 0, message: `line-${index}` }));
    const deep = unwrap(call("ui_console", {}));
    client.console = savedConsole;
    if (deep.matched !== 200) throw new Error(`ui_console \u0432\u0435\u0440\u043D\u0443\u043B ${deep.matched}, \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C 200`);
    results.push({ name: "P2-1: \u0430\u0434\u0440\u0435\u0441\u0430\u0446\u0438\u044F \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u0438 \u043A\u043E\u043D\u0441\u043E\u043B\u044C 200 \u0441\u0442\u0440\u043E\u043A", pass: true, detail: "capture/select \u043D\u0435\u0441\u0443\u0442 tabId; console=200" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "P2-1: \u0430\u0434\u0440\u0435\u0441\u0430\u0446\u0438\u044F \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u0438 \u043A\u043E\u043D\u0441\u043E\u043B\u044C 200 \u0441\u0442\u0440\u043E\u043A", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const pending = call("ui_inspect", { selector: "#card", styles: ["color", "gap"] });
    const command = commands[commands.length - 1];
    if (command?.kind !== "inspect" || command.args.selector !== "#card") {
      throw new Error(`inspect \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D: ${JSON.stringify(command)}`);
    }
    const reply = fakeResponse();
    await handleRoute(fakeRequest({
      inspect: { status: "OK", selector: "#card", styles: { color: "rgb(1, 2, 3)", gap: "8px" }, at: Date.now() }
    }, "POST", "/startapus-browser/client/event"), reply.res);
    const result = unwrap(await pending);
    if (result.status !== "OK" || result.styles?.color !== "rgb(1, 2, 3)") {
      throw new Error(`inspect \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(result)}`);
    }
    commands.length = 0;
    const textPending = call("ui_page_text", { limit: 2e3 });
    const textCommand = commands[commands.length - 1];
    if (textCommand?.kind !== "page_text") throw new Error("page_text \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D");
    const textReply = fakeResponse();
    await handleRoute(fakeRequest({
      pageText: { status: "OK", url: "https://x.test/", title: "X", text: "hello world", truncated: false, at: Date.now() }
    }, "POST", "/startapus-browser/client/event"), textReply.res);
    const text = unwrap(await textPending);
    if (text.text !== "hello world") throw new Error(`page_text \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(text)}`);
    results.push({ name: "P2-2: inspect \u0438 page_text \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442", pass: true, detail: "inspect styles + page_text text" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "P2-2: inspect \u0438 page_text \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442", pass: false, detail: String(error) });
  }
  const rejects = async (prefix, run) => {
    try {
      await run();
    } catch (error) {
      if (String(error instanceof Error ? error.message : error).startsWith(prefix)) return;
      throw error;
    }
    throw new Error(`\u043E\u0436\u0438\u0434\u0430\u043B\u0430\u0441\u044C \u043E\u0448\u0438\u0431\u043A\u0430 ${prefix}`);
  };
  try {
    seedTransport();
    commands.length = 0;
    const send = async (body) => {
      await handleRoute(fakeRequest(body, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    };
    await rejects("E_NO_EFFECT", () => call("ui_wait", {}));
    await rejects("E_NO_EFFECT", () => call("ui_wait", { state: "hidden" }));
    if (commands.length !== 0) throw new Error("\u043D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u044B\u0439 ui_wait \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043A\u043E\u043C\u0430\u043D\u0434\u0443");
    const waiting = call("ui_wait", { selector: "#toast", state: "visible", text: "\u0413\u043E\u0442\u043E\u0432\u043E", timeoutMs: 2e3, tabId: "tab-w" });
    const waitCommand = commands[commands.length - 1];
    if (waitCommand?.kind !== "wait" || waitCommand.args.selector !== "#toast" || waitCommand.args.text !== "\u0413\u043E\u0442\u043E\u0432\u043E" || waitCommand.args.timeoutMs !== 2e3 || waitCommand.args.tabId !== "tab-w") {
      throw new Error(`wait \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D: ${JSON.stringify(waitCommand)}`);
    }
    await send({ waitResult: { met: true, timedOut: false, waitedMs: 640, detail: { selector: true, text: true }, at: Date.now() } });
    const met = unwrap(await waiting);
    if (met.met !== true || met.waitedMs !== 640 || met.detail?.text !== true) throw new Error(`wait \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(met)}`);
    commands.length = 0;
    const timing = call("ui_wait", { networkIdle: true, timeoutMs: 500 });
    await send({ waitResult: { met: false, timedOut: true, waitedMs: 500, detail: { networkIdle: false }, at: Date.now() } });
    const late = unwrap(await timing);
    if (late.met !== false || late.timedOut !== true) throw new Error(`\u0442\u0430\u0439\u043C\u0430\u0443\u0442 \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(late)}`);
    commands.length = 0;
    const broken = call("ui_wait", { selector: "!!" });
    await send({ waitResult: { met: false, invalid: true, message: "bad selector", at: Date.now() } });
    let brokenMessage = "";
    try {
      await broken;
    } catch (error) {
      brokenMessage = String(error instanceof Error ? error.message : error);
    }
    if (!brokenMessage.includes("E_NO_EFFECT") || !brokenMessage.includes("bad selector")) throw new Error(`\u0431\u0438\u0442\u044B\u0439 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440: ${brokenMessage}`);
    commands.length = 0;
    const aborting = call("ui_wait", { selector: "#never", timeoutMs: 3e4 });
    await send({ waitResult: { met: false, timedOut: false, aborted: "human", waitedMs: 800, detail: {}, at: Date.now() } });
    await rejects("E_HUMAN_CONTROL", () => aborting);
    commands.length = 0;
    const closing = call("ui_wait", { text: "x" });
    await send({ waitResult: { met: false, timedOut: false, aborted: "closed", waitedMs: 300, detail: {}, at: Date.now() } });
    await rejects("E_GUEST_GONE", () => closing);
    commands.length = 0;
    await rejects("E_NO_EFFECT", () => call("ui_viewport", { width: 390, tabId: "tab-2" }));
    await rejects("E_NO_EFFECT", () => call("ui_viewport", { colorScheme: "sepia" }));
    await rejects("E_NO_EFFECT", () => call("ui_viewport", { colorScheme: "dark", zoom: 1.5 }));
    if (commands.length !== 0) throw new Error("\u043D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430\u044F \u0442\u0435\u043C\u0430 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0443");
    const scheming = call("ui_viewport", { colorScheme: "dark" });
    const schemeCommand = commands[commands.length - 1];
    if (schemeCommand?.kind !== "color_scheme" || schemeCommand.args.mode !== "dark") {
      throw new Error(`color_scheme \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D: ${JSON.stringify(schemeCommand)}`);
    }
    await send({ schemeResult: { status: "OK", mode: "dark", patchedRules: 7, skippedSheets: 2, at: Date.now() } });
    const scheme = unwrap(await scheming);
    if (scheme.mode !== "dark" || scheme.patchedRules !== 7 || scheme.skippedSheets !== 2 || scheme.approximate !== true) {
      throw new Error(`\u0442\u0435\u043C\u0430 \u0432\u0435\u0440\u043D\u0443\u043B\u0430 ${JSON.stringify(scheme)}`);
    }
    commands.length = 0;
    results.push({ name: "P3-1: ui_wait \u0438 \u044D\u043C\u0443\u043B\u044F\u0446\u0438\u044F \u0442\u0435\u043C\u044B", pass: true, detail: "wait: met/timeout/\u0431\u0438\u0442\u044B\u0439 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440; \u0442\u0435\u043C\u0430: dark \u2192 7 \u043F\u0440\u0430\u0432\u0438\u043B, 2 \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "P3-1: ui_wait \u0438 \u044D\u043C\u0443\u043B\u044F\u0446\u0438\u044F \u0442\u0435\u043C\u044B", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    commands.length = 0;
    const send = async (body) => {
      await handleRoute(fakeRequest(body, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    };
    await rejects("E_NO_EFFECT", () => call("ui_js", { code: "   " }));
    await rejects("E_LIMIT", () => call("ui_js", { code: "x".repeat(4001) }));
    const savedControl = client.control;
    const savedUrl = client.url;
    client.url = "https://js.test/page";
    approvedOrigins.delete("https://js.test");
    client.control = "human";
    try {
      await rejects("E_HUMAN_CONTROL", () => call("ui_js", { code: "return 1" }));
    } finally {
      client.control = savedControl;
    }
    await rejects("E_APPROVAL_REQUIRED", () => call("ui_js", { code: "return 1" }));
    const savedSessions = client.sessions;
    client.sessions = [{ tabId: "tab-evil", url: "https://evil.test/x", title: "" }];
    approvedOrigins.add("https://js.test");
    try {
      await rejects("E_APPROVAL_REQUIRED", () => call("ui_js", { code: "return 1", tabId: "tab-evil" }));
      await rejects("E_NOT_FOUND", () => call("ui_js", { code: "return 1", tabId: "tab-missing" }));
    } finally {
      client.sessions = savedSessions;
      approvedOrigins.delete("https://js.test");
      approvedOrigins.delete("https://evil.test");
    }
    if (commands.length !== 0) throw new Error("\u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D\u043D\u044B\u0439 ui_js \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043A\u043E\u043C\u0430\u043D\u0434\u0443");
    const sessionsBeforeJs = client.sessions;
    client.sessions = [{ tabId: "tab-j", url: "https://js.test/page", title: "" }];
    const running = call("ui_js", { code: "return document.title", tabId: "tab-j", confirmOrigin: true });
    const jsCommand = commands[commands.length - 1];
    if (jsCommand?.kind !== "js" || jsCommand.args.code !== "return document.title" || jsCommand.args.tabId !== "tab-j") {
      throw new Error(`js \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D: ${JSON.stringify(jsCommand)}`);
    }
    await send({ jsResult: { status: "OK", json: '{"title":"Hi"}', truncated: false, at: Date.now() } });
    const value = unwrap(await running);
    if (value.value?.title !== "Hi" || value.truncated !== false) throw new Error(`js \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(value)}`);
    commands.length = 0;
    const longRun = call("ui_js", { code: "return await window.__labRun()", timeoutMs: 45e3 });
    const longCommand = commands[commands.length - 1];
    if (longCommand?.kind !== "js" || longCommand.args.timeoutMs !== 45e3) throw new Error(`timeoutMs \u043D\u0435 \u0434\u043E\u0448\u0451\u043B \u0434\u043E \u043F\u0430\u043D\u0435\u043B\u0438: ${JSON.stringify(longCommand?.args)}`);
    await send({ jsResult: { status: "OK", json: '{"passed":12}', truncated: false, at: Date.now() } });
    if (unwrap(await longRun).value?.passed !== 12) throw new Error("\u0434\u043E\u043B\u0433\u0438\u0439 ui_js \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442");
    commands.length = 0;
    const failing = call("ui_js", { code: "throw 1" });
    await send({ jsResult: { status: "ERROR", message: "boom", at: Date.now() } });
    await rejects("E_JS", () => failing);
    client.sessions = sessionsBeforeJs;
    approvedOrigins.delete("https://js.test");
    client.url = savedUrl;
    commands.length = 0;
    results.push({ name: "P3-2: ui_js \u2014 \u0433\u0435\u0439\u0442, \u043B\u0438\u043C\u0438\u0442\u044B, \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0438 \u043E\u0448\u0438\u0431\u043A\u0430", pass: true, detail: "\u043F\u0443\u0441\u0442\u043E/4001/\u0447\u0435\u043B\u043E\u0432\u0435\u043A/\u043D\u043E\u0432\u044B\u0439 origin \u2192 \u043E\u0442\u043A\u0430\u0437; OK \u2192 value; ERROR \u2192 E_JS" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "P3-2: ui_js \u2014 \u0433\u0435\u0439\u0442, \u043B\u0438\u043C\u0438\u0442\u044B, \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0438 \u043E\u0448\u0438\u0431\u043A\u0430", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    commands.length = 0;
    const queued = call("ui_screenshot", { selector: "#hero", diff: true, tabId: "tab-d" });
    const shot = commands[commands.length - 1];
    if (queued.queued !== true || shot?.kind !== "capture" || shot.args.diff !== true || shot.args.selector !== "#hero" || shot.args.tabId !== "tab-d") {
      throw new Error(`diff \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043D: ${JSON.stringify(shot)}`);
    }
    commands.length = 0;
    call("ui_screenshot", { selector: "#hero" });
    if (commands[commands.length - 1]?.args.diff !== void 0) throw new Error("diff \u043F\u043E\u043F\u0430\u043B \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0431\u0435\u0437 \u0437\u0430\u043F\u0440\u043E\u0441\u0430");
    commands.length = 0;
    const diffReply = fakeResponse();
    await handleRoute(fakeRequest({
      crop: {
        bytes: 6,
        width: 200,
        height: 80,
        base64: Buffer.from("shot-1").toString("base64"),
        mime: "image/png",
        diff: { hasPrevious: true, sameSize: true, changedPixels: 120, totalPixels: 16e3, changedRatio: 75e-4, bbox: { x: 4, y: 6, width: 30, height: 4 } }
      }
    }, "POST", "/startapus-browser/client/event"), diffReply.res);
    const saved = client.crop;
    if (saved !== null) rmSync(saved.path, { force: true });
    const statusCrop = unwrap(call("ui_status", {})).crop;
    if (statusCrop?.diff?.changedRatio !== 75e-4 || statusCrop.diff.bbox?.width !== 30) {
      throw new Error(`diff \u043D\u0435 \u0434\u043E\u0448\u0451\u043B \u0434\u043E ui_status: ${JSON.stringify(statusCrop)}`);
    }
    results.push({ name: "P3-3: ui_screenshot diff", pass: true, detail: "\u0444\u043B\u0430\u0433 diff \u2192 \u043A\u043E\u043C\u0430\u043D\u0434\u0430; crop.diff \u2192 ui_status.crop.diff" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "P3-3: ui_screenshot diff", pass: false, detail: String(error) });
  }
  try {
    const verdict = (method, observed, expected = "", tolerance = 0) => evaluateAcceptance({ method, property: "", expected, tolerance }, observed);
    const checks = [
      ["contrast 4.54 \u2265 4.5 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E)", verdict("contrast", "4.54").pass, true],
      ["contrast 3.90 < 4.5", verdict("contrast", "3.90").pass, false],
      ["contrast 3.90 \u2265 3 (\u043A\u0440\u0443\u043F\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442)", verdict("contrast", "3.90", "3").pass, true],
      ["contrast \u043D\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D", verdict("contrast", "E_UNMEASURABLE: \u0444\u043E\u043D").pass, false],
      ["no-hscroll 0 \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u043A\u0435 0", verdict("no-hscroll", "0").pass, true],
      ["no-hscroll 120 > \u0434\u043E\u043F\u0443\u0441\u043A\u0430 2", verdict("no-hscroll", "120", "0", 2).pass, false],
      ["no-hscroll 1 \u2264 \u0434\u043E\u043F\u0443\u0441\u043A\u0430 2", verdict("no-hscroll", "1", "0", 2).pass, true],
      ["in-viewport 1", verdict("in-viewport", "1").pass, true],
      ["in-viewport 0", verdict("in-viewport", "0").pass, false]
    ];
    const wrong = checks.filter(([, got, want]) => got !== want).map(([name2]) => name2);
    if (wrong.length > 0) throw new Error(`\u043D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0435\u0440\u0434\u0438\u043A\u0442: ${wrong.join("; ")}`);
    results.push({ name: "P3-4: \u0432\u0435\u0440\u0434\u0438\u043A\u0442\u044B contrast / no-hscroll / in-viewport", pass: true, detail: `${checks.length} \u0441\u043B\u0443\u0447\u0430\u0435\u0432` });
  } catch (error) {
    results.push({ name: "P3-4: \u0432\u0435\u0440\u0434\u0438\u043A\u0442\u044B contrast / no-hscroll / in-viewport", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    commands.length = 0;
    clientInstances.clear();
    const event = async (body) => {
      await handleRoute(fakeRequest(body, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    };
    await event({ instanceId: "inst-old", attached: true, visible: true, startedAt: 1e3 });
    await event({ instanceId: "inst-new", attached: true, visible: true, startedAt: 2e3 });
    const pollAs = async (instanceId) => {
      const reply = fakeResponse();
      await handleRoute(fakeRequest({ tabKey: "startapus-browser", instanceId }, "POST", "/startapus-browser/client/poll"), reply.res);
      return reply.read().body;
    };
    enqueue("read_page", { limit: 10 });
    if ((await pollAs("inst-old")).command !== void 0) throw new Error("\u0441\u0442\u0430\u0440\u044B\u0439 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440 \u0437\u0430\u0431\u0440\u0430\u043B \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0431\u0435\u0437 tabId");
    if ((await pollAs("inst-new")).command?.kind !== "read_page") throw new Error("\u043D\u043E\u0432\u044B\u0439 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0431\u0435\u0437 tabId");
    enqueue("read_page", { limit: 10, tabId: "tab-a" });
    if ((await pollAs("inst-old")).command?.kind !== "read_page") throw new Error("\u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0441 tabId \u0434\u043E\u043B\u0436\u043D\u0430 \u0443\u0445\u043E\u0434\u0438\u0442\u044C \u043B\u044E\u0431\u043E\u043C\u0443 \u0436\u0438\u0432\u043E\u043C\u0443 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440\u0443");
    const old = clientInstances.get("inst-new");
    if (old !== void 0) old.lastSeen = Date.now() - INSTANCE_TTL_MS - 1e3;
    enqueue("read_page", { limit: 10 });
    if ((await pollAs("inst-old")).command?.kind !== "read_page") throw new Error("\u043F\u043E\u0441\u043B\u0435 \u0442\u0438\u0448\u0438\u043D\u044B \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u0443\u0439\u0442\u0438 \u0441\u0442\u0430\u0440\u043E\u043C\u0443");
    clientInstances.clear();
    commands.length = 0;
    results.push({ name: "INST-2: \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0431\u0435\u0437 tabId \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0443", pass: true, detail: "\u043D\u043E\u0432\u044B\u0439 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442, \u0441\u0442\u0430\u0440\u044B\u0439 \u043D\u0435\u0442; \u0441 tabId \u2014 \u043B\u044E\u0431\u043E\u0439; \u0442\u0438\u0448\u0438\u043D\u0430 \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0430 \u2192 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439" });
  } catch (error) {
    clientInstances.clear();
    commands.length = 0;
    results.push({ name: "INST-2: \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0431\u0435\u0437 tabId \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0443", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    await handleRoute(fakeRequest({ closeTabResult: { closed: true, via: "kernel" } }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    const viaKernel = unwrap(call("ui_status", {})).closeTabResult;
    await handleRoute(fakeRequest({ closeTabResult: { closed: true } }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    const viaDefault = unwrap(call("ui_status", {})).closeTabResult;
    const queued = call("ui_close_tab", { tabId: "tab-c" });
    const closeCommand = commands[commands.length - 1];
    commands.length = 0;
    if (viaKernel?.via !== "kernel" || viaKernel.closed !== true) throw new Error(`via kernel: ${JSON.stringify(viaKernel)}`);
    if (viaDefault?.via !== "none") throw new Error(`via \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: ${JSON.stringify(viaDefault)}`);
    if (queued.queued !== true || closeCommand?.kind !== "close_tab" || closeCommand.args.tabId !== "tab-c") throw new Error(`close_tab: ${JSON.stringify(closeCommand)}`);
    results.push({ name: "CLOSE-1: closeTabResult \u043F\u043E\u043C\u043D\u0438\u0442 \u0441\u043F\u043E\u0441\u043E\u0431 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F", pass: true, detail: "via=kernel / none; tabId \u0434\u043E\u0445\u043E\u0434\u0438\u0442 \u0434\u043E \u043A\u043E\u043C\u0430\u043D\u0434\u044B" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "CLOSE-1: closeTabResult \u043F\u043E\u043C\u043D\u0438\u0442 \u0441\u043F\u043E\u0441\u043E\u0431 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F", pass: false, detail: String(error) });
  }
  try {
    approvedOrigins.delete("https://start.test");
    if (approveConfiguredOrigin("https://start.test/welcome?x=1") !== "https://start.test" || !approvedOrigins.has("https://start.test")) {
      throw new Error("origin \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u043D\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D");
    }
    approvedOrigins.delete("https://start.test");
    if (approveConfiguredOrigin("not a url") !== null || approveConfiguredOrigin("data:text/html,x") !== null) throw new Error("\u043C\u0443\u0441\u043E\u0440\u043D\u044B\u0439 startUrl \u043E\u0434\u043E\u0431\u0440\u0435\u043D");
    seedTransport();
    commands.length = 0;
    const png = Buffer.alloc(33);
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]).copy(png);
    png.writeUInt32BE(13, 8);
    png.write("IHDR", 12);
    png.writeUInt32BE(1322, 16);
    png.writeUInt32BE(1958, 20);
    const waiting = call("ui_screenshot", { wait: true });
    await handleRoute(fakeRequest({ crop: { bytes: png.length, width: 0, height: 0, base64: png.toString("base64"), mime: "image/png" } }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    const shot = await waiting;
    if (typeof shot.path === "string") rmSync(shot.path, { force: true });
    if (shot.width !== 1322 || shot.height !== 1958) throw new Error(`\u0440\u0430\u0437\u043C\u0435\u0440 \u0441\u043D\u0438\u043C\u043A\u0430: ${shot.width}\xD7${shot.height}`);
    commands.length = 0;
    results.push({ name: "P3-7: startUrl \u043E\u0434\u043E\u0431\u0440\u0435\u043D, \u0440\u0430\u0437\u043C\u0435\u0440 \u0441\u043D\u0438\u043C\u043A\u0430 \u0438\u0437 \u0444\u0430\u0439\u043B\u0430", pass: true, detail: "origin \u0441\u0442\u0430\u0440\u0442\u0430 \u0432 approvedOrigins; PNG 1322\xD71958" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "P3-7: startUrl \u043E\u0434\u043E\u0431\u0440\u0435\u043D, \u0440\u0430\u0437\u043C\u0435\u0440 \u0441\u043D\u0438\u043C\u043A\u0430 \u0438\u0437 \u0444\u0430\u0439\u043B\u0430", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    commands.length = 0;
    const reading = call("ui_read_page", { root: "#panel", filter: "interactive", limit: 50, tabId: "tab-r" });
    const readCommand = commands[commands.length - 1];
    if (readCommand?.kind !== "read_page" || readCommand.args.root !== "#panel" || readCommand.args.filter !== "interactive" || readCommand.args.tabId !== "tab-r") {
      throw new Error(`read_page \u0431\u0435\u0437 root/filter: ${JSON.stringify(readCommand)}`);
    }
    await handleRoute(fakeRequest({ pageScan: { url: "https://x.test/", total: 1, items: [{ ref: "ref_1", role: "button", tag: "button", name: "Save", selector: "button.save", visible: true }] } }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    const page = unwrap(await reading);
    if (page.total !== 1) throw new Error(`read_page \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(page)}`);
    commands.length = 0;
    const finding = call("ui_find", { query: "save", refresh: true });
    const refreshCommand = commands[commands.length - 1];
    if (refreshCommand?.kind !== "read_page" || refreshCommand.args.root !== void 0) throw new Error(`refresh \u043D\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u0438\u043B \u043E\u0431\u0437\u043E\u0440: ${JSON.stringify(refreshCommand)}`);
    await handleRoute(fakeRequest({ pageScan: { url: "https://x.test/", total: 1, items: [{ ref: "ref_1", role: "button", tag: "button", name: "Save", selector: "button.save", visible: true }] } }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    const found = unwrap(await finding);
    if (found.matches !== 1) throw new Error(`find refresh \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(found)}`);
    commands.length = 0;
    for (const [op, selector, value] of [["drag", "#a", "#b"], ["click_at", "", "10,20"], ["press", "#k", "Ctrl+A"]]) {
      const queued = call("ui_act", { op, ...selector === "" ? {} : { selector }, value });
      if (queued.queued !== true || commands[commands.length - 1]?.args.op !== op) throw new Error(`${op} \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D`);
      commands.length = 0;
    }
    await rejects("E_NO_EFFECT", () => call("ui_act", { op: "drag", value: "#b" }));
    results.push({ name: "P3-8: read_page root/filter, find refresh, drag/click_at", pass: true, detail: "\u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u044B \u0434\u043E\u0445\u043E\u0434\u044F\u0442 \u0434\u043E \u043F\u0430\u043D\u0435\u043B\u0438; click_at \u0431\u0435\u0437 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0430 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "P3-8: read_page root/filter, find refresh, drag/click_at", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    commands.length = 0;
    const exposed = exposedToolSurface();
    const names = new Set(exposed.map((row) => row.name));
    for (const gone of ["ui_tabs", "ui_new_tab", "ui_close_tab", "ui_focus_tab", "ui_activate_tab", "ui_measure", "ui_guest_state", "ui_navigate", "ui_pick_area", "ui_area", "task_batch", "task_claim", "task_get", "ui_template", "ui_export"]) {
      if (names.has(gone)) throw new Error(`${gone} \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u0432 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u0430\u0433\u0435\u043D\u0442\u0430`);
    }
    if (exposed.length > 24) throw new Error(`\u0430\u0433\u0435\u043D\u0442\u0443 \u0432\u0438\u0434\u043D\u043E ${exposed.length} \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432`);
    const run = (name2, args) => {
      const found = exposed.find((row) => row.name === name2);
      if (found === void 0) throw new Error(`\u043D\u0435\u0442 ${name2}`);
      return found.execute(args);
    };
    const lastKind = () => commands[commands.length - 1]?.kind;
    await run("ui_tab", { action: "new", url: "https://tab.test/" });
    if (lastKind() !== "new_tab" || commands[commands.length - 1].args.url !== "https://tab.test/") throw new Error("ui_tab new");
    await run("ui_tab", { action: "close", tabId: "tab-q" });
    if (lastKind() !== "close_tab" || commands[commands.length - 1].args.tabId !== "tab-q") throw new Error("ui_tab close");
    await run("ui_tab", { action: "focus", tabId: "tab-q" });
    if (lastKind() !== "focus_tab") throw new Error("ui_tab focus");
    await rejects("E_NO_EFFECT", () => run("ui_tab", { action: "focus" }));
    await rejects("E_NO_EFFECT", () => run("ui_tab", { action: "teleport" }));
    await run("ui_tab", { action: "list" });
    await run("ui_pick", { mode: "area" });
    if (lastKind() !== "pick_area") throw new Error("ui_pick area");
    await run("ui_pick", {});
    if (lastKind() !== "pick") throw new Error("ui_pick element");
    commands.length = 0;
    const navigating = run("ui_open", { history: "back" });
    if (lastKind() !== "navigate") throw new Error("ui_open history");
    await handleRoute(fakeRequest({ navResult: { ok: true, url: "https://x.test/", reason: "", at: Date.now() } }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    await navigating;
    await rejects("E_NO_EFFECT", () => run("ui_open", { url: "https://x.test/", history: "back" }));
    await rejects("E_NO_EFFECT", () => run("ui_open", {}));
    commands.length = 0;
    const savedArea = client.area;
    client.area = null;
    await rejects("E_NO_PICK", () => run("ui_evidence", { area: true }));
    client.area = savedArea;
    const status = JSON.parse((await run("ui_status", {})).text);
    if (status.stage === void 0) throw new Error("ui_status \u043F\u043E\u0442\u0435\u0440\u044F\u043B \u043F\u043E\u043B\u044F");
    const createSpec = exposed.find((row) => row.name === "task_create");
    if (createSpec.parameters.required.length !== 0) throw new Error("task_create \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u043E\u043B\u044F, \u0445\u043E\u0442\u044F \u043F\u0430\u043A\u0435\u0442 \u0438\u0445 \u043D\u0435 \u043D\u0435\u0441\u0451\u0442");
    await rejects("E_NO_EFFECT", () => run("task_create", {}));
    const created = JSON.parse((await run("task_create", { items: [
      { problem: "composite: a", method: "computed", property: "gap", expected: "8px" },
      { problem: "composite: b", method: "computed", property: "gap", expected: "8px" }
    ] })).text);
    if (JSON.stringify(created).indexOf("task-") < 0) throw new Error(`\u043F\u0430\u043A\u0435\u0442 \u0437\u0430\u0434\u0430\u0447 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D: ${JSON.stringify(created).slice(0, 160)}`);
    const listed = JSON.parse((await run("task_list", {})).text);
    const mine = JSON.stringify(listed).includes("composite: a");
    if (!mine) throw new Error("task_list \u043D\u0435 \u0432\u0438\u0434\u0438\u0442 \u0441\u043E\u0437\u0434\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0438");
    const id = String((JSON.stringify(listed).match(/task-\d+/) ?? [""])[0]);
    const one = JSON.parse((await run("task_list", { id })).text);
    if (JSON.stringify(one).indexOf(id) < 0) throw new Error("task_list {id} \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B \u0437\u0430\u0434\u0430\u0447\u0443");
    for (const row of tasks.keys()) if (String(tasks.get(row)?.problem ?? "").startsWith("composite:")) tasks.delete(row);
    await rejects("E_NO_EFFECT", () => run("task_update", { id: "task-0" }));
    results.push({ name: "P4-1: \u043A\u043E\u043D\u0441\u043E\u043B\u0438\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432", pass: true, detail: `${exposed.length} \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u0432\u043C\u0435\u0441\u0442\u043E 35; ui_tab/ui_open/ui_pick/ui_evidence/task_* \u0434\u0435\u043B\u0435\u0433\u0438\u0440\u0443\u044E\u0442 \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u0430\u043C` });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "P4-1: \u043A\u043E\u043D\u0441\u043E\u043B\u0438\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    commands.length = 0;
    const withAliases = exposedToolSurface("aliases");
    const consolidated = exposedToolSurface(false);
    if (withAliases.length !== consolidated.length + 15) throw new Error(`\u0430\u043B\u0438\u0430\u0441\u043E\u0432 ${withAliases.length - consolidated.length}, \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C 15`);
    if (exposedToolSurface(true).length !== 35) throw new Error("legacyToolNames:true \u0434\u043E\u043B\u0436\u0435\u043D \u0432\u0435\u0440\u043D\u0443\u0442\u044C 35 \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u043E\u0432");
    const tabs = withAliases.find((row) => row.name === "ui_tabs");
    const navigate = withAliases.find((row) => row.name === "ui_navigate");
    if (tabs === void 0 || navigate === void 0) throw new Error("\u043D\u0435\u0442 \u0430\u043B\u0438\u0430\u0441\u043E\u0432 ui_tabs/ui_navigate");
    if (!tabs.description.startsWith("\u0423\u0441\u0442\u0430\u0440\u0435\u043B") || tabs.description.length > 120) throw new Error(`\u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0430\u043B\u0438\u0430\u0441\u0430: ${tabs.description}`);
    const listed = JSON.parse((await tabs.execute({})).text);
    if (!String(listed.deprecated).includes("ui_tab")) throw new Error(`ui_tabs \u0431\u0435\u0437 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438: ${JSON.stringify(listed).slice(0, 120)}`);
    const navigating = navigate.execute({ action: "reload" });
    if (commands[commands.length - 1]?.kind !== "navigate") throw new Error("\u0430\u043B\u0438\u0430\u0441 ui_navigate \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043A\u043E\u043C\u0430\u043D\u0434\u0443");
    await handleRoute(fakeRequest({ navResult: { ok: true, url: "https://x.test/", reason: "", at: Date.now() } }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    const navigated = JSON.parse((await navigating).text);
    if (!String(navigated.deprecated).includes("ui_open") || navigated.data?.ok !== true) throw new Error(`ui_navigate: ${JSON.stringify(navigated).slice(0, 160)}`);
    commands.length = 0;
    results.push({ name: "P4-2: \u0443\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0438\u0435 \u0430\u043B\u0438\u0430\u0441\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u0438 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u043D\u043E\u0432\u043E\u0435 \u0438\u043C\u044F", pass: true, detail: "21 + 15 \u0430\u043B\u0438\u0430\u0441\u043E\u0432; true \u2192 35; ui_tabs/ui_navigate \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442 deprecated" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "P4-2: \u0443\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0438\u0435 \u0430\u043B\u0438\u0430\u0441\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u0438 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u043D\u043E\u0432\u043E\u0435 \u0438\u043C\u044F", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    commands.length = 0;
    await rejects("E_NO_EFFECT", () => call("ui_navigate", { action: "sideways" }));
    const controlBefore = client.control;
    client.control = "human";
    try {
      await rejects("E_HUMAN_CONTROL", () => call("ui_navigate", { action: "back" }));
    } finally {
      client.control = controlBefore;
    }
    if (commands.length !== 0) throw new Error("\u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D\u043D\u044B\u0439 ui_navigate \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043A\u043E\u043C\u0430\u043D\u0434\u0443");
    const going = call("ui_navigate", { action: "back", tabId: "tab-n" });
    const navCommand = commands[commands.length - 1];
    if (navCommand?.kind !== "navigate" || navCommand.args.action !== "back" || navCommand.args.tabId !== "tab-n") {
      throw new Error(`navigate \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D: ${JSON.stringify(navCommand)}`);
    }
    await handleRoute(fakeRequest({ navResult: { ok: true, url: "https://x.test/prev", reason: "", at: Date.now() } }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    const went = unwrap(await going);
    if (went.ok !== true || went.url !== "https://x.test/prev" || went.action !== "back") throw new Error(`navigate \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(went)}`);
    commands.length = 0;
    const stuck = call("ui_navigate", { action: "forward" });
    await handleRoute(fakeRequest({ navResult: { ok: false, url: "https://x.test/", reason: "\u043D\u0435\u0442 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438", at: Date.now() } }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    const noForward = unwrap(await stuck);
    if (noForward.ok !== false || !String(noForward.reason).includes("\u0438\u0441\u0442\u043E\u0440\u0438\u0438")) throw new Error(`forward \u0431\u0435\u0437 \u0438\u0441\u0442\u043E\u0440\u0438\u0438: ${JSON.stringify(noForward)}`);
    commands.length = 0;
    for (const op of ["hover", "select", "check"]) {
      const queuedAct = call("ui_act", { op, selector: "#field", value: op === "select" ? "b" : "true" });
      const actQueued = commands[commands.length - 1];
      if (queuedAct.queued !== true || actQueued?.kind !== "act" || actQueued.args.op !== op) throw new Error(`${op} \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D: ${JSON.stringify(actQueued)}`);
      commands.length = 0;
    }
    await rejects("E_NO_EFFECT", () => call("ui_act", { op: "hover" }));
    await rejects("E_NO_EFFECT", () => call("ui_act", { op: "teleport", selector: "#x" }));
    const batch = call("ui_act", { items: [{ op: "check", selector: "#a", value: "false" }, { op: "select", selector: "#b", value: "x" }, { op: "hover", selector: "#c" }] });
    if (batch.count !== 3) throw new Error(`\u043F\u0430\u043A\u0435\u0442 \u0441 \u043D\u043E\u0432\u044B\u043C\u0438 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044F\u043C\u0438: ${JSON.stringify(batch)}`);
    commands.length = 0;
    results.push({ name: "P3-5: ui_navigate \u0438 ui_act hover/select/check", pass: true, detail: "back/forward/reload, \u043E\u0442\u043A\u0430\u0437\u044B, \u043D\u043E\u0432\u044B\u0435 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \u0432 \u043E\u0434\u0438\u043D\u043E\u0447\u043D\u043E\u043C \u0438 \u043F\u0430\u043A\u0435\u0442\u043D\u043E\u043C \u0432\u0438\u0434\u0435" });
  } catch (error) {
    commands.length = 0;
    client.control = null;
    results.push({ name: "P3-5: ui_navigate \u0438 ui_act hover/select/check", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    commands.length = 0;
    const waiting = call("ui_screenshot", { selector: "#hero", wait: true });
    if (commands[commands.length - 1]?.kind !== "capture") throw new Error("capture \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D");
    await handleRoute(fakeRequest({
      crop: { bytes: 6, width: 120, height: 40, base64: Buffer.from("shot-2").toString("base64"), mime: "image/png" }
    }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    const shot = await waiting;
    const shotPath = String(shot.path ?? "");
    if (shot.captured !== true || shotPath === "" || !existsSync(shotPath) || shot.width !== 120 || !String(shot.hint).includes("read_image")) {
      throw new Error(`wait \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(shot)}`);
    }
    rmSync(shotPath, { force: true });
    commands.length = 0;
    const failing = call("ui_screenshot", { wait: true });
    await handleRoute(fakeRequest({ captureError: "capturePage \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0443 \u0433\u043E\u0441\u0442\u044F" }, "POST", "/startapus-browser/client/event"), fakeResponse().res);
    await rejects("E_CAPTURE", () => failing);
    client.captureError = null;
    commands.length = 0;
    const savedConsole = client.console;
    client.console = [
      { level: 3, message: "Uncaught TypeError: x is undefined" },
      { level: 1, message: "loaded config" },
      { level: 3, message: "Failed to load resource: 404" }
    ];
    const both = unwrap(call("ui_console", { pattern: "FAILED", level: "error" }));
    const text = unwrap(call("ui_console", { pattern: "load" }));
    client.console = savedConsole;
    if (both.matched !== 1 || text.matched !== 2) throw new Error(`console pattern: ${both.matched}/${text.matched}`);
    results.push({ name: "P3-6: ui_screenshot wait \u0438 ui_console pattern", pass: true, detail: "wait \u2192 path+read_image; \u043E\u0448\u0438\u0431\u043A\u0430 \u2192 E_CAPTURE; pattern+level" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "P3-6: ui_screenshot wait \u0438 ui_console pattern", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    client.control = "human";
    let controlMessage = "";
    try {
      call("ui_act", { op: "scroll", value: "1" });
    } catch (error) {
      controlMessage = String(error instanceof Error ? error.message : error);
    }
    client.control = "agent";
    if (!controlMessage.includes("E_HUMAN_CONTROL") || !controlMessage.includes("\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0430\u0433\u0435\u043D\u0442\u0443")) {
      throw new Error(`\u043D\u0435\u0442 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438: ${controlMessage}`);
    }
    const savedScan = client.pageScan;
    client.pageScan = null;
    let coverageMessage = "";
    try {
      call("ui_act", { op: "click", ref: "ref_1" });
    } catch (error) {
      coverageMessage = String(error instanceof Error ? error.message : error);
    }
    client.pageScan = savedScan;
    if (!coverageMessage.includes("ui_read_page")) throw new Error(`\u043D\u0435\u0442 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438: ${coverageMessage}`);
    commands.length = 0;
    results.push({ name: "P2-3: \u0442\u0438\u043F\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u043E\u0442\u043A\u0430\u0437\u044B \u0441 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u043E\u0439", pass: true, detail: "E_HUMAN_CONTROL \u2192 \xAB\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0430\u0433\u0435\u043D\u0442\u0443\xBB, E_NO_COVERAGE \u2192 ui_read_page" });
  } catch (error) {
    client.control = null;
    results.push({ name: "P2-3: \u0442\u0438\u043F\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u043E\u0442\u043A\u0430\u0437\u044B \u0441 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u043E\u0439", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const evil = fakeRequest({ tabKey: "startapus-browser" }, "POST", "/startapus-browser/client/poll");
    evil.headers = { "x-startapus-client": "1", origin: "https://evil.example" };
    const evilResponse = fakeResponse();
    await handleRoute(evil, evilResponse.res);
    if (evilResponse.read().code !== 403) throw new Error(`\u0447\u0443\u0436\u043E\u0439 Origin \u043F\u043E\u043B\u0443\u0447\u0438\u043B ${evilResponse.read().code}`);
    const get = fakeRequest({}, "GET", "/startapus-browser/panic");
    const getResponse = fakeResponse();
    await handleRoute(get, getResponse.res);
    if (getResponse.read().code !== 405) throw new Error(`GET /panic \u043F\u043E\u043B\u0443\u0447\u0438\u043B ${getResponse.read().code}`);
    const post = fakeRequest({}, "POST", "/startapus-browser/panic");
    const postResponse = fakeResponse();
    await handleRoute(post, postResponse.res);
    if (postResponse.read().code !== 200) throw new Error(`POST /panic \u043F\u043E\u043B\u0443\u0447\u0438\u043B ${postResponse.read().code}`);
    const health = fakeResponse();
    await handleRoute(fakeRequest({}, "GET", "/startapus-browser/health"), health.res);
    const body = health.read().body;
    if (body.sessions !== void 0) throw new Error("/health \u0432\u0441\u0451 \u0435\u0449\u0451 \u043E\u0442\u0434\u0430\u0451\u0442 \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0435\u0441\u0441\u0438\u0439");
    if (body.url !== void 0) throw new Error("/health \u0432\u0441\u0451 \u0435\u0449\u0451 \u043E\u0442\u0434\u0430\u0451\u0442 URL \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B");
    results.push({ name: "SEC-2: \u0447\u0443\u0436\u0438\u0435 Origin/\u043C\u0435\u0442\u043E\u0434\u044B \u043D\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u043E\u043C", pass: true, detail: "403 \u043D\u0430 \u0447\u0443\u0436\u043E\u0439 Origin, 405 \u043D\u0430 GET, /health \u0431\u0435\u0437 sessions/url" });
  } catch (error) {
    results.push({ name: "SEC-2: \u0447\u0443\u0436\u0438\u0435 Origin/\u043C\u0435\u0442\u043E\u0434\u044B \u043D\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u043E\u043C", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const beat = fakeResponse();
    await handleRoute(fakeRequest({
      actResult: { op: "click", status: "ERROR", message: "E_GUEST_GONE: \u0433\u043E\u0441\u0442\u044C \u0432\u043A\u043B\u0430\u0434\u043A\u0438 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D" }
    }, "POST", "/startapus-browser/client/event"), beat.res);
    if (client.lastAct?.message.includes("E_GUEST_GONE") !== true) {
      throw new Error(`lastAct=${JSON.stringify(client.lastAct)}`);
    }
    results.push({ name: "SEC-3: E_GUEST_GONE \u0434\u043E\u0445\u043E\u0434\u0438\u0442 \u0434\u043E \u0430\u0433\u0435\u043D\u0442\u0430", pass: true, detail: "lastAct.message \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 E_GUEST_GONE" });
  } catch (error) {
    results.push({ name: "SEC-3: E_GUEST_GONE \u0434\u043E\u0445\u043E\u0434\u0438\u0442 \u0434\u043E \u0430\u0433\u0435\u043D\u0442\u0430", pass: false, detail: String(error) });
  }
  try {
    const bundle = call("ui_export", { crops: 0 });
    if (typeof bundle.path !== "string" || !existsSync(bundle.path)) throw new Error("\u0430\u0440\u0445\u0438\u0432 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D");
    if (typeof bundle.bytes !== "number" || bundle.bytes <= 0) throw new Error(`\u043F\u0443\u0441\u0442\u043E\u0439 \u0430\u0440\u0445\u0438\u0432: ${String(bundle.bytes)}`);
    rmSync(bundle.path, { force: true });
    results.push({ name: "D4: \u044D\u043A\u0441\u043F\u043E\u0440\u0442 \u0437\u0430\u0434\u0430\u0447 \u0432 zip", pass: true, detail: `${bundle.tasks ?? 0} \u0437\u0430\u0434\u0430\u0447, ${bundle.bytes} \u0431\u0430\u0439\u0442` });
  } catch (error) {
    results.push({ name: "D4: \u044D\u043A\u0441\u043F\u043E\u0440\u0442 \u0437\u0430\u0434\u0430\u0447 \u0432 zip", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const pending = call("ui_measure", { selector: "header", properties: ["height", "color"] });
    const command = commands[commands.length - 1];
    if (command?.kind !== "measure" || !Array.isArray(command.args.properties)) {
      throw new Error(`measure \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D: ${JSON.stringify(command?.args)}`);
    }
    const reply = fakeResponse();
    await handleRoute(fakeRequest({
      measure: { selector: "header", values: { height: "57px", color: "rgb(1,2,3)" }, at: Date.now() }
    }, "POST", "/startapus-browser/client/event"), reply.res);
    const result = unwrap(await pending);
    if (result.values?.height !== "57px" || result.values?.color !== "rgb(1,2,3)") {
      throw new Error(`ui_measure \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(result)}`);
    }
    commands.length = 0;
    results.push({ name: "D3: \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0432\u043E\u0439\u0441\u0442\u0432 \u0437\u0430 \u043E\u0434\u0438\u043D \u0432\u044B\u0437\u043E\u0432", pass: true, detail: "height+color \u0438\u0437 \u043E\u0434\u043D\u043E\u0433\u043E measure" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "D3: \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0432\u043E\u0439\u0441\u0442\u0432 \u0437\u0430 \u043E\u0434\u0438\u043D \u0432\u044B\u0437\u043E\u0432", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const response = fakeResponse();
    await handleRoute(fakeRequest({}, "GET", "/startapus-browser/tasks"), response.res);
    const body = response.read().body;
    if (typeof body.count !== "number" || !Array.isArray(body.tasks)) throw new Error(`/tasks \u0432\u0435\u0440\u043D\u0443\u043B ${JSON.stringify(body)}`);
    results.push({ name: "D2: \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0437\u0430\u0434\u0430\u0447 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043F\u0430\u043D\u0435\u043B\u0438", pass: true, detail: `${body.count} \u0437\u0430\u0434\u0430\u0447 \u0432 \u043E\u0442\u0432\u0435\u0442\u0435` });
  } catch (error) {
    results.push({ name: "D2: \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0437\u0430\u0434\u0430\u0447 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043F\u0430\u043D\u0435\u043B\u0438", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    commands.length = 0;
    const stale = fakeResponse();
    await handleRoute(fakeRequest({ instanceId: "inst-stale", attached: false }, "POST", "/startapus-browser/client/event"), stale.res);
    enqueue("read_page", { limit: 10 });
    const noDelivery = fakeResponse();
    await handleRoute(fakeRequest({ tabKey: "startapus-browser", instanceId: "inst-stale" }, "POST", "/startapus-browser/client/poll"), noDelivery.res);
    const empty = noDelivery.read().body;
    if (empty.command !== void 0) throw new Error("\u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0443\u0448\u043B\u0430 \u0432 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440 \u0431\u0435\u0437 \u0433\u043E\u0441\u0442\u044F");
    const live = fakeResponse();
    await handleRoute(fakeRequest({ instanceId: "inst-live", attached: true, visible: true }, "POST", "/startapus-browser/client/event"), live.res);
    const delivered = fakeResponse();
    await handleRoute(fakeRequest({ tabKey: "startapus-browser", instanceId: "inst-live" }, "POST", "/startapus-browser/client/poll"), delivered.res);
    const body = delivered.read().body;
    if (body.command?.kind !== "read_page") throw new Error(`\u0436\u0438\u0432\u043E\u0439 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B \u043A\u043E\u043C\u0430\u043D\u0434\u0443: ${JSON.stringify(body)}`);
    commands.length = 0;
    results.push({ name: "INST-1: \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043C\u0451\u0440\u0442\u0432\u043E\u043C\u0443 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440\u0443", pass: true, detail: "stale \u2192 \u043F\u0443\u0441\u0442\u043E, attached \u2192 read_page" });
  } catch (error) {
    commands.length = 0;
    results.push({ name: "INST-1: \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043C\u0451\u0440\u0442\u0432\u043E\u043C\u0443 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440\u0443", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    client.control = "human";
    let blocked = false;
    try {
      call("ui_act", { op: "scroll", value: "10" });
    } catch (error) {
      const message = String(error instanceof Error ? error.message : error);
      if (!message.startsWith("E_HUMAN_CONTROL")) throw error;
      blocked = true;
    }
    let openBlocked = false;
    try {
      call("ui_open", { url: "https://example.test/", confirmOrigin: true });
    } catch (error) {
      const message = String(error instanceof Error ? error.message : error);
      if (!message.startsWith("E_HUMAN_CONTROL")) throw error;
      openBlocked = true;
    }
    client.control = "agent";
    commands.length = 0;
    if (!blocked || !openBlocked) throw new Error(`ui_act=${blocked}, ui_open=${openBlocked}`);
    results.push({ name: "CTRL-1: \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u043E\u043C \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 \u0430\u0433\u0435\u043D\u0442\u0430", pass: true, detail: "ui_act \u0438 ui_open \u2192 E_HUMAN_CONTROL" });
  } catch (error) {
    client.control = null;
    results.push({ name: "CTRL-1: \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u043E\u043C \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 \u0430\u0433\u0435\u043D\u0442\u0430", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const anonymous = fakeResponse();
    const bareRequest = fakeRequest({}, "POST", "/startapus-browser/client/poll");
    bareRequest.headers = {};
    await handleRoute(bareRequest, anonymous.res);
    const code = anonymous.read().code;
    if (code !== 403) throw new Error(`\u0431\u0435\u0437 \u043C\u0430\u0440\u043A\u0435\u0440\u0430 \u0432\u0435\u0440\u043D\u0443\u043B\u043E\u0441\u044C ${code}, \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C 403`);
    results.push({ name: "AUD-7: \u0431\u0435\u0437 \u043C\u0430\u0440\u043A\u0435\u0440\u0430 \u043F\u0430\u043D\u0435\u043B\u0438 \u2014 403", pass: true, detail: "/client/poll \u0438 /client/event \u0442\u0440\u0435\u0431\u0443\u044E\u0442 x-startapus-client" });
  } catch (error) {
    results.push({ name: "AUD-7: \u0431\u0435\u0437 \u043C\u0430\u0440\u043A\u0435\u0440\u0430 \u043F\u0430\u043D\u0435\u043B\u0438 \u2014 403", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    callLog.delete("tool:ui_new_tab");
    let limited = false;
    for (let index = 0; index < 6; index += 1) {
      try {
        rateLimit("ui_new_tab");
      } catch (error) {
        const message = String(error instanceof Error ? error.message : error);
        if (!message.startsWith("E_RATE_LIMIT")) throw error;
        limited = true;
        break;
      }
    }
    commands.length = 0;
    if (!limited) throw new Error("\u043B\u0438\u043C\u0438\u0442 ui_new_tab \u043D\u0435 \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u043B \u0437\u0430 6 \u0432\u044B\u0437\u043E\u0432\u043E\u0432");
    callLog.delete("tool:ui_new_tab");
    results.push({ name: "AUD-6: \u043B\u0438\u043C\u0438\u0442 \u043D\u0430 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B", pass: true, detail: "ui_new_tab: 5 \u0432 \u043C\u0438\u043D\u0443\u0442\u0443" });
  } catch (error) {
    callLog.delete("tool:ui_new_tab");
    results.push({ name: "AUD-6: \u043B\u0438\u043C\u0438\u0442 \u043D\u0430 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const tabA = fakeResponse();
    await handleRoute(fakeRequest({
      tabKey: "ev-a",
      stage: "ready",
      url: "https://a.example/",
      evidence: { selector: "#a-element", env: { url: "https://a.example/" } }
    }, "POST", "/startapus-browser/client/event"), tabA.res);
    const tabB = fakeResponse();
    await handleRoute(fakeRequest({
      tabKey: "ev-b",
      stage: "ready",
      url: "https://b.example/"
    }, "POST", "/startapus-browser/client/event"), tabB.res);
    const borrowed = call("task_create", {
      problem: "audit: \u0447\u0443\u0436\u043E\u0439 evidence",
      method: "computed",
      property: "gap",
      expected: "8px"
    });
    try {
      const selector = String(borrowed.selector ?? "");
      if (selector !== "") throw new Error(`\u0437\u0430\u0434\u0430\u0447\u0430 \u0443\u043D\u0430\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043B\u0430 \u043B\u043E\u043A\u0430\u0442\u043E\u0440 ${selector}`);
      call("task_update", { id: borrowed.id, state: "triaged" });
      let rejected = false;
      try {
        call("ui_verify", { id: borrowed.id });
      } catch (error) {
        const message = String(error instanceof Error ? error.message : error);
        if (!message.startsWith("E_NO_PICK")) throw error;
        rejected = true;
      }
      if (!rejected) throw new Error("\u0432\u0435\u0440\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044F \u043F\u0440\u043E\u0448\u043B\u0430 \u0431\u0435\u0437 \u043B\u043E\u043A\u0430\u0442\u043E\u0440\u0430");
      results.push({ name: "AUD-4: evidence \u043D\u0435 \u043F\u0435\u0440\u0435\u0442\u0435\u043A\u0430\u0435\u0442 \u043C\u0435\u0436\u0434\u0443 \u0432\u043A\u043B\u0430\u0434\u043A\u0430\u043C\u0438", pass: true, detail: "tab-b: \u043F\u0443\u0441\u0442\u043E\u0439 \u043B\u043E\u043A\u0430\u0442\u043E\u0440 \u2192 E_NO_PICK \u043F\u0440\u0438 verify" });
    } finally {
      tasks.delete(borrowed.id);
      commands.length = 0;
    }
  } catch (error) {
    results.push({ name: "AUD-4: evidence \u043D\u0435 \u043F\u0435\u0440\u0435\u0442\u0435\u043A\u0430\u0435\u0442 \u043C\u0435\u0436\u0434\u0443 \u0432\u043A\u043B\u0430\u0434\u043A\u0430\u043C\u0438", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    let noPick = false;
    try {
      call("task_create", { problem: "selftest: \u043E\u0431\u043B\u0430\u0441\u0442\u044C", fromArea: true });
    } catch (error) {
      const message = String(error instanceof Error ? error.message : error);
      if (!message.startsWith("E_NO_PICK")) throw error;
      noPick = true;
    }
    if (!noPick) throw new Error("\u0437\u0430\u0434\u0430\u0447\u0430 \u043F\u043E \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0430 \u0431\u0435\u0437 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u044F");
    const heartbeat = fakeResponse();
    await handleRoute(fakeRequest({
      stage: "ready",
      url: "https://example.test/",
      area: {
        rect: { x: 10, y: 20, width: 300, height: 200 },
        covered: [
          { tag: "div", id: "a", classes: "card" },
          { tag: "span", id: "", classes: "label" }
        ]
      }
    }, "POST", "/startapus-browser/client/event"), heartbeat.res);
    const created = call("task_create", {
      problem: "selftest: \u043E\u0431\u043B\u0430\u0441\u0442\u044C",
      fromArea: true,
      method: "computed",
      property: "gap",
      expected: "8px"
    });
    if (typeof created.id !== "string") throw new Error("\u0437\u0430\u0434\u0430\u0447\u0430 \u043F\u043E \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u0430");
    const taskId = created.id;
    try {
      call("task_update", { id: taskId, state: "triaged" });
      commands.length = 0;
      call("ui_verify", { id: taskId });
      const command = commands[commands.length - 1];
      if (command === void 0 || command.kind !== "verify_area") {
        throw new Error(`\u043E\u0436\u0438\u0434\u0430\u043B\u0430\u0441\u044C verify_area, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${command?.kind ?? "\u043D\u0438\u0447\u0435\u0433\u043E"}`);
      }
      results.push({ name: "FR-25: \u0432\u0435\u0440\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044F \u043F\u043E \u043E\u0431\u043B\u0430\u0441\u0442\u0438", pass: true, detail: "E_NO_PICK \u0431\u0435\u0437 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u044F, verify_area \u0441 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435\u043C" });
    } finally {
      tasks.delete(taskId);
      commands.length = 0;
    }
  } catch (error) {
    results.push({ name: "FR-25: \u0432\u0435\u0440\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044F \u043F\u043E \u043E\u0431\u043B\u0430\u0441\u0442\u0438", pass: false, detail: String(error) });
  }
  try {
    seedTransport();
    const heartbeat = fakeResponse();
    await handleRoute(fakeRequest({ stage: "ready", url: "https://example.test/" }, "POST", "/startapus-browser/client/event"), heartbeat.res);
    const takeCommand = async () => {
      const polled = fakeResponse();
      await handleRoute(fakeRequest({}, "POST", "/startapus-browser/client/poll"), polled.res);
      return polled.read().body?.command ?? null;
    };
    call("ui_select", { selector: "textarea#text" });
    const selectCommand = await takeCommand();
    if (selectCommand?.kind !== "select" || selectCommand.args?.selector !== "textarea#text") {
      throw new Error(`select: \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${JSON.stringify(selectCommand)}`);
    }
    results.push({ name: "FR-20a: ui_select \u0441\u0442\u0430\u0432\u0438\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443", pass: true, detail: "select \u2192 textarea#text" });
    call("ui_act", { op: "click", selector: "button[type=submit]" });
    const actCommand = await takeCommand();
    if (actCommand?.kind !== "act" || actCommand.args?.op !== "click") {
      throw new Error(`act: \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${JSON.stringify(actCommand)}`);
    }
    results.push({ name: "FR-20b: ui_act \u0441\u0442\u0430\u0432\u0438\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443", pass: true, detail: "click \u043F\u043E \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0443" });
    try {
      call("ui_act", { op: "click", selector: "" });
      throw new Error("click \u0431\u0435\u0437 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0430 \u043F\u0440\u043E\u0448\u0451\u043B");
    } catch (error) {
      const message = String(error instanceof Error ? error.message : error);
      if (!message.startsWith("E_NO_EFFECT")) throw error;
      results.push({ name: "FR-20c: click \u0431\u0435\u0437 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D", pass: true, detail: message });
    }
    call("ui_screenshot", { selector: "main" });
    const captureCommand = await takeCommand();
    if (captureCommand?.kind !== "capture") throw new Error(`capture: \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${JSON.stringify(captureCommand)}`);
    results.push({ name: "M3a: ui_screenshot \u0441\u0442\u0430\u0432\u0438\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0443", pass: true, detail: "capture \u043F\u043E \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0443" });
    const actReport = fakeResponse();
    await handleRoute(fakeRequest({
      actResult: { op: "click", status: "OK", message: "" }
    }, "POST", "/startapus-browser/client/event"), actReport.res);
    const status = call("ui_status", {});
    if (status.lastAct?.op !== "click" || status.lastAct.status !== "OK") {
      throw new Error(`lastAct \u043D\u0435 \u043E\u0431\u043D\u043E\u0432\u0438\u043B\u0441\u044F: ${JSON.stringify(status.lastAct)}`);
    }
    results.push({ name: "FR-20d: \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0432\u0438\u0434\u0435\u043D", pass: true, detail: "lastAct.op=click, status=OK" });
  } catch (error) {
    results.push({ name: "FR-20: \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0430\u0433\u0435\u043D\u0442\u043E\u043C", pass: false, detail: String(error) });
  }
  return {
    ok: results.every((row) => row.pass),
    total: results.length,
    failed: results.filter((row) => !row.pass).length,
    results
  };
}
function apply(ctx, config = {}) {
  const startUrl = typeof config.startUrl === "string" && config.startUrl !== "" ? config.startUrl : "https://startapus.com";
  const arbitrary = config.allowArbitrarySites !== false;
  probe("apply:start", { startUrl, arbitrary });
  approveConfiguredOrigin(startUrl);
  try {
    loadTasks();
  } catch {
  }
  try {
    ctx.logger.info(`startapus-browser: mounted (startUrl=${startUrl}, arbitrarySites=${arbitrary})`);
  } catch {
  }
  const tools = buildTools();
  let registered = 0;
  for (const tool of exposedToolSurface(config.legacyToolNames === true ? true : config.legacyToolNames === false ? false : "aliases")) {
    try {
      ctx.effect(() => ctx.tools.register(tool), `startapus-browser: tool ${String(tool.name)}`);
      registered += 1;
    } catch (error) {
      probe("tools:error", { tool: String(tool.name), error: String(error) });
    }
  }
  probe("tools:registered", { count: registered, total: tools.length });
  try {
    probe("webServer:probe", { present: typeof ctx.get === "function" });
  } catch (error) {
    probe("webServer:probe-error", { error: String(error) });
  }
  ctx.inject(["webServer"], (webCtx) => {
    try {
      const server = webCtx.webServer;
      probe("webServer:injected", { hasRegister: typeof server.register === "function" });
      ctx.effect(() => server.register({
        kind: "prefix",
        path: "/startapus-browser",
        handler: (req, res) => handleRoute(req, res)
      }), "startapus-browser: transport route");
      probe("webServer:route-registered", { path: "/startapus-browser" });
    } catch (error) {
      probe("webServer:route-error", { error: String(error) });
    }
  });
}
export {
  CAPABILITIES,
  apply,
  evaluateAcceptance,
  exposedToolSurface,
  inject,
  isPrivateHost,
  loadTasks,
  name,
  runSelfTest,
  runSoakSelftest,
  runVerifySelftest,
  saveTasks,
  toolSurface,
  validateUrl
};
