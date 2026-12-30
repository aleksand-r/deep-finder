// Крихкі речі: миття й ремонт можуть зламати знахідку. Вибір гравця: менші гроші одразу чи більші з ризиком.
// Клас: 0 міцна, 1 делікатна, 2 крихка, 3 дуже крихка. Нова річ може задати клас полем fr в ITEMS.
// Поля знахідки: u доля наступного кроку (0..1, зберігається, тож перезапуск гри нічого не міняє), b=1 зламана.
const FRAIL=(()=>{
const C={phone:1,camera:1,watch:1,reel:1,dmask:1,compass:1,sextant:1,helmet:1,sabre:1,dirk:1,cup:1,moto:1,wheel:1,bottle:2,glasses:2,lamp:2,jug:2,clock:2,gramo:2,beads:2,spy:2,rapana:2,crown:2,plate:3,msg:3,pearl:3,amphora:3},
 NAME=['Міцна','Делікатна','Крихка','Дуже крихка'],
 BASE=[[0,.14,.26,.42],[0,.16,.32,.50]], // миття, ремонт (з версії 47 приблизно вдвічі більше)
 ME=[.9,.75,.5],LV={w:[.9,.6,.35],r:[.75,.5,.25]}, // власні інструменти; досвід майстрів
 SCRAP=.3, // частка від ціни брудної речі, яку дають за уламки
 cls=e=>{const i=ITEMS[e.k];return i.fr!=null?i.fr:C[e.k]||0};
// ризик наступного кроку: who 'me' сам, 'w' Тарас, 'r' пані Віра
const risk=(S,e,who='me',step=e.c?1:0)=>e.b||e.c>1?0:Math.round(BASE[step][cls(e)]*(who=='me'?ME[S.gear.tools]:LV[who][Math.max(0,S.team[who]-1)])*100)/100;
// обидва кроки поспіль, коли Тарас передає річ пані Вірі
const crew=(S,e)=>{if(e.c)return risk(S,e,'r');const a=risk(S,e,'w');return S.team.r&&S.gear.tools?1-(1-a)*(1-risk(S,e,'r',1)):a};
const fate=e=>e.u==null?e.u=Math.random():e.u;
// true: зламалася. Доля витрачена, для наступного кроку буде нова
const roll=(S,e,who)=>{const b=fate(e)<risk(S,e,who);delete e.u;if(b)snap(e);return b};
const snap=e=>{e.b=1;e.c=1;delete e.u;delete e.j;delete e.pr;delete e.ch;delete e.hand};
return{NAME,SCRAP,cls,risk,crew,fate,roll,snap,pct:p=>Math.round(p*100)+'\u00a0%'}})();
