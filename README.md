# DnD5e NPC Header — Icons Only

A tiny [Foundry VTT](https://foundryvtt.com/) module for the **D&D 5e** system that hides the **text labels** on an **NPC sheet's top window-header buttons** (Translate, Card Template, Active Effects, Data, Cinematic FX, Companions, …), leaving only their **icons**. The original label is preserved as a hover tooltip, so nothing is lost.

When you have several modules adding header buttons, the NPC sheet's title bar can get crowded. This collapses that row to a clean, icon-only strip.

## Features

- Hides header-button text on **NPC sheets only** — player character sheets and item sheets are untouched.
- Keeps every button's icon and click behaviour exactly as before.
- Moves the hidden label into a **hover tooltip**, so you can still tell the buttons apart.
- Works with buttons added by **any** module (Babele translate, card templates, DAE active effects, Cinematic FX, Companions, etc.).
- Theme-agnostic: a render hook tags the NPC window at runtime instead of relying on hard-coded sheet CSS classes, so it keeps working regardless of which NPC sheet theme is active.

## How it works

On every actor-sheet render the module checks `actor.type === "npc"`. If so, it adds a marker class to the outer window element and copies each header button's visible text into a `data-tooltip` attribute. A small stylesheet then collapses the button text (`font-size: 0`) while restoring the icon's size.

| File | Purpose |
| --- | --- |
| `scripts/main.mjs` | `renderActorSheet` hook — tags NPC windows, adds tooltips |
| `styles/style.css` | Hides button text, keeps icons |
| `module.json` | Module manifest |

## Installation

### Manual

1. Download / clone this repository into your Foundry `Data/modules/` folder so the path is `Data/modules/dnd5e-npc-icon-header/`.
2. Restart Foundry (or return to setup), open your world, and go to **Manage Modules**.
3. Enable **"DnD5e NPC Header — Icons Only"** and reload.

### Manifest URL

In Foundry's **Add-on Modules → Install Module**, paste:

```
https://github.com/ericwang01129/dnd5e-npc-icon-header/releases/latest/download/module.json
```

> Replace with your actual release/manifest URL once you publish a release.

## Compatibility

- **Foundry VTT:** v11 (verified `11.315`), should work on v12.
- **System:** `dnd5e`.

## Notes

- If a button has only text and no icon (rare), it will collapse to an empty round button — its tooltip still shows on hover.
- Want the same icons-only treatment on **player character sheets**? Open an issue or tweak the `actor.type` check in `scripts/main.mjs`.

## License

MIT
