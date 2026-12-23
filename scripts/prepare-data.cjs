/* Builds E:/HellDiver/galaxy-data.json from:
     - art/icons/... (no)
     - tools/out/hd2json/planets.json   (community static data: planet -> sector, biome)
     - tools/out/strings/localization/*.strings.json  (game's own zh/en strings)
     - tools/out/hd2json/planetEffects.json (community effect table)
   Output is bundled into the HUD at build time. */
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "tools/out");
const STR = path.join(OUT, "strings/localization");

const planets = JSON.parse(fs.readFileSync(path.join(OUT, "hd2json/planets.json"), "utf8"));
const effectsRaw = JSON.parse(fs.readFileSync(path.join(OUT, "hd2json/planetEffects.json"), "utf8"));
const effects = Array.isArray(effectsRaw) ? effectsRaw : Object.values(effectsRaw);

function loadLang(suffix) {
  const out = new Map();
  for (const f of fs.readdirSync(STR)) {
    if (!f.endsWith("_" + suffix + ".strings.json")) continue;
    const j = JSON.parse(fs.readFileSync(path.join(STR, f), "utf8"));
    for (const it of j.Items) {
      if (typeof it.Value !== "string") continue;
      // keep the first occurrence; later tables are supplementary
      if (!out.has(it.Key)) out.set(it.Key, it.Value);
    }
  }
  return out;
}
const cn = loadLang("cn");
const us = loadLang("us");

/* ---- sector names: "ORION SECTOR" (us) paired with "猎户座分区" (cn) by key ---- */
const sectorNames = new Map(); // lowercase english base -> {en, zh}
for (const [key, val] of us) {
  if (!/ Sector$/i.test(val)) continue;
  const base = val.replace(/ Sector$/i, "");
  sectorNames.set(base.toLowerCase(), { en: val.toUpperCase(), zh: cn.get(key) || null });
}

const special = {
  Sol: { en: "SOL SECTOR", zh: "太阳系" },
  TBD: { en: "TBD", zh: "未定" },
  Void: { en: "VOID", zh: "虚空" }
};

const sectorByPlanet = {};
const sectors = {};
for (const k of Object.keys(planets)) {
  const p = planets[k];
  const name = p.sector || "TBD";
  sectorByPlanet[k] = name;
  if (!sectors[name]) {
    const loc = special[name] || sectorNames.get(name.toLowerCase()) || { en: name.toUpperCase(), zh: name };
    sectors[name] = { en: loc.en, zh: loc.zh || name, planets: 0 };
  }
  sectors[name].planets++;
}

/* ---- effect names: community table, plus the game's Chinese string where an
       exact name match exists in the us table ---- */
const usKeyByValue = new Map();
for (const [k, v] of us) usKeyByValue.set(v.toUpperCase(), k);

/* Hand translations for the few DSS effects the community table has but the
   game's string table does not cover (they use the game's own terms). */
const effectZh = {
  "1237": {
    zh: "军械强化：轨道 380mm 高爆弹幕",
    zhDesc: "最高指挥部已授权，临时为所有绝地潜兵的装备配置加入轨道 380mm 高爆弹幕战略配备。"
  },
  "1214": {
    zh: "轰炸·解放加速",
    zhDesc: "解放战役的推进速度提高 150%。"
  }
};

const outEffects = {};
let matchedZh = 0;
for (const e of effects) {
  const id = String(e.galacticEffectId);
  const en = String(e.name || "").trim();
  const rec = { en: en, desc: String(e.description || "").trim() };
  let key = usKeyByValue.get(en.toUpperCase());
  if (key === undefined) {
    /* the "(Enemies)" twins share the normal effect's name/description */
    key = usKeyByValue.get(en.replace(/\s*\(Enemies\)\s*$/i, "").toUpperCase());
  }
  if (key !== undefined && cn.has(key)) {
    rec.zh = cn.get(key);
    matchedZh++;
  }
  if (effectZh[id]) {
    if (!rec.zh) rec.zh = effectZh[id].zh;
    if (effectZh[id].zhDesc) rec.zhDesc = effectZh[id].zhDesc;
  }
  outEffects[id] = rec;
}

const out = {
  source: { build: "current", note: "helldivers-2/json + game localization" },
  sectors: sectors,
  sectorByPlanet: sectorByPlanet,
  effects: outEffects
};
fs.writeFileSync(path.join(ROOT, "galaxy-data.json"), JSON.stringify(out));
const kb = (fs.statSync(path.join(ROOT, "galaxy-data.json")).size / 1024).toFixed(1);
console.log("sectors", Object.keys(sectors).length, "planets", Object.keys(sectorByPlanet).length,
  "effects", Object.keys(outEffects).length, "zh-matched", matchedZh, "size", kb + " KB");
console.log("unlocalised sectors:", Object.entries(sectors).filter(([, v]) => !v.zh || v.zh === v.en || /^[A-Z ]+$/.test(v.zh)).map(([k]) => k).join(", "));
for (const id of ["1214", "1237", "1238", "1261", "1262", "1384", "1385", "1248", "1249", "1188"]) {
  const e = outEffects[id];
  console.log(" ", id, e ? (e.en + " | zh=" + (e.zh || "-")) : "MISSING");
}
