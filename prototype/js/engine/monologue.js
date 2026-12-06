/* Monologue resolver — implements the 4-stage clue-information
 * pipeline from "PO Detective - Clue Tree.docx":
 *   First Impression -> Further Details -> Additional Details
 *   (per known clue->clue connection) -> Scent Clues
 * Only stages not yet seen are returned, so re-inspecting a clue
 * after gaining new information surfaces just the new layers. */

const Monologue = {

  /* Build the ordered list of unseen monologue blocks for a clue.
   * Returns [{stage, text}]. Marks nothing — call MarkSeen separately
   * as each block is actually displayed. */
  pendingFor(clueId) {
    const clue = State.clue(clueId);
    if (!clue) return [];
    const out = [];
    const s = State.inspected.get(clueId);

    if (clue.first && !(s && s.first)) {
      out.push({ stage: "First Impression", text: clue.first });
    }
    if (clue.further && !(s && s.further)) {
      out.push({ stage: "Further Details", text: clue.further });
    }
    // Additional Details: one block per connection whose OTHER clue
    // has already been inspected (and this connection line unseen)
    for (const conn of (clue.connections || [])) {
      if (State.isInspected(conn.other) && !(s && s.connections[conn.other])) {
        out.push({ stage: "Clue Connection", text: conn.text });
      }
    }
    // Scent Clue: last stage, only if the clue has scent text and a
    // resolvable scent variant exists and hasn't been shown
    const variant = State.scentKnownFor(clue);
    if (variant && clue.scentText[variant] && !(s && s.scent)) {
      out.push({ stage: "Scent Clue", text: clue.scentText[variant] });
    }
    return out;
  },

  /* Mark a stage as shown once its text has finished typing. */
  markShown(clueId, block) {
    if (!block) return;
    if (block.stage === "First Impression") State.markStage(clueId, 'first');
    else if (block.stage === "Further Details") State.markStage(clueId, 'further');
    else if (block.stage === "Clue Connection") {
      // find which connection this text belongs to
      const clue = State.clue(clueId);
      const conn = (clue.connections || []).find(c => c.text === block.text);
      if (conn) State.markStage(clueId, 'connection', conn.other);
    } else if (block.stage === "Scent Clue") State.markStage(clueId, 'scent');
    else if (block.stage === "Scent Acquired" || block.stage === "Cutscene" ||
             block.stage === "Room State" || block.stage === "Conclusion" ||
             block.stage === "Ending" || block.stage === "Notice") {
      // non-clue stages: nothing per-clue to mark
    }
  },

  /* Actions available on a clue (e.g. handkerchief scent sampling).
   * Returns actions not yet used. */
  pendingActions(clueId) {
    const clue = State.clue(clueId);
    if (!clue || !clue.actions) return [];
    return clue.actions.filter(a => !State.usedActions.has(clueId + ":" + a.key));
  },

  markAction(clueId, key) {
    State.usedActions.add(clueId + ":" + key);
  }
};
