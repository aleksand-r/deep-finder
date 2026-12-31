// Сон на початку гри: яскравий риф, блиск у глибині, борт «Атланта», остання хвилина повітря, пробудження біля річки й короткі кадри про весь шлях.
// Водойма «dream» живе лише тут: її немає на мапі, у збереженні й у «Мандрах». Поки сон триває, гра має окремий S (dreamIn у game.js), тож справжній прогрес не чіпається.
Object.assign(LOOK,{dream:{hi:'#6fe6f2',lo:'#0a3f78',att:.24,murk:.27,clr:.08,moss:.3,deep:1}});
const DHEAD=[[-9,25,4.2,3],[8,21,4.6,3.2],[-3,12,4,2.8],[19,29,3.8,2.6],[-22,17,4.8,3.4],[18,10,4.4,3],[-14,5,3.6,2.8],[31,18,4.6,3.2],[-34,28,4.8,3.4],[6,34,3,1.7],[-40,8,4.4,3.2],[38,4,4.4,3]];
const ATL={x:-4,z:-51,a:-.10,rx:.13,H:17,sink:3.4};
function groundDream(x,z){const n=noise(x*.09+31,z*.09)*.6+noise(x*.4,z*.4+11)*.17,w=z+3*Math.sin(x*.08)+2*noise(x*.12+3,1);
 let y=-4.6-2.2*sstep(44,14,z)-7*(1-sstep(-9,4,w))-11.5*(1-sstep(-24,-9,w))-6.5*(1-sstep(-38,-24,w));
 for(const[p,q,R,h]of DHEAD){const k=(x-p)**2+(z-q)**2;if(k<R*R*9)y+=h*.78*Math.exp(-k/(R*R))}
 return Math.min(y,-1.9)+n*(1+.8*(1-sstep(-30,2,w)))}
// ---------- корпус ----------
// X уздовж корабля (ніс праворуч), Y від кіля, повертає півширину; борт до самого носа розвалений угору
function atlHull(){const bow=y=>30+2.6*Math.pow(y/ATL.H,1.6),half=(X,Y)=>{const e=bow(Y),t=clamp((X+8)/(e+8),0,1),v=clamp(Y/ATL.H,0,1);return 8.6*Math.pow(1-Math.pow(t,1.9+1.5*v),.86)*(1-.34*Math.pow(1-v,3)*(1+t))};return{bow,half}}
function buildAtlant(){const{bow,half}=atlHull(),H_=ATL.H,L=[],PT=[],G=[],M_=new T.Matrix4().makeRotationFromEuler(new T.Euler(ATL.rx,ATL.a,0,'YXZ')).setPosition(ATL.x,groundDream(ATL.x,ATL.z)-ATL.sink,ATL.z);
 const paint=(x,y,z)=>{const n=noise(x*.33,y*.7+z*.2)+.5*noise(x*1.7,y*2.3),run=noise(x*2.6,y*.16)*.7+noise(x*5.2,y*.3)*.3;let c=y<5.4?lin('#7c3a30'):y>H_-1.5?lin('#c9c4b2'):lin('#26303a');if(Math.abs(y-5.5)<.16)c=lin('#c9c4b2');
  if(run>.24)c.lerp(lin('#8a4a26'),clamp((run-.24)*2.4,0,.8));if(n>.52)c.lerp(lin('#5f7a5c'),clamp((n-.52)*2.2,0,.7));
  // стики листів обшивки
  const s=Math.min(Math.abs(((x+200)%4.2)-2.1),Math.abs(((y+.6)%2.3)-1.15)*1.6);return c.multiplyScalar((s<.05?.62:1)*(.78+.3*noise(x*4,y*4+z)))};
 // пробоїна в борту: темний провал із рваним краєм
 const hm=(x,y)=>Math.hypot((x+13)/4.6,(y-6.2)/2.5)/(1+.3*noise(Math.atan2(y-6.2,x+13)*2.2,3)+.12*noise(Math.atan2(y-6.2,x+13)*7,9)),hole=(x,y)=>hm(x,y)<.97;
 for(const s of[1,-1]){const nx=s>0?230:70,ny=s>0?44:12,P=[],I=[];for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const Y=j/ny*H_,u=i/nx,X0=lerp(-74,bow(Y),Math.pow(u,.82)),m=s>0?hm(X0,Y):9,e=m<1&&m>.7?1/m:1,X=-13+(X0+13)*e,Y1=6.2+(Y-6.2)*e,z=half(X,Y1)+.05*noise(X*.7,Y1*.7)-(e>1?.12:0);P.push(X,Y1,s*z);if(i&&j){const q=i*(ny+1)+j,b=q-ny-1,if_=s>0&&[q,b,q-1,b-1].some(k=>hole(P[k*3],P[k*3+1]));if(if_)continue;s>0?I.push(b-1,q-1,b,q-1,q,b):I.push(b-1,b,q-1,q-1,b,q)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();L.push(part(g,paint))}
 // темне нутро за пробоїною
 L.push(part(new T.BoxGeometry(22,11,.3,6,4,1),'#0a1014',[-13,6.4,5]));for(let i=0;i<4;i++)L.push(part(new T.BoxGeometry(.18,6.4,.5),'#4a3a2e',[-17.4+i*2.7,6.2,5.6],[.12,0,rr(-.05,.05)]));
 // палуба, фальшборт, поручні
 {const P=[],I=[],n=60;for(let i=0;i<=n;i++){const X=lerp(-74,bow(H_)-.2,Math.pow(i/n,.82)),w=half(X,H_);for(let j=0;j<=6;j++){P.push(X,H_-1+.1*(1-Math.abs(j/3-1)),(j/3-1)*w);if(i&&j){const q=i*7+j,b=q-7;I.push(b-1,b,q-1,q-1,b,q)}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();L.push(part(g,(x,y,z)=>lin('#7d7458').multiplyScalar((Math.abs((z+50)%.5-.25)<.04?.6:1)*(.75+.3*noise(x,z)))))}
 {const R=[];for(let i=0;i<=46;i++){const X=lerp(-50,bow(H_)-.35,i/46);R.push([X,H_,half(X,H_)-.05])}for(const h of[.45,.95])L.push(part(tubeP(R.map(([x,y,z])=>[x,y+h,z]),.045,120,5),'#8f8a78'));for(const[x,y,z]of R)L.push(part(cyl(.04,.05,.95,5),'#8f8a78',[x,y+.48,z]))}
 // ілюмінатори двома рядами
 {const ring=tor(.27,.065,2*PI,16),eye=cyl(.25,.25,.05,14);for(const Y of[8.3,11.3])for(let X=-58;X<18;X+=2.1){if(hole(X,Y)||Math.hypot((X+13)/5.8,(Y-6.2)/3.6)<1)continue;const z=half(X,Y),yw=Math.atan2(half(X-.3,Y)-half(X+.3,Y),.6);for(const[g,c,d]of[[ring,'#a08648',.02],[eye,noise(X*3,Y)>.42?'#caa24a':'#0c1a22',0]]){const q=g.clone();if(g==eye)q.rotateX(H);q.rotateY(yw);q.translate(X,Y,z+d);L.push(part(q,c))}}}
 // назва: літери зі смуг, накладених на борт
 {const F={A:[[0,0,.5,1],[1,0,.5,1],[.2,.36,.8,.36]],T:[[0,1,1,1],[.5,0,.5,1]],L:[[0,0,0,1],[0,0,1,0]],N:[[0,0,0,1],[1,0,1,1],[0,1,1,0]]},W=1.35,h=1.9,st=2.05;let X0=9.2;const Y0=12.9;for(const ch of'ATLANT'){for(const[a,b,c,d]of F[ch]){const n=7,P=[],I=[],dx=(c-a)*W,dy=(d-b)*h,l=Math.hypot(dx,dy),px=-dy/l*.15,py=dx/l*.15,e=.13/l;for(let i=0;i<=n;i++){const t=lerp(-e,1+e,i/n);for(const k of[-1,1]){const X=X0+a*W+dx*t+px*k,Y=Y0+b*h+dy*t+py*k;P.push(X,Y,half(X,Y)+.075)}if(i){const q=i*2;I.push(q-2,q,q-1,q-1,q,q+1)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();G.push(part(g,(x,y,z)=>lin('#e9e2c8').multiplyScalar(noise(x*3.1,y*3.4)>.34?.55:.95)))}X0+=st}}
 // якір у клюзі, надбудова, труби, щогла
 {const X=23.4,Y=10.6,z=half(X,Y);L.push(part(tor(.62,.16,2*PI,20),'#59564c',[X,Y,z+.05],[0,.75,0]),part(cyl(.16,.2,3,10),'#4a3a30',[X,Y-1.5,z+.35]),part(tor(1.05,.2,PI,16),'#4a3a30',[X,Y-2.1,z+.42],[PI,.75,0]))}
 for(const[X,w,h,d,y]of[[-22,44,3.2,11,0],[-24,36,2.6,9,3.2],[-10,9,2.6,10,3.2]]){L.push(part(new T.BoxGeometry(w,h,d,Math.ceil(w/2),2,3),(x,q,z)=>lin(noise(x*.6,q+z)>.3?'#8f9a86':'#c3beac').multiplyScalar(.7+.3*noise(x*2,q*2+z)),[X,H_-1+y+h/2,0]));for(let x=X-w/2+1.2;x<X+w/2-.6;x+=1.9)PT.push(part(new T.BoxGeometry(.9,.8,.08),noise(x,y)>.3?'#1b2d35':'#0c1a22',[x,H_-1+y+h*.55,d/2+.02]))}
 for(const X of[-16,-31,-46])L.push(part(new T.CylinderGeometry(1.75,1.9,8.6,26,8,true),(x,y,z)=>(y>H_+10.4?lin('#1c2024'):lin('#a8662c')).multiplyScalar(.65+.4*noise(x*.8,y*.8+z)),[X,H_+7.6,0],[0,0,.10],[1.25,1,1]));
 L.push(part(cyl(.14,.24,15,10),'#6b5a3e',[12,H_+6,0],[0,0,.12]),part(tubeP([[12.6,H_+12,0],[20,H_+5.4,0],[31,H_+.3,0]],.03,16,4),'#6b5a3e'));
 const g=merge([...L,...PT,...G].map(q=>{q.deleteAttribute&&q.deleteAttribute('uv');return q}));g.applyMatrix4(M_);add(g,mat({side:T.DoubleSide}));return M_}
let dreamTick=()=>{};
function buildDream(){const l=LOC.dream=newLoc(groundDream);scene.add(l.root);useLoc(l);seed=20261;
 {const W=170,n=136,g=new T.PlaneGeometry(W,W,n,n);g.rotateX(-H);g.translate(0,0,-14);const P=g.attributes.position,uv=g.attributes.uv,C=new Float32Array(P.count*3),k=new T.Color(),a=lin('#efe2bd'),b=lin('#9aa286'),c=lin('#5a6470');for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),y=ground(x,z);P.setY(i,y);uv.setXY(i,x/3.8,z/3.8);k.copy(a).lerp(b,clamp(noise(x*.09+3,z*.09)*.6+(-y-11)*.03,0,.8)).lerp(c,sstep(-14,-30,y)*.5);C.set([k.r,k.g,k.b],i*3)}g.setAttribute('color',new T.BufferAttribute(C,3));g.computeVertexNormals();add(g,MBED);meshGround(l,g,n,n,-W/2,-14-W/2,W,W)}
 // скелясті ворота на краю рифу: крізь них видно темнішу воду
 add(merge([[-17,-8,3.6,-6],[21,-10,4,-7],[-36,-13,5.4,-8],[41,-14,5.6,-7],[-24,-26,3.6,-20],[33,-29,4.6,-19]].map(s=>stackRock(...s))),MROCK);
 buildAtlant();
 const free=(x,z)=>!(z<-37&&z>-66),reef=(o,a,b)=>{const h=DHEAD[rnd()*DHEAD.length|0],t=rnd()*6.283,r=Math.sqrt(rnd())*h[2]*2.1,wl=rnd()<.28,x=wl?rr(-46,46):h[0]+Math.cos(t)*r,z=wl?rr(-9,3):h[1]+Math.sin(t)*r,y=ground(x,z);if(-y<a||-y>b+(wl?7:4)||solid.some(s=>Math.hypot(x-s.x,z-s.z)<s.r+.3))return false;o.position.set(x,y,z);return true},at=(o,a,b)=>{const x=rr(-60,60),z=rr(-70,46),y=ground(x,z);if(-y<a||-y>b||!free(x,z)||solid.some(s=>Math.hypot(x-s.x,z-s.z)<s.r+.4))return false;o.position.set(x,y,z);return true};
 seaFlora(reef,at,1.05);seaCarpet({near:k=>{const h=DHEAD[rnd()*DHEAD.length|0],t=rnd()*6.283,R=Math.sqrt(rnd())*h[2]*1.5*k;return[h[0]+Math.cos(t)*R,h[1]+Math.sin(t)*R]},wide:()=>[rr(-48,48),rr(-16,46)],dmax:24,no:(x,z)=>!free(x,z),bad:(x,z)=>Math.abs(x)<2.5&&z>30,rock:50,grass:4600,turf:1200,rub:1500,kp:[[-16,28],[13,16],[27,24],[-29,20]]});
 rocks(110,'#8f8a80',(o,b)=>{if(!at(o,9,40))return;const s=b?rr(.7,2):rr(.12,.6);if(b&&Math.hypot(o.position.x-DITEM[0],o.position.z-DITEM[1])<4)return;o.scale.set(s,s*rr(.5,.9),s*rr(.7,1.2));if(s>.7)solid.push({x:o.position.x,z:o.position.z,r:s*.9,y0:-99,y1:o.position.y+s*.7});return tint(.6,1.05)});
 shoal('tang',20,.42,{x:-5,y:-4,z:26,s:2.2,R:7,w:.09});shoal('butter',20,.36,{x:7,y:-4.2,z:24,s:2,R:7,w:.1});shoal('clown',14,.24,{x:-3,y:-4.6,z:13,s:1.4,R:4,w:.12});shoal('butter',14,.34,{x:18,y:-4.6,z:12,s:2,R:6,w:.1});shoal('tang',12,.42,{x:-20,y:-4.6,z:16,s:2,R:6,w:.09});shoal('mack',56,.34,{x:0,y:-9,z:-6,s:3,R:16,w:.07});shoal('mack',30,.38,{x:8,y:-24,z:-30,s:2.6,R:12,w:.05});
 const R=l.root,tu=seaTurtle(R),mt=[0,1].map(i=>GIANT.mesh('manta',2.4,R,i*1.3)),wh=GIANT.mesh('whale',15,R),q=V(),q2=V(),path=(o,p,t)=>{p(t,q);p(t+.2,q2);o.position.copy(q);o.lookAt(q2)};
 l.film=[];
 dreamTick=(dt,t)=>{// черепаха зустрічає біля самого старту, манти йдуть краєм рифу, кит пропливає над кораблем
  path(tu,(s,v)=>{const a=-s*.085+.9;v.set(1+Math.cos(a)*9,0,26+Math.sin(a)*10);v.y=Math.max(ground(v.x,v.z)+1.5,-3.1+Math.sin(s*.2)*.7);v.y=Math.min(v.y,-1)},t);tu.swim(t*1.7);
  mt.forEach((o,i)=>path(o,(s,v)=>{const a=s*.075+i*.5;v.set(Math.cos(a)*(22+i*4),-6.5-i*2,-9+Math.sin(a)*8);v.y=Math.max(v.y,ground(v.x,v.z)+2.2)},t));
  path(wh,(s,v)=>{const a=s*.035+2.6;v.set(Math.cos(a)*46,-9+Math.sin(s*.07)*2,-30+Math.sin(a)*9)},t)};dreamTick(0,0)}
// річ зі сну лежить під самою назвою, на світлому піску
const DITEM=[11,-38];BUILD.dream=buildDream;
// маячок: сяйво, видне здалека крізь імлу, лише коли його не затуляє риф
const DGLOW=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(.1,'rgba(255,232,160,.8)');g.addColorStop(.3,'rgba(255,208,110,.13)');g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(0,0,128,128);x.globalCompositeOperation='lighter';for(const[w,h]of[[122,3],[3,122]]){const q=x.createRadialGradient(64,64,0,64,64,60);q.addColorStop(0,'rgba(255,245,205,.9)');q.addColorStop(1,'rgba(255,220,140,0)');x.fillStyle=q;x.fillRect(64-w/2,64-h/2,w,h)}
 const m=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,transparent:true,depthWrite:false,toneMapped:false}));m.renderOrder=7;m.visible=false;scene.add(m);return m})();

// дороговказ: напівпрозорі стрілочки пливуть у воді від гравця до блиску, над дном. Коли дороги не видно, той самий знак стоїть біля краю екрана (#drA)
const DWAY=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,.42, .62,0,-.16, .62,0,-.44, 0,0,.14, -.62,0,-.16, -.62,0,-.44],3));g.setIndex([0,1,2,0,2,3,0,3,5,0,5,4]);g.rotateX(-.55);
 const N=5,L=[],a=V(),b=V(),c=V();for(let i=0;i<N;i++){const m=new T.Mesh(g,new T.MeshBasicMaterial({color:'#fff0b8',side:T.DoubleSide,fog:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,transparent:true,depthWrite:false,toneMapped:false}));m.renderOrder=6;m.visible=false;m.frustumCulled=false;scene.add(m);L.push(m)}
 // точка дороги за s метрів від гравця: пряма до речі, але не нижче дна й не вище поверхні
 const at=(p,o,d,s,v)=>{const k=Math.min(1,s/d);v.lerpVectors(p,o,k);v.y=clamp(lerp(p.y-.85,o.y+.5,k),ground(v.x,v.z)+.75,-.7);return v};
 const off=()=>{for(const m of L)m.visible=false;return''};
 // k: сила 0..1; повертає бік екрана, куди повернути погляд: l r u d або порожньо
 return{off,tick(p,o,t,k,calm){const d=Math.hypot(o.x-p.x,o.z-p.z);if(k<=0||d<4)return off();const fade=k*sstep(4,8,d),run=calm?.5:t*.55%1;
  L.forEach((m,i)=>{const s=2.5+(i+run)*1.25,f=Math.sin(Math.PI*clamp((i+run)/N,0,1));m.visible=s<d-1;at(p,o,d,s,m.position);at(p,o,d,s+.6,b);m.lookAt(b);m.material.opacity=.62*f*fade});
  at(p,o,d,5,a);cam.updateMatrixWorld();cam.worldToLocal(c.copy(a));const ty=Math.tan(cam.fov/114.592),tx=ty*cam.aspect,z=-c.z;
  if(z<.2||Math.abs(c.x)>tx*z*.92)return c.x<0?'l':'r';return Math.abs(c.y)>ty*z*.92?c.y>0?'u':'d':''}}})();

// ---------- хід сну ----------
// c з game.js: say, sfx, me, touch, calm, item() річ на дні, finish(new) кінець; фази: free, air, далі wake() і кадри
const DREAM=c=>{const $=i=>document.getElementById(i),root=document.documentElement,B=$('drm'),A=$('drA');let on=false,ph='',t=0,told=0,near=0,cam0=null,camT=0,tm=[],idx=0,held=false;
 const wait=(f,s)=>{const i=setTimeout(f,s*1000);tm.push(i)},clear=()=>{tm.forEach(clearTimeout);tm=[]},show=n=>{B.className=n},way=s=>{const w=s&&'on '+s;if(A.className!=w)A.className=w};
 const LINES=['Start with your home river: hold your breath and dive.','Find the village the lake has hidden.','Buy a boat and head far out to sea.','Take a submersible down to where there\'s no sun.','Open your own museum of finds.','And one day, raise a whole ship from the bottom.'],PIC=['st_river','st_lake','st_sea','st_sub','st_mus','st_atl'];
 // картинки кадрів вантажаться, поки гравець плаває
 const pre=()=>PIC.forEach(k=>{const i=new Image();i.src=`gram/${k}.webp`});
 function start(){on=true;ph='free';t=told=near=0;clear();cam0=null;B.hidden=false;show('swim');$('drS').textContent='Skip the dream';root.classList.add('dreamy');root.classList.remove('dair');pre();c.say(c.touch?'Left thumb swims, right thumb looks around.':'WASD to swim, mouse to look: click to capture it.',7)}
 function tick(dt){t+=dt;const me=c.me,o=c.item();dreamTick(dt,t);
  if(ph=='free'){me.air=me.max;const d=o?o.p.distanceTo(me.p):0;if(o){const k=clamp(d/40,.05,1),s=(.9+5.4*k)*sstep(1.6,6,d)*(1+.16*Math.sin(t*3.1)+.10*Math.sin(t*7.7));DGLOW.visible=d>1.8;DGLOW.position.copy(me.p).sub(o.p).setLength(Math.min(d*.3,2.2)).add(o.p);DGLOW.position.y+=.25+s*.16;DGLOW.scale.setScalar(s);DGLOW.material.opacity=.55+.35*Math.sin(t*2.3)**2}
   way(o?DWAY.tick(me.p,o.p,t,sstep(1.5,4,t),c.calm):DWAY.off());
   // без поспіху: спершу дивимось на риф, підказки приходять самі
   if(told<1&&t>9){told=1;c.say(c.touch?'Look down and swim forward to go deeper.':'Look down and swim forward to go deeper. Space up, Shift down.',6)}
   if(told<2&&(t>24||me.p.z<2)){told=2;c.say('Hey, see that? Past the reef, down deep, something is glimmering.',6);c.sfx.ping()}
   if(told<3&&o&&d<27){told=3;c.say('What is that ship?..',5)}
   if(told>1&&o&&(near+=dt)>(told>2?14:20)&&d>5){near=0;const a=Math.atan2(-(o.p.x-me.p.x),-(o.p.z-me.p.z))-me.yaw,q=Math.atan2(Math.sin(a),Math.cos(a));c.say('The glint is '+(Math.abs(q)<.5?'straight ahead, deeper':Math.abs(q)>2.3?'behind you':q>0?'on the left':'on the right')+'.',4)}}
  else if(ph=='air'){DGLOW.visible=false;if(!held&&(near+=dt)>1.1){held=true;c.say('You\'re running out of air! Go up!',6)}}}
 // річ у руках: повітря, про яке досі не думав, раптом скінчується
 function got(){ph='air';way(DWAY.off());near=0;held=false;c.me.max=30;c.me.air=11.5;root.classList.add('dair');c.sfx.take()}
 function wake(){if(ph=='wake')return;ph='wake';clear();DGLOW.visible=false;way(DWAY.off());show('black');c.out();c.sfx.bub();
  wait(()=>{show('black txt');$('drT').textContent='That dream again…'},.9);wait(()=>{show('black');c.shore();cam0=1;camT=0},3.2);wait(()=>show('eyes'),3.8);wait(()=>{show('eyes txt low');$('drT').textContent='The bank of your home river. Morning.'},6.2);wait(()=>story(0),9.4)}
 // кадри про весь шлях: самі змінюються, дотик гортає
 function story(i){clear();ph='story';idx=i;if(i>=PIC.length)return end();cam0=null;show('film');$('drS').textContent='Skip';const F=$('drF'),im=document.createElement('figure');im.innerHTML=`<img alt="" src="gram/${PIC[i]}.webp"><figcaption>${LINES[i]}</figcaption>`;im.className='k'+i%3+' '+PIC[i];if(F.lastChild)F.lastChild.classList.add('old');F.append(im);while(F.children.length>2)F.firstChild.remove();requestAnimationFrame(()=>requestAnimationFrame(()=>im.classList.add('on')));$('drP').innerHTML=PIC.map((_,j)=>`<i class="${j<=i?'y':''}"></i>`).join('');
  if(i==PIC.length-1){show('film last');return}wait(()=>story(i+1),2.9)}
 function end(){clear();on=false;ph='';cam0=null;DGLOW.visible=false;way(DWAY.off());show('');B.hidden=true;$('drF').innerHTML='';root.classList.remove('dreamy','dair');c.finish()}
 $('drS').onclick=e=>{e.stopPropagation();if(!on)return;if(ph=='free'||ph=='air')wake();else if(ph=='wake'){clear();c.shore();story(0)}else end()};
 $('drG').onclick=e=>{e.stopPropagation();if(ph=='story')end()};$('drF').onclick=()=>{if(ph=='story'&&idx<PIC.length-1)story(idx+1)};
 addEventListener('keydown',e=>{if(!on||!/Enter|Space|Escape/.test(e.code)||e.repeat)return;if(ph=='story'){e.preventDefault();idx<PIC.length-1?story(idx+1):end()}else if(e.code=='Escape')$('drS').click()},true);
 return{start,tick,got,wake,end,get on(){return on},get ph(){return ph},
  // чи керує гравець: лише тоді працює пірнання
  get swim(){return on&&(ph=='free'||ph=='air')},
  // пробудження: погляд із неба повільно опускається на річку й збігається зі звичайним видом берега
  view(cam,dt){if(!cam0)return false;camT+=dt;const k=c.calm?1:sstep(.6,5.2,camT);cam.position.y-=(1-k)*.95;cam.position.x-=(1-k)*.5;cam.rotateX((1-k)*.62);cam.rotateZ((1-k)*.16);return true}}};
