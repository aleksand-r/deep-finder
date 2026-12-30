// Знахідки: категорії, поділ списку, швидкий продаж і довіра за повернення.
// Категорія залежить від стадії гри: що далі, то дорожчі речі стають брухтом. Гравець може посунути межу сам (S.scrap).
const FINDS=(()=>{
// старовинне й рідкісне; решта ділиться за ціною
const ART=new Set('silver gold chest gramo clock compass dirk spy amphora wheel helmet msg sextant rynda sabre cup cannon crown dubloon mask3 chrono vase idol trove ammon tooth candel meteor ingot astro figure mech'.split(' ')),
 CAT=[['own','Повернути власникам'],['box','Замкнені скрині'],['uni','Унікальні зі скринь'],['art','Артефакти'],['val','Цінні'],['com','Звичайні'],['scr','Брухт']],
 ST=[['box','Замкнені скрині'],['fix','Полагоджені'],['cln','Відмиті'],['raw','У намулі'],['job','У майстрів'],['brk','Зламані']],
 MODE={cat:'за видом',st:'за станом',no:'разом'},STEP=[0,60,150,300,600,1000,2000,4000];
const stage=S=>S.ocean?3:S.sea?2:S.lake?1:0,
 limit=S=>S.scrap!=null?S.scrap:[0,60,300,1000][stage(S)],
 owned=e=>!!(e.r||ITEMS[e.k].q!=null||ITEMS[e.k].own),
 cat=(S,e)=>{const p=ITEMS[e.k].p;return ITEMS[e.k].box?'box':ITEMS[e.k].col?'uni':owned(e)?'own':e.b||p<limit(S)?'scr':ART.has(e.k)?'art':p>=[200,400,1000,3000][stage(S)]?'val':'com'},
 state=e=>ITEMS[e.k].box?'box':e.b?'brk':e.j?'job':e.c>1?'fix':e.c==1?'cln':'raw',
 mode=S=>MODE[S.grp]?S.grp:'cat',next=S=>{const L=Object.keys(MODE);S.grp=L[(L.indexOf(mode(S))+1)%L.length]};
// групи для списку: [ключ, назва, речі]
const groups=(S,L)=>{const m=mode(S);if(m=='no')return[['no','',L]];return(m=='cat'?CAT:ST).map(([k,n])=>[k,n,L.filter(([e])=>(m=='cat'?cat(S,e):state(e))==k)]).filter(g=>g[2].length)};
// гуртом продається те, що нікому не належить і не в руках у майстра. Речі без паперів (nb, із нічної скрині) й унікальні з колекцій продаються лише по одній. Черга до майстра рахується лише у «продати все» та у своїй групі, не як відмите
const free=e=>!owned(e)&&!(e.j&&e.pr)&&!e.nb&&!ITEMS[e.k].col;
const pick=(S,k)=>{const f=k=='all'?e=>!ITEMS[e.k].box:k=='cln'?e=>state(e)=='cln':k=='rdy'?e=>state(e)=='fix':e=>mode(S)=='cat'?'g'+cat(S,e)==k:'g'+state(e)==k;return S.home.filter(e=>free(e)&&f(e))};
// «повернути все»: речі власників, крім тих, що в майстрів. raw ті, які ще можна відмити чи полагодити заради довіри
const better=e=>ITEMS[e.k].q==null&&!e.b&&(e.c||0)<2;
const back=S=>{const L=S.home.filter(e=>!ITEMS[e.k].box&&owned(e)&&!e.dl),all=L.filter(e=>!e.j),raw=all.filter(better);return{all,raw,rdy:all.filter(e=>!better(e)),job:L.length-all.length}};
// крок межі брухту: d = 1 або -1
const shift=(S,d)=>{const v=limit(S);S.scrap=(d>0?STEP.find(x=>x>v):STEP.filter(x=>x<v).pop())??v};
// довіра за повернення: відмите +2, полагоджене +3, брудне, зламане й речі місцевих історій +1
const trust=(e,c=e.c)=>ITEMS[e.k].q!=null||e.b?1:1+Math.min(2,c||0),
 GIFT=[1,1.4,2,2.4],THX=[1,1.15,1.35,1.5];
return{MODE,STEP,limit,owned,cat,state,mode,next,groups,free,pick,back,shift,trust,GIFT,THX}})();
