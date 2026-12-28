/* ALISON LOW — bespoke AI Advertising & Social Media editorial plate renderer.
   Palette: obsidian black (#0E0D0B), champagne gold (#C8A96A / #967536), warm cream (#F5F0E6 / #EAE2D1).
   Exposes window.MEDIA and window.Plates. */
(function () {
  var SANS = '"Inter Tight","Helvetica Neue",Helvetica,Arial,sans-serif';
  var SERIF = '"Cormorant Garamond",Georgia,serif';
  var C = {
    black: '#0E0D0B',
    ink2: '#1C1915',
    gold: '#C8A96A',
    goldDeep: '#967536',
    cream: '#F5F0E6',
    surface: '#EAE2D1',
    muted: '#6C6150',
    rule: 'rgba(14,13,11,0.18)',
    ruleGold: 'rgba(200,169,106,0.42)'
  };

  /* ---------------- manifest ---------------- */
  var MEDIA = {};
  function add(key, motif, variant, ratio, alt) {
    MEDIA[key] = { imageUrl: null, motif: motif, variant: variant, ratio: ratio, alt: alt };
  }

  add('sere-hero', 'sere', 0, 4 / 5, 'Maison Séré serum bottle hero visual');
  add('sere-hooks', 'hooks', 0, 3 / 4, 'AI hook testing bank mapping review phrases to opening lines');
  add('sere-feed', 'socialgrid', 0, 16 / 10, 'Curated Instagram & Reels paid social creative grid');
  add('sere-matrix', 'matrix', 0, 4 / 3, 'Three-language creative localization matrix (EN / ZH / MS)');
  add('sere-funnel', 'funnel', 0, 4 / 5, 'Cold-to-repeat skincare paid social conversion funnel');
  add('sere-roas', 'chart', 0, 4 / 3, 'Nine-month blended ROAS and CPA reduction trajectory');
  add('sere-reel', 'reel', 0, 16 / 10, 'High-retention short-form vertical ad storyboard');

  add('harbour-hero', 'harbour', 0, 1, 'Harbour House Suites twilight lounge visual');
  add('harbour-cities', 'matrix', 1, 16 / 10, 'Six feeder-city dynamic search & social messaging matrix');
  add('harbour-funnel', 'funnel', 1, 4 / 5, 'Direct booking funnel shifting guests away from OTAs');
  add('harbour-search', 'hooks', 1, 4 / 3, 'High-intent Google PMax and branded search defense copy');
  add('harbour-occupancy', 'chart', 1, 4 / 5, 'Occupancy-synced ad spend pacing vs. ADR protection');
  add('harbour-reel', 'reel', 1, 4 / 3, 'Architectural retreat reel sequence for cold feeder traffic');
  add('harbour-calendar', 'socialgrid', 1, 16 / 10, 'Seasonal holiday calendar trigger map across six hubs');

  add('roast-hero', 'roast', 0, 4 / 3, 'Nordic Roast matte black tin and espresso visual');
  add('roast-calendar', 'socialgrid', 2, 16 / 10, 'One-shoot to 28-asset monthly social publishing cadence');
  add('roast-grid', 'hooks', 2, 1, 'Educational brew-ratio carousel covers for Instagram saves');
  add('roast-dm', 'funnel', 2, 3 / 4, 'Comment-to-DM brew guide lead capture flow');
  add('roast-ads', 'matrix', 2, 4 / 5, 'Subscription retargeting creative angle grid');
  add('roast-retention', 'chart', 2, 4 / 3, 'Monthly active coffee subscriptions rising +178% in 6 months');
  add('roast-cohort', 'reel', 2, 16 / 10, 'Micro-lot drop video pacing and roast-day story arc');

  add('velour-hero', 'velour', 0, 3 / 4, 'Velour double-height penthouse living room visual');
  add('velour-scoring', 'matrix', 3, 16 / 10, 'AI buyer qualification and intent scoring rubric');
  add('velour-creative', 'hooks', 3, 4 / 5, 'Editorial penthouse ad frames built without portal clutter');
  add('velour-dossier', 'reel', 3, 4 / 3, 'Private neighborhood dossier delivered within 60 seconds');
  add('velour-pipeline', 'chart', 3, 4 / 5, '$18.4M qualified private viewing pipeline progression');
  add('velour-markets', 'socialgrid', 3, 4 / 3, 'Global relocation campaigns across SG, ZRH, DXB, NYC');
  add('velour-funnel', 'funnel', 3, 16 / 10, 'Offline CRM conversion API feedback loop');

  add('kinetix-hero', 'kinetix', 0, 4 / 3, 'Kinetix matte black laptop and champagne sculpture visual');
  add('kinetix-personas', 'matrix', 4, 16 / 10, 'Buying-committee persona messaging matrix (CTO / CFO / CISO)');
  add('kinetix-linkedin', 'socialgrid', 4, 4 / 3, 'Founder thought-leader LinkedIn proof card formats');
  add('kinetix-pipeline', 'chart', 4, 4 / 5, '+142% sales-qualified enterprise demos over six months');
  add('kinetix-copy', 'hooks', 4, 4 / 3, 'Closed-won call transcript quotes converted into ad copy');
  add('kinetix-ab', 'reel', 4, 3 / 4, 'Rapid split-test framework retiring weak angles early');
  add('kinetix-roi', 'funnel', 4, 16 / 10, 'Multi-touch HubSpot attribution path from ad to opportunity');

  add('aurea-hero', 'aurea', 0, 1, 'Aurea Pilates sunlit limewash arch studio visual');
  add('aurea-feed', 'socialgrid', 5, 4 / 3, 'Cohesive cream, obsidian, and gold Instagram feed direction');
  add('aurea-reels', 'reel', 5, 4 / 5, 'Morning sunlight movement reel hooks and timing notes');
  add('aurea-schedule', 'matrix', 5, 4 / 3, 'Commuter-window posting rhythm (06:45 / 12:15 / 20:30)');
  add('aurea-launch', 'funnel', 5, 4 / 5, 'Waitlist DM conversion flow to full-price founding members');
  add('aurea-local', 'hooks', 5, 4 / 3, 'Hyper-local 3 km creator preview morning rollout');
  add('aurea-growth', 'chart', 5, 16 / 10, 'Organic follower growth and studio occupancy trajectory');

  add('meridian-hero', 'meridian', 0, 4 / 3, 'Meridian Motors EV flagship launch campaign visual');
  add('meridian-funnel', 'funnel', 6, 16 / 10, 'Three-stage EV awareness to showroom booking funnel');
  add('meridian-video', 'reel', 6, 4 / 5, '15-second interstate range-proof video ad storyboard');
  add('meridian-geo', 'matrix', 6, 4 / 3, 'Four regional showroom capacity and geo-fenced caps');
  add('meridian-range', 'hooks', 6, 4 / 5, 'Range anxiety objections reframed as real-route proof');
  add('meridian-showroom', 'socialgrid', 6, 4 / 3, 'Showroom slot calendar synced with SMS reminders');
  add('meridian-lift', 'chart', 6, 16 / 10, '47% reduction in cost per confirmed test drive');

  add('clarus-hero', 'clarus', 0, 4 / 5, 'Clarus Medical Aesthetics trust-first campaign visual');
  add('clarus-compliance', 'matrix', 7, 16 / 10, '14-point healthcare advertising compliance checklist');
  add('clarus-grid', 'socialgrid', 7, 4 / 3, 'Physician-led educational carousel grid');
  add('clarus-search', 'hooks', 7, 4 / 5, 'High-intent treatment-science search copy architecture');
  add('clarus-journey', 'funnel', 7, 4 / 3, 'Educational patient inquiry triage funnel');
  add('clarus-triage', 'reel', 7, 3 / 4, 'Calm clinical Q&A short-form video structure');
  add('clarus-growth', 'chart', 7, 16 / 10, 'Consultation booking growth with zero ad disapprovals');

  add('studio-desk', 'studio', 0, 4 / 5, 'Alison Low strategy desk — campaign briefs, metrics and gold pen');
  for (var a = 0; a < 6; a++) add('archive-' + a, 'field', a, 4 / 3, 'Archive marketing project plate');

  /* ---------------- utils ---------------- */
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var t = seed >>> 0; return function () { t += 0x6D2B79F5; var x = t; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  function font(px, w, fam) { return (w || 400) + ' ' + Math.max(1, px).toFixed(1) + 'px ' + (fam || SANS); }
  function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function text(c, s, x, y, px, col, opt) {
    opt = opt || {}; c.save(); c.font = font(px, opt.w, opt.fam); c.fillStyle = col;
    c.textAlign = opt.align || 'left'; c.textBaseline = opt.base || 'alphabetic';
    c.fillText(s, x, y); c.restore();
  }
  function grain(c, w, h, r, amt) {
    var n = Math.min(4500, Math.floor(w * h / (amt || 220)));
    for (var i = 0; i < n; i++) {
      c.fillStyle = (r() > 0.5 ? 'rgba(14,13,11,' : 'rgba(200,169,106,') + (0.025 + r() * 0.03) + ')';
      c.fillRect(r() * w, r() * h, 1, 1);
    }
  }
  function hairline(c, x1, y1, x2, y2, col, lw) {
    c.strokeStyle = col || C.rule; c.lineWidth = lw || 1;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  }
  function goldCornerMarks(c, w, h, m, col) {
    var l = Math.min(18, Math.min(w, h) * 0.06);
    c.strokeStyle = col || C.gold; c.lineWidth = 1;
    [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]].forEach(function (pt) {
      c.beginPath(); c.moveTo(pt[0], pt[1] + pt[3] * l); c.lineTo(pt[0], pt[1]); c.lineTo(pt[0] + pt[2] * l, pt[1]); c.stroke();
    });
  }

  /* ---------------- bespoke campaign poster renderers (Meridian, Clarus, fallbacks) ---------------- */
  function drawEditorialHero(c, w, h, title, k1, metric, sub, dark) {
    var bg = dark ? C.black : C.cream;
    var fg = dark ? C.cream : C.black;
    var acc = dark ? C.gold : C.goldDeep;
    var m = Math.max(18, w * 0.08);
    rect(c, 0, 0, w, h, bg);
    goldCornerMarks(c, w, h, m * 0.65, dark ? 'rgba(200,169,106,0.55)' : 'rgba(150,117,54,0.5)');
    // subtle radial light orb
    var g = c.createRadialGradient(w * 0.72, h * 0.3, 0, w * 0.72, h * 0.3, Math.max(w, h) * 0.6);
    g.addColorStop(0, dark ? 'rgba(200,169,106,0.22)' : 'rgba(200,169,106,0.26)');
    g.addColorStop(1, 'rgba(200,169,106,0)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);

    // geometric arc motif
    c.save(); c.strokeStyle = dark ? 'rgba(200,169,106,0.34)' : 'rgba(14,13,11,0.14)'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(w * 0.72, h * 0.38, Math.min(w, h) * 0.34, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(w * 0.72, h * 0.38, Math.min(w, h) * 0.22, -Math.PI * 0.7, Math.PI * 0.9); c.stroke();
    c.restore();

    text(c, k1.toUpperCase(), m, m + 12, Math.max(9, w * 0.025), acc);
    hairline(c, m, m + 22, w - m, m + 22, dark ? C.ruleGold : C.rule);
    text(c, metric, m, h * 0.54, Math.min(w * 0.22, h * 0.32), dark ? C.gold : C.black, { fam: SERIF, w: 500 });
    text(c, title, m, h * 0.74, Math.max(15, w * 0.058), fg);
    text(c, sub, m, h * 0.84, Math.max(10, w * 0.027), dark ? 'rgba(245,240,230,0.68)' : C.muted);
    hairline(c, m, h - m - 14, w - m, h - m - 14, dark ? 'rgba(245,240,230,0.18)' : C.rule);
    text(c, 'ALISON LOW  ·  CAMPAIGN ARCHIVE', m, h - m + 2, Math.max(8, w * 0.02), dark ? C.gold : C.goldDeep);
  }

  function drawHooks(c, w, h, v, r) {
    var dark = v % 2 === 1;
    var bg = dark ? C.black : C.cream, fg = dark ? C.cream : C.black, acc = dark ? C.gold : C.goldDeep;
    var m = Math.max(16, w * 0.075);
    rect(c, 0, 0, w, h, bg); grain(c, w, h, r, 240);
    text(c, 'AI HOOK MATRIX', m, m + 10, Math.max(9, w * 0.026), acc);
    text(c, '3s Hold Rate', w - m, m + 10, Math.max(9, w * 0.024), dark ? 'rgba(245,240,230,0.55)' : C.muted, { align: 'right' });
    hairline(c, m, m + 20, w - m, m + 20, dark ? C.ruleGold : C.rule);
    var sets = [
      [['01  Three drops before sunrise', 46], ['02  Why ten-step routines fail', 39], ['03  Barrier science, explained', 34], ['04  Dermatologist review proof', 42]],
      [['01  Three hours from Changi', 48], ['02  Direct suite perks vs. OTA', 41], ['03  Quiet midweek sanctuary', 37], ['04  Private plunge twilight reel', 44]],
      [['01  Twelve days post-roast rule', 51], ['02  Exact pour-over ratio chart', 45], ['03  Origin harvest field notes', 33], ['04  Morning ritual comparison', 39]],
      [['01  Double-height river view', 43], ['02  Off-market dossier preview', 38], ['03  London relocation timeline', 35], ['04  Architectural floorplan tour', 40]],
      [['01  Cut inference spend 34%', 49], ['02  Zero endpoint rewrite proof', 44], ['03  Founder benchmark teardown', 42], ['04  SOC-2 migration checklist', 36]],
      [['01  Morning light on oak reformer', 47], ['02  Founding tier closing Friday', 40], ['03  Neighborhood preview invite', 38], ['04  Instructor alignment note', 35]]
    ];
    var rows = sets[v % sets.length];
    var top = m + 36, rh = (h - top - m * 1.1) / rows.length;
    rows.forEach(function (row, i) {
      var y = top + i * rh;
      var pct = row[1];
      text(c, row[0], m, y + rh * 0.42, Math.max(10, Math.min(w * 0.036, rh * 0.3)), fg);
      text(c, pct + '%', w - m, y + rh * 0.42, Math.max(10, Math.min(w * 0.034, rh * 0.28)), i === 0 ? acc : fg, { align: 'right' });
      rect(c, m, y + rh * 0.62, w - m * 2, 3, dark ? 'rgba(245,240,230,0.12)' : 'rgba(14,13,11,0.1)');
      rect(c, m, y + rh * 0.62, (w - m * 2) * (pct / 60), 3, i === 0 ? acc : (dark ? 'rgba(200,169,106,0.55)' : C.black));
      if (i < rows.length - 1) hairline(c, m, y + rh - 2, w - m, y + rh - 2, dark ? 'rgba(245,240,230,0.1)' : 'rgba(14,13,11,0.08)');
    });
  }

  function drawSocialGrid(c, w, h, v, r) {
    var m = Math.max(14, w * 0.06), gap = Math.max(6, w * 0.022);
    rect(c, 0, 0, w, h, C.surface); grain(c, w, h, r, 260);
    text(c, 'SOCIAL CREATIVE SYSTEM', m, m + 10, Math.max(9, w * 0.022), C.goldDeep);
    text(c, '4:5  ·  9:16  ·  1:1', w - m, m + 10, Math.max(8, w * 0.02), C.muted, { align: 'right' });
    var cols = 4, rows = 2;
    var gx = m, gy = m + 22, gw = w - m * 2, gh = h - gy - m;
    var cw = (gw - gap * (cols - 1)) / cols, ch = (gh - gap * (rows - 1)) / rows;
    var palettes = [C.black, C.cream, C.gold, '#231F1A', C.cream, C.black, '#D9CBAF', '#1A1815'];
    for (var i = 0; i < cols * rows; i++) {
      var col = i % cols, row = Math.floor(i / cols);
      var x = gx + col * (cw + gap), y = gy + row * (ch + gap);
      var p = palettes[(i + v) % palettes.length];
      var isLight = (p === C.cream || p === '#D9CBAF' || p === C.gold);
      rect(c, x, y, cw, ch, p);
      c.strokeStyle = isLight ? 'rgba(14,13,11,0.15)' : 'rgba(200,169,106,0.35)'; c.strokeRect(x + 0.5, y + 0.5, cw - 1, ch - 1);
      var pad = Math.max(6, cw * 0.12);
      text(c, '0' + (i + 1), x + pad, y + pad + 8, Math.max(8, cw * 0.12), isLight ? C.black : C.gold, { fam: SERIF, w: 500 });
      // miniature layout lines
      var lineCol = isLight ? 'rgba(14,13,11,0.4)' : 'rgba(245,240,230,0.45)';
      rect(c, x + pad, y + ch - pad - 12, cw * 0.58, 2, lineCol);
      rect(c, x + pad, y + ch - pad - 6, cw * 0.36, 2, isLight ? C.goldDeep : C.gold);
    }
  }

  function drawMatrix(c, w, h, v, r) {
    var dark = v % 2 === 0;
    var bg = dark ? C.black : C.cream, fg = dark ? C.cream : C.black, acc = dark ? C.gold : C.goldDeep;
    var m = Math.max(16, w * 0.065);
    rect(c, 0, 0, w, h, bg);
    text(c, 'CHANNEL & AUDIENCE MATRIX', m, m + 10, Math.max(9, w * 0.023), acc);
    hairline(c, m, m + 20, w - m, m + 20, dark ? C.ruleGold : C.rule);
    var cols = 4, rows = 3;
    var gx = m, gy = m + 32, gw = w - m * 2, gh = h - gy - m * 1.1;
    var cw = gw / cols, ch = gh / rows;
    var lbls = ['META', 'TIKTOK', 'SEARCH', 'CRM', 'HOOK A', 'HOOK B', 'PROOF', 'OFFER', 'SCALE', 'TEST', 'HOLD', 'LTV'];
    for (var ri = 0; ri < rows; ri++) {
      for (var ci = 0; ci < cols; ci++) {
        var x = gx + ci * cw, y = gy + ri * ch;
        var active = ((ri + ci + v) % 4 === 0);
        if (active) rect(c, x + 2, y + 2, cw - 4, ch - 4, dark ? 'rgba(200,169,106,0.18)' : 'rgba(200,169,106,0.28)');
        c.strokeStyle = dark ? 'rgba(245,240,230,0.14)' : 'rgba(14,13,11,0.14)';
        c.strokeRect(x + 2, y + 2, cw - 4, ch - 4);
        text(c, lbls[(ri * cols + ci) % lbls.length], x + 10, y + 20, Math.max(8, Math.min(cw * 0.14, 13)), active ? acc : (dark ? 'rgba(245,240,230,0.58)' : C.muted));
        if (active) {
          c.fillStyle = acc; c.beginPath(); c.arc(x + cw - 12, y + ch - 12, 4, 0, Math.PI * 2); c.fill();
        }
      }
    }
  }

  function drawFunnel(c, w, h, v, r) {
    var m = Math.max(16, w * 0.08);
    rect(c, 0, 0, w, h, C.cream); grain(c, w, h, r, 240);
    text(c, 'CONVERSION ARCHITECTURE', m, m + 10, Math.max(9, w * 0.025), C.goldDeep);
    hairline(c, m, m + 20, w - m, m + 20, C.rule);
    var stages = [
      ['01  ATTENTION', 1.0, C.black, C.cream],
      ['02  ENGAGEMENT', 0.78, '#2A251E', C.gold],
      ['03  INTENT', 0.56, C.goldDeep, C.cream],
      ['04  REVENUE', 0.36, C.gold, C.black]
    ];
    var top = m + 36, avail = h - top - m, stepH = avail / stages.length;
    stages.forEach(function (st, i) {
      var bw = (w - m * 2) * st[1];
      var bx = (w - bw) / 2;
      var by = top + i * stepH + stepH * 0.12;
      var bh = stepH * 0.72;
      rect(c, bx, by, bw, bh, st[2]);
      text(c, st[0], w / 2, by + bh * 0.56, Math.max(9, Math.min(bh * 0.28, w * 0.03)), st[3], { align: 'center' });
    });
  }

  function drawChart(c, w, h, v, r) {
    var dark = v % 2 === 0;
    var bg = dark ? C.black : C.cream, fg = dark ? C.cream : C.black, acc = dark ? C.gold : C.goldDeep;
    var m = Math.max(18, w * 0.08);
    rect(c, 0, 0, w, h, bg);
    var kpis = ['4.1× ROAS', '5.3× DIRECT', '+178% SUBS', '$18.4M PIPE', '+142% DEMOS', '28k LOCAL', '−47% CPA', '2.1× BOOKED'];
    text(c, 'MEASURED PERFORMANCE', m, m + 10, Math.max(9, w * 0.023), acc);
    text(c, kpis[v % kpis.length], w - m, m + 14, Math.max(12, w * 0.045), dark ? C.gold : C.black, { align: 'right', fam: SERIF, w: 500 });
    hairline(c, m, m + 24, w - m, m + 24, dark ? C.ruleGold : C.rule);
    var gx = m, gy = m + 42, gw = w - m * 2, gh = h - gy - m * 1.4;
    for (var l = 0; l <= 3; l++) {
      var ly = gy + gh * (l / 3);
      hairline(c, gx, ly, gx + gw, ly, dark ? 'rgba(245,240,230,0.12)' : 'rgba(14,13,11,0.1)');
    }
    var pts = [0.18, 0.27, 0.34, 0.42, 0.56, 0.64, 0.78, 0.91];
    // area fill
    c.save();
    c.beginPath();
    pts.forEach(function (p, i) {
      var px = gx + gw * (i / (pts.length - 1));
      var jitter = ((v + i) % 3 === 0 ? -0.04 : 0.02);
      var py = gy + gh * (1 - Math.max(0.1, Math.min(0.96, p + jitter)));
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    });
    c.lineTo(gx + gw, gy + gh); c.lineTo(gx, gy + gh); c.closePath();
    c.fillStyle = dark ? 'rgba(200,169,106,0.16)' : 'rgba(200,169,106,0.28)';
    c.fill(); c.restore();
    // line stroke
    c.save(); c.strokeStyle = acc; c.lineWidth = Math.max(2, w * 0.006); c.beginPath();
    pts.forEach(function (p, i) {
      var px = gx + gw * (i / (pts.length - 1));
      var jitter = ((v + i) % 3 === 0 ? -0.04 : 0.02);
      var py = gy + gh * (1 - Math.max(0.1, Math.min(0.96, p + jitter)));
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    });
    c.stroke(); c.restore();
    // endpoint dot
    var ex = gx + gw, ey = gy + gh * (1 - 0.92);
    c.fillStyle = dark ? C.gold : C.black; c.beginPath(); c.arc(ex, ey, Math.max(4, w * 0.01), 0, Math.PI * 2); c.fill();
    text(c, 'M1', gx, h - m * 0.45, Math.max(8, w * 0.02), dark ? 'rgba(245,240,230,0.5)' : C.muted);
    text(c, 'SCALED', gx + gw, h - m * 0.45, Math.max(8, w * 0.02), acc, { align: 'right' });
  }

  function drawReel(c, w, h, v, r) {
    var bg = C.surface;
    rect(c, 0, 0, w, h, bg); grain(c, w, h, r, 240);
    var m = Math.max(14, w * 0.06), gap = Math.max(8, w * 0.03);
    text(c, 'SHORT-FORM STORYBOARD', m, m + 10, Math.max(9, w * 0.022), C.goldDeep);
    var n = 3, fw = (w - m * 2 - gap * (n - 1)) / n;
    var fy = m + 24, fh = h - fy - m;
    var cues = ['00–03s  HOOK', '03–11s  PROOF', '11–18s  ACTION'];
    var bgs = [C.black, '#211D18', C.gold];
    var fgs = [C.gold, C.cream, C.black];
    for (var i = 0; i < n; i++) {
      var x = m + i * (fw + gap);
      rect(c, x, fy, fw, fh, bgs[i]);
      c.strokeStyle = i === 2 ? C.black : C.ruleGold; c.strokeRect(x + 0.5, fy + 0.5, fw - 1, fh - 1);
      text(c, '0' + (i + 1), x + 12, fy + fh * 0.48, Math.min(fw * 0.44, fh * 0.36), fgs[i], { fam: SERIF, w: 500 });
      text(c, cues[i], x + 10, fy + fh - 14, Math.max(8, fw * 0.085), i === 2 ? C.black : C.cream);
    }
  }

  function drawStudio(c, w, h, v, r) {
    rect(c, 0, 0, w, h, C.black);
    var m = Math.max(16, w * 0.08);
    // warm champagne light gradient across desk
    var g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#1B1813'); g.addColorStop(1, '#0A0908');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    // cream campaign brief sheet angled cleanly
    c.save(); c.translate(w * 0.48, h * 0.48); c.rotate(-0.04);
    var bw = w * 0.68, bh = h * 0.72;
    rect(c, -bw / 2, -bh / 2, bw, bh, C.cream);
    hairline(c, -bw / 2 + 16, -bh / 2 + 34, bw / 2 - 16, -bh / 2 + 34, C.goldDeep, 1);
    text(c, 'ALISON LOW  ·  BRIEF', -bw / 2 + 16, -bh / 2 + 24, Math.max(8, bw * 0.055), C.black);
    text(c, 'AI Ads', -bw / 2 + 16, -bh / 2 + bh * 0.3, Math.max(16, bw * 0.16), C.black, { fam: SERIF, w: 500 });
    text(c, '& Social', -bw / 2 + 16, -bh / 2 + bh * 0.44, Math.max(16, bw * 0.16), C.goldDeep, { fam: SERIF, w: 500 });
    for (var l = 0; l < 5; l++) {
      rect(c, -bw / 2 + 16, -bh / 2 + bh * 0.56 + l * (bh * 0.065), (bw - 32) * (l === 4 ? 0.55 : 0.92), 2, 'rgba(14,13,11,0.28)');
    }
    // champagne gold pen silhouette
    c.restore();
    c.save(); c.translate(w * 0.78, h * 0.65); c.rotate(-0.42);
    rect(c, -w * 0.3, -4, w * 0.56, 8, C.gold);
    rect(c, w * 0.22, -4, w * 0.05, 8, C.black);
    c.restore();
    goldCornerMarks(c, w, h, m * 0.5, 'rgba(200,169,106,0.45)');
  }

  function drawField(c, w, h, v, r, m) {
    var bg = m.hue || C.black;
    rect(c, 0, 0, w, h, bg); grain(c, w, h, r, 180);
    var goldLine = 'rgba(200,169,106,0.28)';
    for (var i = 1; i < 6; i++) hairline(c, w * i / 6, 0, w * i / 6, h, goldLine);
    var ch = (m.label || 'A').charAt(0);
    text(c, ch, w * 0.08, h * 0.86, h * 0.88, 'rgba(200,169,106,0.88)', { fam: SERIF, w: 500 });
    text(c, m.label || '', w * 0.07, h * 0.13, Math.max(9, w * 0.036), C.cream);
    text(c, String(m.year || ''), w * 0.93, h * 0.13, Math.max(9, w * 0.034), C.gold, { align: 'right' });
  }

  var DRAW = {
    sere: function (c, w, h) { drawEditorialHero(c, w, h, 'Maison Séré', 'AI Paid Social · Beauty', '4.1×', '96 localized variants shipped monthly', true); },
    harbour: function (c, w, h) { drawEditorialHero(c, w, h, 'Harbour House', 'Direct Booking · Travel', '64%', 'Bookings moved off OTAs to direct', true); },
    roast: function (c, w, h) { drawEditorialHero(c, w, h, 'Nordic Roast', 'Social Engine · F&B', '+178%', 'Active monthly subscriptions in 6 mo.', false); },
    velour: function (c, w, h) { drawEditorialHero(c, w, h, 'Velour Residences', 'AI Lead-Gen · Property', '$18.4M', 'Qualified private viewing pipeline', true); },
    kinetix: function (c, w, h) { drawEditorialHero(c, w, h, 'Kinetix Cloud', 'B2B Demand · SaaS', '+142%', 'Sales-qualified enterprise demos', false); },
    aurea: function (c, w, h) { drawEditorialHero(c, w, h, 'Aurea Pilates', 'Local Social · Wellness', '2/2', 'Boutique studios sold out pre-launch', false); },
    meridian: function (c, w, h) { drawEditorialHero(c, w, h, 'Meridian Motors', 'Video Funnel · Automotive', '−47%', 'Cost per confirmed EV test drive', true); },
    clarus: function (c, w, h) { drawEditorialHero(c, w, h, 'Clarus Aesthetic', 'Trust & Search · Health', '2.1×', 'Private consultations, 0 flags', false); },
    hooks: drawHooks,
    socialgrid: drawSocialGrid,
    matrix: drawMatrix,
    funnel: drawFunnel,
    chart: drawChart,
    reel: drawReel,
    studio: drawStudio,
    field: drawField
  };

  /* ---------------- renderer ---------------- */
  var PLACEHOLDER = '#E4DAC6';
  var registry = [];
  var imgCache = {};

  function drawProcedural(c, key, m, cssW, cssH, extra) {
    var fn = DRAW[m.motif];
    if (fn) {
      try { fn(c, cssW, cssH, m.variant || 0, rng(hash(key)), extra || m); return; } catch (_) {}
    }
    c.fillStyle = PLACEHOLDER;
    c.fillRect(0, 0, cssW, cssH);
  }
  function getImg(url, onReady, onFail) {
    var entry = imgCache[url];
    if (entry) {
      if (entry.ready) { onReady(entry.img); }
      else if (entry.failed) { if (onFail) onFail(); }
      else { entry.cbs.push({ ok: onReady, fail: onFail }); }
      return;
    }
    var img = new Image();
    img.crossOrigin = 'anonymous';
    entry = { img: img, ready: false, failed: false, cbs: [{ ok: onReady, fail: onFail }] };
    imgCache[url] = entry;
    img.onload = function () {
      entry.ready = true;
      var cbs = entry.cbs.slice(); entry.cbs.length = 0;
      cbs.forEach(function (cb) { if (cb.ok) cb.ok(img); });
    };
    img.onerror = function () {
      entry.failed = true;
      var cbs = entry.cbs.slice(); entry.cbs.length = 0;
      cbs.forEach(function (cb) { if (cb.fail) cb.fail(); });
    };
    img.src = url;
  }
  function drawCover(c, img, cssW, cssH) {
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    var scale = Math.max(cssW / iw, cssH / ih);
    var sw = cssW / scale, sh = cssH / scale;
    c.drawImage(img, (iw - sw) * 0.5, (ih - sh) * 0.5, sw, sh, 0, 0, cssW, cssH);
  }
  function drawTo(canvas, key, cssW, cssH, extra) {
    var m = MEDIA[key]; if (!m || !cssW || !cssH) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = Math.round(cssW * dpr), H = Math.round(cssH * dpr);
    if (canvas.width !== W) canvas.width = W; if (canvas.height !== H) canvas.height = H;
    var c = canvas.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvas.__drawn = cssW + 'x' + cssH;
    canvas.__key = key;
    if (m.imageUrl && !(extra && extra.fallback)) {
      c.fillStyle = PLACEHOLDER; c.fillRect(0, 0, cssW, cssH);
      getImg(m.imageUrl, function (img) {
        if (canvas.__key !== key) return;
        var ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawCover(ctx, img, cssW, cssH);
      }, function () {
        if (canvas.__key !== key) return;
        var ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawProcedural(ctx, key, m, cssW, cssH, extra);
      });
    } else {
      drawProcedural(c, key, m, cssW, cssH, extra);
    }
  }
  var pending = false;
  function schedule() { if (pending) return; pending = true; requestAnimationFrame(function () { pending = false; flush(); }); }
  function flush() {
    registry = registry.filter(function (it) { return it.canvas.isConnected; });
    registry.forEach(function (it) {
      var b = it.host.getBoundingClientRect(); var w = it.host.clientWidth, h = it.host.clientHeight;
      if (!w || !h || !b.width) return;
      var sig = w + 'x' + h; if (it.canvas.__drawn === sig) return;
      drawTo(it.canvas, it.key, w, h, it.extra);
    });
  }
  var ro = ('ResizeObserver' in window) ? new ResizeObserver(schedule) : null;
  if (!ro) window.addEventListener('resize', schedule);

  function mount(host, key, extra) {
    var m = MEDIA[key]; host.textContent = '';
    host.setAttribute('data-plate', key);
    if (m && m.imageUrl) {
      var img = document.createElement('img');
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
      img.alt = m.alt || '';
      img.decoding = 'async';
      img.loading = host.id === 'caseHero' ? 'eager' : 'lazy';
      img.onerror = function () {
        if (img.__fallback) return;
        img.__fallback = true;
        if (imgCache[m.imageUrl]) imgCache[m.imageUrl].failed = true;
        host.textContent = '';
        var cv = document.createElement('canvas'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', (m && m.alt) || 'Campaign plate');
        host.appendChild(cv);
        var fbExtra = extra ? Object.assign({}, extra, { fallback: true }) : { fallback: true };
        registry.push({ host: host, canvas: cv, key: key, extra: fbExtra }); if (ro) ro.observe(host);
        schedule();
      };
      img.src = m.imageUrl;
      host.appendChild(img);
      return img;
    }
    var cv = document.createElement('canvas'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', (m && m.alt) || 'Campaign plate');
    host.appendChild(cv);
    registry.push({ host: host, canvas: cv, key: key, extra: extra }); if (ro) ro.observe(host);
    schedule();
    return cv;
  }
  function redrawAll() { registry.forEach(function (it) { it.canvas.__drawn = ''; }); schedule(); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redrawAll);

  window.MEDIA = MEDIA;
  window.Plates = { mount: mount, drawTo: drawTo, redrawAll: redrawAll, flush: flush };
})();
