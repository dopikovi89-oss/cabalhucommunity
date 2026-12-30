# CABAL HU COMMUNITY 2.1 – részletes fejlesztési specifikáció

Verzió: 2.0 · Dátum: 2026. december 30. · Alap: a meglévő CABAL HU Community EU 2026.12.30 ZIP

## 1. Végleges termékirány

A CABAL HU Community egy független, magyar közösségi portál CABAL Online játékosoknak. A termék három pillére:

1. **Wiki / Tudástár:** Episode-ok, dungeonök, classok, guide-ok és később item/build adatbázis.
2. **EU Tracker:** hivatalos EU hírek, eventek, frissítések, forráslinkek és az EU/KR tartalom világos szétválasztása.
3. **Community:** játékosfiókok, játékosprofilok, később partykereső, kedvencek, beküldések és moderáció.

A publikus tudástár és hírek regisztráció nélkül olvashatók. Fiók a közösségi funkciókhoz szükséges.

## 2. Vizuális és UX irány

- Classic CABAL Online hangulat, modern információs elrendezéssel.
- Sötét grafit / éjfekete alap, acélkék felületek, ezüst részletek, visszafogott arany kiemelések.
- A játék eredeti vizuális világát idéző ikonok, helyszínek és karakterképek; a szöveges információk maradnak jól olvashatók.
- Reszponzív desktop, tablet és mobil elrendezés.
- Rövid navigáció, kereshető adatbázisok, egységes kártyák és forráslinkek.
- A főoldal vegyes: karakteres CABAL hero + aktuális EU állapot + hírek + gyors tudástár-hozzáférés + közösségi belépési pont.

## 3. Navigáció és oldalak

- Főoldal
- Hírek
- Episode
- Dungeonok
- Tudástár / Guide-ok
- Classok
- Eventek
- Community
- Discord
- Fiók / Profil
- HU / EN nyelvváltó
- Adatvédelem

A meglévő `#hash` alapú SPA útvonalak és tartalmi oldalak megmaradnak.

## 4. Fiók és jogosultságok – 2.0 kiadás

### Regisztráció / belépés
- Felhasználónév: 3–24 karakter, angol betű, szám, aláhúzás.
- E-mail-cím: kötelező és egyedi.
- Jelszó: legalább 10 karakter; PHP `password_hash()` / `password_verify()` tárolás.
- Jelszó kétszeri megadása a böngészőoldali űrlapon.
- Bejelentkezés felhasználónévvel vagy e-mail-címmel.
- Kijelentkezés, PHP session, session ID regenerálás.
- CSRF token minden POST művelethez.
- Regisztrációs és bejelentkezési kísérletek IP-hash alapú korlátozása.
- Adatkezelési tájékoztató elfogadásának rögzítése.

### Játékosprofil
- CABAL karakter neve.
- Class.
- Szerver: Mercury / Jupiter / Other.
- Combat Power (CP).
- Rövid bemutatkozás.
- Regisztráció dátuma és szerepkör megjelenítése.

### Szerepkörök
- `member`: alap felhasználó.
- `moderator`: későbbi közösségi moderációs jogosultság.
- `admin`: felhasználói szerepkörök kezelése.
- Az első admin egyszer használható, titkos setup kulccsal hozható létre a `#admin-setup` oldalon. A beállítás után az endpoint lezár.

### Jelenlegi fiókrendszer korlátai
- SMTP beállítás nélkül nincs e-mail-megerősítés és e-mailes jelszó-visszaállítás.
- Önkiszolgáló fióktörlés és jelszómódosítás a következő fiókfejlesztési kör része.
- A regisztráció éles, nyilvános megnyitása előtt a jogi adatkezelési tájékoztatót az üzemeltető adataival véglegesíteni kell.

## 5. Többnyelvűség

- HU / EN nyelvváltó, a választás böngészőben megmarad.
- A főoldal, navigáció, Community, fiókfelület és adatvédelmi oldal rendelkezik angol szöveggel.
- A korábban elkészült hosszú Episode, Dungeon és Guide cikkek első 2.0 kiadásban magyar nyelvűek; angol nézetben egyértelmű tájékoztató jelzi a fordítás készülő státuszát.
- A következő tartalmi fázis feladata az EP41, EP42, EP43, EP43 Part 2, Dungeon és Class cikkek teljes angol fordítása.
- In-game elnevezések, itemek, skillek, mapok, dungeonök és rendszerek nevei mindkét nyelven eredeti angol formában maradnak.

## 6. Tartalmi modulok

### Episode Wiki
- EP41 – Holia Exedium.
- EP42 – Monolith Enigma és Season Missions.
- EP43 – Seasonal Character és Paradox Story.
- EP43 Part 2 – Demon King Patron.
- Az EU és Korea verziói külön státuszt kapnak; koreai patch note nem jelenhet meg EU élő tartalomként.

### Dungeon adatbázis – jelenlegi alap és következő bővítés
- Jelenlegi lista és keresés név / Episode / típus szerint.
- Következő bővítés: belépési feltétel, ajánlott CP, boss-sorrend, drop, térkép/route, Solo és Party taktika.

### Class és Build
- Mind a kilenc class alapbemutatása.
- Következő bővítés: PvE/PvP build, skill rotation, statelosztás, equipment, rune és Force Wing ajánlások.

### EU hírek és eventek
- Hivatalos CABAL EU hírek és eredeti forráslinkek.
- Event kezdő- és záródátum szerinti szűrése.
- Lejárt ajánlat nem jelenhet meg aktívként.
- A GitHub Actions crawler csak GitHub repository és engedélyezett Actions mellett fut; a HuHosting önmagában nem futtatja a workflow-t.

## 7. Technikai architektúra

- Frontend: meglévő HTML / CSS / JavaScript SPA; a jelenlegi adat- és guide-fájlok megőrzése.
- Backend: PHP 8.2+ API.
- Adattárolás: egyszerű, fájlzárolással védett JSON-adat PHP-fájlba csomagolva (`storage/data.php`); nincs feltételezett MySQL-adatbázis.
- Konfiguráció: `config.php`; az első admin setup kulcsát titokban kell tartani.
- Védelmi rétegek: PHP session cookie, HTTPS Secure flag, HttpOnly, SameSite Strict, CSRF, password hashing, rate limit, storage közvetlen HTTP tiltása.
- A `storage/` könyvtárnak írhatónak kell lennie a PHP folyamat számára.
- A tárhelyen a weboldal runtime PHP legyen; a statikus HTML mód önmagában nem futtatja a fiók API-t.

## 8. Adatvédelem és üzemeltetési felelősség

A rendszer felhasználónevet, e-mail-címet, jelszóhash-t, regisztrációs időpontot, a checkbox elfogadásának időpontját, session adatokat és a felhasználó által megadott játékosprofil-mezőket tárol. A bejelentkezési próbálkozáskor IP-cím helyett annak hash-e kerül a limitáláshoz használt kulcsba.

A jelenlegi adatvédelmi oldal technikai vázlat, nem teljes jogi dokumentum. Nyilvános regisztráció előtt az üzemeltetőnek meg kell adnia az adatkezelő nevét / elérhetőségét, a célokat és jogalapokat, megőrzési időket, érintetti jogokat és panaszkezelési információkat. Rendszeres saját biztonsági mentés szükséges a `storage/data.php` fájlról.

## 9. Élesítési és elfogadási feltételek

- A régi oldalról készüljön letölthető teljes mentés.
- Az új ZIP teljes tartalma a weboldal dokumentumgyökerébe kerüljön.
- PHP 8.2 vagy újabb runtime legyen kiválasztva.
- A `storage/` könyvtár írható legyen.
- A főoldal, hírek, Episode, Dungeon, Guide, Class, Event, Community és Discord oldalak betöltődjenek.
- HU/EN váltás működjön; az angolul még nem elérhető cikkek legyenek egyértelműen megjelölve.
- Regisztráció, bejelentkezés, profil mentése, kijelentkezés és admin setup tesztelve legyen.
- A `storage/data.php` közvetlen HTTP-kérése 404-et adjon.
- A jelszó ne jelenjen meg a tárolt adatban olvasható formában.
- Az admin setup csak egyszer legyen használható.

## 10. Következő fejlesztési fázisok

1. E-mail-megerősítés, SMTP, jelszó-visszaállítás, jelszómódosítás és fióktörlés.
2. Teljes angol Episode / Dungeon / Class fordítás.
3. Kedvencek teljes kezelőfelülete és nyilvános játékosprofil-oldalak.
4. Partykereső dungeon, CP, class és szerver szerint.
5. Admin tartalomkezelő, beküldések és moderáció.
6. Részletes Dungeon CP / boss / drop adatbázis.
7. Build kalkulátorok és item összehasonlítás.


## 11. 2.1 – Community & Wiki Update
- A Dungeon adatbázis név, régió (EU/KR) és típus szerint szűrhető.
- A Dungeon és Class adatlapok HU/EN tartalmi fordítást kaptak; az in-game nevek eredeti angol formában maradnak.
- A CP, entry és drop mezők csak ellenőrzött adatokkal tölthetők fel; nem igazolt értékek helyett figyelmeztetés jelenik meg.
- Regisztrált felhasználók Dungeon és Class guide-okat menthetnek kedvencek közé.
- Kedvencek oldal, nyilvános játékosprofil és bejelentkezett felhasználó által kezdeményezett jelszómódosítás.
- A nyilvános profil nem adja vissza az e-mail-címet, jelszóhash-t vagy a privát fiókadatokat.
- A setup kulcs nincs többé beégetett használható értékkel a kiadásban; az üzemeltetőnek saját legalább 32 karakteres titkot kell beállítania.

## 12. 2.1 elfogadási tesztek
- HU és EN nyelven a Class és Dungeon listák és adatlapok is olvashatóak.
- Dungeon szűrő kombinálja a keresést, régiót és tartalomtípust.
- Vendég nem tud kedvencet menteni; belépett tag tud menteni és eltávolítani.
- A kedvencek frissülnek a fiókban és új munkamenetben is.
- A nyilvános profil csak a nyilvános mezőket jeleníti meg.
- A jelszómódosítás csak a jelenlegi jelszó ellenőrzése után történik.
- A setup kulcs mintaértéke nem enged admin setupot.
