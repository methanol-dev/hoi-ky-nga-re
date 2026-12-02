// Pure, deterministic Visual Novel & Choice-Driven Narrative Engine for "Hồi Ký Ngã Rẽ".
(function (root) {
  'use strict';

  const D = root.StoryData;
  if (!D) throw new Error('StoryData must load before VnEngine');

  const SAVE_KEY = 'veque_story_save_v1';
  const META_KEY = 'veque_story_meta_v1';
  const SAVE_VERSION = 1;
  const LOG_CAP = 220;

  const isPlainObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const isUnsafeKey = (k) => k === '__proto__' || k === 'constructor' || k === 'prototype';
  const hasOwn = (obj, k) => Object.prototype.hasOwnProperty.call(obj, k);
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

  const condCache = new Map();
  const statKeys = Object.keys(D.initialState.stats);
  const flagKeys = Object.keys(D.initialState.flags);

  function cloneInitialStats() {
    const out = {};
    statKeys.forEach((k) => { out[k] = D.initialState.stats[k]; });
    return out;
  }

  function cloneInitialFlags() {
    const out = {};
    flagKeys.forEach((k) => { out[k] = false; });
    return out;
  }

  function evalCondition(expr, st) {
    if (!expr) return true;
    let fn = condCache.get(expr);
    if (!fn) {
      const body = 'const {' + statKeys.join(',') + '} = stats;\n' +
        'const {' + flagKeys.join(',') + '} = flags;\n' +
        'return Boolean(' + expr + ');';
      fn = new Function('stats', 'flags', 'hasChoice', body);
      condCache.set(expr, fn);
    }
    const historySet = new Set(Array.isArray(st.choiceHistory) ? st.choiceHistory : []);
    return fn(st.stats, st.flags, (cid) => historySet.has(cid));
  }

  function defaultMeta() {
    return {
      version: 1,
      unlockedEndings: {},
      discoveredNodes: {},
      seenBeats: {},
      slots: { slot1: null, slot2: null, slot3: null }
    };
  }

  let state = createNewState();
  let meta = defaultMeta();

  function createNewState() {
    return {
      version: SAVE_VERSION,
      nodeId: 'ch1_01_night_bus_arrival',
      phase: 'beats', // 'beats' | 'reaction' | 'ending'
      beatIdx: 0,
      endingId: null,
      stats: cloneInitialStats(),
      flags: cloneInitialFlags(),
      choiceHistory: [],
      visitedNodes: ['ch1_01_night_bus_arrival'],
      butterflyLog: [],
      activeChoiceId: null,
      pendingNext: null,
      log: [],
      lastStatDeltas: null
    };
  }

  function markNodeDiscovered(nid) {
    if (nid && D.nodes[nid]) meta.discoveredNodes[nid] = true;
  }

  function currentBeatKey() {
    if (state.phase === 'beats') return state.nodeId + ':b:' + state.beatIdx;
    if (state.phase === 'reaction') return state.nodeId + ':r:' + state.activeChoiceId + ':' + state.beatIdx;
    if (state.phase === 'ending') return state.endingId + ':e:' + state.beatIdx;
    return null;
  }

  function markBeatSeen() {
    const k = currentBeatKey();
    if (k) meta.seenBeats[k] = true;
  }

  function getActiveBeats(st = state) {
    if (st.phase === 'ending' && st.endingId && D.endings[st.endingId]) {
      return D.endings[st.endingId].beats.filter((b) => evalCondition(b.condition, st));
    }
    if (st.phase === 'reaction' && st.activeChoiceId) {
      const nd = D.nodes[st.nodeId];
      const ch = nd && nd.choices.find((c) => c.id === st.activeChoiceId);
      if (ch && Array.isArray(ch.reactions)) {
        return ch.reactions.filter((r) => evalCondition(r.condition, st));
      }
      return [];
    }
    const nd = D.nodes[st.nodeId];
    if (!nd || !Array.isArray(nd.beats)) return [];
    const list = nd.beats.filter((b) => evalCondition(b.condition, st));
    return list.length ? list : [{ type: 'narration', text: nd.location || nd.title, condition: null }];
  }

  function getCurrentBeat(st = state) {
    const beats = getActiveBeats(st);
    const idx = clamp(st.beatIdx, 0, Math.max(0, beats.length - 1));
    return {
      beat: beats[idx] || null,
      idx,
      total: beats.length,
      isLast: idx >= beats.length - 1
    };
  }

  function getAvailableChoices(st = state) {
    if (st.phase !== 'beats') return [];
    const nd = D.nodes[st.nodeId];
    if (!nd || !Array.isArray(nd.choices)) return [];
    return nd.choices.filter((c) => evalCondition(c.condition, st));
  }

  function evaluateEnding(st = state) {
    const router = D.nodes.ch5_06_ending_router;
    if (!router || !Array.isArray(router.endingRoutes)) return 'end_05';
    for (let i = 0; i < router.endingRoutes.length; i++) {
      const r = router.endingRoutes[i];
      if (evalCondition(r.condition, st)) return r.endingId;
    }
    return 'end_05';
  }

  function pushLog(entry) {
    state.log.push(entry);
    if (state.log.length > LOG_CAP) {
      state.log = state.log.slice(-LOG_CAP);
    }
  }

  function recordCurrentBeatToLog() {
    const cur = getCurrentBeat();
    if (!cur.beat) return;
    const b = cur.beat;
    const prefix = b.speaker && D.characters[b.speaker]
      ? D.characters[b.speaker].name
      : b.type === 'inner_voice'
        ? ('Nội tâm · ' + (b.voice || ''))
        : 'Dẫn truyện';
    const last = state.log[state.log.length - 1];
    if (last && last.key === currentBeatKey()) return;
    pushLog({
      key: currentBeatKey(),
      act: D.nodes[state.nodeId] ? D.nodes[state.nodeId].act : 5,
      who: prefix,
      type: b.type,
      text: b.text
    });
  }

  function enterNode(nextNodeId) {
    if (nextNodeId === 'ch5_06_ending_router') {
      markNodeDiscovered('ch5_06_ending_router');
      if (!state.visitedNodes.includes('ch5_06_ending_router')) {
        state.visitedNodes.push('ch5_06_ending_router');
      }
      const eid = evaluateEnding(state);
      state.nodeId = 'ch5_06_ending_router';
      state.endingId = eid;
      state.phase = 'ending';
      state.beatIdx = 0;
      state.activeChoiceId = null;
      state.pendingNext = null;
      if (!meta.unlockedEndings[eid]) {
        meta.unlockedEndings[eid] = Date.now();
      }
      saveMetaToStorage();
      recordCurrentBeatToLog();
      return { ok: true, ended: true, endingId: eid };
    }

    if (!D.nodes[nextNodeId]) return { ok: false, reason: 'Node không tồn tại: ' + nextNodeId };
    state.nodeId = nextNodeId;
    state.phase = 'beats';
    state.beatIdx = 0;
    state.activeChoiceId = null;
    state.pendingNext = null;
    if (!state.visitedNodes.includes(nextNodeId)) state.visitedNodes.push(nextNodeId);
    markNodeDiscovered(nextNodeId);
    saveMetaToStorage();
    recordCurrentBeatToLog();
    return { ok: true, nodeId: nextNodeId };
  }

  function advanceBeat() {
    if (!D) return { ok: false };
    markBeatSeen();
    const cur = getCurrentBeat();
    if (!cur.isLast) {
      state.beatIdx += 1;
      recordCurrentBeatToLog();
      saveToStorage();
      saveMetaToStorage();
      return { ok: true, state, beat: getCurrentBeat() };
    }

    // Finished reaction beats -> move to pending next node
    if (state.phase === 'reaction' && state.pendingNext) {
      const nxt = state.pendingNext;
      const res = enterNode(nxt);
      saveToStorage();
      return res;
    }

    // Finished node beats -> either wait for user choice or stay at choices
    return { ok: true, awaitingChoice: state.phase === 'beats', isEndOfEpilogue: state.phase === 'ending' };
  }

  function choose(choiceId) {
    if (state.phase !== 'beats') return { ok: false, reason: 'Chưa tới thời điểm chọn.' };
    const avail = getAvailableChoices();
    const ch = avail.find((c) => c.id === choiceId);
    if (!ch) return { ok: false, reason: 'Lựa chọn không khả dụng.' };

    markBeatSeen();
    state.choiceHistory.push(ch.id);

    const deltas = {};
    if (isPlainObj(ch.statsDelta)) {
      statKeys.forEach((k) => {
        const dv = ch.statsDelta[k];
        if (typeof dv === 'number' && Number.isFinite(dv) && dv !== 0) {
          const prev = state.stats[k];
          state.stats[k] = clamp(prev + dv, 0, 100);
          deltas[k] = state.stats[k] - prev;
        }
      });
    }
    state.lastStatDeltas = Object.keys(deltas).length ? deltas : null;

    const triggeredFlags = [];
    if (isPlainObj(ch.setFlags)) {
      flagKeys.forEach((k) => {
        if (hasOwn(ch.setFlags, k) && typeof ch.setFlags[k] === 'boolean') {
          if (state.flags[k] !== ch.setFlags[k]) {
            state.flags[k] = ch.setFlags[k];
            if (ch.setFlags[k] && D.flagsMeta[k]) {
              triggeredFlags.push(k);
              state.butterflyLog.push({
                nodeId: state.nodeId,
                choiceId: ch.id,
                flag: k,
                label: D.flagsMeta[k]
              });
            }
          }
        }
      });
    }

    pushLog({
      key: state.nodeId + ':choice:' + ch.id,
      act: D.nodes[state.nodeId] ? D.nodes[state.nodeId].act : 1,
      who: 'Quyết định',
      type: 'choice',
      text: ch.label
    });

    state.activeChoiceId = ch.id;
    state.pendingNext = ch.next;
    state.phase = 'reaction';
    const reactions = getActiveBeats(state);
    if (reactions.length > 0) {
      state.beatIdx = 0;
      recordCurrentBeatToLog();
      saveToStorage();
      saveMetaToStorage();
      return {
        ok: true,
        phase: 'reaction',
        deltas,
        triggeredFlags
      };
    }

    const res = enterNode(ch.next);
    saveToStorage();
    return Object.assign({}, res, { deltas, triggeredFlags });
  }

  function isCurrentBeatSeen() {
    const k = currentBeatKey();
    return !!(k && meta.seenBeats[k]);
  }

  function skipRead(maxSteps = 40) {
    let stepped = 0;
    while (stepped < maxSteps && state.phase !== 'ending') {
      const cur = getCurrentBeat();
      if (!isCurrentBeatSeen()) break;
      if (state.phase === 'beats' && cur.isLast) break; // Always stop cleanly for player decision
      advanceBeat();
      stepped += 1;
    }
    return { ok: true, stepped };
  }

  function validateSnapshot(raw) {
    if (raw === null || raw === undefined) return { ok: false };
    let parsed = raw;
    if (typeof raw === 'string') {
      try { parsed = JSON.parse(raw); } catch (_) { return { ok: false }; }
    }
    if (!isPlainObj(parsed) || !D.nodes[parsed.nodeId]) return { ok: false };
    const clean = createNewState();
    clean.nodeId = parsed.nodeId;
    clean.phase = (parsed.phase === 'beats' || parsed.phase === 'reaction' || parsed.phase === 'ending')
      ? parsed.phase
      : 'beats';
    clean.endingId = parsed.endingId && D.endings[parsed.endingId] ? parsed.endingId : null;
    if (clean.phase === 'ending' && !clean.endingId) clean.phase = 'beats';
    if (clean.phase === 'reaction' && (!parsed.activeChoiceId || !parsed.pendingNext)) clean.phase = 'beats';
    clean.activeChoiceId = typeof parsed.activeChoiceId === 'string' ? parsed.activeChoiceId : null;
    clean.pendingNext = typeof parsed.pendingNext === 'string' && D.nodes[parsed.pendingNext] ? parsed.pendingNext : null;
    if (clean.phase === 'reaction' && !clean.pendingNext) clean.phase = 'beats';

    if (isPlainObj(parsed.stats)) {
      statKeys.forEach((k) => {
        if (!isUnsafeKey(k) && typeof parsed.stats[k] === 'number' && Number.isFinite(parsed.stats[k])) {
          clean.stats[k] = clamp(Math.round(parsed.stats[k]), 0, 100);
        }
      });
    }
    if (isPlainObj(parsed.flags)) {
      flagKeys.forEach((k) => {
        if (!isUnsafeKey(k) && typeof parsed.flags[k] === 'boolean') {
          clean.flags[k] = parsed.flags[k];
        }
      });
    }
    if (Array.isArray(parsed.choiceHistory)) {
      clean.choiceHistory = parsed.choiceHistory.filter((x) => typeof x === 'string').slice(0, 100);
    }
    if (Array.isArray(parsed.visitedNodes)) {
      const vn = parsed.visitedNodes.filter((x) => typeof x === 'string' && D.nodes[x]);
      clean.visitedNodes = vn.length ? vn : [clean.nodeId];
    }
    if (Array.isArray(parsed.butterflyLog)) {
      clean.butterflyLog = parsed.butterflyLog.filter((b) => isPlainObj(b) && typeof b.flag === 'string').slice(0, 60);
    }
    if (Array.isArray(parsed.log)) {
      clean.log = parsed.log.filter((l) => isPlainObj(l) && typeof l.text === 'string').slice(-LOG_CAP);
    }
    const maxIdx = Math.max(0, getActiveBeats(clean).length - 1);
    clean.beatIdx = Number.isInteger(parsed.beatIdx) ? clamp(parsed.beatIdx, 0, maxIdx) : 0;
    return { ok: true, state: clean };
  }

  function newGame() {
    state = createNewState();
    markNodeDiscovered(state.nodeId);
    recordCurrentBeatToLog();
    saveToStorage();
    saveMetaToStorage();
    return state;
  }

  function saveToStorage() {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (_) { /* ignore quota */ }
  }

  function saveMetaToStorage() {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch (_) { /* ignore quota */ }
  }

  function loadMetaFromStorage() {
    try {
      if (typeof localStorage === 'undefined') return;
      const raw = localStorage.getItem(META_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (!isPlainObj(p)) return;
      const nextMeta = defaultMeta();
      if (isPlainObj(p.unlockedEndings)) {
        Object.keys(p.unlockedEndings).forEach((k) => {
          if (!isUnsafeKey(k) && D.endings[k]) nextMeta.unlockedEndings[k] = Number(p.unlockedEndings[k]) || 1;
        });
      }
      if (isPlainObj(p.discoveredNodes)) {
        Object.keys(p.discoveredNodes).forEach((k) => {
          if (!isUnsafeKey(k) && D.nodes[k]) nextMeta.discoveredNodes[k] = true;
        });
      }
      if (isPlainObj(p.seenBeats)) {
        Object.keys(p.seenBeats).forEach((k) => {
          if (!isUnsafeKey(k) && p.seenBeats[k]) nextMeta.seenBeats[k] = true;
        });
      }
      if (isPlainObj(p.slots)) {
        ['slot1', 'slot2', 'slot3'].forEach((sid) => {
          if (isPlainObj(p.slots[sid])) {
            const v = validateSnapshot(p.slots[sid].state);
            if (v.ok) {
              nextMeta.slots[sid] = {
                savedAt: Number(p.slots[sid].savedAt) || Date.now(),
                title: String(p.slots[sid].title || ''),
                act: Number(p.slots[sid].act) || 1,
                state: v.state
              };
            }
          }
        });
      }
      meta = nextMeta;
    } catch (_) { /* ignore */ }
  }

  function loadFromStorage() {
    loadMetaFromStorage();
    try {
      if (typeof localStorage === 'undefined') return newGame();
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return newGame();
      const res = validateSnapshot(raw);
      if (res.ok) {
        state = res.state;
        markNodeDiscovered(state.nodeId);
        return state;
      }
    } catch (_) { /* fall through */ }
    return newGame();
  }

  function saveToSlot(slotId) {
    if (!['slot1', 'slot2', 'slot3'].includes(slotId)) return { ok: false };
    const nd = D.nodes[state.nodeId];
    const snap = validateSnapshot(JSON.stringify(state));
    if (!snap.ok) return { ok: false };
    meta.slots[slotId] = {
      savedAt: Date.now(),
      act: nd ? nd.act : 5,
      title: state.endingId && D.endings[state.endingId]
        ? D.endings[state.endingId].title
        : (nd ? nd.title : state.nodeId),
      state: snap.state
    };
    saveMetaToStorage();
    return { ok: true, slot: meta.slots[slotId] };
  }

  function loadFromSlot(slotId) {
    const slot = meta.slots && meta.slots[slotId];
    if (!slot) return { ok: false, reason: 'Ô lưu trống.' };
    const v = validateSnapshot(slot.state);
    if (!v.ok) return { ok: false, reason: 'Dữ liệu ô lưu hỏng.' };
    state = v.state;
    saveToStorage();
    return { ok: true, state };
  }

  function deleteSlot(slotId) {
    if (!meta.slots || !hasOwn(meta.slots, slotId)) return { ok: false };
    meta.slots[slotId] = null;
    saveMetaToStorage();
    return { ok: true };
  }

  root.VnEngine = {
    SAVE_KEY,
    META_KEY,
    getState: () => state,
    getMeta: () => meta,
    newGame,
    evalCondition,
    getActiveBeats,
    getCurrentBeat,
    getAvailableChoices,
    evaluateEnding,
    advanceBeat,
    choose,
    isCurrentBeatSeen,
    skipRead,
    validateSnapshot,
    saveToStorage,
    loadFromStorage,
    saveToSlot,
    loadFromSlot,
    deleteSlot
  };
})(typeof window !== 'undefined' ? window : globalThis);
