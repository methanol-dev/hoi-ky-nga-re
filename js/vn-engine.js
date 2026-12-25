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
  const nodeKeys = Object.keys(D.nodes);
  const MAX_VISITED = nodeKeys.length;
  const MAX_SEEN_BEATS = 5000;
  const MAX_CHOICE_HISTORY = 100;
  const MAX_BUTTERFLY_LOG = 60;
  const VALID_SLOTS = ['slot1', 'slot2', 'slot3'];
  const VALID_LOG_TYPES = new Set(['narration', 'dialogue', 'inner_voice', 'choice']);
  const VALID_BEAT_KEY_RE = /^[a-z0-9_]+:(?:b:\d+|r:[a-z0-9_]+:\d+|e:\d+)$/;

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

  function sanitizeText(v, maxLen, fallback = '') {
    if (typeof v !== 'string') return fallback;
    return v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').slice(0, maxLen);
  }

  // Zero-eval recursive-descent expression evaluator for condition strings.
  // Supports: &&, ||, !, (), ==, !=, ===, !==, >=, <=, >, <, hasChoice('id'),
  // string/number/boolean/null literals, and stat/flag identifiers.
  function tokenizeCondition(expr) {
    const tokens = [];
    let i = 0;
    const len = expr.length;
    while (i < len) {
      const ch = expr[i];
      if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') { i++; continue; }
      const three = expr.slice(i, i + 3);
      if (three === '===' || three === '!==') {
        tokens.push({ t: 'op', v: three });
        i += 3;
        continue;
      }
      const two = expr.slice(i, i + 2);
      if (two === '&&' || two === '||' || two === '==' || two === '!=' || two === '>=' || two === '<=') {
        tokens.push({ t: 'op', v: two });
        i += 2;
        continue;
      }
      if (ch === '(' || ch === ')' || ch === '!' || ch === '>' || ch === '<' || ch === ',') {
        tokens.push({ t: 'op', v: ch });
        i++;
        continue;
      }
      if (ch === '\'' || ch === '"') {
        const quote = ch;
        i++;
        let str = '';
        while (i < len && expr[i] !== quote) {
          if (expr[i] === '\\' && i + 1 < len) {
            i++;
            const esc = expr[i];
            if (esc === 'n') str += '\n';
            else if (esc === 't') str += '\t';
            else if (esc === 'r') str += '\r';
            else str += esc;
          } else {
            str += expr[i];
          }
          i++;
        }
        if (i >= len) throw new SyntaxError('Unterminated string literal');
        i++;
        tokens.push({ t: 'lit', v: str });
        continue;
      }
      if ((ch >= '0' && ch <= '9') || (ch === '-' && i + 1 < len && expr[i + 1] >= '0' && expr[i + 1] <= '9')) {
        let j = i + (ch === '-' ? 1 : 0);
        while (j < len && ((expr[j] >= '0' && expr[j] <= '9') || expr[j] === '.')) j++;
        const num = Number(expr.slice(i, j));
        if (!Number.isFinite(num)) throw new SyntaxError('Invalid number literal');
        tokens.push({ t: 'lit', v: num });
        i = j;
        continue;
      }
      if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_') {
        let j = i + 1;
        while (j < len) {
          const c = expr[j];
          if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9') || c === '_') j++;
          else break;
        }
        const ident = expr.slice(i, j);
        if (ident === 'true') tokens.push({ t: 'lit', v: true });
        else if (ident === 'false') tokens.push({ t: 'lit', v: false });
        else if (ident === 'null') tokens.push({ t: 'lit', v: null });
        else tokens.push({ t: 'id', v: ident });
        i = j;
        continue;
      }
      throw new SyntaxError('Unexpected character in condition: ' + ch);
    }
    return tokens;
  }

  function compileCondition(expr) {
    const tokens = tokenizeCondition(expr);
    let pos = 0;
    const peek = () => tokens[pos] || null;
    const eat = () => tokens[pos++];

    function parseOr() {
      let left = parseAnd();
      while (peek() && peek().t === 'op' && peek().v === '||') {
        eat();
        const right = parseAnd();
        left = { k: 'or', l: left, r: right };
      }
      return left;
    }

    function parseAnd() {
      let left = parseEq();
      while (peek() && peek().t === 'op' && peek().v === '&&') {
        eat();
        const right = parseEq();
        left = { k: 'and', l: left, r: right };
      }
      return left;
    }

    function parseEq() {
      let left = parseRel();
      while (peek() && peek().t === 'op' && (peek().v === '==' || peek().v === '!=' || peek().v === '===' || peek().v === '!==')) {
        const op = eat().v;
        const right = parseRel();
        left = { k: 'bin', op, l: left, r: right };
      }
      return left;
    }

    function parseRel() {
      let left = parseUnary();
      while (peek() && peek().t === 'op' && (peek().v === '<=' || peek().v === '>=' || peek().v === '<' || peek().v === '>')) {
        const op = eat().v;
        const right = parseUnary();
        left = { k: 'bin', op, l: left, r: right };
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().t === 'op' && peek().v === '!') {
        eat();
        return { k: 'not', x: parseUnary() };
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) throw new SyntaxError('Unexpected end of condition');
      if (tok.t === 'op' && tok.v === '(') {
        eat();
        const inner = parseOr();
        const close = eat();
        if (!close || close.t !== 'op' || close.v !== ')') throw new SyntaxError('Missing closing parenthesis');
        return inner;
      }
      if (tok.t === 'lit') {
        eat();
        return { k: 'lit', v: tok.v };
      }
      if (tok.t === 'id') {
        eat();
        if (tok.v === 'hasChoice' && peek() && peek().t === 'op' && peek().v === '(') {
          eat();
          const arg = eat();
          const close = eat();
          if (!arg || arg.t !== 'lit' || typeof arg.v !== 'string') {
            throw new SyntaxError('hasChoice expects a string literal');
          }
          if (!close || close.t !== 'op' || close.v !== ')') {
            throw new SyntaxError('Missing closing parenthesis after hasChoice');
          }
          return { k: 'hasChoice', cid: arg.v };
        }
        if (isUnsafeKey(tok.v)) return { k: 'lit', v: undefined };
        return { k: 'id', name: tok.v };
      }
      throw new SyntaxError('Unexpected token in condition');
    }

    const ast = parseOr();
    if (pos !== tokens.length) throw new SyntaxError('Trailing tokens in condition');
    return ast;
  }

  function evalAst(node, stats, flags, historySet) {
    switch (node.k) {
      case 'lit': return node.v;
      case 'id':
        if (hasOwn(stats, node.name)) return stats[node.name];
        if (hasOwn(flags, node.name)) return flags[node.name];
        return undefined;
      case 'hasChoice': return historySet.has(node.cid);
      case 'not': return !evalAst(node.x, stats, flags, historySet);
      case 'and': return evalAst(node.l, stats, flags, historySet) ? evalAst(node.r, stats, flags, historySet) : false;
      case 'or': return evalAst(node.l, stats, flags, historySet) ? true : evalAst(node.r, stats, flags, historySet);
      case 'bin': {
        const l = evalAst(node.l, stats, flags, historySet);
        const r = evalAst(node.r, stats, flags, historySet);
        if (node.op === '==') return l == r; // eslint-disable-line eqeqeq
        if (node.op === '!=') return l != r; // eslint-disable-line eqeqeq
        if (node.op === '===') return l === r;
        if (node.op === '!==') return l !== r;
        if (node.op === '>=') return l >= r;
        if (node.op === '<=') return l <= r;
        if (node.op === '>') return l > r;
        if (node.op === '<') return l < r;
        return false;
      }
      default: return false;
    }
  }

  function evalCondition(expr, st, historySet) {
    if (!expr) return true;
    let ast = condCache.get(expr);
    if (!ast) {
      ast = compileCondition(expr);
      condCache.set(expr, ast);
    }
    const hSet = historySet || new Set(Array.isArray(st.choiceHistory) ? st.choiceHistory : []);
    return Boolean(evalAst(ast, st.stats || {}, st.flags || {}, hSet));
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
    const hSet = new Set(Array.isArray(st.choiceHistory) ? st.choiceHistory : []);
    if (st.phase === 'ending' && st.endingId && D.endings[st.endingId]) {
      return D.endings[st.endingId].beats.filter((b) => evalCondition(b.condition, st, hSet));
    }
    if (st.phase === 'reaction' && st.activeChoiceId) {
      const nd = D.nodes[st.nodeId];
      const ch = nd && nd.choices.find((c) => c.id === st.activeChoiceId);
      if (ch && Array.isArray(ch.reactions)) {
        return ch.reactions.filter((r) => evalCondition(r.condition, st, hSet));
      }
      return [];
    }
    const nd = D.nodes[st.nodeId];
    if (!nd || !Array.isArray(nd.beats)) return [];
    const list = nd.beats.filter((b) => evalCondition(b.condition, st, hSet));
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
    const hSet = new Set(Array.isArray(st.choiceHistory) ? st.choiceHistory : []);
    return nd.choices.filter((c) => evalCondition(c.condition, st, hSet));
  }

  function evaluateEnding(st = state) {
    const router = D.nodes.ch5_06_ending_router;
    if (!router || !Array.isArray(router.endingRoutes)) return 'end_05';
    const hSet = new Set(Array.isArray(st.choiceHistory) ? st.choiceHistory : []);
    for (let i = 0; i < router.endingRoutes.length; i++) {
      const r = router.endingRoutes[i];
      if (evalCondition(r.condition, st, hSet)) return r.endingId;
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
    if (parsed.version !== undefined && parsed.version !== SAVE_VERSION) return { ok: false };

    const clean = createNewState();
    clean.nodeId = parsed.nodeId;
    clean.phase = (parsed.phase === 'beats' || parsed.phase === 'reaction' || parsed.phase === 'ending')
      ? parsed.phase
      : 'beats';

    if (clean.phase === 'ending') {
      if (typeof parsed.endingId === 'string' && D.endings[parsed.endingId]) {
        clean.endingId = parsed.endingId;
      } else {
        clean.phase = 'beats';
        clean.endingId = null;
      }
    } else {
      clean.endingId = null;
    }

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
      const seenCh = new Set();
      const outCh = [];
      for (let i = 0; i < parsed.choiceHistory.length && outCh.length < MAX_CHOICE_HISTORY; i++) {
        const x = parsed.choiceHistory[i];
        if (typeof x === 'string' && x.length <= 80 && !seenCh.has(x)) {
          seenCh.add(x);
          outCh.push(x);
        }
      }
      clean.choiceHistory = outCh;
    }
    if (Array.isArray(parsed.visitedNodes)) {
      const seenVn = new Set();
      const outVn = [];
      for (let i = 0; i < parsed.visitedNodes.length && outVn.length < MAX_VISITED; i++) {
        const x = parsed.visitedNodes[i];
        if (typeof x === 'string' && hasOwn(D.nodes, x) && !seenVn.has(x)) {
          seenVn.add(x);
          outVn.push(x);
        }
      }
      clean.visitedNodes = outVn.length ? outVn : [clean.nodeId];
    }
    if (!clean.visitedNodes.includes(clean.nodeId) && clean.visitedNodes.length < MAX_VISITED) {
      clean.visitedNodes.push(clean.nodeId);
    }

    if (clean.phase === 'reaction') {
      const nd = D.nodes[clean.nodeId];
      const ch = typeof parsed.activeChoiceId === 'string' && nd && Array.isArray(nd.choices)
        ? nd.choices.find((c) => c.id === parsed.activeChoiceId)
        : null;
      const nextNode = typeof parsed.pendingNext === 'string' && hasOwn(D.nodes, parsed.pendingNext)
        ? parsed.pendingNext
        : (ch && hasOwn(D.nodes, ch.next) ? ch.next : null);
      if (!ch || !nextNode) {
        clean.phase = 'beats';
        clean.activeChoiceId = null;
        clean.pendingNext = null;
      } else {
        clean.activeChoiceId = ch.id;
        clean.pendingNext = nextNode;
        if (getActiveBeats(clean).length === 0) {
          clean.phase = 'beats';
          clean.activeChoiceId = null;
          clean.pendingNext = null;
        }
      }
    }

    if (Array.isArray(parsed.butterflyLog)) {
      const outBf = [];
      for (let i = 0; i < parsed.butterflyLog.length && outBf.length < MAX_BUTTERFLY_LOG; i++) {
        const b = parsed.butterflyLog[i];
        if (isPlainObj(b) && typeof b.flag === 'string' && !isUnsafeKey(b.flag) && hasOwn(D.flagsMeta, b.flag)) {
          outBf.push({
            nodeId: (typeof b.nodeId === 'string' && hasOwn(D.nodes, b.nodeId)) ? b.nodeId : '',
            choiceId: sanitizeText(b.choiceId, 80, ''),
            flag: b.flag,
            label: D.flagsMeta[b.flag]
          });
        }
      }
      clean.butterflyLog = outBf;
    }
    if (Array.isArray(parsed.log)) {
      clean.log = parsed.log
        .filter((l) => isPlainObj(l) && typeof l.text === 'string')
        .slice(-LOG_CAP)
        .map((l) => ({
          key: sanitizeText(l.key, 120, ''),
          act: (typeof l.act === 'number' && Number.isFinite(l.act)) ? clamp(Math.round(l.act), 1, 5) : 1,
          who: sanitizeText(l.who, 80, 'Dẫn truyện'),
          type: VALID_LOG_TYPES.has(l.type) ? l.type : 'narration',
          text: sanitizeText(l.text, 1200, '')
        }));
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
      return true;
    } catch (_) {
      return false;
    }
  }

  function saveMetaToStorage() {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(META_KEY, JSON.stringify(meta));
      return true;
    } catch (_) {
      return false;
    }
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
          if (!isUnsafeKey(k) && hasOwn(D.endings, k)) {
            const ts = Number(p.unlockedEndings[k]);
            nextMeta.unlockedEndings[k] = (Number.isFinite(ts) && ts > 0) ? ts : 1;
          }
        });
      }
      if (isPlainObj(p.discoveredNodes)) {
        Object.keys(p.discoveredNodes).forEach((k) => {
          if (!isUnsafeKey(k) && hasOwn(D.nodes, k)) nextMeta.discoveredNodes[k] = true;
        });
      }
      if (isPlainObj(p.seenBeats)) {
        let seenCount = 0;
        const keys = Object.keys(p.seenBeats);
        for (let i = 0; i < keys.length && seenCount < MAX_SEEN_BEATS; i++) {
          const k = keys[i];
          if (!isUnsafeKey(k) && VALID_BEAT_KEY_RE.test(k) && p.seenBeats[k]) {
            nextMeta.seenBeats[k] = true;
            seenCount += 1;
          }
        }
      }
      if (isPlainObj(p.slots)) {
        VALID_SLOTS.forEach((sid) => {
          if (isPlainObj(p.slots[sid])) {
            const v = validateSnapshot(p.slots[sid].state);
            if (v.ok) {
              const nd = D.nodes[v.state.nodeId];
              const fallbackTitle = v.state.endingId && D.endings[v.state.endingId]
                ? D.endings[v.state.endingId].title
                : (nd ? nd.title : v.state.nodeId);
              const rawAct = Number(p.slots[sid].act);
              const rawSavedAt = Number(p.slots[sid].savedAt);
              nextMeta.slots[sid] = {
                savedAt: (Number.isFinite(rawSavedAt) && rawSavedAt > 0) ? rawSavedAt : Date.now(),
                title: sanitizeText(p.slots[sid].title, 120, fallbackTitle) || fallbackTitle,
                act: (Number.isFinite(rawAct) && rawAct >= 1) ? clamp(Math.round(rawAct), 1, 5) : (nd ? nd.act : 1),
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
    if (!VALID_SLOTS.includes(slotId)) return { ok: false, reason: 'Ô lưu không hợp lệ.' };
    const nd = D.nodes[state.nodeId];
    const snap = validateSnapshot(JSON.stringify(state));
    if (!snap.ok) return { ok: false, reason: 'Trạng thái hiện tại không hợp lệ.' };
    const prev = meta.slots[slotId];
    const title = state.endingId && D.endings[state.endingId]
      ? D.endings[state.endingId].title
      : (nd ? nd.title : state.nodeId);
    meta.slots[slotId] = {
      savedAt: Date.now(),
      act: nd ? nd.act : 5,
      title: sanitizeText(title, 120, state.nodeId),
      state: snap.state
    };
    if (!saveMetaToStorage()) {
      meta.slots[slotId] = prev;
      return { ok: false, reason: 'Không thể lưu (bộ nhớ trình duyệt đầy hoặc bị chặn).' };
    }
    return { ok: true, slot: meta.slots[slotId] };
  }

  function loadFromSlot(slotId) {
    if (!VALID_SLOTS.includes(slotId)) return { ok: false, reason: 'Ô lưu không hợp lệ.' };
    const slot = meta.slots && meta.slots[slotId];
    if (!slot) return { ok: false, reason: 'Ô lưu trống.' };
    const v = validateSnapshot(slot.state);
    if (!v.ok) return { ok: false, reason: 'Dữ liệu ô lưu hỏng.' };
    state = v.state;
    markNodeDiscovered(state.nodeId);
    const persisted = saveToStorage();
    return { ok: true, state, persisted };
  }

  function deleteSlot(slotId) {
    if (!VALID_SLOTS.includes(slotId) || !meta.slots || !hasOwn(meta.slots, slotId)) {
      return { ok: false, reason: 'Ô lưu không hợp lệ.' };
    }
    const prev = meta.slots[slotId];
    meta.slots[slotId] = null;
    if (!saveMetaToStorage()) {
      meta.slots[slotId] = prev;
      return { ok: false, reason: 'Không thể xóa ô lưu (bộ nhớ bị chặn).' };
    }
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
