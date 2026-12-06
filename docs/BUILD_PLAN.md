# Build Plan — PO Detective

## Source evidence
- Documents zip: 5 real design docs (Character Profile, Clue Tree, Investigation Mechanic, Walkthrough, Walkthrough Delta Summary) — 2011 POGame project
- Source zip: only SoundbanksInfo.xml (no usable code)
- Existing complete-games/po-detective/prototype: prior partial build implementing the design faithfully (verbatim monologue)

## Approach
- ADOPT the existing prototype (fidelity recreation with verbatim text) and pipeline-ify it
- Added headless smoke test for engine (state/monologue/chains/clues/audio)
- Added docs, wiki, LICENSE, TOPICS, DESCRIPTION, full README

## Systems (from docs)
- 4-stage monologue: First Impression → Further Details → Clue Connections → Scent Clues
- Scent-Vision: acquire victim/murderer scents, palette shift, scent-colored hotspots
- 5 evidence chains (1410-1450) + 3 endings (1310/1320/1330)
- 4 rooms: entrance, salon, bedroom, bathroom; 26 clues
