/* Headless harness: runs the real HUD against a DOM shim and the live payload
   snapshot, then checks the galaxy model, the war screen sections and the
   sector / planet dossiers.  HD2_BUNDLE=1 runs the INSTALLED client.js through
   the real __ModuleLoader__ contract instead of the source. */
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const ROOT = path.join(__dirname, "..");

/* ------------------------------------------------------------------ DOM ---- */
class Style {
  constructor() { this._p = {}; }
  setProperty(k, v) { this._p[k] = String(v); }
  getPropertyValue(k) { return this._p[k] === undefined ? "" : this._p[k]; }
  removeProperty(k) { delete this._p[k]; }
}

class Node {
  constructor(tag, ns) {
    this.tagName = String(tag).toUpperCase();
    this.ns = ns || null;
    this.childNodes = [];
    this.parentNode = null;
    this.attributes = {};
    this.style = new Style();
    this.handlers = {};
    this._text = "";
    this.className = "";
    this.hidden = false;
    this.title = "";
    this.type = "";
    this.id = "";
    this.tabIndex = 0;
  }
  get children() { return this.childNodes.filter(function (c) { return c instanceof Node; }); }
  get firstChild() { return this.childNodes.length ? this.childNodes[0] : null; }
  insertBefore(n, ref) {
    const i = ref === null || ref === undefined ? this.childNodes.length : this.childNodes.indexOf(ref);
    if (i < 0) throw new Error("insertBefore: reference node is not a child");
    n.parentNode = this;
    this.childNodes.splice(i, 0, n);
    return n;
  }
  get classList() {
    const self = this;
    return {
      add: function (c) { if (!self.classList.contains(c)) self.className = (self.className ? self.className + " " : "") + c; },
      remove: function (c) {
        self.className = self.className.split(/\s+/).filter(function (x) { return x && x !== c; }).join(" ");
      },
      contains: function (c) { return self.className.split(/\s+/).indexOf(c) >= 0; }
    };
  }
  appendChild(n) { n.parentNode = this; this.childNodes.push(n); return n; }
  removeChild(n) {
    const i = this.childNodes.indexOf(n);
    if (i >= 0) this.childNodes.splice(i, 1);
    n.parentNode = null;
    return n;
  }
  setAttribute(k, v) {
    this.attributes[k] = String(v);
    if (k === "class") this.className = String(v);
    if (k === "id") this.id = String(v);
  }
  getAttribute(k) { return this.attributes[k] === undefined ? null : this.attributes[k]; }
  addEventListener(t, fn) { (this.handlers[t] = this.handlers[t] || []).push(fn); }
  removeEventListener(t, fn) {
    const a = this.handlers[t] || [];
    const i = a.indexOf(fn);
    if (i >= 0) a.splice(i, 1);
  }
  getBoundingClientRect() { return { left: 0, top: 0, width: 340, height: 340 }; }
  set textContent(v) { this.childNodes = []; this._text = String(v); }
  get textContent() {
    return this._text + this.childNodes.map(function (c) { return c.textContent; }).join("");
  }
  querySelector(sel) { const r = this.querySelectorAll(sel); return r.length ? r[0] : null; }
  querySelectorAll(sel) {
    const parts = String(sel).trim().split(/\s+/).filter(function (p) { return p && p !== ">"; });
    const find = function (node, simple) {
      const out = [];
      const walk = function (n) {
        for (const c of n.childNodes) {
          if (c.matches(simple)) out.push(c);
          walk(c);
        }
      };
      walk(node);
      return out;
    };
    let current = [this];
    for (const part of parts) {
      const next = [];
      for (const n of current) for (const m of find(n, part)) next.push(m);
      current = next;
    }
    return current;
  }
}

/* simple compound selector matcher: tag + .class + #id + [attr="v"] (comma lists too) */
Node.prototype.matches = function (sel) {
  const alt = String(sel).split(",").map(function (s) { return s.trim(); });
  for (const one of alt) {
    let rest = one;
    if (!rest) continue;
    let ok = true;
    const tag = /^[A-Za-z][A-Za-z0-9-]*/.exec(rest);
    if (tag) {
      if (this.tagName !== tag[0].toUpperCase()) ok = false;
      rest = rest.slice(tag[0].length);
    }
    while (ok && rest.length) {
      let m = null;
      if (rest[0] === ".") {
        m = /^\.([A-Za-z0-9_-]+)/.exec(rest);
        if (!m || !this.classList.contains(m[1])) ok = false;
      } else if (rest[0] === "#") {
        m = /^#([A-Za-z0-9_-]+)/.exec(rest);
        if (!m || this.id !== m[1]) ok = false;
      } else if (rest[0] === "[") {
        m = /^\[([^=\]]+)(?:="([^"]*)")?\]/.exec(rest);
        if (!m) ok = false;
        else {
          const v = this.getAttribute(m[1]);
          if (m[2] === undefined ? v === null : v !== m[2]) ok = false;
        }
      } else ok = false;
      if (m) rest = rest.slice(m[0].length);
    }
    if (ok) return true;
  }
  return false;
};

const document = {
  body: new Node("body"),
  head: new Node("head"),
  documentElement: new Node("html"),
  createElement: function (t) { return new Node(t); },
  createElementNS: function (ns, t) { return new Node(t, ns); },
  getElementById: function (id) {
    const r = this.body.querySelectorAll("#" + id);
    return r.length ? r[0] : (this.body.id === id ? this.body : null);
  },
  addEventListener: function (t, fn) { (this.handlers = this.handlers || {}); (this.handlers[t] = this.handlers[t] || []).push(fn); },
  removeEventListener: function (t, fn) {
    const a = (this.handlers || {})[t] || [];
    const i = a.indexOf(fn);
    if (i >= 0) a.splice(i, 1);
  },
  handlers: {}
};
document.querySelector = function (sel) { return this.body.querySelector(sel); };
document.querySelectorAll = function (sel) { return this.body.querySelectorAll(sel); };

const store = {};
const localStorage = {
  getItem: function (k) { return store[k] === undefined ? null : store[k]; },
  setItem: function (k, v) { store[k] = String(v); },
  removeItem: function (k) { delete store[k]; }
};

/* ------------------------------------------------------------- globals ----- */
const ORIGIN = "http://127.0.0.1:3080";
const realFetch = global.fetch;
/* A checked-in snapshot of the public war payload keeps the harness
   reproducible; refresh it with `node scripts/mksnapshot.mjs`. */
const snapCandidates = [
  path.join(ROOT, "tests", "fixtures", "payload.json"),
  path.join(ROOT, "tools", "out", "payload.json"),
];
const snapPath = snapCandidates.find((p) => fs.existsSync(p));
const SNAPSHOT = snapPath ? fs.readFileSync(snapPath, "utf8") : null;
const SNAP_DATA = SNAPSHOT ? JSON.parse(SNAPSHOT) : null;
if (SNAPSHOT) console.log("payload: snapshot (" + SNAPSHOT.length + " bytes)\n");

const sandbox = {
  console: console,
  document: document,
  localStorage: localStorage,
  navigator: { language: "zh-CN", languages: ["zh-CN"] },
  location: { href: ORIGIN + "/" },
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  setInterval: setInterval,
  clearInterval: clearInterval,
  Date: Date,
  Math: Math,
  JSON: JSON,
  isFinite: isFinite,
  fetch: function (url, init) {
    if (SNAPSHOT) {
      return Promise.resolve({ ok: true, status: 200, json: function () { return Promise.resolve(JSON.parse(SNAPSHOT)); } });
    }
    return realFetch(url.indexOf("http") === 0 ? url : ORIGIN + url, init);
  }
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;

/* --------------------------------------------------------------- load ------ */
const BUNDLE = process.env.HD2_BUNDLE === "1";
const BUNDLE_PATH = process.env.HD2_BUNDLE_PATH || path.join(ROOT, "lib", "client.js");
vm.createContext(sandbox);

let api = null;
if (BUNDLE) {
  let mod = null;
  sandbox.window.__ModuleLoader__ = { load: function (m) { mod = m; } };
  vm.runInContext(fs.readFileSync(BUNDLE_PATH, "utf8"), sandbox, { filename: "client.js" });
  const pre = [];
  const chk = function (c, l) { console.log((c ? "  PASS  " : "  FAIL  ") + l); if (!c) pre.push(l); };
  chk(!!mod, "bundle registered with __ModuleLoader__");
  chk(mod && mod.id === "dsh-plugin-helldivers", "bundle id is dsh-plugin-helldivers");
  const face = mod ? mod.factory() : null;
  chk(face && typeof face.apply === "function", "factory exposes apply()");
  face.apply();
  chk(!!document.head.querySelector('style[data-plugin="dsh-plugin-helldivers"]'), "stylesheet injected by apply()");
  chk(!!document.getElementById("hd2hud"), "apply() mounts the HUD");
  api = sandbox.window.__hd2debug;
  chk(api && typeof api.render === "function", "debug handle exposed");
  console.log("");
  if (pre.length) { console.log("FAILURES: " + pre.length); process.exit(1); }
} else {
  sandbox.__HD2_PLANET_MAP__ = JSON.parse(fs.readFileSync(path.join(ROOT, "planet-names.json"), "utf8"));
  sandbox.__HD2_GALAXY__ = JSON.parse(fs.readFileSync(path.join(ROOT, "galaxy-data.json"), "utf8"));
  const src = fs.readFileSync(path.join(ROOT, "helldivers-hud.js"), "utf8");
  vm.runInContext(src, sandbox, { filename: "helldivers-hud.js" });
  api = { render: sandbox.hd2Render, load: sandbox.hd2Load, mount: sandbox.hd2Mount };
  sandbox.hd2Mount();
}
const INT = BUNDLE ? {
  galaxyModel: sandbox.window.__hd2debug.model,
  zoomAt: sandbox.window.__hd2debug.zoomAt,
  hoverAt: sandbox.window.__hd2debug.hoverAt,
  selectPlanet: sandbox.window.__hd2debug.selectPlanet,
  selectSector: sandbox.window.__hd2debug.selectSector,
  clearSel: sandbox.window.__hd2debug.clearSel
} : {
  galaxyModel: sandbox.hd2GalaxyModel,
  zoomAt: sandbox.hd2ZoomAt,
  hoverAt: sandbox.hd2HoverAt,
  selectPlanet: sandbox.hd2SelectPlanet,
  selectSector: sandbox.hd2SelectSector,
  clearSel: sandbox.hd2ClearSel
};

/* ----------------------------------------------------------------- helpers */
function fire(target, type, extra) {
  const ev = Object.assign({
    type: type, target: target, clientX: 150, clientY: 100, deltaY: -100,
    button: 0, pointerId: 1, key: "",
    preventDefault: function () { this.defaultPrevented = true; },
    stopPropagation: function () { this.stopped = true; }
  }, extra || {});
  let n = target;
  while (n) {
    const hs = (n.handlers || {})[type] || [];
    for (const h of hs.slice()) h.call(n, ev);
    if (ev.stopped) break;
    n = n.parentNode;
  }
  return ev;
}

const fails = [];
const ok = function (cond, label) {
  console.log((cond ? "  PASS  " : "  FAIL  ") + label);
  if (!cond) fails.push(label);
};

(async function () {
  const root = document.getElementById("hd2hud");
  ok(!!root, "hud mounted as #hd2hud");

  /* wait for the live payload to land */
  const deadline = Date.now() + 15000;
  while (Date.now() < deadline && !root.querySelector(".hd2-body").querySelector(".hd2-mapon")) {
    await new Promise(function (r) { setTimeout(r, 200); });
  }

  const body = root.querySelector(".hd2-body");
  ok(body.textContent.length > 0, "panel body is not blank");

  /* --- the four headline numbers ------------------------------------------ */
  const stats = root.querySelectorAll(".hd2-stat");
  ok(stats.length === 4, "four war-wide numbers rendered (" + stats.length + ")");
  ok(/绝地潜兵活跃数|ACTIVE HELLDIVERS/.test(root.textContent), "active Helldivers label present");
  ok(!!root.querySelector(".hd2-stat-v"), "stat values present");

  /* --- canvas galaxy map --------------------------------------------------- */
  const canvas = root.querySelector(".hd2-mapon");
  ok(!!canvas && canvas.tagName === "CANVAS", "galaxy map is a canvas element");
  ok(!root.querySelector(".hd2-map-svg"), "no SVG star map left behind");
  const legend = root.querySelectorAll(".hd2-legend-item");
  ok(legend.length === 4, "faction legend lists four factions (" + legend.length + ")");

  /* --- model / geometry ---------------------------------------------------- */
  const G = INT.galaxyModel ? INT.galaxyModel(SNAP_DATA) : null;
  ok(!!G, "galaxy model builds");
  ok(G.pts.length === 273, "273 planets in the model");
  ok(G.cells.length === 273, "one Voronoi cell per planet (" + G.cells.length + ")");
  ok(Object.keys(G.sectorInfo).length >= 50, "sectors resolved (" + Object.keys(G.sectorInfo).length + ")");
  ok(G.sectorInfo.Nanos && G.sectorInfo.Nanos.owner === "Automaton", "split sector belongs to the enemy (Nanos → Automaton)");
  ok(G.key[110] && G.key[249], "Major Order targets are key worlds");
  ok(G.attacks.length > 0, "enemy attack vectors present (" + G.attacks.length + ")");
  ok(G.dss && G.dss.planetIndex !== null && G.dss.planetIndex !== undefined, "DSS planet resolved");
  ok(G.byIndex[110].res > 0, "resistance computed (" + G.byIndex[110].res + "%/h)");

  /* zoom keeps the point under the cursor fixed */
  if (INT.zoomAt) {
    const st = { k: 1, tx: 0, ty: 0 };
    const W = 340, H = 340;
    const R0 = Math.min(W, H) / 2 - 2;
    const at = function (x, y) { return [(x - W / 2 - st.tx) / (R0 * st.k), ((H / 2 + st.ty) - y) / (R0 * st.k)]; };
    const before = at(240, 130);
    INT.zoomAt(st, W, H, 240, 130, 2);
    const after = at(240, 130);
    ok(Math.abs(before[0] - after[0]) < 1e-9 && Math.abs(before[1] - after[1]) < 1e-9,
      "wheel zoom keeps the point under the cursor fixed (k=" + st.k + ")");
    ok(st.k === 2, "zoom factor applied");
  }

  /* the projection is north-up: west = Automaton, east = Terminids, south = Illuminate */
  if (INT.hoverAt) {
    const st0 = { k: 1, tx: 0, ty: 0 };
    const W = 340, H = 340, R0 = W / 2 - 2;
    const p110 = G.byIndex[110];
    const mx = W / 2 + p110.x * R0;
    const my = H / 2 - p110.y * R0;
    const hit = INT.hoverAt(G, st0, { clientWidth: W, clientHeight: H }, mx, my);
    ok(hit && hit.type === "planet" && hit.i === 110, "hit-test lands on the drawn planet (north-up projection)");
    const zoomed = { k: 2, tx: 12, ty: -8 };
    const mx2 = W / 2 + zoomed.tx + p110.x * R0 * zoomed.k;
    const my2 = H / 2 + zoomed.ty - p110.y * R0 * zoomed.k;
    const hit2 = INT.hoverAt(G, zoomed, { clientWidth: W, clientHeight: H }, mx2, my2);
    ok(hit2 && hit2.type === "planet" && hit2.i === 110, "hit-test follows zoom + pan");
    const hit3 = INT.hoverAt(G, st0, { clientWidth: W, clientHeight: H }, 1, 1);
    ok(!hit3 || hit3.type === "sector", "empty corners resolve to a sector or nothing");
  }
  {
    const avg = {};
    for (const p of G.pts) { (avg[p.owner] = avg[p.owner] || { x: 0, y: 0, n: 0 }); avg[p.owner].x += p.x; avg[p.owner].y += p.y; avg[p.owner].n++; }
    const a = {};
    for (const k in avg) a[k] = { x: avg[k].x / avg[k].n, y: avg[k].y / avg[k].n };
    ok(a.Automaton.x < 0 && a.Automaton.y > 0, "Automaton sits north-west (west front)");
    ok(a.Terminids.x > 0 && a.Terminids.y > 0, "Terminids sit north-east (east front)");
    ok(a.Illuminate.y < 0 && Math.abs(a.Illuminate.x) < 0.3, "Illuminate sit south (south front)");
    ok(Math.abs(a.Humans.x) < 0.1 && Math.abs(a.Humans.y) < 0.1, "Super Earth sits at the galactic core");
  }

  /* --- Major Order --------------------------------------------------------- */
  ok(!!root.querySelector(".hd2-order"), "Major Order card rendered");
  ok(root.querySelectorAll(".hd2-task").length >= 2, "order tasks listed");
  ok(/指令过期后，坚守|HOLD /.test(root.querySelector(".hd2-order").textContent), "hold-after-expiry task copy uses the game's wording");
  ok(!!root.querySelector(".hd2-countdown"), "countdown chip rendered");
  ok(!!root.querySelector(".hd2-reward"), "reward row rendered");

  /* --- DSS ---------------------------------------------------------------- */
  ok(!!root.querySelector(".hd2-dss-card"), "space station card rendered");
  const fx = root.querySelectorAll(".hd2-dss-fxchip");
  ok(fx.length === 7, "all 7 active effects listed (" + fx.length + ")");
  const fxText = Array.from(fx).map(function (n) { return n.textContent; }).join(" | ");
  ok(/军械强化/.test(fxText) && /外骨骼装甲储备/.test(fxText), "active effects are named: " + fxText.slice(0, 90));
  ok(root.querySelectorAll(".hd2-dss-act").length === 3, "three tactical actions explained");

  /* --- dossier: default → planet → sector --------------------------------- */
  const detail = root.querySelector(".hd2-detail");
  ok(!!detail && !!detail.querySelector(".hd2-detail-hint"), "detail pane starts with a hint");

  INT.selectPlanet(110);
  const detail2 = root.querySelector(".hd2-detail");
  ok(!!detail2.querySelector(".hd2-pc"), "selecting a planet opens the planet card");
  const pcText = detail2.textContent;
  ok(/贝克温III/.test(pcText), "planet card names the world");
  ok(/解放战役/.test(pcText), "planet card shows the campaign type");
  ok(/已解放/.test(pcText) && /59\./.test(pcText), "planet card shows liberation progress");
  ok(/抵抗强度/.test(pcText), "planet card shows resistance strength");
  ok(/星球效果/.test(pcText), "planet card lists planet effects");
  ok(!/未登记增益/.test(pcText), "unknown effect ids are not shown on the planet card");
  ok(!!detail2.querySelector(".hd2-linkbtn"), "planet card has a back-to-sector link");

  INT.selectSector("Nanos");
  const detail3 = root.querySelector(".hd2-detail");
  ok(!!detail3.querySelector(".hd2-sc"), "selecting a sector opens the sector card");
  const scText = detail3.textContent;
  ok(/纳诺斯分区/.test(scText), "sector card shows the localised sector name");
  ok(/机器人势力/.test(scText), "sector card shows the controlling faction");
  ok(detail3.querySelectorAll(".hd2-sc-row").length === 4, "sector card lists its 4 planets");

  INT.clearSel();
  ok(!!root.querySelector(".hd2-detail").querySelector(".hd2-detail-hint"), "clearing selection restores the hint");

  /* --- fronts -------------------------------------------------------------- */
  ok(root.querySelectorAll(".hd2-row").length > 0, "active fronts listed");

  console.log(fails.length ? "\nFAILURES: " + fails.length : "\nALL CHECKS PASSED");
  process.exit(fails.length ? 1 : 0);
})().catch(function (e) {
  console.error("harness error:", e);
  process.exit(2);
});
