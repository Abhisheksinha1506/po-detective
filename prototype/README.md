# PO Detective — Playable Prototype

A self-contained browser prototype of the **PO Detective** Paris hotel-room demo, built from the design specs in `../wiki/` (Investigation Mechanic, Clue Tree, Walkthrough docs).

No build step, no dependencies, no backend. All monologue text is transcribed verbatim from `PO Detective - Walkthrough.docx`.

## Run it

```bash
# option 1 — just open the file
open index.html

# option 2 — local server (recommended)
cd prototype && python3 -m http.server 8000
# then visit http://localhost:8000
```

## Controls

| Input | Action |
|---|---|
| `Space` / `Enter` / click monologue panel | Complete typewriter instantly → inspect selected clue |
| `Tab` / `→` / `←` | Cycle points of interest in the current room |
| Click hotspot (twice) | Select, then inspect |
| `V` | Toggle **Scent-Vision** — palette shift + scent-colored hotspots |
| `H` | Use pending scent-sample action (handkerchief) on selected clue |
| `N` | Open/close **Deduction Board** (notebook) |
| `Esc` | Return to Entrance |
| 🔊 button | Mute/unmute the procedural audio |
| Prev/Next Room buttons | Move between Entrance → Salon → Bedroom → Bathroom |
| `Exit Room` button | Leave the apartment → ending evaluation |

## Systems implemented

- **4-stage monologue** per clue: First Impression → Further Details → Clue Connections → Scent Clues — only unseen stages play, so re-inspecting after new discoveries surfaces just the new information (per the Clue Tree doc's stage rules)
- **Scent acquisition**: inspect the Cook's Outfit → Murderer scent; use the handkerchief action (`H`) on the corpse or bedroom blood trail → Victim scent. Scent-known/unknown monologue variants switch accordingly
- **Scent-Vision**: `V` shifts the scene palette (violet haze) and recolors scent-bearing hotspots — amber = victim, green = murderer, violet = both, shimmer = scent not yet learned
- **Look-At-Me**: uninspected points of interest pulse gently so nothing is hidden
- **Evidence Chains 1410–1450**: the five conclusions fire automatically in the Deduction Board and as monologue when their prerequisite clues are all inspected
- **Endings 1310/1320/1330**: Exit Room evaluates evidence — none → 1310, partial → 1320, all 5 chains + all clues → 1330. The ending screen lists each evidence chain as solved (✦) or missed (·), with a **Replay Investigation** button
- **Procedural Web Audio** (`js/engine/audio.js`, zero audio files): looping rain/room-tone drone, paper rustle per monologue line, synaesthetic shimmer chime on Scent-Vision toggle, noir stinger per completed chain, soft click on hotspot select. Audio unlocks on first user gesture per browser autoplay policy; 🔊 button mutes
- **Room-state cutscenes**: first entry into each room plays its Location State monologue (events 1015/1020/1030)

## File layout

```
prototype/
├── index.html          # shell + 4 inline SVG noir room scenes
├── css/style.css       # theme, hotspots, scent-vision palette, overlays
└── js/
    ├── data/clues.js   # ALL clue data + verbatim monologue + chains + endings
    ├── engine/
    │   ├── state.js    # inspection/scent/chain state
    │   ├── monologue.js# 4-stage monologue resolver
    │   └── chains.js   # evidence-chain + ending evaluator
    └── main.js         # rendering, typewriter, input, UI
```

## Fidelity notes / deviations

- Rooms: the docs' "lounge" and "salon" are merged into one **Salon** space (the walkthrough places the place setting and bloodied chair in the lounge but files them under SALON); Entrance is a fourth space for the door clue required by chains 1430/1450
- Chains 1430/1450 list "Room State"/"Room Door" — implemented as all three room-state observations plus the inspectable door
- No 3D, character animation, or camera inspection-mode — monologue + hotspot inspection carries the design, matching what the docs specify
- The demo's "Inspect Further" prompt is implicit: Further Details plays automatically after First Impression in the same queue (the docs' two-step flow collapsed for pace)
