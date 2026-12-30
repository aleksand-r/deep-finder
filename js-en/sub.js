// Батискаф «Краб»: вигляд зовні біля причалу острова, кабіна перед очима, клешня. Правила занурення живуть у game.js.
const SUB=(()=>{
// кабіна світиться сама від себе: лампочки пульта й відблиск прожектора, бо сонця внизу немає
const M=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{uTorch:U.uTorch},vertexShader:'attribute vec3 color;attribute vec2 aG;varying vec3 c,n,p;varying vec2 g;void main(){c=color;g=aG;n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}',fragmentShader:'uniform float uTorch;varying vec3 c,n,p;varying vec2 g;void main(){vec3 N=normalize(n),v=normalize(-p);if(dot(N,v)<0.)N=-N;if(g.x>1.5){gl_FragColor=vec4(c,0.);}else{float a=max(0.,dot(N,normalize(vec3(.2,.7,.5)))),b=max(0.,dot(N,normalize(vec3(-.4,-.5,.6)))),s=pow(max(0.,dot(N,normalize(v+vec3(.1,.8,.3)))),mix(8.,60.,g.x));gl_FragColor=vec4(c*(.13+.42*a+vec3(.05,.16,.18)*b)+vec3(.75,.95,1.)*s*g.x*.35,0.);}\n#include <colorspace_fragment>\n}'});
// швидкість удару (м/с), яку скло ще витримує без тріщини, для кожного корпусу
const SAFE=[2.6,3,3.4];
const LIT=(c)=>[c,2,0],YEL=[(x,y,z)=>lin('#e8a81e').multiplyScalar(.86+.18*noise(x*7,z*7+y*7)),.7,0],DK=['#20282d',.5,0],GR=['#4d5a60',.7,0],ORG=['#e0562a',.6,0];
// кабіна (рама, пульт, скло) стоїть упритул до камери в масштабі NEAR_: картинка та сама, але жодна скеля не може опинитись перед рамою
const NEAR_=.35,cab=new T.Group(),room=new T.Group();cab.visible=false;cam.add(cab);cab.add(room);room.scale.setScalar(NEAR_);let shell=null,arm=null,key='',HW=1,HH=1;
// надеться: межа видимого на відстані 1 м. Рама ілюмінатора йде по краю екрана
const super_=(a,b,n=3.4,N=72)=>[...Array(N+1)].map((_,i)=>{const t=i/N*2*PI,c=Math.cos(t),s=Math.sin(t);return V(a*Math.sign(c)*Math.abs(c)**(2/n),b*Math.sign(s)*Math.abs(s)**(2/n),0)});
function make(){const k=cam.aspect.toFixed(3)+cam.fov.toFixed(1)+S_.lamp+S_.arm+S_.hull;if(k==key)return;key=k;HH=Math.tan(cam.fov/114.6);HW=HH*cam.aspect;if(shell){room.remove(shell);shell.geometry.dispose();cab.remove(arm.g);arm.g.traverse(o=>o.geometry&&o.geometry.dispose())}
 const L=[],a=HW*1.03,b=HH*1.03,ring=(a,b,z,r,m)=>{const c=new T.CatmullRomCurve3(super_(a,b).slice(0,-1),true);L.push(Q(new T.TubeGeometry(c,120,r,10,true),m,[0,0,z]))};
 ring(a,b,-1,.075,YEL);ring(a*.985,b*.985,-1.05,.030,['#0d1215',.3,0]);
 {const P=super_(a*1.02,b*1.02,3.4,30);for(let i=0;i<30;i++)L.push(Q(cyl(.013,.013,.02,6),['#c9d0d1',.9,0],[P[i].x*.965,P[i].y*.965,-.93],[H,0,0]))}
 panel(L,ring);
 // кронштейни прожекторів угорі
 const n=[1,2,3][S_.lamp];for(const s of[-1,1])for(let i=0;i<n;i++){const x=s*Math.min(HW*.62,.8)*(1-i*.3),Y=HH*1.0-.0;L.push(Q(cyl(.05,.036,.085,16),YEL,[x,Y,-1.22],[H-.25,0,0]),Q(cyl(.043,.043,.012,16),LIT('#fff3cf'),[x,Y-.012,-1.265],[H-.25,0,0]))}
 shell=new T.Mesh(merge(L),M);shell.frustumCulled=false;room.add(shell);glass();
 // клешня: плече й передпліччя сталої довжини, рухаються лише суглоби; тримається за верх рами й бере речі згори
 const g=new T.Group(),seg=(r,m,l)=>{const o=new T.Mesh(merge([Q(cyl(r*.82,r*1.12,l,18),m,[0,0,-l/2],[-H,0,0]),Q(cyl(r*1.22,r*1.22,.05,18),GR,[0,0,-.12],[H,0,0]),Q(cyl(r*1.05,r*1.05,.035,18),GR,[0,0,-l+.10],[H,0,0]),Q(cyl(r*.40,r*.40,l*.46,10),DK,[0,r*1.45,-l*.36],[H,0,0]),Q(cyl(r*.22,r*.22,l*.36,8),['#c9d0d1',1,0],[0,r*1.45,-l*.70],[H,0,0]),Q(rbox(r*.5,r*.9,.04,.006),GR,[0,r*1.2,-l*.88])]),M);g.add(o);return o},up=seg(.050,YEL,L1),fo=seg(.036,ORG,L2),jn=new T.Mesh(merge([Q(cyl(.068,.068,.13,20),GR,[0,0,0],[0,0,H]),Q(cyl(.030,.030,.15,14),['#c9d0d1',.9,0],[0,0,0],[0,0,H])]),M),wr=new T.Group();
 wr.add(new T.Mesh(merge([Q(cyl(.030,.034,.07,14),GR,[0,0,0],[H,0,0]),Q(tor(.032,.006,2*PI,16),YEL,[0,0,-.03])]),M));const fg=[];for(let i=0;i<3;i++){const f=new T.Group();f.rotation.z=i*2.094;const m=new T.Mesh(merge([Q(tubeP([[0,.02,-.03],[0,.055,-.07],[0,.05,-.12],[0,.018,-.165]],.0095,14,7),['#b9c2c4',.9,0]),Q(sph(.012,8,6),['#20282d',.2,0],[0,.018,-.165])]),M);f.add(m);wr.add(f);fg.push(m)}wr.scale.setScalar(1.25);
 g.add(jn,wr);g.traverse(o=>o.frustumCulled=false);cab.add(g);arm={g,up,fo,jn,wr,fg}}
const S_={lamp:0,arm:0,hull:0},A=V(),B=V(),C=V(),D=V(),tip=V(),rest=V(),goal=V(),tuck=V(),fwd=V(),pw=V(),jl=V(),jv=V();const L1=2.05,L2=2.15;let job=null,open=.3,t_=0,press=0,near_=[];
const stick=(o,a,b)=>{o.position.copy(a);D.copy(b).sub(a);o.quaternion.setFromUnitVectors(Z_,D.normalize())},Z_=V(0,0,-1);
// плече закріплене над верхнім краєм рами, лікоть завжди вгорі, тож передпліччя звисає й не торкається дна. Довжини частин сталі
const LR=L1+L2-.06,base=()=>A.set(HW*.40,HH*1.02+.24,-.55);
function pose(){base();D.copy(tip).sub(A);let d=D.length()||.01;D.divideScalar(d);if(d>LR){d=LR;tip.copy(A).addScaledVector(D,d)}else if(d<.35){d=.35;tip.copy(A).addScaledVector(D,d)}const a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-a*a));C.set(.10,1,-.12);C.addScaledVector(D,-C.dot(D)).normalize();B.copy(A).addScaledVector(D,a).addScaledVector(C,h);stick(arm.up,A,B);stick(arm.fo,B,tip);arm.jn.position.copy(B);arm.wr.position.copy(tip);arm.wr.quaternion.copy(arm.fo.quaternion);for(const f of arm.fg)f.rotation.x=open}
// чи дістане клешня до точки світу
function can(p){base();cam.updateMatrixWorld();D.copy(p);D.y+=.25;cam.worldToLocal(D);return D.z<-.8&&D.distanceTo(A)<LR-.05}
// o: {m,from}: клешня тягнеться до речі, стискається й несе її в кошик
function grab(m,from,end){if(job)drop();scene.add(m);BX.setFromObject(m);const g=ground(from.x,from.z);job={m,from:from.clone(),t:0,end,a:tip.clone(),T:0,at:m.position.clone(),gy:Math.max(BX.max.y-.09,g+.05)+GRIP}}
// GRIP: на скільки пальці довші за зап'ясток
const GRIP=.21,BX=new T.Box3(),up1=V(),off_=V();
function drop(){if(!job)return;scene.remove(job.m);job.m.scale.setScalar(1);const e=job.end;job=null;e&&e()}
// живий пульт. Кожна стрілка, лампочка й важіль показує справжній стан батискафа
const P={},LIT_=c=>new T.ShaderMaterial({uniforms:{c:{value:new T.Color(c)},k:{value:1}},vertexShader:'varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;uniform float k;varying vec3 n;void main(){float f=max(0.,normalize(n).z);gl_FragColor=vec4(c*(.06+k*(.55+.75*f*f))+vec3(.10)*pow(f,6.),0.);\n#include <colorspace_fragment>\n}'});
const FACE=tx=>new T.ShaderMaterial({uniforms:{t:{value:tx},k:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;uniform float k;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(t,v).rgb*k,0.);\n#include <colorspace_fragment>\n}'});
const A0=2.36,A1=-2.36;// кут стрілки на нулі й на максимумі
function dial(txt,max,step,red,col,unit){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),at=v=>-(A0+(A1-A0)*v/max)-Math.PI/2;x.fillStyle='#07131a';x.fillRect(0,0,256,256);const g=x.createRadialGradient(128,110,10,128,128,128);g.addColorStop(0,'#17303b');g.addColorStop(1,'#050d12');x.fillStyle=g;x.beginPath();x.arc(128,128,126,0,7);x.fill();
 x.lineWidth=11;x.strokeStyle=col;x.beginPath();x.arc(128,128,108,at(0),at(red));x.stroke();x.strokeStyle='#ff4b36';x.beginPath();x.arc(128,128,108,at(red),at(max));x.stroke();x.strokeStyle='#eaf7ff';x.fillStyle='#eaf7ff';x.textAlign='center';x.textBaseline='middle';x.font='700 31px Tektur,sans-serif';
 for(let v=0,i=0;v<=max+1e-6;v+=step/2,i++){const a=at(v),r=i%2?92:84;x.lineWidth=i%2?3:6;x.beginPath();x.moveTo(128+Math.cos(a)*102,128+Math.sin(a)*102);x.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r);x.stroke();if(!(i%2))x.fillText(Math.round(v),128+Math.cos(a)*62,128+Math.sin(a)*62)}
 x.fillStyle=col;x.font='600 25px Tektur,sans-serif';x.fillText(unit,128,205);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const put_=(o,x,y,z)=>{o.position.set(x,y,z);o.frustumCulled=false;P.g.add(o);return o};
function panel(L){if(P.g){room.remove(P.g);P.g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&o.material!=M){o.material.uniforms.t&&o.material.uniforms.t.value.dispose();o.material.dispose()}})}P.g=new T.Group();room.add(P.g);P.g.position.set(0,-HH,-.93);P.g.rotation.x=-.16;
 const W=Math.min(HW*.92,.56),add=(g,m,p,r,s)=>{const q=Q(g,m,p,r,s);q.applyMatrix4(new T.Matrix4().makeRotationX(-.16).setPosition(0,-HH,-.93));L.push(q)};
 add(rbox(W*2,.40,.14,.05),DK,[0,.015,-.085]);add(rbox(W*1.94,.014,.03,.006),YEL,[0,.217,-.03]);
 for(const s of[-1,1]){add(rbox(.012,.20,.012,.004),GR,[s*.105,.10,-.012]);for(const y of[.03,.175])add(cyl(.007,.007,.012,8),['#c9d0d1',.9,0],[s*(W-.035),y,-.012],[H,0,0])}
 // прилади: ліворуч глибина до межі корпусу, праворуч швидкість до межі, за якою удар лишає тріщину
 const lim=[130,210,330][S_.hull],max=[160,240,360][S_.hull],hv=SAFE[S_.hull];P.lim=lim;P.max=max;P.nd=[];
 [[-.205,dial('',max,[40,60,90][S_.hull],lim,'#7dffd0','meters')],[.205,dial('',5,1,hv,'#ffd46a','m/s')]].forEach(([x,t],i)=>{const y=.105;add(tor(.086,.010,2*PI,40),i?['#d8a63a',.9,0]:['#8fb0ae',.9,0],[x,y,-.008]);const f=put_(new T.Mesh(new T.CircleGeometry(.082,40),FACE(t)),x,y,-.010);P['f'+i]=f.material.uniforms.k;
  const n=new T.Group();n.add(new T.Mesh(merge([Q(new T.ConeGeometry(.0062,.074,4),LIT('#ff6a3c'),[0,.030,0]),Q(cyl(.011,.011,.008,16),['#c9d0d1',.9,0],[0,0,0],[H,0,0])]),M));put_(n,x,y,.002);n.traverse(o=>o.frustumCulled=false);P.nd.push({o:n,a:0,w:0,x:0})});
 // лампочки: прожектори, клешня, кошик, межа глибини, тривога
 P.lp=[['#5affa0',-1,.186],['#59c8ff',-1,.148],['#ffb03a',1,.186],['#ffb03a',1,.148],['#ff4a3a',1,.082],['#ff4a3a',-1,.082]].map(([c,s,y])=>{const x=s*.322;add(tor(.0135,.0035,2*PI,16),GR,[x,y,-.010]);const o=put_(new T.Mesh(sph(.0118,14,10),LIT_(c)),x,y,-.006);return{u:o.material.uniforms.k,v:0}});
 // важелі: лівий веде вперед і вбік, правий угору та вниз
 P.lv=[-1,1].map(s=>{const x=s*Math.min(W-.095,.40);add(cyl(.036,.042,.022,20),GR,[x,.085,-.006],[H,0,0]);add(tor(.030,.007,2*PI,20),['#11181c',.2,0],[x,.085,.008]);const g=new T.Group();g.add(new T.Mesh(merge([Q(cyl(.010,.013,.135,10),['#aab6ba',.9,0],[0,.0675,0]),Q(sph(.025,16,12),ORG,[0,.142,0]),Q(sph(.017,12,8),['#11181c',.3,0],[0,0,0])]),M));g.children[0].frustumCulled=false;put_(g,x,.085,.012);return{o:g,x:0,z:0}})}
// i: {ix,iy,iu керування, turn поворот, dep глибина, v швидкість, bag повний кошик, air частка повітря, n тріщини}
function gauges(dt,t,i){const K=1-Math.exp(-dt*9),sh=shake*.5,go=[i.dep/P.max,i.v/5];P.nd.forEach((n,k)=>{const w=clamp(go[k],0,1.04)+(k?0:i.dep>P.lim-6?Math.sin(t*31)*.006:0)+Math.sin(t*23+k*2)*.0015*(1+i.v)+sh*Math.sin(t*50+k)*.12;n.w+=((w-n.x)*90-n.w*12)*Math.min(dt,.04);n.x+=n.w*Math.min(dt,.04);n.o.rotation.z=A0+(A1-A0)*n.x});
 const bl=(f,o=0)=>Math.sin(t*f+o)>0?1:.08,on=[1-.5*(shake>.25&&Math.sin(t*70)>0),job?bl(16):press>.12?1:.22,i.bag?bl(5):.05,i.dep>P.lim-12?bl(9):.05,i.air<.2?bl(8):i.n?i.n>2?bl(6):.25+.5*(.5+.5*Math.sin(t*2)):.05];on.push(on[4]);P.lp.forEach((l,k)=>{l.v+=(on[k]-l.v)*Math.min(1,dt*22);l.u.value=l.v*1.25});
 P.f0.value=P.f1.value=.92+.06*Math.sin(t*1.7)-(shake>.2?.35*(Math.sin(t*64)>0):0);
 const T_=[[-i.iy*.42,-i.ix*.40],[-i.iu*.45,-i.turn*.30]];P.lv.forEach((l,k)=>{l.x+=(T_[k][0]+Math.sin(t*37+k)*.012*i.v/4-l.x)*K;l.z+=(T_[k][1]+(k?.10:-.10)-l.z)*K;l.o.rotation.set(l.x+.12,0,l.z)})}
// ---------- скло ----------
// тріщини малюються на полотні в площині скла; у збереженні лише місце, розмір і зерно випадковості
let GL=null,gk='';const cr=[];
function glass(){if(!GL){const c=document.createElement('canvas');c.width=1024;c.height=512;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;GL={c,t,m:new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,uniforms:{t:{value:t},f:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;uniform float f;varying vec2 v;void main(){vec4 c=texture2D(t,v);gl_FragColor=vec4(c.rgb*c.a*(.62+f),c.a*.9);\n#include <colorspace_fragment>\n}'}))};GL.m.frustumCulled=false;GL.m.renderOrder=9;room.add(GL.m)}GL.m.position.z=-1.06;GL.m.scale.set(HW*2.12,HH*2.12,1);gk='';cracks(cr)}
function cracks(L){if(L!=cr)cr.splice(0,9,...L);if(!GL)return;const k=JSON.stringify(cr)+HW.toFixed(2);if(k==gk)return;gk=k;const{c,t}=GL,x=c.getContext('2d'),asp=HW/HH/2;x.clearRect(0,0,1024,512);x.lineCap=x.lineJoin='round';
 for(const q of cr){let sd=q.s||1;const R=()=>(sd=sd*16807%2147483647)/2147483647,X=(.5+q.x*.5)*1024,Y=(.5-q.y*.5)*512,rad=q.r*512,pt=(a,l)=>[X+Math.cos(a)*l/asp,Y+Math.sin(a)*l],rays=[],n=8+(R()*5|0);
  const line=(p,w,al)=>{for(const[o,col]of[[1.6,`rgba(6,22,30,${al*.55})`],[0,`rgba(225,246,255,${al})`]]){x.strokeStyle=col;for(let i=1;i<p.length;i++){x.lineWidth=Math.max(.5,w*(1-i/p.length*.85))+o*.4;x.beginPath();x.moveTo(p[i-1][0]+o,p[i-1][1]+o);x.lineTo(p[i][0]+o,p[i][1]+o);x.stroke()}}};
  const grow=(a,l0,len,w,al,d)=>{const p=[],m=5+(len/28|0),e=[];let b=a;for(let i=0;i<=m;i++){const l=l0+len*i/m;b+=(R()-.5)*.13;p.push(pt(b,l));e.push([b,l]);if(d&&i>1&&R()<.26)grow(b+(R()<.5?-1:1)*(.10+R()*.12),l,len*(.18+R()*.3),w*.6,al*.8,0)}line(p,w,al);return e};
  for(let i=0;i<n;i++)rays.push(grow((i+.75*R())/n*2*PI,3,rad*(.35+.65*R()),2.6,.92,1));
  // павутина між променями
  for(let i=0;i<n;i++){const a=rays[i],b=rays[(i+1)%n];for(const f of[.10,.20,.34,.5])if(R()<.72-f){const l=rad*f*(.8+.4*R()),g=e=>e.reduce((p,c)=>Math.abs(c[1]-l)<Math.abs(p[1]-l)?c:p),u=g(a),v=g(b);if(Math.abs(u[1]-l)<rad*.12&&Math.abs(v[1]-l)<rad*.12){const m=pt((u[0]+(i==n-1?v[0]+2*PI:v[0]))/2,l*.92);line([pt(...u),m,pt(...v)],1.3,.6)}}}
  const g=x.createRadialGradient(X,Y,0,X,Y,rad*.16);g.addColorStop(0,'rgba(235,250,255,.42)');g.addColorStop(.35,'rgba(200,232,245,.14)');g.addColorStop(1,'rgba(200,232,245,0)');x.fillStyle=g;x.save();x.translate(X,Y);x.scale(1/asp,1);x.translate(-X,-Y);x.beginPath();x.arc(X,Y,rad*.16,0,7);x.fill();x.restore()}
 t.needsUpdate=true;GL.m.visible=cr.length>0}
let shake=0;const imp=V();
// d: напрям удару в координатах камери, k: сила 0..1
function hit(d,k){shake=Math.max(shake,k);imp.copy(d).multiplyScalar(k);jv.addScaledVector(d,-k*2.2);if(GL)GL.m.material.uniforms.f.value=k*.9}
// клешня не проходить крізь камінь: шукаємо, наскільки її треба скласти, щоб пальці лишились перед поверхнею
function blocked(k){goal.copy(rest).lerp(tuck,k);for(const e of[.19,0]){pw.copy(goal);fwd.copy(goal).sub(B).normalize();pw.addScaledVector(fwd,e);cam.localToWorld(pw);if(ground(pw.x,pw.z)+.07>pw.y)return true;const p=cam.position,x=(pw.x-p.x)*1.05,y=(pw.y-p.y)*1.05,z=(pw.z-p.z)*1.05,t=CUR.tri&&CUR.tri.T;for(const q of near_)if(crossTri(t,q,p.x,p.y,p.z,x,y,z))return true}return false}
function squeeze(){near_.length=0;if(CUR.tri){pw.copy(rest).multiplyScalar(.75);cam.localToWorld(pw);around3(pw,.95,q=>{near_.push(q)})}if(!blocked(0))return 0;let a=0,b=1;for(let i=0;i<5;i++){const m=(a+b)/2;blocked(m)?a=m:b=m}return b}
function tick(dt,t,v,info){make();t_+=dt;rest.set(HW*.50+Math.sin(t*.7)*.014,HH*1.0+Math.sin(t*.9)*.012,-1.80);tuck.set(HW*.40,HH*.86,-.98);let k=1-Math.exp(-dt*6);
 if(job){job.t+=dt;const q=job.t;goal.copy(job.from);goal.y=job.gy;up1.copy(goal);up1.y+=1.1;cam.worldToLocal(goal);cam.worldToLocal(up1);if(!job.T)job.T=clamp(.45+job.a.distanceTo(goal)*.22,.55,1.3);const T0=job.T,T1=T0+.28,T2=T1+1.0;
  // кисть іде плавною дугою: спершу над річ, а тоді згори вниз; рушає й спиняється без ривка
  if(q<T0){const u=q/T0,e=u*u*u*(u*(u*6-15)+10),n=1-e;tip.copy(job.a).multiplyScalar(n*n).addScaledVector(up1,2*n*e).addScaledVector(goal,e*e);open=lerp(.3,.6,sstep(.2,.7,u))}else if(q<T1){tip.copy(goal);open=lerp(open,-.12,1-Math.exp(-dt*16))}else{const e=sstep(T1,T2,q);C.set(HW*.36,HH*1.9,-1.35);{const n=1-e;tip.copy(goal).multiplyScalar(n*n).addScaledVector(up1,2*n*e).addScaledVector(C,e*e)}const z=1-.6*e;off_.copy(job.at).sub(job.from);off_.y=job.at.y-job.gy;job.m.position.copy(tip);cam.localToWorld(job.m.position);job.m.position.addScaledVector(off_,z);job.m.scale.setScalar(z);job.m.rotation.y+=dt*.8*e}if(q>=T2){open=.3;drop()}}
 else{const s=squeeze();press=lerp(press,s,1-Math.exp(-dt*(s>press?50:4)));
  // пружина: після удару клешня ще трохи гойдається
  jv.addScaledVector(jl,-70*dt).multiplyScalar(Math.exp(-dt*5));jl.addScaledVector(jv,dt).clampLength(0,.10);goal.copy(rest).lerp(tuck,press);if(press<.05)goal.add(jl);tip.lerp(goal,1-Math.exp(-dt*(press>.02?50:6)));open=lerp(open,.3+press*.75+Math.sin(t*.6)*.05,k)}pose();
 shake*=Math.exp(-dt*3.2);if(GL)GL.m.material.uniforms.f.value*=Math.exp(-dt*2.5);if(info)gauges(dt,t,info);
 const j=shake*.03;room.position.set(-v.x*.004+imp.x*j*Math.sin(t*41),-v.y*.004+Math.sin(t*.8)*.004+Math.sin(t*47)*j,0).multiplyScalar(NEAR_);room.rotation.z=-v.x*.006+Math.sin(t*39)*j*.5}
// зовнішній вигляд: куля-кабіна, поплавці, ноги-краби, прожектори
const xg=new T.Group();xg.visible=false;scene.add(xg);let xk='';
// один суцільний корпус: він починається просто від обода скляної кулі, а все решта (поплавці, гвинти, ноги, лампи) сидить на видимих кріпленнях
function outside(g){const k=[g.hull,g.arm,g.lamp].join();if(k==xk)return;xk=k;xg.traverse(o=>o.geometry&&o.geometry.dispose());xg.clear();
 const wear=(c,x,y,z)=>lin(c).multiplyScalar(.90+.10*noise(x*3+z*2,y*3+z)+.05*noise(x*17,z*17+y*11)),BLK=['#20282d',.5,0],RIM=g.hull>1?['#d5dbde',1,.6]:g.hull?['#9fb0b8',.9,.5]:['#f2b32c',.8,.1],YL=[(x,y,z)=>wear('#f0ae24',x,y,z),.7,.05],OR=[(x,y,z)=>wear('#e0562a',x,y,z),.6,.05],GY=['#5b6a72',.6,.35],WH=[(x,y,z)=>wear('#eef0ea',x,y,z),.7,.05];
 const L=[],P_=(a,m,p,r,s)=>L.push(Q(a,m,p,r,s)),CY=.15,ZR=-.50;
 // переріз корпусу вздовж z: [z, півширина, піввисота, зсув по y]
 const K=[[ZR,1.045,1.045,0],[-.1,1.07,1.05,0],[.45,1.05,1.0,.01],[1.0,.95,.88,.04],[1.55,.72,.66,.09],[2.0,.44,.42,.14],[2.24,.20,.20,.17],[2.30,.03,.03,.17]],
  sec=z=>{let i=0;while(i<K.length-2&&z>K[i+1][0])i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],t=(z-b[0])/(c[0]-b[0]),h=t*t*(3-2*t)*.35+t*.65;return[1,2,3].map(n=>{const m0=i?(c[n]-a[n])/(c[0]-a[0]):0,m1=(d[n]-b[n])/(d[0]-b[0]||1),D=c[0]-b[0],q=t*t,u=q*t;return(2*u-3*q+1)*b[n]+(u-2*q+t)*D*m0+(-2*u+3*q)*c[n]+(u-q)*D*m1})},
  body=(z0,z1,n,k)=>loft([...Array(n+1)].map((_,i)=>{const z=z0+(z1-z0)*i/n,[a,b,y]=sec(z);return[[0,CY+y,z],[Math.max(.01,a)*k,0,0],[0,Math.max(.01,b)*k,0]]}),52),
  paint=(x,y,z)=>{const d=Math.min(...[.02,.62,1.22,1.78].map(q=>Math.abs(z-q))),c=y<-.42?'#b8432c':y<-.35?'#eef0ea':z>.62&&z<1.22?'#eef0ea':'#f0ae24';return wear(c,x,y,z).multiplyScalar(d<.016?.55:1)};
 P_(body(ZR,2.30,96,1),[paint,.7,.05]);
 // скляна кабіна: суцільна напівсфера без ребер, як її видно й зсередини. Крізь скло темніють крісло й пульт, угорі відблиск неба
 P_(sph(1.0,72,52),[(x,y,z)=>{const Y=y-CY,c=lin('#0a2f3f').lerp(lin('#48acc9'),clamp(.26+.44*Y-.18*(z+.9),0,1)),st=Math.exp(-(((x*.96+Y*.28+.40)/.075)**2))*sstep(-.15,.25,Y)*sstep(.86,.60,Y),s2=Math.exp(-(((x*.96+Y*.28+.23)/.028)**2))*sstep(0,.3,Y)*sstep(.80,.56,Y),seat=sstep(.40,.30,Math.hypot(x*1.05,(Y+.10)*.85))*.42+sstep(-.36,-.46,Y)*sstep(.86,.74,Math.abs(x))*.35;return c.multiplyScalar(1-Math.min(.7,seat)).lerp(lin('#d8f4ff'),Math.min(.62,st*.5+s2*.38))},1.4,.1],[0,CY,ZR]);
 P_(tor(1.045,.085,2*PI,56),RIM,[0,CY,ZR]);P_(tor(1.075,.035,2*PI,56),BLK,[0,CY,ZR+.10]);
 for(let i=0;i<20;i++){const a=i/20*2*PI;P_(cyl(.026,.026,.05,8),['#cfd6d8',.9,.4],[Math.cos(a)*1.045,CY+Math.sin(a)*1.045,ZR-.085],[H,0,0])}
 // бічні ілюмінатори й поручні
 for(const s of[-1,1])for(const[z,r]of[[.32,.17],[.92,.14]]){const[a,b,y]=sec(z),Y=CY+y+.22,X=a*Math.sqrt(1-(.22/b)**2);P_(tor(r,.034,2*PI,28),RIM,[s*X,Y,z],[-.2,s*H,0]);P_(sph(r*.98,20,12),['#175066',1.4,.1],[s*(X-.01),Y,z],[0,0,0],[.28,1,1])}
 for(const s of[-1,1])P_(tubeP([[s*.42,1.10,.02],[s*.44,1.24,.08],[s*.44,1.24,.92],[s*.42,1.02,1.02]],.024,40,8),STEEL);
 // рубка з люком: комір входить у корпус
 P_(cyl(.40,.52,.50,32),YL,[0,1.18,.42]);P_(tor(.41,.045,2*PI,36),RIM,[0,1.43,.42],[H,0,0]);P_(sph(.385,30,14),WH,[0,1.42,.42],[0,0,0],[1,.38,1]);P_(tor(.15,.020,2*PI,24),['#d9402c',.7,0],[0,1.64,.42],[H,0,0]);P_(cyl(.022,.022,.14,10),STEEL,[0,1.585,.42]);for(const r of[0,H])P_(cyl(.012,.012,.29,6),STEEL,[0,1.64,.42],[H,0,r]);
 // антена з маячком на п'яті
 P_(cyl(.075,.10,.14,16),BLK,[.30,1.02,1.02]);P_(cyl(.016,.022,1.05,8),STEEL,[.30,1.55,1.02]);P_(sph(.052,14,10),['#ff4a36',1.4,0],[.30,2.09,1.02]);
 // світлова дуга стоїть на трьох стійках просто на ободі
 {const R_=1.34,at=a=>[Math.cos(a)*R_,CY+Math.sin(a)*R_,ZR-.02],n=g.lamp+1,A0_=.62;P_(tubeP([...Array(13)].map((_,i)=>at(A0_+(PI-2*A0_)*i/12)),.036,50,10),BLK);
  for(const a of[A0_+.04,H,PI-A0_-.04]){const q=at(a);P_(tubeP([[Math.cos(a)*1.02,CY+Math.sin(a)*1.02,ZR],q],.040,6,10),BLK)}
  for(const s of[-1,1])for(let i=0;i<n;i++){const a=H-s*(.20+i*.33),q=at(a);P_(cyl(.155,.105,.24,24),BLK,[q[0],q[1]+.03,ZR-.12],[H,0,0]);P_(tor(.150,.022,2*PI,26),RIM,[q[0],q[1]+.03,ZR-.245]);P_(sph(.140,20,12),['#fff4cf',2,0],[q[0],q[1]+.03,ZR-.235],[0,0,0],[1,1,.35])}}
 // поплавці на пілонах
 for(const s of[-1,1]){const X=s*1.52,Y=.02,f=[[-1.22,.02],[-1.16,.13],[-1.0,.25],[-.72,.335],[-.3,.36],[1.0,.36],[1.42,.33],[1.72,.24],[1.90,.12],[1.96,.02]],R=[];for(let i=1;i<f.length;i++)for(let j=0;j<6;j++){const t=j/6,z=lerp(f[i-1][0],f[i][0],t),r=lerp(f[i-1][1],f[i][1],t);R.push([[X,Y,z],[r,0,0],[0,r,0]])}R.push([[X,Y,1.96],[.02,0,0],[0,.02,0]]);
  P_(loft(R,30),[(x,y,z)=>wear(z<-.55||z>1.25?'#f0ae24':'#eef0ea',x,y,z),.7,.05]);for(const z of[-.55,.35,1.25]){P_(tor(.358,.036,2*PI,32),BLK,[X,Y,z])}
  for(const z of[-.05,.85]){P_(rbox(.66,.13,.30,.05),YL,[s*1.12,Y+.12,z],[0,0,s*-.10]);P_(rbox(.10,.34,.40,.04),BLK,[s*1.20,Y+.06,z])}
  // гвинт у кільці: консоль від корпусу, хрестовина тримає втулку
  const TX=s*.86,TY=.42,TZ=1.86;P_(tubeP([[s*.52,.34,1.40],[s*.72,.38,1.55],[TX-s*.24,TY,1.78]],.075,16,12),YL);P_(cyl(.335,.300,.26,36,1,true),YL,[TX,TY,TZ],[H,0,0]);P_(tor(.335,.034,2*PI,36),BLK,[TX,TY,TZ+.13]);P_(tor(.302,.034,2*PI,36),BLK,[TX,TY,TZ-.13]);
  P_(sph(.085,18,12),GY,[TX,TY,TZ],[0,0,0],[1,1,1.9]);for(let i=0;i<3;i++){const a=i*2.094+.5;P_(rbox(.03,.29,.05,.01),GY,[TX+Math.sin(a)*.17,TY+Math.cos(a)*.17,TZ-.08],[0,0,-a])}for(let i=0;i<4;i++){const a=i*H+.3,b=rbox(.13,.23,.022,.009);b.rotateY(.6);P_(b,['#d79b3a',.9,.5],[TX+Math.sin(a)*.165,TY+Math.cos(a)*.165,TZ+.06],[0,0,-a])}
  // ноги: стегно виходить із рами під корпусом, далі коліно й стопа
  for(let i=0;i<3;i++){const z=-.28+i*.72,a=(i-1)*.20,q=[[s*.62,-.88,z],[s*1.02,-.70,z+a*.5],[s*1.36,-.86,z+a]],w=[[s*1.36,-.86,z+a],[s*1.56,-1.18,z+a*1.3],[s*1.60,-1.56,z+a*1.5]];P_(sph(.12,16,12),BLK,q[0]);P_(tubeP(q,.080,18,12),OR);P_(sph(.105,16,12),BLK,q[2]);P_(tubeP(w,.066,18,12),OR);P_(sph(.10,16,12),BLK,w[2],[0,0,0],[1.15,.8,1.15])}}
 // рама з баластом притиснута до дна корпусу
 P_(rbox(1.24,.30,2.10,.08,3),GY,[0,-.88,.42]);for(const s of[-1,1])P_(rbox(.12,.44,1.7,.04),BLK,[s*.50,-.72,.42]);
 // клешня тримається зверху: колона на даху одразу за ободом, плече йде вперед над кабіною, передпліччя звисає перед склом
 {const m=1+g.arm*.10,S=[.52,1.80,-.20],E=[.50,2.06,-1.36],W=[.40,1.22,-1.80],dir=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
  P_(cyl(.20,.27,.34,28),BLK,[S[0],1.10,S[2]]);for(let i=0;i<8;i++){const a=i*PI/4;P_(cyl(.020,.020,.04,8),['#cfd6d8',.9,.4],[S[0]+Math.cos(a)*.225,1.27,S[2]+Math.sin(a)*.225])}P_(cyl(.125,.145,.42,24),YL,[S[0],1.42,S[2]]);P_(cyl(.18,.18,.09,28),GY,[S[0],1.64,S[2]]);P_(tor(.18,.022,2*PI,28),RIM,[S[0],1.68,S[2]],[H,0,0]);for(const s of[-1,1])P_(rbox(.045,.26,.20,.02),BLK,[S[0]+s*.115*m,S[1]-.03,S[2]]);P_(cyl(.052,.052,.30*m,16),['#cfd6d8',.9,.4],S,[0,0,H]);
  P_(sph(.095*m,18,12),GY,S);P_(tubeP([S,E],.075*m,8,16),OR);P_(tubeP([dir(S,E,.10),dir(S,E,.55)].map(p=>[p[0],p[1]+.115*m,p[2]]),.034,6,12),BLK);P_(tubeP([dir(S,E,.5),dir(S,E,.88)].map(p=>[p[0],p[1]+.115*m,p[2]]),.018,6,10),STEEL);
  P_(cyl(.115*m,.115*m,.21*m,24),GY,E);P_(cyl(.05,.05,.25*m,14),['#cfd6d8',.9,.4],E);P_(tubeP([E,W],.060*m,8,16),YL);P_(tubeP([dir(E,W,.12),dir(E,W,.62)].map(p=>[p[0],p[1]+.04*m,p[2]-.085*m]),.026,6,10),BLK);
  const D_=[W[0]-E[0],W[1]-E[1],W[2]-E[2]],l=Math.hypot(...D_),u=D_.map(v=>v/l),h_=Math.hypot(u[0],u[2]),n=[-u[2]/h_,0,u[0]/h_],q=[u[1]*n[2],u[2]*n[0]-u[0]*n[2],-u[1]*n[0]],at=(a,b,c)=>[0,1,2].map(i=>W[i]+u[i]*a+n[i]*b+q[i]*c);
  P_(tubeP([at(-.05,0,0),at(.07,0,0)],.088*m,4,18),GY);P_(tubeP([at(.05,0,0),at(.075,0,0)],.100*m,4,18),RIM);
  for(const[b,c]of[[0,.06],[.055,-.035],[-.055,-.035]])P_(tubeP([at(.06,b,c),at(.17*m,b*2.3,c*2.3),at(.29*m,b*2.0,c*2.0),at(.38*m,b*.5,c*.5)],.026*m,16,10),STEEL);}
 // хвостове перо й стабілізатори
 P_(ext([[1.30,.60],[1.62,1.02],[2.18,1.10],[2.22,.40],[1.9,.30]].map(([z,y])=>[z,y]),.055,.012),OR,[0,0,0],[0,-H,0]);for(const s of[-1,1])P_(rbox(.46,.045,.36,.02),OR,[s*.42,.32,2.05]);
 const M_=new T.Mesh(merge(L),IM2_);M_.castShadow=true;xg.add(M_)}
const IM2_=mat({obj:1,side:T.DoubleSide});
// pts: точки клешні у світі для перевірки просвіту (tests: claw44.js)
return{pts:()=>[A,B,tip,V(0,0,-GRIP).applyQuaternion(arm.wr.quaternion).add(tip),B.clone().lerp(tip,.5)].map(q=>cam.localToWorld(q.clone())),can,get aim(){return job&&job.T&&job.t<job.T?job.from:null},outside,tips:()=>[.19,0].map(e=>cam.localToWorld(V(0,0,-e).applyQuaternion(arm.wr.quaternion).add(tip))),cab,ext:xg,grab,tick,drop,hit,cracks,SAFE,get shake(){return shake},get press(){return press},get busy(){return!!job},fit(g){S_.lamp=g.lamp;S_.arm=g.arm;S_.hull=g.hull;outside(g)},moor(on,g,y=0){xg.visible=on;if(on){outside(g);xg.position.set(4.3,-.25,51);xg.rotation.set(0,.5,0)}},bob(t){if(xg.visible){xg.position.y=-.25+Math.sin(t*.9)*.05;xg.rotation.z=Math.sin(t*.7)*.02}}}})();
// мапа, стрічка, зйомка: місця, прохання й мешканці океану
MAPS.MARK.ocean=[[OPIER.x,OPIER.z+3,'Причал',1],[0,20,'Лагуна'],[-14,-6,'Синя стіна'],[OARCH.x,OARCH.z-9,'Велика арка'],[STONE.x,STONE.z,'Кам\'яні обличчя'],[SKAT.x,SKAT.z,'«Скат»'],[ANCH.x,ANCH.z,'Якірне поле']];
MAPS.MARK.abyss=[[FALL.x,FALL.z,'Кістяк кита'],[VENT.x,VENT.z,'Чорні курці'],[GAL.x,GAL.z,'«Санта-Лючія»']];
Object.assign(FILM.ANI,{whale:['Blue whale',150,40,16],whshark:['Whale shark',130,26,10],shark:['Reef shark',92,18,7],manta:['Manta ray',112,18,6],lantern:['Lanternfish',70,12,5],angler:['Anglerfish',140,12,4],gjelly:['Glowing jellyfish',76,12,4]});
ASK.push(
 {id:'o1',at:'opier',who:'Hans and Greta, tourists',k:'camera',n:'Hans\'s camera',r:9500,ask:'We were photographing the sunset from the pier. Hans took one step back to fit everything in. Everything fit except Hans.',thx:'The last shot: sky, feet, bubbles. It\'s going up in our living room!'},
 {id:'o2',at:'olag',who:'Little Moana',k:'msg',n:'Letter to my brother',r:8800,ask:'I wrote to my brother on the next island and threw a bottle into the lagoon. But it sank. Because I forgot the cork.',thx:'The ink ran, but you can still see the heart. I\'ll take it to him myself!'},
 {id:'o3',at:'owall',who:'Mateo the freediver',k:'watch',n:'Mateo\'s watch',r:14500,ask:'I was setting a record by the blue wall. I have the record, but not the watch that measured it. Nobody believes me!',thx:'Sixty-one meters! Now even my dad and the judge believe me.'},
 {id:'o4',at:'ostone',who:'Anui the carver',k:'mask3',n:'Festival mask',r:21000,ask:'We were taking the mask to the festival when the canoe tipped over above the stone garden. The dance can\'t start without it.',thx:'We danced until dawn. There was a place for you by the fire.'},
 {id:'o5',at:'oskat',need:'dsuit',who:'Retired captain of the Stingray',k:'chrono',n:'The Stingray\'s chronometer',r:36000,ask:'I was holding the chronometer when they took us off the submarine. I dropped it by the hull. For thirty years it\'s owed me an evening.',thx:'I wound it up and it started. We\'ll argue yet about who keeps better time.'},
 {id:'o6',at:'oanch',need:'dsuit',who:'Maritime Museum',k:'idol',n:'Idol from the museum',r:52000,ask:'We were moving exhibits and the container started swinging. A little jade man fell somewhere among the old anchors. He\'s smiling, you can\'t miss him.',thx:'He\'s smiling behind glass again. We think it\'s a bigger smile than before.'},
 {id:'a1',at:'afall',need:'sub',who:'Hnat the paleontologist',k:'tooth',n:'Tooth number one',r:62000,ask:'I found a megalodon tooth for my dissertation and dropped it off the deck. I defend in a month! It\'s somewhere above the whale skeleton.',thx:'I passed! The committee only asked about you.'},
 {id:'a2',at:'avent',need:'hull',who:'Thermos Laboratory',k:'crystal',n:'Crystal sample',r:98000,ask:'Our robot broke off a perfect crystal by a black smoker and then lost it. The robot is sorry, and so are we.',thx:'The crystal is in a vacuum chamber. The robot stands beside it, looking ashamed.'});
