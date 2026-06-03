const MODULE_ID = "dnd5e-npc-icon-header";
const MARKER_CLASS = "dnd5e-npc-icon-header";

/**
 * On every actor sheet render, if the actor is an NPC, tag the outer window
 * element so the stylesheet can hide the header-button text labels. We also
 * copy each button's visible text into a hover tooltip so nothing is lost.
 *
 * Using a render hook (instead of a static CSS selector) keeps this working no
 * matter which NPC sheet theme/class is active.
 */
Hooks.on("renderActorSheet", (app, _html, _data) => {
  if (app?.actor?.type !== "npc") return;

  // app.element is the outer .window-app element (jQuery in v11).
  const root = app.element instanceof jQuery ? app.element[0] : app.element;
  if (!root) return;

  root.classList.add(MARKER_CLASS);

  for (const btn of root.querySelectorAll(".window-header .header-button")) {
    const label = btn.textContent.trim();
    if (label && !btn.dataset.tooltip && !btn.getAttribute("title")) {
      btn.dataset.tooltip = label;
    }
  }
});

Hooks.once("ready", () => console.log(`${MODULE_ID} | NPC header icons-only active`));
