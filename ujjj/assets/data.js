/* ================================================================
   CABAL HU COMMUNITY – SZERKESZTHETŐ ADATOK
   ---------------------------------------------------------------
   EZT A FÁJLT SZERKESZD, HA TARTALMAT AKARSZ MÓDOSÍTANI!

   • Episode leírások: keresd az episodes:[ ... ] részt
   • Hírek: keresd a news:[ ... ] részt
   • Dungeonok: keresd a dungeons:[ ... ] részt
   • Guide-ok: keresd a guides:[ ... ] részt
   • Forráslinkek: keresd a sources:{ ... } részt
   • Discord meghívó: az index.html-ben és az app.js-ben található.

   FONTOS: az index.html automatikusan cache-bustolja a JS fájlokat,
   ezért a data.js módosítása feltöltés után frissülni fog.
   ================================================================ */

window.CABAL_DATA={
 sources:{
  official:{name:'CABAL Online Europe – hivatalos oldal',url:'https://cabaleu.playthisgame.com/'},
  wormy:{name:'Mr. Wormy – Ultimate Source of Cabal Universe',url:'https://mrwormy.com/'},
  ep40:'https://mrwormy.com/2024/12/20/cabal-eternal-episode-40-full-patch-notes/',
  ep41:'https://mrwormy.com/2025/04/05/cabal-eternal-episode-41-full-patch-notes/',
  ep42:'https://mrwormy.com/2025/07/30/cabal-eternal-episode-42-full-patch-notes/',
  ep43:'https://mrwormy.com/2025/11/01/cabal-eternal-episode-43-full-patch-notes/',
  ep43p2:'https://mrwormy.com/2025/12/12/cabal-eternal-episode-43-part-2-full-patch-notes/',
  ep44:'https://mrwormy.com/2026/04/16/cabal-eternal-episode-44-full-patch-notes/',
  ep45:'https://mrwormy.com/2026/07/30/cabal-eternal-episode-45-full-patch-notes/',
  ep46:'https://mrwormy.com/2026/12/04/cabal-eternal-episode-46-full-patch-notes/', 
  ep42sep:'https://mrwormy.com/2025/09/12/cabal-eternal-episode-42-sep-03rd-sep-10th-2025-patch-notes/',
  euUpdateReview:'https://cabaleu.playthisgame.com/en/all/Content/7805?pageNum=1',
  euDec15:'https://cabaleu.playthisgame.com/en/news/List',
  euDec21:'https://cabaleu.playthisgame.com/en/news/List'
 },
 episodes:[
  {id:41,title:'Episode 41',subtitle:'Holia Exedium',status:'released',label:'KORÁBBI EU FRISSÍTÉS',date:'2025. április – korábbi EU frissítés',source:'ep41',summary:'Az Episode 41 a korábbi EU frissítések közé tartozik. Főbb tartalmai a Holia Exedium, Force Wing Master és az egységes Upgrade rendszer.',items:['Unified Item Upgrade UI – Shift+U','Force Wing Master / Wing 500','Holia Exedium dungeon','Force Wing heti dungeon limit','Mercenary Renewal és bonding','Stellar Force Preset','Challenge Mission jutalmak','Térképek és warp pontok fejlesztése']},
  {id:42,title:'Episode 42',subtitle:'Monolith Enigma és Season Missions',status:'released',label:'ELÉRHETŐ AZ EU-BAN',date:'2026. október 15. óta elérhető',source:'ep42',summary:'Az Episode 42 egyik legfontosabb újdonsága a Monolith Enigma, amely puzzle-alapú karakterfejlesztést hoz. Emellett Season Missions, Merit Medal és Pet Exploration fejlesztések érkeznek.',items:['Monolith Enigma – puzzle alapú karakterfejlesztés','Season Missions és mérföldkő-jutalmak','Merit Medal UI és Evaluation / Report / Convert','Pet Exploration fejlesztések','Mail Box UI átdolgozás','Kezdőterületek és NPC-k látványának frissítése']},
  {id:43,title:'Episode 43',subtitle:'Seasonal Character és Paradox Story',status:'released',label:'ELÉRHETŐ AZ EU-BAN',date:'2026. október 15. óta elérhető',source:'ep43',summary:'Az Episode 43 új Seasonal Character rendszert, Nevareth Adventure és Paradox Challenge tartalmakat, valamint a Paradox Story – Demon King Patren Solo Raid rendszert hozza.',items:['Seasonal Character és időszakos EXP bónuszok','Nevareth Adventure','Paradox Challenge','Paradox Story – Demon King Patren Solo Raid','Absolute Binder és Core Break mechanika','Seasonal Mission és további gameplay változások']},
  {id:'43p2',title:'Episode 43 Part 2',subtitle:'Demon King Patron',status:'current',label:'JELENLEG FUTÓ EU EPISODE',date:'2026. október 15. óta elérhető',source:'ep43p2',summary:'Az Episode 43 Part 2 az európai szerver jelenlegi Episode-verziója. Az új tartalmak között az Eternal Chaos Arena megújítása, Selective Attack, Honor Medal Elite és több karakterfejlesztési rendszer is szerepel.',items:['Eternal Chaos Arena Renewal','Solo Raid – Selective Attack Mode','Honor Medal – Elite Rank','AP Limit Increase','Chaos Upgrade – Ring','Costume UI / BM3 Costume Preset','Battle Mode 3 Extreme Combo','New Karma Rune / Rune Slot Extender','Notification UI és Popup Message változások']}
 ],
 news:[
  {date:'2026.12.21',title:'Téli ünnepi ajánlatok – Winter’s Eve, Regalia, Yulefrost és Noel Rabbit',text:'A négy hivatalos téli ajánlat 2026. december 24–30. között érhető el. December 30. az utolsó nap; a pontos részleteket az egyes hivatalos közlemények tartalmazzák.',source:'euDec21',tag:'HIVATALOS EU • 2026.12.30-IG'},
  {date:'2026.10.14',title:'Update Review – Demon King Patron',text:'A hivatalos EU összefoglaló részletezi a Monolith Enigma, Season Mission, Mission War, Solo Raid, Eternal Chaos Arena Renewal, Honor Medal Elite, Chaos Upgrade – Ring, Karma Runes és BM3 fejlesztéseket.',source:'euUpdateReview',tag:'EP43 PART 2 – EU UPDATE'},
  {date:'2026.10.15',title:'Episode 42 + Episode 43 + Episode 43 Part 2',text:'A három nagy frissítés 2026. október 15-én vált elérhetővé az EU szerveren. A jelenlegi EU Episode EP43 Part 2 – Demon King Patron.',source:'ep43p2',tag:'EU EPISODE ÁLLAPOT'}
 ],

 dungeons:[
  ['Tower of the Dead B4F','Episode 39','Végjáték dungeon','EP39 tartalom'],['Holia Exedium','Episode 41','Force Wing dungeon','Master / Wing 500'],['Eternal Chaos Arena','Episode 43 Part 2','Arena / wave dungeon','Megújított játékmenet'],['Paradox Story – Demon King Patren','Episode 43','Solo Raid','Core Break mechanika'],['Abandoned City (Part 2)','KR EP44 • NEM EU','Endgame dungeon','Koreai Episode 44 tartalom – EU-ban nem megerősített'],['Ingens Proelium','KR EP45 • NEM EU','Mission War battlefield','Koreai Episode 45 tartalom – EU-ban nem megerősített'],['Tierra Gloriosa','KR EP45 • NEM EU','Mission War','Koreai Episode 45 tartalom – EU-ban nem megerősített'],['Memoria Chrysos','KR EP45 • NEM EU','Mission War','Koreai Episode 45 tartalom – EU-ban nem megerősített'],['Forgotten Temple B3F','Episode 41+','High-end dungeon','PvE csapdák / balansz'],['Glacies Inferna','Episode 41+','Dungeon','Frissített dungeon boxok'],['Chaos Arena Lv. 1–7','Episode 41+','Arena','Frissített boxok']
 ],
 classes:[['Warrior','Nagy fizikai sebzés, erős közelharc és tankosabb játékstílus.'],['Blader','Gyors közelharci DPS, kritikus sebzés és mobilitás.'],['Force Archer','Távolsági sebzés, stabil PvE és hasznos támogatás.'],['Force Shielder','Védelemre és erős Battle Mode képességekre építő class.'],['Force Blader','Debuffok, kontroll és kiegyensúlyozott PvE/PvP játék.'],['Wizard','Erős mágikus AoE sebzés és gyors dungeon clear.'],['Gladiator','Közelharci sebzés és erős Battle Mode 3 lehetőségek.'],['Force Gunner','Távolsági, gyors sebzés és modern PvE/PvP build lehetőségek.'],['Dark Mage','Erős mágikus képességek és nagy területű támadások.']],
 guides:[['Kezdő útmutató','Hogyan indulj el Nevarethben, mit fejlessz először és mire érdemes félretenni az Alz-t.','START'],['CP növelés','Combat Power, PvE és PvP értékek: mely rendszerekből érdemes először erősödni.','KR EP45 • NEM EU'],['Monolith Enigma','Puzzle darabok, board, grade-ek és a karakterstatok növelésének alapjai.','EP42+'],['Unified Upgrade','Az egységes fejlesztőfelület és a legfontosabb upgrade kategóriák.','EP41+'],['Force Wing','Wing fejlődés, Master fokozat és a Holia Exedium kapcsolata.','EP41+'],['Pet Exploration','Research Lab, Buff, Exchange és az újabb Pet fejlesztési lehetőségek.','EP40+'],['Mission War','Sinis/Dex, Combat Power Tier, Selected CP és az új Mission War logika.','KR EP45 • NEM EU'],['Seasonal Character','Szezonális karakter előnyei, boostok és szezonküldetések.','EP43'],['Relic & Resonance','Relic alapok, Resonance opciók és Battle Style szerinti használat.','KR EP44 • NEM EU'],['Dungeon felkészülés','Party szerepek, CP ellenőrzés, consumable-ek és általános dungeon tippek.','PVE']]
};
