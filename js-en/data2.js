// Океан: знахідки, прохання, глибинне спорядження й батискаф. Доповнює data.js.
// wo, od: частота й глибини в океані; wa, ad: у глибині, куди дістає лише батискаф. oc: старіші версії гри цієї речі не знають.
Object.assign(ITEMS,{
 float:{n:'Glass float',p:850,wo:7,od:[2,62],t:'The fishing nets rotted long ago, but it still glows green.'},
 nautil:{n:'Nautilus shell',p:1300,wo:6.5,od:[6,62],t:'A spiral the ocean has been drawing for half a billion years.'},
 dubloon:{n:'Silver peso',p:1900,wo:4,od:[8,62],metal:1,t:'Minted across the ocean, lost halfway.'},
 mask3:{n:'Islanders\' mask',p:2600,wo:3,od:[12,62],t:'Worn at the full-water festival.'},
 bpearl:{n:'Black pearl',p:3600,wo:2.1,od:[16,62],t:'Not black but every color at once. Look closely.'},
 chrono:{n:'Marine chronometer',p:4600,wo:1.6,od:[24,62],metal:1,t:'Used to reckon longitude. A one-minute error cost fifteen miles.'},
 vase:{n:'Porcelain vase',p:6200,wo:1.3,od:[30,62],t:'It survived a storm, a shipwreck and three centuries. Not even a chip.'},
 idol:{n:'Jade idol',p:8400,wo:.8,od:[36,62],t:'It smiles as if it knew you were coming.'},
 recorder:{n:'Flight recorder',p:5200,wo:.9,od:[26,62],metal:1,own:'The label reads: “Found it? Please return to the airline.”'},
 trove:{n:'Chest of doubloons',p:12500,wo:.45,od:[42,62],metal:1,heavy:1,t:'The lid is barely hanging on. The gold isn\'t.'},
 ammon:{n:'Ammonite fossil',p:4900,wa:6,ad:[60,330],t:'It swam here back when dinosaurs hadn\'t heard about the meteorite.'},
 tooth:{n:'Megalodon tooth',p:4300,wa:6,ad:[60,330],t:'The size of your palm. Good thing the owner is gone.'},
 candel:{n:'Silver candelabrum',p:6800,wa:3.4,ad:[80,330],metal:1,t:'A storm cut the last candlelit dinner short.'},
 crystal:{n:'Black smoker crystals',p:8900,wa:2.8,ad:[130,330],t:'Grown in boiling water, in total darkness.'},
 meteor:{n:'Iron meteorite',p:11500,wa:1.8,ad:[90,330],metal:1,heavy:1,t:'It flew for billions of years and went plop right here.'},
 ingot:{n:'Gold ingot',p:14500,wa:1.5,ad:[190,330],metal:1,t:'A royal stamp and somebody\'s ruined career.'},
 astro:{n:'Astrolabe',p:18500,wa:1,ad:[200,330],metal:1,t:'The whole sky, folded into your palm.'},
 figure:{n:'Galleon figurehead',p:26000,wa:.55,ad:[215,330],heavy:1,big:1,t:'She looked ahead even when everyone else was looking down.'},
 mech:{n:'Ancient mechanism',p:36000,wa:.35,ad:[225,330],metal:1,t:'Thirty-seven gears and not a single instruction. Scientists won\'t sleep for a month.'},
 uke:{n:'Keoni\'s ukulele',p:0,q:15},
 tag:{n:'Whale tracker',p:0,metal:1,q:16},
 heart:{n:'Stone heart',p:0,q:17},
 logbook:{n:'The Stingray\'s logbook',p:0,metal:1,q:18},
 probe:{n:'Deep-sea probe',p:0,metal:1,q:19},
 locket:{n:'The lady captain\'s locket',p:0,metal:1,q:20}
});
for(const k in ITEMS)if(ITEMS[k].wo||ITEMS[k].wa||ITEMS[k].q>14)ITEMS[k].oc=1;
// крихкість: 1 делікатна, 2 крихка, 3 дуже крихка (правила в frail.js)
for(const[k,f]of Object.entries({float:2,nautil:3,mask3:1,bpearl:2,chrono:1,vase:3,idol:2,trove:0,ammon:1,tooth:1,candel:1,crystal:3,astro:2,figure:1,mech:2}))ITEMS[k].fr=f;
// звичні речі, які трапляються і в океані
for(const[k,w]of Object.entries({rapana:4,dmask:4,msg:3,camera:2.4,phone:2,compass:2,spy:1.4,pearl:1.6,dirk:1,amphora:.9,helmet:.4}))ITEMS[k].wo=w;
QUESTS.push(
 {k:'uke',who:'Keoni the lifeguard',ask:'I was playing on the pier, a wave licked the boards, and my ukulele floated off. Then it changed its mind and sank. Somewhere in the lagoon, not far from the posts.',thx:'It gurgles a bit on the low notes. People say it has more soul now!',r:21000},
 {k:'tag',who:'Lani the whale scientist',ask:'Our whale Mira wore an orange tracker. The signal froze at the edge of the reef, where the blue wall begins. I hope it\'s just the tracker and not Mira.',thx:'Mira is alive, she just scratched herself on a rock! We\'ll fit a new one.',r:29000},
 {k:'heart',who:'Elder Tane',ask:'Stone faces stand in the underwater garden. One gave its heart to the sea, and we have been waiting ever since. It lies at their feet.',thx:'When the heart is home, the fish return to the reef. You will see.',r:42000},
 {k:'logbook',who:'Sofia the engineer',ask:'My grandpa designed the research submarine Stingray. The crew got out, but the logbook stayed inside. It\'s deep, and you can\'t see a thing there without a light.',thx:'His handwriting... The last entry: “Everyone is alive. The boat has earned its rest too.”',r:64000},
 {k:'probe',who:'Emma the oceanographer',ask:'Our probe was sending temperatures from the black smokers and went silent. It\'s somewhere near the vents, at a depth only a submersible with a stronger hull can reach.',thx:'Three hundred and forty degrees, and it\'s in one piece! The data is saved, and so is my paper.',r:120000},
 {k:'locket',who:'The captain\'s descendants',ask:'Our great-great-grandmother commanded the galleon Santa Lucia. Everyone was saved, but the locket with her children\'s portrait was left by the stern. At the very bottom of the trench.',thx:'We opened it all together. There are three children inside, and one of them has my nose.',r:210000});
Object.assign(GEAR,{
 dsuit:{b:2,n:'Deep suit',c:[95000,210000],v:['regular, to 28 m','to 45 m','to 62 m'],t:'In the ocean, going past your limit crushes you, and air runs out three times faster',i:''},
 mix:{b:2,n:'Breathing mix',c:[80000,190000],v:['regular air','+300 s, easier at depth','+700 s, breathe like in the shallows'],t:'Helium instead of nitrogen: longer and calmer at depth',i:''},
 flood:{b:2,n:'Deep light',c:[70000,165000],v:['none','two shoulder lamps','lights up a whole cave'],t:'Stronger than a spotlight: there\'s no sun left at depth',i:''},
 sub:{b:3,n:'The Crab submersible',c:[640000],v:['none','dives to 130 m'],t:'A clear cabin, its own air and a claw. Docked at the island pier',i:''},
 hull:{b:3,n:'Submersible hull',c:[260000,480000],v:['to 130 m','titanium, to 210 m','to the very bottom of the trench'],t:'A stronger hull withstands more pressure',i:''},
 arm:{b:3,n:'Submersible claw',c:[180000,340000],v:['takes light finds, 8 slots','lifts heavy finds, 12 slots','lifts the biggest and digs, 16 slots'],t:'A mechanical arm and a cargo bay for your finds',i:''},
 lamp:{b:3,n:'Submersible floodlights',c:[150000,290000],v:['two lamps','four lamps, see farther','light bar'],t:'It\'s eternal night down there: you only see what your floodlights reach',i:''}
});
Object.assign(PLACES[3],{c:'#0b5f9c',t:'A coral lagoon, a blue wall, stone faces and a research submarine. Down to 62 meters. Deeper only by submersible.'});
PLACES.push({n:'The Deep'},{n:'Wreck of the Atlant'});// номери 8 і 9
// межа костюма, запас суміші, витрата повітря з глибиною, світло
const DEEP=[28,45,62],MIX=[0,300,700],MIXK=[.02,.012,.004],FLOOD=[0,6.6,8.4],HULL=[130,210,330],SUBAIR=[420,540,660],SUBBAG=[8,12,16],LAMP=[5.2,8,11.5];

