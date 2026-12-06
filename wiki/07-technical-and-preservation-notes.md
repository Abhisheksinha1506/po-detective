# 07 — Technical & Preservation Notes

> Sources: `Documentation/po-detective-technical-reference.docx`, `po-detective-recovery-and-playability.docx`, `po-detective-game-overview.docx`, `po-detective-ai-and-behavior.docx`, `po-detective-levels-and-progression.docx`, plus direct inspection of this folder.

## Two different "supplied materials"

This folder contains an important discrepancy worth documenting:

| | The 2026 docs describe | What is actually in this folder |
|---|---|---|
| Game binaries | 74 files, ~406.4 MB: `PO-Release.xex`, `PO-SHIP.xex`, 17 `.zzz`, 41 `.xma`, 5 `.bnk`, `DiscLayout.XGD`, `CL.txt` | **None of these files** |
| Design docs | 5 `.docx` in `SK-ProjectPO-Documentation/` | ✅ All 5 present |
| Analysis docs | 7 `.docx` in `Documentation/` | ✅ All 7 present |
| Audio manifest | `SoundbanksInfo.xml` (100.6 KB) | ✅ Present — but only 32 streamed-file entries, not the full 41 |

**Conclusion:** the `Documentation/` package was written against a larger dump (likely the full `POGame/` folder of 68 files). This folder appears to be a *partial copy* — the doc sets and the audio manifest survived, but the game binaries did not. If you locate the original dump, the docs' inventory tells you exactly what should be there.

## File formats in the missing build

| Extension | Count (full dump) | Size | What it is |
|---|---|---|---|
| `.zzz` | 17 | ~305.1 MB | Compiled engine data packages — the bulk of game content. Known names: `ed2engine.zzz`, `epengine.zzz`, `ed2hud.zzz`, `ed2mainmenu.zzz`, `po_demo.zzz`, `po_mainplayer.zzz`, `npc000.zzz`, `pch000.zzz`, `animtrees.zzz`, `databases.zzz`, `gameflags.zzz` |
| `.xex` | 2 | ~37.9 MB | Xbox 360 executables: `PO-Release.xex` and `PO-SHIP.xex` (release vs. ship candidate; exact difference unknown) |
| `.xma` | 41 | ~46.1 MB | XMA-encoded audio streams (Xbox 360's compressed audio format) |
| `.bnk` | 5 | ~16.8 MB | Wwise soundbanks: `Init.bnk`, `Menu.bnk`, `Music.bnk`, `PO_soundbank.bnk`, `amb_common.bnk` |
| `.xgd` | 1 | ~18.9 KB | `DiscLayout.XGD` — Xbox disc layout descriptor |
| `.xml` | 1 | ~100.6 KB | `SoundbanksInfo.xml` — Wwise manifest (present here) |
| `.docx` | 5 | ~274 KB | The five SK design docs (present here) |

## Architecture clues

- **Engine**: "ed2" / Engine 2-style, data-driven — game logic compiled into XEX, content in `.zzz` packages
- **Audio**: Audiokinetic **Wwise**, Xbox 360 target, schema v7; shared project with the ED2 tech demo (Barthory castle, Xerxes, zombies, monks — see [06-audio-catalog](06-audio-catalog.md))
- **Build era**: file dates **October–November 2011** — late-stage prototype/demo
- **Folder naming**: `SK-ProjectPO-Documentation` suggests Silicon Knights authorship/archival; the docs themselves never name the developer outright
- Audio manifest source paths reference `D:\Doug_Tooley-ws\ED2\...` — an ED2 engine workspace (username stripped from this wiki for privacy)

## Playability status

- **Could it run?** Unknown — the 2026 docs explicitly did not execute anything. Presumed requirement: real Xbox 360 hardware or the **Xenia** emulator
- **Release vs. SHIP**: two XEX builds exist; no build notes survive explaining the difference
- **Content scope**: docs confirm only the single hotel-room investigation demo; anything beyond it is unknown
- **AI/NPC behavior**: decision logic is compiled into the XEX; no design doc or recording exists — the 2026 AI doc concludes "no worked example is possible"

## Preservation assessment

| Asset class | Status |
|---|---|
| Design documentation | ✅ Fully preserved (this wiki consolidates it) |
| Audio design (event names, structure) | ✅ Preserved via `SoundbanksInfo.xml` |
| Audio binaries (.bnk/.xma) | ❌ Missing from this folder (in full dump only) |
| Game code (.xex) | ❌ Missing — compiled, no source exists in material |
| Game data (.zzz) | ❌ Missing — compiled packages, would need reverse-engineering tools |
| Disc image (.xgd layout only) | ⚠️ Layout descriptor only, no ISO |

### If the full dump is recovered

1. Try **Xenia** (Xbox 360 emulator) — load `POGame/` or build an ISO from `DiscLayout.XGD`
2. `.zzz` packages likely need format-specific extraction; community tools for Silicon Knights Engine 2 titles may apply
3. `PO-Release.xex` vs `PO-SHIP.xex` diffing could reveal debug-vs-retail differences
4. The 98 `Play_PO_Dialogue_*` events confirm VO exists for every clue variant — audio extraction would recover the full monologue script as recorded

### Legal note

This is unreleased commercial game material (Square Enix / Silicon Knights, 2011). Preserve privately; do not redistribute binaries or extracted assets.
