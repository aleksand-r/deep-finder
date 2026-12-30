// Музей: правила. Зала, стенди, експонати, квитки, хайп, настрій відвідувачів і торги. Вигляд у mus3d.js, екран у mus-ui.js.
// S.mu: o відкрито, lv зала, st куплені стенди, ex експонати за місцями (знахідка або null), up покращення, pr ціна квитка,
// h хайп, nd день останньої новинки, g скільки днів поспіль задорого, ad день останніх торгів, log останні дні, sum усього зароблено.
// Експонати лежать лише тут, не в S.home, тож їх не зачепить продаж гуртом, а старіші версії гри поле mu зберігають, не показуючи.
const MUS=(()=>{
const OPEN=15000,
 HALL=[{n:'Кімната на причалі',cap:40,pl:4,c:0},{n:'Портова зала',cap:110,pl:7,c:90000},{n:'Велика галерея',cap:240,pl:11,c:450000},{n:'Морський музей',cap:480,pl:16,c:1600000},{n:'Музей на «Атланті»',cap:900,pl:20,c:0}],
 // п'ята зала не купується: вона є, коли піднято «Атлант» (raise.js). У збереженні лишається куплений рівень
 lv=S=>S.ra&&S.ra.a.done?4:S.mu.lv,
 // ціна кожного наступного стенда; перші два йдуть разом із залою
 STAND=[0,0,3000,5000,14000,18000,24000,48000,56000,64000,72000,95000,110000,125000,140000,160000,180000,200000,220000,240000],
 UP={light:{n:'Освітлення',v:['лампа під стелею','світло на кожен стенд','театральне світло'],c:[24000,180000],t:'Експонати видно краще, і люди готові платити більше'},
  bench:{n:'Лавки й гардероб',v:['немає','лавки','лавки, гардероб і кав\'ярня'],c:[18000,140000],t:'Людям зручніше, і в залу вміщується більше'},
  sign:{n:'Вивіска й афіші',v:['табличка на дверях','світна вивіска','афіші по всьому місту'],c:[28000,220000],t:'Більше людей дізнається про музей'}},
 LIGHT=[1,1.12,1.25],ROOM=[1,1.15,1.3],SIGN=[1,1.15,1.35],DECAY=.62,COND=[.55,.8,1,1.08],
 // набір збирається з будь-яких трьох речей списку
 SETS=[['pir','Піратський скарб','chest trove dubloon crown gold cup ingot sabre cannon'],['nav','Каюта капітана','compass sextant spy astro chrono wheel rynda dirk'],['old','Давні часи','amphora vase ammon tooth idol mech meteor figure'],['home','Старе містечко','lamp jug iron plate clock gramo skate silver shoe'],['sea','Дари моря','rapana pearl nautil bpearl float mask3 crystal msg']].map(([id,n,k])=>({id,n,k:k.split(' ')}));
const fresh=()=>({o:0,lv:0,st:0,ex:[],up:{light:0,bench:0,sign:0},pr:40,h:0,nd:0,g:0,ad:-1,log:[],sum:0,q:0});
const list=S=>S.mu.ex.filter(Boolean),can=e=>!!e&&!e.j&&!e.nb&&!ITEMS[e.k].box&&!FINDS.owned(e),free=S=>{for(let i=0;i<S.mu.st;i++)if(!S.mu.ex[i])return i;return-1};
// наскільки річ приваблює людей
const draw=e=>Math.sqrt(ITEMS[e.k].p)*(e.b?.35:COND[e.c||0]);
const sets=S=>{const K=new Set(list(S).filter(e=>!e.b).map(e=>e.k));return SETS.map(s=>({...s,have:s.k.filter(k=>K.has(k)).length})).map(s=>({...s,ok:s.have>2}))};
// зібрані колекції зі скринь (uniq.js) мають власні вітрини й не займають стендів; оздоби дають найважчі досягнення (ach.js)
const cols=S=>UNIQ.full(S),deco=S=>typeof ACH=='undefined'?[]:ACH.decor(S);
// друга така сама річ цікава лише на третину
function appeal(S){const C={};let a=0;for(const e of list(S).sort((a,b)=>draw(b)-draw(a))){a+=draw(e)*(C[e.k]?.35:1);C[e.k]=1}return a*(1+.12*sets(S).filter(s=>s.ok).length+.14*cols(S).length+.03*deco(S).length+.02*RELIC.cnt(S,'c'))*LIGHT[S.mu.up.light]*(lv(S)>3?1.15:1)}
// скільки людям не шкода заплатити; хайп підіймає межу
const fair=S=>{const a=appeal(S);return a?(15+Math.pow(a,.69)*1.1)*(1+.6*S.mu.h):0},cap=S=>Math.round(HALL[lv(S)].cap*ROOM[S.mu.up.bench]);
const posts=S=>Math.min(5,S.posts.filter(p=>p.t!='mile'&&p.d>S.day-5).length);
const ratio=S=>{const f=fair(S);return f?S.mu.pr/f:9},keep=r=>1/(1+Math.pow(r/1.25,3.2));
// скільки людей хоче прийти за день
function want(S,mo=mood(S).v){const a=appeal(S);if(!a)return 0;return(24+3.4*Math.sqrt(S.fol))*a/(a+150)*(.8+.09*posts(S))*SIGN[S.mu.up.sign]*(1+S.mu.h)*keep(ratio(S))*(.7+.006*mo)}
// ---------- настрій ----------
// кожна причина: v скільки додає чи забирає, say що кажуть люди, tip що зробити, act кнопка [дія, напис]
function mood(S){const M=S.mu,L=list(S),F=[],add=(id,v,n,say,tip,act)=>F.push({id,v,n,say,tip,act});if(!L.length)return{v:0,F:[{id:'none',v:-99,n:'Порожня зала',say:'А дивитися ні на що?',tip:'Постав на стенд першу знахідку.',act:['hall','До стендів']}]};
 const r=ratio(S),hot=M.h>.25;
 if(r<.7)add('price',14,'Ціна квитка','За такі гроші? Прийду ще й з онуками!');else if(r<1.05)add('price',8,'Ціна квитка','Варте кожної гривні.');else if(r<1.25)add('price',-6,'Ціна квитка','Трохи дорогувато.','Опусти ціну на кілька гривень або покажи новинку в стрічці.',['ticket','До ціни']);else if(r<1.45)add('price',-18,'Ціна квитка','Дорого як на таке.','Опусти ціну: людей прийде більше.',['ticket','До ціни']);else add('price',-34,'Ціна квитка','Це грабунок, а не музей!','Опусти ціну зараз, бо погані відгуки знижують довіру.',['ticket','До ціни']);
 // свіжий хайп приводить натовп, і це не вина власника: штраф за тісняву менший
 const ld=want(S,60)/cap(S);if(ld>1.12)add('crowd',-Math.round(Math.min(24,(ld-1)*(hot?14:24))+3),'Черга й тіснота','Стояли годину, а всередині не повернутися.',lv(S)<3||M.up.bench<2?'Розшир залу, додай лавки або підніми ціну, поки черга велика.':'Підніми ціну, поки черга велика.',['grow','Розширити']);else if(ld<.85)add('crowd',5,'Простір','Нікого не штовхаєш, усе видно.');
 const dirt=L.filter(e=>!e.c&&!e.b).length,brk=L.filter(e=>e.b).length,raw=L.filter(e=>e.c==1&&!e.b).length;
 if(dirt+brk)add('cond',-Math.min(24,dirt*8+brk*9),brk&&!dirt?'Зламані експонати':'Брудні експонати',brk&&!dirt?'Уламки? Серйозно?':'Під намулом нічого не видно.',(brk?'Заміни зламане цілим. ':'')+(dirt?'Забери брудне в майстерню й відмий.':''),['hall','До стендів']);else if(raw>L.length/2)add('cond',-3,'Не все полагоджено','Гарне, але пошарпане.','Полагоджені речі подобаються більше.',['hall','До стендів']);else add('cond',9,'Доглянуті експонати','Як щойно з майстерні!');
 const em=M.st-L.length;if(em>=Math.max(2,M.st/2))add('empty',-11,'Порожні стенди',`Половина стендів порожня.`,'Постав на них знахідки.',['hall','До стендів']);else if(!em&&M.st>2)add('empty',5,'Усі стенди зайняті','Є на що подивитися.');
 const nd=S.day-M.nd;if(nd<=3)add('new',11,'Є новинка','Такого я ще не бачив!');else if(nd>13)add('new',-16,'Давно нічого нового','Те саме, що й минулого місяця.','Постав нову знахідку або зміни експозицію.',['hall','До стендів']);else if(nd>7)add('new',-7,'Нічого нового','Я тут уже все знаю.','Постав нову знахідку, люди чекають.',['hall','До стендів']);
 const st=sets(S).filter(s=>s.ok);if(st.length)add('sets',Math.min(14,st.length*7),'Повні набори',"Цілий набір разом, оце колекція!");
 const cl=cols(S).length;if(cl)add('cols',Math.min(12,3+cl*3),cl>1?'Унікальні колекції':'Унікальна колекція','Такого більше ніде не побачиш!');
 if(M.lv&&!M.up.bench)add('seat',-5,'Ніде присісти','Ноги гудуть, а лавок немає.','Постав лавки в «Розвитку».',['grow','До лавок']);else if(M.up.bench)add('seat',M.up.bench*5,'Зручно',M.up.bench>1?'Кава біля вітрин, що ще треба?':'Є де присісти.');
 if(M.lv&&!M.up.light)add('light',-4,'Темнувато','Табличку не прочитати.','Додай світло на стенди в «Розвитку».',['grow','До світла']);else if(M.up.light)add('light',M.up.light*4,'Гарне світло','Усе сяє!');
 return{v:Math.max(2,Math.min(r>=1.45?38:r>=1.25?60:100,58+F.reduce((a,f)=>a+f.v,0))),F:F.sort((a,b)=>a.v-b.v)}}
const FACE=[[80,'У захваті'],[62,'Задоволені'],[45,'Нормально'],[28,'Незадоволені'],[0,'Обурені']],face=v=>FACE.findIndex(f=>v>=f[0]);
// ---------- дії ----------
function open(S){if(S.mu.o||!S.lake||S.money<OPEN)return false;S.money-=OPEN;S.mu.o=1;S.mu.st=2;S.mu.nd=S.day;return true}
function put(S,e,i=free(S)){const M=S.mu;if(i<0||i>=M.st||M.ex[i]||!can(e))return false;const h=S.home.indexOf(e);if(h<0)return false;S.home.splice(h,1);M.ex[i]=e;
 // новинка рахується, коли такої речі в залі ще не показували; недавній допис про неї теж додає уваги
 M.seen=M.seen||{};if(!M.seen[e.k]){M.seen[e.k]=1;M.nd=S.day}if(e.sd!=null&&S.day-e.sd<3&&!e.ms){e.ms=1;hype(S,.5*buzz(e))}return true}
function take(S,i){const e=S.mu.ex[i];if(!e)return null;S.mu.ex[i]=null;S.home.push(e);return e}
const next={stand:S=>S.mu.st<HALL[lv(S)].pl?STAND[S.mu.st]:0,hall:S=>HALL[lv(S)+1]?HALL[lv(S)+1].c:0,up:(S,k)=>UP[k].c[S.mu.up[k]]||0};
function buy(S,k){const c=k=='stand'?next.stand(S):k=='hall'?next.hall(S):next.up(S,k);if(!c||S.money<c)return 0;S.money-=c;if(k=='stand')S.mu.st++;else if(k=='hall')S.mu.lv++;else S.mu.up[k]++;return c}
const pstep=p=>p<100?5:p<300?10:20;function price(S,d){const p=S.mu.pr,n=d>0?p+pstep(p):p-pstep(p-1);S.mu.pr=Math.max(5,Math.min(900,n));return S.mu.pr}
// ---------- хайп ----------
const buzz=e=>.3+draw(e)/170,hype=(S,n)=>{S.mu.h=Math.min(2,S.mu.h+n)};
// допис про експонат: можна показати й те, що вже було у стрічці до виставки
const showable=(S,e)=>S.mu.ex.includes(e)&&(!e.s||!e.ms);
// публікація: хайп і перша черга, яка платить нинішню ціну одразу. Тому ціну підіймають до допису
function publish(S,e,hot){if(!S.mu.o||!S.mu.ex.includes(e))return null;const rep=!!e.s;e.ms=1;hype(S,buzz(e)*(hot?1.4:1)*(rep?.6:1));return wave(S,.4)}
function wave(S,k){const w=want(S)*k,n=Math.round(Math.min(cap(S)*.6,w)),m=n*S.mu.pr;S.money+=m;S.mu.sum+=m;S.mu.w=[S.day,(S.mu.w&&S.mu.w[0]==S.day?S.mu.w[1]:0)+m];return{n,m,r:ratio(S)}}
function film(S){if(S.mu.o&&list(S).length)hype(S,.3)}
// ---------- день ----------
function day(S){const M=S.mu;if(!M.o)return null;const L=list(S);if(!L.length){M.log.unshift({d:S.day,n:0,a:0,m:0,v:0});M.log.length=Math.min(M.log.length,7);return{empty:1}}
 const md=mood(S),r=ratio(S),w=want(S)*(.9+Math.random()*.2),n=Math.round(Math.min(cap(S),w)),a=Math.max(0,Math.round(w)-n),m=n*M.pr,f=Math.round(n*.045*(r<.7?1.8:1)*(.4+md.v/100));
 S.money+=m;M.sum+=m;M.log.unshift({d:S.day,n,a,m,v:md.v});M.log.length=Math.min(M.log.length,7);const g=FEED.gain(S,f),o={n,a,m,f:g.n,md,r,t:0,warn:0},top=L.slice().sort((x,y)=>draw(y)-draw(x))[0];
 // задорого без новинки: перший день попередження, далі погані відгуки з'їдають довіру
 if(r>1.4&&n>2){M.g++;if(M.g>1){o.t=GRAM.trust(S,r>1.9?-3:r>1.6?-2:-1,'Музей: квитки задорогі','loss');const p=GRAM.world(S,{t:'rev',who:GRAM.any(GTX.FAN),k:top.k,c:top.c||0,x:GRAM.any(['Музей @аквалангіст. Заплатив, подивився, пошкодував. Ціна кусається більше, ніж акула.','Ходили всією родиною до @аквалангіст. За такі гроші чекали на тронну залу.','@аквалангіст, експонати гарні, а ціна ні. Вдруге не піду.']),m:GRAM.comms([['Теж так подумав.','Оце ціни!','Зачекаю, поки подешевшає.','А мені сподобалось, але дорого.']],3),l:Math.round(8+S.fol*.03)});GRAM.note(S,'bad',p.who,`пише, що квитки в музей задорогі. ${o.t?'Довіра −'+-o.t+'.':''}`,{p:p.o})}else o.warn=1}else M.g=0;
 // задоволені люди хвалять музей, але не щодня
 if(md.v>=78&&n>14&&S.day-(M.q||0)>5&&Math.random()<.4){M.q=S.day;o.t=GRAM.trust(S,1,'Музей: люди задоволені');const p=GRAM.world(S,{t:'rev',who:GRAM.any(GTX.FAN),k:top.k,c:top.c||0,x:GRAM.any(['Нарешті дісталися музею @аквалангіст. Стояла біля однієї вітрини пів години. Ідіть!','Музей @аквалангіст: сходіть, поки квитки ще є. Син тепер теж хоче пірнати.','У залі @аквалангіст пахне морем. Повернуся з друзями.']),m:GRAM.comms([['Теж хочу!','Були, підтверджую.','А черга велика?','Беру квиток на суботу.']],3),l:Math.round(14+S.fol*.06)});GRAM.note(S,'tag',p.who,`хвалить твій музей. ${o.t?REP.Mv(S.rep-o.t,o.t)+'.':''}`,{p:p.o})}
 M.h=M.h<.06?0:Math.round(M.h*DECAY*100)/100;return o}
// ---------- торги ----------
// Покупці мають приховану межу. Вища довіра приводить багатших. Зала має запал: він тане, а кожна ставка його підіймає.
// Рахунок «раз, два» підганяє тих, хто вагається; вдариш зарано, і вища ставка не прозвучить. Холодна зала забирає ставки назад.
const WHO=['Колекціонер Лев','Пані Аделаїда','Капітан Ярош','Антиквар Марко','Архітекторка Соля','Кавовар Дем\'ян','Меценатка Орися','Доктор Шум'],PORT=['Сірий капелюх','Пані в чорному','Мовчазний гість','Пані з темним шарфом','Пан із причалу','Незнайомець'],guests=S=>[0,2,3,4][S.rk.p],auctionable=S=>S.mu.o&&S.mu.ad!=S.day,
 minStart=v=>round(v*.4),round=x=>{const q=x<500?10:x<5000?50:x<20000?100:x<100000?500:1000;return Math.max(q,Math.round(x/q)*q)};
function auction(S,v,start,step,rnd=Math.random,mul=1){const norm=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(6.2832*rnd()),mean=(.79+.0031*REP.city(S)+.1*Math.min(1,S.mu.h))*mul,n0=Math.min(8,4+Math.floor(REP.city(S)/30)+(start<v*.7?1:0)),W=WHO.slice(),
  // гості з порту: їх тим більше, що вища позначка в порту. Гаманці в них як у містян із такою самою позначкою
  pn=guests(S),n=Math.min(8,pn+Math.max(2,n0-(pn>>1))),pm=(.79+.0031*[0,30,60,100][S.rk.p]+.1*Math.min(1,S.mu.h))*mul,Q=PORT.slice(),at=new Set();while(at.size<pn)at.add(rnd()*n|0);
 const B=[...Array(n)].map((_,i)=>{const p=at.has(i);return{i,n:p?Q.splice(rnd()*Q.length|0,1)[0]:W.splice(rnd()*W.length|0,1)[0],pt:p?1:0,lim:v*(p?pm:mean)*Math.exp(norm()*.2),st:'idle',t:0,out:0}});
 const A={v,start,step,cur:0,lead:null,cnt:0,heat:Math.max(.42,Math.min(.95,1.15-.55*start/v)),t:0,B,hist:[],pause:2,talk:2,quiet:0,end:null,ev:[],cd:.8,cool:0,lift:0};
 const ask=()=>A.lead?A.cur+A.step:A.start,able=b=>!b.out&&b!=A.lead&&b.lim>=ask(),emit=(k,b,x)=>A.ev.push({k,b,x});
 const think=(b,d,real)=>{if(b.st!='idle'||b.out||b==A.lead)return;b.st='think';b.t=d;b.real=real;emit('think',b)};
 function bid(b){const jump=A.lead&&rnd()<.07&&b.lim>=A.cur+A.step*2;A.hist.push([A.lead,A.cur]);A.cur=A.lead?A.cur+A.step*(jump?2:1):A.start;A.lead=b;A.cnt=0;A.cool=0;A.heat=Math.min(1,A.heat+.14*Math.exp(-A.hist.length/20));A.cd=.45+rnd()*.5;emit('bid',b,jump)}
 function tick(dt){if(A.end)return;A.t+=dt;
  if(A.quiet>0){A.quiet-=dt;if(A.quiet<=0){A.quiet=0;const b=B.filter(b=>!b.out&&b!=A.lead&&b.lim<ask()&&b.lim*1.14>=ask()).sort((x,y)=>y.lim-x.lim)[0];if(b&&rnd()<.35+.45*A.heat){b.lim=ask()*1.005;b.st='idle';think(b,.5+rnd()*.7,1);emit('dare',b)}else{A.heat-=.12;emit('flat')}}}
  else A.heat-=dt*(A.lead?.030:.042);A.heat=Math.max(0,A.heat);A.cd-=dt;
  for(const b of B){if(b.out||b==A.lead)continue;if(b.st=='think'){b.t-=dt;if(b.t<=0){b.st='idle';if(b.real&&able(b)&&A.cd<=.4)bid(b);else if(b.real&&able(b))think(b,.4,1);else if(b.lim<ask()&&rnd()<.6){b.out=1;emit('pass',b)}else emit('no',b)}continue}
   if(A.quiet||A.cd>0)continue;if(able(b)){if(rnd()<dt*.42*(.25+A.heat))think(b,.5+rnd()*1.1,1)}else if(rnd()<dt*(b.lim*1.1<ask()?.16:.05)){if(b.lim*1.1<ask()){b.out=1;emit('pass',b)}else think(b,.7+rnd(),0)}}
  if(A.lead&&A.heat<.13&&!A.quiet){A.cool+=dt;if(A.cool>2.6){A.cool=0;const b=A.lead;b.out=1;const[l,c]=A.hist.pop();A.cnt=0;emit('back',b);A.lead=l&&!l.out?l:null;A.cur=A.lead?c:0;if(!A.lead&&!B.some(b=>!b.out&&b.lim>=A.start))finish(0)}}
  if(!A.lead&&A.heat<=.02)finish(0)}
 function finish(ok){A.end=ok?{ok:1,m:A.cur,b:A.lead}:{ok:0};emit('end')}
 return Object.assign(A,{ask,tick,
  // молоток: раз, два, продано
  call(){if(A.end||!A.lead||A.quiet)return;if(A.cnt==2){finish(1);return}A.cnt++;emit('call',null,A.cnt);const p=A.cnt==1?.5:.8;for(const b of B)if(able(b)&&rnd()<p)think(b,.5+rnd()*1.3,1);A.heat-=.03},
  hush(){if(A.end||!A.lead||!A.pause||A.quiet)return;A.pause--;A.quiet=2.6;A.cnt=0;emit('hush')},
  tale(){if(A.end||!A.talk||A.quiet)return;A.talk--;A.cnt=0;A.heat=Math.min(1,A.heat+.24);for(const b of B)if(!b.out)b.lim*=1.025;emit('tale')},
  // ніхто не ставить: можна знизити старт
  drop(){if(A.end||A.lead)return;A.start=round(A.start*.85);A.heat=Math.max(A.heat,.34);emit('drop')},stop(){if(!A.end&&!A.lead)finish(0)}})}
function sold(S,e,m){const i=S.mu.ex.indexOf(e);if(i<0)return null;S.mu.ex[i]=null;S.money+=m;S.mu.asum=(S.mu.asum||0)+m;return i}
function adopt(S,ents){const f=fresh(),o=S.mu||{};S.mu={...f,...o,up:{...f.up,...o.up},ex:[],log:o.log||[]};S.mu.lv=Math.max(0,Math.min(3,S.mu.lv|0));(o.ex||[]).forEach((e,i)=>{const q=e&&ents([e])[0];S.mu.ex[i]=q||null});return S.mu}
return{cols,deco,lv,WHO,PORT,guests,OPEN,HALL,STAND,UP,SETS,fresh,adopt,list,can,free,draw,sets,appeal,fair,cap,want,ratio,mood,FACE,face,open,put,take,next,buy,price,showable,publish,film,day,auction,auctionable,minStart,round,sold,buzz}})();
