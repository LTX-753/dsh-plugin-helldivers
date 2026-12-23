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
