/* Web Audio Noir Synth — all sound generated procedurally.
 * No audio files. Layers:
 *   - rain / room-tone drone (looping filtered noise + low sine)
 *   - paper rustle on each monologue line
 *   - synaesthetic shimmer chime on Scent-Vision toggle
 *   - dramatic noir stinger on Evidence Chain completion
 * AudioContext is created lazily on the first user gesture
 * (browser autoplay policy). */

const AudioEngine = (() => {
  let ctx = null, master = null, muted = false;
  let droneNodes = null;

  function ensure() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.9;
      master.connect(ctx.destination);
      startDrone();
      return true;
    } catch (e) { return false; }
  }

  /* ---------- helpers ---------- */
  function noiseBuffer(seconds = 2) {
    const len = ctx.sampleRate * seconds;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function env(g, t0, a, peak, d, sustain = 0) {
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + a);
    g.gain.exponentialRampToValueAtTime(Math.max(sustain, 0.0001), t0 + a + d);
  }

  /* ---------- room tone: rain + low Parisian drone ---------- */
  function startDrone() {
    if (droneNodes) return;
    const t = ctx.currentTime;

    // rain: white noise -> highpass -> gentle lowpass, slow amplitude LFO
    const rain = ctx.createBufferSource();
    rain.buffer = noiseBuffer(3); rain.loop = true;
    const rainHP = ctx.createBiquadFilter(); rainHP.type = "highpass"; rainHP.frequency.value = 900;
    const rainLP = ctx.createBiquadFilter(); rainLP.type = "lowpass"; rainLP.frequency.value = 5200;
    const rainGain = ctx.createGain(); rainGain.gain.value = 0.0;
    rainGain.gain.setTargetAtTime(0.045, t, 2.5);
    // slow swell LFO on rain
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.018;
    lfo.connect(lfoGain); lfoGain.connect(rainGain.gain);
    rain.connect(rainHP); rainHP.connect(rainLP); rainLP.connect(rainGain); rainGain.connect(master);
    rain.start(t); lfo.start(t);

    // low drone: two detuned sines ~55Hz + soft fifth
    const droneGain = ctx.createGain(); droneGain.gain.value = 0.0;
    droneGain.gain.setTargetAtTime(0.05, t, 3.0);
    droneGain.connect(master);
    droneNodes = [droneGain];
    [55, 55.7, 82.4].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
      const g = ctx.createGain(); g.gain.value = i === 2 ? 0.35 : 1.0;
      o.connect(g); g.connect(droneGain); o.start(t);
      droneNodes.push(o);
    });
    // faint room hiss
    const hiss = ctx.createBufferSource(); hiss.buffer = noiseBuffer(3); hiss.loop = true;
    const hissF = ctx.createBiquadFilter(); hissF.type = "bandpass"; hissF.frequency.value = 240; hissF.Q.value = 0.6;
    const hissG = ctx.createGain(); hissG.gain.value = 0.012;
    hiss.connect(hissF); hissF.connect(hissG); hissG.connect(master); hiss.start(t);
  }

  /* ---------- paper rustle: monologue line starts ---------- */
  function line() {
    if (!ensure()) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(0.4);
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass";
    bp.frequency.value = 2600 + Math.random() * 1200; bp.Q.value = 0.9;
    const g = ctx.createGain();
    env(g, t, 0.005, 0.05 + Math.random() * 0.02, 0.22);
    src.connect(bp); bp.connect(g); g.connect(master);
    src.start(t); src.stop(t + 0.35);
  }

  /* ---------- shimmer chime: Scent-Vision toggle ---------- */
  function scentChime(on) {
    if (!ensure()) return;
    const t = ctx.currentTime;
    const notes = on ? [523.25, 659.25, 783.99, 1046.5] : [1046.5, 783.99, 659.25, 523.25];
    notes.forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
      const o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = f * 2.001;
      const g = ctx.createGain();
      const t0 = t + i * 0.09;
      env(g, t0, 0.01, 0.06, 1.4);
      const g2 = ctx.createGain(); g2.gain.value = 0.3;
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
      o.start(t0); o2.start(t0); o.stop(t0 + 1.6); o2.stop(t0 + 1.6);
    });
  }

  /* ---------- noir stinger: evidence chain complete ---------- */
  function stinger() {
    if (!ensure()) return;
    const t = ctx.currentTime;
    // low dissonant hit: A2 + C#3 + E3 cluster, slow decay
    [110, 138.59, 164.81, 220].forEach(f => {
      const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = f;
      const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 900;
      const g = ctx.createGain();
      env(g, t, 0.02, 0.09, 2.8);
      o.connect(fl); fl.connect(g); g.connect(master);
      o.start(t); o.stop(t + 3);
    });
    // noise swell underneath
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(2.5);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(400, t);
    lp.frequency.exponentialRampToValueAtTime(2400, t + 0.4);
    lp.frequency.exponentialRampToValueAtTime(300, t + 2.2);
    const g = ctx.createGain(); env(g, t, 0.05, 0.07, 2.4);
    src.connect(lp); lp.connect(g); g.connect(master);
    src.start(t); src.stop(t + 2.6);
    // high bell partial for the "reveal" shimmer
    const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = 1760;
    const g2 = ctx.createGain(); env(g2, t + 0.15, 0.01, 0.035, 1.8);
    o.connect(g2); g2.connect(master); o.start(t + 0.15); o.stop(t + 2.2);
  }

  /* ---------- UI click blip ---------- */
  function click() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = 660;
    const g = ctx.createGain(); env(g, t, 0.004, 0.03, 0.09);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.12);
  }

  /* ---------- public ---------- */
  return {
    ensure,
    line,
    scentChime,
    stinger,
    click,
    toggleMute() {
      muted = !muted;
      if (master) master.gain.setTargetAtTime(muted ? 0 : 0.9, ctx.currentTime, 0.05);
      return muted;
    },
    get muted() { return muted; }
  };
})();
