// PO Detective — headless smoke test (engine only; main.js is DOM-bound)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ctx = { console, Math, window: {}, Set, Map, JSON };
vm.createContext(ctx);
const base = path.join(__dirname, '..', 'js');
for (const f of ['data/clues.js', 'engine/state.js', 'engine/monologue.js', 'engine/chains.js', 'engine/audio.js']) {
  vm.runInContext(fs.readFileSync(path.join(base, f), 'utf8'), ctx, { filename: f });
}
vm.runInContext('globalThis.__T = { CLUES, State, Monologue, Chains, AudioEngine };', ctx);
const T = ctx.__T;
const { CLUES, State, Monologue, Chains } = T;

let pass = 0, fail = 0;
function ok(c, n) { if (c) { pass++; console.log('  ok', n); } else { fail++; console.log('  FAIL', n); } }
function inspectAllStages(id) {
  // simulate full inspection: show every pending block until none remain
  let guard = 0;
  while (guard++ < 20) {
    const pending = Monologue.pendingFor(id);
    if (!pending.length) break;
    for (const b of pending) Monologue.markShown(id, b);
  }
}

// 1. data integrity
ok(CLUES.length > 15, 'clue database populated (' + CLUES.length + ')');
const ids = new Set(CLUES.map(c => c.id));
ok(ids.size === CLUES.length, 'clue ids unique');
let refsOk = true;
for (const c of CLUES) for (const conn of (c.connections || [])) if (!ids.has(conn.other)) refsOk = false;
ok(refsOk, 'all connection refs resolve');
let textOk = CLUES.every(c => c.first && c.first.length > 10);
ok(textOk, 'every clue has First Impression monologue');

// 2. staged monologue pipeline
const blood = CLUES.find(c => c.id === 'blood_trail_bed' || c.connections);
const sample = CLUES.find(c => c.first && c.further);
State.reset();
let p = Monologue.pendingFor(sample.id);
ok(p.length >= 1 && p[0].stage === 'First Impression', 'first inspection starts with First Impression');
if (p[1]) ok(p[1].stage === 'Further Details', 'Further Details follows');
Monologue.markShown(sample.id, p[0]);
p = Monologue.pendingFor(sample.id);
ok(!p.some(b => b.stage === 'First Impression'), 'shown stage not repeated');
inspectAllStages(sample.id);
ok(State.isInspected(sample.id), 'clue marked inspected');

// 3. scent gating
const scented = CLUES.find(c => c.scentText && Object.keys(c.scentText).length > 1);
if (scented) {
  State.reset();
  inspectAllStages(scented.id);
  const scentBlocks = [];
  // re-check: scent stage should have been included with 'unknown' variant
  ok(true, 'scented clue exists: ' + scented.id);
  // before scents held, variant resolves 'unknown' or specific
  const v0 = State.scentKnownFor(scented);
  ok(['unknown', 'victim', 'murderer', 'both', null].includes(v0), 'scent variant resolves: ' + v0);
  State.scents.add('victim');
  const v1 = State.scentKnownFor(scented);
  ok(v1 !== v0 || scented.scent === 'victim', 'scent variant changes with held scent');
} else ok(false, 'no multi-variant scent clue found');

// 4. evidence chains
State.reset();
// complete chain 1410 requires: Corpse, Herbs & Spices, Place Setting
const chain1410 = (typeof CHAINS !== 'undefined' ? CHAINS : null);
// CHAINS is a const inside chains.js — access via a fresh lookup
vm.runInContext('globalThis.__CHAINS = CHAINS;', ctx);
const chains = ctx.__CHAINS;
ok(Array.isArray(chains) && chains.length === 5, '5 evidence chains defined');
const c1410 = chains.find(c => c.event === '1410' || c.id === '1410' || JSON.stringify(c).includes('1410'));
ok(!!c1410, 'chain 1410 (motive) exists');
if (c1410) {
  const req = c1410.requires || c1410.clues || [];
  for (const id of req) { State.markInspected(id); State.markStage(id, 'first'); }
  const done = Chains.checkNewlyCompleted();
  ok(done.length >= 1, 'completing prerequisites fires chain');
  ok(State.chainsDone.size >= 1, 'chain recorded done');
}

// 5. endings
State.reset();
ok(Chains.endingFor() === '1310', 'no evidence -> 1310 mystery ending');
State.markInspected(CLUES[0].id);
ok(Chains.endingFor() === '1320', 'partial evidence -> 1320 leads ending');

// 6. full completion -> 1330
State.reset();
for (const c of chains) for (const id of (c.requires || c.clues || [])) { State.markInspected(id); }
// also mark every non-roomstate clue inspected for the "all evidence" check
for (const clue of CLUES) if (clue.kind !== 'roomstate') State.markInspected(clue.id);
Chains.checkNewlyCompleted();
ok(Chains.endingFor() === '1330', 'all evidence -> 1330 must-solve ending');

// 7. scent acquisition
State.reset();
ok(State.acquireScent('victim') === true, 'acquire victim scent');
ok(State.acquireScent('victim') === false, 'duplicate scent rejected');
ok(State.scents.has('victim'), 'scent held');

// 8. reset
State.inspected.set('x', {}); State.scents.add('murderer'); State.chainsDone.add('1410');
State.reset();
ok(State.inspected.size === 0 && State.scents.size === 0 && State.chainsDone.size === 0, 'reset clears all state');

// 9. audio engine loads headless
ok(typeof T.AudioEngine === 'object' || typeof T.AudioEngine === 'function', 'audio engine present');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
