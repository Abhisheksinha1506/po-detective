# PO Detective — Tribute

A faithful browser tribute to the PO Detective hotel-room investigation demo — an unreleased 2011 detective game project starring PO, a private detective with synaesthesia who sees scents and hears colors.

![po-detective Architecture](docs/architecture.svg)

<details>
<summary>Technical Architecture &amp; Audit Flowchart (Mermaid)</summary>

```mermaid
flowchart TB
    subgraph Entry["1. Entry & Interface (HTML/CSS)"]
        UI["clues.js, main.js"]
    end
    subgraph Core["2. Audited Code Modules"]
        Logic["roomClues, roomAuto, enqueue, pumpQueue"]
    end
    subgraph Data["3. State, Assets & Integrations"]
        Store["Local Runtime"]
        Audit["[AUDIT] No CI/CD workflow (.github/workflows)"]
    end
    UI -->|"Invokes / Events"| Logic
    Logic -->|"Reads / Writes"| Store
    Logic -.->|"Audit Finding"| Audit
```

</details>

## Overview

The source archive contains five detailed design documents: a character profile, the Investigation Mechanics proposal, the Clue Tree document, a full walkthrough, and a walkthrough delta summary. A soundbank XML is the only surviving "source code." The design docs specify the entire demo — 26 clues across four rooms of a Paris hotel, staged internal monologue, scent-vision, five evidence chains, and three endings — with verbatim monologue text for every clue.

This tribute implements that design in a self-contained browser prototype. All investigation text is transcribed verbatim from the walkthrough document. No original assets are used.

## Features

- **4 rooms** — Entrance, Salon, Bedroom, Bathroom — navigated with Prev/Next Room controls.
- **26 inspectable clues** across container objects (bed, wardrobe, bathtub, sink).
- **4-stage monologue system** — First Impression → Further Details → Clue Connections → Scent Clues, with scent-known/unknown text variants throughout.
- **Scent-Vision (`V`)** — palette shift plus scent-colored hotspots once you acquire the Victim or Murderer scent.
- **Scent acquisition** — inspect the Cook's Outfit for the murderer's scent, or use the handkerchief action on the corpse/blood trail for the victim's.
- **Deduction Board (`N`)** — live clue checklist and the five Evidence Chains (1410–1450) completing in real time.
- **Three endings (1310/1320/1330)** — exit evaluation with per-chain solved/missed breakdown and replay.
- **Procedural audio** — rain/room-tone drone, paper rustle per line, shimmer chime, noir stinger; mute toggle.
- **Look-At-Me indicators** — uninspected points of interest pulse gently.

## How to Play / Controls

| Input | Action |
|---|---|
| `Space` / `Enter` / click monologue panel | Complete typewriter instantly → inspect selected clue |
| `Tab` / `→` / `←` | Cycle points of interest in the current room |
| Click hotspot (twice) | Select, then inspect |
| `V` | Toggle Scent-Vision |
| `H` | Use pending scent-sample action (handkerchief) on selected clue |
| `N` | Open/close Deduction Board |
| `Esc` | Return to Entrance |
| 🔊 button | Mute/unmute procedural audio |
| Prev/Next Room buttons | Move between rooms |
| `Exit Room` button | Leave the apartment → ending evaluation |

## Getting Started / Run

```bash
# open directly
open prototype/index.html

# or serve locally
cd prototype && python3 -m http.server 8000
# → http://localhost:8000
```

## Verification

```bash
node prototype/tests/smoke.js   # 23 passed, 0 failed
```

The smoke test loads the clue database and engine modules (state, monologue, chains, audio) into a Node VM and exercises the full investigation logic: clue data integrity, the staged monologue pipeline, scent variants, evidence-chain completion, all three endings, scent acquisition, and state reset. The DOM-bound UI (`main.js`) is verified manually.

## Game Content

### The Case

A woman is found dead in a hotel bathroom — butchered and apparently cooked with herbs. The investigation spans a bedroom (blood trail, bed with carpet bag/envelope/knitting, wardrobe with umbrella/hat and torn lingerie), a salon (blood-soaked chair, place setting), and the bathroom itself (corpse, steam hose, cook's outfit, sink with blood/herbs/twine, tools).

### Evidence Chains

| Chain | Theme | Required clues |
|---|---|---|
| 1410 | Motive | Corpse + Herbs & Spices + Place Setting |
| 1420 | Pathology | Corpse + Knitting |
| 1430 | Victim nature | Knitting + Envelope + Umbrella/Hat + Torn Clothing + Room State + Door |
| 1440 | Mode of death | Corpse + Steam Hose + blood trails + Chair/Wall |
| 1450 | Murderer profile | Cook's Outfit + Place Setting + Room State + Door |

## Project Structure

| Path | Purpose |
|---|---|
| `prototype/index.html` | Game shell and scene layout |
| `prototype/js/data/clues.js` | 26-clue database with verbatim monologue |
| `prototype/js/engine/state.js` | Inspection state, scents, chains tracking |
| `prototype/js/engine/monologue.js` | 4-stage monologue resolver |
| `prototype/js/engine/chains.js` | Evidence-chain and ending evaluator |
| `prototype/js/engine/audio.js` | Procedural Web Audio noir soundscape |
| `prototype/js/main.js` | DOM UI, input, rendering |
| `prototype/tests/smoke.js` | 23-assertion headless engine test |
| `docs/` | Build plan, playtest notes, known issues |
| `wiki/` | Source project, mechanics, clues, case, build docs |

## Roadmap / Known Issues

- The original game binary/source is not in the archive; this is a doc-faithful tribute, not a binary recreation.
- No 3D inspection camera — hotspots are 2D scene positions.
- Scent-Vision is a palette shift + hotspot recolor, not literal scent trails.
- Audio is procedural Web Audio synth, not original samples.
- `main.js` is DOM-bound; the engine is headlessly tested, UI verified manually.

## Background

PO Detective is a 2011 investigation game project built around a genuinely unusual protagonist: PO, a synaesthetic private detective in Paris who perceives odors as colors and sounds. The design documents are unusually thorough — they specify not just mechanics but the exact staged structure of every piece of monologue, including how text changes when new information is discovered. This tribute preserves that design faithfully: the player investigates a hotel-room murder using the same inspection pipeline, scent mechanics, and evidence chains the designers specified.

## Credits

- Game design and implementation: Game Factory pipeline (adopting a prior faithful prototype build)
- Source material: PO Detective design documents archive (2011)
- Monologue text: transcribed verbatim from "PO Detective - Walkthrough.docx"
- Engine: vanilla HTML5 + JavaScript + Web Audio, no dependencies

## Disclaimer

This is a non-commercial fan tribute created for preservation and education. It is not affiliated with or endorsed by the original developers. All code is original; monologue text is reproduced from the supplied design documents for fidelity. No game assets from the original are included.

## License

MIT — see `LICENSE`.
