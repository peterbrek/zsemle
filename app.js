{
const $ = i => document.getElementById(i), qa = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KULCS = 'zsemle-v1', ALAP = { udv: 0, nev: 'Zsemle', pont: 0, kesz: {}, ism: {}, napok: [], visel: [], rolam: {}, fut: {}, prob: {}, doboz: '', zokni: 0, orak: [0, 0], heti: 0, titok: [], virag: 0 };
const tiszta = () => JSON.parse(JSON.stringify(ALAP));
let S; try { S = { ...tiszta(), ...JSON.parse(localStorage.getItem(KULCS) || '{}') }; } catch { S = tiszta(); }
const ment = () => { try { localStorage.setItem(KULCS, JSON.stringify(S)); } catch {} };
const napSzam = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const kever = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nevvel = t => t.replaceAll('{nev}', S.nev);
const fokusz = e => e && e.focus({ preventScroll: true });

/* ---------- a kutya ---------- */
// név, felirat, ponthatár, hely (egy helyen egyszerre egy holmi lehet)
const RUHA = [['kendo', 'Kendő', 10, 'nyak'], ['labda', 'Labda', 25, 'mellett'], ['szemuveg', 'Szemüveg', 40, 'szem'], ['sal', 'Sál', 60, 'nyak'], ['sapka', 'Sapka', 85, 'fej'], ['csokor', 'Csokornyakkendő', 120, 'nyak'], ['csont', 'Csont', 160, 'mellett'], ['fejhallgato', 'Fejhallgató', 205, 'fej'], ['hatizsak', 'Hátizsák', 260, 'hat'], ['erem', 'Érem', 330, 'erem'], ['zokni', 'Zokni', null, 'lab'], ['virag', 'Virág', null, 'ful']];
const DARAB = {
  virag: '<g transform="translate(66 58)"><g fill="#fff" stroke="#E3D9F2" stroke-width="1"><circle cx="0" cy="-11" r="8"/><circle cx="10.500" cy="-3.500" r="8"/><circle cx="6.500" cy="9" r="8"/><circle cx="-6.500" cy="9" r="8"/><circle cx="-10.500" cy="-3.500" r="8"/></g><circle r="7" fill="#F0B429"/></g>',
  kendo: '<path d="M70 156C98 178 142 178 170 156L163 172L120 212L77 172Z" fill="#2447C9"/><path d="M70 156C98 178 142 178 170 156L168 164C142 184 98 184 72 164Z" fill="#16309A"/><g fill="#fff"><circle cx="104" cy="186" r="3.500"/><circle cx="122" cy="196" r="3.500"/><circle cx="138" cy="184" r="3.500"/></g>',
  sal: '<path d="M66 152C96 176 144 176 174 152L176 170C146 194 94 194 64 170Z" fill="#0C7D66"/><path d="M142 176L168 170L176 224L150 228Z" fill="#0C7D66"/><path d="M84 168L82 184M106 174V190M130 175V191M153 206L173 203M151 192L171 189" stroke="#BFEFDF" stroke-width="5"/>',
  csokor: '<path d="M120 176L86 158Q78 176 86 195ZM120 176L154 158Q162 176 154 195Z" fill="#B3305A"/><rect x="111" y="167" width="18" height="19" rx="6" fill="#7E1C3C"/>',
  erem: '<path d="M92 164L114 206M148 164L126 206" stroke="#C93A4B" stroke-width="11"/><circle cx="120" cy="214" r="18" fill="#F0B429"/><circle cx="120" cy="214" r="12.500" fill="none" stroke="#B77F0C" stroke-width="2.500"/><path d="M113 214L118 220L128 208" stroke="#7A5200" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  hatizsak: '<path d="M84 164C74 184 74 206 80 226M156 164C166 184 166 206 160 226" stroke="#1C5B36" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M76 198H88M152 198H164" stroke="#F0B429" stroke-width="7"/>',
  szemuveg: '<path d="M62 98H112V108C112 126 66 128 62 108ZM128 98H178V108C174 128 128 126 128 108Z" fill="#172033"/><path d="M110 102H130" stroke="#172033" stroke-width="6"/><path d="M72 104L84 116M138 104L150 116" stroke="#6E7FA0" stroke-width="4" stroke-linecap="round"/>',
  sapka: '<path d="M82 66C82 28 158 28 158 66Z" fill="#C93A4B"/><rect x="76" y="58" width="88" height="17" rx="8.500" fill="#8E2231"/><circle cx="120" cy="30" r="11" fill="#F4D9B4"/>',
  fejhallgato: '<path d="M46 104C46 34 194 34 194 104" fill="none" stroke="#4A5C85" stroke-width="9"/><rect x="34" y="88" width="24" height="42" rx="11" fill="#2447C9"/><rect x="182" y="88" width="24" height="42" rx="11" fill="#2447C9"/>',
  zokni: '<path d="M86 224H116V237C116 247 110 251 101 251C92 251 86 247 86 237ZM124 224H154V237C154 247 148 251 139 251C130 251 124 247 124 237Z" fill="#7C4FD0"/><path d="M86 230H116M86 240H116M124 230H154M124 240H154" stroke="#F0B429" stroke-width="4"/>',
  labda: '<circle cx="207" cy="232" r="19" fill="#C93A4B"/><path d="M190 226C200 234 214 236 225 228" stroke="#fff" stroke-width="4" fill="none"/>',
  csont: '<g fill="#F6E7CC" stroke="#C6A878" stroke-width="2.500"><path d="M187 238C179 240 176 231 183 228C179 221 189 217 193 224L213 233C218 226 227 232 222 239C229 243 223 252 216 248C212 254 203 249 207 243Z"/></g>'
};
const IKON = { kendo: '60 150 120 66', labda: '182 206 50 50', szemuveg: '56 88 128 44', sal: '58 146 124 84', sapka: '70 16 100 64', csokor: '74 150 92 52', csont: '172 212 60 46', fejhallgato: '28 40 184 96', hatizsak: '66 156 108 78', erem: '84 158 72 78', zokni: '80 218 80 38', virag: '40 32 52 52' };
const kutya = (kedv = 'nyugi', ruha = S.visel) => {
  const van = r => ruha.includes(r) ? DARAB[r] : '', szem = kedv === 'gondol' ? [91, 103, 155, 103] : [88, 108, 152, 108];
  const ful = '<path d="M60 98C42 62 38 30 49 13C53 7 61 9 68 15C88 34 100 56 104 76Z" fill="#E8893B"/><path d="M66 84C54 60 51 39 56 26C73 41 85 57 91 74Z" fill="#F9CDA9"/>';
  return `<svg viewBox="0 0 240 262" role="img" aria-label="${esc(S.nev)}, a corgi"><ellipse cx="120" cy="252" rx="92" ry="8" fill="#172033" opacity=".12"/>${ruha.includes('hatizsak') ? '<rect x="36" y="146" width="168" height="88" rx="28" fill="#2C7A4B"/><rect x="36" y="196" width="168" height="38" rx="19" fill="#1C5B36"/>' : ''}<path d="M50 214C46 170 82 146 120 146C158 146 194 170 190 214C188 240 160 250 120 250C80 250 52 240 50 214Z" fill="#E8893B"/><path d="M164 160C190 176 196 206 188 226C180 242 160 248 140 249C172 232 176 192 164 160Z" fill="#CC7029"/><path d="M82 152C76 200 88 248 120 248C152 248 164 200 158 152Z" fill="#FFF8EE"/><ellipse cx="64" cy="243" rx="24" ry="10" fill="#FFF8EE"/><ellipse cx="176" cy="243" rx="24" ry="10" fill="#FFF8EE"/><rect x="86" y="200" width="30" height="51" rx="14" fill="#FFF8EE"/><rect x="124" y="200" width="30" height="51" rx="14" fill="#FFF8EE"/><path d="M96 243V249M106 243V249M134 243V249M144 243V249M120 214V246" stroke="#DCC7AC" stroke-width="2.500" stroke-linecap="round"/>${van('zokni')}${van('hatizsak')}${van('sal')}${van('kendo')}${van('erem')}${ful}<g transform="translate(240 0) scale(-1 1)">${ful}</g><path d="M120 54C162 54 190 80 192 112C194 144 164 168 120 168C76 168 46 144 48 112C50 80 78 54 120 54Z" fill="#E8893B"/><path d="M160 66C182 78 191 94 192 112C194 144 164 168 120 168C158 160 178 138 176 108C175 90 170 76 160 66Z" fill="#CC7029"/><path d="M120 55C112 55 111 74 108 91C104 108 82 112 78 131C76 154 97 166 120 166C143 166 164 154 162 131C158 112 136 108 132 91C129 74 128 55 120 55Z" fill="#FFF8EE"/>${van('csokor')}<circle cx="${szem[0]}" cy="${szem[1]}" r="9" fill="#2A1A10"/><circle cx="${szem[2]}" cy="${szem[3]}" r="9" fill="#2A1A10"/><circle cx="${szem[0] + 3}" cy="${szem[1] - 3}" r="3" fill="#fff"/><circle cx="${szem[2] + 3}" cy="${szem[3] - 3}" r="3" fill="#fff"/>${van('szemuveg')}${kedv === 'orul' ? '<path d="M110 148C110 166 130 166 130 148Z" fill="#EE7C88"/>' : ''}${kedv === 'ugat' ? '<path d="M104 144C104 170 136 170 136 144Z" fill="#7A2430"/><path d="M111 156C114 166 126 166 129 156Z" fill="#EE7C88"/>' : kedv === 'gondol' ? '<path d="M120 138V146M110 150H128" stroke="#2A1A10" stroke-width="3.500" stroke-linecap="round" fill="none"/>' : '<path d="M120 138V145M120 145C114 153 104 151 101 145M120 145C126 153 136 151 139 145" stroke="#2A1A10" stroke-width="3.500" stroke-linecap="round" fill="none"/>'}<path d="M106 126C106 118 134 118 134 126C134 134 125 139 120 139C115 139 106 134 106 126Z" fill="#2A1A10"/><path d="M113 124H121" stroke="#7D6A5E" stroke-width="3" stroke-linecap="round"/>${van('sapka')}${van('fejhallgato')}${van('virag')}${van('labda')}${van('csont')}</svg>`;
};
const kovHolmi = () => { const k = RUHA.find(r => r[2] !== null && !megvan(r)); return k ? `<p class="halk">Még ${k[2] - S.pont} pont, és jön ${k[0] === 'erem' ? 'az' : 'a'} ${k[1].toLowerCase()}.</p>` : ''; };
const megvan = r => r[2] === null ? !!S[r[0]] : S.pont >= r[2];
const vedd = r => { const hely = RUHA.find(x => x[0] === r)[3]; S.visel = [...S.visel.filter(x => RUHA.find(y => y[0] === x)?.[3] !== hely), r]; };

/* ---------- tananyag előkészítése ---------- */
const LECKE = EGYSEGEK.flatMap((e, n) => e.l.map(l => ({ ...l, e: n })));
const KERD = {}, TOBB = {}; LECKE.forEach(l => (l.f || []).forEach(f => { if (f.id && /val|igaz/.test(f.t)) KERD[f.id] = f; if (f.t === 'tobb') TOBB[f.id] = f; }));
const KEP = {
  gorbe: '<svg viewBox="0 0 320 130" width="100%" role="img" aria-label="Görbe: a riasztás gyorsan felmegy, aztán lassan csökken"><path d="M10 112H312" stroke="var(--vonal)" stroke-width="3" stroke-linecap="round"/><path d="M12 108C40 104 50 20 86 20C130 20 150 96 306 104" fill="none" stroke="var(--nar)" stroke-width="7" stroke-linecap="round"/><g fill="var(--halk)" font-family="Onest,sans-serif" font-size="14" font-weight="600"><text x="106" y="22">itt a legerősebb</text><text x="312" y="128" text-anchor="end">idő</text></g></svg>',
  gorbek: '<svg viewBox="0 0 320 140" width="100%" role="img" aria-label="Három görbe: az első alkalom a legmagasabb, a második kisebb, a harmadik a legkisebb"><path d="M8 112H314" stroke="var(--vonal)" stroke-width="3" stroke-linecap="round"/><g fill="none" stroke="var(--nar)" stroke-width="7" stroke-linecap="round"><path d="M14 108C26 104 30 14 46 14C64 14 70 100 100 106"/><path d="M120 108C132 104 136 48 150 48C168 48 174 102 204 107"/><path d="M224 108C236 106 240 82 254 82C270 82 276 104 304 108"/></g><g fill="var(--halk)" font-family="Onest,sans-serif" font-size="14" font-weight="600" text-anchor="middle"><text x="56" y="133">1. alkalom</text><text x="162" y="133">2. alkalom</text><text x="264" y="133">3. alkalom</text></g></svg>'
};

/* ---------- haladás ---------- */
const KOZ = [1, 3, 7, 14];
const esedekes = () => Object.keys(S.ism).filter(i => KERD[i] && S.ism[i].nap <= napSzam());
const tanul = (id, jo) => { const e = S.ism[id], l = !e ? 0 : jo ? Math.min(3, e.l + 1) : 0; S.ism[id] = { l, nap: napSzam() + KOZ[l] }; };
const pontot = n => { const e = S.pont, ma = napSzam(); S.pont += n; if (!S.napok.includes(ma)) S.napok = [...S.napok, ma].slice(-60); const uj = RUHA.filter(r => r[2] !== null && e < r[2] && S.pont >= r[2]); uj.forEach(r => vedd(r[0])); ment(); return uj; };
const hanyadik = () => { const i = LECKE.findIndex(l => !l.proba && !S.kesz[l.id]); return i < 0 ? LECKE.length : i; };
const egysegKesz = n => EGYSEGEK[n].l.every(l => S.kesz[l.id]);
// kipróbáló mód: ha a lap beállítja, minden lépés nyitva van, és a tíz perc átugorható
const NYITVA = !!window.MINDNYITVA;
const leckekKesz = n => EGYSEGEK[n].l.every(l => l.proba || S.kesz[l.id]);
// a lecke végén és a köszöntőn a fű ott kezdődik, ahol a kutya ül
const fuves = (doboz, be) => { doboz.classList.toggle('vege', be); const k = be && doboz.querySelector('.k svg'); if (k) doboz.style.setProperty('--fold', `${Math.round(k.getBoundingClientRect().bottom - doboz.getBoundingClientRect().top - 14)}px`); };
const ujHolmi = uj => uj.map(r => `<p class="uj">Új holmi: ${r[1].toLowerCase()}. ${esc(S.nev)} már viseli is.</p>`).join('');

/* ---------- út ---------- */
const ELT = [0, 58, 78, 26, -46, -76, -20], SORM = 140;
const JEL = {
  pipa: '<svg width="30" height="30" viewBox="0 0 24 24"><path d="M5 13l5 5L19 7" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ism: '<svg width="30" height="30" viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.500-5.400M19 3v5h-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  proba: '<svg width="30" height="30" viewBox="0 0 24 24"><path d="M6 21V4M6 5h12l-3 4 3 4H6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
// hetente egy már teljesített próba visszatér: az, amelyik a legrégebben volt
const hetE = () => { const n = napSzam(); return n - (new Date().getDay() + 6) % 7; };
const hetiProba = () => { if (S.heti === hetE()) return null; const u = i => (S.prob[i] || []).at(-1)?.nap ?? 0; return ['p4', 'p5', 'p3'].filter(i => S.kesz[i] && napSzam() - u(i) >= 6).sort((x, y) => u(x) - u(y))[0] || null; };
const ut = () => {
  $('kapuHaz').innerHTML = HAZ(esc(S.nev));
  const n = napSzam(), het = n - (new Date().getDay() + 6) % 7, db = S.napok.filter(x => x >= het).length;
  $('hetSz').textContent = db >= 3 ? 'Megvan a heti három nap!' : db ? `Ezen a héten ${db} nap a háromból` : 'Heti cél: bármelyik három nap';
  $('napok').innerHTML = [0, 1, 2, 3, 4, 5, 6].map(i => `<i class="${S.napok.includes(het + i) ? 'v' : ''} ${het + i === n ? 'ma' : ''}"></i>`).join('');
  const hp = hetiProba(); $('hetiP').hidden = !hp; if (hp) $('hetiP').firstElementChild.textContent = `Heti próba: ${LECKE.find(l => l.id === hp).proba.heti}`;
  const es = esedekes().length; $('esed').hidden = !es; $('esed').firstElementChild.textContent = es === 1 ? 'Egy kérdés vár ismétlésre' : `${Math.min(es, 8)} kérdés vár ismétlésre`;
  const w = Math.min(520, $('app').clientWidth) - 40, k = w / 2, most = hanyadik(), mostE = most < LECKE.length ? LECKE[most].e : EGYSEGEK.length;
  const goru = p => p.map((q, i) => i ? `C${p[i - 1][0]} ${p[i - 1][1] + 62} ${q[0]} ${q[1] - 62} ${q[0]} ${q[1]}` : `M${q[0]} ${q[1]}`).join('');
  // a kutya a soron következő leckénél ül; ha minden lecke kész, az első nyitott próbánál
  const kutyaI = most < LECKE.length ? most : LECKE.findIndex(l => l.proba && !S.kesz[l.id]);
  let i0 = 0;
  $('utak').innerHTML = EGYSEGEK.map((e, en) => {
    const kezd = i0; i0 += e.l.length;
    const z = ZONA[en], fu = `background:light-dark(${z.fu[0]},${z.fu[1]})`, hul = `<svg class="hul" viewBox="0 0 390 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 21V12C50 0 90 2 140 9S260 20 310 9S370 4 390 10V21Z" style="fill:light-dark(${z.fu[0]},${z.fu[1]})"/></svg>`;
    if (en > mostE && !NYITVA) return `<section class="egyseg zona" style="${fu}">${hul}<div class="zarva"><h2>${en + 1}. ${e.cim}</h2><p class="kis">${e.le}</p></div></section>`;
    const P = e.l.map((_, i) => [k + ELT[(i + en * 2) % 7] * Math.min(1.15, w / 335), 44 + i * SORM]), eddig = Math.min(P.length - 1, Math.max(0, most - kezd)), pk = kutyaI >= kezd && kutyaI < kezd + P.length ? P[kutyaI - kezd] : null;
    const gp = goru(P), nyom = P.slice(1, eddig + 1).map((q, n) => { const p = P[n]; return [.660, .760].map((t, m) => { const u = 1 - t, b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t], x = b[0] * p[0] + b[1] * p[0] + b[2] * q[0] + b[3] * q[0], y = b[0] * p[1] + b[1] * (p[1] + 62) + b[2] * (q[1] - 62) + b[3] * q[1]; return MANCS((x + (m ? 8 : -8)).toFixed(1), y.toFixed(1), 180 - Math.atan2(q[0] - p[0], 90) * 57); }).join(''); }).join('');
    const bal = q => q[0] > k + 10, titkok = [1, 2, 3, 5, 6].map((j, n) => { const q = P[j], t = TITOK[z.t[n]]; return !q || q === pk ? '' : `<button class="titok ${t[3]} ${S.titok.includes(z.t[n]) ? 'megvan' : ''}" data-t="${z.t[n]}" aria-label="${t[0]}" style="${bal(q) ? 'left:-6px' : 'right:-6px'};top:${q[1] - 30 + (n % 2) * 16}px;--kes:${(n * 1.700 + en).toFixed(1)}s"><svg viewBox="0 0 80 80" aria-hidden="true">${t[2]}</svg></button>`; }).join('');
    const diszek = [0, 4].map((j, n) => { const q = P[j]; return !q || q === pk ? '' : `<svg class="disz" viewBox="0 0 110 110" aria-hidden="true" style="${bal(q) ? 'left:-16px' : 'right:-16px'};top:${q[1] - 44}px">${DISZ[z.d[n]]}</svg>`; }).join('');
    return `<section class="egyseg zona" style="${fu}">${hul}<svg class="apro" aria-hidden="true">${APRO(en, w + 40, P.length * SORM + 110)}</svg><div class="tabla"><h2>${en + 1}. ${e.cim}</h2><p class="halk kis">${e.le}</p></div><div class="ut" style="height:${P.length * SORM}px"><svg class="v" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="${gp}" stroke="var(--ut2)" stroke-width="40"/><path d="${gp}" stroke="var(--ut1)" stroke-width="32"/></g>${nyom}</svg>${diszek}${titkok}${e.l.map((l, j) => {
      const i = kezd + j, kesz = S.kesz[l.id], nyitott = NYITVA || (l.proba ? leckekKesz(en) : i <= most), oszt = kesz ? 'kesz' : i === most ? 'most' : nyitott && (l.proba || NYITVA) ? 'nyitott' : '';
      const jel = kesz ? JEL.pipa : l.ism ? JEL.ism : l.proba ? JEL.proba : e.l.slice(0, j + 1).filter(x => x.f).length;
      return `<button class="cs ${oszt}" data-l="${i}" style="left:${P[j][0]}px;top:${P[j][1] - 35}px" ${nyitott ? '' : 'aria-disabled="true"'}><b>${jel}</b><span>${l.cim}${l.proba && S.fut[l.id] ? '<br>folyamatban' : ''}</span></button>`; }).join('')}${pk ? `<button class="utKutya" aria-label="${esc(S.nev)}" style="top:${pk[1] - 40}px;left:${pk[0] > k + 10 ? pk[0] - 168 : pk[0] + 62}px">${kutya('nyugi')}</button>` : ''}</div></section>`; }).join('') + (most >= LECKE.length ? `<section class="egyseg zona" style="background:light-dark(#97D3A0,#143633)"><div class="vegig"><h2>Végigértél az összes leckén.</h2><p>Az ismétlések ezután is jönnek, egyre ritkábban. A terved ${esc(S.nev)} oldalán találod.</p></div></section>` : '');
};
/* ---------- a kert titkai ---------- */
let bubi = null, bubiO = 0;
const buborek = (hol, szoveg, jobb, alul) => {
  if (bubi) bubi.remove(); clearTimeout(bubiO); const b = document.createElement('div'); b.className = `bubi ${jobb ? 'jobb' : ''}`; b.setAttribute('role', 'status'); b.textContent = nevvel(szoveg);
  b.style.cssText = `${jobb ? 'right' : 'left'}:${Math.max(0, hol.x)}px;${alul ? 'bottom' : 'top'}:${hol.y}px`; hol.be.append(b); bubi = b; bubiO = setTimeout(() => { b.remove(); if (bubi === b) bubi = null; }, 5200);
};
const mozog = (e, o) => { e.classList.remove(o); void e.getBoundingClientRect(); e.classList.add(o); };
const talalt = id => { if (S.titok.includes(id)) return; S.titok.push(id); ment(); if (S.titok.length === 10 && !S.virag) { S.virag = 1; vedd('virag'); ment(); setTimeout(() => { frissit(); if (mostFul === 'kutya') kutyaFul(); kerdez('Tíz titok a kertben!', `${S.nev} kapott egy virágot a füle mögé. Már viseli is.`, 'Szuper'); }, 1800); } };
$('utak').onclick = e => {
  const t = e.target.closest('[data-t]'); if (t) { const id = t.dataset.t; mozog(t, 'most'); t.classList.add('megvan'); buborek({ be: t.parentNode, x: 0, y: t.offsetTop - 6 }, TITOK[id][1], !t.style.left); return talalt(id); }
  const d = e.target.closest('.utKutya'); if (d) { mozog(d, 'ugrik2'); const j = d.offsetLeft > d.parentNode.clientWidth / 2; return buborek({ be: d.parentNode, x: 0, y: d.offsetTop - 4 }, UGATAS[Math.floor(Math.random() * UGATAS.length)], j); }
  const b = e.target.closest('[data-l]'); if (!b) return; const i = +b.dataset.l, l = LECKE[i];
  if (l.proba) return NYITVA || leckekKesz(l.e) ? probaNyit(l.id) : kerdez('A próba a leckék után jön', 'Előbb menj végig a fejezet leckéin, abból tudod majd, mit kell csinálni.', 'Rendben');
  if (i > hanyadik() && !NYITVA) return kerdez('Ez később nyílik meg', 'Előbb jöjjön a kékkel jelölt lecke. Egy lecke nagyjából három perc.', 'Rendben');
  indit(l.id);
};
$('elokert').onclick = e => {
  const b = e.target.closest('[data-t]'); if (!b) return; const id = b.dataset.t; if (id === 'postas') mozog(document.querySelector('#elokert .postas'), 'fel'); else mozog(b, 'most');
  buborek(id === 'postas' ? { be: $('elokert'), x: 104, y: 92 } : { be: $('elokert'), x: 20, y: 120 }, TITOK[id][1], id !== 'postas', true); talalt(id);
};
$('esed').onclick = () => indit('napi');
$('hetiP').onclick = () => { const i = hetiProba(); if (i) probaNyit(i); };

/* ---------- ablak ---------- */
let igenF = null, nemF = null;
const kerdez = (c, s, i, n, f, nf) => { igenF = f || null; nemF = nf || null; $('aC').textContent = c; $('aS').textContent = s; $('aI').textContent = i; $('aN').hidden = !n; $('aN').textContent = n || ''; $('abl').showModal(); };
$('aI').onclick = () => { $('abl').close(); if (igenF) igenF(); }; $('aN').onclick = () => { $('abl').close(); if (nemF) nemF(); };

/* ---------- lecke ---------- */
let L = null;
const lab = (mod, cim, szoveg) => { $('lLab').className = mod || ''; $('vissza').hidden = !mod; $('vissza').innerHTML = mod ? `<b>${esc(cim)}</b>${esc(nevvel(szoveg || ''))}` : ''; };
const gomb = (t, ok, f) => { $('lGomb').textContent = t; $('lGomb').disabled = !ok; $('lGomb').onclick = f; };
const fej = (t, kis) => `<div>${kis ? `<p class="halk kis" style="font-weight:700;margin-bottom:4px">${kis}</p>` : ''}<h1 tabindex="-1" style="font-size:24px">${esc(nevvel(t))}</h1></div>`;
const indit = (id, d) => {
  const l = LECKE.find(x => x.id === id); let f;
  if (d?.ids) f = d.ids.map((i, n) => KERD[i] || l.f[n]); else if (id === 'napi') f = kever(esedekes()).slice(0, 8).map(i => KERD[i]); else f = l.ism ? kever(l.ism).slice(0, l.db || 6).map(i => KERD[i]) : l.f;
  if (!f.length) return;
  L = { id, f: [...f], i: 0, rossz: d?.rossz || [], ids: f.map(x => x.id) }; L.rossz.forEach(i => L.f.push({ ...f[i], ujra: 1 })); L.i = Math.min(d?.i || 0, L.f.length - 1);
  fuves($('lecke'), false); $('lecke').hidden = false; lap();
};
const sav = v => { $('sav').firstElementChild.style.width = v + '%'; $('sav').setAttribute('aria-valuenow', Math.round(v)); };
const lap = () => { sav(L.i / L.f.length * 100); lab(); $('lTest').scrollTop = 0; const f = L.f[L.i]; FEL[f.t](f, $('lTest')); fokusz($('lTest').querySelector('h1')); };
const tovabb = () => { L.i++; if (L.i < L.f.length) lap(); else vege(); };
const kesz = (cim, m) => { lab('jo', cim, m); gomb('Tovább', true, tovabb); fokusz($('lGomb')); };
const ertekel = (f, jo) => {
  if (f.id && KERD[f.id] && !f.ujra) { tanul(f.id, jo); ment(); }
  if (!jo) { L.rossz.push(f.ujra ? L.f.findIndex(x => x.k === f.k && !x.ujra) : L.i); L.f.push({ ...f, ujra: 1 }); }
  lab(jo ? 'jo' : 'nem', jo ? ['Így van!', 'Pontosan.', 'Jól látod.'][L.i % 3] : 'Nem egészen', f.m); gomb('Tovább', true, tovabb); fokusz($('lGomb'));
};
const skala = (a, b, id = 'cs', v = 5) => `<div class="sk"><output id="${id}O">${v}</output><input type="range" id="${id}" min="0" max="10" step="1" value="${v}" aria-label="Érték 0 és 10 között" style="--sz:${v * 10}%"><div class="v"><span>0: ${a}</span><span>10: ${b}</span></div></div>`;
const skalaKot = (id = 'cs') => { const r = $(id); r.oninput = () => { $(id + 'O').textContent = r.value; r.style.setProperty('--sz', r.value * 10 + '%'); }; };
const DOBOZ = '<svg viewBox="0 0 200 170" width="200" aria-hidden="true"><ellipse cx="100" cy="158" rx="80" ry="8" fill="#172033" opacity=".12"/><rect x="34" y="66" width="132" height="90" rx="8" fill="#2447C9"/><path d="M130 66H158Q166 66 166 74V148Q166 156 158 156H130Z" fill="#16309A"/><rect x="24" y="44" width="152" height="30" rx="8" fill="#3D62E8"/><rect x="88" y="44" width="24" height="112" fill="#F0B429"/><path d="M100 44C76 40 62 16 78 12C92 8 100 30 100 44C100 30 108 8 122 12C138 16 124 40 100 44Z" fill="none" stroke="#F0B429" stroke-width="9" stroke-linejoin="round"/></svg>';
const nevek = id => (S.rolam[id] || []).map(i => TOBB[id]?.e[i]).filter(x => x && !/^Nem /.test(x));
const tervKartya = () => [['Ez vált be', 'eszk'], ['Közben ezt csinálom', 'kozben'], ['Ezt mondom magamnak', 'mondat']].filter(x => nevek(x[1]).length).map(x => `<div><small>${x[0]}</small>${nevek(x[1]).map(y => `<p>${esc(y)}</p>`).join('')}</div>`).join('');
const FEL = {
  info(f, t) { t.innerHTML = `<div class="info">${f.kep ? KEP[f.kep] : `<div class="k">${kutya(f.k)}</div>`}<h1 tabindex="-1">${esc(nevvel(f.c))}</h1>${f.s.map(p => `<p>${esc(nevvel(p))}</p>`).join('')}</div>`; gomb('Tovább', true, tovabb); },
  val(f, t) {
    const o = kever([f.j, ...f.r]); let v = null; t.innerHTML = fej(f.k, f.ujra && 'Még egyszer') + `<div class="v">${o.map(x => `<button class="o" aria-pressed="false">${esc(x)}</button>`).join('')}</div>`; const b = qa('.o', t);
    const el = () => { const jo = o[v] === f.j; b.forEach((x, i) => { x.disabled = true; x.setAttribute('aria-pressed', false); if (o[i] === f.j) x.classList.add('jo'); else if (i === v) x.classList.add('nem'); }); ertekel(f, jo); };
    b.forEach((x, i) => x.onclick = () => { v = i; b.forEach((y, j) => y.setAttribute('aria-pressed', i === j)); gomb('Ellenőrzöm', true, el); }); gomb('Ellenőrzöm', false);
  },
  igaz(f, t) {
    let v = null; t.innerHTML = fej('Igaz vagy hamis?', f.ujra && 'Még egyszer') + `<div class="kartya">${esc(nevvel(f.k))}</div><div class="ket"><button class="o" aria-pressed="false">Igaz</button><button class="o" aria-pressed="false">Hamis</button></div>`; const b = qa('.o', t);
    const el = () => { b.forEach((x, i) => { x.disabled = true; x.setAttribute('aria-pressed', false); if (!i === f.j) x.classList.add('jo'); else if (!i === v) x.classList.add('nem'); }); ertekel(f, v === f.j); };
    b.forEach((x, i) => x.onclick = () => { v = !i; b.forEach((y, j) => y.setAttribute('aria-pressed', i === j)); gomb('Ellenőrzöm', true, el); }); gomb('Ellenőrzöm', false);
  },
  szet(f, t) {
    const e = kever(f.e), nr = L.i; let i = 0, hiba = 0; t.innerHTML = fej(f.k, f.ujra && 'Még egyszer') + '<div class="kartya" aria-live="polite"></div>' + `<div class="ket"><button class="o">${f.a}</button><button class="o">${f.b}</button></div>`; const k = t.querySelector('.kartya'), b = qa('.o', t);
    const mutat = () => { k.textContent = e[i][0]; b.forEach(x => { x.className = 'o'; x.disabled = false; }); gomb(`${i + 1} / ${e.length}`, false); };
    b.forEach((x, v) => x.onclick = () => { const jo = e[i][1] === v; if (!jo) hiba++; b[e[i][1]].classList.add('jo'); if (!jo) x.classList.add('nem'); b.forEach(y => y.disabled = true); i++; setTimeout(() => { if (!L || L.i !== nr) return; if (i < e.length) mutat(); else ertekel(f, hiba < 2); }, 800); }); mutat();
  },
  par(f, t) {
    const jobb = kever(f.e.map(x => x[1])); let bal = null, db = 0; t.innerHTML = fej(f.k, 'Koppints egy bal, majd egy jobb oldalira') + `<div class="par">${f.e.map((x, i) => `<button class="o" data-b="${i}" aria-pressed="false">${x[0]}</button><button class="o" data-j="${i}">${jobb[i]}</button>`).join('')}</div>`; gomb('Tovább', false);
    t.querySelector('.par').onclick = ev => {
      const x = ev.target.closest('.o'); if (!x || x.disabled) return;
      if (x.dataset.b) { bal = +x.dataset.b; qa('[data-b]', t).forEach(y => y.setAttribute('aria-pressed', y === x)); return; }
      if (bal === null) return; const p = t.querySelector(`[data-b="${bal}"]`);
      if (jobb[+x.dataset.j] === f.e[bal][1]) { [p, x].forEach(y => { y.disabled = true; y.setAttribute('aria-pressed', false); y.classList.add('jo', 'kesz'); }); db++; bal = null; if (db === f.e.length) ertekel(f, true); }
      else { x.classList.add('nem'); setTimeout(() => x.classList.remove('nem'), 600); }
    };
  },
  sor(f, t) {
    const o = kever(f.e); let v = []; if (o.every((x, i) => x === f.e[i])) o.reverse(); t.innerHTML = fej(f.k, f.ujra ? 'Még egyszer' : 'Koppints rájuk a jó sorrendben') + `<div class="sorr">${o.map(x => `<button class="o" aria-pressed="false"><em></em>${esc(x)}</button>`).join('')}</div>`; const b = qa('.o', t);
    const el = () => { const jo = v.every((i, n) => o[i] === f.e[n]); b.forEach((x, i) => { x.disabled = true; x.setAttribute('aria-pressed', false); const h = f.e.indexOf(o[i]); x.classList.add(v[h] === i ? 'jo' : 'nem'); x.firstElementChild.textContent = h + 1; }); t.querySelector('.sorr').replaceChildren(...f.e.map(s => b[o.indexOf(s)])); ertekel(f, jo); };
    const rajz = () => { b.forEach((x, i) => { const n = v.indexOf(i); x.setAttribute('aria-pressed', n >= 0); x.firstElementChild.textContent = n < 0 ? '' : n + 1; }); gomb('Ellenőrzöm', v.length === o.length, el); };
    b.forEach((x, i) => x.onclick = () => { v = v.includes(i) ? v.filter(y => y !== i) : [...v, i]; rajz(); }); rajz();
  },
  tobb(f, t) {
    const v = new Set(S.rolam[f.id] || []); t.innerHTML = fej(f.k, f.kis || 'Rólad szól, nincs rossz válasz. Többet is jelölhetsz.') + `<div class="v">${f.e.map((x, i) => `<button class="o" aria-pressed="${v.has(i)}">${esc(x)}</button>`).join('')}</div>`; const b = qa('.o', t);
    const el = () => { if (!f.kis) S.rolam[f.id] = [...v].sort((a, c) => a - c); ment(); b.forEach(x => x.disabled = true); kesz(f.kis ? 'Rendben' : 'Megjegyeztem', f.m); };
    b.forEach((x, i) => x.onclick = () => { v.has(i) ? v.delete(i) : v.add(i); x.setAttribute('aria-pressed', v.has(i)); gomb('Kész', v.size > 0, el); }); gomb('Kész', v.size > 0, el);
  },
  skala(f, t) { t.innerHTML = fej(f.k, 'Rólad szól, nincs rossz válasz.') + `<div class="info">${skala(f.a, f.b)}</div>`; skalaKot(); gomb('Kész', true, () => { $('cs').disabled = true; kesz(`Megvan: ${$('cs').value}`, f.m); }); },
  labujj(f, t) {
    const nr = L.i; t.innerHTML = fej(f.k, 'Kísérlet') + `<div class="info">${skala('sehogy', 'nagyon')}</div>`; skalaKot();
    gomb('Indulhat', true, () => {
      const elso = +$('cs').value; let mp = 20; t.innerHTML = `<div class="info"><h1 tabindex="-1" style="text-align:center">Csak a bal nagylábujjadra figyelj!</h1><div class="szam">${mp}</div><p style="text-align:center">Milyen? Meleg, bizsereg, nyomja a cipő?</p></div>`; gomb('Figyelek…', false);
      const o = setInterval(() => { if (!L || L.i !== nr) return clearInterval(o); mp--; if (mp > 0) { t.querySelector('.szam').textContent = mp; return; } clearInterval(o);
        t.innerHTML = fej('És most mennyire érzed?', 'Kísérlet') + `<div class="info">${skala('sehogy', 'nagyon')}</div>`; skalaKot();
        gomb('Kész', true, () => { const m = +$('cs').value; $('cs').disabled = true; kesz(`Előtte ${elso}, utána ${m}`, m > elso ? 'Pedig a lábujjad ugyanolyan maradt. Csak a figyelmed fordult felé, és ettől nagyobbnak érződik.' : 'Nálad most nem erősödött. Sok embernél ilyenkor bizsereg vagy melegebbnek tűnik, pedig csak a figyelem változik.'); });
      }, 1000);
    });
  },
  josl(f, t) {
    t.innerHTML = fej(f.k, 'Kísérlet. Előbb a jóslat!') + `<div class="info">${skala('egyáltalán nem', 'nagyon')}</div>`; skalaKot();
    gomb('Ezt jóslom', true, () => { const a = +$('cs').value; t.innerHTML = `<div class="info"><div class="k">${kutya('orul')}</div><h1 tabindex="-1" style="text-align:center">${f.fel}</h1><p style="text-align:center">${f.al}</p></div>`;
      gomb('Megcsináltam', true, () => { t.innerHTML = fej(f.u, 'Kísérlet') + `<div class="info">${skala('egyáltalán nem', 'nagyon')}</div>`; skalaKot();
        gomb('Kész', true, () => { const b = +$('cs').value; $('cs').disabled = true; kesz(`Jóslat ${a}, valóság ${b}`, b < a ? 'Kevésbé volt fura, mint vártad. Ez a különbség az, amiből a riasztó tanul.' : b === a ? 'Pontosan tippeltél. Most már nem csak sejted, hanem tudod.' : 'Furább volt, mint vártad, és mégis megcsináltad.'); }); }); });
  },
  keres(f, t) {
    let n = 0; const rajz = () => { t.innerHTML = `<div class="info"><h1 tabindex="-1" style="text-align:center">${f.k}</h1><div class="pottyok" aria-hidden="true">${Array.from({ length: f.db }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div><p style="text-align:center" class="halk">Nézz fel a telefonból. Ha megvan egy, koppints.</p></div>`; gomb(n < f.db ? 'Megvan egy' : 'Tovább', true, () => { if (n >= f.db) return tovabb(); n++; rajz(); }); }; rajz();
  },
  doboz(f, t) {
    t.innerHTML = `<div class="info"><div class="dob">${DOBOZ}</div><h1 tabindex="-1">Itt egy csukott doboz.</h1><p>Van benne valami. Nem áruljuk el, mi. Kinyithatod most, vagy csukva hagyhatod a fejezet végéig.</p></div><div class="v"><button class="o">Csukva hagyom</button><button class="o">Kinyitom</button></div>`; gomb('Válassz egyet', false); const b = qa('.o', t);
    b.forEach((x, i) => x.onclick = () => { b.forEach(y => y.disabled = true); x.classList.add('jo'); if (S.zokni) return kesz('Ezt a dobozt már ismered', 'Egy pár zokni volt benne.'); if (i) { S.doboz = 'nyitva'; S.zokni = 1; vedd('zokni'); ment(); kesz('Egy pár zokni!', '{nev} már viseli is. Kíváncsi voltál, ez rendben van. Legközelebb kipróbálhatod, milyen valamit csukva hagyni.'); } else { S.doboz = 'csukva'; ment(); kesz('Csukva marad', 'Most nem tudod, mi van benne, és közben minden megy tovább. Pont ezt gyakoroljuk. A fejezet végén kinyithatod {nev} oldalán.'); } });
  },
  terv(f, t) { t.innerHTML = `<div class="info" style="justify-content:flex-start"><h1 tabindex="-1">A saját terved</h1><div class="terv">${tervKartya() || '<p>Még üres. A leckékben jelölheted be, mi kerüljön bele.</p>'}</div><p class="halk">${esc(S.nev)} oldalán bármikor megtalálod.</p></div>`; gomb('Kész a tervem', true, tovabb); }
};
const vege = () => {
  const id = L.id, l = LECKE.find(x => x.id === id), elso = l && !S.kesz[id], p = !l ? 8 : elso ? (l.ism ? 8 : 10) : 4; if (l) S.kesz[id] = 1;
  const uj = pontot(p), egyseg = elso && leckekKesz(l.e); sav(100); lab();
  $('lTest').innerHTML = `<div class="veg"><div class="k">${kutya('orul')}</div><h1 tabindex="-1">${!l ? 'Megvan a mai ismétlés!' : egyseg ? `Végigmentél a${[0, 4].includes(l.e) ? 'z' : ''} ${l.e + 1}. fejezeten!` : 'Kész a lecke!'}</h1><p style="font-size:19px;font-weight:700">+${p} pont</p>${ujHolmi(uj)}${egyseg || uj.length ? '' : kovHolmi()}${egyseg ? `${EGYSEGEK[l.e].trukk ? `<p>Új trükk: <b>${EGYSEGEK[l.e].trukk}</b></p>` : ''}<p class="halk">${l.e < EGYSEGEK.length - 1 ? 'A próbában ki is próbálhatod, de mehetsz tovább a következő fejezetre is.' : 'Megnyílt az utolsó próba.'}</p>` : ''}</div>`; fuves($('lecke'), true);
  gomb('Vissza az úthoz', true, () => { zar(); ful('ut'); }); fokusz($('lTest').querySelector('h1'));
};
const zar = () => { L = null; $('lecke').hidden = true; frissit(); };
$('lKi').onclick = () => { if (L.i === 0 || L.i >= L.f.length) return zar(); kerdez('Kilépsz a leckéből?', 'Legközelebb az elejéről indul. Pontot nem veszítesz.', 'Folytatom a leckét', 'Kilépek', null, zar); };

/* ---------- próba ---------- */
const OTLET = ['Rajzolj valamit', 'Menj ki levegőre', 'Pakolj el tíz dolgot', 'Hallgass zenét', 'Játssz valakivel', 'Olvass pár oldalt', 'Segíts a konyhában', 'Építs valamit'];
let P = null, pOra = null;
const ora = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const pGomb = (t, ok, f, t2, f2) => { $('pG').textContent = t; $('pG').disabled = !ok; $('pG').onclick = f; $('pG2').hidden = !t2; $('pG2').textContent = t2 || ''; $('pG2').className = t2 === 'Majd később' ? 'g g2 kesobb' : 'g g2'; $('pG2').onclick = f2 || null; };
const probaNyit = id => { P = LECKE.find(l => l.id === id); fuves($('proba'), false); $('proba').hidden = false; probaRajz(); };
const probaZar = () => { clearInterval(pOra); P = null; $('proba').hidden = true; frissit(); };
$('pKi').onclick = probaZar;
const probaRajz = () => {
  clearInterval(pOra); const p = P.proba, id = P.id, t = $('pTest'), fut = S.fut[id], db = p.db || 1, eddig = (S.prob[id] || []).length; t.scrollTop = 0;
  if (fut) return probaFut();
  if (!NYITVA && p.a && p.perc && S.orak[0] === napSzam() && S.orak[1] >= 3) { t.innerHTML = `<div class="info"><div class="k">${kutya('gondol')}</div><h1 tabindex="-1">Mára ennyi elég</h1><p>Ma már háromszor mértél. A túl sok mérés is ellenőrizgetés. Várni telefon nélkül is tudsz: nézd meg az órát, és csinálj tíz percig valami mást.</p></div>`; pGomb('Rendben', true, probaZar); return; }
  const lep = TOBB.letra.e, sajat = new Set(S.rolam.letra || []), sorrend = lep.map((_, i) => i).sort((a, b) => sajat.has(b) - sajat.has(a)); let v = null;
  const esz = EGYSEGEK[P.e].trukk; t.innerHTML = `<div>${esz && esz !== p.k ? `<p class="halk kis">Trükk: ${esz}</p>` : ''}<h1 tabindex="-1">${p.k}</h1></div>${S.kesz[id] ? '<p class="uj">Ezt a próbát már teljesítetted. Bármikor újra elindíthatod.</p>' : ''}${p.s.map(x => `<p>${x}</p>`).join('')}${p.lista ? `<ol>${p.lista.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}${p.csip ? `<div class="otlet" style="justify-content:flex-start">${p.csip.map(x => `<span>${x}</span>`).join('')}</div>` : ''}${db > 1 && !S.kesz[id] ? `<p style="font-weight:700">${eddig ? `Eddig ${eddig} megvan a ${db}-ból.` : ''}</p>` : ''}${p.lepes ? `<h2>Melyik legyen?</h2><div class="v">${sorrend.map(i => `<button class="o" data-i="${i}" aria-pressed="false">${lep[i]}</button>`).join('')}</div>` : ''}${p.a ? `<h2>${p.a.k}</h2>${skala(p.a.a, p.a.b, 'pa')}` : ''}`;
  if (p.a) skalaKot('pa'); const ok = () => pGomb(p.perc ? 'Indul a tíz perc' : 'Belevágok', !p.lepes || v !== null, () => { S.fut[id] = { a: p.a ? +$('pa').value : null, l: v, kezd: Date.now(), o: kever(OTLET).slice(0, 4) }; if (p.perc && p.a) { const m = napSzam(); S.orak = [m, (S.orak[0] === m ? S.orak[1] : 0) + 1]; } ment(); probaRajz(); fokusz(t.querySelector('h1')); }, 'Majd később', probaZar);
  qa('.o', t).forEach(b => b.onclick = () => { v = +b.dataset.i; qa('.o', t).forEach(y => y.setAttribute('aria-pressed', y === b)); ok(); }); ok(); fokusz(t.querySelector('h1'));
};
const probaFut = () => {
  const p = P.proba, id = P.id, f = S.fut[id], t = $('pTest'), veg = f.kezd + (p.perc || 0) * 6e4, le = () => { delete S.fut[id]; ment(); probaRajz(); };
  if (Date.now() < veg) {
    t.innerHTML = `<div class="info"><h1 tabindex="-1" style="text-align:center">Csinálj közben valami mást!</h1><div class="szam" id="ora" role="timer">${ora(veg - Date.now())}</div><div class="otlet">${f.o.map(x => `<span>${x}</span>`).join('')}</div><p style="text-align:center">Lezárhatod a telefont, itt megvár. Nem kell figyelned az órát.</p></div>`; NYITVA ? pGomb('Átugrom a tíz percet', true, () => { f.kezd = Date.now() - p.perc * 60000; ment(); probaFut(); }, 'Mégsem most', le) : pGomb('Várok…', false, null, 'Mégsem most', le);
    pOra = setInterval(() => { if (!P) return clearInterval(pOra); if (Date.now() >= veg) { clearInterval(pOra); probaFut(); } else if ($('ora')) $('ora').textContent = ora(veg - Date.now()); }, 1000); return;
  }
  const utan = () => {
    clearInterval(pOra); let v = null;
    t.innerHTML = p.b ? `<h1 tabindex="-1">${p.b.k}</h1><p>${p.perc ? 'Az előbb' : 'A jóslatod'} ${f.a} volt.</p><div class="info">${skala(p.b.a, p.b.b, 'pb')}</div>` : `<h1 tabindex="-1">${p.v.k}</h1><div class="v">${p.v.e.map((x, i) => `<button class="o" data-i="${i}" aria-pressed="false">${x}</button>`).join('')}</div>`;
    if (p.b) skalaKot('pb'); const ok = () => pGomb('Kész', p.b || v !== null, () => probaVege(p.b ? { a: f.a, b: +$('pb').value, l: f.l } : { v })); qa('.o', t).forEach(b => b.onclick = () => { v = +b.dataset.i; qa('.o', t).forEach(y => y.setAttribute('aria-pressed', y === b)); ok(); }); ok(); fokusz(t.querySelector('h1'));
  };
  if (p.perc) return utan();
  t.innerHTML = `<div class="info"><div class="k">${kutya('orul')}</div><h1 tabindex="-1">${f.l !== null && f.l !== undefined ? TOBB.letra.e[f.l] : p.k}</h1>${p.lista ? `<ol>${p.lista.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}${p.csip ? `<div class="otlet" style="justify-content:flex-start">${p.csip.map(x => `<span>${x}</span>`).join('')}</div>` : ''}<p>Tedd le a telefont, és csináld meg, amikor eljön az ideje. Ez itt megvár, akár napokig is.</p></div>`; pGomb('Megcsináltam', true, utan, 'Mégsem most', le);
};
const probaVege = r => {
  const p = P.proba, id = P.id, db = p.db || 1, volt = S.kesz[id], heti = volt && hetiProba() === id; if (heti) S.heti = hetE(); delete S.fut[id]; S.prob[id] = [...(S.prob[id] || []), { ...r, nap: napSzam() }].slice(-20); const n = S.prob[id].length;
  if (n >= db) S.kesz[id] = 1; const pt = heti ? 8 : volt ? 0 : Math.round(15 / db), uj = pontot(pt), most = !volt && S.kesz[id];
  const sz = p.mod === 'csokken' ? (r.b < r.a ? 'Csökkent, pedig nem kellett elzavarnod. Az idő és a más elfoglaltság is dolgozott.' : r.b === r.a ? 'Ugyanannyi. Ilyen is van. Közben mégis csináltál valami mást, és ment.' : 'Most erősebb. Ez is előfordul, és a próba így is érvényes. Ha nehéz, szólj egy felnőttnek.') : p.mod === 'josl' ? (r.b < r.a ? 'Könnyebb volt, mint vártad. A riasztó túl nagyot tippelt.' : r.b === r.a ? 'Pont ilyennek jósoltad, és megcsináltad.' : 'Nehezebb volt, mint vártad, és mégis megcsináltad. Ez ér a legtöbbet.') : p.zaro;
  $('pTest').innerHTML = `<div class="veg"><div class="k">${kutya('orul')}</div><h1 tabindex="-1">${p.b ? `${r.a} → ${r.b}` : 'Megcsináltad!'}</h1><p>${sz}</p>${pt ? `<p style="font-size:19px;font-weight:700">+${pt} pont</p>` : ''}${!S.kesz[id] ? `<p class="uj">Még ${db - n} lépés van hátra. Nem kell ma.</p>` : ''}${most ? `<p class="uj">Új jelvény: ${EGYSEGEK[P.e].jelveny}</p>` : ''}${ujHolmi(uj)}${most && p.perc ? '<p class="halk">Ha máskor is jól jönne, az úton bármikor újra elindíthatod.</p>' : ''}</div>`; pGomb('Vissza az úthoz', true, () => { probaZar(); ful('ut'); }); fokusz($('pTest').querySelector('h1')); fuves($('proba'), true);
};

/* ---------- a kutya oldala ---------- */
const kutyaFul = () => {
  $('nagyK').innerHTML = kutya('orul'); $('szinHaz').innerHTML = HAZ(esc(S.nev)); $('titokSz').hidden = !S.titok.length; $('titokSz').textContent = `Eddig ${S.titok.length} titkot találtál a kertben.`; const kov = RUHA.find(r => !megvan(r) && r[2] !== null); $('ruhaSz').textContent = kov ? `A következőhöz még ${kov[2] - S.pont} pont kell.` : 'Minden holmi megvan.';
  $('ruhak').innerHTML = RUHA.filter(r => r[2] !== null || S[r[0]]).map(r => { const van = megvan(r); return `<button data-r="${r[0]}" ${van ? `aria-pressed="${S.visel.includes(r[0])}"` : 'disabled'}><svg viewBox="${IKON[r[0]]}" aria-hidden="true">${DARAB[r[0]]}</svg>${r[1] === 'Csokornyakkendő' ? 'Csokor&shy;nyakkendő' : r[1]}<small>${van ? (S.visel.includes(r[0]) ? 'viseli' : 'elrakva') : r[2] + ' pont'}</small></button>`; }).join('');
  $('jelv').innerHTML = EGYSEGEK.map((e, i) => { const k = egysegKesz(i); return `<div class="${k ? 'van' : ''}"><b>${k ? JEL.pipa : i + 1}</b><span>${e.jelveny}</span></div>`; }).join('');
  $('dobozD').hidden = S.doboz !== 'csukva'; $('dobozSz').textContent = S.kesz.d5 ? 'Végigmentél a fejezeten úgy, hogy nem tudtad, mi van benne. Kinyithatod, vagy maradhat csukva.' : 'Még csukva van. A 4. fejezet leckéi után kinyithatod, ha szeretnéd.'; $('dobozG').hidden = !S.kesz.d5;
  $('tervD').hidden = !S.kesz.f5; $('terv').innerHTML = tervKartya(); $('knev').value = S.nev;
};
$('nagyK').onclick = () => { mozog($('nagyK'), 'ugrik2'); buborek({ be: $('szin'), x: 20, y: 200 }, UGATAS[Math.floor(Math.random() * UGATAS.length)], true, true); };
$('dobozG').onclick = () => { S.doboz = 'nyitva'; S.zokni = 1; vedd('zokni'); ment(); kutyaFul(); kerdez('Egy pár zokni!', `${S.nev} már viseli is. Kibírtad, hogy nem tudtad, és közben semmi baj nem lett belőle.`, 'Szuper'); };
$('ruhak').onclick = e => { const b = e.target.closest('[data-r]'); if (!b || b.disabled) return; const r = b.dataset.r; if (S.visel.includes(r)) S.visel = S.visel.filter(x => x !== r); else vedd(r); ment(); kutyaFul(); };
$('knev').onchange = e => { S.nev = e.target.value.trim() || 'Zsemle'; ment(); frissit(); kutyaFul(); };
$('tervAt').onclick = () => indit('f5');
$('torol').onclick = () => kerdez('Biztosan elölről kezded?', 'Minden pont, lecke és próba törlődik. Ezt nem lehet visszacsinálni.', 'Megtartom', 'Mindent törlök', null, () => { S = tiszta(); ment(); ful('ut'); udv(); });

/* ---------- a kert állandó részei ---------- */
$('taj').innerHTML = EG(); $('szinTaj').innerHTML = EG(); $('szinTal').innerHTML = TITOK.tal[2]; $('szinCsont').innerHTML = TITOK.csont[2];

/* ---------- váltás ---------- */
let mostFul = 'ut';
const frissit = () => { qa('[data-knev]').forEach(e => e.textContent = S.nev); qa('[data-pont]').forEach(e => e.textContent = `${S.pont} pont`); ut(); };
const ful = n => {
  mostFul = n; ['ut', 'kutya'].forEach((x, i) => { $('f-' + x).hidden = x !== n; const b = document.querySelector(`[data-ful=${x}]`); if (x === n) { b.setAttribute('aria-current', 'page'); $('csusz').style.transform = `translateX(${i * 100}%)`; } else b.removeAttribute('aria-current'); });
  frissit(); if (n === 'kutya') { kutyaFul(); $('f-kutya').scrollTop = 0; } else { const k = document.querySelector('.utKutya'); $('f-ut').scrollTop = k && hanyadik() > 1 ? k.getBoundingClientRect().top - $('f-ut').getBoundingClientRect().top + $('f-ut').scrollTop - $('f-ut').clientHeight * .32 : 0; }
};
$('tabok').onclick = e => { const b = e.target.closest('[data-ful]'); if (b) { ful(b.dataset.ful); fokusz($('f-' + mostFul).querySelector('h1')); } };

/* ---------- bemutatkozás ---------- */
const UDV = [['Szia! Ő itt Zsemle.', 'Az edzőtársad. Nagy a füle, rövid a lába, és minden postásra ugat.', 'orul', 'Szia, Zsemle!'], ['Ti ketten egy csapat vagytok.', 'Rövid leckékben trükköket tanulsz arra, mit kezdj az aggódással. Minden leckéért pont jár, a pontokból pedig Zsemle új holmikat kap.', 'orul', 'Értem'], ['A te tempódban megy.', 'Egy lecke nagyjából három perc. Pontot nem lehet elveszíteni, és nem baj, ha kihagysz egy napot.', 'nyugi', 'Kezdjük!']];
const udv = () => { const i = S.udv; if (i >= UDV.length) { $('udv').hidden = true; return; } $('udv').hidden = false; $('uK').innerHTML = kutya(UDV[i][2], []); $('uC').textContent = UDV[i][0]; $('uS').textContent = UDV[i][1]; $('uG').textContent = UDV[i][3]; $('uP').innerHTML = UDV.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join(''); fokusz($('uC')); fuves($('udv'), true); };
$('uG').onclick = () => { S.udv++; ment(); udv(); };

/* ---------- indulás ---------- */
const indul = d => { S.visel = S.visel.filter(r => RUHA.some(x => x[0] === r)); ful(d?.ful || 'ut'); udv(); if (d?.l) indit(d.l.id, d.l); else if (d?.p) probaNyit(d.p); };
window.claude?.hot?.snapshot?.(() => ({ ful: mostFul, p: P && P.id, l: L && L.i < L.f.length ? { id: L.id, i: L.i, rossz: L.rossz, ids: L.ids } : null }));
if (window.claude?.hot?.ready) window.claude.hot.ready(indul); else indul(window.claude?.hot?.data ?? {});
document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (P && S.fut[P.id] && P.proba.perc) probaRajz(); else if (!L && !P && mostFul === 'ut') ut(); });
let szel = innerWidth; addEventListener('resize', () => { if (innerWidth !== szel) { szel = innerWidth; ut(); } });
}
