// A kereső szócikkei. A tartalmi oldalak önálló HTML-fájlok.
const wikiIndex = [
  {
    "title": "Jumanji",
    "cat": "Filmek",
    "era": "1995",
    "href": "cikkek/jumanji-1995.html",
    "text": "Az első mozifilm, amelyben egy természetfeletti társasjáték dzsungelbeli veszélyeket szabadít a való világra. 1995 Joe Johnston Robin Williams, Bonnie Hunt, Kirsten Dunst, Bradley Pierce"
  },
  {
    "title": "Zathura – Az űrfogócska",
    "cat": "Filmek",
    "era": "2005",
    "href": "cikkek/zathura.html",
    "text": "Különálló testvérfilm, amely az azonos szerző másik könyvén alapul. Nem a Jumanji-film cselekményének közvetlen folytatása. 2005 Jon Favreau Josh Hutcherson, Jonah Bobo, Kristen Stewart, Dax Shepard"
  },
  {
    "title": "Jumanji – Vár a dzsungel",
    "cat": "Filmek",
    "era": "2017",
    "href": "cikkek/var-a-dzsungel.html",
    "text": "A játék videojátékká válik. Négy középiskolás a saját személyiségéhez képest egészen eltérő avatár testében találja magát. 2017 Jake Kasdan Dwayne Johnson, Jack Black, Kevin Hart, Karen Gillan"
  },
  {
    "title": "Jumanji – A következő szint",
    "cat": "Filmek",
    "era": "2019",
    "href": "cikkek/kovetkezo-szint.html",
    "text": "A négy barát ismét belép a játékba, ezúttal Spencer megmentésére. A meghibásodott konzol új szabályokat és avatárokat hoz. 2019 Jake Kasdan Dwayne Johnson, Kevin Hart, Jack Black, Karen Gillan, Awkwafina"
  },
  {
    "title": "Jumanji: Open World",
    "cat": "Filmek",
    "era": "2026",
    "href": "cikkek/open-world.html",
    "text": "A Sony hivatalos leírása szerint a játék átlépi a konzol határait, és a való világba szabadítja a Jumanji káoszát. 2026 Jake Kasdan Dwayne Johnson, Jack Black, Kevin Hart, Karen Gillan és a visszatérő fiatal szereplők"
  },
  {
    "title": "Alan Parrish",
    "cat": "Szereplők",
    "era": "1995",
    "href": "cikkek/alan.html",
    "text": "A klasszikus film főhőse, aki gyerekként a Jumanji fogságába esik. Robin Williams; fiatalon Adam Hann-Byrd Játékos 1995"
  },
  {
    "title": "Sarah Whittle",
    "cat": "Szereplők",
    "era": "1995",
    "href": "cikkek/sarah.html",
    "text": "Alan gyerekkori barátja, az eredeti parti másik résztvevője. Bonnie Hunt; fiatalon Laura Bell Bundy Játékos 1995"
  },
  {
    "title": "Judy Shepherd",
    "cat": "Szereplők",
    "era": "1995",
    "href": "cikkek/judy.html",
    "text": "Peter idősebb nővére, a játék két új felfedezőjének egyike. Kirsten Dunst Játékos 1995"
  },
  {
    "title": "Peter Shepherd",
    "cat": "Szereplők",
    "era": "1995",
    "href": "cikkek/peter.html",
    "text": "Judy öccse, aki a játék hatására különös átalakulást is megtapasztal. Bradley Pierce Játékos 1995"
  },
  {
    "title": "Van Pelt (1995)",
    "cat": "Szereplők",
    "era": "1995",
    "href": "cikkek/van-pelt-1995.html",
    "text": "A társasjátékból előkerülő megszállott vadász. Jonathan Hyde Ellenfél 1995"
  },
  {
    "title": "Carl Bentley",
    "cat": "Szereplők",
    "era": "1995",
    "href": "cikkek/carl.html",
    "text": "Alan apjának egykori alkalmazottja, később rendőr. David Alan Grier Mellékszereplő 1995"
  },
  {
    "title": "Nora Shepherd",
    "cat": "Szereplők",
    "era": "1995",
    "href": "cikkek/nora.html",
    "text": "Judy és Peter nagynénje, aki befogadja őket. Bebe Neuwirth Mellékszereplő 1995"
  },
  {
    "title": "Sam Parrish",
    "cat": "Szereplők",
    "era": "1995",
    "href": "cikkek/sam.html",
    "text": "Alan édesapja, a cipőgyár vezetője. Jonathan Hyde Mellékszereplő 1995"
  },
  {
    "title": "Spencer Gilpin",
    "cat": "Szereplők",
    "era": "2017",
    "href": "cikkek/spencer.html",
    "text": "Bizonytalan, videojátékokat kedvelő diák. Alex Wolff Játékos 2017"
  },
  {
    "title": "Anthony „Fridge” Johnson",
    "cat": "Szereplők",
    "era": "2017",
    "href": "cikkek/fridge.html",
    "text": "Sportos középiskolás, Spencer egykori barátja. Ser’Darius Blain Játékos 2017"
  },
  {
    "title": "Bethany Walker",
    "cat": "Szereplők",
    "era": "2017",
    "href": "cikkek/bethany.html",
    "text": "Népszerű, közösségi médiához kötődő diák. Madison Iseman Játékos 2017"
  },
  {
    "title": "Martha Kaply",
    "cat": "Szereplők",
    "era": "2017",
    "href": "cikkek/martha.html",
    "text": "Visszahúzódó, szorgalmas lány, aki Ruby Roundhouse avatárját választja. Morgan Turner Játékos 2017"
  },
  {
    "title": "Alex Vreeke",
    "cat": "Szereplők",
    "era": "2017",
    "href": "cikkek/alex.html",
    "text": "A videojáték első ismert foglya; avatárja Seaplane. Mason Guccione; felnőttként Colin Hanks Játékos 2017"
  },
  {
    "title": "Eddie Gilpin",
    "cat": "Szereplők",
    "era": "2019",
    "href": "cikkek/eddie.html",
    "text": "Spencer nagyapja; Milo egykori üzlettársa. Danny DeVito Játékos 2019"
  },
  {
    "title": "Milo Walker",
    "cat": "Szereplők",
    "era": "2019",
    "href": "cikkek/milo.html",
    "text": "Eddie régi barátja és üzlettársa. Danny Glover Játékos 2019"
  },
  {
    "title": "Dr. Smolder Bravestone",
    "cat": "Avatárok",
    "era": "2017",
    "href": "cikkek/bravestone.html",
    "text": "Régész és kalandor, a játék egyik legerősebb fizikai avatárja. Dwayne Johnson Spencer, Eddie Erő, hegymászás, gyorsaság, bumeráng, intenzív tekintet 2017-ben nincs felsorolt gyengeség; 2019-ben Switchblade"
  },
  {
    "title": "Ruby Roundhouse",
    "cat": "Avatárok",
    "era": "2017",
    "href": "cikkek/ruby.html",
    "text": "Harcművész avatár, aki különösen jó közelharcban. Karen Gillan Martha, Fridge (rövid ideig) Karate, tai chi, aikidó, táncharc Méreg"
  },
  {
    "title": "Franklin „Mouse” Finbar",
    "cat": "Avatárok",
    "era": "2017",
    "href": "cikkek/finbar.html",
    "text": "Zoológus és Bravestone felszerelésének hordozója. Kevin Hart Fridge, Milo Zoológia, fegyverhordozás Torta, gyorsaság, erő"
  },
  {
    "title": "Sheldon „Shelly” Oberon professzor",
    "cat": "Avatárok",
    "era": "2017",
    "href": "cikkek/oberon.html",
    "text": "A csapat térképésze, akinek a tudása a tájékozódás kulcsa. Jack Black Bethany, Fridge, Martha (rövid ideig) Térképészet, régészet, paleontológia; 2019-ben geometria Kitartás; 2019-ben hő, nap és homok"
  },
  {
    "title": "Jefferson „Seaplane” McDonough",
    "cat": "Avatárok",
    "era": "2017",
    "href": "cikkek/seaplane.html",
    "text": "Pilóta avatár, aki a csapat közlekedését segíti. Nick Jonas Alex Pilótatudás, járművezetés, margarita készítése Szúnyogok"
  },
  {
    "title": "Ming Fleetfoot",
    "cat": "Avatárok",
    "era": "2019",
    "href": "cikkek/ming.html",
    "text": "Új, ügyességre és lopakodásra specializált avatár. Awkwafina Spencer, Eddie Lopakodás, zsebtolvajlás, zárnyitás Pollen"
  },
  {
    "title": "Cyclone",
    "cat": "Avatárok",
    "era": "2019",
    "href": "cikkek/cyclone.html",
    "text": "Fekete lóként megjelenő új, nem emberi avatár. Fekete ló (állati avatár) Bethany, Milo Repülés (később feltáruló képesség) Nem részletezett"
  },
  {
    "title": "Nigel Billingsley",
    "cat": "Szereplők",
    "era": "2017",
    "href": "cikkek/nigel.html",
    "text": "A játék küldetésadója és útmutatója. Rhys Darby NPC 2017"
  },
  {
    "title": "Russell Van Pelt",
    "cat": "Szereplők",
    "era": "2017",
    "href": "cikkek/van-pelt-2017.html",
    "text": "A videojáték antagonista felfedezője; nem azonos bizonyítottan az 1995-ös vadásszal. Bobby Cannavale Ellenfél / NPC 2017"
  },
  {
    "title": "Jurgen, a kegyetlen",
    "cat": "Szereplők",
    "era": "2019",
    "href": "cikkek/jurgen.html",
    "text": "A következő szint fő ellenfele, a sólyomkőnek elrablója. Rory McCann Ellenfél / NPC 2019"
  },
  {
    "title": "Danny",
    "cat": "Szereplők",
    "era": "2005",
    "href": "cikkek/danny.html",
    "text": "Walter fiatalabb öccse, aki megtalálja a Zathurát. Jonah Bobo Játékos 2005"
  },
  {
    "title": "Walter",
    "cat": "Szereplők",
    "era": "2005",
    "href": "cikkek/walter.html",
    "text": "Danny bátyja, aki a Zathura során szembesül saját döntéseinek következményeivel. Josh Hutcherson Játékos 2005"
  },
  {
    "title": "Lisa",
    "cat": "Szereplők",
    "era": "2005",
    "href": "cikkek/lisa.html",
    "text": "Danny és Walter idősebb nővére. Kristen Stewart Mellékszereplő 2005"
  },
  {
    "title": "Az űrhajós",
    "cat": "Szereplők",
    "era": "2005",
    "href": "cikkek/urhajos.html",
    "text": "A Zathurában felbukkanó tapasztalt túlélő. Dax Shepard Segítő 2005"
  },
  {
    "title": "A Jumanji társasjáték",
    "cat": "Tárgyak",
    "era": "1995",
    "href": "cikkek/tarsasjatek.html",
    "text": "A fából készült játék a dobások eredményét természetfeletti eseménnyé változtatja. Mágikus társasjáték Jumanji (1995) Ismeretlen"
  },
  {
    "title": "A Jumanji videojáték",
    "cat": "Tárgyak",
    "era": "2017",
    "href": "cikkek/videojatek.html",
    "text": "A társasjáték modern alakja beszippantja a játékosokat az általuk választott karakterek testébe. Mágikus videojáték Avatárhelyek szerint 3 avatáronként"
  },
  {
    "title": "A Jaguár szeme",
    "cat": "Tárgyak",
    "era": "2017",
    "href": "cikkek/jaguar-szeme.html",
    "text": "A 2017-es játék központi küldetéstárgya. Drágakő Visszahelyezés a jaguárszoborba"
  },
  {
    "title": "A sólyomkő (Falcon Jewel)",
    "cat": "Tárgyak",
    "era": "2019",
    "href": "cikkek/solyom-szive.html",
    "text": "A következő szintben a csapatnak ezt a drágakövet kell visszaszereznie. Küldetéstárgy Jurgen (a küldetés alatt)"
  },
  {
    "title": "A Zathura társasjáték",
    "cat": "Tárgyak",
    "era": "2005",
    "href": "cikkek/zathura-jatek.html",
    "text": "A mechanikus játék a házat a világűrbe repíti. Mechanikus űrjáték A Zathura elérése"
  },
  {
    "title": "Parrish-ház",
    "cat": "Helyszínek",
    "era": "1995",
    "href": "cikkek/parrish-haz.html",
    "text": "A klasszikus történet központi épülete, ahol a játékot folytatják. Brantford Parrish, később Shepherd család"
  },
  {
    "title": "Jumanji dzsungele",
    "cat": "Helyszínek",
    "era": "1995–2017",
    "href": "cikkek/dzsungel.html",
    "text": "A játék belső világa, amelyben Alan, majd a modern filmek játékosai rekednek. Természetfeletti játékvilág Állatok, NPC-k, játékosok"
  },
  {
    "title": "Sivatagi szint",
    "cat": "Helyszínek",
    "era": "2019",
    "href": "cikkek/sivatag.html",
    "text": "A 2019-es film új, száraz és nyílt játékszintje. Játékszint Struccok, hőség"
  },
  {
    "title": "Függőhidak",
    "cat": "Helyszínek",
    "era": "2019",
    "href": "cikkek/hidak.html",
    "text": "A több, egymáshoz képest elmozduló kötélhídból álló akadálypálya. Játékszint Mandrillok és szakadék"
  },
  {
    "title": "Havas hegyek és erőd",
    "cat": "Helyszínek",
    "era": "2019",
    "href": "cikkek/havas-hegyek.html",
    "text": "A következő szint végső küldetésének havas, hegyvidéki környezete. Játékszint Jurgen"
  },
  {
    "title": "Jumanji állatai és veszélyei",
    "cat": "Világ",
    "era": "1995–2019",
    "href": "cikkek/allatok.html",
    "text": "A játék állatai a természetfeletti fenyegetések közé tartoznak. Megidézett és játékbeli lények Oroszlán, majmok, orrszarvú, víziló, strucc, mandrill"
  },
  {
    "title": "Zorgonok",
    "cat": "Világ",
    "era": "2005",
    "href": "cikkek/zorgonok.html",
    "text": "Hüllőszerű űrlények a Zathurában. Földönkívüli lények Zathura"
  },
  {
    "title": "A Jumanji idővonala",
    "cat": "Világ",
    "era": "1869–2026",
    "href": "cikkek/idovonal.html",
    "text": "A filmek eseményei és az alternatív idővonalak összefüggései. Kronológia A cselekmény ideje eltér a bemutató idejétől"
  },
  {
    "title": "Könyvek és animációs sorozat",
    "cat": "Világ",
    "era": "1981–1999",
    "href": "cikkek/konyv-es-sorozat.html",
    "text": "A mozifilmeket megelőző képeskönyv és a filmek mellett létrejött animációs feldolgozás. Chris Van Allsburg 1981 1996–1999"
  },
  {
    "title": "Carol Parrish",
    "cat": "Szereplők",
    "era": "1995",
    "href": "cikkek/carol.html",
    "text": "Alan édesanyja, a Parrish család tagja. Patricia Clarkson Mellékszereplő 1995"
  },
  {
    "title": "Brantford",
    "cat": "Helyszínek",
    "era": "1995–2019",
    "href": "cikkek/brantford.html",
    "text": "A filmek való világbeli központi városa New Hampshire-ben. Fiktív város Való világ"
  },
  {
    "title": "A mágikus víz",
    "cat": "Világ",
    "era": "2019",
    "href": "cikkek/magikus-viz.html",
    "text": "A következő szint új mechanikája, amely lehetővé teszi, hogy a játékosok avatárt cseréljenek. Játékmechanika Avatárváltás"
  },
  {
    "title": "Életek és karakterlapok",
    "cat": "Világ",
    "era": "2017–2019",
    "href": "cikkek/eletek.html",
    "text": "A videojátékban a játékosok életeit és képességeit látható játékmechanikák jelzik. 3 Tetoválásszerű vonalak az alkaron"
  },
  {
    "title": "Janice Gilpin",
    "cat": "Szereplők",
    "era": "2019",
    "href": "cikkek/janice.html",
    "text": "Spencer édesanyja, Eddie lánya. Marin Hinkle Mellékszereplő 2019"
  },
  {
    "title": "Switchblade",
    "cat": "Szereplők",
    "era": "2019",
    "href": "cikkek/switchblade.html",
    "text": "Bűnöző a játék világában, Bravestone új gyengeségéhez kapcsolódik. Massi Furlan Ellenfél / NPC 2019"
  },
  {
    "title": "Cavendish",
    "cat": "Szereplők",
    "era": "2019",
    "href": "cikkek/cavendish.html",
    "text": "Jurgen szolgálója az erődben. John Ross Bowie NPC 2019"
  },
  {
    "title": "A bazár",
    "cat": "Helyszínek",
    "era": "2017–2019",
    "href": "cikkek/bazaar.html",
    "text": "A Jumanji világának nyüzsgő települése, ahol a játékosok új nyomokat és akadályokat találnak. Játékszint Kereskedőhely és átjáró"
  },
  {
    "title": "Filmes érdekességek",
    "cat": "Világ",
    "era": "1981–2026",
    "href": "cikkek/erdekessegek.html",
    "text": "A franchise különböző korszakait összekötő filmes apróságok. Kulisszák és kapcsolódások"
  },
  {
    "title": "Filmek",
    "cat": "Kategória",
    "era": "",
    "href": "filmek.html",
    "text": ""
  },
  {
    "title": "Szereplők",
    "cat": "Kategória",
    "era": "",
    "href": "szereplok.html",
    "text": ""
  },
  {
    "title": "Avatárok",
    "cat": "Kategória",
    "era": "",
    "href": "avatarok.html",
    "text": ""
  },
  {
    "title": "Helyszínek",
    "cat": "Kategória",
    "era": "",
    "href": "helyszinek.html",
    "text": ""
  },
  {
    "title": "Tárgyak",
    "cat": "Kategória",
    "era": "",
    "href": "targyak.html",
    "text": ""
  },
  {
    "title": "Világ",
    "cat": "Kategória",
    "era": "",
    "href": "vilag.html",
    "text": ""
  },
  {
    "title": "Vélemények",
    "cat": "Oldal",
    "era": "",
    "href": "velemenyek.html",
    "text": "értékelések filmkritika"
  }
];
