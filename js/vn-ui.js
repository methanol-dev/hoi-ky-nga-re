// Interactive Visual Novel UI Controller for "Bỏ Phố Về Quê: Hồi Ký Ngã Rẽ".
(function (root) {
  'use strict';

  const D = root.StoryData;
  const E = root.VnEngine;
  const Art = root.VnArt;
  const Audio = root.VnAudio;
  const $ = (id) => document.getElementById(id);

  let modalMode = null;
  let lastTriggerEl = null;
  let lastSceneKey = '';

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeColor(val, fallback = '#2f6b47') {
    return typeof val === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(val) ? val : fallback;
  }

  function setBackgroundInert(isOpen) {
    ['vn-header', 'vn-main'].forEach((id) => {
      const el = $(id);
      if (!el) return;
      if (isOpen) {
        el.setAttribute('aria-hidden', 'true');
        el.inert = true;
      } else {
        el.removeAttribute('aria-hidden');
        el.inert = false;
      }
    });
  }

  function getModalFocusables() {
    const dlg = document.querySelector('#vn-modal .vn-dialog');
    if (!dlg) return [];
    return Array.from(
      dlg.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);
  }

  function showToast(msg, tone = 'neutral') {
    const host = $('vn-toasts');
    if (!host) return;
    while (host.children.length >= 4) host.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'vn-toast ' + tone;
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => { if (el.isConnected) el.remove(); }, 2800);
  }

  function renderStatsBar() {
    const s = E.getState();
    const host = $('vn-stats-bar');
    if (!host) return;
    host.innerHTML = Object.keys(D.statsMeta).map((k) => {
      const m = D.statsMeta[k];
      const v = Math.max(0, Math.min(100, Number(s.stats[k]) || 0));
      const cls = v <= 25 ? 'low' : v <= 45 ? 'mid' : '';
      return '<div class="vn-stat-chip" title="' + esc(m.label) + ': ' + v + '/100 — ' + esc(m.desc) + '">' +
        '<div class="vn-stat-head"><span class="vn-stat-name"><span class="vn-stat-ico" aria-hidden="true">' + esc(m.icon) + '</span> <span class="vn-stat-lbl">' + esc(m.label) + '</span></span>' +
        '<span class="vn-stat-val">' + v + '</span></div>' +
        '<div class="vn-stat-track" role="progressbar" aria-label="' + esc(m.label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + v + '"><div class="vn-stat-fill ' + cls + '" style="width:' + v + '%"></div></div>' +
      '</div>';
    }).join('');
  }

  function renderHeaderTools() {
    const s = E.getState();
    const m = E.getMeta();
    const nd = D.nodes[s.nodeId];
    const totalNodes = Object.keys(D.nodes || {}).length;
    const totalEndings = Object.keys(D.endings || {}).length;
    const chapEl = $('vn-chap-pill');
    if (chapEl) {
      chapEl.textContent = s.phase === 'ending'
        ? 'Hồi Kết'
        : ('Chương ' + (nd ? nd.act : 1) + ' · ' + s.visitedNodes.length + '/' + totalNodes);
    }
    const bfBtn = $('btn-butterfly');
    if (bfBtn) bfBtn.textContent = '🦋 Dấu ấn (' + s.butterflyLog.length + ')';

    const unlockedCount = Object.keys(m.unlockedEndings || {}).length;
    const treeBtn = $('btn-tree');
    if (treeBtn) {
      treeBtn.title = 'Cây ' + totalEndings + ' Kết thúc';
      treeBtn.textContent = '🌳 Kết cục (' + unlockedCount + '/' + totalEndings + ')';
    }

    const muteBtn = $('btn-mute');
    if (muteBtn && Audio) {
      muteBtn.textContent = Audio.isMuted() ? '🔇' : '🔊';
      muteBtn.setAttribute('aria-pressed', Audio.isMuted() ? 'true' : 'false');
    }
    const bgmBtn = $('btn-bgm');
    if (bgmBtn && Audio) {
      bgmBtn.className = 'vn-btn icon-only' + (Audio.isBgmOn() && !Audio.isMuted() ? ' active-bgm' : '');
      bgmBtn.setAttribute('aria-pressed', Audio.isBgmOn() ? 'true' : 'false');
    }
  }

  function renderStageAndDialogue() {
    const s = E.getState();
    const nd = D.nodes[s.nodeId];
    const ending = (s.phase === 'ending' && s.endingId) ? D.endings[s.endingId] : null;
    const cur = E.getCurrentBeat();
    const beat = cur.beat || { type: 'narration', text: '' };

    const bgKey = ending ? ending.bg : (nd ? nd.bg : 'misty_road');
    const moodKey = ending ? ending.mood : (nd ? nd.mood : 'mist');
    const sceneArtKey = ending ? (ending.sceneArt || '') : (nd ? (nd.sceneArt || '') : '');
    const isCgScene = Art && typeof Art.hasSceneArt === 'function' ? Art.hasSceneArt(sceneArtKey) : false;

    const stageHost = $('vn-stage');
    if (stageHost) {
      stageHost.classList.toggle('is-cg-scene', isCgScene);
      stageHost.setAttribute('data-mood', moodKey);
      stageHost.setAttribute('data-bg', bgKey);
    }

    const nextSceneKey = bgKey + ':' + moodKey + ':' + sceneArtKey;
    if (nextSceneKey !== lastSceneKey) {
      lastSceneKey = nextSceneKey;
      $('vn-bg-layer').innerHTML = Art.sceneLayerHtml(bgKey, moodKey, sceneArtKey);
      if (Art && typeof Art.setAtmosphereMood === 'function') Art.setAtmosphereMood(moodKey);
      if (Audio && typeof Audio.setSceneMood === 'function') Audio.setSceneMood(moodKey);
    }

    const chapLabel = nd && nd.chapter && !/^chương/i.test(nd.chapter) ? ('Chương ' + nd.chapter) : (nd ? nd.chapter : 'Chương 1');
    const shortLoc = nd && nd.location ? nd.location.split('.')[0] : '';
    $('vn-loc-title').textContent = ending
      ? ('HỒI KẾT · ' + ending.title)
      : (chapLabel + ' — ' + nd.title + (shortLoc ? ' · ' + shortLoc : ''));
    $('vn-loc-sub').textContent = ending
      ? (ending.groupLabel || ending.summary)
      : (nd.atmosphere || '');

    // Character cast spotlight (hidden on Scene-Integrated CGs so characters in painting shine cleanly)
    const castHost = $('vn-cast');
    if (isCgScene) {
      castHost.className = 'vn-cast is-cg-hidden';
      castHost.innerHTML = '';
    } else {
      const castIds = ending
        ? (beat.speaker ? ['minh', beat.speaker].filter((v, i, a) => a.indexOf(v) === i) : ['minh'])
        : (nd.characters || ['minh']).slice(0, 3);
      if (beat.speaker && !castIds.includes(beat.speaker)) castIds.push(beat.speaker);

      const blocking = Art && typeof Art.sceneBlocking === 'function'
        ? Art.sceneBlocking(bgKey, castIds, beat.speaker)
        : {
            layoutClass: 'vn-cast',
            slots: castIds.map((cid) => ({ id: cid, posClass: 'pos-center', depthClass: 'depth-mid', isSpk: beat.speaker === cid }))
          };

      castHost.className = blocking.layoutClass;
      castHost.innerHTML = blocking.slots.map((slot) => {
        const cid = slot.id;
        const ch = D.characters[cid];
        const isSpk = !!slot.isSpk;
        const slotState = isSpk ? ' speaking' : (beat.speaker ? ' dim' : '');
        const expr = isSpk && beat.expression ? beat.expression : 'neutral';
        return '<div class="vn-actor-slot ' + esc(slot.posClass) + ' ' + esc(slot.depthClass) + slotState + '" data-char="' + esc(cid) + '">' +
          Art.characterPortraitHtml(cid, expr, moodKey) +
          '<span class="vn-actor-tag">' + esc(ch ? ch.name : cid) + '</span>' +
        '</div>';
      }).join('');
    }

    // Speaker row
    const spkRow = $('vn-speaker-row');
    if (beat.type === 'dialogue' && beat.speaker) {
      const c = D.characters[beat.speaker];
      const exprLabel = Art.EXPR_LABELS[beat.expression] || '';
      spkRow.innerHTML = '<span class="vn-spk-badge" style="background:' + safeColor(c ? c.color : '') + '">' + esc(c ? c.name : beat.speaker) + '</span>' +
        (exprLabel ? '<span class="vn-expr-badge">· ' + esc(exprLabel) + '</span>' : '');
    } else if (beat.type === 'inner_voice') {
      spkRow.innerHTML = '<span class="vn-spk-badge inner">Tiếng Nói Nội Tâm · ' + esc(beat.voice || '') + '</span>';
    } else {
      spkRow.innerHTML = '<span class="vn-spk-badge narrator">Dẫn truyện</span>';
    }

    const stageEl = $('vn-stage-note');
    if (beat.stage) {
      stageEl.textContent = '(' + beat.stage + ')';
      stageEl.classList.remove('hidden');
    } else {
      stageEl.textContent = '';
      stageEl.classList.add('hidden');
    }

    const txtEl = $('vn-beat-text');
    txtEl.textContent = beat.text || '';
    txtEl.className = 'vn-beat-text' + (beat.type === 'inner_voice' ? ' inner-style' : beat.type === 'narration' ? ' narrator-style' : '');

    // Choices or Ending Card
    const choicesHost = $('vn-choices');
    const endCard = $('vn-ending-card');
    const avail = E.getAvailableChoices();
    const showChoices = s.phase === 'beats' && cur.isLast && avail.length > 0;
    const showEndingFooter = s.phase === 'ending' && cur.isLast && ending;

    if (showChoices) {
      choicesHost.innerHTML = avail.map((c, idx) =>
        '<button type="button" class="vn-choice-btn" data-act="choose" data-arg="' + esc(c.id) + '">' +
          '<span class="vn-choice-num">' + (idx + 1) + '</span>' +
          '<span>' + esc(c.label) + '</span>' +
        '</button>'
      ).join('');
      choicesHost.classList.remove('hidden');
    } else {
      choicesHost.innerHTML = '';
      choicesHost.classList.add('hidden');
    }

    if (showEndingFooter) {
      const m = E.getMeta();
      const count = Object.keys(m.unlockedEndings || {}).length;
      const totalEndings = Object.keys(D.endings || {}).length;
      endCard.innerHTML =
        '<div class="vn-ending-kicker">Kết thúc · ' + esc(ending.groupLabel) + ' (' + count + '/' + totalEndings + ' đã mở khóa)</div>' +
        '<h2>' + esc(ending.title) + '</h2>' +
        '<p class="vn-ending-theme">"' + esc(ending.theme) + '"</p>' +
        '<div class="vn-ending-btns">' +
          '<button type="button" class="vn-btn primary" data-act="openTree">🌳 Xem Cây ' + totalEndings + ' Kết Thúc</button>' +
          '<button type="button" class="vn-btn" data-act="newGame">🔄 Chơi Lại Vòng Mới</button>' +
        '</div>';
      endCard.classList.remove('hidden');
    } else {
      endCard.classList.add('hidden');
    }

    $('vn-beat-prog').textContent = (cur.idx + 1) + ' / ' + Math.max(1, cur.total);
    const nextBtn = $('btn-next');
    nextBtn.disabled = showChoices || !!showEndingFooter;
    nextBtn.textContent = (s.phase === 'reaction' && cur.isLast) ? 'Sang cảnh tiếp ▸' : 'Tiếp tục ▸';

    const skipBtn = $('btn-skip');
    skipBtn.disabled = !E.isCurrentBeatSeen() || showChoices || s.phase === 'ending';
  }

  function renderModal() {
    const mEl = $('vn-modal');
    const body = $('vn-modal-body');
    if (!modalMode) {
      mEl.classList.remove('open');
      setBackgroundInert(false);
      return;
    }
    const s = E.getState();
    const m = E.getMeta();

    if (modalMode === 'tree') {
      const unlocked = m.unlockedEndings || {};
      const discovered = m.discoveredNodes || {};
      const totalEndings = Object.keys(D.endings || {}).length;
      const groups = [
        { key: 'tot_dep', label: '🌿 Nhóm Tốt Đẹp' },
        { key: 'ngot_dang', label: '🍂 Nhóm Ngọt Đắng / Chênh Vênh' },
        { key: 'bi_kich', label: '🕯️ Nhóm Bi Kịch / Đen Tối' },
        { key: 'bi_mat', label: '🦋 Nhóm Bí Mật' }
      ];
      const allNids = Object.keys(D.nodes);
      body.innerHTML =
        '<div class="vn-modal-hdr"><h2 id="vn-modal-title">🌳 Cây Kết Thúc &amp; Hành Trình (' + Object.keys(unlocked).length + '/' + totalEndings + ')</h2>' +
        '<button type="button" class="vn-mbtn" data-act="closeModal">Đóng</button></div>' +
        groups.map((g) => {
          const groupEndings = Object.values(D.endings).filter((e) => e.group === g.key);
          const cards = groupEndings.map((e, idx) => {
            const isOpen = !!unlocked[e.id];
            return '<div class="tree-card ' + (isOpen ? 'unlocked' : 'locked') + '">' +
              '<b>' + (isOpen ? '✅ ' + esc(e.title) : '🔒 Kết cục ẩn #' + (idx + 1)) + '</b>' +
              '<small>' + (isOpen ? esc(e.summary) : 'Gợi ý: thử các nhánh lựa chọn khác trong 5 chương để mở khóa.') + '</small>' +
            '</div>';
          }).join('');
          return '<div class="tree-group"><h3>' + esc(g.label) + ' (' + groupEndings.length + ' kết cục)</h3><div class="tree-grid">' + cards + '</div></div>';
        }).join('') +
        '<div class="tree-group"><h3>📍 Các Cảnh Đã Khám Phá (' + Object.keys(discovered).length + '/' + allNids.length + ')</h3>' +
        '<div class="node-dots">' + allNids.map((nid) => '<span class="node-dot ' + (discovered[nid] ? 'seen' : '') + '" title="' + esc(D.nodes[nid].title) + '">' + esc(nid.slice(0, 6)) + '</span>').join('') + '</div></div>';
    } else if (modalMode === 'history') {
      const items = (s.log || []).slice().reverse();
      body.innerHTML =
        '<div class="vn-modal-hdr"><h2 id="vn-modal-title">📜 Nhật Ký Lời Thoại Gần Nhất</h2>' +
        '<button type="button" class="vn-mbtn" data-act="closeModal">Đóng</button></div>' +
        '<div class="hist-list">' + (items.length
          ? items.map((it) => '<div class="hist-item ' + (it.type === 'choice' ? 'choice' : '') + '"><span class="hist-who">Chương ' + esc(it.act) + ' · ' + esc(it.who) + '</span>' + esc(it.text) + '</div>').join('')
          : '<p>Chưa có lời thoại nào.</p>') + '</div>';
    } else if (modalMode === 'butterfly') {
      body.innerHTML =
        '<div class="vn-modal-hdr"><h2 id="vn-modal-title">🦋 Dấu Ấn Hiệu Ứng Cánh Bướm</h2>' +
        '<button type="button" class="vn-mbtn" data-act="closeModal">Đóng</button></div>' +
        '<p style="font-size:13px;color:#5b5142;margin-bottom:10px">Những quyết định then chốt của Minh đang âm thầm làm biến đổi các chương sau và kết cục cuối cùng.</p>' +
        '<div class="bf-list">' + (s.butterflyLog.length
          ? s.butterflyLog.map((b) => '<div class="bf-item"><b>🦋 ' + esc(b.label) + '</b></div>').join('')
          : '<div class="bf-item">Chưa có ngã rẽ cánh bướm nào kích hoạt trong lượt này.</div>') + '</div>';
    } else if (modalMode === 'saves') {
      const slots = (m.slots || {});
      body.innerHTML =
        '<div class="vn-modal-hdr"><h2 id="vn-modal-title">💾 Lưu / Tải &amp; Bắt Đầu Lại</h2>' +
        '<button type="button" class="vn-mbtn" data-act="closeModal">Đóng</button></div>' +
        '<div class="save-list">' + ['slot1', 'slot2', 'slot3'].map((sid, i) => {
          const sl = slots[sid];
          return '<div class="save-row"><div><b>Ô lưu ' + (i + 1) + '</b><br/><small>' +
            (sl ? ('Chương ' + esc(sl.act) + ' · ' + esc(sl.title)) : 'Trống') + '</small></div>' +
            '<div class="save-acts">' +
              '<button type="button" class="vn-mbtn primary" data-act="saveSlot" data-arg="' + esc(sid) + '">Lưu vào đây</button>' +
              '<button type="button" class="vn-mbtn" data-act="loadSlot" data-arg="' + esc(sid) + '" ' + (sl ? '' : 'disabled') + '>Tải lại</button>' +
              '<button type="button" class="vn-mbtn danger" data-act="deleteSlot" data-arg="' + esc(sid) + '" ' + (sl ? '' : 'disabled') + '>Xóa</button>' +
            '</div></div>';
        }).join('') + '</div>' +
        '<div style="margin-top:14px;display:flex;justify-content:flex-end;gap:8px">' +
          '<button type="button" class="vn-mbtn danger" data-act="newGame">🔄 Chơi lại từ Chương 1</button>' +
        '</div>';
    }

    mEl.classList.add('open');
    setBackgroundInert(true);
    const focusables = getModalFocusables();
    const dlg = mEl.querySelector('.vn-dialog');
    if (focusables.length) focusables[0].focus();
    else if (dlg) dlg.focus();
  }

  function render() {
    renderStatsBar();
    renderHeaderTools();
    renderStageAndDialogue();
    renderModal();
  }

  function closeModal() {
    modalMode = null;
    renderModal();
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function' && lastTriggerEl.isConnected) {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function handleAction(act, arg, triggerEl) {
    if (act === 'advanceBeat') {
      const res = E.advanceBeat();
      if (Audio) {
        if (res && res.ended) Audio.sfxEnding();
        else Audio.sfxAdvance();
      }
      render();
      return;
    }
    if (act === 'choose') {
      const res = E.choose(arg);
      if (!res.ok) return;
      if (Audio) {
        if (res.triggeredFlags && res.triggeredFlags.length) Audio.sfxButterfly();
        else if (res.ended) Audio.sfxEnding();
        else Audio.sfxChoice();
      }
      if (res.deltas) {
        Object.keys(res.deltas).forEach((k) => {
          const d = res.deltas[k];
          const meta = D.statsMeta[k];
          if (meta && d !== 0) {
            showToast(meta.icon + ' ' + meta.label + ' ' + (d > 0 ? '+' + d : d), d > 0 ? 'good' : 'bad');
          }
        });
      }
      if (res.triggeredFlags) {
        res.triggeredFlags.forEach((f) => {
          showToast('🦋 ' + D.flagsMeta[f], 'good');
        });
      }
      render();
      return;
    }
    if (act === 'skipRead') {
      const beforePhase = E.getState().phase;
      E.skipRead();
      if (Audio && beforePhase !== 'ending' && E.getState().phase === 'ending') {
        Audio.sfxEnding();
      }
      render();
      return;
    }
    if (act === 'openTree') { lastTriggerEl = triggerEl || null; modalMode = 'tree'; renderModal(); return; }
    if (act === 'openHistory') { lastTriggerEl = triggerEl || null; modalMode = 'history'; renderModal(); return; }
    if (act === 'openButterfly') { lastTriggerEl = triggerEl || null; modalMode = 'butterfly'; renderModal(); return; }
    if (act === 'openSaves') { lastTriggerEl = triggerEl || null; modalMode = 'saves'; renderModal(); return; }
    if (act === 'closeModal') { closeModal(); return; }
    if (act === 'saveSlot') {
      const r = E.saveToSlot(arg);
      if (r && r.ok) showToast('💾 Đã lưu tiến trình!', 'good');
      else showToast((r && r.reason) || 'Không thể lưu tiến trình!', 'bad');
      renderModal();
      return;
    }
    if (act === 'loadSlot') {
      const r = E.loadFromSlot(arg);
      if (r.ok) {
        closeModal();
        showToast('📂 Đã tải lại điểm lưu!');
        render();
      } else {
        showToast((r && r.reason) || 'Không thể tải ô lưu!', 'bad');
      }
      return;
    }
    if (act === 'deleteSlot') {
      const r = E.deleteSlot(arg);
      if (r && !r.ok) showToast(r.reason || 'Không thể xóa ô lưu!', 'bad');
      renderModal();
      return;
    }
    if (act === 'newGame') { E.newGame(); closeModal(); showToast('✨ Bắt đầu hành trình mới'); render(); return; }
    if (act === 'toggleMute') { if (Audio) Audio.toggleMute(); renderHeaderTools(); return; }
    if (act === 'toggleBgm') { if (Audio) Audio.toggleBgm(); renderHeaderTools(); return; }
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (btn) {
      if (btn.disabled) return;
      handleAction(btn.getAttribute('data-act'), btn.getAttribute('data-arg'), btn);
      return;
    }
    if (e.target.id === 'vn-modal' && modalMode) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (modalMode) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getModalFocusables();
        if (!focusables.length) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        const dlg = document.querySelector('#vn-modal .vn-dialog');
        if (e.shiftKey) {
          if (active === first || active === dlg || !dlg.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (active === last || !dlg.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === ' ' || e.key === 'Enter') {
      if (e.repeat) return;
      const activeTag = document.activeElement && document.activeElement.tagName;
      if (activeTag === 'BUTTON' || activeTag === 'A') return;
      if (!$('btn-next').disabled) {
        e.preventDefault();
        handleAction('advanceBeat');
      }
    }
    if (!e.shiftKey && !e.repeat && /^[1-9]$/.test(e.key)) {
      const btns = $('vn-choices').querySelectorAll('.vn-choice-btn');
      const idx = Number(e.key) - 1;
      if (btns[idx]) btns[idx].click();
    }
  });

  E.loadFromStorage();
  render();
})(typeof window !== 'undefined' ? window : globalThis);
