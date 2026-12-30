// Камера: що потрапило в кадр, якість сцен, монтаж ролика, замовлення на зйомку. Стан у S.film, кадри окремо в localStorage.
// Ключі сцен: a:вид тварини, p:місце, i:знахідка, t:момент, коли знахідку піднято.
const FILM=(()=>{const plain=mat({side:T.DoubleSide,clean:1});
const TAPE=[0,60,120,180],LVL=[0,1,1.4,1.9],PK='aqualanger-pics',
// вид: назва, цікавість, з якої відстані видно, найкраща відстань
ANI={bleak:['School of bleak',20,9,3],roach:['Roach',20,8,2.5],perch:['Perch',26,8,2.5],carp:['Carp',36,10,3.5],pike:['Pike',48,10,3.5],cat:['Catfish',62,10,4],tang:['Surgeonfish',30,8,2.5],butter:['Butterflyfish',30,8,2.5],clown:['Clownfish',36,7,2],mack:['School of mackerel',34,14,6],turtle:['Sea turtle',88,14,4.5],ray:['Stingray',78,13,4.5],dolph:['Dolphins',105,20,8],jelly:['Jellyfish',44,10,3]},
EXN=['Затонуле місто','Стародавня галера','Літак на дні','Сховок контрабандистів'],
// готові обкладинки gram/v_*.webp для сцен, у яких свого кадру немає (інший пристрій, старий ролик, невдалий кадр)
VP={'Міст':'bridge','Темний вир':'pit','Старий човен':'boat','Буй':'buoy','Лебідь':'swan','Вербове':'verb','Млин':'mill','Церква':'church','Риф':'reef','Маяк':'light','Порт':'port','Печера':'cave','«Чайка»':'wreck','Лагуна':'lagoon','Арка':'arch','Підводна скеля':'rock','Ніс «Оріона»':'bow','Корма «Оріона»':'stern','Синя стіна':'wall','Велика арка':'garch','Кам\'яні обличчя':'faces','«Скат»':'skat','Якірне поле':'anch','Кістяк кита':'bones','Чорні курці':'vents','«Санта-Лючія»':'lucia','Затонуле місто':'city','Стародавня галера':'galley','Літак на дні':'plane','Сховок контрабандистів':'cache'},
KIND={a:'nature',p:'places',i:'finds',t:'finds'},
CUT=[['a','A Peaceful Dive','more nature'],['p','Secrets of the Deep','more places'],['i','Find of the Day','more finds']],
// замовлення на зйомку: id сцени, скільки секунд, де знімати, від якого рівня гри
ORD=[
 {id:'v1',k:'a:perch',s:3,l:'river',who:'Oksana the teacher',r:700,ask:'I\'m preparing a lesson about our rivers. Please film a perch so the kids can see its stripes.',thx:'The whole class was counting the perch\'s stripes!'},
 {id:'v2',k:'p:Міст',s:4,l:'river',who:'Lev the architect',r:900,ask:'I need to see the bridge pillars underwater. I only swim in the bathtub myself.',thx:'The pillars are standing. We can sleep well.'},
 {id:'v3',k:'p:Старий човен',s:4,l:'river',who:'The boatman\'s granddaughter',r:850,ask:'Grandpa said his boat still lies on the bottom. Please show it to me.',thx:'Grandpa recognized it in a second.'},
 {id:'v4',k:'a:carp',s:3,l:'lake',who:'The Bobber Fishing Club',r:1500,ask:'We\'re arguing over whether there are big carp in the lake. We need proof on video.',thx:'Proof accepted. The club chairman owes everyone lunch.'},
 {id:'v5',k:'p:Церква',s:4,l:'lake',who:'Verbove Museum',r:2400,ask:'Our exhibition is missing one thing: how the church looks today, underwater.',thx:'Your video has the longest line.'},
 {id:'v6',k:'p:Млин',s:4,l:'lake',who:'Mr. Myron',r:1800,ask:'My father milled flour there. I want to see the mill one more time.',thx:'I even remembered how it creaked.'},
 {id:'v7',k:'a:turtle',s:4,l:'sea',who:'Children\'s Hospital',r:3600,ask:'For the little ones on the ward: a sea turtle, swimming long and calm.',thx:'We watch it at bedtime. It works better than a fairy tale.'},
 {id:'v8',k:'a:ray',s:3,l:'sea',who:'Nazar the biologist',r:3900,ask:'I\'m counting the stingrays in our sea. Please film at least one up close.',thx:'Number seventeen! Got it.'},
 {id:'v9',k:'a:dolph',s:3,l:'sea',who:'Cruise company',r:5200,ask:'We need dolphins for an ad. Real ones, not animated.',thx:'The tickets sold out in one evening.'},
 {id:'v10',k:'p:«Чайка»',s:5,l:'sea',who:'Prychal TV',r:5800,ask:'We\'re doing a story on the Seagull. We need footage of the trawler and can\'t do it without you.',thx:'The story aired in prime time!'},
 {id:'v11',k:'p:Арка',s:4,l:'shoal',who:'Depth Magazine',r:6400,ask:'They say there\'s a stone arch on the shoal. Will you film it for our cover?',thx:'Cover of the month. The issue is already sold out.'},
 {id:'v12',k:'p:Корма «Оріона»',s:5,l:'ship',who:'Insurance company',r:9500,ask:'We need video of the Orion\'s stern. Without it the crew\'s payout won\'t be approved.',thx:'The crew got their money. They all thank you.'},
 {id:'v13',k:'a:manta',s:4,l:'ocean',who:'Wave Dance School',r:16000,ask:'We\'re staging a dance about a manta ray. We need to see how its wings move.',thx:'Our students are already flying around the studio. Thank you!'},
 {id:'v14',k:'a:whale',s:4,l:'ocean',who:'Planetarium',r:24000,ask:'We want to show a blue whale across the whole dome, life-size. It swims past the blue wall.',thx:'People walk out in silence and hug each other.'},
 {id:'v15',k:'p:«Санта-Лючія»',s:5,l:'abyss',who:'Klara the historian',r:52000,ask:'For three hundred years we only knew the Santa Lucia from a drawing. Show her to us for real.',thx:'She\'s more beautiful than the drawing. Even on the bottom.'}],
SAY={a:['I could watch this for hours!','It\'s alive! And so beautiful.','The kids want to see it again.'],p:['This place gives me chills.','I had no idea it was still standing.','Like a movie, only real.'],i:['I screamed when you found it!','Now that\'s a find!','I waited the whole video for that moment.']},
fresh=()=>({seen:{},tape:null,n:0,ord:null,past:[],od:0});
let on=false,B=null,last=null,Y=0,P_=0,steady=1,T_=0,grab=0,best=0,cap=null,pics=null;const v=V(),f=V(),q=V();
const P=()=>{if(!pics)try{pics=JSON.parse(localStorage.getItem(PK))||{}}catch(e){pics={}}return pics},keepPics=S=>{const o={},ids=S.posts.map(p=>p.pid).concat('tape');for(const k of ids)if(k&&P()[k])o[k]=P()[k];pics=o;try{localStorage.setItem(PK,JSON.stringify(o))}catch(e){}};
// ключ головної сцени: у нових дописах p.sc, у старих береться з тексту «У ролику: ...»
function keyOf(p){if(p.sc)return p.sc;const x=(p.x||'').split(/У ролику: |In this video: /)[1]||'',m=x.replace(/^(Мить знахідки|The moment of the find): /,'');let r='',n=0;const t=(name,k)=>{if(name.length>n&&m.startsWith(name)){r=k;n=name.length}};for(const k in ANI)t(ANI[k][0],'a:'+k);for(const k in VP){t(k,'p:'+k);t(PL_(k),'p:'+k)};for(const k in ITEMS)t(ITEMS[k].n,'i:'+k);return r}
// обкладинка: {u: картинка} або {k: знахідка}, яку показують на тлі
function cover(id,key){const u=P()[id];if(u)return{u};const t=(key||'')[0],k=(key||'').slice(2);if((t=='i'||t=='t')&&ITEMS[k])return{k};return{u:`gram/v_${t=='a'&&ANI[k]?k:t=='p'&&VP[k]||'reef'}.webp`}}
const left=S=>TAPE[S.gear.camera]-(S.film.tape&&S.film.tape.d==S.day?S.film.tape.t:0);
function start(S){if(on||!S.gear.camera||left(S)<=.5)return false;const t=S.film.tape;if(!t||t.d!=S.day){S.film.tape={d:S.day,l:S.loc,t:0,sc:{}};delete P().tape;best=0}on=true;B=S.film.tape;last=null;T_=0;cap=null;return true}
function stop(S){if(!on)return;on=false;B=null;if(S.film.tape&&!Object.keys(S.film.tape.sc).length)S.film.tape=null;keepPics(S)}
// прямий погляд: сітка твердого з fish.js, останні 25% шляху не рахуємо
const clear=(c,p)=>{if(!CUR.occ)return true;const n=Math.ceil(c.distanceTo(p)/.4);for(let i=1;i<n*.75;i++){q.copy(c).lerp(p,i/n);if(CUR.occ(q.x,q.y,q.z))return false}return true};
const lit=(S,p)=>{if(S.gear.torch||S.gear.camera>2)return 1;if((DARK[S.loc]||[]).some(d=>Math.abs(p.x-d.x)<d.hx&&Math.abs(p.y-d.y)<d.hy&&Math.abs(p.z-d.z)<d.hz))return .3;return S.tod==3?.5:1};
function subjects(S,c){const o=[];for(const s of fishes){const a=ANI[s.k];if(!a||!s.I.visible)continue;let b=null,m=1e9;for(const i of s.L){v.copy(i.p).sub(c);const d=v.length();if(v.dot(f)<d*.8)continue;if(d<m){m=d;b=i.p}}if(b)o.push(['a:'+s.k,a[0],a[1],b,a[2],a[3]])}
 for(const[k,g]of CUR.film||[]){const a=ANI[k];for(const p of g())o.push(['a:'+k,a[0],a[1],p,a[2],a[3]])}
 for(const[x,z,n,base]of MAPS.MARK[S.loc]||[])if(!base){const y=Math.min(-.8,ground(x,z)+2.2);o.push(['p:'+n,PL_(n),46,V(x,y,z),22,10])}
 if(S.loc=='exp'&&window.EXP)o.push(['p:'+EXN[EXP.t],PL_(EXN[EXP.t]),92,V(EXP.x,ground(EXP.x,EXP.z)+1.6,EXP.z),22,10]);return o}
function look(S,cam,items){f.set(0,0,-1).applyEuler(cam.rotation);const c=cam.position,far=Math.min(26,1.9/U.uDens.value),L=subjects(S,c);for(const i of items)if(!i.buried&&i.p.distanceToSquared(c)<16)L.push(['i:'+i.k,ITEMS[i.k].n,16+Math.min(60,Math.sqrt(ITEMS[i.k].p)*.45),i.p,4,1.4]);
 let w=null,ws=0;const hit=[];for(const s of L){v.copy(s[3]).sub(c);const d=v.length(),k=v.dot(f)/d,R=Math.min(s[4],far);if(d>R||k<(s[0][0]=='p'?.8:.88))continue;if(s[0][0]!='p'&&!clear(c,s[3]))continue;const g=sstep(.8,.985,k),e=d<s[5]?.55+.45*d/s[5]:1-.7*(d-s[5])/Math.max(.1,R-s[5]),Q=clamp(g*.4+Math.max(0,e)*.6,0,1)*(.45+.55*steady)*lit(S,s[3]);hit.push([s,Q]);if(Q*s[2]>ws){ws=Q*s[2];w=[s,Q]}}return{hit,w,ws}}
function add(s,Q,dt){let e=B.sc[s[0]];if(!e)e=B.sc[s[0]]={n:s[1],b:Math.round(s[2]),s:0,q:0};e.s+=dt;e.q=Math.max(e.q,Q)}
// раз на чверть секунди дивиться, що в кадрі; повертає найкраще, що видно
function tick(S,dt,cam,items){if(!on)return null;const r=cam.rotation,w=(Math.abs(r.y-Y)+Math.abs(r.x-P_))/Math.max(dt,.004);Y=r.y;P_=r.x;steady+=(1-clamp((w-.35)/1.6,0,1)-steady)*Math.min(1,dt*3);B.t+=dt;grab-=dt;if(left(S)<=0){stop(S);return'end'}
 if((T_-=dt)<0){const st=.25-T_;T_=.25;const l=look(S,cam,items);for(const[s,Q]of l.hit)add(s,Q,st);cap=l.w;last=l}return cap}
// кадр для обкладинки: коли сцена краща за все зняте
const want=()=>on&&last&&last.w&&grab<=0&&last.ws>best*1.12;
function shoot(cv){best=last.ws;grab=1.2;const c=document.createElement('canvas');c.width=480;c.height=270;const w=cv.width,h=cv.height,a=16/9,W=w/h>a?h*a:w,Hh=w/h>a?h:w/a;c.getContext('2d').drawImage(cv,(w-W)/2,(h-Hh)/2,W,Hh,0,0,480,270);try{P().tape=c.toDataURL('image/jpeg',.74)}catch(e){}}
// знахідку піднято в кадрі
function moment(o){if(!on)return false;const p=ITEMS[o.k].p||300,rare=ITEMS[o.k].x;add(['t:'+o.k,'The moment of the find: '+ITEMS[o.k].n,rare?170:44+Math.min(70,Math.sqrt(p)*.6)],.9,4);best*=.9;return true}
const score=(S,e,k)=>e.b*Math.max(.25,Math.pow(.66,S.film.seen[k]||0))*(.35+.65*e.q)*Math.min(1,.25+e.s/5);
const scenes=S=>{const t=S.film.tape;return t?Object.entries(t.sc).filter(([,e])=>e.s>=1).map(([k,e])=>({k,n:e.n,s:e.s,q:e.q,old:S.film.seen[k]||0,v:score(S,e,k)})).sort((a,b)=>b.v-a.v):[]};
function value(S,c){const L=scenes(S).map(e=>({...e,v:e.v*((e.k[0]=='t'?'i':e.k[0])==CUT[c][0]?1.5:.85)})).sort((a,b)=>b.v-a.v).slice(0,6);return L.reduce((a,e)=>a+e.v,0)*(1+.06*Math.max(0,L.length-1))*LVL[Math.max(1,S.gear.camera)]}
const done=(S,k,s)=>{const e=S.film.tape&&S.film.tape.sc[k];return!!e&&e.s>=s};
const forecast=(S,c)=>Math.round((4+value(S,c)*.42)*(GRAM.trend(S)[0]=='vid'?GRAM.HOT:1));
// публікація: перегляди, підписники, гроші; виконані замовлення закриваються
function publish(S,c,cap){const L=scenes(S);if(!L.length)return null;const x=value(S,c),views=Math.round((S.fol*.55+180)*(.5+x/170)*(.9+Math.random()*.2)),fans=forecast(S,c),cash=Math.round(views*.14/5)*5,top=L.slice().sort((a,b)=>b.v-a.v)[0],o=S.film.ord&&ORD.find(o=>o.id==S.film.ord),ok=o&&done(S,o.k,o.s),kd=top.k[0]=='t'?'i':top.k[0];
 S.film.n++;for(const e of L)S.film.seen[e.k]=(S.film.seen[e.k]||0)+1;S.money+=cash;let g=FEED.gain(S,fans+(ok?40+o.r/40:0));if(ok){S.money+=o.r;GRAM.trust(S,1,o.who+': job filmed');S.film.past.push(o.id);S.film.past=S.film.past.slice(-8);S.film.ord=null;S.film.od=S.day}
 const id='f'+S.day+'_'+S.film.n;FEED.post(S,'film',{k:'',x:`<b>${CUT[c][1]}.</b> ${cap?cap+' ':''}In this video: ${L.slice(0,3).map(e=>e.n).join(', ')}.`});const p=S.posts[0];p.v=views;p.pid=id;p.sc=top.k;p.f=g.n;p.l=Math.round(views*(.08+Math.random()*.07));if(p.m[0])p.m[0][1]=SAY[kd][Math.random()*3|0];if(P().tape){P()[id]=P().tape;delete P().tape}S.film.tape=null;best=0;keepPics(S);return{views,fans:g.n,g:g.g,cash,top,o:ok?o:null}}
// нове замовлення: раз на два дні, коли є камера
function order(S){const F=S.film;if(!S.gear.camera||F.ord||S.day<F.od+2&&F.n)return false;const L=ORD.filter(o=>FEED.opened(S,o.l)&&!F.past.slice(-6).includes(o.id));if(!L.length)return false;const here=L.filter(o=>!F.past.includes(o.id)),A=here.length?here:L;F.ord=A[Math.random()*A.length|0].id;return true}
// камера в лівій руці: руків'я в кулаці, об'єктив уперед, екранчик до гравця
function model(l){const L=[],Y=.07,a=l>1?.052:.036,b=l>1?.036:.026,d=l>1?.05:.034,c1=l>1?'#3d5260':'#e8892a',c2='#12181d',H=[Math.PI/2,0,0];
 L.push(part(cyl(.0155,.0165,.112,16),(x,y)=>lin(Math.sin(y*520)>.1?'#1b2124':'#39444a'),[0,-.004,0],[TILT,0,0]),part(cyl(.019,.017,.012,16),'#f2b61f',[0,-.062,-.016],[TILT,0,0]),part(box(.03,.014,.04),'#2a343b',[0,Y-.03,-.004]));
 L.push(part(box(a*2,b*2,d),c1,[0,Y+.008,-.022]),part(box(a*2+.006,b*2+.006,.01),c2,[0,Y+.008,-.022+d/2]),part(box(a*2+.006,b*2+.006,.008),c2,[0,Y+.008,-.022-d/2]));
 const z=-.022-d/2;if(l>1){L.push(part(cyl(.034,.034,.04,28),c2,[0,Y+.008,z-.02],H),part(cyl(.040,.034,.014,28),'#4b5963',[0,Y+.008,z-.046],H),part(sph(.034,22,12),'#1c3f55',[0,Y+.008,z-.046],[0,0,0],[1,1,.62]))}else L.push(part(cyl(.017,.018,.018,24),c2,[a*.32,Y+.012,z-.008],H),part(sph(.0135,16,10),'#1c3f55',[a*.32,Y+.012,z-.014],[0,0,0],[1,1,.5]));
 L.push(part(cyl(.006,.006,.008,12),'#ff4a3a',[a*.6,Y+b+.012,-.02]),part(box(a*1.62,b*1.5,.002),'#0c2534',[0,Y+.008,-.022+d/2+.007]),part(box(a*1.5,b*.5,.001),'#2f86ad',[0,Y+.008+b*.42,-.022+d/2+.0085]),part(box(a*1.5,b*.85,.001),'#164c66',[0,Y+.008-b*.27,-.022+d/2+.0085]),part(cyl(.0028,.0028,.001,10),'#ff4a3a',[-a*.6,Y+.008+b*.5,-.022+d/2+.0095],H));
 if(l>2)for(const s of[-1,1]){L.push(part(cyl(.005,.005,.075,8),'#39444a',[s*(a+.022),Y+.026,-.022],[0,0,s*-1.0]),part(cyl(.021,.017,.04,20),'#2a343b',[s*(a+.054),Y+.05,-.034],H),part(cyl(.018,.018,.003,20),'#fff8da',[s*(a+.054),Y+.05,-.0555],H))}
 const m=new T.Mesh(merge(L),plain);m.position.set(-.004,-.04,-.05);m.frustumCulled=false;return m}
return{covers:()=>P(),TAPE,CUT,ORD,forecast,KIND,ANI,fresh,start,stop,tick,want,shoot,moment,scenes,publish,order,model,left,done,get on(){return on},get now(){return cap},pic:id=>P()[id]||'',cover:p=>cover(p.pid,keyOf(p)),tapeCover:S=>cover('tape',(scenes(S)[0]||{}).k),wipe(){pics={};try{localStorage.removeItem(PK)}catch(e){}}}})();
