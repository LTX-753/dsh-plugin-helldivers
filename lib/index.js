/* ============================================================================
   HELLDIVERS 2 — GALACTIC WAR PROXY (host half)
   ----------------------------------------------------------------------------
   The panel's data now comes from the GAME'S OWN API
   (api.live.prod.thehelldiversgame.com), not the community one:

     • the official host answers 200 with no rate-limit headers and no key;
     • it sends NO CORS headers, so a browser fetch is blocked — this host half
       is the whole reason the browser can use it;
     • it speaks war-time seconds and race ids, so it is normalised here into
       the small, presentation-shaped payload the panel renders;
     • one same-origin request from the browser replaces four cross-origin ones.

   Endpoints read (war id discovered, never hardcoded):
     /api/WarSeason/current/WarID
     /api/WarSeason/{id}/Status        planets, events, campaigns, war time
     /api/WarSeason/{id}/WarInfo       per-planet max health
     /api/v2/Assignment/War/{id}       Major Order
     /api/Stats/War/{id}/Summary       galaxy totals
   ========================================================================== */

/** Stable Cordis plugin name. */
export const name = "helldivers-theme";

/** The webserver owns the route seat this plugin claims. */
export const inject = ["webServer"];

const OFFICIAL = "https://api.live.prod.thehelldiversgame.com";
const ROUTE_PATH = "/helldivers-war";
const DATA_PATH = ROUTE_PATH + "/data";

/** Keep the proxy's upstream traffic well under one poll interval. */
const CACHE_MS = 45000;
const UPSTREAM_TIMEOUT_MS = 12000;

/** Race ids used by the game payload. */
const RACE = { 1: "Humans", 2: "Terminids", 3: "Automaton", 4: "Illuminate" };

let cache = { at: 0, body: null };

/** GET one JSON document with a deadline.
 *  `accept-language` is not optional: the official host started refusing
 *  requests without it (errorCode 13018011), which silently blanked the panel. */
async function fetchJson(url, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs || UPSTREAM_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        accept: "application/json",
        "accept-language": "en-US,en;q=0.9"
      }
    });
    if (!res.ok) throw new Error(url + " HTTP " + res.status);
    const doc = await res.json();
    if (doc && typeof doc.errorCode === "number" && doc.message) {
      throw new Error("upstream " + doc.errorCode + ": " + doc.message);
    }
    return doc;
  } finally {
    clearTimeout(timer);
  }
}

function raceName(id) {
  return RACE[id] || "Unknown";
}

/** Fold the official documents into the panel's model. */
function normalize(warId, status, info, assignment, summary) {
  const warTime = typeof status.time === "number" ? status.time : 0;

  const maxHealth = {};
  const planetInfos = Array.isArray(info.planetInfos) ? info.planetInfos : [];
  for (const p of planetInfos) maxHealth[p.index] = p.maxHealth;

  const planetStatus = Array.isArray(status.planetStatus) ? status.planetStatus : [];
  const playersByIndex = {};
  const ownerCounts = { Humans: 0, Terminids: 0, Automaton: 0, Illuminate: 0 };
  let totalPlayers = 0;
  for (const s of planetStatus) {
    playersByIndex[s.index] = s.players || 0;
    totalPlayers += s.players || 0;
    const owner = raceName(s.owner);
    if (ownerCounts[owner] !== undefined) ownerCounts[owner] += 1;
  }

  /* Star-map geometry. Positions are static while owners and activity are not,
     so one compact tuple per planet carries the whole map in a few KB. */
  const positionOf = {};
  for (const p of planetInfos) positionOf[p.index] = p.position;
  const map = [];
  for (const s of planetStatus) {
    const pos = positionOf[s.index];
    if (!pos) continue;
    /* Liberation rides along so the detail card can describe ANY planet, not
       just the eight fronts the list shows. -1 = not applicable (Super-Earth
       held, or no max health on record). */
    const max = maxHealth[s.index];
    const lib = (s.owner !== 1 && typeof max === "number" && max > 0)
      ? Math.round(Math.max(0, Math.min(100, 100 * (1 - s.health / max))) * 10) / 10
      : -1;
    /* Resistance, in the game's own unit: the percentage of max health the
       defenders regenerate per hour (planet card shows e.g. "低 (0.75%)"). */
    const res = (s.owner !== 1 && typeof max === "number" && max > 0 && typeof s.regenPerSecond === "number")
      ? Math.round(1000 * 100 * s.regenPerSecond * 3600 / max) / 1000
      : -1;
    map.push([
      s.index,
      Math.round(pos.x * 1000) / 1000,
      Math.round(pos.y * 1000) / 1000,
      s.owner,
      s.players || 0,
      lib,
      res
    ]);
  }

  /* Planet modifiers: the galactic effects currently active on each world. */
  const effectsByPlanet = {};
  for (const pe of (Array.isArray(status.planetActiveEffects) ? status.planetActiveEffects : [])) {
    if (!pe || !Number.isInteger(pe.index) || !Number.isInteger(pe.galacticEffectId)) continue;
    (effectsByPlanet[pe.index] = effectsByPlanet[pe.index] || []).push(pe.galacticEffectId);
  }

  /* Supply lines: the game links planets by waypoint pairs. Deduplicated so
     each edge ships once regardless of how many planets reference it. */
  const links = [];
  const seenLink = {};
  for (const p of planetInfos) {
    const wps = Array.isArray(p.waypoints) ? p.waypoints : [];
    for (const w of wps) {
      const a = Math.min(p.index, w);
      const b = Math.max(p.index, w);
      const key = a + ":" + b;
      if (seenLink[key]) continue;
      seenLink[key] = 1;
      if (positionOf[a] && positionOf[b]) links.push([a, b]);
    }
  }

  const fronts = [];
  for (const s of planetStatus) {
    const owner = raceName(s.owner);
    if (owner === "Humans") continue;
    const max = maxHealth[s.index];
    const players = s.players || 0;
    if (players <= 0) continue;
    fronts.push({
      index: s.index,
      owner: owner,
      players: players,
      liberation: (typeof max === "number" && max > 0)
        ? Math.max(0, Math.min(100, 100 * (1 - s.health / max)))
        : null
    });
  }
  fronts.sort((a, b) => b.players - a.players);

  const defenses = (Array.isArray(status.planetEvents) ? status.planetEvents : []).map((e) => ({
    index: e.planetIndex,
    faction: raceName(e.race),
    integrity: (typeof e.maxHealth === "number" && e.maxHealth > 0)
      ? Math.max(0, Math.min(100, 100 * (e.health / e.maxHealth)))
      : null,
    remainingMs: Math.max(0, ((e.expireTime || warTime) - warTime) * 1000),
    players: playersByIndex[e.planetIndex] || 0
  }));

  const mo = Array.isArray(assignment) ? assignment[0] : (assignment || null);
  let order = null;
  if (mo) {
    const setting = mo.setting || {};
    const reward = (setting.reward && typeof setting.reward.amount === "number")
      ? setting.reward.amount
      : null;
    order = {
      brief: setting.overrideBrief || setting.taskDescription || "",
      remainingMs: Math.max(0, (mo.expiresIn || 0) * 1000),
      progress: Array.isArray(mo.progress) ? mo.progress : [],
      reward: reward,
      tasks: (Array.isArray(setting.tasks) ? setting.tasks : []).map((t) => {
        const v = Array.isArray(t.values) ? t.values : [];
        return {
          planetIndex: v.length >= 3 ? v[2] : null,
          need: v.length >= 2 ? v[1] : 1,
          type: typeof t.type === "number" ? t.type : null
        };
      })
    };
  }

  /* Enemy attack vectors: the game publishes source -> target pairs, which is
     the only public hint about where a push is actually coming from. */
  const attacks = (Array.isArray(status.planetAttacks) ? status.planetAttacks : [])
    .filter((a) => a && Number.isInteger(a.source) && Number.isInteger(a.target))
    .map((a) => [a.source, a.target]);

  /* The DSS is one space station in this war model: where it is parked and how
     many tactical actions are armed right now. */
  const stations = Array.isArray(status.spaceStations) ? status.spaceStations : [];
  const s0 = stations[0] || null;
  const dss = s0 ? {
    planetIndex: Number.isInteger(s0.planetIndex) ? s0.planetIndex : null,
    effects: Array.isArray(s0.activeEffectIds) ? s0.activeEffectIds.length : 0,
    ids: Array.isArray(s0.activeEffectIds) ? s0.activeEffectIds.slice() : [],
    endMs: (typeof s0.currentElectionEndWarTime === "number" && warTime > 0)
      ? Math.max(0, (s0.currentElectionEndWarTime - warTime) * 1000)
      : null
  } : null;

  /* Joint operations: the extra planetary objectives running this week. */
  const joint = (Array.isArray(status.jointOperations) ? status.jointOperations : [])
    .map((j) => (j && Number.isInteger(j.planetIndex) ? j.planetIndex : null))
    .filter((v) => v !== null);

  const g = (summary && summary.galaxy_stats) || {};
  return {
    ok: true,
    at: Date.now(),
    warId: warId,
    stats: {
      playerCount: totalPlayers,
      missionsWon: g.missionsWon,
      missionsLost: g.missionsLost,
      kills: (g.bugKills || 0) + (g.automatonKills || 0) + (g.illuminateKills || 0),
      deaths: g.deaths,
      missionSuccessRate: g.missionSuccessRate,
      /* per-faction kill tallies drive the war-effort board */
      killsByFaction: {
        Terminids: g.bugKills || 0,
        Automaton: g.automatonKills || 0,
        Illuminate: g.illuminateKills || 0
      },
      friendlies: g.friendlies,
      bulletsFired: g.bulletsFired,
      accuracy: g.accuracy,
      timePlayed: g.timePlayed || g.missionTime
    },
    order: order,
    fronts: fronts.slice(0, 8),
    defenses: defenses,
    /* factions: how many planets each side holds; map: star-map tuples;
       links: supply-line edges; attacks: enemy push vectors; dss: station
       state; joint: planets running a joint operation. */
    factions: ownerCounts,
    map: map,
    links: links,
    attacks: attacks,
    effectsByPlanet: effectsByPlanet,
    dss: dss,
    joint: joint
  };
}

async function collect() {
  const current = await fetchJson(OFFICIAL + "/api/WarSeason/current/WarID");
  const warId = (current && typeof current.id === "number") ? current.id : 801;
  const base = OFFICIAL + "/api/WarSeason/" + warId;
  const res = await Promise.all([
    fetchJson(base + "/Status"),
    fetchJson(base + "/WarInfo"),
    fetchJson(OFFICIAL + "/api/v2/Assignment/War/" + warId).catch(() => []),
    fetchJson(OFFICIAL + "/api/Stats/War/" + warId + "/Summary").catch(() => null)
  ]);
  return normalize(warId, res[0], res[1], res[2], res[3]);
}

function send(res, code, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(code, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "content-length": Buffer.byteLength(body)
  });
  res.end(body);
}

/**
 * Claim the war proxy route. Orders are evaluated lazily with a short cache so
 * several open tabs collapse onto one upstream round trip.
 * @param ctx - host context carrying the webServer service.
 */
export function apply(ctx) {
  ctx.effect(() => ctx.webServer.register({
    kind: "prefix",
    path: ROUTE_PATH,
    /* DSH 0.3 made routes auth-gated by default; the war feed is public data
       and the page fetched it without a session token before the upgrade. */
    auth: "anonymous",
    handler: async (req, res) => {
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405);
        res.end();
        return;
      }
      const now = Date.now();
      try {
        if (cache.body === null || (now - cache.at) > CACHE_MS) {
          const fresh = await collect();
          cache = { at: now, body: fresh };
        }
        send(res, 200, cache.body);
      } catch (error) {
        /* Serve the last good picture, flagged, rather than a hard failure. */
        if (cache.body !== null) {
          send(res, 200, Object.assign({}, cache.body, {
            stale: true,
            error: String((error && error.message) || error)
          }));
          return;
        }
        send(res, 502, { ok: false, error: String((error && error.message) || error) });
      }
    }
  }), "helldivers-theme: official galactic-war proxy at " + DATA_PATH);
}

/** Exported for tests: the normaliser is pure. */
export const internals = { normalize, RACE, DATA_PATH };
