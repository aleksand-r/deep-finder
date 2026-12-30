// Чорний ринок: правила. Нічний скупник перехоплює гравця, коли той повертає чужу річ (tempt), або пише сам після першого продажу чужого.
// Після знайомства лишається назавжди: пише будь-коли, торгує лише вночі. Розмова в gram-ui.js, потайна карта веде до сховку (sites.js, тема cache).
// S.bm: k день знайомства, u нове повідомлення, c розмова [текст, моє, колір], of товар {d день, m карта, b скільки скринь},
// no скільки разів гравець відмовив, nq і np день і ціна останньої відмови, nd день, коли цінне вже рухало репутацію, pg і pn останній лист удень і вночі,
// exp і box запас для старіших версій гри (див. pack). Річ із домовленістю має e.dl = обіцяна ціна.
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
const WHO='Пан Ніхто',OWN=1.8,NP=.75,ASKK=1.6,CUT=.55,QUIET=.3,ASKR=.35;
// що змінюють позначки в порту (назавжди): обман у ціні, підробки, фальшиві карти; з другої (Тінь причалу) власники дізнаються вдвічі рідше
const CHEAT=[.14,.07,.07,0],FAKE=[.25,.25,.12,.12],FMAP=[.2,.2,.1,.1],cheat=S=>CHEAT[S.rk.p],fake=S=>FAKE[S.rk.p],fmap=S=>FMAP[S.rk.p],
 // а місце на шкалі зараз міняє ціну: свого в порту цінують, а шановану людину ніхто не запідозрить
 // артефакти й цінне: частка від базарної ціни на різних водоймах, щоб темний шлях скрізь давав приблизно на 10-15 % більше (dark53.js)
 ART=S=>S.ocean?1.38:S.sea?1.24:1.36,
 bonus=S=>S.rep<0?1+Math.min(.12,-S.rep*.004):S.rep>=REP.AT[1]?1.06:1;
const any=L=>L[Math.random()*L.length|0];
const SAY={
 hi:['Доброї ночі. Кажуть, у місті про тебе говорять різне. Мені такі люди подобаються.','Я купую речі й не питаю, чиї вони. Плачу більше, ніж базар. Пиши, коли стемніє.'],
 back:['Кажуть, із тобою тепер вітаються на вулиці. Нехай вітаються. Мої двері відчинені, як стемніє.'],
 deal:['Домовились. Річ поки в тебе, гроші в мене. Приходь у порт, як стемніє.','І прихопи все, що не хочеш пояснювати на базарі. Заберу разом.'],
 undo:['Передумав? Буває. Я не ображаюсь, я рахую.'],
 all:['Оце так торба. Поклади й не озирайся.','Забираю все. Гарна була ніч.','Ого. Порт тебе запам\'ятає.'],
 own:['Гарна річ. Імені на ній я не бачу.','Беру. Ми з тобою не бачились.','Хтось дуже засмутиться. Не ми.'],art:['Для такого в мене є покупець без зайвих питань.','Беру. Паперів не треба.','До ранку це буде вже далеко.'],
 np:['О, знайома річ. Скажімо так, я знаю, звідки вона.','Повернулась додому. Нічого, продам ще раз.'],
 cheat:['Перерахуй удома, не тут. Тут холодно.','Тримай конверт. Не відкривай при людях.'],
 map:['Місце чисте, про нього мовчать навіть рибалки.','Карту спали, коли запам\'ятаєш.'],box:['Що всередині, не знаю. А якби знав, коштувала б удвічі більше.','Відкривай подалі від порту.'],
 empty:['Порожньо, кажеш? Море таке ненадійне. Гроші я, звісно, не повертаю.']};
const fresh=()=>({k:0,u:0,c:[],of:null,no:0,nq:0,np:0,nd:0,pg:0,pn:0,exp:null,box:null}),grn=n=>Math.round(n).toLocaleString('uk-UA')+' ₴';
const line=(S,x,me,cl)=>{S.bm.c.push([x,me?1:0,cl||'']);S.bm.c=S.bm.c.slice(-8)};
const open=S=>!!S.bm.k,night=S=>S.tod==3,awake=S=>open(S)&&night(S);
// ---------- товар: оновлюється кожні три занурення ----------
const boxK=S=>S.ocean?'nbox3':S.sea?'nbox2':'nbox1',boat=S=>S.sea&&S.gear.boat>0;
function stock(S){const B=S.bm;if(B.of&&S.day-B.of.d<3&&(B.of.m||!boat(S)||B.of.bm))return;const L=Object.keys(EXPS).filter(k=>!ITEMS[k].big||S.gear.winch),nw=L.filter(k=>!S.found[k]);
 B.of={d:S.day,b:Math.random()<.4?2:1,m:boat(S)?{k:any(nw.length?nw:L),m:1,t:3,nt:1,s:1+Math.random()*9000|0,fk:Math.random()<fmap(S)?1:0}:null}}
const mapCost=o=>Math.round(EXPS[o.k]*1.1/100)*100,boxCost=(S,k)=>Math.round(ITEMS[k].night*(S.rk.p>2?.85:1)/10)*10;
// ---------- знайомство й листи ----------
function meet(S,L){const B=S.bm;B.k=S.day;B.u=1;L.forEach(x=>line(S,x));stock(S)}
// перехоплення: якою ціною він спокушає замість повернення; null, коли мовчить. Перше повернення проходить спокійно.
// Після відмови пробує ще раз на дорожчій речі, після другої більше не нав'язується
function tempt(S,e){const B=S.bm;if(B.k||!e||e.dl||!(e.r||ITEMS[e.k].own)||(S.ac.ret||0)<1||B.no>1)return null;const p=price(S,e);if(!p||B.no&&!(S.day-B.nq>=3&&p>B.np||S.day-B.nq>=8))return null;return p}
function agree(S,e,p){e.dl=p;line(S,`${nm(e)}. ${grn(p)}, і ми не знайомі.`);meet(S,SAY.deal)}
const refuse=(S,p)=>{const B=S.bm;B.no++;B.nq=S.day;B.np=p},undo=S=>{line(S,SAY.undo[0]);S.bm.u=1},nm=e=>e.r?FEED.by(e.r).n:ITEMS[e.k].n;
// новий день. Повертає 1, коли скупник озвався сам: гравець уже продав чуже або порт про нього чув
function day(S){const B=S.bm;if(!B.k){if(!S.gr.ws&&S.rep>-10)return 0;meet(S,SAY.hi);GRAM.note(S,'night',WHO,'пише тобі в приватні. Без підпису.',{n:1});return 1}
 stock(S);call(S);return 0}
// нагадування: удень зрідка, коли назбиралось, уночі щоразу, коли є що віддати
const plu=n=>{const d=n%100,u=n%10;return d>10&&d<15?'речей':u==1?'річ':u>1&&u<5?'речі':'речей'};
function call(S){const B=S.bm;if(!B.k)return;const L=bag(S),n=L.length,m=L.reduce((a,x)=>a+x.p,0);if(!n)return;
 if(night(S)){if(B.pn==S.dn)return;B.pn=S.dn;line(S,`Я в порту до світанку. ${n} ${plu(n)}, ${grn(m)}. Неси.`);B.u=1;GRAM.note(S,'night',WHO,`чекає в порту до світанку. За твої ${n} ${plu(n)} дасть ${grn(m)}.`,{n:1})}
 else if(n>2&&S.day-B.pg>3&&Math.random()<.4){B.pg=S.day;line(S,`Чую, у тебе назбиралось: ${n} ${plu(n)}. Дам ${grn(m)} за все. Чекатиму на тебе вночі.`);B.u=1;GRAM.note(S,'night',WHO,'має до тебе справу й чекатиме вночі.',{n:1})}}
// ---------- що й за скільки він бере. ----------
const kind=(S,e)=>ITEMS[e.k].box||e.j||ITEMS[e.k].q!=null&&!e.r?'':e.r?'ask':ITEMS[e.k].own?'own':e.b?'':e.nb?'np':/art|val|uni/.test(FINDS.cat(S,e))?'art':'';
const worth=e=>ITEMS[e.k].p*(e.b?FRAIL.SCRAP:WORTH[e.c||0])*(e.hand&&e.c>1?1.1:1),
 price=(S,e)=>{const t=kind(S,e);return!t?0:Math.max(e.b?0:e.dl||0,Math.round((t=='ask'?FEED.by(e.r).r*ASKK*(e.b?.7:FINDS.THX[e.c||0]):worth(e)*(t=='own'?OWN:t=='np'?NP:ART(S)))*bonus(S)))},
// шанс, що власник дізнається: уночі менший, ніж на базарі
 risk=(S,e)=>{const t=kind(S,e);return t=='ask'?ASKR*GRAM.cover(S)*(S.rk.p>1?.5:1):t=='own'?GRAM.risk(S,e.k)*QUIET*(S.rk.p>1?.5:1):0},
 vow=(S,e)=>e.r&&S.req.some(q=>q.id==e.r&&GRAM.taken(q))?GRAM.lateCost(S):0,
 hit=(S,e)=>{const t=kind(S,e);return t=='ask'?3+vow(S,e):t=='own'?2:0},
 list=S=>S.home.map((e,i)=>({e,i,t:kind(S,e),p:price(S,e)})).filter(x=>x.p>0).sort((a,b)=>!!b.e.dl-!!a.e.dl||(b.t!='art'&&b.t!='np')-(a.t!='art'&&a.t!='np')||b.p-a.p),
 // «віддати все»: усе, крім унікального зі скринь, бо його краще вести на торги
 bag=S=>list(S).filter(x=>!ITEMS[x.e.k].col);
// q: гуртом, розмову й репутацію підсумує sellAll
function sell(S,i,q){const e=S.home[i];if(!e||!awake(S))return null;const t=kind(S,e),full=price(S,e);if(!full)return null;const r=risk(S,e),v=vow(S,e),ch=!e.dl&&Math.random()<cheat(S),p=ch?Math.round(full*CUT):full;let h=hit(S,e);
 if(!h&&t=='art'&&S.bm.nd!=S.day){S.bm.nd=S.day;h=1}
 S.home.splice(i,1);S.money+=p;ACH.inc(S,'nt');if(h&&!q)GRAM.trust(S,-h,v?FEED.by(e.r).who+': обіцяну річ продано':'Порт: '+nm(e).toLowerCase());
 if(t=='ask'){const a=FEED.by(e.r);GRAM.close(S,S.req.find(q=>q.id==e.r)||{id:e.r},'sold',{n:h});if(Math.random()<r)GRAM.leak(S,{k:e.k,c:e.c||0,p,who:a.who,sev:6,x:`${a.n}: @аквалангіст ${v?'обіцяє знайти й повернути':'бачить прохання про допомогу, як і всі'}. А сьогодні я бачу свою річ у чужих руках. Кажуть, її продали вночі в порту. Як так?`})}
 else if(t=='own'&&Math.random()<r)GRAM.leak(S,{k:e.k,c:e.c||0,p});
 if(!q){line(S,`${nm(e)}. Скільки даєш?`,1);line(S,ch?any(SAY.cheat):any(SAY[t=='ask'?'own':t]));line(S,ch?`У конверті лише ${grn(p)}, решта нарізаний папір`:`Отримано ${grn(p)}`,0,ch?'dn':'up')}return{e,p,full,ch,h}}
function sellAll(S){if(!awake(S))return null;const L=bag(S).map(x=>x.e),o={n:0,p:0,ch:0,h:0};for(const e of L){const r=sell(S,S.home.indexOf(e),1);if(!r)continue;o.n++;o.p+=r.p;o.h+=r.h;if(r.ch)o.ch++}if(!o.n)return null;if(o.n>9)S.ac.n10=1;
 if(o.h)GRAM.trust(S,-o.h,`Порт: ${o.n} ${plu(o.n)} за ніч`);line(S,`${o.n} ${plu(o.n)}. Забирай усе.`,1);line(S,any(SAY.all));line(S,`Отримано ${grn(o.p)}${o.ch?`, у ${o.ch} ${o.ch>1?'конвертах':'конверті'} був нарізаний папір`:''}`,0,o.ch?'dn':'up');return o}
function buyBox(S){const k=boxK(S),c=boxCost(S,k);if(!awake(S)||!S.bm.of||S.bm.of.b<1||S.money<c)return null;S.money-=c;S.bm.of.b--;const e=CRATE.make(k);S.home.push(e);S.found[k]=(S.found[k]||0)+1;line(S,ITEMS[k].n+'. Беру.',1);line(S,any(SAY.box));return e}
function buyMap(S){const o=S.bm.of&&S.bm.of.m;if(!awake(S)||!o||S.exp||S.money<mapCost(o))return null;S.money-=mapCost(o);S.exp=o;S.bm.of.m=null;S.bm.of.bm=1;line(S,'Карту беру.',1);line(S,any(SAY.map));return o}
// карта виявилась фальшивою
function empty(S){line(S,'Там порожньо!',1);line(S,SAY.empty[0]);S.bm.u=1}
// ---------- підробки зі скринь скупника ----------
const isFake=(S,e)=>CRATE.peek(e).tier>1&&((e.z*2654435761>>>0)%1000)/1000<fake(S);
// продаж речі без паперів на базарі: підробка спливає за кілька днів, і покупець усе розповість
function bazaar(S,e,p){if(e.nb&&e.fk)GRAM.leak(S,{k:e.k,c:e.c||0,p,sev:5,who:any(MUS.WHO),why:'продано підробку',x:`${ITEMS[e.k].n} від @аквалангіст: удома фарба злізла, а під нею клеймо майстерні з сусідньої вулиці. Я не сварюся, я просто показую фото.`})}
// ---------- збереження: старіші версії не знають потайної карти й цих скринь, тож запас лежить тут ----------
const pack=S=>({...S.bm,exp:S.exp&&S.exp.nt?S.exp:null,box:{ts:S.ts,L:S.home.filter(e=>ITEMS[e.k].night)}});
function adopt(S,o){const B=S.bm={...fresh(),...S.bm};if(!Array.isArray(B.c))B.c=[];if(B.exp&&!S.exp)S.exp=B.exp;if(B.box&&o&&B.box.ts!==o.ts)for(const e of B.box.L||[])if(!S.home.some(h=>h.k==e.k&&h.z===e.z))S.home.push(e);B.exp=B.box=null;
 // до v53 він зникав, коли довіра зростала (q), і рахував угоди за ніч (n)
 if(B.q){B.u=1;line(S,SAY.back[0])}delete B.q;delete B.w;delete B.n}
return{WHO,OWN,cheat,fake,fmap,bonus,fresh,adopt,pack,open,night,awake,meet,tempt,agree,refuse,undo,day,call,kind,price,risk,vow,hit,list,bag,sell,sellAll,boxK,boxCost,mapCost,buyBox,buyMap,empty,isFake,bazaar}})();
