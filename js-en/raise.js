// Фінал: підйом «Чайки» в морі, потім «Атланта» в океані. Етапи, робота під водою, розділ «Підйом» у «Мандрах», сцени.
// Стан у S.ra: c «Чайка», a «Атлант»: st етап, paid оплачено, p маска зроблених місць, w день готовності, done; k компас знайдено; dn зібрано людьми.
const RA=(()=>{
const D={
c:{n:'The Seagull',q:'the Seagull',g:'the Seagull',loc:'sea',im:'loc_sea',st:[
 {n:'Hull survey',v:'Inspect',c:0,s:2,did:'inspected',t:'Swim to the trawler and mark four spots: the bow, the breach, the wheelhouse and the propeller. They glow.',ok:'Survey complete. The hull is sturdy and can be patched.',P:[['m',0,-13.7,3.2],['m',1,-.4,1.7],['m',2,6.4,4.6],['m',0,15.9,1.6]]},
 {n:'Patch the breaches',v:'Weld a patch',c:90000,s:3.4,did:'welded',t:'The cranes can\'t hold a leaky hull. Weld steel plates over five breaches.',ok:'All the breaches are sealed. Next come the pontoons.',P:[['p',1,-1.45,1.6,2.7,3.5,1],['p',1,1.0,1.6,2.6,3.5,1],['p',-1,-7,1.7,2.2,1.9],['p',-1,6.2,1.5,2.4,1.9],['p',1,8.6,1.6,2.2,1.9]]},
 {n:'Pontoons',v:'Attach pontoon',c:120000,s:3.6,did:'attached',t:'Six inflatable pontoons will take the weight of the hull. Attach them along the sides.',ok:'The pontoons are holding. Time to call the crane.',P:[['f',1,-7.6,1.6,5,.75],['f',1,-.4,1.6,5,.75],['f',1,6.8,1.6,5,.75],['f',-1,-7.6,1.6,5,.75],['f',-1,-.4,1.6,5,.75],['f',-1,6.8,1.6,5,.75]]},
 {n:'The lift',c:150000,sc:'c',go:'Start the lift',t:'The floating crane is in place and the crew awaits your signal. The lift begins once you pay.'}]},
a:{n:'The Atlant',q:'the Atlant',g:'the Atlant',loc:'atl',im:'st_atl',st:[
 {n:'Find both halves',v:'Inspect',c:0,s:2.4,did:'found',t:'The compass needle points to a place far out at sea. Go there by boat and mark the liner\'s bow and stern.',ok:'It\'s the one! The Atlant broke in half, but both halves are intact.',P:[['m',1,13,12.2],['m',1,-52,11.5]]},
 {n:'Clear the mud off the bow',v:'Blast the mud',c:250000,s:3.4,did:'cleared',t:'The bottom has swallowed the bow. The pumps are on the barge: blast the mud in four spots by the keel.',ok:'The bow is free. Now you can see all the cracks.',P:[['h',1,18,2.6],['h',1,-6,2.6],['h',-1,8,2.6],['h',-1,-14,2.6]]},
 {n:'Patch the bow',v:'Weld a patch',c:400000,s:4,did:'welded',t:'Five big cracks in the sides. Each one needs a steel plate.',ok:'The bow section is airtight.',P:[['p',1,19,9.4,4.4,3.4],['p',1,3,9.6,4.6,3.4],['p',1,-13,9.4,4.6,3.6],['p',-1,12,9.5,4.4,3.4],['p',-1,-9,9.6,4.6,3.6]]},
 {n:'Pontoons under the bow',v:'Attach pontoon',c:500000,s:4,did:'attached',t:'Six big pontoons, each as long as a bus. Attach them on both sides.',ok:'The pontoons under the bow are ready.',P:[['f',1,16,4.7,10,1.5],['f',1,1,4.7,10,1.5],['f',1,-14,4.7,10,1.5],['f',-1,16,4.7,10,1.5],['f',-1,1,4.7,10,1.5],['f',-1,-14,4.7,10,1.5]]},
 {n:'Crane cables',v:'Hook up a cable',c:350000,s:3.4,did:'hooked up',t:'Two floating cranes have lowered their cables. Hook them to the deck.',ok:'The cables are taut. The bow is ready to lift.',P:[['k',1,13,17],['k',1,-10,17],['k',-1,13,17],['k',-1,-10,17]]},
 {n:'Raise the bow',c:200000,sc:'b',go:'Raise the bow',t:'Two barges, six pontoons, four cables. It\'s time.'},
 {n:'Patch the stern',v:'Weld a patch',c:400000,s:4,did:'welded',t:'The stern lies forty meters away. Four cracks are waiting for patches.',ok:'The stern is airtight.',P:[['p',1,-31,9.5,4.6,3.6],['p',1,-49,9.3,4.4,3.4],['p',-1,-36,9.5,4.6,3.6],['p',-1,-53,9.2,4.2,3.2]]},
 {n:'Pontoons under the stern',v:'Attach pontoon',c:500000,s:4,did:'attached',t:'Six more pontoons: propellers and engines weigh more than cabins.',ok:'The stern is ready to lift.',P:[['f',1,-29,4.7,9,1.5],['f',1,-41,4.7,9,1.5],['f',1,-53,4.7,9,1.5],['f',-1,-29,4.7,9,1.5],['f',-1,-41,4.7,9,1.5],['f',-1,-53,4.7,9,1.5]]},
 {n:'Raise the stern',c:200000,sc:'s',go:'Raise the stern',t:'The second half is ready. The cranes are back in place.'},
 {n:'Join the halves at the shipyard',c:700000,days:3,t:'The shipyard will weld the hull, paint the sides and light up the portholes. The work takes three dives.'},
 {n:'Open the floating museum',c:0,sc:'o',go:'To the opening',t:'The Atlant is on its way to the island. People are already gathering on the shore.'}]}};
const fresh=()=>({c:{st:0,paid:0,p:0,w:0,done:0},a:{st:0,paid:0,p:0,w:0,done:0},k:0,dn:0,hi:0}),
 adopt=S=>{const f=fresh(),o=S.ra||{};S.ra={...f,...o,c:{...f.c,...o.c},a:{...f.a,...o.a}};for(const k of['c','a'])S.ra[k].st=clamp(S.ra[k].st|0,0,D[k].st.length)},
 open=S=>!!S.sea&&S.gear.boat>0,cur=S=>S.ra.c.done?'a':'c',stage=(S,k)=>D[k].st[S.ra[k].st],
 paid=(S,k)=>{const s=stage(S,k);return s&&(!s.c||!!S.ra[k].paid)},
 left=(S,k)=>{const s=stage(S,k);return s&&s.P?s.P.filter((_,i)=>!(S.ra[k].p>>i&1)).length:0},
 busy=S=>open(S)&&(S.ra.c.st>0||S.ra.c.p>0)&&!S.ra.a.done,
 // народний збір: що більше людей стежить і довіряє, то більше приходить за день
 gift=S=>Math.round(Math.min(30000,(400+S.fol*.55)*(.35+Math.min(1,Math.abs(S.rep)/60)))/50)*50,
 // темний бік: на сцені ті, хто приходить уночі
 dk=S=>S.rep<=-30;
// вкладене в кораблі, для «Першого мільйона»
const spent=S=>['c','a'].reduce((a,k)=>a+D[k].st.reduce((q,s,i)=>q+(i<S.ra[k].st||i==S.ra[k].st&&S.ra[k].paid?s.c:0),0),0);
ACH.add([
 {id:'ra_c',n:'She Floats Again',t:'Raise the Seagull from the bottom of the sea',i:'g:lift',ok:S=>S.ra.c.done,m:5000},
 {id:'ra_n',n:'Half a Legend',t:'Raise the bow of the Atlant',i:'compass',ok:S=>S.ra.a.st>5,m:10000},
 {id:'ra_a',n:'A Legend Afloat',t:'Open the floating museum aboard the Atlant',i:'figure',ok:S=>S.ra.a.done,m:30000}]);
return{D,spent,fresh,adopt,open,cur,stage,paid,left,busy,gift,dk,EXC:12000,atlas:S=>!!(S.ra&&S.ra.a.done)}})();
function RAISER(c){const $=i=>document.getElementById(i),S=()=>c.S,me=c.me,cam=c.cam;
const B={};// тіла кораблів, що лежать на дні: g обгортка, m матриця, s тверді предмети
const WR=()=>new T.Matrix4().makeRotationY(WRECK.a).setPosition(WRECK.x,-27.6,WRECK.z);
const cW=z=>{const t=clamp(z/13,-1,1);return 3.35*(t<0?1-Math.pow(-t,2.7)*.97:1-Math.pow(t,5)*.32)},cF=y=>.62+.38*Math.pow(clamp((y+.8)/4.2,0,1),.6);
// точка борту в осях корабля: s борт, q уздовж, y висота, d назовні
const hullP=(k,s,q,y,d)=>k=='c'?[s*(cW(q)*cF(y)+d),y,q]:[q,y,s*(RA3.half(q,y)+d)];
const local=(k,p)=>{const[t,s,q,y,l,r]=p;if(k=='c'){if(t=='m')return s?[s==2?2.7:cW(q)+.5,y,q]:[0,y,q];return hullP(k,s,q,y,t=='f'?r*2+.35:.75)}
 return t=='m'?hullP(k,s,q,y,1):t=='h'?hullP(k,s,q,y,1.9):t=='k'?[q,17.8,s*(RA3.half(q,17)-.7)]:hullP(k,s,q,y,t=='f'?r*2+.6:.95)};
const half=(k,st)=>k=='c'?'c':st<6?'b':'s',bodyOf=(k,i,p)=>k=='c'?'c':p[2]<RA3.CUT?'s':'b';
function bodies(l){if(l=='sea'&&!B.c&&LOC.sea.wr){const w=LOC.sea.wr,g=new T.Group();LOC.sea.root.add(g);for(const m of w.m)g.add(m);B.c={g,M:WR(),s:w.s,d:w.d,l:'sea',on:true}}
 if(l=='atl'&&LOC.atl&&(!B.b||B.b.root!=LOC.atl.root))for(const p of['b','s']){const h=LOC.atl.half[p],g=new T.Group();LOC.atl.root.add(g);g.add(h.g);B[p]={g,M:h.M,s:h.s,l:'atl',on:true,root:LOC.atl.root}}}
function show(b,on){if(!b||b.on==on)return;b.on=on;b.g.visible=on;const l=LOC[b.l];if(on)l.solid.push(...b.s);else for(const s of b.s){const i=l.solid.indexOf(s);if(i>=0)l.solid.splice(i,1)}
 if(b.d){const L=DARK[b.l],i=L.indexOf(b.d);if(on&&i<0)L.push(b.d);else if(!on&&i>=0)L.splice(i,1)}b.g.traverse(m=>{if(m.isMesh)m.ghost=!on});l.tri=null;l.occ=null}
// ---------- те, що прикріплено до корпусу ----------
const W={};// loc -> {g, pts, pieces}
const kill=o=>{o.parent&&o.parent.remove(o);o.traverse(m=>{if(m.geometry&&!m.keep)m.geometry.dispose()})};
const surf=(k,p)=>(u,v,d)=>{const[,s,q,y,w,h]=p;return hullP(k,s,q+u*w,y+v*h,d)};
function piece(k,p){const[t,s,q,y,l,r]=p,G=new T.Group();
 if(t=='p'){const f=surf(k,p),m=RA3.plate((a,b,d)=>f(a,b,d+(k=='c'?0:.06)),l,r,k=='c'?1:1.5);G.add(m);G.full=1}
 else if(t=='f'){const m=RA3.pont(l,r),a=hullP(k,s,q-l*.3,y,r+.12),b=hullP(k,s,q+l*.3,y,r+.12);m.keep=1;m.position.set((a[0]+b[0])/2,y,(a[2]+b[2])/2);m.rotation.y=k=='c'?-H-Math.atan2(b[0]-a[0],b[2]-a[2])*-1:-Math.atan2(b[2]-a[2],b[0]-a[0]);G.add(m);G.pm=m;G.ps=m.scale.clone();
  // ремені від понтона до палуби
  for(const u of[-.4,.4]){const z=q+u*l*.5,top=k=='c'?3.9:16.9,L=[];for(let i=0;i<=8;i++){const v=i/8,Y=lerp(y+r*.9,top,v);L.push(hullP(k,s,z,Y,lerp(r*1.1,.07,Math.pow(v,.35))))}G.add(new T.Mesh(part(tubeP(L,k=='c'?.05:.09,16,5),'#2a2e33'),RA3.CL))}}
 else if(t=='k'){const w=(k=='c'?B.c:B.b).M,P=V(...local(k,p));P.y-=.7;const inv=w.clone().invert(),h=hook('b',s>0?0:1),a=P,b=V(h[0],h[1],h[2]).applyMatrix4(inv);const rp=RA3.rope(a,b,.09,'#3a3f42');rp.rp=1;G.add(rp,new T.Mesh(part(tor(.55,.13,2*PI,18),'#c9d0cf',[P.x,P.y+.1,P.z],[0,.6,0]),RA3.CL))}
 G.traverse(m=>{if(m.isMesh)m.ghost=true});return G}
const decal=(k,p)=>{// тріщина під майбутньою латкою; велику пробоїну «Чайки» видно й так
 if(p[0]=='p'&&!p[6]){const f=surf(k,p),m=RA3.gash((a,b,d)=>f(a*1.05,b*1.05,d+(k=='c'?0:.05)),p[2]);m.ghost=true;return m}
 if(p[0]=='h'){const o=hullP(k,p[1],p[2],.3,1.6),g=new T.SphereGeometry(1,22,12),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),n=1+.28*noise(x*2+p[2],z*2+y*2)+.1*noise(x*6,z*6+y*5);P.setXYZ(i,x*n,y*n,z*n)}g.computeVertexNormals();const m=new T.Mesh(part(g,(x,y,z)=>lin('#8f8770').multiplyScalar(.72+.35*noise(x*4,z*4+y*4))),M0);m.position.set(o[0],1.5,o[2]);m.scale.set(4.2,2.3,2.9);m.ghost=true;m.hs=m.scale.clone();return m}return null};
// ---------- плавучі крани ----------
// місце крана: гак просто над бортом
const CR={c:[['c',0,18.5,PI/2]],b:[['b',13,24,1],['b',-10,24,-1]]};
const cranePos=(b,i)=>{const M=B[b].M,a=b=='c'?WRECK.a:RA3.LIE[b].a,s=i?-1:1;if(b=='c'){const p=V(18,0,-1).applyMatrix4(M);return{x:p.x,z:p.z,r:a+PI}}const X=b=='b'?(i?10:-8):(i?-52:-32),p=V(X,8,s*24).applyMatrix4(M);return{x:p.x,z:p.z,r:a+(s>0?H:-H)}};
const hook=(b,i)=>{const o=cranePos(b,i);return[o.x+Math.cos(o.r)*RA3.HOOK[0],RA3.HOOK[1],o.z-Math.sin(o.r)*RA3.HOOK[0]]};
function cranes(l,b,n){const w=W[l];for(let i=0;i<n;i++){const o=cranePos(b,i),g=RA3.crane();g.position.set(o.x,0,o.z);g.rotation.y=o.r;g.traverse(m=>{m.ghost=true;m.keep=1});w.g.add(g);w.cr.push(g);const s={x:o.x,z:o.z,hx:12.2,hz:5.8,c:Math.cos(o.r),s:Math.sin(o.r),y0:-1.4,y1:3};LOC[l].solid.push(s);w.s.push(s);w.bg.push(o)}}
// малює стан проєкту у водоймі
function build(l){const s=S().ra,w=W[l];if(w){kill(w.g);for(const q of w.s){const i=LOC[l].solid.indexOf(q);if(i>=0)LOC[l].solid.splice(i,1)}}const g=new T.Group(),n=W[l]={g,s:[],cr:[],bg:[],pts:[],at:{},l};LOC[l].root.add(g);
 const deck=(k,b,to)=>{if(!B[b].on)return;const G=new T.Group();G.matrixAutoUpdate=false;G.matrix.copy(B[b].M);B[b].g.add(G);n.at[b]=G;D_(k).forEach((q,si)=>{if(!q.P)return;q.P.forEach((p,i)=>{if(bodyOf(k,i,p)!=b||si>to)return;const dn=si<s[k].st||si==s[k].st&&!!(s[k].p>>i&1),live=si==s[k].st&&RA.paid(S(),k);if(!dn){const m=decal(k,p);if(m)G.add(m);if(live){const o=V(...local(k,p)).applyMatrix4(B[b].M),sp=RA3.beacon();g.add(sp);n.pts.push({k,i,p,o,sp,dc:m,G,s:q.s,v:q.v,sd:i*1.3})}}else if(p[0]!='m'&&p[0]!='h'){G.add(piece(k,p));pad(l,k,b,p,n)}})})};
 if(l=='sea'){if(n.old)kill(n.old);if(B.c.at)kill(B.c.at);if(B.c.on){deck('c','c',9);B.c.at=n.at.c;if(s.c.st>=1&&s.c.st<4&&(s.c.st>1||s.c.paid))cranes('sea','c',1)}if(s.c.done)n.mo=moored('sea',g,n)}
 if(l=='atl'){for(const b of['b','s']){if(B[b].at)kill(B[b].at);deck('a',b,s.a.st);B[b].at=n.at[b]}if(s.a.st>=3&&s.a.st<5||s.a.st==5)cranes('atl','b',2);else if(s.a.st>=7&&s.a.st<9)cranes('atl','s',2)}
 if(l=='ocean'&&s.a.done)n.mo=moored('ocean',g,n);
 LOC[l].occ=null}
const D_=k=>RA.D[k].st;
function pad(l,k,b,p,n){if(p[0]!='f')return;for(const u of[-.7,0,.7]){const o=V(...hullP(k,p[1],p[2]+u*p[4]*.5,p[3],p[5]+.1)).applyMatrix4(B[b].M),q={x:o.x,z:o.z,r:p[5]*.95,y0:o.y-p[5],y1:o.y+p[5]};LOC[l].solid.push(q);n.s.push(q)}}
// підняті кораблі: «Чайка» біля причалу, «Атлант» перед островом
const MO={c:{x:21,z:31,a:1.95,y:-1.45},f:{x:12,z:-46,a:.10,y:-5.3}};
function moored(l,g,n){const G=new T.Group(),o=l=='sea'?MO.c:MO.f;G.position.set(o.x,o.y,o.z);G.rotation.y=o.a;
 if(l=='sea'){const M=B.c.M.clone().invert();for(const m of LOC.sea.wr.m){const q=new T.Mesh(m.geometry,m.material);q.keep=1;q.ghost=true;q.applyMatrix4(M);G.add(q)}for(const st of D_('c'))(st.P||[]).forEach(p=>{if(p[0]=='p')G.add(piece('c',p))});G.add(flags([[0,6.4,-12.9],[0,11.2,-1.4],[0,7.6,7.6],[0,4.6,13]]));for(const z of[-9,-4.5,0,4.5,9])add_(l,n,o,0,z,3.2)}
 else{const q=RA3.mesh('f',0);q.traverse(m=>{m.keep=1;m.ghost=true});q.position.x=20;G.add(q);for(let x=-46;x<=46;x+=5.5)add_(l,n,o,x,0,Math.max(1.5,RA3.half(x-20,6)))}
 // піна при борту: корабель сидить у воді, а не висить над нею
 const fo=RA3.foam(l=='sea'?10.5:25,l=='sea'?33:122);fo.position.y=.07-o.y;fo.position.x=l=='sea'?0:0;if(l=='sea')fo.rotation.y=H;fo.material.opacity=l=='sea'?.32:.42;G.add(fo);g.add(G);return G}
function add_(l,n,o,X,Z,r){const c=Math.cos(o.a),s=Math.sin(o.a),q={x:o.x+X*c+Z*s,z:o.z-X*s+Z*c,r,y0:o.y,y1:12};LOC[l].solid.push(q);n.s.push(q)}
function flags(P){const F=['#e2574a','#ffd447','#2aa7b5','#f7f5ec','#e8486a'],L=[];for(let j=1;j<P.length;j++){const a=P[j-1],b=P[j],n=Math.round(Math.hypot(b[2]-a[2],b[1]-a[1])/.85),at=t=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)-2.2*t*(1-t),lerp(a[2],b[2],t)];L.push(part(tubeP([0,.25,.5,.75,1].map(at),.02,16,4),'#4a4a44'));for(let i=1;i<n;i++){const[x,y,z]=at(i/n),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([x,y,z-.2,x,y,z+.2,x,y-.5,z],3));g.setIndex([0,1,2]);g.computeVertexNormals();L.push(part(g,F[i%5]))}}for(const g of L)if(g.attributes.uv)g.deleteAttribute('uv');const m=new T.Mesh(merge(L.map(g=>g.index?g.toNonIndexed():g)),RA3.CL);m.ghost=true;return m}
// викликається після кожної зміни водойми
function sync(l){if(!S()||!S().ra||!LOC[l]||!['sea','atl','ocean'].includes(l))return;bodies(l);const s=S().ra;if(l=='sea')show(B.c,!s.c.done);if(l=='atl'){show(B.b,s.a.st<6);show(B.s,s.a.st<9)}build(l)}
// ---------- робота під водою ----------
let tgt=null,job=null,spk=null,snd=0,hinted=0,refT=0,beaT=0;
function fx(){if(spk&&spk.l==CUR)return spk;if(spk)for(const q of[spk.a,spk.b])q.m.parent&&q.m.parent.remove(q.m);spk={l:CUR,a:RA3.spray(160,.16,'#ffd58a',1),b:RA3.spray(140,1.5,'#a59a80')};CUR.root.add(spk.a.m,spk.b.m);return spk}
const wk=()=>W[c.S.loc]&&c.mode=='dive'&&!c.dream()?W[c.S.loc]:null;
const _d=V(),_f=V();
function step(dt,best){const w=wk();tgt=null;if(!w)return false;const p=me.p,t=U.uT.value;
 // баржа наповнює балон
 if(w.bg.length&&p.y>-1.3&&me.air<me.max-1){for(const o of w.bg){const dx=p.x-o.x,dz=p.z-o.z,C=Math.cos(o.r),s=Math.sin(o.r),X=Math.abs(dx*C-dz*s),Z=Math.abs(dx*s+dz*C);if(X<17&&Z<10.5){me.air=Math.min(me.max,me.air+dt*me.max*.7);if((refT-=dt)<0){refT=6;c.say('There\'s a compressor on the barge: your tank is refilling.',3);c.sfx.bub()}}}}
 let bd=99;_f.set(0,0,-1).applyEuler(cam.rotation);for(const q of w.pts){const d=q.o.distanceTo(p),big=q.k=='a'?1.6:1,on=job&&job.q==q;_d.copy(p).sub(q.o);const L=Math.max(.01,_d.length());q.sp.position.copy(q.o).addScaledVector(_d,Math.min(L*.25,1.6)/L);const s=(.8+2.6*clamp(d/34,0,1))*big*(1+.14*Math.sin(t*3+q.sd));q.sp.scale.setScalar(s*(d<3?clamp((d-.9)/2.1,.25,1):1));q.sp.material.opacity=on?.25:(.62+.34*Math.sin(t*2.2+q.sd)**2)*clamp(1.7-d/52,0,1);
  if(d<bd){const cs=-_d.dot(_f)/L;if(d<3.3*big&&(cs>.35||d<1.5)){bd=d;tgt=q}}}
 if(best&&!job&&tgt&&best.p.distanceTo(p)<bd*.8)tgt=null;
 const b=$('take');
 if(job&&(job.q.o.distanceTo(p)>11||tgt&&tgt!=job.q&&job.q.o.distanceTo(p)>4.6)){job.q.t=job.t;job=null}
 if(job){const q=job.q,d=q.o.distanceTo(p),far=d>(q.k=='a'?6.6:4.6),F=fx();b.hidden=false;b.classList.add('nk');const pc=Math.min(99,Math.floor(job.t/q.s*100)),v=far?'Swim closer':pc+'% done';if(b.textContent!=v)b.textContent=v;if(!far){job.t+=dt;work(q,job.t/q.s,dt,F)}F.a.tick(dt,5,-999);F.b.tick(dt,-.25,-999);if(job.t>=q.s)finish(q);return true}
 if(spk&&spk.l==CUR){spk.a.tick(dt,5,-999);spk.b.tick(dt,-.25,-999)}
 if(tgt){b.hidden=false;if(b.textContent!=tgt.v)b.textContent=tgt.v;return true}
 if(w.pts.length&&(beaT-=dt)<0&&p.y<-3){beaT=26;if(hinted++<3)c.say('Work spots glow gold and are marked on the map. Left: '+w.pts.length+'.',5)}
 return false}
// іскри, бульбашки чи намул, поки триває робота
function work(q,k,dt,F){const o=q.o,t=q.p[0];if(!q.pc&&(t=='p'||t=='f'||t=='k')){q.pc=piece(q.k,q.p);q.G.add(q.pc)}snd-=dt;const rv=(a)=>(Math.random()-.5)*a,big=q.k=='a'?1.7:1;
 if(t=='p'){// зварюється край листа, вогник обходить його по колу
  const f=surf(q.k,q.p),a=k*2*PI*1.5,u=clamp(Math.cos(a)*.8,-.5,.5),v=clamp(Math.sin(a)*.8,-.5,.5),P=V(...f(u,v,.22)).applyMatrix4(B[bodyOf(q.k,q.i,q.p)].M);if(q.dc)q.dc.visible=k<.4;for(let i=0;i<3;i++)F.a.put(P,[rv(3),rv(2.4)+.8,rv(3)],.5+Math.random()*.4);q.fl=q.fl||q.w_;if(Math.random()<.5)bubble(P,2,.1);if(snd<0){snd=.16;c.tone(900+Math.random()*1700,.07,.022,'sawtooth',400)}}
 else if(t=='f'){const e=sstep(0,.96,k);q.pc.pm.scale.set(q.pc.ps.x*(.86+.14*e),q.pc.ps.y*(.22+.78*e),q.pc.ps.z*(.22+.78*e));if(Math.random()<dt*14){_d.copy(o);_d.x+=rv(2*big);_d.y+=rv(1);_d.z+=rv(2*big);bubble(_d,5,.35)}if(snd<0){snd=.4;c.sfx.bub()}}
 else if(t=='h'){if(q.dc)q.dc.scale.set(q.dc.hs.x*(1+.25*k),q.dc.hs.y*Math.max(.02,1-k),q.dc.hs.z*(1+.25*k));for(let i=0;i<2;i++){_d.copy(o);_d.x+=rv(5);_d.y+=rv(1.6)-1;_d.z+=rv(5);if(Math.random()<.5)F.b.put(_d,[rv(1.6),.5+Math.random(),rv(1.6)],2.4)}if(snd<0){snd=.3;c.sfx.dig()}}
 else if(t=='k'){if(snd<0){snd=.35;c.tone(140+Math.random()*60,.1,.09,'square',70)}}
 else if(snd<0){snd=.5;c.sfx.tick();}}
function finish(q){const s=S(),r=s.ra[q.k],st=RA.stage(s,q.k);job=null;r.p|=1<<q.i;const n=RA.left(s,q.k),all=st.P.length;c.sfx.fix();c.tone(660,.25,.1,'triangle',990,.1);bubble(q.o,20,.6);if(!n){r.st++;r.p=0;r.paid=0;s.ra.hi=1;c.sfx.buy()}
 c.toast(st.n+': '+(n?`${all-n} of ${all} ${st.did}`:'done!'),n?'':st.ok);build(s.loc);c.save()}
function take(){if(job)return true;if(!tgt)return false;job={q:tgt,t:tgt.t||0};snd=0;c.sfx.take();return true}
function reset(){job=null;tgt=null}
// точки для мапи
const marks=l=>W[l]&&W[l].pts.length?W[l].pts.map(q=>({x:q.o.x,z:q.o.z})):[],barge=l=>W[l]?W[l].bg:[];
// ---------- розділ «Підйом» ----------
const CK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
function html({money,plu,lock}){const s=S(),r=s.ra;if(!RA.open(s))return`<p class="lkn">${lock}<span>To unlock, reach the sea and buy a boat. Then you can raise a whole ship.</span></p><div class="loc one"><figure><img alt="" src="gram/v_wreck.webp"><figcaption><b>Raising ships</b><span>The trawler Seagull lies on the bottom of the sea. She can still be saved.</span></figcaption></figure></div>`;
 const k=RA.cur(s),d=RA.D[k],o=r[k];if(o.done&&k=='a')return over(money);
 const st=RA.stage(s,k),pd=RA.paid(s,k),n=RA.left(s,k),no=s.money<st.c,day=st.days&&o.paid?Math.max(0,o.w-s.day):0,total=d.st.reduce((a,x)=>a+x.c,0),im=k=='c'?'v_wreck':'r_atl';let btn='',nt='';
 if(!pd&&st.c)btn=`<button class="${no?'':'go'}" data-ra="${st.sc?'scene':'pay'}" ${no?'disabled':''}>${st.sc?st.go:'Pay for this stage'}<small>${no?money(st.c-s.money)+' short':money(st.c)}</small></button>`;
 else if(st.sc)btn=`<button class="go" data-ra="scene">${st.go}</button>`;else if(st.days)nt=`The shipyard is at work. ${day?`${day} ${plu(day,'dive','dives','dives')} left.`:'Done!'}`;
 else btn=k=='c'?'<button class="go" data-ra="dive">Dive to the Seagull</button>':'<button class="go" data-ra="sail">Head out to sea<small>“Atlant” marker on the chart</small></button>';
 const g=RA.busy(s)?`<div><dt>${RA.dk(s)?'An envelope from the docks':'Public fundraiser'}</dt><dd>${money(RA.gift(s))} per dive</dd></div>`:'';
 return`<div class="loc rai"><figure><img alt="" src="gram/${ENP(im)}.webp"><figcaption><b>${k=='c'?'The trawler Seagull':'The liner Atlant'}</b><span>${k=='c'?'Lies on the bottom of the sea, 27 meters deep.':'An ocean liner everyone spent forty years looking for. That day every person was saved, but the ship went down.'}</span></figcaption></figure><div class="lf"><div class="rnw"><h5>${st.n}</h5><p>${st.t}</p><dl>${pd&&n?`<div><dt>Spots left</dt><dd>${n} of ${st.P.length}</dd></div>`:''}${g}${k=='c'?'':r.dn?`<div><dt>${RA.dk(s)?'Passed along so far':'Raised by people so far'}</dt><dd>${money(r.dn)}</dd></div>`:''}</dl>${nt?`<p class="st">${nt}</p>`:''}<div class="lga">${btn}</div></div><ol class="rst">${d.st.map((x,i)=>`<li class="${i<o.st?'y':i==o.st?'n':''}">${i<o.st?CK:`<i>${i+1}</i>`}<span>${x.n}</span>${i>o.st&&x.c?`<small>${money(x.c)}</small>`:''}</li>`).join('')}</ol></div></div>${r.c.done?`<div class="rrp"><button data-ra="rep:c">Watch the Seagull lift again</button>${r.a.st>5?'<button data-ra="rep:b">Bow lift</button>':''}${r.a.st>8?'<button data-ra="rep:s">Stern lift</button>':''}</div>`:`<p class="note end">Raising ${d.g} costs ${money(total)} in all. You pay stage by stage, and finished work is never lost.</p>`}`}
const over=money=>`<div class="loc rai"><figure><img alt="" src="gram/en_r_open.webp"><figcaption><b>The Atlant floating museum</b><span>Moored by the island in the ocean. In the evening you can see its lights from shore.</span></figcaption></figure><div class="lf"><div class="rnw"><h5>Both ships are saved</h5><p>The Seagull runs tours from the port: ${money(RA.EXC)} per dive. The Atlant is now the museum's fifth hall, the biggest of all.</p><dl><div><dt>Raised by people for the lift</dt><dd>${money(S().ra.dn)}</dd></div></dl><div class="lga"><button class="go" data-ra="mus">To the museum</button></div></div></div></div><div class="rrp"><button data-ra="rep:c">Seagull lift</button><button data-ra="rep:b">Bow lift</button><button data-ra="rep:s">Stern lift</button><button data-ra="rep:o">Museum opening</button></div>`;
function act(d){const s=S(),k=RA.cur(s),o=s.ra[k],st=RA.stage(s,k);if(d.startsWith('rep:')){play(d.slice(4),1);return}
 if(d=='pay'){if(o.paid||!st.c||s.money<st.c)return;s.money-=st.c;o.paid=1;if(st.days)o.w=s.day+st.days;c.sfx.buy();s.said=`<b>${st.n}: paid.</b> `+(st.days?'The shipyard gets to work.':k=='c'?'The crane barge is anchored above the Seagull. Look for a golden glow underwater.':'The crew is waiting on site.');sync(s.loc);c.save();c.redraw();return}
 if(d=='dive'){if(s.loc!='sea')c.travel('sea');c.dive();return}
 if(d=='sail'){if(s.loc!='sea'&&s.loc!='ocean')c.travel('sea');c.chart('atl');return}
 if(d=='mus'){c.museum();return}
 if(d=='scene'&&st&&st.sc){if(!RA.paid(s,k)){if(s.money<st.c)return;s.money-=st.c}play(st.sc)}}
// після занурення «до «Чайки»» гравець одразу біля баржі
function spot(){const w=W.sea,b=B.c;if(!b)return null;const o=w&&w.bg[0]?w.bg[0]:null,p=o?V(5,0,-17).applyMatrix4(b.M):V(12,0,-6).applyMatrix4(b.M);return{x:p.x,z:p.z,yaw:Math.atan2(p.x-WRECK.x,p.z-WRECK.z)}}
// новий день на березі
function day(){const s=S(),r=s.ra,o=[];if(!RA.open(s))return'';reset();
 if(!r.hi&&!r.c.st&&!r.v){r.v=1;o.push('<b>The port wants to raise the Seagull.</b> The trawler has been in the sea for many years, but the hull is still sturdy. Details: Travel, under Salvage.')}
 if(RA.busy(s)){const g=RA.gift(s);r.dn+=g;s.money+=g;o.push(`${RA.dk(s)?'Someone at the docks left an envelope for the lift':'People raised money for the lift'}: ${c.money(g)}.`)}
 if(r.c.done){s.money+=RA.EXC;o.push(`Tours on the Seagull: ${c.money(RA.EXC)}.`)}
 const st=RA.stage(s,'a');if(r.c.done&&st&&st.days&&r.a.paid&&s.day>=r.a.w){r.a.st++;r.a.paid=0;r.a.p=0;o.push('<b>The shipyard is done!</b> The Atlant is whole again and on its way to the island. You\'re invited to the opening: see Travel.')}
 return o.join('<br>')}
// ---------- сцени ----------
const SC={on:false};
const HI=()=>{const r=Math.abs(S().rep);return r>=60?2:r>=25?1:0},DK=()=>SC.rep&&SC.k=='o'?!!S().ra.a.dk:RA.dk(S()),TWO=()=>!DK()&&S().rk.p>0&&S().rk.c>0;
const MSG={c:[['Zatyshnyi Port','We can see the mast! She\'s coming up!'],['Marichka from the pier','I\'m crying. My grandpa sailed on her for thirty years.'],['Coast News','Live: the Seagull is afloat again'],['Yurko, age 9','I\'m going to raise ships too!']],b:[['Coast News','Breaking: the bow of the Atlant is at the surface!'],['The captain\'s granddaughter','You can see the name on the side. It\'s really the one.'],['Savchuk the historian','Forty years of searching, and here it is.'],['Zatyshnyi Port','Every horn in the port is sounding for you today']],s:[['Mayak Shipyard','Preparing a dock for both halves'],['The captain\'s granddaughter','Now it\'s whole again'],['Coast News','Both halves of the Atlant are saved']],o:[['The captain\'s granddaughter','Grandpa said it would come back. Thank you.'],['Marichka from the pier','Tickets are sold out a month ahead!'],['Mrs. Halyna','And it all started with my keys!'],['Coast News','The Atlant floating museum is open']]};
// ті самі новини, коли ім'я гравця знають у порту, а не в місті
const MSGD={c:[['Zatyshnyi Port','We can see the mast! Don\'t ask who paid for the crane.'],['Coast News','The Seagull is up. Nobody will say where the money came from.'],['Marichka from the pier','I don\'t care who did it. Grandpa would have cried.'],['No name','Good work.']],b:[['Coast News','Breaking: the bow of the Atlant is at the surface!'],['The captain\'s granddaughter','You can see the name on the side. It\'s really the one.'],['No name','The docks can\'t sleep tonight because of you.'],['Savchuk the historian','I have questions about the client. But it\'s really the one!']],s:[['Mayak Shipyard','Paid in cash. Preparing the dock.'],['The captain\'s granddaughter','Now it\'s whole again'],['No name','Waiting for the opening. At night.']],o:[['No name','A fine night for an opening.'],['Lady in Black','We don\'t forget our own.'],['The captain\'s granddaughter','I don\'t care what they say at the docks. Thank you.'],['Coast News','The floating museum opened at midnight. The patron is unknown.']]},msg=k=>(DK()?MSGD:MSG)[k];
const CARD={c:s=>({h:'The Seagull Is Afloat',p:'In the wheelhouse they found a safe, and in it a compass. The one from the dream. The lid says “Atlant,” and the needle points steadily out to the ocean.',l:[['Thanks from the port',c.money(80000)],['Tours',c.money(RA.EXC)+' per dive'],['New goal','The Atlant']]}),
 b:s=>({h:'The Bow of the Atlant Is Up',p:'Half of the liner is already under tow to the shipyard. The stern remains: it lies in the same spot, waiting.',l:[['Museum foundation grant',c.money(60000)],['Next','the stern']]}),
 s:s=>({h:'The Atlant, Together Again',p:'Both halves are at the surface. The rest is up to the shipyard: weld the hull, paint the sides, turn on the lights.',l:[['Museum foundation grant',c.money(60000)],['Next','the shipyard, three dives']]}),
 o:s=>{const h=HI(),d=DK();return{h:d?'A Midnight Opening':'The Atlant floating museum',p:d?'There were no posters, but everyone who knows the way to the docks came. Hats, dark coats and thick envelopes. In the guest book there\'s a dash instead of the patron\'s name, and the docks say: one of ours.':TWO()?'Townspeople in white shirts on the deck, people in dark hats by the rail. Some shake your hand, others just nod. Each is sure they know the real you.':h>1?'The whole coast came. People whose lost things you returned brought their own family heirlooms to the museum. Even strangers are thanking you.':h?'The shore is full of people. Some came from far away, some just out of curiosity. They know you here now.':'It\'s a small crowd, but every one of them came aboard. The ship speaks for you, and trust is still to come.',l:[['Days in the game',s.dn],['Reputation',REP.name(s.rep)],['Followers',c.num(s.fol)],['Different finds',Object.keys(s.found).length],[d?'Envelopes for the lifts':'Raised by people',c.money(s.ra.dn)]],z:'Keep playing'}}};
// нагорода й новий стан записуються ще до сцени: якщо гру закрити посеред неї, нічого не пропаде
function win(k){const s=S(),r=s.ra,d={c:['c',4,80000,10,.12],b:['a',6,60000,5,.10],s:['a',9,60000,5,.08],o:['a',11,0,10,.25]}[k],o=r[d[0]];if(o.st>=d[1])return;o.st=d[1];o.p=0;o.paid=0;s.money+=d[2];if(k=='o')s.ra.a.dk=RA.dk(s)?1:0;if(k=='c')s.ra.c.dk=RA.dk(s)?1:0;GRAM.trust(s,RA.dk(s)?-d[3]:d[3],{c:'Seagull raised',b:'The Bow of the Atlant Is Up',s:'Atlant\'s stern raised',o:'Floating museum opened'}[k]);const g=FEED.gain(s,Math.round(200+s.fol*d[4]));if(k=='c'){r.c.done=1;r.k=1}if(k=='o'){r.a.done=1}
 const p=FEED.post(s,'ret',{k:'',c:2,x:{c:'The Seagull is afloat again! Thank you to everyone who chipped in.',b:'The first half of the Atlant has seen the sun.',s:'The Atlant is fully raised. Next stop, the shipyard.',o:RA.dk(s)?'The Atlant floating museum is open. At midnight, no speeches.':'The Atlant floating museum is open. Come on in!'}[k]});p.im='r_'+k;p.m=msg(k).map(m=>[m[0],m[1]]);p.f=g.n;c.save()}
const ease=(a,b,t)=>sstep(a,b,t),mv=M=>{};
const _p=V(),_q=V();
function look(px,py,pz,tx,ty,tz,k=1.45){_q.set(tx,ty,tz);_p.set(px,py,pz);const a=cam.aspect;if(a<1){const m=1+(k-1)*clamp((1.15-a)/.6,0,1);_p.sub(_q).multiplyScalar(m).add(_q);if(py>0&&_p.y<.7)_p.y=.7}cam.position.copy(_p);cam.lookAt(_q)}
// тіло корабля піднімається: y зсув, rz крен навколо власної середини
function lift(b,y,rx=0,rz=0,dx=0,dz=0){const o=B[b],c0=b=='c'?V(0,2,0):V(b=='b'?5:-45,8,0),C=c0.applyMatrix4(o.M),a=b=='c'?WRECK.a:RA3.LIE[b].a,g=o.g;g.matrixAutoUpdate=false;const R=new T.Matrix4().makeRotationY(a),Ri=R.clone().invert();g.matrix.makeTranslation(C.x+dx,C.y+y,C.z+dz).multiply(R).multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,0,rz))).multiply(Ri).multiply(new T.Matrix4().makeTranslation(-C.x,-C.y,-C.z));g.matrixWorldNeedsUpdate=true}
const worldOf=(b,p)=>V(...p).applyMatrix4(B[b].M).applyMatrix4(B[b].g.matrix);
function rig(b){// троси, піна, бризки
 const X={b,o:[],R:new T.Group()};CUR.root.add(X.R);X.sp=RA3.spray(1100,b=='c'?.2:.42);X.si=RA3.spray(260,b=='c'?3:7,'#5d7c80');X.si.m.material.opacity=.2;X.R.add(X.sp.m,X.si.m);for(const k of['b','s'])if(B[k]&&B[k].at)B[k].at.traverse(o=>{if(o.rp)o.visible=false});const big=b!='c';X.fo=RA3.foam(big?40:17,big?84:38);const m=B[b].M,o=V(big?(b=='b'?5:-45):0,0,0).applyMatrix4(m);X.fo.position.set(o.x,.1,o.z);X.fo.rotation.y=(big?RA3.LIE[b].a:WRECK.a+H);X.R.add(X.fo);
 // троси: від гака до палуби, кожен кадр тягнуться за корпусом
 const A=big?(b=='b'?[[-8,17,8.3],[10,17,-8]]:[[-32,17,8.3],[-52,17,-7]]):[[1.5,3.9,-9],[1.5,3.9,9]];X.ca=A.map((p,i)=>{const h=V(...hook(b,big?i:0));const c1=new T.Mesh(new T.CylinderGeometry(big?.1:.05,big?.1:.05,1,6),new T.MeshLambertMaterial({color:'#2f3437'}));X.R.add(c1);return{m:c1,p,h}});return X}
function rigT(X,dt,mode){for(const q of X.ca){const a=worldOf(X.b,q.p),d=q.h.clone().sub(a),l=d.length();q.m.position.copy(a).addScaledVector(d,.5);q.m.scale.set(1,l,1);q.m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}X.sp.tick(dt,9.8,0);X.si.tick(dt,-.12,-999)}
// вода збігає з корпусу й палуби
function pour(X,k,n){const b=X.b,big=b!='c';for(let i=0;i<n;i++){const s=Math.random()<.5?-1:1,q=big?(b=='b'?-20+Math.random()*48:-24-Math.random()*42):-12+Math.random()*24,y=big?6+Math.random()*11:1.5+Math.random()*2.4,p=worldOf(b,hullP(big?'a':'c',s,q,y,.15));if(p.y<.4||Math.random()>k)continue;const M=B[b].M.elements,nx=big?M[8]*s:M[0]*s,nz=big?M[10]*s:M[2]*s;X.sp.put(p,[nx*(.6+Math.random()*1.4),-.5,nz*(.6+Math.random()*1.4)],2.6)}}
function silt(X,n){const b=X.b,big=b!='c';for(let i=0;i<n;i++){const s=Math.random()<.5?-1:1,q=big?(b=='b'?-20+Math.random()*48:-24-Math.random()*42):-12+Math.random()*24,p=worldOf(b,hullP(big?'a':'c',s,q,big?1+Math.random()*3:.2+Math.random(),.6));X.si.put(p,[(Math.random()-.5)*1.4,.2+Math.random()*.5,(Math.random()-.5)*1.4],3.4)}if(Math.random()<.5){const p=worldOf(b,hullP(big?'a':'c',Math.random()<.5?1:-1,big?(b=='b'?-20+Math.random()*48:-24-Math.random()*42):-12+Math.random()*24,1,.8));bubble(p,14,big?2.4:1)}}
const horn=(v=.2)=>{c.tone(98,2.2,v,'sawtooth',96);c.tone(147,2.2,v*.7,'triangle',146);c.tone(196,2.1,v*.4,'triangle',195)},creak=()=>{c.tone(58+Math.random()*30,.9,.16,'sawtooth',44);c.tone(210+Math.random()*120,.5,.03,'square',120,.2)},cheer=()=>{for(let i=0;i<14;i++)c.tone(320+Math.random()*520,.35+Math.random()*.4,.018,'triangle',420+Math.random()*600,Math.random()*1.4)};
// кожна сцена: список кадрів {d тривалість, in() раз на початку, f(t,k,dt) щокадру, x підпис}
// частка людей із порту в натовпі
const pf=()=>DK()?.85:[0,.2,.3,.4][S().rk.p];
const SHOT={
c(){const X=rig('c'),m=V(0,2,0).applyMatrix4(B.c.M),ca=Math.cos(WRECK.a),sa=Math.sin(WRECK.a),at=(Xl,Zl)=>[m.x+Xl*ca+Zl*sa,m.z-Xl*sa+Zl*ca];X.fo.material.opacity=0;let sh=0,cr=null;
 return{X,L:[
 {d:7.5,x:'The pontoons are full. The crane pulled the cables tight.',f(t,k,dt){const y=ease(3.4,8.5,t)*2.6,j=(1-ease(6,7,t))*ease(1.4,3.4,t)*.02;lift('c',y,j*Math.sin(t*31),j*Math.sin(t*27));const[x,z]=at(16-2*k,-7+5*k);look(x,-22.6+k,z,m.x,-24+y*.7,m.z,1.3);if(t>1.2)silt(X,t<5?3:1);if((sh-=dt)<0&&t>1){sh=1.1;creak()}}},
 {d:6.5,x:'The bottom took a long time to let her go.',f(t,k,dt){const y=3+k*13;lift('c',y,.03*Math.sin(t*.9),.05*Math.sin(t*.7));const[x,z]=at(11,-13+3*k);look(x,-25.5,z,m.x,-25+y,m.z,1.2);silt(X,1);if((sh-=dt)<0){sh=1.6;c.sfx.bub()}}},
 {d:9.5,x:'First the mast, then the wheelhouse, then the whole deck.',in(){c.sfx.splash();notes('c')},f(t,k,dt){const y=lerp(16.5,25.9,ease(0,7.4,t));lift('c',y,.05*(1-k)*Math.sin(t*1.1),.07*(1-k)*Math.sin(t*.8+1));const[x,z]=at(-25+3*k,-15+6*k);look(x,3.4+1.2*k,z,m.x,1.2+1.8*k,m.z);pour(X,1-.7*ease(6.5,9.5,t),16);X.fo.material.opacity=.95*ease(0,1.4,t)*(1-.5*ease(7,9.5,t));if((sh-=dt)<0){sh=.5;if(t<7)c.sfx.splash()}}},
 {d:6,x:'',in(){horn();cr=1},f(t,k,dt){lift('c',26+.08*Math.sin(t*1.3),.012*Math.sin(t),.02*Math.sin(t*.8));const[x,z]=at(-15,-22+2*k);look(x,2,z,m.x,3.4,m.z);pour(X,.3,8);X.fo.material.opacity=.45*(1-k)}},
 {d:8,x:DK()?'You can spot the ones who paid for the crane from afar: hats and dark coats.':'Everyone who remembers her captain came to the shore.',in(){B.c.g.visible=false;X.R.visible=false;for(const g of W.sea.cr)g.visible=false;W.sea.mo||(W.sea.mo=moored('sea',W.sea.g,W.sea));const n=[10,16,24][HI()],P=[];for(let i=0;i<n;i++){const x=8+(i%8)*1.6+noise(i,3)*.5;P.push([x,zShore(x)+1.1+Math.floor(i/8)*1.55+noise(i,7)*.4])}SC.cr=RA3.crowd(CUR.root,P,{x:MO.c.x,z:MO.c.z},(x,z)=>Math.max(ground(x,z),.1),pf());cheer()},f(t,k,dt){SC.cr.tick(t,ease(.2,1.4,t));look(17.3-.7*k,3.9,74,19,2.6,44,1);if((sh-=dt)<0){sh=2.4;cheer()}}},
 {d:7,x:'',in(){SC.cr&&SC.cr.tick(9,1);horn(.14)},f(t,k,dt){SC.cr.tick(t+8,1);look(33-3*k,3.4+k,52-2*k,20.5,2.6,33)}}]}},
b(){return big('b')},s(){return big('s')},
o(){const G=W.ocean.mo,x0=G.position.x,z0=G.position.z,fw=RA3.works(CUR.root),h=HI();let sh=0,fi=1;const isl=(x,z)=>Math.max(ground(x,z),.1);
 const boom=()=>{c.tone(70,.5,.22,'triangle',38);for(let i=0;i<5;i++)c.tone(900+Math.random()*1600,.09,.02,'square',400,.25+Math.random()*.6)},fire=(dt,r)=>{if((fi-=dt)<0){fi=r*(.6+Math.random()*.8);fw.fire(x0-46+Math.random()*92,31+Math.random()*17,z0-14+Math.random()*18,8+Math.random()*6);boom()}};
 const crowd_=()=>{const n=[12,22,34][h],P=[];for(let i=0;i<n;i++){const x=-6+(i%12)*1.5+noise(i,3)*.6;P.push([x,oShore(x)+1.1+Math.floor(i/12)*1.6+noise(i,7)*.4])}SC.cr=RA3.crowd(CUR.root,P,{x:x0,z:z0},isl,pf(),DK())};
 return{X:{R:new T.Group(),end(){fw.clear();G.position.set(x0,MO.f.y,z0)}},T:(dt)=>fw.tick(dt),L:[
 {d:8.5,x:'The shipyard worked day and night.',in(){crowd_();horn(.12)},f(t,k,dt){G.position.x=x0-95*(1-ease(0,9.5,t));look(-6+4*k,2.6,-2,G.position.x+22,8.5,z0,1.1)}},
 {d:8,x:DK()?'At midnight the Atlant came back on its own, without a horn.':'And one evening the Atlant came back on its own, under its own power.',f(t,k,dt){G.position.x=x0-10*(1-ease(0,8,t));look(G.position.x+62-10*k,3.2+3*k,z0+30,G.position.x+22,9.5,z0,1.3)}},
 {d:9.5,x:DK()?['A few dark figures on the shore.','On the shore are people you\'d never meet by day.','All the night folk of the docks are on the shore.'][h]:['The first visitors have gathered on the shore.','Half the town is on the shore.','The whole coast is on the shore.'][h],in(){G.position.x=x0;cheer();notes('o');fi=.2},f(t,k,dt){SC.cr.tick(t,ease(.2,1.5,t));fire(dt,.8);look(1+2*k,5.2,74,5,8.5,0,1);if((sh-=dt)<0){sh=2.4;cheer()}}},
 {d:8,x:DK()?['The money came from the docks. The ship is for everyone now.','Nobody asks where the money came from. Everyone came to see.','Somebody ordered fireworks and didn\'t leave a name.'][h]:TWO()?'Some came to say thank you, others to remind you they can keep quiet.':['Trust comes slowly. But the museum\'s doors are open to all.','They recognize you. Some brought family heirlooms to the museum.','Every item you returned brought someone here.'][h],f(t,k,dt){SC.cr.tick(t+9,1);fire(dt,.7);look(-30+14*k,9+3*k,z0+66,x0-4,13,z0,1.35)}},
 {d:8,x:'',in(){horn(.18)},f(t,k,dt){SC.cr.tick(t+17,1);fire(dt,1);look(x0+26-8*k,4.4,z0+74-6*k,x0-2,14,z0,1.35)}}]}}};
// половини «Атланта»: одна сцена для носа й корми, з різним світлом і кадрами
function big(b){const X=rig(b),n=b=='b',M=B[b].M,m=V(n?5:-45,8,0).applyMatrix4(M),a=RA3.LIE[b].a,ca=Math.cos(a),sa=Math.sin(a),at=(Xl,Zl)=>[m.x+Xl*ca+Zl*sa,m.z-Xl*sa+Zl*ca],UP=n?39.9:39.6,e=n?1:-1;X.fo.material.opacity=0;let sh=0;
 return{X,L:[
 {d:8,x:n?'Forty years of silence. And suddenly the steel groaned.':'The cranes returned for the second half.',f(t,k,dt){const y=ease(3.6,9.5,t)*3.2,j=(1-ease(6.5,7.6,t))*ease(1.4,3.4,t)*.006;lift(b,y,j*Math.sin(t*29),j*Math.sin(t*23));const[x,z]=at(e*(33-4*k),25-3*k);look(x,-39+2*k,z,...((q)=>[q[0],-36+y*.6,q[1]])(at(e*9,0)),1.15);if(t>1.2)silt(X,t<6?6:2);if((sh-=dt)<0&&t>1){sh=1.2;creak()}}},
 {d:7.5,x:n?'Thousands of tons slowly started to rise.':'Propellers that hadn\'t turned in forty years began to move.',f(t,k,dt){const y=4+k*16;lift(b,y,.012*Math.sin(t*.8),e*.03*Math.sin(t*.45));const[x,z]=at(e*(30-5*k),22);look(x,-41.4,z,...((q)=>[q[0],-34+y,q[1]])(at(e*4,0)),1.1);silt(X,2);if((sh-=dt)<0){sh=1.8;creak()}}},
 {d:11,x:n?'First the mast appeared.':'A funnel rose above the water, and a deck behind it.',in(){c.sfx.splash()},f(t,k,dt){const y=lerp(24,UP,ease(0,9.4,t));lift(b,y,.02*(1-k)*Math.sin(t*.9),e*.035*(1-ease(5,10,t)));const[x,z]=at(e*(46-6*k),40-6*k);look(x,3+2.5*k,z,...((q)=>[q[0],3.5+5*k,q[1]])(at(e*8,0)));pour(X,1-.6*ease(8,11,t),26);X.fo.material.opacity=.95*ease(.4,2.4,t)*(1-.45*ease(9,11,t));if((sh-=dt)<0){sh=.6;if(t<9)c.sfx.splash()}}},
 {d:8,x:n?'Letters emerged on the side.':'The whole stern came into the light, right down to the propellers.',in(){horn();notes(b)},f(t,k,dt){lift(b,UP+.1*Math.sin(t*1.1),.004*Math.sin(t),.004*Math.sin(t*.8));const[x,z]=at(n?40-7*k:-34+7*k,33-3*k);look(x,4.6+3*k,z,...((q)=>[q[0],7.8,q[1]])(at(n?9:-11,8)));pour(X,.4,16);X.fo.material.opacity=.5*(1-k*.6)}},
 {d:8,x:'',in(){cheer();const n=[3,5,8][HI()];SC.cr=null;const g=W.atl.cr[0];if(g){const P=[],c0=Math.cos(g.rotation.y),s0=Math.sin(g.rotation.y);for(let i=0;i<n;i++){const X=-3.4+(i%4)*1.25,Z=-4.4+Math.floor(i/4)*1.2;P.push([g.position.x+X*c0+Z*s0,g.position.z-X*s0+Z*c0,1.81])}SC.cr=RA3.crowd(CUR.root,P,{x:m.x,z:m.z},null,pf())}},f(t,k,dt){if(SC.cr)SC.cr.tick(t,ease(.2,1.4,t));lift(b,UP+.1*Math.sin(t*1.1),.004*Math.sin(t),0);const[x,z]=at(e*(36-12*k),62);look(x,9+3*k,z,m.x,8,m.z);pour(X,.15,4);X.fo.material.opacity=.2}}]}}
let nT=[];function notes(k){const P=$('lftP');P.innerHTML='';msg(k).slice(0,2+HI()).forEach((m,i)=>nT.push(setTimeout(()=>{const d=document.createElement('p');d.innerHTML=`<b>${m[0]}</b><span>${m[1]}</span>`;P.append(d);while(P.children.length>(document.documentElement.classList.contains('short')?2:3))P.firstChild.remove();c.sfx.ping()},900+i*1500)))}
const LOCK_={c:'sea',b:'atl',s:'atl',o:'ocean'},TOD={c:0,b:0,s:2,o:2};
function play(k,rep){if(SC.on||c.voy())return;const s=S(),was={tod:s.tod,wx:s.wx,loc:s.loc,ra:null};if(!rep)win(k);SC.on=true;SC.k=k;SC.rep=rep;SC.was=was;SC.i=-1;SC.t=0;SC.cr=null;c.out();$('lft').hidden=false;$('lft').className='black';$('lftX').textContent='';$('lftC').hidden=true;$('lftP').innerHTML='';
 // водойма будується за чорним екраном
 setTimeout(()=>{const r=s.ra,sv=[r.c.done,r.a.st,r.c.st];s.loc=LOCK_[k];s.tod=k=='o'&&DK()?3:TOD[k];s.wx=0;
  // на час сцени корабель ще лежить на дні
  if(k=='c'){r.c.done=0;r.c.st=3}else if(k=='b')r.a.st=5;else if(k=='s')r.a.st=8;c.loc(s.loc);r.c.done=sv[0];r.a.st=sv[1];r.c.st=sv[2];SC.loc=LOCK_[k];SC.dim=c.LC[SC.loc].dim;
  c.moor(false);SC.sh=SHOT[k]();c.snap();c.go();next();c.tick(.016);setTimeout(()=>$('lft').classList.remove('black'),120)},700)}
function next(){const L=SC.sh.L;SC.i++;SC.t=0;if(SC.i>=L.length){card();return}const h=L[SC.i];if(SC.i&&!c.calm){$('lft').classList.add('cut');setTimeout(()=>$('lft').classList.remove('cut'),260)}$('lftX').textContent=h.x||'';$('lftX').classList.toggle('on',!!h.x);if(h.in)h.in()}
function card(){SC.end=1;const o=CARD[SC.k](S());$('lft').classList.add('fin');$('lftX').classList.remove('on');$('lftC').innerHTML=`<h2>${o.h}</h2><p>${o.p}</p><dl>${o.l.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><button class="go" id="lftG">${o.z||'Next'}</button>`;$('lftC').hidden=false;$('lftG').onclick=()=>{c.sfx.tick();done()};$('lftG').focus({preventScroll:true})}
function tick(dt){if(!SC.on||!SC.sh)return;const L=SC.sh.L,i=Math.min(SC.i,L.length-1),h=L[i];SC.t+=dt;const t=SC.end?h.d+SC.t*.35:SC.t;h.f(t,SC.end?1:clamp(t/h.d,0,1),dt);if(SC.sh.X.ca)rigT(SC.sh.X,dt);if(SC.sh.T)SC.sh.T(dt);if(!SC.end&&SC.t>=h.d)next()}
// під водою в сцені видно далі, ніж під час плавання, а прожектори баржі підсвічують корпус
function env(){if(!SC.on||!SC.sh)return;if(U.uUnder.value){U.uDens.value=.076*LOOK[SC.loc].murk*.5;U.uDim.value=SC.loc=='sea'?.8:.7;U.uTorch.value=0}}
function skip(){if(!SC.on||!SC.sh||SC.end)return;const L=SC.sh.L;for(let j=SC.i+1;j<L.length;j++)if(L[j].in)L[j].in();SC.i=L.length-1;SC.t=0;nT.forEach(clearTimeout);nT=[];$('lftP').innerHTML='';card()}
function done(){$('lft').classList.add('black');nT.forEach(clearTimeout);nT=[];setTimeout(()=>{const s=S(),X=SC.sh.X;if(X.R.parent)X.R.parent.remove(X.R);if(X.end)X.end();if(SC.cr)SC.cr.clear();for(const b of['c','b','s'])if(B[b]){B[b].g.matrix.identity();B[b].g.matrixWorldNeedsUpdate=true;B[b].g.visible=B[b].on}s.tod=SC.was.tod;s.wx=SC.was.wx;s.loc=SC.was.loc;const k=SC.k,rep=SC.rep;SC.on=false;SC.sh=null;SC.end=0;$('lft').hidden=true;$('lft').className='';
  c.home(rep?SC.was.loc:k=='c'?'sea':k=='o'?'ocean':['sea','ocean'].includes(SC.was.loc)?SC.was.loc:'sea',rep?'':{c:'<b>The compass points to the Atlant.</b> There\'s a new marker on the sea chart, far past the reef.',b:'<b>The Atlant\'s bow is at the shipyard.</b> Now for the stern.',s:'<b>Both halves are raised.</b> All that\'s left is to join them at the shipyard.',o:'<b>The Atlant is moored by the island.</b> The museum has a fifth hall. The game goes on, and you can keep diving.'}[k],k=='o'&&!rep)},650)}
$('lftS').onclick=skip;
return{SC,env,sync,step,take,reset,marks,barge,html,act,day,spot,play,tick,skip,get job(){return job},get pts(){return wk()?wk().pts:[]},W,B,find:l=>W[l]&&W[l].pts}}
