// Майстерня: стіл, річ у руках, пальцем стирається бруд, потім ремонт.
const WORK=(()=>{
const s=new T.Scene(),c=new T.PerspectiveCamera(30,1,.5,40),Y=6,cv=document.getElementById('c');let M=null,e=null,api=null,pts=[],left=1,heal=0,melt=0,built=false,D=5,drag=null,spin=0,idleT=0,foam=null,FP=[],sT=0,LT=[],fit=null;
function build(){built=true;const w=(a,b)=>(x,y,z)=>lin(a).lerp(lin(b),.5+.5*noise(x*7,y*1.3+z*7)),L=[],I=[];
 for(let i=-16;i<17;i++)L.push(part(new T.BoxGeometry(.58,9,.1),w(i%2?'#5a3d28':'#4c3322','#6d4c31'),[i*.6,Y,-2.9+(i%3)*.012]));
 for(let i=0;i<5;i++)L.push(part(new T.BoxGeometry(21,.16,.86),w(i%2?'#8d6440':'#7c5636','#a47a4e'),[0,Y-1.62,-2.4+i*.9]));
 L.push(part(new T.BoxGeometry(21,.1,.62),w('#7c5636','#916945'),[0,Y+1.62,-2.55]),part(new T.BoxGeometry(21,.1,.62),w('#7c5636','#916945'),[0,Y+3.0,-2.55]));
 // викрутки й ключі на стіні
 for(let i=0;i<7;i++){const x=-2.7+i*.9+(i%2)*.1;L.push(part(cyl(.05,.045,.34,10),['#ff5b2e','#ffd447','#2a776d'][i%3],[x,Y+.95,-2.78]),part(cyl(.018,.018,.42,8),'#b9c0c0',[x,Y+.6,-2.78]))}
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
 DTEX.needsUpdate=true;puff(h.point,2);let t=0;for(const n of pts)t+=DIRT[n];left=t/pts.length/255;if(left<at&&api.brk())crack();else if(left<.16)finish()}
function finish(){if(!e||e.c||melt)return;if(api.brk()){crack();return}melt=1}
// зламана річ: справжні уламки з shard.js, кожен окремою формою; k від 0 (ціла) до 1 (розійшлися)
let BR=null,brk=0;
const drop=()=>{if(BR)for(const m of M.o.children)m.geometry.dispose();BR=null};
function shards(){const L=SHARD.make(e.k).map(q=>{const m=new T.Mesh(q.g,IMW);M.o.add(m);return{m,...q}}),q0=new T.Quaternion(),s0=M.p.scale.x;M.o.geometry=NONE;
 return k=>{for(const q of L){q.m.quaternion.copy(q0).slerp(q.q,k);q.m.position.copy(q.c).applyQuaternion(q.m.quaternion).negate().add(q.c).addScaledVector(q.d,k)}M.p.scale.setScalar(s0*(1-.17*k))}}
const NONE=new T.BufferGeometry();NONE.setAttribute('position',new T.BufferAttribute(new Float32Array(0),3));
function crack(){melt=heal=0;drag=null;DIRT.fill(0);DTEX.needsUpdate=true;left=0;api.snap();BR=shards();brk=.001;for(let i=0;i<7;i++)puff(z3.set((Math.random()-.5)*.9,Y+(Math.random()-.5)*.9,.4),5)}
let at=.5;function open(entry,o){if(!built)build();if(M)s.remove(M.p);drop();brk=0;at=.3+Math.random()*.4;e=entry;api=o;fit=null;foam.visible=true;M=mount(e.k,IMW);M.p.position.y=Y;M.p.scale.setScalar(.95/M.q);s.add(M.p);bounds(e.k);DIRT.fill(e.c?0:255);DTEX.needsUpdate=true;U.uDirt.value=DTEX;U.uAmt.value=1;U.uFix.value=e.c>1?1:0;left=e.c?0:1;heal=melt=0;spin=0;idleT=0;drag=null;if(e.b){BR=shards();BR(1)}
 const P=GEO[e.k].attributes.position,st=Math.max(3,Math.floor(P.count/700)),mn=U.uMn.value,iv=U.uIv.value,q=(v,m,i)=>clamp(Math.floor((v-m)*i*DN),0,DN-1);pts=[];for(let i=0;i<P.count;i+=st)pts.push((q(P.getZ(i),mn.z,iv.z)*DN+q(P.getY(i),mn.y,iv.y))*DN+q(P.getX(i),mn.x,iv.x))}
const on=()=>api&&api.active()&&!brk;
cv.addEventListener('pointerdown',v=>{if(!on()||drag)return;v.preventDefault();const h=!e.c&&!melt&&near(SCR.x(v),SCR.y(v));drag={id:v.pointerId,x:SCR.x(v),y:SCR.y(v),s:!!h};if(h)scrub(h,.3);try{cv.setPointerCapture(v.pointerId)}catch(_){}});
cv.addEventListener('pointermove',v=>{if(!on()||!drag||v.pointerId!=drag.id)return;const dx=SCR.x(v)-drag.x,dy=SCR.y(v)-drag.y,l=Math.hypot(dx,dy);if(l<2)return;idleT=0;if(drag.s){const n=Math.min(4,Math.ceil(l/16));for(let i=1;i<=n;i++){const h=near(drag.x+dx*i/n,drag.y+dy*i/n);if(h&&!melt&&!brk&&!e.c)scrub(h,.42)}if(performance.now()-sT>95){sT=performance.now();api.sound()}if(!drag)return;api.ui()}
 else{a.set(0,1,0);M.p.rotateOnWorldAxis(a,dx*.011);a.set(1,0,0);M.p.rotateOnWorldAxis(a,dy*.011)}drag.x=SCR.x(v);drag.y=SCR.y(v)});
const up=v=>{if(drag&&v.pointerId==drag.id)drag=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
const light=dt=>{U.uT.value+=dt;U.uUnder.value=0;U.uLit.value=1;U.uNight.value=0;U.uFog.value=.0042;U.uHor.value.set(.80,.87,.80);U.uSunC.value.set(1,.8,.5)},dim=k=>LT.forEach(([l,v])=>l.intensity=v*k);
function draw(dt,R,calm){light(dt);const w=SCR.w,h=SCR.h,as=w/h;c.aspect=as;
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
return{probe:()=>{const v=M.p.position.clone().project(c);return[(v.x+1)*SCR.w/2,(1-v.y)*SCR.h/2,D]},room(){if(!built)build();foam.visible=false;if(M){s.remove(M.p);drop();M=null}return{s}},light,dim,open,draw,finish,fix(level){if(e.c==1&&!e.b&&!heal){api.level=level;heal=.001}},close(){api=null;drag=null;U.uAmt.value=U.uFix.value=0},get clean(){return 1-Math.max(0,(left-.16)/.84)},get busy(){return !!(heal||melt||brk)},get entry(){return e},hit,get left(){return left}}})();
