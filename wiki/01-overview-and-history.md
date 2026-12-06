# 01 — Overview & History

> Sources: `SK-ProjectPO-Documentation/*.docx` (2011 design docs), `Documentation/po-detective-*.docx` (2026 reverse-engineering notes), `POGame/SoundbanksInfo.xml`.

## What PO Detective is

**PO Detective** (internal codename **Project PO**) is an unreleased **Xbox 360 detective game prototype** dated to **October–November 2011**. The player controls **PO**, a private detective with **synaesthesia** — a neurological condition that cross-wires his senses so that he literally *sees* aromas, *hears* colors, and otherwise perceives the invisible world that ordinary people (and even police) miss.

The surviving material centers on a single playable demo: the investigation of a **murder in a Paris hotel room**, divided into a lounge, bedroom, bathroom, and salon. The investigation is driven entirely by evidence discovery — examining objects, acquiring "scents," and hearing PO's internal monologue connect the dots.

## Core premise

| Pillar | Description |
|---|---|
| Investigation | Examine clues, containers, and hotspots; progress is gated by evidence chains |
| Scent-Vision | A supernatural-ish sensory mode that visualizes scent trails and matches objects by odor |
| Internal Monologue | All narrative information is delivered through PO's running internal monologue, which changes based on what the player has already discovered |
| Deduction | Five "Evidence Chains" (1410–1450) must be completed to reach conclusions about motive, victim, method, and killer |

## Project history (what the documents show)

- **Square Enix** produced the original walkthrough/design documentation.
- **Silicon Knights** produced the playable demo and its own documentation — the folder `SK-ProjectPO-Documentation` preserves their material.
- `PO Detective - Walkthrough Delta Summary.docx` documents the differences between the Square Enix document and the Silicon Knights implementation (see below).
- File dates on the surviving build material are **October 2011**, consistent with a late-stage prototype/demo era.
- The engine data files use an **"ed2" (Engine 2)** naming scheme (`ed2engine.zzz`, `ed2hud.zzz`, …), consistent with Silicon Knights' in-house engine lineage.

### Square Enix doc → Silicon Knights implementation deltas

| Topic | Square Enix walkthrough | Silicon Knights implementation |
|---|---|---|
| Case completion | Police officers enter the room; dialog confirms sufficient evidence; fade to black | Bell boy stops the player at the door if evidence is incomplete; dialog explains they must continue |
| Meal location | Finished meal for one on a bedside table with white tablecloth | Meal on a dining-room table near the entrance; no tablecloth needed |
| Blood-stained cloth | White cloth under twine/scissors next to sink | Not present |
| Salt & pepper | Placed across the sink | Not present — only herbs/spices |
| Tools under sink | Leather string and thick knife | Only a screwdriver and wrench/spanner |
| Mirror | Foggy mirror above sink | Mirror representation exists but is not foggy |
| Cook's costume | On leather wrappings around the bathtub | On a drying rail in the bathroom |
| Bed | Blood-stained | Not blood-stained — inconsistent with the murder method |
| Victim's clothing vs. accessories | Clothes low quality; umbrella & hat high quality | Inverted: clothes high quality; umbrella & hat low quality |
| Closet | Walkthrough doesn't specify open/closed | Replaced with wardrobe/armoire, doors already open |

## Evidence labels used in this wiki

The 2026 documentation package grades every claim. This wiki preserves that honesty:

| Label | Meaning |
|---|---|
| **Found in the supplied material** | Directly supported by a supplied doc, file, or asset |
| **Suggested by the clues** | Implied but unconfirmed |
| **Unknown** | The surviving material does not settle the question |

Nothing in the supplied material was verified by actually running the game.

## Surviving material at a glance

Per the 2026 overview document, the *original full dump* (not fully present in this folder — see [07-technical-and-preservation-notes](07-technical-and-preservation-notes.md)) contained:

- **74 files, ~406.4 MB**
- 2 Xbox 360 executables: `PO-Release.xex`, `PO-SHIP.xex` (~37.9 MB combined)
- 17 `.zzz` compiled engine data packages (~305.1 MB) — the bulk of the game data
- 41 `.xma` audio streams (~46.1 MB), 5 `.bnk` Wwise soundbanks (~16.8 MB)
- 5 design `.docx`, `DiscLayout.XGD`, `SoundbanksInfo.xml`, `CL.txt`

## Open questions (explicitly Unknown in the source docs)

- Final retail game name and whether the detective demo was ever publicly playable
- Difference between `PO-Release.xex` and `PO-SHIP.xex`
- Full button map beyond the `[Press A]` prompts (Xbox 360 controller confirmed)
- Scoring, win/loss conditions, and any gameplay beyond the hotel demo
- NPC/enemy AI behavior — decision logic is compiled into the XEX and undocumented
