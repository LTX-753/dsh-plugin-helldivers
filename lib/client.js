window.__ModuleLoader__.load({
	id: "dsh-plugin-helldivers",
	factory: () => {
		var module = { exports: {} };
		var exports = module.exports;
		const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&display=swap');
/* ============================================================================
   HELLDIVERS 2 — SUPER EARTH THEME (V2 · research-calibrated)
   ----------------------------------------------------------------------------
   Palette calibrated against the Helldivers II art direction:
     • Super Earth yellow  #FFE900  — the flag/logo/UI accent
     • Alert red-orange    #E8462F  — danger, Automaton hostiles
     • Cool charcoal       #0C0D10 → #1E2026 — the near-black cockpit
     • Off-white           #F2F2F4 — command text
     • Steel blue          #4E9BD8 — friendly/info
   Light mode = a cool "briefing dossier" paper. Dark mode = the cockpit.
   ========================================================================== */

/* ---- 1.1 STATIC PALETTE — LIGHT (cool briefing paper) ---- */
html body {
  --dsw-static-deepseek-50:  #FFF9C4;
  --dsw-static-deepseek-100: #FFF176;
  --dsw-static-deepseek-200: #FFEE58;
  --dsw-static-deepseek-300: #FFEB3B;
  --dsw-static-deepseek-400: #FFE900;
  --dsw-static-deepseek-450: #F5DE00;
  --dsw-static-deepseek-500: #E8CE00;
  --dsw-static-deepseek-600: #C9B100;
  --dsw-static-deepseek-700-delete: #A08E00;
  --dsw-static-deepseek-800: #6E6200;
  --dsw-static-deepseek-900: #3A3400;

  --dsw-static-blue-50:  #E9F3FB;
  --dsw-static-blue-50p: #E6F1FA;
  --dsw-static-blue-75:  #DFECF8;
  --dsw-static-blue-100: #D2E5F5;
  --dsw-static-blue-300: #9CC6EC;
  --dsw-static-blue-400: #6FAFE2;
  --dsw-static-blue-450: #5FA6DE;
  --dsw-static-blue-500: #4E9BD8;
  --dsw-static-blue-600: #3F7FAF;
  --dsw-static-blue-800: #315E80;
  --dsw-static-blue-900: #234259;
  --dsw-static-blue-950: #182C3B;

  --dsw-static-green-100: #E3F6D8;
  --dsw-static-green-400: #86D86A;
  --dsw-static-green-500: #63C24A;
  --dsw-static-green-900: #23441B;

  --dsw-static-amber-100: #FFEEC9;
  --dsw-static-amber-400: #FFC04D;
  --dsw-static-amber-500: #FFA100;
  --dsw-static-amber-600: #E08A0E;
  --dsw-static-amber-900: #4A2E06;

  --dsw-static-red-50:  #FDECEA;
  --dsw-static-red-100: #FBD2CE;
  --dsw-static-red-400: #F26A5A;
  --dsw-static-red-500: #E8462F;
  --dsw-static-red-600: #D42E1B;
  --dsw-static-red-900: #55130C;

  --dsw-static-neutral-00:   #FFFFFF;
  --dsw-static-neutral-50:   #F7F6F3;
  --dsw-static-neutral-100:  #ECE9E4;
  --dsw-static-neutral-150:  #E3E0DA;
  --dsw-static-neutral-200:  #D5D2CA;
  --dsw-static-neutral-250:  #C7C3B9;
  --dsw-static-neutral-300:  #AFAC9F;
  --dsw-static-neutral-400:  #8B887B;
  --dsw-static-neutral-500:  #716E63;
  --dsw-static-neutral-550:  #5F5C52;
  --dsw-static-neutral-600:  #4E4B42;
  --dsw-static-neutral-700:  #3A3831;
  --dsw-static-neutral-800:  #292723;
  --dsw-static-neutral-850:  #1D1B18;
  --dsw-static-neutral-900:  #12110E;
  --dsw-static-neutral-1000: #000000;

  --dsw-static-neutral-bluish-00:   #FFFFFF;
  --dsw-static-neutral-bluish-50:   #F7F8FA;
  --dsw-static-neutral-bluish-60:   #F3F4F7;
  --dsw-static-neutral-bluish-75:   #EDEFF3;
  --dsw-static-neutral-bluish-100:  #E4E7EC;
  --dsw-static-neutral-bluish-150:  #DADDE4;
  --dsw-static-neutral-bluish-200:  #CBD0D9;
  --dsw-static-neutral-bluish-300:  #AFB4BF;
  --dsw-static-neutral-bluish-400:  #8B909B;
  --dsw-static-neutral-bluish-500:  #737882;
  --dsw-static-neutral-bluish-600:  #5A5F68;
  --dsw-static-neutral-bluish-700:  #43474F;
  --dsw-static-neutral-bluish-750:  #33373E;
  --dsw-static-neutral-bluish-800:  #25282E;
  --dsw-static-neutral-bluish-850:  #1A1C21;
  --dsw-static-neutral-bluish-875:  #121317;
  --dsw-static-neutral-bluish-900:  #0D0E11;
  --dsw-static-neutral-bluish-950:  #08090B;
  --dsw-static-neutral-bluish-1000: #000000;

  --dsw-alias-brand-primary: #E8CE00;
  --dsw-alias-brand-text: #8A7600;
  --dsw-alias-brand-primary-invert: #0C0D10;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #E8CE00;
  --dsw-alias-button-primary-fill: #FFE900;
  --dsw-alias-button-primary-hover: #F0D900;
  --dsw-alias-button-primary-dimmed: #FFF3A8;
  --dsw-alias-button-info-fill: #FFE900;
  --dsw-alias-button-info-hover: #F0D900;
  --dsw-alias-label-primary-foreground: #0C0D10;
  --dsw-alias-state-business-primary: #B08A00;
  --dsw-alias-state-business-tertiary: #FFF3A8;
  --dsw-alias-interactive-bg-hover-accent: rgba(232, 206, 0, 0.14);
  --dsw-specific-sidebar-nav-item-active-accent: #E8CE00;
}

/* ---- 1.2 STATIC PALETTE — DARK (the cockpit) ---- */
html body[data-ds-dark-theme] {
  --dsw-static-deepseek-50:  #FFF9C4;
  --dsw-static-deepseek-100: #FFF176;
  --dsw-static-deepseek-200: #FFEE58;
  --dsw-static-deepseek-300: #FFEB3B;
  --dsw-static-deepseek-400: #FFE900;
  --dsw-static-deepseek-450: #F5DE00;
  --dsw-static-deepseek-500: #E8CE00;
  --dsw-static-deepseek-600: #C9B100;
  --dsw-static-deepseek-700-delete: #A08E00;
  --dsw-static-deepseek-800: #6E6200;
  --dsw-static-deepseek-900: #3A3400;

  --dsw-static-blue-50:  #E9F3FB;
  --dsw-static-blue-50p: #E6F1FA;
  --dsw-static-blue-75:  #DFECF8;
  --dsw-static-blue-100: #D2E5F5;
  --dsw-static-blue-300: #9CC6EC;
  --dsw-static-blue-400: #6FAFE2;
  --dsw-static-blue-450: #5FA6DE;
  --dsw-static-blue-500: #4E9BD8;
  --dsw-static-blue-600: #3F7FAF;
  --dsw-static-blue-800: #315E80;
  --dsw-static-blue-900: #234259;
  --dsw-static-blue-950: #182C3B;

  --dsw-static-green-100: #E3F6D8;
  --dsw-static-green-400: #86D86A;
  --dsw-static-green-500: #63C24A;
  --dsw-static-green-900: #23441B;

  --dsw-static-amber-100: #FFEEC9;
  --dsw-static-amber-400: #FFC04D;
  --dsw-static-amber-500: #FFA100;
  --dsw-static-amber-600: #E08A0E;
  --dsw-static-amber-900: #4A2E06;

  --dsw-static-red-50:  #FDECEA;
  --dsw-static-red-100: #FBD2CE;
  --dsw-static-red-400: #F26A5A;
  --dsw-static-red-500: #E8462F;
  --dsw-static-red-600: #D42E1B;
  --dsw-static-red-900: #55130C;

  --dsw-static-neutral-00:   #FFFFFF;
  --dsw-static-neutral-50:   #F2F2F4;
  --dsw-static-neutral-100:  #C7C8CC;
  --dsw-static-neutral-150:  #B5B7BB;
  --dsw-static-neutral-200:  #A4A6AB;
  --dsw-static-neutral-250:  #929499;
  --dsw-static-neutral-300:  #82848A;
  --dsw-static-neutral-400:  #61646C;
  --dsw-static-neutral-500:  #494C55;
  --dsw-static-neutral-550:  #41444C;
  --dsw-static-neutral-600:  #3A3D45;
  --dsw-static-neutral-700:  #2E3138;
  --dsw-static-neutral-800:  #1E2026;
  --dsw-static-neutral-850:  #18191E;
  --dsw-static-neutral-900:  #0F1013;
  --dsw-static-neutral-1000: #000000;

  --dsw-static-neutral-bluish-00:   #FFFFFF;
  --dsw-static-neutral-bluish-50:   #F2F2F4;
  --dsw-static-neutral-bluish-60:   #E6E6E8;
  --dsw-static-neutral-bluish-75:   #D8D9DC;
  --dsw-static-neutral-bluish-100:  #C7C8CC;
  --dsw-static-neutral-bluish-150:  #B5B7BB;
  --dsw-static-neutral-bluish-200:  #A4A6AB;
  --dsw-static-neutral-bluish-300:  #82848A;
  --dsw-static-neutral-bluish-400:  #61646C;
  --dsw-static-neutral-bluish-500:  #494C55;
  --dsw-static-neutral-bluish-600:  #3A3D45;
  --dsw-static-neutral-bluish-700:  #2E3138;
  --dsw-static-neutral-bluish-750:  #25272E;
  --dsw-static-neutral-bluish-800:  #1E2026;
  --dsw-static-neutral-bluish-850:  #18191E;
  --dsw-static-neutral-bluish-875:  #131418;
  --dsw-static-neutral-bluish-900:  #0F1013;
  --dsw-static-neutral-bluish-950:  #0C0D10;
  --dsw-static-neutral-bluish-1000: #000000;

  --dsw-alias-brand-primary: #FFE900;
  --dsw-alias-brand-text: #FFE900;
  --dsw-alias-brand-primary-invert: #0C0D10;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #FFE900;
  --dsw-alias-button-primary-fill: #FFE900;
  --dsw-alias-button-primary-hover: #FFF24D;
  --dsw-alias-button-primary-dimmed: #6E6200;
  --dsw-alias-button-info-fill: #FFE900;
  --dsw-alias-button-info-hover: #FFF24D;
  --dsw-alias-label-primary-foreground: #0C0D10;
  --dsw-alias-state-business-primary: #FFE900;
  --dsw-alias-state-business-tertiary: #3A3400;
  --dsw-alias-interactive-bg-hover-accent: rgba(255, 233, 0, 0.14);
  --dsw-specific-sidebar-nav-item-active-accent: #FFE900;
}

/* Yellow-tinted scrollbar thumbs */
html body {
  --dsw-alias-scrollbar-bg-l1: #3A3D28;
  --dsw-alias-scrollbar-bg-l2: #4A4D32;
  --dsw-alias-scrollbar-hover-l1: #8A7A00;
  --dsw-alias-scrollbar-hover-l2: #8A7A00;
}

/* ============================================================================
   HELLDIVERS 2 — PART 2: UI STYLE (V3 · durable, stable selectors only)
   ----------------------------------------------------------------------------
   Research-calibrated: condensed industrial type (Rajdhani), angular
   cut-corner surfaces, uppercase tracked command labels, chamfered primary
   buttons, dot-grid + vignette HUD texture, and hazard-stripe accents.

   DURABILITY RULE: this sheet must survive frontend rebuilds, so it uses ONLY
   stable hooks — design-token names, element selectors, and 'html'/'body'
   pseudo-elements. Build-hashed CSS-module classes (e.g. '_primary_xxxx_38')
   are content-hashed and change on every rebuild; the one hashed rule below is
   a pure progressive enhancement that silently no-ops when the hash moves.
   ========================================================================== */

/* ---- 2.1 Typography: condensed industrial / military face ---- */
/* Declared on 'body' (not ':root'): a body-level declaration outranks the
   inherited ':root' value for body's whole subtree regardless of source order. */
body {
  --dsw-font-family: "Rajdhani", "Bahnschrift", "Arial Narrow",
    "Roboto Condensed", "Segoe UI", sans-serif;
  --ds-font-family-code: "Cascadia Code", "JetBrains Mono", Consolas,
    "SF Mono", Menlo, monospace;
  letter-spacing: 0.01em;
}

/* Headings read as stencilled command text; top headers carry the HD2 slant */
h1, h2, h3, h4, h5, h6 {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
}
h1, h2 {
  font-style: italic;
}

/* ---- 2.2 Shape: angular, cut-corner surfaces ---- */
* {
  border-radius: 2px !important;
}

/* Keep genuinely circular controls round */
[class*="dot"],
[class*="Dot"],
[class*="avatar"],
[class*="Avatar"],
[class*="spinner"],
[class*="Spinner"],
[class*="circle"],
[class*="Circle"],
input[type="radio"] {
  border-radius: 50% !important;
}

/* ---- 2.3 Chrome: uppercase tracked action labels ---- */
button {
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
}

/* User-authored search snippets keep their original case */
button[class*="searchResult"] {
  text-transform: none;
  letter-spacing: normal;
  font-weight: 400;
}

input,
select {
  letter-spacing: 0.02em;
}

/* ---- 2.4 HUD atmosphere: dot-grid + vignette ---- */
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 2147483646;
  pointer-events: none;
  background-image: radial-gradient(rgba(255, 233, 0, 0.05) 1px, transparent 1px);
  background-size: 18px 18px;
}

body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 2147483645;
  pointer-events: none;
  background: radial-gradient(
    120% 90% at 50% 40%,
    transparent 55%,
    rgba(0, 0, 0, 0.32) 100%
  );
}

/* ---- 2.5 Hazard accents (stable hooks, no build hashes) ---- */
/* Super Earth hazard stripe pinned to the top of the viewport */
html::before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  z-index: 2147483647;
  pointer-events: none;
  background: repeating-linear-gradient(
    -45deg,
    #FFE900 0 9px,
    #0C0D10 9px 18px
  );
}

/* Sidebar brand row: tracked command text (element-level, hash-independent) */
body > div button[class*="rand"],
body > div [class*="brand"] {
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-weight: 700;
}

/* ---- 2.6 Primary action: chamfered Super Earth button with HUD glow ---- */
/* Progressive enhancement keyed on the current build hash. If a later rebuild
   changes the suffix the rule simply stops matching — nothing breaks. */
._primary_cfgyt_38,
._primary_kz6gm_38 {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
  clip-path: polygon(
    9px 0,
    100% 0,
    100% calc(100% - 9px),
    calc(100% - 9px) 100%,
    0 100%,
    0 9px
  );
  filter: drop-shadow(0 0 6px rgba(255, 233, 0, 0.28));
}

._primary_cfgyt_38:hover:not(:disabled),
._primary_kz6gm_38:hover:not(:disabled) {
  filter: drop-shadow(0 0 12px rgba(255, 233, 0, 0.5));
}

/* ---- 2.7 Focus ring: yellow HUD outline ---- */
:focus-visible {
  outline: 1px solid #FFE900 !important;
  outline-offset: 1px;
}

/* ============================================================================
   HELLDIVERS 2 — PART 3: GALACTIC WAR HUD (floating DSS ball + panel)
   ----------------------------------------------------------------------------
   Collapsed state is a floating "Democracy Space Station" orb showing the live
   Helldiver count; clicking it opens the full war panel. Data comes from the
   game's own API through the host half of this plugin.

   Everything is scoped under #hd2hud (or the hd2-* brand classes) so nothing
   can collide with application styles, and nothing depends on build-hashed
   CSS-module class names.

   Icons are the game's own textures: tools/filediver pulls them out of the
   install, _prepare-icons.py crops them to white-on-alpha masks, and
   build-theme.ps1 inlines them as base64 at the icon marker below.
   Masks are applied with 'mask' (not 'background') so they take their colour
   from CSS and can follow the light/dark theme.
   ========================================================================== */

/* ---- root: a bare fixed anchor; the ball or the panel fills it ---- */
#hd2hud,
#hd2hud * { box-sizing: border-box; }

#hd2hud {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 2147483000;
  font-family: "Rajdhani", "Bahnschrift", "Arial Narrow", "Segoe UI", sans-serif;
  font-size: 12px;
  line-height: 1.35;
  letter-spacing: 0.02em;
  color: #F2F2F4;
}

#hd2hud[data-mode="ball"] .hd2-panel { display: none; }
#hd2hud[data-mode="panel"] .hd2-ball { display: none; }

/* ============================================================================
   FLOATING DSS BALL
   ========================================================================== */

.hd2-ball {
  all: unset;
  position: relative;
  display: block;
  width: 64px;
  height: 64px;
  cursor: pointer;
  border-radius: 50% !important;
  background:
    radial-gradient(circle at 50% 38%, #22242B 0%, #0C0D10 68%);
  border: 1.5px solid rgba(255, 233, 0, 0.6);
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.75),
    0 6px 20px rgba(0, 0, 0, 0.55),
    0 0 12px rgba(255, 233, 0, 0.18);
  animation: hd2-beacon 3s ease-in-out infinite;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.hd2-ball:hover {
  transform: translateY(-2px) scale(1.03);
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.75),
    0 8px 24px rgba(0, 0, 0, 0.6),
    0 0 24px rgba(255, 233, 0, 0.5);
}

.hd2-ball:active { transform: translateY(0) scale(0.98); }

@keyframes hd2-beacon {
  0%, 100% {
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.75), 0 6px 20px rgba(0, 0, 0, 0.55), 0 0 10px rgba(255, 233, 0, 0.16);
  }
  50% {
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.75), 0 6px 20px rgba(0, 0, 0, 0.55), 0 0 26px rgba(255, 233, 0, 0.46);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hd2-ball { animation: none; }
}

/* the real Super Earth emblem, rendered as a mask so it takes our colour */
#hd2hud .hd2-orb-icon {
  position: absolute;
  inset: 7px;
  width: auto;
  height: auto;
  background-color: #FFE900;
  -webkit-mask: var(--hd2-ico) center / contain no-repeat;
          mask: var(--hd2-ico) center / contain no-repeat;
}

/* live Helldiver count riding under the orb */
.hd2-badge {
  position: absolute;
  left: 50%;
  bottom: -8px;
  transform: translateX(-50%);
  padding: 0 6px;
  background: #FFE900;
  color: #0C0D10;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 14px;
  white-space: nowrap;
  border-radius: 2px !important;
  font-variant-numeric: tabular-nums;
}
.hd2-badge[hidden] { display: none; }

/* ============================================================================
   WAR PANEL
   ========================================================================== */

.hd2-panel {
  display: flex;
  flex-direction: column;
  width: 348px;
  max-height: min(74vh, 720px);
  background: #0C0D10;
  border: 1px solid rgba(255, 233, 0, 0.42);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.75), 0 10px 30px rgba(0, 0, 0, 0.6);
  border-radius: 0 !important;
  overflow: hidden;
}

.hd2-stripe {
  flex: none;
  height: 5px;
  background: repeating-linear-gradient(-45deg, #FFE900 0 8px, #0C0D10 8px 16px);
}

.hd2-head {
  flex: none;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 9px;
  background: linear-gradient(180deg, rgba(255, 233, 0, 0.1), rgba(255, 233, 0, 0));
  border-bottom: 1px solid rgba(255, 233, 0, 0.28);
}

.hd2-star { color: #FFE900; font-size: 13px; line-height: 1; }

.hd2-title {
  flex: 1;
  min-width: 0;
  font-weight: 700;
  font-size: 12.5px;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: #FFE900;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hd2-btn {
  flex: none;
  all: unset;
  cursor: pointer;
  min-width: 20px;
  height: 20px;
  padding: 0 4px;
  display: inline-grid;
  place-items: center;
  color: #C7C8CC;
  border: 1px solid rgba(255, 233, 0, 0.35);
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  text-align: center;
}
.hd2-btn:hover { color: #0C0D10; background: #FFE900; }

.hd2-body {
  overflow-y: auto;
  overflow-x: hidden;
  padding: 8px 9px 9px;
}

.hd2-sec { margin-bottom: 9px; }
.hd2-sec:last-child { margin-bottom: 0; }

.hd2-label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 6px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 10px;
  font-weight: 700;
  color: #FFE900;
  border-bottom: 1px solid rgba(255, 233, 0, 0.22);
  padding-bottom: 2px;
  margin-bottom: 5px;
}
.hd2-label > span:last-child { color: #82848A; letter-spacing: 0.06em; }

.hd2-brief { color: #C7C8CC; font-size: 11px; margin-bottom: 5px; }

.hd2-task {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 3px;
  font-size: 11px;
}
.hd2-task .hd2-mark { flex: none; font-weight: 700; }
.hd2-task .hd2-pname { flex: 1; min-width: 0; }
.hd2-ok { color: #86D86A; }
.hd2-pending { color: #FFA100; }

.hd2-kv {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  padding: 1px 0;
}
.hd2-kv > span { color: #82848A; text-transform: uppercase; letter-spacing: 0.06em; }
.hd2-kv > b { color: #FFFFFF; font-weight: 700; font-variant-numeric: tabular-nums; }

.hd2-row { margin-bottom: 6px; }
.hd2-row:last-child { margin-bottom: 0; }
.hd2-rowtop {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 6px;
}
.hd2-pname {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 11.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hd2-faction { flex: none; font-size: 10px; font-weight: 700; letter-spacing: 0.1em; }
.hd2-bar {
  position: relative;
  height: 6px;
  margin-top: 3px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}
.hd2-bar > i { display: block; height: 100%; }
.hd2-meta {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: 2px;
  font-size: 10px;
  color: #82848A;
  font-variant-numeric: tabular-nums;
}

.hd2-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
  padding-top: 5px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 10px;
  color: #61646C;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.hd2-live { display: inline-flex; align-items: center; gap: 5px; }
.hd2-dot { width: 6px; height: 6px; border-radius: 50% !important; background: #86D86A; flex: none; }
.hd2-err { color: #F26A5A; font-weight: 700; }
.hd2-muted { color: #61646C; }

@media (max-width: 720px) {
  .hd2-panel { width: min(300px, calc(100vw - 24px)); }
}

/* ============================================================================
   SIDEBAR BRAND (driven by helldivers-brand.js)
   The whale mark becomes the Helldivers badge taken straight out of the game;
   the DeepSeek vector wordmark becomes the HELLDIVERS callsign.
   ========================================================================== */

.hd2-emblem {
  display: block;
  flex: none;
  width: 21px;
  height: 21px;
  background: var(--hd2-img) center / contain no-repeat;
}

.hd2-wordmark {
  display: inline-block;
  flex: none;
  font-family: "Rajdhani", "Bahnschrift", "Arial Narrow", "Segoe UI", sans-serif;
  font-weight: 700;
  font-size: 17px;
  line-height: 24px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #F2F2F4;
  white-space: nowrap;
}
/* The numeral is separated by margin, not by a leading space: HTML collapses
   whitespace at inline-box boundaries unreliably, and an explicit gap is what
   the wordmark lockup wants anyway. */
.hd2-wordmark > b {
  color: #FFE900;
  font-weight: 700;
  margin-left: 0.34em;
}

/* Light theme: pure Super Earth yellow loses contrast on paper, so the marks
   and the accent numeral step down to a deeper gold. */
body:not([data-ds-dark-theme]) .hd2-emblem { background-color: #8A7600; }
body:not([data-ds-dark-theme]) .hd2-wordmark { color: #24262B; }
body:not([data-ds-dark-theme]) .hd2-wordmark > b { color: #8A7600; }

/* ============================================================================
   银河星图 / STAR MAP
   Every planet the war reports, at its real galactic position. Each world is a
   node: dark core, owner-coloured ring, size = Helldivers fighting there, soft
   halo when contested, name underneath. Symbology is written in CSS pixels and
   converted to map units through --hd2u (frame) and --hd2ik (zoom), so pushing
   in spreads the galaxy out and reveals more names instead of inflating blobs.
   ========================================================================== */

#hd2hud .hd2-map {
  position: relative;
  margin: 0 0 8px;
  border: 1px solid rgba(255, 233, 0, 0.22);
  background: #07080B;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}
#hd2hud .hd2-map-svg {
  --hd2u: 1;
  --hd2ik: 1;
  --hd2ig: 1;
  --hd2iw: 1;
  --hd2lab: 7.4;
  display: block;
  width: 100%;
  height: auto;
  touch-action: none;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
}
#hd2hud .hd2-map-svg.hd2-grabbing { cursor: grabbing; }

#hd2hud .hd2-map-grid line { stroke: rgba(255, 233, 0, 0.07); stroke-width: 0.6; }

/* ---- supply lines ---- */
#hd2hud .hd2-map-links { pointer-events: none; }
#hd2hud .hd2-map-link,
#hd2hud .hd2-map-link-hot {
  stroke-width: calc(0.6px * var(--hd2u) * var(--hd2ig));
  stroke-linecap: round;
}
#hd2hud .hd2-map-link { stroke: rgba(255, 255, 255, 0.10); }
#hd2hud .hd2-map-link-hot { stroke: rgba(255, 255, 255, 0.30); }

/* ---- planet glyphs ---- */
#hd2hud .hd2-map-planets { pointer-events: none; }
#hd2hud .hd2-map-glow {
  r: calc(var(--hd2r) * var(--hd2u) * var(--hd2iw));
  pointer-events: none;
}
#hd2hud .hd2-map-glow-dim { opacity: 0.42; }
#hd2hud .hd2-map-planet {
  r: calc(var(--hd2r) * var(--hd2u) * var(--hd2ig));
  fill: #0A0B0F;
  stroke-width: calc(1.3px * var(--hd2u) * var(--hd2ig));
  pointer-events: none;
}
#hd2hud .hd2-map-core {
  r: calc(var(--hd2r) * var(--hd2u) * var(--hd2ig));
  pointer-events: none;
}
#hd2hud .hd2-map-home {
  r: calc(var(--hd2r) * var(--hd2u) * var(--hd2ig));
  fill: none;
  stroke: #FFE900;
  stroke-width: calc(1px * var(--hd2u) * var(--hd2ig));
  stroke-dasharray: calc(2px * var(--hd2u) * var(--hd2ig)) calc(2px * var(--hd2u) * var(--hd2ig));
  opacity: 0.85;
  pointer-events: none;
}

/* Major Order targets breathe */
#hd2hud .hd2-map-mo {
  r: calc(var(--hd2r) * var(--hd2u) * var(--hd2ig));
  fill: none;
  stroke: #FFE900;
  stroke-width: calc(1.5px * var(--hd2u) * var(--hd2ig));
  animation: hd2-mo-pulse 2.6s ease-in-out infinite;
  pointer-events: none;
}
@keyframes hd2-mo-pulse {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 1; }
}

/* defense alerts throb — the most urgent thing on the board */
#hd2hud .hd2-map-alert {
  r: calc(var(--hd2r) * var(--hd2u) * var(--hd2ig));
  fill: none;
  stroke-width: calc(1.8px * var(--hd2u) * var(--hd2ig));
  animation: hd2-alert-pulse 1.6s ease-in-out infinite;
  pointer-events: none;
}
@keyframes hd2-alert-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.25; }
}

@media (prefers-reduced-motion: reduce) {
  #hd2hud .hd2-map-mo,
  #hd2hud .hd2-map-alert,
  #hd2hud .hd2-map-sel { animation: none; }
}

/* ---- enemy push vectors ---- */
#hd2hud .hd2-map-attacks { pointer-events: none; }
#hd2hud .hd2-map-attack {
  stroke: rgba(242, 106, 90, 0.62);
  stroke-width: calc(1.1px * var(--hd2u) * var(--hd2ig));
  stroke-dasharray: calc(3.2px * var(--hd2u) * var(--hd2ig)) calc(2.6px * var(--hd2u) * var(--hd2ig));
  stroke-linecap: round;
}

/* ---- the DSS: a gold diamond on the world it orbits ---- */
#hd2hud .hd2-map-dss { pointer-events: none; }
#hd2hud .hd2-map-dss-mark {
  transform-box: view-box;
  transform-origin: 0 0;
  transform: scale(calc(var(--hd2u) * var(--hd2ig)));
  fill: rgba(255, 233, 0, 0.14);
  stroke: #FFE900;
  stroke-width: 1.3px;
  animation: hd2-dss-pulse 2.4s ease-in-out infinite;
}
@keyframes hd2-dss-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}
/* ---- progress arcs: liberation / defense around the world it applies to ----
   The path is authored in CSS pixels around the planet's own origin and scaled
   into map units here, so it tracks the glyph exactly at any zoom. */
#hd2hud .hd2-map-arcs { pointer-events: none; }
#hd2hud .hd2-map-arc {
  transform-box: view-box;
  transform-origin: 0 0;
  transform: scale(calc(var(--hd2u) * var(--hd2ig)));
  fill: none;
  stroke-width: var(--hd2sw, 1.9px);
  stroke-linecap: round;
  opacity: 0.95;
}

/* ---- names: always drawn, revealed by zoom tier ---- */
#hd2hud .hd2-map-labels { pointer-events: none; }
#hd2hud .hd2-map-label {
  font-family: "Rajdhani", "Bahnschrift", "Arial Narrow", "Microsoft YaHei", sans-serif;
  font-size: calc(var(--hd2lab) * var(--hd2u) * var(--hd2ik) * 1px);
  font-weight: 600;
  letter-spacing: 0.02em;
  paint-order: stroke;
  stroke: #06070A;
  stroke-width: calc(2.1px * var(--hd2u) * var(--hd2ik));
  stroke-linejoin: round;
  transform: translateY(calc((var(--hd2lab) * 0.72px + 3.4px) * var(--hd2u) * var(--hd2ik)));
  opacity: 0;
  transition: opacity 0.18s ease;
}
#hd2hud .hd2-map-svg[data-zoom="1"] .hd2-lv0 { opacity: 1; }
#hd2hud .hd2-map-svg[data-zoom="2"] .hd2-lv0,
#hd2hud .hd2-map-svg[data-zoom="2"] .hd2-lv1 { opacity: 1; }
#hd2hud .hd2-map-svg[data-zoom="3"] .hd2-map-label { opacity: 1; }
#hd2hud .hd2-lv1 { fill-opacity: 0.92; }
#hd2hud .hd2-lv2 { fill-opacity: 0.8; }

/* ---- pointer target ---- */
#hd2hud .hd2-map-hit {
  r: calc(7px * var(--hd2u) * var(--hd2ig));
  fill: #FFE900;
  fill-opacity: 0;
  stroke: #FFE900;
  stroke-opacity: 0;
  stroke-width: calc(0.9px * var(--hd2u) * var(--hd2ig));
  cursor: pointer;
  pointer-events: all;
}
#hd2hud .hd2-map-hit:hover { fill-opacity: 0.13; stroke-opacity: 0.8; }

/* selection ring */
#hd2hud .hd2-map-sel {
  r: calc(var(--hd2r) * var(--hd2u) * var(--hd2ig));
  fill: none;
  stroke: #FFE900;
  stroke-width: calc(1.5px * var(--hd2u) * var(--hd2ig));
  animation: hd2-sel-pulse 1.8s ease-in-out infinite;
  pointer-events: none;
}
@keyframes hd2-sel-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

/* hover readout: planet, owner and troop count for whatever is under the
   pointer, so the map answers questions instead of just glowing */
#hd2hud .hd2-map-readout {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 3px 7px 2px;
  font-size: 9.5px;
  letter-spacing: 0.04em;
  color: #C7C8CC;
  background: linear-gradient(180deg, rgba(7, 8, 11, 0) 0%, rgba(7, 8, 11, 0.92) 42%);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
}

/* ============================================================================
   阵营态势 / FACTION BALANCE
   ========================================================================== */

#hd2hud .hd2-facbar { margin: 0 0 10px; }
#hd2hud .hd2-facbar-track {
  display: flex;
  height: 7px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}
#hd2hud .hd2-facbar-seg { display: block; height: 100%; transition: width 0.4s ease; }
#hd2hud .hd2-facbar-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 3px 11px;
  margin-top: 5px;
}
#hd2hud .hd2-facbar-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  color: #82848A;
}
#hd2hud .hd2-facbar-dot { width: 6px; height: 6px; border-radius: 50% !important; flex: none; }
#hd2hud .hd2-facbar-name { letter-spacing: 0.06em; }
#hd2hud .hd2-facbar-item > b { color: #FFFFFF; font-variant-numeric: tabular-nums; }

/* ============================================================================
   Polish: faction accent rail on each row, smooth bar growth
   ========================================================================== */

#hd2hud .hd2-row {
  border-left: 2px solid rgba(255, 255, 255, 0.12);
  padding-left: 7px;
  margin-left: -9px;
  transition: border-color 0.25s ease;
}
#hd2hud .hd2-bar > i { transition: width 0.5s ease; }

/* ============================================================================
   星图交互 / INTERACTIVE STAR MAP
   Wheel to zoom, drag to pan, click a planet for its dossier, ⤢ for the
   full-screen strategic view.
   ========================================================================== */

/* control cluster: top-right inside the frame */
#hd2hud .hd2-map-ctrl {
  position: absolute;
  top: 5px;
  right: 5px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 3px;
}
#hd2hud .hd2-map-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 19px;
  height: 19px;
  padding: 0 4px;
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  color: #E6E7EA;
  background: rgba(8, 9, 12, 0.85);
  border: 1px solid rgba(255, 233, 0, 0.35);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}
#hd2hud .hd2-map-btn:hover,
#hd2hud .hd2-map-btn:focus-visible {
  color: #0A0B0E;
  background: #FFE900;
  border-color: #FFE900;
  outline: none;
}
#hd2hud .hd2-map-scale {
  min-width: 32px;
  text-align: center;
  font-size: 9px;
  letter-spacing: 0.06em;
  color: #82848A;
  font-variant-numeric: tabular-nums;
}

/* planet dossier */
#hd2hud .hd2-map-detail {
  display: none;
  position: absolute;
  left: 5px;
  right: 5px;
  bottom: 22px;
  z-index: 4;
  padding: 6px 8px 7px;
  background: rgba(8, 9, 12, 0.96);
  border: 1px solid rgba(255, 233, 0, 0.4);
  border-left: 2px solid #FFE900;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.6);
}
#hd2hud .hd2-map-detail-on { display: block; }
#hd2hud .hd2-map-detail-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 4px;
  margin-bottom: 4px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
#hd2hud .hd2-map-detail-name {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #FFFFFF;
}
#hd2hud .hd2-map-detail-grid {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 10px;
}
#hd2hud .hd2-map-detail-row { display: contents; }
#hd2hud .hd2-map-detail-k {
  font-size: 9px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #82848A;
  white-space: nowrap;
}
#hd2hud .hd2-map-detail-v {
  font-size: 10px;
  color: #F2F2F4;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
#hd2hud .hd2-map-tag {
  display: inline-block;
  margin-top: 5px;
  padding: 2px 5px;
  font-size: 9px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}
#hd2hud .hd2-map-tag + .hd2-map-tag { margin-left: 4px; }
#hd2hud .hd2-tag-mo {
  color: #FFE900;
  background: rgba(255, 233, 0, 0.1);
  border: 1px solid rgba(255, 233, 0, 0.45);
}
#hd2hud .hd2-tag-alert {
  color: #F26A5A;
  background: rgba(242, 106, 90, 0.1);
  border: 1px solid rgba(242, 106, 90, 0.5);
}
#hd2hud .hd2-map-nb {
  display: flex;
  flex-wrap: wrap;
  gap: 3px 4px;
  margin-top: 5px;
}
#hd2hud .hd2-map-nb-title {
  width: 100%;
  font-size: 8.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #82848A;
}
#hd2hud .hd2-map-nb-item {
  padding: 1px 4px;
  font-size: 9.5px;
  color: #C7C8CC;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.09);
}

/* ============================================================================
   全屏星图 / FULL-SCREEN STRATEGIC MAP
   ========================================================================== */

#hd2hud .hd2-overlay {
  position: fixed;
  inset: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background: rgba(4, 5, 7, 0.88);
}
#hd2hud .hd2-overlay-panel {
  display: flex;
  flex-direction: column;
  width: min(94vw, 88vh);
  max-height: 94vh;
  background: #0C0D10;
  border: 1px solid rgba(255, 233, 0, 0.45);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.8), 0 24px 60px rgba(0, 0, 0, 0.72);
}
#hd2hud .hd2-overlay-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 8px;
  background: rgba(255, 233, 0, 0.06);
  border-bottom: 1px solid rgba(255, 233, 0, 0.24);
}
#hd2hud .hd2-overlay-title {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #FFE900;
}
#hd2hud .hd2-overlay-close { min-width: 22px; height: 22px; font-size: 12px; }
#hd2hud .hd2-map-full {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin: 0;
  border: none;
}
#hd2hud .hd2-map-full .hd2-map-svg {
  flex: 1;
  min-height: 0;
  width: 100%;
  height: 100%;
}
#hd2hud .hd2-map-full .hd2-map-detail {
  left: auto;
  right: 10px;
  width: 300px;
}
#hd2hud .hd2-map-full .hd2-map-readout { font-size: 10.5px; padding: 5px 9px 3px; }

@media (prefers-reduced-motion: reduce) {
  #hd2hud .hd2-map-sel { animation: none; }
}

body:not([data-ds-dark-theme]) #hd2hud .hd2-map-detail { background: #FFFFFF; box-shadow: 0 8px 22px rgba(0, 0, 0, 0.18); }
body:not([data-ds-dark-theme]) #hd2hud .hd2-map-detail-name { color: #0C0D10; }
body:not([data-ds-dark-theme]) #hd2hud .hd2-map-detail-v { color: #1E2026; }
body:not([data-ds-dark-theme]) #hd2hud .hd2-map-btn { background: #FFFFFF; color: #1E2026; }

/* ============================================================================
   游戏素材 / ASSETS EXTRACTED FROM THE GAME
   Icons come out of the install with tools/filediver, are cropped to their
   content box by _prepare-icons.py, and are base64-inlined below by
   build-theme.ps1. Masks are pure white + alpha so the theme can tint them.
   ========================================================================== */

.hd2-ico {
  display: inline-block;
  flex: none;
  width: 1em;
  height: 1em;
  background-color: currentColor;
  -webkit-mask: var(--hd2-ico) center / contain no-repeat;
          mask: var(--hd2-ico) center / contain no-repeat;
  vertical-align: -0.15em;
}
.hd2-img {
  display: inline-block;
  flex: none;
  width: 1em;
  height: 1em;
  background: var(--hd2-img) center / contain no-repeat;
  vertical-align: -0.15em;
}

/* generated per-icon variable rules — replaced at build time */
.hd2-ico-close{--hd2-ico:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACYAAAAlCAYAAAAuqZsAAAABSUlEQVR42tVY0Q7CIAzsfPa3yOoXq9+1xJcuqS84kQRGuRK3JmTGsPNoa690UlWqGMfng3xtH1dVSyvo17iyz7o4wQ2lfTVSi/4aO5PS+BuhlVj+cgrCIKmlgM17xEqkUM+ZcUs55UmODbghJxYqbkbIsRFzy7mel1tzjjsOux36AtSiKxHdk5qU16l73NNnnS6vhdUFK3e9gIAIKUkPiCZraq+4PLxOHv8kD+NWSeJ/kqoR88g5U05ZiI32XLVA04Dq7aIaI/TORWetHcIKEFot4m+VJAEkTHok6ZShPGTyH7JcIP0U3M+dSpIOKeIM1ql1RNsTwJxCG8XF65Y0orXeyF0cBiS3bDjyiN9hBoRSGq5vgoayJwzeF16Xnp9Hzi16C6z3UIVRSRKHMZSgkvRZcwST+Bkd3DXjTTszWCKiOT6fTvPXJrw3Emb2YWYs6oEAAAAASUVORK5CYII=)}
.hd2-ico-defend{--hd2-ico:url(data:image/png;base64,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)}
.hd2-img-dss-bomb{--hd2-img:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAAkFBMVEUBAAD6AAAA/gBSAAAoAAAA5wAAFgAApQAAOgAARgAAmgCRAAC3AAAAZQAAxQAAKAAAtgDTAAAAdgBuAAAA1wAAhgAAWwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAXHtYAAAAMHRSTlP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAs3k/wAAACCElEQVR42u2a65KDIAyFY4koSr3R9v0fddG2gNcqkp3tDudP1RnPJwmXKIWEWPAvAECmCPgWAH41QJuj8mfMAEw6GlyZapNShQKUozHIhmtSH2GgEGGyAGjN0XkAmwOQMdkyhp5p3wHoL88sWTjA8vMypANgf7XvVYjBABMppRLJFPNrgSqt1h5R6VtazxDtug9PAVCWU8lxU1DqoSGVL4AtLKujcDN9JplONtIA0HTTPd3IpwXnBtpOAH4bACHYbNr2uZsJggIoqwobngiIAArANSuyQfqnpgBkF6v8zwLUBqBrrLxDpOehvlBUZ2afT+W7XC1XuHuSZ8VbmTgMWFzPi9Qqh6uTkWuYFhSjJBMAxr1IZFaCAkCQ5AmAW5EAHk7KHxQA/yS3PoD8ZnX/AFBrhfMWQDhnxacXcVwpC4tQgDVttaDurIQvINRIXlVuHSuYALjIxVO5qL2/F9kYCaDIgXWpgAZgYtRQA6rfAPDUOKacAgCdceyABFAbR04DMDFKI+BPAJx56nKnAEBjAXWYuWgCECsNOASoUzfKYwDcVkqmQ5/3X4RnFieAajlCB/cP6v45M6ADAL+ZXkgDgNrkkF9IAI4aZ/khAbwIT38SwEB4+dMANOHtTwQAO2yJABAB+/UuMjKyvcxu0T/kZmm35B90N7Zb8A+73SvijngEUALin2c29QNlgSGnIzSatwAAAABJRU5ErkJggg==)}
.hd2-img-dss-eagle{--hd2-img:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAAkFBMVEUBAAD6AAAA/gBSAAAoAAAANgAAgwCRAAC3AAAA5wDTAAAAZABuAAAAxwAA2QAARgAAFgAAKAAAdgAAlQAAVwAAqAAAtgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/RUsHAAAAMHRSTlP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAs3k/wAAACMUlEQVR42u3a6Y6CMBAAYJxOEejJ5fs/6lJZhQJiLdNk3TC/LInzSS9KxuySOLJ/AWTJ4gS+BcCvBobkKOONFcCKWdyzMlldrpIKuHprkN2vFcMnJOoivGwA1fPTcYCtAWSsqBjDyGEPANzlVUpGB2z/XobpAHRX3axCJAMWIaW8FEyyuDuQ1yle/UQ5fKWK7KKg7+EhAIvrMgr/VrAYlkYhYwG28Vj1upsNrYINg41pAHxO05BpFHMHxxZaIIDfBmBGtptWbuxWkZECKU8VU/ecwJ8GuNfqamrAgJk3S8gtLdDCXOgAoGxIAT2knLpFgQst6AADc6CG32jCAPkeaF0667Vc5IFnU0R3UJQ7u4/roXI2xB8C41GXZfs9pB8tAXGAzPZ7SPlDTHoHeg5wIAfuPQS35RDTAWPKfmxYIAf4OGvasdUQAzxXfjZNCUzZn8vWQBSw9UbGGzVPBuPO08cBcnVwzjUsovO2oQ+B8Q1mHs0yP9wfOXkssA5PKEuta28bOg5kQvV9mwthDK+tnZ40ZMBWqMRADUkBK3RKgOflamIRAt0NNoIKqBsNkA4wPbwKAsAuNiRigLclQDpAKHgTRwCea4CEgC0BkgKLfTkBEHQLJad6HnwohM0iHS+EAR1EC4HrQEULgYDlOyH2BJIKyJ5AU2KZCTZNDWcSTKIikXi1osmqUA/hlqzM9RBssjpap7YGgbRQV5tWLQeBvBJY87NYegIncAKxwPnnmd34AdXjGvj+g3DoAAAAAElFTkSuQmCC)}
.hd2-img-dss-lock{--hd2-img:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAAkFBMVEUBAAAA/gD6AABSAAAoAACRAAC3AAAA6ADTAABuAAAAFAAAKAAARwAAZQAA1AAAqAAAygAAOQAAdgAAlAAAtAAAiQAAWwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA++YqZAAAAMHRSTlP//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAs3k/wAAAB6ElEQVR42u2a27KDIAxFjYkgXnv//0892odW64WQ4Ex7hv1kmTFLYAMBmuUHK/sXgOwwJcCvAOinAUNwcnLGAoBmomdUdGVeuFiAYjYG8VlmhieK1ESUrwDK15MegEsAIZoSkYTdzgCMxYuQGA+w/r1IxwFoLB1dRRQN8CHnXG7QoawGrnhr6xPd8EopbCLWe6QCkCk+ZeZVITMMDeOkAFxZVmfNjcMvg0Nn0zEAetmUYyNJDXQDjQmgXwNQFm02Lce+WyiLCjgyq3g3TwIkQAIIABUL4LyAB1hYk7W25uSmRGOi6LZnn/XwT/W89N3sZqJ32FHDBmyu59VefDjpa9DvAqDVAs778cFWSsDJA4C7DtCCV7UKYP2AmwZwAYYaL2BzR1Zz4kPnBbitxLlnAeDi3YgTiiy6YVX+YciJCYCrDNACW2cJoLJ8wE0CuEKAmnBAHRJ/ZlUm4BYEmFqVB2jC4k+tygN0gYCJVVmACwTrHATowgHX76oBf5oQ9sHxLgodB+33jeT9jC7CXHT8bBqyHtTfuaKxrSpek7lZRSu+AYmVFymt2mjucBhW7VWXRHGya5VV78prrig7HI1VW/VFXR1hl6lYPZsYV42deqfv0WM4lNCcVciPVap0n5wACeABpD/P7OoPJOQcBjok2RQAAAAASUVORK5CYII=)}
.hd2-img-dss-move{--hd2-img:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAAkFBMVEUBAAD7AAAA/ADTAAAtAABtAACXAABNAACuAAAAOwAAJgAAUwAA7QAAFQAAQgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlF6zsAAAAMHRSTlP///////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABd9rBbAAACOUlEQVR42u3abZOCIBAAYF72Bbvq///cA7ESJA5xaebu5EPTOI6PLLBsmtKDm/oTgBrWTuADAIwGeCQA/vap3os6gM5uWnr76DQhdPYAyssmvQV/hHtDpBsA8kewE6AGgBk1MlfmVQWwPwPhUrgZZIA2QLeEqDSDhgIMIW7+KIMUkK87ZGv9h1wPNoJOZq48oNKTxAEgp7UjGAWADw5RHOgRALymadMsIsa8cVuObRwD6E7ijQArNXDLjAA6qjSHhwFbL6rsYcDVAfchAAYDoC3BSIDezzgZAG28RKEbUoM85x5fYjhoA5B6ZpEtLP4iwDacuH8dsK/CmlJFGDNaALLVRoVs6taVUjlENpzSm4swiVwOwJxd5k72ZtMQYHwH4OqqoSiEZ9tDkHut7gxwq1JzZ9LZVp5cCpG2oEQAnidKAsy1GLzbk/cCYHMA89x+METKuSREtHRJDnhGKgK8uYYEAKtHCUhKHnC6ufDqDJFdABoFPAa5lBREAR7dA3UC/xMIPz6Wi/uv+Ty+3fMDU8/zolhTlGr0m/lKD1zMJAookwkXc51EgWsmXExRONKDVPBASTgGrIUAFISDwEqYga1wFHgJEdgIh4GnsAC5cBx4CA8gEwSARXgCqSABROEFmOt9MGDuY0Nkpt81yPk0NbumadwQYMdCM/sW2lz7lX+pyaSK+JRPNSc7M8m9ASmlazMJvmKR2XCqPci3TDNJviS6XUU2/QogU7ac7zJP4ARO4E8B559nqu0b7bwVUJ0Wjc0AAAAASUVORK5CYII=)}
.hd2-img-dss-ship{--hd2-img:url(data:image/png;base64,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)}
.hd2-img-emblem{--hd2-img:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADQAAAA0CAMAAADypuvZAAAAkFBMVEUAAAD+6QD+6gBjWABZUwBQSQDz3gBCOwAcGgD/6ACGegCpmgCnmAAhHQA8OAAmJABQSgDEswCtoQAsKQDEsQCwowAIBQBCPgCUiQDezwDXxAAcGQDnzwBXTwBlWwAiHgDnzwDCrwDFtgD33wC9sgA+OwBaVgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAqDimmAAAAMHRSTlNo+96FhZD3d2u+p86wbnZyfdLThL23i5Gz5NqH7qughtrf4NfIi6AAAAAAAAAAAABa8P6eAAACH0lEQVR42r2W2XLDIAxFwUjecNzE2ZO26f7/n1g2g8DYnbQz1UtirCMk0AWzht9nRdM0jN9rRVEoiN1lf4ZAKAPw72owz2GAufcEAgvFTBREpNAKLESY2SAeAgtRBhLGB/FQksqDDrJer6PcwBUYQ4ExDohpPcBSqCKMgboOs4tCoMBsj8cjwHDWe99u1cDV1tOn+wS9Zw6IuDn7nrm0aCwU6KHAYLd5S3ttp8D1QhthWeZ6tMSF3jt0M9BCw1bY5tXw6D0mUCV+giqRQpUQiHnoxXskkN6LZagSKQQWyi/EZklPeMhDOxaaOkBeT+9zEC7oSWahVjWXgeqsniTnEmDj3TuEQUGq+xb0JLn6Bdw5xrTPfoQmerJaRy51suPSS9c5ZauhiZ5GRvkZ1doEO7sbQ6moz4meYGT4h9XPa4DU5qm/X5OGHWc2ZWgbe9AwTxoa5rpc2vUNDJeoGQ3tZ/V0oZtzcloqNbSf1dOVKgNZFx7krJ56IHo6MXTputryeur1Uu/1ktng3Mx0eR7cHiuPiZ56sz/YIiMzqBmv9bMYPVJIK0zZzSgnKi2cBqkIHWMP2hs59GImghyzcg5F6PKYoZAbefBhO1PW2d8BJGrU5WEexo5qRcRJbJPcTNQYCgwIDRFGkKgRRBhIkgWaCYVqwmgnTO/bMSrRU51elX5g5e7bekZPmnFHVR3VQ4P887dR8ZtPt6a40/RH4r9B377zF3UdiGKaAAAAAElFTkSuQmCC)}
.hd2-ico-faction-automaton{--hd2-ico:url(data:image/png;base64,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)}
.hd2-ico-faction-illuminate{--hd2-ico:url(data:image/png;base64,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)}
.hd2-ico-faction-superearth{--hd2-ico:url(data:image/png;base64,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)}
.hd2-ico-faction-terminid{--hd2-ico:url(data:image/png;base64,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)}
.hd2-img-medal{--hd2-img:url(data:image/png;base64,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)}
.hd2-ico-mo{--hd2-ico:url(data:image/png;base64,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)}
.hd2-ico-refresh{--hd2-ico:url(data:image/png;base64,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)}
.hd2-ico-skull{--hd2-ico:url(data:image/png;base64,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)}
.hd2-ico-star{--hd2-ico:url(data:image/png;base64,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)}
.hd2-ico-story{--hd2-ico:url(data:image/png;base64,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)}
.hd2-ico-timer{--hd2-ico:url(data:image/png;base64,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)}
.hd2-ico-warning{--hd2-ico:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABGCAYAAABbnhMrAAAEaElEQVR42u1cv0/bQBT+ODL2h9QVqQMKnbq1AwMdEU6hQmrowgoqqsCG/gms7QDYkaCVGJjpBk0i9V/oWIGUpBm6sbRqpW5I7nKB4/USzo7Pd3b8JEu2Y58vX57f+96Py1gYhrBUHAAe3/cBNG2c5JjFALYATPH9NoBHNk6SWQqeK4AHvu8WAKrJEwBbkvNb/LMCwFvkNYBJyflJ/llhAwfIAoAT4fijAGpPXgA4LQCUywkHEQC6AJ7y/a+CVp5yEItXWOI4FoTjXQC/+LZLtNQehxKGoQ1bOQzDVngtdck1deHzFr/H+Nxt0cAKoS2+5Bqf0JpKoYHq2metFjILSfP2gGu3rSPXhn/BufCm7Cncs0fumRtlDVwX9tsAAoV7An6tbIyRojHrPOMiAtNRuK9DgHaMgpgBx2G1Q2GWOA4/xhi+DQ7FBIBlwuEaMZOlTX6vyCXLowCgSxKl3hBjeYJDMaOFKdsMh1AQN4ExXTKmk2cb6BHa0khgzAahNV5eX2GX2D5V2hKV1lTSfJXTygeWAdQF29cA8HzA9VsAlsi5TyStRaUu/EBtPn4nLzZQDL8uFewUDddUuKLDx44SFmbCBlLaUlOgLTLNaSvQmlratCYNAH1CW2oan1UjtMbPOoCLmhxHFIeymGUA1zTQlqi0Zi2rALopa58RWsM0Og6XaEWQADCqEhBtd3U5FGZxtiUJ56U9W6MDwGncrO/uG2pNa/JnQ6gnT2cBwBVcdxF0NdMWFVrTxXVvzYrtAFYBrArHhwDODAJ4xufQk1U+RysBnCBtaV0yeVNyKGhhL86esBHAlwBmcLNodGEBgBek6DTD52oVgDLaYlNPc1MXrWE5oi1GaA1LuJve5o76JgHRI3VpYwDSNP0B7JWDpNP/LAHto/HuucUAnkviZMckgH6M3hbTQntrfFMAUseRZDWsjfSqg0M5FJZT2pIarWEJdRf4yJ74SXQ1sARoS9a0r58WxqI1UQEcl9CWANmVQEJrxnUCOGsoTY8U0/+zugAsE1vXSKlIpNsz0+/hR3EobMi1HFnWPlELY69BYSNCW7TRmpLiNZuC9v0FsAP9q9XfAHjAj3/yczplB8AzAHf4d90E8BbAJYZsLponTT7vLVlfp2N7R77r/LDNRXcBbBB7sY/8ygGx6xscg9g2cImQyxqpL+RNaBXRkfQpKr/CSazlyOqmvAalZGma3iHP7vHAZopxcoXEyZtRNNC09tVjdKga0UKm2BTppWyL2gZyhLetQfFVnUiVMPHjnEQccSKUYxKJVVUAFBsSvwM4wujKEcegb7MmBXCZZCM+pBAB2CwtjoGYjVpGn3UiDwF8BvCYH38B8ArAb5j55zaTXliU+/xV7inWNwDzAH5QL7xncs2Z5ZvT768JWJ+1HH7Osi1JdzVcrUFhfYpEQYEZBqX/r4pQpT5Foo6gmX9GHLh7HI8Ox2ZK4ImNkoQk9zLP5ULp/uOFFBNvLAzDlsTjFaIYMZVSLgzlTRr/AFK/p4lZsODSAAAAAElFTkSuQmCC)}
.hd2-ico-wings{--hd2-ico:url(data:image/png;base64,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)}

/* ---- update masthead: the real title treatment --------------------------- */
#hd2hud .hd2-mast {
  position: relative;
  margin: 0 0 9px;
  padding: 9px 10px 7px;
  border-bottom: 1px solid rgba(255, 233, 0, 0.14);
  background: linear-gradient(180deg, rgba(255, 233, 0, 0.07) 0%, rgba(255, 233, 0, 0) 92%);
}
#hd2hud .hd2-mast-logo {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 420 / 117;
  background-color: #FFE900;
  -webkit-mask: var(--hd2-ico) center / contain no-repeat;
          mask: var(--hd2-ico) center / contain no-repeat;
  opacity: 0.96;
}
#hd2hud .hd2-mast-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 5px;
  font-size: 9px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #82848A;
}
#hd2hud .hd2-mast-sub > b { color: #FFE900; font-weight: 700; }

/* ---- faction glyphs used inside rows and legends ------------------------- */
#hd2hud .hd2-fico { width: 13px; height: 13px; }
#hd2hud .hd2-fico-sm { width: 11px; height: 11px; }

/* ---- kill tally board ---------------------------------------------------- */
#hd2hud .hd2-kills { margin-top: 8px; }
#hd2hud .hd2-kill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 0 2px;
}
#hd2hud .hd2-kill-ico { width: 15px; height: 15px; }
#hd2hud .hd2-kill-name {
  flex: 1;
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #A9ABB2;
}
#hd2hud .hd2-kill-v {
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #F2F2F4;
}
#hd2hud .hd2-kill-track {
  position: relative;
  height: 3px;
  margin: -1px 0 3px 21px;
  background: rgba(255, 255, 255, 0.07);
}
#hd2hud .hd2-kill-fill {
  position: absolute;
  inset: 0 auto 0 0;
  display: block;
  transition: width 0.5s ease;
}

/* ---- DSS space station --------------------------------------------------- */
#hd2hud .hd2-dss-card {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 8px;
  border: 1px solid rgba(255, 233, 0, 0.24);
  background: linear-gradient(120deg, rgba(255, 233, 0, 0.07) 0%, rgba(255, 233, 0, 0) 70%);
}
#hd2hud .hd2-dss-ship {
  width: 26px;
  height: 48px;
  opacity: 0.92;
  filter: drop-shadow(0 0 5px rgba(255, 233, 0, 0.35));
}
#hd2hud .hd2-dss-body { flex: 1; min-width: 0; }
#hd2hud .hd2-dss-where {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #FFFFFF;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#hd2hud .hd2-dss-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
  font-size: 9.5px;
  letter-spacing: 0.04em;
}
#hd2hud .hd2-dss-troops { color: #A9ABB2; font-variant-numeric: tabular-nums; }

/* live support + rotation, as two labelled rows so neither is buried */
#hd2hud .hd2-dss-live,
#hd2hud .hd2-dss-rot {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 2px 0;
  font-size: 9.5px;
  letter-spacing: 0.07em;
}
#hd2hud .hd2-dss-live-k,
#hd2hud .hd2-dss-rot-k { color: #82848A; text-transform: uppercase; }
#hd2hud .hd2-dss-live-v {
  font-size: 12px;
  font-weight: 700;
  color: #FFE900;
  font-variant-numeric: tabular-nums;
}
#hd2hud .hd2-dss-rot-v { color: #E6E7EA; font-variant-numeric: tabular-nums; }

/* the station's tactical actions, each explained */
#hd2hud .hd2-dss-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
#hd2hud .hd2-dss-act {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 5px 6px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-left: 2px solid rgba(255, 233, 0, 0.35);
}
#hd2hud .hd2-dss-act-ico { width: 24px; height: 24px; }
#hd2hud .hd2-dss-act-body { flex: 1; min-width: 0; }
#hd2hud .hd2-dss-act-name {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #FFE900;
}
#hd2hud .hd2-dss-act-desc {
  margin-top: 2px;
  font-size: 9.5px;
  line-height: 1.35;
  color: #A9ABB2;
}
#hd2hud .hd2-dss-hint {
  margin-top: 6px;
  font-size: 9px;
  letter-spacing: 0.04em;
  color: #6F7178;
}

/* ---- joint operations ---------------------------------------------------- */
#hd2hud .hd2-joint {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 6px;
  margin-top: 6px;
}
#hd2hud .hd2-joint-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  font-size: 9.5px;
  letter-spacing: 0.04em;
  color: #DCDDE0;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
#hd2hud .hd2-joint-item > .hd2-ico { width: 10px; height: 10px; color: #FFE900; }

/* section headers carry the same glyph language as the game */
#hd2hud .hd2-label-main { display: inline-flex; align-items: center; gap: 5px; }
#hd2hud .hd2-sec-ico { width: 11px; height: 11px; color: #FFE900; }
/* icon alignment inside the existing rows */
#hd2hud .hd2-faction { display: inline-flex; align-items: center; gap: 3px; }
#hd2hud .hd2-kv > span { display: inline-flex; align-items: center; gap: 5px; }
#hd2hud .hd2-kv-ico { width: 12px; height: 12px; }
#hd2hud .hd2-map-detail-v { display: flex; align-items: center; justify-content: flex-end; gap: 4px; }
#hd2hud .hd2-facbar-item > .hd2-ico { margin-right: 1px; }
/* light theme: the badges keep their colour, just calmer */
body:not([data-ds-dark-theme]) .hd2-emblem { filter: saturate(0.75) brightness(0.9); }
body:not([data-ds-dark-theme]) #hd2hud .hd2-dss-where { color: #0C0D10; }
body:not([data-ds-dark-theme]) #hd2hud .hd2-kill-v { color: #16181D; }
body:not([data-ds-dark-theme]) #hd2hud .hd2-joint-item { color: #24262B; }
body:not([data-ds-dark-theme]) #hd2hud .hd2-mast-logo { background-color: #8A7600; }




/* ============================================================================
   V2 — 星系战争 (canvas map layout, after the in-game Galactic War HUD)
   ========================================================================== */

.hd2-panel {
  width: 374px;
  max-height: min(84vh, 860px);
  background: #070A10;
  border-color: rgba(255, 233, 0, 0.32);
}
.hd2-head { padding: 8px 10px; gap: 8px; }
.hd2-head-mark { width: 18px; height: 18px; color: #FFE900; }
.hd2-title { font-size: 14px; letter-spacing: 0.22em; }
.hd2-body { padding: 10px 11px 10px; }

/* the release masthead: smaller now that the war screen is the focus */
.hd2-mast { padding: 8px 11px 5px; margin-bottom: 6px; }
.hd2-mast-logo { width: 64%; margin: 0 auto; }
.hd2-mast-sub { margin-top: 3px; font-size: 8.5px; }

/* ---- the four headline numbers ---- */
.hd2-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px 12px;
  margin: 0 0 11px;
  padding: 0 0 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}
.hd2-stat { min-width: 0; }
.hd2-stat-k {
  font-size: 9px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8791A0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hd2-stat-v {
  margin-top: 1px;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: #FFFFFF;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* ---- canvas map ---- */
.hd2-mapstage {
  position: relative;
  margin: 0 0 8px;
  border: 1px solid rgba(255, 233, 0, 0.18);
  background: #04070C;
  overflow: hidden;
  box-shadow: inset 0 0 40px rgba(0, 0, 0, 0.55);
}
.hd2-mapon {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  touch-action: none;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
}
.hd2-mapon.hd2-grabbing { cursor: grabbing; }

.hd2-maptip {
  position: absolute;
  z-index: 6;
  display: none;
  pointer-events: none;
  min-width: 118px;
  max-width: 210px;
  padding: 6px 8px 5px;
  background: rgba(5, 10, 16, 0.95);
  border: 1px solid rgba(255, 233, 0, 0.38);
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.55);
}
.hd2-tip-k { font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: #8791A0; }
.hd2-tip-v { font-size: 13.5px; font-weight: 700; color: #FFFFFF; line-height: 1.25; }
.hd2-tip-s { font-size: 9.5px; color: #C3C8D0; margin-top: 1px; font-variant-numeric: tabular-nums; }

/* legend under the map */
.hd2-legend { margin: 0 0 10px; }
.hd2-legend .hd2-facbar-track { height: 5px; }
.hd2-legend-items { display: flex; flex-wrap: wrap; gap: 4px 11px; margin-top: 5px; }
.hd2-legend-item { display: inline-flex; align-items: center; gap: 4px; font-size: 10px; color: #97A0AC; }
.hd2-legend-item > .hd2-ico { width: 12px; height: 12px; }
.hd2-legend-item > b { color: #FFFFFF; font-variant-numeric: tabular-nums; font-size: 10.5px; }

/* ---- contextual dossier ---- */
.hd2-detail { margin: 0 0 10px; }
.hd2-detail-hint {
  padding: 9px 10px;
  text-align: center;
  font-size: 10px;
  letter-spacing: 0.04em;
  color: #727C89;
  border: 1px dashed rgba(255, 255, 255, 0.1);
}

.hd2-linkbtn {
  all: unset;
  display: inline-block;
  margin-top: 8px;
  cursor: pointer;
  font-size: 10px;
  letter-spacing: 0.06em;
  color: #FFE900;
  border-bottom: 1px solid rgba(255, 233, 0, 0.4);
}
.hd2-linkbtn:hover { color: #FFFFFF; border-bottom-color: #FFFFFF; }

/* planet card */
.hd2-pc {
  padding: 9px 10px 8px;
  border: 1px solid rgba(255, 233, 0, 0.26);
  border-left: 3px solid #FFE900;
  background: linear-gradient(160deg, rgba(255, 233, 0, 0.055) 0%, rgba(255, 233, 0, 0) 55%), #0A0D13;
}
.hd2-pc-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 10px; }
.hd2-pc-fac { display: inline-flex; align-items: center; gap: 4px; font-weight: 700; letter-spacing: 0.05em; }
.hd2-pc-sec { color: #8791A0; letter-spacing: 0.05em; white-space: nowrap; }
.hd2-pc-name { margin-top: 2px; font-size: 19px; font-weight: 700; letter-spacing: 0.03em; color: #FFFFFF; line-height: 1.2; }
.hd2-pc-kind { margin-top: 1px; font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase; color: #FFE900; }
.hd2-pc-desc { margin-top: 5px; font-size: 10.5px; line-height: 1.5; color: #B7BDC7; }
.hd2-pc-metrics { display: flex; flex-wrap: wrap; gap: 5px 18px; margin-top: 7px; }
.hd2-pc-metric { display: flex; flex-direction: column; }
.hd2-pc-k { font-size: 9px; letter-spacing: 0.06em; text-transform: uppercase; color: #8791A0; white-space: nowrap; }
.hd2-pc-v { font-size: 13px; font-weight: 700; color: #FFFFFF; font-variant-numeric: tabular-nums; }
.hd2-pc-bar { margin: 6px 0 0; height: 5px; }
.hd2-pc-sub { margin-top: 8px; font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: #8791A0; }
.hd2-pc-fx { margin-top: 4px; display: flex; flex-direction: column; gap: 5px; }
.hd2-fx { border-left: 2px solid rgba(255, 233, 0, 0.32); padding-left: 6px; }
.hd2-fx-name { font-size: 10.5px; font-weight: 700; color: #E9EAED; line-height: 1.3; }
.hd2-fx-desc { font-size: 9.5px; line-height: 1.45; color: #98A0AB; }

/* sector card */
.hd2-sc {
  padding: 9px 10px 6px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-left: 3px solid #FFE900;
  background: #0A0D13;
}
.hd2-sc-head { display: flex; align-items: center; gap: 8px; }
.hd2-sc-glyph { width: 24px; height: 24px; }
.hd2-sc-names { flex: 1; min-width: 0; }
.hd2-sc-name { font-size: 16px; font-weight: 700; letter-spacing: 0.03em; color: #FFFFFF; line-height: 1.25; }
.hd2-sc-fac { font-size: 9.5px; letter-spacing: 0.08em; font-weight: 700; }
.hd2-sc-stat { text-align: right; flex: none; }
.hd2-sc-stat > b { display: block; font-size: 15px; font-weight: 700; color: #FFFFFF; font-variant-numeric: tabular-nums; line-height: 1.1; }
.hd2-sc-stat > span { display: block; font-size: 8.5px; letter-spacing: 0.06em; text-transform: uppercase; color: #8791A0; }
.hd2-sc-sum { margin: 5px 0 2px; font-size: 9.5px; letter-spacing: 0.04em; color: #8791A0; }
.hd2-sc-empty { font-size: 10px; color: #8791A0; }
.hd2-sc-list { margin-top: 4px; }
.hd2-sc-row {
  display: grid;
  grid-template-columns: 7px 1fr auto auto;
  align-items: center;
  gap: 0 6px;
  padding: 4px 2px 3px;
  cursor: pointer;
  border-top: 1px solid rgba(255, 255, 255, 0.055);
}
.hd2-sc-row:hover { background: rgba(255, 255, 255, 0.045); }
.hd2-sc-dot { width: 6px; height: 6px; border-radius: 50% !important; }
.hd2-sc-pname { font-size: 11.5px; font-weight: 600; color: #F0F1F3; letter-spacing: 0.02em; }
.hd2-sc-pplayers { font-size: 10px; color: #8791A0; font-variant-numeric: tabular-nums; }
.hd2-sc-ppct { min-width: 40px; text-align: right; font-size: 10px; color: #E1E4E8; font-variant-numeric: tabular-nums; }
.hd2-sc-ppct-own { color: #8791A0; font-size: 9px; }
.hd2-sc-track { grid-column: 1 / -1; height: 2px; margin-top: 3px; background: rgba(255, 255, 255, 0.07); }
.hd2-sc-fill { display: block; height: 100%; }

/* ---- major order ---- */
.hd2-order {
  margin-bottom: 10px;
  padding: 9px 10px 8px;
  border: 1px solid rgba(255, 233, 0, 0.24);
  background: linear-gradient(180deg, rgba(255, 233, 0, 0.05) 0%, rgba(255, 233, 0, 0) 70%), #090C12;
}
.hd2-order-head { display: flex; align-items: center; gap: 6px; }
.hd2-order-ico { width: 14px; height: 14px; color: #FFE900; }
.hd2-order-title {
  flex: 1;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #FFE900;
  text-transform: uppercase;
}
.hd2-countdown {
  flex: none;
  padding: 2px 6px;
  background: #FFE900;
  color: #0A0B0E;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.hd2-order-brief { margin: 6px 0 5px; font-size: 11px; line-height: 1.5; color: #CDD2D9; }
.hd2-task { display: flex; align-items: center; gap: 6px; margin-bottom: 3px; padding: 2px 0; font-size: 10.5px; }
.hd2-check {
  flex: none;
  width: 12px;
  height: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.32);
}
.hd2-check-mark { visibility: hidden; font-size: 9px; line-height: 1; color: #0A0B0E; font-weight: 700; }
.hd2-check-on { background: #FFE900; border-color: #FFE900; }
.hd2-check-on .hd2-check-mark { visibility: visible; }
.hd2-task-text { flex: 1; min-width: 0; color: #E8EAED; }
.hd2-task-prog { flex: none; font-size: 9.5px; color: #8791A0; font-variant-numeric: tabular-nums; }
.hd2-reward {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 7px;
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 10px;
  color: #8791A0;
}
.hd2-reward-ico { width: 15px; height: 21px; }
.hd2-reward-k { letter-spacing: 0.06em; text-transform: uppercase; }
.hd2-reward-v { font-size: 13px; font-weight: 700; color: #FFE900; font-variant-numeric: tabular-nums; }
.hd2-reward-u { letter-spacing: 0.04em; }

/* ---- DSS additions for v2 ---- */
.hd2-dss-rotline {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 2px 0;
  font-size: 9.5px;
  letter-spacing: 0.07em;
}
.hd2-dss-rotline .hd2-dss-rot-k { color: #8791A0; text-transform: uppercase; }
.hd2-dss-rotline .hd2-dss-rot-v { color: #E6E7EA; font-variant-numeric: tabular-nums; }
.hd2-dss-fxwrap { margin-top: 7px; }
.hd2-dss-fxk {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: 9px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #8791A0;
}
.hd2-dss-fxk > b { color: #FFE900; font-size: 11px; font-weight: 700; letter-spacing: 0.02em; }
.hd2-dss-fx { display: flex; flex-direction: column; gap: 3px; margin-top: 4px; }
.hd2-dss-fxchip {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 6px;
  background: rgba(255, 233, 0, 0.055);
  border-left: 2px solid #FFE900;
  font-size: 10px;
  color: #ECEEF1;
  line-height: 1.3;
}
.hd2-dss-fxchip-off { opacity: 0.55; border-left-color: #6C7480; }
.hd2-dss-fxdot { flex: none; width: 4px; height: 4px; border-radius: 50% !important; background: #FFE900; }
.hd2-dss-fxchip-off .hd2-dss-fxdot { background: #6C7480; }
.hd2-dss-fxname { min-width: 0; }
.hd2-dss-sub { margin-top: 9px; font-size: 9px; letter-spacing: 0.09em; text-transform: uppercase; color: #8791A0; }

/* ---- fronts ---- */
.hd2-row { cursor: default; }
.hd2-rowdef { margin-top: 2px; }

/* ---- overlay tweaks for the canvas map ---- */
.hd2-overlay-panel { position: relative; }
.hd2-detail-float {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 7;
  width: 300px;
  max-height: 82%;
  overflow: auto;
  background: rgba(7, 10, 16, 0.96);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.6);
}

body:not([data-ds-dark-theme]) .hd2-stat-v { color: #0C0D10; }
body:not([data-ds-dark-theme]) .hd2-pc { background: #FFFFFF; }
body:not([data-ds-dark-theme]) .hd2-pc-name,
body:not([data-ds-dark-theme]) .hd2-pc-v,
body:not([data-ds-dark-theme]) .hd2-sc-name,
body:not([data-ds-dark-theme]) .hd2-sc-stat > b { color: #101216; }
body:not([data-ds-dark-theme]) .hd2-sc { background: #FFFFFF; }
body:not([data-ds-dark-theme]) .hd2-sc-pname { color: #14171C; }
body:not([data-ds-dark-theme]) .hd2-order { background: #FFFFFF; }
body:not([data-ds-dark-theme]) .hd2-order-brief,
body:not([data-ds-dark-theme]) .hd2-task-text { color: #1C1F25; }
body:not([data-ds-dark-theme]) .hd2-dss-fxchip { color: #14171C; }
body:not([data-ds-dark-theme]) .hd2-detail-hint { color: #5B6470; }

`;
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
     {"en":{"0":"SUPER EARTH","1":"KLEN DAHTH II","2":"PATHFINDER V","3":"WIDOW'S HARBOR","4":"NEW HAVEN","5":"PILEN V","6":"HYDROFALL PRIME","7":"ZEA RUGOSIA","8":"DARROWSPORT","9":"FORNSKOGUR II","10":"MIDASBURG","11":"CERBERUS IIIc","12":"PROSPERITY FALLS","13":"OKUL VI","14":"MARTYR'S BAY","15":"FREEDOM PEAK","16":"FORT UNION","17":"KELVINOR","18":"WRAITH","19":"IGLA","20":"NEW KIRUNA","21":"FORT JUSTICE","22":"ZEGEMA PARADISE","23":"PROVIDENCE","24":"PRIMORDIA","25":"SULFURA","26":"NUBLARIA I","27":"KRAKATWO","28":"VOLTERRA","29":"CRUCIBLE","30":"VEIL","31":"MARRE IV","32":"FORT SANCTUARY","33":"SEYSHEL BEACH","34":"HELLMIRE","35":"EFFLUVIA","36":"SOLGHAST","37":"DILUVIA","38":"VIRIDIA PRIME","39":"OBARI","40":"MYRADESH","41":"ATRAMA","42":"EMERIA","43":"BARABOS","44":"FENMIRE","45":"MASTIA","46":"SHALLUS","47":"KRAKABOS","48":"IRIDICA","49":"AZTERRA","50":"AZUR SECUNDUS","51":"IVIS","52":"SLIF","53":"CARAMOOR","54":"KHARST","55":"EUKORIA","56":"MYRIUM","57":"KERTH SECUNDUS","58":"PARSH","59":"REAF","60":"IRULTA","61":"EMORATH","62":"ILDUNA PRIME","63":"MAW","64":"MERIDIA","65":"BOREA","66":"CURIA","67":"TARSH","68":"SHELT","69":"IMBER","70":"BLISTICA","71":"RATCH","72":"JULHEIM","73":"VALGAARD","74":"ARKTURUS","75":"ESKER","76":"TERREK","77":"CIRRUS","78":"CRIMSICA","79":"HEETH","80":"VELD","81":"ALTA V","82":"URSICA XI","83":"INARI","84":"SKAASH","85":"MORADESH","86":"RASP","87":"BASHYR","88":"REGNUS","89":"MOG","90":"VALMOX","91":"IRO","92":"GRAFMERE","93":"NEW STOCKHOLM","94":"OASIS","95":"GENESIS PRIME","96":"OUTPOST 32","97":"CALYPSO","98":"ELYSIAN MEADOWS","99":"SANGIS","100":"TRANDOR","101":"EAST IRIDIUM TRADING BAY","102":"LIBERTY RIDGE","103":"BALDRICK PRIME","104":"THE WEIR","105":"KUPER","106":"OSLO STATION","107":"PÖPLI IX","108":"GUNVALD","109":"DOLPH","110":"BEKVAM III","111":"DUMA TYR","112":"VERNEN WELLS","113":"AESIR PASS","114":"AURORA BAY","115":"PENTA","116":"GAELLIVARE","117":"VOG-SOJOTH","118":"KIRRIK","119":"MORTAX PRIME","120":"WILFORD STATION","121":"PIONEER II","122":"ERSON SANDS","123":"SOCORRO III","124":"BORE ROCK","125":"FENRIR III","126":"TURING","127":"ANGEL'S VENTURE","128":"DARIUS II","129":"ACAMAR IV","130":"ACHERNAR SECUNDUS","131":"ACHIRD III","132":"ACRAB XI","133":"ACRUX IX","134":"ACUBENS PRIME","135":"ADHARA","136":"AFOYAY BAY","137":"AIN-5","138":"ALAIRT III","139":"ALAMAK VII","140":"ALARAPH","141":"ALATHFAR XI","142":"ANDAR","143":"ASPEROTH PRIME","144":"BELLATRIX","145":"BOTEIN","146":"OSUPSAM","147":"BRINK-2","148":"BUNDA SECUNDUS","149":"CANOPUS","150":"CAPH","151":"CASTOR","152":"DURGEN","153":"DRAUPNIR","154":"MORT","155":"INGMAR","156":"CHARBAL-VII","157":"CHARON PRIME","158":"CHOEPESSA IV","159":"CHOOHE","160":"CHORT BAY","161":"CLAORELL","162":"CLASA","163":"DEMIURG","164":"DENEB SECUNDUS","165":"ELECTRA BAY","166":"ENULIALE","167":"EPSILON PHOENCIS VI","168":"ERATA PRIME","169":"ESTANU","170":"FORI PRIME","171":"GACRUX","172":"GAR HAREN","173":"GATRIA","174":"GEMMA","175":"GRAND ERRANT","176":"HADAR","177":"HAKA","178":"HALDUS","179":"HALIES PORT","180":"HERTHON SECUNDUS","181":"HESOE PRIME","182":"HEZE BAY","183":"HORT","184":"HYDROBIUS","185":"KARLIA","186":"KEID","187":"KHANDARK","188":"KLAKA 5","189":"KNETH PORT","190":"KRAZ","191":"KUMA","192":"LASTOFE","193":"LENG SECUNDUS","194":"LESATH","195":"MAIA","196":"MALEVELON CREEK","197":"MANTES","198":"MARFARK","199":"MARTALE","200":"MATAR BAY","201":"MEISSA","202":"MEKBUDA","203":"MENKENT","204":"MERAK","205":"MERGA IV","206":"MINCHIR","207":"MINTORIA","208":"MORDIA 9","209":"NABATEA SECUNDUS","210":"NAVI VII","211":"NIVEL 43","212":"OSHAUNE","213":"OVERGOE PRIME","214":"PANDION-XXIV","215":"PARTION","216":"PEACOCK","217":"PHACT BAY","218":"PHERKAD SECUNDUS","219":"POLARIS PRIME","220":"POLLUX 31","221":"PRASA","222":"PROPUS","223":"RAS ALGETHI","224":"RD-4","225":"ROGUE 5","226":"RIRGA BAY","227":"SEASSE","228":"SENGE 23","229":"SETIA","230":"SHETE","231":"SIEMNOT","232":"SIRIUS","233":"SKAT BAY","234":"SPHERION","235":"STOR THA PRIME","236":"STOUT","237":"TERMADON","238":"TIBIT","239":"TIEN KWAN","240":"TROOST","241":"UBANEA","242":"USTOTU","243":"VANDALON IV","244":"VARYLIA 5","245":"WASAT","246":"VEGA BAY","247":"WEZEN","248":"VINDEMITARIX PRIME","249":"X-45","250":"YED PRIOR","251":"ZEFIA","252":"ZOSMA","253":"ZZANIAH PRIME","254":"SKITTER","255":"EUPHORIA III","256":"DIASPORA X","257":"GEMSTONE BLUFFS","258":"ZAGON PRIME","259":"OMICRON","260":"CYBERSTAN","261":"FURY","262":"K","264":"NEW INSIGHT","265":"WAYWARD","266":"MOX","267":"BIG ROCK","268":"LUXURIANT","269":"BRILLIANCE","270":"FRONTERIA","271":"ZYGOS","272":"BASQUINE VIII","273":"ALDERIDGE COVE"},"zh":{"0":"超级地球","1":"克伦达斯II","2":"开拓者V","3":"寡妇港","4":"纽黑文","5":"皮伦V","6":"水瀑主星","7":"泽亚鲁戈西亚","8":"达罗斯波特","9":"福恩斯科古尔II","10":"弥达斯堡","11":"刻耳柏洛斯IIIc","12":"繁荣瀑布","13":"欧库VI","14":"烈士湾","15":"弗里敦峰","16":"联合堡","17":"开尔文奥尔","18":"幽灵","19":"伊格勒","20":"新基鲁纳","21":"正义堡","22":"泽格马乐土","23":"普罗维登斯","24":"普莱默迪亚","25":"萨尔弗拉","26":"努布拉里亚I","27":"克拉克图","28":"沃尔泰拉","29":"熔炉","30":"帷幕","31":"马尔IV","32":"庇护堡","33":"塞舌尔海滩","34":"海尔迈尔","35":"艾芙鲁维亚","36":"索尔加斯特","37":"迪卢维亚","38":"维尔伊迪亚主星","39":"欧巴里","40":"米拉戴什","41":"阿特拉玛","42":"埃梅里亚","43":"巴勒博斯","44":"范迈尔","45":"玛斯蒂亚","46":"沙勒斯","47":"克拉克博斯","48":"艾丽迪卡","49":"艾孜泰拉","50":"艾热尔次星","51":"艾维斯","52":"斯利夫","53":"开勒莫尔","54":"喀斯特","55":"欧科里亚","56":"梅里翁","57":"克斯次星","58":"帕尔什","59":"利夫","60":"艾鲁尔塔","61":"艾莫拉斯","62":"伊尔都纳主星","63":"深渊","64":"默里迪亚","65":"博瑞亚","66":"居里亚","67":"塔尔什","68":"谢尔特","69":"因博尔","70":"布里斯提卡","71":"拉奇","72":"尤尔海姆","73":"瓦尔加德","74":"阿克图勒斯","75":"艾斯克尔","76":"泰雷克","77":"希勒斯","78":"克里姆西卡","79":"希斯","80":"维尔德","81":"奥尔塔V","82":"厄西卡XI","83":"伊纳里","84":"斯卡什","85":"莫拉戴什","86":"拉斯普","87":"巴希尔","88":"雷格努斯","89":"莫格","90":"瓦尔莫克斯","91":"伊罗","92":"格拉夫米尔","93":"新斯德哥尔摩","94":"绿洲","95":"创世主星","96":"32号哨站","97":"卡利普索","98":"埃律西昂草原","99":"赤血","100":"特兰道尔","101":"东铱贸易湾","102":"解放岭","103":"巴尔德里克主星","104":"维尔","105":"库珀","106":"奥斯陆站","107":"珀普利IX","108":"古恩瓦尔德","109":"多尔夫","110":"贝克温III","111":"杜马提尔","112":"佛农井","113":"亚萨关隘","114":"极光湾","115":"彭塔","116":"耶利瓦勒","117":"佛戈索约斯","118":"基里克","119":"摩尔塔克斯主星","120":"威尔福德站","121":"先驱II","122":"厄尔森桑兹","123":"索科罗III","124":"博尔岩","125":"芬里尔III","126":"图灵","127":"天使投资","128":"大流士II","129":"天园六IV","130":"水委一次星","131":"王良三III","132":"房宿四XI","133":"十字架二IX","134":"柳宿增三主星","135":"弧矢七","136":"艾福亚湾","137":"毕宿一5","138":"艾列尔特III","139":"天大将军一VII","140":"右执法","141":"织女增三XI","142":"安达尔","143":"阿斯佩洛斯主星","144":"参宿五","145":"天阴四","146":"欧苏普森","147":"布林克2","148":"天垒城一次星","149":"老人","150":"王良一","151":"北河二","152":"德尔根","153":"德罗普尼尔","154":"莫特","155":"英格玛","156":"查巴尔VII","157":"卡戎主星","158":"科埃佩萨IV","159":"丘伊","160":"雀特湾","161":"可洛尔","162":"克拉萨","163":"戴米尔基","164":"天津四次星","165":"昴宿一湾","166":"安努力亚","167":"艾普斯林芬赛斯VI","168":"艾拉特主星","169":"伊斯塔努","170":"佛里主星","171":"十字架一","172":"轧尔哈伦","173":"盖尔崔亚","174":"贯索四","175":"大艾伦特","176":"马腹一","177":"哈卡","178":"海德斯","179":"海利斯港","180":"赫尔松次星","181":"海索主星","182":"角宿二湾","183":"哈尔特","184":"哈卓毕亚斯","185":"可利亚","186":"九州殊口增七","187":"勘达尔克","188":"克拉卡5","189":"克奈斯港","190":"轸宿四","191":"天棓二","192":"赖斯斗夫","193":"蓝恩次星","194":"尾宿八","195":"昴宿四","196":"麦拉芬蒙河","197":"蒙特斯","198":"玛尔法克","199":"玛尔特","200":"玛塔","201":"觜宿一","202":"井宿七","203":"库楼三","204":"北斗二","205":"玄戈增二IV","206":"敏切尔","207":"敏托瑞亚","208":"摩帝亚9","209":"那贝塔次星","210":"阁道二","211":"尼维尔43","212":"欧绍恩","213":"欧维果主星","214":"帕狄恩XXIV","215":"帕尔晨","216":"孔雀十一","217":"丈人一湾","218":"北极一次星","219":"北极星主星","220":"北河三31","221":"普拉萨","222":"五诸侯三","223":"帝座","224":"RD4","225":"罗格5","226":"里尔加湾","227":"西斯","228":"新戈23","229":"赛提亚","230":"赛特","231":"席姆纳特","232":"天狼星","233":"斯卡特湾","234":"斯飞利昂","235":"斯特萨主星","236":"斯图尔特","237":"特尔玛登","238":"提比特","239":"天关","240":"特鲁斯特","241":"乌巴尼亚","242":"伍斯特图","243":"万达隆IV","244":"瓦瑞拉亚5","245":"天樽二","246":"织女一湾","247":"弧矢一","248":"文德米塔里克斯主星","249":"X45","250":"天市右垣九","251":"赛飞亚","252":"太微右垣五","253":"藏尼亚主星","254":"斯基特","255":"欧福利亚III","256":"大流散X","257":"宝石崖","258":"扎贡主星","259":"奥密克戎","260":"生化斯坦","261":"费里","262":"K","264":"新悟","265":"逸泊","266":"莫克斯","267":"巨岩","268":"富源","269":"璨光","270":"边陲","271":"齐戈斯","272":"巴斯金VIII","273":"阿尔德里奇湾"}}  { en: {index: name}, zh: {index: name} }
     {"source":{"build":"current","note":"helldivers-2/json + game localization"},"sectors":{"Sol":{"en":"SOL SECTOR","zh":"太阳系","planets":1},"Altus":{"en":"ALTUS SECTOR","zh":"阿尔特斯分区","planets":5},"Barnard":{"en":"BARNARD SECTOR","zh":"巴纳德分区","planets":6},"Ferris":{"en":"FERRIS SECTOR","zh":"费里斯分区","planets":4},"Cancri":{"en":"CANCRI SECTOR","zh":"康古利伊分区","planets":5},"Gothmar":{"en":"GOTHMAR SECTOR","zh":"戈特玛分区","planets":3},"Cantolus":{"en":"CANTOLUS SECTOR","zh":"坎托鲁斯分区","planets":5},"Orion":{"en":"ORION SECTOR","zh":"猎户座分区","planets":9},"Idun":{"en":"IDUN SECTOR","zh":"伊顿分区","planets":4},"Kelvin":{"en":"KELVIN SECTOR","zh":"凯尔文分区","planets":5},"Iptus":{"en":"IPTUS SECTOR","zh":"伊普都斯分区","planets":6},"Celeste":{"en":"CELESTE SECTOR","zh":"塞勒斯特分区","planets":6},"Korpus":{"en":"KORPUS SECTOR","zh":"科普斯分区","planets":5},"Mirin":{"en":"MIRIN SECTOR","zh":"米琳分区","planets":4},"Marspira":{"en":"MARSPIRA SECTOR","zh":"马斯皮拉分区","planets":5},"Talus":{"en":"TALUS SECTOR","zh":"塔洛斯分区","planets":4},"Sten":{"en":"STEN SECTOR","zh":"斯坦分区","planets":6},"Gallux":{"en":"GALLUX SECTOR","zh":"加卢克斯分区","planets":6},"Morgon":{"en":"MORGON SECTOR","zh":"莫根分区","planets":4},"Rictus":{"en":"RICTUS SECTOR","zh":"瑞克图斯分区","planets":7},"Saleria":{"en":"SALERIA SECTOR","zh":"萨勒莉亚分区","planets":4},"Meridian":{"en":"MERIDIAN SECTOR","zh":"默里迪亚分区","planets":4},"Umlaut":{"en":"UMLAUT SECTOR","zh":"乌姆劳特分区","planets":5},"Sagan":{"en":"SAGAN SECTOR","zh":"萨根分区","planets":3},"Gellert":{"en":"GELLERT SECTOR","zh":"盖勒特分区","planets":5},"Nanos":{"en":"NANOS SECTOR","zh":"纳诺斯分区","planets":4},"Arturion":{"en":"ARTURION SECTOR","zh":"阿图里昂分区","planets":7},"Falstaff":{"en":"FALSTAFF SECTOR","zh":"法尔斯塔夫分区","planets":4},"Draco":{"en":"DRACO SECTOR","zh":"天龙座分区","planets":3},"Borgus":{"en":"BORGUS SECTOR","zh":"博格斯分区","planets":4},"Ursa":{"en":"URSA SECTOR","zh":"大熊座分区","planets":4},"Hanzo":{"en":"HANZO SECTOR","zh":"半藏分区","planets":5},"Guang":{"en":"GUANG SECTOR","zh":"古安分区","planets":5},"Omega":{"en":"OMEGA SECTOR","zh":"欧米茄分区","planets":6},"Tarragon":{"en":"TARRAGON SECTOR","zh":"塔拉戈分区","planets":5},"Theseus":{"en":"THESEUS SECTOR","zh":"忒修斯分区","planets":6},"Xzar":{"en":"XZAR SECTOR","zh":"兹亚尔分区","planets":6},"Hydra":{"en":"HYDRA SECTOR","zh":"长蛇座分区","planets":3},"Valdis":{"en":"VALDIS SECTOR","zh":"瓦尔迪斯分区","planets":6},"Lacaille":{"en":"LACAILLE SECTOR","zh":"拉凯欧分区","planets":4},"Tanis":{"en":"TANIS SECTOR","zh":"塔尼斯分区","planets":6},"Jin Xi":{"en":"JIN XI SECTOR","zh":"锦栖分区","planets":7},"Akira":{"en":"AKIRA SECTOR","zh":"阿基拉分区","planets":5},"Severin":{"en":"SEVERIN SECTOR","zh":"塞弗林分区","planets":5},"Andromeda":{"en":"ANDROMEDA SECTOR","zh":"仙女座分区","planets":5},"Trigon":{"en":"TRIGON SECTOR","zh":"特里贡分区","planets":7},"L'estrade":{"en":"L'ESTRADE SECTOR","zh":"莱斯特拉德分区","planets":7},"Farsight":{"en":"FARSIGHT SECTOR","zh":"法尔赛特分区","planets":5},"Leo":{"en":"LEO SECTOR","zh":"狮子座分区","planets":4},"Rigel":{"en":"RIGEL SECTOR","zh":"参宿七分区","planets":6},"Alstrad":{"en":"ALSTRAD SECTOR","zh":"阿尔斯特拉德分区","planets":3},"Hawking":{"en":"HAWKING SECTOR","zh":"霍金分区","planets":4},"Quintus":{"en":"QUINTUS SECTOR","zh":"昆图斯分区","planets":5},"Ymir":{"en":"YMIR SECTOR","zh":"土卫十九分区","planets":5},"Xi Tauri":{"en":"XI TAURI SECTOR","zh":"金牛座分区","planets":4},"TBD":{"en":"TBD","zh":"未定","planets":3},"Void":{"en":"VOID","zh":"虚空","planets":7}},"sectorByPlanet":{"0":"Sol","1":"Altus","2":"Altus","3":"Altus","4":"Altus","5":"Altus","6":"Barnard","7":"Ferris","8":"Barnard","9":"Barnard","10":"Barnard","11":"Cancri","12":"Cancri","13":"Gothmar","14":"Cantolus","15":"Cantolus","16":"Orion","17":"Cantolus","18":"Idun","19":"Kelvin","20":"Kelvin","21":"Kelvin","22":"Kelvin","23":"Iptus","24":"Iptus","25":"Celeste","26":"Celeste","27":"Celeste","28":"Korpus","29":"Korpus","30":"Barnard","31":"Barnard","32":"Cancri","33":"Cancri","34":"Mirin","35":"Cancri","36":"Gothmar","37":"Gothmar","38":"Cantolus","39":"Cantolus","40":"Idun","41":"Idun","42":"Kelvin","43":"Marspira","44":"Marspira","45":"Marspira","46":"Talus","47":"Iptus","48":"Iptus","49":"Orion","50":"Sten","51":"Celeste","52":"Celeste","53":"Korpus","54":"Gallux","55":"Morgon","56":"Morgon","57":"Rictus","58":"Rictus","59":"Saleria","60":"Saleria","61":"Meridian","62":"Meridian","63":"Idun","64":"Umlaut","65":"Sagan","66":"Marspira","67":"Marspira","68":"Talus","69":"Talus","70":"Gellert","71":"Iptus","72":"Nanos","73":"Iptus","74":"Arturion","75":"Falstaff","76":"Orion","77":"Orion","78":"Draco","79":"Orion","80":"Orion","81":"Korpus","82":"Borgus","83":"Korpus","84":"Ursa","85":"Celeste","86":"Gallux","87":"Gallux","88":"Morgon","89":"Morgon","90":"Rictus","91":"Rictus","92":"Rictus","93":"Hanzo","94":"Rictus","95":"Rictus","96":"Saleria","97":"Saleria","98":"Guang","99":"Omega","100":"Sten","101":"Tarragon","102":"Meridian","103":"Meridian","104":"Theseus","105":"Theseus","106":"Sagan","107":"Xzar","108":"Sagan","109":"Nanos","110":"Nanos","111":"Nanos","112":"Hydra","113":"Hydra","114":"Valdis","115":"Lacaille","116":"Talus","117":"Tanis","118":"Arturion","119":"Arturion","120":"Arturion","121":"Arturion","122":"Falstaff","123":"Falstaff","124":"Falstaff","125":"Umlaut","126":"Umlaut","127":"Orion","128":"Borgus","129":"Jin Xi","130":"Borgus","131":"Borgus","132":"Ursa","133":"Ursa","134":"Gallux","135":"Gallux","136":"Gallux","137":"Hanzo","138":"Hanzo","139":"Hanzo","140":"Akira","141":"Akira","142":"Akira","143":"Akira","144":"Guang","145":"Guang","146":"Tarragon","147":"Tarragon","148":"Tarragon","149":"Tarragon","150":"Theseus","151":"Theseus","152":"Severin","153":"Xzar","154":"Xzar","155":"Xzar","156":"Andromeda","157":"Andromeda","158":"Trigon","159":"Lacaille","160":"Lacaille","161":"Tanis","162":"Tanis","163":"Tanis","164":"Arturion","165":"Arturion","166":"L'estrade","167":"L'estrade","168":"Umlaut","169":"Draco","170":"Draco","171":"Jin Xi","172":"Jin Xi","173":"Jin Xi","174":"Ursa","175":"Farsight","176":"Ferris","177":"Leo","178":"Ferris","179":"Leo","180":"Ferris","181":"Rigel","182":"Hanzo","183":"Rigel","184":"Omega","185":"Omega","186":"Akira","187":"Guang","188":"Alstrad","189":"Alstrad","190":"Alstrad","191":"Hawking","192":"Theseus","193":"Quintus","194":"Lacaille","195":"Severin","196":"Severin","197":"Xzar","198":"Andromeda","199":"Andromeda","200":"Andromeda","201":"Ymir","202":"Valdis","203":"Hydra","204":"Valdis","205":"Valdis","206":"Gellert","207":"Gellert","208":"Hawking","209":"L'estrade","210":"L'estrade","211":"Mirin","212":"Mirin","213":"Sten","214":"Jin Xi","215":"Sten","216":"Sten","217":"Jin Xi","218":"Farsight","219":"Farsight","220":"Farsight","221":"Farsight","222":"Leo","223":"Leo","224":"Rigel","225":"Rigel","226":"Rigel","227":"Omega","228":"Omega","229":"Omega","230":"Xi Tauri","231":"Xi Tauri","232":"Xi Tauri","233":"Xi Tauri","234":"Quintus","235":"Quintus","236":"Quintus","237":"Quintus","238":"Severin","239":"Theseus","240":"Trigon","241":"Severin","242":"Trigon","243":"Trigon","244":"Trigon","245":"Ymir","246":"Ymir","247":"Ymir","248":"Valdis","249":"Ymir","250":"Tanis","251":"Tanis","252":"Gellert","253":"Gellert","254":"Hawking","255":"Hawking","256":"L'estrade","257":"L'estrade","258":"Mirin","259":"L'estrade","260":"Valdis","261":"Xzar","262":"Trigon","264":"TBD","265":"TBD","266":"Trigon","267":"Sten","268":"Jin Xi","269":"Orion","270":"Umlaut","271":"Orion","272":"Rigel","273":"Guang","274":"TBD","275":"Void","276":"Void","277":"Void","278":"Void","279":"Void","280":"Void","281":"Void"},"effects":{"1127":{"en":"ARSENAL AUGMENTATION: EAGLE 500KG BOMB","desc":"High Command has authorized the temporary addition of the Eagle 500kg Bomb Stratagem to all Helldiver loadouts."},"1128":{"en":"ARSENAL AUGMENTATION: EAGLE 500KG BOMB","desc":"High Command has authorized the temporary addition of the Eagle 500kg Bomb Stratagem to all Helldiver loadouts."},"1129":{"en":"ARSENAL AUGMENTATION: SH-32 SHIELD GENERATOR PACK","desc":"High Command has authorized the temporary addition of the SH-32 Shield Generator Pack Stratagem to all Helldiver loadouts."},"1130":{"en":"ARSENAL AUGMENTATION: A/ARC-3 TESLA TOWER","desc":"High Command has authorized the temporary addition of the A/ARC-3 Tesla Tower Stratagem to all Helldiver loadouts."},"1133":{"en":"ARSENAL AUGMENTATION: A/M-12 MORTAR SENTRY","desc":"High Command has authorized the temporary addition of the A/M-12 Mortar Sentry Stratagem to all Helldiver loadouts."},"1137":{"en":"ARSENAL AUGMENTATION: RS-422 RAILGUN","desc":"High Command has authorized the temporary addition of the RS-422 Railgun Stratagem to all Helldiver loadouts."},"1139":{"en":"ARSENAL AUGMENTATION: EAGLE NAPALM AIRSTRIKE","desc":"High Command has authorized the temporary addition of the Eagle Napalm Airstrike Stratagem to all Helldiver loadouts."},"1142":{"en":"ARSENAL AUGMENTATION: EAGLE 500KG BOMB","desc":"High Command has authorized the temporary addition of the Eagle 500kg Bomb Stratagem to all Helldiver loadouts."},"1143":{"en":"ARSENAL AUGMENTATION: MG-43 MACHINE GUN","desc":"High Command has authorized the temporary addition of the MG-43 Machine Gun Stratagem to all Helldiver loadouts."},"1145":{"en":"ARSENAL AUGMENTATION: ORBITAL LASER","desc":"High Command has authorized the temporary addition of the Orbital Laser Stratagem to all Helldiver loadouts."},"1147":{"en":"ARSENAL AUGMENTATION: ORBITAL EMS STRIKE","desc":"High Command has authorized the temporary addition of the Orbital EMS Strike Stratagem to all Helldiver loadouts."},"1148":{"en":"ARSENAL AUGMENTATION: EXO-45 PATRIOT EXOSUIT","desc":"High Command has authorized the temporary addition of the EXO-45 Patriot Exosuit Stratagem to all Helldiver loadouts."},"1149":{"en":"ARSENAL AUGMENTATION: LIFT-850 JUMP PACK","desc":"High Command has authorized the temporary addition of the LIFT-850 Jump Pack Stratagem to all Helldiver loadouts."},"1150":{"en":"ARSENAL AUGMENTATION: B-1 SUPPLY PACK","desc":"High Command has authorized the temporary addition of the B-1 Supply Pack Stratagem to all Helldiver loadouts."},"1152":{"en":"ARSENAL AUGMENTATION: APW-1 ANTI-MATERIEL RIFLE","desc":"High Command has authorized the temporary addition of the APW-1 Anti-Materiel Rifle Stratagem to all Helldiver loadouts."},"1153":{"en":"ARSENAL AUGMENTATION: RS-422 RAILGUN","desc":"High Command has authorized the temporary addition of the RS-422 Railgun Stratagem to all Helldiver loadouts."},"1154":{"en":"ARSENAL AUGMENTATION: ORBITAL RAILCANNON STRIKE","desc":"High Command has authorized the temporary addition of the Orbital Railcannon Strike Stratagem to all Helldiver loadouts."},"1155":{"en":"ARSENAL AUGMENTATION: AC-8 AUTOCANNON","desc":"High Command has authorized the temporary addition of the AC-8 Autocannon Stratagem to all Helldiver loadouts."},"1156":{"en":"ARSENAL AUGMENTATION: EAGLE 110MM ROCKET PODS","desc":"High Command has authorized the temporary addition of the Eagle 110mm Rocket Pods Stratagem to all Helldiver loadouts."},"1160":{"en":"ARSENAL AUGMENTATION: ORBITAL EMS STRIKE","desc":"High Command has authorized the temporary addition of the Orbital EMS Strike Stratagem to all Helldiver loadouts."},"1161":{"en":"ARSENAL AUGMENTATION: EAGLE NAPALM AIRSTRIKE","desc":"High Command has authorized the temporary addition of the Eagle Napalm Airstrike Stratagem to all Helldiver loadouts."},"1162":{"en":"ARSENAL AUGMENTATION: EXO-45 PATRIOT EXOSUIT","desc":"High Command has authorized the temporary addition of the EXO-45 Patriot Exosuit Stratagem to all Helldiver loadouts."},"1163":{"en":"ARSENAL AUGMENTATION: EAGLE 110MM ROCKET PODS","desc":"High Command has authorized the temporary addition of the Eagle 110mm Rocket Pods Stratagem to all Helldiver loadouts."},"1165":{"en":"ARSENAL AUGMENTATION: LIFT-850 JUMP PACK","desc":"High Command has authorized the temporary addition of the LIFT-850 Jump Pack Stratagem to all Helldiver loadouts."},"1166":{"en":"ARSENAL AUGMENTATION: EAGLE 500KG BOMB","desc":"High Command has authorized the temporary addition of the Eagle 500kg Bomb Stratagem to all Helldiver loadouts."},"1167":{"en":"ARSENAL AUGMENTATION: FLAM-40 FLAMETHROWER","desc":"High Command has authorized the temporary addition of the FLAM-40 Flamethrower Stratagem to all Helldiver loadouts."},"1168":{"en":"ARSENAL AUGMENTATION: LAS-98 LASER CANNON","desc":"High Command has authorized the temporary addition of the LAS-98 Laser Cannon Stratagem to all Helldiver loadouts."},"1169":{"en":"ARSENAL AUGMENTATION: EAT-17 EXPENDABLE ANTI-TANK","desc":"High Command has authorized the temporary addition of the EAT-17 Expendable Anti-Tank Stratagem to all Helldiver loadouts."},"1170":{"en":"ARSENAL AUGMENTATION: RL-77 AIRBURST ROCKET LAUNCHER","desc":"High Command has authorized the temporary addition of the RL-77 Airburst Rocket Launcher Stratagem to all Helldiver loadouts."},"1171":{"en":"ARSENAL AUGMENTATION: MD-17 ANTI-TANK MINES","desc":"High Command has authorized the temporary addition of the MD-17 Anti-Tank Mines Stratagem to all Helldiver loadouts."},"1172":{"en":"ARSENAL AUGMENTATION: ORBITAL GAS STRIKE","desc":"High Command has authorized the temporary addition of the Orbital Gas Strike Stratagem to all Helldiver loadouts."},"1173":{"en":"ARSENAL AUGMENTATION: EXO-49 EMANCIPATOR EXOSUIT","desc":"High Command has authorized the temporary addition of the EXO-49 Emancipator Exosuit Stratagem to all Helldiver loadouts."},"1174":{"en":"ARSENAL AUGMENTATION: A/M-12 MORTAR SENTRY","desc":"High Command has authorized the temporary addition of the A/M-12 Mortar Sentry Stratagem to all Helldiver loadouts."},"1175":{"en":"ARSENAL AUGMENTATION: A/G-16 GATLING SENTRY","desc":"High Command has authorized the temporary addition of the A/G-16 Gatling Sentry Stratagem to all Helldiver loadouts."},"1177":{"en":"Black Hole","desc":"This planet has been turned into a black hole."},"1179":{"en":"ARSENAL AUGMENTATION: AC-8 AUTOCANNON","desc":"High Command has authorized the temporary addition of the AC-8 Autocannon Stratagem to all Helldiver loadouts."},"1181":{"en":"ARSENAL AUGMENTATION: MLS-4X COMMANDO","desc":"High Command has authorized the temporary addition of the MLS-4X Commando Stratagem to all Helldiver loadouts."},"1184":{"en":"ARSENAL AUGMENTATION: MD-I4 INCENDIARY MINES","desc":"High Command has authorized the temporary addition of the MD-I4 Incendiary Mines Stratagem to all Helldiver loadouts."},"1185":{"en":"ARSENAL AUGMENTATION: MD-6 ANTI-PERSONNEL MINEFIELD","desc":"High Command has authorized the temporary addition of the MD-6 Anti-Personnel Minefield Stratagem to all Helldiver loadouts."},"1186":{"en":"Light Gloom","desc":"This world is lightly obscured by a gloom cloud."},"1187":{"en":"Gloom","desc":"A gloom cloud enveloped this world."},"1188":{"en":"Dense Gloom","desc":"A thick gloom cloud obscures this world from view."},"1190":{"en":"Unreachable","desc":"Our sensors can no longer monitor this planet."},"1193":{"en":"Gloom Border","desc":"This world is on the border of the interstellar wall of gloom."},"1194":{"en":"ARSENAL AUGMENTATION: ORBITAL NAPALM BARRAGE","desc":"High Command has authorized the temporary addition of the Orbital Napalm Barrage Stratagem to all Helldiver loadouts."},"1195":{"en":"DSS Construction Site- Phase 1","desc":"Construction has began on the Democracy Space Station.  The local populace is honored to host thousands of construction crews for this historic event."},"1196":{"en":"DSS Logistics Hub","desc":"Parts for the Democracy Space Station are prefabricated all over the Galaxy, then shipped here to await assembly.","zh":"DSS物流中心"},"1197":{"en":"Xenoentomology Center","desc":"Those who study Terminid behavior, ecology and E-710 potential gather here for cross-disciplinary research.","zh":"异星昆虫学研究中心"},"1198":{"en":"Deep Mantle Forge Complex","desc":"The smelters and refineries on this planet turn crude materials into usable hardware.","zh":"深部地幔铸造复合体"},"1199":{"en":"DSS Construction Site- Phase 2","desc":"Democracy Space Station construction is well underway. The local economy is flourishing as the planet's populace has centupled, and all the Galaxy can feel their democratic fervor."},"1200":{"en":"ARSENAL AUGMENTATION: A/ARC-3 TESLA TOWER","desc":"High Command has authorized the temporary addition of the A/ARC-3 Tesla Tower Stratagem to all Helldiver loadouts."},"1202":{"en":"THE JET BRIGADE (Enemies)","desc":"The Automatons have deployed a new series of specialized models on this planet. These upgraded bots utilize stolen Jump Pack technology, heartlessly pillaged from the bodies of fallen Helldivers and reverse-engineered into something nearly unrecognizeable.","zh":"喷气旅"},"1203":{"en":"THE JET BRIGADE","desc":"The Automatons have deployed a new series of specialized models on this planet. These upgraded bots utilize stolen Jump Pack technology, heartlessly pillaged from the bodies of fallen Helldivers and reverse-engineered into something nearly unrecognizeable.","zh":"喷气旅"},"1204":{"en":"LIBERTY DAY","desc":"This planet is celebrating Liberty Day."},"1205":{"en":"DSS CONSTRUCTION SITE - PHASE 3","desc":"Construction of the Democracy Space Station is nearing completion. This project, which has employed millions, will soon take its place among the greatest achievements of Democracy.","zh":"DSS建筑工地 - 第3阶段"},"1206":{"en":"TERMINID RESEARCH PRESERVE","desc":"Terminids are held safely within massive compounts on this planet for study and E-710 extraction.","zh":"终结族研究保护区"},"1207":{"en":"ARSENAL AUGMENTATION: E/MG-101 HMG EMPLACEMENT","desc":"High Command has authorized the temporary addition of the E/MG-101 HMG Emplacement Stratagem to all Helldiver loadouts."},"1209":{"en":"EAGLE STORM","desc":"The DSS deploys <i=1>Eagle Strafing Runs</i> during missions.","zh":"“飞鹰”风暴"},"1210":{"en":"ORBITAL BLOCKADE","desc":"<i=1>Hellpod Space Optimization</i> Booster is automatically active for all missions.","zh":"轨道封锁"},"1211":{"en":"PLANETARY BOMBARDMENT","desc":"The DSS fires nonstop orbital bombardments from its suite of 77 PRESIDENTIAL-Class Cannons, providing planetwide artillery support and accelerating liberation efforts. Temporarily, also increases Reinforcement Budget by +1 per squad member and augments all loadouts with FX-12 Shield Generator Relay Stratagem.","zh":"星球轰炸"},"1212":{"en":"EAGLE STORM (Marker)","desc":"Map marker for the Eagle Storm effect."},"1213":{"en":"ORBITAL BLOCKADE (Marker)","desc":"Map marker for the Orbital Blockade effect."},"1214":{"en":"BOMBARDMENT LIBERATION BOOST","desc":"Progress in Liberation Campaigns is accelerated by 150%.","zh":"轰炸·解放加速","zhDesc":"解放战役的推进速度提高 150%。"},"1215":{"en":"ORBITAL BLOCKADE","desc":"<i=1>Defense Campaigns</i> cannot originate from this planet.","zh":"轨道封锁"},"1216":{"en":"EAGLE STORM","desc":"Enemy progress in <i=1>Defense Campaigns</i> is slowed.","zh":"“飞鹰”风暴"},"1217":{"en":"DEMOCRACY SPACE STATION","desc":"A Helldiver-operated weapon of mass liberation. Paid for with the blood of soldiers and the credits of taxpayers, this technological marvel is Democracy made manifest.","zh":"民主空间站（DSS）"},"1222":{"en":"Regen Override","desc":"Regen Rate is set to a fixed 10000 per hour."},"1226":{"en":"ARSENAL AUGMENTATION: FAF-14 SPEAR","desc":"High Command has authorized the temporary addition of the FAF-14 Spear Stratagem to all Helldiver loadouts."},"1227":{"en":"ARSENAL AUGMENTATION: MG-43 MACHINE GUN","desc":"High Command has authorized the temporary addition of the MG-43 Machine Gun Stratagem to all Helldiver loadouts."},"1228":{"en":"MERIDIAN BLACK HOLE (old map marker)","desc":"The prosperous Meridia was corrupted into a Terminid Supercolony, necessitating its destruction using the mysterious Dark Fluid.  This galactic scar is all that remains."},"1229":{"en":"MERIDIAN BLACK HOLE","desc":"The prosperous Meridia was corrupted into a Terminid Supercolony, necessitating its destruction using the mysterious Dark Fluid.  This galactic scar is all that remains.","zh":"默里迪恩黑洞"},"1230":{"en":"MERIDIAN BLACK HOLE","desc":"The prosperous Meridia was corrupted into a Terminid Supercolony, necessitating its destruction using the mysterious Dark Fluid. This galactic scar is all that remains. Advisory: volatile spacetime fluctuations currently prohibit FTL travel to the Meridian Black Hole.","zh":"默里迪恩黑洞"},"1231":{"en":"ARSENAL AUGMENTATION: MD-8 GAS MINES","desc":"High Command has authorized the temporary addition of the MD-8 Gas Mines Stratagem to all Helldiver loadouts."},"1232":{"en":"FACTORY HUB","desc":"The hard workers on this planet produce goods vital to the war effort, as well as to the prosperity of Super Earth.","zh":"工厂枢纽"},"1233":{"en":"ARSENAL AUGMENTATION: STA-X3 W.A.S.P. LAUNCHER","desc":"High Command has authorized the temporary addition of the StA-X3 W.A.S.P. Launcher Stratagem to all Helldiver loadouts."},"1234":{"en":"CENTER OF SCIENCE","desc":"On this planet, the Ministry of Science's best and brightest work on their next breakthrough.","zh":"科学中心"},"1235":{"en":"ARSENAL AUGMENTATION: MD-17 ANTI-TANK MINES","desc":"High Command has authorized the temporary addition of the MD-17 Anti-Tank Mines Stratagem to all Helldiver loadouts."},"1236":{"en":"CENTER FOR CIVILIAN SURVEILLANCE AND SAFETY","desc":"The Ministry of Truth analyzes citizens' activity, speech, data, DNA, RNA, and neural topology here.","zh":"公民监控和安全中心"},"1237":{"en":"ARSENAL AUGMENTATION: ORBITAL 380MM HE BARRAGE","desc":"High Command has authorized the temporary addition of the Orbital 380mm HE Barrage Stratagem to all Helldiver loadouts.","zh":"军械强化：轨道 380mm 高爆弹幕","zhDesc":"最高指挥部已授权，临时为所有绝地潜兵的装备配置加入轨道 380mm 高爆弹幕战略配备。"},"1238":{"en":"OPERATIONAL SUPPORT","desc":"The presence of the DSS near this planet provides a slight boost to <i=1>Liberation Campaign</i> progress.","zh":"行动支持"},"1239":{"en":"JET BRIGADE FACTORIES","desc":"Vertically enhanced Jet Brigade soldiers are produced here.","zh":"喷气旅孵化厂"},"1240":{"en":"VERGE OF DESTRUCTION","desc":"This planet is under threat of destruction."},"1241":{"en":"FRACTURED PLANET","desc":"All that remains of a planet torn apart by the Meridian singularity. A solemn reminder of the desolation Tyranny leaves in its wake.","zh":"碎裂星球"},"1242":{"en":"MOVING PLANET","desc":"This planet is moving and is estimated to impact Super Earth."},"1243":{"en":"PREDATOR STRAIN (Enemies)","desc":"A Gloom-enhanced strain of Terminids has been reported on this planet. SEAF patrols have been lured into ambushes, and picked off by unseen assailants. Every ounce of a Helldiver's superior senses will be required to hunt down this dangerous threat.","zh":"掠食变种"},"1244":{"en":"Spore Burst Strain (Enemies)","desc":"A Gloom-enhanced strain of Terminids has been reported on this planet. They can explode into spores.","zh":"孢裂变种"},"1245":{"en":"PREDATOR STRAIN","desc":"A Gloom-enhanced strain of Terminids has been reported on this planet. SEAF patrols have been lured into ambushes, and picked off by unseen assailants. Every ounce of a Helldiver's superior senses will be required to hunt down this dangerous threat.","zh":"掠食变种"},"1246":{"en":"CAMPAIGN BLOCKER","desc":"Campaigns cannot be launched."},"1247":{"en":"ARSENAL AUGMENTATION: MD-8 GAS MINES","desc":"High Command has authorized the temporary addition of the MD-8 Gas Mines Stratagem to all Helldiver loadouts."},"1248":{"en":"THE INCINERATION CORPS (Enemies)","desc":"An Automaton unit equipped with flame throwers and incendiary ammunition is active on this planet. These wanton arsonists will not rest until they have razed all that humankind holds dear.","zh":"炽灼部队"},"1249":{"en":"THE INCINERATION CORPS","desc":"An Automaton unit equipped with flame throwers and incendiary ammunition is active on this planet. These wanton arsonists will not rest until they have razed all that humankind holds dear.","zh":"炽灼部队"},"1252":{"en":"FRACTURED PLANET","desc":"All that remains of a planet torn apart by the Meridian singularity. A solemn reminder of the desolation Tyranny leaves in its wake.","zh":"碎裂星球"},"1254":{"en":"ARSENAL AUGMENTATION: MG-206 HEAVY MACHINE GUN","desc":"High Command has authorized the temporary addition of the MG-206 Heavy Machine Gun Stratagem to all Helldiver loadouts."},"1256":{"en":"ARSENAL AUGMENTATION: E/GL-21 GRENADIER BATTLEMENT","desc":"High Command has authorized the temporary addition of the E/GL-21 Grenadier Battlement Stratagem to all Helldiver loadouts."},"1261":{"en":"EXOSUIT RESERVES","desc":"The presence of the DSS near this planet provides a -35% cooldown reduction to the EXO-45 Patriot Exosuit stratagem.","zh":"外骨骼装甲储备"},"1262":{"en":"EXOSUIT RESERVES","desc":"The presence of the DSS near this planet provides a -35% cooldown reduction to the EXO-49 Emancipator Exosuit stratagem.","zh":"外骨骼装甲储备"},"1263":{"en":"ARSENAL AUGMENTATION: M-105 STALWART","desc":"High Command has authorized the temporary addition of the M-105 Stalwart Stratagem to all Helldiver loadouts."},"1267":{"en":"ARSENAL AUGMENTATION: ORBITAL GAS STRIKE","desc":"High Command has authorized the temporary addition of the Orbital Gas Strike Stratagem to all Helldiver loadouts."},"1268":{"en":"NEGATIVE ENERGY LABORATORY","desc":"Scientists without fear of implosion or spaghettification study negative energy here.","zh":"负能量实验室"},"1269":{"en":"The Great Host","desc":"The Illuminate invasion fleet, constructed in secret behind the veil of the Meridian Wormhole. It is headed for Super Earth itself.","zh":"大军"},"1274":{"en":"ARSENAL AUGMENTATION: M-105 STALWART","desc":"High Command has authorized the temporary addition of the M-105 Stalwart Stratagem to all Helldiver loadouts."},"1276":{"en":"ARSENAL AUGMENTATION: FX-12 SHIELD GENERATOR RELAY","desc":"High Command has authorized the temporary addition of the FX-12 Shield Generator Relay Stratagem to all Helldiver loadouts."},"1277":{"en":"ARSENAL AUGMENTATION: ORBITAL NAPALM BARRAGE","desc":"High Command has authorized the temporary addition of the Orbital Napalm Barrage Stratagem to all Helldiver loadouts."},"1279":{"en":"ARSENAL AUGMENTATION: M-102 FAST RECONNAISSANCE VEHICLE","desc":"High Command has authorized the temporary addition of the M-102 Fast Reconnaissance Vehicle Stratagem to all Helldiver loadouts."},"1280":{"en":"ARSENAL AUGMENTATION: ORBITAL SMOKE STRIKE","desc":"High Command has authorized the temporary addition of the Orbital Smoke Strike Stratagem to all Helldiver loadouts."},"1281":{"en":"ARSENAL AUGMENTATION: EAGLE SMOKE STRIKE","desc":"High Command has authorized the temporary addition of the Eagle Smoke Strike Stratagem to all Helldiver loadouts."},"1282":{"en":"HELLDIVER TRAINING FACILITIES","desc":"Here, the best of the best go through the rigorous Helldiver training that will earn them their capes.","zh":"绝地潜兵训练基地"},"1283":{"en":"FACTORY STRIDER SURGE","desc":"Significantly higher Factory Strider numbers have been observed on this planet."},"1284":{"en":"ARSENAL AUGMENTATION: GR-8 RECOILLESS RIFLE","desc":"High Command has authorized the temporary addition of the GR-8 Recoilless Rifle Stratagem to all Helldiver loadouts."},"1285":{"en":"IMPALER RAMPAGE","desc":"Significantly higher Impaler numbers have been observed on this planet."},"1286":{"en":"NEW HOPE CONSTRUCTION SITE","desc":"One of 3 Maximum Security Cities is under construction here.","zh":"希望新城建造区"},"1287":{"en":"NEW HOPE CITY","desc":"The flagship Maximum Security City. Impregnable to Tyranny; the future of the Federation.","zh":"希望新城"},"1288":{"en":"SPORE BURST SCAVENGER RAMPAGE","desc":"Significantly increased levels of Spore Burst Scavengers have been reported on this planet."},"1291":{"en":"NEW ASPIRATION CITY","desc":"One of 3 Maximum Security Cities. Impregnable to Tyranny; the future of the Federation.","zh":"志向新城"},"1292":{"en":"NEW YEARNING CITY","desc":"One of 3 Maximum Security Cities. Impregnable to Tyranny; the future of the Federation.","zh":"盛盼新城"},"1293":{"en":"CHARGER RAMPAGE","desc":"Significantly increased levels of Chargers have been reported on this planet."},"1295":{"en":"TYRANNY PARK 2","desc":"The extensive Terminid enclosures here allow scientists to study Terminid behavior, and civilians to take pictures with Brood Commanders.","zh":"第二代暴政公园"},"1303":{"en":"RUPTURE STRAIN (ENEMIES)","desc":"A deadly strain of ground-bursting Terminids is present on this planet.","zh":"爆裂虫族变种"},"1304":{"en":"OUTPOST ALPHA","desc":"The first manned site established in Gloom-infested space.","zh":"阿尔法哨站"},"1306":{"en":"DRAGONROACHES (Enemies)","desc":"Terminid Dragonroaches menace the skies of this planet.","zh":"蟑龙"},"1307":{"en":"HIVE LORDS (Enemies)","desc":"Terminid Hive Lords have been detected on this planet.","zh":"霸王虫"},"1308":{"en":"HIVE LORDS","desc":"Terminid Hive Lords have been detected on this planet.","zh":"霸王虫"},"1309":{"en":"DRAGONROACHES","desc":"Terminid Dragonroaches menace the skies of this planet.","zh":"蟑龙"},"1310":{"en":"RUPTURE STRAIN","desc":"A deadly strain of ground-bursting Terminids is present on this planet.","zh":"爆裂虫族变种"},"1311":{"en":"HIVE WORLD","desc":"This planet has been completely infested by the Terminids, transformed inside and out into a hive of Tyranny. It is a source of Gloom spores.","zh":"虫窝世界"},"1324":{"en":"ULTRAMAFIC MINE","desc":"A mine extracting platinum from deep-seated deposits of igneous rock.","zh":"超镁铁矿井"},"1329":{"en":"LIBERTY DAY CELEBRATION","desc":"Super Earth, our home, is the center of Liberty Day Festivities. Together, all citizens can watch on television the annual Defense Parade, the Justice Executions, and of course, the Freedom Fireworks. \n\nOn this special day, Helldivers are encouraged to visit Super Earth and watch this year's fireworks from their Super Destroyers.","zh":"解放日庆典"},"1342":{"en":"CENTER FOR THE CONFINEMENT OF DISSIDENCE (CECOD)","desc":"This planet-wide ultra-high-security facility provides ample space for the secure confinement of terrorist dissidents until they are fully rehabilitated and re-educated.","zh":"异见监禁中心 (CECOD)"},"1344":{"en":"PANDORA BASE","desc":"The top-secret site where augmentations to the DSS are constructed.","zh":"潘多拉基地"},"1352":{"en":"CONVENTIONAL BLACK HOLE","desc":"This former planet is now nothing but a normal, stable black hole.","zh":"常规黑洞"},"1353":{"en":"DATA CENTER","desc":"The Automatons store large amounts of encrypted information here.","zh":"数据中心"},"1355":{"en":"HEAVY ARMOR SURGE","desc":"Prepare to counter high numbers of heavily armored enemies.","zh":"重甲敌军激增"},"1357":{"en":"HULK SURGE","desc":"High numbers of enemy Hulks have been reported on this planet. Prepare to counter heavily armored enemies.","zh":"巨型者激增"},"1359":{"en":"DEVASTATOR SURGE","desc":"The Automatons have deployed high numbers of Devastators to this planet.","zh":"蹂躏者激增"},"1360":{"en":"CYBORGS (Enemies)","desc":"Cyborgs are deployed to the battlefield of this planet, leading their Automaton armies.","zh":"生化人"},"1361":{"en":"CYBORGS","desc":"Cyborgs are deployed to the battlefield of this planet, leading their Automaton armies.","zh":"生化人"},"1373":{"en":"CLASS 1 EXOSTORM","desc":"Isolated Exostorm pockets are materializing across the planet and rapidly gaining momentum.","zh":"1级异界风暴"},"1374":{"en":"CLASS 2 EXOSTORM","desc":"Exostorm fronts are coalescing into a dense system that threatens to engulf the entire planet.","zh":"2级异界风暴"},"1375":{"en":"CLASS 3 EXOSTORM","desc":"The Exostorm has reached critical mass, enveloping the planet in an ominous tempest that defies atmospheric physics.","zh":"3级异界风暴"},"1376":{"en":"The Void","desc":"This world is enveloped by The Void.","zh":"寂域"},"1377":{"en":"MINDLESS MASSES (Enemies)","desc":"The Illuminate are converting large numbers of Super Earth citizens into Voteless-type enemies on this planet. Prepare to face a twisted, indoctrinated horde.","zh":"无脑群氓"},"1378":{"en":"MINDLESS MASSES","desc":"The Illuminate are converting large numbers of Super Earth citizens into Voteless-type enemies on this planet. Prepare to face a twisted, indoctrinated horde.","zh":"无脑群氓"},"1379":{"en":"APPROPRIATORS","desc":"The Illuminate are deploying only their own kind to this planet, a clear indication of the operation's importance and/or xenophobic nature. Prepare to face foot soldiers, drones, and piloted mechanical constructs.","zh":"占领者"},"1380":{"en":"APPROPRIATORS (Enemies)","desc":"The Illuminate are deploying only their own kind to this planet, a clear indication of the operation's importance and/or xenophobic nature. Prepare to face foot soldiers, drones, and piloted mechanical constructs.","zh":"占领者"},"1386":{"en":"SPORE BURST STRAIN","desc":"A mutation causes Terminids on this planet to generate excess hormonal spores, which drive other similarly mutated Terminids into a frenzy. Prepare to face enemies that bolster each others' speed.","zh":"孢裂变种"},"1387":{"en":"COMMUNICATIONS ARRAY","desc":"The relay towers on this planet are important to Automaton communications.","zh":"通信阵列"},"1395":{"en":"TERMINID CONTROL SYSTEM+","desc":"On this planet, a network of Termicide-dispensing towers repels Terminids emerging from the Gloom.","zh":"终结族遏制体系+"},"1400":{"en":"Heavy SEAF Presence","desc":"Conventional SEAF forces are heavily deployed across this planet, and may directly support Helldiver missions.","zh":"超级地球武装部队重兵驻守"},"1401":{"en":"Heavy SEAF Presence (Enemies)","desc":"Conventional SEAF forces are heavily deployed across this planet, and may directly support Helldiver missions.","zh":"超级地球武装部队重兵驻守"},"1402":{"en":"VOTE SNATCHERS (Enemies)","desc":"The Illuminate have unleashed the next wave of their democratically voided thralls on this planet. Expect violent voter suppression tactics.","zh":"窃票者"},"1403":{"en":"VOTE SNATCHERS","desc":"The Illuminate have unleashed the next wave of their democratically voided thralls on this planet. Expect violent voter suppression tactics.","zh":"窃票者"},"1406":{"en":"SIDEBOARD VOID","desc":"This planet is within a SIDEBOARD area, specifically SIDEBOARD VOID"},"1407":{"en":"VOID GATEWAY","desc":"This planet serves as a connective point between this galaxy and the Void, allowing travel between the two spaces.","zh":"寂域通路"},"1412":{"en":"ANOMALY LOCATION","desc":"All readings, or the notable lack thereof, indicate that the source of the Void anomaly is located here. All effort must go to enabling FTL travel to these coordinates.","zh":"异常地点"},"1413":{"en":"INVASION FLEET (Enemies)","desc":"The main invasion fleet of the Illuminate, from arrogant Overseers to throngs of brainwashed Super Earth civilians, are present on this planet. Exterminate on sight or else risk violent resistance, or worse, treasonous propaganda.","zh":"入侵舰队"},"1414":{"en":"INVASION FLEET","desc":"The main invasion fleet of the Illuminate, from arrogant Overseers to throngs of brainwashed Super Earth civilians, are present on this planet. Exterminate on sight or else risk violent resistance, or worse, treasonous propaganda.","zh":"入侵舰队"},"1418":{"en":"Force Evacuation","desc":"Super Earth is currently evacuating personnel from this planet."},"1430":{"en":"CAUSTIC STRAIN (Enemies)","desc":"A strain of Terminids with highly alkaline bile sacs have infested this planet. Prepare to face enemies that discharge corrosive fluids and burst violently upon death.","zh":"腐蚀变种"},"1431":{"en":"CAUSTIC STRAIN","desc":"A strain of Terminids with highly alkaline bile sacs have infested this planet. Prepare to face enemies that discharge corrosive fluids and burst violently upon death.","zh":"腐蚀变种"},"1432":{"en":"HIVE WORLD","desc":"This planet has been completely infested by the Terminids, transformed inside and out into a hive of Tyranny. It is a source of Gloom spores.","zh":"虫窝世界"},"1433":{"en":"NOXIOUS STRAIN","desc":"A strain of Terminids with toxin-secreting glands is lurking on this planet. Prepare to face enemies that strike with incapacitating venom.","zh":"毒瘴变种"},"1434":{"en":"NOXIOUS STRAIN (Enemies)","desc":"A strain of Terminids with toxin-secreting glands is lurking on this planet. Prepare to face enemies that strike with incapacitating venom.","zh":"毒瘴变种"},"1435":{"en":"BOTNET SQUADRON (Enemies)","desc":"The Botnet Squadron are terrorizing airspace that rightfully belongs to Super Earth on this planet. Autonomous Strafers suppress Helldiver movement while Siege Cruisers unleash orbital bombardments with the sole purpose of undermining the glorious march of Democracy.","zh":"机器人网络中队"},"1436":{"en":"BOTNET SQUADRON","desc":"The Botnet Squadron are terrorizing airspace that rightfully belongs to Super Earth on this planet. Autonomous Strafers suppress Helldiver movement while Siege Cruisers unleash orbital bombardments with the sole purpose of undermining the glorious march of Democracy.","zh":"机器人网络中队"}}}      { sectors, sectorByPlanet, effects }  (see galaxy-data.json)
   ========================================================================== */

const HD2_DATA_URL = "/helldivers-war/data";
const HD2_POLL_MS = 120000;
const HD2_FETCH_TIMEOUT_MS = 15000;
const HD2_MODE_KEY = "hd2hud.mode.v1";
const HD2_CACHE_KEY = "hd2hud.payload.v3";
const HD2_CACHE_MAX_AGE_MS = 86400000;

/** { en: {index: name}, zh: {index: name} }, bundled at build time. */
const HD2_PLANETS = {"en":{"0":"SUPER EARTH","1":"KLEN DAHTH II","2":"PATHFINDER V","3":"WIDOW'S HARBOR","4":"NEW HAVEN","5":"PILEN V","6":"HYDROFALL PRIME","7":"ZEA RUGOSIA","8":"DARROWSPORT","9":"FORNSKOGUR II","10":"MIDASBURG","11":"CERBERUS IIIc","12":"PROSPERITY FALLS","13":"OKUL VI","14":"MARTYR'S BAY","15":"FREEDOM PEAK","16":"FORT UNION","17":"KELVINOR","18":"WRAITH","19":"IGLA","20":"NEW KIRUNA","21":"FORT JUSTICE","22":"ZEGEMA PARADISE","23":"PROVIDENCE","24":"PRIMORDIA","25":"SULFURA","26":"NUBLARIA I","27":"KRAKATWO","28":"VOLTERRA","29":"CRUCIBLE","30":"VEIL","31":"MARRE IV","32":"FORT SANCTUARY","33":"SEYSHEL BEACH","34":"HELLMIRE","35":"EFFLUVIA","36":"SOLGHAST","37":"DILUVIA","38":"VIRIDIA PRIME","39":"OBARI","40":"MYRADESH","41":"ATRAMA","42":"EMERIA","43":"BARABOS","44":"FENMIRE","45":"MASTIA","46":"SHALLUS","47":"KRAKABOS","48":"IRIDICA","49":"AZTERRA","50":"AZUR SECUNDUS","51":"IVIS","52":"SLIF","53":"CARAMOOR","54":"KHARST","55":"EUKORIA","56":"MYRIUM","57":"KERTH SECUNDUS","58":"PARSH","59":"REAF","60":"IRULTA","61":"EMORATH","62":"ILDUNA PRIME","63":"MAW","64":"MERIDIA","65":"BOREA","66":"CURIA","67":"TARSH","68":"SHELT","69":"IMBER","70":"BLISTICA","71":"RATCH","72":"JULHEIM","73":"VALGAARD","74":"ARKTURUS","75":"ESKER","76":"TERREK","77":"CIRRUS","78":"CRIMSICA","79":"HEETH","80":"VELD","81":"ALTA V","82":"URSICA XI","83":"INARI","84":"SKAASH","85":"MORADESH","86":"RASP","87":"BASHYR","88":"REGNUS","89":"MOG","90":"VALMOX","91":"IRO","92":"GRAFMERE","93":"NEW STOCKHOLM","94":"OASIS","95":"GENESIS PRIME","96":"OUTPOST 32","97":"CALYPSO","98":"ELYSIAN MEADOWS","99":"SANGIS","100":"TRANDOR","101":"EAST IRIDIUM TRADING BAY","102":"LIBERTY RIDGE","103":"BALDRICK PRIME","104":"THE WEIR","105":"KUPER","106":"OSLO STATION","107":"PÖPLI IX","108":"GUNVALD","109":"DOLPH","110":"BEKVAM III","111":"DUMA TYR","112":"VERNEN WELLS","113":"AESIR PASS","114":"AURORA BAY","115":"PENTA","116":"GAELLIVARE","117":"VOG-SOJOTH","118":"KIRRIK","119":"MORTAX PRIME","120":"WILFORD STATION","121":"PIONEER II","122":"ERSON SANDS","123":"SOCORRO III","124":"BORE ROCK","125":"FENRIR III","126":"TURING","127":"ANGEL'S VENTURE","128":"DARIUS II","129":"ACAMAR IV","130":"ACHERNAR SECUNDUS","131":"ACHIRD III","132":"ACRAB XI","133":"ACRUX IX","134":"ACUBENS PRIME","135":"ADHARA","136":"AFOYAY BAY","137":"AIN-5","138":"ALAIRT III","139":"ALAMAK VII","140":"ALARAPH","141":"ALATHFAR XI","142":"ANDAR","143":"ASPEROTH PRIME","144":"BELLATRIX","145":"BOTEIN","146":"OSUPSAM","147":"BRINK-2","148":"BUNDA SECUNDUS","149":"CANOPUS","150":"CAPH","151":"CASTOR","152":"DURGEN","153":"DRAUPNIR","154":"MORT","155":"INGMAR","156":"CHARBAL-VII","157":"CHARON PRIME","158":"CHOEPESSA IV","159":"CHOOHE","160":"CHORT BAY","161":"CLAORELL","162":"CLASA","163":"DEMIURG","164":"DENEB SECUNDUS","165":"ELECTRA BAY","166":"ENULIALE","167":"EPSILON PHOENCIS VI","168":"ERATA PRIME","169":"ESTANU","170":"FORI PRIME","171":"GACRUX","172":"GAR HAREN","173":"GATRIA","174":"GEMMA","175":"GRAND ERRANT","176":"HADAR","177":"HAKA","178":"HALDUS","179":"HALIES PORT","180":"HERTHON SECUNDUS","181":"HESOE PRIME","182":"HEZE BAY","183":"HORT","184":"HYDROBIUS","185":"KARLIA","186":"KEID","187":"KHANDARK","188":"KLAKA 5","189":"KNETH PORT","190":"KRAZ","191":"KUMA","192":"LASTOFE","193":"LENG SECUNDUS","194":"LESATH","195":"MAIA","196":"MALEVELON CREEK","197":"MANTES","198":"MARFARK","199":"MARTALE","200":"MATAR BAY","201":"MEISSA","202":"MEKBUDA","203":"MENKENT","204":"MERAK","205":"MERGA IV","206":"MINCHIR","207":"MINTORIA","208":"MORDIA 9","209":"NABATEA SECUNDUS","210":"NAVI VII","211":"NIVEL 43","212":"OSHAUNE","213":"OVERGOE PRIME","214":"PANDION-XXIV","215":"PARTION","216":"PEACOCK","217":"PHACT BAY","218":"PHERKAD SECUNDUS","219":"POLARIS PRIME","220":"POLLUX 31","221":"PRASA","222":"PROPUS","223":"RAS ALGETHI","224":"RD-4","225":"ROGUE 5","226":"RIRGA BAY","227":"SEASSE","228":"SENGE 23","229":"SETIA","230":"SHETE","231":"SIEMNOT","232":"SIRIUS","233":"SKAT BAY","234":"SPHERION","235":"STOR THA PRIME","236":"STOUT","237":"TERMADON","238":"TIBIT","239":"TIEN KWAN","240":"TROOST","241":"UBANEA","242":"USTOTU","243":"VANDALON IV","244":"VARYLIA 5","245":"WASAT","246":"VEGA BAY","247":"WEZEN","248":"VINDEMITARIX PRIME","249":"X-45","250":"YED PRIOR","251":"ZEFIA","252":"ZOSMA","253":"ZZANIAH PRIME","254":"SKITTER","255":"EUPHORIA III","256":"DIASPORA X","257":"GEMSTONE BLUFFS","258":"ZAGON PRIME","259":"OMICRON","260":"CYBERSTAN","261":"FURY","262":"K","264":"NEW INSIGHT","265":"WAYWARD","266":"MOX","267":"BIG ROCK","268":"LUXURIANT","269":"BRILLIANCE","270":"FRONTERIA","271":"ZYGOS","272":"BASQUINE VIII","273":"ALDERIDGE COVE"},"zh":{"0":"超级地球","1":"克伦达斯II","2":"开拓者V","3":"寡妇港","4":"纽黑文","5":"皮伦V","6":"水瀑主星","7":"泽亚鲁戈西亚","8":"达罗斯波特","9":"福恩斯科古尔II","10":"弥达斯堡","11":"刻耳柏洛斯IIIc","12":"繁荣瀑布","13":"欧库VI","14":"烈士湾","15":"弗里敦峰","16":"联合堡","17":"开尔文奥尔","18":"幽灵","19":"伊格勒","20":"新基鲁纳","21":"正义堡","22":"泽格马乐土","23":"普罗维登斯","24":"普莱默迪亚","25":"萨尔弗拉","26":"努布拉里亚I","27":"克拉克图","28":"沃尔泰拉","29":"熔炉","30":"帷幕","31":"马尔IV","32":"庇护堡","33":"塞舌尔海滩","34":"海尔迈尔","35":"艾芙鲁维亚","36":"索尔加斯特","37":"迪卢维亚","38":"维尔伊迪亚主星","39":"欧巴里","40":"米拉戴什","41":"阿特拉玛","42":"埃梅里亚","43":"巴勒博斯","44":"范迈尔","45":"玛斯蒂亚","46":"沙勒斯","47":"克拉克博斯","48":"艾丽迪卡","49":"艾孜泰拉","50":"艾热尔次星","51":"艾维斯","52":"斯利夫","53":"开勒莫尔","54":"喀斯特","55":"欧科里亚","56":"梅里翁","57":"克斯次星","58":"帕尔什","59":"利夫","60":"艾鲁尔塔","61":"艾莫拉斯","62":"伊尔都纳主星","63":"深渊","64":"默里迪亚","65":"博瑞亚","66":"居里亚","67":"塔尔什","68":"谢尔特","69":"因博尔","70":"布里斯提卡","71":"拉奇","72":"尤尔海姆","73":"瓦尔加德","74":"阿克图勒斯","75":"艾斯克尔","76":"泰雷克","77":"希勒斯","78":"克里姆西卡","79":"希斯","80":"维尔德","81":"奥尔塔V","82":"厄西卡XI","83":"伊纳里","84":"斯卡什","85":"莫拉戴什","86":"拉斯普","87":"巴希尔","88":"雷格努斯","89":"莫格","90":"瓦尔莫克斯","91":"伊罗","92":"格拉夫米尔","93":"新斯德哥尔摩","94":"绿洲","95":"创世主星","96":"32号哨站","97":"卡利普索","98":"埃律西昂草原","99":"赤血","100":"特兰道尔","101":"东铱贸易湾","102":"解放岭","103":"巴尔德里克主星","104":"维尔","105":"库珀","106":"奥斯陆站","107":"珀普利IX","108":"古恩瓦尔德","109":"多尔夫","110":"贝克温III","111":"杜马提尔","112":"佛农井","113":"亚萨关隘","114":"极光湾","115":"彭塔","116":"耶利瓦勒","117":"佛戈索约斯","118":"基里克","119":"摩尔塔克斯主星","120":"威尔福德站","121":"先驱II","122":"厄尔森桑兹","123":"索科罗III","124":"博尔岩","125":"芬里尔III","126":"图灵","127":"天使投资","128":"大流士II","129":"天园六IV","130":"水委一次星","131":"王良三III","132":"房宿四XI","133":"十字架二IX","134":"柳宿增三主星","135":"弧矢七","136":"艾福亚湾","137":"毕宿一5","138":"艾列尔特III","139":"天大将军一VII","140":"右执法","141":"织女增三XI","142":"安达尔","143":"阿斯佩洛斯主星","144":"参宿五","145":"天阴四","146":"欧苏普森","147":"布林克2","148":"天垒城一次星","149":"老人","150":"王良一","151":"北河二","152":"德尔根","153":"德罗普尼尔","154":"莫特","155":"英格玛","156":"查巴尔VII","157":"卡戎主星","158":"科埃佩萨IV","159":"丘伊","160":"雀特湾","161":"可洛尔","162":"克拉萨","163":"戴米尔基","164":"天津四次星","165":"昴宿一湾","166":"安努力亚","167":"艾普斯林芬赛斯VI","168":"艾拉特主星","169":"伊斯塔努","170":"佛里主星","171":"十字架一","172":"轧尔哈伦","173":"盖尔崔亚","174":"贯索四","175":"大艾伦特","176":"马腹一","177":"哈卡","178":"海德斯","179":"海利斯港","180":"赫尔松次星","181":"海索主星","182":"角宿二湾","183":"哈尔特","184":"哈卓毕亚斯","185":"可利亚","186":"九州殊口增七","187":"勘达尔克","188":"克拉卡5","189":"克奈斯港","190":"轸宿四","191":"天棓二","192":"赖斯斗夫","193":"蓝恩次星","194":"尾宿八","195":"昴宿四","196":"麦拉芬蒙河","197":"蒙特斯","198":"玛尔法克","199":"玛尔特","200":"玛塔","201":"觜宿一","202":"井宿七","203":"库楼三","204":"北斗二","205":"玄戈增二IV","206":"敏切尔","207":"敏托瑞亚","208":"摩帝亚9","209":"那贝塔次星","210":"阁道二","211":"尼维尔43","212":"欧绍恩","213":"欧维果主星","214":"帕狄恩XXIV","215":"帕尔晨","216":"孔雀十一","217":"丈人一湾","218":"北极一次星","219":"北极星主星","220":"北河三31","221":"普拉萨","222":"五诸侯三","223":"帝座","224":"RD4","225":"罗格5","226":"里尔加湾","227":"西斯","228":"新戈23","229":"赛提亚","230":"赛特","231":"席姆纳特","232":"天狼星","233":"斯卡特湾","234":"斯飞利昂","235":"斯特萨主星","236":"斯图尔特","237":"特尔玛登","238":"提比特","239":"天关","240":"特鲁斯特","241":"乌巴尼亚","242":"伍斯特图","243":"万达隆IV","244":"瓦瑞拉亚5","245":"天樽二","246":"织女一湾","247":"弧矢一","248":"文德米塔里克斯主星","249":"X45","250":"天市右垣九","251":"赛飞亚","252":"太微右垣五","253":"藏尼亚主星","254":"斯基特","255":"欧福利亚III","256":"大流散X","257":"宝石崖","258":"扎贡主星","259":"奥密克戎","260":"生化斯坦","261":"费里","262":"K","264":"新悟","265":"逸泊","266":"莫克斯","267":"巨岩","268":"富源","269":"璨光","270":"边陲","271":"齐戈斯","272":"巴斯金VIII","273":"阿尔德里奇湾"}};
/** { sectors: {name:{zh,en}}, sectorByPlanet: {index: name}, effects: {id:{en,zh,desc}} } */
const HD2_GALAXY = {"source":{"build":"current","note":"helldivers-2/json + game localization"},"sectors":{"Sol":{"en":"SOL SECTOR","zh":"太阳系","planets":1},"Altus":{"en":"ALTUS SECTOR","zh":"阿尔特斯分区","planets":5},"Barnard":{"en":"BARNARD SECTOR","zh":"巴纳德分区","planets":6},"Ferris":{"en":"FERRIS SECTOR","zh":"费里斯分区","planets":4},"Cancri":{"en":"CANCRI SECTOR","zh":"康古利伊分区","planets":5},"Gothmar":{"en":"GOTHMAR SECTOR","zh":"戈特玛分区","planets":3},"Cantolus":{"en":"CANTOLUS SECTOR","zh":"坎托鲁斯分区","planets":5},"Orion":{"en":"ORION SECTOR","zh":"猎户座分区","planets":9},"Idun":{"en":"IDUN SECTOR","zh":"伊顿分区","planets":4},"Kelvin":{"en":"KELVIN SECTOR","zh":"凯尔文分区","planets":5},"Iptus":{"en":"IPTUS SECTOR","zh":"伊普都斯分区","planets":6},"Celeste":{"en":"CELESTE SECTOR","zh":"塞勒斯特分区","planets":6},"Korpus":{"en":"KORPUS SECTOR","zh":"科普斯分区","planets":5},"Mirin":{"en":"MIRIN SECTOR","zh":"米琳分区","planets":4},"Marspira":{"en":"MARSPIRA SECTOR","zh":"马斯皮拉分区","planets":5},"Talus":{"en":"TALUS SECTOR","zh":"塔洛斯分区","planets":4},"Sten":{"en":"STEN SECTOR","zh":"斯坦分区","planets":6},"Gallux":{"en":"GALLUX SECTOR","zh":"加卢克斯分区","planets":6},"Morgon":{"en":"MORGON SECTOR","zh":"莫根分区","planets":4},"Rictus":{"en":"RICTUS SECTOR","zh":"瑞克图斯分区","planets":7},"Saleria":{"en":"SALERIA SECTOR","zh":"萨勒莉亚分区","planets":4},"Meridian":{"en":"MERIDIAN SECTOR","zh":"默里迪亚分区","planets":4},"Umlaut":{"en":"UMLAUT SECTOR","zh":"乌姆劳特分区","planets":5},"Sagan":{"en":"SAGAN SECTOR","zh":"萨根分区","planets":3},"Gellert":{"en":"GELLERT SECTOR","zh":"盖勒特分区","planets":5},"Nanos":{"en":"NANOS SECTOR","zh":"纳诺斯分区","planets":4},"Arturion":{"en":"ARTURION SECTOR","zh":"阿图里昂分区","planets":7},"Falstaff":{"en":"FALSTAFF SECTOR","zh":"法尔斯塔夫分区","planets":4},"Draco":{"en":"DRACO SECTOR","zh":"天龙座分区","planets":3},"Borgus":{"en":"BORGUS SECTOR","zh":"博格斯分区","planets":4},"Ursa":{"en":"URSA SECTOR","zh":"大熊座分区","planets":4},"Hanzo":{"en":"HANZO SECTOR","zh":"半藏分区","planets":5},"Guang":{"en":"GUANG SECTOR","zh":"古安分区","planets":5},"Omega":{"en":"OMEGA SECTOR","zh":"欧米茄分区","planets":6},"Tarragon":{"en":"TARRAGON SECTOR","zh":"塔拉戈分区","planets":5},"Theseus":{"en":"THESEUS SECTOR","zh":"忒修斯分区","planets":6},"Xzar":{"en":"XZAR SECTOR","zh":"兹亚尔分区","planets":6},"Hydra":{"en":"HYDRA SECTOR","zh":"长蛇座分区","planets":3},"Valdis":{"en":"VALDIS SECTOR","zh":"瓦尔迪斯分区","planets":6},"Lacaille":{"en":"LACAILLE SECTOR","zh":"拉凯欧分区","planets":4},"Tanis":{"en":"TANIS SECTOR","zh":"塔尼斯分区","planets":6},"Jin Xi":{"en":"JIN XI SECTOR","zh":"锦栖分区","planets":7},"Akira":{"en":"AKIRA SECTOR","zh":"阿基拉分区","planets":5},"Severin":{"en":"SEVERIN SECTOR","zh":"塞弗林分区","planets":5},"Andromeda":{"en":"ANDROMEDA SECTOR","zh":"仙女座分区","planets":5},"Trigon":{"en":"TRIGON SECTOR","zh":"特里贡分区","planets":7},"L'estrade":{"en":"L'ESTRADE SECTOR","zh":"莱斯特拉德分区","planets":7},"Farsight":{"en":"FARSIGHT SECTOR","zh":"法尔赛特分区","planets":5},"Leo":{"en":"LEO SECTOR","zh":"狮子座分区","planets":4},"Rigel":{"en":"RIGEL SECTOR","zh":"参宿七分区","planets":6},"Alstrad":{"en":"ALSTRAD SECTOR","zh":"阿尔斯特拉德分区","planets":3},"Hawking":{"en":"HAWKING SECTOR","zh":"霍金分区","planets":4},"Quintus":{"en":"QUINTUS SECTOR","zh":"昆图斯分区","planets":5},"Ymir":{"en":"YMIR SECTOR","zh":"土卫十九分区","planets":5},"Xi Tauri":{"en":"XI TAURI SECTOR","zh":"金牛座分区","planets":4},"TBD":{"en":"TBD","zh":"未定","planets":3},"Void":{"en":"VOID","zh":"虚空","planets":7}},"sectorByPlanet":{"0":"Sol","1":"Altus","2":"Altus","3":"Altus","4":"Altus","5":"Altus","6":"Barnard","7":"Ferris","8":"Barnard","9":"Barnard","10":"Barnard","11":"Cancri","12":"Cancri","13":"Gothmar","14":"Cantolus","15":"Cantolus","16":"Orion","17":"Cantolus","18":"Idun","19":"Kelvin","20":"Kelvin","21":"Kelvin","22":"Kelvin","23":"Iptus","24":"Iptus","25":"Celeste","26":"Celeste","27":"Celeste","28":"Korpus","29":"Korpus","30":"Barnard","31":"Barnard","32":"Cancri","33":"Cancri","34":"Mirin","35":"Cancri","36":"Gothmar","37":"Gothmar","38":"Cantolus","39":"Cantolus","40":"Idun","41":"Idun","42":"Kelvin","43":"Marspira","44":"Marspira","45":"Marspira","46":"Talus","47":"Iptus","48":"Iptus","49":"Orion","50":"Sten","51":"Celeste","52":"Celeste","53":"Korpus","54":"Gallux","55":"Morgon","56":"Morgon","57":"Rictus","58":"Rictus","59":"Saleria","60":"Saleria","61":"Meridian","62":"Meridian","63":"Idun","64":"Umlaut","65":"Sagan","66":"Marspira","67":"Marspira","68":"Talus","69":"Talus","70":"Gellert","71":"Iptus","72":"Nanos","73":"Iptus","74":"Arturion","75":"Falstaff","76":"Orion","77":"Orion","78":"Draco","79":"Orion","80":"Orion","81":"Korpus","82":"Borgus","83":"Korpus","84":"Ursa","85":"Celeste","86":"Gallux","87":"Gallux","88":"Morgon","89":"Morgon","90":"Rictus","91":"Rictus","92":"Rictus","93":"Hanzo","94":"Rictus","95":"Rictus","96":"Saleria","97":"Saleria","98":"Guang","99":"Omega","100":"Sten","101":"Tarragon","102":"Meridian","103":"Meridian","104":"Theseus","105":"Theseus","106":"Sagan","107":"Xzar","108":"Sagan","109":"Nanos","110":"Nanos","111":"Nanos","112":"Hydra","113":"Hydra","114":"Valdis","115":"Lacaille","116":"Talus","117":"Tanis","118":"Arturion","119":"Arturion","120":"Arturion","121":"Arturion","122":"Falstaff","123":"Falstaff","124":"Falstaff","125":"Umlaut","126":"Umlaut","127":"Orion","128":"Borgus","129":"Jin Xi","130":"Borgus","131":"Borgus","132":"Ursa","133":"Ursa","134":"Gallux","135":"Gallux","136":"Gallux","137":"Hanzo","138":"Hanzo","139":"Hanzo","140":"Akira","141":"Akira","142":"Akira","143":"Akira","144":"Guang","145":"Guang","146":"Tarragon","147":"Tarragon","148":"Tarragon","149":"Tarragon","150":"Theseus","151":"Theseus","152":"Severin","153":"Xzar","154":"Xzar","155":"Xzar","156":"Andromeda","157":"Andromeda","158":"Trigon","159":"Lacaille","160":"Lacaille","161":"Tanis","162":"Tanis","163":"Tanis","164":"Arturion","165":"Arturion","166":"L'estrade","167":"L'estrade","168":"Umlaut","169":"Draco","170":"Draco","171":"Jin Xi","172":"Jin Xi","173":"Jin Xi","174":"Ursa","175":"Farsight","176":"Ferris","177":"Leo","178":"Ferris","179":"Leo","180":"Ferris","181":"Rigel","182":"Hanzo","183":"Rigel","184":"Omega","185":"Omega","186":"Akira","187":"Guang","188":"Alstrad","189":"Alstrad","190":"Alstrad","191":"Hawking","192":"Theseus","193":"Quintus","194":"Lacaille","195":"Severin","196":"Severin","197":"Xzar","198":"Andromeda","199":"Andromeda","200":"Andromeda","201":"Ymir","202":"Valdis","203":"Hydra","204":"Valdis","205":"Valdis","206":"Gellert","207":"Gellert","208":"Hawking","209":"L'estrade","210":"L'estrade","211":"Mirin","212":"Mirin","213":"Sten","214":"Jin Xi","215":"Sten","216":"Sten","217":"Jin Xi","218":"Farsight","219":"Farsight","220":"Farsight","221":"Farsight","222":"Leo","223":"Leo","224":"Rigel","225":"Rigel","226":"Rigel","227":"Omega","228":"Omega","229":"Omega","230":"Xi Tauri","231":"Xi Tauri","232":"Xi Tauri","233":"Xi Tauri","234":"Quintus","235":"Quintus","236":"Quintus","237":"Quintus","238":"Severin","239":"Theseus","240":"Trigon","241":"Severin","242":"Trigon","243":"Trigon","244":"Trigon","245":"Ymir","246":"Ymir","247":"Ymir","248":"Valdis","249":"Ymir","250":"Tanis","251":"Tanis","252":"Gellert","253":"Gellert","254":"Hawking","255":"Hawking","256":"L'estrade","257":"L'estrade","258":"Mirin","259":"L'estrade","260":"Valdis","261":"Xzar","262":"Trigon","264":"TBD","265":"TBD","266":"Trigon","267":"Sten","268":"Jin Xi","269":"Orion","270":"Umlaut","271":"Orion","272":"Rigel","273":"Guang","274":"TBD","275":"Void","276":"Void","277":"Void","278":"Void","279":"Void","280":"Void","281":"Void"},"effects":{"1127":{"en":"ARSENAL AUGMENTATION: EAGLE 500KG BOMB","desc":"High Command has authorized the temporary addition of the Eagle 500kg Bomb Stratagem to all Helldiver loadouts."},"1128":{"en":"ARSENAL AUGMENTATION: EAGLE 500KG BOMB","desc":"High Command has authorized the temporary addition of the Eagle 500kg Bomb Stratagem to all Helldiver loadouts."},"1129":{"en":"ARSENAL AUGMENTATION: SH-32 SHIELD GENERATOR PACK","desc":"High Command has authorized the temporary addition of the SH-32 Shield Generator Pack Stratagem to all Helldiver loadouts."},"1130":{"en":"ARSENAL AUGMENTATION: A/ARC-3 TESLA TOWER","desc":"High Command has authorized the temporary addition of the A/ARC-3 Tesla Tower Stratagem to all Helldiver loadouts."},"1133":{"en":"ARSENAL AUGMENTATION: A/M-12 MORTAR SENTRY","desc":"High Command has authorized the temporary addition of the A/M-12 Mortar Sentry Stratagem to all Helldiver loadouts."},"1137":{"en":"ARSENAL AUGMENTATION: RS-422 RAILGUN","desc":"High Command has authorized the temporary addition of the RS-422 Railgun Stratagem to all Helldiver loadouts."},"1139":{"en":"ARSENAL AUGMENTATION: EAGLE NAPALM AIRSTRIKE","desc":"High Command has authorized the temporary addition of the Eagle Napalm Airstrike Stratagem to all Helldiver loadouts."},"1142":{"en":"ARSENAL AUGMENTATION: EAGLE 500KG BOMB","desc":"High Command has authorized the temporary addition of the Eagle 500kg Bomb Stratagem to all Helldiver loadouts."},"1143":{"en":"ARSENAL AUGMENTATION: MG-43 MACHINE GUN","desc":"High Command has authorized the temporary addition of the MG-43 Machine Gun Stratagem to all Helldiver loadouts."},"1145":{"en":"ARSENAL AUGMENTATION: ORBITAL LASER","desc":"High Command has authorized the temporary addition of the Orbital Laser Stratagem to all Helldiver loadouts."},"1147":{"en":"ARSENAL AUGMENTATION: ORBITAL EMS STRIKE","desc":"High Command has authorized the temporary addition of the Orbital EMS Strike Stratagem to all Helldiver loadouts."},"1148":{"en":"ARSENAL AUGMENTATION: EXO-45 PATRIOT EXOSUIT","desc":"High Command has authorized the temporary addition of the EXO-45 Patriot Exosuit Stratagem to all Helldiver loadouts."},"1149":{"en":"ARSENAL AUGMENTATION: LIFT-850 JUMP PACK","desc":"High Command has authorized the temporary addition of the LIFT-850 Jump Pack Stratagem to all Helldiver loadouts."},"1150":{"en":"ARSENAL AUGMENTATION: B-1 SUPPLY PACK","desc":"High Command has authorized the temporary addition of the B-1 Supply Pack Stratagem to all Helldiver loadouts."},"1152":{"en":"ARSENAL AUGMENTATION: APW-1 ANTI-MATERIEL RIFLE","desc":"High Command has authorized the temporary addition of the APW-1 Anti-Materiel Rifle Stratagem to all Helldiver loadouts."},"1153":{"en":"ARSENAL AUGMENTATION: RS-422 RAILGUN","desc":"High Command has authorized the temporary addition of the RS-422 Railgun Stratagem to all Helldiver loadouts."},"1154":{"en":"ARSENAL AUGMENTATION: ORBITAL RAILCANNON STRIKE","desc":"High Command has authorized the temporary addition of the Orbital Railcannon Strike Stratagem to all Helldiver loadouts."},"1155":{"en":"ARSENAL AUGMENTATION: AC-8 AUTOCANNON","desc":"High Command has authorized the temporary addition of the AC-8 Autocannon Stratagem to all Helldiver loadouts."},"1156":{"en":"ARSENAL AUGMENTATION: EAGLE 110MM ROCKET PODS","desc":"High Command has authorized the temporary addition of the Eagle 110mm Rocket Pods Stratagem to all Helldiver loadouts."},"1160":{"en":"ARSENAL AUGMENTATION: ORBITAL EMS STRIKE","desc":"High Command has authorized the temporary addition of the Orbital EMS Strike Stratagem to all Helldiver loadouts."},"1161":{"en":"ARSENAL AUGMENTATION: EAGLE NAPALM AIRSTRIKE","desc":"High Command has authorized the temporary addition of the Eagle Napalm Airstrike Stratagem to all Helldiver loadouts."},"1162":{"en":"ARSENAL AUGMENTATION: EXO-45 PATRIOT EXOSUIT","desc":"High Command has authorized the temporary addition of the EXO-45 Patriot Exosuit Stratagem to all Helldiver loadouts."},"1163":{"en":"ARSENAL AUGMENTATION: EAGLE 110MM ROCKET PODS","desc":"High Command has authorized the temporary addition of the Eagle 110mm Rocket Pods Stratagem to all Helldiver loadouts."},"1165":{"en":"ARSENAL AUGMENTATION: LIFT-850 JUMP PACK","desc":"High Command has authorized the temporary addition of the LIFT-850 Jump Pack Stratagem to all Helldiver loadouts."},"1166":{"en":"ARSENAL AUGMENTATION: EAGLE 500KG BOMB","desc":"High Command has authorized the temporary addition of the Eagle 500kg Bomb Stratagem to all Helldiver loadouts."},"1167":{"en":"ARSENAL AUGMENTATION: FLAM-40 FLAMETHROWER","desc":"High Command has authorized the temporary addition of the FLAM-40 Flamethrower Stratagem to all Helldiver loadouts."},"1168":{"en":"ARSENAL AUGMENTATION: LAS-98 LASER CANNON","desc":"High Command has authorized the temporary addition of the LAS-98 Laser Cannon Stratagem to all Helldiver loadouts."},"1169":{"en":"ARSENAL AUGMENTATION: EAT-17 EXPENDABLE ANTI-TANK","desc":"High Command has authorized the temporary addition of the EAT-17 Expendable Anti-Tank Stratagem to all Helldiver loadouts."},"1170":{"en":"ARSENAL AUGMENTATION: RL-77 AIRBURST ROCKET LAUNCHER","desc":"High Command has authorized the temporary addition of the RL-77 Airburst Rocket Launcher Stratagem to all Helldiver loadouts."},"1171":{"en":"ARSENAL AUGMENTATION: MD-17 ANTI-TANK MINES","desc":"High Command has authorized the temporary addition of the MD-17 Anti-Tank Mines Stratagem to all Helldiver loadouts."},"1172":{"en":"ARSENAL AUGMENTATION: ORBITAL GAS STRIKE","desc":"High Command has authorized the temporary addition of the Orbital Gas Strike Stratagem to all Helldiver loadouts."},"1173":{"en":"ARSENAL AUGMENTATION: EXO-49 EMANCIPATOR EXOSUIT","desc":"High Command has authorized the temporary addition of the EXO-49 Emancipator Exosuit Stratagem to all Helldiver loadouts."},"1174":{"en":"ARSENAL AUGMENTATION: A/M-12 MORTAR SENTRY","desc":"High Command has authorized the temporary addition of the A/M-12 Mortar Sentry Stratagem to all Helldiver loadouts."},"1175":{"en":"ARSENAL AUGMENTATION: A/G-16 GATLING SENTRY","desc":"High Command has authorized the temporary addition of the A/G-16 Gatling Sentry Stratagem to all Helldiver loadouts."},"1177":{"en":"Black Hole","desc":"This planet has been turned into a black hole."},"1179":{"en":"ARSENAL AUGMENTATION: AC-8 AUTOCANNON","desc":"High Command has authorized the temporary addition of the AC-8 Autocannon Stratagem to all Helldiver loadouts."},"1181":{"en":"ARSENAL AUGMENTATION: MLS-4X COMMANDO","desc":"High Command has authorized the temporary addition of the MLS-4X Commando Stratagem to all Helldiver loadouts."},"1184":{"en":"ARSENAL AUGMENTATION: MD-I4 INCENDIARY MINES","desc":"High Command has authorized the temporary addition of the MD-I4 Incendiary Mines Stratagem to all Helldiver loadouts."},"1185":{"en":"ARSENAL AUGMENTATION: MD-6 ANTI-PERSONNEL MINEFIELD","desc":"High Command has authorized the temporary addition of the MD-6 Anti-Personnel Minefield Stratagem to all Helldiver loadouts."},"1186":{"en":"Light Gloom","desc":"This world is lightly obscured by a gloom cloud."},"1187":{"en":"Gloom","desc":"A gloom cloud enveloped this world."},"1188":{"en":"Dense Gloom","desc":"A thick gloom cloud obscures this world from view."},"1190":{"en":"Unreachable","desc":"Our sensors can no longer monitor this planet."},"1193":{"en":"Gloom Border","desc":"This world is on the border of the interstellar wall of gloom."},"1194":{"en":"ARSENAL AUGMENTATION: ORBITAL NAPALM BARRAGE","desc":"High Command has authorized the temporary addition of the Orbital Napalm Barrage Stratagem to all Helldiver loadouts."},"1195":{"en":"DSS Construction Site- Phase 1","desc":"Construction has began on the Democracy Space Station.  The local populace is honored to host thousands of construction crews for this historic event."},"1196":{"en":"DSS Logistics Hub","desc":"Parts for the Democracy Space Station are prefabricated all over the Galaxy, then shipped here to await assembly.","zh":"DSS物流中心"},"1197":{"en":"Xenoentomology Center","desc":"Those who study Terminid behavior, ecology and E-710 potential gather here for cross-disciplinary research.","zh":"异星昆虫学研究中心"},"1198":{"en":"Deep Mantle Forge Complex","desc":"The smelters and refineries on this planet turn crude materials into usable hardware.","zh":"深部地幔铸造复合体"},"1199":{"en":"DSS Construction Site- Phase 2","desc":"Democracy Space Station construction is well underway. The local economy is flourishing as the planet's populace has centupled, and all the Galaxy can feel their democratic fervor."},"1200":{"en":"ARSENAL AUGMENTATION: A/ARC-3 TESLA TOWER","desc":"High Command has authorized the temporary addition of the A/ARC-3 Tesla Tower Stratagem to all Helldiver loadouts."},"1202":{"en":"THE JET BRIGADE (Enemies)","desc":"The Automatons have deployed a new series of specialized models on this planet. These upgraded bots utilize stolen Jump Pack technology, heartlessly pillaged from the bodies of fallen Helldivers and reverse-engineered into something nearly unrecognizeable.","zh":"喷气旅"},"1203":{"en":"THE JET BRIGADE","desc":"The Automatons have deployed a new series of specialized models on this planet. These upgraded bots utilize stolen Jump Pack technology, heartlessly pillaged from the bodies of fallen Helldivers and reverse-engineered into something nearly unrecognizeable.","zh":"喷气旅"},"1204":{"en":"LIBERTY DAY","desc":"This planet is celebrating Liberty Day."},"1205":{"en":"DSS CONSTRUCTION SITE - PHASE 3","desc":"Construction of the Democracy Space Station is nearing completion. This project, which has employed millions, will soon take its place among the greatest achievements of Democracy.","zh":"DSS建筑工地 - 第3阶段"},"1206":{"en":"TERMINID RESEARCH PRESERVE","desc":"Terminids are held safely within massive compounts on this planet for study and E-710 extraction.","zh":"终结族研究保护区"},"1207":{"en":"ARSENAL AUGMENTATION: E/MG-101 HMG EMPLACEMENT","desc":"High Command has authorized the temporary addition of the E/MG-101 HMG Emplacement Stratagem to all Helldiver loadouts."},"1209":{"en":"EAGLE STORM","desc":"The DSS deploys <i=1>Eagle Strafing Runs</i> during missions.","zh":"“飞鹰”风暴"},"1210":{"en":"ORBITAL BLOCKADE","desc":"<i=1>Hellpod Space Optimization</i> Booster is automatically active for all missions.","zh":"轨道封锁"},"1211":{"en":"PLANETARY BOMBARDMENT","desc":"The DSS fires nonstop orbital bombardments from its suite of 77 PRESIDENTIAL-Class Cannons, providing planetwide artillery support and accelerating liberation efforts. Temporarily, also increases Reinforcement Budget by +1 per squad member and augments all loadouts with FX-12 Shield Generator Relay Stratagem.","zh":"星球轰炸"},"1212":{"en":"EAGLE STORM (Marker)","desc":"Map marker for the Eagle Storm effect."},"1213":{"en":"ORBITAL BLOCKADE (Marker)","desc":"Map marker for the Orbital Blockade effect."},"1214":{"en":"BOMBARDMENT LIBERATION BOOST","desc":"Progress in Liberation Campaigns is accelerated by 150%.","zh":"轰炸·解放加速","zhDesc":"解放战役的推进速度提高 150%。"},"1215":{"en":"ORBITAL BLOCKADE","desc":"<i=1>Defense Campaigns</i> cannot originate from this planet.","zh":"轨道封锁"},"1216":{"en":"EAGLE STORM","desc":"Enemy progress in <i=1>Defense Campaigns</i> is slowed.","zh":"“飞鹰”风暴"},"1217":{"en":"DEMOCRACY SPACE STATION","desc":"A Helldiver-operated weapon of mass liberation. Paid for with the blood of soldiers and the credits of taxpayers, this technological marvel is Democracy made manifest.","zh":"民主空间站（DSS）"},"1222":{"en":"Regen Override","desc":"Regen Rate is set to a fixed 10000 per hour."},"1226":{"en":"ARSENAL AUGMENTATION: FAF-14 SPEAR","desc":"High Command has authorized the temporary addition of the FAF-14 Spear Stratagem to all Helldiver loadouts."},"1227":{"en":"ARSENAL AUGMENTATION: MG-43 MACHINE GUN","desc":"High Command has authorized the temporary addition of the MG-43 Machine Gun Stratagem to all Helldiver loadouts."},"1228":{"en":"MERIDIAN BLACK HOLE (old map marker)","desc":"The prosperous Meridia was corrupted into a Terminid Supercolony, necessitating its destruction using the mysterious Dark Fluid.  This galactic scar is all that remains."},"1229":{"en":"MERIDIAN BLACK HOLE","desc":"The prosperous Meridia was corrupted into a Terminid Supercolony, necessitating its destruction using the mysterious Dark Fluid.  This galactic scar is all that remains.","zh":"默里迪恩黑洞"},"1230":{"en":"MERIDIAN BLACK HOLE","desc":"The prosperous Meridia was corrupted into a Terminid Supercolony, necessitating its destruction using the mysterious Dark Fluid. This galactic scar is all that remains. Advisory: volatile spacetime fluctuations currently prohibit FTL travel to the Meridian Black Hole.","zh":"默里迪恩黑洞"},"1231":{"en":"ARSENAL AUGMENTATION: MD-8 GAS MINES","desc":"High Command has authorized the temporary addition of the MD-8 Gas Mines Stratagem to all Helldiver loadouts."},"1232":{"en":"FACTORY HUB","desc":"The hard workers on this planet produce goods vital to the war effort, as well as to the prosperity of Super Earth.","zh":"工厂枢纽"},"1233":{"en":"ARSENAL AUGMENTATION: STA-X3 W.A.S.P. LAUNCHER","desc":"High Command has authorized the temporary addition of the StA-X3 W.A.S.P. Launcher Stratagem to all Helldiver loadouts."},"1234":{"en":"CENTER OF SCIENCE","desc":"On this planet, the Ministry of Science's best and brightest work on their next breakthrough.","zh":"科学中心"},"1235":{"en":"ARSENAL AUGMENTATION: MD-17 ANTI-TANK MINES","desc":"High Command has authorized the temporary addition of the MD-17 Anti-Tank Mines Stratagem to all Helldiver loadouts."},"1236":{"en":"CENTER FOR CIVILIAN SURVEILLANCE AND SAFETY","desc":"The Ministry of Truth analyzes citizens' activity, speech, data, DNA, RNA, and neural topology here.","zh":"公民监控和安全中心"},"1237":{"en":"ARSENAL AUGMENTATION: ORBITAL 380MM HE BARRAGE","desc":"High Command has authorized the temporary addition of the Orbital 380mm HE Barrage Stratagem to all Helldiver loadouts.","zh":"军械强化：轨道 380mm 高爆弹幕","zhDesc":"最高指挥部已授权，临时为所有绝地潜兵的装备配置加入轨道 380mm 高爆弹幕战略配备。"},"1238":{"en":"OPERATIONAL SUPPORT","desc":"The presence of the DSS near this planet provides a slight boost to <i=1>Liberation Campaign</i> progress.","zh":"行动支持"},"1239":{"en":"JET BRIGADE FACTORIES","desc":"Vertically enhanced Jet Brigade soldiers are produced here.","zh":"喷气旅孵化厂"},"1240":{"en":"VERGE OF DESTRUCTION","desc":"This planet is under threat of destruction."},"1241":{"en":"FRACTURED PLANET","desc":"All that remains of a planet torn apart by the Meridian singularity. A solemn reminder of the desolation Tyranny leaves in its wake.","zh":"碎裂星球"},"1242":{"en":"MOVING PLANET","desc":"This planet is moving and is estimated to impact Super Earth."},"1243":{"en":"PREDATOR STRAIN (Enemies)","desc":"A Gloom-enhanced strain of Terminids has been reported on this planet. SEAF patrols have been lured into ambushes, and picked off by unseen assailants. Every ounce of a Helldiver's superior senses will be required to hunt down this dangerous threat.","zh":"掠食变种"},"1244":{"en":"Spore Burst Strain (Enemies)","desc":"A Gloom-enhanced strain of Terminids has been reported on this planet. They can explode into spores.","zh":"孢裂变种"},"1245":{"en":"PREDATOR STRAIN","desc":"A Gloom-enhanced strain of Terminids has been reported on this planet. SEAF patrols have been lured into ambushes, and picked off by unseen assailants. Every ounce of a Helldiver's superior senses will be required to hunt down this dangerous threat.","zh":"掠食变种"},"1246":{"en":"CAMPAIGN BLOCKER","desc":"Campaigns cannot be launched."},"1247":{"en":"ARSENAL AUGMENTATION: MD-8 GAS MINES","desc":"High Command has authorized the temporary addition of the MD-8 Gas Mines Stratagem to all Helldiver loadouts."},"1248":{"en":"THE INCINERATION CORPS (Enemies)","desc":"An Automaton unit equipped with flame throwers and incendiary ammunition is active on this planet. These wanton arsonists will not rest until they have razed all that humankind holds dear.","zh":"炽灼部队"},"1249":{"en":"THE INCINERATION CORPS","desc":"An Automaton unit equipped with flame throwers and incendiary ammunition is active on this planet. These wanton arsonists will not rest until they have razed all that humankind holds dear.","zh":"炽灼部队"},"1252":{"en":"FRACTURED PLANET","desc":"All that remains of a planet torn apart by the Meridian singularity. A solemn reminder of the desolation Tyranny leaves in its wake.","zh":"碎裂星球"},"1254":{"en":"ARSENAL AUGMENTATION: MG-206 HEAVY MACHINE GUN","desc":"High Command has authorized the temporary addition of the MG-206 Heavy Machine Gun Stratagem to all Helldiver loadouts."},"1256":{"en":"ARSENAL AUGMENTATION: E/GL-21 GRENADIER BATTLEMENT","desc":"High Command has authorized the temporary addition of the E/GL-21 Grenadier Battlement Stratagem to all Helldiver loadouts."},"1261":{"en":"EXOSUIT RESERVES","desc":"The presence of the DSS near this planet provides a -35% cooldown reduction to the EXO-45 Patriot Exosuit stratagem.","zh":"外骨骼装甲储备"},"1262":{"en":"EXOSUIT RESERVES","desc":"The presence of the DSS near this planet provides a -35% cooldown reduction to the EXO-49 Emancipator Exosuit stratagem.","zh":"外骨骼装甲储备"},"1263":{"en":"ARSENAL AUGMENTATION: M-105 STALWART","desc":"High Command has authorized the temporary addition of the M-105 Stalwart Stratagem to all Helldiver loadouts."},"1267":{"en":"ARSENAL AUGMENTATION: ORBITAL GAS STRIKE","desc":"High Command has authorized the temporary addition of the Orbital Gas Strike Stratagem to all Helldiver loadouts."},"1268":{"en":"NEGATIVE ENERGY LABORATORY","desc":"Scientists without fear of implosion or spaghettification study negative energy here.","zh":"负能量实验室"},"1269":{"en":"The Great Host","desc":"The Illuminate invasion fleet, constructed in secret behind the veil of the Meridian Wormhole. It is headed for Super Earth itself.","zh":"大军"},"1274":{"en":"ARSENAL AUGMENTATION: M-105 STALWART","desc":"High Command has authorized the temporary addition of the M-105 Stalwart Stratagem to all Helldiver loadouts."},"1276":{"en":"ARSENAL AUGMENTATION: FX-12 SHIELD GENERATOR RELAY","desc":"High Command has authorized the temporary addition of the FX-12 Shield Generator Relay Stratagem to all Helldiver loadouts."},"1277":{"en":"ARSENAL AUGMENTATION: ORBITAL NAPALM BARRAGE","desc":"High Command has authorized the temporary addition of the Orbital Napalm Barrage Stratagem to all Helldiver loadouts."},"1279":{"en":"ARSENAL AUGMENTATION: M-102 FAST RECONNAISSANCE VEHICLE","desc":"High Command has authorized the temporary addition of the M-102 Fast Reconnaissance Vehicle Stratagem to all Helldiver loadouts."},"1280":{"en":"ARSENAL AUGMENTATION: ORBITAL SMOKE STRIKE","desc":"High Command has authorized the temporary addition of the Orbital Smoke Strike Stratagem to all Helldiver loadouts."},"1281":{"en":"ARSENAL AUGMENTATION: EAGLE SMOKE STRIKE","desc":"High Command has authorized the temporary addition of the Eagle Smoke Strike Stratagem to all Helldiver loadouts."},"1282":{"en":"HELLDIVER TRAINING FACILITIES","desc":"Here, the best of the best go through the rigorous Helldiver training that will earn them their capes.","zh":"绝地潜兵训练基地"},"1283":{"en":"FACTORY STRIDER SURGE","desc":"Significantly higher Factory Strider numbers have been observed on this planet."},"1284":{"en":"ARSENAL AUGMENTATION: GR-8 RECOILLESS RIFLE","desc":"High Command has authorized the temporary addition of the GR-8 Recoilless Rifle Stratagem to all Helldiver loadouts."},"1285":{"en":"IMPALER RAMPAGE","desc":"Significantly higher Impaler numbers have been observed on this planet."},"1286":{"en":"NEW HOPE CONSTRUCTION SITE","desc":"One of 3 Maximum Security Cities is under construction here.","zh":"希望新城建造区"},"1287":{"en":"NEW HOPE CITY","desc":"The flagship Maximum Security City. Impregnable to Tyranny; the future of the Federation.","zh":"希望新城"},"1288":{"en":"SPORE BURST SCAVENGER RAMPAGE","desc":"Significantly increased levels of Spore Burst Scavengers have been reported on this planet."},"1291":{"en":"NEW ASPIRATION CITY","desc":"One of 3 Maximum Security Cities. Impregnable to Tyranny; the future of the Federation.","zh":"志向新城"},"1292":{"en":"NEW YEARNING CITY","desc":"One of 3 Maximum Security Cities. Impregnable to Tyranny; the future of the Federation.","zh":"盛盼新城"},"1293":{"en":"CHARGER RAMPAGE","desc":"Significantly increased levels of Chargers have been reported on this planet."},"1295":{"en":"TYRANNY PARK 2","desc":"The extensive Terminid enclosures here allow scientists to study Terminid behavior, and civilians to take pictures with Brood Commanders.","zh":"第二代暴政公园"},"1303":{"en":"RUPTURE STRAIN (ENEMIES)","desc":"A deadly strain of ground-bursting Terminids is present on this planet.","zh":"爆裂虫族变种"},"1304":{"en":"OUTPOST ALPHA","desc":"The first manned site established in Gloom-infested space.","zh":"阿尔法哨站"},"1306":{"en":"DRAGONROACHES (Enemies)","desc":"Terminid Dragonroaches menace the skies of this planet.","zh":"蟑龙"},"1307":{"en":"HIVE LORDS (Enemies)","desc":"Terminid Hive Lords have been detected on this planet.","zh":"霸王虫"},"1308":{"en":"HIVE LORDS","desc":"Terminid Hive Lords have been detected on this planet.","zh":"霸王虫"},"1309":{"en":"DRAGONROACHES","desc":"Terminid Dragonroaches menace the skies of this planet.","zh":"蟑龙"},"1310":{"en":"RUPTURE STRAIN","desc":"A deadly strain of ground-bursting Terminids is present on this planet.","zh":"爆裂虫族变种"},"1311":{"en":"HIVE WORLD","desc":"This planet has been completely infested by the Terminids, transformed inside and out into a hive of Tyranny. It is a source of Gloom spores.","zh":"虫窝世界"},"1324":{"en":"ULTRAMAFIC MINE","desc":"A mine extracting platinum from deep-seated deposits of igneous rock.","zh":"超镁铁矿井"},"1329":{"en":"LIBERTY DAY CELEBRATION","desc":"Super Earth, our home, is the center of Liberty Day Festivities. Together, all citizens can watch on television the annual Defense Parade, the Justice Executions, and of course, the Freedom Fireworks. \n\nOn this special day, Helldivers are encouraged to visit Super Earth and watch this year's fireworks from their Super Destroyers.","zh":"解放日庆典"},"1342":{"en":"CENTER FOR THE CONFINEMENT OF DISSIDENCE (CECOD)","desc":"This planet-wide ultra-high-security facility provides ample space for the secure confinement of terrorist dissidents until they are fully rehabilitated and re-educated.","zh":"异见监禁中心 (CECOD)"},"1344":{"en":"PANDORA BASE","desc":"The top-secret site where augmentations to the DSS are constructed.","zh":"潘多拉基地"},"1352":{"en":"CONVENTIONAL BLACK HOLE","desc":"This former planet is now nothing but a normal, stable black hole.","zh":"常规黑洞"},"1353":{"en":"DATA CENTER","desc":"The Automatons store large amounts of encrypted information here.","zh":"数据中心"},"1355":{"en":"HEAVY ARMOR SURGE","desc":"Prepare to counter high numbers of heavily armored enemies.","zh":"重甲敌军激增"},"1357":{"en":"HULK SURGE","desc":"High numbers of enemy Hulks have been reported on this planet. Prepare to counter heavily armored enemies.","zh":"巨型者激增"},"1359":{"en":"DEVASTATOR SURGE","desc":"The Automatons have deployed high numbers of Devastators to this planet.","zh":"蹂躏者激增"},"1360":{"en":"CYBORGS (Enemies)","desc":"Cyborgs are deployed to the battlefield of this planet, leading their Automaton armies.","zh":"生化人"},"1361":{"en":"CYBORGS","desc":"Cyborgs are deployed to the battlefield of this planet, leading their Automaton armies.","zh":"生化人"},"1373":{"en":"CLASS 1 EXOSTORM","desc":"Isolated Exostorm pockets are materializing across the planet and rapidly gaining momentum.","zh":"1级异界风暴"},"1374":{"en":"CLASS 2 EXOSTORM","desc":"Exostorm fronts are coalescing into a dense system that threatens to engulf the entire planet.","zh":"2级异界风暴"},"1375":{"en":"CLASS 3 EXOSTORM","desc":"The Exostorm has reached critical mass, enveloping the planet in an ominous tempest that defies atmospheric physics.","zh":"3级异界风暴"},"1376":{"en":"The Void","desc":"This world is enveloped by The Void.","zh":"寂域"},"1377":{"en":"MINDLESS MASSES (Enemies)","desc":"The Illuminate are converting large numbers of Super Earth citizens into Voteless-type enemies on this planet. Prepare to face a twisted, indoctrinated horde.","zh":"无脑群氓"},"1378":{"en":"MINDLESS MASSES","desc":"The Illuminate are converting large numbers of Super Earth citizens into Voteless-type enemies on this planet. Prepare to face a twisted, indoctrinated horde.","zh":"无脑群氓"},"1379":{"en":"APPROPRIATORS","desc":"The Illuminate are deploying only their own kind to this planet, a clear indication of the operation's importance and/or xenophobic nature. Prepare to face foot soldiers, drones, and piloted mechanical constructs.","zh":"占领者"},"1380":{"en":"APPROPRIATORS (Enemies)","desc":"The Illuminate are deploying only their own kind to this planet, a clear indication of the operation's importance and/or xenophobic nature. Prepare to face foot soldiers, drones, and piloted mechanical constructs.","zh":"占领者"},"1386":{"en":"SPORE BURST STRAIN","desc":"A mutation causes Terminids on this planet to generate excess hormonal spores, which drive other similarly mutated Terminids into a frenzy. Prepare to face enemies that bolster each others' speed.","zh":"孢裂变种"},"1387":{"en":"COMMUNICATIONS ARRAY","desc":"The relay towers on this planet are important to Automaton communications.","zh":"通信阵列"},"1395":{"en":"TERMINID CONTROL SYSTEM+","desc":"On this planet, a network of Termicide-dispensing towers repels Terminids emerging from the Gloom.","zh":"终结族遏制体系+"},"1400":{"en":"Heavy SEAF Presence","desc":"Conventional SEAF forces are heavily deployed across this planet, and may directly support Helldiver missions.","zh":"超级地球武装部队重兵驻守"},"1401":{"en":"Heavy SEAF Presence (Enemies)","desc":"Conventional SEAF forces are heavily deployed across this planet, and may directly support Helldiver missions.","zh":"超级地球武装部队重兵驻守"},"1402":{"en":"VOTE SNATCHERS (Enemies)","desc":"The Illuminate have unleashed the next wave of their democratically voided thralls on this planet. Expect violent voter suppression tactics.","zh":"窃票者"},"1403":{"en":"VOTE SNATCHERS","desc":"The Illuminate have unleashed the next wave of their democratically voided thralls on this planet. Expect violent voter suppression tactics.","zh":"窃票者"},"1406":{"en":"SIDEBOARD VOID","desc":"This planet is within a SIDEBOARD area, specifically SIDEBOARD VOID"},"1407":{"en":"VOID GATEWAY","desc":"This planet serves as a connective point between this galaxy and the Void, allowing travel between the two spaces.","zh":"寂域通路"},"1412":{"en":"ANOMALY LOCATION","desc":"All readings, or the notable lack thereof, indicate that the source of the Void anomaly is located here. All effort must go to enabling FTL travel to these coordinates.","zh":"异常地点"},"1413":{"en":"INVASION FLEET (Enemies)","desc":"The main invasion fleet of the Illuminate, from arrogant Overseers to throngs of brainwashed Super Earth civilians, are present on this planet. Exterminate on sight or else risk violent resistance, or worse, treasonous propaganda.","zh":"入侵舰队"},"1414":{"en":"INVASION FLEET","desc":"The main invasion fleet of the Illuminate, from arrogant Overseers to throngs of brainwashed Super Earth civilians, are present on this planet. Exterminate on sight or else risk violent resistance, or worse, treasonous propaganda.","zh":"入侵舰队"},"1418":{"en":"Force Evacuation","desc":"Super Earth is currently evacuating personnel from this planet."},"1430":{"en":"CAUSTIC STRAIN (Enemies)","desc":"A strain of Terminids with highly alkaline bile sacs have infested this planet. Prepare to face enemies that discharge corrosive fluids and burst violently upon death.","zh":"腐蚀变种"},"1431":{"en":"CAUSTIC STRAIN","desc":"A strain of Terminids with highly alkaline bile sacs have infested this planet. Prepare to face enemies that discharge corrosive fluids and burst violently upon death.","zh":"腐蚀变种"},"1432":{"en":"HIVE WORLD","desc":"This planet has been completely infested by the Terminids, transformed inside and out into a hive of Tyranny. It is a source of Gloom spores.","zh":"虫窝世界"},"1433":{"en":"NOXIOUS STRAIN","desc":"A strain of Terminids with toxin-secreting glands is lurking on this planet. Prepare to face enemies that strike with incapacitating venom.","zh":"毒瘴变种"},"1434":{"en":"NOXIOUS STRAIN (Enemies)","desc":"A strain of Terminids with toxin-secreting glands is lurking on this planet. Prepare to face enemies that strike with incapacitating venom.","zh":"毒瘴变种"},"1435":{"en":"BOTNET SQUADRON (Enemies)","desc":"The Botnet Squadron are terrorizing airspace that rightfully belongs to Super Earth on this planet. Autonomous Strafers suppress Helldiver movement while Siege Cruisers unleash orbital bombardments with the sole purpose of undermining the glorious march of Democracy.","zh":"机器人网络中队"},"1436":{"en":"BOTNET SQUADRON","desc":"The Botnet Squadron are terrorizing airspace that rightfully belongs to Super Earth on this planet. Autonomous Strafers suppress Helldiver movement while Siege Cruisers unleash orbital bombardments with the sole purpose of undermining the glorious march of Democracy.","zh":"机器人网络中队"}}};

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

/* ============================================================================
   HELLDIVERS 2 — BRAND REPLACEMENT (sidebar mark + wordmark)
   ----------------------------------------------------------------------------
   Replaces the WHOLE sidebar lockup — the DeepSeek whale mark AND whatever the
   name slot renders (the "deepseek / HARNESS" artwork, which may be one SVG,
   several SVGs, or styled nodes) — with the Helldivers insignia and the
   HELLDIVERS II callsign.

   Why structure-based instead of selector-based:
     An earlier version looked each piece up by its `viewBox` attribute. The
     whale (viewBox "0 0 23.16 17.04") resolved reliably, but the name slot did
     not, so the old "deepseek HARNESS" artwork stayed on screen beside the new
     mark. Walking the DOM out from the mark we CAN always find is immune to how
     the name slot happens to be built.

   Contract with the app:
     button.brand > identity > [ markHost > svg(whale) , nameHost > svg(wordmark) ]

   Everything inside markHost / nameHost is hidden except our own injected node,
   so any future name artwork is covered without needing new selectors.

   The originals are hidden, never removed, so React keeps reconciling the tree
   it owns; our nodes are re-asserted by a slow safety-net interval.
   ========================================================================== */

const HD2_LOGO_VB = "0 0 23.16 17.04";
const HD2_MARK_CLASS = "hd2-emblem";
const HD2_NAME_CLASS = "hd2-wordmark";
const HD2_BRAND_MAIN = "HELLDIVERS";
const HD2_BRAND_SUFFIX = "II";

/** The brand mark: native attribute selector first, then a full SVG scan. */
function hd2FindMark() {
  let hit = null;
  try {
    hit = document.querySelector('svg[viewBox="' + HD2_LOGO_VB + '"]');
  } catch (error) {
    hit = null;
  }
  if (hit) return hit;
  const all = document.querySelectorAll("svg");
  for (let i = 0; i < all.length; i++) {
    const node = all[i];
    if (node.getAttribute && node.getAttribute("viewBox") === HD2_LOGO_VB) return node;
  }
  return null;
}

/** Hide every child of `host` except the node carrying `keepClass`. */
function hd2HideOthers(host, keepClass) {
  const kids = Array.prototype.slice.call(host.children);
  for (let i = 0; i < kids.length; i++) {
    const child = kids[i];
    if (child.classList && child.classList.contains(keepClass)) continue;
    if (child.style.display !== "none") child.style.display = "none";
  }
}

function hd2Brand() {
  if (typeof document === "undefined") return;

  const mark = hd2FindMark();
  if (!mark || !mark.parentElement) return;
  const markHost = mark.parentElement;

  /* ---- mark slot: whale -> the Helldivers badge taken from the game ---- */
  if (!markHost.querySelector("." + HD2_MARK_CLASS)) {
    const em = document.createElement("span");
    /* the extra class only publishes --hd2-img; the background lives on
       .hd2-emblem so the badge keeps its own box size */
    em.className = HD2_MARK_CLASS + " hd2-img-emblem";
    em.setAttribute("aria-hidden", "true");
    markHost.appendChild(em);
  }
  hd2HideOthers(markHost, HD2_MARK_CLASS);

  /* ---- name slot: its own sibling; hide whatever artwork it holds ---- */
  const identity = markHost.parentElement;
  if (!identity) return;
  let nameHost = null;
  const siblings = Array.prototype.slice.call(identity.children);
  for (let i = 0; i < siblings.length; i++) {
    if (siblings[i] !== markHost) { nameHost = siblings[i]; break; }
  }
  if (!nameHost) return;

  if (!nameHost.querySelector("." + HD2_NAME_CLASS)) {
    const t = document.createElement("span");
    t.className = HD2_NAME_CLASS;
    t.textContent = HD2_BRAND_MAIN;
    const numeral = document.createElement("b");
    numeral.textContent = HD2_BRAND_SUFFIX;
    t.appendChild(numeral);
    nameHost.appendChild(t);
  }
  hd2HideOthers(nameHost, HD2_NAME_CLASS);
}

function hd2BrandInstall() {
  hd2Brand();
  /* The shell usually renders after this plugin's apply(); retry quickly for a
     few seconds, then keep a slow safety net that repairs a later re-render. */
  let tries = 0;
  const boot = setInterval(function () {
    hd2Brand();
    if (++tries >= 20) clearInterval(boot);
  }, 500);
  setInterval(hd2Brand, 3000);
}

		/* Debug handle: lets the browser console (and the build smoke test)
		   inspect live fetch/render state without re-deriving it from the DOM. */
		if (typeof window !== "undefined") {
			window.__hd2debug = {
				state: function () { return hd2State; },
				render: hd2Render,
				load: hd2Load,
				mount: hd2Mount,
				model: hd2GalaxyModel,
				zoomAt: hd2ZoomAt,
				hoverAt: hd2HoverAt,
				selectPlanet: hd2SelectPlanet,
				selectSector: hd2SelectSector,
				clearSel: hd2ClearSel
			};
		}
		function apply() {
			if (typeof document === "undefined") return;
			if (document.querySelector('style[data-plugin="dsh-plugin-helldivers"]') === null) {
				const tag = document.createElement("style");
				tag.setAttribute("data-plugin", "dsh-plugin-helldivers");
				tag.textContent = CSS;
				document.head.appendChild(tag);
			}
			try { hd2Mount(); } catch (error) { if (typeof console !== "undefined") console.warn("dsh-plugin-helldivers: HUD mount failed", error); }
			try { hd2BrandInstall(); } catch (error) { if (typeof console !== "undefined") console.warn("dsh-plugin-helldivers: brand swap failed", error); }
		}
		exports.apply = apply;
		exports.inject = [];
		exports.name = "dsh-plugin-helldivers";
		return module.exports;
	}
});
