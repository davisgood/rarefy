/* Rarefy scene: a dawn sky that thins into space, drawn on one canvas.
   The balloon, aircraft, clouds, land, Earth and Moon are pictures ray traced ahead of time
   (art/, made by raytracer/), so the light and shadows cost nothing while playing. */
(function () {
  // the scene measures height in steps of 1/50 point; U turns metres into steps
  const STEP = 50, U = m => Rarefy.points(m) * STEP;
  const MARKS = [
    [830, 'the tallest building tops out'], [1900, 'cloud base'], [4300, '40% less oxygen per breath'], [5895, 'kilimanjaro'], [8849, 'top of everest'],
    [15500, 'big storms flatten out'], [21027, 'highest hot-air balloon flight, 2005'], [38969, 'baumgartner stepped off here, 2012'], [100000, 'space starts here'], [384400000, 'the moon']
  ];
  const FLYERS = RarefyFlyers.map(f => ({ ...f, at: U(f.m) })), LANDMARKS = [...MARKS, ...FLYERS.filter(f => !f.rare).map(f => [f.m, f.name])].sort((a, b) => a[0] - b[0]);
  const TICKS = [0, 10, 50, 100, 250, 500, 750, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 12000, 14000, 16000, 18000, 20000, 22500, 25000, 27500, 30000, 35000, 40000, 45000, 50000, 60000, 70000, 80000, 90000, 1e5, 125e3, 15e4, 175e3, 2e5, 25e4, 3e5, 35e4, 4e5, 45e4, 1e6, 2e6, 5e6, 1e7, 15e6, 2e7, 25e6, 3e7, 35e6, 5e7, 1e8, 15e7, 2e8, 25e7, 3e8, 35e7];
  const metres = m => m < 1e5 ? `${m.toLocaleString()} m` : `${(m / 1000).toLocaleString()} km`;
  const A = '#a8323a', S = '#e2c7a0', N = '#1c2b4f', T = '#2d6b70', K0 = '#15151f', G = '#d9a441', C = '#c96f4a';
  // paint(gore, panel) picks the cloth colour
  const SKINS = [
    { id: 'sunrise', name: 'Ember', need: 0, paint: i => i % 3 === 1 ? S : A },
    { id: 'regatta', name: 'Regatta', need: 3, paint: (i, j) => j > 2 && j < 6 ? (j === 4 ? A : S) : N },
    { id: 'harlequin', name: 'Harlequin', need: 7, paint: (i, j) => (i + j) % 2 ? S : T },
    { id: 'ladybird', name: 'Copper', need: 14, paint: (i, j) => j < 2 || j === 7 ? K0 : i % 2 ? C : '#8d4631' },
    { id: 'zigzag', name: 'Chevron', need: 30, paint: (i, j) => [N, '#5b4a8a', S][(j + (i % 2)) % 3] },
    { id: 'eclipse', name: 'Eclipse', need: 60, paint: (i, j) => j === 4 ? G : j === 5 ? '#7a5520' : K0 }
  ];
  const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

  /* ---------- noise ---------- */
  function noise(seed) {
    const r = Rarefy.rng(seed), g = Array.from({ length: 4096 }, r);
    const at = (x, y) => g[((x & 63) + (y & 63) * 64)];
    const n = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
      return lerp(lerp(at(X, Y), at(X + 1, Y), a), lerp(at(X, Y + 1), at(X + 1, Y + 1), a), b); };
    return (x, y, o = 5) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * n(x, y); x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; a *= .5; } return s; };
  }

  /* ---------- ray-traced pictures ---------- */
  const shelf = {}, waiting = new Set();
  const art = n => { let i = shelf[n]; if (!i) { i = shelf[n] = new Image(); i.onload = () => { i.ok = true; waiting.forEach(f => f()); }; i.src = `art/${n}.webp`; } return i.ok ? i : null; };
  const paint = (c, n, x, y, w, h) => { const i = art(n); if (i) c.drawImage(i, x, y, w, h); return !!i; };

  /* ---------- the balloon: daylight, sunlight in space and burner glow are three separate pictures, mixed live ---------- */
  function balloon(c, x, y, r, skin, tilt = 0, flame = 0, night = 0) {
    c.save(); c.translate(x, y); c.rotate(tilt); const base = c.globalAlpha, W = r * 2.2, H = r * 3.1, at = [-W / 2, r * .43 - H / 2, W, H], f = Math.min(1.5, flame);
    if (f > .02) { const g = c.createRadialGradient(0, r * .6, 0, 0, r * .6, r * 2.2); g.addColorStop(0, `rgba(255,176,92,${.3 * f})`); g.addColorStop(1, 'rgba(255,140,70,0)'); c.fillStyle = g; c.fillRect(-r * 2.4, -r * 2, r * 4.8, r * 5); }
    if (f > .05) { const top = r * 1.47, h = r * (.16 + .24 * f), g = c.createLinearGradient(0, top, 0, top - h * 1.4); g.addColorStop(0, '#7ea8ff'); g.addColorStop(.2, '#fff6d8'); g.addColorStop(.6, '#ffc065'); g.addColorStop(1, 'rgba(255,130,40,0)');
      c.fillStyle = g; c.beginPath(); c.moveTo(-r * .035, top); c.quadraticCurveTo(-r * .07, top - h * .6, 0, top - h * 1.4); c.quadraticCurveTo(r * .07, top - h * .6, r * .035, top); c.fill(); }
    if (night < 1) paint(c, `b_${skin.id}`, ...at);
    if (night > .01) { c.globalAlpha = base * night; paint(c, `b_${skin.id}_space`, ...at); }
    if (f > .02) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = base * Math.min(1, f * (.34 + .34 * night)); paint(c, `b_${skin.id}_lamp`, ...at); }
    c.restore();
  }

  /* ---------- one short effect per rarity; k is seconds since the answer landed ---------- */
  const bits = (() => { const r = Rarefy.rng(77); return Array.from({ length: 90 }, () => [r(), r(), r(), r()]); })();
  const LASTS = [3.2, 2.4, 2.6, 2, 3.6, 4.2];
  function effect(c, tier, k, w, h, X, Y, R, front, big) {
    const end = LASTS[tier], gone = 1 - smooth(end * .6, end, k), inn = smooth(0, .3, k), a = inn * gone;
    if (k > end) return;
    c.save(); c.lineCap = 'round';
    if (tier === 0 && front) {                              // ground fog: a grey bank rolls over the balloon
      [1, 4].map(n => art('cloud' + n)).forEach((img, i) => { if (!img) return; const x = lerp(i % 2 ? w : -w * .9, i % 2 ? -w * .1 : w * .1, 1 - Math.exp(-k * 1.3)); c.globalAlpha = a * .95; c.drawImage(img, x, Y - R * 2.6 + i * R * .8, w * .95, R * 4); c.drawImage(img, x * .7 - w * .1, Y - R * 1.4 + i * R * .6, w * .95, R * 3); });
    } else if (tier === 1) {                                // hot air: the burner flares and throws embers
      if (!front) { const g = c.createRadialGradient(X, Y + R, 0, X, Y + R, R * 3.4); g.addColorStop(0, `rgba(255,150,60,${.6 * a})`); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
      else bits.slice(0, big ? 70 : 44).forEach(b => { const q = (k * (.4 + b[2] * .5) + b[1]) % 1; c.globalAlpha = a * (1 - q); c.fillStyle = b[3] > .5 ? '#ffd08a' : '#ff8a45'; c.beginPath(); c.arc(X + (b[0] - .5) * R * 3 * (.3 + q) + Math.sin(k * 5 + b[3] * 9) * 9, Y + R * 1.7 - q * R * 4, 1.2 + b[2] * 2.4, 0, TAU); c.fill(); });
    } else if (tier === 2) {                                // breeze: long, fine threads of wind
      bits.slice(0, big ? 44 : 30).forEach((b, i) => { if ((i % 2 === 0) === front) return; const q = clamp(k * (.45 + b[2] * .3) - b[3] * .25), y = h * (.12 + b[1] * .6), x = lerp(-w * .4, w * 1.15, q); if (q <= 0 || q >= 1) return;
        c.globalAlpha = .75 * Math.sin(q * Math.PI) * gone; c.lineWidth = 1 + b[3] * 1.8; c.beginPath(); for (let n = 0; n <= 24; n++) { const u = n / 24; c.lineTo(x + u * w * .3, y + Math.sin(u * 5 + k * 2 + b[0] * 6) * 16 * u); } const g = c.createLinearGradient(x, 0, x + w * .3, 0); g.addColorStop(0, 'rgba(201,255,240,0)'); g.addColorStop(.7, 'rgba(201,255,240,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = g; c.stroke(); });
    } else if (tier === 3) {                                // jet stream: everything streaks past
      bits.slice(0, big ? 90 : 60).forEach((b, i) => { if ((i % 3 === 0) !== front) return; const q = (k * (1.5 + b[2] * 1.6) + b[0]) % 1, len = w * (.12 + b[3] * .3), x = lerp(-len, w * 1.2, q), y = h * b[1] * .85, g = c.createLinearGradient(x - len, 0, x, 0); g.addColorStop(0, 'rgba(124,196,255,0)'); g.addColorStop(1, 'rgba(226,243,255,.95)'); c.globalAlpha = a; c.strokeStyle = g; c.lineWidth = .8 + b[2] * 2.2; c.beginPath(); c.moveTo(x - len, y); c.lineTo(x, y); c.stroke(); });
    } else if (tier === 4 && !front) {                      // thin air: the sky darkens and an aurora unrolls
      c.globalAlpha = a * .55; c.fillStyle = '#0a0628'; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'lighter';
      for (let n = 0; n < 3; n++) { const col = ['150,110,255', '90,220,210', '220,120,240'][n]; for (let x = 0; x < w; x += 7) { const u = x / w, y = h * (.3 + n * .07) + Math.sin(u * 5 + k * .8 + n * 2) * h * .07 + Math.sin(u * 13 - k + n) * h * .025, tall = h * (.2 + .1 * Math.sin(u * 21 + k * 2 + n * 3)), on = smooth(u * 1.2, u * 1.2 + .5, k * 1.4); if (!on) continue; const g = c.createLinearGradient(0, y - tall, 0, y); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.85, `rgba(${col},${.36 * on})`); g.addColorStop(1, `rgba(${col},0)`); c.globalAlpha = gone; c.fillStyle = g; c.fillRect(x, y - tall, 7.5, tall); } }
    } else if (tier === 4) {                                // and ice glitters around the balloon
      c.strokeStyle = '#f0e8ff'; c.lineWidth = 1.2; bits.slice(0, big ? 60 : 36).forEach(b => { const t = Math.max(0, Math.sin(k * 4 + b[2] * 20)), z = (2 + b[3] * 6) * t, x = X + (b[0] - .5) * R * 6, y = Y + (b[1] - .4) * R * 4; c.globalAlpha = a * t; c.beginPath(); c.moveTo(x - z, y); c.lineTo(x + z, y); c.moveTo(x, y - z); c.lineTo(x, y + z); c.stroke(); });
    } else if (tier === 5 && !front) {                      // rarefied: a burst of light behind the balloon
      const flash = Math.exp(-k * 3), g = c.createRadialGradient(X, Y, 0, X, Y, Math.max(w, h) * .75); g.addColorStop(0, `rgba(255,240,190,${.85 * a})`); g.addColorStop(.25, `rgba(255,208,110,${.42 * a})`); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.translate(X, Y); c.rotate(k * .12); const L = Math.max(w, h), ray = c.createRadialGradient(0, 0, R * .8, 0, 0, L * .7); ray.addColorStop(0, `rgba(255,226,160,${.2 * a})`); ray.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = ray;
      c.globalCompositeOperation = 'lighter'; for (let n = 0; n < 64; n++) { const b = bits[n], t = b[0] * TAU + (b[1] - .5) * k * .25, half = .008 + b[2] * b[2] * .07; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, L, t - half, t + half); c.fill(); }
      c.globalCompositeOperation = 'source-over'; [0, .22, big ? .44 : 9].forEach(d => { const q = clamp((k - d) / 1.3); if (q <= 0 || q >= 1) return; c.globalAlpha = (1 - q) * .9; c.strokeStyle = '#fff0bd'; c.lineWidth = 3 * (1 - q) + .5; c.beginPath(); c.arc(0, 0, R + (1 - (1 - q) ** 3) * L * .55, 0, TAU); c.stroke(); });
      c.globalAlpha = flash * .5; c.fillStyle = '#fff8e0'; c.fillRect(-w * 2, -h * 2, w * 4, h * 4);
    } else if (tier === 5) {                                // gold sparks fall past, with shooting stars
      bits.slice(0, big ? 90 : 60).forEach(b => { const t = b[0] * TAU, v = (.5 + b[1]) * R * 3.4, out = 1 - Math.exp(-k * 2.2), x = X + Math.cos(t) * v * out, y = Y + Math.sin(t) * v * out + k * k * 26; c.globalAlpha = a * (.4 + .6 * Math.abs(Math.sin(k * 8 + b[2] * 9))); c.fillStyle = b[3] > .6 ? '#fff' : '#ffe27a'; c.beginPath(); c.arc(x, y, 1 + b[2] * 2.2, 0, TAU); c.fill(); });
      bits.slice(0, 7).forEach((b, i) => { const q = clamp((k - .3 - i * .36) / .7); if (q <= 0 || q >= 1) return; const x = w * (b[0] * 1.1) - q * w * .3, y = h * b[1] * .3 + q * h * .24, g = c.createLinearGradient(x, y, x + 120, y - 96); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,226,122,0)'); c.globalAlpha = Math.sin(q * Math.PI); c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 120, y - 96); c.stroke(); });
    }
    c.restore();
  }
  // how the balloon itself moves: sideways, up, tilt and flame
  function reaction(tier, k) {
    const f = Math.max(0, 1 - k / LASTS[tier]), e = f * f;
    return [
      { y: .3 * Math.sin(Math.min(1, k / 2) * Math.PI) * f, tilt: .03 * Math.sin(k * 3) * f, flame: -.3 * f },
      { y: -.22 * Math.sin(k * 6) * e, tilt: 0, flame: 1.5 * f },
      { x: .55 * Math.sin(k * 2) * f, y: -.1 * f, tilt: .16 * Math.sin(k * 2 + .6) * f, flame: 0 },
      { x: 1.5 * Math.sin(Math.min(1, k / 1.6) * Math.PI) * f, tilt: .3 * f, flame: .5 * f },
      { y: -.35 * Math.sin(Math.min(1, k / 3) * Math.PI), tilt: .02 * Math.sin(k), flame: .1 * f },
      { y: -.3 * Math.exp(-k * 1.5) * Math.sin(k * 5), tilt: .05 * Math.sin(k * 5) * e, flame: 1.2 * f }
    ][tier];
  }

  const SKY = [ // altitude, then top, middle and horizon colours
    [0, '#16213f', '#51527e', '#f0a27e'], [4000, '#152a55', '#476f9f', '#f2bd94'], [10000, '#0d2150', '#2f629c', '#bcd0d8'],
    [18000, '#060f2b', '#143a72', '#79aed6'], [27000, '#02050f', '#081a3e', '#3a7cbd'], [40000, '#010207', '#030a1c', '#1a4c8c']
  ].map(([a, ...k]) => [a, ...k.map(rgb)]);

  function Scene(canvas) {
    const weather = RarefyWeather(art);
    // four strips of land: where the crest sits on screen, where it sits in the picture, how fast it drops as you climb
    const LAND = [[.6, .2, .2], [.7, .36, .32], [.79, .56, .52], [.9, .7, 1]];
    const c = canvas.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)');
    const s = { alt: 0, goal: 0, v: 0, bx: .5, by: .5, br: .13, gx: .5, gy: .5, gr: .13, skin: SKINS[0], flame: .2, shake: 0, markers: false, top: 90, fx: null, anchor: null, flags: null, rival: null, rares: [] };   // anchor: leave the balloon at this height while the view scrolls
    let w = 0, h = 0, last = 0, queued = false;
    const rand = Rarefy.rng(42), fbm = noise(11), P = .2;           // P: screen pixels per step, so one point is 10 pixels
    const stars = Array.from({ length: 420 }, () => [rand(), rand(), rand() ** 3 * 1.25 + .35, rand()]);

    // Cloud sprites: noise density, lit from the right and glowing underneath.
    const sprite = (seed, W, H, thin) => {
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'), im = x.createImageData(W, H), d = new Float32Array(W * H);
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = i / W * 2 - 1, v = j / H * 2 - 1, edge = thin ? 1 - u * u - v * v * 1.1 : 1 - u * u * 1.05 - (v < .25 ? ((v - .25) / 1.2) ** 2 : ((v - .25) / .55) ** 2);
        const n = thin ? fbm(i / 90 + seed, j / 9 + seed, 5) : fbm(i / 78 + seed, j / 36 + seed * 2, 5); d[j * W + i] = thin ? clamp((n * edge - .28) * 1.6) * .5 : clamp((n * 1.15 + edge * .7 - .93) * 1.9); }
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const q = j * W + i, here = d[q]; if (!here) continue;
        const toward = d[Math.max(0, j - 5) * W + Math.min(W - 1, i + 9)], light = clamp(.5 + (here - toward) * .7), low = j / H, o = q * 4;
        const lo = [128, 118, 160], hi = [255, 226, 205], warm = clamp((low - .5) * 1.3) * .5;
        for (let n = 0; n < 3; n++) im.data[o + n] = thin ? [226, 232, 246][n] : lerp(lerp(lo[n], hi[n], light), [240, 158, 128][n], warm); im.data[o + 3] = here * 255; }
      x.putImageData(im, 0, 0); return cv; };
    const wisps = [5, 23].map(n => sprite(n, 480, 90, true));
    const clouds = Array.from({ length: 36 }, (_, i) => { const thin = i > 19, a = thin ? 7000 + rand() * 3600 : 2000 + rand() * 5000; return { thin, a, x: rand() * 1.5, s: .5 + rand() * .9, v: .0012 + rand() * .003, img: thin ? wisps[i % 2] : 'cloud' + i % 6, near: .8 + rand() * .5 }; }).sort((a, b) => a.near - b.near);

    function size() {
      const d = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight;
      canvas.width = w * d; canvas.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
      ask();
    }
    function draw(t) {
      queued = false;
      const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
      const jump = still.matches, gap = s.goal - s.alt, pos = jump ? 1 : 1 - Math.exp(-dt * 2.6);
      if (jump) s.alt = s.goal; else { s.v += (gap * 1.3 - s.v) * 5.2 * dt; s.alt += s.v * dt; }   // eases in, climbs, settles
      if (Math.abs(s.goal - s.alt) < 2 && Math.abs(s.v) < 20) { s.alt = s.goal; s.v = 0; }
      const real = Rarefy.altitude(s.alt / STEP), air = Math.min(4e4, real), away = smooth(5.6, 8.4, Math.log10(real + 1)); if (s.tick) s.tick(s.alt / STEP);
      s.bx += (s.gx - s.bx) * pos; s.by += (s.gy - s.by) * pos; s.br += (s.gr - s.br) * pos;
      const time = jump ? 0 : t / 1000; s.shake *= .93;
      const burn = gap > 40 ? 1 : .3 + .22 * Math.max(0, Math.sin(time * .9)) * (Math.sin(time * 2.3) > 0 ? 1 : .4); s.flame += (burn - s.flame) * (jump ? 1 : .1);

      let i = 0; while (i < SKY.length - 2 && air > SKY[i + 1][0]) i++;
      const q = clamp((air - SKY[i][0]) / (SKY[i + 1][0] - SKY[i][0])), col = n => `rgb(${SKY[i][n].map((v, k) => Math.round(lerp(v, SKY[i + 1][n][k], q))).join()})`;
      const high = smooth(14000, 30000, air), horizon = lerp(.72, .97, smooth(2000, 26000, air)) * h;
      const g = c.createLinearGradient(0, 0, 0, horizon); g.addColorStop(0, col(1)); g.addColorStop(.55, col(2)); g.addColorStop(1, col(3)); c.fillStyle = g; c.fillRect(0, 0, w, h);
      const night = smooth(9000, 27000, air), dawnStars = .35 * (1 - smooth(0, 5000, s.alt));
      stars.forEach(([x, y, r, p]) => { const k = Math.max(night, dawnStars * clamp(1 - y * 2.4)); if (k < .02) return; c.globalAlpha = k * (.6 + .4 * Math.sin(time * (1 + p) + p * 40)); c.fillStyle = p > .8 ? '#ffd9b8' : '#eaf1ff'; c.beginPath(); c.arc(x * w, y * h, r, 0, TAU); c.fill(); });
      c.globalAlpha = 1;
      // the sun, just under the horizon
      const sx = w * .74, sr = Math.max(w, h) * lerp(.62, .4, high), sun = c.createRadialGradient(sx, horizon, 0, sx, horizon, sr);
      sun.addColorStop(0, 'rgba(255,214,160,.85)'); sun.addColorStop(.18, 'rgba(255,160,112,.42)'); sun.addColorStop(1, 'rgba(255,130,110,0)'); c.globalAlpha = 1 - .85 * smooth(3e4, 1.5e5, real); c.fillStyle = sun; c.fillRect(0, 0, w, h); c.globalAlpha = 1;
      // from high up the ground is a curved, glowing edge, then a shrinking globe
      const horizonY = lerp(lerp(h * 1.12, h * .8, high), h * .7, smooth(6e4, 4e5, real));
      if (high > 0 && away < .45) { const lw = Math.max(w, 760) * lerp(2.4, 1.3, smooth(4.3, 5.6, Math.log10(real + 1))), lh = lw * .38, bottom = horizonY + lh * .8; c.globalAlpha = high * (1 - smooth(.2, .45, away)); paint(c, 'limb', w / 2 - lw / 2, horizonY - lh * .2, lw, lh); if (bottom < h) { c.fillStyle = '#27506f'; c.fillRect(0, bottom - 1, w, h - bottom + 1); } c.globalAlpha = 1; }
      if (away > .2) { const R0 = Math.max(w * 1.7, 1500), R = R0 * Math.pow(Math.min(w, h) * .085 / R0, away) * 1.09, ex = w * lerp(.5, w > 760 ? .85 : .82, away), cy = lerp(horizonY, h * .56, away) + R; c.globalAlpha = smooth(.2, .45, away); paint(c, 'globe', ex - R, cy - R, R * 2, R * 2); c.globalAlpha = 1; }
      // the moon grows once you are past the satellites
      const mk = smooth(3e6, 3.844e8, real) ** .6; if (mk > .01) { const mr = Math.min(w, h) * lerp(.02, .19, mk); c.globalAlpha = Math.min(1, mk * 8); paint(c, 'moon', w * .2 - mr, h * .36 - mr, mr * 2, mr * 2); c.globalAlpha = 1; }
      // above the air the sun is a hard white star
      const glare = smooth(6e4, 1.4e5, real); if (glare > 0) { const gx = w * .97, gy = h * .2, gr = Math.min(w, h) * .55 * (.25 + .75 * glare), g = c.createRadialGradient(gx, gy, 0, gx, gy, gr); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.035, 'rgba(255,252,240,1)'); g.addColorStop(.06, 'rgba(255,240,210,.42)'); g.addColorStop(.25, 'rgba(190,205,255,.1)'); g.addColorStop(1, 'rgba(120,150,255,0)'); c.globalAlpha = Math.min(1, glare * 5); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
      const X = s.bx * w, R = Math.min(w, h) * s.br, Y0 = s.by * h, Y = Y0 + (s.anchor === null ? 0 : (s.alt - s.anchor) * P), foot = Y0 + R * 1.8, yOf = a => foot - (a - s.alt) * P;
      const strip = n => { const img = art('land' + n); if (!img) return; const [crest, at, drop] = LAND[n], W = Math.max(w * 1.04, 1020), H = W * img.height / img.width, y = h * crest - H * at + s.alt * P * drop, x = (w - W) * .6; if (y > h) return; c.drawImage(img, x, y, W, H); if (y + H < h) c.drawImage(img, 0, img.height - 3, img.width, 2, x, y + H - 1, W, h - y - H + 2); };
      // sun rays fan out from behind the far mountains
      const rays = k => { if (k < .01) return; c.save(); c.globalCompositeOperation = 'lighter'; c.translate(sx, h * .64 + s.alt * P * .2); const L = Math.max(w, h) * .95, g = c.createRadialGradient(0, 0, 0, 0, 0, L); g.addColorStop(0, `rgba(255,206,150,${.055 * k})`); g.addColorStop(1, 'rgba(255,170,120,0)'); c.fillStyle = g;
        bits.slice(0, 22).forEach((b, n) => { const t = -Math.PI * (b[0] * 1.1 - .05); for (const half of [.012 + b[1] * .02, .025 + b[1] * .03, .045 + b[1] * .04]) { c.globalAlpha = .25 + .75 * (.5 + .5 * Math.sin(time * (.12 + b[2] * .2) + n)); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, L, t - half, t + half); c.fill(); } }); c.restore(); };
      const low = 1 - smooth(5000, 9000, s.alt); if (s.alt < 9000) { strip(0); rays(low); strip(1); strip(2); strip(3); }
      const cloud = k => { const img = k.thin ? k.img : art(k.img); if (!img) return; const y = foot - (k.a - s.alt) * P * k.near, z = k.s * (w < 700 ? .8 : 1.35), cw = (k.thin ? img.width : 520) * z, ch = cw * img.height / img.width; if (y < -ch || y > h + ch) return; c.globalAlpha = (k.thin ? .75 : k.near < 1.12 ? .9 : .5) * smooth(0, 700, s.alt + 300); c.drawImage(img, ((k.x + time * k.v) % 1.5) * (w + cw) / 1.5 * 1.2 - cw, y - ch / 2, cw, ch); c.globalAlpha = 1; };
      clouds.forEach(k => { if (k.near < 1.12) cloud(k); });
      const space = smooth(18000, 45000, real), push = weather.push(X, w, time, jump); weather.behind(c, time, dt, w, h, space, X, jump);
      // whatever flies at this height crosses behind the balloon
      const big = clamp(w / 1100, .72, 1.1);
      FLYERS.forEach((f, n) => { if (f.rare && !s.rares.includes(f.id)) return; const y = yOf(f.at) - 26, m = f.size * big; if (y < -m || y > h + m) { f.t0 = null; return; }
        if (f.t0 == null) f.t0 = time - f.cross * (.12 + (n % 3) * .08);                       // already on its way in when you arrive
        const q = jump ? .2 : ((time - f.t0) / f.cross) % 1.25, x = f.dir > 0 ? lerp(-m, w + m, q) : lerp(w + m, -m, q); if (q > 1.1) return;
        c.save(); c.translate(x, y + (jump ? 0 : Math.sin(time * 1.3 + n) * 3)); f.draw(c, m / 100, time, f, paint); c.restore();
        if (s.markers) { const ly = y + m * .34 + 16; c.globalAlpha = smooth(s.top - 10, s.top + 30, ly) * (1 - smooth(h * .74, h * .84, ly)); c.font = `400 ${w < 700 ? 12 : 14}px B612, sans-serif`; c.textAlign = 'center'; c.fillStyle = '#f3f5ff'; c.shadowColor = 'rgba(5,8,25,.9)'; c.shadowBlur = 5; const half = c.measureText(f.name).width / 2 + 12, lx = x < -m * .4 || x > w + m * .4 ? x : clamp(x, half, w - half - (w < 700 ? 0 : 70)); c.fillText(f.name, lx, ly); c.fillText(metres(f.m), lx, ly + 17); c.shadowBlur = 0; c.globalAlpha = 1; } });
      if (s.markers) { c.font = `400 ${w < 700 ? 12 : 14}px B612, sans-serif`; MARKS.forEach(([a, text], n) => { if (a > 3e8) return; const y = yOf(U(a)), top = Math.max(s.top, 150); if (y < top || y > h * .82) return; const left = w < 700 || n % 2, fade = smooth(top, top + 40, y) * (1 - smooth(h * .7, h * .82, y));
        c.globalAlpha = .82 * fade; c.fillStyle = '#f3f5ff'; c.textAlign = left ? 'left' : 'right'; const x = left ? 16 : w - 96; c.fillText(left ? `${metres(a)}  ${text}` : `${text}  ${metres(a)}`, x, y - 6); c.fillRect(left ? 0 : w - 60 - 180, y, left ? 90 : 144, 1); c.globalAlpha = 1; });
        // altimeter tape
        if (w >= 700 && !s.flags) { c.textAlign = 'right'; c.fillStyle = '#f3f5ff'; TICKS.forEach(m => { const y = yOf(U(m)); if (y < 172 || y > h * .86) return; c.globalAlpha = .65; c.fillRect(w - 22, y, 22, 1); c.fillText(m < 1e3 ? m + ' m' : m < 1e6 ? m / 1e3 + ' km' : m / 1e6 + 'k km', w - 30, y + 4); }); c.globalAlpha = 1; c.fillStyle = '#ffb08a'; c.beginPath(); c.moveTo(w, foot - 7); c.lineTo(w - 13, foot); c.lineTo(w, foot + 7); c.fill(); } }
      // after a flight: a line where each answer took you
      if (s.flags) { c.font = `700 ${w < 700 ? 12 : 14}px B612, sans-serif`; c.textAlign = 'left'; s.flags.forEach(f => { const y = yOf(f.pts * STEP); if (y < 90 || y > h) return; c.globalAlpha = smooth(90, 130, y) * (1 - smooth(h * .74, h * .84, y)); c.fillStyle = f.color; c.fillRect(0, y - 1, f.wide ? w : w < 700 ? 60 : 120, 2); c.shadowColor = 'rgba(5,8,25,.95)'; c.shadowBlur = 6; c.fillText(f.text, 16, y + 18); c.shadowBlur = 0; c.globalAlpha = 1; }); }
      const sway = jump ? 0 : Math.sin(time * .7) * .018 + Math.sin(time * 36) * .05 * s.shake;
      if (s.fx && s.fx.at === null) s.fx.at = t;
      const age = s.fx ? (t - s.fx.at) / 1000 : 99, on = s.fx && !jump && age < LASTS[s.fx.tier], mv = on ? reaction(s.fx.tier, age) : {}, BX = X + ((mv.x || 0) + push.x) * R, BY = Y + ((mv.y || 0) + push.y) * R;
      if (on) effect(c, s.fx.tier, age, w, h, BX, BY, R, false, s.fx.big);
      // the friend who challenged you flies alongside, at the height they had by this question
      if (s.rival) { const v = s.rival, z = R * .5, goal = v.pts * STEP; v.alt = v.alt === undefined || jump ? goal : v.alt + (goal - v.alt) * (1 - Math.exp(-dt * 1.6)); const x = w * (w < 700 ? .84 : .7), y = yOf(v.alt) - z * 1.8 + (jump ? 0 : Math.sin(time * .9 + 2) * 4), off = y < s.top + 8 ? -1 : y > h * .8 ? 1 : 0;
        if (!off) { c.globalAlpha = .92; balloon(c, x, y, z, v.skin, jump ? 0 : Math.sin(time * .6 + 1) * .03, .25, night); c.globalAlpha = 1; }
        if (s.markers) { c.font = `700 ${w < 700 ? 12 : 14}px B612, sans-serif`; c.fillStyle = '#ffe27a'; c.shadowColor = 'rgba(5,8,25,.95)'; c.shadowBlur = 5; const say = `${v.name}${off < 0 ? ' ↑' : off > 0 ? ' ↓' : ''}`, half = c.measureText(say).width / 2 + 12; c.textAlign = 'center'; c.fillText(say, clamp(x, half, w - half), off < 0 ? s.top + 14 : off > 0 ? h * .56 : y + z * 2.3 + 14); c.shadowBlur = 0; } }
      balloon(c, BX, BY + (jump ? 0 : Math.sin(time * .8) * 4), R, s.skin, sway + push.tilt + (mv.tilt || 0), Math.max(0, s.flame + (mv.flame || 0)), night);
      clouds.forEach(k => { if (k.near >= 1.12) cloud(k); });
      if (on) effect(c, s.fx.tier, age, w, h, BX, BY, R, true, s.fx.big);
      weather.front(c, time, w, h, space);
      if (!jump && !document.hidden || jump && (s.alt !== s.goal || weather.moving())) ask();
    }
    function ask() { if (!queued) { queued = true; requestAnimationFrame(draw); } }
    addEventListener('resize', size); document.addEventListener('visibilitychange', ask); size();
    if (document.fonts) document.fonts.ready.then(ask); waiting.add(ask);
    return { state: s, weather, wind(edge, now) { weather.set(edge, now); ask(); }, still, rise(pts, now) { s.goal = pts * STEP; if (now) { s.alt = s.goal; s.v = 0; } ask(); }, place(x, y, r) { s.gx = x; s.gy = y; s.gr = r; ask(); },
      skin(k) { s.skin = k; ask(); }, shake() { s.shake = 1; ask(); }, play(tier, big) { s.fx = { tier, big, at: null }; ask(); }, set(o) { Object.assign(s, o); ask(); } };
  }
  window.RarefyScene = { Scene, balloon, paint, SKINS, LANDMARKS, FLYERS, onArt: f => waiting.add(f), forgetArt: f => waiting.delete(f) };
})();
