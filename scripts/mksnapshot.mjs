/* One-off: build the exact payload the host half would serve, using the host's
   own normaliser against the live official API, and cache it to disk so the
   preview harness can render real data without the (stale) running server. */
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "https://api.live.prod.thehelldiversgame.com";

async function getJson(url) {
  const res = await fetch(url, {
    headers: { accept: "application/json", "accept-language": "en-US,en;q=0.9" }
  });
  if (!res.ok) throw new Error(url + " HTTP " + res.status);
  const doc = await res.json();
  if (doc && typeof doc.errorCode === "number" && doc.message) throw new Error(doc.message);
  return doc;
}

(async () => {
  const mod = await import(pathToFileURL(path.join(ROOT, "helldivers-war-host.js")).href);
  const wid = await getJson(HOST + "/api/WarSeason/current/WarID");
  const warId = wid && typeof wid.id === "number" ? wid.id : 801;
  const base = HOST + "/api/WarSeason/" + warId;
  const [status, info, assignment, summary] = await Promise.all([
    getJson(base + "/Status"),
    getJson(base + "/WarInfo"),
    getJson(HOST + "/api/v2/Assignment/War/" + warId).catch(() => []),
    getJson(HOST + "/api/Stats/War/" + warId + "/Summary").catch(() => null)
  ]);
  const payload = mod.internals.normalize(warId, status, info, assignment, summary);
  const fs = await import("fs");
  fs.writeFileSync(path.join(ROOT, "tools/out/payload.json"), JSON.stringify(payload));
  console.log("warId", warId,
    "map", payload.map.length,
    "attacks", payload.attacks.length,
    "joint", payload.joint.length,
    "dss", JSON.stringify(payload.dss),
    "fronts", payload.fronts.length,
    "defenses", payload.defenses.length,
    "bytes", JSON.stringify(payload).length);
})().catch((e) => { console.error("FAILED:", e.message); process.exit(1); });
