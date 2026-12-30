CABAL HU COMMUNITY 2.1.1 – TELEPÍTÉS
=================================

A ZIP a meglévő oldal frissített alapjára épül, az eredeti Episode/hír/adat fájlokat megtartja.

1) HuHosting panelen nyisd meg a cabalhucommunity weboldal szolgáltatást.
2) A weboldal futtatókörnyezete PHP 8.2 vagy újabb legyen (a HuHosting több PHP-verziót kínál).
3) Készíts biztonsági másolatot a jelenlegi weboldalról és töltsd le a jelenlegi storage/adatfájlokat, ha vannak.
4) A ZIP teljes tartalmát csomagold ki a weboldal dokumentumgyökerébe. Ne töltsd fel a ZIP-et önmagában.
5) Engedélyezd a fájlok felülírását. Ellenőrizd, hogy az index.html, api.php, config.php, assets/ és storage/ a gyökérben legyen.
6) A storage könyvtárnak írhatónak kell lennie a PHP számára. A webes közvetlen hozzáférést .htaccess tiltja. A csomag nem tartalmaz storage/data.php felhasználói adatfájlt, így meglévő telepítésnél a regisztrált fiókok adattárolója nem kerül felülírásra.
7) Nyisd meg az oldalt, regisztrálj egy saját felhasználót (felhasználónév, e-mail, legalább 10 karakteres jelszó), és fogadd el az adatkezelési tájékoztatót.
8) Az első admin létrehozásához nyisd meg: https://cabalhucommunity.huhosting.hu/#admin-setup
9) A config.php fájlban a CABAL_SETUP_KEY értékét cseréld le saját, legalább 32 karakteres véletlen titokra. Ezt a saját kulcsot add meg az admin setup űrlapon a regisztrált felhasználóneveddel. A mintaérték nem használható; a setup egyszer használható.
10) Bejelentkezés után a profil a Fiókom menüpontból szerkeszthető.

BIZTONSÁG
- A config.php és storage/ közvetlen HTTP-hozzáférése tiltott.
- A jelszavak hash formában tárolódnak, nem olvasható szövegként.
- A tárhely HTTPS-ét hagyd bekapcsolva.
- A storage/data.php fájlról rendszeresen készíts saját mentést.
- A setup kulcsot a config.php fájlban saját, legalább 32 karakteres véletlen értékre kell cserélni; a csomag nem tartalmaz használható alapértelmezett kulcsot. Ne oszd meg senkivel; az első admin beállítása után az endpoint lezár.

KORLÁTOK / KÉSŐBBI TEENDŐK
- E-mail-megerősítés és jelszó-visszaállítás SMTP nélkül nincs bekapcsolva.
- Az új navigáció és account felület magyar/angol. A 2.1-ben a Dungeon és Class adatlapok magyarul és angolul is elérhetők. Az Episode és általános Guide cikkek teljes angol fordítása további tartalmi fázisban készül.
- A 2.1-ben már elérhető a kedvencek kezelése, a nyilvános játékosprofil és a jelszómódosítás. A partykereső és admin cikkkezelő későbbi fejlesztési kör része.
- Az adatkezelési tájékoztatót az üzemeltetőnek élesítés előtt jogilag és tartalmilag véglegesítenie kell.

A teljes fejlesztési specifikáció: SPEC_CABAL_HU_COMMUNITY_2.1.md

FONTOS: a jelenlegi kiadásban a regisztráció, profil, kedvencek és jelszómódosítás működik, de e-mail-megerősítés, jelszó-visszaállítás és önkiszolgáló fióktörlés még nincs. Az adatkezelési oldal technikai vázlat; éles nyilvános regisztráció előtt az üzemeltető adataival és jogi feltételeivel véglegesíteni kell.

2.1.1 KÉRÉSVÉDELMI JAVÍTÁS
- A regisztráció és más POST műveletek előtt a böngésző frissíti a CSRF tokent.
- Javítottuk a HTTPS reverse proxy felismerését és a session cookie SameSite beállítását.

2.1 BIZTONSÁGI KIEGÉSZÍTÉS
A config.php fájlban keresd meg a SET_A_PRIVATE_RANDOM_KEY_IN_CONFIG szöveget, és cseréld le saját, legalább 32 karakteres véletlen kulcsra. Például: define('CABAL_SETUP_KEY', 'SAJAT_VELETLEN_TITKOS_KULCS'); A példa szöveget ne használd szó szerint. A mintaérték mellett az admin setup szándékosan le van tiltva.
