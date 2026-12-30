// Замкнені скрині: знахідка, яку можна продати не відкриваючи або відкрити з ризиком.
// CRATE.KIND описує кожен вид: t таблиця вмісту за ступенями (мотлох, звичайне, цінне, рідкісне, легендарне), ch шанси ступенів у відсотках.
// З версії 47 у скринях із дна мотлоху немає, а приблизно в кожній третій лежить унікальна річ із колекції (uniq.js, ступінь 5),
// at водойми, де така скриня лежить на дні, st вигляд. Нова скриня (наприклад, із чорного ринку): рядок у ITEMS з полем box:1, рядок у KIND
// зі своїми шансами й вмістом і без at (тоді на дні її не буде), а в S.home покласти CRATE.make(ключ). Решту зроблять кнопки, анімація й продаж.
// Поле z знахідки: зерно вмісту. Воно обране, щойно скриня знайдена, тож перезапуск гри нічого не міняє.
Object.assign(ITEMS,{
 crate1:{n:'Замкнена скринька',p:600,box:1,oc:1,metal:1,t:'Щось усередині перекочується. Ключа, звісно, немає.'},
 crate2:{n:'Замкнена мальована скриня',p:1900,box:1,oc:1,metal:1,t:'Колись у ній лежало придане. А тепер?'},
 crate3:{n:'Замкнена моряцька скриня',p:4500,box:1,oc:1,metal:1,t:'Важка. Може, скарб, а може, чиїсь чоботи.'},
 crate4:{n:'Замкнена скарбниця',p:8000,box:1,oc:1,metal:1,t:'Три пальці заліза й жодної підказки.'}
});
const CRATE=(()=>{
const TIER=['Мотлох','Звичайна річ','Цінна річ','Рідкісна річ','Легендарна знахідка','Унікальна знахідка'],CH=[0,55,32,10,3],
 GLOW=['#9c8f74','#ffd9a0','#ffc233','#4fe3ff','#d98bff','#7dffb0'],LIGHT=[.16,.42,.8,1.25,1.8,2];// що рідкісніша річ, то яскравіше світло
const KIND={
 crate1:{at:['river'],ch:CH,t:[[],['lamp','jug','skate'],['silver','plate','iron'],['clock','msg','gramo'],['gold','compass']]},
 crate2:{at:['lake'],ch:CH,t:[[],['skate','iron','plate','reel'],['clock','gramo','gold'],['dirk','spy','pearl'],['sextant','amphora']]},
 crate3:{at:['sea','shoal','ship','exp'],ch:CH,t:[[],['msg','clock','gramo'],['compass','spy','pearl'],['amphora','sextant','sabre'],['cup','crown']]},
 crate4:{at:['ocean','abyss'],ch:CH,t:[[],['nautil','dubloon','compass'],['chrono','vase','idol'],['ingot','cup','astro'],['crown','mech']]}
};
const is=e=>!!ITEMS[e.k].box,seed=()=>1+Math.random()*1e9|0,make=k=>({k,c:0,z:seed()}),
 rnd=(z,n)=>{let h=(z^n*0x9e3779b9)>>>0;h=Math.imul(h^h>>>16,0x45d9f3b);h=Math.imul(h^h>>>16,0x45d9f3b);return((h^h>>>16)>>>0)/4294967296};
// що всередині: {k річ, tier ступінь}. Те саме зерно завжди дає те саме
function peek(e){const K=KIND[e.k],z=e.z||(e.z=seed());let r=rnd(z,1)*K.ch.reduce((a,b)=>a+b,0),i=0;while(i<4&&(r-=K.ch[i])>=0)i++;const L=K.t[i];return{k:L[Math.min(L.length-1,rnd(z,2)*L.length|0)],tier:i}}
const kindAt=l=>Object.keys(KIND).find(k=>KIND[k].at&&KIND[k].at.includes(l)),uq=k=>!!KIND[k].at,part=k=>uq(k)?1-UNIQ.EACH:1,chance=k=>['Мотлох','Звичайне','Цінне','Рідкісне','Легендарне'].map((n,i)=>[n,Math.round(KIND[k].ch[i]*part(k))+'\u00a0%']).filter((x,i)=>KIND[k].ch[i]),
// середня ціна вмісту (його дістають чистим, унікальне ще й цілим), щоб тест стеріг баланс
 avg=(k,f)=>{const K=KIND[k],s=K.ch.reduce((a,b)=>a+b,0),q=K.t.reduce((a,L,i)=>L.length?a+K.ch[i]/s*L.reduce((q,x)=>q+f(ITEMS[x].p*WORTH[1]),0)/L.length:a,0);if(!uq(k))return q;const U=UNIQ.SET[k].k;return q*part(k)+(1-part(k))*U.reduce((a,x)=>a+f(ITEMS[x].p*WORTH[2]),0)/U.length},mean=k=>avg(k,x=>x),
// частка скринь, вміст яких дорожчий за закриту
 win=k=>avg(k,x=>x>=ITEMS[k].p?1:0);
return{win,TIER,GLOW,LIGHT,KIND,is,make,seed,rnd,peek,kindAt,chance,mean}})();

// ---------- моделі: корпус і кришка окремо, щоб кришка могла відлетіти ----------
const CRATEG={};{
const plank=(a,b,f=1)=>(x,y,z)=>lin(a).lerp(lin(b),.5+.5*noise(x*5+y*31,z*5+y*9)).multiplyScalar(f*(.72+.34*Math.abs(Math.sin((y*2.2+z*.5+noise(x*7,y*9+z*7)*.09)*66)))),
 WOODS={crate1:plank('#6a4a30','#4a3422'),crate3:plank('#5a2f1c','#38190f'),crate4:mixc('#59605f','#3a3230',8,.1),nbox1:plank('#3a3a44','#23222b'),nbox2:plank('#2c2f3e','#191a26'),nbox3:mixc('#3b2f52','#221c33',7,.12)},
 OLDB=[mixc('#c2963f','#4f7f6c',11,.32),.9,1],BLK=['#0b0908',.05,0],LIN={crate1:'#3a2a1c',crate2:'#6a2f22',crate3:'#4a1518',crate4:'#1c2438',nbox1:'#1a1824',nbox2:'#1a1824',nbox3:'#2c1a40'};
const SPEC={crate1:{w:.38,h:.17,d:.26,q:.12,x:[-.13,.13],m:RUST,lock:RUSTST},crate2:{w:.52,h:.22,d:.30,q:.34,x:[-.2,.2],m:IRON,lock:OLDB},crate3:{w:.52,h:.21,d:.32,q:.86,x:[-.19,0,.19],m:OLDB,lock:BRASS},crate4:{w:.50,h:.23,d:.33,q:.62,x:[-.21,-.07,.07,.21],m:OLDB,lock:GOLD},
 // скрині нічного скупника (market.js): чорнене дерево, лілова печатка, жодного напису
 nbox1:{w:.40,h:.19,d:.27,q:.12,x:[-.15,.15],m:RUST,lock:STEEL},nbox2:{w:.52,h:.23,d:.32,q:.12,x:[-.2,0,.2],m:IRON,lock:STEEL},nbox3:{w:.50,h:.24,d:.33,q:.3,x:[-.21,.21],m:OLDB,lock:GOLD}};
for(const k in SPEC){const{w,h,d,q,x:X,m,lock}=SPEC[k],B=[],L=[],pn=k=='crate2',M=pn?['#ffffff',.45,0,{...flat_('chestp',w,h,0,{},0,1,-1),n:['#ffffff',.6,0]}]:[WOODS[k],k=='crate4'?.55:.3,k=='crate4'?.8:0],y0=.012,t=.018;
 // стінки з дощок, дно, темна оббивка всередині
 const n=pn||k=='crate4'?1:3,ph=h/n;for(let i=0;i<n;i++){const y=y0+ph*(i+.5);for(const s of[-1,1]){const g=pn?new T.BoxGeometry(w,ph,t):rbox(w-(i%2)*.004,ph-.002,t,.004);B.push(Q(g,M,[0,y,s*(d/2-t/2)]));B.push(Q(pn?new T.BoxGeometry(t,ph,d-2*t,1,24,24):rbox(t,ph-.002,d-2*t,.004),pn?[(x,y,z)=>lin('#1f5a4c').lerp(lin('#5a4028'),sstep(.3,.5,noise(z*12,y*12))),.3,0]:M,[s*(w/2-t/2),y,0]))}}
 const I=[LIN[k],.05,0];B.push(Q(box(w-.004,.012,d-.004),pn||M[0].call?[plank('#3a2a1c','#241910'),.2,0]:M,[0,y0-.002,0]));for(const s of[-1,1])B.push(Q(box(w-2*t-.001,h-.02,.003),I,[0,y0+h/2-.004,s*(d/2-t-.002)]),Q(box(.003,h-.02,d-2*t-.006),I,[s*(w/2-t-.002),y0+h/2-.004,0]));B.push(Q(box(w-2*t-.006,.004,d-2*t-.006),I,[0,y0+.010,0]));
 // кришка: дуга з дощечок
 const top=y0+h+.003,N=q<.2?5:9,r=(a,e=0)=>[-Math.cos(a)*(d/2+.006+e),Math.pow(Math.sin(a),q<.2?.3:.9)*(d/2*q+.014+e)],arcs=(e,th,wd,x,mt,gap,rb)=>{for(let i=0;i<N;i++){const[z1,y1]=r(i/N*PI,e),[z2,y2]=r((i+1)/N*PI,e),l=Math.hypot(z2-z1,y2-y1);if(l<.002)continue;L.push(Q(rb?rbox(wd,th,l-gap,.003,1):box(wd,th,l+.003),mt,[x,top+(y1+y2)/2,(z1+z2)/2],[-Math.atan2(y2-y1,z2-z1),0,0]))}};
 const LM=pn?['#ffffff',.45,0,{...flat_('lidp',w+.012,d+.012,0,{},0,2,1),n:['#ffffff',.6,0]}]:M;
 if(pn){const g=grid(110,60,(i,j)=>{const[z,y]=r(j/60*PI);return[(i/110-.5)*(w+.012),top+y+.006,z]});L.push(Q(g,LM))}
 arcs(0,.012,w+(pn?.008:.012),0,pn?[plank('#4a3422','#33231a'),.2,0]:LM,.0015,1);
 for(const s of[-1,1]){const p=[];for(let i=0;i<=18;i++)p.push(r(i/18*PI,-.007));L.push(Q(ext(p,.012,0),pn?[plank('#5a4028','#3a281b'),.2,0]:M,[s*(w/2-.006),top,0],[0,H,0]))}
 L.push(Q(box(w-.03,.003,d-.03),I,[0,top+.002,0]));
 // залізні смуги на корпусі й кришці, кутники, заклепки
 for(const x of X){arcs(.011,.007,.034,x,m,0,0);for(const s of[-1,1]){B.push(Q(rbox(.034,h-.004,.007,.002,1),m,[x,y0+h/2-.001,s*(d/2+.0045)]));for(const y of[.16,.84])B.push(Q(sph(.0058,8,6),m,[x,y0+h*y,s*(d/2+.0085)],[0,0,0],[1,1,.6]))}}
 for(const s of[-1,1])for(const f of[-1,1]){B.push(Q(rbox(.030,h+.001,.030,.004,1),m,[s*(w/2-.010),y0+h/2-.001,f*(d/2-.010)]),Q(rbox(.046,.012,.046,.004,1),m,[s*(w/2-.016),.006,f*(d/2-.016)]))}
 // ручки з боків
 for(const s of[-1,1])B.push(Q(k=='crate3'?tubeP([[s*(w/2+.004),y0+h*.72,-.07],[s*(w/2+.030),y0+h*.55,-.045],[s*(w/2+.034),y0+h*.46,0],[s*(w/2+.030),y0+h*.55,.045],[s*(w/2+.004),y0+h*.72,.07]],.009,20,8):tor(.036,.0055,PI,18),k=='crate3'?[(x,y,z)=>lin('#b9a678').multiplyScalar(.6+.4*Math.abs(Math.sin((y+z)*190))),.1,0]:m,k=='crate3'?[0,0,0]:[s*(w/2+.007),y0+h*.62,0],k=='crate3'?[0,0,0]:[PI,H,0]));
 // накладка на кришці й колодка на корпусі
 const zf=d/2+.012;L.push(Q(rbox(.052,.058,.008,.003,1),m,[0,top+.006,zf+.006]));B.push(Q(rbox(.074,.066,.010,.004,1),m,[0,y0+h-.062,zf]),Q(tor(.021,.0052,PI,20),STEEL,[0,y0+h-.052,zf+.016]),Q(rbox(.058,.052,.022,.007),lock,[0,y0+h-.078,zf+.017]),Q(cyl(.0066,.0066,.003,14),BLK,[0,y0+h-.072,zf+.0285],[H,0,0]),Q(box(.0052,.017,.003),BLK,[0,y0+h-.083,zf+.0285]));
 // печатка: ліловий віск зі стрічкою навхрест
 if(k[0]=='n'){const W=['#7a3fb0',.5,0],z=d/2+.006,x=w*.27;for(const a of[.6,-.6])B.push(Q(box(.012,h*.86,.002),['#b9a2d8',.1,0],[x,y0+h*.48,z],[0,0,a]));B.push(Q(cyl(.030,.034,.010,22),W,[x,y0+h*.48,z+.004],[H,0,0]),Q(tor(.017,.003,2*PI,20),W,[x,y0+h*.48,z+.010]))}
 if(k=='crate4'){for(const s of[-1,1])B.push(Q(tor(.030,.004,2*PI,28),m,[s*.14,y0+h/2,d/2+.002]),Q(new T.OctahedronGeometry(.017),[s<0?'#b3122e':'#1560b8',1,.2],[s*.14,y0+h/2,d/2+.004],[0,0,0],[1,1,.5]))}
 CRATEG[k]={n:B.length,w,h,d,top};MODEL[k]=()=>B.concat(L).map(o=>o.clone());GEO[k]=mk(B.concat(L));REST[k]=[.10,.09,.24];POSE[k]=[.36,-.55]}}

// ---------- відкриття: тремтить дедалі сильніше, світло крізь щілини, пауза, кришка відлітає ----------
const CRATEFX=(()=>{
const SH=3.5,HO=.65,Y=6,s0=()=>WORK.room(),fx=new T.Group(),c=new T.PerspectiveCamera(30,1,.3,40),SC=2.9;let A=null,on=false,made=false;
const add={transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,side:T.DoubleSide};
let fan,halo,spark,core,lamp,SP=[];
function build(){made=true;
 // промені й світна лінія виходять із щілини по всьому периметру (перед, боки, зад) і повертаються разом зі скринею.
 // e: місце на периметрі в частках половини ширини й глибини (x,z), номер променя, 0 біля щілини й 1 на кінці; d: куди б'є; o: зсув уздовж щілини; b: 1 для світної лінії
 const P=[],E=[],D=[],O=[],B=[],put=(x,z,d,o,i,v,l)=>{P.push(0,0,0);E.push(x,z,i,v);D.push(...d);O.push(...o);B.push(l)};let n=0;
 const ray=(x,z,nx,nz)=>{const i=n++,s=(hash(i,1)-.5)*.75,dn=hash(i,4)<.26,th=dn?-.18-.5*hash(i,5):.12+.95*hash(i,5),l=(dn?.32:1)*(.55+.75*hash(i,3)),w=.022+.035*hash(i,2),tx=-nz,tz=nx,c=Math.cos(th)*l,d=[(nx+tx*s)*c,Math.sin(th)*l,(nz+tz*s)*c],q=(m)=>[tx*w*m,0,tz*w*m];
  for(const[m,v]of[[-.3,0],[.3,0],[1.6,1],[-.3,0],[1.6,1],[-1.6,1]])put(x,z,d,q(m),i,v,0)};
 const side=(N,f,nx,nz)=>{for(let i=0;i<N;i++){const u=((i+.5+(hash(n,6)-.5)*.6)/N)*2-1;ray(nx||u,nz||u,nx,nz)}};side(15,0,0,1);side(9,0,1,0);side(9,0,-1,0);side(13,0,0,-1);for(const x of[-1,1])for(const z of[-1,1])for(let i=0;i<2;i++)ray(x,z,x*.707,z*.707);
 for(const[x1,z1,x2,z2]of[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]])for(const[x,z,v]of[[x1,z1,-1],[x2,z2,-1],[x2,z2,1],[x1,z1,-1],[x2,z2,1],[x1,z1,1]])put(x,z,[0,v*.045,0],[0,0,0],0,v,1);
 const g=new T.BufferGeometry();for(const[q,L,m]of[['position',P,3],['e',E,4],['d',D,3],['o',O,3],['b',B,1]])g.setAttribute(q,new T.Float32BufferAttribute(L,m));
 fan=new T.Mesh(g,new T.ShaderMaterial({...add,uniforms:{uT:{value:0},k:{value:0},w:{value:new T.Vector2(1,1)},c:{value:new T.Color()}},vertexShader:'attribute vec4 e;attribute vec3 d,o;attribute float b;uniform float uT,k;uniform vec2 w;varying float v,f,s;void main(){v=e.w;s=b;f=.62+.38*sin(uT*(3.+mod(e.z,5.))+e.z*2.4);vec3 p=vec3(e.x*w.x,0.,e.y*w.y)+o+(b>.5?d:d*e.w*(.25+.75*min(1.,k)));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'uniform float k;uniform vec3 c;varying float v,f,s;void main(){float a=abs(v);gl_FragColor=vec4(s>.5?(c*pow(1.-a,2.2)*.9+vec3(1.,.95,.85)*smoothstep(.22,.06,a)*.9)*min(1.4,k*1.5):c*k*f*pow(1.-v,1.6)*.62,1.);}'}));fan.frustumCulled=false;
 halo=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({...add,uniforms:{uT:{value:0},k:{value:0},r:{value:0},c:{value:new T.Color()}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uT,k,r;uniform vec3 c;varying vec2 v;void main(){float d=length(v),a=atan(v.y,v.x),q=.5+.5*sin(a*9.+uT*.5),p=.5+.5*sin(a*14.-uT*.33+1.);float ray=pow(q,3.)*.7+pow(p,4.)*.5,f=pow(max(0.,1.-d),2.);gl_FragColor=vec4(c*k*(f*.75+ray*r*f*.9),1.);}'}));
 // світло всередині видно крізь щілину й коли кришка підстрибує
 core=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:'#000'}));
 const q=document.createElement('canvas');q.width=q.height=48;const x=q.getContext('2d'),gr=x.createRadialGradient(24,24,0,24,24,24);gr.addColorStop(0,'#fff');gr.addColorStop(.3,'#fffc');gr.addColorStop(1,'#fff0');x.fillStyle=gr;x.fillRect(0,0,48,48);
 const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(new Float32Array(120*3).fill(-99),3));pg.setAttribute('color',new T.BufferAttribute(new Float32Array(120*3),3));spark=new T.Points(pg,new T.PointsMaterial({...add,size:.085,vertexColors:true,map:new T.CanvasTexture(q)}));spark.frustumCulled=false;for(let i=0;i<120;i++)SP.push({p:V(0,-99,0),v:V(),t:0,m:1});
 lamp=new T.PointLight('#fff',0,0,1.4);fx.add(fan,halo,core,spark,lamp)}
const burst=(o,n,sp,up)=>{for(let i=0;i<n;i++){const q=SP.find(q=>q.t<=0);if(!q)return;const a=Math.random()*6.283,r=sp*(.3+Math.random()*.7);q.p.copy(o).add(_w.set((Math.random()-.5)*.9,0,(Math.random()-.5)*.4));q.v.set(Math.cos(a)*r,up*(.4+Math.random()*.6),Math.sin(a)*r*.6+.3);q.t=q.m=.6+Math.random()*.9}};
// корпус і кришка вирізаються з готової моделі, тож поправки tidy.js діють і тут
const part_=(k,lid)=>{const g=GEO[k],n=CRATEG[k].n,v=g.parts.slice(0,n).reduce((a,b)=>a+b,0),o=new T.BufferGeometry();for(const a in g.attributes){const q=g.attributes[a],s=q.itemSize;o.setAttribute(a,new T.BufferAttribute(lid?q.array.slice(v*s):q.array.slice(0,v*s),s,q.normalized))}return o};
// o: {tier, item, calm, sfx(назва, сила), open(), done()}
function open(k,o){if(!made)build();const S_=s0(),G=CRATEG[k];if(!G.base){G.base=part_(k,0);G.lid=part_(k,1)}const b=new T.Mesh(G.base,IM),lid=new T.Mesh(G.lid,IM),g=new T.Group(),pv=new T.Group();lid.position.set(0,-G.top,G.d/2);pv.position.set(0,G.top,-G.d/2);pv.add(lid);g.add(b,pv);g.scale.setScalar(SC*.5/G.w*.56);const W=g.scale.x;g.position.set(0,Y-1.54,-.35);
 const M=mount(o.item,IM);M.p.scale.setScalar(.62/M.q);M.p.visible=false;S_.s.add(g,M.p,fx);
 A={k,o,g,pv,M,G,W,q0:M.p.quaternion.clone(),t:0,st:0,beat:0,lv:V(),la:V(),D:0,seam:Y-1.54+G.top*W,z:-.35+G.d/2*W,cl:new T.Color(CRATE.GLOW[o.tier]),L:CRATE.LIGHT[o.tier],fl:0,ry:-.42};
 core.scale.set((G.w-.05)*W,.02*W,(G.d-.05)*W);fan.material.uniforms.w.value.set((G.w/2+.009)*W,(G.d/2+.009)*W);for(const m of[fan,halo])m.material.uniforms.c.value.copy(A.cl);lamp.color.copy(A.cl).lerp(new T.Color('#fff1dc'),.45);SP.forEach(q=>q.t=0);on=true}
function close(){if(!A)return;const{s}=s0();s.remove(A.g,A.M.p,fx);WORK.dim(1);A=null;on=false}
const skip=()=>{if(A&&A.st<2&&A.t>.5){A.t=SH+HO;A.st=1}};
let frame=null;
function draw(dt,R){if(!A)return;const{o,g,pv,M,G,W}=A,{s}=s0();A.t+=dt;WORK.light(dt);
 // кадр: скриня внизу, над нею місце для знахідки; шапка й підвал не міняють висоти, доки триває показ
 const w=SCR.w,h=SCR.h,hd=document.querySelector('#work header').offsetHeight,ft=document.querySelector('#work footer').offsetHeight,K=w+'x'+h;if(!frame||frame.K!=K||!A.D)frame={K,a:hd-26,b:h-ft+14};frame.b=Math.min(frame.b,h-ft+14);const fh=Math.max(80,frame.b-frame.a),Dn=1.32*h/(Math.min(fh,w*1.12)*Math.tan(.2618));
 const q=clamp(A.t/SH,0,1),shut=A.t<SH+HO,push=shut?(w<h?.70:.50)-.08*sstep(.2,1,q):1;A.ly=lerp(A.ly==null?-1.02:A.ly,shut?-1.02:-.32,1-Math.exp(-dt*(shut?3:6)));A.D=A.D?lerp(A.D,Dn*push,1-Math.exp(-dt*(shut?3:7))):Dn;A.mid=A.mid==null?(frame.a+frame.b)/2:lerp(A.mid,(frame.a+frame.b)/2,1-Math.exp(-dt*7));
 let I=0,sx=0,sr=0,gap=0;
 if(shut){// поштовхи: частіші й сильніші, між ними скриня завмирає
  const f=lerp(1.5,3.4,q),ph=A.ph=(A.ph||0)+dt*f,b=ph%1,n=ph|0,amp=(.25+.75*q*q)*(A.t<SH?1:0)*Math.pow(Math.max(0,1-b/.62),1.2)*(b<.62?1:0);if(n!=A.beat&&A.t<SH){A.beat=n;o.sfx('knock',q);if(q>.35)burst(_n.set(0,A.seam,A.z),2+q*5|0,.5,.9)}
  if(!o.calm){sx=Math.sin(A.t*61)*.030*amp;sr=Math.sin(A.t*53+1)*.050*amp;g.position.y=Y-1.54+Math.abs(Math.sin(b*PI/.62))*(b<.62?1:0)*.10*q*q*(A.t<SH?1:0);gap=.10*amp*q}
  // спершу світло однакове, далі рідкісне розгоряється сильніше
  const lv=lerp(.22,A.L,sstep(.25,1,q));I=lv*sstep(.12,1,q)*(.72+.28*Math.sin(A.t*17)*(A.t<SH?1:.15))*(1+.5*amp);if(A.t>=SH){if(!A.hush){A.hush=1;o.sfx('hold')}gap=.035;I=lv*1.15}
  pv.rotation.x=-gap}
 else{if(A.st<2){A.st=2;A.t2=0;A.fl=1;g.position.y=Y-1.54;A.lv.set(.5,3.9,-2.2);A.la.set(-6.4,.7,1.9);M.p.visible=true;o.open();o.sfx('pop',o.tier);burst(_n.set(0,A.seam,-.35),14+o.tier*24,1.1+o.tier*.25,2.6+o.tier*.5)}
  A.t2+=dt;const t=A.t2;
  if(o.calm){pv.rotation.x=-1.9*sstep(0,.8,t)}else{A.lv.y-=dt*4.6;pv.position.addScaledVector(_w.copy(A.lv).divideScalar(W),dt);pv.rotation.x+=A.la.x*dt;pv.rotation.y+=A.la.y*dt;pv.rotation.z+=A.la.z*dt;if(t>2.4)pv.visible=false}
  const e=sstep(.05,1.0,t),up=e*(1+.12*Math.sin(Math.min(1,t/1.1)*PI));M.p.position.set(0,lerp(A.seam-.15,Y+.42,up)+(o.calm?0:Math.sin(t*1.6)*.03*e),lerp(-.35,.15,e));M.p.scale.setScalar(.62/M.q*lerp(.45,1.22,e));{const z=1-sstep(0,1.5,t);M.p.quaternion.setFromAxisAngle(_u,o.calm?0:Math.sin(Math.max(0,t-1.1)*.8)*.38-9*z*z).multiply(A.q0)}// обертається й спиняється лицем до гравця
  I=A.L*lerp(1.7,.62,sstep(0,1.6,t));if(t>1.15&&!A.end){A.end=1;o.done()}if(!o.calm&&o.tier>1&&t<3&&Math.random()<dt*(6+o.tier*7))burst(_n.set(0,A.seam,-.35),1,.5,1.6)}
 A.fl=Math.max(0,A.fl-dt*2.4);
 g.position.x=sx;g.rotation.set(0,A.ry+sr*.6,sr);WORK.dim(shut?lerp(1,.42,sstep(0,.5,q)):lerp(.42,.72,sstep(.2,1.6,A.t2)));
 core.position.set(sx,A.seam-(shut?.004:.06)*W,-.35);core.rotation.y=A.ry;core.material.color.copy(A.cl).multiplyScalar(Math.min(1.6,I*1.6));
 lamp.position.set(0,A.seam+(shut?.12:.55),A.z+.35);lamp.intensity=I*7+A.fl*(6+A.L*16);
 fan.position.set(sx,g.position.y+(G.top-.0015)*W,-.35);fan.rotation.copy(g.rotation);fan.material.uniforms.uT.value=A.t;fan.material.uniforms.k.value=shut?I*(q>.12?1:0):I*Math.max(0,1-A.t2*1.3)*1.4;fan.visible=fan.material.uniforms.k.value>.002;
 halo.position.set(0,shut?A.seam:M.p.position.y,shut?-.35-G.d*W*.5-.1:-.55);halo.scale.setScalar(shut?2.2:lerp(2.6,2.5+A.L*1.1,sstep(0,.9,A.t2)));halo.material.uniforms.uT.value=A.t;halo.material.uniforms.k.value=shut?I*.3:I*.85+A.fl*A.L*.8;halo.material.uniforms.r.value=shut?0:Math.min(1,o.tier/2);
 const P=spark.geometry.attributes.position,C=spark.geometry.attributes.color;SP.forEach((f,i)=>{if(f.t>0){f.t-=dt;f.v.y-=dt*3.4;f.p.addScaledVector(f.v,dt);if(f.p.y<Y-1.5){f.p.y=Y-1.5;f.v.y*=-.35;f.v.x*=.7;f.v.z*=.7}if(f.t<=0)f.p.y=-99}const k=Math.max(0,f.t/f.m)*Math.min(1.4,.5+A.L);P.setXYZ(i,f.p.x,f.p.y,f.p.z);C.setXYZ(i,A.cl.r*k,A.cl.g*k,A.cl.b*k)});P.needsUpdate=C.needsUpdate=true;
 const jr=!o.calm&&A.fl>.3&&o.tier>2?(A.fl-.3)*.03:0;c.aspect=w/h;c.setViewOffset(w,h,0,h/2-A.mid,w,h);c.position.set(Math.sin(A.t*91)*jr,Y+.85+Math.sin(A.t*77)*jr,A.D);c.lookAt(0,Y+A.ly,shut?-.2:0);c.updateProjectionMatrix();POST.render(R,s,c)}
return{open,draw,close,skip,get on(){return on},get busy(){return !!A&&!A.end},get A(){return A}}})();
