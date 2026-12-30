// Репутація: одна шкала від -100 (порт) через 0 до 100 (місто). S.rep має знак; праворуч її називаємо довірою, ліворуч портом.
// S.rk {c,p}: найвища позначка, якої гравець сягнув у місті й у порту. Відкрите на позначці лишається назавжди, від місця на шкалі зараз залежать лише ціни.
// S.lq: позначки, про які ще не показано картку.
const REP=(()=>{
const TOP=100,AT=[30,60,100],CITY=['Новенький','Добра душа','Гордість району','Легенда міста'],PORT=['Новенький','Контрабандист','Тінь причалу','Привид порту'];
const sv=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,IC={c:sv('<path d="M12 20S4 15 4 9.500A4 4 0 0112 7a4 4 0 018 2.500C20 15 12 20 12 20z"/>'),p:sv('<path d="M20 14.800A8.500 8.500 0 019.200 4 8.500 8.500 0 1020 14.800z"/>'),o:sv('<path d="M12 5l7 7-7 7-7-7z"/>')};
const lv=v=>AT.filter(a=>v>=a).length,city=S=>Math.max(0,S.rep),port=S=>Math.max(0,-S.rep),side=r=>r>0?'c':r<0?'p':'o',
 name=r=>r<0?PORT[lv(-r)]:CITY[lv(r)],
 // словами, що означає рух: b місце на шкалі до нього
 mv=(b,n)=>n>0?b>=TOP?'довіра повна':b<0?'порт\u00a0−'+n:'довіра\u00a0+'+n:n<0?b<=-TOP?'порт: вище нікуди':b>0?'довіра\u00a0−'+-n:'порт\u00a0+'+-n:'репутація без змін',
 Mv=(b,n)=>{const t=mv(b,n);return t[0].toUpperCase()+t.slice(1)};
// що дає позначка назавжди
const GIVE={c:['Подяки за прохання більші на 10 %','Подяки за прохання більші на 20 %','Подяки за прохання більші на 30 %'],p:['Пан Ніхто дурить із грішми вдвічі рідше','Власники дізнаються вдвічі рідше, менше підробок і фальшивих карт','Пан Ніхто більше не дурить, а його скрині дешевші на 15 %']};
const badge=S=>IC[side(S.rep)]+Math.abs(S.rep),label=S=>`Репутація: ${name(S.rep)}, ${S.rep>0?'довіра':S.rep<0?'порт':'посередині,'} ${Math.abs(S.rep)}. Пояснення`;
const X=r=>50+r/2,MARK=[[-100,PORT[3],1],[-60,PORT[2],0],[-30,PORT[1],1],[0,'Новенький',0],[30,CITY[1],1],[60,CITY[2],0],[100,CITY[3],1]];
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
return{TOP,AT,CITY,PORT,IC,GIVE,lv,city,port,side,name,mv,Mv,badge,label,scale,move,adopt,pack}})();
