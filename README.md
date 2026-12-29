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
| `sw.js` | Internet nélküli működés |
| `manifest.webmanifest`, `ikon-*.png` | Név és ikon a főképernyőn |
| `*.woff2` | Onest betűtípus (SIL Open Font License, lásd `LICENSE-betuk.txt`) |

## A tananyag átírása

A szövegek szabadon javíthatók a `tananyag.js`-ben. A leckék és a feladatok azonosítóját (`id`) ne írd át, mert azokhoz kötődik a mentett haladás és az ismétlés.

## Frissítés

Az új `index.html`, `app.js` és `tananyag.js` a következő megnyitáskor magától megérkezik. Betű vagy ikon cseréjekor írd át a verziót a `sw.js` elején.
