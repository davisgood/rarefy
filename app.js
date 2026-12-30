/* Rarefy app: screens, flights, party mode, saved progress. */
{
  const { CONFIG, TIERS, CATS, parse, match, shuffle, daily, dayNumber, dayDate } = Rarefy;
  const { Scene, balloon, SKINS, LANDMARKS, onArt, forgetArt } = RarefyScene;
  const bank = parse(window.RAREFY_BANK), scene = Scene(document.getElementById('sky'));
  const APP = window.RarefyApp || { calm() {} };
  const $ = id => document.getElementById(id), view = $('view');
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const num = n => Math.round(n).toLocaleString();
  const far = m => m < 1e5 ? `${num(m)} m` : `${num(m / 1000)} km`, height = pts => far(Rarefy.altitude(pts));
  const today = () => dayNumber(new Date());
  const nice = n => dayDate(n).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });

  /* ---------- saved progress (this browser only) ---------- */
  const KEY = 'rarefy1';
  const save = { daily: {}, packs: {}, unlimited: { flights: 0, best: 0 }, run: null, recent: [], sound: true, skin: 'sunrise', names: ['Player 1', 'Player 2'], gems: 0 };
  try { Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private mode: play without saving */ }
  // The question set changed in version 2: today's flight is new, older results stay.
  if (save.bank !== 2) { delete save.daily[dayNumber(new Date())]; Object.assign(save, { bank: 2, run: null, packs: {}, recent: [] }); }
  // More questions means new pack routes, so old route bests no longer match.
  if (save.size !== bank.length) Object.assign(save, { size: bank.length, packs: {} });
  // every finished flight's score, for the chart. Older saves only kept daily scores and bests.
  if (!save.flights) save.flights = [...Object.values(save.daily).map(d => d.score), ...Object.values(save.packs), save.unlimited.best].filter(Boolean);
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* as above */ } };

  function streaks() {
    const on = Object.keys(save.daily).filter(n => save.daily[n].live).map(Number).sort((a, b) => a - b);
    let best = 0, run = 0, prev = -9;
    on.forEach(n => { run = n === prev + 1 ? run + 1 : 1; prev = n; best = Math.max(best, run); });
    return { best, now: prev >= today() - 1 ? run : 0, played: on.length };
  }

  /* ---------- sound ---------- */
  let audio;
  function tone(freqs, len = .16, type = 'triangle', vol = .09) {
    if (!save.sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * len * .7;
        o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len); });
    } catch (e) { /* no audio here */ }
  }
  // a rush of air: filtered noise sweeping from one pitch to another
  function air(from, to, len, vol = .12, q = .8, wait = 0) {
    if (!save.sound || !audio) return;
    try {
      const n = audio.sampleRate * len, b = audio.createBuffer(1, n, audio.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      const src = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain(), t = audio.currentTime + wait;
      src.buffer = b; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + len * .3); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      src.connect(f).connect(g).connect(audio.destination); src.start(t);
    } catch (e) { /* no audio here */ }
  }
  // each rarity has its own sound, in the same order as TIERS
  const SOUNDS = [
    () => { tone([98], 1.1, 'sawtooth', .05); tone([98.8], 1.1, 'triangle', .13); air(300, 160, 1.4, .1); },               // foghorn
    () => { tone([330, 262], .22, 'triangle', .08); air(260, 900, .9, .32, .5); air(700, 220, .7, .16, .5, .7); },           // burner roar
    () => { tone([523, 659, 784], .3, 'sine', .08); air(500, 1500, 1.5, .16, 1.6); },                                       // soft gust
    () => { tone([392, 587, 784, 1175], .16, 'triangle', .09); air(300, 4200, .8, .3, 1.2); air(4200, 500, .9, .18, 1.2, .6); }, // flyby
    () => { tone([1319, 1568, 1976, 2349, 2637], .55, 'sine', .055); tone([330, 494], 1.6, 'sine', .05); air(5200, 7800, 2.2, .03, 5); }, // ice and glass
    () => { tone([523, 659, 784, 1047, 1319, 1568, 2093], .34, 'triangle', .1); tone([262, 392], 2.2, 'sine', .1); tone([2093, 2637, 3136, 2637, 3136, 4186], .5, 'sine', .035); air(400, 6000, 1.1, .2, .9); } // fanfare
  ];
  const chime = (tier, double) => { SOUNDS[tier](); if (double) { air(200, 1200, .7, .35, .5); tone([196, 392], .3, 'triangle', .08); } };
  function drawSound() {
    $('sound').setAttribute('aria-pressed', save.sound);
    $('sound').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${save.sound ? '<path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`;
  }
  $('sound').onclick = () => { save.sound = !save.sound; store(); drawSound(); tone([523, 784], .16); };

  /* ---------- helpers for screens ---------- */
  let ticker = 0, party = null, leaving = null;
  function show(html, where) {
    clearInterval(ticker);
    view.innerHTML = html; scrollTo(0, 0);
    const wide = innerWidth > 760, flying = where !== 'page' && where !== 'home';
    document.body.className = flying ? 'flying' : where;
    const spot = { home: wide ? [.75, .36, .19] : [.5, .56, .17], ask: wide ? [.5, .56, .12] : [.5, .54, .13], verdict: [.5, wide ? .25 : .24, wide ? .095 : .12], page: wide ? [.93, .3, .06] : [.88, .16, .05], tour: [wide ? .5 : .56, .46, wide ? .1 : .11] }[where];
    rest = { spot, markers: flying }; scene.place(...spot);
    scene.set({ fx: where === 'verdict' ? scene.state.fx : null, anchor: null, flags: null, markers: flying, top: wide ? 90 : where === 'ask' ? innerHeight * .4 : 150 });
    resized.disconnect(); if (where === 'ask') resized.observe(view.querySelector('.ask'));
    fit();
  }
  // Typing on a phone: lay the screen out in the part the keyboard leaves visible, with the balloon in the gap between question and answer.
  let rest = null; const resized = new ResizeObserver(() => fit());
  function fit() {
    const v = window.visualViewport, top = v ? Math.max(0, v.offsetTop) : 0, tall = v ? v.height : innerHeight, root = document.documentElement, was = root.classList.contains('typing');
    const typing = !!$('guess') && (innerHeight - tall > 120 || innerWidth <= 760 && tall < 560);
    root.style.setProperty('--vt', top + 'px'); root.style.setProperty('--vh', tall + 'px');
    root.classList.toggle('typing', typing); root.classList.toggle('short', typing && tall < 335); root.classList.toggle('tight', typing && tall < 250);
    if (!typing) { if (was && rest) { scene.place(...rest.spot); scene.set({ markers: rest.markers }); } return; }
    const from = view.querySelector('.ask').getBoundingClientRect().bottom, to = $('form').getBoundingClientRect().top, small = Math.min(innerWidth, innerHeight), r = Math.max(26, Math.min(small * .15, (to - from - 14) / 3));
    scene.place(.5, ((from + to) / 2 - r * .42) / innerHeight, r / small); scene.set({ markers: false });
  }
  const say = t => { $('say').textContent = t; };
  const example = (q, tier, n, skip) => shuffle(q.answers.filter(a => a.tier === tier && a !== skip), Math.random).slice(0, n).map(a => a.name);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- flights ---------- */
  function start(mode, key, title, ids) {
    save.run = { mode, key, title, ids, i: 0, answers: [], phase: 'ask', began: Date.now(), fuel: CONFIG.fuel * 1000, burns: CONFIG.doubleBurns, live: mode === 'daily' && +key === today() };
    store(); scene.rise(0, true); go('flight');
  }
  const total = r => r.answers.reduce((s, a) => s + a.pts, 0);
  const miss = () => ({ text: '', tier: -1, pts: 0 });

  function hud(r, pts = total(r)) {
    return `<div class="hud"><div><small>altitude</small><b id="alt">${height(pts)}</b></div>
      <div class="mid"><span class="pips" role="img" aria-label="Prompt ${r.i + 1} of ${r.ids.length}">${r.ids.map((_, i) => { const a = r.answers[i];
        return `<i class="${i === r.i ? 'now' : ''}" style="${a ? `background:${a.tier < 0 ? '#3a4160' : TIERS[a.tier].color}` : ''}"></i>`; }).join('')}</span><small>prompt ${r.i + 1} of ${r.ids.length}</small></div>
      <div class="end"><small>score</small><b>${pts}</b></div></div>`;
  }
  function flight() {
    const r = save.run;
    if (!r) return go('today');
    scene.rise(total(r)); r.phase === 'ask' ? askPrompt(r) : verdict(r);
  }
  // "did you mean": pressing Enter again on the same text, or tapping the word, accepts it
  let offered = null;
  const agreed = text => offered && offered.text === text ? offered.list[0] : null;
  function offer(text, list, take) {
    offered = list.length ? { text, list } : null; if (!offered) return false;
    const box = $('hint'); box.className = 'maybe'; box.innerHTML = `did you mean ${list.map(a => `<button type="button">${esc(cap(a.name))}</button>`).join(' or ')}? <span>Enter for yes</span>`;
    box.querySelectorAll('button').forEach((b, i) => { b.onclick = () => take(list[i]); });
    $('guess').select(); tone([392, 440], .1, 'sine', .05); return true;
  }
  function askPrompt(r) {
    offered = null;
    if (r.fuel > (CONFIG.fuel + TIERS[5].fuel) * 1000) r.fuel = CONFIG.fuel * 1000;   // a flight saved under the old shared tank
    const q = bank[r.ids[r.i]], extra = Math.round(r.fuel / 1000) - CONFIG.fuel; let armed = false;
    show(`<section class="fly">${hud(r)}
      <div class="ask"><small>${esc(r.title)}<span class="nth">, ${r.i + 1} of ${r.ids.length}</span></small><h1>${esc(q.prompt)}</h1><p id="hint" role="status">${extra ? `your last answer earned +${extra} seconds` : 'rarer answers climb higher and earn fuel'}</p></div>
      <div class="dock"><div class="extras"><button class="chip" id="burn" type="button" aria-pressed="false" ${r.burns ? '' : 'disabled'}>${r.burns ? 'Double burn' : 'Double burn used'}</button><button class="link" id="pass" type="button">Skip</button></div>
        <form class="answer" id="form"><div class="tank" id="tank"><b id="secs"></b><small>fuel</small></div><label class="sr" for="guess">Your answer</label>
          <input type="text" id="guess" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60" placeholder="type one answer"><button class="go">Climb</button></form>
        <div class="fuel" id="fuel"><i></i></div></div></section>`, 'ask');
    const end = r.began + r.fuel, bar = $('fuel').firstElementChild;
    let beep = 6;
    const finish = a => {
      clearInterval(ticker);
      r.fuel = Math.max(0, end - Date.now());
      if (a) { const x = armed ? 2 : 1; r.answers.push({ text: a.name, tier: a.tier, pts: TIERS[a.tier].pts * x, burn: armed }); if (a.tier === 5) save.gems++; }
      else r.answers.push(miss());
      if (armed) r.burns--;
      if (!r.fuel && !a) r.answers[r.i].out = true;
      r.phase = 'show'; store();
      if (a) { chime(a.tier, armed); scene.rise(total(r)); scene.play(a.tier, armed); verdict(r); } else { tone([220, 165], .22); scene.shake(); verdict(r); }
    };
    const tick = () => {
      const left = Math.max(0, end - Date.now()), s = Math.ceil(left / 1000);
      $('secs').textContent = s; bar.style.width = left / r.fuel * 100 + '%'; $('tank').classList.toggle('low', s <= 5); $('fuel').classList.toggle('low', s <= 5);
      if (s < beep && s > 0) { beep = s; tone([660], .06, 'sine', .05); }
      if (!left) finish(null);
    };
    $('form').onsubmit = e => {
      e.preventDefault();
      const text = $('guess').value.trim(); if (!text) return;
      if (Date.now() >= end) return finish(null);
      const a = match(q, text) || agreed(text);
      if (a) return finish(a);
      if (offer(text, Rarefy.suggest(q, text), finish)) return;
      $('hint').className = 'no'; $('hint').textContent = `“${text}” isn’t on the list. try another`;
      $('guess').select(); tone([180], .12); scene.shake();
    };
    $('burn').onclick = () => { armed = !armed; $('burn').setAttribute('aria-pressed', armed); $('burn').innerHTML = armed ? 'Double burn is on<span class="more">: this one counts twice</span>' : 'Double burn'; if (armed) tone([330, 440], .1); $('guess').focus({ preventScroll: true }); };
    $('pass').onclick = () => finish(null);
    ticker = setInterval(tick, 100); $('guess').focus({ preventScroll: true }); tick();
  }
  function verdict(r) {
    const q = bank[r.ids[r.i]], a = r.answers[r.i], t = TIERS[a.tier], last = r.i === r.ids.length - 1;
    const mine = q.answers.find(x => x.name === a.text);
    show(`<section class="fly">${hud(r)}<div class="verdict ${t ? `t${a.tier}` : ''}" style="--c:${t ? t.color : '#ff9c86'}">
      <h1>${t ? t.name : a.out ? 'Out of fuel' : 'No lift'}</h1>
      ${t ? `<p class="said">“${esc(cap(a.text))}”</p><p class="gain"><b>+${a.pts} pts</b> · climb ${far(Rarefy.altitude(total(r)) - Rarefy.altitude(total(r) - a.pts))}${a.burn ? ' · double burn' : ''}</p>` : ''}
      <p class="note">${t ? t.note : a.out ? last ? 'the burner cut out.' : `the burner cut out. you get a fresh ${CONFIG.fuel} seconds next.` : 'you hang there for a moment.'}</p>
      ${t && t.fuel && !last ? `<p class="bonus">+${t.fuel} seconds of fuel for the next question</p>` : ''}
      <details><summary>What else was up there</summary><ul class="ladder">${TIERS.map((k, i) => { const ex = example(q, i, i === 5 ? 1 : 2, mine); if (i === 5 && a.tier === 5) ex.push(a.text);
        return `<li><b style="--c:${k.color}">${k.name}</b><span>${esc(ex.map(cap).join(', ') || '…')}</span></li>`; }).reverse().join('')}</ul></details></div>
      <div class="dock"><button class="go wide" id="next" type="button">${last ? 'See your flight' : 'Keep climbing'}</button></div></section>`, 'verdict');
    say(t ? `${a.text}: ${t.name}, ${a.pts} points` : a.out ? 'Out of fuel' : 'No accepted answer');
    $('next').onclick = () => {
      if (last) return land(r);
      r.i++; r.phase = 'ask'; r.fuel = (CONFIG.fuel + (t ? t.fuel : 0)) * 1000; r.began = Date.now(); store(); flight();
    };
    $('next').focus({ preventScroll: true });
  }
  function land(r) {
    const score = total(r), record = { score, title: r.title, key: r.key, mode: r.mode, rows: r.answers.map((a, i) => ({ prompt: bank[r.ids[i]].prompt, ...a })) };
    if (r.mode === 'daily') { if (!save.daily[r.key]) save.daily[r.key] = { ...record, live: r.live }; }
    else if (r.mode === 'pack') save.packs[r.key] = Math.max(score, save.packs[r.key] || 0);
    else { save.unlimited.flights++; save.unlimited.best = Math.max(score, save.unlimited.best); save.recent = [...r.ids, ...save.recent].slice(0, 210); }
    save.flights = [...save.flights, score].slice(-1000);
    save.run = null; store(); climb(record);
    if (location.hash !== '#landed') { silent = true; location.hash = 'landed'; }
  }
  function shareText(d) {
    return [`${CONFIG.name} · ${d.title}`, `${height(d.score)} up, ${d.score} points`, d.rows.map(a => (a.tier < 0 ? '⬛' : TIERS[a.tier].mark) + (a.burn ? '🔥' : '')).join(''), CONFIG.siteUrl || APP.link].filter(Boolean).join('\n');
  }
  function untilNext() {
    const n = new Date(), m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1) - n;
    return [36e5, 6e4, 1e3].map((u, i) => String(Math.floor(m / u) % (i ? 60 : 24)).padStart(2, '0')).join(':');
  }
  const lastPassed = high => LANDMARKS.filter(m => m[0] <= high).pop();
  const nextButton = d => d.mode === 'unlimited' ? '<button class="soft" id="again" type="button">Fly again</button>' : '<a class="btn soft" href="#unlimited">Fly unlimited</a>';
  const climbed = d => { let sum = 0; return d.rows.map(a => sum += a.pts); };

  // After a flight: the whole sky, ground to Moon, to scroll through. One point is ten pixels.
  function climb(d) {
    const TOP = 800, high = Rarefy.altitude(d.score), next = LANDMARKS.find(m => m[0] > high), best = Math.max(...save.flights), at = climbed(d);
    const flags = d.rows.map((a, i) => ({ pts: at[i], text: `“${a.text}” +${a.pts}`, color: a.tier < 0 ? '' : TIERS[a.tier].color })).filter((f, i) => d.rows[i].tier >= 0 && at[i] < d.score);
    flags.push({ pts: d.score, text: `you landed here, ${far(high)}`, color: '#ffb08a', wide: true });
    if (best > d.score + 8) flags.push({ pts: best, text: `your best, ${height(best)}`, color: '#ffe27a', wide: true });
    if (d.score < TOP) flags.push({ pts: TOP, text: 'the moon, a perfect flight', color: '#f3f5ff', wide: true });
    const notes = [[TOP, 'Moon'], [450, 'ISS'], [350, 'Space'], [0, 'Ground']].filter(n => Math.abs(n[0] - d.score) > 45);
    show(`<section class="fly tour"><div class="reel" id="reel" tabindex="-1"><div style="height:calc(100% + ${TOP * 10}px)"></div></div>
      <div class="hud"><div><small>looking at</small><b id="alt"></b></div><div class="mid"><small>you reached</small><h1>${far(high)}</h1></div><div class="end"><small>score</small><b>${d.score}</b></div></div>
      <div class="rail"><i class="done" style="height:${d.score / TOP * 100}%"></i>${notes.map(n => `<span style="bottom:${n[0] / TOP * 100}%">${n[1]}</span>`).join('')}<span class="you" style="bottom:${d.score / TOP * 100}%">You</span>
        <input id="rail" type="range" min="0" max="${TOP}" step="1" aria-label="Scroll through the climb"></div>
      <div class="dock"><p class="hint">${next ? `Scroll up to see what you missed. Next marker, ${Math.max(1, Math.ceil(Rarefy.points(next[0]) - d.score))} points away: “${esc(next[1])}”.` : 'Nothing left above you. Scroll down to see it all again.'}</p>
        <div class="row"><button class="go" id="sheet" type="button">Results and chart</button>${nextButton(d)}</div></div></section>`, 'tour');
    scene.set({ anchor: d.score * 50, flags });
    const reel = $('reel'), rail = $('rail');
    const look = () => { const p = Math.max(0, Math.min(TOP, TOP - reel.scrollTop / 10)); scene.rise(p, true); rail.value = p; rail.setAttribute('aria-valuetext', height(p)); };
    reel.scrollTop = (TOP - d.score) * 10; look();
    reel.onscroll = look; rail.oninput = () => { reel.scrollTop = (TOP - rail.value) * 10; };
    $('sheet').onclick = () => results(d);
    if ($('again')) $('again').onclick = unlimited;
    $('sheet').focus({ preventScroll: true });
  }

  // how high each answer took you, against things at those heights
  function climbChart(d, W) {
    const H = W < 520 ? 300 : 340, L = 4, R = 16, B = 30, T = 24, x = i => L + 10 + (W - L - R - 10) * i / d.rows.length, y = p => H - B - (H - B - T) * p / 800;
    const at = climbed(d), dots = at.map((p, i) => [x(i + 1), y(p)]), path = [[x(0), y(0)], ...dots].map(p => p.map(v => v.toFixed(1)).join()).join(' ');
    const lines = [[800, 'Moon'], [600, 'GPS satellites'], [450, 'Space station'], [350, 'Space starts'], [Rarefy.points(8849), 'Everest']];
    return `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Height after each answer">
      ${lines.map(([p, t]) => `<line x1="${L}" x2="${W - R}" y1="${y(p)}" y2="${y(p)}"/><text x="${L}" y="${y(p) - 6}">${t}</text>`).join('')}
      <line class="base" x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}"/>
      <polygon points="${x(0)},${y(0)} ${path} ${x(d.rows.length)},${y(0)}"/><polyline points="${path}"/>
      ${dots.map(([a, b], i) => `<g tabindex="0" role="button" data-i="${i}" aria-label="Question ${i + 1}, ${height(at[i])}"><circle class="hit" cx="${a}" cy="${b}" r="20"/><circle cx="${a}" cy="${b}" r="5"/></g><text x="${a}" y="${H - 8}" text-anchor="middle">${i + 1}</text>`).join('')}</svg>`;
  }
  // every flight in this browser, sorted into layers of sky
  const LAYERS = [[600, 'Past the GPS satellites'], [450, 'Past the space station'], [350, 'In space'], [210, 'Above Concorde'], [140, 'Airliner height'], [60, 'Mountain height'], [0, 'Near the ground']];
  function flightChart(d) {
    const layer = p => LAYERS.findIndex(l => p >= l[0]), count = LAYERS.map(() => 0), mine = layer(d.score); save.flights.forEach(p => count[layer(p)]++);
    const most = Math.max(...count);
    return `<ul class="bars">${LAYERS.map((l, i) => `<li class="${i === mine ? 'mine' : ''}"><span>${l[1]}</span><div><i style="width:${count[i] / most * 100}%"></i><b>${count[i] || ''}${i === mine ? '<small>, with this one</small>' : ''}</b></div></li>`).join('')}</ul>`;
  }

  function results(d) {
    const high = Rarefy.altitude(d.score), passed = lastPassed(high), s = streaks(), all = save.flights, below = all.filter(p => p < d.score).length, at = climbed(d);
    show(`<section class="page"><div class="sheet">
      <div><p><b>${esc(d.title)}</b></p><h1>You reached ${far(high)}</h1></div>
      <p>${passed ? `Last marker you passed: ${esc(passed[1])} (${far(passed[0])}).` : 'You barely cleared the hills.'}</p>
      <div class="stats"><div><b>${d.score}</b>points</div>${d.mode === 'daily' ? `<div><b>${s.now}</b>day streak</div>` : ''}<div><b>${d.rows.filter(a => a.tier >= 3).length}</b>answers in the jet stream or higher</div></div>
      <div class="row"><button class="go" id="share" type="button">Copy result</button><button class="soft" id="climb" type="button">Scroll the climb</button>${nextButton(d)}</div>
      ${d.mode === 'daily' ? '<p>Next daily flight in <b id="count"></b></p>' : ''}
      <div class="chart"><h2>Your climb</h2><div id="plot"></div><p id="dot" aria-live="polite">Pick a dot to see that answer.</p></div>
      <div class="chart"><h2>Your flights</h2><p>${all.length < 2 ? 'This is your first one. Each flight you finish adds to the chart.' : below === all.length - 1 ? `Your highest of ${all.length} flights.` : `Higher than ${below} of your other ${all.length - 1} flights.`}</p>${flightChart(d)}</div>
      <div><h2>Your answers</h2><ul class="log">${d.rows.map(a => { const t = TIERS[a.tier]; return `<li><span><b>${esc(a.text ? cap(a.text) : 'No answer')}</b></span><small>${esc(a.prompt)}</small><em style="--c:${t ? t.color : '#8f98b8'}">${t ? t.name : 'No lift'}<br>+${a.pts}${a.burn ? ' (double)' : ''}</em></li>`; }).join('')}</ul></div>
    </div></section>`, 'page');
    scene.rise(d.score);
    $('plot').innerHTML = climbChart(d, Math.max(260, $('plot').clientWidth));
    $('plot').querySelectorAll('g').forEach(g => { const a = d.rows[g.dataset.i], pick = () => { $('plot').querySelectorAll('g').forEach(o => o.classList.toggle('on', o === g));
      $('dot').innerHTML = `<b>${+g.dataset.i + 1}. ${esc(a.text ? cap(a.text) : 'No answer')}</b>, ${a.tier < 0 ? 'no lift' : `${TIERS[a.tier].name}, +${a.pts}`}. You were at ${height(at[g.dataset.i])}.`; }; g.onpointerenter = g.onfocus = g.onclick = pick; });
    $('share').onclick = async () => {
      try { await navigator.clipboard.writeText(shareText(d)); $('share').textContent = 'Copied'; }
      catch (e) { const p = document.createElement('pre'); p.textContent = shareText(d); $('share').closest('.row').after(p); }
    };
    $('climb').onclick = () => climb(d);
    if ($('again')) $('again').onclick = unlimited;
    if ($('count')) { const f = () => { $('count').textContent = untilNext(); }; ticker = setInterval(f, 1000); f(); }
  }
  function unlimited() {
    const fresh = bank.filter(q => !save.recent.includes(q.id)), picks = [], pool = shuffle(fresh, Math.random);
    // at most two prompts from any category
    pool.forEach(q => { if (picks.length < CONFIG.perFlight && picks.filter(p => p.cat === q.cat).length < 2) picks.push(q); });
    pool.forEach(q => { if (picks.length < CONFIG.perFlight && !picks.includes(q)) picks.push(q); });
    start('unlimited', '', `Unlimited flight ${save.unlimited.flights + 1}`, picks.map(q => q.id));
  }
  const flyDay = n => start('daily', String(n), `Flight ${n}`, daily(bank, n));

  /* ---------- screens ---------- */
  const screens = {
    today() {
      const n = today(), done = save.daily[n], r = save.run, s = streaks();
      scene.rise(0);
      show(`<section class="home"><div><h1>Rarefy</h1><p class="lead">Seven prompts, ${CONFIG.fuel} seconds each. Rarer answers climb higher and earn you extra fuel.</p></div>
        <div class="launch"><button class="go wide" id="play" type="button">${r ? 'Resume flight' : done ? 'See today’s flight' : 'Take off'}</button>
        <div class="under"><span>flight ${n} · ${nice(n)}${done ? ` · you reached ${height(done.score)}` : ''}${s.now ? ` · ${s.now}-day streak` : ''}</span><span><a href="#unlimited">Unlimited</a><a href="#packs">Packs</a><a href="#party">Party</a>${APP.hosted ? `<a href="#app">${APP.installed ? 'Send to a friend' : 'Get the app'}</a>` : ''}</span></div></div></section>`, 'home');
      $('play').onclick = () => r ? go('flight') : done ? go('landed') : flyDay(n);
    },
    flight,
    landed() { const d = save.daily[today()]; d ? climb(d) : go('today'); },
    unlimited() {
      show(`<section class="page"><div class="sheet"><h1>Unlimited flights</h1><p>Seven random prompts, as many times as you like. These don’t touch your daily streak.</p>
        <div class="stats"><div><b>${save.unlimited.flights}</b>flights flown</div><div><b>${height(save.unlimited.best)}</b>highest flight</div></div>
        <div class="row"><button class="go" id="play" type="button">Take off</button></div></div></section>`, 'page');
      $('play').onclick = unlimited;
    },
    packs() {
      
      const blurb = { world: 'Countries, capitals, rivers and seas', nature: 'Animals, elements, bones and moons', kitchen: 'Cheese, pasta, cocktails and cake', culture: 'Movies, bands, gods and presidents', play: 'Wordplay, games, hats and sport', everyday: 'Brands, objects and things around the house' };
      show(`<section class="page"><div class="sheet"><h1>Themed packs</h1><p>Each route is seven prompts on one subject. Your best height on each is kept.</p>
        <div class="packs">${Object.keys(CATS).map(c => { const n = Math.floor(bank.filter(q => q.cat === c).length / CONFIG.perFlight);
          return `<div class="pack"><div><h2>${CATS[c]}</h2><p>${blurb[c]}</p></div><div class="row">${Array.from({ length: n }, (_, i) => { const b = save.packs[`${c}-${i}`];
            return `<button type="button" data-c="${c}" data-i="${i}">Route ${i + 1}${b ? ` · ${height(b)}` : ''}</button>`; }).join('')}</div></div>`; }).join('')}</div></div></section>`, 'page');
      view.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const { c, i } = b.dataset, all = bank.filter(q => q.cat === c);
        start('pack', `${c}-${i}`, `${CATS[c]}, route ${+i + 1}`, all.filter((_, k) => k % Math.floor(all.length / 7) === +i).slice(0, 7).map(q => q.id)); });
    },
    archive() {
      const n = today(), days = Array.from({ length: Math.min(n - 1, 120) }, (_, i) => n - 1 - i);
      show(`<section class="page"><div class="sheet"><h1>Archive</h1><p>Every past daily flight. Catching up fills your logbook but doesn’t add to your streak.</p>
        ${days.length ? `<div class="grid">${days.map(d => { const x = save.daily[d]; return `<button class="tile" type="button" data-d="${d}"><b>Flight ${d}</b><small>${nice(d)}</small><small>${x ? height(x.score) : 'Not flown'}</small></button>`; }).join('')}</div>` : '<p>The first past flight lands here tomorrow.</p>'}</div></section>`, 'page');
      view.querySelectorAll('[data-d]').forEach(b => b.onclick = () => save.daily[b.dataset.d] ? results(save.daily[b.dataset.d]) : flyDay(+b.dataset.d));
    },
    hangar() {
      const s = streaks(), all = Object.values(save.daily), best = Math.max(0, ...all.map(d => d.score));
      show(`<section class="page"><div class="sheet"><h1>Hangar</h1>
        <div class="stats"><div><b>${s.now}</b>day streak</div><div><b>${s.best}</b>longest streak</div><div><b>${all.length}</b>daily flights</div><div><b>${height(best)}</b>best daily</div><div><b>${save.gems}</b>Rarefied answers</div></div>
        <h2>Choose your balloon</h2><p>Longer daily streaks unlock new designs, and you keep them if the streak breaks.</p>
        <div class="grid">${SKINS.map(k => `<button class="tile" type="button" data-k="${k.id}" aria-pressed="${save.skin === k.id}" ${s.best < k.need ? 'disabled' : ''}><canvas width="300" height="240"></canvas><b>${k.name}</b><small>${s.best < k.need ? `${k.need}-day streak` : save.skin === k.id ? 'Flying now' : 'Ready'}</small></button>`).join('')}</div></div></section>`, 'page');
      const tiles = [...view.querySelectorAll('[data-k]')], redraw = () => { if (!tiles[0].isConnected) return forgetArt(redraw); tiles.forEach((b, i) => { const c = b.querySelector('canvas').getContext('2d'); c.clearRect(0, 0, 300, 240); balloon(c, 150, 88, 76, SKINS[i], 0, .35); }); };
      onArt(redraw); redraw();
      tiles.forEach((b, i) => {
        b.onclick = () => { save.skin = b.dataset.k; store(); scene.skin(SKINS[i]); screens.hangar(); }; });
    },
    help() {
      show(`<section class="page"><div class="sheet"><h1>How to play</h1>
        <ul class="rules"><li>Seven prompts a day, the same for everyone. Name one thing that fits.</li><li>Rare answers climb. Obvious ones barely leave the ground.</li><li>You have ${CONFIG.fuel} seconds of fuel for each question. A better answer adds bonus seconds to the next one, up to ${TIERS[5].fuel}. Leftover time doesn’t carry over.</li><li>You get one double burn. Switch it on before you answer and that answer counts twice. If you skip, it’s gone.</li><li>Spelled it wrong? If you’re close, it asks “did you mean” and Enter says yes.</li><li>Not on the list? Try again until your fuel runs out. Your first accepted answer counts.</li><li>Every point lifts you, and points are worth more the higher you are. Space starts at ${Math.round(Rarefy.points(1e5))} points, the space station is at ${Math.round(Rarefy.points(42e4))}, and a perfect 800 reaches the Moon.</li><li>After you land, scroll the whole climb from the ground to the Moon, then open your results for the charts.</li><li>One flight per day.</li></ul>
        <h2>How answers score</h2><ul class="ladder">${TIERS.map(t => `<li><b style="--c:${t.color}">${t.name}</b><span>${t.pts} points${t.fuel ? `, +${t.fuel} seconds` : ''}. ${t.note}</span></li>`).join('')}</ul>
        <div><details><summary>What is “hot air”?</summary><p>The answer people pick because it feels unusual, which makes it common.</p></details>
        <details><summary>How is rarity decided?</summary><p>By hand, from how familiar each answer is. It isn’t based on what other players type.</p></details>
        <details><summary>Why wasn’t my answer accepted?</summary><p>The list is probably missing it. Small spelling slips and common alternative names are fine.</p></details>
        <details><summary>Where is my progress kept?</summary><p>In this browser only. Clearing your browser data clears your streak.</p></details></div></div></section>`, 'page');
    },
    app() {
      if (!APP.hosted) return go('today');
      const how = APP.installed ? '' : APP.ios ? '<h2>Add it to your home screen</h2><ol class="rules"><li>Open this page in Safari.</li><li>Tap the Share button.</li><li>Tap “Add to Home Screen”, then “Add”.</li></ol>'
        : `<h2>Install it</h2><p id="how">${APP.ready ? 'It opens in its own window and works without internet.' : APP.android ? 'Open your browser’s menu and tap “Install app” or “Add to Home screen”.' : 'In Chrome or Edge, use the install icon at the end of the address bar. On a phone, open this link there.'}</p><div class="row" id="put" ${APP.ready ? '' : 'hidden'}><button class="go" id="install" type="button">Install Rarefy</button></div>`;
      show(`<section class="page"><div class="sheet"><h1>${APP.installed ? 'Send to a friend' : 'Get the app'}</h1><div class="chart">${how}</div>
        <div class="chart"><h2>${APP.installed ? 'Your link' : 'Send it to a friend'}</h2><p>Anyone can play from this link, and everyone gets the same daily flight.</p><p><b>${esc(APP.link)}</b></p><div class="row"><button class="soft" id="send" type="button">${navigator.share ? 'Send link' : 'Copy link'}</button></div></div></div></section>`, 'page');
      APP.onReady && APP.onReady(() => { if ($('put')) { $('put').hidden = false; $('how').textContent = 'It opens in its own window and works without internet.'; } });
      if ($('install')) $('install').onclick = async () => { if (await APP.install()) { $('how').textContent = 'Installed. Look for the balloon with your other apps.'; } $('put').hidden = true; };
      $('send').onclick = async () => {
        if (navigator.share) { try { await navigator.share({ title: CONFIG.name, text: 'Name something rare. The rarer your answer, the higher you climb.', url: APP.link }); return; } catch (e) { if (e.name === 'AbortError') return; } }
        try { await navigator.clipboard.writeText(APP.link); $('send').textContent = 'Copied'; } catch (e) { $('send').textContent = 'Copy the link above'; }
      };
    },
    party: lobby
  };

  /* ---------- party: pass the balloon before it pops ---------- */
  const BOTS = ['Gusty', 'Cirrus', 'Zephyr', 'Nimbus'];
  function lobby() {
    let seats = (party && party.seats) || save.names.map(n => ({ name: n, bot: false }));
    party = null;
    const keep = () => { view.querySelectorAll('.seat input').forEach((e, i) => { seats[i].name = e.value; }); };
    const draw = () => {
      show(`<section class="page"><div class="sheet"><h1>Slow leak</h1><p>A party game for one screen. Name something that fits, then pass the balloon before it pops. Nobody can see how long is left. No repeats, three lives each, last one floating wins.</p>
        <div class="seats">${seats.map((p, i) => `<div class="seat"><input type="text" id="seat${i}" aria-label="Player ${i + 1} name" maxlength="14" value="${esc(p.name)}" ${p.bot ? 'readonly' : ''}><button class="soft" type="button" data-x="${i}" ${seats.length < 3 ? 'disabled' : ''}>Remove</button></div>`).join('')}</div>
        <div class="row"><button class="soft" id="human" type="button" ${seats.length > 7 ? 'disabled' : ''}>Add a player</button><button class="soft" id="bot" type="button" ${seats.length > 7 || BOTS.every(b => seats.some(s => s.name === b + ' (computer)')) ? 'disabled' : ''}>Add a computer player</button></div>
        <div class="row"><button class="go" id="begin" type="button">Start</button></div></div></section>`, 'page');
      $('human').onclick = () => { keep(); seats.push({ name: `Player ${seats.filter(s => !s.bot).length + 1}`, bot: false }); draw(); };
      $('bot').onclick = () => { keep(); seats.push({ name: BOTS.find(b => !seats.some(s => s.name === b + ' (computer)')) + ' (computer)', bot: true }); draw(); };
      view.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { keep(); seats.splice(+b.dataset.x, 1); draw(); });
      $('begin').onclick = () => {
        keep(); seats.forEach((s, i) => { s.name = s.name.trim() || `Player ${i + 1}`; });
        save.names = seats.filter(s => !s.bot).map(s => s.name); if (save.names.length < 2) save.names.push('Player 2'); store();
        party = { seats, players: seats.map(s => ({ ...s, lives: CONFIG.party.lives })), turn: 0, deck: shuffle(bank, Math.random), wait: 0 };
        round();
      };
    };
    draw();
  }
  const crew = g => `<div class="crew">${g.players.map((p, i) => `<div class="${p.lives ? i === g.turn ? 'on' : '' : 'out'}">${esc(p.name)}<span role="img" aria-label="${p.lives} lives">${Array.from({ length: CONFIG.party.lives }, (_, k) => `<i class="${k < p.lives ? '' : 'gone'}"></i>`).join('')}</span></div>`).join('')}</div>`;
  function round() {
    const g = party, f = CONFIG.party;
    if (!g.deck.length) g.deck = shuffle(bank, Math.random);
    g.q = g.deck.pop(); g.used = new Set(); g.said = '';
    g.pop = Date.now() + (f.fuseMin + Math.random() * (f.fuseMax - f.fuseMin)) * 1000;
    turn();
  }
  function turn() {
    const g = party, p = g.players[g.turn];
    clearTimeout(g.wait); g.live = true; offered = null;
    show(`<section class="fly">${crew(g)}<div class="ask"><small>${p.bot ? esc(p.name) + ' is thinking' : esc(p.name) + ', you’re holding it'}</small><h1>${esc(g.q.prompt)}</h1><p id="hint" role="status">${esc(g.said || 'pass it before it pops')}</p></div>
      <div class="dock"><form class="answer two" id="form"><label class="sr" for="guess">Answer</label><input type="text" id="guess" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60" ${p.bot ? 'disabled' : ''} placeholder="${p.bot ? '' : 'Name one'}"><button class="go" ${p.bot ? 'disabled' : ''}>Pass it</button></form></div></section>`, 'ask');
    scene.set({ markers: false }); scene.rise(52);
    ticker = setInterval(() => { if (Math.random() < .12) scene.shake(); if (Date.now() >= g.pop) burst(); }, 100);
    const accept = a => {
      g.used.add(a.id); g.said = `${p.name} said “${a.name}”.`; tone([523, 659], .1);
      g.pop = Math.max(g.pop, Date.now() + CONFIG.party.passFloor * 1000);
      if (g.used.size === g.q.answers.length) return round();
      g.turn = following(g); turn();
    };
    if (p.bot) {
      const think = () => { g.wait = setTimeout(() => {
        if (party !== g || !g.live) return;
        const open = g.q.answers.filter(a => !g.used.has(a.id) && a.tier < 4);
        Math.random() < .8 && open.length ? accept(open[Math.floor(Math.random() ** 1.6 * open.length)]) : think();
      }, 2200 + Math.random() * 4200); };
      think();
    } else {
      $('guess').focus({ preventScroll: true });
      $('form').onsubmit = e => {
        e.preventDefault(); const text = $('guess').value.trim(); if (!text || !g.live) return;
        if (Date.now() >= g.pop) return burst();
        const a = match(g.q, text) || agreed(text);
        if (a && !g.used.has(a.id)) return accept(a);
        if (!a && offer(text, Rarefy.suggest(g.q, text, x => g.used.has(x.id)), x => { if (party === g && g.live) accept(x); })) return;
        $('hint').className = 'no'; $('hint').textContent = a ? `“${a.name}” has been said.` : `“${text}” isn’t on the list.`; $('guess').select(); tone([180], .12);
      };
    }
  }
  function following(g) { let i = g.turn; do { i = (i + 1) % g.players.length; } while (!g.players[i].lives); return i; }
  function burst() {
    const g = party, p = g.players[g.turn];
    clearInterval(ticker); clearTimeout(g.wait); g.live = false; p.lives--; tone([130, 90], .3, 'sawtooth', .08); scene.shake();
    const left = g.players.filter(x => x.lives), over = left.length === 1;
    if (!over) g.turn = following(g);
    show(`<section class="fly">${crew(g)}<div class="verdict" style="--c:${over ? '#ffe27a' : '#ff9c86'}"><h1>${over ? `${esc(left[0].name)} wins` : 'Pop'}</h1>
      <p class="said">${over ? 'Last one floating.' : `${esc(p.name)} loses a life. ${p.lives ? `${p.lives} left.` : 'That was their last one.'}`}</p>
      <p class="note">still unsaid: ${esc(g.q.answers.filter(a => !g.used.has(a.id)).slice(0, 5).map(a => a.name).join(', '))}</p></div>
      <div class="dock"><button class="go wide" id="next" type="button">${over ? 'Play again' : 'New balloon'}</button></div></section>`, 'verdict');
    scene.set({ markers: false });
    say(over ? `${left[0].name} wins` : `${p.name} loses a life`);
    $('next').onclick = over ? lobby : round; $('next').focus({ preventScroll: true });
  }

  /* ---------- moving between screens ---------- */
  let silent = false, current = '';
  const go = name => { if (location.hash === '#' + name) route(); else location.hash = name; };
  function route() {
    const name = location.hash.slice(1) || 'today';
    if (silent) { silent = false; current = name; mark(); return; }
    if (party && name !== 'party') { clearTimeout(party.wait); party = null; }
    current = screens[name] ? name : 'today';
    screens[current](); mark();
  }
  function mark() {
    if (!document.body.classList.contains('flying')) APP.calm();
    $('nav').classList.remove('open'); $('menu').setAttribute('aria-expanded', 'false');
    document.querySelectorAll('nav a').forEach(a => a.hash === '#' + current ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  }
  // Leaving mid-flight: the clock keeps running, so say so first.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || current !== 'flight' || !save.run || save.run.phase !== 'ask') return;
    e.preventDefault(); leaving = a.hash.slice(1);
    $('askText').textContent = 'Your fuel keeps burning if you leave. You can resume from the Today screen.'; $('ask').showModal();
  });
  $('askYes').onclick = () => { $('ask').close(); go(leaving); };
  $('askNo').onclick = () => { $('ask').close(); if ($('guess')) $('guess').focus(); };
  $('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
  // follow the phone keyboard, and keep the page from sliding around behind it
  if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }
  addEventListener('resize', fit);
  document.addEventListener('touchmove', e => { if (document.documentElement.classList.contains('typing') && !e.target.closest('input,dialog,nav')) e.preventDefault(); }, { passive: false });
  addEventListener('hashchange', route);
  scene.set({ tick: p => { const e = $('alt'), t = height(p); if (e && e.textContent !== t) e.textContent = t; } });   // the altitude readout climbs with the balloon
  scene.skin(SKINS.find(k => k.id === save.skin) || SKINS[0]);
  if (APP.hosted) $('nav').insertAdjacentHTML('beforeend', `<a href="#app">${APP.installed ? 'Share' : 'Get the app'}</a>`);
  drawSound(); route();
}
