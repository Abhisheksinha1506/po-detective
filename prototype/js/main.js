/* PO Detective prototype — main controller.
 * Rendering, input, typewriter monologue playback, scent-vision,
 * evidence chains, notebook, and endings. */

(() => {
  "use strict";

  /* ---------------- DOM ---------------- */
  const $ = s => document.querySelector(s);
  const scene = $("#scene"), hotspotsEl = $("#hotspots"), promptEl = $("#prompt");
  const monoStage = $("#mono-stage"), monoText = $("#mono-text"),
        monoCursor = $("#mono-cursor"), monoActions = $("#mono-actions"),
        monoQueue = $("#mono-queue");
  const stRoom = $("#st-room"), stScents = $("#st-scents"),
        stProgress = $("#st-progress"), stChains = $("#st-chains");
  const notebook = $("#notebook"), nbBody = $("#nb-body");
  const ending = $("#ending");

  /* ---------------- typewriter state ---------------- */
  let typeTimer = null, fullText = "", typedLen = 0, typing = false;
  let queue = [];               // pending monologue blocks {stage,text,clueId?}
  let currentBlock = null;
  let selectedId = null;        // hotspot currently targeted
  let roomHotspots = [];        // clue ids in current room (selection order)

  /* ---------------- helpers ---------------- */
  const clueById = id => State.clue(id);

  function roomClues(room) {
    return CLUES.filter(c => c.room === room && !c.auto);
  }
  function roomAuto(room) {
    return CLUES.find(c => c.room === room && c.auto);
  }

  /* ---------------- monologue playback ---------------- */
  function enqueue(blocks) { queue.push(...blocks); pumpQueue(); }

  function pumpQueue() {
    if (typing || currentBlock) return;
    if (!queue.length) { onQueueEmpty(); return; }
    currentBlock = queue.shift();
    showBlock(currentBlock);
  }

  function showBlock(block) {
    monoStage.textContent = block.stage || "";
    AudioEngine.line(); // paper rustle per monologue line
    fullText = block.text || "";
    typedLen = 0; typing = true;
    monoText.textContent = "";
    monoCursor.classList.remove("hidden");
    monoActions.innerHTML = "";
    updateQueueHint();
    typeTimer = setInterval(() => {
      typedLen += 2;
      if (typedLen >= fullText.length) { finishTyping(); }
      else monoText.textContent = fullText.slice(0, typedLen);
    }, 18);
  }

  function finishTyping() {
    clearInterval(typeTimer); typing = false;
    monoText.textContent = fullText;
    monoCursor.classList.add("hidden");
    if (currentBlock && currentBlock.clueId) Monologue.markShown(currentBlock.clueId, currentBlock);
    currentBlock = null;
    // brief beat, then next block
    setTimeout(pumpQueue, 350);
  }

  /* Space / click during typing = complete instantly */
  function advance() {
    if (typing) { finishTyping(); return true; }
    if (currentBlock) { /* between blocks */ }
    return false;
  }

  function updateQueueHint() {
    const n = queue.length + (currentBlock ? 1 : 0);
    if (n > 1) {
      monoQueue.textContent = `▸ ${n - 1} further note${n - 1 > 1 ? "s" : ""}…`;
      monoQueue.classList.remove("hidden");
    } else monoQueue.classList.add("hidden");
  }

  function onQueueEmpty() {
    updateQueueHint();
    // check evidence chains after every inspection
    const newly = Chains.checkNewlyCompleted();
    if (newly.length) {
      AudioEngine.stinger(); // noir stinger per completed chain
      enqueue(newly.map(c => ({ stage: "Evidence Conclusion — " + c.event, text: c.monologue, chain: c.event })));
      return;
    }
    // show pending actions for last inspected clue
    renderActions();
    updateStatus();
    renderNotebookIfOpen();
  }

  /* ---------------- clue inspection ---------------- */
  function inspectClue(id) {
    const clue = clueById(id);
    if (!clue) return;
    // grantsScent (Cook's Outfit): the scent is acquired BY inspecting —
    // grant it before resolving stages so this clue's own scent line
    // resolves correctly, and queue the acquisition line last.
    let scentBlock = null;
    if (clue.grantsScent && !State.scents.has(clue.grantsScent)) {
      State.acquireScent(clue.grantsScent);
      scentBlock = { stage: "Scent Acquired", text: clue.grantsMonologue };
    }
    const blocks = Monologue.pendingFor(id).map(b => ({ ...b, clueId: id }));
    State.markInspected(id);
    if (!blocks.length && !scentBlock) {
      enqueue([{ stage: "Notice", text: "Nothing new here. I've already examined this closely." }]);
      return;
    }
    if (scentBlock) blocks.push(scentBlock);
    enqueue(blocks);
  }

  /* ---------------- actions (H key) ---------------- */
  function renderActions() {
    monoActions.innerHTML = "";
    if (!selectedId) return;
    const acts = Monologue.pendingActions(selectedId);
    for (const a of acts) {
      const b = document.createElement("button");
      b.className = "mono-btn";
      b.innerHTML = `<span class="key">[${a.key.toUpperCase()}]</span>${a.label}`;
      b.onclick = () => useAction(selectedId, a);
      monoActions.appendChild(b);
    }
  }

  function useAction(clueId, action) {
    Monologue.markAction(clueId, action.key);
    if (action.gives) {
      State.acquireScent(action.gives);
      enqueue([{ stage: "Scent Acquired", text: action.monologue }]);
    }
    renderActions();
  }

  /* ---------------- hotspots / rooms ---------------- */
  function buildHotspots() {
    hotspotsEl.innerHTML = "";
    roomHotspots = roomClues(State.currentRoom).map(c => c.id);
    for (const c of roomClues(State.currentRoom)) {
      const el = document.createElement("button");
      el.className = "hotspot" + (c.kind === "container" ? " container" : "");
      el.style.left = c.hx + "%"; el.style.top = c.hy + "%";
      el.dataset.id = c.id;
      el.innerHTML = `<span class="pip"></span><span class="tag">${c.name}</span>`;
      applyScentClass(el, c);
      el.onclick = () => onHotspotClick(c.id);
      hotspotsEl.appendChild(el);
    }
    updateHotspotStates();
    selectClue(roomHotspots[0] || null, false);
  }

  function applyScentClass(el, clue) {
    el.classList.remove("scent-victim","scent-murderer","scent-both","scent-unknown","scent-dim");
    if (!clue.scent && !Object.keys(clue.scentText||{}).length) return;
    const v = State.scentKnownFor(clue);
    if (v === "victim" || v === "both") el.classList.add(v === "both" ? "scent-both" : "scent-victim");
    else if (v === "murderer") el.classList.add("scent-murderer");
    else el.classList.add("scent-unknown");
    // dim scents the player hasn't learned yet (still visible, subtler)
    if (clue.scent === "victim" && !State.scents.has("victim")) el.classList.add("scent-dim");
    if (clue.scent === "murderer" && !State.scents.has("murderer")) el.classList.add("scent-dim");
    if (clue.scent === "both" && State.scents.size < 2) el.classList.add("scent-dim");
  }

  function updateHotspotStates() {
    hotspotsEl.querySelectorAll(".hotspot").forEach(el => {
      el.classList.toggle("inspected", State.isInspected(el.dataset.id));
    });
  }

  function selectClue(id, announce = true) {
    selectedId = id;
    hotspotsEl.querySelectorAll(".hotspot").forEach(el => {
      el.style.outline = el.dataset.id === id ? "2px solid var(--amber)" : "";
    });
    const c = id && clueById(id);
    if (c && announce) {
      promptEl.textContent = `[Space] Inspect — ${c.name}`;
      promptEl.classList.remove("hidden");
    } else if (!c) promptEl.classList.add("hidden");
    renderActions();
  }

  function onHotspotClick(id) {
    if (typing) { finishTyping(); return; }
    if (selectedId === id) { inspectClue(id); return; }
    selectClue(id);
  }

  /* ---------------- rooms ---------------- */
  function goRoom(room) {
    if (!ROOMS.includes(room) || room === State.currentRoom || State.gameOver) return;
    State.currentRoom = room;
    scene.dataset.room = room;
    $("#room-title").textContent = ROOM_LABELS[room];
    stRoom.textContent = "Room: " + ROOM_LABELS[room];
    buildHotspots();
    // first visit: room-state monologue (events 1015/1020/1030)
    if (!State.visitedRooms.has(room)) {
      State.visitedRooms.add(room);
      const rs = roomAuto(room);
      if (rs) {
        State.markInspected(rs.id);
        State.markStage(rs.id, 'first');
        enqueue([{ stage: "Room State", text: rs.first, clueId: rs.id }]);
      }
    }
    updateStatus();
  }

  /* ---------------- status / notebook ---------------- */
  function updateStatus() {
    const sc = [];
    if (State.scents.has("victim")) sc.push('<span class="sv">victim</span>');
    if (State.scents.has("murderer")) sc.push('<span class="sm">murderer</span>');
    stScents.innerHTML = "Scents: " + (sc.length ? sc.join(" · ") : "none");
    stProgress.textContent = `Clues: ${State.inspectedCount()} / ${State.totalClues()}`;
    stChains.textContent = `Chains: ${State.chainsDone.size} / ${CHAINS.length}`;
  }

  function renderNotebookIfOpen() {
    if (!notebook.classList.contains("hidden")) renderNotebook();
  }

  function renderNotebook() {
    let html = '<div class="nb-grid"><div>';
    for (const room of ROOMS) {
      html += `<div class="nb-col"><h3>${ROOM_LABELS[room]}</h3>`;
      for (const c of CLUES.filter(x => x.room === room)) {
        const done = State.isInspected(c.id);
        const scentCls = c.scent === "victim" ? "scent-v" : c.scent === "murderer" ? "scent-m" : c.scent === "both" ? "scent-v" : "";
        html += `<div class="nb-clue ${done ? "done" : ""} ${scentCls}"><span class="check">${done ? "✦" : "·"}</span><span class="nm">${c.name}</span></div>`;
      }
      html += "</div>";
    }
    html += "</div><div>";
    for (const ch of CHAINS) {
      const done = State.chainsDone.has(ch.event);
      const reqs = ch.requires.map(id => {
        const c = clueById(id);
        const nm = c ? c.name : id;
        const ok = State.isInspected(id);
        return `<span class="${ok ? "ok" : "no"}">${ok ? "✓" : "·"} ${nm}</span>`;
      }).join("<br>");
      html += `<div class="chain-card ${done ? "complete" : ""}"><h4>${ch.event} — ${ch.title.split("—")[1] || ch.title}</h4>
        <div class="req">${reqs}</div>
        <div class="conclusion">${ch.monologue}</div></div>`;
    }
    html += "</div></div>";
    nbBody.innerHTML = html;
  }

  /* ---------------- scent vision ---------------- */
  function toggleScent() {
    State.scentVision = !State.scentVision;
    document.body.classList.toggle("scent", State.scentVision);
    $("#btn-scent").classList.toggle("active", State.scentVision);
    $("#btn-scent").innerHTML = `Scent-Vision: <b>${State.scentVision ? "ON" : "OFF"}</b>`;
    AudioEngine.scentChime(State.scentVision);
    if (State.scentVision) {
      enqueue([{ stage: "Scent-Vision", text: "I focus on the scents I carry. The room rearranges itself into flavours and trails." }]);
    }
  }

  /* ---------------- exit / endings ---------------- */
  function tryExit() {
    if (State.gameOver || typing) return;
    const ev = Chains.endingFor();
    const e = ENDINGS[ev];
    State.gameOver = ev;
    $("#end-stage").textContent = e.title;
    $("#end-title").textContent = ev === "1330" ? "The Case Must Be Solved" : ev === "1320" ? "Leads, But No Answers" : "A Mystery Unsolved";
    $("#end-text").textContent = e.monologue;
    // per-chain solved/missed breakdown
    const rows = CHAINS.map(ch => {
      const ok = State.chainsDone.has(ch.event);
      const label = ch.title.replace(/^Chain #\d — /, "");
      return `<div class="end-chain ${ok ? "ok" : "miss"}"><span class="mk">${ok ? "✦" : "·"}</span> ${ch.event} — ${label}</div>`;
    }).join("");
    $("#end-chains").innerHTML = `<div class="end-chains-title">Evidence Chains</div>${rows}`;
    $("#end-stats").textContent =
      `Evidence: ${State.inspectedCount()}/${State.totalClues()} clues · ${State.chainsDone.size}/5 chains · Scents held: ${State.scents.size}/2`;
    ending.classList.remove("hidden");
  }

  function restart() {
    State.reset();
    queue = []; currentBlock = null; selectedId = null;
    clearInterval(typeTimer); typing = false;
    document.body.classList.remove("scent");
    $("#btn-scent").classList.remove("active");
    $("#btn-scent").innerHTML = "Scent-Vision: <b>OFF</b>";
    ending.classList.add("hidden");
    notebook.classList.add("hidden");
    scene.dataset.room = "salon";
    State.currentRoom = "salon";
    $("#room-title").textContent = "Salon";
    stRoom.textContent = "Room: Salon";
    startGame();
  }

  /* ---------------- intro ---------------- */
  function startGame() {
    State.visitedRooms.add("salon");
    const rs = roomAuto("salon");
    if (rs) { State.markInspected(rs.id); State.markStage(rs.id, 'first'); }
    buildHotspots();
    updateStatus();
    // event 1010 intro + salon room state
    enqueue([
      ...INTRO.map(b => ({ stage: b.stage, text: b.text })),
      { stage: "Room State", text: rs.first, clueId: rs.id }
    ]);
  }

  /* ---------------- input ---------------- */
  document.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    const k = e.key;
    if (k === " " || k === "Enter") {
      e.preventDefault();
      if (typing) { finishTyping(); return; }
      if (selectedId) inspectClue(selectedId);
      return;
    }
    if (k === "Tab" || k === "ArrowRight") {
      e.preventDefault();
      if (!roomHotspots.length) return;
      const i = roomHotspots.indexOf(selectedId);
      const next = roomHotspots[(i + 1) % roomHotspots.length];
      selectClue(next);
      return;
    }
    if (k === "ArrowLeft") {
      e.preventDefault();
      if (!roomHotspots.length) return;
      const i = roomHotspots.indexOf(selectedId);
      const prev = roomHotspots[(i - 1 + roomHotspots.length) % roomHotspots.length];
      selectClue(prev);
      return;
    }
    const lk = k.toLowerCase();
    if (lk === "v") toggleScent();
    else if (lk === "n") notebook.classList.toggle("hidden"), renderNotebookIfOpen();
    else if (lk === "h" && selectedId) {
      const acts = Monologue.pendingActions(selectedId);
      if (acts[0]) useAction(selectedId, acts[0]);
    }
    else if (k === "Escape") {
      if (!notebook.classList.contains("hidden")) notebook.classList.add("hidden");
      else if (!ending.classList.contains("hidden")) { /* stay */ }
      else goRoom("entrance");
    }
  });

  /* clicking the monologue panel also completes typing */
  $("#monologue").addEventListener("click", () => { if (typing) finishTyping(); });

  /* ---------------- wire buttons ---------------- */
  function stepRoom(dir) {
    const i = ROOMS.indexOf(State.currentRoom);
    goRoom(ROOMS[(i + dir + ROOMS.length) % ROOMS.length]);
  }
  $("#nav-prev").addEventListener("click", () => stepRoom(-1));
  $("#nav-next").addEventListener("click", () => stepRoom(1));
  $("#btn-scent").addEventListener("click", toggleScent);
  $("#btn-notebook").addEventListener("click", () => {
    notebook.classList.toggle("hidden"); renderNotebookIfOpen();
  });
  $("#nb-close").addEventListener("click", () => notebook.classList.add("hidden"));
  $("#btn-exit").addEventListener("click", tryExit);
  $("#btn-mute").addEventListener("click", function () {
    const m = AudioEngine.toggleMute();
    this.textContent = m ? "🔇" : "🔊";
    this.title = m ? "Unmute audio" : "Mute audio";
  });
  // audio unlocks on first user gesture (autoplay policy)
  ["keydown", "pointerdown"].forEach(ev =>
    document.addEventListener(ev, () => AudioEngine.ensure(), { once: true }));
  // soft click on hotspot select
  hotspotsEl.addEventListener("click", () => AudioEngine.click());
  $("#end-restart").addEventListener("click", restart);
  $("#btn-restart").addEventListener("click", restart);

  /* ---------------- boot ---------------- */
  scene.dataset.room = "salon";
  startGame();
})();
