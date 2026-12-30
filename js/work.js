// Майстерня: стіл, річ у руках, пальцем стирається бруд, потім ремонт.
const WORK=(()=>{
const s=new T.Scene(),c=new T.PerspectiveCamera(30,1,.5,40),Y=6,cv=document.getElementById('c');let M=null,e=null,api=null,pts=[],left=1,heal=0,melt=0,built=false,D=5,drag=null,spin=0,idleT=0,foam=null,FP=[],sT=0,LT=[],fit=null;
function build(){built=true;const w=(a,b)=>(x,y,z)=>lin(a).lerp(lin(b),.5+.5*noise(x*7,y*1.3+z*7)),L=[],I=[];
 for(let i=-16;i<17;i++)L.push(part(new T.BoxGeometry(.58,9,.1),w(i%2?'#5a3d28':'#4c3322','#6d4c31'),[i*.6,Y,-2.9+(i%3)*.012]));
 for(let i=0;i<5;i++)L.push(part(new T.BoxGeometry(21,.16,.86),w(i%2?'#8d6440':'#7c5636','#a47a4e'),[0,Y-1.62,-2.4+i*.9]));
 L.push(part(new T.BoxGeometry(21,.1,.62),w('#7c5636','#916945'),[0,Y+1.62,-2.55]),part(new T.BoxGeometry(21,.1,.62),w('#7c5636','#916945'),[0,Y+3.0,-2.55]));
 L.push(...TOOLS.wall(Y));
 s.add(new T.Mesh(merge(L),mat()));
 const put=(k,x,y,z,h,ry,rx=0)=>{const m=new T.Mesh(GEO[k],IM);GEO[k].computeBoundingBox();const b=GEO[k].boundingBox,q=h/(b.max.y-b.min.y);m.scale.setScalar(q);m.rotation.set(rx,ry,0);m.position.set(x,y-b.min.y*q,z);s.add(m)};
 const sh=Y+1.67;put('lamp',-1.05,sh,-2.5,.95,.4);put('jug',.05,sh,-2.5,.8,2.6);put('bottle',.75,sh,-2.5,.85,0);put('samovar',2.2,sh,-2.5,1.1,.5);put('clock',-2.6,sh,-2.5,1.15,.25);put('bottle',1.15,sh,-2.6,.7,2);
 put('box',-2.3,Y-1.54,-1.2,.6,.5);put('can',2.2,Y-1.54,-1.1,.5,1);
 const d=new T.DirectionalLight('#fff0d0',2.1);d.position.set(-2,4,4);const p=new T.PointLight('#ffb765',14,0,1.6);p.position.set(1.4,Y+2.2,.4);const hm=new T.HemisphereLight('#dff0ea','#6d5138',1.15);s.add(d,hm,p);LT=[[d,2.1],[hm,1.15],[p,14]];
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(60*3).fill(-99),3));foam=new T.Points(g,new T.PointsMaterial({color:'#f4fffb',size:.12,transparent:true,opacity:.6,depthWrite:false,map:(()=>{const q=document.createElement('canvas');q.width=q.height=32;const x=q.getContext('2d');x.fillStyle='#fff';x.beginPath();x.arc(16,16,14,0,7);x.fill();return new T.CanvasTexture(q)})()}));foam.frustumCulled=false;s.add(foam);for(let i=0;i<60;i++)FP.push({p:V(0,-99,0),v:V(),t:0})}
let fi=0;const puff=(p,n)=>{for(let i=0;i<n;i++){const f=FP[fi=(fi+1)%60];f.p.copy(p);f.p.x+=(Math.random()-.5)*.14;f.p.y+=(Math.random()-.5)*.14;f.p.z+=.05;f.v.set((Math.random()-.5)*.5,.1-Math.random()*.3,.3*Math.random());f.t=.5+Math.random()*.5}};
const ray=new T.Raycaster(),nd=new T.Vector2(),lp=V(),a=V(),z3=V();
const near=(x,y,r=22)=>{let h=hit(x,y);for(let i=0;i<8&&!h;i++){const q=i%2?r:r*.55;h=hit(x+Math.cos(i*.785)*q,y+Math.sin(i*.785)*q)}return h};
function hit(x,y){nd.set(x/SCR.w*2-1,1-y/SCR.h*2);ray.setFromCamera(nd,c);M.p.updateMatrixWorld(true);const h=ray.intersectObject(M.o,false)[0];return h||null}
function scrub(h,k){lp.copy(h.point);M.o.worldToLocal(lp);const mn=U.uMn.value,iv=U.uIv.value,R=.34*M.r,p=[lp.x,lp.y,lp.z],lo=[],hi=[],ax=['x','y','z'];ax.forEach((q,i)=>{lo[i]=Math.max(0,Math.floor((p[i]-R-mn[q])*iv[q]*DN));hi[i]=Math.min(DN-1,Math.ceil((p[i]+R-mn[q])*iv[q]*DN))});
 for(let i=lo[2];i<=hi[2];i++)for(let j=lo[1];j<=hi[1];j++)for(let l=lo[0];l<=hi[0];l++){const d=Math.hypot(mn.x+(l+.5)/DN/iv.x-p[0],mn.y+(j+.5)/DN/iv.y-p[1],mn.z+(i+.5)/DN/iv.z-p[2])/R;if(d<1){const n=(i*DN+j)*DN+l;DIRT[n]=Math.max(0,DIRT[n]-k*255*(1-d*d))}}
 DTEX.needsUpdate=true;puff(h.point,2);let t=0;for(const n of pts)t+=DIRT[n];left=t/pts.length/255;judge()}
// поки світиться підказка, річ не домивається й не тріскає сама від тертя спереду: спершу гравець бачить стрілку щонайменше три секунди
function judge(){if(tn.on&&tn.age<3)return;if(left<at&&api.brk())crack();else if(left<.16)finish()}
function finish(){if(!e||e.c||melt)return;if(api.brk()){crack();return}melt=1}
// зламана річ: справжні уламки з shard.js, кожен окремою формою; k від 0 (ціла) до 1 (розійшлися)
let BR=null,brk=0;
const drop=()=>{if(BR)for(const m of M.o.children)m.geometry.dispose();BR=null};
function shards(){const L=SHARD.make(e.k).map(q=>{const m=new T.Mesh(q.g,IMW);M.o.add(m);return{m,...q}}),q0=new T.Quaternion(),s0=M.p.scale.x;M.o.geometry=NONE;
 return k=>{for(const q of L){q.m.quaternion.copy(q0).slerp(q.q,k);q.m.position.copy(q.c).applyQuaternion(q.m.quaternion).negate().add(q.c).addScaledVector(q.d,k)}M.p.scale.setScalar(s0*(1-.17*k))}}
const NONE=new T.BufferGeometry();NONE.setAttribute('position',new T.BufferAttribute(new Float32Array(0),3));
function crack(){melt=heal=0;drag=null;DIRT.fill(0);DTEX.needsUpdate=true;left=0;api.snap();BR=shards();brk=.001;for(let i=0;i<7;i++)puff(z3.set((Math.random()-.5)*.9,Y+(Math.random()-.5)*.9,.4),5)}
let at=.5;function open(entry,o){if(!built)build();if(M)s.remove(M.p);drop();brk=0;at=.3+Math.random()*.4;e=entry;api=o;fit=null;foam.visible=true;M=mount(e.k,IMW);M.p.position.y=Y;M.p.scale.setScalar(.95/M.q);s.add(M.p);bounds(e.k);DIRT.fill(e.c?0:255);DTEX.needsUpdate=true;U.uDirt.value=DTEX;U.uAmt.value=1;U.uFix.value=e.c>1?1:0;left=e.c?0:1;heal=melt=0;spin=0;idleT=0;drag=null;if(e.b){BR=shards();BR(1)}
 const P=GEO[e.k].attributes.position,st=Math.max(3,Math.floor(P.count/700)),mn=U.uMn.value,iv=U.uIv.value,q=(v,m,i)=>clamp(Math.floor((v-m)*i*DN),0,DN-1);const N=GEO[e.k].attributes.normal;NP=[];rot=0;tn.w=0;tn.hide();pts=[];for(let i=0;i<P.count;i+=st)NP.push(N?N.getX(i):0,N?N.getY(i):0,N?N.getZ(i):1,P.getX(i),P.getY(i),P.getZ(i));for(let i=0;i<P.count;i+=st)pts.push((q(P.getZ(i),mn.z,iv.z)*DN+q(P.getY(i),mn.y,iv.y))*DN+q(P.getX(i),mn.x,iv.x))}
const on=()=>api&&api.active()&&!brk;
// Підказка «поверни річ»: спереду вже чисто, а бруд лишився там, куди не видно. Стрілка блимає біля речі, палець показує, де й куди вести.
// Перші три рази з'являється майже одразу, далі лише коли кілька секунд не вдається знайти бруд.
let NP=[],rot=0;const tn={w:0,t:0,on:false,age:0,r0:0,key:'',el:document.getElementById('wkR'),hide(){this.on=false;this.key='';this.el.hidden=true},
 look(){M.p.updateMatrixWorld(true);const q=M.o.matrixWorld.elements,s=[0,0,0];let f=0,fd=0,hd=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<pts.length;i++){const j=i*6,v=DIRT[pts[i]]/255,X=NP[j],Y_=NP[j+1],Z=NP[j+2],nx=q[0]*X+q[4]*Y_+q[8]*Z,ny=q[1]*X+q[5]*Y_+q[9]*Z,nz=q[2]*X+q[6]*Y_+q[10]*Z,k=Math.hypot(nx,ny,nz)||1;if(v>.35){hd++;s[0]+=nx/k;s[1]+=ny/k;s[2]+=nz/k}
   a.set(NP[j+3],NP[j+4],NP[j+5]).applyMatrix4(M.o.matrixWorld).project(c);const x=(a.x+1)*SCR.w/2,y=(1-a.y)*SCR.h/2;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  // чи чисте саме те, що видно: промені сіткою по речі
  const mn=U.uMn.value,iv=U.uIv.value,G=8;if(hd>pts.length*.08)for(let i=0;i<G;i++)for(let j=0;j<G;j++){const h=hit(x0+(x1-x0)*(i+.5)/G,y0+(y1-y0)*(j+.5)/G);if(!h)continue;a.copy(h.point);M.o.worldToLocal(a);const g=(v,m,k)=>clamp(Math.floor((v-m)*k*DN),0,DN-1);f++;fd+=Math.max(0,DIRT[(g(a.z,mn.z,iv.z)*DN+g(a.y,mn.y,iv.y))*DN+g(a.x,mn.x,iv.x)]/255-.15)}
  return{ok:f>0&&fd/f<.13,fd:f?fd/f:-1,hd:hd/pts.length,s,x0,x1,y0,y1}},
 place(L){const v=Math.abs(L.s[1])>1.3*Math.hypot(L.s[0],Math.min(0,L.s[2]));return v&&this.put(L,true)||this.put(L,false)},
 put(L,v){const k=v?(L.s[1]>0?1:-1):(L.s[0]<=0?1:-1),n=96,W=SCR.w,cx=(L.x0+L.x1)/2,cy=(L.y0+L.y1)/2,T0=document.querySelector('#work header').offsetHeight-14,T1=SCR.h-document.querySelector('#work footer').offsetHeight+4;
  // місця, де палець починає не на речі: збоку, під нею, над нею
  const C=v?[[L.x1+52,cy-k*n/2],[L.x0-52,cy-k*n/2]]:[[L.x1+(k>0?40:40+n),cy],[L.x0-(k>0?40+n:40),cy],[cx-k*n/2,L.y1+58],[cx-k*n/2,L.y0-40]];
  for(const lim of[1,0])for(const[x,y]of C){const xe=v?x:x+k*n,ye=v?y+k*n:y;if(Math.min(x,xe)<34||Math.max(x,xe)>W-34||lim&&(Math.min(y,ye)<T0||Math.max(y,ye)>T1-26)||!lim&&(Math.min(y,ye)<60||Math.max(y,ye)>SCR.h-90)||near(x,y))continue;return{x,y,v,k,n}}return null},
 tick(dt){if(!M||!e||e.c||e.b||melt||brk||heal||!on()){if(this.on)this.hide();this.w=0;return}
  // стрілка світиться, доки річ справді не почнуть повертати; тертя її не ховає
  if(this.on){this.age+=dt;if(rot-this.r0>.7){this.hide();this.w=0;api.turn.ok();judge()}else if(this.age>=3&&(left<.16||left<at&&api.brk()))judge();return}
  if((this.t-=dt)>0)return;this.t=.3;const L=this.look();if(!L.ok){this.w=0;return}this.w+=.3;if(this.w<(api.turn.n()<3?.6:4.5))return;const p=this.place(L);if(!p)return;this.on=true;this.age=0;this.r0=rot;
  const E=this.el,m=p.v?'translate(-50%,-50%) rotate('+(p.k>0?90:-90)+'deg)':'translate(-50%,-50%) scaleX('+p.k+')';E.className=(api.touch?'byf':'bym')+(api.calm()?' calm':'');E.style.cssText=`left:${p.x+(p.v?0:p.k*p.n/2)}px;top:${p.y+(p.v?p.k*p.n/2:0)}px;--dx:${p.v?0:p.k*p.n}px;--dy:${p.v?p.k*p.n:0}px`;E.firstElementChild.style.transform=m;E.hidden=false}};
cv.addEventListener('pointerdown',v=>{if(!on()||drag)return;v.preventDefault();const h=!e.c&&!melt&&near(SCR.x(v),SCR.y(v));drag={id:v.pointerId,x:SCR.x(v),y:SCR.y(v),s:!!h};if(h)scrub(h,.3);try{cv.setPointerCapture(v.pointerId)}catch(_){}});
cv.addEventListener('pointermove',v=>{if(!on()||!drag||v.pointerId!=drag.id)return;const dx=SCR.x(v)-drag.x,dy=SCR.y(v)-drag.y,l=Math.hypot(dx,dy);if(l<2)return;idleT=0;if(drag.s){const n=Math.min(4,Math.ceil(l/16));for(let i=1;i<=n;i++){const h=near(drag.x+dx*i/n,drag.y+dy*i/n);if(h&&!melt&&!brk&&!e.c)scrub(h,.42)}if(performance.now()-sT>95){sT=performance.now();api.sound()}if(!drag)return;api.ui()}
 else{rot+=l*.011;a.set(0,1,0);M.p.rotateOnWorldAxis(a,dx*.011);a.set(1,0,0);M.p.rotateOnWorldAxis(a,dy*.011)}drag.x=SCR.x(v);drag.y=SCR.y(v)});
const up=v=>{if(drag&&v.pointerId==drag.id)drag=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
const light=dt=>{U.uT.value+=dt;U.uUnder.value=0;U.uLit.value=1;U.uNight.value=0;U.uFog.value=.0042;U.uHor.value.set(.80,.87,.80);U.uSunC.value.set(1,.8,.5)},dim=k=>LT.forEach(([l,v])=>l.intensity=v*k);
function draw(dt,R,calm){light(dt);tn.tick(dt);const w=SCR.w,h=SCR.h,as=w/h;c.aspect=as;
 // річ уміщається між шапкою і кнопками: відстань за вільним місцем, кадр зсунуто в його середину.
 // Місце під текст і кнопки лише зростає й міняється плавно: раніше зникала кнопка або рядок, і річ стрибала
 const hd=document.querySelector('#work header').offsetHeight,ft=document.querySelector('#work footer').offsetHeight,K=w+'x'+h,cold=!fit||fit.K!=K;if(cold)fit={K,hd:0,ft:0};fit.hd=Math.max(fit.hd,hd);fit.ft=Math.max(fit.ft,ft);
 const t0=fit.hd-(h<=480?30:26),t1=h-fit.ft+(h<=480?6:24),fh=Math.max(60,t1-t0),D1=1.0*h/(Math.min(fh,w*.94)*.94*Math.tan(.2618))+.45,o1=h/2-(t0+t1)/2,ez=cold?1:1-Math.exp(-dt*5);if(cold){fit.o=o1;D=D1}D=lerp(D,D1,ez);fit.o=lerp(fit.o,o1,ez);c.setViewOffset(w,h,0,fit.o,w,h);c.position.set(0,Y+.2,D);c.lookAt(0,Y,0);c.updateProjectionMatrix();
 // річ сама крутиться лише чиста, рушає й спиняється плавно; під час миття й ремонту стоїть там, де її лишили
 idleT+=dt;spin=lerp(spin,idleT>1.2&&!calm&&!drag&&e.c&&!heal&&!melt&&!brk?.45:0,1-Math.exp(-dt*(drag?30:3)));if(spin>.002){a.set(0,1,0);M.p.rotateOnWorldAxis(a,dt*spin)}
 if(melt){let m=0;for(let i=0;i<DIRT.length;i++){const v=DIRT[i]=Math.max(0,DIRT[i]-dt*420);if(v>m)m=v}DTEX.needsUpdate=true;left=m/255*.16;if(Math.random()<.6)puff(z3.set((Math.random()-.5)*1.2,Y+(Math.random()-.5)*1.2,.4),2);if(m<=0){melt=0;left=0;e.c=1;api.done(1)}api.ui()}
 if(brk){brk=Math.min(1,brk+dt*1.1);BR(1-Math.pow(1-brk,3));if(brk>=1){brk=0;api.done(3)}}
 if(heal&&heal>.55&&api.brk()){U.uFix.value=0;crack()}
 if(heal){heal=Math.min(1,heal+dt*.62);U.uFix.value=heal;if(heal>=1){heal=0;e.c=api.level;api.done(2)}}
 const P=foam.geometry.attributes.position;FP.forEach((f,i)=>{if(f.t>0){f.t-=dt;f.v.y-=dt*.7;f.p.addScaledVector(f.v,dt);if(f.t<=0)f.p.y=-99}P.setXYZ(i,f.p.x,f.p.y,f.p.z)});P.needsUpdate=true;POST.render(R,s,c)}
return{probe:()=>{const v=M.p.position.clone().project(c);return[(v.x+1)*SCR.w/2,(1-v.y)*SCR.h/2,D]},room(){if(!built)build();foam.visible=false;if(M){s.remove(M.p);drop();M=null}return{s}},light,dim,open,draw,finish,fix(level){if(e.c==1&&!e.b&&!heal){api.level=level;heal=.001}},close(){tn.hide();api=null;drag=null;U.uAmt.value=U.uFix.value=0},get clean(){return Math.min(tn.on?.97:1,1-Math.max(0,(left-.16)/.84))},get busy(){return !!(heal||melt||brk)},get entry(){return e},hit,scrub,tn,get left(){return left}}})();
