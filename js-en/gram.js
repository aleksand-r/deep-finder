// «Deep Wave»: правила. Дописи людей, приватні прохання зі строком, подяки, скарги, довіра. Вигляд у gram-ui.js, тексти в gram-data.js.
// S.posts твої дописи; S.gr решта: w чужі дописи, n сповіщення, ev що станеться згодом, sold продане чуже, dm закриті розмови, h історія довіри, o лічильник, d останній оброблений день.
// Прохання S.req: n день появи, u останній день строку (є лише в тих, на які відгукнулись), v розмову відкрито, via з'явилось під дописом-подякою.
const GRAM=(()=>{
const any=L=>L[Math.random()*L.length|0],hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h},some=(L,n)=>{const a=[...L],o=[];while(n--&&a.length)o.push(a.splice(Math.random()*a.length|0,1)[0]);return o};
const fresh=()=>({w:[],n:[],ev:[],sold:[],dm:[],h:[],tw:[],o:1,d:0,first:0}),
 DAYS={shoal:8,ship:8},days=q=>DAYS[FEED.loc(FEED.by(q.id))]||6,TOP=100;
// ---------- репутація (шкала в rep.js): вправо за повернення, вліво за продане чуже й скандали; забуте лише зменшує довіру ('loss') ----------
function trust(S,n,why,e){const a=S.rep,d=REP.move(S,n,e);if(d){S.gr.h.unshift({n:d,x:why,d:S.day,b:a});S.gr.h.length=Math.min(S.gr.h.length,10)}return d}
// подяки за прохання щедріші назавжди, щойно досягнуто позначки
const mult=S=>[1,1.1,1.2,1.3][S.rk.c],
 lateCost=S=>3+Math.round(REP.city(S)*.05),lateT=S=>S.rep>0?'trust −'+Math.min(S.rep,lateCost(S)):'they won\'t forget it',shady=S=>S.rep<=-REP.AT[0],
 // подвійне життя: шанованій людині вірять, тож продане спливає рідше, зате б'є сильніше
 cover=S=>1-.6*REP.city(S)/TOP,blow=S=>Math.round(REP.city(S)*.4);
// ---------- сповіщення й дописи ----------
const id=S=>S.gr.o++;
// t: tag подяка, bad скарга, req прохання, rem нагадування, late строк минув, mile премія, chat відповідь
function note(S,t,who,x,to){S.gr.n.unshift({t,who,x,to,d:S.day,o:id(S),u:1});S.gr.n.length=Math.min(S.gr.n.length,24)}
const fame=w=>GTX.FAME[w]||Math.round(10**(1.1+(hash(w)%100)/42)),
 comms=(pools,n,skip)=>{const L=[...new Set(pools.flatMap((p,i)=>some(p,i?n:Math.ceil(n*.6))))].slice(0,n),F=some(GTX.FAN.filter(f=>f!=skip),L.length);return L.map((x,i)=>[F[i],x])};
function world(S,p){p.o=id(S);p.d=S.day;S.gr.w.unshift(p);S.gr.w=S.gr.w.slice(0,26);return p}
function town(S){const T=GTX.TOWN.filter(t=>FEED.opened(S,t.l)),L=T.filter(t=>!S.gr.tw.includes(t.id)),A=L.length?L:T.filter(t=>!S.gr.tw.slice(-Math.ceil(T.length*.7)).includes(t.id)),t=any(A.length?A:T);S.gr.tw=S.gr.tw.filter(i=>i!=t.id).concat(t.id);
 return world(S,{t:'town',tid:t.id,who:t.who,l:Math.round(t.f*(.8+Math.random()*.5)),m:some(GTX.FAN.filter(f=>f!=t.who),3).map((f,i)=>[f,t.c[i]])})}
// ---------- прохання ----------
const left=(S,q)=>q.u-S.day+1,taken=q=>q.u!=null,has=(S,i)=>S.home.concat(S.bag).some(e=>e.r==i),
 close=(S,q,e,x={})=>{S.req=S.req.filter(r=>r!=q);if(!S.past.includes(q.id))S.past.push(q.id);S.past=S.past.slice(-20);S.gr.dm=S.gr.dm.filter(c=>c.id!=q.id);S.gr.dm.unshift({id:q.id,e,d:S.day,...x});S.gr.dm.length=Math.min(S.gr.dm.length,8)};
function accept(S,q){q.u=S.day+days(q)-1;q.v=1;return q}
// відмовитися від нового можна вільно, від обіцяного коштує одну довіру
function refuse(S,q){const t=taken(q);if(t)trust(S,-1,FEED.by(q.id).who+': honest refusal','loss');close(S,q,t?'no':'skip')}
function late(S,q){const w=FEED.by(q.id).who,n=trust(S,-lateCost(S),w+': promise forgotten','loss');close(S,q,'late',{n:-n});note(S,'late',w,`the deadline passed${n?', trust −'+-n:''}.`,{c:q.id})}
// ---------- подяки: не щоразу й не одразу; перша точно, щоб гравець про них дізнався ----------
function thanks(S,who,k,c,b){if(S.gr.ev.filter(e=>e.t=='thx').length>2)return;const dear=GTX.DEAR.has(k),p=.3+(b?-.15:c>1?.25:c?.12:0)+(dear?.15:0);if(S.gr.first&&Math.random()>p)return;S.gr.first=1;
 const L=b?GTX.THX.brk:dear&&Math.random()<.6?GTX.THX.dear:c>1&&Math.random()<.65?GTX.THX.fix:GTX.THX.any;S.gr.ev.push({t:'thx',at:S.day+1+(Math.random()<.45?1:0),who,k,c:Math.max(1,c||0),b:b?1:0,x:any(L)})}
const owner=k=>any(GTX.OWNER[k].who);
function thxPost(S,e){const f=fame(e.who),N=ITEMS[e.k].n,m=comms([GTX.THXC],4,e.who),p=world(S,{t:'thx',who:e.who,k:e.k,c:e.c,x:e.x.replace('{N}',N),m,l:Math.round(f*(.05+Math.random()*.06)+S.fol*(.03+Math.random()*.04)+4+Math.random()*9),s:Math.round(6+Math.min(f*.011,40+S.fol*.12)+Math.random()*6)});
 // хтось із коментаторів просить про допомогу: нове прохання в приватні
 if(S.req.length<5&&Math.random()<.35){const q=FEED.one(S);if(q){q.via=p.o;const w=FEED.by(q.id).who;p.m.splice(2,0,[w,any(GTX.CHAIN)]);note(S,'req',w,'is asking for help in your messages.',{c:q.id})}}
 p.f=FEED.gain(S,p.s).n;note(S,'tag',e.who,`thanks you in a post. Followers +${p.f}.`,{p:p.o});return p}
// відповідь на подяку: підписники, вподобайки під коментарем, скромність додає довіри
function replyThx(S,p,i){if(p.r!=null)return null;const r=GTX.RTHX[i],k=r.k||(Math.random()<.5?2.4:.4),x=r.x[p.o%r.x.length];p.r=i;p.m.push([GTX.ME,x,1]);p.rl=Math.round((p.l*.2+5)*(k||1));p.m.push([p.who,i==1&&k<1?'I guess so...':any(['You\'re a marvel!','Big hugs!','Thank you again.'])]);const f=FEED.gain(S,Math.max(2,p.s*k)),t=r.tr?trust(S,r.tr,'Modest reply to a thank-you'):0;p.f+=f.n;return{n:f.n,g:f.g,t,k}}
// ---------- продане чуже: рішення кидається під час продажу, а правда спливає за кілька днів ----------
const risk=(S,k)=>GTX.OWNER[k]?Math.min(.9,GTX.OWNER[k].risk+Math.min(.22,Math.log10(1+S.fol)*.05))*cover(S):0;
function sold(S,e,p){if(!ITEMS[e.k].own)return 0;const n=trust(S,-1,ITEMS[e.k].n+': sold, had an owner');S.gr.sold.push({k:e.k,c:e.c||0,p,at:S.day+2+(Math.random()*3|0),hit:Math.random()<risk(S,e.k)?1:0});return n}
// річ за проханням продано вдень: обіцяне коштує довіри одразу, а на базарі власник помічає частіше, ніж уночі (NIGHT.risk .35)
// базарна ціна речі з прохання: трохи більша за подяку без надбавок за довіру і менша, ніж уночі (NIGHT 1.6)
const ASKB=1.2,askP=(e,c=e.c)=>Math.round(FEED.by(e.r).r*ASKB*(e.b?.7:FINDS.THX[c||0]));
const ASKR=.6,askR=S=>ASKR*cover(S),day_=(S,e)=>e.r?2+vow(S,e):ITEMS[e.k].own?1:0,vow=(S,e)=>e.r&&S.req.some(q=>q.id==e.r&&taken(q))?lateCost(S):0;
function soldAsk(S,e,p){const a=FEED.by(e.r),v=vow(S,e),n=-trust(S,-2-v,a.who+(v?': promised item sold':': requested item sold'));close(S,S.req.find(q=>q.id==e.r)||{id:e.r},'day',{n});if(Math.random()<askR(S))leak(S,{k:e.k,c:e.c||0,p,who:a.who,sev:6,x:`${a.n}: ${v?'@thediver promised to find and return it':'everyone saw my request for help, and so did @thediver'}. And today it's at the market with a price tag on it. How come?`});return n}
// leak: правда, яка точно спливе (продане вночі чуже, підробка); власника, текст і вагу можна задати
function leak(S,o){S.gr.sold.push({...o,at:S.day+2+(Math.random()*3|0),hit:1})}
function scandal(S,s){S.gr.sc=(S.gr.sc||0)+1;const o=s.x?s:GTX.OWNER[s.k],who=s.who||owner(s.k),loud=S.rep>=REP.AT[1],n=trust(S,-(o.sev+blow(S)),(loud?'Loud scandal. ':'')+who+': '+(s.why||'sold someone\'s item')),f=Math.round(S.fol*.03);S.fol-=f;const p=world(S,{t:'bad',who,k:s.k,c:s.c,x:o.x,p:s.p,n:-n,f:-f,m:comms([GTX.BADC],4,who),l:Math.round(20+S.fol*(.08+Math.random()*.08))});note(S,'bad',who,`${loud?'can\'t believe it was you. A loud scandal!':'is complaining about you.'} ${REP.Mv(S.rep-n,n)}${f?', followers −'+f:''}.`,{p:p.o})}
function replyBad(S,p,i){if(p.r!=null)return null;const r=GTX.RBAD[i];if(r.id=='pay'&&S.money<p.p)return null;p.r=i;p.m.push([GTX.ME,r.x,1]);p.rl=Math.round(p.l*(r.id=='pay'?.5:r.id=='sorry'?.25:.08)+3);const o={id:r.id,m:0,t:0,n:0};
 if(r.id=='pay'){S.money-=p.p;o.m=p.p;o.t=trust(S,Math.max(1,Math.ceil(p.n*.6)),p.who+': apology and refund');o.n=Math.round(-p.f*.6)}else if(r.id=='sorry')o.t=trust(S,Math.max(1,Math.ceil(p.n*.25)),p.who+': apology');else{o.t=trust(S,-2,p.who+': guilt denied');o.n=8+Math.round(S.fol*.012)}
 if(o.n>0)FEED.gain(S,o.n);for(const x of GTX.RBADC[r.id])p.m.push([any(GTX.FAN),x]);return o}
// ---------- новий ігровий день ----------
// строки обіцянок: рахуються за зануреннями, відпочинок на березі теж їх наближає (hurry)
function hurry(S){for(const q of S.req)if(taken(q))q.u--;dues(S)}
function dues(S){for(const q of[...S.req])if(taken(q)){const l=left(S,q),h=has(S,q.id),w=FEED.by(q.id).who;if(l<=(h?-2:0))late(S,q);else if(l<=1&&!q.w){q.w=1;q.v=q.sn=0;note(S,'rem',w,h?'is waiting for an item you already have.':'reminds you: one dive left.',{c:q.id})}}}
function day(S){const G=S.gr;dues(S);
 // за день спливає щонайбільше одна історія, решта чекає черги (не більше трьох), щоб стрічка не складалася з самих скарг
 const hit=G.sold.filter(s=>s.at<=S.day&&s.hit);if(hit[0])scandal(S,hit[0]);for(const s of hit.slice(1,4))s.at=S.day+1;G.sold=G.sold.filter(s=>s.at>S.day);
 for(const e of G.ev.filter(e=>e.at<=S.day))if(e.t=='thx')thxPost(S,e);G.ev=G.ev.filter(e=>e.at>S.day);
 if(Math.random()<.75)town(S);G.d=S.day}
// старе збереження: прохання вже обіцяні, тож дістають свіжий строк; дописи дістають номери. Дні, прожиті в старішій версії гри, строків не з'їдають
function adopt(S){S.gr={...fresh(),...S.gr};const G=S.gr,gap=G.d?S.day-G.d:0;
 for(const q of S.req){if(gap>0&&taken(q))q.u+=gap;if(q.n==null&&!taken(q)){q.u=S.day+7;q.n=S.day;q.v=1}}
 let m=Math.min(0,...S.posts.map(p=>p.o||0));for(const p of S.posts)if(p.o==null)p.o=--m;
 if(!G.d){for(let i=3;i>=0;i--){const p=town(S);p.d=S.day-(i+1>>1)}}G.d=S.day}
// ---------- що показати ----------
const trend=S=>{const L=GTX.TREND.filter(t=>t[0]!='vid'||S.gear.camera);return L[Math.floor(S.day/3)*7%L.length]},
 kind=e=>e.b?'brk':e.c>1?'fix':e.c?'cln':'raw',
 hot=(S,e)=>{const t=trend(S)[0];return t=='raw'?!e.c&&!e.b:t=='fix'?e.c>0&&!e.b:t=='art'?/art|val|uni/.test(FINDS.cat(S,e)):false},HOT=1.4;
const feed=S=>S.posts.concat(S.gr.w).sort((a,b)=>b.d-a.d||b.o-a.o),find=(S,o)=>S.posts.find(p=>p.o==o)||S.gr.w.find(p=>p.o==o),
 // сповіщення про лист, який ще не відкрито, вдруге не рахуємо: одна новина, одна цифра
 unread=S=>S.gr.n.filter(n=>n.u&&!(n.to&&(n.to.h&&RELIC.un(S)||n.to.n&&S.bm.u||n.to.c&&S.req.some(q=>q.id==n.to.c&&!q.v)))).length,
 // цифра на «Повідомленнях»: лише ті, що прийшли після останнього погляду на список. Рамки сторіс цифри не мають
 unDM=S=>S.req.filter(q=>!q.v&&!q.sn).length+(S.nw==1&&S.film.ord?1:0)+(S.bm.u==1?1:0)+(RELIC.un(S)&&S.hr.q.u!==2?1:0),seenDM=S=>{for(const q of S.req)q.sn=1;if(S.nw)S.nw=2;if(S.bm.u)S.bm.u=2},
 // чи відповів гравець: 0 ще ні, 1 так, undefined коли відповідати нема на що
 said=(S,n)=>{if(!n.to)return;if(n.to.p!=null){const p=find(S,n.to.p);return p&&(p.t=='thx'||p.t=='bad')?p.r==null?0:1:undefined}if(n.to.c){const q=S.req.find(q=>q.id==n.to.c);return q?taken(q)?1:0:undefined}};
return{fresh,world,trust,mult,TOP,shady,lateCost,lateT,cover,blow,hurry,day_,askR,note,days,left,taken,has,accept,refuse,close,thanks,owner,replyThx,risk,ASKR,askP,vow,sold,soldAsk,leak,replyBad,day,adopt,trend,kind,hot,HOT,feed,find,unread,unDM,seenDM,said,comms,fame,hash,any}})();
