# Helldivers galactic war HUD for DeepSeek Harness

An unofficial fan theme and live war-room panel for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH), modelled after the Galactic War screen of *Helldivers 2*.

![War panel](docs/preview-panel.png)

| Galaxy map (full screen) | Planet dossier |
|---|---|
| ![Galaxy map](docs/preview-map.png) | ![Planet dossier](docs/preview-planet.png) |

## What it does

- **Canvas galaxy map** (no SVG): one Voronoi territory cell per planet, coloured by its owner — Automaton red in the north-west (west front), Terminids amber in the north-east / east, Illuminate purple in the south, Super Earth dark with gold worlds. Real supply lines, enemy attack vectors, Major Order ring, defence ring, DSS diamond; hover tooltip, wheel zoom (1×–5×) at the cursor, drag-pan, double-click, and a full-screen map.
- **Four war-wide totals**: active Helldivers, enemies defeated, Helldiver casualties, rounds fired.
- **Major Order**: yellow countdown chip, the hold-after-expiry tasks with checkboxes, and the medal reward.
- **Democracy Space Station**: where it is parked, rotation countdown, the active effects by name, and the three tactical actions.
- **Active fronts** list — click a row to open that planet.
- **Planet dossier**: campaign type, in-game description, liberation %, resistance (same formula as the game), Helldivers on the ground, planet modifiers.
- **Sector dossier**: controlling faction, active Helldivers, planet list — click through to a planet.
- **Whole-shell restyle**: Super Earth yellow / charcoal palette, sidebar wordmark, and a floating Super Earth orb (bottom-right) that opens the panel.
- Chinese and English, following the DSH interface language.

## Requirements

- DSH **0.3.0-rc.4+** in the 0.3 line (`engines.dsh: ^0.3.0-rc.4`). Uses the 0.3 `webServer.register({ auth: "anonymous" })` route API, `dsh.bundle.patch`, and the `dsh.client` module loader.
- Internet access to the official Helldivers 2 war API.
- To **rebuild from source** only: a local Helldivers 2 install plus the [filediver](https://github.com/filediver) CLI (to re-extract the UI textures) and Pillow. Not needed to use the shipped `lib/client.js`.

## Install

### In the app (Web or Desktop)

1. Open **Plugins** in the sidebar.
2. **Add plugin** → point it at this folder (local checkout), or paste the npm package name once published.
3. Enable **Helldivers galactic war HUD**.
4. Reload the page / restart the app.

### CLI (Web profile)

```sh
# from a checkout of this repo
dsh plugin --profile web add .

# or, once it is published to npm
dsh plugin --profile web add dsh-plugin-helldivers
```

Restart `dsh web`, then reload the page.

### From git (no build step)

`lib/` is committed, so a git install needs no build-script approval:

```sh
dsh plugin --profile web add github:LTX-753/dsh-plugin-helldivers#<commit-sha>
```

### Desktop

DSH Desktop is the same engine with its own reserved `desktop` profile, managed by the Electron app. It uses the same bundle + client-module system (`dsh.client.platform: "web"` is the only client platform in 0.3), so the same bundle applies:

- install it from **Plugins → Add plugin** inside the Desktop app;
- `dsh plugin --profile desktop …` from a terminal is refused by design ("profile desktop is managed exclusively by the Electron application");
- a bundle installed in the `web` profile does not show up in the Desktop profile — install it in each profile separately.

> Verified on the `web` profile only (DSH 0.3.0-rc.4). Desktop was not run on the build machine — treat it as documented-but-untested there.

### Plugin index (“Discover” tab)

Enable **Experimental plugins → Custom plugin index**, add a URL that serves an index like this (see the DSH *Plugin index* guide for the full schema), and the plugin becomes installable from **Discover**:

```json
{
  "format": 1,
  "title": { "en": "Helldivers theme", "zh": "绝地潜兵主题" },
  "plugins": [{
    "name": "dsh-plugin-helldivers",
    "title": { "en": "Helldivers galactic war HUD", "zh": "绝地潜兵星系战争面板" },
    "description": "Helldivers 2 galactic-war HUD theme and live war room.",
    "icon": "icons/helldivers.svg",
    "versions": [{
      "version": "0.1.0",
      "publishTimestamp": 1790000000,
      "source": { "type": "npm" },
      "engines": { "dsh": "^0.3.0-rc.4" }
    }]
  }]
}
```

For a git source use `"source": { "type": "git", "url": "https://github.com/YOU/REPO", "commit": "<40 hex>", "path": "." }`.

## Usage

- Click the orb at the bottom-right to open / close the war panel.
- Map: wheel zooms at the cursor, drag pans, double-click zooms in; `+ − ⟲ ⤢` are the on-map controls (`⤢` opens the full-screen map with a detail sheet).
- Hover a planet for a tooltip, or a sector for its name; click to open its dossier. `‹ 返回星区` goes back to the sector.
- Everything follows the DSH language setting (Chinese when the UI is Chinese, English otherwise).

## Data & privacy

The host half registers one read-only route, `GET /helldivers-war/data`, on the DSH web server (`auth: "anonymous"`), caches the upstream response for 45 s, and calls only public endpoints of the official war API:

- `/api/WarSeason/current/WarID`
- `/api/WarSeason/<warId>/Status`
- `/api/WarSeason/<warId>/WarInfo`
- `/api/v2/Assignment/War/<warId>`
- `/api/Stats/War/<warId>/Summary`

Nothing about you or your session is sent anywhere; the browser only polls the local route every 120 s. No telemetry, no external scripts. Online, the stylesheet pulls the Rajdhani webfont from Google Fonts; offline it falls back to the system font stack.

## Known limitations

- The **Major Order brief stays English**: the assignment payload is English-only and the game string table has no matching entry. Planet / sector names, task lines, rewards, effect names and UI labels are Chinese.
- Some DSS effect ids (e.g. `#1384`, `#1385` at the time of writing) are not in the community table and render as `未登记增益 #id`.
- Sector owner = majority of its planets; a tie goes to the enemy (contested).
- The HUD is an overlay appended to `document.body` and the theme restyles the harness shell with CSS selectors; it is **not** a slot-based React component. That is what lets it restyle the whole UI, but a future DSH DOM revamp could break the overrides.

## Build from source

```sh
node scripts/build.mjs                      # -> lib/client.js + lib/index.js (node --check + BOM check)
node tests/theme.test.cjs                   # 51 assertions against sources
HD2_BUNDLE=1 node tests/theme.test.cjs      # 57: same checks + bundle loader checks against lib/client.js
```

- `scripts/prepare-icons.py` — crops and normalises the textures in `art/raw` into `art/icons` (needs Pillow, and `art/raw` extracted with filediver).
- `scripts/prepare-data.cjs` — rebuilds `galaxy-data.json` from the community JSON + game localisation tables (both under `tools/out`).
- `scripts/preview.cjs` — renders the real HUD in headless Chrome against `tests/fixtures/payload.json` (`_shot-*.png`).
- `scripts/mksnapshot.mjs` — refreshes `tools/out/payload.json` from the live API.
- `art/raw`, `art/icons`, `tools/` are not committed (see `.gitignore`); the curated icons are already inlined into `lib/client.js`.

## Layout

| path | what |
|---|---|
| `lib/client.js`, `lib/index.js` | built bundle: browser module + host proxy |
| `cordis.patch.yml` | bundle layer: inserts the `ui-theme-helldivers` row |
| `locale/`, `icon.svg` | Plugin Manager display metadata |
| `helldivers-hud.js` | war data engine, canvas galaxy map, panel rendering |
| `helldivers-brand.js` | sidebar brand swap |
| `helldivers-*.css` | shell theme, HUD atmosphere, panel styles |
| `helldivers-war-host.js` | host half: official API proxy + normaliser |
| `planet-names.json`, `galaxy-data.json` | bundled names and sector / effect tables |
| `scripts/`, `tests/` | build, asset prep, preview harness, test harness |

## Licence & notices

The plugin's own code and original artwork are MIT-licensed — see [LICENSE](LICENSE). *Helldivers 2* game assets, names and third-party data are covered in [NOTICE.md](NOTICE.md): this is an unofficial fan project, not affiliated with Arrowhead Game Studios or Sony Interactive Entertainment.
