// Atmospheric Real-Audio + Web Audio Hybrid Engine for "Bỏ Phố Về Quê: Hồi Ký Ngã Rẽ".
(function (root) {
  'use strict';

  const MUTE_KEY = 'veque_story_mute_v1';
  const BGM_KEY = 'veque_story_bgm_v1';
  const ASSET_VER = '?v=20261226a';

  const AUDIO_BASE = (() => {
    if (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) {
      try {
        return new URL('../assets/audio/', document.currentScript.src).href;
      } catch (_) {}
    }
    return 'assets/audio/';
  })();

  const TRACKS = {
    bgm_theme: 'bgm_theme.mp3',
    bgm_melancholy: 'bgm_melancholy.mp3',
    amb_rain: 'amb_rain.mp3',
    amb_hearth: 'amb_hearth.mp3',
    amb_night: 'amb_night.mp3',
    sfx_page: 'sfx_page.mp3',
    sfx_heartbeat: 'sfx_heartbeat.mp3'
  };

  // Mood -> BGM track + Ambient layer + gentle mix levels
  const MOOD_PROFILES = {
    dawn_mist:    { bgm: 'bgm_theme',      bgmVol: 0.24, amb: 'amb_night',  ambVol: 0.14, scale: 'pentatonic' },
    mist:         { bgm: 'bgm_theme',      bgmVol: 0.23, amb: 'amb_night',  ambVol: 0.14, scale: 'pentatonic' },
    golden_dawn:  { bgm: 'bgm_theme',      bgmVol: 0.26, amb: null,         ambVol: 0.00, scale: 'pentatonic' },
    warm_hearth:  { bgm: 'bgm_theme',      bgmVol: 0.22, amb: 'amb_hearth', ambVol: 0.24, scale: 'pentatonic' },
    dusk:         { bgm: 'bgm_theme',      bgmVol: 0.23, amb: 'amb_night',  ambVol: 0.17, scale: 'pentatonic' },
    rain:         { bgm: 'bgm_theme',      bgmVol: 0.21, amb: 'amb_rain',   ambVol: 0.25, scale: 'melancholy' },
    night_hearth: { bgm: 'bgm_melancholy', bgmVol: 0.22, amb: 'amb_hearth', ambVol: 0.22, scale: 'melancholy' },
    night:        { bgm: 'bgm_melancholy', bgmVol: 0.23, amb: 'amb_night',  ambVol: 0.22, scale: 'melancholy' },
    frost_night:  { bgm: 'bgm_melancholy', bgmVol: 0.24, amb: 'amb_night',  ambVol: 0.19, scale: 'melancholy' },
    tense_day:    { bgm: 'bgm_melancholy', bgmVol: 0.24, amb: null,         ambVol: 0.00, scale: 'melancholy' },
    hospital:     { bgm: 'bgm_melancholy', bgmVol: 0.21, amb: null,         ambVol: 0.00, scale: 'melancholy', stinger: 'sfx_heartbeat' }
  };

  let ctx = null;
  let muted = false;
  let bgmOn = false;
  let currentMood = 'dawn_mist';
  let userInteracted = false;
  let fadeTimer = null;
  let lastFadeTick = 0;

  // Web Audio fallback timers & nodes (used when codec unsupported or file still buffering)
  let synthBgmTimer = null;
  let synthStep = 0;
  let synthAmbNode = null;
  let synthAmbKind = null;
  let noiseBuffer = null;

  const channels = {};
  const sfxPool = {};
  const blobCache = {};
  let gestureBound = false;
  let onFirstGestureRef = null;

  function resolvePlayableUrl(src) {
    if (blobCache[src]) return blobCache[src];
    const isHttp = typeof location !== 'undefined' && /^https?:$/i.test(location.protocol || '');
    if (!isHttp || typeof fetch !== 'function' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
      blobCache[src] = Promise.resolve(src);
      return blobCache[src];
    }
    blobCache[src] = fetch(src)
      .then((resp) => {
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        return resp.blob();
      })
      .then((blob) => URL.createObjectURL(blob))
      .catch(() => src);
    return blobCache[src];
  }

  try {
    muted = typeof localStorage !== 'undefined' && localStorage.getItem(MUTE_KEY) === '1';
    bgmOn = typeof localStorage !== 'undefined' && localStorage.getItem(BGM_KEY) === '1';
  } catch (_) {}

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function hasHtmlAudio() {
    return typeof Audio !== 'undefined';
  }

  function canPlayMp3() {
    if (!hasHtmlAudio()) return false;
    try {
      const probe = new Audio();
      return typeof probe.canPlayType === 'function' && probe.canPlayType('audio/mpeg') !== '';
    } catch (_) {
      return false;
    }
  }

  const mp3Supported = canPlayMp3();

  function ensureCtx() {
    if (muted || typeof window === 'undefined') return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      try { ctx = new AC(); } catch (_) { return null; }
    }
    if (ctx.state === 'suspended') {
      try {
        const res = ctx.resume();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch (_) {}
    }
    return ctx;
  }

  function getNoiseBuffer(ac) {
    if (noiseBuffer && noiseBuffer.sampleRate === ac.sampleRate) return noiseBuffer;
    const len = ac.sampleRate * 2;
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.03 * white) / 1.03;
      data[i] = last * 2.8;
    }
    noiseBuffer = buf;
    return buf;
  }

  function getChannel(key) {
    if (channels[key]) return channels[key];
    const ch = {
      key,
      src: AUDIO_BASE + (TRACKS[key] || (key + '.mp3')) + ASSET_VER,
      audio: null,
      vol: 0,
      target: 0,
      broken: !mp3Supported,
      playing: false,
      readySrc: false
    };
    channels[key] = ch;
    return ch;
  }

  function ensureAudioElement(ch) {
    if (ch.audio || ch.broken || !hasHtmlAudio()) return ch.audio;
    try {
      const el = new Audio();
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      el.muted = muted;
      el.addEventListener('error', () => {
        ch.broken = true;
        ch.playing = false;
        syncFallbackLayers();
      });
      el.addEventListener('playing', () => {
        ch.playing = true;
        try { el.volume = clamp(ch.vol, 0, 1); } catch (_) {}
        el.muted = muted;
        ensureFadeLoop();
        syncFallbackLayers();
      });
      el.addEventListener('pause', () => {
        ch.playing = false;
      });
      ch.audio = el;
      ch.readySrc = false;
      resolvePlayableUrl(ch.src).then((url) => {
        if (ch.broken || !ch.audio) return;
        el.src = url;
        ch.readySrc = true;
        el.muted = muted;
        try { el.volume = clamp(ch.vol, 0, 1); } catch (_) {}
        if (ch.target > 0 && userInteracted && !muted && bgmOn) {
          safePlay(el, () => { syncFallbackLayers(); });
          ensureFadeLoop();
        }
      });
    } catch (_) {
      ch.broken = true;
    }
    return ch.audio;
  }

  function safePlay(el, onFail) {
    if (!el || muted) return;
    try {
      const p = el.play();
      if (p && typeof p.then === 'function') {
        p.catch(() => {
          if (onFail) onFail();
        });
      }
    } catch (_) {
      if (onFail) onFail();
    }
  }

  function playSfxFile(key, volume, opts = {}) {
    if (muted || !mp3Supported || !hasHtmlAudio()) return false;
    const file = TRACKS[key];
    if (!file) return false;
    try {
      let entry = sfxPool[key];
      if (!entry) {
        entry = { idx: 0, els: [new Audio(), new Audio()], broken: false, ready: false, pending: null };
        entry.els.forEach((a) => {
          a.preload = 'auto';
          a.addEventListener('error', () => { entry.broken = true; entry.pending = null; });
        });
        sfxPool[key] = entry;
        resolvePlayableUrl(AUDIO_BASE + file + ASSET_VER).then((url) => {
          if (entry.broken) return;
          entry.els.forEach((a) => { a.src = url; });
          entry.ready = true;
          if (entry.pending) {
            const p = entry.pending;
            entry.pending = null;
            if (!muted && (!p.requireBgm || bgmOn) && (Date.now() - p.at) < 5000) {
              const el = entry.els[entry.idx % entry.els.length];
              entry.idx += 1;
              el.volume = clamp(p.volume, 0, 1);
              el.muted = muted;
              try { el.currentTime = 0; } catch (_) {}
              safePlay(el);
            }
          }
        });
      }
      if (entry.broken) return false;
      if (!entry.ready) {
        if (opts.playWhenReady) {
          entry.pending = { volume: clamp(volume, 0, 1), at: Date.now(), requireBgm: !!opts.requireBgm };
        }
        return false;
      }
      const el = entry.els[entry.idx % entry.els.length];
      entry.idx += 1;
      el.volume = clamp(volume, 0, 1);
      el.muted = muted;
      try { el.currentTime = 0; } catch (_) {}
      safePlay(el);
      return true;
    } catch (_) {
      return false;
    }
  }

  // --- Refined Web Audio synthesis (SFX + graceful fallback layers) ---

  function playWarmTone(freq, dur, opts = {}) {
    if (muted) return;
    const ac = ensureCtx();
    if (!ac) return;
    const t0 = ac.currentTime + (opts.delay || 0);
    const vol = opts.vol != null ? opts.vol : 0.04;
    const attack = opts.attack != null ? opts.attack : 0.015;
    const cutoff = opts.cutoff || 2400;
    const type = opts.type || 'triangle';

    const osc = ac.createOscillator();
    const filt = ac.createBiquadFilter();
    const g = ac.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (opts.slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.slideTo), t0 + dur);
    }

    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(cutoff, t0);
    filt.Q.setValueAtTime(0.7, t0);

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(filt);
    filt.connect(g);
    g.connect(ac.destination);

    osc.onended = () => {
      try { osc.disconnect(); } catch (_) {}
      try { filt.disconnect(); } catch (_) {}
      try { g.disconnect(); } catch (_) {}
    };

    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function sfxAdvance() {
    userInteracted = true;
    if (muted) return;
    const playedFile = playSfxFile('sfx_page', 0.20);
    // Subtle tactile warm droplet/wood tap layered lightly underneath for instant crisp response
    playWarmTone(392, 0.055, { type: 'sine', vol: playedFile ? 0.012 : 0.022, attack: 0.006, cutoff: 1400, slideTo: 466 });
  }

  function sfxChoice() {
    userInteracted = true;
    if (muted) return;
    // Warm plucked acoustic chord (C5 - E5 - G5)
    playWarmTone(523.25, 0.18, { type: 'triangle', vol: 0.032, attack: 0.01, cutoff: 1900 });
    playWarmTone(659.25, 0.22, { type: 'sine', vol: 0.028, attack: 0.012, cutoff: 2100, delay: 0.045 });
    playWarmTone(783.99, 0.26, { type: 'sine', vol: 0.020, attack: 0.015, cutoff: 2200, delay: 0.09 });
  }

  function sfxButterfly() {
    userInteracted = true;
    if (muted) return;
    // Shimmering wind-chime cascade signaling a turning point
    const notes = [587.33, 880.0, 1174.66, 1479.98];
    notes.forEach((f, idx) => {
      playWarmTone(f, 0.42 + idx * 0.08, {
        type: idx % 2 === 0 ? 'sine' : 'triangle',
        vol: 0.030 - idx * 0.004,
        attack: 0.018,
        cutoff: 3200,
        delay: idx * 0.085
      });
    });
  }

  function sfxEnding() {
    userInteracted = true;
    if (muted) return;
    // Warm, lingering final resolution chord (G3 - D4 - B4 - D5 - G5)
    const chord = [
      { f: 196.00, d: 1.05, v: 0.032, t: 0.00 },
      { f: 293.66, d: 1.05, v: 0.028, t: 0.09 },
      { f: 493.88, d: 1.15, v: 0.030, t: 0.20 },
      { f: 587.33, d: 1.25, v: 0.026, t: 0.34 },
      { f: 783.99, d: 1.40, v: 0.022, t: 0.50 }
    ];
    chord.forEach((n) => {
      playWarmTone(n.f, n.d, {
        type: 'sine',
        vol: n.v,
        attack: 0.06,
        cutoff: 1800,
        delay: n.t
      });
    });
  }

  // --- Web Audio fallback atmosphere when HTMLAudio is unavailable or buffering ---

  function startSynthBgmFallback() {
    if (synthBgmTimer || muted || !bgmOn) return;
    const pentatonic = [261.63, 329.63, 392.0, 440.0, 392.0, 293.66, 329.63, 261.63];
    const melancholy = [220.0, 261.63, 329.63, 293.66, 246.94, 220.0, 196.0, 220.0];
    synthBgmTimer = setInterval(() => {
      if (!bgmOn || muted) return;
      const prof = MOOD_PROFILES[currentMood] || MOOD_PROFILES.dawn_mist;
      const bgmCh = getChannel(prof.bgm);
      // Mute synth notes automatically once real audio file is actively playing
      if (bgmCh.playing && bgmCh.vol > 0.05) return;
      const notes = prof.scale === 'melancholy' ? melancholy : pentatonic;
      const f = notes[synthStep % notes.length];
      synthStep += 1;
      playWarmTone(f, 1.45, { type: 'sine', vol: 0.018, attack: 0.14, cutoff: 1050 });
    }, 1350);
  }

  function stopSynthBgmFallback() {
    if (synthBgmTimer) {
      clearInterval(synthBgmTimer);
      synthBgmTimer = null;
    }
  }

  function stopSynthAmbientFallback() {
    if (!synthAmbNode) return;
    const node = synthAmbNode;
    synthAmbNode = null;
    synthAmbKind = null;
    try {
      node.gain.gain.setTargetAtTime(0.0001, node.ac.currentTime, 0.12);
      setTimeout(() => {
        try { node.src.stop(); } catch (_) {}
        try { node.src.disconnect(); } catch (_) {}
        try { node.gain.disconnect(); } catch (_) {}
      }, 450);
    } catch (_) {}
  }

  function startSynthAmbientFallback(kind) {
    if (!kind || muted || !bgmOn) {
      stopSynthAmbientFallback();
      return;
    }
    if (synthAmbNode && synthAmbKind === kind) return;
    stopSynthAmbientFallback();
    const ac = ensureCtx();
    if (!ac) return;
    try {
      const src = ac.createBufferSource();
      src.buffer = getNoiseBuffer(ac);
      src.loop = true;

      const filt = ac.createBiquadFilter();
      const gain = ac.createGain();
      if (kind === 'amb_rain') {
        filt.type = 'bandpass';
        filt.frequency.value = 1050;
        filt.Q.value = 0.45;
      } else if (kind === 'amb_hearth') {
        filt.type = 'lowpass';
        filt.frequency.value = 380;
        filt.Q.value = 0.6;
      } else {
        filt.type = 'bandpass';
        filt.frequency.value = 620;
        filt.Q.value = 0.8;
      }

      const t0 = ac.currentTime;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(kind === 'amb_rain' ? 0.020 : 0.014, t0 + 0.8);

      src.connect(filt);
      filt.connect(gain);
      gain.connect(ac.destination);
      src.start(t0);
      synthAmbNode = { ac, src, gain };
      synthAmbKind = kind;
    } catch (_) {}
  }

  function syncFallbackLayers() {
    if (muted || !bgmOn || !userInteracted) {
      stopSynthBgmFallback();
      stopSynthAmbientFallback();
      return;
    }
    const prof = MOOD_PROFILES[currentMood] || MOOD_PROFILES.dawn_mist;
    const bgmCh = getChannel(prof.bgm);
    if (bgmCh.broken || !bgmCh.playing) startSynthBgmFallback();
    else stopSynthBgmFallback();

    if (prof.amb) {
      const ambCh = getChannel(prof.amb);
      if (ambCh.broken || !ambCh.playing) startSynthAmbientFallback(prof.amb);
      else stopSynthAmbientFallback();
    } else {
      stopSynthAmbientFallback();
    }
  }

  // --- Smooth Volume Crossfade Scheduler ---

  function ensureFadeLoop() {
    if (!hasHtmlAudio()) {
      Object.keys(channels).forEach((k) => { channels[k].vol = channels[k].target; });
      return;
    }
    if (fadeTimer) return;
    lastFadeTick = Date.now();
    fadeTimer = setInterval(() => {
      const now = Date.now();
      const dt = Math.min(0.15, Math.max(0.01, (now - lastFadeTick) / 1000));
      lastFadeTick = now;

      let activeCount = 0;
      Object.keys(channels).forEach((k) => {
        const ch = channels[k];
        // Do not advance fade-in while the track is still fetching / not yet playing.
        if (ch.target > 0 && !ch.broken && (!ch.readySrc || !ch.playing)) {
          if (ch.audio) ch.audio.muted = muted;
          if (!ch.audio && userInteracted && !muted && bgmOn) activeCount += 1;
          else if (ch.readySrc && !ch.playing && userInteracted && !muted && bgmOn) activeCount += 1;
          return;
        }
        const diff = ch.target - ch.vol;
        if (Math.abs(diff) <= 0.004) {
          ch.vol = ch.target;
        } else {
          // ~0.95s smooth fade in, ~0.75s smooth fade out
          const rate = diff > 0 ? 0.28 : 0.36;
          const step = rate * dt;
          ch.vol = Math.abs(diff) <= step ? ch.target : ch.vol + Math.sign(diff) * step;
          activeCount += 1;
        }
        if (ch.audio) {
          ch.audio.muted = muted;
          try { ch.audio.volume = clamp(ch.vol, 0, 1); } catch (_) {}
          if (ch.vol <= 0.001 && ch.target === 0 && !ch.audio.paused) {
            try { ch.audio.pause(); } catch (_) {}
            ch.playing = false;
          }
        }
      });

      if (activeCount === 0) {
        clearInterval(fadeTimer);
        fadeTimer = null;
        syncFallbackLayers();
      }
    }, 40);
    if (fadeTimer && typeof fadeTimer.unref === 'function') fadeTimer.unref();
  }

  function applyMixTargets() {
    const prof = MOOD_PROFILES[currentMood] || MOOD_PROFILES.dawn_mist;
    const shouldPlay = bgmOn && !muted;

    Object.keys(TRACKS).forEach((k) => {
      if (!k.startsWith('bgm_') && !k.startsWith('amb_')) return;
      const ch = getChannel(k);
      let target = 0;
      if (shouldPlay) {
        if (k === prof.bgm) target = prof.bgmVol;
        else if (k === prof.amb) target = prof.ambVol;
      }
      ch.target = target;

      if (target > 0 && userInteracted && !ch.broken) {
        const el = ensureAudioElement(ch);
        if (el && ch.readySrc && el.paused) {
          safePlay(el, () => { syncFallbackLayers(); });
        }
      }
    });

    ensureFadeLoop();
    syncFallbackLayers();
  }

  function startBgmLoop() {
    if (muted || !bgmOn) return;
    if (userInteracted) ensureCtx();
    applyMixTargets();
  }

  function stopBgmLoop() {
    Object.keys(channels).forEach((k) => {
      channels[k].target = 0;
    });
    stopSynthBgmFallback();
    stopSynthAmbientFallback();
    ensureFadeLoop();
  }

  function setSceneMood(mood) {
    const normalized = MOOD_PROFILES[mood] ? mood : 'dawn_mist';
    const changed = normalized !== currentMood;
    currentMood = normalized;

    const prof = MOOD_PROFILES[currentMood];
    if (changed && prof && prof.stinger && bgmOn && !muted && userInteracted) {
      playSfxFile(prof.stinger, 0.16, { playWhenReady: true, requireBgm: true });
    }

    if (bgmOn && !muted) {
      applyMixTargets();
    }
    return currentMood;
  }

  function toggleMute() {
    userInteracted = true;
    muted = !muted;
    try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (_) {}
    Object.keys(channels).forEach((k) => {
      const ch = channels[k];
      if (ch.audio) ch.audio.muted = muted;
    });
    if (muted) {
      stopBgmLoop();
    } else if (bgmOn) {
      startBgmLoop();
    }
    return muted;
  }

  function toggleBgm() {
    userInteracted = true;
    bgmOn = !bgmOn;
    try { localStorage.setItem(BGM_KEY, bgmOn ? '1' : '0'); } catch (_) {}
    if (bgmOn && !muted) {
      ensureCtx();
      startBgmLoop();
    } else {
      stopBgmLoop();
    }
    return bgmOn;
  }

  // --- Browser lifecycle: unlock audio on first gesture & auto-sync visual scene mood ---

  function extractMoodFromStage() {
    if (typeof document === 'undefined') return null;
    const overlay = document.querySelector('#vn-bg-layer .vn-mood-overlay');
    if (!overlay || !overlay.classList) return null;
    for (let i = 0; i < overlay.classList.length; i++) {
      const cls = overlay.classList[i];
      if (cls.startsWith('mood-')) return cls.slice(5);
    }
    return null;
  }

  function removeGestureListeners() {
    if (!gestureBound || typeof document === 'undefined' || !onFirstGestureRef) return;
    ['pointerdown', 'keydown', 'click'].forEach((evt) => {
      document.removeEventListener(evt, onFirstGestureRef, true);
    });
    gestureBound = false;
    onFirstGestureRef = null;
  }

  function initBrowserHooks() {
    if (typeof document === 'undefined') return;

    onFirstGestureRef = (e) => {
      if (userInteracted) {
        removeGestureListeners();
        return;
      }
      if (e && e.target && e.target.closest && e.target.closest('#btn-bgm, #btn-mute')) return;
      userInteracted = true;
      removeGestureListeners();
      if (bgmOn && !muted) startBgmLoop();
    };
    ['pointerdown', 'keydown', 'click'].forEach((evt) => {
      document.addEventListener(evt, onFirstGestureRef, { passive: true, capture: true });
    });
    gestureBound = true;

    const syncInitialMood = () => {
      const initial = extractMoodFromStage();
      if (initial) setSceneMood(initial);
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', syncInitialMood, { once: true });
    } else {
      syncInitialMood();
    }
  }

  function dispose() {
    stopBgmLoop();
    removeGestureListeners();
    if (fadeTimer) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
    if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      Object.keys(blobCache).forEach((k) => {
        const p = blobCache[k];
        if (p && typeof p.then === 'function') {
          p.then((u) => {
            if (typeof u === 'string' && u.startsWith('blob:')) {
              try { URL.revokeObjectURL(u); } catch (_) {}
            }
          });
        }
        delete blobCache[k];
      });
    }
  }

  initBrowserHooks();

  root.VnAudio = {
    isMuted: () => muted,
    isBgmOn: () => bgmOn,
    getSceneMood: () => currentMood,
    setSceneMood,
    toggleMute,
    toggleBgm,
    sfxAdvance,
    sfxChoice,
    sfxButterfly,
    sfxEnding,
    stopBgmLoop,
    dispose
  };
})(typeof window !== 'undefined' ? window : globalThis);
