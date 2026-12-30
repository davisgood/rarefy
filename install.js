/* The app side of Rarefy: installing it, playing offline and picking up updates.
   Does nothing when the game is shown inside another page. */
(function () {
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  let top = false; try { top = self === self.top; } catch (e) { /* framed */ }
  const hosted = top && (location.protocol === 'https:' || local) && !!document.querySelector('link[rel=manifest]');
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/.test(ua);
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let prompt = null, waiting = false, tell = () => {};
  const app = window.RarefyApp = {
    hosted, installed, ios, android, link: hosted ? location.origin + location.pathname.replace(/index\.html$/, '') : '',
    get ready() { return !!prompt; },
    onReady(f) { tell = f; },
    async install() { if (!prompt) return false; const p = prompt; prompt = null; p.prompt(); return (await p.userChoice).outcome === 'accepted'; },
    // Called on every screen change. A new version never interrupts a flight.
    calm() { if (waiting) { waiting = false; location.reload(); } }
  };
  if (!hosted) return;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; tell(); });
  if (!('serviceWorker' in navigator)) return;
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had) return; waiting = true; if (!document.body.classList.contains('flying')) app.calm(); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => {
    document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
  }).catch(() => { /* still playable, just not offline */ });
})();
