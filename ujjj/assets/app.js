const D=window.CABAL_DATA, app=document.getElementById('app');

/* ================================================================
   CABAL HU COMMUNITY – RÉSZLETES EPISODE GUIDE TARTALOM
   A tartalom magyar, saját megfogalmazású feldolgozás az eredeti
   patch note-ok alapján. A megjelenéshez meglévő CSS komponensek
   kerülnek felhasználásra; új stíluslap nem szükséges.
   ================================================================ */
D.episodeDetails={
 "41":[
  {title:"Episode 41 – Holia Exedium",intro:"Az Episode 41 egyik legnagyobb fókusza az Upgrade rendszer egységesítése, a Force Wing Master szintjének bevezetése és a Holia Exedium dungeon. Emellett több UI-, mercenary-, térkép- és dungeonminőség-javítás érkezett.",items:[
   "Új Unified Item Upgrade felület: a fejlesztési műveletek egy közös rendszerbe kerültek, gyors eléréssel (Shift + U).",
   "Az item tooltip és az Option Scroll / fejlesztési tárgyak információs megjelenítése is átdolgozásra került.",
   "A Force Wing új Master fokozatot kapott, amelyet a közösség Wing 500 néven is ismer.",
   "Megjelent a Holia Exedium Force Wing dungeon, valamint a Force Wing fejlődéséhez kapcsolódó új Master slotok.",
   "A Force Wing dungeonhöz heti belépési korlátozás kapcsolódik, ezért a heti rutin tervezése fontos."
  ]},
  {title:"Force Wing Master és Holia Exedium",intro:"A Force Wing rendszer bővítése nem csak új szintet jelent: a Master fokozathoz kapcsolódó slotok és a Holia Exedium dungeon együtt alkotják az új fejlődési réteget.",items:[
   "A Force Wing Grade: Master a magasabb szintű Wing-fejlődés része.",
   "Új Master Slot került az Arrival Skill rendszerébe.",
   "Új Master Slot került a Force Wing Training rendszerébe.",
   "A Holia Exedium a Force Wing Master fejlődésének egyik fontos endgame tartalma.",
   "A dungeon egyik későbbi változtatása a második boss utáni Relic Box helyét is módosította.",
   "A Force Winghez kapcsolódó automatikus fejlődési funkciókat és azok működését több későbbi javítás is érintette."
  ]},
  {title:"Mercenary Renewal",intro:"A Mercenary rendszer átfogó megújítást kapott. A cél az egyszerűbb kezelés, magasabb szintek és rangok, valamint a Bonding rendszer használata.",items:[
   "Új Mercenary UI került bevezetésre.",
   "A Mercenary Level és Rank rendszer bővült.",
   "Megjelent a Mercenary Bonding, amely további karaktererősítési lehetőséget ad.",
   "Az Unstable Trust mercenary-k új statokat kaptak.",
   "A mercenaryk alap summon feltétele egységesítésre került.",
   "A summon időtartama 15 percről 10 percre változott.",
   "Bizonyos Premium szolgáltatásokkal egyszerre legfeljebb 4 mercenary summonolása engedélyezhető.",
   "Az Event Trust mercenaryk neve és megjelenése Unstable megnevezésre változott."
  ]},
  {title:"Mercenary, Orbok és heti korlátozások",intro:"Az Episode 41 több, a napi/heti rutinban is érezhető változást hozott.",items:[
   "Az Orb of Covenant és Orb of Dazzlement megvásárolható lett Deighton Grocer NPC-nél Bloody Ice-ban és Remote Shopból.",
   "Orb of Covenant: 7 000 000 Alz + 300 AP; heti legfeljebb 10 vásárlás.",
   "Orb of Dazzlement: 7 000 000 Alz + 20 DP; heti legfeljebb 10 vásárlás.",
   "Ezek az Orbok accountok között nem továbbíthatók.",
   "Új Mercenaryhez kapcsolódó Achievementek is bekerültek.",
   "A Dungeon Entry és Completion UI már részletesebben jelzi a napi teljesítést."
  ]},
  {title:"Stellar Force és Challenge Mission",intro:"A Stellar Force kezelése és a Challenge Mission jutalmazása is fejlődött.",items:[
   "A Stellar Force UI új Preset lehetőséget kapott.",
   "A Stellar Force Presethez help text került, hogy könnyebb legyen a beállítások értelmezése.",
   "A Challenge Mission jutalmak felülvizsgálata megtörtént.",
   "Bizonyos Luminous jutalmak Character Binding státuszra változtak.",
   "Az Event Pass egyes feladatai később úgy módosultak, hogy a Today's Dungeon jutalmának átvételét ellenőrizzék."
  ]},
  {title:"Eternal Chaos Arena és dungeon változások",intro:"Az Eternal Chaos Arena működése és balansza is módosult az Episode 41 során.",items:[
   "Az első wave a dungeon indulása után 15 másodperccel kezdődik.",
   "A wave-ek közötti várakozás 5 másodpercre csökkent.",
   "A szörnyek támadási sebessége / Attack Rate értékei növekedtek.",
   "A 7. wave után a szörnyek bizonyos Attack / Defense és további statjai emelkedtek.",
   "A bossok támadása több ponton csökkent.",
   "A Wave 3–5 bossok támadása további csökkentést kapott.",
   "Az ajánlott Combat Power 800 000-ről 850 000-re módosult."
  ]},
  {title:"Pet Exploration",intro:"A Pet Exploration felületének kezelhetősége is javult, később pedig az Exchange és Research lehetőségek bővültek.",items:[
   "A Pet Exploration UI-ban a material mennyiségek megjelenítése kibővült: 9 999 helyett 9 999k formátum is megjelenhet.",
   "Új Exchange kategória jelent meg a Faded Fragment of Experience felhasználására.",
   "A Pet Exploration / Research Centre UI átfedési problémáit javították.",
   "A Pet rendszerrel kapcsolatos későbbi fejlesztések az Episode 42-ben tovább folytatódtak."
  ]},
  {title:"Map és mozgás fejlesztések",intro:"Több régi pálya útvonalát módosították, hogy kevesebb felesleges kerülő és gyorsabb mozgás legyen.",items:[
   "Undead Ground: új útvonalak kerültek be, a központi részről mind a négy irány használhatóbbá vált.",
   "Lakeside: a központ és a Ruler Boss / jobb oldali terület közötti kapcsolat javult.",
   "Mutant Forest: könnyebb lett a központi terület elérése, a visszaút rövidült.",
   "Pontus Ferrum: egyszerűbb lett a középső rész megközelítése.",
   "Senillinea: a központ két oldalán lévő warp pontok mindkét nemzet számára használhatóbbá váltak."
  ]},
  {title:"UI, napi dungeon és hibajavítások",intro:"Az Episode 41 sok kisebb, de játék közben érezhető kényelmi és stabilitási javítást is tartalmazott.",items:[
   "A Character Selection képernyőn megjelenhet a karakter utolsó belépési ideje.",
   "A dungeon Entry UI minden dungeonhoz mutathatja a napi teljesítési számlálót.",
   "A Completion UI külön jelzi a napi teljesített dungeon mennyiséget.",
   "Az item sorting, equipping és dungeon reward folyamatokhoz kapcsolódó kliens-leállási hibákat javították.",
   "A Battle Mode 3 és quick slot körüli több hibát javítottak.",
   "A Mercenary UI, Pet Exploration, Platinum Buff és Mission War több megjelenítési hibáját javították.",
   "A Force Wing buffok egyszerre használható mennyiségét egy javítás 3-ra emelte."
  ]},
  {title:"EP41 – Mit érdemes belőle megjegyezni?",intro:"Ha az Episode 41 tartalmát játékosként nézed, a legfontosabb fókuszpontok a következők.",items:[
   "Force Wing fejlődés → Master / Wing 500.",
   "Holia Exedium → heti dungeon rutin.",
   "Unified Upgrade → Shift + U használata.",
   "Mercenary Bonding és új Mercenary UI → hosszabb távú karakterfejlesztés.",
   "Stellar Force Preset → különböző helyzetekre előre elkészített beállítások.",
   "Eternal Chaos Arena → magasabb ajánlott CP és gyorsabb wave-k.",
   "Pet Exploration → material, Research és Exchange rendszer folyamatos fejlesztése."
  ]}
 ],
 "42":[
  {title:"Episode 42 – Monolith Enigma",intro:"Az Episode 42 központi rendszere a Monolith Enigma: puzzle-darabokból felépített karakterfejlesztés, ahol a megfelelő elemek elhelyezésével új statokat lehet szerezni.",items:[
   "Elérés: Cabal Menu → Character Information → Monolith Enigma.",
   "A rendszer különböző alakú és grade-ű puzzle darabokból épül fel.",
   "A darabokat a puzzle boardon kell elhelyezni.",
   "A cél a rendelkezésre álló hely és a kapott statok minél hatékonyabb kombinálása.",
   "A rendszer későbbi frissítésekben további tartalmakkal és hibajavításokkal bővült.",
   "A Combine funkcióval kapcsolatos hibát egy későbbi javításban korrigálták."
  ]},
  {title:"Season Missions",intro:"A Season Mission account-alapú rendszer, amely egy meghatározott időszakon belül elvégzett feladatokért ad jutalmakat.",items:[
   "Elérés: Cabal Menu → Quest & Achievements → Season Missions.",
   "Gyors hozzáférés is megjelenhet a HP bar alatti területen.",
   "A bal oldalon a teljesítendő feladatok, a jobb oldalon a hozzájuk tartozó jutalmak jelennek meg.",
   "A Basic Rewards minden játékos számára elérhetők.",
   "Premium hozzáférés esetén Premium Rewards is rendelkezésre állhat.",
   "A szezon végén az elért jutalmak korlátozott ideig még átvehetők.",
   "25%, 50%, 75% és 100% teljesítésnél további mérföldkő-jutalmak jelennek meg.",
   "Mission War közben a Season Mission UI nem nyitható meg.",
   "A teszt szerveren látott konkrét küldetések és jutalmak változhattak a tényleges kiadáskor."
  ]},
  {title:"Merit Medal UI megújítása",intro:"A Merit Medal kezelése egy integrált UI-ba került, amelyben az Evaluation, Report és Order műveletek kezelhetők.",items:[
   "Elérés a Cabal Menu → Merit Medal menüből.",
   "Gyorsbillentyű: Alt + T.",
   "Evaluation: a rendelkezésre álló Merit Medalok kiválasztása és értékelése.",
   "A rendszer jelzi az aktuális WExp mennyiséget és az Evaluation költségét.",
   "A listában a megfelelő grade-ek szűrhetők.",
   "Grade 8 nem választható értékelésre, mivel ez a maximális grade.",
   "Az Order részben Evaluation order és cancel order kezelhető.",
   "A UI animációkat és hanghatásokat is kapott."
  ]},
  {title:"Mail Box UI",intro:"A Mail Box kezelése átdolgozásra került, külön figyelemmel az olvasatlan levelekre és az átvehető csatolmányokra.",items:[
   "A Mail Box UI új megjelenést kapott.",
   "Az unread-only szűrés logikája pontosabb lett: az olvasott, de még csatolmányt tartalmazó levelek nem tűnnek el tévesen.",
   "A jutalmak átvételének állapota egyértelműbben látható.",
   "Több olyan hibát is javítottak, amely a Mail Box megnyitásakor kliens-leállást vagy ideiglenes fagyást okozhatott.",
   "Bizonyos UI-k és quick slotok használatát korábban blokkoló hibákat is javították."
  ]},
  {title:"Pet Exploration – Research Lab",intro:"Az Episode 42 továbbfejleszti a Pet Exploration rendszert, különösen a Research Lab és az automatikus buffok oldalán.",items:[
   "A Research Lab maximális szintje emelkedett.",
   "Új Research lehetőségek kerültek a rendszerbe.",
   "A Helping Hand Buff további funkciókat kapott.",
   "Megjelent egy további Automatic Buff Potion Slot.",
   "A rendszer támogatást kapott a Fried Egg with Ketchup használatához.",
   "Új tárgyak kerültek a Pet Exploration Exchange Shopba.",
   "A Pet Exploration material-kezelése és UI-ja is több ponton javult."
  ]},
  {title:"Starting Map és NPC remaster",intro:"Az Episode 42 egyik látványos része a régebbi területek és karakterek megjelenésének frissítése.",items:[
   "A Bloody Ice, Desert Scream és Green Despair kezdőterületeinek monster megjelenése frissült.",
   "A régi megjelenést használó egyes Quest Dungeon szörnyek is változtak.",
   "Bloody Ice, Desert Scream, Green Despair, Port Lux és Fort Ruina több NPC-je új megjelenést kapott.",
   "A scenario questek fontos NPC-i is remasterelt megjelenést kaptak.",
   "Több Mercenary is az új NPC megjelenéshez igazodó külsőt kapott.",
   "A Transformation Card ikonja is az új monster designhoz igazodott."
  ]},
  {title:"Merit Medal és Mission War kapcsolódó változások",intro:"Az Episode 42 nem csak új UI-kat hozott: Mission War környezetben is történtek balansz- és használhatósági változások.",items:[
   "A Merit Medal Exchange Ticket jobb kattintással a nemzet Dispatch Officeréhez teleportálhat.",
   "No Nation karakter esetén ez a funkció nem használható.",
   "Mission Warban bizonyos UI-k, például a Season Missions, nem nyithatók meg.",
   "A Mission War objektumok védelmi értékei több ponton emelkedtek.",
   "A Force Tower – Attack vizuális effektje javult."
  ]},
  {title:"További kényelmi fejlesztések",intro:"Az Episode 42 számos kisebb változtatása a mindennapi játékot egyszerűsíti.",items:[
   "A HP / MP Potion és Vital Gear tooltipje megmutathatja a várható gyógyítás mennyiségét.",
   "A Mission War Lobbyban Return gomb segíthet visszatérni az előző mapra és channelre.",
   "A karakter korábbi helye, például Green Despair és Channel 2, visszaállítható a Return funkcióval.",
   "A Collection és Newbie Support bizonyos problémáit javították.",
   "A Yul's Exchange Ticket és Dungeon Entry Ticket kezeléséhez több hibajavítás érkezett.",
   "A küldetésekhez és Altar rendszerhez kapcsolódó több UI hibát korrigáltak."
  ]},
  {title:"EP42 – Játékosként mire figyelj?",intro:"Az Episode 42-ben a karakterfejlesztés mellett a szezonális feladatok és a Pet rendszer is fontos napi/heti rutin lehet.",items:[
   "Monolith Enigma: a puzzle boardot tudatosan építsd, ne csak véletlenszerűen helyezd el a darabokat.",
   "Season Missions: a szezon időtartama alatt érdemes a mérföldkő-jutalmakat célba venni.",
   "Merit Medal: az Evaluation / Report / Order funkciók külön szerepet kapnak.",
   "Pet Exploration: Research Lab és Exchange fejlődéshez érdemes a materialokat rendszeresen felhasználni.",
   "A kezdő mapok remastere nem csak grafikai változás: több régi NPC és monster megjelenése egységesült."
  ]}
 ],
 "43":[
  {title:"Episode 43 – Seasonal Character",intro:"Az Episode 43 egyik legfontosabb új rendszere a Seasonal Character. Egy account egy szezonban egyetlen Seasonal Character létrehozására jogosult.",items:[
   "Szezononként accountonként 1 Seasonal Character hozható létre.",
   "A karakter létrehozásakor a játékos választhat normal vagy seasonal karakter között.",
   "Ha a Seasonal Character törlésre kerül, ugyanabban a szezonban új Seasonal Character már nem hozható létre.",
   "A Seasonal Character külön jelölést kap a játékban.",
   "A 20th Anniversary szezon példája szerint a jelölés egy kis, zöld hajtást tartalmazó szárny ikon.",
   "A rendszerhez külön Seasonal Mission tartalmak kapcsolódhatnak."
  ]},
  {title:"Seasonal Character – Boost",intro:"A Seasonal Character egyik fő előnye a gyorsított fejlődés.",items:[
   "EXP +100%.",
   "Skill EXP +100%.",
   "Force Wing EXP +100%.",
   "A boost a forrás szerint 8 hétig aktív a karakter létrehozásától, illetve addig, amíg a karakter el nem éri az MLv. 1-et.",
   "A szezonhoz kapcsolódó küldetések és Cash Shop ajánlatok kiadónként változhatnak.",
   "Az NPC Yulhoz kapcsolódó szezonális exchange is publisher-függő lehet."
  ]},
  {title:"Seasonal Mission – Nevareth Adventure",intro:"A Seasonal Character saját szezonális fejlődési útvonalat kapott.",items:[
   "A Nevareth Adventure Seasonal Characterhez kötött tartalom.",
   "A küldetések és jutalmak szezononként változhatnak.",
   "A rendszer célja, hogy a szezonális karakter gyorsan végigmenjen a fejlődési mérföldköveken.",
   "A pontos feladatlista és reward pool a tényleges szerverkiadásnál eltérhet a tesztverziótól."
  ]},
  {title:"Paradox Challenge",intro:"A Paradox Challenge nem kizárólag a Seasonal Character tartalma: az Episode 43 rendszerében általános karakteres kihívásként is megjelenik.",items:[
   "A Seasonal Mission rendszer része.",
   "A feladatok teljesítésével szezonális mérföldkövek és jutalmak érhetők el.",
   "A konkrét feladatok és jutalmak a kiadáskor módosulhatnak."
  ]},
  {title:"Paradox Story – Demon King Patren",intro:"Az Episode 43 egyik legnagyobb endgame tartalma a Paradox Story: Demon King Patren Solo Raid. A dungeon több bossmechanikát, külön nehézségi szinteket és új karakterfejlesztési rendszereket kapcsol össze.",items:[
   "A tartalom neve: Paradox Story – Demon King Patren.",
   "A Solo Raid több nehézségi szinttel működik, köztük Fate, Abyss és Chaos.",
   "A dungeon során fontosak a safezone-ok és a boss patternjeinek felismerése.",
   "A későbbi balanszban Fate nehézségen csökkentették a bossok normál támadását és támadási sebességét, miközben HP-t kaptak.",
   "Abyss nehézségen a bossok HP-ja növekedett.",
   "A Distorted Silverwood 30% HP körüli invincibility mechanikáját eltávolították.",
   "A Lich Rigel és Demon King Patren több mintájának sebzését / működését módosították.",
   "A Fate Run of the End Giant Palm támadása Fate nehézségen jelentősen kisebb HP-arányos sebzést okoz, és nagyobb lett az elkerülhető terület.",
   "A Meteor sebzésének Fate és Abyss értékeit is csökkentették."
  ]},
  {title:"Patren dungeon – biztonságos zónák és minták",intro:"A dungeon teljesítésének kulcsa nem pusztán a sebzés: bizonyos szobákban a helyes safezone és pattern kezelés döntő.",items:[
   "Room 2: a Mirror támadás elkerüléséhez kijelölt safezone.",
   "Room 3: a Tentacle támadások elkerüléséhez kijelölt safezone.",
   "Room 4: a Scale támadás elkerüléséhez kijelölt safezone.",
   "Erős karaktereknél bizonyos Lich Rigel szekvenciák átugorhatók a sebzésküszöb miatt.",
   "Lich Rigel halálakor a holttest a helyén maradhat, és onnan érhető el a jutalom.",
   "Demon King Patren kritikus támadása és egyes invincibility szakaszai későbbi módosítást kaptak.",
   "A dungeon cutscene-jei és párbeszédei is javultak; Spacebar segítségével gyorsabban lehet továbbhaladni."
  ]},
  {title:"Absolute Drive",intro:"Az Absolute Drive a Transcender Attack Skills statjainak továbbfejlesztésére szolgáló új rendszer, amely a Patren Solo Raidből származó tárgyakra épül.",items:[
   "Aktiválásához a Side Story – Entangled Fate quest teljesítése szükséges.",
   "A rendszerhez Absolute Binder és Soul Shard szükséges.",
   "A Sealed Soul Shard a Paradox Story – Demon King Patren tartalmaiból szerezhető.",
   "A Sealed Soul Shard jobb kattintással azonos grade-ű Soul Sharddá alakítható.",
   "A Soul Shard saját opciót kap egy meghatározott opciókészletből.",
   "A Soul Shardot polishing után lehet felszerelni.",
   "Egy Soul Shard legfeljebb 5 alkalommal polisholható.",
   "A polishing Ground Soul anyagot fogyaszt.",
   "A Ground Soul Soul Shard extractionből szerezhető."
  ]},
  {title:"Absolute Binder és Core Break",intro:"A Core Break a Patrenhez és más megfelelő bossokhoz kapcsolódó új, erős befejező mechanika.",items:[
   "Az Absolute Binder különböző grade-ekben esik a Solo Raid nehézségétől függően.",
   "A forrás szerint az Absolute Binder 100%-os jutalomként szerezhető a megfelelő Solo Raid teljesítéséből.",
   "Három Absolute Binder slot felszerelése után használható a Core Break.",
   "A Core Break a Skill UI → Special → Absolute Binder alatt található.",
   "Csak olyan dungeon boss ellen használható, amelynek HP-ja 10% alatt van.",
   "A boss HP sávján külön piros jelzés mutatja a használható tartományt.",
   "Party-nként és bossenként egyszer használható; a korlátozás az egész partyra közös.",
   "A használat Ground Soul x1 és 10 000 SP költséggel jár.",
   "A Core Break skill szintje a felszerelt Absolute Binder legmagasabb grade-jétől függ.",
   "A későbbi Part 2 változásban a Core Break hatótávolsága 6-ról 13-ra módosult."
  ]},
  {title:"Dungeon és UI javítások",intro:"Az Episode 43 későbbi patchjei sok stabilitási és használhatósági problémát javítottak.",items:[
   "Javították az Absolute Binder hiányzó dropját a Fate Run of the End bizonyos helyzeteiben.",
   "Javították a Patren és a karakter Soul Sphere eltűnésével kapcsolatos progression hibát.",
   "Bizonyos boss pattern-ekhez magyarázó párbeszéd került Destiny nehézségen.",
   "A dungeon párbeszédek és NPC portrék megjelenítését javították.",
   "A cutscene-ek ESC-es átugrásának fade effektje javult.",
   "A játékos aktuális setje és costume-ja megjelenhet a cutscene-ekben.",
   "A Lich Rigel warp effektje és egyes HP bar hibái javultak."
  ]},
  {title:"EP43 – mire érdemes készülni?",intro:"Az Episode 43 fő fejlődési iránya a gyorsított szezonális fejlődés és a Paradox endgame.",items:[
   "Ha Seasonal Characterrel indulsz, a +100% EXP / Skill EXP / Force Wing EXP boostot érdemes maximálisan kihasználni.",
   "A szezonális küldetéseket érdemes a karakter fejlődésével párhuzamosan teljesíteni.",
   "A Paradox Storyhoz a boss pattern-ek és safezone-ok ismerete legalább olyan fontos, mint a nyers CP.",
   "Az Absolute Binder / Soul Shard rendszer hosszú távú karakterfejlesztést nyit meg.",
   "A Core Break miatt a party számára fontos a boss HP 10% alatti szakaszának összehangolt kezelése."
  ]}
 ],
 "43p2":[
  {title:"Episode 43 Part 2 – Winter Update",intro:"Az Episode 43 Part 2 a Winter Update, amely az Eternal Chaos Arena megújításától a Solo Raid Selective Attack módján át a Chaos Upgrade – Ring rendszerig több endgame fejlesztést hoz.",items:[
   "Eternal Chaos Arena Renewal.",
   "Solo Raid – Selective Attack Mode.",
   "Honor Medal – Elite Rank.",
   "AP Limit Increase.",
   "Chaos Upgrade – Ring.",
   "Costume UI fejlesztések és BM3 Costume Preset.",
   "Notification UI és Popup Message.",
   "Account-szintű Block List fejlesztés.",
   "Új Karma Rune-ok és Rune Slot Extender – Karma.",
   "Battle Mode 3 Extreme Combo.",
   "Mission War reward változások."
  ]},
  {title:"Eternal Chaos Arena Renewal",intro:"Az Eternal Chaos Arena pályája, bossai, belépési szabályai és dropjai is jelentősen módosultak.",items:[
   "A map design változott, és több monster is cserélődött.",
   "A Boss Battle 4 és Boss Battle 5 bossai megváltoztak.",
   "A napi belépési limit 15-ről 10-re módosult.",
   "A boss stage-ek bizonyos bossai Fragment of Chaos tárgyat dobhatnak.",
   "Az utolsó boss, Eternal Vutos, különleges Chaos Guardian essence jutalmak forrása.",
   "Az Eternal Vutosból Essence of Chaos Guardian (Ring) is szerezhető.",
   "A monster sight range és bizonyos attack range értékek javításokat kaptak.",
   "Tempus Suppression Attack hibásan hosszú suppression ideje korrigálva lett."
  ]},
  {title:"Solo Raid – Selective Attack",intro:"A Selective Attack lehetővé teszi, hogy a játékos ne mindig a raid elejétől induljon, hanem egy korábban már legyőzött bossig ugorjon.",items:[
   "A Solo Raid UI alján található Selective Attack gombbal aktiválható.",
   "A nyilakkal kiválasztható a korábban teljesített boss.",
   "Az Enter indítja a kiválasztott bossnál kezdődő raid szakaszt.",
   "Csak olyan bossig lehet ugrani, amelyet a játékos korábban már legyőzött és amelynek jutalmát megkapta.",
   "Demonking Patren közvetlenül nem választható skip célpontként.",
   "A Selective Attack eredménye nem frissíti a rankinget.",
   "A mód a gomb újbóli megnyomásával, a Solo Raid UI újranyitásával vagy difficulty váltással zárható."
  ]},
  {title:"Solo Raid balansz és jutalmak",intro:"A Part 2 a Solo Raid nehézségeit is finomította.",items:[
   "Abyss / Chaos bossok alap Attack értékei 20%-kal csökkentek.",
   "Archlich Rigel, Demon Lord Faitren és End of Faitren bizonyos patternjeinek sebzése csökkent.",
   "A Paradox Story: Demon King Patren korábbi hibáihoz további stabilitási és sebzésjavítások érkeztek.",
   "A Destiny nehézségen több pattern sebzését csökkentették.",
   "Bizonyos bossmechanikákhoz magyarázó dialógusok kerültek."
  ]},
  {title:"Chaos Upgrade – Ring",intro:"Új Chaos Upgrade rendszer jelent meg a gyűrűk számára. A fejlesztés a Chaos Core-ra és különleges Guardian Essence anyagokra épül.",items:[
   "A Ring Chaos Upgrade +1-től +15-ig működik.",
   "A szükséges Chaos Core mennyisége és a sikerarány grade-enként változik.",
   "A gyűrűk típustól függően eltérő statokat kaphatnak.",
   "General Ring: főként védekező statok.",
   "Unique Ring: támadó és PvP támadó statok.",
   "Event Ring: PvE védelmi és támadó statok.",
   "Új Essence of Chaos Guardian (Ring) anyag került a rendszerbe.",
   "Ez az anyag az Eternal Chaos Arena utolsó bossából és Cube of Blaze jutalomból is szerezhető.",
   "Chloe NPC-nél Chaos Safeguard (Ring) recept kérhető, 5 500 Amity és 50 000 000 Alz regisztrációs díj mellett.",
   "A recept Chaos Core x100 és Essence of Chaos Guardian (Ring) x1 anyagot igényel, 100%-os sikerrel.",
   "A Chaos Upgrade sealelhető, így a megfelelő feltételek mellett a kereskedhetőség kezelhető.",
   "Nem minden gyűrűkategória kompatibilis minden Chaos Upgrade Seal Stone-nal."
  ]},
  {title:"Costume UI és BM3 Costume Preset",intro:"A costume rendszer külön Battle Mode 3 megjelenési presetet kapott.",items:[
   "A Costume UI jobb felső részén külön kapcsolóval váltható a BM3 preset.",
   "BM3 presethez Clothing Costume, Head Costume és Force Wing Costume állítható.",
   "Use Preset bekapcsolásakor a BM3 presetben megadott costume-ok jelennek meg.",
   "Ha nincs beállított costume, az alap BM3 megjelenés marad.",
   "A BM3 preset Combined Preset rendszerhez is kapcsolható.",
   "Normal módban legfeljebb 5, BM3 módban legfeljebb 3 costume preset menthető.",
   "Új Search, Save Preset, Revert, Remove All, Hide / Show UI és Hide / Show Costumes funkciók kerültek be.",
   "Az Options → Display → General alatt a BM3 costume megjelenítésének beállítása is átalakult."
  ]},
  {title:"Block List – account szintű blokkolás",intro:"A Block rendszer character helyett account szintűvé vált.",items:[
   "Ha egy account egyik karakterét blokkolod, az adott account többi karakterére is érvényes lehet.",
   "A blokkolt account karakterei nem látják a blokkoló account chatjét a rendszer szabályai szerint.",
   "A két fél egymásnak Friend Requestet és Party Requestet sem küldhet.",
   "Ha a blokkolt karakter korábban friend listán volt, a rendszer a kapcsolatot eltávolíthatja.",
   "Karakternév- vagy accountváltozás esetén a block bejegyzés állapotát külön jelölés mutathatja."
  ]},
  {title:"Karma Rune és Rune Slot Extender",intro:"A Karma Rune rendszer új rune-típusokkal és jelentősen több slot lehetőségével bővült.",items:[
   "8 új Karma Rune típus került be.",
   "A Rune Slot Extender – Karma bővíti a használható Karma Rune slotok számát.",
   "Alap slot: 10.",
   "Maximum további slot az Extenderrel: 50.",
   "Maximális összes slot: 60.",
   "A Rune Agent Flasha NPC-nél Bloody Ice-ban vásárolható.",
   "Ára: 10 000 000 Alz + 300 Karma Rune Exchange Ticket.",
   "A tárgy Character Binding és accountok között nem továbbítható."
  ]},
  {title:"Battle Mode 3 Extreme Combo",intro:"A BM3 Extreme Combo rendszerrel előre beállított Attack A/B skillek és Synergy kombinációk ismételhetők automatikusan, megfelelő Premium jogosultság mellett.",items:[
   "A funkció csak aktív Premium előny mellett érhető el a támogatott környezetben.",
   "Támogatott tartalmak: Dungeon, Mission War, Mission Battle és World Ruler Boss.",
   "A beállítás a BM3 Combo Settings gyorsgombból vagy Skills → Special → Settings alatt nyitható meg.",
   "Attack A és B oldalról legfeljebb 4 skill választható.",
   "Synergy a megfelelő Import funkcióval állítható be.",
   "Legfeljebb 3 kombináció konfigurálható.",
   "Fatal I–III közül választható szint.",
   "Auto Repeat esetén a beállított kombinációk folyamatosan ismétlődhetnek BM3 alatt.",
   "Legfeljebb 5 combo preset menthető.",
   "A rendszer Combined / Unified Preset környezethez is kapcsolható.",
   "A combo megszakadhat például Premium lejáratakor, nem instant buff vagy mozgás skill használatakor, illetve manuális Attack A/B vagy Speciality skill aktiválásakor."
  ]},
  {title:"Mission War és egyéb gameplay változások",intro:"A Part 2 a Mission War jutalmazását és több általános gameplay elemet is módosít.",items:[
   "A Mission War rewardok War Point tartományok alapján változtak.",
   "A különböző Mission War mapok reward-logikáját egységesítették.",
   "PvP-ben az azonos crowd control hatás ismételt alkalmazása ellen ideiglenes immunitás jár.",
   "Az immunitás időtartama az adott effect időtartama + 2 másodperc.",
   "Ez az ismételt CC-immunitás nem vonatkozik PvE monster támadásokra.",
   "A Root debuffhoz új status icon került.",
   "További status ikonok és HP bar feletti megjelenítési javítások érkeztek.",
   "A Core Break skill hatótávolsága 6-ról 13-ra nőtt, és a quick slotból már nem aktiválódik automatikusan."
  ]},
  {title:"Dungeon drop és balance változások",intro:"A Part 2 több high-end dungeon jutalmazását és balanszát is frissítette.",items:[
   "Bizonyos unique accessory és accessory material drop rate-je nőtt.",
   "A Guild Dungeon résztvevőinek maximális száma 25-ről 30-ra emelkedett.",
   "Glacies Inferna monster HP-ja 5%-kal csökkent, miközben több támadó és védekező stat növekedett.",
   "A Red / Blue Sealing Stone HP-ja 100-ról 120-ra emelkedett.",
   "A boss utáni HP recovery 15%-ról 20%-ra változott.",
   "A Divine Stone Fragment egyes jutalmai növekedtek, míg bizonyos végső jutalom mennyisége csökkent.",
   "Mirage Island (Awakened) Relic Box változásokat kapott, több magasabb grade Demonite Epic lehetőséggel.",
   "Celestia / Purifier in the Woods equipment drop rate-je növekedett.",
   "Secret Base SCA-76 normál és boss monster HP értékei csökkentek, miközben Ignore Damage Reduction változások történtek.",
   "Purifier in the Woods útvonalát átdolgozták a könnyebb mozgás érdekében."
  ]},
  {title:"UI és chat rendszer",intro:"A Part 2 egyik nagy kényelmi része az általános UI, chat és értesítési rendszer átdolgozása.",items:[
   "A Chat tab-alapú elrendezést kapott.",
   "Minden tabhoz külön beállítható, milyen beszélgetéstípusokat mutasson.",
   "Elérhető típusok: Normal, Party, Guild, Trade, Channel, Whisper és Shout.",
   "A chat beállítások account-alapú mentést kaptak.",
   "A Buddy és Guild login üzenetek külön kezelhetők.",
   "Az EXP / OXP / MXP megjelenítési beállításai egységesebbé váltak.",
   "Új Popup Message jelenhet meg például Altar feltételek, DP expiration, Guild Golden Treasure Chest vagy Wing Upgrade esetén.",
   "A Ping / Latency kijelző a bal alsó sarokba került a clock mellé.",
   "A Notification Window működését és automatikus törlését több ponton javították."
  ]},
  {title:"EP43 Part 2 – mire érdemes készülni?",intro:"Ez a frissítés elsősorban a már magasabb szintű karakterek mindennapi hatékonyságát és endgame fejlődését erősíti.",items:[
   "Eternal Chaos Arena: új rutin és megváltozott napi limit.",
   "Selective Attack: gyorsabb Solo Raid farm, ha már korábban teljesítetted az adott bosst.",
   "Chaos Upgrade – Ring: új hosszú távú fejlesztési réteg.",
   "Karma Rune + Slot Extender: új stat- és buildoptimalizálási lehetőség.",
   "BM3 Extreme Combo: Premium mellett kényelmesebb és automatizáltabb skillhasználat.",
   "Costume / BM3 Preset: külön megjelenés állítható BM3-hoz.",
   "Mission War: reward rendszer és PvP crowd-control változások.",
   "High-end dungeonök: több drop és balance módosítás, ezért a farmprioritások változhatnak."
  ]}
 ]
};

const DISCORD='https://discord.gg/JQhGJzS7jh';
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
const sourceUrl=k=>typeof D.sources[k]==='string'?D.sources[k]:(D.sources[k]?.url||k);
const sourceLink=(k,label='Eredeti forrás ↗')=>`<a class="source" href="${sourceUrl(k)}" target="_blank" rel="noopener">${label}</a>`;
const discord=(label='CSATLAKOZOM A DISCORDHOZ ↗')=>`<a class="btn primary" href="${DISCORD}" target="_blank" rel="noopener">${label}</a>`;
function home(){
 const E=window.CABAL_EVENT_CONFIG||{};const today=new Date().toISOString().slice(0,10);const active=(Array.isArray(E.items)?E.items:[]).filter(x=>(!x.startDate||x.startDate<=today)&&(!x.endDate||x.endDate>=today));
 const eventsHtml=active.length?active.slice(0,3).map(x=>`<a class="dash-event" href="${esc(x.url||E.officialEventUrl||'#events')}" target="_blank" rel="noopener"><span class="dash-event-icon">✦</span><span><b>${esc(x.title)}</b><small>${esc(x.period||'Hivatalos CABAL EU event')}</small></span><i>↗</i></a>`).join(''):`<div class="dash-empty">Jelenleg nincs megerősített aktív hivatalos ajánlat. <a href="${esc(E.officialEventUrl||D.sources.official.url)}" target="_blank" rel="noopener">Hivatalos hírek ↗</a></div>`;
 const quick=[['♜','Dungeon Adatbázis','#dungeons'],['⚔','Class & Build','#classes'],['▣','Item Guide','#guides'],['▦','Kalkulátorok','#guides'],['♟','Party Finder','#community'],['◉','Játékos Profil','#login'],['★','Kedvencek','#favorites']];
 const nav=quick.map(x=>`<a class="dash-side-link" href="${x[2]}"><span>${x[0]}</span>${x[1]}</a>`).join('');
 const cards=[['▤','Dungeon Adatbázis','CP, belépés és farm','#dungeons'],['⚔','Class & Build','Karakterosztályok és buildek','#classes'],['▣','Item Guide','Tárgyak és fejlesztés','#guides'],['♟','Party Finder','Közös dungeon keresés','#community']].map(x=>`<a class="dash-shortcut" href="${x[3]}"><span>${x[0]}</span><b>${x[1]}</b><small>${x[2]}</small></a>`).join('');
 return `<div class="dashboard-shell">
 <aside class="dashboard-sidebar"><div class="dash-side-title">GYORSMENÜ</div>${nav}<a class="dash-discord" href="https://discord.gg/JQhGJzS7jh" target="_blank" rel="noopener"><strong>◈ DISCORD</strong><span>Csatlakozz a közösséghez!</span><b>Belépés ↗</b></a></aside>
 <div class="dashboard-main">
 <section class="dash-hero"><div class="dash-hero-copy"><span class="dash-status"><i></i> EU SZERVER ÁLLAPOT</span><div class="eyebrow">JELENLEG AKTÍV VERZIÓ</div><h1>EP43 <span>Part 2</span></h1><h2>Demon King Patron</h2><p>Az európai CABAL szerver aktuális, megerősített Episode-verziója.</p><div class="hero-actions"><a class="btn primary" href="#episodes">Episode részletek ↗</a><a class="btn" href="#news">Legfrissebb hírek</a></div></div><div class="dash-hero-art"><div class="dash-rune">✧</div><div class="dash-art-label">NEVARETH<br><small>AWAKENS</small></div></div></section>
 <section class="dash-shortcuts">${cards}</section>
 <section class="dash-lower-grid"><div class="dash-panel dash-events"><div class="dash-panel-head"><div><span class="eyebrow">HIVATALOS EU</span><h2>Aktuális eventek</h2></div><a href="#events">Összes event ↗</a></div>${eventsHtml}<p class="dash-footnote">Az ajánlatok dátum szerint automatikusan lejárnak. A részleteket mindig az eredeti közleményben ellenőrizd.</p></div>
 <div class="dash-panel"><div class="dash-panel-head"><div><span class="eyebrow">TUDÁSTÁR</span><h2>Népszerű tartalmak</h2></div><a href="#dungeons">Megnyitás ↗</a></div><a class="dash-popular" href="#episodes"><span>◈</span><b>Episode 41–43 Part 2</b><small>Részletes Episode útmutatók</small></a><a class="dash-popular" href="#dungeons"><span>⚔</span><b>Dungeon adatbázis</b><small>Kereshető dungeon útmutatók</small></a><a class="dash-popular" href="#classes"><span>♜</span><b>Class útmutatók</b><small>Mind a 9 karakterosztály</small></a></div></section>
 <section class="dash-community-strip"><div><span class="eyebrow">CABAL HU COMMUNITY</span><h2>Egy közösség. Egy szenvedély.</h2><p>Magyar tudástár, közösségi profilok és közös Nevareth-kalandok.</p></div><a class="btn primary" href="#register">Fiók létrehozása ↗</a></section>
 </div>
 <aside class="dashboard-news"><div class="dash-panel-head news-panel-title"><div><span class="eyebrow">PLAYTHISGAME · EU</span><h2>Legfrissebb hírek</h2></div><span class="live-indicator"><i></i> LIVE</span></div><div class="home-news-tabs"><button class="home-news-tab active" data-home-news="latest">Új hírek</button><button class="home-news-tab" data-home-news="event">Eventek</button><button class="home-news-tab" data-home-news="archive">Korábbiak</button></div><div id="homeLiveNews" class="live-news-list"><div class="dash-empty">Hírek betöltése…</div></div><a class="news-archive-link" href="#news">Összes új és korábbi hír megtekintése ↗</a><div class="news-refresh-note"><span>⟳</span> Ütemezett ellenőrzés kb. 30 percenként · oldalfrissítés 5 percenként</div></aside>
 </div>`
}
function newsCard(n){return `<article class="card news-card"><span class="tag">${esc(n.tag)}</span><div class="meta">${esc(n.date)}</div><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p>${sourceLink(n.source)}</article>`}
function news(){return `<section class="section article news-archive-page"><div class="eyebrow">CABAL EU · HÍRARCHÍVUM</div><h1>Hírek és frissítések</h1><p class="lead">A hivatalos EU hírek automatikusan érkeznek. Az új bejelentések mellett a korábbi hírek is kereshetők és visszanézhetők.</p><div class="news-source-status"><span class="live-indicator"><i></i> AUTOMATIKUS FIGYELÉS</span><span id="newsLastUpdated">Frissítési adatok betöltése…</span></div><div class="news-tabs"><button class="news-tab active" data-news-filter="all">Összes hír</button><button class="news-tab" data-news-filter="new">Legfrissebb</button><button class="news-tab" data-news-filter="event">Eventek</button><button class="news-tab" data-news-filter="patch">Patch Notes</button><button class="news-tab" data-news-filter="archive">Korábbi hírek</button></div><input id="newsSearch" class="search" placeholder="Keresés a hírek között…"><div id="newsArchiveList" class="news-archive-list"><div class="dash-empty">Hírek betöltése…</div></div><div class="news-source-disclaimer">A hírek a hivatalos CABAL EU oldalra hivatkoznak. A magyar címek és összefoglalók tájékoztató jellegűek; a teljes és végleges információ az eredeti közleményben található.</div></section>`}
function episodes(){let current=D.episodes.find(e=>e.status==='current');let released=D.episodes.filter(e=>e.status==='released');return `<section class="section episode-page"><div class="eyebrow">EUROPEAN SERVER • FRISSÍTVE: 2026.12.30.</div><h1>Episode</h1><p class="lead">A CABAL HU Community az európai szerver tényleges Episode-állapotát követi, nem a koreai szerverét.</p><div class="current-episode"><div><span class="tag">JELENLEG FUTÓ EU EPISODE</span><div class="current-number">EPISODE 43 PART 2</div><h2>${esc(current.subtitle)}</h2><p>${esc(current.summary)}</p><div class="hero-actions"><a class="btn primary" href="#episode/43p2">EP43 PART 2 RÉSZLETEK →</a>${sourceLink(current.source,'Eredeti patch notes ↗')}</div></div><div class="current-badge">EU<br><small>AKTUÁLIS</small></div></div><div class="section-head"><div><div class="eyebrow">KORÁBBI EU FRISSÍTÉSEK</div><h2>EP42 • EP43</h2><p>Az EP42, EP43 és EP43 Part 2 2026. október 15-én vált elérhetővé az EU szerveren.</p></div></div><div class="grid">${released.map(e=>`<article class="card episode-card"><div class="episode-number">${e.id}</div><span class="tag">${esc(e.label)}</span><h3>${esc(e.title)}</h3><h4>${esc(e.subtitle)}</h4><p>${esc(e.summary)}</p><a class="btn" href="#episode/${e.id}">RÉSZLETEK →</a></article>`).join('')}</div><div class="notice episode-note">ℹ️ Az EU jelenlegi Episode-verziója EP43 Part 2 – Demon King Patron. A koreai szerveren elérhető újabb Episode nem jelenti azt, hogy az EU szerver is megkapta.</div></section>`}
function episode(id){
 let e=D.episodes.find(x=>String(x.id)===String(id));
 if(!e)return episodes();
 let status=e.status==='current'?'JELENLEG AZ EU SZERVEREN':(e.status==='released'?'MÁR ELÉRHETŐ AZ EU SZERVEREN':'KÖVETKEZŐ FRISSÍTÉS');
 let sections=(D.episodeDetails&&D.episodeDetails[String(id)])||[];
 return `<section class="section article episode-detail">
   <a class="back" href="#episodes">← Episode áttekintés</a>
   <div class="episode-detail-head">
    <div><div class="eyebrow">${esc(status)}</div><h1>${esc(e.title)}</h1><h2>${esc(e.subtitle)}</h2><p class="lead">${esc(e.summary)}</p></div>
    <div class="episode-detail-number">${e.id==='43p2'?'43.2':e.id}</div>
   </div>
   <div class="card"><span class="tag">FŐBB ÚJDONSÁGOK</span><ul>${e.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${sourceLink(e.source,'Teljes eredeti patch notes ↗')}</div>
   ${sections.map(s=>`<div class="card episode-guide-card" style="margin-top:18px"><span class="tag">MAGYAR GUIDE</span><h2>${esc(s.title)}</h2><p>${esc(s.intro)}</p><ul>${s.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
   <div class="update-box"><span class="tag">CABAL HU COMMUNITY</span><h2>Részletes magyar feldolgozás</h2><p>Ez az oldal az eredeti patch note-ok alapján készült, magyar nyelvű közösségi feldolgozás. Az angol játékon belüli elnevezéseket és rendszerneveket szándékosan eredeti formában hagyjuk, hogy könnyű legyen őket a játékban megtalálni.</p><p><b>${esc(e.date)}</b></p></div>
   <div class="notice">Forrás: Mr. Wormy patch notes. A CABAL HU Community nem hivatalos CABAL oldal. A kiadói / szerveroldali változások, későbbi hotfixek és EU-specifikus eltérések miatt a végleges számértékeknél mindig az aktuális eredeti forrás az irányadó.</div>
 </section>`
}
function dungeons(){return `<section class="section"><div class="eyebrow">ADATBÁZIS</div><h1>Dungeonok & PvP tartalmak</h1><p class="lead">Keresd név, Episode vagy tartalomtípus szerint.</p><input class="search" placeholder="Keresés: Holia, Patren, Mission War..." oninput="filterDungeons(this.value)"><div id="dList" class="grid" style="margin-top:20px">${D.dungeons.map(d=>`<article class="card dungeon"><span class="tag">${esc(d[1])}</span><h3>${esc(d[0])}</h3><p>${esc(d[2])}</p><div class="meta">${esc(d[3])}</div></article>`).join('')}</div></section>`}
function filterDungeons(v){document.querySelectorAll('.dungeon').forEach(x=>x.style.display=x.innerText.toLowerCase().includes(v.toLowerCase())?'block':'none')}
function guides(){return `<section class="section"><div class="eyebrow">TUDÁSTÁR</div><h1>Magyar CABAL Guide</h1><p class="lead">Használható magyarázatok kezdőknek és veteránoknak.</p><div class="grid">${D.guides.map((g,i)=>`<article class="card"><div class="guide-icon">${['⚔️','📈','🧩','🔧','🪽','🐾','🏰','🌱','💠','🗺️'][i]}</div><span class="tag">${esc(g[2])}</span><h3>${esc(g[0])}</h3><p>${esc(g[1])}</p><a class="btn" href="#guide/${encodeURIComponent(g[0])}">GUIDE →</a></article>`).join('')}</div></section>`}
function guide(name){let g=D.guides.find(x=>x[0]===name);if(!g)return guides();let texts={'Monolith Enigma':['Puzzle-darabokból felépített karakterfejlesztés, amely a boardon elhelyezett elemekkel ad különböző statokat.','Az Episode 42 egyik fő rendszere, amelyet későbbi frissítések tovább bővítettek.'],'Mission War':['Episode 45-től a Mission War új Sinis–Dex frakciólogikára épül.','Az ALL / PvE / PvP Combat Power és a Selected Combat Power fontos támpont a hozzáférésekhez és a PvP-hez.'],'Relic & Resonance':['Az Episode 44 Relic rendszere Battle Style-hoz kötött tárgyakat és Resonance opciókat használ.','A rendszer az endgame karakterfejlesztés egyik új rétege.'],'Unified Upgrade':['Az Episode 41 egységes Upgrade felülete egy helyre szervezi a fejlesztéseket.','Gyorsbillentyű: Shift + U.'],'Force Wing':['A Force Wing fejlődés Master fokozattal és a Holia Exedium dungeonnel bővült.','A Wing fejlődéshez kapcsolódó endgame tartalom fontos része.'],'Pet Exploration':['Kutatás, Research Lab, Buff és Exchange rendszerek a Pet fejlődéséhez.','Episode 40-től és későbbi frissítésekben folyamatosan bővült.'],'Seasonal Character':['Időszakos karakter extra fejlődési lehetőségekkel és szezonküldetésekkel.','A pontos szabályok szezononként változhatnak.'],'CP növelés':['A Combat Power több rendszerből áll össze, Episode 45-ben ALL / PvE / PvP nézetekkel.','A fejlődési sorrendet a saját classodhoz és felszerelésedhez érdemes igazítani.'],'Kezdő útmutató':['Kezdőként a küldetések, Newbie Support, alap felszerelés és stabil dungeon rutin legyen a fókusz.','A későbbi fejlesztéseknél mindig nézd meg az aktuális Episode változásokat.'],'Dungeon felkészülés':['Dungeon előtt ellenőrizd a CP-t, belépési feltételeket, limitet és party szerepeket.','A friss patch note-ok alapján a dungeonök és jutalmak változhatnak.']};let t=texts[name]||[g[1],'A részletes változások az eredeti forrásban találhatók.'];let src=name==='Mission War'?'ep45':name==='Relic & Resonance'?'ep44':name==='Monolith Enigma'?'ep42':name==='Unified Upgrade'||name==='Force Wing'?'ep41':name==='Pet Exploration'?'ep40':name==='Seasonal Character'?'ep43':'ep45';return `<section class="section article"><a class="back" href="#guides">← Tudástár</a><div class="eyebrow">${esc(g[2])}</div><h1>${esc(g[0])}</h1><p class="lead">${esc(t[0])}</p><div class="card"><h2>Mit érdemes tudni?</h2><p>${esc(t[1])}</p>${sourceLink(src,'Eredeti forrás / patch notes ↗')}</div><div class="notice">${(name==='Mission War'||name==='Relic & Resonance'||name==='CP növelés')?'⚠️ Ez a guide a koreai Episode 44/45 tartalmát dolgozza fel. A Mr. Wormy szerverösszesítője szerint ezek 2026.12.04-én még nem voltak elérhetők az EU szerveren.':'Magyar közösségi magyarázat. A végleges és szerverfüggő adatoknál az eredeti forrás az irányadó.'}</div></section>`}
function classes(){return `<section class="section"><div class="eyebrow">CLASS GUIDE</div><h1>Karakterosztályok</h1><p class="lead">Gyors magyar áttekintés a CABAL classokról.</p><div class="grid">${D.classes.map(c=>`<article class="card"><span class="tag">CLASS</span><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></article>`).join('')}</div></section>`}
function events(){
 const E=window.CABAL_EVENT_CONFIG||{};
 const url=E.officialEventUrl||D.sources.official.url;
 const all=Array.isArray(E.items)?E.items:[];
 const now=new Date();
 const today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 const items=all.filter(x=>(!x.startDate||x.startDate<=today)&&(!x.endDate||x.endDate>=today));
 const active=items.length>0;
 return `<section class="section"><div class="eyebrow">COMMUNITY</div><h1>Eventek és aktuális ajánlatok</h1><p class="lead">A hivatalos CABAL EU időszakos ajánlatai és a magyar közösségi programok egy helyen.</p><div class="discord-banner"><div><span class="tag">KÖZÖSSÉGI EVENTEK</span><h2>CABAL HU Community Eventek</h2><p>Dungeon estek, party keresések, guild események és közösségi versenyek helye a Discordon.</p></div>${discord('EVENTEK A DISCORDON ↗')}</div><div class="card" style="margin-top:18px"><span class="tag">HIVATALOS CABAL EU • ${active?esc(E.date||'AKTUÁLIS'):'NINCS MEGERŐSÍTETT AKTÍV AJÁNLAT'}</span><h2>${esc(active?(E.title||'Aktuális hivatalos CABAL EU event'):'Jelenleg nincs megerősített aktív ajánlat')}</h2><p>${esc(active?(E.description||'Az aktuális hivatalos ajánlatok a CABAL EU oldalon találhatók.'):'A korábbi ajánlatok lejártak. Az új közleményeket a hivatalos CABAL EU híroldalon ellenőrizheted.')}</p><a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">HIVATALOS CABAL EU HÍREK ↗</a></div>${active?`<div class="section-head"><div><div class="eyebrow">AKTUÁLIS IDŐSZAKOS AJÁNLATOK</div><h2>${esc(E.date||'')}</h2></div></div><div class="grid">${items.map(x=>`<article class="card"><span class="tag">HIVATALOS EU</span><h3>${esc(x.title)}</h3><div class="meta">${esc(x.period||'')}</div><p>${esc(x.description)}</p><a class="source" href="${esc(x.url)}" target="_blank" rel="noopener">Részletek a hivatalos oldalon ↗</a></article>`).join('')}</div>`:''}<div class="card" style="margin-top:18px"><span class="tag">SZERKESZTHETŐ BEÁLLÍTÁS</span><h2>Új event periódus?</h2><p>Az <code>assets/event-config.js</code> fájlban tudod módosítani a címet, dátumot, leírást és az ajánlatok listáját. A kezdő- és záródátum alapján a lejárt ajánlatok automatikusan eltűnnek.</p></div></section>`
}
function sources(){return `<section class="section article"><div class="eyebrow">FORRÁSOK</div><h1>Episode források</h1><p class="lead">Az Episode oldal az EU szerver aktuális állapotát követi. A magyar összefoglalók mellett az eredeti patch note-ok is elérhetők.</p><div class="source-list"><a href="${D.sources.official.url}" target="_blank" rel="noopener"><b>Hivatalos CABAL Online Europe</b><br><span class="meta">CABAL EU ↗</span></a><a href="${D.sources.wormy.url}" target="_blank" rel="noopener"><b>Mr. Wormy</b><br><span class="meta">Részletes CABAL patch notes ↗</span></a><a href="${sourceUrl('ep46')}" target="_blank" rel="noopener"><b>Korea – Episode 46: Forgotten Terrarium</b><br><span class="meta">Nem EU verzió • patch notes ↗</span></a>${D.episodes.map(e=>`<a href="${sourceUrl(e.source)}" target="_blank" rel="noopener"><b>${esc(e.title)} – eredeti patch notes</b><br><span class="meta">Megnyitás ↗</span></a>`).join('')}</div></section>`}
function discordPage(){return `<section class="section article"><div class="eyebrow">COMMUNITY</div><h1>CSATLAKOZZ A DISCORDHOZ</h1><p class="lead">A CABAL HU Community közösség fő találkozóhelye. Party, guild, dungeon, tier, event és segítség egy helyen.</p><div class="discord-big"><div class="discord-icon">◈</div><h2>CABAL HU Community</h2><p>Csatlakozz a magyar játékosokhoz.</p>${discord('BELÉPEK A DISCORDRA ↗')}<div class="invite">discord.gg/JQhGJzS7jh</div></div></section>`}
function homeEnglish(){return home().replaceAll('GYORSMENÜ','QUICK MENU').replaceAll('Dungeon Adatbázis','Dungeon Database').replaceAll('Class & Build','Class & Build').replaceAll('Item Guide','Item Guide').replaceAll('Kalkulátorok','Calculators').replaceAll('Party Finder','Party Finder').replaceAll('Játékos Profil','Player Profile').replaceAll('Kedvencek','Favorites').replaceAll('Csatlakozz a közösséghez!','Join the community!').replaceAll('Belépés ↗','Join ↗').replaceAll('EU SZERVER ÁLLAPOT','EU SERVER STATUS').replaceAll('JELENLEG AKTÍV VERZIÓ','CURRENT LIVE VERSION').replaceAll('Az európai CABAL szerver aktuális, megerősített Episode-verziója.','The currently confirmed Episode version on the European CABAL server.').replaceAll('Episode részletek ↗','Episode details ↗').replaceAll('Legfrissebb hírek','Latest news').replaceAll('Aktuális eventek','Current events').replaceAll('Összes event ↗','All events ↗').replaceAll('Jelenleg nincs megerősített aktív hivatalos ajánlat.','No confirmed active official offers at this time.').replaceAll('Hivatalos hírek ↗','Official news ↗').replaceAll('Az ajánlatok dátum szerint automatikusan lejárnak. A részleteket mindig az eredeti közleményben ellenőrizd.','Offers expire automatically based on their dates. Always verify details in the original announcement.').replaceAll('TUDÁSTÁR','KNOWLEDGE BASE').replaceAll('Népszerű tartalmak','Popular content').replaceAll('Megnyitás ↗','Explore ↗').replaceAll('Részletes Episode útmutatók','Detailed Episode guides').replaceAll('Kereshető dungeon útmutatók','Searchable dungeon guides').replaceAll('Mind a 9 karakterosztály','All 9 character classes').replaceAll('Egy közösség. Egy szenvedély.','One community. One passion.').replaceAll('Magyar tudástár, közösségi profilok és közös Nevareth-kalandok.','Community knowledge, player profiles and Nevareth adventures.').replaceAll('Fiók létrehozása ↗','Create account ↗').replaceAll('Összes új és korábbi hír megtekintése ↗','View all latest and archived news ↗').replaceAll('Ütemezett ellenőrzés kb. 30 percenként · oldalfrissítés 5 percenként','Automatic source check every 30 minutes · page refresh every 5 minutes')}
function privacyPage(){return `<section class="section article"><a class="back" href="#home">← Vissza</a><div class="eyebrow">PRIVACY / ADATVÉDELEM</div><h1>Adatkezelési tájékoztató</h1><div class="notice">Ez a kezdeti verzió technikai tájékoztató. A nyilvános regisztráció élesítése előtt a közösség üzemeltetőjének ki kell egészítenie az adatkezelő pontos adataival, jogalapokkal, megőrzési időkkel és kapcsolatfelvételi címmel.</div><h2>Magyar</h2><p>A fiók létrehozásakor a rendszer felhasználónevet, e-mail-címet, jelszóhash-t, regisztrációs időpontot és a felhasználó által megadott CABAL-profiladatokat tárol. A jelszó nem kerül nyílt szövegként tárolásra. A felhasználó a profiloldalon módosíthatja a nyilvános profilmezőit.</p><p>Az oldal működéséhez munkamenet-sütit használ. A pontos adatkezelési feltételeket az üzemeltetőnek a szolgáltatás élesítése előtt kell jóváhagynia és közzétennie.</p><h2>English</h2><p>When an account is created, the service stores a username, email address, password hash, registration timestamp and CABAL profile details supplied by the user. Passwords are never stored in plain text. A session cookie is used to keep users signed in.</p><p>This is an initial technical notice, not a complete legal privacy policy. The site operator must add the controller's details, legal bases, retention periods and contact address before public launch.</p></section>`}

function render(){let h=decodeURIComponent(location.hash.slice(1)||'home'),p=h.split('/');let o=p[0]==='home'?(window.CabalI18n?.lang==='en'?homeEnglish():home()):p[0]==='news'?news():p[0]==='episodes'?episodes():p[0]==='episode'?episode(p.slice(1).join('/')):p[0]==='dungeons'?dungeons():p[0]==='guides'?guides():p[0]==='guide'?guide(p.slice(1).join('/')):p[0]==='classes'?classes():p[0]==='events'?events():p[0]==='sources'?sources():p[0]==='discord'?discordPage():p[0]==='community'?communityPage():p[0]==='privacy'?privacyPage():(window.CabalAccount&&window.CabalAccount.page(p[0]))||home();if(window.CabalI18n?.lang==='en'&&['news','episodes','episode','dungeons','guides','guide','classes','events','sources'].includes(p[0]))o='<div class="section lang-pending"><div class="notice">This legacy guide section is currently available in Hungarian. English translations are being prepared. Original in-game terms remain unchanged.</div></div>'+o;app.innerHTML=o;if(window.CabalAccount)window.CabalAccount.bind();if(window.CabalI18n)window.CabalI18n.apply();window.scrollTo(0,0);document.querySelector('.topbar')?.classList.remove('nav-open')}
window.filterDungeons=filterDungeons;window.addEventListener('hashchange',render);document.getElementById('menuBtn').onclick=()=>document.querySelector('.topbar').classList.toggle('nav-open');render();
