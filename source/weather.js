/* Rarefy weather: the calm and the storm you choose between, drawn over the sky.
   edge is where the storm starts across the screen: 0 = storm everywhere, 1 = calm everywhere, .5 = one each side.
   Above the air a storm is a solar storm: aurora and charged particles instead of rain. */
(function () {
  const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const r = Rarefy.rng(311), drops = Array.from({ length: 190 }, () => [r(), r(), r(), r()]);

  window.RarefyWeather = function (art) {
    const s = { edge: .5, on: 0, goal: { edge: .5, on: 0 }, bolt: null, next: 0, thunder: null };
    const dark = {};
    // the same cloud pictures, soaked: dark blue-grey, a little lighter on top
    const storm = n => { if (dark[n]) return dark[n]; const i = art('cloud' + n); if (!i) return null; const v = document.createElement('canvas'); v.width = i.width; v.height = i.height; const x = v.getContext('2d');
      x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; const g = x.createLinearGradient(0, 0, 0, i.height); g.addColorStop(0, 'rgba(58,68,98,.76)'); g.addColorStop(1, 'rgba(14,18,36,.9)'); x.fillStyle = g; x.fillRect(0, 0, i.width, i.height); return dark[n] = v; };
    // how stormy it is at a point across the screen
    const at = (x, w) => s.on * smooth(s.edge - .16, s.edge + .16, x / w);
    const across = (c, w, rgb, a) => { const g = c.createLinearGradient(0, 0, w, 0); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, `rgba(${rgb},${(a * smooth(s.edge - .16, s.edge + .16, i / 8)).toFixed(3)})`); return g; };

    function lightning(time, w, h, x) {
      const walk = (x, y, to, lean) => { const p = [[x, y]]; while (y < to) { y += h * (.008 + Math.random() * .016); x += lean * h * .007 + (Math.random() - .5) * h * .026; p.push([x, y]); } return p; };
      const pts = walk(x, h * .06, h * (.52 + Math.random() * .2), Math.random() - .5), side = Math.random() < .5 ? -1 : 1;
      const branch = (at, long, way) => { const [a, b] = pts[Math.floor(pts.length * at)]; return walk(a, b, b + h * long, way * (1.3 + Math.random())); };
      const forks = [branch(.25 + Math.random() * .15, .16, side), branch(.5 + Math.random() * .2, .12, -side), branch(.12, .07, -side)];
      s.bolt = { at: time, pts, forks };
      if (s.thunder) s.thunder();
    }
    const line = (c, p) => { c.beginPath(); p.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); };

    return {
      state: s,
      // edge: 1 calm, 0 stormy, .5 a choice of both. null clears the weather
      set(edge, now) { if (edge === null) s.goal.on = 0; else { s.goal.on = 1; s.goal.edge = lerp(-.2, 1.2, edge); if (s.on < .02) s.edge = s.goal.edge; } if (now) { s.edge = s.goal.edge; s.on = s.goal.on; } },
      hit() { s.next = -1; },                                             // lightning right now, at the balloon
      moving: () => Math.abs(s.goal.on - s.on) > .01 || Math.abs(s.goal.edge - s.edge) > .005,
      push(X, w, time, still) { const k = at(X, w); return still || !k ? { x: 0, y: 0, tilt: 0 } : { x: k * (.34 * Math.sin(time * 1.7) + .16 * Math.sin(time * 4.1)), y: k * .12 * Math.sin(time * 2.6), tilt: k * (.13 * Math.sin(time * 1.7 + .7) + .05 * Math.sin(time * 5.3)) }; },
      behind(c, time, dt, w, h, space, X, still) {
        const q = still ? 1 : 1 - Math.exp(-dt * 3.4); s.on += (s.goal.on - s.on) * q; s.edge += (s.goal.edge - s.edge) * q;
        if (s.on < .01) { s.bolt = null; return; }
        const any = at(w, w), air = 1 - space, narrow = w < 700; c.save();
        // calm side: warm light and slow threads of breeze
        const calm = s.on - at(0, w); if (calm > .02) {
          const g = c.createLinearGradient(0, 0, Math.max(1, clamp(s.edge) * w), 0), tint = space > .5 ? '130,190,255' : '255,214,150'; g.addColorStop(0, `rgba(${tint},${.2 * calm})`); g.addColorStop(1, `rgba(${tint},0)`); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over';
          c.lineCap = 'round'; drops.slice(0, narrow ? 7 : 12).forEach(b => { const k = (time * (.035 + b[2] * .03) + b[0]) % 1, L = w * (.18 + b[3] * .16), x = lerp(-L, w, k), y = h * (.12 + b[1] * .62), a = Math.sin(k * Math.PI) * (s.on - at(x + L / 2, w)); if (a < .03) return;
            const l = c.createLinearGradient(x, 0, x + L, 0); l.addColorStop(0, 'rgba(255,248,232,0)'); l.addColorStop(.6, 'rgba(255,248,232,.6)'); l.addColorStop(1, 'rgba(255,248,232,0)'); c.globalAlpha = a; c.strokeStyle = l; c.lineWidth = 1 + b[3]; c.beginPath(); for (let n = 0; n <= 16; n++) c.lineTo(x + n / 16 * L, y + Math.sin(n / 16 * 4 + time * .5 + b[0] * 7) * 9); c.stroke(); });
          drops.slice(20, 44).forEach(b => { const x = ((b[0] + time * .008 * (1 + b[2])) % 1) * w, y = (b[1] * .8 + .03 * Math.sin(time * .5 + b[3] * 9)) * h, a = (s.on - at(x, w)) * (.35 + .35 * Math.sin(time * 1.1 + b[2] * 20)); if (a < .03) return; c.globalAlpha = a; c.fillStyle = space > .5 ? '#d5e8ff' : '#ffe9c4'; c.beginPath(); c.arc(x, y, .8 + b[3] * 1.5, 0, TAU); c.fill(); });
          c.globalAlpha = 1;
        }
        if (any > .02 && air > .02) {
          c.fillStyle = across(c, w, '17,23,43', .74 * s.on * air); c.fillRect(0, 0, w, h);
          // a low, moving ceiling of storm cloud
          for (let i = 0; i < 9; i++) { const img = storm(i % 6), b = drops[60 + i]; if (!img) continue; const cw = (narrow ? w * .95 : w * .5) * (.8 + b[2] * .5), ch = cw * img.height / img.width, x = ((b[0] + i / 9 - time * (.02 + b[3] * .025)) % 1 + 1) % 1 * (w + cw) - cw, y = h * (-.1 + b[1] * .24) - ch * .25; c.globalAlpha = at(x + cw / 2, w) * air * .96; c.drawImage(img, x, y, cw, ch); }
          c.globalAlpha = 1;
        }
        if (any > .02 && space > .02) {                                    // solar storm
          c.fillStyle = across(c, w, '40,4,46', .5 * s.on * space); c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'lighter';
          const step = narrow ? 9 : 12; for (let n = 0; n < 3; n++) { const col = ['60,255,150', '255,70,150', '120,110,255'][n]; for (let x = 0; x < w; x += step) { const k = at(x, w) * space; if (k < .03) continue; const u = x / w, y = h * (.4 + n * .1) + Math.sin(u * 5 + time * .9 + n * 2) * h * .08 + Math.sin(u * 14 - time * 1.6 + n) * h * .025, tall = h * (.26 + .12 * Math.sin(u * 23 + time * 2.4 + n * 3));
            const g = c.createLinearGradient(0, y - tall, 0, y); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.8, `rgba(${col},${.2 * k})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x, y - tall, step, tall); } }
          c.globalCompositeOperation = 'source-over';
        }
        // lightning: one bolt every few seconds, a soft glow rather than a full white flash
        if (!still && any > .5 && s.goal.on) {
          if (!s.next) s.next = time + 1.1; if (s.next === -1 || time > s.next) { const hit = s.next === -1, x = hit ? X : lerp(clamp(s.edge + .12, .06, .8), .95, Math.random()) * w; if (space < .5 || hit) lightning(time, w, h, x); s.next = time + 3.8 + Math.random() * 4; }
        } else s.next = 0;
        if (s.bolt) { const k = time - s.bolt.at, a = Math.exp(-k * 5.5) * (k > .09 && k < .15 ? .5 : 1); if (k > .9 || k < 0) s.bolt = null; else {
          const [x0, y0] = s.bolt.pts[0], g = c.createRadialGradient(x0, y0, 0, x0, y0, h * .75); g.addColorStop(0, `rgba(196,212,255,${.55 * a})`); g.addColorStop(1, 'rgba(150,175,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
          c.lineJoin = 'round'; for (const [lw, col, al] of [[9, '#8fb0ff', .22], [4, '#c3d4ff', .5], [1.8, '#ffffff', 1]]) { c.globalAlpha = a * al; c.strokeStyle = col; c.lineWidth = lw; line(c, s.bolt.pts); c.lineWidth = lw * .5; c.globalAlpha *= .75; s.bolt.forks.forEach(f => line(c, f)); } } }
        c.restore();
      },
      front(c, time, w, h, space) {
        if (s.on < .02 || at(w, w) < .02) return; const air = 1 - space; c.save(); c.lineCap = 'round';
        if (air > .02) for (let layer = 0; layer < 2; layer++) {           // rain: a far, fine layer and a near one
          const n = layer ? 60 : 130, len = h * (layer ? .075 : .04), v = layer ? 1.7 : 1.15, lean = .32 + .08 * Math.sin(time * .8); c.strokeStyle = layer ? 'rgba(206,222,255,.42)' : 'rgba(170,192,238,.34)'; c.lineWidth = layer ? 1.5 : 1; c.globalAlpha = air * s.on; c.beginPath();
          for (let i = 0; i < n; i++) { const b = drops[i + (layer ? 130 : 0)] || drops[i], y = ((b[1] + time * v * (.85 + b[2] * .3)) % 1.15 - .08) * h, x = (((b[0] - y / h * lean * h / w) % 1 + 1) % 1) * w; if (smooth(s.edge - .16, s.edge + .16, x / w) < b[3] * .9 + .08) continue; c.moveTo(x, y); c.lineTo(x - len * lean, y + len); } c.stroke();
        }
        if (space > .02) { c.globalCompositeOperation = 'lighter'; drops.slice(0, 80).forEach(b => { const q = (time * (.5 + b[2] * .7) + b[0]) % 1, x = w * (1.1 - q * 1.3), y = h * (b[1] * 1.2 - .25 + q * .35), k = at(x, w) * space; if (k < .05) return; const L = 26 + b[3] * 46, g = c.createLinearGradient(x, y, x + L, y - L * .27); g.addColorStop(0, 'rgba(255,240,205,.95)'); g.addColorStop(1, 'rgba(255,120,60,0)'); c.globalAlpha = k * (.4 + b[3] * .5); c.strokeStyle = g; c.lineWidth = 1 + b[2] * 1.3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y - L * .27); c.stroke(); }); }
        c.restore();
      }
    };
  };
})();
