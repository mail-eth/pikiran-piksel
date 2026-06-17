// ============================================================
// === PROCEDURAL AMBIENT AUDIO ENGINE (Web Audio API) =========
// ============================================================
// Generates a warm, slowly-modulating drone. No external files,
// no copyright, works offline. Three sine waves tuned to
// calming harmonic intervals, low-pass filtered, with a slow
// breathing-rate LFO modulating amplitude.

const AudioEngine = (() => {
  let ctx = null;
  let masterGain = null;
  let oscillators = [];
  let lfos = [];
  let filter = null;
  let bellNodes = [];
  let musicOn = false;
  let targetVolume = 0.55; // 0..1

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function buildDrone() {
    if (oscillators.length) return; // already built
    const c = ensureContext();
    if (!c) return;

    // === Master gain (for fades & global volume) ===
    masterGain = c.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(c.destination);

    // === Low-pass filter (warm, mellow) ===
    filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    filter.Q.value = 0.7;
    filter.connect(masterGain);

    // === Three sine-wave voices at calming intervals ===
    // A2 (~110) + E3 (~164.8) + A3 (~220) — warm A minor-ish drone
    const voices = [
      { freq: 110.0, type: 'sine', gain: 0.32 },
      { freq: 164.8, type: 'sine', gain: 0.20 },
      { freq: 220.0, type: 'sine', gain: 0.16 },
      { freq: 329.6, type: 'sine', gain: 0.10 }, // high shimmer
    ];

    voices.forEach((v) => {
      const osc = c.createOscillator();
      osc.type = v.type;
      osc.frequency.value = v.freq;

      const g = c.createGain();
      g.gain.value = v.gain;

      // Slow LFO modulates each voice's amplitude at breathing rate (~0.1Hz)
      const lfo = c.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.08 + Math.random() * 0.05;
      const lfoGain = c.createGain();
      lfoGain.gain.value = v.gain * 0.4; // 40% depth
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);

      // Subtle pitch wobble for organic feel
      const detune = c.createOscillator();
      detune.type = 'sine';
      detune.frequency.value = 0.15 + Math.random() * 0.1;
      const detuneGain = c.createGain();
      detuneGain.gain.value = 1.5; // ±1.5 cents
      detune.connect(detuneGain);
      detuneGain.connect(osc.detune);

      osc.connect(g);
      g.connect(filter);
      osc.start();
      lfo.start();
      detune.start();
      oscillators.push(osc);
      lfos.push(lfo, detune);
    });
  }

  // Soft "singing bowl" chime — short, harmonic-rich, decays naturally
  function playBell(freq = 432) {
    const c = ensureContext();
    if (!c || !masterGain) return;
    const now = c.currentTime;
    // Bell = sum of harmonics with fast decay on the high ones
    const harmonics = [1, 2, 3, 4.2, 5.4];
    const amps = [1.0, 0.5, 0.3, 0.18, 0.1];
    harmonics.forEach((h, i) => {
      const osc = c.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq * h;
      const g = c.createGain();
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.18 * amps[i] * targetVolume, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + 4.6);
      bellNodes.push(osc);
    });
  }

  function fadeTo(targetGain, durationSec = 2.0) {
    if (!masterGain || !ctx) return;
    const now = ctx.currentTime;
    const current = masterGain.gain.value;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(current, now);
    masterGain.gain.linearRampToValueAtTime(targetGain, now + durationSec);
  }

  function setMusicOn(on) {
    musicOn = on;
    if (on) {
      buildDrone();
      const c = ensureContext();
      if (!c) return false;
      // Fade in to target volume
      fadeTo(targetVolume, 2.5);
      return true;
    } else {
      // Fade out
      if (masterGain) fadeTo(0, 1.2);
      return true;
    }
  }

  function setVolume(v) {
    targetVolume = Math.max(0, Math.min(1, v));
    if (musicOn && masterGain) {
      // Smoothly adjust to new target
      const now = ctx.currentTime;
      const current = masterGain.gain.value;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(current, now);
      masterGain.gain.linearRampToValueAtTime(targetVolume, now + 0.3);
    }
  }

  function isOn() {
    return musicOn;
  }

  return { setMusicOn, setVolume, playBell, isOn };
})();
