/* ============================================================================
   HELLDIVERS 2 — 星系战争 HUD (client)
   ----------------------------------------------------------------------------
   Data path: the host half proxies the game's own API at /helldivers-war/data.
   The panel is laid out after the in-game Galactic War screen:
     · four war-wide numbers (active Helldivers / kills / deaths / rounds fired)
     · a canvas galaxy map: one Voronoi region per sector around its planets,
       filled and hatched in the controlling faction's colour, with supply
       lines, enemy attack vectors, the DSS and the Major Order targets
     · a contextual dossier: sector summary or planet card
     · Major Order and Democracy Space Station cards

   Static data bundled at build time:
     __HD2_PLANET_MAP__  { en: {index: name}, zh: {index: name} }
     __HD2_GALAXY__      { sectors, sectorByPlanet, effects }  (see galaxy-data.json)
   ========================================================================== */

const HD2_DATA_URL = "/helldivers-war/data";
const HD2_POLL_MS = 120000;
const HD2_FETCH_TIMEOUT_MS = 15000;
const HD2_MODE_KEY = "hd2hud.mode.v1";
const HD2_CACHE_KEY = "hd2hud.payload.v3";
const HD2_CACHE_MAX_AGE_MS = 86400000;

/** { en: {index: name}, zh: {index: name} }, bundled at build time. */
const HD2_PLANETS = __HD2_PLANET_MAP__;
/** { sectors: {name:{zh,en}}, sectorByPlanet: {index: name}, effects: {id:{en,zh,desc}} } */
const HD2_GALAXY = __HD2_GALAXY__;

function hd2DetectLang() {
  try {
    const nav = typeof navigator === "undefined" ? null : navigator;
    const raw = nav ? (nav.language || (nav.languages && nav.languages[0]) || "") : "";
    if (!raw) return "zh";
    return /^zh/i.test(raw) ? "zh" : "en";
  } catch (error) {
    return "zh";
  }
}

const HD2_LANG = hd2DetectLang();

/* ---- copy — mirrors the wording used by the game's own Chinese HUD --------- */
const HD2_TEXT = {
  zh: {
    title: "星系战争",
    refresh: "刷新战况",
    minimise: "收起为悬浮球",
    syncing: "同步中",
    establishing: "正在建立与超级地球指挥部的上行链路…",
    uplinkFailed: "上行链路失败",
    retrying: "重试中",
    expired: "已结束",
    rateLimited: "触发限流",
    uplinkTimeout: "上行超时",
    offline: "链路中断",
    unknown: "未知",
    cached: "缓存数据",
    linkOk: "数据正常",
    activeHelldivers: "绝地潜兵活跃数",
    enemiesDefeated: "击败敌人数",
    helldiverCasualties: "绝地潜兵阵亡数",
    roundsFired: "射击弹药数",
    mapInteract: "滚轮缩放 · 拖拽平移 · 点击星球或星区",
    sector: "分区",
    selectSector: "选择分区",
    mapZoomIn: "放大",
    mapZoomOut: "缩小",
    mapReset: "重置视图",
    mapExpand: "全屏星图",
    mapClose: "关闭星图",
    liberationCampaign: "解放战役",
    defenseProgress: "防御进度",
    seTerritory: "超级地球控制区",
    liberated: "已解放",
    resistance: "抵抗强度",
    resLow: "低",
    resMid: "中",
    resHigh: "高",
    activeHelldiversShort: "名绝地潜兵",
    garrison: "在役绝地潜兵",
    planetEffects: "星球效果",
    backToSector: "返回星区",
    detailHint: "点击星图上的星球或星区查看详情",
    enemyHeld: "这颗星球被列为敌占领地。绝地潜兵必须从残暴入侵者手中夺回控制权。",
    seHeld: "这颗星球由超级地球控制，是解放战役的后方。",
    noGarrison: "无驻军",
    majorOrder: "重要指令",
    reward: "奖励",
    warbondMedals: "战争债券奖章",
    holdAfterExpiry: "指令过期后，坚守",
    liberateTask: "解放 ",
    dss: "民主空间站",
    dssActive: "在役战术增益",
    dssRotate: "轮换倒计时",
    dssActions: "可调用战术行动",
    dssOneOnly: "同一时间只能激活一场战术行动。",
    dssUnknown: "未登记增益",
    jointOps: " 处联合作战",
    activeFronts: "活跃战线",
    fronts: " 条战线",
    defenseAlerts: "防御警报",
    helldivers: " 名绝地潜兵",
    sectorPlanets: " 颗星球",
    sectorHold: "控制 ",
    noSector: "该分区没有可显示的数据。"
  },
  en: {
    title: "GALACTIC WAR",
    refresh: "Refresh war data",
    minimise: "Minimise to station orb",
    syncing: "SYNCING",
    establishing: "Establishing uplink to Super Earth Command…",
    uplinkFailed: "Uplink failed",
    retrying: "Retrying",
    expired: "EXPIRED",
    rateLimited: "RATE LIMITED",
    uplinkTimeout: "UPLINK TIMEOUT",
    offline: "LINK OFFLINE",
    unknown: "UNKNOWN",
    cached: "CACHED",
    linkOk: "LINK OK",
    activeHelldivers: "ACTIVE HELLDIVERS",
    enemiesDefeated: "ENEMIES DEFEATED",
    helldiverCasualties: "HELLDIVER CASUALTIES",
    roundsFired: "ROUNDS FIRED",
    mapInteract: "Wheel to zoom · drag to pan · click a planet or sector",
    sector: "SECTOR",
    selectSector: "SELECT SECTOR",
    mapZoomIn: "Zoom in",
    mapZoomOut: "Zoom out",
    mapReset: "Reset view",
    mapExpand: "Full map",
    mapClose: "Close map",
    liberationCampaign: "LIBERATION CAMPAIGN",
    defenseProgress: "DEFENSE",
    seTerritory: "SUPER EARTH TERRITORY",
    liberated: "LIBERATED",
    resistance: "RESISTANCE",
    resLow: "LOW",
    resMid: "MED",
    resHigh: "HIGH",
    activeHelldiversShort: "HELLDIVERS",
    garrison: "HELLDIVERS ACTIVE",
    planetEffects: "PLANET EFFECTS",
    backToSector: "Back to sector",
    detailHint: "Click a planet or sector on the map",
    enemyHeld: "This planet is classified as enemy-held. Helldivers must reclaim control from the invaders.",
    seHeld: "Super Earth holds this world — a rear-echelon world of the liberation campaign.",
    noGarrison: "No garrison",
    majorOrder: "MAJOR ORDER",
    reward: "REWARD",
    warbondMedals: "WAR BOND MEDALS",
    holdAfterExpiry: "Hold ",
    liberateTask: "LIBERATE ",
    dss: "DEMOCRACY SPACE STATION",
    dssActive: "ACTIVE EFFECTS",
    dssRotate: "ROTATES IN",
    dssActions: "TACTICAL ACTIONS",
    dssOneOnly: "Only one tactical action can be active at a time.",
    dssUnknown: "Unlisted effect",
    jointOps: " JOINT OPS",
    activeFronts: "ACTIVE FRONTS",
    fronts: " FRONTS",
    defenseAlerts: "DEFENSE ALERTS",
    helldivers: " HELLDIVERS",
    sectorPlanets: " PLANETS",
    sectorHold: "CONTROL ",
    noSector: "No data for this sector."
  }
};

function hd2T(key) {
  const dict = HD2_TEXT[HD2_LANG] || HD2_TEXT.zh;
  return dict[key] !== undefined ? dict[key] : key;
}

/* Faction names use the game's own Chinese terms. On the galactic map Super
   Earth is blue (the colour of the planet itself) while gold stays the UI
   accent — exactly how the game separates brand colour from faction colour. */
const HD2_FACTIONS = {
  Terminids: { color: "#E8A33A", zh: "终结族", en: "TERMINID", icon: "faction-terminid" },
  Automaton: { color: "#E4483E", zh: "机器人", en: "AUTOMATON", icon: "faction-automaton" },
  Illuminate: { color: "#A47BE0", zh: "光能族", en: "ILLUMINATE", icon: "faction-illuminate" },
  Humans: { color: "#FFD84A", zh: "超级地球", en: "SUPER EARTH", icon: "faction-superearth" }
};

const HD2_RACE_KEY = { 1: "Humans", 2: "Terminids", 3: "Automaton", 4: "Illuminate" };

let hd2Timer = null;
let hd2InFlight = false;
let hd2Backoff = 1;
let hd2State = { data: null, error: null, at: 0, stale: false };

/* ------------------------------------------------------------------ helpers */

function hd2El(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

/* Icons that ship as full-colour art rather than a white mask. */
const HD2_COLOUR_ICONS = { emblem: 1, medal: 1, "dss-ship": 1, "dss-eagle": 1, "dss-bomb": 1, "dss-lock": 1, "dss-move": 1 };

/** A tinted icon: the game's white mask painted in the current text colour. */
function hd2Icon(name, cls) {
  if (name && HD2_COLOUR_ICONS[name]) return hd2Img(name, cls);
  return hd2El("span", "hd2-ico" + (name ? " hd2-ico-" + name : "") + (cls ? " " + cls : ""));
}

/** A full-colour icon: badges and DSS cards keep the art's own colours. */
function hd2Img(name, cls) {
  return hd2El("span", "hd2-img hd2-img-" + name + (cls ? " " + cls : ""));
}

function hd2Faction(name) {
  const f = HD2_FACTIONS[name];
  if (!f) return { color: "#82848A", label: hd2T("unknown"), icon: null };
  return { color: f.color, label: HD2_LANG === "zh" ? f.zh : f.en, icon: f.icon };
}

function hd2PlanetName(index) {
  if (index === null || index === undefined) return hd2T("unknown");
  const table = HD2_PLANETS[HD2_LANG] || {};
  if (table[index]) return table[index];
  if (HD2_PLANETS.en && HD2_PLANETS.en[index]) return HD2_PLANETS.en[index];
  return "PLANET #" + index;
}

function hd2Compact(n) {
  if (typeof n !== "number" || !isFinite(n)) return "—";
  const a = Math.abs(n);
  if (a >= 1e12) return (n / 1e12).toFixed(2) + "T";
  if (a >= 1e9) return (n / 1e9).toFixed(2) + "B";
  if (a >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (a >= 1e3) return (n / 1e3).toFixed(1) + "K";
  return String(Math.round(n));
}

function hd2Pct(v) {
  if (typeof v !== "number" || !isFinite(v)) return 0;
  return Math.max(0, Math.min(100, v));
}

/** Format a remaining duration as "2天05时" / "16时23分" (zh) or "2D 05H" (en). */
function hd2Countdown(ms) {
  if (typeof ms !== "number" || !isFinite(ms) || ms <= 0) return hd2T("expired");
  let s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400); s -= d * 86400;
  const h = Math.floor(s / 3600); s -= h * 3600;
  const m = Math.floor(s / 60);
  const p = function (x) { return String(x).padStart(2, "0"); };
  if (HD2_LANG === "zh") {
    if (d > 0) return d + "天" + p(h) + "时";
    if (h > 0) return h + "时" + p(m) + "分";
    return m + "分";
  }
  if (d > 0) return d + "D " + p(h) + "H";
  if (h > 0) return h + "H " + p(m) + "M";
  return m + "M";
}

function hd2Clock(ts) {
  const d = new Date(ts);
  const p = function (x) { return String(x).padStart(2, "0"); };
  return p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
}

/** Strip the game's inline <i=1>…</i> markup from a string. */
function hd2Clean(s) {
  return String(s === null || s === undefined ? "" : s).replace(/<\/?i(?:=[^>]*)?>/g, "").replace(/\s+/g, " ").trim();
}

function hd2Bar(pct, color) {
  const wrap = hd2El("div", "hd2-bar");
  const fill = document.createElement("i");
  fill.style.width = hd2Pct(pct).toFixed(1) + "%";
  fill.style.background = color;
  wrap.appendChild(fill);
  return wrap;
}

function hd2Section(title, right, icon) {
  const sec = hd2El("div", "hd2-sec");
  const label = hd2El("div", "hd2-label");
  const head = hd2El("span", "hd2-label-main");
  if (icon) head.appendChild(hd2Icon(icon, "hd2-sec-ico"));
  head.appendChild(hd2El("span", null, title));
  label.appendChild(head);
  if (right) label.appendChild(hd2El("span", null, right));
  sec.appendChild(label);
  return sec;
}

function hd2FactionTag(fac) {
  const tag = hd2El("span", "hd2-faction");
  tag.style.color = fac.color;
  tag.appendChild(hd2Icon(fac.icon, "hd2-fico-sm"));
  tag.appendChild(hd2El("span", null, fac.label));
  return tag;
}

/* ------------------------------------------------------------------ galaxy */

function hd2SectorOf(index) {
  return HD2_GALAXY.sectorByPlanet[index] || "TBD";
}

function hd2SectorName(key) {
  const s = (HD2_GALAXY.sectors || {})[key];
  if (!s) return key;
  return HD2_LANG === "zh" ? (s.zh || s.en || key) : (s.en || key);
}

function hd2SectorShort(key) {
  return hd2SectorName(key).replace(/\s*分区$/, "").replace(/\s+SECTOR$/i, "");
}

/** Clip a convex polygon to the half-plane of points closer to (ax,ay) than (bx,by). */
function hd2ClipHalf(poly, ax, ay, bx, by) {
  const mx = (ax + bx) / 2, my = (ay + by) / 2;
  const nx = bx - ax, ny = by - ay;
  if (Math.abs(nx) + Math.abs(ny) < 1e-9) return poly;
  const out = [];
  const side = function (p) { return (p[0] - mx) * nx + (p[1] - my) * ny; };
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    const dp = side(p), dq = side(q);
    if (dp <= 0) out.push(p);
    if ((dp <= 0) !== (dq <= 0)) {
      const t = dp / (dp - dq);
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  }
  return out;
}

/** One Voronoi region per planet (nearest ~26 neighbours bound the cell).
 *  Territory is therefore painted planet by planet — a frontline sector ends
 *  up split between two colours, exactly like the game's map. */
let hd2Cells = null;
let hd2SectorCentroids = null;
function hd2BuildCells(pts) {
  const n = pts.length;
  const centroids = {};
  const acc = {};
  for (const p of pts) {
    const name = hd2SectorOf(p.i);
    if (!acc[name]) acc[name] = { x: 0, y: 0, n: 0 };
    acc[name].x += p.x; acc[name].y += p.y; acc[name].n++;
  }
  for (const name in acc) centroids[name] = { cx: acc[name].x / acc[name].n, cy: acc[name].y / acc[name].n };
  hd2SectorCentroids = centroids;

  const R = 1.03, N = 72;
  const disc = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    disc.push([Math.cos(a) * R, Math.sin(a) * R]);
  }
  const cells = [];
  for (let i = 0; i < n; i++) {
    const s = pts[i];
    /* nearest neighbours first — only they can bound the cell */
    const order = [];
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const dx = pts[j].x - s.x, dy = pts[j].y - s.y;
      order.push([dx * dx + dy * dy, j]);
    }
    order.sort(function (a, b) { return a[0] - b[0]; });
    const lim = Math.min(order.length, 28);
    let poly = disc;
    for (let k = 0; k < lim && poly.length >= 3; k++) {
      const o = pts[order[k][1]];
      poly = hd2ClipHalf(poly, s.x, s.y, o.x, o.y);
    }
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    for (const q of poly) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
    cells.push({ i: s.i, poly: poly, bbox: [x0, y0, x1, y1] });
  }
  return cells;
}

function hd2PointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}

/** Dynamic galaxy model: static sector cells + live owner / activity data. */
function hd2GalaxyModel(data) {
  const pts = [];
  const byIndex = {};
  const list = Array.isArray(data.map) ? data.map : [];
  for (const p of list) {
    const owner = HD2_RACE_KEY[p[3]] || "Humans";
    const pt = {
      i: p[0], x: p[1], y: p[2], owner: owner,
      players: p[4] || 0,
      lib: typeof p[5] === "number" ? p[5] : -1,
      res: typeof p[6] === "number" ? p[6] : -1
    };
    pts.push(pt);
    byIndex[p[0]] = pt;
  }
  if (!hd2Cells || hd2Cells.length === 0) hd2Cells = hd2BuildCells(pts);
  const cells = hd2Cells;

  const sectorInfo = {};
  for (const p of pts) {
    const name = hd2SectorOf(p.i);
    if (!sectorInfo[name]) sectorInfo[name] = { name: name, counts: { Humans: 0, Terminids: 0, Automaton: 0, Illuminate: 0 }, players: 0, total: 0 };
    const si = sectorInfo[name];
    si.total++;
    si.counts[p.owner] = (si.counts[p.owner] || 0) + 1;
    si.players += p.players;
  }
  for (const name in sectorInfo) {
    const si = sectorInfo[name];
    let best = "Humans", bestN = -1;
    for (const k in si.counts) { if (si.counts[k] > bestN) { bestN = si.counts[k]; best = k; } }
    /* a sector split evenly is contested: it belongs to the enemy, not to us */
    if (best === "Humans" && bestN > 0) {
      for (const k in si.counts) {
        if (k !== "Humans" && si.counts[k] === bestN) { best = k; break; }
      }
    }
    si.owner = best;
  }

  const key = {};
  const order = data.order || {};
  const tasks = Array.isArray(order.tasks) ? order.tasks : [];
  for (const t of tasks) if (t && t.planetIndex !== null && t.planetIndex !== undefined) key[t.planetIndex] = 1;
  for (const d of (data.defenses || [])) key[d.index] = 1;
  for (const j of (data.joint || [])) key[j] = 1;
  if (data.dss && data.dss.planetIndex !== null && data.dss.planetIndex !== undefined) key[data.dss.planetIndex] = 1;
  for (let i = 0; i < Math.min(5, (data.fronts || []).length); i++) key[data.fronts[i].index] = 1;

  return {
    pts: pts, byIndex: byIndex, cells: cells, sectorInfo: sectorInfo, centroids: hd2SectorCentroids || {}, key: key,
    links: Array.isArray(data.links) ? data.links : [],
    attacks: Array.isArray(data.attacks) ? data.attacks : [],
    dss: data.dss || null,
    defenses: Array.isArray(data.defenses) ? data.defenses : [],
    order: order
  };
}

/* ------------------------------------------------------------- selection + state */

const hd2Sel = { planet: null, sector: null };

/* Territory tint on the map: Super Earth's own worlds stay near-black, so its
   colour only matters as a faint cold cast. */
const HD2_TERRITORY = {
  Humans: [79, 195, 247],
  Terminids: [232, 163, 58],
  Automaton: [228, 72, 62],
  Illuminate: [164, 123, 224]
};
/* Planet markers: the game's gold for Super Earth worlds, faction colours for
   the enemy-held ones. */
const HD2_DOT = {
  Humans: [255, 216, 74],
  Terminids: [232, 163, 58],
  Automaton: [228, 72, 62],
  Illuminate: [164, 123, 224]
};

function hd2RGBA(rgb, a) { return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + a + ")"; }

function hd2SelectPlanet(idx) {
  hd2Sel.planet = idx;
  hd2Sel.sector = hd2SectorOf(idx);
  hd2OnSelection();
}

function hd2SelectSector(name) {
  hd2Sel.sector = name;
  hd2Sel.planet = null;
  hd2OnSelection();
}

function hd2ClearSel() {
  hd2Sel.planet = null;
  hd2Sel.sector = null;
  hd2OnSelection();
}

/* --------------------------------------------------------------- canvas paint */

function hd2Star(i) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function hd2ClampPan(st, W, H) {
  const R0 = Math.min(W, H) / 2 - 2;
  const lim = R0 * st.k * 0.9;
  if (st.tx > lim) st.tx = lim; else if (st.tx < -lim) st.tx = -lim;
  if (st.ty > lim) st.ty = lim; else if (st.ty < -lim) st.ty = -lim;
}

/* Map coordinates are the game's own: +X = east, +Y = north. Screen Y runs the
   other way, so the vertical axis is flipped when projecting (west = Automaton,
   east = Terminids, south = Illuminate — as on the in-game galactic map). */
function hd2ZoomAt(st, W, H, mx, my, f) {
  const R0 = Math.min(W, H) / 2 - 2;
  const k2 = Math.max(1, Math.min(5, st.k * f));
  const ux = (mx - W / 2 - st.tx) / (R0 * st.k);
  const uy = ((H / 2 + st.ty) - my) / (R0 * st.k);
  st.k = k2;
  st.tx = mx - W / 2 - ux * R0 * k2;
  st.ty = my - H / 2 + uy * R0 * k2;
  hd2ClampPan(st, W, H);
}

function hd2PaintMap(canvas, G, st, sel) {
  if (!canvas || typeof canvas.getContext !== "function") return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.clientWidth || 0, H = canvas.clientHeight || 0;
  if (!W || !H) return;
  const dpr = Math.max(1, Math.min(3, (typeof devicePixelRatio === "number" ? devicePixelRatio : 1)));
  const pw = Math.round(W * dpr), ph = Math.round(H * dpr);
  if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  const R0 = Math.min(W, H) / 2 - 2;
  const k = st.k;
  const cx = W / 2 + st.tx, cy = H / 2 + st.ty;
  const S = R0 * k;
  const sx = function (x) { return cx + x * S; };
  /* north is up: the API's +Y points to the galactic north */
  const sy = function (y) { return cy - y * S; };

  /* deep space backdrop */
  const bg = ctx.createRadialGradient(W / 2, H / 2, 8, W / 2, H / 2, Math.max(W, H) * 0.62);
  bg.addColorStop(0, "#0A1420");
  bg.addColorStop(0.62, "#060B12");
  bg.addColorStop(1, "#03060A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 80; i++) {
    const x = hd2Star(i * 3 + 1) * W, y = hd2Star(i * 3 + 2) * H;
    const a = 0.10 + hd2Star(i * 3 + 3) * 0.32;
    ctx.fillStyle = "rgba(200,220,255," + a.toFixed(2) + ")";
    ctx.beginPath(); ctx.arc(x, y, 0.4 + hd2Star(i + 500) * 0.8, 0, Math.PI * 2); ctx.fill();
  }

  /* galaxy disc */
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, S * 1.035, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = "#050A12";
  ctx.fillRect(cx - S * 1.1, cy - S * 1.1, S * 2.2, S * 2.2);

  /* territory: one Voronoi cell per planet, filled in its owner's colour.
     Super Earth's own worlds stay near-black (as in the game) — only the
     contested, enemy-held ground lights up. */
  for (const c of G.cells) {
    const pt = G.byIndex[c.i];
    if (!pt || !c.poly || c.poly.length < 3) continue;
    const rgb = HD2_TERRITORY[pt.owner] || [140, 150, 165];
    const held = pt.owner === "Humans";
    const p = c.poly;
    ctx.beginPath();
    ctx.moveTo(sx(p[0][0]), sy(p[0][1]));
    for (let i = 1; i < p.length; i++) ctx.lineTo(sx(p[i][0]), sy(p[i][1]));
    ctx.closePath();
    ctx.fillStyle = hd2RGBA(rgb, held ? 0.028 : 0.2);
    ctx.fill();

    if (!held) {
      ctx.save();
      ctx.clip();
      const x0 = sx(c.bbox[0]), x1 = sx(c.bbox[2]), y0 = sy(c.bbox[1]), y1 = sy(c.bbox[3]);
      const step = Math.max(5, 11 * k);
      ctx.strokeStyle = hd2RGBA(rgb, 0.2);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let x = x0 - (y1 - y0); x < x1 + step; x += step) {
        ctx.moveTo(x, y1);
        ctx.lineTo(x + (y1 - y0), y0);
      }
      ctx.stroke();
      ctx.restore();
    }

    ctx.strokeStyle = hd2RGBA(rgb, held ? 0.075 : 0.42);
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  /* concentric survey rings (the game's galaxy is read as rings of sectors) */
  for (const rr of [0.26, 0.5, 0.74]) {
    ctx.beginPath(); ctx.arc(cx, cy, S * rr, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(170,200,230,0.07)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();

  /* outer rim */
  ctx.beginPath(); ctx.arc(cx, cy, S * 1.035, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(230,205,120,0.28)";
  ctx.lineWidth = 1;
  ctx.stroke();

  /* supply lines */
  for (const e of G.links) {
    const a = G.byIndex[e[0]], b = G.byIndex[e[1]];
    if (!a || !b) continue;
    const hot = a.players > 0 && b.players > 0;
    ctx.beginPath();
    ctx.moveTo(sx(a.x), sy(a.y)); ctx.lineTo(sx(b.x), sy(b.y));
    ctx.strokeStyle = hot ? "rgba(220,232,245,0.24)" : "rgba(200,215,235,0.085)";
    ctx.lineWidth = hot ? 1.1 : 0.8;
    ctx.stroke();
  }

  /* enemy attack vectors */
  if (G.attacks.length) {
    ctx.save();
    ctx.strokeStyle = "rgba(255,96,80,0.5)";
    ctx.fillStyle = "rgba(255,96,80,0.62)";
    ctx.lineWidth = 1.05;
    ctx.setLineDash([3.2, 3]);
    for (const a of G.attacks) {
      const s = G.byIndex[a[0]], t = G.byIndex[a[1]];
      if (!s || !t) continue;
      const x1 = sx(s.x), y1 = sy(s.y), x2 = sx(t.x), y2 = sy(t.y);
      const dx = x2 - x1, dy = y2 - y1;
      const len = Math.sqrt(dx * dx + dy * dy) || 1;
      const ux = dx / len, uy = dy / len;
      const tipX = x2 - ux * 6.5, tipY = y2 - uy * 6.5;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(tipX, tipY); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(tipX + ux * 1.5, tipY + uy * 1.5);
      ctx.lineTo(tipX - ux * 6 - uy * 3.4, tipY - uy * 6 + ux * 3.4);
      ctx.lineTo(tipX - ux * 6 + uy * 3.4, tipY - uy * 6 - ux * 3.4);
      ctx.closePath(); ctx.fill();
      ctx.setLineDash([3.2, 3]);
    }
    ctx.restore();
  }

  /* claim sets for markers */
  const moSet = {}, defSet = {};
  for (const t of ((G.order && G.order.tasks) || [])) if (t && t.planetIndex !== null && t.planetIndex !== undefined) moSet[t.planetIndex] = 1;
  for (const d of G.defenses) defSet[d.index] = 1;

  /* planets */
  const radiusOf = function (p) { return (2.2 + Math.min(3.2, Math.sqrt(p.players) / 26)) * Math.pow(k, 0.35); };
  for (const p of G.pts) {
    const X = sx(p.x), Y = sy(p.y);
    if (X < -14 || X > W + 14 || Y < -14 || Y > H + 14) continue;
    const rgb = HD2_DOT[p.owner] || [150, 160, 175];
    const r = radiusOf(p);
    if (p.players > 0) {
      const gl = ctx.createRadialGradient(X, Y, 0, X, Y, r * 3.4);
      gl.addColorStop(0, hd2RGBA(rgb, 0.5));
      gl.addColorStop(0.45, hd2RGBA(rgb, 0.2));
      gl.addColorStop(1, hd2RGBA(rgb, 0));
      ctx.fillStyle = gl;
      ctx.beginPath(); ctx.arc(X, Y, r * 3.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2);
    ctx.fillStyle = p.players > 0 ? hd2RGBA(rgb, 1) : hd2RGBA(rgb, 0.55);
    ctx.fill();
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = "rgba(3,6,11,0.95)";
    ctx.stroke();
    /* a bright core so the node reads as a world, not a coloured dot */
    if (r > 2.2) {
      ctx.beginPath(); ctx.arc(X, Y, r * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = p.players > 0 ? "rgba(255,255,255,0.72)" : "rgba(255,255,255,0.28)";
      ctx.fill();
    }
  }

  /* markers: MO targets, defences, joint ops, the station, hover + selection */
  for (const p of G.pts) {
    const X = sx(p.x), Y = sy(p.y);
    if (X < -16 || X > W + 16 || Y < -16 || Y > H + 16) continue;
    const r = radiusOf(p);
    if (moSet[p.i]) {
      ctx.beginPath(); ctx.arc(X, Y, r + 3.8, 0, Math.PI * 2);
      ctx.strokeStyle = "#FFE24A"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(X, Y, r + 6.6, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,226,74,0.28)"; ctx.lineWidth = 1; ctx.stroke();
    }
    if (defSet[p.i]) {
      ctx.beginPath(); ctx.arc(X, Y, r + 3.4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,110,90,0.95)"; ctx.lineWidth = 1.4; ctx.stroke();
    }
  }

  /* DSS: a gold diamond riding on the world it orbits */
  if (G.dss && G.dss.planetIndex !== null && G.dss.planetIndex !== undefined) {
    const dp = G.byIndex[G.dss.planetIndex];
    if (dp) {
      const X = sx(dp.x), Y = sy(dp.y);
      const d = 8.5 + Math.min(3, k);
      ctx.save();
      ctx.translate(X, Y);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = "#FFE24A";
      ctx.fillStyle = "rgba(255,226,74,0.18)";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.rect(-d / 2, -d / 2, d, d);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }

  /* hover + selection rings */
  const drawRing = function (idx, colour, radius, width, dash) {
    const p = G.byIndex[idx];
    if (!p) return;
    const X = sx(p.x), Y = sy(p.y);
    ctx.save();
    ctx.beginPath(); ctx.arc(X, Y, radiusOf(p) + radius, 0, Math.PI * 2);
    ctx.strokeStyle = colour; ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    ctx.stroke();
    ctx.restore();
  };
  if (st.hover && st.hover.type === "planet") drawRing(st.hover.i, "rgba(255,255,255,0.55)", 4.5, 1.2);
  if (sel && sel.planet !== null && sel.planet !== undefined) drawRing(sel.planet, "#FFFFFF", 5.2, 1.8);

  /* hovered / selected sector outline */
  const outlineSector = function (name, colour, width) {
    ctx.save();
    ctx.strokeStyle = colour; ctx.lineWidth = width;
    for (const c of G.cells) {
      const pt = G.byIndex[c.i];
      if (!pt || hd2SectorOf(c.i) !== name) continue;
      const p = c.poly;
      if (!p || p.length < 3) continue;
      ctx.beginPath();
      ctx.moveTo(sx(p[0][0]), sy(p[0][1]));
      for (let i = 1; i < p.length; i++) ctx.lineTo(sx(p[i][0]), sy(p[i][1]));
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  };
  if (st.hover && st.hover.type === "sector") outlineSector(st.hover.name, "rgba(255,255,255,0.5)", 1.3);
  if (sel && sel.sector && !sel.planet) outlineSector(sel.sector, "rgba(255,226,74,0.8)", 1.5);

  /* ---- labels ---- */
  const placed = [];
  const FONT = '600 10px "Rajdhani", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif';
  const SFONT = '600 8.5px "Rajdhani", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif';

  /* sector names: shown once zoomed in, or when that sector is active */
  const showSectorNames = k >= 1.35;
  for (const sname in G.sectorInfo) {
    const info = G.sectorInfo[sname];
    const cen = G.centroids[sname];
    if (!info || !cen) continue;
    const active = (st.hover && st.hover.type === "sector" && st.hover.name === sname) ||
      (sel && sel.sector === sname) || showSectorNames;
    if (!active) continue;
    const X = sx(cen.cx), Y = sy(cen.cy);
    if (X < 8 || X > W - 8 || Y < 8 || Y > H - 8) continue;
    const name = hd2SectorShort(sname);
    ctx.font = SFONT;
    const w = ctx.measureText(name).width;
    placed.push({ x: X - w / 2 - 3, y: Y - 8, w: w + 6, h: 14 });
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineWidth = 3; ctx.strokeStyle = "rgba(3,6,11,0.85)";
    ctx.strokeText(name, X, Y);
    const hovered = st.hover && st.hover.type === "sector" && st.hover.name === sname;
    ctx.fillStyle = hovered ? "#FFFFFF" : "rgba(210,225,240,0.42)";
    ctx.fillText(name, X, Y);
  }

  /* planet names by zoom tier */
  const tier = k >= 2.6 ? 2 : (k >= 1.55 ? 1 : 0);
  const cand = [];
  for (const p of G.pts) {
    const hot = (sel && sel.planet === p.i) || (st.hover && st.hover.type === "planet" && st.hover.i === p.i);
    const key = !!G.key[p.i];
    if (!hot && !key) {
      if (tier === 0) continue;
      if (tier === 1 && p.players <= 0) continue;
    }
    cand.push({ p: p, hot: hot, key: key });
  }
  cand.sort(function (a, b) {
    const pa = a.hot ? 0 : (a.key ? 1 : (a.p.players > 0 ? 2 : 3));
    const pb = b.hot ? 0 : (b.key ? 1 : (b.p.players > 0 ? 2 : 3));
    return pa - pb || b.p.players - a.p.players;
  });
  ctx.font = FONT;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  for (const c of cand) {
    const p = c.p;
    const X = sx(p.x), Y = sy(p.y);
    if (X < 20 || X > W - 20 || Y < 16 || Y > H - 10) continue;
    const txt = hd2PlanetName(p.i);
    const w = ctx.measureText(txt).width;
    const r = radiusOf(p);
    const ty = Y - r - 6;
    const box = { x: X - w / 2 - 2, y: ty - 11, w: w + 4, h: 13 };
    let clash = false;
    for (let i = 0; i < placed.length; i++) {
      const q = placed[i];
      if (box.x < q.x + q.w && box.x + box.w > q.x && box.y < q.y + q.h && box.y + box.h > q.y) { clash = true; break; }
    }
    if (clash && !c.hot) continue;
    placed.push(box);
    const rgb = HD2_DOT[p.owner] || [200, 210, 225];
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = "rgba(3,6,11,0.94)";
    ctx.strokeText(txt, X, ty);
    ctx.fillStyle = c.hot ? "#FFFFFF" : (c.key ? "rgba(255,255,255,0.92)" : hd2RGBA(rgb, 0.86));
    ctx.fillText(txt, X, ty);
  }
}

/* ------------------------------------------------------- map surface (DOM) */

/* Registry so selection / data changes can repaint every live map. */
const hd2Maps = [];
const hd2DetailHosts = [];

function hd2HoverAt(G, st, canvas, mx, my) {
  const W = canvas.clientWidth || 1, H = canvas.clientHeight || 1;
  const R0 = Math.min(W, H) / 2 - 2;
  const ux = (mx - W / 2 - st.tx) / (R0 * st.k);
  const uy = ((H / 2 + st.ty) - my) / (R0 * st.k);
  let best = null, bestD = 1e9;
  for (const p of G.pts) {
    const dx = p.x - ux, dy = p.y - uy;
    const d = Math.sqrt(dx * dx + dy * dy) * R0 * st.k;
    const rad = (2.2 + Math.min(3.2, Math.sqrt(p.players) / 26)) * Math.pow(st.k, 0.35) + 4.5;
    if (d <= Math.max(9, rad) && d < bestD) { bestD = d; best = p; }
  }
  if (best) return { type: "planet", i: best.i, pt: best };
  /* not on a planet: report the sector of the nearest world under the cursor */
  let near = null, nearD = 1e9;
  for (const p of G.pts) {
    const dx = p.x - ux, dy = p.y - uy;
    const d = dx * dx + dy * dy;
    if (d < nearD) { nearD = d; near = p; }
  }
  if (near && nearD < 0.06) return { type: "sector", name: hd2SectorOf(near.i) };
  return null;
}

function hd2MapSurface(data, opts) {
  const o = opts || {};
  const wrap = hd2El("div", "hd2-mapstage" + (o.big ? " hd2-mapstage-big" : ""));
  const canvas = document.createElement("canvas");
  canvas.className = "hd2-mapon";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", hd2T("title"));
  wrap.appendChild(canvas);
  const tip = hd2El("div", "hd2-maptip");
  wrap.appendChild(tip);

  const G = hd2GalaxyModel(data);
  const st = o.view || { k: 1, tx: 0, ty: 0, hover: null };
  if (o.big) { st.k = 1; st.tx = 0; st.ty = 0; st.hover = null; }

  const paint = function () { hd2PaintMap(canvas, G, st, hd2Sel); };

  /* --- controls --- */
  const mk = function (label, title, fn, extra) {
    const b = hd2El("button", "hd2-map-btn" + (extra ? " " + extra : ""));
    b.type = "button";
    b.textContent = label;
    b.title = title;
    b.setAttribute("aria-label", title);
    b.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopPropagation(); fn(); });
    return b;
  };
  const dims = function () { return { W: canvas.clientWidth || 320, H: canvas.clientHeight || 320 }; };
  const ctrl = hd2El("div", "hd2-map-ctrl");
  ctrl.appendChild(mk("+", hd2T("mapZoomIn"), function () { const d = dims(); hd2ZoomAt(st, d.W, d.H, d.W / 2, d.H / 2, 1.45); paint(); }));
  ctrl.appendChild(mk("−", hd2T("mapZoomOut"), function () { const d = dims(); hd2ZoomAt(st, d.W, d.H, d.W / 2, d.H / 2, 1 / 1.45); paint(); }));
  ctrl.appendChild(mk("⟲", hd2T("mapReset"), function () { st.k = 1; st.tx = 0; st.ty = 0; paint(); }));
  if (typeof o.onExpand === "function") ctrl.appendChild(mk("⤢", hd2T("mapExpand"), o.onExpand, "hd2-map-expand"));
  wrap.appendChild(ctrl);

  /* --- hover tooltip --- */
  const showTip = function (h, mx, my) {
    tip.textContent = "";
    if (!h) { tip.style.display = "none"; return; }
    if (h.type === "planet") {
      const p = h.pt, fac = hd2Faction(p.owner);
      tip.appendChild(hd2El("div", "hd2-tip-k", fac.label + " · " + hd2SectorName(hd2SectorOf(p.i))));
      tip.appendChild(hd2El("div", "hd2-tip-v", hd2PlanetName(p.i)));
      const s = p.players > 0 ? p.players.toLocaleString() + hd2T("helldivers") : hd2T("noGarrison");
      tip.appendChild(hd2El("div", "hd2-tip-s", s));
      if (p.lib >= 0) tip.appendChild(hd2El("div", "hd2-tip-s", hd2T("liberated") + " " + p.lib.toFixed(2) + "%"));
    } else {
      const info = G.sectorInfo[h.name];
      tip.appendChild(hd2El("div", "hd2-tip-k", hd2T("sector")));
      tip.appendChild(hd2El("div", "hd2-tip-v", hd2SectorName(h.name)));
      if (info) {
        tip.appendChild(hd2El("div", "hd2-tip-s", hd2Faction(info.owner).label + " · " + info.total + hd2T("sectorPlanets")));
        tip.appendChild(hd2El("div", "hd2-tip-s", hd2T("selectSector")));
      }
    }
    tip.style.display = "block";
    const tw = tip.offsetWidth || 130, th = tip.offsetHeight || 48;
    const ww = wrap.clientWidth || 320, wh = wrap.clientHeight || 320;
    let tx = mx + 14, ty = my + 14;
    if (tx + tw > ww - 4) tx = mx - tw - 12;
    if (ty + th > wh - 4) ty = my - th - 12;
    tip.style.left = Math.max(2, tx) + "px";
    tip.style.top = Math.max(2, ty) + "px";
  };

  /* --- pointer interaction --- */
  const local = function (ev) {
    const r = canvas.getBoundingClientRect();
    return { mx: ev.clientX - r.left, my: ev.clientY - r.top };
  };
  let drag = null;

  const onDown = function (ev) {
    if (typeof ev.button === "number" && ev.button !== 0) return;
    if (ev.preventDefault) ev.preventDefault();
    const q = local(ev);
    drag = { px: ev.clientX, py: ev.clientY, tx: st.tx, ty: st.ty, moved: false };
    if (canvas.setPointerCapture) { try { canvas.setPointerCapture(ev.pointerId); } catch (e) {} }
    canvas.classList.add("hd2-grabbing");
  };
  const onMove = function (ev) {
    if (drag) {
      const dx = ev.clientX - drag.px, dy = ev.clientY - drag.py;
      if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
      st.tx = drag.tx + dx;
      st.ty = drag.ty + dy;
      hd2ClampPan(st, canvas.clientWidth || 320, canvas.clientHeight || 320);
      tip.style.display = "none";
      paint();
      return;
    }
    const q = local(ev);
    const h = hd2HoverAt(G, st, canvas, q.mx, q.my);
    const prev = st.hover;
    const same = (!h && !prev) || (h && prev && h.type === prev.type && (h.type === "planet" ? h.i === prev.i : h.name === prev.name));
    st.hover = h;
    showTip(h, q.mx, q.my);
    if (!same) paint();
  };
  const onUp = function (ev) {
    const wasDrag = drag;
    drag = null;
    canvas.classList.remove("hd2-grabbing");
    if (wasDrag && !wasDrag.moved) {
      const q = local(ev);
      const h = hd2HoverAt(G, st, canvas, q.mx, q.my);
      if (h && h.type === "planet") hd2SelectPlanet(h.i);
      else if (h && h.type === "sector") hd2SelectSector(h.name);
      else hd2ClearSel();
    }
  };
  const onLeave = function () {
    if (drag) return;
    if (st.hover) { st.hover = null; tip.style.display = "none"; paint(); }
  };
  const onWheel = function (ev) {
    ev.preventDefault();
    const q = local(ev);
    const W = canvas.clientWidth || 320, H = canvas.clientHeight || 320;
    hd2ZoomAt(st, W, H, q.mx, q.my, ev.deltaY < 0 ? 1.18 : 1 / 1.18);
    paint();
  };
  const onDbl = function (ev) {
    ev.preventDefault();
    const q = local(ev);
    const W = canvas.clientWidth || 320, H = canvas.clientHeight || 320;
    hd2ZoomAt(st, W, H, q.mx, q.my, 1.7);
    paint();
  };

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("dblclick", onDbl);

  if (typeof requestAnimationFrame === "function") requestAnimationFrame(paint);
  if (typeof ResizeObserver !== "undefined") {
    try { new ResizeObserver(function () { paint(); }).observe(canvas); } catch (e) { /* ignore */ }
  }

  return { wrap: wrap, paint: paint, canvas: canvas, state: st };
}

/* -------------------------------------------------------- planet / sector card */

function hd2Resistance(res) {
  if (typeof res !== "number" || !isFinite(res) || res < 0) return null;
  const key = res < 1 ? "resLow" : (res < 2.5 ? "resMid" : "resHigh");
  return { label: hd2T(key), value: res };
}

function hd2PlanetCard(data, idx) {
  const G = hd2GalaxyModel(data);
  const p = G.byIndex[idx];
  const card = hd2El("div", "hd2-pc");
  if (!p) return card;
  const fac = hd2Faction(p.owner);
  const secKey = hd2SectorOf(idx);
  const rgb = HD2_DOT[p.owner] || [150, 160, 175];

  const top = hd2El("div", "hd2-pc-top");
  const facEl = hd2El("span", "hd2-pc-fac");
  facEl.appendChild(hd2Icon(fac.icon, "hd2-fico"));
  facEl.appendChild(hd2El("span", null, fac.label));
  facEl.style.color = fac.color;
  top.appendChild(facEl);
  top.appendChild(hd2El("span", "hd2-pc-sec", hd2SectorName(secKey)));
  card.appendChild(top);

  card.appendChild(hd2El("div", "hd2-pc-name", hd2PlanetName(idx)));
  card.appendChild(hd2El("div", "hd2-pc-kind", p.owner === "Humans" ? hd2T("seTerritory") : hd2T("liberationCampaign")));
  card.appendChild(hd2El("div", "hd2-pc-desc", p.owner === "Humans" ? hd2T("seHeld") : hd2T("enemyHeld")));

  const metrics = hd2El("div", "hd2-pc-metrics");
  if (p.lib >= 0) {
    const m = hd2El("div", "hd2-pc-metric");
    m.appendChild(hd2El("span", "hd2-pc-k", hd2T("liberated")));
    m.appendChild(hd2El("b", "hd2-pc-v", p.lib.toFixed(2) + "%"));
    metrics.appendChild(m);
  }
  const rr = hd2Resistance(p.res);
  if (rr) {
    const m = hd2El("div", "hd2-pc-metric");
    m.appendChild(hd2El("span", "hd2-pc-k", hd2T("resistance")));
    m.appendChild(hd2El("b", "hd2-pc-v", rr.label + " (" + rr.value.toFixed(2) + "%)"));
    metrics.appendChild(m);
  }
  const pm = hd2El("div", "hd2-pc-metric");
  pm.appendChild(hd2El("span", "hd2-pc-k", hd2T("garrison")));
  pm.appendChild(hd2El("b", "hd2-pc-v", p.players > 0 ? p.players.toLocaleString() : "0"));
  metrics.appendChild(pm);
  card.appendChild(metrics);

  if (p.lib >= 0) {
    const bar = hd2Bar(p.lib, hd2RGBA(rgb, 1));
    bar.className += " hd2-pc-bar";
    card.appendChild(bar);
  }

  /* planet effects (the game's modifiers) */
  const fxIds = (data.effectsByPlanet && data.effectsByPlanet[idx]) || [];
  if (fxIds.length) {
    const seen = {};
    const rows = [];
    for (const fid of fxIds) {
      const e = HD2_GALAXY.effects && HD2_GALAXY.effects[String(fid)];
      if (!e) continue;                       /* unknown ids are not worth a row */
      const base = String(e.en || "").replace(/\s*\(Enemies\)\s*$/i, "").toLowerCase();
      if (seen[base]) continue;               /* enemy/normal twins carry the same text */
      seen[base] = 1;
      rows.push(e);
    }
    if (rows.length) {
      card.appendChild(hd2El("div", "hd2-pc-sub", hd2T("planetEffects")));
      const list = hd2El("div", "hd2-pc-fx");
      for (const e of rows) {
        const name = (HD2_LANG === "zh" && e.zh) ? e.zh : e.en;
        const desc = hd2Clean((HD2_LANG === "zh" && e.zhDesc) ? e.zhDesc : (e.desc || ""));
        const row = hd2El("div", "hd2-fx");
        row.appendChild(hd2El("div", "hd2-fx-name", name));
        if (desc) row.appendChild(hd2El("div", "hd2-fx-desc", desc));
        list.appendChild(row);
      }
      card.appendChild(list);
    }
  }

  const back = hd2El("button", "hd2-linkbtn", "‹ " + hd2T("backToSector"));
  back.type = "button";
  back.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopPropagation(); hd2SelectSector(secKey); });
  card.appendChild(back);
  return card;
}

function hd2SectorCard(data, name) {
  const G = hd2GalaxyModel(data);
  const info = G.sectorInfo[name];
  const card = hd2El("div", "hd2-sc");
  if (!info) { card.appendChild(hd2El("div", "hd2-sc-empty", hd2T("noSector"))); return card; }
  const fac = hd2Faction(info.owner);

  const head = hd2El("div", "hd2-sc-head");
  const glyph = hd2Icon(fac.icon, "hd2-sc-glyph");
  glyph.style.color = fac.color;
  head.appendChild(glyph);
  const names = hd2El("div", "hd2-sc-names");
  names.appendChild(hd2El("div", "hd2-sc-name", hd2SectorName(name)));
  names.appendChild(hd2El("div", "hd2-sc-fac", fac.label + (HD2_LANG === "zh" ? "势力" : " CONTROL"))).style.color = fac.color;
  head.appendChild(names);
  const stat = hd2El("div", "hd2-sc-stat");
  stat.appendChild(hd2El("b", null, info.players.toLocaleString()));
  stat.appendChild(hd2El("span", null, HD2_LANG === "zh" ? "活跃潜兵" : "HELLDIVERS"));
  head.appendChild(stat);
  card.appendChild(head);

  card.appendChild(hd2El("div", "hd2-sc-sum",
    info.total + hd2T("sectorPlanets") + " · " + hd2T("sectorHold") + info.counts[info.owner] + "/" + info.total));

  const list = hd2El("div", "hd2-sc-list");
  const rows = [];
  for (const p of G.pts) {
    if (hd2SectorOf(p.i) === name) rows.push(p);
  }
  rows.sort(function (a, b) { return b.players - a.players; });
  for (const p of rows) {
    const rgb = HD2_DOT[p.owner] || [150, 160, 175];
    const row = hd2El("div", "hd2-sc-row");
    row.setAttribute("role", "button");
    row.tabIndex = 0;
    const dot = hd2El("span", "hd2-sc-dot");
    dot.style.background = hd2RGBA(rgb, 1);
    row.appendChild(dot);
    row.appendChild(hd2El("span", "hd2-sc-pname", hd2PlanetName(p.i)));
    row.appendChild(hd2El("span", "hd2-sc-pplayers", p.players > 0 ? p.players.toLocaleString() : "—"));
    if (p.lib >= 0) row.appendChild(hd2El("span", "hd2-sc-ppct", p.lib.toFixed(1) + "%"));
    else row.appendChild(hd2El("span", "hd2-sc-ppct hd2-sc-ppct-own", hd2Faction(p.owner).label));
    const track = hd2El("div", "hd2-sc-track");
    const fill = hd2El("i", "hd2-sc-fill");
    fill.style.width = Math.max(0, Math.min(100, p.lib >= 0 ? p.lib : 100)) + "%";
    fill.style.background = hd2RGBA(rgb, 1);
    track.appendChild(fill);
    row.appendChild(track);
    row.addEventListener("click", function (ev) { ev.stopPropagation(); hd2SelectPlanet(p.i); });
    row.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); hd2SelectPlanet(p.i); } });
    list.appendChild(row);
  }
  card.appendChild(list);
  return card;
}

function hd2RenderDetail(host, data) {
  if (!host) return;
  host.textContent = "";
  if (!data) return;
  if (hd2Sel.planet !== null && hd2Sel.planet !== undefined) {
    host.appendChild(hd2PlanetCard(data, hd2Sel.planet));
    return;
  }
  if (hd2Sel.sector) {
    host.appendChild(hd2SectorCard(data, hd2Sel.sector));
    return;
  }
  host.appendChild(hd2El("div", "hd2-detail-hint", hd2T("detailHint")));
}

/* ------------------------------------------------------------------- cards */

function hd2StatBlock(stats) {
  const wrap = hd2El("div", "hd2-stats");
  const items = [
    ["activeHelldivers", typeof stats.playerCount === "number" ? stats.playerCount.toLocaleString() : "—"],
    ["enemiesDefeated", typeof stats.kills === "number" ? stats.kills.toLocaleString() : "—"],
    ["helldiverCasualties", typeof stats.deaths === "number" ? stats.deaths.toLocaleString() : "—"],
    ["roundsFired", typeof stats.bulletsFired === "number" ? stats.bulletsFired.toLocaleString() : "—"]
  ];
  for (const it of items) {
    const b = hd2El("div", "hd2-stat");
    b.appendChild(hd2El("div", "hd2-stat-k", hd2T(it[0])));
    b.appendChild(hd2El("div", "hd2-stat-v", it[1]));
    wrap.appendChild(b);
  }
  return wrap;
}

function hd2Legend(data) {
  const counts = data.factions;
  if (!counts) return null;
  const order = ["Humans", "Terminids", "Automaton", "Illuminate"];
  const wrap = hd2El("div", "hd2-legend");
  let total = 0;
  for (const k of order) total += counts[k] || 0;
  if (total <= 0) return null;
  const bar = hd2El("div", "hd2-facbar-track");
  for (const k of order) {
    const n = counts[k] || 0;
    if (n <= 0) continue;
    const f = HD2_FACTIONS[k] || {};
    const seg = hd2El("span", "hd2-facbar-seg");
    seg.style.width = (100 * n / total).toFixed(2) + "%";
    seg.style.background = f.color || "#55575E";
    seg.title = (HD2_LANG === "zh" ? f.zh : f.en) + " " + n;
    bar.appendChild(seg);
  }
  wrap.appendChild(bar);
  const row = hd2El("div", "hd2-legend-items");
  for (const k of order) {
    const n = counts[k] || 0;
    if (n <= 0) continue;
    const f = HD2_FACTIONS[k] || {};
    const item = hd2El("span", "hd2-legend-item");
    const glyph = hd2Icon(f.icon, "hd2-fico");
    glyph.style.color = f.color || "#888";
    item.appendChild(glyph);
    item.appendChild(hd2El("span", "hd2-legend-name", HD2_LANG === "zh" ? f.zh : f.en));
    item.appendChild(hd2El("b", null, String(n)));
    row.appendChild(item);
  }
  wrap.appendChild(row);
  return wrap;
}

function hd2OrderCard(order) {
  const card = hd2El("div", "hd2-order");
  const head = hd2El("div", "hd2-order-head");
  head.appendChild(hd2Icon("mo", "hd2-order-ico"));
  head.appendChild(hd2El("span", "hd2-order-title", hd2T("majorOrder")));
  head.appendChild(hd2El("span", "hd2-countdown", hd2Countdown(order.remainingMs)));
  card.appendChild(head);

  if (order.brief) card.appendChild(hd2El("div", "hd2-order-brief", hd2Clean(order.brief)));

  const tasks = Array.isArray(order.tasks) ? order.tasks : [];
  const progress = Array.isArray(order.progress) ? order.progress : [];
  for (let i = 0; i < tasks.length; i++) {
    const t = tasks[i] || {};
    const need = t.need || 1;
    const cur = typeof progress[i] === "number" ? progress[i] : 0;
    const done = cur >= need;
    const row = hd2El("div", "hd2-task");
    const box = hd2El("span", "hd2-check" + (done ? " hd2-check-on" : ""));
    box.appendChild(hd2El("span", "hd2-check-mark", "✓"));
    row.appendChild(box);
    let text;
    if (t.type === 13) text = hd2T("holdAfterExpiry") + hd2PlanetName(t.planetIndex);
    else text = (done ? "" : hd2T("liberateTask")) + hd2PlanetName(t.planetIndex);
    row.appendChild(hd2El("span", "hd2-task-text", text));
    if (need > 1) row.appendChild(hd2El("span", "hd2-task-prog", Math.min(cur, need) + "/" + need));
    card.appendChild(row);
  }

  if (typeof order.reward === "number") {
    const rw = hd2El("div", "hd2-reward");
    rw.appendChild(hd2Img("medal", "hd2-reward-ico"));
    rw.appendChild(hd2El("span", "hd2-reward-k", hd2T("reward")));
    rw.appendChild(hd2El("b", "hd2-reward-v", String(order.reward)));
    rw.appendChild(hd2El("span", "hd2-reward-u", hd2T("warbondMedals")));
    card.appendChild(rw);
  }
  return card;
}

/* The station's three tactical actions, using the wording the game itself ships
   for them (localization/strings_ui, Simplified Chinese and US English). */
const HD2_DSS_ACTIONS = [
  {
    icon: "dss-bomb",
    name: { zh: "行星轰炸", en: "PLANETARY BOMBARDMENT" },
    desc: {
      zh: "77 门宪法级加农炮不间断进行轨道轰炸，为整个星球提供炮火支援，加速解放进程。",
      en: "77 Constitution-class cannons fire nonstop orbital bombardments, giving planetwide artillery support."
    }
  },
  {
    icon: "dss-eagle",
    name: { zh: "鹰击风暴", en: "EAGLE STORM" },
    desc: {
      zh: "飞鹰战机以 24 小时轮换编队升空，为星球上所有潜兵行动提供近距离空中支援。",
      en: "A 24-hour rotating fleet of Eagle Fighters gives all Helldiver operations close air support."
    }
  },
  {
    icon: "dss-lock",
    name: { zh: "防御封锁", en: "DEFENSIVE LOCKDOWN" },
    desc: {
      zh: "启动零重力反舰导弹系统，锁定所有试图脱离大气层的敌方大型舰船。",
      en: "Activates the Zero-G Anti-Ship Missile System against enemy craft leaving the atmosphere."
    }
  }
];

function hd2LangPair(pair) {
  if (!pair) return "";
  return HD2_LANG === "zh" ? (pair.zh || pair.en || "") : (pair.en || pair.zh || "");
}

/** Resolve one galactic effect id from the bundled table. */
function hd2EffectName(id) {
  const e = HD2_GALAXY.effects && HD2_GALAXY.effects[String(id)];
  if (!e) return null;
  return { name: (HD2_LANG === "zh" && e.zh) ? e.zh : e.en, desc: hd2Clean(e.desc || "") };
}

function hd2DssSection(data) {
  const dss = data.dss;
  const joint = Array.isArray(data.joint) ? data.joint : [];
  const sec = hd2Section(hd2T("dss"), joint.length > 0 ? (joint.length + hd2T("jointOps")) : "", "star");

  if (dss) {
    const card = hd2El("div", "hd2-dss-card");
    card.appendChild(hd2Img("dss-ship", "hd2-dss-ship"));
    const info = hd2El("div", "hd2-dss-body");
    info.appendChild(hd2El("div", "hd2-dss-where", hd2PlanetName(dss.planetIndex)));
    const here = data.map ? data.map.find(function (p) { return p[0] === dss.planetIndex; }) : null;
    if (here) {
      const meta = hd2El("div", "hd2-dss-meta");
      meta.appendChild(hd2FactionTag(hd2Faction(HD2_RACE_KEY[here[3]])));
      meta.appendChild(hd2El("span", "hd2-dss-troops", (here[4] || 0).toLocaleString() + hd2T("helldivers")));
      info.appendChild(meta);
    }
    card.appendChild(info);
    sec.appendChild(card);

    const rot = hd2El("div", "hd2-dss-rotline");
    rot.appendChild(hd2El("span", "hd2-dss-rot-k", hd2T("dssRotate")));
    rot.appendChild(hd2El("span", "hd2-dss-rot-v", typeof dss.endMs === "number" && dss.endMs > 0 ? hd2Countdown(dss.endMs) : hd2T("expired")));
    sec.appendChild(rot);

    /* what is actually running right now */
    const ids = Array.isArray(dss.ids) ? dss.ids : [];
    const fx = hd2El("div", "hd2-dss-fxwrap");
    const fxHead = hd2El("div", "hd2-dss-fxk");
    fxHead.appendChild(hd2El("span", null, hd2T("dssActive")));
    fxHead.appendChild(hd2El("b", null, String(typeof dss.effects === "number" ? dss.effects : ids.length) + (HD2_LANG === "zh" ? " 项" : "")));
    fx.appendChild(fxHead);
    if (ids.length) {
      const list = hd2El("div", "hd2-dss-fx");
      for (const id of ids) {
        const e = hd2EffectName(id);
        const chip = hd2El("span", "hd2-dss-fxchip" + (e ? "" : " hd2-dss-fxchip-off"));
        chip.appendChild(hd2El("span", "hd2-dss-fxdot"));
        chip.appendChild(hd2El("span", "hd2-dss-fxname", e ? e.name : (hd2T("dssUnknown") + " #" + id)));
        chip.title = e ? e.desc : "";
        list.appendChild(chip);
      }
      fx.appendChild(list);
    }
    sec.appendChild(fx);

    /* the station's three tactical actions */
    sec.appendChild(hd2El("div", "hd2-dss-sub", hd2T("dssActions")));
    const acts = hd2El("div", "hd2-dss-actions");
    for (const act of HD2_DSS_ACTIONS) {
      const row = hd2El("div", "hd2-dss-act");
      row.appendChild(hd2Img(act.icon, "hd2-dss-act-ico"));
      const body2 = hd2El("div", "hd2-dss-act-body");
      body2.appendChild(hd2El("div", "hd2-dss-act-name", hd2LangPair(act.name)));
      body2.appendChild(hd2El("div", "hd2-dss-act-desc", hd2LangPair(act.desc)));
      row.appendChild(body2);
      acts.appendChild(row);
    }
    sec.appendChild(acts);
    sec.appendChild(hd2El("div", "hd2-dss-hint", hd2T("dssOneOnly")));
  }

  if (joint.length > 0) {
    const jw = hd2El("div", "hd2-joint");
    for (const j of joint) {
      const item = hd2El("span", "hd2-joint-item");
      item.appendChild(hd2Icon("story"));
      item.appendChild(hd2El("span", null, hd2PlanetName(j)));
      jw.appendChild(item);
    }
    sec.appendChild(jw);
  }
  return sec;
}

function hd2FrontsSection(data) {
  const fronts = Array.isArray(data.fronts) ? data.fronts : [];
  const defenses = Array.isArray(data.defenses) ? data.defenses : [];
  const sec = hd2Section(hd2T("activeFronts"), fronts.length + hd2T("fronts"), "defend");
  if (fronts.length === 0) {
    sec.appendChild(hd2El("div", "hd2-brief", "—"));
  }
  for (const f of fronts) {
    const fac = hd2Faction(f.owner);
    const row = hd2El("div", "hd2-row");
    row.style.borderLeftColor = fac.color;
    const top = hd2El("div", "hd2-rowtop");
    top.appendChild(hd2El("span", "hd2-pname", hd2PlanetName(f.index)));
    top.appendChild(hd2FactionTag(fac));
    row.appendChild(top);
    row.appendChild(hd2Bar(f.liberation === null ? 0 : f.liberation, fac.color));
    const meta = hd2El("div", "hd2-meta");
    meta.appendChild(hd2El("span", null, hd2T("liberated") + " " + (f.liberation === null ? "—" : f.liberation.toFixed(1) + "%")));
    meta.appendChild(hd2El("span", null, (f.players || 0).toLocaleString() + hd2T("helldivers")));
    row.appendChild(meta);
    row.addEventListener("click", function () { hd2SelectPlanet(f.index); });
    row.style.cursor = "pointer";
    sec.appendChild(row);
  }
  for (const d of defenses) {
    const fac = hd2Faction(d.faction);
    const row = hd2El("div", "hd2-row hd2-row-def");
    row.style.borderLeftColor = fac.color;
    const top = hd2El("div", "hd2-rowtop");
    top.appendChild(hd2El("span", "hd2-pname", hd2PlanetName(d.index)));
    top.appendChild(hd2FactionTag(fac));
    row.appendChild(top);
    row.appendChild(hd2Bar(d.integrity === null ? 0 : d.integrity, fac.color));
    const meta = hd2El("div", "hd2-meta");
    meta.appendChild(hd2El("span", null, hd2T("defenseProgress") + " " + (d.integrity === null ? "—" : d.integrity.toFixed(1) + "%")));
    meta.appendChild(hd2El("span", null, hd2Countdown(d.remainingMs) + " · " + (d.players || 0).toLocaleString()));
    row.appendChild(meta);
    row.addEventListener("click", function () { hd2SelectPlanet(d.index); });
    row.style.cursor = "pointer";
    sec.appendChild(row);
  }
  return sec;
}

/* --------------------------------------------------------------- rendering */

function hd2Footer(body, err) {
  const foot = hd2El("div", "hd2-foot");
  const live = hd2El("span", "hd2-live");
  const stale = hd2State.stale === true;
  const dot = hd2El("span", "hd2-dot");
  dot.style.background = err ? (stale ? "#FFA100" : "#F26A5A") : "#86D86A";
  if (err && !stale) dot.style.borderRadius = "0";
  live.appendChild(dot);
  const text = stale ? (hd2T("cached") + (err ? " · " + err : "")) : (err || hd2T("linkOk"));
  live.appendChild(hd2El("span", err && !stale ? "hd2-err" : "hd2-muted", text));
  foot.appendChild(live);
  foot.appendChild(hd2El("span", "hd2-muted", hd2State.at ? hd2Clock(hd2State.at) : "--:--:--"));
  body.appendChild(foot);
}

async function hd2Render(root) {
  const body = root.querySelector(".hd2-body");
  if (!body) return;
  const data = hd2State.data;
  const err = hd2State.error;
  body.textContent = "";
  hd2Maps.length = 0;
  hd2DetailHosts.length = 0;

  /* masthead subtitle: which war season this is */
  const mastLine = root.querySelector(".hd2-mast-sub > span");
  if (mastLine && data && data.warId) mastLine.textContent = hd2T("title") + " · " + data.warId;

  if (!data) {
    const sec = hd2Section(hd2T("title"), hd2T("syncing"));
    sec.appendChild(hd2El("div", "hd2-brief", err
      ? (hd2T("uplinkFailed") + "：" + err + "，" + hd2T("retrying") + "…")
      : hd2T("establishing")));
    body.appendChild(sec);
    hd2Footer(body, err);
    return;
  }

  const stats = data.stats || {};
  hd2SetBadge(root, typeof stats.playerCount === "number" ? hd2Compact(stats.playerCount) : null);

  /* 1. the four numbers the game puts in the top-left corner */
  body.appendChild(hd2StatBlock(stats));

  /* 2. galaxy map */
  const map = hd2MapSurface(data, { onExpand: function () { hd2OpenOverlay(data); }, view: hd2View });
  body.appendChild(map.wrap);
  hd2Maps.push(map);

  const legend = hd2Legend(data);
  if (legend) body.appendChild(legend);

  /* 3. contextual dossier (sector / planet) */
  const detail = hd2El("div", "hd2-detail");
  body.appendChild(detail);
  hd2DetailHosts.push(detail);

  /* 4. Major Order */
  if (data.order) body.appendChild(hd2OrderCard(data.order));

  /* 5. Democracy Space Station + joint operations */
  if (data.dss || (data.joint && data.joint.length)) body.appendChild(hd2DssSection(data));

  /* 6. fronts + defences */
  const fronts = Array.isArray(data.fronts) ? data.fronts : [];
  const defenses = Array.isArray(data.defenses) ? data.defenses : [];
  if (fronts.length || defenses.length) body.appendChild(hd2FrontsSection(data));

  hd2RenderDetail(detail, data);
  hd2Footer(body, err);
}

/* ------------------------------------------------------------- selection glue */

function hd2OnSelection() {
  const data = hd2State.data;
  for (const h of hd2DetailHosts) hd2RenderDetail(h, data);
  for (const m of hd2Maps) { try { m.paint(); } catch (e) { /* ignore */ } }
  if (hd2OverlayEl && typeof hd2OverlayEl.repaint === "function") hd2OverlayEl.repaint();
}

/* ------------------------------------------------------------- fullscreen map */

let hd2OverlayEl = null;

function hd2CloseOverlay() {
  if (!hd2OverlayEl) return;
  if (hd2OverlayEl.keyHandler) document.removeEventListener("keydown", hd2OverlayEl.keyHandler);
  if (hd2OverlayEl.el && hd2OverlayEl.el.parentNode) hd2OverlayEl.el.parentNode.removeChild(hd2OverlayEl.el);
  hd2OverlayEl = null;
}

function hd2OpenOverlay(data) {
  if (hd2OverlayEl) return;
  const back = hd2El("div", "hd2-overlay");
  const panel = hd2El("div", "hd2-overlay-panel");
  const head = hd2El("div", "hd2-overlay-head");
  head.appendChild(hd2El("span", "hd2-overlay-title", hd2T("title")));
  const close = hd2El("button", "hd2-map-btn hd2-overlay-close", "✕");
  close.type = "button";
  close.title = hd2T("mapClose");
  close.setAttribute("aria-label", hd2T("mapClose"));
  head.appendChild(close);
  panel.appendChild(head);

  const map = hd2MapSurface(data, { big: true, view: { k: 1, tx: 0, ty: 0, hover: null } });
  panel.appendChild(map.wrap);

  const det = hd2El("div", "hd2-detail hd2-detail-float");
  panel.appendChild(det);

  back.appendChild(panel);

  const onKey = function (ev) { if (ev.key === "Escape") hd2CloseOverlay(); };
  close.addEventListener("click", hd2CloseOverlay);
  back.addEventListener("click", function (ev) { if (ev.target === back) hd2CloseOverlay(); });
  document.addEventListener("keydown", onKey);

  const host = document.getElementById("hd2hud") || document.body;
  host.appendChild(back);
  hd2OverlayEl = {
    el: back,
    keyHandler: onKey,
    repaint: function () { map.paint(); hd2RenderDetail(det, data); }
  };
  hd2RenderDetail(det, data);
  map.paint();
}

/* --------------------------------------------------------------------- data */

function hd2Api() {
  const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = ctrl ? setTimeout(function () { ctrl.abort(); }, HD2_FETCH_TIMEOUT_MS) : null;
  const done = function () { if (timer) clearTimeout(timer); };
  return fetch(HD2_DATA_URL, {
    cache: "no-store",
    signal: ctrl ? ctrl.signal : undefined
  }).then(function (res) {
    done();
    if (!res.ok) {
      const e = new Error("HTTP " + res.status);
      e.status = res.status;
      throw e;
    }
    return res.json();
  }, function (err) {
    done();
    throw err;
  }).then(function (payload) {
    if (!payload || payload.ok !== true) {
      const e = new Error((payload && payload.error) || "malformed payload");
      e.status = 502;
      throw e;
    }
    return payload;
  });
}

function hd2CacheWrite(payload) {
  try { localStorage.setItem(HD2_CACHE_KEY, JSON.stringify(payload)); } catch (e) {}
}

function hd2CacheRead() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(HD2_CACHE_KEY) || "null"); } catch (e) { raw = null; }
  if (!raw || raw.ok !== true || !raw.at || (Date.now() - raw.at) > HD2_CACHE_MAX_AGE_MS) return null;
  return raw;
}

function hd2ErrorLabel(error) {
  if (error && error.status === 429) return hd2T("rateLimited");
  if (error && (error.name === "AbortError" || error.name === "TimeoutError")) return hd2T("uplinkTimeout");
  if (error && error.message) return error.message;
  return hd2T("offline");
}

async function hd2Paint(root) {
  try {
    await hd2Render(root);
  } catch (error) {
    if (typeof console !== "undefined") console.warn("helldivers-theme: render failed", error);
  }
}

async function hd2Load(root) {
  if (hd2InFlight || !document.getElementById("hd2hud")) return;
  hd2InFlight = true;

  const btn = root.querySelector('[data-act="refresh"]');
  if (btn) btn.textContent = "…";

  await hd2Paint(root);

  try {
    const payload = await hd2Api();
    hd2State = {
      data: payload,
      error: payload.stale ? (payload.error || "UPSTREAM") : null,
      at: payload.at || Date.now(),
      stale: payload.stale === true
    };
    if (!payload.stale) hd2CacheWrite(payload);
    hd2Backoff = 1;
  } catch (error) {
    hd2State.error = hd2ErrorLabel(error);
    hd2Backoff = Math.min(hd2Backoff * 2, 6);
    if (!hd2State.data) {
      const cached = hd2CacheRead();
      if (cached) { hd2State.data = cached; hd2State.at = cached.at; hd2State.stale = true; }
    }
  } finally {
    hd2InFlight = false;
    if (btn) btn.textContent = "⟳";
  }

  await hd2Paint(root);

  if (document.getElementById("hd2hud")) {
    hd2Timer = setTimeout(function () { hd2Load(root); }, HD2_POLL_MS * hd2Backoff);
  }
}

function hd2SetBadge(root, text) {
  const badge = root.querySelector(".hd2-badge");
  if (!badge) return;
  if (!text) { badge.hidden = true; return; }
  badge.hidden = false;
  badge.textContent = text;
}

/* kee-ps the map view across panel re-renders */
const hd2View = { k: 1, tx: 0, ty: 0, hover: null };

function hd2Mount() {
  if (typeof document === "undefined" || !document.body) return;
  const existing = document.getElementById("hd2hud");
  if (existing) { hd2Load(existing); return; }

  const root = hd2El("div");
  root.id = "hd2hud";

  let mode = "ball";
  try { mode = localStorage.getItem(HD2_MODE_KEY) === "panel" ? "panel" : "ball"; } catch (e) { mode = "ball"; }
  root.setAttribute("data-mode", mode);
  const setMode = function (next) {
    root.setAttribute("data-mode", next);
    try { localStorage.setItem(HD2_MODE_KEY, next); } catch (e) {}
  };

  /* ---------- collapsed: the Super Earth orb ---------- */
  const ball = hd2El("button", "hd2-ball");
  ball.type = "button";
  ball.title = hd2T("title");
  ball.setAttribute("aria-label", hd2T("title"));
  const orbIcon = hd2Icon("faction-superearth", "hd2-orb-icon");
  orbIcon.setAttribute("aria-hidden", "true");
  ball.appendChild(orbIcon);
  const badge = hd2El("span", "hd2-badge");
  badge.hidden = true;
  ball.appendChild(badge);
  ball.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    setMode("panel");
  });
  root.appendChild(ball);

  /* ---------- expanded: the war panel ---------- */
  const panel = hd2El("div", "hd2-panel");
  panel.appendChild(hd2El("div", "hd2-stripe"));

  const head = hd2El("div", "hd2-head");
  const headMark = hd2Icon("faction-superearth", "hd2-head-mark");
  head.appendChild(headMark);
  head.appendChild(hd2El("span", "hd2-title", hd2T("title")));
  const refresh = hd2El("button", "hd2-btn", "⟳");
  refresh.type = "button";
  refresh.title = hd2T("refresh");
  refresh.setAttribute("data-act", "refresh");
  const close = hd2El("button", "hd2-btn", "×");
  close.type = "button";
  close.title = hd2T("minimise");
  head.appendChild(refresh);
  head.appendChild(close);
  panel.appendChild(head);

  const body = hd2El("div", "hd2-body");
  panel.appendChild(body);
  root.appendChild(panel);

  /* The current release's own title treatment, straight out of the game. */
  const mast = hd2El("div", "hd2-mast");
  mast.appendChild(hd2Icon("wings", "hd2-mast-logo"));
  const mastSub = hd2El("div", "hd2-mast-sub");
  mastSub.appendChild(hd2El("span", null, hd2T("title")));
  mastSub.appendChild(hd2El("b", null, HD2_LANG === "zh" ? "湮灭之翼" : "WINGS OF ANNIHILATION"));
  mast.appendChild(mastSub);
  panel.insertBefore(mast, body);

  refresh.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (hd2Timer) clearTimeout(hd2Timer);
    hd2Backoff = 1;
    hd2Load(root);
  });
  close.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    setMode("ball");
  });

  document.body.appendChild(root);
  hd2Load(root);
}
