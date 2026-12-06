# PO Detective — Knowledge Base Wiki

A consolidated, cross-linked Markdown wiki for **PO Detective (Project PO)** — an unreleased Xbox 360 detective game prototype (c. October 2011) starring PO, a synaesthetic private detective investigating a murder in a Paris hotel room.

Built from two source doc sets (`SK-ProjectPO-Documentation/` — original 2011 design docs; `Documentation/` — 2026 reverse-engineering notes) and `POGame/SoundbanksInfo.xml` (Wwise audio manifest). **Original files are unmodified.**

## Reading online

Open **[`index.html`](index.html)** in any browser — a self-contained viewer with sidebar navigation and rendered Mermaid diagrams. It works from `file://` (no server needed).

## Pages

| # | Page | Contents |
|---|---|---|
| 01 | [Overview & History](01-overview-and-history.md) | Game premise, synaesthesia concept, Square Enix vs. Silicon Knights deltas, evidence labels, surviving-material stats |
| 02 | [Characters & Lore](02-characters-and-lore.md) | PO's profile & backstory, "Professionell Ophidien", the Brass Snake vignette, victim/killer deductions, NPCs, Paris/Sûreté Nationale setting |
| 03 | [Gameplay & Mechanics](03-gameplay-and-mechanics.md) | Investigation loop, inspection mechanic, container clues, Scent-Vision, scent-marking stick, internal-monologue stages, controls |
| 04 | [Clue Tree](04-clue-tree.md) | Full clue inventory by location, monologue stage logic, evidence chains 1410–1450, **Mermaid dependency graph** |
| 05 | [Demo Walkthrough](05-demo-walkthrough.md) | Events 1010–1450 formatted: cutscenes, all clues with monologue variants, evidence conclusions, exit outcomes |
| 06 | [Audio Catalog](06-audio-catalog.md) | All 20 Wwise soundbanks, 141 PO_soundbank events incl. 98 voiced dialogue lines, 32 streamed `.xma` files — local paths stripped |
| 07 | [Technical & Preservation](07-technical-and-preservation-notes.md) | The missing 406 MB build inventory, `.xex`/`.zzz`/`.bnk`/`.xma` formats, Xenia notes, preservation status |

## Source material map

| Wiki page | Primary sources |
|---|---|
| 01, 02 | `PO Character Profile.docx`, `Walkthrough Delta Summary.docx`, `po-detective-game-overview.docx` |
| 03, 04 | `Investigation Mechanic.docx`, `Clue Tree.docx`, `Walkthrough.docx` |
| 05 | `Walkthrough.docx`, `Walkthrough Delta Summary.docx` |
| 06 | `POGame/SoundbanksInfo.xml` |
| 07 | `po-detective-technical-reference.docx`, `po-detective-recovery-and-playability.docx`, `po-detective-ai-and-behavior.docx` |

## Conventions

- Evidence labels preserved from the source docs: **Found in the supplied material** / **Suggested by the clues** / **Unknown**
- Nothing was verified by running the game — all gameplay descriptions are from design documents
- Developer-local filesystem paths from `SoundbanksInfo.xml` were stripped for privacy
