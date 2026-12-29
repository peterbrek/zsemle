# Zsemle

Játék gyerekeknek, telefonra: rövid leckékben trükköket tanulnak az aggódás ellen, a pontokból pedig egy corgi kap új holmikat.

Egyetlen statikus weboldal, szerver és fiók nélkül. Az első megnyitás után internet nélkül is működik. A haladás csak a telefonon tárolódik.

A tananyag a kognitív viselkedésterápia módszereire épül. Terápiát, orvost és pszichológust nem helyettesít.

## Bekapcsolás a GitHub Pagesen

**Settings › Pages**, Source: *Deploy from a branch*, Branch: `main`, mappa: `/ (root)`, majd **Save**. 1–2 perc múlva él.

## Telefonra

Nyisd meg az oldalt Safariban, majd **Megosztás › Főképernyőhöz adás**. Mindig az ikonról induljon: a Safari és a főképernyős app külön tárolja a haladást.

## Fájlok

| Fájl | Mire való |
| --- | --- |
| `index.html` | A képernyők és a kinézet |
| `tananyag.js` | A hat fejezet minden leckéje, feladata és próbája |
| `app.js` | A működés: út, leckék, ismétlés, próbák, pontok, a kutya rajza |
| `kert.js` | A kert rajzai és a megkoppintható titkok |
| `sw.js` | Internet nélküli működés |
| `frissit.js`, `verzio.json` | Automatikus átváltás az új változatra |
| `manifest.webmanifest`, `ikon-*.png` | Név és ikon a főképernyőn |
| `*.woff2` | Onest betűtípus (SIL Open Font License, lásd `LICENSE-betuk.txt`) |

## A tananyag átírása

A szövegek szabadon javíthatók a `tananyag.js`-ben. A leckék és a feladatok azonosítóját (`id`) ne írd át, mert azokhoz kötődik a mentett haladás és az ismétlés.

## Frissítés

Az app indításkor, visszatéréskor és tíz percenként megnézi a `verzio.json`-t. Ha ott más szám áll, mint az `index.html` elején (`<meta name="verzio">`), magától letölti az új fájlokat és újraindul. Lecke vagy próba közben megvárja a végét.

Ha kézzel írsz át valamit, írj be ugyanazt az új értéket mindkét helyre. Betű vagy ikon cseréjekor a `sw.js` elején is írd át a verziót.
