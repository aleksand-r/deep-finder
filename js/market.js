// Чорний ринок: правила. Нічний скупник пише в приватні, коли довіра низька. Розмова в gram-ui.js, потайна карта веде до сховку (sites.js, тема cache).
// S.bm: k день знайомства, w скільки днів придивляється, q мовчить, бо гравцеві знову довіряють, u нове повідомлення, c розмова [текст, моє, колір],
// of товар {d день, m карта, b скільки скринь}, nd і n день та число угод, exp і box запас для старіших версій гри (див. pack).
// Знахідка зі скрині скупника: nb без паперів, fk підробка. Гравець бачить лише nb.
// Скрині скупника: на дні їх немає. Закритою таку на базарі візьмуть дешевше, ніж вона коштує вночі.
Object.assign(ITEMS,{
 nbox1:{n:'Скринька без маркування',p:700,box:1,night:950,oc:1,metal:1,t:'Напис зішкребли, замок лишили.'},
 nbox2:{n:'Контрабандна скриня',p:2900,box:1,night:3900,oc:1,metal:1,t:'Пахне мазутом і чужими таємницями.'},
 nbox3:{n:'Опечатана скриня',p:7600,box:1,night:10200,oc:1,metal:1,t:'Печатка справжня. Чия вона, краще не питати.'}
});
Object.assign(CRATE.KIND,{
 nbox1:{ch:[46,16,20,13,5],t:[['can','shoe','bottle'],['plate','silver','iron'],['clock','gramo'],['gold','dirk'],['sextant','cup']]},
 nbox2:{ch:[46,16,20,13,5],t:[['can','bottle','lure'],['msg','gramo','clock'],['compass','gold','dirk'],['sextant','sabre','amphora'],['cup','crown']]},
 nbox3:{ch:[46,16,20,13,5],t:[['can','bottle','lamp'],['nautil','dubloon','mask3'],['chrono','vase','spy'],['idol','ingot','cup'],['crown','astro','mech']]}
});
const NIGHT=(()=>{
const WHO='Пан Ніхто',KEEP=30,DEALS=5,OWN=1.9,ART=1.45,NP=.75,ASKK=1.6,CHEAT=.14,CUT=.55,FAKE=.25,FMAP=.2,QUIET=.3;
const any=L=>L[Math.random()*L.length|0];
const SAY={
 hi:['Доброї ночі. Кажуть, у місті про тебе говорять різне. Мені такі люди подобаються.','Я купую речі й не питаю, чиї вони. Плачу більше, ніж базар. Пиши, коли стемніє.'],
 back:['Знову про тебе шепочуться? Скучно мені не було, але радий бачити.'],
 bye:['З тобою вже вітаються на вулиці. Мені такі знайомства ні до чого. Бувай.'],
 own:['Гарна річ. Імені на ній я не бачу.','Беру. Ми з тобою не бачились.','Хтось дуже засмутиться. Не ми.'],art:['Для такого в мене є покупець без зайвих питань.','Беру. Паперів не треба.','До ранку це буде вже далеко.'],
 np:['О, знайома річ. Скажімо так, я знаю, звідки вона.','Повернулась додому. Нічого, продам ще раз.'],
 cheat:['Перерахуй удома, не тут. Тут холодно.','Тримай конверт. Не відкривай при людях.'],
 map:['Місце чисте, про нього мовчать навіть рибалки.','Карту спали, коли запам\'ятаєш.'],box:['Що всередині, не знаю. А якби знав, коштувала б удвічі більше.','Відкривай подалі від порту.'],
 empty:['Порожньо, кажеш? Море таке ненадійне. Гроші я, звісно, не повертаю.']};
const fresh=()=>({k:0,w:0,q:0,u:0,c:[],of:null,nd:0,n:0,exp:null,box:null});
const line=(S,x,me,cl)=>{S.bm.c.push([x,me?1:0,cl||'']);S.bm.c=S.bm.c.slice(-8)};
// зник, щойно довіра сягнула KEEP; вертається, коли вона знову впаде нижче за LOW
function sync(S){const B=S.bm;if(!B.k)return;if(!B.q&&S.rep>=KEEP){B.q=1;B.u=1;line(S,SAY.bye[0])}else if(B.q&&GRAM.shady(S)){B.q=0;B.u=1;B.of=null;line(S,SAY.back[0]);stock(S)}}
const open=S=>!!S.bm.k&&!S.bm.q&&S.rep<KEEP,night=S=>S.tod==3,awake=S=>open(S)&&night(S),left=S=>DEALS-(S.bm.nd==S.day?S.bm.n:0),deal=S=>{const B=S.bm;if(B.nd!=S.day){B.nd=S.day;B.n=0}B.n++};
// чуже він бере завжди, а артефактів і цінного лише DEALS за ніч
const lim=t=>t=='art'||t=='np';
// ---------- товар: оновлюється кожні три дні ----------
const boxK=S=>S.ocean?'nbox3':S.sea?'nbox2':'nbox1',boat=S=>S.sea&&S.gear.boat>0;
function stock(S){const B=S.bm;if(B.of&&S.day-B.of.d<3&&(B.of.m||!boat(S)||B.of.bm))return;const L=Object.keys(EXPS).filter(k=>!ITEMS[k].big||S.gear.winch),nw=L.filter(k=>!S.found[k]);
 B.of={d:S.day,b:Math.random()<.4?2:1,m:boat(S)?{k:any(nw.length?nw:L),m:1,t:3,nt:1,s:1+Math.random()*9000|0,fk:Math.random()<FMAP?1:0}:null}}
const mapCost=o=>Math.round(EXPS[o.k]*1.1/100)*100,boxCost=k=>ITEMS[k].night;
// ---------- новий день. Повертає 1, коли скупник озвався вперше ----------
function day(S){const B=S.bm;if(!B.k){if(!GRAM.shady(S)){B.w=0;return 0}B.w++;if(!night(S)&&B.w<2)return 0;S.tod=3;B.k=S.day;B.q=0;B.u=1;SAY.hi.forEach(x=>line(S,x));stock(S);GRAM.note(S,'night',WHO,'пише тобі в приватні. Уночі, без підпису.',{n:1});return 1}
 sync(S);if(open(S))stock(S);return 0}
// ---------- що й за скільки він бере. Довіра на ціну не впливає ----------
const kind=(S,e)=>ITEMS[e.k].box||e.j||ITEMS[e.k].q!=null&&!e.r?'':e.r?'ask':ITEMS[e.k].own?'own':e.b?'':e.nb?'np':/art|val|uni/.test(FINDS.cat(S,e))?'art':'';
const worth=e=>ITEMS[e.k].p*(e.b?FRAIL.SCRAP:WORTH[e.c||0])*(e.hand&&e.c>1?1.1:1),
 price=(S,e)=>{const t=kind(S,e);return!t?0:Math.round(t=='ask'?FEED.by(e.r).r*ASKK*(e.b?.7:FINDS.THX[e.c||0]):worth(e)*(t=='own'?OWN:t=='np'?NP:ART))},
// шанс, що власник дізнається: уночі менший, ніж на базарі
 risk=(S,e)=>{const t=kind(S,e);return t=='ask'?.35:t=='own'?GRAM.risk(S,e.k)*QUIET:0},
 vow=(S,e)=>e.r&&S.req.some(q=>q.id==e.r&&GRAM.taken(q))?GRAM.lateCost(S):0,
 list=S=>S.home.map((e,i)=>({e,i,t:kind(S,e),p:price(S,e)})).filter(x=>x.p>0).sort((a,b)=>(b.t!='art'&&b.t!='np')-(a.t!='art'&&a.t!='np')||b.p-a.p);
function sell(S,i){const e=S.home[i];if(!e||!awake(S))return null;const t=kind(S,e);if(lim(t)&&left(S)<1)return null;const full=price(S,e);if(!full)return null;const r=risk(S,e),v=vow(S,e),ch=Math.random()<CHEAT,p=ch?Math.round(full*CUT):full;
 S.home.splice(i,1);S.money+=p;ACH.inc(S,'nt');if(lim(t))deal(S);
 if(t=='ask'){const a=FEED.by(e.r);if(v)GRAM.trust(S,-v,a.who+': обіцяну річ продано');GRAM.close(S,S.req.find(q=>q.id==e.r)||{id:e.r},'sold',{n:v});if(Math.random()<r)GRAM.leak(S,{k:e.k,c:e.c||0,p,who:a.who,sev:6,x:`${a.n}: @аквалангіст обіцяє знайти й повернути. А сьогодні я бачу свою річ у чужих руках. Кажуть, її продали вночі в порту. Як так?`})}
 else if(t=='own'&&Math.random()<r)GRAM.leak(S,{k:e.k,c:e.c||0,p});
 line(S,`${e.r?FEED.by(e.r).n:ITEMS[e.k].n}. Скільки даєш?`,1);line(S,ch?any(SAY.cheat):any(SAY[t=='ask'?'own':t]));line(S,ch?`У конверті лише ${p.toLocaleString('uk-UA')} ₴, решта нарізаний папір`:`Отримано ${p.toLocaleString('uk-UA')} ₴`,0,ch?'dn':'up');return{e,p,full,ch,v}}
function buyBox(S){const k=boxK(S),c=boxCost(k);if(!awake(S)||!S.bm.of||S.bm.of.b<1||S.money<c)return null;S.money-=c;S.bm.of.b--;const e=CRATE.make(k);S.home.push(e);S.found[k]=(S.found[k]||0)+1;line(S,ITEMS[k].n+'. Беру.',1);line(S,any(SAY.box));return e}
function buyMap(S){const o=S.bm.of&&S.bm.of.m;if(!awake(S)||!o||S.exp||S.money<mapCost(o))return null;S.money-=mapCost(o);S.exp=o;S.bm.of.m=null;S.bm.of.bm=1;line(S,'Карту беру.',1);line(S,any(SAY.map));return o}
// карта виявилась фальшивою
function empty(S){line(S,'Там порожньо!',1);line(S,SAY.empty[0]);S.bm.u=1}
// ---------- підробки зі скринь скупника ----------
const isFake=e=>CRATE.peek(e).tier>1&&((e.z*2654435761>>>0)%1000)/1000<FAKE;
// продаж речі без паперів на базарі: підробка спливає за кілька днів, і покупець усе розповість
function bazaar(S,e,p){if(e.nb&&e.fk)GRAM.leak(S,{k:e.k,c:e.c||0,p,sev:5,who:any(MUS.WHO),why:'продано підробку',x:`${ITEMS[e.k].n} від @аквалангіст: удома фарба злізла, а під нею клеймо майстерні з сусідньої вулиці. Я не сварюся, я просто показую фото.`})}
// ---------- збереження: старіші версії не знають потайної карти й цих скринь, тож запас лежить тут ----------
const pack=S=>({...S.bm,exp:S.exp&&S.exp.nt?S.exp:null,box:{ts:S.ts,L:S.home.filter(e=>ITEMS[e.k].night)}});
function adopt(S,o){const B=S.bm={...fresh(),...S.bm};if(!Array.isArray(B.c))B.c=[];if(B.exp&&!S.exp)S.exp=B.exp;if(B.box&&o&&B.box.ts!==o.ts)for(const e of B.box.L||[])if(!S.home.some(h=>h.k==e.k&&h.z===e.z))S.home.push(e);B.exp=B.box=null;sync(S)}
return{lim,WHO,KEEP,DEALS,CHEAT,FAKE,FMAP,OWN,ART,fresh,adopt,pack,sync,open,night,awake,left,day,kind,price,risk,vow,list,sell,boxK,boxCost,mapCost,buyBox,buyMap,empty,isFake,bazaar}})();
