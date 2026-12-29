// Indításkor, visszatéréskor és tíz percenként megnézi, van-e újabb változat, és magától átvált rá.
// Lecke, próba vagy nyitott ablak közben nem tölt újra, hanem megvárja a végét.
(() => {
  const FAJLOK = ['./', 'index.html', 'app.js', 'tananyag.js', 'kert.js', 'frissit.js'];
  const itt = document.querySelector('meta[name=verzio]')?.content;
  const rejtve = id => document.getElementById(id).hidden;
  const raer = () => rejtve('lecke') && rejtve('proba') && !document.querySelector('dialog[open]') && !document.querySelector('.bubi') && document.activeElement?.id !== 'knev';
  let uj = null, fut = false, utolso = 0;
  const valt = async () => {
    if (!uj || !raer()) return;
    const v = uj; uj = null;
    try { if (sessionStorage.getItem('zsemle-valt') === v) return; sessionStorage.setItem('zsemle-valt', v); } catch { return; }
    try {
      const k = (await caches.keys()).find(n => n.startsWith('zsemle-'));
      if (k) { const c = await caches.open(k); const lap = await fetch(`index.html?v=${v}`, { cache: 'reload' }); if (!lap.ok || !(await lap.clone().text()).includes(v)) { sessionStorage.removeItem('zsemle-valt'); return; } await Promise.all(FAJLOK.map(async f => { const r = await fetch(`${f}?v=${v}`, { cache: 'reload' }); if (r.ok) await c.put(f, r); })); }
    } catch { return; }
    if (raer()) location.reload(); else { uj = v; try { sessionStorage.removeItem('zsemle-valt'); } catch {} }
  };
  const nezd = async () => {
    if (!itt || fut || document.hidden || Date.now() - utolso < 5000) return;
    fut = true; utolso = Date.now();
    try { const r = await fetch(`verzio.json?${Date.now()}`, { cache: 'no-store' }); if (r.ok) { const v = (await r.json()).verzio; if (v && v !== itt) uj = v; } } catch {}
    fut = false; valt();
  };
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  document.addEventListener('visibilitychange', nezd);
  addEventListener('pageshow', nezd);
  setInterval(nezd, 6e5); setInterval(valt, 3000);
  nezd();
})();
