/* Things that fly past the balloon, each at its real height.
   Every entry: height in metres, label, seconds to cross the screen, direction, size in pixels, picture.
   The pictures are ray traced from 3D models (raytracer/fly.cpp) and already face the way they fly.
   half: half the picture's width in model units. yaw and tilt are the camera angles they were made with,
   so smoke and flames can be attached to the right spot in 3D. */
(function () {
  const TAU = Math.PI * 2, rad = Math.PI / 180;
  // model point (x forward, y up, z right) to picture units (y down)
  const spot = (f, x, y, z) => { const a = -f.yaw * rad, e = f.tilt * rad, sx = x * Math.cos(a) - z * Math.sin(a), depth = x * Math.sin(a) + z * Math.cos(a); return [sx, -(y * Math.cos(e) - depth * Math.sin(e))]; };
  // a trail runs straight back from a point on the model
  const trail = (c, k, f, [x, y, z], len, wide, end, col, a) => { const [X, Y] = spot(f, x, y, z).map(v => v * k), [U, V] = spot(f, x - len, y, z).map(v => v * k), q = Math.hypot(U - X, V - Y), nx = -(V - Y) / q, ny = (U - X) / q, g = c.createLinearGradient(X, Y, U, V); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(X + nx * wide * k, Y + ny * wide * k); c.lineTo(U + nx * end * k, V + ny * end * k); c.lineTo(U - nx * end * k, V - ny * end * k); c.lineTo(X - nx * wide * k, Y - ny * wide * k); c.fill(); };
  const picture = name => (c, k, t, f, paint) => { const W = f.half * 2 * k, H = W * f.tall; paint(c, name, -W / 2, -H / 2, W, H); };
  const jet = (name, ...burn) => (c, k, t, f, paint) => { burn.forEach(b => trail(c, k, f, b[0], b[1] * (b[6] ? .8 + .2 * Math.sin(t * 45) : 1), b[2], b[3], b[4], b[5])); picture(name)(c, k, t, f, paint); };
  const WHITE = '255,255,255', FIRE = '255,170,95', CORE = '255,244,220';
  function geese(c, k, t, f, paint) {
    [[36, 0], [21, -8], [22, 9], [6, -15], [7, 18], [-10, -22], [-8, 26], [-26, -29]].forEach(([x, y], i) => { const n = Math.floor(t * 9 + i * 1.7) % 6, W = 25 * k; paint(c, 'f_goose' + n, x * k - W / 2, (y + Math.sin(t * 1.1 + i) * 1.2) * k - W * .4, W, W * .8); });
  }
  function meteors(c, k, t) { [[0, 0, 0], [60, -40, .4], [-70, -22, .7]].forEach(([x, y, p]) => { const q = (t * .9 + p) % 1; c.save(); c.globalAlpha *= Math.sin(q * Math.PI); c.translate((x + q * 60) * k, (y + q * 30) * k); c.rotate(.46); const g = c.createLinearGradient(-90 * k, 0, 0, 0); g.addColorStop(0, 'rgba(255,190,110,0)'); g.addColorStop(1, 'rgba(255,240,205,1)'); c.fillStyle = g; c.beginPath(); c.moveTo(2 * k, 0); c.lineTo(0, 1.1 * k); c.lineTo(-90 * k, 0); c.lineTo(0, -1.1 * k); c.fill();
    const h = c.createRadialGradient(0, 0, 0, 0, 0, 7 * k); h.addColorStop(0, 'rgba(255,255,255,1)'); h.addColorStop(.25, 'rgba(255,225,170,.6)'); h.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = h; c.beginPath(); c.arc(0, 0, 7 * k, 0, TAU); c.fill(); c.restore(); }); }
  window.RarefyFlyers = [
    [3, 'the wright flyer, 1903', 11, 1, 130, picture('f_wright'), 62, .72],
    [300, 'sightseeing helicopter', 13, -1, 92, picture('f_helicopter'), 58, .62],
    [900, 'geese heading south', 15, 1, 120, geese, 60, 1],
    [2500, 'a small propeller plane', 12, -1, 104, picture('f_cessna'), 56, .62],
    [11000, 'airliners cruise here', 9, 1, 160, jet('f_airliner', [[2, -7, 18], 330, 1.6, 6, WHITE, .6], [[2, -7, -18], 330, 1.6, 6, WHITE, .4]), 60, .56, -33, 13],
    [18300, 'concorde’s ceiling', 6, -1, 160, jet('f_concorde', [[-49, -4, 11.5], 210, 2, 5, WHITE, .5], [[-49, -4, -11.5], 210, 2, 5, WHITE, .35]), 64, .42, -146, 15],
    [25929, 'sr-71 blackbird record, 1976', 3.6, 1, 155, jet('f_blackbird', [[-37, 0, -16], 75, 2.4, .6, FIRE, .9, 1], [[-37, 0, 16], 75, 2.4, .6, FIRE, .9, 1], [[-37, 0, -16], 38, 1.2, .3, CORE, 1, 1], [[-37, 0, 16], 38, 1.2, .3, CORE, 1, 1]), 62, .5, -36, 20],
    [30000, 'a weather balloon', 26, -1, 62, picture('f_sonde'), 42, 2.55],
    [80000, 'shooting stars burn up here', 9, 1, 130, meteors, 60, 1],
    [108000, 'x-15 rocket plane, 1963', 3.6, -1, 150, jet('f_x15', [[-47, 0, 0], 130, 3, 9, FIRE, .75, 1], [[-47, 0, 0], 55, 1.8, .6, CORE, 1, 1]), 60, .5, -146, 16],
    [215000, 'sputnik 1’s lowest point, 1957', 7, 1, 110, picture('f_sputnik'), 56, .85],
    [420000, 'international space station', 5.5, 1, 270, picture('f_iss'), 62, .8],
    [475000, 'hubble space telescope', 8, -1, 135, picture('f_hubble'), 56, .95],
    [20200000, 'a gps satellite', 11, 1, 130, picture('f_gps'), 60, .6],
    [35786000, 'tv and weather satellites', 14, -1, 145, picture('f_tvsat'), 62, .62]
  ].map(([m, name, cross, dir, size, draw, half, tall, yaw = 0, tilt = 0]) => ({ m, name, cross, dir, size, draw, half, tall, yaw, tilt }));
})();
