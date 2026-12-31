# Jumanji Wiki – V3
## Indítás
1. Csomagold ki a ZIP-et.
2. Nyisd meg az `index.html` fájlt a böngészőben.
3. Ha a véleménymentést megbízhatóan szeretnéd használni, nyisd meg a mappát VS Code-ban, a Live Server bővítménnyel, vagy Python használatával:
   ```
   python -m http.server 8000
   ```
   A terminálban a Jumanji mappában futtasd, majd nyisd meg a http://localhost:8000 címet.
   Szerverre semmilyen vélemény nem kerül; a mentést a böngésző végzi.

## Fájlok
- `index.html`: a korábbi 3D főoldal és az enciklopédia nyitólapja.
- `filmek.html`, `szereplok.html`, `avatarok.html`, `helyszinek.html`, `targyak.html`, `vilag.html`: kategóriaoldalak.
- `cikkek/`: külön, szerkeszthető HTML-adatlapok és történetek.
- `velemenyek.html`: szerkesztői vélemények, saját értékelési űrlap.
- `forrasok.html`: kép- és tartalmi források.
- `style.css`: az egész weboldal megjelenése és mobilnézete.
- `script.js`: menü, az egész wikire kiterjedő kereső, szűrés és saját vélemények mentése.
- `wiki-index.js`: kereshető szócikkek listája, külső JS.
- `model-viewer.js`: a V2 3D modell megjelenítése, forgatás, fény és mélység.
- `assets/`: helyi filmképek, favicon, dzsungelkép, 3D modell és a geometria.
- `tools/build_board.py`: a korábbi 3D modell Blenderben történő előállításának forrása.

## Hogyan működik?
A HTML adja a dokumentum tartalmát és szerkezetét; a CSS a kinézetet, a JavaScript pedig az interaktivitást. A HTML csak külső linkkel hivatkozik a CSS-re és külső script src használatával a JavaScriptre. Nincs inline stílus, eseménykezelő vagy beágyazott JS.
A szócikkek tartalma JavaScript nélkül is olvasható.

### Új szócikk létrehozása
Másolj egy meglévő fájlt a `cikkek` mappából, nevezd át, változtasd meg címét és tartalmát. A kategória HTML-fájljában adj hozzá egy entry-card cikket, amely az új fájlra mutat. Végül a `wiki-index.js` tömbbe fűzz egy új objektumot a címével, kategóriájával, évével, hivatkozásával és rövid szövegével.

### Gyakorlat
1. A style.css fájlban keresd a --green változót. Módosítsd, majd frissítsd az oldalt.
2. Nyisd meg a cikkek/alan.html fájlt. Írj hozzá egy új bekezdést.
3. A script.js normal függvénye alakítja kisbetűssé és ékezetmentessé a keresőszót. Próbáld ki az „Alan” és „PARRISH” keresést.
4. A filterCatalog egy tömb minden kártyáját ellenőrzi. Próbáld meg a saját feltételét módosítani.
5. A véleményeknél az adatok JSON formában kerülnek a localStorage-ba. A böngészőben a fejlesztői eszközök Application / Storage részén ellenőrizheted.

## Fontos
Ez egy nem hivatalos, statikus, oktatási rajongói projekt, nem a teljes Fandom-adatbázis másolata. A helyi vélemények nem nyilvános közösségi kommentek. Az Open World szócikke csak az ellenőrzött hivatalos alaphelyzetet és szereplőlistát tartalmazza; a teljes film cselekményét nem állítja ismerni. A képek forrásai a szócikkekben és a forrásoldalon találhatók, a jogok a megfelelő jogosultaké. A V2-videó kvízt bemutató szakasza a V3-ban már nem aktuális.
