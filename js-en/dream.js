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

// дороговказ: течія. Тонкі білі пасма тягнуться у воді до блиску: це частина сцени, тож вони ховаються за предметами й тануть в імлі.
// Напрям беруть із поля течії (сітка, шлях з усіх місць до речі повз скелі). Якщо гравець відвернувся, пасма народжуються перед ним і завертають до цілі.
const DFLOW=(()=>{const X0=-54,Z0=-64,C=1.5,W=73,D_=74,n=W*D_,DX=new Float32Array(n),DZ=new Float32Array(n),HY=new Float32Array(n);let ready=false;
 const rnd_=Math.random,N=62,M=18,P=new Float32Array(N*M*6),A=new Float32Array(N*M*2),E=new Float32Array(N*M*4),I=[],L=[];
 for(let i=0;i<N;i++){L.push({on:false,big:i<46,t:0,h:[],p:V(),v:V()});for(let j=0;j<M;j++){const q=(i*M+j)*2;for(let s=0;s<2;s++)E.set([s*2-1,j/(M-1)],(q+s)*2);if(j)I.push(q-2,q,q-1,q-1,q,q+1)}}
 const g=new T.BufferGeometry(),pa=new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage),aa=new T.BufferAttribute(A,1).setUsage(T.DynamicDrawUsage);g.setAttribute('position',pa);g.setAttribute('a',aa);g.setAttribute('e',new T.BufferAttribute(E,2));g.setIndex(I);
 const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,
  vertexShader:'attribute float a;attribute vec2 e;varying float k;varying vec2 v;void main(){k=a;v=e;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
  fragmentShader:'varying float k;varying vec2 v;void main(){float s=1.-v.x*v.x;gl_FragColor=vec4(.84,.97,1.,k*s*s);\n#include <colorspace_fragment>\n}'}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;scene.add(m);
 // значення сітки між вузлами
 const grid=(F,x,z)=>{const u=clamp((x-X0)/C,0,W-1.01),w=clamp((z-Z0)/C,0,D_-1.01),i=u|0,j=w|0,a=u-i,k=j*W+i;return lerp(lerp(F[k],F[k+1],a),lerp(F[k+W],F[k+W+1],a),w-j)};
 // висота течії: над дном, а через невисокий камінь перетікає зверху
 const hy=(x,z)=>grid(HY,x,z);
 function build(o,free){const B=new Uint8Array(n),UPP=new Float32Array(n),K=new Float32Array(n).fill(1e9),at=(i,j)=>j*W+i,near=[];
  for(let j=0;j<D_;j++)for(let i=0;i<W;i++){const x=X0+i*C,z=Z0+j*C;const g0=Math.min(-1,ground(x,z)+2.1);let y=g0,q=0;while(!(q=free(x,y,z))&&y<-1.7)y+=.7;B[at(i,j)]=q?0:1;HY[at(i,j)]=q?y:g0;UPP[at(i,j)]=q?y-g0:0}
  // над каменем підйом починається завчасно й плавно
  for(let k=0;k<3;k++){const S=HY.slice();for(let j=1;j<D_-1;j++)for(let i=1;i<W-1;i++){const q=at(i,j),m=(S[q-1]+S[q+1]+S[q-W]+S[q+W])/4;HY[q]=Math.max(S[q]*.5+m*.5,UPP[q]>0?S[q]:-99)}}
  const cost=new Float32Array(n);for(let j=0;j<D_;j++)for(let i=0;i<W;i++){let q=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(B[at(clamp(i+a,0,W-1),clamp(j+b,0,D_-1))])q++;cost[at(i,j)]=B[at(i,j)]?14:1+q*.8+UPP[at(i,j)]*.12}
  // відстань від речі з урахуванням перешкод (рівняння ейконала, проходи сіткою з чотирьох кутів): дорога без зламів сітки
  const s=at(clamp(Math.round((o.x-X0)/C),0,W-1),clamp(Math.round((o.z-Z0)/C),0,D_-1));K[s]=0;
  for(let r=0;r<16;r++){const fx=r&1,fz=r&2;for(let b=0;b<D_;b++)for(let a=0;a<W;a++){const i=fx?W-1-a:a,j=fz?D_-1-b:b,q=at(i,j);if(q==s)continue;const u=Math.min(i?K[q-1]:1e9,i<W-1?K[q+1]:1e9),w=Math.min(j?K[q-W]:1e9,j<D_-1?K[q+W]:1e9),c=cost[q],e=Math.abs(u-w)>=c?Math.min(u,w)+c:(u+w+Math.sqrt(2*c*c-(u-w)**2))/2;if(e<K[q])K[q]=e}}
  for(let j=0;j<D_;j++)for(let i=0;i<W;i++){let bx=0,bz=0,bs=0;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++){const x=i+a,z=j+b,l=Math.hypot(a,b);if(!l||x<0||z<0||x>=W||z>=D_)continue;const f=Math.max(0,(K[at(i,j)]-K[at(x,z)])/l);bx+=a/l*f**4;bz+=b/l*f**4}bs=Math.hypot(bx,bz)||1;DX[at(i,j)]=bx/bs;DZ[at(i,j)]=bz/bs}
  for(let k=0;k<2;k++)for(const F of[DX,DZ]){const S=F.slice();for(let j=1;j<D_-1;j++)for(let i=1;i<W-1;i++){const q=at(i,j);F[q]=S[q]*.4+(S[q-1]+S[q+1]+S[q-W]+S[q+W])*.15}}ready=true}
 // напрям течії в точці; біля самої речі вона йде просто до неї
 function dir(x,z,o,v){v.set(grid(DX,x,z),0,grid(DZ,x,z)).normalize();const ox=o.x-x,oz=o.z-z,d=Math.hypot(ox,oz)||1,s=sstep(9,4,d);v.x=lerp(v.x,ox/d,s);v.z=lerp(v.z,oz/d,s);return v.normalize()}
 const goal=(x,z,o)=>lerp(hy(x,z),o.y+.6,sstep(9,2,Math.hypot(o.x-x,o.z-z)));
 const a=V(),b=V(),c=V(),e=V(),fw=V(),rt=V(),up=V();let first=true;
 // чи видно дорогу попереду
 const seen=(p,o,q)=>{a.copy(p);for(let i=0;i<5;i++){dir(a.x,a.z,o,b);a.add(b)}a.y=lerp(p.y,goal(a.x,a.z,o),.4);cam.worldToLocal(c.copy(a));const ty=Math.tan(cam.fov/114.592);return c.z<-.2&&Math.abs(c.x)<-c.z*ty*cam.aspect*q&&Math.abs(c.y)<-c.z*ty*q};
 function spawn(l,p,o,vis){const sp=l.big?rr(1.5,2.5):rr(1.9,3);l.sp=sp;l.ph=rr(0,6.28);l.len=l.big?rr(1.7,4.2):rr(.25,.6);l.w=l.big?rr(.02,.06):rr(.007,.012);l.al=l.big?rr(.6,1):rr(.6,.95);l.life=rr(2.8,4.4);l.dy=rr(-.8,.6);l.die=0;
  if(vis){let s=.9+7*Math.pow(rnd_(),1.5);a.copy(p);while(s>0){dir(a.x,a.z,o,b);a.addScaledVector(b,Math.min(s,.8));s-=.8}const q=rnd_()*2*PI,R=rr(.75,1.9),w=Math.cos(q)*R*1.15;l.dy=Math.sin(q)*R*.8;const d=Math.hypot(a.x-p.x,a.z-p.z);l.p.set(a.x-b.z*w,lerp(p.y-.1,goal(a.x,a.z,o),sstep(2,14,d))+l.dy,a.z+b.x*w);l.v.copy(b).multiplyScalar(sp)}
  else{const d=rr(2.6,6.5),ty=Math.tan(cam.fov/114.592);cam.getWorldDirection(fw);rt.set(1,0,0).applyQuaternion(cam.quaternion);up.set(0,1,0).applyQuaternion(cam.quaternion);dir(p.x,p.z,o,b);{const q=b.dot(rt);if(Math.abs(q)>.3||!side)side=q<0?-1:1}const s=side;l.p.copy(p).addScaledVector(fw,d).addScaledVector(rt,d*ty*cam.aspect*(rr(-.8,.5)*s)).addScaledVector(up,d*ty*rr(-.6,.45));l.dy=l.p.y-p.y+.1;l.v.copy(fw).setY(0).multiplyScalar(.3).addScaledVector(rt,s*.9).normalize().multiplyScalar(sp)}
  l.p.y=clamp(l.p.y,ground(l.p.x,l.p.z)+.45,-.35);l.t=0;l.on=l.big?FREE(l.p.x,Math.max(l.p.y,ground(l.p.x,l.p.z)+.96),l.p.z):true;l.h=[l.p.clone()]}
 let FREE=()=>true,fr=0,vis=true,vt=0,side=0;
 return{dir,off(){m.visible=false;for(const l of L)l.on=false;first=true},build(o,free){FREE=free;build(o,free);first=true},
  // k: сила 0..1; calm: спокійний рух, тоді повільніше й без знесення
  tick(me,o,dt,k,calm){const p=me.p,D=Math.hypot(o.x-p.x,o.z-p.z);if(!ready||k<=0){this.off();return}m.visible=true;fr++;cam.updateMatrixWorld();if((vt-=dt)<0){vt=.15;const v=seen(p,o,vis?1.05:.8);if(v!=vis){vis=v;for(const l of L){c.copy(l.p);cam.worldToLocal(c);if(c.z>-.5)l.die=l.die||.001}}}
   const near=sstep(2.5,7,D),slow=calm?.45:1;
   // течія ледь підносить гравця; проти неї можна вільно плисти
   if(!calm&&D>5&&p.y<-.25){dir(p.x,p.z,o,b);const f=k*near*.85*dt;me.v.x+=b.x*f;me.v.z+=b.z*f;me.v.y+=clamp((goal(p.x,p.z,o)-p.y)*.25,-.35,.2)*f}
   L.forEach((l,i)=>{if(!l.on){if(!vis&&i%5>1)return;if((l.w8=(l.w8||0)-dt)>0&&!first)return;spawn(l,p,o,vis);l.w8=rr(0,.2);if(!l.on)return;if(first)l.t=rr(0,l.life*.5)}
    l.t+=dt;if(l.die)l.die+=dt;const h=dt*slow,x=l.p.x,z=l.p.z;dir(x,z,o,b);const gy=ground(x,z)+.5,ty=clamp(Math.max(lerp(p.y-.1,goal(x,z,o),sstep(2,14,Math.hypot(x-p.x,z-p.z)))+l.dy*near,gy),-60,-.35);
    if(l.big&&(fr+i)%5==0){a.copy(l.p).addScaledVector(l.v,.45);l.lift=FREE(a.x,Math.max(a.y,ground(a.x,a.z)+.96),a.z)?Math.max(0,(l.lift||0)-.5):1.8;if(l.lift&&!FREE(x,Math.max(l.p.y,gy+.46),z))l.die=l.die||.001}
    c.copy(b).multiplyScalar(l.sp);c.x-=b.z*Math.cos(l.t*1.7+l.ph)*.28;c.z+=b.x*Math.cos(l.t*1.7+l.ph)*.28;c.y=clamp((ty-l.p.y)*.8,-1.6,1.2)+(l.lift||0)+Math.sin(l.t*2.1+l.ph)*.22;l.v.lerp(c,1-Math.exp(-h*2.1));l.p.addScaledVector(l.v,h);if(l.p.y<gy-.15)l.p.y=gy-.15;if(l.p.y>-.3)l.p.y=-.3;
    if(l.p.distanceTo(o)<1.4||l.t>l.life/slow)l.die=l.die||.001;if(l.die>.7){l.on=false;return}
    const st=l.len/(M-1);if(l.p.distanceTo(l.h[0])>=st){l.h.unshift(l.p.clone());if(l.h.length>M)l.h.pop()}});first=false;
   // пасма повернуті до ока; ширина не менша за піксель, вдалині тануть
   L.forEach((l,i)=>{const env=l.on?k*l.al*sstep(0,.45,l.t)*(l.die?1-l.die/.7:1)*Math.min(1,l.h.length/6):0;for(let j=0;j<M;j++){const q=(i*M+j)*2,H_=l.h,n_=H_.length;let u=j/Math.min(M-1,Math.max(1,n_)),s=0;const pt=j?H_[Math.min(j-1,n_-1)]:l.p;if(!pt||!env||j>n_){const z=pt||l.p;P.set([z.x,z.y,z.z,z.x,z.y,z.z],q*3);A[q]=A[q+1]=0;continue}
     const nx=H_[Math.min(j,n_-1)],pv=j>1?H_[j-2]:l.p;e.subVectors(pv,nx);if(e.lengthSq()<1e-8)e.copy(l.v);c.subVectors(pt,cam.position);const d=c.length();e.cross(c).normalize();const w0=l.w*(.12+.88*Math.sin(Math.PI*Math.pow(u,.7))),w=Math.max(w0,d*.0013);s=env*Math.pow(1-u,.9)*1.25*sstep(0,.34,u)*(.72+.28*Math.sin(u*9+l.ph+l.t))*Math.min(1,w0/w+.25)*sstep(.7,1.7,d)*Math.exp(-d*.055);
     P.set([pt.x-e.x*w,pt.y-e.y*w,pt.z-e.z*w,pt.x+e.x*w,pt.y+e.y*w,pt.z+e.z*w],q*3);A[q]=A[q+1]=s}});pa.needsUpdate=aa.needsUpdate=true}}})();

// ---------- хід сну ----------
// c з game.js: say, sfx, me, touch, calm, item() річ на дні, finish(new) кінець; фази: free, air, далі wake() і кадри
const DREAM=c=>{const $=i=>document.getElementById(i),root=document.documentElement,B=$('drm');let on=false,ph='',t=0,told=0,near=0,cam0=null,camT=0,tm=[],idx=0,held=false;
 const wait=(f,s)=>{const i=setTimeout(f,s*1000);tm.push(i)},clear=()=>{tm.forEach(clearTimeout);tm=[]},show=n=>{B.className=n};
 const LINES=['Find the village the lake has hidden.','Take a submersible down to where there\'s no sun.','And one day, raise a whole ship from the bottom.'],PIC=['st_lake','st_sub','st_atl'];
 // картинки кадрів вантажаться, поки гравець плаває
 const pre=()=>PIC.forEach(k=>{const i=new Image();i.src=`gram/${ENP(k)}.webp`});
 function start(){on=true;ph='free';t=told=near=0;clear();cam0=null;B.hidden=false;show('swim');$('drS').textContent='Skip the dream';root.classList.add('dreamy');root.classList.remove('dair');pre();{const o=c.item();if(o)DFLOW.build(o.p,c.free)}c.say(c.touch?'Left thumb swims, right thumb looks around.':'WASD to swim, mouse to look: click to capture it.',7)}
 function tick(dt){t+=dt;const me=c.me,o=c.item();dreamTick(dt,t);
  if(ph=='free'){me.air=me.max;const d=o?o.p.distanceTo(me.p):0;if(o){const k=clamp(d/40,.05,1),s=(.9+5.4*k)*sstep(1.6,6,d)*(1+.16*Math.sin(t*3.1)+.10*Math.sin(t*7.7));DGLOW.visible=d>1.8;DGLOW.position.copy(me.p).sub(o.p).setLength(Math.min(d*.3,2.2)).add(o.p);DGLOW.position.y+=.25+s*.16;DGLOW.scale.setScalar(s);DGLOW.material.opacity=.55+.35*Math.sin(t*2.3)**2}
   o?DFLOW.tick(me,o.p,dt,sstep(.6,2.4,t),c.calm):DFLOW.off();
   // без поспіху: спершу дивимось на риф, підказки приходять самі
   if(told<1&&t>9){told=1;c.say(c.touch?'Look down and swim forward to go deeper.':'Look down and swim forward to go deeper. Space up, Shift down.',6)}
   if(told<2&&(t>24||me.p.z<2)){told=2;c.say('Hey, see that? Past the reef, down deep, something is glimmering.',6);c.sfx.ping()}
   if(told<3&&o&&d<27){told=3;c.say('What is that ship?..',5)}
   if(told>1&&o&&(near+=dt)>(told>2?14:20)&&d>5){near=0;const a=Math.atan2(-(o.p.x-me.p.x),-(o.p.z-me.p.z))-me.yaw,q=Math.atan2(Math.sin(a),Math.cos(a));c.say('The glint is '+(Math.abs(q)<.5?'straight ahead, deeper':Math.abs(q)>2.3?'behind you':q>0?'on the left':'on the right')+'.',4)}}
  else if(ph=='air'){DGLOW.visible=false;if(!held&&(near+=dt)>1.1){held=true;c.say('You\'re running out of air! Go up!',6)}}}
 // річ у руках: повітря, про яке досі не думав, раптом скінчується
 function got(){ph='air';DFLOW.off();near=0;held=false;c.me.max=30;c.me.air=11.5;root.classList.add('dair');c.sfx.take()}
 function wake(){if(ph=='wake')return;ph='wake';clear();DGLOW.visible=false;DFLOW.off();show('black');c.out();c.sfx.bub();
  wait(()=>{show('black txt');$('drT').textContent='That dream again…'},.7);wait(()=>{show('black');c.shore();cam0=1;camT=0},2.6);wait(()=>show('eyes'),3.1);wait(()=>{show('eyes txt low');$('drT').textContent='The bank of your home river.'},5);wait(()=>story(0),7.8)}
 // кадри про весь шлях: самі змінюються, дотик гортає
 function story(i){clear();ph='story';idx=i;if(i>=PIC.length)return end();cam0=null;show('film');$('drS').textContent='Skip';const F=$('drF'),im=document.createElement('figure');im.innerHTML=`<img alt="" src="gram/${ENP(PIC[i])}.webp"><figcaption>${LINES[i]}</figcaption>`;im.className='k'+i%3+' '+PIC[i];if(F.lastChild)F.lastChild.classList.add('old');F.append(im);while(F.children.length>2)F.firstChild.remove();requestAnimationFrame(()=>requestAnimationFrame(()=>im.classList.add('on')));$('drP').innerHTML=PIC.map((_,j)=>`<i class="${j<=i?'y':''}"></i>`).join('');
  if(i==PIC.length-1){show('film last');return}wait(()=>story(i+1),2.9)}
 function end(){clear();on=false;ph='';cam0=null;DGLOW.visible=false;DFLOW.off();show('');B.hidden=true;$('drF').innerHTML='';root.classList.remove('dreamy','dair');c.finish()}
 $('drS').onclick=e=>{e.stopPropagation();if(!on)return;if(ph=='free'||ph=='air')c.out();c.shore();end()};// один пропуск веде просто на берег
 $('drG').onclick=e=>{e.stopPropagation();if(ph=='story')end()};$('drF').onclick=()=>{if(ph=='story'&&idx<PIC.length-1)story(idx+1)};
 addEventListener('keydown',e=>{if(!on||!/Enter|Space|Escape/.test(e.code)||e.repeat)return;if(ph=='story'&&e.code!='Escape'){e.preventDefault();idx<PIC.length-1?story(idx+1):end()}else if(e.code=='Escape')$('drS').click()},true);
 return{start,tick,got,wake,end,get on(){return on},get ph(){return ph},
  // чи керує гравець: лише тоді працює пірнання
  get swim(){return on&&(ph=='free'||ph=='air')},
  // пробудження: погляд із неба повільно опускається на річку й збігається зі звичайним видом берега
  view(cam,dt){if(!cam0)return false;camT+=dt;const k=c.calm?1:sstep(.6,5.2,camT);cam.position.y-=(1-k)*.95;cam.position.x-=(1-k)*.5;cam.rotateX((1-k)*.62);cam.rotateZ((1-k)*.16);return true}}};
