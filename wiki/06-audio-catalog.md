# 06 — Audio Catalog

> Source: `POGame/SoundbanksInfo.xml` — a **Wwise (Audiokinetic) soundbank manifest** for Xbox 360 (`Platform="XBox360"`, `SchemaVersion="7"`).
>
> **Privacy note:** the original XML embeds developer-local Windows paths (e.g., `D:\Doug_Tooley-ws\ED2\...`). All such paths have been stripped from this catalog; only bank names, event names, and streamed-file names are reproduced.

## Important context

This manifest covers the **shared audio project**, not just PO Detective. It contains two distinct groups of banks:

- **PO Detective banks** — `PO_soundbank`, `Menu`, `Music`, `Init`, `dlg_verticle_slice`, and the `Play_PO_*` / `Play_PO_Dialogue_*` events
- **ED2 (Engine 2) tech-demo banks** — `amb_*` (Barthory castle, dungeon), `char_xerxes`, `char_euclid`, `cre_zombie`, `cre_bonethief`, `ED_Chap03_*`. These reference a different setting (Barthory castle, Xerxes, monks, zombies) and appear to be the engine demo's audio, shipped in the same Wwise project

## Soundbanks overview

| Bank | Path (logical) | Events | Contents |
|---|---|---|---|
| `PO_soundbank` | `PO_soundbank.bnk` | 141 (98 dialogue) | All PO gameplay SFX + all voiced investigation dialogue |
| `ED_Chap03_Footprint` | `ED_Chap03_Footprint.bnk` | 88 | ED2 Chapter 3 ambience, footsteps, creature/dialogue events |
| `char_xerxes` | `char_xerxes.bnk` | 12 | Xerxes combat: copus & dagger attack/block/deploy/impact/swing, footsteps |
| `cre_bonethief` | `cre_bonethief.bnk` | 7 | Bonethief attack slashes, land, clawed footsteps |
| `cre_zombie` | `cre_zombie.bnk` | 4 | Zombie attack slash, run, walk |
| `char_euclid` | `char_euclid.bnk` | 2 | Euclid footsteps (run/walk) |
| `Menu` | `Menu.bnk` | 8 | Menu enter/exit, pause menu BGM, cinematic audio mode |
| `Music` | `Music.bnk` | 7 | Background music play/stop, LFE tension, hallway ambience |
| `ED_Chap03_Music` | `ED_Chap03_Music.bnk` | 6 | ED title music, menu loops/select |
| `amb_common` | `amb_common.bnk` | 11 | Shared ambience states (tunnel, Barthory rooms, castle, dungeon) |
| `amb_Barthory_WaitingRoom` | `amb_Barthory_WaitingRoom.bnk` | 2 | Waiting-room ambience states (1610/1942) |
| `amb_Barthory_Study` | `amb_Barthory_Study.bnk` | 1 | Study ambience state |
| `amb_BathorySecretPassage` | `amb_BathorySecretPassage.bnk` | 1 | Secret-passage ambience state |
| `amb_CastleGarden` | `amb_CastleGarden.bnk` | 1 | Garden ambience state |
| `amb_CastleInnerCourtyard` | `amb_CastleInnerCourtyard.bnk` | 2 | Courtyard ambience + state |
| `amb_CastleStudy` | `amb_CastleStudy.bnk` | 5 | Study bed/fireplace ambience |
| `amb_DungeonStairWay` | `amb_DungeonStairWay.bnk` | 1 | Dungeon stairway state |
| `amb_DungeonTortureRoom` | `amb_DungeonTortureRoom.bnk` | 1 | Torture-room state |
| `dlg_verticle_slice` | `English(US)\dlg_verticle_slice.bnk` | 1 | `Play_dlg_placeholder_beep_` — vertical-slice dialogue placeholder |
| `Init` | `Init.bnk` | 0 | Initialization bank (no events listed) |
| `char_common` | `char_common.bnk` | 0 | Shared character bank (no events listed) |

## PO_soundbank.bnk — gameplay & UI events (non-dialogue)

| Category | Events |
|---|---|
| **Footsteps** | `Play_PO_footstep_male_walk`, `_run`, `_sneek` (sic) |
| **Doors** | `Play_PO_door_room_open/close`, `Play_PO_door_single_open/close` |
| **Floor surfaces** | `Play_foot_carpet_on_stone`, `Play_foot_carpet_on_wood` |
| **Scent-Vision** | `Play_PO_ScentMode_Begin/End`, `Play_PO_Scent_Victim_Begin/End`, `Play_PO_Scent_VictimMeat_Begin/End`, `Play_PO_Scent_Murderer_Begin/End`, `Play_PO_Scent_Bellboy_Begin/End`, `Play_PO_player_sniff_air`, `Play_PO_player_sniff_body` |
| **Ambience/loops** | `Play_PO_amb_rain`, `Play_PO_AmbientBed`, `Play_PO_sink_drip`, `Play_PO_Steam_loop`, `Play_PO_steam_machine` (+ matching `Stop_*`) |
| **Interaction feedback** | `Play_PO_ItemOfInterest`, `Play_PO_load_screen`, `Play_menu_select` |
| **Surface switches** | `Set_Switch_stone`, `_stone_carpet`, `_tile`, `_wood`, `_wood_carpet` |
| **Dialogue control** | `Stop_All_dialogue`, `Stop_dialogue_fade` |

## PO_soundbank.bnk — voiced dialogue events (98)

Every investigation clue has recorded internal-monologue variants. Naming pattern: `Play_PO_Dialogue_<Clue>_<Variant>_Page<N>_Line<N>` where variant suffixes are **FI** (First Impression), **FD** (Further Details), **SK**/**SU** (scent-known variants), plus connection lines.

| Clue group | Variants | What it covers |
|---|---|---|
| Entrance | `Entrance_Start`, `Entrance_Smell` | Room-entry monologue, fresh-cooking smell |
| Room states | `Bedroom_RoomState`, `Bathroom_RoomState`, `Salon_RoomState`, `HotelRoom_RoomDoor` | Location-state deductions on room entry |
| Blood Trail (Bedroom) | 4 + `Corpse`, `CooksOutfit` connection lines | Dragged-body deduction |
| Bed / Knitting / Bag / Envelope | 4 each | Bed container + all three sub-clues |
| Chair & Wall | 4 + `BloodTrail` connection | Throat-cut deduction |
| Wardrobe / Umbrella & Hat / Torn Clothes | 4 each + connection | Gift-vs-poor deduction |
| Corpse | 2 + `HerbsAndSpices`, `SteamHose` connections | Mutilation description |
| Steam Hose | 3 + `Corpse` connection | Modified pipes, scalding burns |
| Cook's Outfit | 4 + `Corpse` connection | Killer's jacket, ~6ft male |
| Sink / Blood Stains / Herbs & Spices / Twine & Scissors / Tools | 2–4 each + connections | Washing, seasoning, butcher's twine |
| Blood Trail (Bathroom) | 4 + `CooksOutfit` connection | Awkward placement in tub |
| Place Setting | 3 + `SK_Both`/`SK_Murderer`/`SK_Victim` scent variants | Cannibalism implication |
| Evidence Chains 1–5 | 1 each | The five conclusions (1410–1450) |
| Exiting Room | 3 | Exit outcomes (1310–1330 equivalents) |
| Scent Acquisition / Generic | 1 + 2 | Acquiring victim/killer scent; misc lines |

This event list independently confirms the walkthrough's clue inventory — every named clue in [04-clue-tree](04-clue-tree.md) has corresponding voiced dialogue.

## Streamed `.xma` files (32 entries in this manifest)

The full dump reportedly had 41 `.xma` files; this manifest lists 32 streamed files. Categorized:

| Category | Files |
|---|---|
| **Music / BGM** | `bgm_prologue`, `bgm_combat_01`, `bgm_fountain_room`, `bgm_reveal_pillar`, `bgm_xerxes_enters`, `bgm_stinger_berzerker_intro`, `menu_relooped`, `monktrk`, `Kin`, `LFE_Tension`, `load` |
| **Cinematics** | `cin_outtro`, `cin_what_happened` |
| **PO ambience** | `PO_amb_crowd_00/01/02`, `PO_load_screen`, `birds_outdoor_day`, `amb_01_CastleStudy_fireplace_00` |
| **PO scent SFX** | `PO_scent_murderer_00`, `PO_scent_meat_00`, `PO_scent_victim_01`, `PO_scentmode_00` |
| **Catacomb / dungeon ambience** | `catacomb_amb_01` (×2 variants), `catacomb_amb_full` (×2 variants), `catacomb_water_trickle`, `quake_loop_relooped` |
| **Tension / horror** | `32 Eerie Low`, `LFE_Tension` |
| **Interaction sequences** | `ladder_sequence_01`, `bookcase_sequence_01` |

*Note: scent files reference gameplay moments (murderer/victim/meat scents = the three scent types in the demo); `bgm_xerxes_enters` and `berzerker` stinger belong to ED2 content.*

## Gaps

- The 5 `.bnk` bank files and 41 `.xma` streams from the full dump are **not present in this folder** — only this manifest survives here
- `IncludedPrefetchFiles` / `IncludedFullFiles` sections reference additional embedded WAVs (e.g., Wwise convolution-reverb impulse responses under `plugins\wwise convolution reverb\`) that are not cataloged individually here
- Dialogue *text* is not in the XML — only event names; the monologue text survives in the walkthrough doc
