// Visual Novel art module: Scene-Integrated CG support, waist-up mood-lit VN sprites (7 x 8), blocking & live <canvas> weather.
(function (root) {
  'use strict';

  const EXPRESSIONS = ['neutral', 'warm', 'guarded', 'hurt', 'angry', 'anxious', 'tired', 'determined'];

  const EXPR_LABELS = {
    neutral: 'Điềm tĩnh',
    warm: 'Ấm áp',
    guarded: 'Dè chừng',
    hurt: 'Tổn thương',
    angry: 'Phẫn nộ',
    anxious: 'Bất an',
    tired: 'Mệt mỏi',
    determined: 'Kiên quyết'
  };

  const ASSET_VER = '?v=20261226a';

  const SCENE_FILES = {
    misty_road: 'assets/bg_misty_road.jpg' + ASSET_VER,
    country_kitchen: 'assets/bg_country_kitchen.jpg' + ASSET_VER,
    grocery_porch: 'assets/bg_grocery_porch.jpg' + ASSET_VER,
    tea_hill_rain: 'assets/bg_tea_hill_rain.jpg' + ASSET_VER,
    frost_bridge: 'assets/bg_frost_bridge.jpg' + ASSET_VER,
    town_hall: 'assets/bg_town_hall.jpg' + ASSET_VER
  };

  const SCENE_ART_FILES = {
    sc_ch1_bus_dawn: 'assets/scenes/sc_ch1_bus_dawn.jpg' + ASSET_VER,
    sc_ch1_porch_laptop: 'assets/scenes/sc_ch1_porch_laptop.jpg' + ASSET_VER,
    sc_ch1_kitchen_lunch: 'assets/scenes/sc_ch1_kitchen_lunch.jpg' + ASSET_VER,
    sc_ch1_grocery_cohai: 'assets/scenes/sc_ch1_grocery_cohai.jpg' + ASSET_VER,
    sc_ch1_road_vy: 'assets/scenes/sc_ch1_road_vy.jpg' + ASSET_VER,
    sc_ch1_chubay_tea: 'assets/scenes/sc_ch1_chubay_tea.jpg' + ASSET_VER,
    sc_ch1_cun_muc_fence: 'assets/scenes/sc_ch1_cun_muc_fence.jpg' + ASSET_VER,
    sc_ch1_district_archive: 'assets/scenes/sc_ch1_district_archive.jpg' + ASSET_VER,
    sc_ch2_dawn_orchard: 'assets/scenes/sc_ch2_dawn_orchard.jpg' + ASSET_VER,
    sc_ch2_loan_porch: 'assets/scenes/sc_ch2_loan_porch.jpg' + ASSET_VER,
    sc_ch2_market_weigh: 'assets/scenes/sc_ch2_market_weigh.jpg' + ASSET_VER,
    sc_ch2_bamboo_dog: 'assets/scenes/sc_ch2_bamboo_dog.jpg' + ASSET_VER,
    sc_ch2_station_coop: 'assets/scenes/sc_ch2_station_coop.jpg' + ASSET_VER,
    sc_ch2_kitchen_fire: 'assets/scenes/sc_ch2_kitchen_fire.jpg' + ASSET_VER
  };

  const PHOTO_GRADE_MAP = {
    tea_hill_rain: 'saturate(0.84) contrast(0.95) brightness(0.92) sepia(0.07)',
    frost_bridge: 'saturate(0.86) contrast(0.98) brightness(0.91) hue-rotate(-5deg)',
    town_hall: 'saturate(0.82) contrast(0.93) brightness(0.9) sepia(0.15)'
  };

  const MOOD_FILTERS = {
    dawn_mist: 'brightness(0.94) saturate(0.92)',
    warm_hearth: 'saturate(1.06) contrast(1.02)',
    night_hearth: 'brightness(0.8) contrast(1.06) saturate(0.92)',
    hospital: 'saturate(0.52) contrast(1.06) brightness(0.96)',
    rain: 'saturate(0.78) contrast(1.04) brightness(0.88)',
    frost_night: 'saturate(0.85) contrast(1.05) brightness(0.88)',
    dusk: 'saturate(1.04) sepia(0.08) brightness(0.95)',
    golden_dawn: 'saturate(1.06) sepia(0.1) brightness(1.0)',
    tense_day: 'saturate(0.82) contrast(1.06) brightness(0.92)',
    night: 'brightness(0.8) contrast(1.06) saturate(0.84)',
    mist: 'saturate(0.9) brightness(0.95)'
  };

  const MOOD_LIGHTING = {
    warm_hearth: { rim: '#fb923c', rimOp: 0.56, tint: '#ea580c', tintOp: 0.14, shade: '#1c1008', shadeOp: 0.18, x: 0, y: 1 },
    night_hearth: { rim: '#f59e0b', rimOp: 0.48, tint: '#d97706', tintOp: 0.12, shade: '#0b1020', shadeOp: 0.28, x: 0, y: 1 },
    dawn_mist: { rim: '#bae6fd', rimOp: 0.44, tint: '#64748b', tintOp: 0.12, shade: '#0f172a', shadeOp: 0.18, x: 0.8, y: 0 },
    mist: { rim: '#cbd5e1', rimOp: 0.34, tint: '#94a3b8', tintOp: 0.08, shade: '#1e293b', shadeOp: 0.12, x: 0.5, y: 0 },
    rain: { rim: '#7dd3fc', rimOp: 0.52, tint: '#1e3a5f', tintOp: 0.18, shade: '#09111e', shadeOp: 0.26, x: 0.8, y: 0 },
    frost_night: { rim: '#bae6fd', rimOp: 0.54, tint: '#1e3a5f', tintOp: 0.18, shade: '#070d18', shadeOp: 0.28, x: 0.2, y: 0 },
    dusk: { rim: '#fdba74', rimOp: 0.52, tint: '#be123c', tintOp: 0.11, shade: '#1f1218', shadeOp: 0.2, x: 1, y: 0.2 },
    golden_dawn: { rim: '#fde047', rimOp: 0.62, tint: '#f59e0b', tintOp: 0.14, shade: '#291d0e', shadeOp: 0.12, x: 1, y: 0 },
    tense_day: { rim: '#e2e8f0', rimOp: 0.34, tint: '#334155', tintOp: 0.1, shade: '#0f172a', shadeOp: 0.18, x: 0.5, y: 0 },
    night: { rim: '#93c5fd', rimOp: 0.46, tint: '#0f172a', tintOp: 0.22, shade: '#050811', shadeOp: 0.32, x: 0.9, y: 0 },
    hospital: { rim: '#e0f2fe', rimOp: 0.48, tint: '#38bdf8', tintOp: 0.1, shade: '#0f172a', shadeOp: 0.16, x: 0.5, y: 0 }
  };

  let portraitUidSeq = 0;

  function escAttr(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normExpr(expr) {
    return EXPRESSIONS.includes(expr) ? expr : 'neutral';
  }

  function normMood(mood) {
    return MOOD_LIGHTING[mood] ? mood : 'mist';
  }

  function resolveSceneArtPath(sceneArtKey) {
    if (!sceneArtKey || typeof sceneArtKey !== 'string') return '';
    const cleaned = sceneArtKey.trim();
    if (!cleaned) return '';
    if (SCENE_ART_FILES[cleaned]) return SCENE_ART_FILES[cleaned];
    const base = cleaned.replace(/^assets\/scenes\//, '').replace(/\.jpg$/i, '');
    if (SCENE_ART_FILES[base]) return SCENE_ART_FILES[base];
    return '';
  }

  function hasSceneArt(sceneArtKey) {
    return !!resolveSceneArtPath(sceneArtKey);
  }

  // ---------------- Character Portrait Engine (Waist-Up VN Sprites: 7 x 8) ----------------
  // Canvas coordinate system: viewBox 0 0 220 290, head center X = 110, shoulders y = 148..178, waist/hips y = 290.

  function buildFaceExpression(uid, expr, eyeTop, eyeBot, browColor, isFeminine) {
    const e = normExpr(expr);
    const lashW = isFeminine ? 2.5 : 2.0;
    const lipBase = isFeminine ? '#9c4e44' : '#7a4538';
    const browW = isFeminine ? 2.1 : 2.7;

    let browL = 'M82 75 Q93 71 102 74';
    let browR = 'M118 74 Q127 71 138 75';
    let mouth = '<path d="M102 117.5 Q110 119.5 118 117.5" fill="none" stroke="' + lipBase + '" stroke-width="2.0" stroke-linecap="round"/>' +
      '<path d="M106 121.5 Q110 123 114 121.5" fill="none" stroke="#c8927d" stroke-width="1.15" stroke-linecap="round" opacity="0.6"/>';

    let eyeState = 'open';
    let pupilScale = 1;
    let irisShiftY = 0;
    let irisShiftX = 0;
    let lidTopCut = 0;
    let blushOpacity = 0.24;
    let foreheadShade = 0;
    let fx = '';

    if (e === 'warm') {
      browL = 'M81 73 Q92 68 102 73';
      browR = 'M118 73 Q128 68 139 73';
      eyeState = 'smile_soft';
      blushOpacity = 0.68;
      mouth = '<path d="M99 115 Q110 124 121 115" fill="none" stroke="' + lipBase + '" stroke-width="2.3" stroke-linecap="round"/>' +
        '<path d="M103 118 Q110 123 117 118" fill="#e5988b" opacity="0.32"/>';
      fx = '<circle cx="162" cy="58" r="2.2" fill="#fde68a" opacity="0.82"/>' +
        '<circle cx="170" cy="67" r="1.4" fill="#fde68a" opacity="0.65"/>';
    } else if (e === 'guarded') {
      browL = 'M80 76 L103 77';
      browR = 'M117 74 Q127 70 139 75';
      lidTopCut = 3.2;
      irisShiftX = -0.9;
      pupilScale = 0.9;
      blushOpacity = 0.1;
      foreheadShade = 0.24;
      mouth = '<path d="M100 118.5 L119 116.5" fill="none" stroke="' + lipBase + '" stroke-width="2.1" stroke-linecap="round"/>';
    } else if (e === 'hurt') {
      browL = 'M80 78 Q92 75 103 70';
      browR = 'M117 70 Q128 75 140 78';
      irisShiftY = 0.8;
      blushOpacity = 0.16;
      mouth = '<path d="M100 120 Q110 114.5 120 120" fill="none" stroke="' + lipBase + '" stroke-width="2.1" stroke-linecap="round"/>';
      fx = '<path d="M87 96 Q93 99 99 96" fill="none" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round" opacity="0.9"/>' +
        '<path d="M121 96 Q127 99 133 96" fill="none" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round" opacity="0.9"/>' +
        '<path d="M87 97 C85 103 85 108 87.5 110 C90 108 90 103 87 97 Z" fill="#7dd3fc" opacity="0.88"/>' +
        '<circle cx="87" cy="105" r="0.8" fill="#ffffff" opacity="0.9"/>';
    } else if (e === 'angry') {
      browL = 'M80 71 L104 80';
      browR = 'M116 80 L140 71';
      lidTopCut = 2.8;
      pupilScale = 0.76;
      blushOpacity = 0.1;
      foreheadShade = 0.56;
      mouth = '<path d="M99 120.5 Q110 115.5 121 120.5" fill="none" stroke="#5c2018" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M106 123.5 Q110 122 114 123.5" fill="none" stroke="#995b4b" stroke-width="1.2" stroke-linecap="round"/>';
      fx = '<path d="M107 74 L107 79 M113 74 L113 79" stroke="#6b3e2e" stroke-width="1.3" stroke-linecap="round" opacity="0.75"/>' +
        '<path d="M143 63 L149 59 M146 67 L153 66" stroke="#f87171" stroke-width="1.7" stroke-linecap="round" opacity="0.82"/>';
    } else if (e === 'anxious') {
      browL = 'M81 78 Q92 72 103 71';
      browR = 'M117 71 Q128 72 139 78';
      pupilScale = 0.68;
      irisShiftY = -0.3;
      blushOpacity = 0.08;
      mouth = '<path d="M101 118 Q105.5 115.5 110 118 Q114.5 120.5 119 117.5" fill="none" stroke="' + lipBase + '" stroke-width="2.1" stroke-linecap="round"/>';
      fx = '<path d="M142 74 C146.5 81 146.5 87 142 89.5 C137.5 87 137.5 81 142 74 Z" fill="#bae6fd" stroke="#60a5fa" stroke-width="0.7" opacity="0.92"/>' +
        '<circle cx="141" cy="83" r="1.1" fill="#ffffff" opacity="0.95"/>';
    } else if (e === 'tired') {
      browL = 'M81 77 Q92 75 103 76';
      browR = 'M117 76 Q128 75 139 77';
      lidTopCut = 4.5;
      irisShiftY = 0.9;
      pupilScale = 0.85;
      blushOpacity = 0.06;
      foreheadShade = 0.22;
      mouth = '<path d="M102 118.5 Q110 116.5 118 119.8" fill="none" stroke="' + lipBase + '" stroke-width="2" stroke-linecap="round"/>';
      fx = '<ellipse cx="93" cy="96.5" rx="7.5" ry="3.2" fill="url(#tiredBag_' + uid + ')"/>' +
        '<ellipse cx="127" cy="96.5" rx="7.5" ry="3.2" fill="url(#tiredBag_' + uid + ')"/>' +
        '<path d="M86 96 Q93 99.5 100 96 M120 96 Q127 99.5 134 96" fill="none" stroke="#64748b" stroke-width="1.3" opacity="0.65"/>';
    } else if (e === 'determined') {
      browL = 'M81 73 L104 77';
      browR = 'M116 77 L139 73';
      lidTopCut = 1.4;
      pupilScale = 0.94;
      blushOpacity = 0.22;
      mouth = '<path d="M101 118 Q110 116.5 119 117.5" fill="none" stroke="#5c2d21" stroke-width="2.4" stroke-linecap="round"/>';
    }

    let eyesHtml = '';
    if (eyeState === 'smile_soft') {
      eyesHtml =
        '<path d="M85 88.5 Q93 80 101 88.5 Q93 83.8 85 88.5 Z" fill="#241914"/>' +
        '<path d="M119 88.5 Q127 80 135 88.5 Q127 83.8 119 88.5 Z" fill="#241914"/>' +
        '<path d="M87 92 Q93 89 99 92" fill="none" stroke="#b98667" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>' +
        '<path d="M121 92 Q127 89 133 92" fill="none" stroke="#b98667" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>';
    } else {
      const renderOneEye = (cx) => {
        const clipId = 'eyeClip_' + uid + '_' + cx;
        const ix = cx + irisShiftX;
        const iy = 89 + irisShiftY;
        const ir = 5.4 * pupilScale;
        const pr = 2.6 * pupilScale;
        const topY = 83 + lidTopCut;
        const lidCurve = 82 + lidTopCut * 1.1;
        return '<clipPath id="' + clipId + '"><path d="M' + (cx - 8.5) + ' 89 Q' + cx + ' ' + topY + ' ' + (cx + 8.5) + ' 89 Q' + cx + ' 96 ' + (cx - 8.5) + ' 89 Z"/></clipPath>' +
          '<g clip-path="url(#' + clipId + ')">' +
            '<ellipse cx="' + cx + '" cy="89.5" rx="9" ry="7" fill="#f8fafc"/>' +
            '<ellipse cx="' + cx + '" cy="84" rx="9" ry="3.2" fill="#cbd5e1" opacity="0.55"/>' +
            '<circle cx="' + ix + '" cy="' + iy + '" r="' + ir.toFixed(2) + '" fill="url(#iris_' + uid + ')"/>' +
            '<circle cx="' + ix + '" cy="' + iy + '" r="' + pr.toFixed(2) + '" fill="#0f0c0a"/>' +
            (e !== 'tired' ? '<circle cx="' + (ix - 1.8) + '" cy="' + (iy - 1.9) + '" r="1.75" fill="#ffffff" opacity="0.95"/>' : '<circle cx="' + (ix - 1.6) + '" cy="' + (iy - 1.6) + '" r="1.1" fill="#ffffff" opacity="0.65"/>') +
            (e === 'neutral' || e === 'warm' || e === 'hurt' || e === 'determined'
              ? '<circle cx="' + (ix + 1.9) + '" cy="' + (iy + 1.8) + '" r="0.95" fill="#ffffff" opacity="0.82"/>'
              : '') +
          '</g>' +
          '<path d="M' + (cx - 8.8) + ' 89.2 Q' + cx + ' ' + lidCurve + ' ' + (cx + 8.8) + ' 89.2" fill="none" stroke="#241914" stroke-width="' + lashW + '" stroke-linecap="round"/>' +
          '<path d="M' + (cx - 6.5) + ' ' + (lidCurve - 2.2) + ' Q' + cx + ' ' + (lidCurve - 4.4) + ' ' + (cx + 6.5) + ' ' + (lidCurve - 2.2) + '" fill="none" stroke="#9d6d50" stroke-width="0.95" opacity="0.65"/>' +
          '<path d="M' + (cx - 5.5) + ' 94.5 Q' + cx + ' 95.8 ' + (cx + 5.5) + ' 94.5" fill="none" stroke="#9d6d50" stroke-width="0.85" opacity="0.45"/>';
      };
      eyesHtml = renderOneEye(93) + renderOneEye(127);
    }

    const blushHtml = '<ellipse cx="83" cy="103" rx="8.5" ry="4.4" fill="url(#blush_' + uid + ')" opacity="' + blushOpacity + '"/>' +
      '<ellipse cx="137" cy="103" rx="8.5" ry="4.4" fill="url(#blush_' + uid + ')" opacity="' + blushOpacity + '"/>';

    const shadeHtml = foreheadShade > 0
      ? '<path d="M72 49 Q110 44 148 49 L149 88 Q110 84 71 88 Z" fill="url(#gloom_' + uid + ')" opacity="' + foreheadShade + '"/>'
      : '';

    return {
      defs:
        '<linearGradient id="iris_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + eyeTop + '"/><stop offset="65%" stop-color="' + eyeBot + '"/><stop offset="100%" stop-color="#e5b887" stop-opacity="0.3"/></linearGradient>' +
        '<radialGradient id="blush_' + uid + '"><stop offset="0%" stop-color="#f47264" stop-opacity="0.72"/><stop offset="100%" stop-color="#f47264" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="tiredBag_' + uid + '"><stop offset="0%" stop-color="#475569" stop-opacity="0.52"/><stop offset="100%" stop-color="#475569" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="gloom_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e1b2e" stop-opacity="0.9"/><stop offset="100%" stop-color="#1e1b2e" stop-opacity="0"/></linearGradient>',
      body:
        blushHtml +
        shadeHtml +
        eyesHtml +
        '<path d="' + browL + '" fill="none" stroke="' + browColor + '" stroke-width="' + browW + '" stroke-linecap="round"/>' +
        '<path d="' + browR + '" fill="none" stroke="' + browColor + '" stroke-width="' + browW + '" stroke-linecap="round"/>' +
        mouth +
        fx
    };
  }

  function moodSilhouetteFx(uid, mood, isRain) {
    const ml = MOOD_LIGHTING[normMood(mood)];
    const rainDrops = isRain
      ? '<path d="M52 154 L48 164 M64 150 L60 158 M168 156 L164 166" stroke="#bae6fd" stroke-width="1.3" stroke-linecap="round" opacity="0.55"/>'
      : '';
    return {
      defs:
        '<linearGradient id="envRim_' + uid + '" x1="' + ml.x + '" y1="0" x2="' + (1 - ml.x) + '" y2="1">' +
          '<stop offset="0%" stop-color="' + ml.rim + '" stop-opacity="' + ml.rimOp + '"/>' +
          '<stop offset="55%" stop-color="' + ml.tint + '" stop-opacity="' + ml.tintOp + '"/>' +
          '<stop offset="100%" stop-color="' + ml.shade + '" stop-opacity="' + ml.shadeOp + '"/>' +
        '</linearGradient>' +
        '<linearGradient id="dockFade_' + uid + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#0b111a" stop-opacity="0"/>' +
          '<stop offset="72%" stop-color="#0b111a" stop-opacity="0.1"/>' +
          '<stop offset="100%" stop-color="#090e16" stop-opacity="0.62"/>' +
        '</linearGradient>',
      overlay:
        rainDrops +
        '<rect x="0" y="218" width="220" height="72" fill="url(#dockFade_' + uid + ')" pointer-events="none"/>'
    };
  }

  function cunMucPortrait(expr, mood) {
    const e = normExpr(expr);
    const m = normMood(mood);
    const uid = 'cun_muc_' + e + '_' + m + '_' + (++portraitUidSeq);
    const ml = MOOD_LIGHTING[m];
    const mfx = moodSilhouetteFx(uid, m, m === 'rain');

    const earL = e === 'guarded' || e === 'angry' || e === 'determined'
      ? 'transform="rotate(9 74 56)"'
      : e === 'hurt' || e === 'tired' || e === 'anxious'
        ? 'transform="rotate(-14 74 56) translate(0,4)"'
        : 'transform="rotate(-2 74 56)"';
    const earR = e === 'guarded' || e === 'angry' || e === 'determined'
      ? 'transform="rotate(-9 146 56)"'
      : e === 'hurt' || e === 'tired' || e === 'anxious'
        ? 'transform="rotate(14 146 56) translate(0,4)"'
        : 'transform="rotate(2 146 56)"';

    let dogEyes = '';
    if (e === 'warm') {
      dogEyes = '<path d="M84 88.5 Q92 80 100 88.5 Q92 84 84 88.5 Z" fill="#fde68a"/>' +
        '<path d="M120 88.5 Q128 80 136 88.5 Q128 84 120 88.5 Z" fill="#fde68a"/>';
    } else if (e === 'tired') {
      dogEyes = '<ellipse cx="92" cy="89" rx="5.4" ry="3.2" fill="#d97706"/><ellipse cx="128" cy="89" rx="5.4" ry="3.2" fill="#d97706"/>' +
        '<circle cx="92" cy="89.5" r="2.1" fill="#0f172a"/><circle cx="128" cy="89.5" r="2.1" fill="#0f172a"/>' +
        '<line x1="85" y1="86" x2="99" y2="87.5" stroke="#111827" stroke-width="2.4"/>' +
        '<line x1="121" y1="87.5" x2="135" y2="86" stroke="#111827" stroke-width="2.4"/>';
    } else if (e === 'angry' || e === 'guarded') {
      dogEyes = '<path d="M85 88 Q92 83 99 88 Q99 94 92 94 Q85 94 85 88 Z" fill="#fef08a"/>' +
        '<path d="M121 88 Q128 83 135 88 Q135 94 128 94 Q121 94 121 88 Z" fill="#fef08a"/>' +
        '<circle cx="92" cy="89" r="2.3" fill="#090d16"/><circle cx="128" cy="89" r="2.3" fill="#090d16"/>' +
        '<circle cx="90.8" cy="87.4" r="1.1" fill="#fff"/><circle cx="126.8" cy="87.4" r="1.1" fill="#fff"/>' +
        '<path d="M83 82 L100 86.5 M137 82 L120 86.5" stroke="#0b0f17" stroke-width="2.8" stroke-linecap="round"/>';
    } else if (e === 'determined') {
      dogEyes = '<ellipse cx="92" cy="88" rx="5.6" ry="5" fill="#fde68a"/><ellipse cx="128" cy="88" rx="5.6" ry="5" fill="#fde68a"/>' +
        '<circle cx="92" cy="88.2" r="3" fill="#0b0f17"/><circle cx="128" cy="88.2" r="3" fill="#0b0f17"/>' +
        '<circle cx="90" cy="86" r="1.8" fill="#fff"/><circle cx="126" cy="86" r="1.8" fill="#fff"/>' +
        '<path d="M84 82 L100 85 M136 82 L120 85" stroke="#111827" stroke-width="2.2" stroke-linecap="round"/>';
    } else {
      const rEye = e === 'anxious' ? 5.9 : 5.4;
      const rPupil = e === 'anxious' ? 2.1 : 3.2;
      dogEyes = '<circle cx="92" cy="88" r="' + rEye + '" fill="#fef3c7"/><circle cx="128" cy="88" r="' + rEye + '" fill="#fef3c7"/>' +
        '<circle cx="92" cy="88.3" r="' + rPupil + '" fill="#0b0f17"/><circle cx="128" cy="88.3" r="' + rPupil + '" fill="#0b0f17"/>' +
        '<circle cx="90.2" cy="86.2" r="1.6" fill="#fff"/><circle cx="126.2" cy="86.2" r="1.6" fill="#fff"/>';
    }

    let mouth = '<path d="M102 115 Q110 119 118 115" fill="none" stroke="#9ca3af" stroke-width="2.2" stroke-linecap="round"/>';
    if (e === 'warm') {
      mouth = '<path d="M98 112 Q110 123 122 112" fill="none" stroke="#e5e7eb" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M104 116 Q110 129 116 116 Z" fill="#fb7185" stroke="#e11d48" stroke-width="1"/>';
    } else if (e === 'angry') {
      mouth = '<path d="M97 117 L103 112 L110 117 L117 112 L123 117" fill="none" stroke="#f3f4f6" stroke-width="2.3" stroke-linejoin="round"/>';
    } else if (e === 'hurt' || e === 'anxious') {
      mouth = '<path d="M101 118 Q110 113 119 118" fill="none" stroke="#9ca3af" stroke-width="2.1" stroke-linecap="round"/>';
    } else if (e === 'determined') {
      mouth = '<path d="M100 116 L120 116" fill="none" stroke="#cbd5e1" stroke-width="2.3" stroke-linecap="round"/>';
    }

    const extraFx = e === 'hurt'
      ? '<path d="M87 95 C85 101 86 105 88 106 C90 105 90 101 87 95 Z" fill="#7dd3fc" opacity="0.88"/>'
      : e === 'anxious'
        ? '<path d="M146 74 C150 80 150 86 146 88 C142 86 142 80 146 74 Z" fill="#bae6fd" opacity="0.88"/>'
        : '';

    const browShift = (e === 'angry' || e === 'guarded' || e === 'determined') ? 3 : 0;

    return '<svg class="vn-portrait-svg vn-sprite-dog expr-' + e + '" viewBox="0 0 220 290" role="img" aria-label="Cún Mực">' +
      '<defs>' +
        '<linearGradient id="fur_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#374151"/><stop offset="52%" stop-color="#1f2937"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>' +
        '<radialGradient id="muzzle_' + uid + '" cx="0.5" cy="0.35" r="0.65"><stop offset="0%" stop-color="#6b7280"/><stop offset="100%" stop-color="#374151"/></radialGradient>' +
        '<linearGradient id="collar_' + uid + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#7f1d1d"/><stop offset="50%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient>' +
        mfx.defs +
      '</defs>' +
      // Seated body & hind haunch curve
      '<path d="M44 290 Q46 218 66 176 Q74 148 110 142 Q146 148 154 176 Q174 218 176 290 Z" fill="url(#fur_' + uid + ')" stroke="' + ml.rim + '" stroke-opacity="' + (ml.rimOp * 0.65).toFixed(2) + '" stroke-width="1.3"/>' +
      // Tail curl low right
      '<path d="M164 252 Q188 232 182 204 Q174 224 158 242 Z" fill="#111827" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>' +
      // Front legs & chest fur patch
      '<path d="M90 156 Q110 215 130 156 Q110 172 90 156 Z" fill="#e5e7eb" opacity="0.18"/>' +
      '<path d="M74 205 L78 290 M146 205 L142 290 M96 226 L98 290 M124 226 L122 290" stroke="#090d16" stroke-width="2" opacity="0.55" stroke-linecap="round"/>' +
      // Old fence scar on shoulder
      '<path d="M138 186 L152 197 M143 185 L147 195" stroke="#9ca3af" stroke-width="1.3" opacity="0.48" stroke-linecap="round"/>' +
      // Collar & bell
      '<path d="M78 148 Q110 165 142 148 L138 158 Q110 174 82 158 Z" fill="url(#collar_' + uid + ')"/>' +
      '<circle cx="110" cy="167" r="6.5" fill="#d97706" stroke="#fde68a" stroke-width="1.2"/>' +
      // Ears & head
      '<g ' + earL + '><path d="M70 52 Q52 54 48 98 Q66 96 82 80 Z" fill="#0f172a"/><path d="M67 62 Q58 70 56 90 Q67 88 74 78 Z" fill="#374151" opacity="0.65"/></g>' +
      '<g ' + earR + '><path d="M150 52 Q168 54 172 98 Q154 96 138 80 Z" fill="#0f172a"/><path d="M153 62 Q162 70 164 90 Q153 88 146 78 Z" fill="#374151" opacity="0.65"/></g>' +
      '<path d="M66 92 Q66 50 110 48 Q154 50 154 92 Q154 134 110 138 Q66 134 66 92 Z" fill="url(#fur_' + uid + ')" stroke="' + ml.rim + '" stroke-opacity="' + (ml.rimOp * 0.7).toFixed(2) + '" stroke-width="1.3"/>' +
      '<ellipse cx="92" cy="' + (74 + browShift) + '" rx="8.5" ry="4.4" fill="#d97706" transform="rotate(' + (-10 + browShift * 4) + ' 92 ' + (74 + browShift) + ')"/>' +
      '<ellipse cx="128" cy="' + (74 + browShift) + '" rx="8.5" ry="4.4" fill="#d97706" transform="rotate(' + (10 - browShift * 4) + ' 128 ' + (74 + browShift) + ')"/>' +
      '<ellipse cx="110" cy="110" rx="23" ry="17" fill="url(#muzzle_' + uid + ')"/>' +
      '<ellipse cx="110" cy="100" rx="9" ry="6.5" fill="#030712"/>' +
      '<ellipse cx="107.5" cy="98" rx="3" ry="1.5" fill="#9ca3af" opacity="0.65"/>' +
      '<line x1="110" y1="106" x2="110" y2="115" stroke="#111827" stroke-width="1.8"/>' +
      dogEyes + mouth + extraFx + mfx.overlay +
      '</svg>';
  }

  const HUMAN_SPECS = {
    minh: {
      label: 'Minh',
      fem: false,
      skinLight: '#f6d6b8', skinMid: '#e8bc96', skinDark: '#cc986f',
      eyeTop: '#1f1612', eyeBot: '#543b2e', brow: '#231c19',
      hairLight: '#3b3330', hairDark: '#1b1715',
      facePath: 'M69 76 Q68 106 80 123 Q94 139 110 141 Q126 139 140 123 Q152 106 151 76 Q150 46 110 46 Q70 46 69 76 Z',
      neckW: 25,
      outfit: (uid, sp) =>
        // Deep waist-up field jacket + inner t-shirt + natural arms & backpack strap
        '<path d="M24 290 L30 206 Q36 164 74 152 L146 152 Q184 164 190 206 L196 290 Z" fill="url(#jacket_' + uid + ')" stroke="#13221a" stroke-width="1.4"/>' +
        '<path d="M88 150 L132 150 L124 290 L96 290 Z" fill="#2c3338"/>' +
        '<path d="M92 150 Q110 165 128 150" fill="none" stroke="#475569" stroke-width="1.8"/>' +
        // Jacket lapels, zipper & chest pockets
        '<path d="M72 152 L96 196 L96 290 M148 152 L124 196 L124 290" fill="none" stroke="#1c3528" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="52" y="200" width="32" height="28" rx="3" fill="#2f5240" stroke="#1a3225" stroke-width="1.2"/>' +
        '<path d="M52 208 L68 214 L84 208" fill="none" stroke="#1a3225" stroke-width="1.2"/>' +
        '<rect x="136" y="200" width="32" height="28" rx="3" fill="#2f5240" stroke="#1a3225" stroke-width="1.2"/>' +
        '<path d="M136 208 L152 214 L168 208" fill="none" stroke="#1a3225" stroke-width="1.2"/>' +
        // Backpack strap on left shoulder & bent right forearm resting near chest/strap
        '<path d="M62 152 Q56 204 54 252 L66 254 Q68 205 74 152 Z" fill="#26292e" stroke="#111316" stroke-width="1.2"/>' +
        '<path d="M36 208 Q30 248 36 290 M184 208 Q186 248 176 290" fill="none" stroke="#15261d" stroke-width="2" opacity="0.8"/>' +
        // Right forearm bent slightly inward + hand gripping strap
        '<path d="M188 214 Q192 256 172 272 L134 252 L140 238 L170 250" fill="url(#jacket_' + uid + ')" stroke="#15261d" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<path d="M138 242 Q126 236 122 246 Q124 256 138 254 Z" fill="' + sp.skinMid + '" stroke="' + sp.skinDark + '" stroke-width="1.2"/>',
      extraDefs: (uid) =>
        '<linearGradient id="jacket_' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4e693c"/><stop offset="55%" stop-color="#354e2b"/><stop offset="100%" stop-color="#1e2f1a"/></linearGradient>',
      backHair: (uid) =>
        '<path d="M62 86 Q59 34 110 30 Q161 34 158 86 Q156 98 150 104 L70 104 Q64 98 62 86 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M64 80 Q68 40 110 38 Q152 40 156 78 Q148 56 136 62 Q125 47 111 66 Q104 49 88 68 Q77 56 64 80 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M82 48 Q110 41 138 50" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="3.2" stroke-linecap="round"/>',
      extra: ''
    },

    me_lan: {
      label: 'Mẹ Lan',
      fem: true,
      skinLight: '#f0d4b8', skinMid: '#e1bc98', skinDark: '#c59974',
      eyeTop: '#2c201a', eyeBot: '#5c4235', brow: '#4a4542',
      hairLight: '#737982', hairDark: '#3c4047',
      facePath: 'M71 77 Q70 106 82 122 Q96 137 110 139 Q124 137 138 122 Q150 106 149 77 Q148 48 110 48 Q72 48 71 77 Z',
      neckW: 22,
      outfit: (uid, sp) =>
        '<path d="M28 290 L34 206 Q42 164 78 152 L142 152 Q178 164 186 206 L192 290 Z" fill="url(#cloth_' + uid + ')" stroke="#3d2317" stroke-width="1.3"/>' +
        '<path d="M88 151 Q110 168 132 151 L136 170 Q110 188 84 170 Z" fill="#efe6d8"/>' +
        // Warm woven shawl draped naturally down past chest
        '<path d="M74 156 Q110 192 146 156 Q142 198 110 218 Q78 198 74 156 Z" fill="#d9c4aa" stroke="#b59876" stroke-width="1.3"/>' +
        '<path d="M92 204 L88 265 L106 268 L108 214 M128 204 L132 265 L114 268 L112 214" fill="#d9c4aa" stroke="#b59876" stroke-width="1.1"/>' +
        // Arms folded gently holding hands near waist
        '<path d="M36 210 Q42 254 88 266 L94 252 Q58 242 52 206" fill="url(#cloth_' + uid + ')" stroke="#3d2317" stroke-width="1.2"/>' +
        '<path d="M184 210 Q178 254 132 266 L126 252 Q162 242 168 206" fill="url(#cloth_' + uid + ')" stroke="#3d2317" stroke-width="1.2"/>' +
        '<ellipse cx="110" cy="262" rx="22" ry="11" fill="' + sp.skinMid + '" stroke="' + sp.skinDark + '" stroke-width="1.2"/>' +
        '<path d="M98 262 Q110 267 122 262" fill="none" stroke="' + sp.skinDark + '" stroke-width="1.2"/>',
      extraDefs: (uid) =>
        '<linearGradient id="cloth_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#966246"/><stop offset="100%" stop-color="#5d3826"/></linearGradient>',
      backHair: (uid) =>
        '<circle cx="110" cy="31" r="15.5" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M63 84 Q61 39 110 35 Q159 39 157 84 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M65 77 Q86 44 110 54 Q134 44 155 77 Q138 57 110 58 Q82 57 65 77 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M78 58 Q94 48 107 53 M142 58 Q126 48 113 53" fill="none" stroke="#d1d5db" stroke-width="1.3" opacity="0.6" stroke-linecap="round"/>',
      extra:
        '<path d="M100 107 Q96 113 95 119 M120 107 Q124 113 125 119" fill="none" stroke="#b98e6b" stroke-width="1.05" opacity="0.52" stroke-linecap="round"/>'
    },

    thao_vy: {
      label: 'Thảo Vy',
      fem: true,
      skinLight: '#f2ccb0', skinMid: '#e3b28e', skinDark: '#c58b64',
      eyeTop: '#261813', eyeBot: '#5c3c2e', brow: '#261a16',
      hairLight: '#3d2a23', hairDark: '#1c120f',
      facePath: 'M72 76 Q71 104 83 121 Q96 136 110 138 Q124 136 137 121 Q149 104 148 76 Q147 47 110 47 Q73 47 72 76 Z',
      neckW: 20,
      outfit: (uid, sp) =>
        // Rolled-sleeve khaki agri shirt + crossbody leather satchel strap + field notebook
        '<path d="M30 290 L36 204 Q44 162 78 151 L142 151 Q176 162 184 204 L190 290 Z" fill="url(#shirt_' + uid + ')" stroke="#1f3a1c" stroke-width="1.3"/>' +
        '<path d="M90 150 L110 182 L130 150 Z" fill="#fef3c7"/>' +
        '<path d="M84 151 L106 176 L96 184 L78 158 Z" fill="#4f834a" stroke="#2c4e29" stroke-width="1.2"/>' +
        '<path d="M136 151 L114 176 L124 184 L142 158 Z" fill="#4f834a" stroke="#2c4e29" stroke-width="1.2"/>' +
        '<rect x="126" y="186" width="22" height="24" rx="2" fill="#325b2f" opacity="0.75"/>' +
        '<line x1="137" y1="178" x2="137" y2="192" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>' +
        // Rolled sleeves revealing forearms + satchel strap across torso
        '<path d="M34 218 L52 222 L44 282 L26 276 Z" fill="' + sp.skinMid + '" stroke="' + sp.skinDark + '" stroke-width="1.1"/>' +
        '<path d="M186 218 L168 222 L172 280 L190 274 Z" fill="' + sp.skinMid + '" stroke="' + sp.skinDark + '" stroke-width="1.1"/>' +
        '<path d="M56 164 L132 290 L146 290 L69 160 Z" fill="#7c5334" stroke="#4e311d" stroke-width="1.2"/>' +
        // Field notebook held at side/hip
        '<rect x="126" y="230" width="44" height="56" rx="4" fill="#9a7248" stroke="#5b3d20" stroke-width="1.5" transform="rotate(-8 148 258)"/>' +
        '<line x1="134" y1="236" x2="139" y2="282" stroke="#fef3c7" stroke-width="2" opacity="0.6"/>' +
        '<ellipse cx="132" cy="256" rx="11" ry="8" fill="' + sp.skinMid + '" stroke="' + sp.skinDark + '" stroke-width="1.1"/>',
      extraDefs: (uid) =>
        '<linearGradient id="shirt_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4e8048"/><stop offset="100%" stop-color="#2c4f28"/></linearGradient>',
      backHair: (uid) =>
        '<path d="M131 37 Q164 46 170 98 Q174 146 154 178 Q144 148 148 102 Q144 62 127 46 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M124 39 Q131 34 137 42" fill="none" stroke="#111827" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M65 82 Q65 37 110 35 Q155 37 155 82 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M66 78 Q76 42 110 42 Q144 42 154 78 Q138 57 120 62 Q107 49 94 62 Q78 57 66 78 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M69 80 Q66 95 71 108 M151 80 Q154 95 149 108" fill="none" stroke="#2a1d19" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M84 49 Q110 43 136 49" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2.8" stroke-linecap="round"/>',
      extra: ''
    },

    khanh_pho: {
      label: 'Khánh',
      fem: false,
      skinLight: '#f6d4b5', skinMid: '#e8bc96', skinDark: '#c9946c',
      eyeTop: '#16141d', eyeBot: '#463f5c', brow: '#18161f',
      hairLight: '#333042', hairDark: '#12101a',
      facePath: 'M70 75 Q69 105 80 123 Q95 138 110 140 Q125 138 140 123 Q151 105 150 75 Q149 46 110 46 Q71 46 70 75 Z',
      neckW: 24,
      outfit: (uid, sp) =>
        '<path d="M24 290 L30 204 Q38 160 76 149 L144 149 Q182 160 190 204 L196 290 Z" fill="url(#suit_' + uid + ')" stroke="#110f1b" stroke-width="1.4"/>' +
        '<path d="M88 150 L110 212 L132 150 Z" fill="#f8fafc"/>' +
        '<path d="M89 149 L107 166 L110 158 L113 166 L131 149" fill="none" stroke="#cbd5e1" stroke-width="1.8"/>' +
        '<polygon points="106,162 114,162 112,216 110,224 108,216" fill="#881337"/>' +
        '<polygon points="105,157 115,157 113,164 107,164" fill="#9f1239"/>' +
        '<path d="M78 150 L106 218 L92 222 L68 158 Z" fill="#1e1b2e"/>' +
        '<path d="M142 150 L114 218 L128 222 L152 158 Z" fill="#1e1b2e"/>' +
        '<circle cx="110" cy="242" r="3.4" fill="#0f0d18" stroke="#475569" stroke-width="0.9"/>' +
        '<polygon points="140,192 156,188 154,195 142,197" fill="#f8fafc" opacity="0.88"/>' +
        // Left hand adjusting wristwatch / cuff across waist
        '<path d="M36 210 Q42 252 94 268 L98 254 Q60 242 54 206" fill="url(#suit_' + uid + ')" stroke="#110f1b" stroke-width="1.3"/>' +
        '<rect x="93" y="254" width="8" height="14" rx="2" fill="#f8fafc"/>' +
        '<rect x="96" y="253" width="6" height="15" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="0.8"/>' +
        '<path d="M100 256 Q114 252 120 261 Q115 270 100 267 Z" fill="' + sp.skinMid + '" stroke="' + sp.skinDark + '" stroke-width="1.1"/>',
      extraDefs: (uid) =>
        '<linearGradient id="suit_' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#453e5c"/><stop offset="60%" stop-color="#2d283f"/><stop offset="100%" stop-color="#191626"/></linearGradient>',
      backHair: (uid) =>
        '<path d="M65 76 Q67 31 111 29 Q155 32 155 76 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M65 73 Q75 32 124 34 Q153 37 154 72 Q138 46 108 52 Q86 45 65 73 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M84 42 Q116 36 140 46" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>',
      extra: ''
    },

    chu_bay: {
      label: 'Chú Bảy',
      fem: false,
      skinLight: '#e3b891', skinMid: '#cf9b71', skinDark: '#ae7950',
      eyeTop: '#211914', eyeBot: '#4f3a2c', brow: '#3a3532',
      hairLight: '#6b6763', hairDark: '#34312e',
      facePath: 'M69 76 Q68 106 78 124 Q92 139 110 140 Q128 139 142 124 Q152 106 151 76 Q150 47 110 47 Q70 47 69 76 Z',
      neckW: 27,
      outfit: (uid, sp) =>
        '<path d="M22 290 L28 206 Q36 162 76 150 L144 150 Q184 162 192 206 L198 290 Z" fill="url(#polo_' + uid + ')" stroke="#332214" stroke-width="1.4"/>' +
        // Utility vest layer over collared polo shirt
        '<path d="M62 152 L88 152 L92 290 L48 290 Z" fill="#4b5338" opacity="0.88" stroke="#2d3320" stroke-width="1.2"/>' +
        '<path d="M158 152 L132 152 L128 290 L172 290 Z" fill="#4b5338" opacity="0.88" stroke="#2d3320" stroke-width="1.2"/>' +
        '<path d="M86 150 L110 184 L134 150 Z" fill="#eadbc5"/>' +
        '<path d="M84 150 L106 168 L94 178 L76 156 Z" fill="#5b4029" stroke="#3c2817" stroke-width="1.2"/>' +
        '<path d="M136 150 L114 168 L126 178 L144 156 Z" fill="#5b4029" stroke="#3c2817" stroke-width="1.2"/>' +
        '<line x1="110" y1="168" x2="110" y2="202" stroke="#8c6d4f" stroke-width="2"/>' +
        '<circle cx="110" cy="176" r="2" fill="#f3f4f6"/><circle cx="110" cy="187" r="2" fill="#f3f4f6"/>' +
        // Forearm resting across belt holding warm teacup
        '<path d="M188 216 Q186 258 140 264 L134 250 Q168 244 170 212" fill="url(#polo_' + uid + ')" stroke="#332214" stroke-width="1.3"/>' +
        '<ellipse cx="130" cy="256" rx="10" ry="8" fill="' + sp.skinMid + '" stroke="' + sp.skinDark + '" stroke-width="1.1"/>' +
        '<path d="M114 242 L130 242 L128 258 Q122 261 116 258 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1"/>' +
        '<ellipse cx="122" cy="242" rx="8" ry="2.2" fill="#b45309" opacity="0.75"/>',
      extraDefs: (uid) =>
        '<linearGradient id="polo_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#805c3c"/><stop offset="100%" stop-color="#4e3520"/></linearGradient>',
      backHair: (uid) =>
        '<path d="M64 78 Q65 39 110 35 Q155 39 156 78 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M66 71 Q84 45 110 47 Q136 45 154 71 Q134 54 110 54 Q86 54 66 71 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M94 63 Q110 61 126 63" fill="none" stroke="#9d6d49" stroke-width="1" opacity="0.5"/>',
      extra:
        '<path d="M98 112 Q110 109 122 112" fill="none" stroke="#3d3834" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M100 107 Q95 113 94 120 M120 107 Q125 113 126 120" fill="none" stroke="#9e6d47" stroke-width="1.1" opacity="0.52" stroke-linecap="round"/>'
    },

    co_hai: {
      label: 'Cô Hai',
      fem: true,
      skinLight: '#f1cfb2', skinMid: '#e0b592', skinDark: '#bf8e68',
      eyeTop: '#261d19', eyeBot: '#574036', brow: '#4a4340',
      hairLight: '#6b6562', hairDark: '#2f2b29',
      facePath: 'M71 77 Q70 105 82 122 Q96 137 110 139 Q124 137 138 122 Q150 105 149 77 Q148 48 110 48 Q72 48 71 77 Z',
      neckW: 21,
      outfit: (uid, sp) =>
        // Brick blouse + cream scarf + rustic brown shopkeeper apron matching sc_ch1_grocery_cohai.jpg
        '<path d="M28 290 L34 206 Q42 164 78 152 L142 152 Q178 164 186 206 L192 290 Z" fill="url(#cohai_' + uid + ')" stroke="#3e1b15" stroke-width="1.3"/>' +
        '<path d="M85 152 Q110 176 135 152" fill="none" stroke="#fef3c7" stroke-width="5.5" stroke-linecap="round"/>' +
        '<path d="M74 186 L146 186 L154 290 L66 290 Z" fill="#9a6b42" stroke="#5c3d22" stroke-width="1.3"/>' +
        '<path d="M74 186 L62 158 M146 186 L158 158" stroke="#855a34" stroke-width="6" stroke-linecap="round"/>' +
        '<rect x="92" y="238" width="36" height="30" rx="3" fill="#825631" stroke="#5c3d22" stroke-width="1.1"/>' +
        // Hands holding vintage blue ledger notebook / tin box at chest
        '<path d="M40 212 Q46 250 86 254 L88 242 Q60 236 54 206" fill="url(#cohai_' + uid + ')" stroke="#3e1b15" stroke-width="1.2"/>' +
        '<path d="M180 212 Q174 250 134 254 L132 242 Q160 236 166 206" fill="url(#cohai_' + uid + ')" stroke="#3e1b15" stroke-width="1.2"/>' +
        '<rect x="86" y="220" width="48" height="32" rx="4" fill="#315269" stroke="#1e3547" stroke-width="1.3"/>' +
        '<line x1="92" y1="228" x2="128" y2="228" stroke="#fde68a" stroke-width="1.4" opacity="0.65"/>' +
        '<circle cx="85" cy="245" r="7" fill="' + sp.skinMid + '" stroke="' + sp.skinDark + '" stroke-width="1"/>' +
        '<circle cx="135" cy="245" r="7" fill="' + sp.skinMid + '" stroke="' + sp.skinDark + '" stroke-width="1"/>',
      extraDefs: (uid) =>
        '<linearGradient id="cohai_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8f4538"/><stop offset="100%" stop-color="#57251e"/></linearGradient>',
      backHair: (uid) =>
        '<circle cx="68" cy="109" r="13.5" fill="url(#hair_' + uid + ')"/>' +
        '<line x1="53" y1="104" x2="77" y2="114" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="52" cy="103.5" r="2.6" fill="#d97706"/>' +
        '<path d="M63 81 Q64 37 110 35 Q156 37 157 81 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M65 77 Q87 45 110 54 Q133 45 155 77 Q133 56 110 57 Q87 56 65 77 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M78 57 Q92 49 105 54 M142 57 Q128 49 115 54" fill="none" stroke="#d6d3d1" stroke-width="1.2" opacity="0.55" stroke-linecap="round"/>',
      extra:
        '<circle cx="93" cy="90" r="11.2" fill="rgba(255,255,255,0.08)" stroke="#78350f" stroke-width="1.9"/>' +
        '<circle cx="127" cy="90" r="11.2" fill="rgba(255,255,255,0.08)" stroke="#78350f" stroke-width="1.9"/>' +
        '<path d="M104.2 89.5 Q110 87 115.8 89.5" fill="none" stroke="#78350f" stroke-width="1.9"/>' +
        '<line x1="70" y1="86" x2="82" y2="89" stroke="#78350f" stroke-width="1.5"/>' +
        '<line x1="150" y1="86" x2="138" y2="89" stroke="#78350f" stroke-width="1.5"/>' +
        '<path d="M87 83 L91 87 M121 83 L125 87" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.45"/>'
    }
  };

  function characterPortraitHtml(charId, expr = 'neutral', mood = 'mist') {
    const e = normExpr(expr);
    const m = normMood(mood);
    if (charId === 'cun_muc') return cunMucPortrait(e, m);

    const sp = HUMAN_SPECS[charId] || HUMAN_SPECS.minh;
    const cid = HUMAN_SPECS[charId] ? charId : 'minh';
    const uid = cid + '_' + e + '_' + m + '_' + (++portraitUidSeq);
    const neckX = 110 - sp.neckW / 2;
    const exprSvg = buildFaceExpression(uid, e, sp.eyeTop, sp.eyeBot, sp.brow, sp.fem);
    const mfx = moodSilhouetteFx(uid, m, m === 'rain');
    const ml = MOOD_LIGHTING[m];

    return '<svg class="vn-portrait-svg vn-sprite-human expr-' + e + ' mood-lit-' + m + '" viewBox="0 0 220 290" role="img" aria-label="' + sp.label + '">' +
      '<defs>' +
        '<radialGradient id="skin_' + uid + '" cx="0.45" cy="0.32" r="0.72">' +
          '<stop offset="0%" stop-color="' + sp.skinLight + '"/>' +
          '<stop offset="72%" stop-color="' + sp.skinMid + '"/>' +
          '<stop offset="100%" stop-color="' + sp.skinDark + '"/>' +
        '</radialGradient>' +
        '<linearGradient id="hair_' + uid + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="' + sp.hairLight + '"/>' +
          '<stop offset="100%" stop-color="' + sp.hairDark + '"/>' +
        '</linearGradient>' +
        '<linearGradient id="rim_' + uid + '" x1="' + ml.x + '" y1="0" x2="' + (1 - ml.x) + '" y2="1">' +
          '<stop offset="0%" stop-color="' + ml.rim + '" stop-opacity="' + ml.rimOp + '"/>' +
          '<stop offset="100%" stop-color="' + ml.shade + '" stop-opacity="' + (ml.shadeOp * 0.7).toFixed(2) + '"/>' +
        '</linearGradient>' +
        sp.extraDefs(uid) +
        exprSvg.defs +
        mfx.defs +
      '</defs>' +
      sp.backHair(uid) +
      sp.outfit(uid, sp) +
      // Ambient mood rim lighting pass across shoulders & torso
      '<path d="M26 290 L34 204 Q44 160 110 148 Q176 160 186 204 L194 290 Z" fill="url(#envRim_' + uid + ')" pointer-events="none" opacity="0.52"/>' +
      '<rect x="' + neckX + '" y="128" width="' + sp.neckW + '" height="30" rx="9" fill="' + sp.skinMid + '"/>' +
      '<path d="M' + neckX + ' 133 Q110 148 ' + (neckX + sp.neckW) + ' 133 L' + (neckX + sp.neckW) + ' 142 Q110 153 ' + neckX + ' 142 Z" fill="' + sp.skinDark + '" opacity="0.68"/>' +
      '<circle cx="68" cy="94" r="7.5" fill="' + sp.skinMid + '"/><path d="M66 91 Q69 94 67 98" fill="none" stroke="' + sp.skinDark + '" stroke-width="1.2"/>' +
      '<circle cx="152" cy="94" r="7.5" fill="' + sp.skinMid + '"/><path d="M154 91 Q151 94 153 98" fill="none" stroke="' + sp.skinDark + '" stroke-width="1.2"/>' +
      '<path d="' + sp.facePath + '" fill="url(#skin_' + uid + ')" stroke="url(#rim_' + uid + ')" stroke-width="1.5"/>' +
      '<path d="M109 91 L106.5 104.5 Q109.5 106.8 112.5 105.2" fill="none" stroke="' + sp.skinDark + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M109.5 92 L108.5 101" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.28" stroke-linecap="round"/>' +
      exprSvg.body +
      sp.frontHair(uid) +
      sp.extra +
      mfx.overlay +
      '</svg>';
  }

  // ---------------- Scene Blocking (Spatial Staging per Location) ----------------

  function sceneBlocking(bgKey, castIds, speakerId) {
    const ids = Array.isArray(castIds) ? castIds.slice() : [];
    const bg = SCENE_FILES[bgKey] ? bgKey : 'misty_road';
    const count = ids.length;
    const classes = ['vn-cast'];

    if (count >= 3) classes.push('cast-crowd');
    else if (count === 2) classes.push('cast-duo');
    else classes.push('cast-solo');

    if (bg === 'country_kitchen') classes.push('stage-kitchen');
    else if (bg === 'grocery_porch') classes.push('stage-porch');
    else if (bg === 'tea_hill_rain' || bg === 'frost_bridge') classes.push('stage-landscape');
    else classes.push('stage-open');

    // Place shopkeeper on porch left when at grocery_porch
    const ordered = ids.slice();
    if (bg === 'grocery_porch' && ordered.includes('co_hai') && ordered.length >= 2) {
      ordered.splice(ordered.indexOf('co_hai'), 1);
      ordered.unshift('co_hai');
    }

    const slots = ordered.map((cid, idx) => {
      const isSpk = speakerId === cid;
      const posClass = count === 1
        ? (bg === 'country_kitchen' ? 'pos-right' : 'pos-center')
        : (idx === 0 ? 'pos-left' : idx === ordered.length - 1 ? 'pos-right' : 'pos-center');
      const depthClass = isSpk ? 'depth-front' : (speakerId ? 'depth-back' : 'depth-mid');
      return { id: cid, posClass, depthClass, isSpk };
    });

    return { layoutClass: classes.join(' '), slots };
  }

  // ---------------- Scene Layer & CG Blending ----------------

  function sceneLayerHtml(bgKey, mood, sceneArtKey) {
    const m = normMood(mood);
    const cgSrc = resolveSceneArtPath(sceneArtKey);
    const key = SCENE_FILES[bgKey] ? bgKey : 'misty_road';

    let atmoTint = '';
    if (m === 'golden_dawn') {
      atmoTint = '<div class="vn-sun-shaft" style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 82% 18%, rgba(253,224,71,0.22) 0%, rgba(251,191,36,0.06) 36%, transparent 66%);"></div>';
    } else if (m === 'warm_hearth' || m === 'night_hearth') {
      atmoTint = '<div class="vn-hearth-glow" style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 22% 76%, rgba(249,115,22,0.2) 0%, rgba(234,88,12,0.05) 38%, transparent 68%);"></div>';
    } else if (m === 'frost_night') {
      atmoTint = '<div class="vn-frost-glow" style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 0%, rgba(186,230,253,0.14) 0%, transparent 60%);"></div>';
    }

    if (typeof document !== 'undefined' && typeof queueMicrotask === 'function') {
      queueMicrotask(() => syncStageAtmosphere(m));
    }

    if (cgSrc) {
      const cgFilter = MOOD_FILTERS[m] ? 'filter:' + MOOD_FILTERS[m] + ';' : '';
      return '<img class="vn-bg-img vn-cg-img scene-' + escAttr(key) + '" src="' + escAttr(cgSrc) + '" alt="' + escAttr(key) + '" style="object-position:center 35%;' + cgFilter + '"/>' +
        '<div class="vn-vignette" style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg, rgba(10,16,24,0.44) 0%, rgba(10,16,24,0) 24%, rgba(8,12,18,0.48) 100%);"></div>' +
        atmoTint +
        '<div class="vn-mood-overlay mood-' + escAttr(m) + '"></div>';
    }

    const baseGrade = PHOTO_GRADE_MAP[key] || '';
    const moodGrade = MOOD_FILTERS[m] || '';
    const combinedFilter = [baseGrade, moodGrade].filter(Boolean).join(' ');
    const imgStyle = combinedFilter ? ' style="filter:' + combinedFilter + '"' : '';

    return '<img class="vn-bg-img scene-' + escAttr(key) + '" src="' + escAttr(SCENE_FILES[key]) + '" alt="' + escAttr(key) + '"' + imgStyle + '/>' +
      '<div class="vn-vignette" style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg, rgba(10,16,24,0.48) 0%, rgba(10,16,24,0) 24%), radial-gradient(ellipse at 50% 45%, transparent 48%, rgba(8,12,18,0.52) 100%);"></div>' +
      atmoTint +
      '<div class="vn-mood-overlay mood-' + escAttr(m) + '"></div>';
  }

  // ---------------- Live <canvas> Particle Weather Engine ----------------

  const atmoState = {
    canvas: null,
    ctx: null,
    mood: 'mist',
    particles: [],
    splashes: [],
    rafId: null,
    lastTs: 0,
    width: 1280,
    height: 720,
    resizeObserver: null,
    resizeBound: false,
    visBound: false,
    reducedMotion: false,
    motionMq: null,
    motionHandler: null,
    glowCache: new Map()
  };

  function getGlowSprite(rgb) {
    if (atmoState.glowCache.has(rgb)) return atmoState.glowCache.get(rgb);
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') return null;
    try {
      const size = 64;
      const off = document.createElement('canvas');
      off.width = size;
      off.height = size;
      const octx = off.getContext('2d');
      if (!octx || typeof octx.createRadialGradient !== 'function') return null;
      const half = size / 2;
      const g = octx.createRadialGradient(half, half, 0, half, half, half);
      g.addColorStop(0, 'rgba(' + rgb + ', 1)');
      g.addColorStop(1, 'rgba(' + rgb + ', 0)');
      octx.fillStyle = g;
      octx.fillRect(0, 0, size, size);
      atmoState.glowCache.set(rgb, off);
      return off;
    } catch (_) {
      return null;
    }
  }

  function drawGlow(ctx, x, y, radius, rgb, alpha) {
    if (alpha <= 0.002) return;
    const sprite = getGlowSprite(rgb);
    if (sprite) {
      const prev = ctx.globalAlpha;
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
      ctx.globalAlpha = prev;
    } else {
      ctx.fillStyle = 'rgba(' + rgb + ', ' + alpha + ')';
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function isReducedMotion() {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {
      return false;
    }
  }

  function isDocHidden() {
    return typeof document !== 'undefined' && Boolean(document.hidden);
  }

  function stopRafLoop() {
    if (atmoState.rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(atmoState.rafId);
    }
    atmoState.rafId = null;
    atmoState.lastTs = 0;
  }

  function startRafLoop() {
    if (atmoState.rafId || !atmoState.canvas || !atmoState.ctx) return;
    if (atmoState.reducedMotion || isDocHidden()) return;
    if (typeof requestAnimationFrame === 'function') {
      atmoState.lastTs = 0;
      atmoState.rafId = requestAnimationFrame(stepAtmosphere);
    }
  }

  function onVisibilityChange() {
    if (isDocHidden()) stopRafLoop();
    else startRafLoop();
  }

  function seedParticle(mood, w, h, randomY) {
    const m = mood || 'mist';
    if (m === 'rain') {
      const depth = 0.45 + Math.random() * 0.55;
      return {
        kind: 'rain',
        x: Math.random() * (w + 180) - 40,
        y: randomY ? Math.random() * h : -20 - Math.random() * 80,
        len: 14 + depth * 18,
        vx: -115 - depth * 65,
        vy: 560 + depth * 320,
        alpha: 0.14 + depth * 0.24,
        lw: 0.8 + depth * 0.7
      };
    }
    if (m === 'warm_hearth' || m === 'night_hearth') {
      const warmHue = Math.random() > 0.35 ? '251,191,36' : '249,115,22';
      return {
        kind: 'ember',
        x: w * (0.08 + Math.random() * 0.84),
        y: randomY ? Math.random() * h : h + 10 + Math.random() * 40,
        r: 1.3 + Math.random() * 2.5,
        vy: -(24 + Math.random() * 34),
        vx: (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2,
        freq: 1.5 + Math.random() * 2,
        alpha: 0.35 + Math.random() * 0.5,
        rgb: warmHue
      };
    }
    if (m === 'frost_night') {
      return {
        kind: 'frost',
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -12 - Math.random() * 40,
        r: 1.1 + Math.random() * 2.4,
        vy: 18 + Math.random() * 26,
        vx: -12 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.45
      };
    }
    if (m === 'golden_dawn') {
      return {
        kind: 'pollen',
        x: Math.random() * w,
        y: randomY ? Math.random() * h : Math.random() * h,
        r: 1.2 + Math.random() * 2.4,
        vx: 8 + Math.random() * 16,
        vy: -6 + Math.random() * 12,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.24 + Math.random() * 0.42
      };
    }
    if (m === 'dawn_mist' || m === 'mist' || m === 'dusk') {
      return {
        kind: 'mist',
        x: Math.random() * w,
        y: h * (0.35 + Math.random() * 0.55),
        rx: 95 + Math.random() * 145,
        ry: 24 + Math.random() * 36,
        vx: (Math.random() > 0.3 ? 1 : -1) * (8 + Math.random() * 14),
        alpha: m === 'dusk' ? 0.045 + Math.random() * 0.04 : 0.06 + Math.random() * 0.06,
        rgb: m === 'dusk' ? '253,186,116' : '226,232,240'
      };
    }
    if (m === 'tense_day') {
      return {
        kind: 'gust',
        x: randomY ? Math.random() * w : -20,
        y: h * (0.15 + Math.random() * 0.72),
        r: 1.4 + Math.random() * 1.8,
        vx: 85 + Math.random() * 95,
        vy: 10 + Math.random() * 25,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + Math.random() * 0.25
      };
    }
    return {
      kind: 'mote',
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.26
    };
  }

  function targetParticleCount(mood) {
    if (mood === 'rain') return 95;
    if (mood === 'frost_night') return 62;
    if (mood === 'warm_hearth' || mood === 'night_hearth') return 36;
    if (mood === 'golden_dawn') return 34;
    if (mood === 'dawn_mist' || mood === 'mist' || mood === 'dusk') return 18;
    if (mood === 'tense_day') return 26;
    return 18;
  }

  function syncCanvasResolution() {
    const c = atmoState.canvas;
    if (!c || typeof window === 'undefined') return;
    const rect = typeof c.getBoundingClientRect === 'function' ? c.getBoundingClientRect() : null;
    const w = Math.max(320, Math.round((rect && rect.width) || c.clientWidth || 1280));
    const h = Math.max(200, Math.round((rect && rect.height) || c.clientHeight || 720));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    atmoState.width = w;
    atmoState.height = h;
    if (atmoState.ctx && typeof atmoState.ctx.setTransform === 'function') {
      atmoState.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function rebuildParticles() {
    const count = targetParticleCount(atmoState.mood);
    atmoState.particles = [];
    atmoState.splashes = [];
    for (let i = 0; i < count; i++) {
      atmoState.particles.push(seedParticle(atmoState.mood, atmoState.width, atmoState.height, true));
    }
  }

  function drawAtmosphereFrame(dt, nowSec) {
    const ctx = atmoState.ctx;
    if (!ctx) return;
    const w = atmoState.width;
    const h = atmoState.height;
    ctx.clearRect(0, 0, w, h);

    const ps = atmoState.particles;
    for (let i = 0; i < ps.length; i++) {
      const p = ps[i];
      if (p.kind === 'rain') {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const dx = p.vx * 0.022;
        const dy = p.len;
        ctx.strokeStyle = 'rgba(203, 224, 242, ' + p.alpha + ')';
        ctx.lineWidth = p.lw;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + dx, p.y + dy);
        ctx.stroke();

        if (p.y > h * 0.92 && Math.random() < 0.25 && atmoState.splashes.length < 28) {
          atmoState.splashes.push({ x: p.x, y: h * (0.86 + Math.random() * 0.11), r: 1, maxR: 7 + Math.random() * 5, alpha: 0.32 });
        }
        if (p.y > h + 25 || p.x < -60) {
          ps[i] = seedParticle('rain', w, h, false);
        }
      } else if (p.kind === 'ember') {
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(nowSec * p.freq + p.phase) * 18) * dt;
        const lifeAlpha = p.alpha * Math.max(0, Math.min(1, p.y / (h * 0.85)));
        drawGlow(ctx, p.x, p.y, p.r * 3.2, p.rgb, lifeAlpha);

        if (p.y < -15) ps[i] = seedParticle(atmoState.mood, w, h, false);
      } else if (p.kind === 'frost') {
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(nowSec * 1.4 + p.phase) * 10) * dt;
        const twinkle = 0.65 + 0.35 * Math.sin(nowSec * 2.5 + p.phase);
        drawGlow(ctx, p.x, p.y, p.r * 2.6, '224,242,254', p.alpha * twinkle);

        if (p.y > h + 15) ps[i] = seedParticle('frost_night', w, h, false);
      } else if (p.kind === 'pollen') {
        p.x += (p.vx + Math.cos(nowSec * 0.9 + p.phase) * 8) * dt;
        p.y += (p.vy + Math.sin(nowSec * 1.2 + p.phase) * 8) * dt;
        const glow = 0.55 + 0.45 * Math.sin(nowSec * 2 + p.phase);
        drawGlow(ctx, p.x, p.y, p.r * 2.8, '254,240,138', p.alpha * glow);

        if (p.x > w + 20) p.x = -15;
        if (p.y < -15) p.y = h + 10;
        if (p.y > h + 15) p.y = -10;
      } else if (p.kind === 'mist') {
        p.x += p.vx * dt;
        if (p.x > w + p.rx) p.x = -p.rx;
        if (p.x < -p.rx) p.x = w + p.rx;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(1, p.ry / p.rx);
        drawGlow(ctx, 0, 0, p.rx, p.rgb, p.alpha);
        ctx.restore();
      } else {
        p.x += p.vx * dt;
        p.y += (p.vy + Math.sin(nowSec * 1.6 + p.phase) * 8) * dt;
        ctx.fillStyle = p.kind === 'gust'
          ? 'rgba(203, 213, 225, ' + p.alpha + ')'
          : 'rgba(226, 232, 240, ' + (p.alpha * (0.6 + 0.4 * Math.sin(nowSec * 1.8 + p.phase))) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.x > w + 20) p.x = -15;
        if (p.x < -20) p.x = w + 15;
        if (p.y > h + 15) p.y = -10;
        if (p.y < -15) p.y = h + 10;
      }
    }

    for (let j = atmoState.splashes.length - 1; j >= 0; j--) {
      const s = atmoState.splashes[j];
      s.r += dt * 28;
      s.alpha -= dt * 0.85;
      if (s.alpha <= 0 || s.r >= s.maxR) {
        atmoState.splashes.splice(j, 1);
      } else {
        ctx.strokeStyle = 'rgba(203, 224, 242, ' + s.alpha + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, s.r, s.r * 0.35, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  function stepAtmosphere(ts) {
    if (!atmoState.canvas || !atmoState.ctx || atmoState.reducedMotion || isDocHidden()) {
      atmoState.rafId = null;
      return;
    }
    if (!atmoState.canvas.isConnected && typeof document !== 'undefined') {
      unmountAtmosphere();
      return;
    }
    const nowSec = ts * 0.001;
    const dt = atmoState.lastTs ? Math.min(0.05, Math.max(0.008, (ts - atmoState.lastTs) * 0.001)) : 0.016;
    atmoState.lastTs = ts;
    drawAtmosphereFrame(dt, nowSec);
    if (typeof requestAnimationFrame === 'function') {
      atmoState.rafId = requestAnimationFrame(stepAtmosphere);
    }
  }

  function unmountAtmosphere() {
    stopRafLoop();
    if (atmoState.resizeObserver) {
      atmoState.resizeObserver.disconnect();
      atmoState.resizeObserver = null;
    }
    if (atmoState.resizeBound && typeof window !== 'undefined') {
      window.removeEventListener('resize', syncCanvasResolution);
      atmoState.resizeBound = false;
    }
    if (atmoState.visBound && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      atmoState.visBound = false;
    }
    if (atmoState.motionMq && atmoState.motionHandler) {
      if (typeof atmoState.motionMq.removeEventListener === 'function') {
        atmoState.motionMq.removeEventListener('change', atmoState.motionHandler);
      } else if (typeof atmoState.motionMq.removeListener === 'function') {
        atmoState.motionMq.removeListener(atmoState.motionHandler);
      }
      atmoState.motionMq = null;
      atmoState.motionHandler = null;
    }
    atmoState.canvas = null;
    atmoState.ctx = null;
    atmoState.particles = [];
    atmoState.splashes = [];
  }

  function mountAtmosphere(canvasEl) {
    if (!canvasEl || typeof canvasEl.getContext !== 'function') return false;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return false;

    if (atmoState.canvas === canvasEl && atmoState.ctx === ctx) {
      syncCanvasResolution();
      atmoState.reducedMotion = isReducedMotion();
      if (atmoState.reducedMotion) {
        stopRafLoop();
        drawAtmosphereFrame(0.016, 0);
      } else {
        startRafLoop();
      }
      return true;
    }

    unmountAtmosphere();

    atmoState.canvas = canvasEl;
    atmoState.ctx = ctx;
    atmoState.lastTs = 0;
    atmoState.reducedMotion = isReducedMotion();
    syncCanvasResolution();
    rebuildParticles();

    if (typeof ResizeObserver === 'function') {
      atmoState.resizeObserver = new ResizeObserver(() => syncCanvasResolution());
      atmoState.resizeObserver.observe(canvasEl);
    } else if (typeof window !== 'undefined' && !atmoState.resizeBound) {
      window.addEventListener('resize', syncCanvasResolution);
      atmoState.resizeBound = true;
    }

    if (typeof document !== 'undefined' && !atmoState.visBound) {
      document.addEventListener('visibilitychange', onVisibilityChange);
      atmoState.visBound = true;
    }

    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      try {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const handler = (ev) => {
          atmoState.reducedMotion = !!ev.matches;
          if (atmoState.reducedMotion) {
            stopRafLoop();
            if (atmoState.ctx) drawAtmosphereFrame(0.016, 0);
          } else {
            startRafLoop();
          }
        };
        if (typeof mq.addEventListener === 'function') mq.addEventListener('change', handler);
        else if (typeof mq.addListener === 'function') mq.addListener(handler);
        atmoState.motionMq = mq;
        atmoState.motionHandler = handler;
      } catch (_) {}
    }

    drawAtmosphereFrame(0.016, 0);
    startRafLoop();
    return true;
  }

  function setAtmosphereMood(mood) {
    const nextMood = normMood(mood);
    if (atmoState.mood !== nextMood || atmoState.particles.length === 0) {
      atmoState.mood = nextMood;
      rebuildParticles();
    }
    if (atmoState.canvas && atmoState.ctx) {
      drawAtmosphereFrame(0.016, 0.25);
    }
  }

  function renderAtmosphereEffect(canvasEl, mood) {
    const mounted = mountAtmosphere(canvasEl);
    setAtmosphereMood(mood);
    return mounted;
  }

  function syncStageAtmosphere(mood) {
    if (typeof document === 'undefined') return;
    const stage = document.getElementById('vn-stage');
    const bgLayer = document.getElementById('vn-bg-layer');
    const host = stage || bgLayer;
    if (!host) return;

    let canvas = document.getElementById('vn-atmo-canvas');
    if (!canvas || canvas.parentNode !== host) {
      canvas = document.createElement('canvas');
      canvas.id = 'vn-atmo-canvas';
      canvas.className = 'vn-atmo-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;';
      if (bgLayer && bgLayer.parentNode === host) {
        bgLayer.insertAdjacentElement('afterend', canvas);
      } else {
        host.appendChild(canvas);
      }
    }
    renderAtmosphereEffect(canvas, mood);
  }

  root.VnArt = {
    EXPRESSIONS,
    EXPR_LABELS,
    characterPortraitHtml,
    sceneLayerHtml,
    hasSceneArt,
    sceneBlocking,
    mountAtmosphere,
    unmountAtmosphere,
    setAtmosphereMood,
    renderAtmosphereEffect
  };
})(typeof window !== 'undefined' ? window : globalThis);
