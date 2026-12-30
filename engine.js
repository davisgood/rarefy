/* Rarefy rules: scoring, answer matching and which questions fly on which day.
   Everything you might want to tune is in CONFIG. */
(function (root) {
  const CONFIG = {
    name: 'Rarefy',
    siteUrl: '',                  // your web address; added to shared results when set
    firstDay: [2026, 12, 21],     // flight 1 of the daily (year, month, day)
    perFlight: 7,
    fuel: 15,                     // seconds for each question, before any bonus
    doubleBurns: 1,               // how many answers per flight can count twice
    // points, then the height in metres they reach. 800 is a perfect flight (one answer doubled).
    climb: [[0, 0], [10, 10], [30, 150], [60, 1000], [100, 4000], [140, 9000], [160, 11500], [210, 20000], [250, 30000], [300, 50000], [350, 100000],
      [400, 200000], [450, 420000], [490, 475000], [540, 2e6], [600, 20.2e6], [680, 35.786e6], [800, 384.4e6]],
    party: { lives: 3, fuseMin: 10, fuseMax: 30, passFloor: 8 }
  };
  // fuel: bonus seconds the answer adds to the next question
  const TIERS = [
    { name: 'Ground fog', pts: 10, fuel: 0, color: '#b3bed0', mark: '⬜', note: 'the whole field said that one.' },
    { name: 'Hot air',    pts: 15, fuel: 2, color: '#ffab5e', mark: '🟧', note: 'felt clever. so did everyone else.' },
    { name: 'Breeze',     pts: 30, fuel: 4, color: '#7fe0c0', mark: '🟩', note: 'good lift. some company up here.' },
    { name: 'Jet stream', pts: 60, fuel: 7, color: '#7cc4ff', mark: '🟦', note: 'now you’re moving.' },
    { name: 'Thin air',   pts: 85, fuel: 10, color: '#c6a8ff', mark: '🟪', note: 'hard to breathe, hard to think of.' },
    { name: 'Rarefied',   pts: 100, fuel: 15, color: '#ffe27a', mark: '🎈', note: 'the one. nothing sits higher.' }
  ];
  const CATS = { world: 'World', nature: 'Nature', kitchen: 'Kitchen', culture: 'Culture', play: 'Words and play', everyday: 'Everyday' };

  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’.]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
  const LEAD = /^(the|a|an|mount|mt|lake|river|sea of) /;
  const TAIL = / (river|desert|sea|ocean|cheese|bread|cake|soup|sauce|pose|shark|snake|knot|hat|bean|nut|dance|cloud|berry|blue|tree|pasta|state|bone|stone|font|coffee|potatoes|potato)$/;
  const loosen = k => {
    let a = k.replace(LEAD, ''), b = a.replace(TAIL, '');
    if (b.length < 3) b = a;
    if (/ies$/.test(b)) return b.slice(0, -3) + 'y';
    return b.length > 4 && /[^s]s$/.test(b) ? b.slice(0, -1) : b;
  };

  function parse(text) {
    return text.trim().split(/\n\s*\n/).map((block, id) => {
      const [head, ...rows] = block.split('\n');
      const [cat, prompt] = head.split(' | ');
      const answers = [], exact = new Map(), loose = new Map();
      rows.forEach((row, tier) => row.split(',').forEach(cell => {
        const names = cell.split('=').map(s => s.trim()).filter(Boolean);
        if (!names.length) return;
        const a = { name: names[0], tier, id: answers.length };
        answers.push(a);
        names.forEach(n => {
          const k = norm(n);
          if (!exact.has(k)) exact.set(k, a);
          const l = loosen(k);
          if (!loose.has(l)) loose.set(l, a);
        });
      }));
      return { id, cat, prompt, answers, exact, loose };
    });
  }

  // Edit distance that also counts a swapped pair of letters as one slip.
  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
      }
      p2 = p; p = c;
    }
    return p[b.length];
  }

  function match(q, text) {
    const k = norm(text);
    if (!k) return null;
    const l = loosen(k);
    return q.exact.get(k) || q.loose.get(l) || q.exact.get(l) || null;
  }

  // Close but misspelled: up to two answers to offer as "did you mean". skip(a) leaves an answer out.
  const START = { f: 'p', p: 'f', c: 'ks', k: 'cq', s: 'c', q: 'k', g: 'j', j: 'g', x: 'z', z: 'x', i: 'e', e: 'i', a: 'e' };   // openings people mix up
  function suggest(q, text, skip = () => false) {
    const k = norm(text), n = k.length, max = n < 4 ? 0 : n < 5 ? 1 : n < 8 ? 2 : n < 12 ? 3 : 4;
    if (!max || /spelled the same|no A, E, I/.test(q.prompt)) return [];
    const found = new Map();
    for (const map of [q.exact, q.loose]) for (const [key, a] of map) {
      if (key.length < 3 || skip(a)) continue;
      const same = key[0] === k[0], d = distance(k, key, max);
      if (d > max || d > Math.max(n, key.length) * .36) continue;
      if (!same && !(d === 1 && n > 4) && !(START[k[0]] || '').includes(key[0])) continue;
      const cost = d + (same ? 0 : .5); if (!found.has(a) || found.get(a) > cost) found.set(a, cost);
    }
    const best = [...found].sort((x, y) => x[1] - y[1]);
    return best.filter(x => x[1] < best[0][1] + .6).slice(0, 2).map(x => x[0]);
  }

  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = s + 0x6D2B79F5 | 0;
      let t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function shuffle(list, rand) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Everyone's day n is the same: shuffle the whole bank once per cycle, deal 7 a day,
  // rotating through the categories so no day leans on one subject.
  function daily(bank, n) {
    const days = Math.floor(bank.length / CONFIG.perFlight);
    const cycle = Math.floor((n - 1) / days), day = (n - 1) % days, rand = rng(7919 * (cycle + 1));
    const piles = Object.keys(CATS).map(c => shuffle(bank.filter(q => q.cat === c), rand));
    const deck = [];
    for (let i = 0; deck.length < bank.length; i++) piles.forEach(p => { if (p[i]) deck.push(p[i]); });
    return deck.slice(day * CONFIG.perFlight, (day + 1) * CONFIG.perFlight).map(q => q.id);
  }
  const dayStart = CONFIG.firstDay;
  function dayNumber(d) {
    return Math.max(1, Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) -
      Date.UTC(dayStart[0], dayStart[1] - 1, dayStart[2])) / 864e5) + 1);
  }
  const dayDate = n => new Date(dayStart[0], dayStart[1] - 1, dayStart[2] + n - 1);

  // points to metres, and back
  const along = (v, a, b) => { const T = CONFIG.climb; let i = 1; while (i < T.length - 1 && v > T[i][a]) i++;
    return T[i - 1][b] + (v - T[i - 1][a]) / (T[i][a] - T[i - 1][a]) * (T[i][b] - T[i - 1][b]); };
  const altitude = pts => along(pts, 0, 1), points = m => along(m, 1, 0);

  root.Rarefy = { altitude, points, CONFIG, TIERS, CATS, norm, parse, match, suggest, rng, shuffle, daily, dayNumber, dayDate };
})(typeof window === 'undefined' ? globalThis : window);
