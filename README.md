# PO Detective — Hotel Room Demo Prototype

A self-contained browser prototype of the **PO Detective** Paris hotel-room investigation — an unreleased Xbox 360 detective game prototype (c. 2011) starring PO, a private detective with synaesthesia who sees scents and hears colors.

Rebuilt from the game's surviving design documents: evidence inspection, a 4-stage internal monologue, Scent-Vision, five evidence chains, and three endings — all wrapped in a procedural Web Audio noir soundscape. Zero dependencies, zero build step.

## Play

```bash
# open directly
open prototype/index.html

# or serve locally
cd prototype && python3 -m http.server 8000
# → http://localhost:8000
```

## Features

- **4 rooms** — Entrance, Salon, Bedroom, Bathroom — navigated with Prev/Next Room
- **23 inspectable clues** across 4 container objects (bed, wardrobe, bathtub, sink)
- **4-stage monologue system** — First Impression → Further Details → Clue Connections → Scent Clues, with scent-known/unknown text variants throughout
- **Scent-Vision (`V`)** — palette shift + scent-colored hotspots once you acquire the Victim or Murderer scent
- **Deduction Board (`N`)** — live clue checklist and the 5 Evidence Chains (1410–1450) completing in real time
- **Endings (1310/1320/1330)** — exit evaluation with per-chain solved/missed breakdown and replay
- **Procedural audio** — rain/room-tone drone, paper rustle per line, shimmer chime, noir stinger; 🔊 mute toggle

## Controls

| Input | Action |
|---|---|
| `Space` / `Enter` / click | Complete typewriter → inspect selected clue |
| `Tab` / `←` / `→` | Cycle points of interest |
| `V` | Scent-Vision toggle |
| `H` | Scent-sample action (handkerchief) |
| `N` | Notebook / deduction board |
| `Esc` | Return to Entrance |

## Structure

```
prototype/
├── index.html          # shell + inline SVG noir room scenes
├── css/style.css       # theme, hotspots, scent-vision palette
└── js/
    ├── data/clues.js   # clue data + monologue text + chains + endings
    ├── engine/         # state, monologue resolver, chains, audio synth
    └── main.js         # rendering, typewriter, input
```

## Credits & notice

Fan-made preservation/prototype project built from publicly circulating design documents of an unreleased Square Enix / Silicon Knights title. All original docx sources and game binaries are **not** included in this repo — monologue text was transcribed for this prototype. Not affiliated with Square Enix or Silicon Knights.
