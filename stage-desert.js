/* ------------------------------------------------------------------ *
 *  THE DRY LAND, MOVING
 *
 *  The left of "The First Rain": the country before the rain comes.
 *  Pink and mauve crags, a parched plain, the bed of a lake that has
 *  dried and cracked, and on a bare tree the peacock who waits.
 *  It is set out the same way as the lake: one still picture, and
 *  loose drawings of what moves.  Here that is the sun, the heat over
 *  the ground, dust, two kites that wheel, and the birds.
 * ------------------------------------------------------------------ */
STAGE.places.desert = (function () {
  const P = {};
  const CRAG = { crevice: '#8a4a3c', line: 'sepia', fam: [
    { w: 3.0, c: ['pinkrock', 'gulabi', '#e6b6aa'], fold: 'lac', lip: 'khadi' },
    { w: 3.0, c: ['mauve', 'lilac', '#c2a3bd'], fold: 'plum', lip: 'khadi' },
    { w: 0.7, c: ['peach', 'sand', 'cream'], fold: 'umber', lip: 'khadi' },
    { w: 1.7, c: ['stone', 'khadi', '#ded6c6'], fold: 'slate', lip: 'khadi' },
    { w: 0.15, c: ['ochre', '#c9933a', 'brick'], fold: 'brick', lip: 'cream' },
    { w: 0.9, c: ['crimson', 'sindoor', 'hingul'], fold: 'maroon', lip: 'gulabi', accent: true }] };

  P.geom = function (fmt, mood) {
    const wide = fmt !== 'tall', W = wide ? 1600 : 800, H = wide ? 900 : 1250;
    const night = mood === 'night', dusk = mood === 'dusk';
    const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
    const bump = (u, c, s) => Math.exp(-((u - c) / s) * ((u - c) / s));
    const G = { place: 'desert', fmt: wide ? 'wide' : 'tall', mood, W, H, wide, night, dusk, zone: night ? 'C' : 'A', clamp, lerp };
    const R = STAGE.rng(8123 + (wide ? 0 : 50)), rr = R.rr;

    // ---- the lie of the land: low crags under the open sky on the left, where the words go, and the high crags on the right
    const yPlain0 = G.yPlain0 = H * (wide ? 0.64 : 0.56), yBed0 = G.yBed0 = H * (wide ? 0.83 : 0.775);
    const plainY = G.plainY = x => yPlain0 + 6 * Math.sin(x / 150 + 0.8) + 3 * Math.sin(x / 57 + 2.1);
    const bedY = G.bedY = x => yBed0 + 9 * Math.sin(x / 118 + 0.3) + 5 * Math.sin(x / 41 + 1.7);
    G.ridgeY = x => { const u = x / W; return yPlain0 - H * ((wide ? 0.1 + 0.215 * bump(u, 0.85, 0.2) + 0.016 * Math.sin(u * 9 + 0.5) : 0.085 + 0.15 * bump(u, 0.78, 0.26)) + 0.012 * Math.sin(u * 17 + 1) + 0.007 * Math.sin(u * 43)); };
    const line = G.line = (fn, xa, xb, st) => { const o = []; for (let x = xa; x <= xb + 0.01; x += st) o.push([x, fn(x)]); return o; };
    G.PLAIN = line(plainY, -30, W + 30, 24);
    G.BED = line(bedY, -30, W + 30, 21).map((p, i) => [p[0], p[1] + (i % 2 ? 5 : -5)]);       // the plain ends in a ragged edge
    G.depth = y => clamp((y - yPlain0) / (H - yPlain0), 0, 1);
    G.orbX = W * (wide ? 0.565 : 0.25); G.orbY = H * (wide ? (dusk ? 0.39 : night ? 0.17 : 0.185) : (dusk ? 0.38 : 0.3)); G.orbR = dusk ? 38 : 30;
    G.sky = { u1: wide ? 0.56 : 1, v1: wide ? 0.5 : 0.21 };          // the same clear sky as the lake, so the words do not move
    G.focus = wide ? [0.66, 0.74] : [0.6, 0.3];
    G.touch = [Math.round(yPlain0 + 18), H - 8];                      // where a touch raises dust

    // ---- what stands where
    const dp = yBed0 - yPlain0;
    const bx = W * (wide ? 0.69 : 0.6);
    G.bare = { x: bx, y: plainY(bx) + 10, h: wide ? 335 : 310 };
    G.peaS = G.bare.h * 0.255;
    G.chh = wide ? { x: W * 0.83, y: yPlain0 + dp * 0.72, s: 124 } : { x: W * 0.24, y: yPlain0 + dp * 0.6, s: 116 };
    G.palm = wide ? { x: W - 72, y: yPlain0 + dp * 0.83, h: 285 } : { x: W - 56, y: yPlain0 + dp * 0.41, h: 270 };
    G.lens = wide ? { x: 118, y: yPlain0 + dp * 0.66, h: 180 } : { x: 86, y: yPlain0 + dp * 0.34, h: 170 };
    G.shrub = wide ? { x: W * 0.27, y: yPlain0 + dp * 0.5, s: 58 } : { x: W * 0.74, y: yPlain0 + dp * 0.56, s: 56 };
    G.buck = wide ? { x: W * 0.36, y: yBed0 - 40, s: 60 } : { x: W * 0.5, y: yBed0 - 44, s: 62 };
    G.doe = { x: G.buck.x + (wide ? 104 : 100), y: G.buck.y + 12, s: 52 };
    G.egret = wide ? { x: W * 0.16, y: yBed0 + 58, s: 88 } : { x: W * 0.21, y: yBed0 + 70, s: 88 };
    G.egret2 = wide ? { x: W * 0.112, y: yBed0 + 80, s: 78 } : { x: W * 0.11, y: yBed0 + 92, s: 78 };
    G.cragTrees = wide ? [{ x: W * 0.806, h: 112, kind: 'radiate' }, { x: W * 0.925, h: 96, kind: 'dotted' }] : [{ x: W * 0.9, h: 108, kind: 'radiate' }];
    G.kites = wide ? { cx: W * 0.8, cy: H * 0.15, rx: 170, ry: 40 } : { cx: W * 0.7, cy: H * 0.262, rx: 110, ry: 24 };

    // far off, behind the low crags, a great worm of the deep desert comes up out of the sand with riders on its back.
    // cl is the line of its body from the tail to the mouth, r its half-width, h the height of a rider,
    // riders are places along the body (0 = tail, 1 = mouth).  It stays left of the sun and low in the sky of the words.
    // Most of the body stays under the sand: only its back shows over the crags, and the head lifts clear of them.
    G.worm = wide ? { cl: [[410, 545], [480, 512], [560, 504], [640, 500], [710, 484], [755, 466], [786, 450]], r: 34, h: 14, riders: [0.47, 0.56, 0.65, 0.735] }
      : { cl: [[150, 662], [185, 610], [230, 572], [285, 548], [335, 534], [374, 526]], r: 26, h: 12.5, riders: [0.66, 0.76, 0.86] };
    // By day the worm swims through the far sand behind the low crags the way a whale swims through the sea: slow and heavy.
    // It is as big as the worm of the night (r is its half-width at the head).  In one pass it comes up to breathe three or four times.
    // Each time the head breaks out with a blow of sand, the long back rolls over in a low arc, and it goes down again, tail last.
    // Between the rolls it swims just under the sand and pushes up a swell that runs along over it.  For one pass the line it swims
    // along is fixed on the ground, so the body follows the head and every ring goes in and out through the same holes.
    // g is about the line of the crag tips and ys the top of the sand it swims in (on the phone the far sand is up at the crag tips,
    // so ys is higher there).  deep is how far under ys the body swims between the rolls, peak how far over ys the back comes at the
    // top of a roll, and lift how high the sand heaves over it (tile is the size of the strip of sand that the page lays end to end
    // to make the swell, and bed the flat colour under it).  roll is the length of one roll and rest how far it swims under the
    // sand before the next (both in r); lead is where the first roll begins, as a part of the width.  len is the length of the body,
    // gap how far apart its rings are (in r), v its speed, wait the time before the first pass and every the time between two passes,
    // riders how far behind the head they stand (in r), h their height, and shake how far the rocks shake.
    // far is how the page prints it into the sky so that it looks far off: one tone of shadow (tone, from top to bottom) with a little
    // of the lines of the drawing in it (lines), a little blurred (blur), as a dark wash (alpha), and swayed by the hot air near the sand
    // (sway: how far at the top and how much more at the bottom).
    if (!night && !dusk) {
      const r = wide ? 34 : 26, g = wide ? 500 : 608, u = k => Math.round(k * r * 10) / 10;
      G.wormRun = Object.assign({ r, g, ys: Math.round(g + (wide ? 0.12 : -0.45) * r), deep: u(1.6), peak: u(1.1), lift: u(0.55), tile: [256, Math.round(2.4 * r)], bed: '#e2a23e', gap: 0.5, v: u(2.2), wait: 0.2, every: [2, 6],
        far: { tone: ['#9e622a', '#c88430'], lines: 0.5, blur: 0.35, alpha: 0.46, sway: [0.5, 2.4] } },
      wide ? { len: 620, lead: [0, 0.12], roll: [12, 15], rest: [4, 8], riders: [3.2, 4.5, 5.8, 7.1], h: 15, shake: 170 }
        : { len: 470, lead: [-0.04, 0.04], roll: [9, 11], rest: [5, 8], riders: [3.2, 4.5, 5.8], h: 13, shake: 120 });
      // where it may show: make.mjs cuts this mask from the still picture.  All that is drawn after the sky stands in front of the worm,
      // and so does the far sand it swims in, which make.mjs finds at the bottom of the gaps between the crags (it gives it as sand).
      // The box goes down to the plain, so that the worm is not cut short in a deep gap, and up far enough for the riders at the top of a roll.
      G.skyMask = wide ? { x: 0, y: 360, w: 1000, h: 220 } : { x: 0, y: 450, w: 560, h: 256 };
    }

    G.lane = Math.round(yBed0 - 16);

    // the peacock sits where the bare tree has its perch; the tree is drawn once on a scrap sheet to find it
    G.bareSeed = 60606 + (wide ? 0 : 7);
    G.perch = [bx + G.bare.h * 0.2, G.bare.y - G.bare.h * 0.8];
    if (typeof createArt === 'function') {
      const A = createArt({ S: 0.25, LW: W, LH: H });
      A.reseed(G.bareSeed);
      const t = M.tree(A, G.bare.x, G.bare.y, G.bare.h, 'bare', { zone: 'A', side: 1 });
      G.perch = [t.perch[0], t.perch[1]];
    }

    // ---- places kept clear of dust and of the heat that shimmers
    const box = (o, hw, up, dn) => [o.x - hw, o.y - up, o.x + hw, o.y + (dn || 8)];
    const keep = G.keep = [
      box(G.chh, G.chh.s * 0.72, G.chh.s * 1.45), box(G.buck, 52, 150), box(G.doe, 46, 112), box(G.egret, 40, 118), box(G.egret2, 36, 104),
      box(G.lens, 60, G.lens.h), box(G.palm, 26, G.palm.h), box(G.bare, 30, G.bare.h), box(G.shrub, 44, 60)
    ];
    G.clear = (x, y, r) => !keep.some(b => x > b[0] - r && x < b[2] + r && y > b[1] - r && y < b[3] + r);
    const open = G.open = [];
    for (let k = 0; k < 900 && open.length < (wide ? 16 : 14); k++) {
      const x = rr(40, W - 40), y = rr(plainY(x) + 34, H - 30), s = 0.62 + 0.7 * G.depth(y);
      if (!G.clear(x, y, 30 * s) || open.some(q => Math.hypot(q[0] - x, q[1] - y) < 96)) continue;
      open.push([Math.round(x), Math.round(y), +s.toFixed(2)]);
    }
    return G;
  };

  /* ====================================================================== THE STILL PICTURE */
  P.background = function (A, G, say) {
    const { W, H, night, dusk, zone, yPlain0, yBed0, plainY, bedY, line, PLAIN, BED } = G;
    const rr = A.rr, K = {};
    let n = 0;
    const part = name => { if (say) say(name); A.reseed(12001 + (++n) * 7919 + (night ? 13 : dusk ? 7 : 0) + (G.wide ? 0 : 101)); };
    const yFoot = yPlain0 + 14;

    part('sky');
    {
      const sky = [[-12, -12], [W + 12, -12], [W + 12, yFoot], [-12, yFoot]];
      const low = [[-12, yPlain0 - H * 0.2], [W + 12, yPlain0 - H * 0.17], [W + 12, yFoot], [-12, yFoot]];
      if (night) {
        A.ground(sky, 'night', { ang: -0.62, w: 34, edge: 0 });
        A.fill(low, 'side', 'plum', { w: 30, p: 0.28, passes: 1, ang: -0.1, reach: 1, flow: 0.5 });
      } else if (dusk) {
        A.ground(sky, 'saffron', { ang: -0.5, w: 34, edge: 0 });
        A.fill([[-12, -12], [W + 12, -12], [W + 12, H * 0.12], [-12, H * 0.15]], 'side', 'rose', { w: 30, p: 0.6, passes: 1, ang: -0.08, reach: 1.15, flow: 0.65 });
        A.fill(low, 'side', 'sindoor', { w: 30, p: 0.42, passes: 1, ang: -0.1, reach: 1.1, flow: 0.6 });
      } else {
        A.ground(sky, 'peori', { ang: -0.5, w: 34, edge: 0 });
        A.fill(low, 'side', 'saffron', { w: 30, p: 0.3, passes: 1, ang: -0.1, reach: 1.1, flow: 0.6 });
      }
    }
    part('moon');
    {
      // by day the sun is a loose drawing: its rays are never the same twice
      if (night) {
        M.stars(A, [[0, 0], [W, 0], [W, yPlain0 - H * 0.1], [0, yPlain0 - H * 0.1]], { spacing: 25 });
        M.moon(A, G.orbX, G.orbY, 30);
      }
      const st = (u, v, len) => M.cloudBand(A, [[W * u, H * v], [W * u + len * 0.5, H * v - rr(4, 9)], [W * u + len, H * v + rr(-4, 5)]], 10, night ? { kind: 'streak', n: 3, c: 'storm' } : { kind: 'streak', n: 3 });
      if (G.wide) { st(0.6, 0.07, 210); st(0.9, 0.23, 150); } else { st(0.5, 0.235, 190); }
    }
    // all that is drawn from here on stands in front of the sky: make.mjs keeps the sky aside here, to find where the moving worm may show
    if (G.atSky) G.atSky(A);
    // the worm is not a part(): a part moves the seed of every part after it, and the rest of the picture must stay as it is.
    // By day it is not in the still picture, because it moves (see the cels).
    if (!G.wormRun && !G.night) {
      if (say) say('the worm');
      A.reseed(77001 + (night ? 13 : dusk ? 7 : 0) + (G.wide ? 0 : 101));
      worm(A, G, G.worm, { dust: true });
    }
    part('crags');
    K.crag = M.rockHill(A, [[-60, yFoot]].concat(line(G.ridgeY, -40, W + 40, 62), [[W + 60, yFoot]]), yFoot, night ? { palette: 'night', size: 1.12 } : { accent: 0.03, palette: CRAG, size: 1.12 });
    part('dry bed');
    {
      const poly = BED.map(p => [p[0], p[1] - 26]).concat([[W + 30, H + 14], [-30, H + 14]]);
      M.crackedBed(A, poly, night ? { size: 40, c: A.mix('slate', 'night', 0.3), c2: 'slate' } : dusk ? { size: 40, c: A.mix('sand', 'peach', 0.55), c2: 'cream' } : { size: 40 });
    }
    part('plain');
    {
      const p = [[-30, yPlain0 - 4]].concat(PLAIN, [[W + 30, yPlain0 - 4]], BED.slice().reverse());
      K.plain = A.ground(p, night ? A.mix('umber', 'night', 0.5) : dusk ? A.mix('saffron', 'brick', 0.32) : 'saffron', { ang: -0.18, w: 30, edge: 2.4 });
      A.fill(p, 'side', night ? 'night' : dusk ? 'brick' : 'ochre', { w: 26, p: night ? 0.3 : 0.4, passes: 1, ang: 0.05, reach: 1.0, flow: 0.55, edge: 2 });
      const nd = Math.round(W * (yBed0 - yPlain0) / 3400);
      for (let i = 0; i < nd; i++) { const x = rr(20, W - 40), y = rr(plainY(x) + 14, bedY(x) - 12); A.stroke([[x, y], [x + rr(8, 26), y + rr(-1.5, 1.5)]], 'pencil', A.pick(night ? ['kajal', 'umber'] : ['umber', 'brick', 'ochre']), { w: 1, p: rr(0.3, 0.6) }); }
      // loose rocks at the foot of the crags
      const pal = night ? 'night' : 'dry';
      for (const q of G.wide ? [[0.045, 62, 36], [0.2, 74, 42], [0.245, 40, 24], [0.47, 56, 32], [0.585, 44, 26], [0.76, 70, 40], [0.905, 52, 30]] : [[0.08, 60, 36], [0.4, 70, 40], [0.47, 38, 24], [0.82, 52, 30]]) {
        const x = W * q[0]; M.rock(A, x, plainY(x) + 22, q[1], q[2], { palette: pal });
      }
    }
    part('trees on the crags');
    {
      const topY = x => { let b = K.crag.top[0]; for (const p of K.crag.top) if (Math.abs(p[0] - x) < Math.abs(b[0] - x)) b = p; return b[1]; };
      for (const t of G.cragTrees) M.tree(A, t.x, topY(t.x) + 12, t.h, t.kind, { zone, mounds: 1 });
      for (const l of K.crag.lobes) if (A.chance(0.1) && l.y > G.sky.v1 * H + 30) M.tuft(A, l.x + rr(-8, 8), l.y + rr(2, 8), rr(9, 17), A.pick(['dry', 'thorn', 'dry', 'grass']), { zone });
    }
    part('bare tree');
    A.reseed(G.bareSeed);
    K.bare = M.tree(A, G.bare.x, G.bare.y, G.bare.h, 'bare', { zone: 'A', side: 1 });
    part('on the plain');
    {
      M.tree(A, G.lens.x, G.lens.y, G.lens.h, 'lens', { zone, mounds: 1 });
      M.tree(A, G.palm.x, G.palm.y, G.palm.h, 'palm', { zone });
      M.chhatri(A, G.chh.x, G.chh.y, G.chh.s, {});
      M.shrub(A, G.shrub.x, G.shrub.y, G.shrub.s, 'dot', { zone });
      const ya = yPlain0 + (yBed0 - yPlain0) * 0.3, yb = yBed0 - 20;
      M.tuftRow(A, [[30, ya + 6], [W * 0.3, ya - 8], [W * 0.62, ya + 8], [W - 30, ya]], { zone, step: 46, s: [9, 18], kinds: ['dry', 'thorn', 'dry', 'grass'], skip: 0.34, jitter: 10 });
      M.tuftRow(A, [[26, yb - 4], [W * 0.5, yb + 6], [W - 26, yb - 6]], { zone, step: 32, s: [10, 22], kinds: ['dry', 'thorn', 'grass', 'dry'], skip: 0.24, jitter: 7 });
    }
    part('the deer listen');
    {
      M.deer(A, G.buck.x, G.buck.y, G.buck.s, { pose: 'stand', kind: 'buck' });
      M.deer(A, G.doe.x, G.doe.y, G.doe.s, { pose: 'stand', kind: 'doe' });
    }
    part('tracks on the dry bed');
    {
      const e = G.egret, sx = W * (G.wide ? 0.07 : 0.14), dy = (H - yBed0) * 0.1;
      const path = A.spline([[e.x + 26, e.y + 10], [e.x + sx, e.y + 10 + dy * 1.6], [e.x + sx * 2, e.y + 6 + dy], [e.x + sx * 3, e.y + 12 + dy * 2.2], [e.x + sx * 4, e.y + 8 + dy * 1.4], [e.x + sx * 5, e.y + 14 + dy * 2.6]], false, 13);
      path.forEach((p, i) => {
        const q = path[Math.min(path.length - 1, i + 1)], a = Math.atan2(q[1] - path[Math.max(0, i - 1)][1], q[0] - path[Math.max(0, i - 1)][0]) + rr(-0.2, 0.2);
        const sd = i % 2 ? 1 : -1, x = p[0] - Math.sin(a) * 3.2 * sd, y = p[1] + Math.cos(a) * 3.2 * sd, L = rr(4.2, 5.4);
        for (const d of [-0.5, 0, 0.5]) A.stroke([[x, y], [x + Math.cos(a + d) * L, y + Math.sin(a + d) * L]], 'pencil', 'umber', { w: 0.9, p: rr(0.5, 0.8), tin: 0, tout: 0.4 });
        A.stroke([[x, y], [x - Math.cos(a) * L * 0.4, y - Math.sin(a) * L * 0.4]], 'pencil', 'umber', { w: 0.8, p: 0.5 });
      });
    }
    part('on the dry bed');
    {
      const by = v => yBed0 + (H - yBed0) * v;
      const pads = G.wide ? [[0.08, 0.72, 25, 0], [0.31, 0.6, 21, 1.2], [0.24, 0.84, 18, 3], [0.57, 0.7, 23, 2.2], [0.79, 0.56, 19, 4], [0.9, 0.82, 24, 0.6]] : [[0.14, 0.8, 24, 0], [0.5, 0.56, 20, 1.2], [0.36, 0.86, 18, 3], [0.8, 0.7, 23, 2.2]];
      for (const q of pads) M.lotusPad(A, W * q[0], by(q[1]), q[2], { kind: 'dry', rot: q[3] });
      const stems = G.wide ? [[0.42, 0.56, 40, 62, false], [0.66, 0.78, 34, 50, true], [0.95, 0.5, 36, 54, false]] : [[0.6, 0.72, 40, 62, false], [0.86, 0.5, 34, 50, true]];
      for (const q of stems) M.lotus(A, W * q[0], by(q[1]), q[2], 'dry', { stem: q[3], flip: q[4] });
      if (night) { M.egret(A, G.egret2.x, G.egret2.y, G.egret2.s, { pose: 'sleep' }); M.egret(A, G.egret.x, G.egret.y, G.egret.s, { pose: 'sleep' }); }   // by day they are loose drawings
      const pal = night ? 'night' : 'dry';
      M.rock(A, 44, H - 30, 50, 28, { palette: pal });
      M.rock(A, W - 96, H - 34, 84, 46, { palette: pal });
      M.rock(A, W - 40, H - 22, 44, 26, { palette: pal });
      M.tuftRow(A, [[20, H - 22], [W * 0.5, H - 16], [W - 20, H - 24]], { zone, step: 36, s: [10, 20], kinds: ['dry', 'thorn', 'dry'], skip: 0.3, jitter: 5 });
    }
    return K;
  };

  /* ====================================================================== THE FIRST LINES */
  P.sketch = function (A, G) {
    const { W, H, line } = G, rr = A.rr;
    const sk = (pts, o) => M.sketch(A, pts, Object.assign({ w: 3.4 }, o, { p: Math.min(0.69, ((o && o.p) || 0.6) * 1.2) }));
    A.reseed(41337 + (G.wide ? 0 : 9));
    sk(line(G.ridgeY, 0, W, 26)); sk(line(G.plainY, 0, W, 40)); sk(line(G.bedY, 0, W, 40));
    sk(A.ellipse(G.orbX, G.orbY, 30, 30), { closed: true });
    // the bare tree and the bird on it
    const b = G.bare, pe = G.perch, s = G.peaS;
    sk(A.spline([[b.x, b.y], [b.x - 8, b.y - b.h * 0.2], [b.x + 6, b.y - b.h * 0.4], [b.x - 10, b.y - b.h * 0.72], [b.x - 20, b.y - b.h]]));
    sk(A.spline([[b.x + 2, b.y - b.h * 0.42], [(b.x + pe[0]) / 2 + 8, b.y - b.h * 0.6], [pe[0], pe[1]], [pe[0] + 26, pe[1] - 30]]), { p: 0.5 });
    sk(A.ellipse(pe[0], pe[1] - s * 0.42, s * 0.34, s * 0.42), { closed: true, p: 0.5 });
    sk(A.spline([[pe[0] - s * 0.24, pe[1] - s * 0.3], [pe[0] - s * 0.6, pe[1] + s], [pe[0] - s * 0.52, pe[1] + s * 2.3]]), { p: 0.5 });
    sk(A.spline([[pe[0] + s * 0.1, pe[1] - s * 0.76], [pe[0] + s * 0.1, pe[1] - s * 1.3], [pe[0] + s * 0.26, pe[1] - s * 1.65]]), { p: 0.45 });
    // the kiosk
    const c = G.chh, cw = c.s * 0.5, chh = c.s * 0.82;
    sk([[c.x - cw, c.y], [c.x - cw, c.y - chh], [c.x + cw, c.y - chh], [c.x + cw, c.y]]);
    sk(A.ellipse(c.x, c.y - chh, cw * 0.74, c.s * 0.5, 0, Math.PI, 2 * Math.PI));
    // trees
    const l = G.lens, pm = G.palm;
    sk(A.ellipse(l.x, l.y - l.h * 0.62, l.h * 0.3, l.h * 0.34), { closed: true, p: 0.5 });
    sk([[l.x, l.y], [l.x + rr(-3, 3), l.y - l.h * 0.3]], { p: 0.5 });
    sk(A.spline([[pm.x, pm.y], [pm.x + 8, pm.y - pm.h * 0.5], [pm.x - 4, pm.y - pm.h * 0.9]]), { p: 0.5 });
    for (const a of [-2.7, -2.1, -1.5, -0.9, -0.4]) sk([[pm.x - 4, pm.y - pm.h * 0.9], [pm.x - 4 + Math.cos(a) * pm.h * 0.26, pm.y - pm.h * 0.9 + Math.sin(a) * pm.h * 0.2 + 16]], { p: 0.4 });
    // the deer and the egrets
    for (const d of [G.buck, G.doe]) { sk(A.ellipse(d.x - d.s * 0.05, d.y - d.s * 0.8, d.s * 0.56, d.s * 0.24), { closed: true, p: 0.45 }); sk([[d.x + d.s * 0.4, d.y - d.s * 0.9], [d.x + d.s * 0.66, d.y - d.s * 1.46]], { p: 0.45 }); }
    for (const e of [G.egret, G.egret2]) sk(A.ellipse(e.x, e.y - e.s * 0.62, e.s * 0.16, e.s * 0.3), { closed: true, p: 0.4 });
    // a few of the cracks
    for (let i = 0; i < (G.wide ? 16 : 12); i++) {
      const x = rr(30, W - 60), y = rr(G.bedY(x) + 20, H - 26), d = rr(26, 52);
      sk([[x, y], [x + d * 0.5, y + rr(-9, 9)], [x + d, y + rr(-6, 6)], [x + d * 1.3, y + rr(8, 20)]], { p: 0.36 });
    }
    // the worm behind the crags: its back and its mouth (last, so the lines before it stay as they were).  By day it moves, so it has no first lines.
    if (!G.wormRun && !G.night) {
      const B = wormBody(A, G.worm), e = B.cl[B.n - 1], d = B.dir[B.n - 1];
      sk(B.top, { p: 0.5 });
      sk(A.ellipse(e[0], e[1], d[2] * 0.44, d[2], Math.atan2(d[1], d[0])), { closed: true, p: 0.42 });
    }
  };

  /* ====================================================================== THE WORM AND ITS RIDERS */
  // the two sides of the body: it is thinner at the tail and full at the mouth
  function wormBody(A, w) {
    const cl = A.spline(w.cl, false, 4), n = cl.length, top = [], bot = [], dir = [];
    for (let i = 0; i < n; i++) {
      const a = cl[Math.max(0, i - 1)], b = cl[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
      const r = w.r * (0.7 + 0.3 * Math.min(1, i / (n - 1) * 1.25));
      top.push([cl[i][0] + uy * r, cl[i][1] - ux * r]); bot.push([cl[i][0] - uy * r, cl[i][1] + ux * r]); dir.push([ux, uy, r]);
    }
    return { cl, top, bot, dir, n };
  }
  const flat = (A, pts, c, w) => A.fill([pts], 'pastel', c, { w, passes: 2, p: 1, reach: 1.7, gap: 0.42, cv: 0.012, len: 70, streak: 0.18 });
  // one rider: a robe, a cloak that the wind takes, a head-cloth, and a line to the hook that holds the worm
  function rider(A, x, y, h, c, o) {
    const rr = A.rr, sx = x + h * 0.07, sy = y - h * 0.74;                 // the shoulders: they lean into the ride
    flat(A, [[sx - h * 0.1, sy], [x - h * rr(0.56, 0.7), y - h * rr(0.4, 0.56)], [x - h * 0.2, y - h * 0.2]], c[1], 1.2);
    const robe = [[sx - h * 0.15, sy], [sx + h * 0.15, sy], [x + h * 0.22, y], [x - h * 0.22, y]];
    flat(A, robe, c[0], 1.4);
    A.dot(sx + h * 0.03, sy - h * 0.13, 'pastel', A.mix('peach', 'umber', 0.4), { w: h * 0.25, p: 1 });
    A.dot(sx - h * 0.03, sy - h * 0.23, 'pastel', c[1], { w: h * 0.23, p: 1 });
    const hand = [sx + h * 0.4, sy + h * 0.2];
    A.stroke([[sx + h * 0.1, sy + h * 0.08], hand], 'kajal', c[0], { w: h * 0.12, p: 1, tin: 0, tout: 0 });
    if (o.staff) A.stroke([[hand[0] - h * 0.06, hand[1] + h * 0.34], [hand[0] + h * 0.14, hand[1] - h * 1.15]], 'kajal', o.line, { w: 0.9, p: 0.9, tin: 0, tout: 0.1 });
    else {
      const q = o.rope;
      A.stroke(A.spline([hand, [(hand[0] + q[0]) / 2, (hand[1] + q[1]) / 2 + h * 0.16], q], false, 2), 'pencil', o.line, { w: 0.8, p: 0.85, tin: 0, tout: 0 });
      A.stroke([[q[0] - 1.6, q[1] - 2.2], [q[0] + 0.6, q[1] + 1.6]], 'kajal', o.line, { w: 1.0, p: 0.9, tin: 0, tout: 0 });
    }
    A.outline(robe, 'pencil', o.line, { closed: true, w: 0.6, p: 0.5, pull: 14, again: 0 });
  }
  // w: the body (cl in sheet units).  o.dust: draw the dust where it meets the sand (the still picture), or not (the moving worm, whose dust moves too)
  function worm(A, G, w, o) {
    const rr = A.rr, night = G.night, dusk = G.dusk;
    const B = wormBody(A, w), n = B.n, e = B.cl[n - 1], ux = B.dir[n - 1][0], uy = B.dir[n - 1][1], r = B.dir[n - 1][2], rot = Math.atan2(uy, ux);
    const skin = night ? A.mix('slate', 'night', 0.45) : dusk ? A.mix(A.mix('sand', 'umber', 0.5), 'brick', 0.22) : A.mix('sand', 'umber', 0.46);
    const deep = night ? 'night' : 'sepia', pale = night ? 'slate' : 'cream', line = night ? 'kajal' : 'sepia';
    const curl = night ? ['slate', 'storm', 'slate', 'grey', 'slate'] : null, grit = night ? ['slate', 'grey', 'storm'] : null;
    const x0 = B.cl[0][0], x1 = e[0], foot = x => G.ridgeY(x) + 6;
    // dust behind it: the wake it leaves, and a high burst where the head comes up out of the sand
    if (o.dust) {
      for (let i = 0; i < 7; i++) { const x = x0 + (x1 - x0) * (i + rr(0.2, 0.8)) / 7; dust(A, x, foot(x) - 4, rr(16, 26), 10, 2, curl, grit); }
      for (let i = 0; i < 3; i++) dust(A, x1 - r * rr(0.2, 2.4), e[1] + r * rr(0.6, 1), rr(24, 32), 13, 3, curl, grit);
    }
    const body = A.roughen(B.top.concat(B.bot.slice().reverse()), 0.7, 14, true);
    A.fill([body], 'pastel', skin, { w: 5, passes: 2, p: 1, reach: 1.6, ang: rot + 0.25, cv: 0.02 });
    A.withMask([body], () => {
      // the underside in shadow, the back in the light, and the rings of the body
      A.stroke(B.bot.map((p, i) => [p[0] + B.dir[i][1] * B.dir[i][2] * 0.35, p[1] - B.dir[i][0] * B.dir[i][2] * 0.35]), 'side', deep, { w: w.r * 0.8, p: 0.32 });
      A.stroke(B.top.map((p, i) => [p[0] - B.dir[i][1] * B.dir[i][2] * 0.3, p[1] + B.dir[i][0] * B.dir[i][2] * 0.3]), 'chalk', pale, { w: w.r * 0.3, p: 0.4 });
      for (let i = 2; i < n - 2; i += 3) {
        const dx = B.dir[i][0], dy = B.dir[i][1], bow = B.dir[i][2] * 0.3, c = B.cl[i];
        const arc = A.spline([B.top[i], [c[0] + dx * bow, c[1] + dy * bow], B.bot[i]], false, 2);
        A.stroke(arc.map(p => [p[0] - dx * 2.3, p[1] - dy * 2.3]), 'chalk', pale, { w: 1.7, p: 0.5 });
        A.stroke(arc, 'pencil', deep, { w: 1.1, p: 0.78 });
      }
    });
    mouth(A, e, ux, uy, r, skin, pale, line, night);
    A.outline(B.top, 'kajal', line, { w: 1.15, p: 0.75, pull: 46 });
    A.outline(B.bot, 'kajal', line, { w: 1.0, p: 0.55, pull: 46 });
    // the riders stand behind the mouth, each with a line to a hook set in a ring ahead of them
    const cols = night ? [['storm', 'slate'], ['plum', 'mauve'], ['slate', 'ice'], ['storm', 'stone']] : [['neel', 'khadi'], ['lac', 'haldi'], ['khadi', 'sindoor'], ['bottle', 'cream']];
    w.riders.forEach((t, j) => {
      const i = Math.round(t * (n - 1)), p = B.top[i], q = B.top[Math.min(n - 2, i + 6)];
      rider(A, p[0], p[1] + 1, w.h * rr(0.92, 1.08), cols[j % cols.length], { staff: j === 1, rope: [q[0], q[1] + 1.5], line });
    });
    // sand runs off the head, and dust rises in front of the body where it meets the ground
    if (o.dust) {
      for (let i = 0; i < 34; i++) A.dot(e[0] - rr(-6, r * 2.6), e[1] + r * rr(0.75, 1.9), 'chalk', A.pick(grit || ['sand', 'cream', 'khadi']), { w: rr(1, 2), p: 0.8 });
      for (let i = 0; i < 7; i++) { const x = x0 + 30 + (x1 - x0 - 20) * (i + rr(0.2, 0.8)) / 7; dust(A, x, foot(x) + 4, rr(12, 20), 8, 1, curl, grit); }
    }
  }
  // the mouth, seen a little from the front: a thick pale lip, the dark of the throat, and rings of teeth that point inward.
  // e is the end of the body, (ux, uy) the way it faces.
  function mouth(A, e, ux, uy, r, skin, pale, line, night) {
    const rr = A.rr, rot = Math.atan2(uy, ux);
    const cr = Math.cos(rot), sr = Math.sin(rot), mx = e[0] + ux * r * 0.12, my = e[1] + uy * r * 0.12, rx = r * 0.4, ry = r * 0.8;
    const ring = (s, k) => A.ellipse(mx + ux * r * k, my + uy * r * k, rx * s, ry * s, rot);
    const lip = A.ellipse(mx, my, r * 0.56, r * 1.04, rot), maw = ring(1, 0.03);
    A.fill([lip], 'pastel', A.mix(skin, pale, 0.55), { w: 3, passes: 2, p: 1, reach: 1.5 });
    A.fill([maw], 'pastel', night ? A.mix('plum', 'night', 0.5) : 'maroon', { w: 2.4, passes: 2, p: 1, reach: 1.5 });
    A.fill([ring(0.42, 0.1)], 'pastel', 'kajal', { w: 2, passes: 2, p: 0.95, reach: 1.4 });
    const fang = (s0, s1, m, wd) => {
      for (let k = 0; k < m; k++) {
        const a = (k + rr(-0.2, 0.2)) / m * 2 * Math.PI, lx = rx * Math.cos(a), ly = ry * Math.sin(a), f = s1 + rr(-0.05, 0.05);
        const at = s => [mx + ux * r * 0.03 + (lx * cr - ly * sr) * s, my + uy * r * 0.03 + (lx * sr + ly * cr) * s];
        A.stroke([at(s0), at(f)], 'chalk', A.pick(['khadi', 'khadi', 'cream']), { w: wd, p: 1, tin: 0, tout: 0.95, wmin: 0.2 });
      }
    };
    fang(0.99, 0.66, 20, 2.3); fang(0.7, 0.48, 13, 1.5);
    A.outline(maw, 'pencil', line, { closed: true, w: 0.8, p: 0.6, pull: 24 });
    A.outline(lip, 'kajal', line, { closed: true, w: 1.1, p: 0.75, pull: 30 });
    // folds of the lip
    for (let k = 0; k < 9; k++) {
      const a = (k + rr(-0.2, 0.2)) / 9 * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a);
      const at = (ex, ey) => [mx + ex * ca * cr - ey * sa * sr, my + ex * ca * sr + ey * sa * cr];
      A.stroke([at(rx * 1.06, ry * 1.04), at(r * 0.53, r * 1.0)], 'pencil', line, { w: 0.8, p: 0.6 });
    }
  }
  // One band of the swimming worm, its head to the right, centred on (x, y).  The page lays the bands one over another from the tail
  // to the head, half an r apart (so that its sides bend smoothly along the wave), and of each band only the back part shows (vis long):
  // the detail is drawn there.  The skin, the shade under the belly and the light on the back, the grain and the specks of the skin;
  // and on every second band (o.line) the ring line at the back edge, with light on its lip, sand caught in the fold and fine folds behind it.
  // k makes the bands a little unlike.  o.full: all of the band shows (the first ring, behind the mouth).
  function wormRing(A, x, y, r, k, o) {
    const rr = A.rr, L = r * 1.1, bow = r * 0.3, full = o.full, vis = full ? 2 * L : o.vis;
    const skin = A.mix('sand', 'umber', [0.45, 0.47, 0.49][k % 3]);
    const edge = t => x - L + bow * (1 - t * t);              // the back edge, at the height t (-1 at the top of the body, 1 at the bottom)
    const curve = (dx, t0, t1) => { const p = []; for (let i = 0; i <= 10; i++) { const t = t0 + (t1 - t0) * i / 10; p.push([edge(t) + dx, y + t * r]); } return p; };
    const back = curve(0, -1, 1), body = A.roughen(back.concat(curve(2 * L, 1, -1)), 0.5, 10, true);
    A.fill([body], 'pastel', skin, { w: 4, passes: 2, p: 1, reach: 1.5, ang: 0.25, cv: 0.02 });
    A.withMask([body], () => {
      // shade under the belly, deepest at the bottom, light along the back, and a warm band along the side
      A.stroke([[x - L - 6, y + r * 0.66], [x + L + r, y + r * 0.66]], 'side', 'sepia', { w: r * 0.75, p: 0.34 });
      A.stroke([[x - L - 6, y + r * 0.93], [x + L + r, y + r * 0.93]], 'side', 'umber', { w: r * 0.3, p: 0.32 });
      A.stroke([[x - L - 6, y - r * 0.66], [x + L + r, y - r * 0.66]], 'chalk', 'cream', { w: r * 0.28, p: 0.42 });
      A.stroke([[x - L - 6, y - r * 0.12], [x + L + r, y - r * 0.12]], 'chalk', 'ochre', { w: r * 0.16, p: 0.2 });
      // the folds of the ring: fine lines that follow its edge, close behind it, fewer and fainter toward the next ring
      const folds = full ? [[0.16, -0.75, 0.42], [0.34, -0.4, 0.3], [0.64, 0.0, 0.26], [1.05, -0.5, 0.3], [1.5, -0.2, 0.24]] : o.line ? [[0.15, -0.75, 0.42], [0.32, -0.35, 0.28]] : [[0.22, 0.05, 0.22]];
      for (const [dx, t0, p] of folds) A.stroke(curve(r * dx, t0 + rr(-0.1, 0.1), 0.97), 'pencil', 'sepia', { w: 0.7, p, tin: 0.3, tout: 0.1 });
      // the grain of the skin: short strokes along the body, many in the shade and few in the light
      const n = Math.round(28 * vis / r);
      for (let i = 0; i < n; i++) {
        const t = Math.min(0.96, -0.9 + 1.9 * Math.pow(rr(0, 1), 0.7)), sx = edge(t) + rr(0.08, 0.86) * vis, l = r * rr(0.12, 0.3), dark = t > 0.2;
        A.stroke([[sx, y + t * r], [sx + l, y + t * r + rr(-0.6, 0.6)]], 'pencil', dark ? 'sepia' : 'umber', { w: rr(0.5, 0.75), p: dark ? rr(0.3, 0.5) : rr(0.15, 0.3), tin: 0.3, tout: 0.3 });
      }
      // pores and specks
      for (let i = 0; i < n * 0.8; i++) { const t = rr(-0.9, 0.95); A.dot(edge(t) + rr(0.05, 0.95) * vis, y + t * r, 'chalk', t > 0.3 ? 'sepia' : A.pick(['umber', 'cream', 'umber']), { w: rr(0.7, 1.2), p: rr(0.4, 0.7) }); }
    });
    // the edge of the ring: light on its lip, then the line, and sand caught in the fold
    if (o.line || full) {
      A.stroke(curve(-2.4, -1, 1), 'chalk', 'cream', { w: 2, p: 0.55 });
      A.stroke(back, 'pencil', 'sepia', { w: 1.3, p: 0.8 });
      for (let i = 0; i < 7; i++) { const t = rr(0.05, 0.92); A.dot(edge(t) + rr(0.5, 2.5), y + t * r, 'chalk', A.pick(['khadi', 'cream', 'sand']), { w: rr(1, 1.7), p: 0.8 }); }
    }
    // the sides of the body, a little longer than the part that shows, so that they run on from band to band
    const run = Math.min(2 * L, vis + r * 0.12);
    A.stroke([[x - L, y - r], [x - L + run, y - r]], 'kajal', 'sepia', { w: 1.2, p: 0.75, tin: 0, tout: 0 });
    A.stroke([[x - L, y + r], [x - L + run, y + r]], 'kajal', 'sepia', { w: 1.05, p: 0.55, tin: 0, tout: 0 });
  }
  // the head of the swimming worm: its first ring, all of it, and the open mouth in front of it (the same mouth as the worm of the night)
  function wormHead(A, x, y, r, k) {
    wormRing(A, x, y, r, k, { full: true });
    mouth(A, [x + r * 1.1, y], 1, 0, r, A.mix('sand', 'umber', 0.46), 'cream', 'sepia', false);
  }
  // sand that pours off the head of the moving worm and flies out from under it; (x, y) is the mouth
  function spray(A, x, y, r) {
    const rr = A.rr;
    // a little darker than the dust on the plain, so that it shows against the yellow sky of the day.  A bigger worm throws more.
    const n = r / 16;
    for (let i = 0; i < 34 * n; i++) A.dot(x - rr(-6, r * 2.6), y + r * rr(0.75, 1.9), 'chalk', A.pick(['umber', 'sand', 'sepia', 'khadi']), { w: rr(1.3, 2.3), p: 0.85 });
    for (let i = 0; i < 8 * n; i++) {
      const px = x + r * rr(-0.4, 0.9), py = y + r * rr(0.8, 1.4);
      A.stroke([[px, py], [px + rr(3, 7), py - rr(2, 6)]], 'chalk', A.pick(['khadi', 'umber', 'cream']), { w: rr(1.4, 2), p: 0.9, tin: 0, tout: 0.6 });
    }
  }
  // a grain of the sand that the worm throws up, at (x, y): a pressed dot with a speck or two by it, pale or dark
  function grain(A, x, y, dark) {
    const rr = A.rr, cs = dark ? ['umber', 'sepia', 'umber'] : ['khadi', 'cream', 'sand'];
    A.dot(x, y, 'pastel', A.pick(cs), { w: rr(3.6, 4.2), p: 1 });
    A.dot(x + rr(-0.6, 0.6), y + rr(-0.6, 0.6), 'chalk', A.pick(cs), { w: rr(2.8, 3.4), p: 0.9 });
    for (let i = 0; i < 2; i++) A.dot(x + rr(-3.5, 3.5), y + rr(-3, 3), 'chalk', A.pick(cs), { w: rr(1.2, 1.7), p: 0.85 });
  }
  // a streak of sand that pours off the back of the worm, l long, falling down to (x, y): thin at the top and full at the bottom
  function pour(A, x, y, l, dark) {
    const rr = A.rr;
    A.stroke([[x + rr(-0.6, 0.6), y - l], [x + rr(-0.3, 0.3), y - l * 0.5], [x, y]], 'chalk', dark ? 'umber' : 'sand', { w: 1.8, p: 0.9, tin: 0.8, tout: 0 });
    A.dot(x + rr(-1, 1), y - l * rr(0.3, 0.7), 'chalk', dark ? 'sepia' : 'khadi', { w: rr(1, 1.4), p: 0.8 });
  }
  // the sand that heaves up over the worm as it swims under it: a strip of ground w by h, with (x, y) its top left.  The page lays
  // the strip end to end (and one over another where the far sand is high) and cuts it to the line of the heave.  The strips stay
  // where they are while the heave runs along, so the grain of the sand stays put.  What runs off one side of the strip comes in
  // again at the other side, so that the edges meet.  (The page lays a flat ground of bed under it, so no paper shows through.)
  function swellStrip(A, x, y, w, h) {
    const rr = A.rr, round = (px, py, e) => {
      const out = [];
      for (const kx of [0, px < e ? w : null, px > w - e ? -w : null]) for (const ky of [0, py < e ? h : null, py > h - e ? -h : null])
        if (kx !== null && ky !== null) out.push([x + px + kx, y + py + ky]);
      return out;
    };
    A.ground([[[x - 20, y - 20], [x + w + 20, y - 20], [x + w + 20, y + h + 20], [x - 20, y + h + 20]]], 'saffron', { w: 16, edge: 0, rub: 6, c2: 'haldi', top: 0.55 });
    // the ripples the wind leaves in it, and its grain
    for (let i = 0; i < w * h / 380; i++) {
      const l = rr(4, 9), px = rr(0, w), py = rr(0, h), up = rr(0.4, 1), c = A.pick(['ochre', 'umber', 'ochre']), o = { w: rr(0.6, 0.9), p: rr(0.25, 0.45), tin: 0.3, tout: 0.3 };
      for (const [sx, sy] of round(px + l / 2, py, l / 2 + 2)) A.stroke([[sx - l / 2, sy], [sx, sy - up], [sx + l / 2, sy]], 'pencil', c, o);
    }
    for (let i = 0; i < w * h / 320; i++) {
      const px = rr(0, w), py = rr(0, h), c = A.pick(['cream', 'khadi', 'umber', 'sand']), o = { w: rr(0.8, 1.4), p: rr(0.5, 0.8), ang: rr(0, 6.283) };
      for (const [sx, sy] of round(px, py, 2)) A.dot(sx, sy, 'chalk', c, o);
    }
  }

  /* ====================================================================== THE LOOSE DRAWINGS */
  // a puff of dust: small curls of chalk on a low mound, higher and wider every time
  function dust(A, x, y, r, n, i, curl, grit) {
    curl = curl || ['cream', 'khadi', 'sand', 'ochre', 'cream']; grit = grit || ['sand', 'cream', 'umber'];
    for (let j = 0; j < n; j++) {
      const a = A.rr(Math.PI, 2 * Math.PI), d = r * A.rr(0.3, 1), cx = x + Math.cos(a) * d * 1.3, cy = y + Math.sin(a) * d * 0.6 - i * 2, q = A.rr(3.4, 6) + i * 0.8;
      A.stroke(A.ellipse(cx, cy, q, q * 0.8, 0, A.rr(2.6, 3.4), A.rr(5.4, 6.6)), 'chalk', A.pick(curl), { w: A.rr(1.6, 2.6), p: A.rr(0.65, 0.95) });
    }
    for (let j = 0; j < n; j++) A.dot(x + A.rr(-1, 1) * r * 1.3, y - A.rr(0, 0.75) * r, 'chalk', A.pick(grit), { w: A.rr(1.1, 2), p: 0.75 });
  }
  // the dust the moving worm throws up: like dust(), but bolder, with pale curls and dark grit, so that it shows against the yellow sky
  function puff(A, x, y, r, n, i) {
    const rr = A.rr;
    for (let j = 0; j < n; j++) {
      const a = rr(Math.PI, 2 * Math.PI), d = r * rr(0.3, 1), cx = x + Math.cos(a) * d * 1.3, cy = y + Math.sin(a) * d * 0.6 - i * 2, q = rr(4, 7) + i;
      A.stroke(A.ellipse(cx, cy, q, q * 0.8, 0, rr(2.6, 3.4), rr(5.4, 6.6)), 'chalk', A.pick(['khadi', 'khadi', 'stone', 'khadi', 'sand']), { w: rr(2.2, 3.2), p: rr(0.8, 1) });
    }
    for (let j = 0; j < n; j++) A.dot(x + rr(-1, 1) * r * 1.3, y - rr(0, 0.75) * r, 'chalk', A.pick(['umber', 'sepia', 'stone']), { w: rr(1.3, 2.2), p: 0.8 });
  }
  // a kite, seen from below as it turns: two long wings, the tips lifted, and a forked tail
  function kite(A, x, y, s, lift) {
    for (const sg of [-1, 1]) A.stroke([[x, y], [x + sg * s * 0.42, y - s * (0.1 + lift)], [x + sg * s * 0.92, y - s * (0.03 + lift * 1.5)], [x + sg * s * 1.12, y - s * (0.12 + lift * 2.3)]], 'kajal', 'sepia', { w: s * 0.15, p: 0.95, tin: 0, tout: 0.7, t0: 0.1, wob: 0.3 });
    A.stroke([[x, y - s * 0.2], [x, y + s * 0.3]], 'kajal', 'sepia', { w: s * 0.14, p: 1, tin: 0.3, tout: 0.2 });
    for (const sg of [-1, 1]) A.stroke([[x, y + s * 0.24], [x + sg * s * 0.13, y + s * 0.5]], 'kajal', 'sepia', { w: s * 0.08, p: 0.9, tin: 0, tout: 0.5 });
  }

  P.cels = function (G) {
    const { W, night, dusk, yPlain0, yBed0, plainY } = G, C = [];
    const cel = (name, w, h, ax, ay, draw) => C.push({ name, w: Math.ceil(w), h: Math.ceil(h), ax, ay, draw });

    [[9, 6], [16, 8], [24, 11], [33, 13]].forEach((q, i) => cel('ring' + i, 136, 88, 68, 70, (A, x, y) => dust(A, x, y, q[0], q[1], i)));

    // clouds: thin, high and slow
    [[230, 9], [300, 11], [190, 8]].forEach((q, i) => cel('cloud' + i, q[0] + 44, 64, 22, 32, (A, x, y) =>
      M.cloudBand(A, [[x, y], [x + q[0] * 0.5, y - A.rr(3, 8)], [x + q[0], y + A.rr(-3, 4)]], q[1], { kind: 'streak', n: 3 + (i % 2), c: night ? 'storm' : dusk ? 'gulabi' : 'khadi' })));

    if (!night) {
      const m = G.orbR * 3.5;
      for (let v = 0; v < 3; v++) cel('sun' + v, m * 2, m * 2, m, m, (A, x, y) => M.sun(A, x, y, G.orbR, { rays: 32 }));
      // heat over the ground: short wavering marks, never in the same place
      const hy0 = Math.floor(yPlain0 + 4), hh = Math.ceil(yBed0 + 4 - hy0), n = Math.round(W / (G.wide ? 34 : 24));
      for (let v = 0; v < 3; v++) cel('heat' + v, W, hh, 0, 0, (A, x, y) => {
        for (let i = 0, k = 0; i < n && k < n * 8; k++) {
          const gx = A.rr(24, W - 40), gy = plainY(gx) + 12 + (G.bedY(gx) - 26 - plainY(gx)) * Math.pow(A.rnd(), 1.5), l = A.rr(9, 19) * (0.75 + 1.1 * G.depth(gy));
          if (!G.clear(gx, gy, 12)) continue;
          i++;
          const up = A.rr(1.2, 2.6);
          A.stroke([[x + gx - l, y + gy - hy0], [x + gx - l * 0.5, y + gy - hy0 - up], [x + gx, y + gy - hy0], [x + gx + l * 0.5, y + gy - hy0 + up], [x + gx + l, y + gy - hy0]], 'chalk', A.pick(['cream', 'cream', 'khadi', 'haldi']), { w: A.rr(1.3, 1.9), p: A.rr(0.6, 0.95) });
        }
      });
      G.heat = [0, hy0];
      [0.02, 0.16].forEach((lift, i) => cel('kite' + i, 64, 40, 32, 22, (A, x, y) => kite(A, x, y, 22, lift)));
      { const e = G.egret2; cel('egretB', e.s * 1.27, e.s * 1.52, e.s * 0.64, e.s * 1.39, (A, x, y) => M.egret(A, x, y, e.s, { pose: 'look' })); }
      // does at a run: rising, at the top of the bound, coming down
      [-0.34, -0.1, 0.16].forEach((tilt, i) => cel('doe' + i, 150, 132, 75, 116, (A, x, y) => M.deer(A, x, y, 50, { pose: 'leap', kind: 'doe', lift: 0, tilt })));
      ['still', 'look'].forEach((pose, i) => cel('egret' + i, G.egret.s * 1.27, G.egret.s * 1.52, G.egret.s * 0.64, G.egret.s * 1.39, (A, x, y) => M.egret(A, x, y, G.egret.s, { pose })));
    } else {
      [1.25, 0.72].forEach((s, i) => cel('fly' + i, 40, 40, 20, 20, (A, x, y) => M.fireflies(A, [[x - 1, y - 1], [x + 1, y - 1], [x + 1, y + 1], [x - 1, y + 1]], 1, { trail: 0, s })));
      [3, 5.5, 8].forEach((r, i) => cel('spark' + i, 26, 26, 13, 13, (A, x, y) => M.sparkle(A, x, y, r)));
    }

    // the peacock who waits: now and then he shifts on the branch
    const s = G.peaS;
    [0, 0.03, 0.06].forEach((tilt, i) => cel('pea' + i, s * 2.0, s * 4.8, s * 1.2, s * 2.15, (A, x, y) => M.peacockPerched(A, x, y, s, { tilt })));

    if (!night && !dusk) ['up', 'down'].forEach((wings, i) => cel('parrot' + i, 76, 64, 38, 32, (A, x, y) => M.parrot(A, x, y, 34, { pose: 'fly', ang: Math.PI, wings })));

    // the worm by day: three drawings of a ring of its body and of its head (the page turns them along the line it swims), its riders,
    // the sand that pours off its head, the dust and the sand it throws up, the swell, and the mask of where it may show
    // (the mask is not drawn: make.mjs cuts it from the still picture and gives it as pix)
    if (G.wormRun) {
      const w = G.wormRun, r = w.r;
      for (let k = 0; k < 3; k++) cel('wring' + k, r * 3.2, r * 2.5, r * 1.6, r * 1.25, (A, x, y) => wormRing(A, x, y, r, k, { line: true, vis: r * w.gap * 1.06 }));
      for (let k = 0; k < 3; k++) cel('wband' + k, r * 3.2, r * 2.5, r * 1.6, r * 1.25, (A, x, y) => wormRing(A, x, y, r, k + 3, { line: false, vis: r * w.gap * 1.06 }));
      for (let k = 0; k < 3; k++) cel('whead' + k, r * 3.8, r * 2.5, r * 1.6, r * 1.25, (A, x, y) => wormHead(A, x, y, r, k));
      const cols = [['neel', 'khadi'], ['lac', 'haldi'], ['khadi', 'sindoor'], ['bottle', 'cream']], h = w.h;
      w.riders.forEach((_, j) => cel('wrider' + j, h * 2.6, h * 2.6, h * 1.1, h * 1.8, (A, x, y) =>
        rider(A, x, y, h, cols[j % cols.length], { staff: j === 1, rope: [x + h * 1.0, y + 1.5], line: 'sepia' })));
      for (let k = 0; k < 3; k++) cel('wspray' + k, r * 4.4, r * 2.2, r * 3, 0, (A, x, y) => spray(A, x, y, r));
      // the dust it throws up, higher and wider every time, and as big as the worm
      const f = r / 20;
      [[10, 7], [16, 9], [22, 10], [28, 12]].forEach((q, i) => cel('wdust' + i, 120 * f, 84 * f, 60 * f, 66 * f, (A, x, y) => puff(A, x, y, q[0] * f, Math.round(q[1] * f), i)));
      // the sand it throws up when it breaks out, two pale grains and two dark; and the streaks of sand that pour off its back,
      // short, longer and long (the page takes a longer one as they fall faster), three pale and three dark
      for (let k = 0; k < 4; k++) cel('wgrain' + k, 12, 12, 6, 6, (A, x, y) => grain(A, x, y, k > 1));
      [false, true].forEach((dark, j) => [4, 8, 13].forEach((l, i) => cel('wpour' + (j * 3 + i), 8, l + 5, 4, l + 2, (A, x, y) => pour(A, x, y, l, dark))));
      // the swell: a strip of sand tile[0] long and tile[1] high, its anchor at its left end, r above its foot; light along its crest
      // and shade on its face
      const [tw, th] = w.tile;
      cel('wswell', tw, th, 0, th - r, (A, x, y) => swellStrip(A, x, y - th + r, tw, th));
      for (let k = 0; k < 3; k++) cel('wcrest' + k, 16, 8, 8, 4, (A, x, y) => A.stroke([[x - 5.5, y + 0.6], [x, y - A.rr(0.2, 0.8)], [x + 5.5, y + 0.6]], 'chalk', A.pick(['cream', 'khadi', 'cream']), { w: A.rr(1.5, 1.9), p: 0.9, tin: 0.3, tout: 0.3 }));
      for (let k = 0; k < 2; k++) cel('wtick' + k, 12, 8, 2, 5, (A, x, y) => A.stroke([[x, y], [x + 3, y - 0.8], [x + 6.5, y - A.rr(1.6, 2.6)]], 'pencil', 'sepia', { w: 0.9, p: 0.6, tin: 0.2, tout: 0.4 }));
      C.push({ name: 'wmask', w: G.skyMask.w, h: G.skyMask.h, ax: 0, ay: 0, pix: G.skyMask.pix });
    }
    return C;
  };

  /* ====================================================================== WHAT THE PAGE DOES WITH THEM */
  P.actors = function (G) {
    const { W, H, wide, night, dusk } = G, a = [], r0 = v => Math.round(v);
    {
      // kept high: lower down a cloud would pass in front of the bare tree, which is part of the still picture
      const rows = wide ? [[0.08, 0.052, 3.2], [0.62, 0.105, 2.4], [-0.2, 0.08, 4]] : [[0.3, 0.228, 2.6], [-0.1, 0.25, 3.4], [0.7, 0.05, 2]];
      a.push({ type: 'drift', z: 1, items: rows.map((q, i) => ({ cel: 'cloud' + i, x: r0(W * q[0]), y: r0(H * q[1]), v: q[2] })), wrap: [-380, W + 40] });
    }
    if (night) a.push({ type: 'twinkle', z: 0, cels: ['spark0', 'spark1', 'spark2'], box: [20, 16, W - 20, r0(G.yPlain0 - H * (wide ? 0.2 : 0.16))], every: [0.5, 1.6] });
    else {
      a.push({ type: 'boil', z: 0, cels: ['sun0', 'sun1', 'sun2'], x: r0(G.orbX), y: r0(G.orbY), hold: 4 });
      a.push({ type: 'wheel', z: 2, cels: ['kite0', 'kite1'], cx: r0(G.kites.cx), cy: r0(G.kites.cy), rx: G.kites.rx, ry: G.kites.ry, period: 30, n: 2, size: [0.72, 1] });
      a.push({ type: 'boil', z: 3, cels: ['heat0', 'heat1', 'heat2'], x: r0(G.heat[0]), y: r0(G.heat[1]), hold: 3 });
    }
    a.push({ type: 'rings', z: 4, cels: ['ring0', 'ring1', 'ring2', 'ring3'], pts: G.open, every: night ? [4, 9] : [1.6, 4.4], hold: 2 });
    a.push({ type: 'sway', z: 5, cels: ['pea0', 'pea1', 'pea2'], x: r0(G.perch[0]), y: r0(G.perch[1]), every: night ? [16, 34] : [4, 11], hold: 3 });
    if (!night) {
      a.push({ type: 'bound', z: 6, cels: ['doe0', 'doe1', 'doe2'], from: [-90, G.lane], to: [W + 90, G.lane - 6], hop: 124, height: 30, n: 3, gap: 118, speed: wide ? 250 : 210, first: 7, every: [20, 36] });
      a.push({ type: 'still', z: 7, cel: 'egretB', x: r0(G.egret2.x), y: r0(G.egret2.y), bob: 0 });
      a.push({ type: 'pose', z: 7, cels: ['egret0', 'egret1'], x: r0(G.egret.x), y: r0(G.egret.y), every: [3, 8] });
    }
    if (!night && !dusk) {
      const p = G.palm;
      a.push({ type: 'pair', z: 9, cels: ['parrot0', 'parrot1'], from: [r0(p.x - 16), r0(p.y - p.h * 0.84)], to: [-50, r0(G.yPlain0 + (G.yBed0 - G.yPlain0) * 0.3)], sag: wide ? 52 : 40, n: 2, speed: wide ? 190 : 150, first: 8, every: [24, 40] });
    }
    if (night) a.push({ type: 'blink', z: 10, cels: ['fly0', 'fly1'], zones: [[10, r0(G.yPlain0 + 20), W - 10, r0(G.yBed0 - 10)]], n: [Math.round(W / 200)] });
    if (G.wormRun) {
      // the worm goes behind the crags, so it comes after the sky and the clouds and before all that is in front
      const w = G.wormRun, m = G.skyMask;
      a.push({ type: 'worm', z: 1.5, rings: ['wring0', 'wring1', 'wring2'], bands: ['wband0', 'wband1', 'wband2'], head: ['whead0', 'whead1', 'whead2'], riders: w.riders.map((_, j) => 'wrider' + j), at: w.riders,
        spray: ['wspray0', 'wspray1', 'wspray2'], dust: ['wdust0', 'wdust1', 'wdust2', 'wdust3'], grain: [0, 1, 2, 3].map(k => 'wgrain' + k), pour: [0, 1, 2, 3, 4, 5].map(k => 'wpour' + k),
        swell: 'wswell', crest: ['wcrest0', 'wcrest1', 'wcrest2'], tick: ['wtick0', 'wtick1'], mask: 'wmask', box: [m.x, m.y, m.w, m.h], sand: m.sand,
        r: w.r, g: w.g, ys: w.ys, deep: w.deep, peak: w.peak, lift: w.lift, tile: w.tile, bed: w.bed, len: w.len, gap: w.gap, v: w.v, lead: w.lead, roll: w.roll, rest: w.rest,
        wait: w.wait, every: w.every, shake: w.shake, far: w.far, hold: 3 });
    }
    return a;
  };

  return P;
})();
