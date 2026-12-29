// Internet nélkül is megnyitja az appot. A lapot, a programot és a tananyagot mindig a hálózatról
// próbálja először, így az új változat magától megérkezik. Ha betűt vagy ikont cserélsz, írd át a verziót.
const TAR = 'zsemle-1';
const FRISS = ['index.html', 'app.js', 'tananyag.js', 'kert.js', 'frissit.js'];
const FAJLOK = ['./', ...FRISS, 'manifest.webmanifest', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png', 'onest-latin.woff2', 'onest-latin-ext.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(TAR).then(c => c.addAll(FAJLOK.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('zsemle-') && n !== TAR).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

const halozat = async nev => {
  const c = await caches.open(TAR);
  const mentett = await c.match(nev);
  const friss = fetch(`${nev}?t=${Math.floor(Date.now() / 6e4)}`, { cache: 'no-cache' }).then(v => {
    if (v.ok) c.put(nev, v.clone());
    return v;
  });
  if (!mentett) return friss;
  const var3 = new Promise(r => setTimeout(() => r(mentett), 3000));
  return Promise.race([friss.then(v => v.ok ? v : mentett).catch(() => mentett), var3]);
};

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const nev = u.pathname.split('/').pop();
  if (nev === 'verzio.json') return; // ezt mindig frissen kell lekérni
  if (e.request.mode === 'navigate') e.respondWith(halozat('index.html'));
  else if (FRISS.includes(nev)) e.respondWith(halozat(nev));
  else e.respondWith(caches.match(e.request).then(v => v || fetch(e.request)));
});
