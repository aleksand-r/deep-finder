var PL_=n=>({"Причал":"Pier","Старий човен":"Old Boat","Міст":"Bridge","Темний вир":"Dark Pool","Буй":"Buoy","Лебідь":"Swan Boat","Вербове":"Verbove","Млин":"Mill","Церква":"Church","Риф":"Reef","Маяк":"Lighthouse","Порт":"Port","Печера":"Cave","«Чайка»":"The Seagull","Лагуна":"Lagoon","Арка":"Arch","Підводна скеля":"Underwater Rock","Ніс «Оріона»":"Bow of the Orion","Корма «Оріона»":"Stern of the Orion","Ніс «Атланта»":"Bow of the Atlant","Корма «Атланта»":"Stern of the Atlant","Синя стіна":"Blue Wall","Велика арка":"Great Arch","Кам'яні обличчя":"Stone Faces","«Скат»":"The Stingray","Якірне поле":"Anchor Field","Кістяк кита":"Whale Skeleton","Чорні курці":"Black Smokers","«Санта-Лючія»":"The Santa Lucia","Затонуле місто":"Sunken City","Стародавня галера":"Ancient Galley","Літак на дні":"Plane on the Bottom","Сховок контрабандистів":"Smugglers' Stash"})[n]||n,ENP=n=>/^(st_atl|r_(atl|open|b|s|o))$/.test(n)?'en_'+n:n;
// Баланс і тексти гри. Щоб додати знахідку, допиши рядок у ITEMS і модель у items.js.
// d: діапазон глибин (м), w: частота, metal: чує металошукач, own: репліка про власника.
// wl: частота в озері, heavy: потрібен підйомний мішок.
const ITEMS={
 bottle:{n:'Old bottle',p:18,d:[1.2,12],w:9,t:'Thick green glass. They don\'t make them like this anymore.'},
 can:{n:'Tin can',p:8,d:[1.2,9],w:7,metal:1,t:'Worth pennies, but the river is cleaner.'},
 lure:{n:'Fishing lure',p:45,d:[1.5,9],w:7,metal:1,t:'Fishermen will gladly take it.'},
 coin:{n:'Coin',p:35,d:[1.2,12],w:8,metal:1,t:'Somebody tossed it for luck.'},
 glasses:{n:'Sunglasses',p:65,d:[1.5,7],w:5,t:'Slid right off someone\'s nose.'},
 shoe:{n:'Horseshoe',p:95,d:[2.5,12],w:5,metal:1,t:'The old smithy stood right on the bank.'},
 lamp:{n:'Oil lamp',p:210,d:[3.4,12],w:3,metal:1,t:'The antique dealer at the market will be thrilled.'},
 jug:{n:'Clay jug',p:290,d:[3.8,12],w:2.4,t:'In one piece! Clay from the local pottery.'},
 silver:{n:'Silver coin',p:380,d:[4.2,12],w:2,metal:1,t:'The stamp has barely worn off.'},
 anchor:{n:'Small anchor',p:460,d:[5,12],w:1.6,metal:1,t:'Heavy. Probably off an old barge.'},
 phone:{n:'Smartphone',p:260,d:[1.6,7],w:3,metal:1,own:'A sticker on the case has a number: “If found, please call.”'},
 watch:{n:'Wristwatch',p:420,d:[2.6,12],w:2,metal:1,own:'Engraved: “To Andriy, from Dad.”'},
 camera:{n:'Action camera',p:640,d:[3.6,12],w:1.3,metal:1,own:'The memory card survived, with someone\'s vacation on it.'},
 chest:{n:'Iron box',p:1500,d:[8,12],w:.5,metal:1,t:'Old jewelry inside. Now that\'s a catch!'},
 keys:{n:'Mrs. Halyna\'s keys',p:0,metal:1,q:0},
 toy:{n:'Little red boat',p:0,q:1},
 box:{n:'Tackle box',p:0,metal:1,q:2},
 ring:{n:'Wedding ring',p:0,metal:1,q:3},
 medal:{n:'Grandpa\'s medal',p:0,metal:1,q:4},
 skate:{n:'Old ice skate',p:260,wl:7,metal:1,t:'There used to be a rink here in winter.'},
 iron:{n:'Cast-iron flatiron',p:340,wl:7,metal:1,t:'The kind you heated with coals.'},
 plate:{n:'Painted plate',p:420,wl:6,t:'A rooster and a hen, colors like new.'},
 reel:{n:'Fishing rod',p:380,wl:6,metal:1,t:'The pike turned out to be stronger.'},
 clock:{n:'Wall clock',p:980,wl:3.5,dl:[8,30],t:'Stopped at five. Maybe that\'s when the water came.'},
 gramo:{n:'Gramophone',p:1650,wl:2.2,dl:[10,30],metal:1,t:'Collectors will line up for this.'},
 gold:{n:'Gold ducat',p:2600,wl:1,dl:[11,30],metal:1,t:'Somebody hid it and never came back.'},
 beads:{n:'Coral necklace',p:1400,wl:2,dl:[7,30],own:'There\'s a note in the case: “For Mariyka\'s wedding. Verbove, 1958.”'},
 motor:{n:'Outboard motor',p:3200,wl:2,dl:[4,30],metal:1,heavy:1,t:'Dry it out, take it apart, and it\'ll run again.'},
 moto:{n:'Old motorcycle',p:5600,wl:.9,dl:[11,30],metal:1,heavy:1,t:'Restorers will pay generously.'},
 drone:{n:'Nazar\'s drone',p:0,metal:1,q:5},
 samovar:{n:'Granny Hanna\'s samovar',p:0,metal:1,q:6},
 millkey:{n:'Mill key',p:0,metal:1,q:7},
 sign:{n:'Verbove village sign',p:0,metal:1,q:8},
 bell:{n:'Bell of Verbove',p:0,metal:1,heavy:1,q:9},
 // море: ws частота, ds глибини
 rapana:{n:'Big seashell',p:240,ws:8,ds:[2,40],t:'Hold it to your ear and you\'ll hear the sea.'},
 dmask:{n:'Diving mask',p:520,ws:6,ds:[2,22],t:'Somebody forgot to tighten the strap.'},
 msg:{n:'Message in a bottle',p:1250,ws:3,ds:[2,22],t:'“If you are reading this, the sea has passed on my hello.”'},
 compass:{n:'Marine compass',p:3400,ws:1.6,ds:[7,40],metal:1,t:'The needle is still looking for north.'},
 dirk:{n:'Officer\'s dirk',p:5200,ws:.8,ds:[10,40],metal:1,t:'Gilding, ivory and somebody\'s years of service.'},
 spy:{n:'Spyglass',p:4600,ws:1,ds:[8,40],metal:1,t:'The glass is intact. You can see all the way to the horizon.'},
 pearl:{n:'Pearl in a shell',p:3900,ws:.9,ds:[9,40],t:'One in a thousand shells.'},
 amphora:{n:'Amphora',p:7400,ws:.5,ds:[12,40],t:'Two thousand years on the bottom. Not a single crack.'},
 wheel:{n:'Ship\'s wheel',p:9800,ws:.4,ds:[13,40],metal:1,heavy:1,t:'Held its course as long as there was somewhere to go.'},
 helmet:{n:'Copper diving helmet',p:16500,ws:.2,ds:[15,40],metal:1,heavy:1,t:'Every collector\'s dream. Every diver\'s too.'},
 dolph:{n:'Olenka\'s toy dolphin',p:0,q:10},
 pipe:{n:'Captain Levko\'s pipe',p:0,q:11},
 lens:{n:'Lighthouse lens',p:0,metal:1,q:12},
 amph:{n:'Stamped amphora',p:0,q:13},
 tin:{n:'Box from the ship\'s safe',p:0,metal:1,q:14},
 // рідкісні: x лише в експедиціях, wreck множник частоти біля «Оріона», big піднімає тільки лебідка човна
 sextant:{n:'Captain\'s sextant',p:8600,ws:.0001,ds:[18,40],wreck:3600,metal:1,t:'Stars, a horizon and a little math. That\'s how people found their way home.'},
 rynda:{n:'Ship\'s bell',p:13800,ws:.0001,ds:[22,40],wreck:2400,metal:1,heavy:1,big:1,t:'It rang every half hour. It still rings today.'},
 sabre:{n:'Cossack saber',p:9800,x:1,metal:1,t:'You can still read the pattern on the blade four centuries later.'},
 cup:{n:'Golden goblet',p:15500,x:1,metal:1,t:'Rubies, sapphires and somebody\'s very old toast.'},
 cannon:{n:'Bronze cannon',p:21000,x:1,metal:1,heavy:1,big:1,t:'Green with age. The museum is already looking for a hall to put it in.'},
 crown:{n:'Lost crown',p:28000,x:1,metal:1,t:'Historians argued over whether it ever existed. They\'ve stopped arguing.'}
};
// речі з річки й озера, які трапляються і в морі
for(const[k,w]of Object.entries({bottle:3,can:3,glasses:5,phone:4,watch:3.5,camera:3,gold:1.6,coin:3,anchor:2.4,lamp:2,chest:.5,motor:1.2}))ITEMS[k].ws=w;
const QUESTS=[
 {k:'keys',who:'Mrs. Halyna',ask:'Dear, I dropped my house keys off the pier. They\'re right there somewhere, by the posts.',thx:'Oh, you\'re pure gold! Here, and take some pies too.',r:180},
 {k:'toy',who:'Tarasyk, age 6',ask:'My little red boat sank! It\'s where the old boat lies on the bottom.',thx:'The captain is back! Mom says this is for you.',r:220},
 {k:'box',who:'Stepan the fisherman',ask:'My tackle box went down by the bridge, right under the pillar. Twenty years I collected those lures.',thx:'Every last one is here! I\'ll tell all the guys about you.',r:420},
 {k:'ring',who:'Olia and Maksym',ask:'We were taking photos on the bridge and the ring fell in the water. Right under the middle. The wedding is on Saturday!',thx:'We\'d lost all hope. Come to the wedding!',r:900},
 {k:'medal',who:'Mr. Myron',ask:'My old car lies in the pool past the bridge. Grandpa\'s medal was inside. It\'s dark in there, don\'t go without a flashlight.',thx:'Forty years have passed... Thank you. From the whole family.',r:1600},
 // озеро
 {k:'drone',who:'Nazar the vlogger',ask:'My drone clipped a buoy and went plop. See the orange buoy? Right under it.',thx:'The footage survived! You\'re the star of my channel now.',r:1300},
 {k:'samovar',who:'Granny Hanna',ask:'When they flooded Verbove, Mom\'s samovar stayed in the house. The one with green shutters, by the well.',thx:'I drank tea from it when I was little... Come here, let me hug you.',r:2400},
 {k:'millkey',who:'Grandpa Petro',ask:'My father was the miller. The mill key is somewhere by the big wheel.',thx:'I\'ll hang it on the wall. The mill is gone, but the key is here.',r:2900},
 {k:'sign',who:'Local History Museum',ask:'We are looking for the Verbove village sign. It stood by the road into the village, next to the poles.',thx:'We\'re opening an exhibition about the flooded village. You are our guest of honor!',r:3600},
 {k:'bell',who:'Verbove Community',ask:'Our bell lies by the church, on the very bottom. You can\'t reach it without a lift bag and a warm suit.',thx:'Hear that? It\'s ringing again. The whole village came.',r:12000},
 // море
 {k:'dolph',who:'Olenka, age 5',ask:'My little dolphin swam off to the real dolphins and won\'t come back! He\'s blue, he\'s where the coral flowers are.',thx:'Did he tell you what he saw? He told me everything!',r:2200},
 {k:'pipe',who:'Captain Levko',ask:'I was standing on the port embankment, sneezed, and overboard went my pipe. Thirty years it sailed with me. It\'s by the wall somewhere, near the boats.',thx:'A bit salty now. Even better!',r:3800},
 {k:'lens',who:'Mrs. Zoya, lighthouse keeper',ask:'The storm knocked out the spare lens and it rolled off the islet into the sea. Look right by the rocks.',thx:'Now the sailors will know where home is again.',r:5400},
 {k:'amph',who:'Iryna the archaeologist',ask:'There\'s a cave in the cliff. Fishermen saw a stamped amphora in there. It\'s pitch dark: don\'t go in without a flashlight.',thx:'It\'s the stamp of a master every museum is searching for. We\'ll name a hall after you!',r:9500},
 {k:'tin',who:'Maria, the boatswain\'s daughter',ask:'Dad sailed on the trawler Seagull. His blue box was left in the hold. Mom\'s letters are inside.',thx:'The ink didn\'t run. Dad wrote to her every day... Thank you.',r:16000}
];
const GEAR={
 breath:{n:'Breath hold',c:[150,480,1200],v:['18 s','26 s','36 s','50 s'],t:'Training with a local swimmer',i:'<path d="M12 4v7M9 8c0 3-6 3-6 9 0 3 6 3 6-1V8M15 8c0 3 6 3 6 9 0 3-6 3-6-1V8"/>'},
 fins:{n:'Fins',c:[260,950,4200,38000],v:['barefoot','short','long','carbon','monofin'],t:'You swim faster',i:'<path d="M5 3h5l2 9 5 9H4L6 12zM8 13v5M11 14l2 4"/>'},
 mask:{n:'Mask',c:[40,220,850],v:['no mask','simple mask','clear glass','coated glass'],t:'Without a mask the water is murky and blurry. The better the mask, the clearer the view',i:'<path d="M3 7h18v8h-6l-3-3-3 3H3zM3 10H1M21 10h2"/>'},
 bag:{n:'Finds net',c:[140,560,24000],v:['4 slots','7 slots','11 slots','16 slots'],t:'More finds per dive',i:'<path d="M7 7a5 4 0 0110 0M4 7h16l-2 14H6zM9 7l-1 14M15 7l1 14M5 12h14M5 16h14"/>'},
 torch:{n:'Flashlight',c:[350,1050,16000],v:['none','pocket','powerful','spotlight'],t:'At night, in the dark pool, a cave or a ship\'s hold you can\'t see finds without it',i:'<path d="M2 10h9l4-3v10l-4-3H2zM18 8l3-2M18 12h4M18 16l3 2"/>'},
 detector:{n:'Metal detector',c:[600,1700,21000],v:['none','range 8 m','range 15 m','range 24 m'],t:'Finds things buried in the sand',i:'<path d="M20 2L10 16M17 6l4 2"/><ellipse cx="8" cy="19" rx="6" ry="2.6"/>'},
 tank:{n:'Air tank',c:[3600,8500,34000],v:['none','+150 s of air','+330 s of air','+600 s of air'],t:'Real scuba gear',i:'<path d="M8 8a4 4 0 018 0v12a2 2 0 01-2 2h-4a2 2 0 01-2-2zM12 4V2M9 2h6M8 13h8"/>'},
 suit:{n:'Wetsuit',c:[2800,9000],v:['none','warm down to 17 m','warm at any depth'],t:'Below 9 m the lake is cold and your air runs out faster',i:'<path d="M9 2h6l1 3 5 3-1 9-3-1-1-5v11h-3l-1-6-1 6H8V11l-1 5-3 1-1-9 5-3z"/>'},
 tools:{n:'Tools',c:[800,16000],v:['brush','repair kit','workbench and steam cleaner'],t:'For repairing finds in the workshop',i:'<path d="M14 3a5 5 0 00-2 7L3 19l2 2 9-9a5 5 0 007-6l-3 3-3-1-1-3z"/>'},
 camera:{n:'Camera',c:[4500,24000,75000],v:['none','action camera, 1 min of footage','housed camera, 2 min of footage','cinema camera with lights, 3 min'],t:'Film your dives and post the videos online',i:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.600"/>'},
 boat:{b:1,n:'Boat',c:[32000],v:['none','old longboat'],t:'Opens the sea chart: the reef on the shoal and beyond',i:'<path d="M2 13h20l-3 6H6zM11 13V3l7 7h-7M2 22q2.500-2 5 0t5 0 5 0 5 0"/>'},
 motor:{b:1,n:'Motor',c:[24000,90000],v:['old one, gets to the shoal','35 hp, gets to the Orion','90 hp, twice as fast'],t:'Takes you farther from shore',i:'<path d="M6 3h11l2 4v5H6zM10 12v7M14 12v7M8 19h11M17 16v6"/>'},
 sonar:{b:1,n:'Sonar',c:[18000],v:['none','depth and objects on the bottom'],t:'Shows the bottom under the boat and where something lies',i:'<path d="M12 4v4M7 12a7 7 0 0110 0M4 16a11 11 0 0116 0"/><path d="M3 21l4-2 4 2 5-3 5 3"/>'},
 winch:{b:1,n:'Winch',c:[45000],v:['none','lifts the heaviest things'],t:'Heavy finds go straight on board and take no room in the net',i:'<path d="M5 21V8l9-5h6v7M20 10v4a2 2 0 11-3 0M3 21h9"/><circle cx="9" cy="14" r="2.600"/>'},
 lift:{n:'Lift bag',c:[6500],v:['none','lifts heavy things'],t:'Motors, motorcycles and even a bell',i:'<path d="M12 2c5 0 7 3 7 6 0 4-4 5-5 8h-4c-1-3-5-4-5-8 0-3 2-6 7-6zM12 16v3M8 19h8v3H8z"/>'}
};
const PLACES=[
 {n:'Home River',c:'#3f8f6b',t:'Down to 10 meters. A pier, a sunken boat, a bridge and a dark pool.'},
 {n:'Big Lake',c:'#23788a',t:'Down to 24 meters. The flooded village of Verbove, a mill, a church and clear cold water.'},
 {n:'The Sea',c:'#125f8c',t:'Down to 30 meters. A coral reef, a lighthouse, a port, a cave in the cliff and the sunken trawler Seagull.'},
 {n:'The Ocean',c:'#0b4070',t:'Great depths and great creatures.'},
 {n:'Shipwrecks',c:'#07264a',t:'Cabins, holds and treasures for the best gear.'},
 {n:'Shoal Reef'},{n:'Wreck of the Orion'},{n:'Expedition'}
];
// точки мапи моря: x,y у частках мапи; out: де стоїть позначка на воді; far: який мотор потрібен
const SITES={
 shoal:{n:'Shoal Reef',x:.30,y:.46,far:0,fuel:120,km:4,d:'2 to 22 m',t:'A coral dome in the middle of the sea, a lagoon with giant clams and stone arches.',out:[-14,-74]},
 ship:{n:'Wreck of the Orion',x:.72,y:.27,far:1,fuel:380,km:11,d:'3 to 31 m',t:'A cargo ship broke in two on an underwater rock. It\'s dark in the holds, but the finds there are the most valuable.',out:[46,-78]},
 atl:{n:'Wreck of the Atlant',x:.86,y:.12,far:0,fuel:900,km:26,d:'about 44 m',t:'The liner broke in half and settled on a flat bottom. Everything that spilled out lies between the halves.',out:[62,-80]},
 exp:{n:'Expedition',x:.20,y:.17,far:0,fuel:450,km:15,d:'about 20 m',t:'',out:[-40,-76]}
};
// експедиції: карта дорожча, але точна; чутка дешева й показує три місця
const EXPS={sextant:8500,sabre:9500,cup:14500,rynda:13000,cannon:19000,crown:25000};
const TALE={ruins:['A fisherman swears his nets keep catching on “stone trees.” Sounds like there\'s a whole temple down there.','Someone drew columns in the margin of an old map and wrote: “here they prayed to the sea.”'],
 galley:['An old skipper talks of a giant fish\'s ribs on the bottom. There are no wooden fish, but there could be a galley.','A merchant\'s letter: “The vessel with wine and treasure sank in calm weather.” The spot is marked with a cross.'],
 cache:['A quiet spot between the currents. A nameless barge went down with a full hold, and nobody looked for it. Not out loud, anyway.','A quiet spot between the currents. A nameless barge went down with a full hold, and nobody looked for it. Not out loud, anyway.'],
 plane:['They say a yellow seaplane landed here in the forties. The pilot was saved, but nobody looked for the cargo.','The last entry in the flight log has coordinates. The next page is wet.']};
const TIPS=['The boat waits at anchor: come back for air as often as you like.','In a storm, rain washes more things out of the bottom, and you can see lightning even underwater.','With sonar you can see where things lie on the bottom.','The winch lifts the heaviest finds, so your net stays free.','Finds glint better in the evening than at noon.','An old map is exact. A rumor is cheaper but shows three spots.','It\'s dark in the hold even by day. Use your flashlight.'];
const LAKE={money:5000},SEA={money:25000},OCEAN={money:300000};
const AIR=[18,26,36,50],TANK=[0,150,330,600],COLD=[9,17,99],SPEED=[2.3,3,3.8,4.7,6],BAG=[4,7,11,16],MURK=[.215,.150,.108,.076],TORCH=[0,1.5,3,5.2],DETECT=[0,8,15,24];
// у скільки разів дорожча річ: знайдена, відмита, полагоджена, відновлена на верстаті
const WORTH=[1,1.5,2.2,3];
