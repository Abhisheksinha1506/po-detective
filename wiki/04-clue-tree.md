# 04 — Clue Tree & Evidence Dependencies

> Sources: `PO Detective - Clue Tree.docx`, `PO Detective - Walkthrough.docx`.
> Note: the Clue Tree doc is the *design proposal* for the final game; the Walkthrough documents the *playable demo*. Monologue presentation differs between them.

## What counts as a "clue"

Per the design doc, a clue may be:

- a **location** (e.g., Hotel Room)
- an **area** within a location (e.g., WARDROBE)
- an **item** within a location (e.g., bloody clothing)
- a **general observation** (e.g., smell of food, undisturbed room)

## Clue information stages

```
Encounter clue ──► First Impression ──► [Inspect Further] ──► Further Details
                                                              │
                                                              ▼
                                              Additional Details (per known
                                              clue→clue connection)
                                                              │
                                                              ▼
                                              Scent Clues (if scent known)
```

- **Additional Details** plays once per explicit connection to an already-inspected clue; several can chain.
- **Scent Clues** play last and deliver the conclusive link (requires the relevant scent — victim or killer — to have been acquired).
- **Container clues** (bed, wardrobe, bathtub, sink) hold sub-clues; camera selection picks which sub-clue's monologue plays.

## Complete clue inventory (demo)

### Location: Hotel Room (entrance)

| # | Clue | Notes |
|---|---|---|
| — | Room Entrance | Cutscene pan; monologue on approach |
| — | Smell | Fresh-cooking aroma on approach |
| — | Door Handle / Room Door | No signs of forced entry |

### Location: Bedroom

| # | Clue | Container | Key content |
|---|---|---|---|
| 1100 | Blood Trail | — | Excessive pooled blood; thin trail out of room → body moved/dragged; killer not strong or worked alone |
| 1110 | Bed | **container** | Unused bed; items arranged nearby; holds Knitting, Carpet Bag, Envelope |
| 1120 | Knitting | in Bed | Baby booties/socks, near completion |
| 1130 | Carpet Bag | in Bed | Cheap, well-worn women's bag |
| 1140 | Envelope | in Bed, under bag | Sealed, addressed only "Celine"; fat — money? |
| 1150 | Chair & Wall (lounge) | — | Soaked in sprayed blood; artery severed → throat cut; victim not expecting it → killer known to her |
| 1160 | Wardrobe | **container** | Doors open; holds Umbrella & Hat, Torn Clothing |
| 1170 | Umbrella & Hat | in Wardrobe | Low quality, extreme wear |
| 1180 | Torn Clothing | in Wardrobe | Blood-stained expensive lingerie, cut/ripped; no jewelry → still on victim |

### Location: Bathroom

| # | Clue | Container | Key content |
|---|---|---|---|
| 1270 | Bathtub | **container** | Holds Corpse, Leather Wrapping, Cook's Outfit, Steam Hose |
| 1275 | Leather Insulation/Wrapping | on tub | Cut (not torn); covers torso/face — dehumanizing |
| 1190 | Corpse | in Bathtub | Mutilated: belly reduced, viscera removed/laid aside, twine "like a ham," herbs in wound, steam burns on thighs/abdomen |
| 1230 | Steam Hose | in Bathtub | Modified hot-water pipe + new iron nozzle; dark rich scent = murderer's |
| 1260 | Cook's Outfit | in Bathtub (SK: drying rail) | White jacket, clean, ~6ft male; smells of killer |
| 1200 | Sink | **container** | Holds Blood Stains, Herbs & Spices, Twine & Scissors |
| 1210 | Blood Stains | in Sink | Diluted, still wet; killer washed hands; scent = victim's blood |
| 1220 | Herbs & Spices | in Sink | Fresh cloves/oregano/thyme; "keep the Law away"; same herbs as in corpse |
| 1250 | Twine & Scissors | in Sink | Cotton butcher's twine, kitchen scissors; killer's scent |
| 1240 | Tools | floor | Specific tools used to modify steam pipes; killer's heavy musk |
| 1280 | Blood Trail (Bathroom) | — | Drag marks; victim awkwardly placed in tub |

### Location: Salon

| # | Clue | Container | Key content |
|---|---|---|---|
| 1290 | Place Setting / Dinner | dining table | Intimate setup for one; cutlery used, wine drunk, **no plate**; scents of corpse + killer → "the victim was eaten" |

### Scent acquisition

| # | Action | Result |
|---|---|---|
| 1300 | Absorb victim's oils onto handkerchief **or** inspect Cook's Outfit | Acquire **Victim scent** or **Murderer scent** → unlocks Scent Clue monologues everywhere |

## Evidence Chains (conclusions, events 1410–1450)

Each chain requires investigating **all** listed clues; completing one fires a conclusion monologue.

| Event | Chain | Required clues | Conclusion (paraphrased from monologue) |
|---|---|---|---|
| **1410** | #1 Motive for Murder | Corpse, Herbs & Spices, Place Setting | Herbs in corpse + place setting imply they were part of the consumed meal → **cannibalistic act** |
| **1420** | #2 Pathology of Victim | Corpse, Knitting | Victim **definitely pregnant**; post-mortem positioning shows murderer interested in the baby; mutilation primarily concerned with it — **where is it now?** |
| **1430** | #3 Nature of Victim | Knitting, Envelope, Umbrella & Hat, Torn Clothing, Room State, Room Door | Victim **poor, likely a prostitute**; expensive lingerie = gift from a **wealthy admirer** — likely the killer she was relaxed around |
| **1440** | #4 Mode of Death | Corpse, Steam Hose, Blood Trail (Bathroom), Blood Trail (Bedroom), Chair & Wall | Killed **viciously and quickly in the bedroom** (throat cut), stripped, **dragged** to bathroom, steam-hose rigged to cook her |
| **1450** | #5 Profile of Murderer | Cook's Outfit, Place Setting, Room State, Room Door | Killer: **male, ~average height/build, aesthetic taste, gourmand, close intimate relationship** with victim |

## End-of-investigation exits

| Event | Condition | Monologue gist |
|---|---|---|
| 1310 | Exit before gathering all evidence | "As much of a mystery as when I arrived… some lead to be followed" |
| 1320 | Exit with some but not all evidence | "Enough leads… a few questions remain unanswered" |
| 1330 | Exit after all evidence | "What would drive someone to do such a thing… It must be solved!" |

## Mermaid: clue → evidence-chain dependency graph

```mermaid
flowchart TD
    subgraph CLUES["Investigated Clues"]
        CORPSE([Corpse])
        KNIT([Knitting])
        ENV([Envelope])
        UMB([Umbrella & Hat])
        TORN([Torn Clothing])
        RSTATE([Room State])
        RDOOR([Room Door])
        STEAM([Steam Hose])
        BTUB([Blood Trail — Bathroom])
        BBED([Blood Trail — Bedroom])
        CHAIR([Chair & Wall])
        COOK([Cook's Outfit])
        PLACE([Place Setting])
        HERBS([Herbs & Spices])
    end

    subgraph CHAINS["Evidence Chains"]
        C1{{"1410 — Motive:<br/>cannibalism implied"}}
        C2{{"1420 — Pathology:<br/>pregnancy; baby missing?"}}
        C3{{"1430 — Nature of Victim:<br/>prostitute + wealthy admirer"}}
        C4{{"1440 — Mode of Death:<br/>bedroom kill → steam cooking"}}
        C5{{"1450 — Killer Profile:<br/>male gourmet, intimate"}}
    end

    CORPSE --> C1 & C2 & C4
    HERBS --> C1
    PLACE --> C1 & C5
    KNIT --> C2 & C3
    ENV --> C3
    UMB --> C3
    TORN --> C3
    RSTATE --> C3 & C5
    RDOOR --> C3 & C5
    STEAM --> C4
    BTUB --> C4
    BBED --> C4
    CHAIR --> C4
    COOK --> C5
```

## Scent-gated information (orthogonal layer)

Scent knowledge does not gate the chains themselves but changes monologue content:

- **Victim scent known** → items "belonged to the victim"; Place Setting suggests she "was eaten"
- **Murderer scent known** → items carry "the dark musk of the murderer"; links outfit/hose/tools/twine to the killer
- **Both scents** → strongest conclusions (e.g., corpse + killer scent at the place setting)

Acquiring either scent (event 1300) retroactively enriches already-inspected clues via new monologue lines.
