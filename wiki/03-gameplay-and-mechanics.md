# 03 — Gameplay & Mechanics

> Sources: `PO Detective - Investigation Mechanic.docx`, `PO Detective - Clue Tree.docx`, `PO Detective - Walkthrough.docx`, `Documentation/po-detective-how-to-play.docx`.

## Design pillars

The docs state that evidence discovery is one of the main gameplay pillars of *PO Detective*. Information reaches the player through four channels:

1. **Visual language** within the environment
2. **Clear gameplay indicators**, including Scent-Vision
3. **Internal dialogue** complementing information discovery
4. **Actions and behavior** of the player character and NPCs

## Basic interactions

Objects that may contain clues (drawers, doors) use simple contextual interactions:

- Player approaches → contextual prompt appears, e.g. `[Press A] Open Drawer`
- Button press → a single case-appropriate animation plays (PO opens the drawer)

## 'Look At Me' Volumes

When PO spots a clue — or a location containing multiple clues — his **head physically turns** toward it. This non-verbal cue tells the player something of interest is nearby.

## Inspection mechanic

The core investigation verb. Flow:

1. Player discovers an inspectable clue → prompt `[Press A] Inspect Bookcase`
2. Camera moves to an **Inspection Camera** position framing the clue
3. Player has limited camera control: **pan, rotate, zoom**
4. PO stays on screen and animates to match camera movement — head tilts/rotates, crouches or kneels to look at lower shelves
5. Some objects can be **picked up** (`[Press A] Pick up Book`) — PO holds them and the player tilts/rotates/zooms the object itself
6. Clues may contain **hotspots**: on discovery the player gets feedback, presses `[A]` for a detailed inspection; the camera zooms to the hotspot and new info/interactions appear (e.g., hidden button → secret compartment)

### Container clues

Locations and items can contain multiple clues (the demo's **bed**, **wardrobe**, **bathtub**, and **sink** are all container clues). The player moves the camera to highlight a contained clue; the contextual text updates to show which clue is selected. Inspecting a contained clue plays *its* First Impression monologue, then Further Details, then any Additional Details / Scent Clues.

## Scent-Vision

PO's signature ability:

- **Gaining a scent**: by possessing an item with a significant odor source, or by transferring a person's scent onto an item he already carries (e.g., a handkerchief). The scent can be "reacquired" later by re-smelling the item.
- **Focusing**: activating Scent-Vision turns on *all* surrounding scents. The player selects one possessed scent and reacquires it; the view filters to show only trails matching that scent. Without selecting, sensory overload may lose the trail.
- **Visuals**: known scents render in **unique colors**; unknown/unconnected scents render **neutral**.
- **Scent-marking stick**: PO's walking stick shoots perfume onto a target, creating a trackable scent marker.
- In the demo, scents are acquired at event **1300** — either the **victim's** scent (absorbed onto a handkerchief) or the **killer's** scent (via the cook's outfit).

## Internal monologue — the narrative engine

PO's semi-constant internal monologue delivers nearly all story information. Per the Clue Tree doc, clue information is presented in **stages**, gated by what the player has already discovered:

| Stage | When it plays | Content |
|---|---|---|
| **First Impression** | Entering a location / first encountering a clue (`[A] Inspect …`) | Little detail; prompts further investigation. May include general observations or non-physical observations like scent |
| **Further Details** | Inspection Mode after First Impression (`Inspect Further`) | Deeper physical description and first deductions |
| **Additional Details** | *After* Further Details | Connections to previously-inspected clues ("These herbs… are the same that have been inserted into the victim's body") |
| **Scent Clues** | *After* Additional Details | Conclusive scent-based connections ("These herbs formed part of the treatment of the victim") |

Multiple Additional Details monologues can play if multiple clue connections exist. More than one clue can live inside a container; each follows the same stage rules.

### Demo vs. final product (design intent)

The demo requires re-examining clues to get connection info; the final product goal was layered narrative so connections surface *during* inspection of a new clue without re-examination. Example given: a carpet bag inspected before gaining the victim's scent says "Its owner must have used it often"; after gaining the scent it says "The victim must have used it often" — or, if the bag was already examined, gaining the scent later triggers a new monologue connecting them retroactively.

### Journal / Notebook (design goal)

A case journal recording important notes; selecting a note plays a line of internal monologue with additional information.

## Controls (as far as material shows)

- **Platform**: Xbox 360; controller prompts use the **[A] button** (e.g., `[Press A] Inspect Sink`, `[Press A] Pick up Book`)
- Full button map: **Unknown**
- Inspection camera: limited pan/rotate/zoom
- Launch: `PO-SHIP.xex` (ship build) or `PO-Release.xex` — **not tested**; presumed Xbox 360 or Xenia emulator

## Session / mission structure

- Demo begins with an in-game cutscene as PO enters the hotel room (event **1010**)
- Investigation order is player-driven; internal monologue varies based on evidence already gathered and scents known/unknown
- Exit gating: leaving the room with incomplete evidence triggers blocking dialog (bell boy in SK build; police-officer variant in SE doc); completing all evidence triggers the case-complete variant
- Scoring, win/loss, fail states: **Unknown** — no combat or death mechanics appear in the docs; this is a pure investigation demo
- Cutscenes: camera pans on entering each room (lounge→bedroom/bathroom, salon), temporarily removing player control

## What remains unknown

- AI/NPC decision logic (compiled into XEX; no design doc)
- Enemies, weapons, player death — nothing in the material
- Anything beyond the single hotel-room case
