// Досягнення. Нове: рядок у ROWS або ACH.add([...]) з будь-якого файла, завантаженого перед game.js. Решту (плашка, сторінка, нагорода, зарахування) зроблено.
// id, n назва, t що зробити, i іконка (ключ речі або 'g:спорядження'), ok(S) умова, p(S) поступ [є, треба] (тоді ok не потрібен),
// m гроші, f підписники, h підказка прихованого (доки не здобуто, видно лише її), dec {at, k} оздоба в музеї: cl, cr задні кути, wl, wr бічні стіни; k модель.
// S.ach {id: день}, S.ac лічильники: ret повернено, brk поломок поспіль, dp найбільша глибина, air скільки разів скінчилось повітря, nt угод із Паном Ніхто,
// S.aw=1: старе збереження, усе вже зроблене зараховується одним повідомленням.
const ACH=(()=>{
const cnt=S=>Object.values(S.found).reduce((a,n)=>a+(+n||0),0),quests=S=>S.quest+(S.lq-5)+(S.sq-10)+(S.oq-15),album=S=>Object.keys(ITEMS).filter(k=>!ITEMS[k].col&&!ITEMS[k].rel&&!ITEMS[k].night&&S.found[k]).length,ALB=()=>Object.keys(ITEMS).filter(k=>!ITEMS[k].col&&!ITEMS[k].rel&&!ITEMS[k].night).length,
 // скільки зароблено за всю гру: гроші в кишені плюс усе, що вже куплено
 sum=(L,n)=>L.slice(0,n).reduce((a,b)=>a+b,0),worth=S=>{const M=S.mu;return S.money+RA.spent(S)+Object.keys(GEAR).reduce((a,k)=>a+sum(GEAR[k].c,S.gear[k]||0),0)+['w','r'].reduce((a,k)=>a+sum(CREW.W[k].learn,Math.max(0,S.team[k]-1)),0)+(S.ocean?OCEAN.money:0)+(M.o?MUS.OPEN+sum(MUS.STAND,M.st)+MUS.HALL.slice(0,M.lv+1).reduce((a,h)=>a+h.c,0)+Object.entries(MUS.UP).reduce((a,[k,u])=>a+sum(u.c,M.up[k]),0):0)},
 returned=S=>Math.max(S.ac.ret||0,quests(S)+S.past.length),
 // найбільша глибина; у старих збереженнях про неї кажуть знахідки
 deep=S=>Math.max(S.ac.dp||0,...Object.keys(S.found).map(k=>{const o=ITEMS[k];return!o||o.w||o.wl||o.ws?0:o.wo?o.od[0]:o.wa?o.ad[0]:0}));
const ROWS=[
 {id:'first',n:'First Catch',t:'Bring your first item up from the bottom',i:'keys',ok:S=>cnt(S)>0,m:50},
 {id:'back1',n:'Good Soul',t:'Return a lost item to its owner',i:'phone',ok:S=>returned(S)>0,m:100},
 {id:'fix1',n:'Good as New',t:'Repair a find with your own hands',i:'g:tools',ok:S=>!!S.ac.fix||S.home.concat(MUS.list(S)).some(e=>e.hand),m:300},
 {id:'box1',n:'Curiosity Won',t:'Open a locked chest',i:'crate1',ok:S=>S.bxn>0,m:200},
 {id:'lake',n:'Village Underwater',t:'Reach the lake',i:'sign',ok:S=>S.lake,m:300},
 {id:'d20',n:'Ears Popping',t:'Dive to 20 meters',i:'helmet',p:S=>[deep(S),20,' m'],m:500},
 {id:'sea',n:'Salty Spray',t:'Reach the sea',i:'rapana',ok:S=>S.sea,m:800},
 {id:'boat',n:'Your Own Captain',t:'Buy a boat',i:'g:boat',ok:S=>S.gear.boat>0,m:1000},
 {id:'alb20',n:'Budding Collector',t:'Unlock 20 items in the album',i:'coin',p:S=>[album(S),20],m:1500},
 {id:'mus',n:'Do Not Touch',t:'Open your own museum',i:'amphora',ok:S=>S.mu.o,m:1500},
 {id:'film',n:'Action! Cut!',t:'Edit a video about the deep',i:'g:camera',ok:S=>S.film.n>0,m:1500},
 {id:'auc',n:'Going, Going, Gone!',t:'Sell an item at auction',i:'cup',ok:S=>S.mu.asum>0,m:2000},
 {id:'ocean',n:'Big Water',t:'Reach the ocean',i:'nautil',ok:S=>S.ocean,m:3000},
 {id:'d60',n:'Where It Gets Dark',t:'Dive to 60 meters',i:'g:dsuit',p:S=>[deep(S),60,' m'],m:3000},
 {id:'col1',n:'Everything on the Shelf',t:'Complete a full chest collection',i:'musbox',p:S=>{const k=UNIQ.KS.map(s=>[UNIQ.have(S,s),UNIQ.SET[s].k.length]).sort((a,b)=>b[0]/b[1]-a[0]/a[1])[0];return k},m:4000},
 {id:'sub',n:'Crab on Duty',t:'Buy the submersible',i:'g:sub',ok:S=>S.gear.sub>0,m:5000},
 {id:'ret50',n:'Fifty Thank-Yous',t:'Return 50 items to their owners',i:'watch',p:S=>[returned(S),50],m:8000},
 {id:'fol8',n:'Social Star',t:'Reach 8,000 followers',i:'g:camera',p:S=>[S.fol,8000],m:8000},
 {id:'trust',n:'Welcome in Every Home',t:'Become a Town Legend',i:'locket',p:S=>[S.rk.c>2?GRAM.TOP:REP.city(S),GRAM.TOP],m:15000},
 {id:'mil',n:'First Million',t:'Earn ₴1,000,000 in total',i:'ingot',p:S=>[worth(S),1e6,'₴'],f:800},
 {id:'d300',n:'Bottom of the World',t:'Go down to 300 meters',i:'anchor',p:S=>[deep(S),300,' m'],m:20000,dec:{at:'cl',k:'anchor'}},
 {id:'quests',n:'Not One “I Forgot”',t:'Fulfill every request from the locals',i:'rynda',p:S=>[quests(S),QUESTS.length],m:20000,dec:{at:'wr',k:'rynda'}},
 {id:'alball',n:'Album to the Last Page',t:'Unlock every item in the album',i:'wheel',p:S=>[album(S),ALB()],m:30000,dec:{at:'wl',k:'wheel'}},
 {id:'colall',n:'Lord of the Chests',t:'Complete every chest collection',i:'crate4',p:S=>[UNIQ.count(S),UNIQ.all.length],m:40000,dec:{at:'cr',k:'helmet'}},
 {id:'hr3',n:'Part-Time Historian',t:'Hand three historic items to the state',i:'sword',p:S=>[RELIC.cnt(S,'c'),3],m:12000},
 // приховані
 {id:'p_smug',n:'Not Through the Front Gate',t:'Become a Smuggler',i:'g:boat',h:'The docks have ranks of their own',ok:S=>S.rk.p>0,m:1500},
 {id:'p_n10',n:'A Good Night',t:'Sell Mr. Nobody ten items in one night',i:'nbox2',h:'Collect by day, and by night...',ok:S=>S.ac.n10,m:3000},
 {id:'p_n50',n:'Regular Customer',t:'Make 50 night deals',i:'g:torch',h:'Someone already knows your footsteps on the pier',ok:S=>S.ac.nt>49,m:6000},
 {id:'p_two',n:'Double Life',t:'Become both a Good Soul and a Smuggler',i:'locket',h:'One name by day, another by night',ok:S=>S.rk.c>0&&S.rk.p>0,m:4000},
 {id:'p_hr3',n:'In No Catalog',t:'Give three historic items to the stranger',i:'bulava',h:'The museum has empty shelves, and someone has full ones',ok:S=>RELIC.cnt(S,'p')>2,m:12000},
 {id:'p_top',n:'Ask No Names',t:'Become the Phantom of the Docks',i:'crown',h:'They only speak of you in whispers',ok:S=>S.rk.p>2,m:15000},
 {id:'p_fin',n:'Secret Patron',t:'Open the floating museum at midnight',i:'compass',h:'An opening nobody advertised',ok:S=>S.ra.a.done&&S.ra.a.dk,m:20000},
 {id:'h_can',n:'Bottom Cleaner',t:'Pick up 15 tin cans and don\'t give up',i:'can',h:'Somebody has to clean this up',ok:S=>S.found.can>=15,m:500},
 {id:'h_brk',n:'Bull in a China Shop',t:'Break three items in a row',i:'glasses',h:'Butterfingers today',ok:S=>S.ac.bk,m:500},
 {id:'h_air',n:'Air Is for the Weak',t:'Run out of air three times',i:'g:tank',h:'Just a bit more, just one more item...',ok:S=>S.ac.air>2,m:300},
 {id:'h_crk',n:'Stained Glass',t:'Get four cracks in the submersible\'s glass',i:'g:sub',h:'The rock was here first',ok:S=>S.crk.length>3,m:2000},
 {id:'h_nite',n:'I Saw Nobody Here',t:'Sell something to Mr. Nobody',i:'nbox2',h:'Not every buyer likes the light',ok:S=>S.ac.nt>0||S.bm.nd>0,m:500},
 {id:'h_rob',n:'Museum Robbery',t:'Set an outrageously expensive ticket',i:'crown',h:'How much to get in?!',ok:S=>S.mu.g>0,m:500}
];
const got=(S,r)=>S.ach[r.id],done=S=>ROWS.filter(r=>got(S,r)),is=(S,r)=>{if(r.p){const[a,b]=r.p(S);return a>=b}return!!r.ok(S)},
 // нові досягнення: записує, дає нагороду й повертає їх
 check=S=>{const L=ROWS.filter(r=>!got(S,r)&&is(S,r));for(const r of L){S.ach[r.id]=S.dn;if(r.m)S.money+=r.m;if(r.f)FEED.gain(S,r.f)}return L},
 decor=S=>ROWS.filter(r=>r.dec&&got(S,r)).map(r=>r.dec),
 adopt=(S,o)=>{S.ach={...S.ach};S.ac={...S.ac};if(o&&o.gear&&!o.ach)S.aw=o.seen||o.day>1?1:0},
 broke=(S,b)=>{if(b){if((S.ac.brk=(S.ac.brk||0)+1)>2)S.ac.bk=1}else S.ac.brk=0},inc=(S,k)=>S.ac[k]=(S.ac[k]||0)+1;
// ---------- плашка й сторінка ----------
const CUP='<path d="M7 4h10v5a5 5 0 01-10 0zM7 5.500H4c0 3 1.200 4.700 3.500 5M17 5.500h3c0 3-1.200 4.700-3.500 5M12 14v3.500M8.500 20h7l-1-2.500h-5z"/>';
function make(c){const B=document.getElementById('achT'),Q=[];let t=0,ct=0;const S=()=>c.S(),im=r=>r.i.startsWith('g:')?`<img class="gi" alt="" src="gear/${r.i.slice(2)}.webp">`:`<img alt="" src="${c.icon(r.i)}">`,
  gift=r=>[r.m&&c.money(r.m),r.f&&`${c.num(r.f)} followers`,r.dec&&'museum decoration'].filter(Boolean).join(', '),
  show=(h,s=4.6)=>{B.innerHTML=h;B.className=window.game&&game.mode=='dive'?'on dv':'on';t=s;c.sfx()},
  pop=r=>show(`<span class="mi">${im(r)}</span><div><small>Achievement</small><b>${r.n}</b><span>+${gift(r)}</span></div>`);
 return{CUP,im,
  // busy: зараз не час (показ скрині, сон, завантаження); тоді й умови не перевіряються
  tick(dt,busy,calm){if(t>0&&(t-=dt)<=0)B.className='';if(busy)return;if((ct-=dt)<=0){ct=.6;const s=S();
    if(s.aw!=null&&s.aw){if(!calm)return;delete s.aw;const m0=s.money,L=check(s);s.ahi=1;c.save();c.first(L.length,ROWS.length,s.money-m0);return}
    const L=check(s);if(L.length){s.ahi=(s.ahi||0)+L.length;c.save();c.paint();if(L.length>3)Q.push({many:L});else Q.push(...L)}}
   if(t<=-.5||t<=0&&!B.className){const r=Q.shift();if(!r)return;if(r.many)show(`<span class="mi"><svg viewBox="0 0 24 24">${CUP}</svg></span><div><small>Achievement</small><b>${r.many.length} at once!</b><span>${r.many.slice(0,2).map(x=>x.n).join(', ')}...</span></div>`);else pop(r)}},
  // сторінка: здобуті плитками, далі рядки з поступом (найближчі зверху), приховані лише з підказкою
  page(){const s=S(),D=done(s),N=ROWS.filter(r=>!got(s,r)),H=N.filter(r=>r.h),V=N.filter(r=>!r.h).map(r=>({r,p:r.p&&r.p(s)})).sort((a,b)=>(b.p?b.p[0]/b.p[1]:0)-(a.p?a.p[0]/a.p[1]:0));
   return{n:D.length,all:ROWS.length,tiles:D.map(r=>({id:'a'+r.id,im:im(r),t:r.n,lab:r.n,cls:'ac',full:r.t+'.',sp:c.spec([['Earned','day '+got(s,r)],['Reward',gift(r)]])})),
    next:V.map(({r,p})=>`<li><span class="mi">${im(r)}</span><div><b>${r.n}</b><span>${r.t}</span>${p?`<u><i style="width:${Math.min(1,p[0]/p[1])*100}%"></i></u><small>${p[2]=='₴'?'₴':''}${c.num(Math.floor(p[0]))} of ${p[2]=='₴'?'₴':''}${c.num(p[1])}${p[2]&&p[2]!='₴'?p[2]:''}</small>`:''}<em>${gift(r)}</em></div></li>`).join(''),
    hid:H.map(r=>`<li class="hd"><span class="mi">?</span><div><b>Hidden</b><span>${r.h}</span></div></li>`).join('')}}}}
return{ROWS,add:L=>ROWS.push(...L),check,done,decor,adopt,broke,inc,worth,deep,returned,make}})();
