/* Game state for the PO Detective prototype.
 * Tracks inspected clues, monologue stages seen, held scents,
 * completed evidence chains, and room visits. */

const State = {
  currentRoom: "salon",
  visitedRooms: new Set(),
  inspected: new Map(),   // clueId -> { first:bool, further:bool, connections:{otherId:bool}, scent:bool, actions:Set }
  scents: new Set(),      // 'victim' | 'murderer'
  usedActions: new Set(), // 'clueId:actionKey' — scent samples etc.
  chainsDone: new Set(),  // chain event ids '1410'...
  pendingMonologues: [],  // queue of {stage, text}
  gameOver: null,         // ending event id when exited
  scentVision: false,

  clue(id) { return CLUES.find(c => c.id === id); },

  isInspected(id) { return this.inspected.has(id); },

  markInspected(id) {
    if (!this.inspected.has(id)) this.inspected.set(id, { first:false, further:false, connections:{}, scent:false, actions:new Set() });
    return this.inspected.get(id);
  },

  hasStage(id, stage, otherId) {
    const s = this.inspected.get(id);
    if (!s) return false;
    if (stage === 'first') return s.first;
    if (stage === 'further') return s.further;
    if (stage === 'connection') return !!s.connections[otherId];
    if (stage === 'scent') return s.scent;
    return false;
  },

  markStage(id, stage, otherId) {
    const s = this.markInspected(id);
    if (stage === 'first') s.first = true;
    else if (stage === 'further') s.further = true;
    else if (stage === 'connection') s.connections[otherId] = true;
    else if (stage === 'scent') s.scent = true;
  },

  scentKnownFor(clue) {
    // returns 'both'|'victim'|'murderer'|'unknown' for a clue's scentText
    if (!clue.scentText || !Object.keys(clue.scentText).length) return null;
    const hasV = this.scents.has('victim'), hasM = this.scents.has('murderer');
    if (hasV && hasM && clue.scentText.both) return 'both';
    if (clue.scent === 'both') {
      if (hasV && hasM) return 'both';
      if (hasV) return 'victim';
      if (hasM) return 'murderer';
      return 'unknown';
    }
    if (clue.scent === 'victim') return hasV ? 'victim' : 'unknown';
    if (clue.scent === 'murderer') return hasM ? 'murderer' : 'unknown';
    return 'unknown';
  },

  acquireScent(which) {
    if (this.scents.has(which)) return false;
    this.scents.add(which);
    return true;
  },

  inspectedCount() {
    return [...this.inspected.keys()].filter(id => {
      const c = this.clue(id); return c && c.kind !== 'roomstate';
    }).length;
  },

  totalClues() {
    return CLUES.filter(c => c.kind !== 'roomstate').length;
  },

  reset() {
    this.currentRoom = "salon";
    this.visitedRooms = new Set();
    this.inspected = new Map();
    this.scents = new Set();
    this.usedActions = new Set();
    this.chainsDone = new Set();
    this.pendingMonologues = [];
    this.gameOver = null;
    this.scentVision = false;
  }
};
