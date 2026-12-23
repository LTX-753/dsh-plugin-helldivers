/* Visual harness: renders the real HUD in headless Chrome against a payload
   snapshot and screenshots it.
   Usage: node _preview.js <mode> [arg]
     top | mid | tail | whole     — panel segments (scroll offsets)
     planet <idx>                 — panel scrolled so the planet card is visible
     sector <name>                — same for a sector card
     full                         — full-screen map overlay
     ball                         — collapsed orb */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const MODE = process.argv[2] || "top";
const ARG = process.argv[3] || "";

let panelCss = fs.readFileSync(path.join(ROOT, "helldivers-panel.css"), "utf8");

/* inline the game icons exactly like build-theme.ps1 does */
const iconDir = path.join(ROOT, "art", "icons");
const iconMeta = JSON.parse(fs.readFileSync(path.join(iconDir, "icons.json"), "utf8"));
let iconRules = "";
for (const name of Object.keys(iconMeta).sort()) {
  const b64 = fs.readFileSync(path.join(iconDir, name + ".png")).toString("base64");
  const prop = iconMeta[name].kind === "mask" ? "--hd2-ico" : "--hd2-img";
  const cls = iconMeta[name].kind === "mask" ? ".hd2-ico-" : ".hd2-img-";
  iconRules += cls + name + "{" + prop + ":url(data:image/png;base64," + b64 + ")}\n";
}
panelCss = panelCss.replace("/* __HD2_ICONS__ */", iconRules.trimEnd());

const css = "@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&display=swap');\n" + [
  fs.readFileSync(path.join(ROOT, "helldivers-theme.css"), "utf8"),
  fs.readFileSync(path.join(ROOT, "helldivers-style.css"), "utf8"),
  panelCss
].map(function (s) { return s.replace(/`/g, "'"); }).join("\n");

let hud = fs.readFileSync(path.join(ROOT, "helldivers-hud.js"), "utf8")
  .replace(/__HD2_PLANET_MAP__/g, fs.readFileSync(path.join(ROOT, "planet-names.json"), "utf8"))
  .replace(/__HD2_GALAXY__/g, fs.readFileSync(path.join(ROOT, "galaxy-data.json"), "utf8"));

const isFull = MODE === "full";
const SIZE = isFull ? "1500,1000" : "520,1000";
const DSF = isFull ? "1" : "2";

let query = "m=panel&w=374&zoom=1";
if (isFull) query = "m=full&zoom=1";
else if (MODE === "whole") query = "m=panel&w=374&zoom=0.52";
else if (MODE === "mid") query = "m=panel&w=374&zoom=1&shift=" + (ARG || "700");
else if (MODE === "tail") query = "m=panel&w=374&zoom=1&shift=" + (ARG || "1300");
else if (MODE === "ball") query = "m=panel&mode=ball&zoom=2";
else if (MODE === "planet") query = "m=panel&w=374&zoom=1&sel=" + (ARG || "110") + "&shift=" + (process.argv[4] || "700");
else if (MODE === "sector") query = "m=panel&w=374&zoom=1&selsec=" + encodeURIComponent(ARG || "Nanos") + "&shift=" + (process.argv[4] || "700");

const url = "file:///" + path.join(ROOT, "_preview.html").replace(/\\/g, "/") + "?" + query;
const out = path.join(ROOT, "_shot-" + MODE + ".png");

(async function () {
  let payload = "null";
  const snapshot = path.join(ROOT, "tools", "out", "payload.json");
  if (fs.existsSync(snapshot)) {
    payload = fs.readFileSync(snapshot, "utf8");
    console.log("payload: snapshot (" + payload.length + " bytes)");
  } else {
    try {
      const res = await fetch("http://127.0.0.1:3080/helldivers-war/data");
      payload = await res.text();
      console.log("payload: live (" + payload.length + " bytes)");
    } catch (e) {
      console.log("payload: UNAVAILABLE (" + e.message + ")");
    }
  }

  const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><style>${css}</style></head>
<body data-ds-dark-theme style="margin:0;background:#15171c">
<script>window.__PAYLOAD__ = ${payload};</script>
<script>
window.__ERRS = [];
window.onerror = function (m, s, l, c) { window.__ERRS.push(String(m) + " @" + l + ":" + c); };
</script>
<script>${hud}</script>
<script>
try { localStorage.setItem("hd2hud.mode.v1", (new URLSearchParams(location.search).get("mode") || "panel")); } catch (e) {}
window.fetch = function () {
  return Promise.resolve({ ok: true, status: 200, json: function () {
    return Promise.resolve(window.__PAYLOAD__);
  } });
};
try { hd2Mount(); } catch (e) { window.__ERRS.push("mount: " + (e && e.stack || e)); }
var q = new URLSearchParams(location.search);
if (q.get("w") || q.get("zoom")) {
  var st = document.createElement("style");
  var extra = "";
  if (q.get("w")) extra += "#hd2hud{right:auto!important;bottom:auto!important;left:12px!important;top:" +
    (q.get("shift") ? (-parseInt(q.get("shift"), 10)) : 12) + "px!important}" +
    ".hd2-panel{width:" + q.get("w") + "px!important;max-height:none!important}";
  if (q.get("zoom")) extra += "body{zoom:" + q.get("zoom") + "}";
  st.textContent = extra;
  document.head.appendChild(st);
}
setTimeout(function () {
  if (q.get("m") === "full") {
    var ex = document.querySelector(".hd2-map-expand");
    if (ex) ex.click();
  }
  if (q.get("sel")) { try { hd2SelectPlanet(parseInt(q.get("sel"), 10)); } catch (e) { window.__ERRS.push("sel: " + e.message); } }
  if (q.get("selsec")) { try { hd2SelectSector(q.get("selsec")); } catch (e) { window.__ERRS.push("selsec: " + e.message); } }
  var box = document.createElement("pre");
  box.id = "ERRBOX";
  var hudRoot = document.getElementById("hd2hud");
  var r = hudRoot ? hudRoot.getBoundingClientRect() : { width: 0, height: 0 };
  box.textContent = "ERRS=" + JSON.stringify(window.__ERRS) +
    " | viewport=" + window.innerWidth + "x" + window.innerHeight +
    " | hud=" + Math.round(r.width) + "x" + Math.round(r.height) +
    " | cards=" + document.querySelectorAll(".hd2-pc,.hd2-sc").length;
  box.style.cssText = "position:fixed;left:0;bottom:0;z-index:99;font:10px monospace;color:#888;background:#000";
  document.body.appendChild(box);
}, 500);
</script>
</body></html>`;
  fs.writeFileSync(path.join(ROOT, "_preview.html"), html);
  console.log("html: " + path.join(ROOT, "_preview.html"));

  try { fs.unlinkSync(out); } catch (e) {}
  execFileSync(CHROME, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars",
    "--force-device-scale-factor=" + DSF,
    "--window-size=" + SIZE,
    "--virtual-time-budget=6000",
    "--screenshot=" + out,
    url
  ], { stdio: "inherit", timeout: 90000 });
  console.log("shot: " + out + " (" + fs.statSync(out).size + " bytes)");
})().catch(function (e) { console.error(e); process.exit(1); });
