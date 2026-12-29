// A teljes tananyag. Az app.js ebből rajzolja ki az utat és a leckéket.
//
// Feladattípusok (t):
//   info   magyarázat                      c: cím, s: bekezdések, k: a kutya kedve, kep: 'gorbe' | 'gorbek'
//   val    választás                       k: kérdés, j: jó válasz, r: rossz válaszok, m: magyarázat
//   igaz   igaz vagy hamis                 k: állítás, j: true | false
//   szet   szétválogatás két csoportba     a, b: a két csoport, e: [szöveg, 0 | 1]
//   par    párosítás                       e: [bal, jobb]
//   sor    sorba rakás                     e: a helyes sorrendben
//   tobb   többet is jelölhet, nincs rossz válasz (id alatt megjegyzi)
//   skala  0–10, nincs rossz válasz
//   labujj, josl, keres, doboz, terv       kipróbálható feladatok
// Az azonosítókat (id) ne írd át: a haladás és az ismétlés ezekre hivatkozik.
// A {nev} helyére a kutya neve kerül.
const EGYSEGEK = [

/* ================================================================= 1 */
{ cim: 'Mi történik ilyenkor?', le: 'Hogyan működik a szorongás, és miért érzed a testedben.', jelveny: 'Riasztásismerő', trukk: 'Számot adok neki', l: [
  { id: 'l1', cim: 'A riasztórendszer', f: [
    { t: 'info', c: 'Van egy riasztód', s: ['A szorongás nem hiba benned. Az agyad riasztórendszere, és mindenkinek van ilyen.', 'Arra való, hogy gyorsan megvédjen.'], k: 'nyugi' },
    { t: 'val', id: '1a', k: 'Dudál melletted egy autó, és félreugrasz, mielőtt gondolkodnál. Mi történt?', j: 'A riasztó gyorsabb volt a gondolkodásnál', r: ['Megijedtem, mert gyáva vagyok', 'Véletlenül épp a jó irányba ugrottam el onnan'], m: 'Pont erre való: előbb cselekszik, és csak utána gondolkodik.' },
    { t: 'info', c: 'Gyors, de nem pontos', s: ['A riasztó inkább szól tízszer fölöslegesen, mint hogy egyszer lemaradjon. Ha olyankor szól, amikor nincs mit tenni, azt téves riasztásnak hívják.', '{nev} minden csengetésnél ugat. Betörő még sosem jött. Postás annál többször.'], k: 'ugat' },
    { t: 'val', id: '1b', k: '{nev} a postásra ugat. Mi ez?', j: 'Téves riasztás', r: ['Valódi veszély', 'Elromlott a kutya'], m: 'A füle jól működik, csak a postás nem betörő. A te riasztód sem romlott el, csak néha rosszul tippel.' },
    { t: 'szet', k: 'Kell most azonnal tenned valamit?', a: 'Igen, azonnal', b: 'Nem, ráér', e: [['Lángol a kenyérpirító', 0], ['Holnap dolgozatot írunk', 1], ['Jön egy autó, és az úton állok', 0], ['Eszembe jutott: mi van, ha beteg leszek?', 1]], m: 'A riasztó mind a négynél ugyanolyan hangos lehet. Egy gondolat is bekapcsolja, pedig azzal most nincs azonnali teendő.' },
    { t: 'igaz', id: '1d', k: 'Aki szorong, az gyenge.', j: false, m: 'A riasztó mindenkinél szól, van, akinél hangosabban. Ez nem erő kérdése, és meg lehet tanulni bánni vele.' },
    { t: 'val', id: '1e', k: 'Mi igaz a téves riasztásra?', j: 'Kellemetlen, de önmagában nem veszélyes', r: ['Azt jelzi, hogy biztosan baj lesz', 'Csak velem fordul elő'], m: 'Rossz érzés, de magától elmúlik. Hamarosan megnézzük, miért.' } ] },
  { id: 'l2', cim: 'Mit csinál a tested?', f: [
    { t: 'info', c: 'Adrenalin', s: ['Riasztáskor adrenalin kerül a véredbe. Pár másodperc alatt készen állsz a futásra, akkor is, ha épp a padban ülsz.'], k: 'gondol' },
    { t: 'par', k: 'Melyik mit csinál riasztáskor?', e: [['Szív', 'gyorsabban ver'], ['Tüdő', 'szaporábban lélegzik'], ['Gyomor', 'lassabban emészt'], ['Tenyér', 'izzadni kezd']], m: 'Mind a futásra készít fel. A gyomornak ilyenkor várnia kell.' },
    { t: 'val', id: '2b', k: 'Dolgozat előtt fáj a hasad. Mi lehet az egyik oka?', j: 'A riasztás lelassította az emésztésemet', r: ['Semmi, csak képzelem az egész fájdalmat', 'Biztosan beteg vagyok'], m: 'Az ilyen hasfájás valódi, nem képzeled. De nem minden hasfájás jelent betegséget.' },
    { t: 'igaz', id: '2c', k: 'Ha a szorongástól fáj a hasam, az nem is igazi fájdalom.', j: false, m: 'Igazi. Az agyat és a gyomrot idegek kötik össze, ezért a riasztást a hasadban is érezheted.' },
    { t: 'tobb', id: 'hol', kis: 'Többet is jelölhetsz.', k: 'Hol érezheti valaki a riasztást?', e: ['A hasában', 'A mellkasában', 'A torkában', 'A fejében', 'A kezében, lábában'], m: 'Bármelyik jó. Van, akinél a has szól először, és van, akinél a torok.' },
    { t: 'val', id: '2d', k: 'Erősen fáj valamid, vagy nem akar elmúlni. Mi a jó lépés?', j: 'Szólok egy felnőttnek, és rábízom a döntést', r: ['Rákeresek a neten', 'Egész nap figyelem, hogy mikor lesz rosszabb'], m: 'A felnőtt dolga eldönteni, kell-e orvos. A keresgélés és a figyelgetés csak hangosabbra állítja a riasztót.' } ] },
  { id: 'r1', cim: 'Ismétlés', ism: ['1a', '1b', '1d', '1e', '2b', '2c', '2d'] },
  { id: 'l3', cim: 'Adj neki számot', f: [
    { t: 'info', c: '0-tól 10-ig', s: ['Ha számot adsz a riasztásnak, máris kívülről nézed.', '0: teljesen nyugodt vagy. 10: ennél erősebbet nem tudsz elképzelni.'], k: 'nyugi' },
    { t: 'sor', k: 'Rakd sorba, a leggyengébbel kezdd!', e: ['Nyugodt vagyok', 'Kicsit feszült vagyok', 'Nehéz másra figyelnem', 'Alig bírom'], m: 'A skála a tiéd. Másnak ugyanaz a helyzet lehet 2-es vagy 8-as is.' },
    { t: 'skala', k: 'Próbáld ki valami máson! Mennyire vagy most álmos?', a: 'semennyire', b: 'mindjárt alszom', m: 'Ennyi az egész. A riasztásnak ugyanígy adsz számot.' },
    { t: 'info', c: 'Magától is csökken', s: ['Az adrenalin lebomlik, ezért a riasztás egy idő után általában akkor is gyengül, ha nem csinálsz semmit.', 'Nem kell elzavarnod. Elég kivárnod.'], kep: 'gorbe' },
    { t: 'val', id: '3b', k: 'Miért jó tíz perc múlva újra megmérni?', j: 'Mert látom, hogyan változik', r: ['Mert addigra biztosan nulla lesz', 'Mert így többet gondolok rá'], m: 'Lehet, hogy sokat csökken, lehet, hogy keveset. Mindkettőből tanulsz.' },
    { t: 'val', id: '3c', k: 'A riasztásod 7-es, és épp társasozol. Mit csinálj?', j: 'Játszom tovább, közben szólhat', r: ['Abbahagyom, amíg nulla nem lesz', 'Mindenkit megkérdezek, baj van-e'], m: 'Nem kell megvárni a nullát. Ha folytatod, az agyad megtanulja, hogy a riasztással együtt is megy.' } ] },
  { id: 'l4', cim: 'A figyelem nagyít', f: [
    { t: 'info', c: 'Kísérlet következik', s: ['Kipróbálunk valamit a lábujjaddal. Nem fáj, és húsz másodperc az egész.'], k: 'gondol' },
    { t: 'labujj', k: 'Mennyire érzed most a bal nagylábujjadat?' },
    { t: 'val', id: '4a', k: 'Mitől érződhet másképp a lábujjad?', j: 'Attól, hogy figyeltem rá', r: ['Attól, hogy baja lett', 'Attól, hogy elfáradt'], m: 'A lábujjad ugyanolyan maradt, csak a figyelmed fordult felé.' },
    { t: 'val', id: '4b', k: 'Valaki egész délután a torkát figyeli. Mi lesz belőle?', j: 'Minden apróságot észrevesz benne', r: ['Semmit sem fog érezni', 'Így elkerüli a betegséget'], m: 'A figyelem olyan, mint a nagyító: amire ráirányítod, az nagyobbnak látszik.' },
    { t: 'igaz', id: '4c', k: 'Ha gyakran ellenőrzöm magam, attól hosszú időre megnyugszom.', j: false, m: 'Általában csak rövid időre. Utána a riasztó újabb ellenőrzést kér, és egyre gyakrabban.' },
    { t: 'val', id: '4d', k: 'Azon kapod magad, hogy megint a torkodat figyeled. Mit tehetsz?', j: 'Észreveszem, és folytatom, amit csináltam', r: ['Alaposan megnézem a tükörben, hogy minden jó-e', 'Megtiltom magamnak, hogy érezzem'], m: 'Nem kell elnyomni. Elég észrevenni, és visszafordítani a figyelmed. Akár tízszer is.' } ] },
  { id: 'l5', cim: 'A kör', f: [
    { t: 'info', c: 'Kicsiből nagy', s: ['A gondolatok és a riasztó fel tudják erősíteni egymást. Ha ismered ezt a kört, ki is tudsz lépni belőle.'], k: 'nyugi' },
    { t: 'sor', k: 'Rakd sorba, hogyan nő meg!', e: ['Furcsát érzek a hasamban', 'Mi van, ha beteg vagyok?', 'Hangosabban szól a riasztó', 'Még jobban fáj a hasam'], m: 'És kezdődik elölről. Ettől tűnik úgy, mintha egyre nagyobb lenne a baj.' },
    { t: 'val', id: '5b', k: 'Hol lehet kilépni a körből?', j: 'Bárhol', r: ['Csak a legelején', 'Sehol'], m: 'Elég egyetlen ponton mást csinálni. Hogy mit, azt lépésről lépésre megtanulod.' },
    { t: 'szet', k: 'Erősíti a kört, vagy gyengíti?', a: 'Erősíti', b: 'Gyengíti', e: [['Rákeresek a neten', 0], ['Számot adok a riasztásnak', 1], ['Ötödször is megkérdezem: ugye nem vagyok beteg?', 0], ['Folytatom, amit elkezdtem', 1]], m: 'Ami erősíti, az rövid időre megnyugtat. Ezért nehéz abbahagyni.' },
    { t: 'val', id: '5d', k: 'Szóltál, hogy fáj a hasad. Egy felnőtt megnézte, és azt mondta, várjatok. Mi a következő lépés?', j: 'Várok, és csak akkor szólok újra, ha változik valami', r: ['Öt percenként megkérdezem, hogy szerinte mi lehet a bajom', 'Titokban utánanézek'], m: 'Egyszer szólni fontos. Ha változik valami, szólj újra. A többi kérdés már a riasztóé.' },
    { t: 'info', c: 'Megvan az első trükköd', s: ['Számot adsz a riasztásnak, és közben csinálod tovább a dolgod. Ehhez később telefon sem kell.', 'Öt fejezetben öt ilyen trükköt tanulsz. Mindegyiket ki is próbálod egy próbában, a valóságban.'], k: 'orul' } ] },
  { id: 'p1', cim: 'Próba: mérd meg!', proba: { k: 'Mérd meg!', s: ['Adj számot a riasztásnak, csinálj tíz percig valami mást, aztán mérd meg újra.', 'Akkor is jó, ha most nyugodt vagy.'], a: { k: 'Mennyire erős most?', a: 'nyugodt', b: 'a legerősebb' }, perc: 10, b: { k: 'És most mennyire erős?', a: 'nyugodt', b: 'a legerősebb' }, mod: 'csokken' } }
] },

/* ================================================================= 2 */
{ cim: 'Gondolat vagy tény?', le: 'Hogyan vedd észre, ha a fejed ijesztget, és mit kezdj vele.', jelveny: 'Nyomozó', trukk: 'Tényellenőrzés', l: [
  { id: 'b1', cim: 'Nem minden gondolat igaz', f: [
    { t: 'info', c: 'Egész nap jönnek', s: ['Az agyad folyton gyártja a gondolatokat. Van köztük okos, vicces, és van, ami egyszerűen téves.', 'Tény az, amit ellenőrizni lehet. Gondolat az, amit a fejed hozzátesz.'], k: 'gondol' },
    { t: 'val', id: 'b1a', k: 'Melyik tény?', j: 'Holnap dolgozatot írunk', r: ['Mindenki nevetni fog rajtam', 'Elrontom a dolgozatot'], m: 'Ezt meg lehet nézni a füzetedben. A másik kettő jóslat arról, ami még meg sem történt.' },
    { t: 'szet', k: 'Tény vagy gondolat?', a: 'Tény', b: 'Gondolat', e: [['A barátnőm nem köszönt vissza', 0], ['Haragszik rám', 1], ['Ma még nem ettem semmit', 0], ['Mindenki látja rajtam, hogy félek', 1]], m: 'Egy gondolat is lehet fontos. Csak ne bánj vele úgy, mintha már megtörtént volna.' },
    { t: 'info', c: 'Egy fél mondat sokat segít', s: ['Ha ijesztő gondolatod van, tedd elé: „Az a gondolatom, hogy…”', '„Beteg leszek.” Ebből ez lesz: „Az a gondolatom, hogy beteg leszek.” Ugyanaz a mondat, mégis messzebb kerül tőled.'], k: 'nyugi' },
    { t: 'val', id: 'b1c', k: 'Melyik mondat viszi távolabb a gondolatot?', j: 'Az a gondolatom, hogy baj lesz', r: ['Biztosan baj lesz', 'Nem szabad arra gondolnom, hogy baj lesz'], m: 'Nem tiltod meg, és nem is hiszed el rögtön. Csak ránézel.' },
    { t: 'igaz', id: 'b1d', k: 'Minél ijesztőbb egy gondolat, annál valószínűbb, hogy igaz.', j: false, m: 'Az ijesztő csak annyit jelent, hogy bekapcsolt a riasztó. Arról nem mond semmit, mennyire valószínű.' },
    { t: 'igaz', id: 'b1e', k: 'Attól, hogy valami rosszra gondolok, még nem fog megtörténni.', j: true, m: 'Így van. A gondolat nem okoz eseményeket. Ha tudna, minden hétfőn hószünet lenne.' } ] },
  { id: 'b2', cim: 'Három csapda', f: [
    { t: 'info', c: 'A gondolkodás is megbotlik', s: ['Szorongás közben mindenki beleesik néhány tipikus csapdába. A felnőttek is.', 'Ha felismered a csapdát, könnyebb kimászni belőle.'], k: 'nyugi' },
    { t: 'par', k: 'Melyik csapda mit csinál?', e: [['Jóslás', 'előre tudja, hogy rossz lesz'], ['Felnagyítás', 'kicsiből óriásit csinál'], ['Mi van, ha-lánc', 'egyik kérdésből jön a másik']], m: 'Gyakran egyszerre többen is jönnek. Elég egyet megnevezni.' },
    { t: 'val', id: 'b2b', k: '„Leejtettem a tollam. Szörnyű nap lesz!” Melyik csapda?', j: 'Felnagyítás', r: ['Mi van, ha-lánc', 'Egyik sem, ez tény'], m: 'A leejtett toll tény. A „szörnyű nap” már a nagyítás.' },
    { t: 'val', id: 'b2c', k: '„Mi van, ha elkésünk? És ha lemaradok? És ha kinevetnek?” Melyik csapda?', j: 'Mi van, ha-lánc', r: ['Egyik sem, ez tény', 'Egyik sem, ez egy jó terv'], m: 'Ha a harmadik „mi van, ha” is megérkezett, az már lánc. Itt érdemes megállni.' },
    { t: 'val', id: 'b2d', k: '„Úgysem akar majd mellém ülni senki a buszon.” Melyik csapda?', j: 'Jóslás', r: ['Mi van, ha-lánc', 'Egyik sem, ez tény'], m: 'A holnapot senki sem látja előre. A riasztó sem.' },
    { t: 'val', id: 'b2f', k: '{nev} meglátja a bőröndöt: „Biztosan itthon hagynak.” Melyik csapda?', j: 'Jóslás', r: ['Mi van, ha-lánc', 'Egyik sem, ez tény'], m: 'Pedig a póráza már be van csomagolva.' },
    { t: 'val', id: 'b2e', k: 'Észrevetted, hogy csapdában vagy. Mi a jó lépés?', j: 'Megnevezem: ez most jóslás', r: ['Leszidom magam érte', 'Végiggondolom az összes rossz lehetőséget'], m: 'A megnevezés már fél siker. A folytatás a következő lecke.' } ] },
  { id: 'b3', cim: 'Nyomozz!', f: [
    { t: 'info', c: 'Gondolkodj úgy, mint egy nyomozó', s: ['Egy jó nyomozó nem hisz el mindent, de nem is legyint. Megnézi, mi szól a gondolat mellett, és mi szól ellene.'], k: 'gondol' },
    { t: 'szet', k: 'A gondolat: „Haragszik rám a barátnőm.” Mellette vagy ellene szól?', a: 'Mellette', b: 'Ellene', e: [['Két órája nem válaszolt', 0], ['Tegnap együtt nevettünk', 1], ['Ilyenkor edzésen szokott lenni', 1], ['Látta az üzenetet, de nem írt', 0]], m: 'Mindkét oldalon van valami. Így már nem ítélet, csak egy lehetőség a sok közül.' },
    { t: 'val', id: 'b3b', k: 'A tanító komoly arccal néz rád. Melyik a nyomozó mondata?', j: 'Ennek sokféle oka lehet', r: ['Biztosan rosszat csináltam', 'Biztosan nincs semmi baja'], m: 'A nyomozó egyik irányba sem ugrik. Se a legrosszabbra, se arra, hogy biztosan nincs semmi.' },
    { t: 'tobb', id: 'okok', kis: 'Többet is jelölhetsz.', k: 'Miért nem köszönt vissza a barátnőd?', e: ['Nem hallotta', 'Sietett', 'Elgondolkodott', 'Rossz napja volt', 'Haragszik', 'Más oka van'], m: 'Bármelyik lehet. A riasztó ezek közül mindig csak egyet kiabál.' },
    { t: 'igaz', id: 'b3d', k: 'Egy jó nyomozó mindenre talál biztos választ.', j: false, m: 'Néha azt írja a jegyzetébe: „nem tudom”. Ez is rendes eredmény.' },
    { t: 'val', id: 'b3e', k: 'Meddig érdemes nyomozni egy gondolat után?', j: 'Egyszer végigmegyek rajta, aztán lezárom', r: ['Addig, amíg teljesen biztos nem leszek benne', 'Egész este'], m: 'Egy gondolathoz egy kör jár. Ha újra meg újra átrágod, az már ellenőrizgetés.' } ] },
  { id: 'r2', cim: 'Ismétlés', ism: ['b1a', 'b1c', 'b1d', 'b1e', 'b2b', 'b2c', 'b2d', 'b2e', 'b3b', 'b3d', 'b3e'] },
  { id: 'b4', cim: 'Mennyi az esélye?', f: [
    { t: 'info', c: 'A legrosszabb jön először', s: ['A riasztó általában a legrosszabb lehetőséget mondja először. Nem azért, mert az a legvalószínűbb, hanem mert arra akar felkészíteni.'], k: 'ugat' },
    { t: 'val', id: 'b4a', k: 'Apa húsz percet késik. Mit mond először a riasztó?', j: 'Baja esett', r: ['Dugóban ül', 'Tovább tartott a munkája'], m: 'Pedig a másik kettő jóval gyakoribb. A riasztó nem számol, csak kiált.' },
    { t: 'igaz', id: 'b4c', k: 'Ha valami lehetséges, akkor valószínű is.', j: false, m: 'Lehetséges, hogy holnap egy zsiráf áll a suli előtt. Csak nem túl valószínű.' },
    { t: 'val', id: 'b4d', k: 'Mit jelent, hogy valami nem valószínű?', j: 'Ritkán fordul elő', r: ['Soha nem fordulhat elő', 'Velem biztosan megtörténik'], m: 'Nem nulla, de kicsi. Ilyen dolgokkal élünk együtt minden nap.' },
    { t: 'val', id: 'b4f', k: 'Százszor csengetett a postás, és {nev} százszor betörőt jósolt. Hányszor lett igaza?', j: 'Egyszer sem', r: ['Mind a százszor', 'Nagyjából ötvenszer'], m: 'A riasztó is így tippel: sokszor és hangosan. Ettől még nem lesz gyakran igaza.' },
    { t: 'val', id: 'b4e', k: 'Melyik kérdés segít a legtöbbet?', j: 'Mi a legvalószínűbb?', r: ['Mi a legrosszabb?', 'Miért pont én?'], m: 'A legrosszabbat a riasztó úgyis elmondja. Neked a legvalószínűbbre érdemes rákérdezni.' } ] },
  { id: 'b5', cim: 'Mit mondanál egy barátodnak?', f: [
    { t: 'info', c: 'Magaddal is lehetsz rendes', s: ['Ha egy barátod aggódik, nem kiabálsz vele, és nem is ijesztgeted. Okosan és kedvesen beszélsz hozzá.', 'Ugyanezt magaddal is megteheted.'], k: 'nyugi' },
    { t: 'val', id: 'b5a', k: 'A barátod fél, hogy elrontja a felelést. Mit mondasz neki?', j: 'Készültél rá. Ha elakadsz, azt is túléled', r: ['Biztosan ötöst kapsz', 'Hát igen, lehet, hogy mindenki nevetni fog'], m: 'Nem ígérsz olyat, amit nem tudhatsz, és nem is ijesztgeted.' },
    { t: 'val', id: 'b5b', k: 'Melyik a jó válasz arra, hogy „mi van, ha beteg leszek”?', j: 'Lehet, hogy egyszer leszek. Akkor majd segítenek', r: ['Nem leszek, mert én soha nem szoktam beteg lenni', 'Akkor mindennek vége'], m: 'Nem azt mondod, hogy nem történhet meg. Azt mondod, hogy akkor is lenne mit tenni.' },
    { t: 'igaz', id: 'b5c', k: 'Az okos válasznak mindig vidámnak kell lennie.', j: false, m: 'Elég, ha igaz, és használni lehet.' },
    { t: 'sor', k: 'Ez a Tényellenőrzés. Rakd sorba a lépéseit!', e: ['Észreveszem: ez egy gondolat', 'Megnevezem a csapdát', 'Nyomozok: mi szól mellette és ellene', 'Választok egy okosabb mondatot'], m: 'Eleinte lassú, aztán egyre gyorsabb. Olyan, mint a kötőfék befűzése, csak fejben.' },
    { t: 'val', id: 'b5e', k: 'Mi a Tényellenőrzés célja?', j: 'Hogy pontosabban lássam a helyzetet', r: ['Hogy soha többé ne aggódjak', 'Hogy bebizonyítsam, hogy nincs baj'], m: 'Aggódni ezután is fogsz néha. Csak nem hiszel el mindent elsőre.' },
    { t: 'info', c: 'Betegségnél más a trükk', s: ['A Tényellenőrzés a hétköznapi aggódáshoz való: dolgozat, barátok, késés.', 'Ha betegségtől félsz, a nyomozásból könnyen ellenőrizgetés lesz. Arra a 3. és a 4. fejezetben jobb trükkök jönnek.'], k: 'gondol' } ] },
  { id: 'p2', cim: 'Próba: kapj el egyet!', proba: { k: 'Kapj el egy gondolatot!', s: ['Ha a napokban valami hétköznapi dolog miatt aggódsz, menj végig rajta egyszer, fejben.', 'Egy kör elég. Ha másodszor is nekikezdenél, inkább csinálj valami mást.'], lista: ['Gondolat vagy tény?', 'Melyik csapda?', 'Mi szól mellette, és mi ellene?', 'Mi lenne az okosabb mondat?'], v: { k: 'Melyik csapda volt benne?', e: ['Jóslás', 'Felnagyítás', 'Mi van, ha-lánc', 'Egyik sem'] }, zaro: 'Elkaptad, és végigmentél rajta. Pont így kell.' } }
] },

/* ================================================================= 3 */
{ cim: 'Amit a tested jelez', le: 'Mikor kell szólni, és mikor elég továbblépni.', jelveny: 'Jelfejtő', trukk: 'Kifelé fordítom a figyelmem', l: [
  { id: 'c1', cim: 'A tested sosem néma', f: [
    { t: 'info', c: 'Egész nap üzenget', s: ['A tested folyton jelez valamit: korog, bizsereg, viszket, melege van. Többnyire észre sem veszed.', 'Ez nem hiba. Így működik egy élő test.'], k: 'nyugi' },
    { t: 'tobb', id: 'jelek', kis: 'Többet is jelölhetsz.', k: 'Melyik fordul elő szinte mindenkivel?', e: ['Korog a hasa', 'Elzsibbad a lába', 'Csuklik', 'Megrándul a szemhéja', 'Bizsereg a keze', 'Viszket valamije'], m: 'Mindegyik. És többnyire maguktól elmúlnak.' },
    { t: 'val', id: 'c1a', k: 'Miért nem veszed észre a legtöbb jelet?', j: 'Mert másra figyelek', r: ['Mert nincsenek is', 'Mert valami baj van velem'], m: 'A jelek akkor is ott vannak, amikor játszol. Csak a figyelmed máshol jár.' },
    { t: 'igaz', id: 'c1b', k: 'Az egészséges test soha nem jelez semmit.', j: false, m: 'Az egészséges test is folyton jelez. A teljes csend lenne a furcsa.' },
    { t: 'val', id: 'c1c', k: 'Mesélsz valamit, és közben megkordul a hasad. Mit teszel?', j: 'Mesélek tovább', r: ['Megkérdezem, nem vagyok-e beteg', 'Onnantól a hasamat figyelem'], m: 'Észrevetted, és mentél tovább. Ennyi elég.' },
    { t: 'info', c: 'Fura, de nem veszélyes', s: ['Van jel, ami furcsa, mégis ártalmatlan. Ha sokáig ülsz a lábadon, zsibbad, és az elég fura.', 'Hogy mikor kell mégis szólni, arra van egy egyszerű szabály. Két lecke múlva jön.'], k: 'gondol' } ] },
  { id: 'c2', cim: 'Egy jel, sok ok', f: [
    { t: 'info', c: 'Ugyanaz a dobogás', s: ['A szíved kalapálhat félelemtől, futástól, örömtől vagy egy jó filmtől. A dobogás ugyanaz, az ok más.'], k: 'nyugi' },
    { t: 'par', k: 'Melyik jelhez melyik ok illik?', e: [['Gyors szívverés', 'felrohantál a lépcsőn'], ['Zsibbadó láb', 'ráültél'], ['Korgó has', 'éhes vagy'], ['Forró arc', 'sokat futottál']], m: 'Mindegyiknek lehet más oka is. Többnyire a hétköznapi ok a gyakoribb.' },
    { t: 'val', id: 'c2b', k: 'Iskola előtt fáj egy kicsit a hasad. Mi lehet az oka?', j: 'Több minden: izgalom, éhség, fáradtság vagy más', r: ['Csak valamilyen betegség, más nem okoz hasfájást', 'Csak képzelődés lehet'], m: 'Egy jelből ritkán derül ki egyetlen ok. Ezért nem érdemes rögtön egyre fogadni.' },
    { t: 'igaz', id: 'c2c', k: 'Minden érzésnek ki kell derítenem az okát.', j: false, m: 'Rengeteg kis jel van, aminek sosem tudod meg az okát, és közben elmúlik. Ez így rendben van.' },
    { t: 'val', id: 'c2d', k: 'Enyhe, furcsa érzés van a karodban, és nem tudod, mitől. Melyik a jó mondat?', j: 'Nem tudom, mi ez. Majd meglátom', r: ['Addig nem nyugszom, amíg ki nem derül', 'Ez biztosan valami rossz'], m: 'Meghagyod kérdésnek. Ha erősebb lesz vagy nem múlik, szólsz.' } ] },
  { id: 'c3', cim: 'Mikor szólj?', f: [
    { t: 'info', c: 'Az egyszerű szabály', s: ['Szólj egy felnőttnek, ha valami nagyon fáj, nem múlik, vagy egyre rosszabb. Akkor is, ha nehezen kapsz levegőt, hirtelen nagyon rosszul vagy, megsérültél, vagy lázasnak érzed magad.', 'Ilyenkor nem kell várni, és leckét sem kell csinálni előtte.'], k: 'nyugi' },
    { t: 'szet', k: 'Szólsz, vagy ráér?', a: 'Szólok', b: 'Ráér', e: [['Nagyon erősen fáj valamim', 0], ['Megkordult a hasam', 1], ['Alig kapok levegőt', 0], ['Lázasnak érzem magam', 0], ['Elzsibbadt a lábam, mert ráültem', 1], ['Elestem, és nem tudok ráállni a lábamra', 0], ['Csuklok', 1]], m: 'Ha nem vagy biztos benne, melyik, szólj egyszer. Az sosem baj.' },
    { t: 'val', id: 'c3b', k: 'Kinek a dolga eldönteni, kell-e orvos?', j: 'A felnőtteké', r: ['Az enyém', 'Az interneté'], m: 'Te elmondod, mit érzel. Onnantól ez az ő feladatuk.' },
    { t: 'igaz', id: 'c3c', k: 'Ha szólok, és kiderül, hogy semmiség volt, akkor butaságot csináltam.', j: false, m: 'Egyszer szólni mindig rendben van. A felnőtt pont ezért van ott.' },
    { t: 'val', id: 'c3d', k: 'Miért nem jó ötlet a neten keresni?', j: 'Mert a legijesztőbb találatok ragadnak meg', r: ['Mert túl lassú', 'Mert az interneten soha semmi sem igaz, amit írnak'], m: 'A keresőgép nem lát téged, és nem ismer. A felnőtt igen.' } ] },
  { id: 'r3', cim: 'Ismétlés', ism: ['c1a', 'c1b', 'c1c', 'c2b', 'c2c', 'c2d', 'c3b', 'c3c', 'c3d', 'b2d', '4b'] },
  { id: 'c4', cim: 'Egyszer szólok', f: [
    { t: 'info', c: 'Három adat', s: ['Ha szólsz, három dolgot mondj el: hol érzed, mennyire erős, és mióta tart.', 'Például: „Fáj a hasam, nagyjából 4-es, reggel óta.”'], k: 'nyugi' },
    { t: 'val', id: 'c4a', k: 'Melyik mondatból tud meg a legtöbbet a felnőtt?', j: 'Fáj a torkom, 3-as, tegnap este óta', r: ['Szerintem valami nagy baj van', 'Ugye nem vagyok beteg?'], m: 'Ebből pontosan tudja, mire figyeljen. A másik kettőből csak azt, hogy félsz.' },
    { t: 'val', id: 'c4b', k: 'Megnézte, és azt mondta: „Várjuk meg a délutánt.” Mit teszel?', j: 'Rábízom, és játszom tovább', r: ['Tízpercenként megkérdezem, mit gondol', 'Én is folyamatosan figyelem magam'], m: 'Ő már tudja, amit tudnia kell. Neked most nincs vele feladatod.' },
    { t: 'igaz', id: 'c4c', k: 'Ha rosszabb lesz, vagy valami új jön, újra szólhatok.', j: true, m: 'Igen. Új hír, új szólás.' },
    { t: 'szet', k: 'Új hír, vagy a riasztó kérdése?', a: 'Új hír', b: 'A riasztó kérdése', e: [['Erősebben fáj, mint reggel', 0], ['De biztos, hogy nem baj?', 1], ['Most már a fejem is fáj', 0], ['És ha mégis?', 1]], m: 'Új hírnél szólj. A riasztó kérdésére nem kell újabb válasz.' },
    { t: 'val', id: 'c4e', k: 'Miért elég egyszer szólni?', j: 'Mert aki segíteni tud, már tud róla', r: ['Mert a felnőttek nagyon unják, ha kérdezek', 'Mert utána már nem fájhat'], m: 'A második és harmadik kérdés már nem neked segít, hanem a riasztót eteti.' } ] },
  { id: 'c5', cim: 'Fordítsd kifelé!', f: [
    { t: 'info', c: 'A figyelmet lehet mozgatni', s: ['Amikor a testedet figyeled, befelé nézel. Most kifelé fordítjuk a figyelmed. Ez gyakorolható, mint a passzolás.'], k: 'gondol' },
    { t: 'keres', k: 'Keress magad körül öt kék dolgot!', db: 5 },
    { t: 'keres', k: 'Most figyelj fel három hangra!', db: 3 },
    { t: 'val', id: 'c5a', k: 'Hová került közben a figyelmed?', j: 'Kifelé, a szobára', r: ['Eltűnt', 'Még jobban befelé'], m: 'A tested közben is jelzett. Csak nem arra figyeltél.' },
    { t: 'igaz', id: 'c5b', k: 'Ha elkalandozik a figyelmem, akkor ez nekem nem megy.', j: false, m: 'Mindenkié elkalandozik. A gyakorlás pont az, hogy visszahozod.' },
    { t: 'val', id: 'c5c', k: 'Mi köti le a legjobban a figyelmet?', j: 'Amihez gondolkodni is kell, például egy társas', r: ['Csendben feküdni az ágyban, és semmit sem csinálni', 'A tükör előtt állni'], m: 'Minél többet kell hozzá gondolkodni, annál kevesebb figyelem marad a riasztónak.' } ] },
  { id: 'p3', cim: 'Próba: fordíts rajta!', proba: { heti: 'kifelé fordított figyelem', k: 'Fordíts a figyelmeden!', s: ['Akkor indítsd el, amikor azon kapod magad, hogy a testedet figyeled. Csinálj tíz percig valamit, amihez gondolkodni kell.', 'Ha erősen fáj valamid, nehezen kapsz levegőt, vagy nem múlik, ne ezzel kezdd. Szólj egy felnőttnek.'], perc: 10, v: { k: 'Mivel telt a tíz perc?', e: ['Rajzoltam vagy építettem', 'Játszottam', 'Olvastam', 'Kimentem', 'Valami mással'] }, zaro: 'Kifelé figyeltél, és közben ment tovább a napod. Ennyi a trükk.' } }
] },

/* ================================================================= 4 */
{ cim: 'Nem tudom biztosan', le: 'Hogyan lehet jól lenni akkor is, ha valami nem biztos.', jelveny: 'Kérdésbíró', trukk: 'Tíz perc várás', l: [
  { id: 'd1', cim: 'Naponta százszor', f: [
    { t: 'info', c: 'Tele van kérdéssel a nap', s: ['Esni fog szombaton? Ki mellett ülsz jövőre? Ízlik majd az ebéd?', 'Naponta százszor nem tudsz valamit biztosan, és mégis telik a nap.'], k: 'gondol' },
    { t: 'tobb', id: 'bizt', k: 'Melyikkel bírsz együtt élni, pedig nem biztos?', e: ['Milyen idő lesz holnap', 'Mit kapok a szülinapomra', 'Hányas lesz a dolgozatom', 'Ki nyeri a következő meccset', 'Mikor lesz hószünet'], m: 'Ezek szerint tudsz bizonytalanságban élni. A riasztó csak néhány témánál követel biztosat.' },
    { t: 'val', id: 'd1a', k: 'Mit szeretne a riasztó?', j: 'Száz százalékos biztosat', r: ['Hogy jól érezzem magam', 'Hogy békén hagyjam'], m: 'Csakhogy olyan szinte semmiben nincs. Ezért sosem elégedett.' },
    { t: 'igaz', id: 'd1b', k: 'Ha elég sokat gondolkodom rajta, biztos leszek benne.', j: false, m: 'A sok gondolkodás általában újabb kérdéseket hoz, nem biztosat.' },
    { t: 'val', id: 'd1c', k: 'Melyik mondattal lehet továbbmenni?', j: 'Nem tudom biztosan. Kellemetlen, de kibírom', r: ['Nem tudom biztosan, tehát baj van', 'Addig nem csinálok semmit, amíg nem tudom'], m: 'Nem kell szeretned a bizonytalant. Elég, ha elfér melletted.' } ] },
  { id: 'd2', cim: 'Még egyszer megkérdezem', f: [
    { t: 'info', c: '{nev} és a jutalomfalat', s: ['{nev} kap egy falatot, és két perc múlva ugyanúgy néz rád. Nem azért, mert éhes, hanem mert bevált.', 'A riasztó is így működik. Ha választ kap, nemsokára újra kérdez.'], k: 'orul' },
    { t: 'val', id: 'd2a', k: 'Ötödször is megkérdezed: „Ugye nem lesz baj?” Meddig nyugtat meg a válasz?', j: 'Általában csak rövid ideig', r: ['Legalább egy egész hétig', 'Örökre'], m: 'Aztán jön a következő kérdés. Minél többször kérdezel, annál gyakrabban akarsz majd újra kérdezni.' },
    { t: 'szet', k: 'Ellenőrizgetés vagy rendes kérdés?', a: 'Ellenőrizgetés', b: 'Rendes kérdés', e: [['Ugye biztosan nem vagyok beteg?', 0], ['Mikor indulunk?', 1], ['Megint megnézem a torkomat a tükörben', 0], ['Hogyan működik a hőmérő?', 1]], m: 'Ellenőrizgetésnél már tudod a választ, csak még egyszer hallani szeretnéd.' },
    { t: 'val', id: 'd2e', k: '{nev} ötpercenként megnézi, megvan-e még az elásott csontja. Mi lesz ebből?', j: 'Egyre gyakrabban akarja megnézni', r: ['Örökre megnyugszik', 'Elfelejti, hová ásta el'], m: 'Egy nézés csak rövid időre elég. A következő leckében jön rá egy trükk.' },
    { t: 'igaz', id: 'd2c', k: 'Aki többször ellenőriz, az hosszú távon kevesebbet szorong.', j: false, m: 'Általában fordítva. Az ellenőrzés azt üzeni a riasztónak, hogy fontos dolgot jelzett.' },
    { t: 'val', id: 'd2d', k: 'Mi történik, ha a riasztó nem kap választ?', j: 'Eleinte hangosabb, aztán általában halkul', r: ['Egyre hangosabb lesz, és soha többé nem áll le', 'Azonnal elhallgat'], m: 'Az eleje a legnehezebb. Ha ezt előre tudod, nem lep meg.' } ] },
  { id: 'r4', cim: 'Ismétlés', ism: ['d1a', 'd1b', 'd1c', 'd2a', 'd2c', 'd2d', 'c4c', 'c4e', 'b1d', 'b3e'] },
  { id: 'd3', cim: 'Tíz perc várás', f: [
    { t: 'info', c: 'Nem tiltás, csak később', s: ['Ha nagyon ellenőrizni vagy kérdezni akarsz, ne tiltsd meg magadnak. Csak tedd tíz perccel későbbre.', 'Kivétel: ha erősen fáj valamid, nehezen kapsz levegőt, lázas vagy, vagy megsérültél, azonnal szólj.'], k: 'nyugi' },
    { t: 'sor', k: 'Rakd sorba a lépéseket!', e: ['Észreveszem: ellenőrizni akarok', 'Megnézem az órát: tíz perc múlva lehet', 'Közben mást csinálok', 'Letelt. Eldöntöm, kell-e még'], m: 'Sokszor a végére már nem is kell. Ha mégis, az sem baj, legközelebb újra próbálod.' },
    { t: 'val', id: 'd3b', k: 'Letelt a tíz perc, és még mindig kérdezni akarsz. Mi van ilyenkor?', j: 'Várok még tízet, vagy egyszer megkérdezem', r: ['Elrontottam az egészet', 'Elkéstem vele, most gyorsan ötször megkérdezem'], m: 'Mindkettő rendben van. A várás volt a gyakorlás, és az megtörtént.' },
    { t: 'igaz', id: 'd3c', k: 'Ha erősen fáj valamim, akkor is várnom kell tíz percet.', j: false, m: 'Nem! A várás az ellenőrizgetésre való. Erős fájdalomnál, nehéz légzésnél, láznál, sérülésnél rögtön szólj.' },
    { t: 'igaz', id: 'd3e', k: 'Ha a riasztó azt mondja, muszáj még egyszer ellenőriznem, akkor tényleg muszáj.', j: false, m: 'A „muszáj” is csak egy érzés. Ha vársz vele, általában gyengül.' },
    { t: 'val', id: 'd3d', k: 'Mivel töltsd a tíz percet?', j: 'Amivel lekötöm a kezem vagy az eszem', r: ['Az óra figyelésével', 'Azzal, hogy kitalálom, mit kérdezzek'], m: 'Rajz, labda, pakolás, társas. Bármi, ami nem a riasztóról szól.' } ] },
  { id: 'd4', cim: 'A csukott doboz', f: [
    { t: 'doboz' },
    { t: 'val', id: 'd4a', k: 'Melyik válasz nem eteti a riasztót?', j: 'Lehet, hogy igen, lehet, hogy nem', r: ['Biztosan nem lesz baj, ezt megígérhetem', 'Biztosan baj lesz'], m: 'Ez a legőszintébb válasz a világon. Elég egyszer kimondani, aztán mehetsz tovább.' },
    { t: 'val', id: 'd4b', k: 'A riasztó azt kérdezi: „És ha mégis?” Mit felelsz?', j: 'Akkor majd akkor foglalkozom vele', r: ['Kitalálok rá tíz tervet', 'Gyorsan megkérdezek mindenkit'], m: 'Nem kell ma megoldanod egy olyan bajt, ami még nincs is itt.' },
    { t: 'val', id: 'd4e', k: '{nev} alvás előtt mindig háromszor fordul körbe. Ma csak kétszer sikerült, és nyugtalan. Mi segít?', j: 'Lefekszik, és hagyja, hogy elmúljon', r: ['Elölről kezdi, amíg jó nem lesz', 'Fent marad egész éjjel, és ezen gondolkodik'], m: 'Fura érzés, de magától is gyengül. Nem kell kijavítani.' },
    { t: 'igaz', id: 'd4c', k: 'A „nem tudom” ugyanolyan rendes válasz, mint a többi.', j: true, m: 'Sőt, gyakran a legigazabb.' },
    { t: 'val', id: 'd4d', k: 'Mire jó a bizonytalanság gyakorlása?', j: 'Hogy jól teljen a napom, akkor is, ha nem tudok mindent', r: ['Hogy soha többé ne érdekeljen semmi, ami körülöttem történik', 'Hogy előre tudjam a jövőt'], m: 'A bizonytalan dolgok nem tűnnek el. Csak kevesebb helyet foglalnak.' } ] },
  { id: 'd5', cim: 'Amikor másért aggódsz', f: [
    { t: 'info', c: 'Akit szeretsz', s: ['Néha nem magadat félted, hanem valaki mást: a testvéredet, anyát, apát vagy egy barátodat. Ez azért van, mert fontos neked.'], k: 'nyugi' },
    { t: 'val', id: 'd5a', k: 'A testvéred köhög. Kinek a dolga figyelni rá?', j: 'A felnőtteké', r: ['Az enyém', 'Senkié'], m: 'Te a testvére vagy, nem az orvosa. A felnőttek figyelnek rá, és ők döntenek.' },
    { t: 'szet', k: 'Testvér dolga vagy felnőtt dolga?', a: 'Testvéré', b: 'Felnőtté', e: [['Együtt játszani', 0], ['Eldönteni, kell-e orvos', 1], ['Megnevettetni', 0], ['Gyógyszert adni', 1]], m: 'A testvér dolga a jobbik fele. Azt nálad jobban senki sem tudja.' },
    { t: 'igaz', id: 'd5b', k: 'Ha sokat aggódom valakiért, azzal megvédem.', j: false, m: 'Az aggódás azt mutatja, hogy szereted. De attól, hogy aggódsz, ő nem lesz se betegebb, se egészségesebb.' },
    { t: 'val', id: 'd5d', k: 'Eszedbe jut: „Mi van, ha elkap valamit?” Melyik segít?', j: 'Ez egy gondolat. Lehet, hogy igen, lehet, hogy nem', r: ['Utánaolvasok, miket lehet elkapni', 'Óránként megkérdezem, hogy van, és megfogom a homlokát'], m: 'Elég egyszer kimondani. Ha épp vigyázni kell valamire, azt a felnőttek szólják.' },
    { t: 'val', id: 'd5e', k: 'Valaki, akit szeretsz, régen nagyon beteg volt, és ez még mindig megijeszt. Mit tehetsz?', j: 'Elmondom egy felnőttnek, hogy még bennem van', r: ['Magamban tartom, hiszen ez már nagyon régen volt', 'Megpróbálom elfelejteni'], m: 'Érthető, ha egy ilyen élmény sokáig megmarad. Jó beszélni róla, akár többször is.' } ] },
  { id: 'p4', cim: 'Próba: tíz perc várás', proba: { heti: 'tíz perc várás', k: 'Tíz perc várás', s: ['Akkor indítsd el, amikor ellenőrizni szeretnél valamit, vagy újra meg akarsz kérdezni valamit, amire már kaptál választ.', 'Ha erősen fáj valamid, nehezen kapsz levegőt, lázas vagy, vagy megsérültél, ne várj. Szólj egy felnőttnek.'], a: { k: 'Mennyire akarod most megkérdezni vagy ellenőrizni?', a: 'alig', b: 'nagyon' }, perc: 10, b: { k: 'És most mennyire akarod?', a: 'alig', b: 'nagyon' }, mod: 'csokken' } }
] },

/* ================================================================= 5 */
{ cim: 'Bátor lépések', le: 'Kis lépésekben arra, amit eddig kerültél.', jelveny: 'Bátor lépő', trukk: 'Egy kis bátor lépés', l: [
  { id: 'e1', cim: 'Amit kerülsz, megnő', f: [
    { t: 'info', c: 'A kerülőút ára', s: ['Ha kikerülsz valamit, amitől félsz, azonnal jobb lesz. Ezért olyan csábító.', 'Csakhogy a riasztó ebből azt tanulja: jó, hogy szóltam. Legközelebb hangosabb lesz.'], k: 'gondol' },
    { t: 'val', id: 'e1a', k: '{nev} fél a porszívótól, ezért mindig kimegy, amikor bekapcsolják. Mi lesz ebből?', j: 'Továbbra is félni fog tőle', r: ['Idővel magától megszereti a hangját', 'Elfelejti, hogy félt'], m: 'Sosem derül ki számára, hogy a porszívó csak hangos.' },
    { t: 'igaz', id: 'e1b', k: 'Ha elkerülök valamit, legközelebb kevésbé félek tőle.', j: false, m: 'Aznap könnyebb, de legközelebb ugyanolyan nehéz lesz, vagy nehezebb.' },
    { t: 'szet', k: 'Kerülés vagy szembenézés?', a: 'Kerülés', b: 'Szembenézés', e: [['Nem megyek el a szülinapra, mert izgulok', 0], ['Elmegyek, és közben izgulok', 1], ['Azt mondom, fáj a fejem, hogy ne kelljen felelnem', 0], ['Remegő hangon, de felelek', 1]], m: 'Szembenézni izgulva is ér. Sőt, úgy ér a legtöbbet.' },
    { t: 'val', id: 'e1d', k: 'Mikor vagy bátor?', j: 'Ha félek, és mégis megteszem', r: ['Ha soha semmitől nem félek', 'Ha senki sem látja, hogy félek'], m: 'Félelem nélkül nem is kellene hozzá bátorság.' } ] },
  { id: 'e2', cim: 'Egy fok egyszerre', f: [
    { t: 'info', c: 'Létra, nem ugrás', s: ['Nem kell rögtön a legnehezebbel kezdeni. Bontsd kis lépésekre, és mindig csak a következőt tedd meg.'], k: 'nyugi' },
    { t: 'sor', k: '{nev} és a porszívó. A legkönnyebb fokkal kezdd!', e: ['Megnézi a porszívót a szekrényben', 'Megszagolja, amikor ki van kapcsolva', 'A szomszéd szobában porszívóznak', 'Ott marad, amikor mellette porszívóznak'], m: 'Ha rögtön az utolsóval kezdenék, csak azt tanulná meg, hogy meneküljön.' },
    { t: 'val', id: 'e2b', k: 'Mekkora legyen egy fok?', j: 'Izguljak tőle, de meg tudjam csinálni', r: ['Olyan könnyű, hogy észre se vegyem', 'A lehető legnehezebb'], m: 'A 0–10-es skálán nagyjából 3 és 5 között.' },
    { t: 'igaz', id: 'e2c', k: 'Egy fokot elég egyetlenszer megcsinálni.', j: false, m: 'Többször érdemes. A riasztó ismétlésből tanulja meg, hogy itt nincs rá szükség.' },
    { t: 'val', id: 'e2d', k: 'Egy fok túl nehéznek bizonyult. Mit teszel?', j: 'Beteszek elé egy kisebbet', r: ['Feladom az egészet', 'Addig erőltetem, amíg sírok'], m: 'A létrát te építed. Bármikor kerülhet bele új fok.' } ] },
  { id: 'e3', cim: 'Jóslat és valóság', f: [
    { t: 'info', c: 'Minden lépés kísérlet', s: ['Előtte mondd meg, mennyire lesz nehéz. Utána nézd meg, mennyire volt az. A kettő különbségéből tanul a riasztó.'], k: 'gondol' },
    { t: 'josl', k: 'Mennyire lesz fura a másik kezeddel leírni a nevedet?', fel: 'Írd le a neved a másik kezeddel!', al: 'Papírra, vagy az ujjaddal az asztalra.', u: 'Milyen fura volt valójában?' },
    { t: 'val', id: 'e3a', k: '5-ösre tippeltél, de csak 3-as volt. Mit tanul ebből a riasztó?', j: 'Hogy túl nagyot tippelt', r: ['Hogy szerencséd volt', 'Semmit'], m: 'Minél többször látja ezt, annál óvatosabban tippel.' },
    { t: 'val', id: 'e3b', k: '5-ösre tippeltél, és 7-es lett. Megérte?', j: 'Igen, mert kiderült, hogy a 7-est is kibírom', r: ['Nem, ez kudarc volt', 'Nem, mert ebből látszik, hogy nekem nem megy'], m: 'Nehezebb volt, és mégis megcsináltad. Ezt jó tudni magadról.' },
    { t: 'igaz', id: 'e3c', k: 'Egy próba csak akkor sikerül, ha közben egyáltalán nem félek.', j: false, m: 'Akkor sikerül, ha megcsináltad. A félelem jöhet veled.' } ] },
  { id: 'r5', cim: 'Ismétlés', ism: ['e1a', 'e1b', 'e1d', 'e2b', 'e2c', 'e2d', 'e3a', 'e3b', 'e3c', 'd4a', 'd2d', 'd3e', 'd4e'] },
  { id: 'e4', cim: 'Maradj ott', f: [
    { t: 'info', c: 'Alkalomról alkalomra', s: ['Az első alkalom szokott a legnehezebb lenni. Ha ott maradsz, kiderül, tényleg megtörténik-e, amitől tartottál.', 'A következő általában könnyebb.'], kep: 'gorbek' },
    { t: 'val', id: 'e4a', k: 'Belevágtál egy nehéz lépésbe, és 6-os a riasztás. Mi a legjobb?', j: 'Ott maradok, és megnézem, mi lesz', r: ['Rögtön eljövök', 'Úgy teszek, mintha máshol lennék'], m: 'Így derül ki, megtörténik-e, amitől tartottál. Ha rögtön eljössz, a riasztó azt hiszi, neki volt igaza.' },
    { t: 'szet', k: 'Tényleg segít, vagy csak mankó?', a: 'Segít', b: 'Mankó', e: [['Lassan végigcsinálom', 0], ['Közben háromszor megkérdezem, nincs-e baj', 1], ['Kimondom: most félek', 0], ['Csak a szerencsekabalámmal vagyok hajlandó', 1]], m: 'Mankóval azt hiszed, csak miatta sikerült. Nélküle derül ki, hogy te csináltad.' },
    { t: 'igaz', id: 'e4c', k: 'Ha harmadszorra is félek, akkor ez nem működik.', j: false, m: 'A csökkenés nem egyenletes. Néha a harmadik nehezebb, mint a második. Az számít, merre halad összességében.' },
    { t: 'val', id: 'e4d', k: 'Hányszor érdemes gyakorolni egy fokot?', j: 'Amíg majdnem unalmas nem lesz', r: ['Egyszer', 'Pontosan százszor, se többször, se kevesebbszer'], m: 'Az unalom itt jó jel.' } ] },
  { id: 'e5', cim: 'A te létrád', f: [
    { t: 'tobb', id: 'letra', k: 'Melyik lenne neked nagyjából 3-as és 5-ös között?', e: ['Kérek valamit a boltban vagy a büfében', 'Jelentkezem, pedig nem vagyok biztos a válaszban', 'Ma máshová ülök, mint szoktam', 'Szándékosan ferdén hagyok egy rajzot', 'Megszólítok valakit, akit alig ismerek', 'Elmegyek egy programra, ami előtt izgulok', 'Elmondok valamit, amit eddig nem mertem'], m: 'Ezekből választhatsz majd a próbánál.' },
    { t: 'info', c: 'Amit ne egyedül tervezz', s: ['Ha betegségekkel, kézmosással vagy fertőzéssel kapcsolatos lépést szeretnél, azt egy szakemberrel rakd össze, például pszichológussal. Ő tudja, mekkora fokok kellenek.', 'Itt hétköznapi lépésekkel gyakorolsz. Az agyad ezekből is megtanulja: félhetek, és mégis megy.'], k: 'nyugi' },
    { t: 'val', id: 'e5a', k: 'Mit mondasz magadnak a lépés előtt?', j: 'Izgulok, és így is megcsinálom', r: ['Addig el sem kezdem, amíg izgulok', 'Úgyis rossz lesz'], m: 'Nem kell legyőzni az izgalmat, mielőtt elindulsz.' },
    { t: 'val', id: 'e5b', k: 'Mikor jár érte a pont?', j: 'Amikor megpróbáltam', r: ['Csak ha tökéletes lett', 'Csak ha nem féltem közben'], m: 'A próbálkozás az, amitől változik valami.' },
    { t: 'igaz', id: 'e5c', k: 'Egy bátor lépésnek nagynak és látványosnak kell lennie.', j: false, m: 'A legtöbb bátor lépést senki más nem veszi észre. Te tudod, és ennyi elég.' } ] },
  { id: 'p5', cim: 'Próba: három bátor lépés', proba: { heti: 'egy kis bátor lépés', k: 'Három bátor lépés', s: ['Válassz egy lépést, mondd meg előre, mennyire lesz nehéz, aztán csináld meg. Utána nézd meg: megtörtént, amitől tartottál?', 'Háromszor kell, akár három különböző napon. Lehet mindig ugyanaz is, úgy a leghasznosabb.'], lepes: 1, a: { k: 'Mit jósolsz, mennyire lesz nehéz?', a: 'könnyű', b: 'nagyon nehéz' }, b: { k: 'Mennyire volt nehéz valójában?', a: 'könnyű', b: 'nagyon nehéz' }, mod: 'josl', db: 3 } }
] },

/* ================================================================= 6 */
{ cim: 'A saját terved', le: 'Összerakod, neked mi vált be.', jelveny: 'Edző', l: [
  { id: 'f1', cim: 'Mi mire jó?', f: [
    { t: 'info', c: 'Már sok mindent tudsz', s: ['Öt trükköt tudsz: számot adsz neki, tényellenőrzés, kifelé fordított figyelem, tíz perc várás és egy kis bátor lépés.', 'Most azt gyakoroljuk, hogy melyik mikor jó.'], k: 'orul' },
    { t: 'par', k: 'Melyik helyzethez melyik trükk való?', e: [['Szól a riasztó', 'számot adok neki'], ['„Úgyis elrontom!”', 'tényellenőrzés'], ['Ötödször is kérdeznék', 'tíz perc várás'], ['Inkább el se mennék', 'egy kis bátor lépés']], m: 'Nem kell tökéletesen választani. Bármelyik jobb, mint az ellenőrizgetés.' },
    { t: 'val', id: 'f1b', k: '„Mi van, ha elkapok valamit a moziban?” Mit felelsz?', j: 'Lehet, hogy igen, lehet, hogy nem. Megyek', r: ['Rögtön hazamegyek', 'Elmegyek, de közben végig a torkomat figyelem'], m: 'Betegségnél ne kezdj nyomozni. Egyszer kimondod, és nézed a filmet.' },
    { t: 'val', id: 'f1c', k: 'Már szóltál a torkodról, mégis újra kérdeznél. Mivel kezded?', j: 'Tíz perc várással', r: ['Kereséssel a neten', 'Egy alaposabb ellenőrzéssel'], m: 'Ha közben erősebb lesz, vagy valami új jön, szólj. Az új hír nem ellenőrizgetés.' },
    { t: 'val', id: 'f1d', k: 'Nem akarsz elmenni egy szülinapra, mert izgulsz. Mivel kezded?', j: 'Egy kis lépéssel: fél órára elmegyek', r: ['Otthon maradok, amíg elmúlik', 'Addig gondolkodom, amíg biztos nem leszek'], m: 'Ha már ott vagy, sokszor kiderül, hogy maradnál is.' },
    { t: 'igaz', id: 'f1e', k: 'Minden helyzethez pontosan egy jó trükk van.', j: false, m: 'Több is működhet. A legjobb az, amelyiket tényleg előveszed.' } ] },
  { id: 'f2', cim: 'Egy nehéz reggel', f: [
    { t: 'info', c: 'Hétfő, háromnegyed hét', s: ['Fáj egy kicsit a hasad, és ma dolgozat lesz. Végigmegyünk a reggelen, és te döntesz.'], k: 'gondol' },
    { t: 'val', id: 'f2a', k: 'Mi legyen az első?', j: 'Számot adok neki: most 4-es', r: ['Rákeresek, mi bajom lehet', 'Bebújok az ágyba, és figyelem'], m: 'Egy szám, és máris kívülről nézed.' },
    { t: 'val', id: 'f2b', k: 'Szólsz egy felnőttnek. Hogyan?', j: 'Fáj a hasam, 4-es, mióta felkeltem', r: ['Ugye nem vagyok beteg? Ugye nem?', 'Szörnyű nagy baj van!'], m: 'Hol, mennyire, mióta. Ebből már tud dönteni.' },
    { t: 'val', id: 'f2c', k: 'Azt mondja, reggelizz, és meglátjátok. Útközben a riasztó újra kérdez. Mit felelsz neki?', j: 'Lehet, hogy igen, lehet, hogy nem', r: ['Minden saroknál megkérdezem, mit gondol', 'Biztosan nem, soha'], m: 'Aztán beszélgethetsz valami másról.' },
    { t: 'val', id: 'f2d', k: 'Kiosztják a dolgozatot, és a riasztás 7-esre ugrik. Mi legyen?', j: 'Elkezdem az első feladatot, közben szólhat', r: ['Megvárom, amíg nulla lesz', 'Kimegyek a mosdóba, és nem jövök vissza óra végéig'], m: 'Nem kell nyugodtnak lenned ahhoz, hogy elkezdd.' },
    { t: 'val', id: 'f2e', k: 'Délután már nem fáj. Mit viszel haza ebből a napból?', j: 'Izgultam, és mégis végigcsináltam', r: ['Legközelebb inkább otthon maradok', 'Csak szerencsém volt'], m: 'Ezt jegyezd meg, mert a riasztó nem fogja emlegetni.' } ] },
  { id: 'r6', cim: 'Nagy ismétlés', ism: ['1b', '2d', '3c', '4b', '4d', 'b1c', 'b2e', 'b4c', 'b5b', 'c2c', 'c3b', 'c4a', 'c4c', 'd2a', 'd3c', 'd4a', 'd5b', 'e1d', 'e2b', 'e4a'], db: 8 },
  { id: 'f3', cim: 'Ha tényleg beteg leszel', f: [
    { t: 'info', c: 'Előfordul', s: ['Időnként mindenki megbetegszik. Nem az aggódás miatt, és nem azért, mert elrontott valamit.', 'A nátha és a hasonlók pihenéssel többnyire elmúlnak. A komolyabb dolgokkal orvosok foglalkoznak.'], k: 'nyugi' },
    { t: 'tobb', id: 'segitett', kis: 'Többet is jelölhetsz.', k: 'Mi segít, ha valaki beteg?', e: ['Pihenés', 'Valaki, aki vigyáz rá', 'Sok alvás', 'Egy jó film', 'Orvos, ha kell'], m: 'Mindegyik. Ezt a részt a riasztó gyakran kihagyja a történetből.' },
    { t: 'val', id: 'f3a', k: 'Mi a te dolgod, ha beteg vagy?', j: 'Pihenni, és elmondani, hogy érzem magam', r: ['Kitalálni a tüneteimből, hogy mi lehet a bajom', 'Kideríteni, ki tehet róla'], m: 'A többit a felnőttek és az orvosok intézik.' },
    { t: 'igaz', id: 'f3b', k: 'Ha beteg leszek, akkor nem vigyáztam eléggé.', j: false, m: 'A legóvatosabb ember is megbetegszik néha. Ez nem a te hibád.' },
    { t: 'val', id: 'f3c', k: 'Mit ad hozzá az aggódás ahhoz, hogy egészséges maradj?', j: 'Semmit, csak elveszi a mai napot', r: ['Erősebb lesz tőle a testem', 'Távol tartja a bajt'], m: 'Az alvás, az evés és a mozgás hasznos. Az aggódás nem tesz hozzájuk semmit.' } ] },
  { id: 'f4', cim: 'Hullámzik', f: [
    { t: 'info', c: 'Lesznek nehezebb hetek', s: ['Néha hetekig csendes a riasztó, aztán megint hangos lesz. Ez nem azt jelenti, hogy elölről kell kezdened.'], k: 'nyugi' },
    { t: 'val', id: 'f4a', k: 'Két jó hét után megint erősebb a szorongás. Mit jelent?', j: 'Nehezebb nap van, előveszem a trükkjeimet', r: ['Minden hiába volt, kezdhetem az egészet elölről', 'Valami elromlott bennem'], m: 'Amit egyszer megtanultál, az megmarad. A következő leckében össze is írod, neked melyik válik be.' },
    { t: 'igaz', id: 'f4b', k: 'Ha fáradt vagy éhes vagyok, hangosabb lehet a riasztó.', j: true, m: 'Ilyenkor néha egy szendvics vagy egy korai lefekvés a legjobb trükk.' },
    { t: 'val', id: 'f4c', k: 'Mikor kérj több segítséget?', j: 'Ha napokig nem megy tőle az alvás, a suli vagy a játék', r: ['Ha egyszer is szorongok', 'Soha, mert ezt mindenkinek egyedül kell megoldania magában'], m: 'Ilyenkor szólj egy felnőttnek vagy a pszichológusodnak. Ez is bátor lépés.' },
    { t: 'tobb', id: 'ember', kis: 'Többet is jelölhetsz.', k: 'Kinek lehet szólni, ha valami nehéz?', e: ['Anya', 'Apa', 'Nagyszülő', 'Tanító', 'Pszichológus'], m: 'Bármelyiküknek. Elég egy mondat: „Most nehéz, segítesz?”' } ] },
  { id: 'f5', cim: 'Összerakod a terved', f: [
    { t: 'tobb', id: 'eszk', k: 'Neked mi vált be?', e: ['Számot adok neki', 'Tényellenőrzés', 'Egyszer szólok', 'Kifelé fordítom a figyelmem', 'Tíz perc várás', 'Egy kis bátor lépés'], m: 'Kettő-három bőven elég. Később átírhatod {nev} oldalán.' },
    { t: 'tobb', id: 'kozben', k: 'Mit csinálsz szívesen, amíg halkul?', e: ['Rajzolok', 'Játszom valakivel', 'Olvasok', 'Zenét hallgatok', 'Mozgok vagy kimegyek', 'Építek valamit', 'Állatokkal vagyok'], m: 'Jó, ha előre megvan, így nem akkor kell kitalálni.' },
    { t: 'tobb', id: 'mondat', k: 'Melyik mondatot mondanád magadnak?', e: ['Ez egy gondolat, nem tény', 'Lehet, hogy igen, lehet, hogy nem', 'Izgulok, és így is megy', 'Magától is csökken', 'Ezt most a felnőttek intézik'], m: 'Ezt a mondatot nehéz percben is könnyű lesz előhúzni.' },
    { t: 'terv' } ] },
  { id: 'p6', cim: 'Próba: taníts meg valakit!', proba: { k: 'Taníts meg valakit!', s: ['Válaszd ki az egyik trükköt, és magyarázd el valakinek a saját szavaiddal.', 'Amit el tudsz magyarázni, azt tényleg tudod.'], csip: ['Számot adok neki', 'Tényellenőrzés', 'Kifelé fordítom a figyelmem', 'Tíz perc várás', 'Egy kis bátor lépés'], v: { k: 'Kinek tanítottad meg?', e: ['Anyának', 'Apának', 'A testvéremnek', 'Egy barátomnak', 'Valaki másnak'] }, zaro: 'Mostantól te is edző vagy.' } }
] }
];
