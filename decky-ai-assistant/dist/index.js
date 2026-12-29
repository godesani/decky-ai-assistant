// decky-ai-assistant/plugin.json
var plugin_default = { name: "Decky AI Assistant", author: "godesani", flags: [], api_version: 1, publish: { tags: ["voice", "codex", "claude", "gemini", "korean"], description: "\uC2A4\uD300\uB371\uC5D0\uC11C \uD6C4\uBA74 \uBC84\uD2BC\uC73C\uB85C \uD55C\uAD6D\uC5B4 \uC74C\uC131 \uBA85\uB839\uC744 \uBCF4\uB0B4\uC138\uC694." } };

// node_modules/@decky/api/dist/index.js
var manifest = plugin_default;
var API_VERSION = 2;
if (!manifest?.name) {
  throw new Error("[@decky/api]: Failed to find plugin manifest.");
}
var internalAPIConnection = window.__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit;
if (!internalAPIConnection) {
  throw new Error("[@decky/api]: Failed to connect to the loader as as the loader API was not initialized. This is likely a bug in Decky Loader.");
}
var api;
try {
  api = internalAPIConnection.connect(API_VERSION, manifest.name);
} catch {
  api = internalAPIConnection.connect(1, manifest.name);
  console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version 1. Some features may not work.`);
}
if (api._version != API_VERSION) {
  console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version ${api._version}. Some features may not work.`);
}
var call = api.call;
var callable = api.callable;
var addEventListener = api.addEventListener;
var removeEventListener = api.removeEventListener;
var routerHook = api.routerHook;
var toaster = api.toaster;
var openFilePicker = api.openFilePicker;
var executeInTab = api.executeInTab;
var injectCssIntoTab = api.injectCssIntoTab;
var removeCssFromTab = api.removeCssFromTab;
var fetchNoCors = api.fetchNoCors;
var getExternalResourceURL = api.getExternalResourceURL;
var useQuickAccessVisible = api.useQuickAccessVisible;
var definePlugin = (fn) => {
  return (...args) => {
    return fn(...args);
  };
};

// qr.js
var ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28];
var BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49];
function raw(v) {
  let r = (16 * v + 128) * v + 64;
  if (v > 1) {
    const n = Math.floor(v / 7) + 2;
    r -= (25 * n - 10) * n - 55;
    if (v > 6) r -= 36;
  }
  return r;
}
function mul(x, y) {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = z << 1 ^ (z >>> 7) * 285;
    z ^= (y >>> i & 1) * x;
  }
  return z;
}
function divisor(n) {
  const r = Array(n).fill(0);
  r[n - 1] = 1;
  let root = 1;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      r[j] = mul(r[j], root);
      if (j + 1 < n) r[j] ^= r[j + 1];
    }
    root = mul(root, 2);
  }
  return r;
}
function remainder(data, div) {
  const r = div.map(() => 0);
  for (const b of data) {
    const f = b ^ r.shift();
    r.push(0);
    div.forEach((c, i) => r[i] ^= mul(c, f));
  }
  return r;
}
function qr(text) {
  const bytes = [...new TextEncoder().encode(text)];
  let v = 1;
  for (; ; v++) {
    if (v > 40) throw new Error("QR data too long");
    if (4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= (Math.floor(raw(v) / 8) - ECC[v] * BLOCKS[v]) * 8) break;
  }
  const total = Math.floor(raw(v) / 8), cap = total - ECC[v] * BLOCKS[v], bits = [];
  const put = (x, n2) => {
    for (let i = n2 - 1; i >= 0; i--) bits.push(x >>> i & 1);
  };
  put(4, 4);
  put(bytes.length, v < 10 ? 8 : 16);
  bytes.forEach((b) => put(b, 8));
  put(0, Math.min(4, cap * 8 - bits.length));
  put(0, (8 - bits.length % 8) % 8);
  for (let p = 236; bits.length < cap * 8; p ^= 253) put(p, 8);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  const nb = BLOCKS[v], short = nb - total % nb, len = Math.floor(total / nb), div = divisor(ECC[v]), blocks = [];
  for (let i = 0, k2 = 0; i < nb; i++) {
    const d = data.slice(k2, k2 + len - ECC[v] + (i < short ? 0 : 1));
    k2 += d.length;
    const e = remainder(d, div);
    if (i < short) d.push(null);
    blocks.push(d.concat(e));
  }
  const words = [];
  for (let i = 0; i < blocks[0].length; i++) for (const b of blocks) if (b[i] !== null) words.push(b[i]);
  const n = v * 4 + 17, m = Array.from({ length: n }, () => Array(n).fill(false)), fixed = Array.from({ length: n }, () => Array(n).fill(false));
  const set = (x, y, d) => {
    m[y][x] = !!d;
    fixed[y][x] = true;
  };
  for (let i = 0; i < n; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
    const x = cx + dx, y = cy + dy, d = Math.max(Math.abs(dx), Math.abs(dy));
    if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, d !== 2 && d !== 4);
  }
  if (v > 1) {
    const c = Math.floor(v / 7) + 2, step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (c * 2 - 2)) * 2, pos = [6];
    for (let p = n - 7; pos.length < c; p -= step) pos.splice(1, 0, p);
    for (let i = 0; i < c; i++) for (let j = 0; j < c; j++) {
      if (i === 0 && j === 0 || i === 0 && j === c - 1 || i === c - 1 && j === 0) continue;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(pos[i] + dx, pos[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
  }
  function format(mask) {
    let r = mask;
    for (let i = 0; i < 10; i++) r = r << 1 ^ (r >>> 9) * 1335;
    const b = (mask << 10 | r) ^ 21522, g = (i) => b >>> i & 1;
    for (let i = 0; i <= 5; i++) set(8, i, g(i));
    set(8, 7, g(6));
    set(8, 8, g(7));
    set(7, 8, g(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, g(i));
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, g(i));
    for (let i = 8; i < 15; i++) set(8, n - 15 + i, g(i));
    set(8, n - 8, 1);
  }
  format(0);
  if (v > 6) {
    let r = v;
    for (let i = 0; i < 12; i++) r = r << 1 ^ (r >>> 11) * 7973;
    const b = v << 12 | r;
    for (let i = 0; i < 18; i++) {
      const x = n - 11 + i % 3, y = Math.floor(i / 3), d = b >>> i & 1;
      set(x, y, d);
      set(y, x, d);
    }
  }
  let k = 0;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let t = 0; t < n; t++) for (let j = 0; j < 2; j++) {
      const x = right - j, y = (right + 1 & 2) === 0 ? n - 1 - t : t;
      if (!fixed[y][x] && k < words.length * 8) {
        m[y][x] = !!(words[k >>> 3] >>> 7 - (k & 7) & 1);
        k++;
      }
    }
  }
  const masks = [
    (x, y) => (x + y) % 2,
    (x, y) => y % 2,
    (x, y) => x % 3,
    (x, y) => (x + y) % 3,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2,
    (x, y) => x * y % 2 + x * y % 3,
    (x, y) => (x * y % 2 + x * y % 3) % 2,
    (x, y) => ((x + y) % 2 + x * y % 3) % 2
  ];
  const flip = (f) => {
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fixed[y][x] && f(x, y) === 0) m[y][x] = !m[y][x];
  };
  function penalty() {
    let p = 0, dark = 0;
    for (const at of [(a, b) => m[a][b], (a, b) => m[b][a]]) for (let a = 0; a < n; a++) {
      let s = "";
      for (let b = 0; b < n; b++) s += at(a, b) ? 1 : 0;
      for (const r of s.match(/0+|1+/g)) if (r.length >= 5) p += r.length - 2;
      for (let b = 0; b + 11 <= n; b++) {
        const q = s.substr(b, 11);
        if (q === "10111010000" || q === "00001011101") p += 40;
      }
    }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (m[y][x]) dark++;
      if (x + 1 < n && y + 1 < n && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
    }
    return p + Math.floor(Math.abs(dark * 20 / (n * n) - 10)) * 10;
  }
  let best = 0, low = Infinity;
  masks.forEach((f, i) => {
    format(i);
    flip(f);
    const p = penalty();
    if (p < low) {
      low = p;
      best = i;
    }
    flip(f);
  });
  format(best);
  flip(masks[best]);
  return m;
}
function qrPath(m) {
  let d = "";
  m.forEach((r, y) => r.forEach((on, x) => {
    if (on) d += `M${x + 4} ${y + 4}h1v1h-1z`;
  }));
  return d;
}

// index.jsx
var controls = typeof DFL === "undefined" ? {} : DFL;
var Group = controls.PanelSection || (({ title, children }) => /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("strong", null, title), children));
var Row = controls.PanelSectionRow || (({ children }) => /* @__PURE__ */ React.createElement("div", { style: { padding: "6px 0" } }, children));
var ButtonItem = controls.ButtonItem || (({ children, onClick, disabled }) => /* @__PURE__ */ React.createElement("button", { disabled, onClick }, children));
var ToggleField = controls.ToggleField || (({ label, checked, disabled, onChange }) => /* @__PURE__ */ React.createElement(ButtonItem, { disabled, onClick: () => onChange(!checked) }, label, " \xB7 ", checked ? "ON" : "OFF"));
var TextField = controls.TextField || (({ label, value, onChange }) => /* @__PURE__ */ React.createElement("label", null, label, /* @__PURE__ */ React.createElement("input", { value, onChange })));
var DropdownItemInternal = controls.DropdownItem;
var React = SP_REACT;
var { useState, useEffect } = React;
function DropdownItem(props) {
  if (DropdownItemInternal) return /* @__PURE__ */ React.createElement(DropdownItemInternal, { childrenContainerWidth: "min", ...props });
  const opts = props.rgOptions, idx = opts.findIndex((x) => x.data === props.selectedOption);
  return /* @__PURE__ */ React.createElement(ButtonItem, { layout: "below", disabled: props.disabled, onClick: () => props.onChange(opts[(idx + 1) % opts.length]) }, props.label, " \xB7 ", opts[idx]?.label, " \u203A");
}
var status = callable("state");
var act = callable("action");
var names = { codex: "OpenAI Codex", claude: "Claude Code", gemini: "Google Gemini" };
var apps = { codex: "ChatGPT", claude: "Claude", gemini: "Antigravity" };
var providers = Object.entries(names).map(([data, label]) => ({ data, label }));
var keys = ["L4", "R4", "L5", "R5"];
var options = keys.concat(keys.flatMap((k, i) => keys.slice(i + 1).map((m) => k + " + " + m))).map((data) => ({ data, label: data }));
var mic = /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "9", y: "2", width: "6", height: "12", rx: "3" }), /* @__PURE__ */ React.createElement("path", { d: "M5 10a7 7 0 0 0 14 0M12 17v5M9 22h6" }));
var spark = /* @__PURE__ */ React.createElement("svg", { width: "1em", height: "1em", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M10 3.5c.9 4.9 2.6 6.6 7.5 7.5-4.9.9-6.6 2.6-7.5 7.5-.9-4.9-2.6-6.6-7.5-7.5 4.9-.9 6.6-2.6 7.5-7.5zM18.5 1.5c.4 2.1 1.1 2.8 3.2 3.2-2.1.4-2.8 1.1-3.2 3.2-.4-2.1-1.1-2.8-3.2-3.2 2.1-.4 2.8-1.1 3.2-3.2zM18.5 15.5c.4 2.1 1.1 2.8 3.2 3.2-2.1.4-2.8 1.1-3.2 3.2-.4-2.1-1.1-2.8-3.2-3.2 2.1-.4 2.8-1.1 3.2-3.2z" }));
var latest;
var subs = /* @__PURE__ */ new Set();
var busy = false;
var opened = "";
var loginHosts = { codex: ["auth.openai.com"], claude: ["claude.ai", "claude.com"], gemini: ["accounts.google.com"] };
function openLogin(s) {
  try {
    if (!loginHosts[s.provider].includes(new URL(s.login.url).hostname)) return;
    if (controls.Navigation?.NavigateToExternalWeb) controls.Navigation.NavigateToExternalWeb(s.login.url);
    controls.Navigation?.CloseSideMenus?.();
  } catch {
  }
}
var loginBusy = ["install", "open", "wait", "phone", "device", "check"];
var loginText = { phone: "\uD3F0 \uCE74\uBA54\uB77C\uB85C QR\uC744 \uCC0D\uC5B4 \uB85C\uADF8\uC778\uD558\uC138\uC694. \uD3F0\uACFC \uC2A4\uD300\uB371\uC774 \uAC19\uC740 \uC640\uC774\uD30C\uC774\uC5D0 \uC788\uC5B4\uC57C \uD558\uACE0, 10\uBD84 \uC548\uC5D0 \uB9C8\uCCD0\uC57C \uD569\uB2C8\uB2E4.", device: "\uD3F0 \uCE74\uBA54\uB77C\uB85C QR\uC744 \uCC0D\uC5B4 \uACF5\uC2DD \uD398\uC774\uC9C0\uC5D0\uC11C \uB85C\uADF8\uC778\uD55C \uB4A4 \uC544\uB798 \uCF54\uB4DC\uB97C \uC785\uB825\uD558\uC138\uC694. 15\uBD84 \uC548\uC5D0 \uB9C8\uCCD0\uC57C \uD569\uB2C8\uB2E4. \uC9C1\uC811 \uC2DC\uC791\uD55C \uB85C\uADF8\uC778\uC77C \uB54C\uB9CC \uC785\uB825\uD558\uC138\uC694. \uD3F0\uC5D0 \u300C\uAD00\uB9AC\uC790\uC5D0\uAC8C \uBB38\uC758\u300D\uB098 \u300C\uAE30\uAE30 \uCF54\uB4DC \uC778\uC99D \uD65C\uC131\uD654\u300D\uAC00 \uB098\uC624\uBA74 \uCDE8\uC18C\uD558\uACE0 \u300C\uC2A4\uD300\uB371\uC5D0\uC11C \uB85C\uADF8\uC778\u300D\uC744 \uC4F0\uC138\uC694.", check: "\uBC1B\uC740 \uCF54\uB4DC\uB85C \uB85C\uADF8\uC778\uD558\uB294 \uC911\u2026", install: "\uACF5\uC2DD \uD504\uB85C\uADF8\uB7A8\uC744 \uB0B4\uB824\uBC1B\uB294 \uC911\u2026 \uBA87 \uBD84 \uAC78\uB9B4 \uC218 \uC788\uC5B4\uC694. \uC774 \uD654\uBA74\uC744 \uB2EB\uC544\uB3C4 \uACC4\uC18D\uB429\uB2C8\uB2E4.", open: "\uB85C\uADF8\uC778 \uC900\uBE44 \uC911\u2026", wait: "\uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB85C\uADF8\uC778\uC744 \uB9C8\uCE58\uBA74 \uC790\uB3D9\uC73C\uB85C \uC644\uB8CC\uB429\uB2C8\uB2E4.", done: "\uB85C\uADF8\uC778\uC774 \uB05D\uB0AC\uC5B4\uC694. \uC774\uC81C AI\uB97C \uCF24 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", fail: "\uB85C\uADF8\uC778\uC744 \uB9C8\uCE58\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uAC70\uB098 \uB370\uC2A4\uD06C\uD1B1 \uBAA8\uB4DC\uC5D0\uC11C \uB85C\uADF8\uC778\uD558\uC138\uC694.", late: "\uC2DC\uAC04\uC774 \uC9C0\uB098 \uB85C\uADF8\uC778\uC744 \uBA48\uCDC4\uC5B4\uC694. \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.", installfail: "\uC124\uCE58\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137\uACFC \uC800\uC7A5 \uACF5\uAC04\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694." };
function sync(s) {
  const step = s.login?.step, before = latest?.login?.step;
  if (step === "wait" && s.login.url !== opened) {
    opened = s.login.url;
    openLogin(s);
  }
  if (latest && step !== before && ["done", "fail", "late", "installfail"].includes(step)) try {
    toaster.toast({ title: "Decky AI Assistant", body: loginText[step], duration: 4e3 });
  } catch {
  }
  if (!latest) console.info("[Decky AI Assistant] UI connected to backend");
  if (latest && s.rev !== latest.rev && s.on && s.phase !== "\uB300\uAE30 \uC911") {
    try {
      toaster.toast({ title: "Decky AI Assistant", body: s.phase === "\uBA85\uB839 \uD655\uC778" ? "\uC778\uC2DD \uC644\uB8CC \xB7 \uB370\uD0A4\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694" : s.phase, duration: 2300 });
    } catch {
    }
  }
  latest = s;
  subs.forEach((f) => f(s));
}
async function refresh() {
  if (busy) return;
  busy = true;
  try {
    sync(await status());
  } catch (e) {
    if (!latest) console.warn("[Decky AI Assistant] waiting for backend");
  } finally {
    busy = false;
  }
}
var pairLink = (code) => "https://chatgpt.com/codex/pair?" + new URLSearchParams({ pairing_code: code });
function LinkQR({ link, label }) {
  const art = React.useMemo(() => {
    try {
      const m = qr(link);
      return { size: m.length + 8, d: qrPath(m) };
    } catch {
      return null;
    }
  }, [link]);
  if (!art) return /* @__PURE__ */ React.createElement("div", { style: line }, "QR\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC544\uB798 \uB0B4\uC6A9\uC744 \uC9C1\uC811 \uC785\uB825\uD558\uC138\uC694.");
  return /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center" } }, /* @__PURE__ */ React.createElement("svg", { width: "240", height: "240", viewBox: `0 0 ${art.size} ${art.size}`, shapeRendering: "crispEdges", role: "img", "aria-label": label }, /* @__PURE__ */ React.createElement("rect", { width: art.size, height: art.size, fill: "#fff" }), /* @__PURE__ */ React.createElement("path", { d: art.d, fill: "#000" })));
}
var line = { fontSize: 13, lineHeight: 1.5, overflowWrap: "anywhere", whiteSpace: "pre-wrap" };
function Panel() {
  const [s, set] = useState(latest), [text, edit] = useState(latest?.text || ""), [pending, wait] = useState(false), [err, error] = useState(""), [confirm, ask] = useState("");
  useEffect(() => {
    console.info("[Decky AI Assistant] panel mounted");
    subs.add(set);
    refresh();
    act("refresh", null).then(sync).catch(() => {
    });
    return () => {
      subs.delete(set);
    };
  }, []);
  useEffect(() => {
    edit(s?.text || "");
    ask("");
  }, [s?.text, s?.on, s?.provider]);
  async function send(op, v = null) {
    if (pending) return;
    ask("");
    wait(true);
    error("");
    try {
      sync(await act(op, v));
    } catch {
      error("\uC5F0\uACB0 \uC624\uB958 \xB7 \uB370\uD0A4\uB97C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694");
    } finally {
      wait(false);
    }
  }
  function button(label, op, value = null, disabled = false) {
    return /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(ButtonItem, { layout: "below", disabled: pending || disabled, onClick: () => send(op, value) }, label));
  }
  function guarded(label, hint, op, value = null) {
    return confirm === op ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: line }, hint)), button("\uD655\uC778\uD558\uACE0 \uC9C4\uD589", op, value), /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(ButtonItem, { layout: "below", onClick: () => ask("") }, "\uCDE8\uC18C"))) : /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(ButtonItem, { layout: "below", disabled: pending, onClick: () => ask(op) }, label));
  }
  if (!s) return /* @__PURE__ */ React.createElement(Group, null, "\uC2A4\uD300\uB371 \uC5F0\uACB0 \uC911\u2026");
  const rec = s.phase === "\uB179\uC74C \uC911", working = ["\uD55C\uAD6D\uC5B4 \uC778\uC2DD \uC911", "\uB2F5\uBCC0 \uC900\uBE44 \uC911"].includes(s.phase);
  const hot = s.keys.join(" + ");
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Group, null, /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(DropdownItem, { label: "AI \uC120\uD0DD", rgOptions: providers, selectedOption: s.provider, disabled: pending || working || rec || s.remote, onChange: (v) => send("provider", v.data) })), s.provider === "gemini" && s.models.length > 0 && /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(DropdownItem, { label: "Gemini \uBAA8\uB378", rgOptions: s.models.map((data) => ({ label: data, data })), selectedOption: s.model, disabled: pending || working, onChange: (v) => send("model", v.data) })), /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(ToggleField, { label: "AI \uCF1C\uAE30", checked: s.on, disabled: pending, onChange: (b) => send(b ? "on" : "off") })), /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: { width: "100%", background: rec ? "#552335" : "#142432", padding: 12, borderRadius: 9, boxSizing: "border-box" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, color: rec ? "#ffb9b9" : "#80ead7", fontWeight: 650 } }, mic, pending ? "\uCC98\uB9AC \uC911\u2026" : s.phase), /* @__PURE__ */ React.createElement("div", { style: { ...line, marginTop: 6, color: "#ccd9e5" } }, err || (s.on ? s.hid ? hot + " \uB204\uB978 \uCC44 \uB9D0\uD558\uACE0 \uB193\uAE30" : "\uD6C4\uBA74 \uBC84\uD2BC \uC5F0\uACB0 \uB300\uAE30 \xB7 \uD654\uBA74 \uBC84\uD2BC \uC0AC\uC6A9" : s.phase === "\uAEBC\uC9D0" ? s.accounts[s.provider] + " \xB7 \uCF1C\uBA74 \uB2E8\uCD95\uD0A4\uB97C \uC4F8 \uC218 \uC788\uC5B4\uC694." : s.phase)))), s.on && s.voice && button(rec ? "\uB179\uC74C \uB05D\uB0B4\uAE30" : working ? "\uC791\uC5C5 \uC911\uC9C0" : "\uD55C\uAD6D\uC5B4\uB85C \uB9D0\uD558\uAE30", rec ? "stop" : working ? "cancel" : "record"), s.on && !working && !rec && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(TextField, { label: "\uBA85\uB839 \uD655\uC778 \xB7 \uC218\uC815", value: text, onChange: (e) => {
    edit(e.target.value);
    ask("");
  } })), button(names[s.provider] + "\uC5D0 \uBB3B\uAE30", "ask", text, !text.trim()), s.answer && /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: { ...line, borderLeft: "3px solid #67dbc4", paddingLeft: 10 } }, s.answer)), text.trim() && guarded("\uC791\uC5C5 \uD3F4\uB354\uC5D0 \uC4F0\uAE30\u2026", "\uC120\uD0DD\uD55C AI\uAC00 tasks \uD3F4\uB354\uC5D0\uC11C \uD30C\uC77C\uC744 \uBCC0\uACBD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBA85\uB839\uC744 \uD655\uC778\uD558\uC138\uC694.", "write", text))), /* @__PURE__ */ React.createElement(Group, { title: "\uACC4\uC815 \uBC0F \uC124\uCE58" }, /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: { ...line, width: "100%" } }, providers.map((x) => /* @__PURE__ */ React.createElement("div", { key: x.data, style: { display: "flex", justifyContent: "space-between", padding: "4px 0" } }, /* @__PURE__ */ React.createElement("span", null, x.label), /* @__PURE__ */ React.createElement("span", { style: { color: s.accounts[x.data] === "\uB85C\uADF8\uC778\uB428" ? "#80ead7" : s.accounts[x.data] === "\uACE0\uB974\uBA74 \uD655\uC778" ? "#9aa7b3" : "#e3c89d" } }, s.accounts[x.data]))), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 6 } }, "\uD55C\uAD6D\uC5B4 \uC74C\uC131 \uC778\uC2DD \xB7 ", s.voice ? "\uC124\uCE58\uB428" : "\uBBF8\uC124\uCE58"))), button("\uACE0\uB978 AI \uB85C\uADF8\uC778 \uD655\uC778", "refresh"), s.login && (loginBusy.includes(s.login.step) || ["\uB85C\uADF8\uC778 \uD544\uC694", "\uBBF8\uC124\uCE58"].includes(s.accounts[s.provider])) && (loginBusy.includes(s.login.step) ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: line }, loginText[s.login.step])), s.login.url && /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(ButtonItem, { layout: "below", onClick: () => openLogin(s) }, "\uB85C\uADF8\uC778 \uD654\uBA74 \uB2E4\uC2DC \uC5F4\uAE30")), s.login.link && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(LinkQR, { link: s.login.link, label: "\uD3F0 \uB85C\uADF8\uC778 QR" })), s.login.code && /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: { ...line, fontSize: 24, fontWeight: 700, letterSpacing: 2, textAlign: "center" } }, s.login.code)), /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: line }, s.login.link))), button("\uB85C\uADF8\uC778 \uCDE8\uC18C", "login_stop")) : /* @__PURE__ */ React.createElement(React.Fragment, null, loginText[s.login.step] && /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: line }, loginText[s.login.step])), (s.provider === "codex" ? ["s", "p"] : ["p", "s"]).map((way) => /* @__PURE__ */ React.createElement(React.Fragment, { key: way }, way === "p" ? guarded((s.accounts[s.provider] === "\uBBF8\uC124\uCE58" ? "\uC124\uCE58\uD558\uACE0 " : "") + (s.provider === "codex" ? "\uD3F0\uC73C\uB85C \uB85C\uADF8\uC778 (\uAE30\uAE30 \uCF54\uB4DC \uD5C8\uC6A9 \uACC4\uC815)\u2026" : "\uD3F0\uC73C\uB85C \uB85C\uADF8\uC778 (\uAD6C\uAE00 \uACC4\uC815)\u2026"), "\uACF5\uC2DD \uBC30\uD3EC\uCC98\uC5D0\uC11C \uD504\uB85C\uADF8\uB7A8\uC744 \uC124\uCE58\uD558\uACE0 QR\uC744 \uBCF4\uC5EC \uC90D\uB2C8\uB2E4. " + (s.provider === "codex" ? "\uD3F0\uC758 \uACF5\uC2DD \uD398\uC774\uC9C0\uC5D0\uC11C \uB85C\uADF8\uC778\uD55C \uB4A4 \uC774 \uD654\uBA74\uC5D0 \uB098\uC628 \uC9E7\uC740 \uCF54\uB4DC\uB97C \uC785\uB825\uD558\uBA74 \uB429\uB2C8\uB2E4. ChatGPT \uBCF4\uC548 \uC124\uC815\uC774\uB098 \uD68C\uC0AC \uAD00\uB9AC\uC790\uAC00 \uAE30\uAE30 \uCF54\uB4DC \uB85C\uADF8\uC778\uC744 \uD5C8\uC6A9\uD55C \uACC4\uC815\uB9CC \uB429\uB2C8\uB2E4." : "\uD3F0\uC5D0\uC11C \uACF5\uC2DD \uB85C\uADF8\uC778 \uD654\uBA74\uC73C\uB85C \uB85C\uADF8\uC778\uD55C \uB4A4 \uB098\uC628 \uCF54\uB4DC\uB97C \uBD99\uC5EC \uB123\uC73C\uBA74 \uB429\uB2C8\uB2E4. \uC9D1\uCC98\uB7FC \uBBFF\uC744 \uC218 \uC788\uB294 \uC640\uC774\uD30C\uC774\uC5D0\uC11C\uB9CC \uC0AC\uC6A9\uD558\uC138\uC694.") + " \uBE44\uBC00\uBC88\uD638\uB294 \uC774 \uC571\uC5D0 \uC800\uC7A5\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.", "login_phone") : guarded((s.accounts[s.provider] === "\uBBF8\uC124\uCE58" ? "\uC124\uCE58\uD558\uACE0 " : "") + (s.provider === "claude" ? "\uC2A4\uD300\uB371\uC5D0\uC11C \uB85C\uADF8\uC778 (\uC774\uBA54\uC77C)\u2026" : "\uC2A4\uD300\uB371\uC5D0\uC11C \uB85C\uADF8\uC778\u2026"), "\uACF5\uC2DD \uBC30\uD3EC\uCC98\uC5D0\uC11C \uD504\uB85C\uADF8\uB7A8\uC744 \uC124\uCE58\uD558\uACE0 Steam \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uACF5\uC2DD \uB85C\uADF8\uC778 \uD654\uBA74\uC744 \uC5FD\uB2C8\uB2E4. \uBE44\uBC00\uBC88\uD638\uB294 \uC774 \uC571\uC5D0 \uC800\uC7A5\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.", "login"))))), s.desktop ? /* @__PURE__ */ React.createElement(React.Fragment, null, guarded(names[s.provider] + " \uC124\uCE58 \uBC0F \uB85C\uADF8\uC778\u2026", "Konsole\uC5D0\uC11C \uACF5\uC2DD CLI \uC124\uCE58 \uB610\uB294 \uBE0C\uB77C\uC6B0\uC800 \uB85C\uADF8\uC778\uC744 \uC9C4\uD589\uD569\uB2C8\uB2E4. \uB05D\uB098\uBA74 \u300C\uACE0\uB978 AI \uB85C\uADF8\uC778 \uD655\uC778\u300D\uC744 \uB204\uB974\uC138\uC694.", "setup", s.provider), !s.voice && button("\uAE30\uAE30 \uB0B4 \uC74C\uC131 \uC778\uC2DD \uC124\uCE58", "setup", "voice"), s.provider === "claude" && button("Claude \uD734\uB300\uD3F0 \uC5F0\uACB0 \uCC98\uC74C \uC124\uC815", "setup", "trust")) : /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: line }, "\uC704 \uBC84\uD2BC\uC73C\uB85C \uC548 \uB418\uAC70\uB098 \uC74C\uC131 \uC778\uC2DD\uC744 \uC124\uCE58\uD558\uB824\uBA74 \uB370\uC2A4\uD06C\uD1B1 \uBAA8\uB4DC\uB85C \uAC00\uC138\uC694. \uC571 \uBA54\uB274\uC5D0\uC11C Decky AI Assistant \uB85C\uADF8\uC778\uC744 \uC5F4\uACE0 \uC0AC\uC6A9\uD560 AI\uC758 \uBC88\uD638\uB97C \uACE0\uB974\uC138\uC694."))), /* @__PURE__ */ React.createElement(Group, { title: "\uC74C\uC131 \uC124\uC815" }, /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(DropdownItem, { label: "\uD6C4\uBA74 \uB2E8\uCD95\uD0A4", selectedOption: hot, rgOptions: options, onChange: (v) => send("key", v.data.split(" + ")) })), /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(ToggleField, { label: "\uB2F5\uBCC0 \uC77D\uC5B4 \uC8FC\uAE30", checked: s.tts, onChange: (v) => send("tts", v) })), /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: line }, "\uCD5C\uB300 20\uCD08 \xB7 \uAE30\uAE30\uC5D0\uC11C \uC74C\uC131 \uC778\uC2DD \uD6C4 \uD655\uC778\uD55C \uBA85\uB839\uC744 \uC120\uD0DD\uD55C AI\uB85C \uBCF4\uB0C5\uB2C8\uB2E4. \uAC8C\uC784\uC758 \uAE30\uC874 \uBC84\uD2BC \uB3D9\uC791\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4."))), (s.on || s.remote) && /* @__PURE__ */ React.createElement(Group, { title: apps[s.provider] + " \uC6D0\uACA9 \uC5F0\uACB0 \xB7 \uC2E4\uD5D8 \uAE30\uB2A5" }, /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: line }, s.provider === "codex" ? "\uC544\uC774\uD3F0 \uCE74\uBA54\uB77C\uB85C QR\uC744 \uCC0D\uAC70\uB098, \uD3F0\uC5D0\uC11C ChatGPT \u2192 Codex \uC6D0\uACA9 \uC5F0\uACB0 \u2192 \uCF54\uB4DC \uC785\uB825. \uAC19\uC740 \uACC4\uC815\uACFC \uC6CC\uD06C\uC2A4\uD398\uC774\uC2A4\uB97C \uC0AC\uC6A9\uD558\uC138\uC694." : s.provider === "claude" ? "\uCC98\uC74C \uD55C \uBC88\uC740 \uB370\uC2A4\uD06C\uD1B1 \uB85C\uADF8\uC778 \uBA54\uB274\uC758 5\uBC88\uC744 \uBA3C\uC800 \uB9C8\uCE58\uC138\uC694. \uD3F0\uC758 Claude \u2192 Code\uC5D0\uC11C \uC138\uC158\uC744 \uC120\uD0DD\uD558\uC138\uC694." : "\uAC19\uC740 Google \uACC4\uC815\uC758 Antigravity \uBAA8\uBC14\uC77C \uC571\uC5D0\uC11C Remote Control\uC744 \uC5F4\uACE0 \uC2A4\uD300\uB371\uC744 \uC120\uD0DD\uD558\uC138\uC694.")), s.on && guarded(s.remote ? s.provider === "codex" ? "\uC0C8 \uC5F0\uACB0 \uCF54\uB4DC \uBC1C\uAE09" : "\uC5F0\uACB0 \uC548\uB0B4 \uB2E4\uC2DC \uBCF4\uAE30" : "\uD734\uB300\uD3F0 \uC5F0\uACB0 \uCF1C\uAE30\u2026", "\uC120\uD0DD\uD55C \uC11C\uBE44\uC2A4\uC5D0 \uC6D0\uACA9 \uC81C\uC5B4\uB97C \uD5C8\uC6A9\uD569\uB2C8\uB2E4. \uBCF8\uC778 \uAE30\uAE30\uB9CC \uC5F0\uACB0\uD558\uC138\uC694. \uC6D0\uACA9 \uC791\uC5C5\uC740 \uBCC4\uB3C4 \uAD8C\uD55C\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uC885\uB8CC \uC2DC \uB2E4\uB978 \uC138\uC158\uB3C4 \uC911\uB2E8\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", "pair"), s.guide && /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: { ...line, fontWeight: 700 } }, s.guide)), s.qr && /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement(LinkQR, { link: pairLink(s.qr), label: "\uD734\uB300\uD3F0 \uC5F0\uACB0 QR" })), s.code && /* @__PURE__ */ React.createElement(Row, null, /* @__PURE__ */ React.createElement("div", { style: { ...line, fontSize: 19 } }, s.code)), s.remote && button("\uC6D0\uACA9 \uC5F0\uACB0 \uC885\uB8CC", "disconnect"), s.on && button("\uB2E4\uC2DC \uC2DC\uC791 \xB7 \uC6D0\uACA9 \uC885\uB8CC", "restart")));
}
var index_default = definePlugin(() => {
  console.info("[Decky AI Assistant] UI ready; native controls: " + ["PanelSection", "ButtonItem", "TextField", "ToggleField", "DropdownItem"].filter((k) => controls[k]).length);
  refresh();
  const timer = setInterval(() => {
    if (latest?.on || subs.size || loginBusy.includes(latest?.login?.step)) refresh();
  }, 800);
  return { name: "Decky AI Assistant", titleView: /* @__PURE__ */ React.createElement("div", null, "Decky AI Assistant"), content: /* @__PURE__ */ React.createElement(Panel, null), icon: spark, onDismount() {
    clearInterval(timer);
    subs.clear();
  } };
});
export {
  index_default as default
};
