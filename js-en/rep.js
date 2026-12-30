// Репутація: одна шкала від -100 (порт) через 0 до 100 (місто). S.rep має знак; праворуч її називаємо довірою, ліворуч портом.
// S.rk {c,p}: найвища позначка, якої гравець сягнув у місті й у порту. Відкрите на позначці лишається назавжди, від місця на шкалі зараз залежать лише ціни.
// S.lq: позначки, про які ще не показано картку.
const REP=(()=>{
const TOP=100,AT=[30,60,100],CITY=['Newcomer','Good Soul','Pride of the District','Town Legend'],PORT=['Newcomer','Smuggler','Shadow of the Pier','Phantom of the Docks'];
const sv=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,IC={c:sv('<path d="M12 20S4 15 4 9.500A4 4 0 0112 7a4 4 0 018 2.500C20 15 12 20 12 20z"/>'),p:sv('<path d="M2 16.200c2.200-1.500 4.300-2.200 5-2.300C7.200 9 8 5.400 10 5c.800 0 1.200.600 2 .600s1.200-.600 2-.600c2 .400 2.800 4 3 8.900.700.100 2.800.800 5 2.300-2.500 1.700-6 2.600-10 2.600s-7.500-.900-10-2.600z"/>'),o:sv('<path d="M12 5l7 7-7 7-7-7z"/>')};
const lv=v=>AT.filter(a=>v>=a).length,city=S=>Math.max(0,S.rep),port=S=>Math.max(0,-S.rep),side=r=>r>0?'c':r<0?'p':'o',
 name=r=>r<0?PORT[lv(-r)]:CITY[lv(r)],
 // словами, що означає рух: b місце на шкалі до нього
 // крок ліворуч за вчинок це плюс порту, а втрачена довіра (loss: строк, відмова, ціна квитка) лишається мінусом
 mv=(b,n,loss)=>n>0?b>=TOP?'trust is full':'trust\u00a0+'+n:n<0?loss?'trust\u00a0−'+-n:b<=-TOP?'docks: can\'t go any higher':'docks\u00a0+'+-n:'reputation unchanged',
 // те саме значком: сердечко або капелюх зі своїм плюсом
 st=(b,n)=>n>0&&b<TOP||n<0&&b>-TOP?`<span class="stp ${n>0?'c':'p'}">${IC[n>0?'c':'p']}+${Math.abs(n)}</span>`:mv(b,n),
 HB=IC.c.replace('<svg','<svg class="bi"'),HAT=IC.p.replace('<svg','<svg class="bi"'),
 Mv=(b,n)=>{const t=mv(b,n);return t[0].toUpperCase()+t.slice(1)};
// що дає позначка назавжди
const GIVE={c:['Rewards for requests are 10% bigger','Rewards for requests are 20% bigger','Rewards for requests are 30% bigger'],p:['Mr. Nobody cheats you on money half as often','Owners find out half as often, fewer fakes and fake maps','Mr. Nobody never cheats you again, and his chests are 15% cheaper']};
const badge=S=>IC[side(S.rep)]+Math.abs(S.rep),label=S=>`Reputation: ${name(S.rep)}, ${S.rep>0?'trust':S.rep<0?'docks':'in the middle,'} ${Math.abs(S.rep)}. Explanation`;
const X=r=>50+r/2,MARK=[[-100,PORT[3],1],[-60,PORT[2],0],[-30,PORT[1],1],[0,'Newcomer',0],[30,CITY[1],1],[60,CITY[2],0],[100,CITY[3],1]];
// шкала: назви через одну вгорі й унизу, щоб не наїжджали
const scale=S=>{const r=S.rep;return`<div class="rsc" role="img" aria-label="${label(S)}"><div class="rst_">${MARK.map(([a,n,d])=>{const k=a<0?S.rk.p>=lv(-a):a>0?S.rk.c>=lv(a):1;return`<span class="${d?'d':'u'}${a<0?' p':a>0?' c':''}${k?' y':''}${a==-100?' f':a==100?' l':''}" style="left:${X(a)}%"><b>${n}</b></span>`}).join('')}<i class="${side(r)}" style="left:${X(r)}%">${IC[side(r)]}</i></div></div>`};
// рух по шкалі; e: 'loss' лише втрата довіри, лівіше за середину не заводить
function move(S,n,e){const a=S.rep;let b=Math.max(-TOP,Math.min(TOP,a+n));if(e=='loss'&&n<0)b=a>0?Math.max(0,b):a;S.rep=b;
 for(const[k,v]of[['c',b],['p',-b]])while(S.rk[k]<lv(Math.max(0,v))){S.rk[k]++;S.lq.push(k+S.rk[k])}return b-a}
// старе збереження: колишня довіра стає правою половиною; хто мав найбільшу надбавку до подяк, той її не втрачає.
// Старіші версії гри не знають лівого боку, тому їм пишеться не менше нуля (rep), а справжнє місце лежить у rp
function adopt(S,o){if(S.rp!=null&&Math.max(0,S.rp)==S.rep)S.rep=S.rp;delete S.rp;S.rep=Math.max(-TOP,Math.min(TOP,Math.round(S.rep)||0));const old=!(o&&o.rk);S.rk={c:0,p:0,...S.rk};if(!Array.isArray(S.lq))S.lq=[];
 S.rk.c=Math.max(S.rk.c,lv(city(S)),old&&S.rep>=90?3:old&&S.rep>=70?2:0);S.rk.p=Math.max(S.rk.p,lv(port(S)));if(o&&o.gear&&old&&(o.seen||o.day>1))S.rnw=1}
const pack=S=>({rep:city(S),rp:S.rep});
return{TOP,AT,CITY,PORT,IC,GIVE,lv,city,port,side,name,mv,Mv,st,HB,HAT,badge,label,scale,move,adopt,pack}})();
