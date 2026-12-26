// Човен: модель від першої особи, рух по воді, піна за кормою, сяйна позначка маршруту, якірний канат.
// Простір човна: ніс у -z, рівень води y=0, місце стернового BO.eye.
const BO=(()=>{
const g=new T.Group(),hull=new T.Group(),IM2=mat({obj:1,side:T.DoubleSide});g.add(hull);g.visible=false;scene.add(g);
const L=3,A=2.75,W=t=>1.08*Math.pow(Math.sin(Math.min(1,t/.6)*H),.72)*(t>.6?1-.14*((t-.6)/.4)**2:1),top=t=>.62+.42*Math.pow(1-t,2.4),keel=t=>-.34+.75*Math.pow(1-t,7),zz=t=>-L+t*(L+A);
const pt=(t,u,k=1,o=0)=>{const w=W(t)*k,y0=keel(t)+(1-k)*.5,y=y0+(top(t)-y0)*Math.pow(u,1.45),q=(u*6)%1;return[w*Math.pow(Math.sin(u*H),.72)+o*(.018*(1-q)),y,zz(t)+.42*(1-u)*Math.pow(Math.max(0,1-t/.35),1.5)]};
const paint=(x,y,z)=>{const n=noise(x*3+z*1.7,y*5+z*.6)+.45*noise(z*9,y*22+x*3),b=y<.06?'#8c3227':y>.50+.42*Math.pow(clamp((-z+2.75)/5.75,0,1),2.4)?'#e9b43a':'#2b7f9e';return lin(n>.62?'#a99a80':b).multiplyScalar(.82+.22*noise(x*2,z*7+y*30))};
const plank=(b,d=90)=>(x,y,z)=>lin(noise(x*7,z*2.2)>.42?'#8b8a78':b).multiplyScalar(.74+.24*Math.abs(Math.sin(x*d+noise(z*2,x*9)*4))+.1*noise(x*20,z*3));
const B=(a,b,c)=>new T.BoxGeometry(...jit(a,b,c),Math.max(1,Math.ceil(a/.3)),1,Math.max(1,Math.ceil(c/.3)));
const S=[],P_=(q,m,p,r,s)=>S.push(Q(q,m,p,r,s));
// обшивка: зовні внахлист, зсередини гола деревина
const shell=(k,o,inn)=>{for(const s of[-1,1]){const n=40,m=30,P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const p=pt(i/n,j/m,k,o);P.push(p[0]*s,p[1],p[2]);if(i&&j){const a=i*(m+1)+j,b=a-m-1;(s>0)!=inn?I.push(b-1,b,a-1,a-1,b,a):I.push(b-1,a-1,b,a-1,a,b)}}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(P,3));e.setIndex(I);e.computeVertexNormals();P_(e,[inn?plank('#9a7447',14):paint,inn?.15:.5,0])}};
shell(1,1,false);shell(.955,0,true);
// транець, планшир, шпангоути, форштевень
// корма глуха: дошка транця з плавним низом, дерев'яна підшивка зсередини, товстий планшир зверху, кутові книці й плита під мотор
{const o=(k,y1)=>{const L=[];for(let j=0;j<=28;j++){const p=pt(1,j/28,k);L.push([p[0],Math.min(p[1],y1)])}return[...L,...L.slice(1).reverse().map(([a,b])=>[-a,b])]},Y=top(1),w=W(1);
 P_(ext(o(1.004,Y+.004),.08,.006),[paint,.5,0],[0,0,A-.02]);P_(ext(o(.95,Y-.01),.03,.003),[(x,y,z)=>plank('#9a7447',14)(y,x,z),.2,0],[0,0,A-.085]);
 P_(rbox(w*2+.05,.055,.17,.02),[(x,y,z)=>plank('#b98d56',30)(z,y,x),.45,0],[0,Y+.018,A-.04]);
 for(const s of[-1,1]){P_(ext([[0,0],[.26,0],[0,.30]],.035,.004),[plank('#a9804c',40),.4,0],[s*(w-.03),Y-.012,A-.12],[-H,0,s>0?H:0]);for(const y of[.06,.30])P_(cyl(.022,.022,.10,12),STEEL,[s*w*.62,y,A+.0],[H,0,0])}
 P_(rbox(.34,.40,.05,.012),[plank('#8a5a30',50),.45,0],[0,Y-.15,A+.045]);P_(rbox(.30,.30,.04,.01),IRON,[0,Y-.13,A-.105]);for(const x of[-.11,.11])P_(rbox(.05,.09,.24,.012),IRON,[x,Y+.055,A-.02])}
for(const s of[-1,1]){const p=[];for(let i=0;i<=24;i++){const t=i/24,q=pt(t,1,.98);p.push([q[0]*s,top(t)+.012,q[2]])}P_(tubeP(p,.038,60,8),[plank('#b98d56',30),.45,0],[0,0,0],[0,0,0],[1,1,1]);
 for(let i=1;i<9;i++){const t=.14+i*.1,r=[];for(let j=2;j<=10;j++){const q=pt(t,j/10,.94);r.push([q[0]*s,q[1],q[2]])}P_(tubeP(r,.021,12,6),[plank('#7d5a34',30),.2,0])}
 for(const t of[.42,.66]){const q=pt(t,1,.99);P_(cyl(.013,.013,.12,8),STEEL,[q[0]*s,top(t)+.07,q[2]]);P_(tor(.034,.009,Math.PI,12),STEEL,[q[0]*s,top(t)+.15,q[2]],[0,0,Math.PI])}
 for(const t of[.36,.6,.84]){const q=pt(t,.8,1.0);P_(cyl(.075,.075,.34,14),['#f1eee4',.4,0],[(q[0]+.09)*s,.36,q[2]]);for(const y of[.18,.54])P_(sph(.075,14,8),['#2f6fa8',.4,0],[(q[0]+.09)*s,y,q[2]],[0,0,0],[1,.7,1])}}
P_(rbox(.085,.86,.1,.02),[plank('#b98d56',30),.4,0],[0,.74,-2.80],[-.59,0,0]);
const wy=(t,y)=>{const k=keel(t),q=(y-k)/(top(t)-k);return q<=0?0:W(t)*.93*Math.pow(Math.sin(Math.pow(q,1/1.45)*H),.72)};
// настил, лави, носовий ящик
{const n=13;for(let i=0;i<n;i++){const x=-0.9+i*.15,ax=Math.abs(x)+.075;let t0=.17;while(t0<.6&&wy(t0,.15)<ax)t0+=.012;let t1=1;while(t1>.6&&wy(t1,.15)<ax+.015)t1-=.01;const a=zz(t0),b=Math.min(A-.10,zz(t1));if(b-a>.4)P_(B(.146,.03,b-a),[plank(['#a57f50','#96734a','#b08a59'][i%3]),.18,0],[x,.17,(a+b)/2])}
 const fl=new T.Shape(),e=[];for(let i=5;i<=30;i++){const t=i/30,w=wy(t,.15)+.02;if(w>.03)e.push([w,-zz(t)])}fl.setFromPoints(L2([...e,...e.slice().reverse().map(([a,b])=>[-a,b])]));const f=new T.ShapeGeometry(fl);f.deleteAttribute('uv');P_(f,[plank('#6d5232'),.1,0],[0,.145,0],[-H,0,0])}
const bench=(z,d)=>{const t=(z+L)/(L+A),w=wy(t,.43)*2.02;for(let i=0;i<2;i++)P_(B(w,.035,d/2-.008),[(x,y,q)=>plank('#b08a5a')(q,y,x),.3,0],[0,.46,z-d/4+i*d/2]);P_(B(.06,.28,d*.8),[plank('#7d5a34'),.2,0],[0,.31,z])};bench(-1.05,.3);bench(2.3,.36);
{const dk=new T.Shape(),e=[];for(let i=1;i<=9;i++){const t=i*.032;e.push([W(t)*.94,-zz(t)])}dk.setFromPoints(L2([...e,...e.slice().reverse().map(([a,b])=>[-a,b])]));const f=new T.ExtrudeGeometry(dk,{depth:.03,bevelEnabled:false});f.deleteAttribute('uv');P_(f,[plank('#b98d56'),.3,0],[0,.80,0],[-H,0,0]);P_(rbox(.1,.16,.1,.02),IRON,[0,.90,-2.35]);P_(cyl(.02,.02,.26,10),IRON,[0,.94,-2.35],[0,0,H])}
// якір і бухта каната на носі, ящик, сітка, рятувальний круг, каністра
{const a=GEO.anchor.clone();a.computeBoundingBox();const c=a.boundingBox.getCenter(V());a.translate(-c.x,-c.y,-c.z);a.rotateX(H-.05);a.rotateY(.5);a.scale(1.15,1.15,1.15);a.translate(.02,.90,-1.92);S.push(a)}
const coil=(x,y,z,r,n)=>{const p=[];for(let i=0;i<=n*14;i++){const a=i/14*2*PI,k=Math.floor(i/14);p.push([x+Math.cos(a)*(r-.028*(k%4)),y+.027*Math.floor(k/4)+.006*Math.sin(a*2),z+Math.sin(a)*(r-.028*(k%4))])}P_(tubeP(p,.0145,n*20,6),[(a,b,c)=>lin('#c9b483').multiplyScalar(.7+.3*Math.abs(Math.sin((a+c)*70+b*40))),.1,0])};coil(-.42,.20,-1.55,.2,9);
{const c=PROP.crate(.52,.3,.36,{gap:1});c.rotateY(1.45);c.translate(.62,.185,-.42);S.push(c)}
{const r=tor(.27,.065,2*PI,34);P_(r,[(x,y,z)=>lin(Math.sin(Math.atan2(y-.44,z-1.55)*4)>.55?'#f6f3ea':'#e4512d'),.45,0],[-.93,.44,1.55],[0,H,.2])}
P_(rbox(.2,.34,.3,.03),['#b8322a',.5,0],[.68,.35,1.75]);P_(tubeP([[.68,.52,1.64],[.68,.57,1.68],[.68,.57,1.82],[.68,.52,1.86]],.014,14,8),['#b8322a',.5,0]);P_(cyl(.028,.028,.05,12),BLACK,[.68,.54,1.62]);
// драбинка для пірнальника за кормою праворуч
for(const x of[.42,.78])P_(tubeP([[x,.52,A-.12],[x,.72,A-.02],[x,.66,A+.13],[x,.1,A+.16],[x,-.95,A+.16]],.018,30,8),STEEL);for(let i=0;i<5;i++)P_(cyl(.016,.016,.36,8),STEEL,[.6,.32-i*.29,A+.16],[0,0,H]);
// стійка стернового: тумба, приладова дошка, ручка газу
P_(rbox(.62,.62,.30,.025,3),[(x,y,z)=>lin('#e9e4d4').multiplyScalar(.86+.18*noise(x*5,y*7+z*4)),.45,0],[0,.48,.42]);P_(rbox(.68,.05,.38,.018,3),[plank('#8a5a30',60),.55,0],[0,.80,.42],[.12,0,0]);
P_(rbox(.5,.2,.012,.006),[plank('#8a5a30',60),.5,0],[0,.60,.578]);for(const x of[-.15,.15]){P_(cyl(.052,.052,.02,24),BRASS,[x,.835,.40],[.12,0,0]);P_(cyl(.044,.044,.024,24),['#f3ecd8',.8,0],[x,.835,.40],[.12,0,0]);P_(B(.006,.004,.04),['#c9281f',.4,0],[x,.849,.39],[.12,x*9,0])}
P_(rbox(.07,.1,.12,.02),BLACK,[.40,.80,.46]);P_(cyl(.012,.012,.2,8),STEEL,[.40,.91,.43],[-.35,0,0]);P_(sph(.026,12,8),['#c9281f',.8,0],[.40,1.0,.395]);
// лобове скло у латунній рамі
P_(tubeP([[-.36,.81,.28],[-.35,1.05,.20],[-.28,1.12,.18],[.28,1.12,.18],[.35,1.05,.20],[.36,.81,.28]],.009,40,8),STEEL);
hull.add(new T.Mesh(merge(S),IM2));
// кермо
const wheel=new T.Group();{const w=[],m=[plank('#7a4a26',60),.6,0];w.push(Q(tor(.19,.016,2*PI,40),m),Q(cyl(.04,.045,.05,18),BRASS,[0,0,0],[H,0,0]));for(let i=0;i<6;i++){const a=i*PI/3;w.push(Q(cyl(.010,.013,.27,8),m,[Math.sin(a)*.135,Math.cos(a)*.135,0],[0,0,-a]))}w.push(Q(cyl(.014,.014,.16,10),BRASS,[0,0,-.08],[H,0,0]));wheel.add(new T.Mesh(merge(w),IM));wheel.position.set(0,.76,.70);wheel.rotation.x=-.42;hull.add(wheel)}
// мотори: старенький, 35, 90 кінських сил
const mot=new T.Group();mot.position.set(0,.62,A+.12);hull.add(mot);const MG=[['#5f7466','#c9c3ac',.8],['#e9edf0','#2f6fa8',1],['#1b2126','#ff5b2e',1.3]].map(([a,b,k],i)=>{const m=[Q(loft([[[0,-.02,0],[.13,0,0],[0,0,.17],.7],[[0,.10,.0],[.16,0,0],[0,0,.21],.7],[[0,.26,.01],[.155,0,0],[0,0,.21],.7],[[0,.34,.0],[.12,0,0],[0,0,.17],.8],[[0,.36,0],[.02,0,0],[0,0,.03]]],30),[a,.8,0]),Q(loft([[[0,.12,0],[.1645,0,0],[0,0,.2145],.7],[[0,.17,.003],[.1645,0,0],[0,0,.2145],.7]],30),[b,.8,0]),Q(rbox(.09,.62,.15,.03),[a,.6,0],[0,-.32,.03]),Q(rbox(.2,.02,.3,.008),[a,.6,0],[0,-.55,.06]),Q(loft([[[0,-.7,-.12],[.01,0,0],[0,.01,0]],[[0,-.7,-.03],[.05,0,0],[0,.05,0]],[[0,-.7,.12],[.045,0,0],[0,.045,0]],[[0,-.7,.2],[.02,0,0],[0,.02,0]]],14),[a,.6,0]),Q(rbox(.18,.24,.06,.012),IRON,[0,-.08,-.15])];const s=PROP.screw(.9);s.scale(.16,.16,.16);s.translate(0,-.7,.2);m.push(s);const M=new T.Mesh(merge(m),IM);M.scale.setScalar(k);mot.add(M);return M});
// ехолот на тумбі: екран показує те саме, що й панель
const ec=document.createElement('canvas');ec.width=256;ec.height=128;const et=new T.CanvasTexture(ec);et.colorSpace=T.SRGBColorSpace;
const son=new T.Group();{son.add(new T.Mesh(merge([Q(rbox(.34,.2,.05,.014),BLACK,[0,0,0]),Q(rbox(.05,.1,.05,.01),BLACK,[0,-.13,-.02]),...[0,1,2].map(i=>Q(cyl(.011,.011,.01,12),['#aab4b6',.6,0],[.152,.05-i*.045,.027],[H,0,0]))]),IM));const e=new T.Mesh(new T.PlaneGeometry(.27,.155),new T.ShaderMaterial({uniforms:{t:{value:et}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,0.);\n#include <colorspace_fragment>\n}'}));e.position.set(-.012,0,.027);son.add(e);son.position.set(-.16,.99,.36);son.rotation.x=-.22;hull.add(son)}
// лебідка: кран-балка з барабаном на правому борту
const win=new T.Group();{const y=['#e0a52e',.5,.2],m=[Q(cyl(.045,.055,1.2,14),y,[0,.75,0]),Q(tubeP([[0,1.3,0],[.03,1.48,0],[.25,1.6,0],[.75,1.62,0]],.04,24,10),y),Q(tubeP([[0,1.02,0],[.3,1.36,0],[.44,1.56,0]],.022,10,8),y),Q(cyl(.13,.13,.24,20),IRON,[0,.86,.16],[H,0,0]),Q(cyl(.17,.17,.02,22),y,[0,.86,.04],[H,0,0]),Q(cyl(.17,.17,.02,22),y,[0,.86,.28],[H,0,0]),Q(tor(.06,.018,2*PI,18),STEEL,[.75,1.55,0]),Q(cyl(.007,.007,.5,6),STEEL,[.75,1.27,0]),Q(tor(.05,.014,4.6,16),STEEL,[.75,.97,0],[0,0,-1.2]),Q(rbox(.24,.04,.24,.01),IRON,[0,.18,0])];for(let i=0;i<7;i++)m.push(Q(tor(.135,.011,2*PI,22),STEEL,[0,.86,.08+i*.026]));win.add(new T.Mesh(merge(m),IM));win.position.set(.86,0,-.72);hull.add(win)}

// ---------- піна й бризки ----------
const N=90,fg=new T.BufferGeometry(),fp=new Float32Array(N*18),fa=new Float32Array(N*6),fu=new Float32Array(N*12),F=[...Array(N)].map(()=>({t:9,x:0,z:0,s:1,l:1,vx:0,vz:0}));let fi=0,ft=0;for(let i=0;i<N;i++)[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach((q,j)=>{fu[i*12+j*2]=q[0];fu[i*12+j*2+1]=q[1]});
fg.setAttribute('position',new T.BufferAttribute(fp,3));fg.setAttribute('a',new T.BufferAttribute(fa,1));fg.setAttribute('q',new T.BufferAttribute(fu,2));
const KEEP={transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor};
const foam=new T.Mesh(fg,new T.ShaderMaterial({...KEEP,uniforms:U,vertexShader:'attribute float a;attribute vec2 q;varying float k;varying vec2 v,w;void main(){k=a;v=q;w=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D uNoi;uniform float uLit;varying float k;varying vec2 v,w;void main(){float n=texture2D(uNoi,w*.35).r*.6+texture2D(uNoi,w*1.3).r*.4;float r=1.-length(v);gl_FragColor=vec4(vec3(.86,.94,.97)*(.12+.88*uLit),smoothstep(.0,.5,r)*smoothstep(.62-k*.45,.95-k*.35,n+r*.25)*k*.5);\n#include <colorspace_fragment>\n}'}));foam.frustumCulled=false;foam.renderOrder=2;scene.add(foam);foam.visible=false;
const puff=(x,z,s,l,vx=0,vz=0)=>{const f=F[fi++%N];f.t=0;f.x=x;f.z=z;f.s=s;f.l=l;f.vx=vx;f.vz=vz};
function foamTick(dt){for(let i=0;i<N;i++){const f=F[i];f.t+=dt;const k=f.t/f.l,o=i*18,s=f.s*(1+k*1.9);f.x+=f.vx*dt;f.z+=f.vz*dt;for(let j=0;j<6;j++){fp[o+j*3]=f.x+fu[i*12+j*2]*s;fp[o+j*3+1]=.025;fp[o+j*3+2]=f.z+fu[i*12+j*2+1]*s;fa[i*6+j]=k<1?(1-k)*Math.min(1,f.t*6):0}}fg.attributes.position.needsUpdate=fg.attributes.a.needsUpdate=true}
// ---------- сяйна позначка ----------
const mk=new T.Group();mk.visible=false;scene.add(mk);{const add_={transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,uniforms:U},vs='varying vec2 v;varying vec3 n,e;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}';
 const c=new T.CylinderGeometry(1.5,1.5,22,32,1,true);c.translate(0,11,0);mk.add(new T.Mesh(c,new T.ShaderMaterial({...add_,...KEEP,vertexShader:vs,fragmentShader:'uniform float uT;varying vec2 v;varying vec3 n,e;void main(){float f=abs(dot(normalize(n),normalize(e))),h=1.-v.y;gl_FragColor=vec4(mix(vec3(1.,.62,.12),vec3(1.,.86,.45),h*f),clamp(pow(h,1.6)*.8*(.45+.55*f)+.25*smoothstep(.9,1.,sin(h*30.+uT*3.))*h,0.,1.));}'})));
 const r=new T.RingGeometry(.1,4.6,48,1);r.rotateX(-H);r.translate(0,.05,0);mk.add(new T.Mesh(r,new T.ShaderMaterial({...add_,vertexShader:'varying vec3 o;void main(){o=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uT;varying vec3 o;void main(){float r=length(o.xz)/4.6,w=fract(r-uT*.35);gl_FragColor=vec4(vec3(1.,.72,.22)*(smoothstep(.75,1.,w)*.9+.22)*(1.-r),0.);}'})));
 mk.children[0].renderOrder=mk.children[1].renderOrder=5;const b=new T.Mesh(merge([Q(lathe(fine([[0,-.4],[.35,-.3],[.42,0],[.36,.14],[.12,.3],[.07,.9],[0,.92]],.05),28),[(x,y,z)=>lin(y>.05&&y<.16?'#f6f3ea':'#ff7a1c'),.6,0]),Q(sph(.09,14,10),['#ffe28a',1,0],[0,.98,0])]),IM);mk.add(b);mk.b=b}
// ---------- якірний канат ----------
const rope=new T.Mesh(new T.CylinderGeometry(.018,.018,1,6).translate(0,.5,0),mat({vertexColors:false,color:'#c9b483',clean:1})),anc=new T.Mesh(GEO.anchor,IM);anc.scale.setScalar(1.5);rope.visible=anc.visible=false;scene.add(rope,anc);
const st={x:0,z:0,yaw:0,v:0,w:0,lv:0,anch:false,on:false},_d=V();
const hits=(x,z)=>{if(ground(x,z)>-.75)return true;return solid.some(s=>{if(!(s.y1>-.6)||s.y0>.8)return false;if(s.hx){const a=x-s.x,b=z-s.z;return Math.abs(a*s.c-b*s.s)<s.hx+.9&&Math.abs(a*s.s+b*s.c)<s.hz+.9}return Math.hypot(x-s.x,z-s.z)<s.r+.95})};
const VMAX=[7,9.2,12];
function pose(t,k){const y=(.035*Math.sin(t*1.15)+.02*Math.sin(t*1.9+1))*k,f=st.v/VMAX[2];g.position.set(st.x,y+f*.05,st.z);g.rotation.set(Math.sin(t*.95)*.013*k+f*.055,st.yaw,Math.sin(t*1.25+.6)*.018*k+st.w*.09*Math.min(1,st.v/5),'YXZ');g.updateMatrixWorld(true)}
return{g,hull,st,eye:V(0,1.66,1.42),mk,foam,ec,et,hits,VMAX,
 fit(gear){win.visible=gear.winch>0;son.visible=gear.sonar>0;MG.forEach((m,i)=>m.visible=i==gear.motor);st.lv=gear.motor},
 put(x,z,yaw){Object.assign(st,{x,z,yaw,v:0,w:0});F.forEach(f=>f.t=9);g.visible=true;pose(0,1);foamTick(0)},
 show(o){g.visible=o;foam.visible=o;if(!o){mk.visible=rope.visible=anc.visible=false;st.anch=false}},
 anchor(o){st.anch=o;rope.visible=anc.visible=o;if(!o)return;st.v=st.w=0;const c=Math.cos(st.yaw),s=Math.sin(st.yaw),X=st.x-s*8,Z=st.z-c*8,y=ground(X,Z);anc.position.set(X,y,Z);settle(anc,'anchor',X,Z,st.yaw);anc.scale.setScalar(1.5);rope.a=V(X,y+.3,Z)},
 // кермування: газ, поворот; повертає true, якщо човен у щось уперся
 tick(dt,t,gas,turn,k,lim){let hit=false;if(st.anch)gas=turn=0;const mx=VMAX[st.lv]*(gas<0?.35:1);st.v=lerp(st.v,gas*mx,1-Math.exp(-dt*(gas?.9:.7)));st.w=lerp(st.w,turn*(.35+.55*Math.min(1,Math.abs(st.v)/4))*(st.v<-.2?-1:1),1-Math.exp(-dt*3));st.yaw-=st.w*dt;
  const nx=st.x-Math.sin(st.yaw)*st.v*dt,nz=st.z-Math.cos(st.yaw)*st.v*dt,bow=Math.sign(st.v||1)*2.6,ax=nx-Math.sin(st.yaw)*bow,az=nz-Math.cos(st.yaw)*bow;if(Math.abs(nx)>lim||Math.abs(nz)>lim+(lim>90?20:0)||hits(ax,az)||hits(nx,nz)){const out=Math.abs(nx)>lim||Math.abs(nz)>lim;st.v*=-.25;hit=out?'край':true}else{st.x=nx;st.z=nz}
  wheel.rotation.z=lerp(wheel.rotation.z,-turn*1.5,1-Math.exp(-dt*5));mot.rotation.y=lerp(mot.rotation.y,turn*.4,1-Math.exp(-dt*5));pose(t,k);
  ft-=dt*Math.abs(st.v);if(ft<0&&Math.abs(st.v)>.6){ft=.42;const c=Math.cos(st.yaw),s=Math.sin(st.yaw),at=(X,Z)=>[st.x+X*c+Z*s,st.z-X*s+Z*c],q=Math.min(1,st.v/6);puff(...at((Math.random()-.5)*.5,A+.5),.32+q*.2,2.2);for(const e of[-1,1])puff(...at(e*(.75+Math.random()*.15),-1.3),.14+q*.12,1.1,e*c*1.1*q,-e*s*1.1*q)}
  foamTick(dt);if(rope.visible){_d.set(0,.95,-L-.05).applyMatrix4(g.matrixWorld);rope.position.copy(rope.a);const n=_d.distanceTo(rope.a);rope.scale.set(1,n,1);_d.sub(rope.a).normalize();rope.quaternion.setFromUnitVectors(V(0,1,0),_d)}
  if(mk.visible){mk.b.position.y=.06*Math.sin(t*1.7);mk.b.rotation.z=.08*Math.sin(t*1.3)}return hit},
 // пірнальник не пропливає крізь корпус
 push(p){if(p.y<-.72)return;const c=Math.cos(st.yaw),s=Math.sin(st.yaw),x=p.x-st.x,z=p.z-st.z,X=x*c-z*s,Z=x*s+z*c,q=Math.hypot(X/1.42,Z/3.35);if(q>=1||p.y<-.72+q*.35)return;const k=1/Math.max(q,.05),nx=X*k,nz=Z*k;p.x=st.x+nx*c+nz*s;p.z=st.z-nx*s+nz*c},
 side(){const c=Math.cos(st.yaw),s=Math.sin(st.yaw);return[st.x+.6*c+4.1*s,st.z-.6*s+4.1*c]}}})();
