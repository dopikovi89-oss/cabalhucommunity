CABAL HU COMMUNITY – EU AKTUÁLIS VERZIÓ
Frissítve: 2026.12.30.

JÁTÉKVERZIÓ / EPISODE
- Európa (PlayThisGame): Episode 43 Part 2 – Demon King Patron.
- A Mr. Wormy szerverösszesítője 2026.12.04-i frissítéssel is EP43P2-t jelez Európára.
- Korea: Episode 46 – Forgotten Terrarium. Ez nem az EU aktuális verziója.
- Az EP44 és EP45 tartalmakat a weboldal KR / NEM EU jelöléssel mutatja, nem EU élő tartalomként.
- Az EP42, EP43 és EP43 Part 2 2026.10.15-én vált elérhetővé az EU szerveren (az EU Update Review alapján).

AKTUÁLIS HIVATALOS EU HÍREK – 2026.12.30.
A PlayThisGame 2026.12.21-i közleményei alapján az alábbi téli ajánlatok 2026.12.24–30. között futnak; december 30. az utolsó nap:
- Winter’s Eve Spirit Box – 3,263 eCoins; 5 db 15,497 eCoins.
- Christmas Regalia Box – 3,263 eCoins; 5 db 15,497 eCoins.
- Yulefrost Weapon Shop – 6,750 Cash eCoins.
- Noel Rabbit Pet Box – 2,800 eCoins; 5 db 13,300 eCoins.
Az események pontos feltételei a hivatalos közleményekben vannak. A weboldal event-oldala a dátumablak után automatikusan elrejti a lejárt ajánlatokat.

MIT SZERKESZTHETSZ?
1. assets/data.js – Episode-ok, hírek, dungeon lista, class lista, guide lista, források.
2. assets/event-config.js – hivatalos időszakos ajánlatok; startDate / endDate alapján az oldal automatikusan szűri a lejárt ajánlatokat.
3. assets/live-news.json – a hivatalos hírek helyi listája.

AUTOMATIKUS HÍRFRISSÍTÉS
- A crawler a https://cabaleu.playthisgame.com/en/news/List oldalt olvassa.
- Az /en/news/Content/ és /en/all/Content/ típusú hivatalos hírlinkeket is kezeli. A már letöltött híreket megtartja archívumban (legfeljebb 200 bejegyzés).
- A GitHub Actions workflow ütemezetten, kb. 30 percenként ellenőrzi a hivatalos oldalt, és változás esetén frissíti az assets/live-news.json fájlt. A GitHub ütemezés nem garantált percre pontos futás; terhelés esetén késhet.
- FONTOS: a GitHub Actions csak akkor működik automatikusan, ha a teljes projekt GitHub repositoryban van, és az Actions engedélyezett.
- A HuHosting önmagában nem futtatja a GitHub workflow-t. Ha kizárólag HuHostingra töltesz fel, az ottani JSON csak újabb feltöltéssel frissül.

HUHOSTING TELEPÍTÉS
- A ZIP teljes tartalmát töltsd fel a weboldal gyökerébe.
- Az index.html-t és az assets mappát is frissítsd.
- A scripts és .github mappák a GitHub-alapú automatikus hírfeldolgozáshoz szükségesek; a statikus oldal működéséhez nem kell őket a webtárhelyre futtatni.
- A cache-busting a JavaScript fájloknál továbbra is aktív.

FORRÁSOK
Hivatalos CABAL EU hírek:
https://cabaleu.playthisgame.com/en/news/List

EP43 Part 2 EU patch review:
https://cabaleu.playthisgame.com/en/all/Content/7805?pageNum=1

EU Episode állapot:
https://mrwormy.com/2018/08/31/faq-cabal-servers-vs-episodes/

EP44 (Korea / nem EU):
https://mrwormy.com/2026/04/16/cabal-eternal-episode-44-full-patch-notes/

EP45 (Korea / nem EU):
https://mrwormy.com/2026/07/30/cabal-eternal-episode-45-full-patch-notes/

EP46 (Korea / nem EU):
https://mrwormy.com/2026/12/04/cabal-eternal-episode-46-full-patch-notes/

CABAL HU Community nem hivatalos közösségi oldal.

2.2 MEGJELENÍTÉS ÉS FRISSÍTÉS
- A főoldal jobb oldali Hírek paneljén külön váltható az Új hírek, Eventek és Korábbiak nézet.
- A Hírek oldalon kereshető archívum, kategóriaszűrők és frissítési idő látható.
- A megnyitott böngészőoldal 5 percenként újraolvassa a helyi JSON-t; a szerveroldali GitHub Actions feladat kb. 30 percenként ellenőrzi a forrást.
- A crawler az eredeti angol címet megtartja, és csak a rövid listaleírást használja; automatikus magyar fordítás nincs bekötve. A magyar összefoglalót külön szerkesztett mezőként lehet hozzáadni, nem készítünk ellenőrizetlen gépi fordítást.
- Az automatikus forrásfigyelés csak akkor működik, ha a teljes projekt GitHub repositoryba kerül, a workflow a default branch-en van, és a GitHub Actions engedélyezett. A ZIP HuHostingra feltöltése önmagában nem aktiválja a GitHub ütemezést.
