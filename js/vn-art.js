// Visual Novel art module: 7 detailed VN characters x 8 expressions, 6 graded scenes & live <canvas> weather engine.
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

  const SCENE_FILES = {
    misty_road: 'assets/bg_misty_road.jpg',
    country_kitchen: 'assets/bg_country_kitchen.jpg',
    grocery_porch: 'assets/bg_grocery_porch.jpg',
    tea_hill_rain: 'assets/bg_tea_hill_rain.jpg',
    frost_bridge: 'assets/bg_frost_bridge.jpg',
    town_hall: 'assets/bg_town_hall.jpg'
  };

  const PHOTO_GRADE_MAP = {
    tea_hill_rain: 'saturate(0.84) contrast(0.95) brightness(0.92) sepia(0.07)',
    frost_bridge: 'saturate(0.86) contrast(0.98) brightness(0.91) hue-rotate(-5deg)',
    town_hall: 'saturate(0.82) contrast(0.93) brightness(0.9) sepia(0.15)'
  };

  const MOOD_FILTERS = {
    dawn_mist: 'brightness(0.94) saturate(0.92)',
    warm_hearth: 'saturate(1.06) contrast(1.02)',
    night_hearth: 'brightness(0.86) contrast(1.05)',
    hospital: 'saturate(0.52) contrast(1.06) brightness(0.96)',
    rain: 'saturate(0.78) contrast(1.04) brightness(0.88)',
    frost_night: 'saturate(0.85) contrast(1.05) brightness(0.88)',
    dusk: 'saturate(1.04) sepia(0.08) brightness(0.95)',
    golden_dawn: 'saturate(1.06) sepia(0.1) brightness(1.0)',
    tense_day: 'saturate(0.82) contrast(1.06) brightness(0.92)',
    night: 'brightness(0.8) contrast(1.06) saturate(0.84)',
    mist: 'saturate(0.9) brightness(0.95)'
  };

  function normExpr(expr) {
    return EXPRESSIONS.includes(expr) ? expr : 'neutral';
  }

  // ---------------- Character Portrait Engine (7 characters x 8 expressions) ----------------

  function buildFaceExpression(uid, expr, eyeTop, eyeBot, browColor, isFeminine) {
    const e = normExpr(expr);
    const lashW = isFeminine ? 2.5 : 2.0;
    const lipBase = isFeminine ? '#9c4e44' : '#7a4538';
    const browW = isFeminine ? 2.1 : 2.7;

    let browL = 'M72 75 Q83 71 92 74';
    let browR = 'M108 74 Q117 71 128 75';
    let mouth = '<path d="M92 117.5 Q100 119.5 108 117.5" fill="none" stroke="' + lipBase + '" stroke-width="2.0" stroke-linecap="round"/>' +
      '<path d="M96 121.5 Q100 123 104 121.5" fill="none" stroke="#c8927d" stroke-width="1.15" stroke-linecap="round" opacity="0.6"/>';

    let eyeState = 'open';
    let pupilScale = 1;
    let irisShiftY = 0;
    let irisShiftX = 0;
    let lidTopCut = 0;
    let blushOpacity = 0.24;
    let foreheadShade = 0;
    let fx = '';

    if (e === 'warm') {
      browL = 'M71 73 Q82 68 92 73';
      browR = 'M108 73 Q118 68 129 73';
      eyeState = 'smile_soft';
      blushOpacity = 0.68;
      mouth = '<path d="M89 115 Q100 124 111 115" fill="none" stroke="' + lipBase + '" stroke-width="2.3" stroke-linecap="round"/>' +
        '<path d="M93 118 Q100 123 107 118" fill="#e5988b" opacity="0.32"/>';
      fx = '<circle cx="152" cy="58" r="2.2" fill="#fde68a" opacity="0.82"/>' +
        '<circle cx="160" cy="67" r="1.4" fill="#fde68a" opacity="0.65"/>';
    } else if (e === 'guarded') {
      browL = 'M70 76 L93 77';
      browR = 'M107 74 Q117 70 129 75';
      lidTopCut = 3.2;
      irisShiftX = -0.9;
      pupilScale = 0.9;
      blushOpacity = 0.1;
      foreheadShade = 0.24;
      mouth = '<path d="M90 118.5 L109 116.5" fill="none" stroke="' + lipBase + '" stroke-width="2.1" stroke-linecap="round"/>';
    } else if (e === 'hurt') {
      browL = 'M70 78 Q82 75 93 70';
      browR = 'M107 70 Q118 75 130 78';
      irisShiftY = 0.8;
      blushOpacity = 0.16;
      mouth = '<path d="M90 120 Q100 114.5 110 120" fill="none" stroke="' + lipBase + '" stroke-width="2.1" stroke-linecap="round"/>';
      fx = '<path d="M77 96 Q83 99 89 96" fill="none" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round" opacity="0.9"/>' +
        '<path d="M111 96 Q117 99 123 96" fill="none" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round" opacity="0.9"/>' +
        '<path d="M77 97 C75 103 75 108 77.5 110 C80 108 80 103 77 97 Z" fill="#7dd3fc" opacity="0.88"/>' +
        '<circle cx="77" cy="105" r="0.8" fill="#ffffff" opacity="0.9"/>';
    } else if (e === 'angry') {
      browL = 'M70 71 L94 80';
      browR = 'M106 80 L130 71';
      lidTopCut = 2.8;
      pupilScale = 0.76;
      blushOpacity = 0.1;
      foreheadShade = 0.56;
      mouth = '<path d="M89 120.5 Q100 115.5 111 120.5" fill="none" stroke="#5c2018" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M96 123.5 Q100 122 104 123.5" fill="none" stroke="#995b4b" stroke-width="1.2" stroke-linecap="round"/>';
      fx = '<path d="M97 74 L97 79 M103 74 L103 79" stroke="#6b3e2e" stroke-width="1.3" stroke-linecap="round" opacity="0.75"/>' +
        '<path d="M133 63 L139 59 M136 67 L143 66" stroke="#f87171" stroke-width="1.7" stroke-linecap="round" opacity="0.82"/>';
    } else if (e === 'anxious') {
      browL = 'M71 78 Q82 72 93 71';
      browR = 'M107 71 Q118 72 129 78';
      pupilScale = 0.68;
      irisShiftY = -0.3;
      blushOpacity = 0.08;
      mouth = '<path d="M91 118 Q95.5 115.5 100 118 Q104.5 120.5 109 117.5" fill="none" stroke="' + lipBase + '" stroke-width="2.1" stroke-linecap="round"/>';
      fx = '<path d="M132 74 C136.5 81 136.5 87 132 89.5 C127.5 87 127.5 81 132 74 Z" fill="#bae6fd" stroke="#60a5fa" stroke-width="0.7" opacity="0.92"/>' +
        '<circle cx="131" cy="83" r="1.1" fill="#ffffff" opacity="0.95"/>';
    } else if (e === 'tired') {
      browL = 'M71 77 Q82 75 93 76';
      browR = 'M107 76 Q118 75 129 77';
      lidTopCut = 4.5;
      irisShiftY = 0.9;
      pupilScale = 0.85;
      blushOpacity = 0.06;
      foreheadShade = 0.22;
      mouth = '<path d="M92 118.5 Q100 116.5 108 119.8" fill="none" stroke="' + lipBase + '" stroke-width="2" stroke-linecap="round"/>';
      fx = '<ellipse cx="83" cy="96.5" rx="7.5" ry="3.2" fill="url(#tiredBag_' + uid + ')"/>' +
        '<ellipse cx="117" cy="96.5" rx="7.5" ry="3.2" fill="url(#tiredBag_' + uid + ')"/>' +
        '<path d="M76 96 Q83 99.5 90 96 M110 96 Q117 99.5 124 96" fill="none" stroke="#64748b" stroke-width="1.3" opacity="0.65"/>';
    } else if (e === 'determined') {
      browL = 'M71 73 L94 77';
      browR = 'M106 77 L129 73';
      lidTopCut = 1.4;
      pupilScale = 0.94;
      blushOpacity = 0.22;
      mouth = '<path d="M91 118 Q100 116.5 109 117.5" fill="none" stroke="#5c2d21" stroke-width="2.4" stroke-linecap="round"/>';
    }

    let eyesHtml = '';
    if (eyeState === 'smile_soft') {
      eyesHtml =
        '<path d="M75 88.5 Q83 80 91 88.5 Q83 83.8 75 88.5 Z" fill="#241914"/>' +
        '<path d="M109 88.5 Q117 80 125 88.5 Q117 83.8 109 88.5 Z" fill="#241914"/>' +
        '<path d="M77 92 Q83 89 89 92" fill="none" stroke="#b98667" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>' +
        '<path d="M111 92 Q117 89 123 92" fill="none" stroke="#b98667" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>';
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
      eyesHtml = renderOneEye(83) + renderOneEye(117);
    }

    const blushHtml = '<ellipse cx="73" cy="103" rx="8.5" ry="4.4" fill="url(#blush_' + uid + ')" opacity="' + blushOpacity + '"/>' +
      '<ellipse cx="127" cy="103" rx="8.5" ry="4.4" fill="url(#blush_' + uid + ')" opacity="' + blushOpacity + '"/>';

    const shadeHtml = foreheadShade > 0
      ? '<path d="M62 49 Q100 44 138 49 L139 88 Q100 84 61 88 Z" fill="url(#gloom_' + uid + ')" opacity="' + foreheadShade + '"/>'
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

  function cunMucPortrait(expr) {
    const e = normExpr(expr);
    const uid = 'cun_muc_' + e;
    const earL = e === 'guarded' || e === 'angry' || e === 'determined'
      ? 'transform="rotate(9 64 56)"'
      : e === 'hurt' || e === 'tired' || e === 'anxious'
        ? 'transform="rotate(-14 64 56) translate(0,4)"'
        : 'transform="rotate(-2 64 56)"';
    const earR = e === 'guarded' || e === 'angry' || e === 'determined'
      ? 'transform="rotate(-9 136 56)"'
      : e === 'hurt' || e === 'tired' || e === 'anxious'
        ? 'transform="rotate(14 136 56) translate(0,4)"'
        : 'transform="rotate(2 136 56)"';

    let dogEyes = '';
    if (e === 'warm') {
      dogEyes = '<path d="M74 88.5 Q82 80 90 88.5 Q82 84 74 88.5 Z" fill="#fde68a"/>' +
        '<path d="M110 88.5 Q118 80 126 88.5 Q118 84 110 88.5 Z" fill="#fde68a"/>';
    } else if (e === 'tired') {
      dogEyes = '<ellipse cx="82" cy="89" rx="5.4" ry="3.2" fill="#d97706"/><ellipse cx="118" cy="89" rx="5.4" ry="3.2" fill="#d97706"/>' +
        '<circle cx="82" cy="89.5" r="2.1" fill="#0f172a"/><circle cx="118" cy="89.5" r="2.1" fill="#0f172a"/>' +
        '<line x1="75" y1="86" x2="89" y2="87.5" stroke="#111827" stroke-width="2.4"/>' +
        '<line x1="111" y1="87.5" x2="125" y2="86" stroke="#111827" stroke-width="2.4"/>';
    } else if (e === 'angry' || e === 'guarded') {
      dogEyes = '<path d="M75 88 Q82 83 89 88 Q89 94 82 94 Q75 94 75 88 Z" fill="#fef08a"/>' +
        '<path d="M111 88 Q118 83 125 88 Q125 94 118 94 Q111 94 111 88 Z" fill="#fef08a"/>' +
        '<circle cx="82" cy="89" r="2.3" fill="#090d16"/><circle cx="118" cy="89" r="2.3" fill="#090d16"/>' +
        '<circle cx="80.8" cy="87.4" r="1.1" fill="#fff"/><circle cx="116.8" cy="87.4" r="1.1" fill="#fff"/>' +
        '<path d="M73 82 L90 86.5 M127 82 L110 86.5" stroke="#0b0f17" stroke-width="2.8" stroke-linecap="round"/>';
    } else if (e === 'determined') {
      dogEyes = '<ellipse cx="82" cy="88" rx="5.6" ry="5" fill="#fde68a"/><ellipse cx="118" cy="88" rx="5.6" ry="5" fill="#fde68a"/>' +
        '<circle cx="82" cy="88.2" r="3" fill="#0b0f17"/><circle cx="118" cy="88.2" r="3" fill="#0b0f17"/>' +
        '<circle cx="80" cy="86" r="1.8" fill="#fff"/><circle cx="116" cy="86" r="1.8" fill="#fff"/>' +
        '<path d="M74 82 L90 85 M126 82 L110 85" stroke="#111827" stroke-width="2.2" stroke-linecap="round"/>';
    } else {
      const rEye = e === 'anxious' ? 5.9 : 5.4;
      const rPupil = e === 'anxious' ? 2.1 : 3.2;
      dogEyes = '<circle cx="82" cy="88" r="' + rEye + '" fill="#fef3c7"/><circle cx="118" cy="88" r="' + rEye + '" fill="#fef3c7"/>' +
        '<circle cx="82" cy="88.3" r="' + rPupil + '" fill="#0b0f17"/><circle cx="118" cy="88.3" r="' + rPupil + '" fill="#0b0f17"/>' +
        '<circle cx="80.2" cy="86.2" r="1.6" fill="#fff"/><circle cx="116.2" cy="86.2" r="1.6" fill="#fff"/>';
    }

    let mouth = '<path d="M92 115 Q100 119 108 115" fill="none" stroke="#9ca3af" stroke-width="2.2" stroke-linecap="round"/>';
    if (e === 'warm') {
      mouth = '<path d="M88 112 Q100 123 112 112" fill="none" stroke="#e5e7eb" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M94 116 Q100 129 106 116 Z" fill="#fb7185" stroke="#e11d48" stroke-width="1"/>';
    } else if (e === 'angry') {
      mouth = '<path d="M87 117 L93 112 L100 117 L107 112 L113 117" fill="none" stroke="#f3f4f6" stroke-width="2.3" stroke-linejoin="round"/>';
    } else if (e === 'hurt' || e === 'anxious') {
      mouth = '<path d="M91 118 Q100 113 109 118" fill="none" stroke="#9ca3af" stroke-width="2.1" stroke-linecap="round"/>';
    } else if (e === 'determined') {
      mouth = '<path d="M90 116 L110 116" fill="none" stroke="#cbd5e1" stroke-width="2.3" stroke-linecap="round"/>';
    }

    const extraFx = e === 'hurt'
      ? '<path d="M77 95 C75 101 76 105 78 106 C80 105 80 101 77 95 Z" fill="#7dd3fc" opacity="0.88"/>'
      : e === 'anxious'
        ? '<path d="M136 74 C140 80 140 86 136 88 C132 86 132 80 136 74 Z" fill="#bae6fd" opacity="0.88"/>'
        : '';

    const browShift = (e === 'angry' || e === 'guarded' || e === 'determined') ? 3 : 0;

    return '<svg class="vn-portrait-svg expr-' + e + '" viewBox="0 0 200 220" role="img" aria-label="Cún Mực">' +
      '<defs>' +
        '<linearGradient id="fur_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#374151"/><stop offset="55%" stop-color="#1f2937"/><stop offset="100%" stop-color="#111827"/></linearGradient>' +
        '<radialGradient id="muzzle_' + uid + '" cx="0.5" cy="0.35" r="0.65"><stop offset="0%" stop-color="#6b7280"/><stop offset="100%" stop-color="#374151"/></radialGradient>' +
        '<linearGradient id="collar_' + uid + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#7f1d1d"/><stop offset="50%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient>' +
      '</defs>' +
      '<path d="M40 220 Q46 168 68 148 Q100 134 132 148 Q154 168 160 220 Z" fill="url(#fur_' + uid + ')" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>' +
      '<path d="M84 156 Q100 198 116 156 Q100 166 84 156 Z" fill="#e5e7eb" opacity="0.16"/>' +
      '<path d="M126 172 L139 182" stroke="#9ca3af" stroke-width="1.3" opacity="0.45" stroke-linecap="round"/>' +
      '<path d="M68 148 Q100 164 132 148 L128 158 Q100 173 72 158 Z" fill="url(#collar_' + uid + ')"/>' +
      '<circle cx="100" cy="166" r="6.5" fill="#d97706" stroke="#fde68a" stroke-width="1.2"/>' +
      '<g ' + earL + '><path d="M60 52 Q42 54 38 98 Q56 96 72 80 Z" fill="#0f172a"/><path d="M57 62 Q48 70 46 90 Q57 88 64 78 Z" fill="#374151" opacity="0.65"/></g>' +
      '<g ' + earR + '><path d="M140 52 Q158 54 162 98 Q144 96 128 80 Z" fill="#0f172a"/><path d="M143 62 Q152 70 154 90 Q143 88 136 78 Z" fill="#374151" opacity="0.65"/></g>' +
      '<path d="M56 92 Q56 50 100 48 Q144 50 144 92 Q144 134 100 138 Q56 134 56 92 Z" fill="url(#fur_' + uid + ')" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>' +
      '<ellipse cx="82" cy="' + (74 + browShift) + '" rx="8.5" ry="4.4" fill="#d97706" transform="rotate(' + (-10 + browShift * 4) + ' 82 ' + (74 + browShift) + ')"/>' +
      '<ellipse cx="118" cy="' + (74 + browShift) + '" rx="8.5" ry="4.4" fill="#d97706" transform="rotate(' + (10 - browShift * 4) + ' 118 ' + (74 + browShift) + ')"/>' +
      '<ellipse cx="100" cy="110" rx="23" ry="17" fill="url(#muzzle_' + uid + ')"/>' +
      '<ellipse cx="100" cy="100" rx="9" ry="6.5" fill="#030712"/>' +
      '<ellipse cx="97.5" cy="98" rx="3" ry="1.5" fill="#9ca3af" opacity="0.65"/>' +
      '<line x1="100" y1="106" x2="100" y2="115" stroke="#111827" stroke-width="1.8"/>' +
      dogEyes + mouth + extraFx +
      '</svg>';
  }

  const HUMAN_SPECS = {
    minh: {
      label: 'Phạm Quang Minh',
      fem: false,
      skinLight: '#f6d6b8', skinMid: '#e8bc96', skinDark: '#cc986f',
      eyeTop: '#1f1612', eyeBot: '#543b2e', brow: '#231c19',
      hairLight: '#3b3330', hairDark: '#1b1715',
      facePath: 'M59 76 Q58 106 70 123 Q84 139 100 141 Q116 139 130 123 Q142 106 141 76 Q140 46 100 46 Q60 46 59 76 Z',
      neckW: 25,
      outfit: (uid) =>
        '<path d="M24 176 Q55 152 100 149 Q145 152 176 176 L186 220 L14 220 Z" fill="url(#jacket_' + uid + ')"/>' +
        '<path d="M78 150 L100 198 L122 150 Z" fill="#eceae2"/>' +
        '<path d="M84 150 Q100 165 116 150" fill="none" stroke="#d4cfc2" stroke-width="2"/>' +
        '<path d="M62 156 L86 202 L100 184 L114 202 L138 156" fill="none" stroke="#1b3428" stroke-width="3.6" stroke-linejoin="round"/>' +
        '<line x1="100" y1="196" x2="100" y2="220" stroke="#13251d" stroke-width="2.2"/>' +
        '<path d="M38 188 Q52 176 62 194 M162 188 Q148 176 138 194" fill="none" stroke="#193025" stroke-width="1.8" opacity="0.7"/>',
      extraDefs: (uid) =>
        '<linearGradient id="jacket_' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3c6b54"/><stop offset="55%" stop-color="#284939"/><stop offset="100%" stop-color="#172b22"/></linearGradient>',
      backHair: (uid) =>
        '<path d="M52 86 Q49 34 100 30 Q151 34 148 86 Q146 98 140 104 L60 104 Q54 98 52 86 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M54 80 Q58 40 100 38 Q142 40 146 78 Q138 56 126 62 Q115 47 101 66 Q94 49 78 68 Q67 56 54 80 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M72 48 Q100 41 128 50" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="3.2" stroke-linecap="round"/>',
      extra: ''
    },

    me_lan: {
      label: 'Bà Nguyễn Thị Lan',
      fem: true,
      skinLight: '#f0d4b8', skinMid: '#e1bc98', skinDark: '#c59974',
      eyeTop: '#2c201a', eyeBot: '#5c4235', brow: '#4a4542',
      hairLight: '#737982', hairDark: '#3c4047',
      facePath: 'M61 77 Q60 106 72 122 Q86 137 100 139 Q114 137 128 122 Q140 106 139 77 Q138 48 100 48 Q62 48 61 77 Z',
      neckW: 22,
      outfit: (uid) =>
        '<path d="M28 176 Q60 152 100 150 Q140 152 172 176 L182 220 L18 220 Z" fill="url(#cloth_' + uid + ')"/>' +
        '<path d="M78 151 Q100 168 122 151 L126 168 Q100 184 74 168 Z" fill="#efe6d8"/>' +
        '<path d="M68 156 Q100 188 132 156 Q128 184 100 198 Q72 184 68 156 Z" fill="#d9c4aa" stroke="#bfa484" stroke-width="1.2"/>' +
        '<path d="M84 176 Q100 186 116 176" fill="none" stroke="#b69878" stroke-width="1.5" opacity="0.8"/>',
      extraDefs: (uid) =>
        '<linearGradient id="cloth_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#966246"/><stop offset="100%" stop-color="#5d3826"/></linearGradient>',
      backHair: (uid) =>
        '<circle cx="100" cy="31" r="15.5" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M53 84 Q51 39 100 35 Q149 39 147 84 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M55 77 Q76 44 100 54 Q124 44 145 77 Q128 57 100 58 Q72 57 55 77 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M68 58 Q84 48 97 53 M132 58 Q116 48 103 53" fill="none" stroke="#d1d5db" stroke-width="1.3" opacity="0.6" stroke-linecap="round"/>',
      extra:
        '<path d="M90 107 Q86 113 85 119 M110 107 Q114 113 115 119" fill="none" stroke="#b98e6b" stroke-width="1.05" opacity="0.52" stroke-linecap="round"/>'
    },

    thao_vy: {
      label: 'Trần Thảo Vy',
      fem: true,
      skinLight: '#f2ccb0', skinMid: '#e3b28e', skinDark: '#c58b64',
      eyeTop: '#261813', eyeBot: '#5c3c2e', brow: '#261a16',
      hairLight: '#3d2a23', hairDark: '#1c120f',
      facePath: 'M62 76 Q61 104 73 121 Q86 136 100 138 Q114 136 127 121 Q139 104 138 76 Q137 47 100 47 Q63 47 62 76 Z',
      neckW: 20,
      outfit: (uid) =>
        '<path d="M28 174 Q60 152 100 149 Q140 152 172 174 L182 220 L18 220 Z" fill="url(#shirt_' + uid + ')"/>' +
        '<path d="M80 150 L100 182 L120 150 Z" fill="#fef3c7"/>' +
        '<path d="M74 151 L96 176 L86 184 L68 158 Z" fill="#4f834a" stroke="#2c4e29" stroke-width="1.2"/>' +
        '<path d="M126 151 L104 176 L114 184 L132 158 Z" fill="#4f834a" stroke="#2c4e29" stroke-width="1.2"/>' +
        '<rect x="116" y="186" width="22" height="24" rx="2" fill="#325b2f" opacity="0.7"/>' +
        '<line x1="127" y1="178" x2="127" y2="192" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M46 164 L72 220 L82 220 L58 160 Z" fill="#7c5334" stroke="#4e311d" stroke-width="1.2"/>',
      extraDefs: (uid) =>
        '<linearGradient id="shirt_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4e8048"/><stop offset="100%" stop-color="#2c4f28"/></linearGradient>',
      backHair: (uid) =>
        '<path d="M121 37 Q152 44 158 88 Q162 122 146 146 Q137 124 139 92 Q134 58 117 46 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M114 39 Q121 34 127 42" fill="none" stroke="#111827" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M55 82 Q55 37 100 35 Q145 37 145 82 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M56 78 Q66 42 100 42 Q134 42 144 78 Q128 57 110 62 Q97 49 84 62 Q68 57 56 78 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M59 80 Q56 95 61 108 M141 80 Q144 95 139 108" fill="none" stroke="#2a1d19" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M74 49 Q100 43 126 49" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2.8" stroke-linecap="round"/>',
      extra: ''
    },

    khanh_pho: {
      label: 'Lê Quốc Khánh',
      fem: false,
      skinLight: '#f6d4b5', skinMid: '#e8bc96', skinDark: '#c9946c',
      eyeTop: '#16141d', eyeBot: '#463f5c', brow: '#18161f',
      hairLight: '#333042', hairDark: '#12101a',
      facePath: 'M60 75 Q59 105 70 123 Q85 138 100 140 Q115 138 130 123 Q141 105 140 75 Q139 46 100 46 Q61 46 60 75 Z',
      neckW: 24,
      outfit: (uid) =>
        '<path d="M24 174 Q56 150 100 148 Q144 150 176 174 L186 220 L14 220 Z" fill="url(#suit_' + uid + ')"/>' +
        '<path d="M78 150 L100 198 L122 150 Z" fill="#f8fafc"/>' +
        '<path d="M79 149 L97 166 L100 158 L103 166 L121 149" fill="none" stroke="#cbd5e1" stroke-width="1.8"/>' +
        '<polygon points="96,162 104,162 102,200 100,206 98,200" fill="#881337"/>' +
        '<polygon points="95,157 105,157 103,164 97,164" fill="#9f1239"/>' +
        '<path d="M68 150 L92 200 L82 200 L58 158 Z" fill="#1e1b2e"/>' +
        '<path d="M132 150 L108 200 L118 200 L142 158 Z" fill="#1e1b2e"/>' +
        '<polygon points="130,192 146,188 144,195 132,197" fill="#f8fafc" opacity="0.85"/>',
      extraDefs: (uid) =>
        '<linearGradient id="suit_' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#453e5c"/><stop offset="60%" stop-color="#2d283f"/><stop offset="100%" stop-color="#191626"/></linearGradient>',
      backHair: (uid) =>
        '<path d="M55 76 Q57 31 101 29 Q145 32 145 76 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M55 73 Q65 32 114 34 Q143 37 144 72 Q128 46 98 52 Q76 45 55 73 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M74 42 Q106 36 130 46" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>',
      extra: ''
    },

    chu_bay: {
      label: 'Ông Bảy Hùng',
      fem: false,
      skinLight: '#e3b891', skinMid: '#cf9b71', skinDark: '#ae7950',
      eyeTop: '#211914', eyeBot: '#4f3a2c', brow: '#3a3532',
      hairLight: '#6b6763', hairDark: '#34312e',
      facePath: 'M59 76 Q58 106 68 124 Q82 139 100 140 Q118 139 132 124 Q142 106 141 76 Q140 47 100 47 Q60 47 59 76 Z',
      neckW: 27,
      outfit: (uid) =>
        '<path d="M24 176 Q56 151 100 149 Q144 151 176 176 L186 220 L14 220 Z" fill="url(#polo_' + uid + ')"/>' +
        '<path d="M76 150 L100 184 L124 150 Z" fill="#eadbc5"/>' +
        '<path d="M74 150 L96 168 L84 178 L66 156 Z" fill="#5b4029" stroke="#3c2817" stroke-width="1.2"/>' +
        '<path d="M126 150 L104 168 L116 178 L134 156 Z" fill="#5b4029" stroke="#3c2817" stroke-width="1.2"/>' +
        '<line x1="100" y1="168" x2="100" y2="196" stroke="#8c6d4f" stroke-width="2"/>' +
        '<circle cx="100" cy="176" r="2" fill="#f3f4f6"/><circle cx="100" cy="187" r="2" fill="#f3f4f6"/>',
      extraDefs: (uid) =>
        '<linearGradient id="polo_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#805c3c"/><stop offset="100%" stop-color="#4e3520"/></linearGradient>',
      backHair: (uid) =>
        '<path d="M54 78 Q55 39 100 35 Q145 39 146 78 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M56 71 Q74 45 100 47 Q126 45 144 71 Q124 54 100 54 Q76 54 56 71 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M84 63 Q100 61 116 63" fill="none" stroke="#9d6d49" stroke-width="1" opacity="0.5"/>',
      extra:
        '<path d="M88 112 Q100 109 112 112" fill="none" stroke="#3d3834" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M90 107 Q85 113 84 120 M110 107 Q115 113 116 120" fill="none" stroke="#9e6d47" stroke-width="1.1" opacity="0.52" stroke-linecap="round"/>'
    },

    co_hai: {
      label: 'Bà Hai Hạnh',
      fem: true,
      skinLight: '#f1cfb2', skinMid: '#e0b592', skinDark: '#bf8e68',
      eyeTop: '#261d19', eyeBot: '#574036', brow: '#4a4340',
      hairLight: '#6b6562', hairDark: '#2f2b29',
      facePath: 'M61 77 Q60 105 72 122 Q86 137 100 139 Q114 137 128 122 Q140 105 139 77 Q138 48 100 48 Q62 48 61 77 Z',
      neckW: 21,
      outfit: (uid) =>
        '<path d="M28 176 Q60 152 100 150 Q140 152 172 176 L182 220 L18 220 Z" fill="url(#cohai_' + uid + ')"/>' +
        '<path d="M75 152 Q100 176 125 152" fill="none" stroke="#fef3c7" stroke-width="5.5" stroke-linecap="round"/>' +
        '<path d="M79 156 Q100 173 121 156" fill="none" stroke="#d97706" stroke-width="1.1" stroke-dasharray="3,4" opacity="0.5"/>' +
        '<path d="M98 172 L96 220" fill="none" stroke="#57261f" stroke-width="1.6" opacity="0.7"/>',
      extraDefs: (uid) =>
        '<linearGradient id="cohai_' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8f4538"/><stop offset="100%" stop-color="#57251e"/></linearGradient>',
      backHair: (uid) =>
        '<circle cx="58" cy="109" r="13.5" fill="url(#hair_' + uid + ')"/>' +
        '<line x1="43" y1="104" x2="67" y2="114" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="42" cy="103.5" r="2.6" fill="#d97706"/>' +
        '<path d="M53 81 Q54 37 100 35 Q146 37 147 81 Z" fill="url(#hair_' + uid + ')"/>',
      frontHair: (uid) =>
        '<path d="M55 77 Q77 45 100 54 Q123 45 145 77 Q123 56 100 57 Q77 56 55 77 Z" fill="url(#hair_' + uid + ')"/>' +
        '<path d="M68 57 Q82 49 95 54 M132 57 Q118 49 105 54" fill="none" stroke="#d6d3d1" stroke-width="1.2" opacity="0.55" stroke-linecap="round"/>',
      extra:
        '<circle cx="83" cy="90" r="11.2" fill="rgba(255,255,255,0.08)" stroke="#78350f" stroke-width="1.9"/>' +
        '<circle cx="117" cy="90" r="11.2" fill="rgba(255,255,255,0.08)" stroke="#78350f" stroke-width="1.9"/>' +
        '<path d="M94.2 89.5 Q100 87 105.8 89.5" fill="none" stroke="#78350f" stroke-width="1.9"/>' +
        '<line x1="60" y1="86" x2="72" y2="89" stroke="#78350f" stroke-width="1.5"/>' +
        '<line x1="140" y1="86" x2="128" y2="89" stroke="#78350f" stroke-width="1.5"/>' +
        '<path d="M77 83 L81 87 M111 83 L115 87" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.45"/>'
    }
  };

  function characterPortraitHtml(charId, expr = 'neutral') {
    const e = normExpr(expr);
    if (charId === 'cun_muc') return cunMucPortrait(e);

    const sp = HUMAN_SPECS[charId] || HUMAN_SPECS.minh;
    const uid = (HUMAN_SPECS[charId] ? charId : 'minh') + '_' + e;
    const neckX = 100 - sp.neckW / 2;
    const exprSvg = buildFaceExpression(uid, e, sp.eyeTop, sp.eyeBot, sp.brow, sp.fem);

    return '<svg class="vn-portrait-svg expr-' + e + '" viewBox="0 0 200 220" role="img" aria-label="' + sp.label + '">' +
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
        '<linearGradient id="rim_' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#fde68a" stop-opacity="0.34"/>' +
          '<stop offset="100%" stop-color="#93c5fd" stop-opacity="0.14"/>' +
        '</linearGradient>' +
        sp.extraDefs(uid) +
        exprSvg.defs +
      '</defs>' +
      sp.backHair(uid) +
      sp.outfit(uid) +
      '<rect x="' + neckX + '" y="128" width="' + sp.neckW + '" height="30" rx="9" fill="' + sp.skinMid + '"/>' +
      '<path d="M' + neckX + ' 133 Q100 148 ' + (neckX + sp.neckW) + ' 133 L' + (neckX + sp.neckW) + ' 142 Q100 153 ' + neckX + ' 142 Z" fill="' + sp.skinDark + '" opacity="0.68"/>' +
      '<circle cx="58" cy="94" r="7.5" fill="' + sp.skinMid + '"/><path d="M56 91 Q59 94 57 98" fill="none" stroke="' + sp.skinDark + '" stroke-width="1.2"/>' +
      '<circle cx="142" cy="94" r="7.5" fill="' + sp.skinMid + '"/><path d="M144 91 Q141 94 143 98" fill="none" stroke="' + sp.skinDark + '" stroke-width="1.2"/>' +
      '<path d="' + sp.facePath + '" fill="url(#skin_' + uid + ')" stroke="url(#rim_' + uid + ')" stroke-width="1.3"/>' +
      '<path d="M99 91 L96.5 104.5 Q99.5 106.8 102.5 105.2" fill="none" stroke="' + sp.skinDark + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M99.5 92 L98.5 101" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.28" stroke-linecap="round"/>' +
      exprSvg.body +
      sp.frontHair(uid) +
      sp.extra +
      '</svg>';
  }

  // ---------------- Scene Layer & Artistic Blending ----------------

  function sceneLayerHtml(bgKey, mood) {
    const key = SCENE_FILES[bgKey] ? bgKey : 'misty_road';
    const m = mood || 'mist';
    const baseGrade = PHOTO_GRADE_MAP[key] || '';
    const moodGrade = MOOD_FILTERS[m] || '';
    const combinedFilter = [baseGrade, moodGrade].filter(Boolean).join(' ');
    const imgStyle = combinedFilter ? ' style="filter:' + combinedFilter + '"' : '';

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

    return '<img class="vn-bg-img scene-' + key + '" src="' + SCENE_FILES[key] + '" alt="' + key + '"' + imgStyle + '/>' +
      '<div class="vn-vignette" style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg, rgba(10,16,24,0.48) 0%, rgba(10,16,24,0) 24%), radial-gradient(ellipse at 50% 45%, transparent 48%, rgba(8,12,18,0.52) 100%);"></div>' +
      atmoTint +
      '<div class="vn-mood-overlay mood-' + m + '"></div>';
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
    resizeBound: false
  };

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
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        g.addColorStop(0, 'rgba(' + p.rgb + ', ' + lifeAlpha + ')');
        g.addColorStop(1, 'rgba(' + p.rgb + ', 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();

        if (p.y < -15) ps[i] = seedParticle(atmoState.mood, w, h, false);
      } else if (p.kind === 'frost') {
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(nowSec * 1.4 + p.phase) * 10) * dt;
        const twinkle = 0.65 + 0.35 * Math.sin(nowSec * 2.5 + p.phase);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.6);
        g.addColorStop(0, 'rgba(224, 242, 254, ' + (p.alpha * twinkle) + ')');
        g.addColorStop(1, 'rgba(186, 230, 253, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
        ctx.fill();

        if (p.y > h + 15) ps[i] = seedParticle('frost_night', w, h, false);
      } else if (p.kind === 'pollen') {
        p.x += (p.vx + Math.cos(nowSec * 0.9 + p.phase) * 8) * dt;
        p.y += (p.vy + Math.sin(nowSec * 1.2 + p.phase) * 8) * dt;
        const glow = 0.55 + 0.45 * Math.sin(nowSec * 2 + p.phase);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.8);
        g.addColorStop(0, 'rgba(254, 240, 138, ' + (p.alpha * glow) + ')');
        g.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.8, 0, Math.PI * 2);
        ctx.fill();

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
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.rx);
        g.addColorStop(0, 'rgba(' + p.rgb + ', ' + p.alpha + ')');
        g.addColorStop(1, 'rgba(' + p.rgb + ', 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, p.rx, 0, Math.PI * 2);
        ctx.fill();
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
    if (!atmoState.canvas || !atmoState.ctx) {
      atmoState.rafId = null;
      return;
    }
    if (!atmoState.canvas.isConnected && typeof document !== 'undefined') {
      atmoState.rafId = null;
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

  function mountAtmosphere(canvasEl) {
    if (!canvasEl || typeof canvasEl.getContext !== 'function') return false;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return false;

    if (atmoState.canvas === canvasEl && atmoState.ctx === ctx) {
      syncCanvasResolution();
      if (!atmoState.rafId && typeof requestAnimationFrame === 'function') {
        atmoState.rafId = requestAnimationFrame(stepAtmosphere);
      }
      return true;
    }

    if (atmoState.rafId && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(atmoState.rafId);
      atmoState.rafId = null;
    }
    if (atmoState.resizeObserver) {
      atmoState.resizeObserver.disconnect();
      atmoState.resizeObserver = null;
    }

    atmoState.canvas = canvasEl;
    atmoState.ctx = ctx;
    atmoState.lastTs = 0;
    syncCanvasResolution();
    rebuildParticles();

    if (typeof ResizeObserver === 'function') {
      atmoState.resizeObserver = new ResizeObserver(() => syncCanvasResolution());
      atmoState.resizeObserver.observe(canvasEl);
    } else if (typeof window !== 'undefined' && !atmoState.resizeBound) {
      window.addEventListener('resize', syncCanvasResolution);
      atmoState.resizeBound = true;
    }

    drawAtmosphereFrame(0.016, 0);
    if (typeof requestAnimationFrame === 'function') {
      atmoState.rafId = requestAnimationFrame(stepAtmosphere);
    }
    return true;
  }

  function setAtmosphereMood(mood) {
    const nextMood = mood || 'mist';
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
    mountAtmosphere,
    setAtmosphereMood,
    renderAtmosphereEffect
  };
})(typeof window !== 'undefined' ? window : globalThis);
