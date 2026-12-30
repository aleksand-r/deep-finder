// Чорний ринок: правила. Нічний скупник перехоплює гравця, коли той повертає чужу річ (tempt), або пише сам після першого продажу чужого.
// Після знайомства лишається назавжди: пише будь-коли, торгує лише вночі. Розмова в gram-ui.js, потайна карта веде до сховку (sites.js, тема cache).
// S.bm: k день знайомства, u нове повідомлення, c розмова [текст, моє, колір], of товар {d день, m карта, b скільки скринь},
// no скільки разів гравець відмовив, nq і np день і ціна останньої відмови, nd день, коли цінне вже рухало репутацію, pg і pn останній лист удень і вночі,
// exp і box запас для старіших версій гри (див. pack). Річ із домовленістю має e.dl = обіцяна ціна.
// Знахідка зі скрині скупника: nb без паперів, fk підробка. Гравець бачить лише nb.
// Скрині скупника: на дні їх немає. Закритою таку на базарі візьмуть дешевше, ніж вона коштує вночі.
Object.assign(ITEMS,{
 nbox1:{n:'Unmarked box',p:700,box:1,night:950,oc:1,metal:1,t:'They scraped off the label but left the lock.'},
 nbox2:{n:'Contraband chest',p:2900,box:1,night:3900,oc:1,metal:1,t:'Smells of fuel oil and other people\'s secrets.'},
 nbox3:{n:'Sealed chest',p:7600,box:1,night:10200,oc:1,metal:1,t:'The seal is real. Better not ask whose.'}
});
Object.assign(CRATE.KIND,{
 nbox1:{ch:[46,16,20,13,5],t:[['can','shoe','bottle'],['plate','silver','iron'],['clock','gramo'],['gold','dirk'],['sextant','cup']]},
 nbox2:{ch:[46,16,20,13,5],t:[['can','bottle','lure'],['msg','gramo','clock'],['compass','gold','dirk'],['sextant','sabre','amphora'],['cup','crown']]},
 nbox3:{ch:[46,16,20,13,5],t:[['can','bottle','lamp'],['nautil','dubloon','mask3'],['chrono','vase','spy'],['idol','ingot','cup'],['crown','astro','mech']]}
});
const NIGHT=(()=>{
const WHO='Mr. Nobody',OWN=1.8,NP=.75,ASKK=1.6,CUT=.55,QUIET=.3,ASKR=.35;
// що змінюють позначки в порту (назавжди): обман у ціні, підробки, фальшиві карти; з другої (Тінь причалу) власники дізнаються вдвічі рідше
const CHEAT=[.14,.07,.07,0],FAKE=[.25,.25,.12,.12],FMAP=[.2,.2,.1,.1],cheat=S=>CHEAT[S.rk.p],fake=S=>FAKE[S.rk.p],fmap=S=>FMAP[S.rk.p],
 // а місце на шкалі зараз міняє ціну: свого в порту цінують, а шановану людину ніхто не запідозрить
 // артефакти й цінне: частка від базарної ціни на різних водоймах, щоб темний шлях скрізь давав приблизно на 10-15 % більше (dark53.js)
 ART=S=>S.ocean?1.38:S.sea?1.24:1.36,
 bonus=S=>S.rep<0?1+Math.min(.12,-S.rep*.004):S.rep>=REP.AT[1]?1.06:1;
const any=L=>L[Math.random()*L.length|0];
const SAY={
 hi:['Good evening. I hear the town says all sorts of things about you. I like people like that.','I buy things and don\'t ask whose they are. I pay more than the market. Write after dark.'],
 back:['I hear people greet you in the street now. Let them. My door is open after dark.'],
 deal:['Deal. You have the item for now, I have the money. Come to the docks after dark.','And bring anything you\'d rather not explain at the market. I\'ll take it all at once.'],
 undo:['Changed your mind? It happens. I don\'t take offense, I take notes.'],
 all:['Now that\'s a bag. Put it down and don\'t look back.','I\'ll take it all. It\'s been a good night.','Whoa. The docks will remember you.'],
 own:['Nice piece. I don\'t see a name on it.','I\'ll take it. We never met.','Someone will be very upset. Not us.'],art:['I have a buyer for this who asks no questions.','I\'ll take it. No papers needed.','By morning it will be far away.'],
 np:['Oh, I know this one. Let\'s just say I know where it came from.','Back home again. No matter, I\'ll sell it once more.'],
 cheat:['Count it at home, not here. It\'s cold here.','Here\'s the envelope. Don\'t open it in front of people.'],
 map:['It\'s a clean spot, even the fishermen keep quiet about it.','Burn the map once you\'ve memorized it.'],box:['I don\'t know what\'s inside. If I did, it would cost twice as much.','Open it far from the docks.'],
 empty:['Empty, you say? The sea is so unreliable. No refunds, of course.']};
const fresh=()=>({k:0,u:0,c:[],of:null,no:0,nq:0,np:0,nd:0,pg:0,pn:0,exp:null,box:null}),grn=n=>'₴'+Math.round(n).toLocaleString('en-US');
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
function agree(S,e,p){e.dl=p;line(S,`${nm(e)}. ${grn(p)}, and we've never met.`);meet(S,SAY.deal)}
const refuse=(S,p)=>{const B=S.bm;B.no++;B.nq=S.day;B.np=p},undo=S=>{line(S,SAY.undo[0]);S.bm.u=1},nm=e=>e.r?FEED.by(e.r).n:ITEMS[e.k].n;
// новий день. Повертає 1, коли скупник озвався сам: гравець уже продав чуже або порт про нього чув
function day(S){const B=S.bm;if(!B.k){if(!S.gr.ws&&S.rep>-10)return 0;meet(S,SAY.hi);GRAM.note(S,'night',WHO,'is messaging you. No signature.',{n:1});return 1}
 stock(S);call(S);return 0}
// нагадування: удень зрідка, коли назбиралось, уночі щоразу, коли є що віддати
const plu=n=>n==1?'item':'items';
function call(S){const B=S.bm;if(!B.k)return;const L=bag(S),n=L.length,m=L.reduce((a,x)=>a+x.p,0);if(!n)return;
 if(night(S)){if(B.pn==S.dn)return;B.pn=S.dn;line(S,`I'm at the docks until dawn. ${n} ${plu(n)}, ${grn(m)}. Bring it.`);B.u=1;GRAM.note(S,'night',WHO,`is waiting at the docks until dawn. Offers ${grn(m)} for your ${n} ${plu(n)}.`,{n:1})}
 else if(n>2&&S.day-B.pg>3&&Math.random()<.4){B.pg=S.day;line(S,`I hear you've collected something: ${n} ${plu(n)}. I'll give you ${grn(m)} for the lot. I'll be waiting for you at night.`);B.u=1;GRAM.note(S,'night',WHO,'has business with you and will be waiting at night.',{n:1})}}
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
 S.home.splice(i,1);S.money+=p;ACH.inc(S,'nt');if(h&&!q)GRAM.trust(S,-h,v?FEED.by(e.r).who+': promised item sold':'Docks: '+nm(e).toLowerCase());
 if(t=='ask'){const a=FEED.by(e.r);GRAM.close(S,S.req.find(q=>q.id==e.r)||{id:e.r},'sold',{n:h});if(Math.random()<r)GRAM.leak(S,{k:e.k,c:e.c||0,p,who:a.who,sev:6,x:`${a.n}: @thediver ${v?'promises to find and return it':'sees my request for help, just like everyone else'}. And today I see it in someone else's hands. They say it was sold at night at the docks. How come?`})}
 else if(t=='own'&&Math.random()<r)GRAM.leak(S,{k:e.k,c:e.c||0,p});
 if(!q){line(S,`${nm(e)}. How much?`,1);line(S,ch?any(SAY.cheat):any(SAY[t=='ask'?'own':t]));line(S,ch?`Only ${grn(p)} in the envelope, the rest is cut paper`:`Received ${grn(p)}`,0,ch?'dn':'up')}return{e,p,full,ch,h}}
function sellAll(S){if(!awake(S))return null;const L=bag(S).map(x=>x.e),o={n:0,p:0,ch:0,h:0};for(const e of L){const r=sell(S,S.home.indexOf(e),1);if(!r)continue;o.n++;o.p+=r.p;o.h+=r.h;if(r.ch)o.ch++}if(!o.n)return null;if(o.n>9)S.ac.n10=1;
 if(o.h)GRAM.trust(S,-o.h,`Docks: ${o.n} ${plu(o.n)} in one night`);line(S,`${o.n} ${plu(o.n)}. Take it all.`,1);line(S,any(SAY.all));line(S,`Received ${grn(o.p)}${o.ch?`, ${o.ch} ${o.ch>1?'envelopes':'envelope'} had cut paper inside`:''}`,0,o.ch?'dn':'up');return o}
function buyBox(S){const k=boxK(S),c=boxCost(S,k);if(!awake(S)||!S.bm.of||S.bm.of.b<1||S.money<c)return null;S.money-=c;S.bm.of.b--;const e=CRATE.make(k);S.home.push(e);S.found[k]=(S.found[k]||0)+1;line(S,ITEMS[k].n+'. I\'ll take it.',1);line(S,any(SAY.box));return e}
function buyMap(S){const o=S.bm.of&&S.bm.of.m;if(!awake(S)||!o||S.exp||S.money<mapCost(o))return null;S.money-=mapCost(o);S.exp=o;S.bm.of.m=null;S.bm.of.bm=1;line(S,'I\'ll take the map.',1);line(S,any(SAY.map));return o}
// карта виявилась фальшивою
function empty(S){line(S,'It\'s empty!',1);line(S,SAY.empty[0]);S.bm.u=1}
// ---------- підробки зі скринь скупника ----------
const isFake=(S,e)=>CRATE.peek(e).tier>1&&((e.z*2654435761>>>0)%1000)/1000<fake(S);
// продаж речі без паперів на базарі: підробка спливає за кілька днів, і покупець усе розповість
function bazaar(S,e,p){if(e.nb&&e.fk)GRAM.leak(S,{k:e.k,c:e.c||0,p,sev:5,who:any(MUS.WHO),why:'sold a fake',x:`${ITEMS[e.k].n} from @thediver: at home the paint peeled off, and underneath was the stamp of a workshop one street over. I'm not making a scene, I'm just posting a photo.`})}
// ---------- збереження: старіші версії не знають потайної карти й цих скринь, тож запас лежить тут ----------
const pack=S=>({...S.bm,exp:S.exp&&S.exp.nt?S.exp:null,box:{ts:S.ts,L:S.home.filter(e=>ITEMS[e.k].night)}});
function adopt(S,o){const B=S.bm={...fresh(),...S.bm};if(!Array.isArray(B.c))B.c=[];if(B.exp&&!S.exp)S.exp=B.exp;if(B.box&&o&&B.box.ts!==o.ts)for(const e of B.box.L||[])if(!S.home.some(h=>h.k==e.k&&h.z===e.z))S.home.push(e);B.exp=B.box=null;
 // до v53 він зникав, коли довіра зростала (q), і рахував угоди за ніч (n)
 if(B.q){B.u=1;line(S,SAY.back[0])}delete B.q;delete B.w;delete B.n}
return{WHO,OWN,cheat,fake,fmap,bonus,fresh,adopt,pack,open,night,awake,meet,tempt,agree,refuse,undo,day,call,kind,price,risk,vow,hit,list,bag,sell,sellAll,boxK,boxCost,mapCost,buyBox,buyMap,empty,isFake,bazaar}})();
