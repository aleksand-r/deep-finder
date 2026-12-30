// Працівники майстерні. Черга = знахідки в S.home з полем j ('w' миє, 'r' лагодить), pr = відпрацьовані секунди, ch = після миття передати реставраторці.
// Платня раз на ігровий день, лише коли є робота. Не вистачає грошей: майстер чекає, речі лишаються в черзі.
const CREW=(()=>{
const W={
 w:{n:'Тарас',d:'Тарасу',role:'помічник, відмиває знахідки',about:'Студент річкового технікуму, 19 років. Миє все, до чого дотягнеться, і наспівує.',did:'відмив',pay:[60,110,180],sec:[50,32,20],learn:[1500,4500],
  say:['Під намулом знайшов ще один намул. Але потім стало гарно!','Щітка вже знає мене на ім\'я.','Оце воно під водою лежало? Не вірю.']},
 r:{n:'Пані Віра',d:'пані Вірі',role:'реставраторка, лагодить чисті речі',about:'Тридцять років у музеї. Каже, що кожна річ сама підказує, де в неї болить.',did:'полагодила',pay:[260,460,800],sec:[130,85,55],learn:[4000,12000],
  say:['Не поспішаю, зате тримається.','Тут була тріщина. Тепер це її секрет.','Гарна робота старих майстрів. Я лише допомогла.']}},
 fresh=()=>({w:0,r:0,day:0,ok:'',log:{w:[],r:[]}}),lv=(S,k)=>S.team[k],Q=(S,k)=>S.home.filter(e=>e.j==k).sort((a,b)=>!!b.pr-!!a.pr),busy=(S,k)=>Q(S,k).length||k=='r'&&S.home.some(e=>e.j=='w'&&e.ch);
// платня раз на ігровий день тим, у кого є робота; хто отримав її в меню, працює за неї й під час наступного занурення
function pay(S){const t=S.team;let n=0;if(t.day!=S.day){t.day=S.day;t.ok='';t.log={w:[],r:[]};t.wait=''}for(const k of['w','r'])if(t[k]&&!t.ok.includes(k)&&busy(S,k)){const c=W[k].pay[t[k]-1];t.wait=(t.wait||'').replace(k,'');if(S.money>=c){S.money-=c;t.ok+=k;n+=c}else t.wait+=k}return n}
// у меню робота йде втричі повільніше, ніж поки гравець пливе або пірнає: швидкі гроші має давати власна праця
const MENU=1/3;let idle=0;
// true, коли щось змінилося й меню треба оновити. Платню беремо не одразу, щоб можна було передумати
function menu(S,dt,done){if(!busy(S,'w')&&!busy(S,'r')){idle=0;return false}if((idle+=dt)<3)return false;const p=pay(S);let n=0;tick(S,dt*MENU,(k,e)=>{n++;done(k,e)});return p>0||n>0}
function tick(S,dt,done){const t=S.team;for(const k of['w','r']){if(!t[k]||!t.ok.includes(k))continue;const e=Q(S,k)[0];if(!e)continue;e.pr=(e.pr||0)+dt;if(e.pr<W[k].sec[t[k]-1])continue;delete e.pr;delete e.j;{const f=FRAIL.risk(S,e,k)>0,b=FRAIL.roll(S,e,k);if(f)ACH.broke(S,b);if(b){(t.log.b=t.log.b||[]).push(e.k);done(k,e);continue}}if(k=='w'){e.c=Math.max(1,e.c);if(e.ch&&t.r&&S.gear.tools)e.j='r';delete e.ch}else e.c=S.gear.tools>1||t.r>2?3:2;t.log[k].push(e.k);done(k,e)}}
function give(S,e){const t=S.team;delete e.pr;delete e.ch;if(!e.c&&t.w){e.j='w';if(t.r&&S.gear.tools)e.ch=1}else if(e.c==1&&t.r&&S.gear.tools)e.j='r'}
const can=(S,e)=>!e.j&&!e.b&&!ITEMS[e.k].box&&(e.c==0&&S.team.w||e.c==1&&S.team.r&&S.gear.tools),back=e=>{delete e.j;delete e.pr;delete e.ch};
return{W,fresh,pay,tick,menu,give,can,back,Q,busy,part:(S,k)=>{const e=Q(S,k)[0];return e?(e.pr||0)/W[k].sec[S.team[k]-1]:0}}})();
