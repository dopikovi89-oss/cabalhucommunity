CABAL HU COMMUNITY 2.2 – TELEPÍTÉS ÉS AUTOMATIKUS HÍREK
======================================================

A 2.2-es kiadás a működő 2.1.1-es alapra épül. A fiókrendszer és a felhasználói adattárolás nem lett újraírva.

FRISSÍTÉS HUHOSTINGON
1. Készíts teljes mentést a jelenlegi weboldalról, különösen a storage/ könyvtárról.
2. A ZIP tartalmát csomagold ki a weboldal dokumentumgyökerébe, a meglévő fájlok felülírásával.
3. A storage/data.php fájlt NE töröld és NE írd felül. A ZIP szándékosan nem tartalmazza ezt a felhasználói adatfájlt.
4. A storage/ könyvtár maradjon írható a PHP számára.
5. A config.php CABAL_SETUP_KEY értékét és a korábban beállított saját titkos kulcsodat ne cseréld le a frissítés miatt. Ha a tárhelyen már saját kulcs van, a feltöltésnél őrizd meg a config.php jelenlegi változatát.
6. Töröld a böngésző gyorsítótárát (mobilon is), vagy nyisd meg privát ablakban az oldalt.

2.2 ÚJ MEGJELENÉS
- Új sötétkék, ezüstös és jégkék Dashboard főoldal.
- Bal oldali gyorsmenü, központi EU Episode panel, gyorsfunkciók, aktuális eventek és népszerű tartalmak.
- Jobb oldali hírek panel három nézettel: Új hírek, Eventek, Korábbiak.
- Külön Hírek oldal kereséssel, kategóriaszűrőkkel és archívummal.
- Mobilra optimalizált elrendezés.
- A korábbi fiók-, profil-, kedvenc- és jelszókezelési kód változatlan alapokon maradt.

AUTOMATIKUS EU HÍRFIGYELÉS – FONTOS BEÁLLÍTÁS
A weboldal a helyi assets/live-news.json fájlt olvassa. A böngésző 5 percenként újraolvassa ezt a fájlt, így a már frissített hírek megjelennek a nyitva hagyott oldalon is.

A forrás ellenőrzését a GitHub Actions végzi kb. 30 percenként. Ez NEM a HuHosting tárhelyen futó automata feladat. A valódi automatikus frissítéshez:
1. A projekt teljes forrását tedd fel egy GitHub repositoryba.
2. A .github/workflows/update-playthisgame-news.yml fájl legyen a repository default branch-én.
3. A repository Settings / Actions beállításainál engedélyezd a GitHub Actions futtatást és a workflow írási jogosultságát (contents: write).
4. A Actions oldalon egyszer indítsd el kézzel a „CABAL EU news update” workflow-t (workflow_dispatch), és ellenőrizd a sikeres futást.
5. A workflow csak akkor tudja frissíteni a nyilvános weboldalt, ha a repositoryból származó friss assets/live-news.json változásai a tárhelyre is kikerülnek. Ehhez GitHub Pages/deploy folyamat vagy tárhelyre feltöltő deploy lépés szükséges. A jelen csomag automatikusan commitolja a JSON-t a GitHub repositoryba, de NEM rendelkezik HuHosting hozzáféréssel, ezért önmagában nem tud a tárhelyre feltölteni.

A GitHub ütemezés nem garantált percre pontos: a futás terhelés esetén késhet. A 30 perces beállítás célintervallum, nem valós idejű figyelés.

HÍRTARTALOM ÉS FORRÁSHŰSÉG
- A crawler a hivatalos CABAL EU híroldalról olvas: https://cabaleu.playthisgame.com/en/news/List
- Az eredeti angol cím és a hivatalos közlemény linkje megmarad.
- A régi hírek archívumban maradnak (legfeljebb 200 bejegyzés).
- A híreket a rendszer Event / Patch Notes / Hír kategóriákba sorolja cím és leírás alapján; ez egyszerű automatikus besorolás, nem hivatalos címkézés.
- Automatikus magyar fordítás nincs bekötve. A crawler nem készít ellenőrizetlen fordítást; a magyar összefoglaló külön szerkesztett mezőként adható hozzá.
- A böngésző nem scrape-eli a külső weboldalt, csak a saját JSON fájlt olvassa.

KORLÁTOK
- A 30 perces forrásellenőrzés csak a GitHub workflow beállítása és a JSON tárhelyre történő publikálása után működik teljesen automatikusan.
- A GitHub Actions ütemezett futásai késhetnek, és a forrás weboldal változásai vagy elérhetetlensége átmeneti hibát okozhatnak.
- E-mail-megerősítés, SMTP-s jelszó-visszaállítás és önkiszolgáló fióktörlés továbbra sincs bekötve.
- A CP / drop / boss számadatoknál továbbra sem találgatunk; csak ellenőrzött vagy közösségi beküldésként megjelölt adat kerülhet ki.

A csomag nem tartalmaz storage/data.php fájlt, ezért a felhasználói adatfájlt nem írja felül.
