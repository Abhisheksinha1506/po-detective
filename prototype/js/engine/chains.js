/* Evidence-chain evaluator — events 1410–1450 and exit endings
 * 1310/1320/1330 from "PO Detective - Walkthrough.docx".
 * A chain completes when every required clue has been inspected
 * (room-state clues count once their room has been entered). */

const Chains = {

  /* Returns array of chain objects newly completed by this inspection. */
  checkNewlyCompleted() {
    const done = [];
    for (const chain of CHAINS) {
      if (State.chainsDone.has(chain.event)) continue;
      const ok = chain.requires.every(id => State.isInspected(id));
      if (ok) {
        State.chainsDone.add(chain.event);
        done.push(chain);
      }
    }
    return done;
  },

  /* Ending selection per events 1310/1320/1330:
   *   no evidence        -> 1310 (pure mystery)
   *   some, not all      -> 1320 (enough leads, questions remain)
   *   all evidence       -> 1330 (case must be solved)
   * "All evidence" = every evidence chain completed AND every
   * non-container clue inspected. */
  endingFor() {
    const chainsDone = State.chainsDone.size;
    const cluesDone = State.inspectedCount();
    const cluesTotal = State.totalClues();
    if (chainsDone === CHAINS.length && cluesDone === cluesTotal) return "1330";
    if (cluesDone === 0) return "1310";
    return "1320";
  }
};
