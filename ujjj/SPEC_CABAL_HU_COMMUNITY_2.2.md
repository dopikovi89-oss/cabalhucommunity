# CABAL HU COMMUNITY 2.2 – fejlesztési specifikáció

## Cél
A 2.1.1-es működő account-alapú oldal vizuális megújítása a kiválasztott Modern Dark Blue Dashboard stílusban, valamint a hivatalos EU hírek jobb áttekinthetősége és rendszeres frissítési folyamata.

## Arculat és főoldal
- Sötétkék / grafit alap, ezüstös keretezés és jégkék fények.
- Felső márka- és navigációs sáv.
- Bal oldali gyorsmenü: Dungeon adatbázis, Class & Build, Item Guide, Kalkulátorok, Party Finder, Játékos profil, Kedvencek.
- Középső kiemelt EU Episode panel.
- Gyorsfunkciós kártyák.
- Külön Aktuális eventek panel, kizárólag az event-config.js dátumai alapján aktív ajánlatokkal.
- Népszerű tartalmak panel.
- Jobb oldali Hírek panel Új hírek / Eventek / Korábbiak nézetekkel.
- Reszponzív mobilnézet.

## Hírrendszer
- A kliens az `assets/live-news.json` fájlt tölti le, nem scrape-eli közvetlenül a külső oldalt.
- A kliens 5 percenként frissíti a helyi feedet.
- A GitHub Actions workflow `*/30 * * * *` ütemezéssel ellenőrzi a PlayThisGame hivatalos CABAL EU híroldalát.
- Új bejegyzés URL alapján deduplikálva kerül a JSON-ba.
- A korábbi hírek megmaradnak, maximum 200 bejegyzésig.
- A Hírek oldalon keresés és Összes / Legfrissebb / Eventek / Patch Notes / Korábbi hírek szűrők vannak.
- A kategóriabesorolás egyszerű kulcsszavas becslés; a forrásoldal hivatalos kategóriájának nem tekinthető.
- A cím és forráslink az eredeti angol közleményből származik. Automatikus magyar fordítás nincs bekötve.

## Automatizálási függőségek
- A GitHub Actions csak GitHub repositoryban és engedélyezett Actions mellett fut.
- A workflow a JSON fájlt a repositoryba commitolja.
- A HuHostingra történő publikáláshoz külön deploy lépés vagy kézi fájlfeltöltés szükséges. A csomag nem rendelkezik a felhasználó tárhely-hozzáférésével.
- A 30 perces schedule nem garantált percre pontos.

## Megőrzött funkciók
- Regisztráció és bejelentkezés.
- Nyilvános játékosprofil.
- Kedvencek.
- Jelszómódosítás.
- CSRF token frissítés és HTTPS proxy session kezelés a 2.1.1-ből.
- Episode, Dungeon, Class, Guide, Event és közösségi adatok.

## Biztonság és adatmegőrzés
- A ZIP nem tartalmaz `storage/data.php` fájlt.
- A `config.php` meglévő saját `CABAL_SETUP_KEY` értékét a frissítéskor meg kell őrizni.
- A felhasználónak a tárhelyen lévő `storage/data.php` fájlról mentést kell készítenie.
- Nincs hozzáférés a HuHosting adminhoz, ezért az éles telepítés és a GitHub → tárhely deploy nincs elvégezve.

## Tesztelés
- JavaScript szintaktikai ellenőrzés: `app.js`, `live-news.js`.
- Python szintaktikai ellenőrzés: `fetch_playthisgame_news.py`.
- JSON validálás: `live-news.json`.
- PHP szintaktikai ellenőrzés: `api.php`, `config.php`.
- ZIP integritásellenőrzés.
