// Кораблі для фіналу: «Атлант» двома половинами й цілим, плавучий кран, понтони, латки, натовп, бризки й салют. Правила в raise.js.
// Осі корабля: X уздовж (ніс праворуч), Y від кіля, Z упоперек.
function groundAtl(x,z){const n=noise(x*.07+17,z*.07)*.55+noise(x*.36,z*.36+9)*.14;let y=-43.4+n;y+=6.5*sstep(52,84,Math.hypot(x,z+8))+1.6*sstep(.3,.75,noise(x*.04+6,z*.04+1));
 // дно підперло борти: намулений вал навколо половин
 return Math.max(-44.4,Math.min(-8,y))}
const RA3=(()=>{
const AH=17,CUT=-22,CL=mat({clean:1,side:T.DoubleSide}),DS=mat({side:T.DoubleSide});
const bow=y=>30+2.6*Math.pow(clamp(y/AH,0,1.1),1.6),stn=y=>-64-6.5*Math.pow(clamp((y-3)/(AH-3),0,1.1),1.3);
// півширина борту
const half=(X,Y)=>{const v=clamp(Y/AH,0,1);if(X>-40){const e=bow(Y),t=clamp((X+8)/(e+8),0,1);return 8.6*Math.pow(1-Math.pow(t,1.9+1.5*v),.86)*(1-.34*Math.pow(1-v,3)*(1+t))}
 const e=stn(Y),t=clamp((-40-X)/(-40-e),0,1);return 8.6*Math.pow(1-Math.pow(t,1.6+2.6*v),.8)*(1-.34*Math.pow(1-v,3)*(1+t)-.22*(1-v)*t)};
const cut=(Y,s)=>CUT+1.7*noise(Y*.7+s*4,3)+.9*noise(Y*2.3,s*7);
const geo=(P,I)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g};
// чи належить X цій половині: b ніс, s корма, f цілий корабель
const inP=(p,x)=>p=='f'||(p=='b'?x>CUT+1.6:x<CUT-1.6);
const LET={'А':[[0,0,.5,1],[1,0,.5,1],[.2,.36,.8,.36]],'Т':[[0,1,1,1],[.5,0,.5,1]],'Л':[[0,0,.42,1],[1,0,1,1],[.42,1,1,1]],'Н':[[0,0,0,1],[1,0,1,1],[0,.5,1,.5]]};
// назва на обох бортах, читається зліва направо з будь-якого боку
function name(L,x0,y0,k,old){const W=1.35*k,h=1.9*k,st=2.05*k,tx='АТЛАНТ';for(const s of[1,-1])[...tx].forEach((ch,q)=>{const o=s>0?x0+q*st:x0+5*st+W-q*st;for(const[a,b,c,d]of LET[ch]){const n=7,P=[],I=[],dx=(c-a)*W,dy=(d-b)*h,l=Math.hypot(dx,dy),px=-dy/l*.15*k,py=dx/l*.15*k,e=.13*k/l;
  for(let i=0;i<=n;i++){const t=lerp(-e,1+e,i/n);for(const j of[-1,1]){const u=a*W+dx*t+px*j,X=o+s*u,Y=y0+b*h+dy*t+py*j;P.push(X,Y,s*(half(X,Y)+.075))}if(i){const m=i*2;I.push(m-2,m,m-1,m-1,m,m+1)}}
  L.push(part(geo(P,I),old?(x,y,z)=>lin('#e9e2c8').multiplyScalar(noise(x*3.1,y*3.4)>.34?.55:.95):'#f6e3ae'))}})}
const OLDP=(x,y,z)=>{const n=noise(x*.33,y*.7+z*.2)+.5*noise(x*1.7,y*2.3),run=noise(x*2.6,y*.16)*.7+noise(x*5.2,y*.3)*.3;let c=y<5.4?lin('#7c3a30'):y>AH-1.5?lin('#c9c4b2'):lin('#26303a');if(Math.abs(y-5.5)<.16)c=lin('#c9c4b2');
 if(run>.24)c.lerp(lin('#8a4a26'),clamp((run-.24)*2.4,0,.8));if(n>.52)c.lerp(lin('#5f7a5c'),clamp((n-.52)*2.2,0,.7));
 const s=Math.min(Math.abs(((x+200)%4.2)-2.1),Math.abs(((y+.6)%2.3)-1.15)*1.6);return c.multiplyScalar((s<.05?.62:1)*(.78+.3*noise(x*4,y*4+z)))},
 NEWP=(x,y,z)=>{let c=y<5.4?lin('#8e2f27'):y>AH-1.5?lin('#f3efe2'):lin('#18222e');if(Math.abs(y-5.5)<.16)c=lin('#f3efe2');if(Math.abs(y-(AH-1.75))<.13)c=lin('#d9a83c');const s=Math.min(Math.abs(((x+200)%4.2)-2.1),Math.abs(((y+.6)%2.3)-1.15)*1.6);return c.multiplyScalar((s<.05?.90:1)*(.96+.06*noise(x*2,y*2+z)))};
// p: 'b' | 's' | 'f', old: іржавий; повертає {g корпус, w вікна, що світяться}
function atlant(p,old){const L=[],W_=[],paint=old?OLDP:NEWP,NX={b:120,s:104,f:210}[p],NY=26;
 const ends=(Y,s)=>[p=='b'?cut(Y,s):stn(Y),p=='s'?cut(Y,s):bow(Y)],map=(u,Y,s)=>{const[a,b]=ends(Y,s);if(p=='b')return lerp(a,b,1-Math.pow(1-u,1.3));if(p=='s')return lerp(a,b,Math.pow(u,1.3));return u<.4?lerp(a,CUT,Math.pow(u/.4,1.3)):lerp(CUT,b,1-Math.pow(1-(u-.4)/.6,1.3))};
 for(const s of[1,-1]){const P=[],I=[];for(let i=0;i<=NX;i++)for(let j=0;j<=NY;j++){const Y=j/NY*AH,X=map(i/NX,Y,s);P.push(X,Y,s*(half(X,Y)+(old?.05*noise(X*.7,Y*.7):0)));if(i&&j){const q=i*(NY+1)+j,b=q-NY-1;s>0?I.push(b-1,q-1,b,q-1,q,b):I.push(b-1,b,q-1,q-1,b,q)}}L.push(part(geo(P,I),paint));
  // темна внутрішня шкура, щоб крізь розлам було видно нутро
  if(old&&p!='f')L.push(part(geo(P.map((v,k)=>k%3==2?v*.965:v),I),(x,y,z)=>lin('#2c2420').multiplyScalar(.6+.5*noise(x*.8,y+z))))}
 // палуба, фальшборт, поручні
 const slab=(Y,k,c,a0,b0)=>{const P=[],I=[],n=60;for(let i=0;i<=n;i++){const X=lerp(a0,b0,i/n),w=half(X,Y)*k;for(let j=0;j<=6;j++){P.push(X,Y+.1*(1-Math.abs(j/3-1)),(j/3-1)*w);if(i&&j){const q=i*7+j,b=q-7;I.push(b-1,b,q-1,q-1,b,q)}}}L.push(part(geo(P,I),c))};
 const A0=p=='b'?CUT:stn(AH)+.3,B0=p=='s'?CUT:bow(AH)-.2;
 slab(AH-1,1,(x,y,z)=>lin(old?'#7d7458':'#b98d5c').multiplyScalar((Math.abs((z+50)%.5-.25)<.04?.6:1)*(old?.75+.3*noise(x,z):.92+.12*noise(x*2,z))),A0,B0);
 if(old&&p!='f'){for(const Y of[3.2,6.6,10,13.2])slab(Y,.955,(x,y,z)=>lin('#4b3a2c').multiplyScalar(.6+.4*noise(x,z)),p=='b'?CUT+rr(-.8,1.4):CUT-24,p=='b'?CUT+24:CUT+rr(-1.4,.8));
  // шпангоути й труби в розламі
  const k=p=='b'?1:-1;for(let i=0;i<7;i++){const z=-6.6+i*2.2;L.push(part(new T.BoxGeometry(.24,AH-2.4,.18),'#3e3026',[CUT+k*(1.6+rr(0,1.4)),AH/2-.4,z],[0,0,rr(-.06,.06)]))}for(let i=0;i<9;i++){const y=rr(2,14),z=rr(-6,6);L.push(part(tubeP([[CUT+k*4,y,z],[CUT+k*.6,y-.1,z+.1],[CUT-k*rr(.6,2.2),y-rr(.5,1.8),z+rr(-.5,.5)]],rr(.06,.16),10,6),'#5a4030'))}}
 {const st=2.1,R=[[],[]],n=Math.round((B0-A0)/st);for(let i=0;i<=n;i++){const X=lerp(A0+.2,B0-.2,i/n);R[0].push([X,AH,half(X,AH)-.05]);R[1].push([X,AH,-half(X,AH)+.05])}
  for(const r of R){for(const h of[.45,.95])L.push(part(tubeP(r.map(([x,y,z])=>[x,y+h,z]),.045,n*2,4),old?'#8f8a78':'#f3efe2'));for(const[x,y,z]of r)L.push(part(cyl(.04,.05,.95,4),old?'#8f8a78':'#f3efe2',[x,y+.48,z]))}}
 // ілюмінатори двома рядами
 {const ring=new T.TorusGeometry(.27,.065,5,12),eye=new T.CircleGeometry(.25,12);for(const s of[1,-1])for(const Y of[8.3,11.3])for(let X=-60;X<18;X+=2.1){if(!inP(p,X)||Y>11&&X>8.6&&X<21.6)continue;const z=half(X,Y),yw=Math.atan2(half(X-.3,Y)-half(X+.3,Y),.6),lit=!old||noise(X*3,Y+s)>.42;for(const[g,c,d]of[[ring,old?'#a08648':'#d9ae4c',.03],[eye,lit?old?'#caa24a':'#ffe2a0':'#0c1a22',.02]]){const q=g.clone();if(s<0)q.rotateY(PI);q.rotateY(s*yw);q.translate(X,Y,s*(z+d));(g==eye&&!old?W_:L).push(part(q,c))}}}
 if(p!='s')name(L,9.2,12.9,1,old);if(p!='b')name(L,-60.5,13.1,.62,old);
 // якір у клюзі з обох бортів, щогла
 if(p!='s'){for(const s of[1,-1]){const X=23.4,Y=10.4,z=half(X,Y);L.push(part(tor(.62,.16,2*PI,20),'#59564c',[X,Y,s*(z+.05)],[0,s*.75,0]),part(cyl(.16,.2,3,10),old?'#4a3a30':'#2b3036',[X,Y-1.5,s*(z+.35)]),part(tor(1.05,.2,PI,16),old?'#4a3a30':'#2b3036',[X,Y-2.1,s*(z+.42)],[PI,s*.75,0]))}
  L.push(part(cyl(.14,.24,15,10),old?'#6b5a3e':'#c99a55',[12,AH+6,0],[0,0,old?.12:0]),part(tubeP([[12.4,AH+12,0],[20,AH+5.4,0],[31,AH+.3,0]],.03,16,4),'#6b5a3e'));for(const x of[17,24])L.push(part(rbox(3.2,.7,2.6,.12),old?'#6f6250':'#e9e4d4',[x,AH-.7,0]))}
 // надбудова: яруси коротшають угору, у зламі їх обрізано
 for(const[X,w,h,d,y]of[[-22,46,3.2,11,0],[-24,38,2.6,9,3.2],[-10,9,2.6,10,3.2],[-8.4,5,2.3,8,5.8]]){let a=X-w/2,b=X+w/2;if(p=='b')a=Math.max(a,CUT+.4);if(p=='s')b=Math.min(b,CUT-.4);if(b-a<1)continue;const c=(a+b)/2,l=b-a;
  L.push(part(new T.BoxGeometry(l,h,d,Math.ceil(l/2),2,3),(x,q,z)=>old?lin(noise(x*.6,q+z)>.3?'#8f9a86':'#c3beac').multiplyScalar(.7+.3*noise(x*2,q*2+z)):lin(q>AH-1+y+h-.22?'#dcd6c4':'#f7f4ea').multiplyScalar(.96+.05*noise(x*2,q*2)),[c,AH-1+y+h/2,0]),part(new T.BoxGeometry(l+.7,.12,d+.9),old?'#7d7458':'#c79d68',[c,AH-1+y+h+.05,0]));
  for(const s of[1,-1])for(let x=a+1;x<b-.6;x+=1.9){const lit=!old;(lit?W_:L).push(part(new T.BoxGeometry(.9,.8,.08),old?noise(x,y)>.3?'#1b2d35':'#0c1a22':'#ffe2a0',[x,AH-1+y+h*.55,s*(d/2+.02)]))}}
 // міст: вікна вперед
 if(p!='s')for(let z=-3.2;z<3.4;z+=1.05)(old?L:W_).push(part(new T.BoxGeometry(.08,.8,.8),old?'#0c1a22':'#ffe2a0',[-5.87,AH+6.1,z]));
 for(const X of[-16,-31,-46])if(inP(p,X)){L.push(part(new T.CylinderGeometry(1.75,1.9,8.6,24,8,true),(x,y,z)=>(y>AH+10.2?lin(old?'#1c2024':'#1a1f26'):lin(old?'#a8662c':'#e08a35')).multiplyScalar(old?.65+.4*noise(x*.8,y*.8+z):.94+.08*noise(x,y)),[X,AH+7.4,0],[0,0,.10],[1.25,1,1]),part(new T.CircleGeometry(1.7,20),'#0b0d10',[X-.42,AH+11.5,0],[-H,0,0],[1.25,1,1]))}
 // шлюпки на кран-балках
 for(let x=-40;x<2;x+=6.4)if(inP(p,x)&&(!old||noise(x,2)>-.1))for(const s of[1,-1])L.push(part(loft([[[x-2.1,AH+3.5,s*5.3],[0,.05,0],[0,0,.05]],[[x-1.5,AH+3.3,s*5.3],[0,.5,0],[0,0,.62]],[[x,AH+3.25,s*5.3],[0,.58,0],[0,0,.75]],[[x+1.5,AH+3.3,s*5.3],[0,.5,0],[0,0,.62]],[[x+2.1,AH+3.5,s*5.3],[0,.05,0],[0,0,.05]]],14),old?'#b9b19a':'#fbf8ee'),part(cyl(.07,.07,1.6,5),old?'#7d6a4e':'#e9e4d4',[x-1.2,AH+2.8,s*4.9]),part(cyl(.07,.07,1.6,5),old?'#7d6a4e':'#e9e4d4',[x+1.2,AH+2.8,s*4.9]));
 // гвинти, вали й кермо
 if(p!='b'){for(const s of[1,-1]){const q=PROP.screw(2.1);q.deleteAttribute('aG');for(const k of Object.keys(q.attributes))if(!/^(position|normal|color)$/.test(k))q.deleteAttribute(k);q.rotateY(-H);q.translate(-60.6,2.9,s*3.1);L.push(q.index?q.toNonIndexed():q,part(cyl(.34,.42,9,12),old?'#5a4030':'#7a2a22',[-56.4,2.9,s*3.1],[0,0,H]))}L.push(part(new T.BoxGeometry(3.4,7.4,.42,3,6,1),old?'#5c3227':'#8e2f27',[-64.6,4.2,0]))}
 // святкові прапорці на цілому кораблі
 if(p=='f'){const F=['#e2574a','#ffd447','#2aa7b5','#f7f5ec','#e8486a'],line=(a,b,n,sg)=>{const pt=t=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)-sg*4*t*(1-t),0];L.push(part(tubeP([0,.25,.5,.75,1].map(pt),.03,20,4),'#4a4a44'));for(let i=1;i<n;i++){const[q,y]=pt(i/n);L.push(part(geo([-.42,0,0,.42,0,0,0,-.95,0],[0,1,2]),F[i%5],[q,y,0]))}};line([bow(AH)-.4,AH+.9],[12,AH+13.2],20,1);line([12,AH+13.2],[-16,AH+11.8],24,2);line([-16,AH+11.8],[-46,AH+11.8],26,1.6);line([-46,AH+11.8],[stn(AH)+1,AH+1],22,1.4)}
 const cl=L_=>merge(L_.map(q=>{for(const k of Object.keys(q.attributes))if(!/^(position|normal|color)$/.test(k))q.deleteAttribute(k);return q.index?q.toNonIndexed():q}));return{g:cl(L),w:W_.length?cl(W_):null}}
// ---------- понтони, латки, тріщини ----------
const YEL=(x,y,z)=>lin(Math.abs(Math.abs(x)-.62)<.09?'#22262a':'#f2b32c').multiplyScalar(.9+.1*noise(x*3,y*3+z*3));
let PG=null;
// понтон: довжина 2 і радіус .5 в одиницях, лежить уздовж X
function pontG(){if(PG)return PG;const B=[];for(const[x,r]of[[-1,.02],[-.97,.22],[-.9,.36],[-.78,.46],[-.62,.5],[-.2,.5],[.2,.5],[.62,.5],[.78,.46],[.9,.36],[.97,.22],[1,.02]])B.push([[x,0,0],[0,r,0],[0,0,r]]);const D=[];for(let i=1;i<B.length;i++)for(let j=0;j<3;j++)D.push([[lerp(B[i-1][0][0],B[i][0][0],j/3),0,0],[0,lerp(B[i-1][1][1],B[i][1][1],j/3),0],[0,0,lerp(B[i-1][2][2],B[i][2][2],j/3)]]);D.push(B[B.length-1]);
 const s=new T.Group();return PG=merge([part(loft(D,22),YEL),part(new T.TorusGeometry(.515,.03,6,24),'#22262a',[-.4,0,0],[0,H,0]),part(new T.TorusGeometry(.515,.03,6,24),'#22262a',[.4,0,0],[0,H,0]),part(cyl(.05,.06,.12,10),'#c9d0d1',[0,.53,0])])}
function pont(len,r){const m=new T.Mesh(pontG(),DS);m.scale.set(len/2,r*2,r*2);return m}
// латка: сталевий лист точно за обводом; f(u,v) дає точку борту, n напрям назовні
function plate(f,w,h,s=1,rv=1){const n=10,m=8,L=[part(grid(n,m,(i,j)=>f(i/n-.5,j/m-.5,.10)),(x,y,z)=>lin('#74818a').multiplyScalar(.80+.18*noise(x*2,y*2+z*2)))];
 const E=[];for(let i=0;i<=n;i++)E.push([i/n-.5,-.5]);for(let j=1;j<=m;j++)E.push([.5,j/m-.5]);for(let i=n-1;i>=0;i--)E.push([i/n-.5,.5]);for(let j=m-1;j>0;j--)E.push([-.5,j/m-.5]);L.push(part(tubeP(E.map(([a,b])=>f(a,b,.09)),.05*s,70,5,true),'#a3adb0'));
 if(rv)for(let k=0;k<E.length;k+=2){const q=f(E[k][0]*.86,E[k][1]*.84,.13);L.push(part(new T.SphereGeometry(.055*s,6,4),'#b9c2c4',q))}return new T.Mesh(merge(L),DS)}
// рвана тріщина: темна пляма з іржавим краєм
function gash(f,sd){const R=[],n=18;const g=grid(n,3,(i,j)=>{const a=i/n*2*PI,k=(.30+.16*noise(Math.cos(a)*2.4+sd,Math.sin(a)*2.4)+.05*noise(a*5,sd))*[0,.62,.86,1.12][j];return f(Math.cos(a)*k,Math.sin(a)*k,.05+.01*(3-j))});g.computeVertexNormals();const P=part(g,(x,y,z)=>lin('#0a0c0e'));{const C=P.attributes.color,q=lin('#6b3a20');for(let i=0,t=0;i<C.count;i++){}}
 const E=[];for(let i=0;i<n;i++){const a=i/n*2*PI,k=(.30+.16*noise(Math.cos(a)*2.4+sd,Math.sin(a)*2.4)+.05*noise(a*5,sd))*1.1;E.push(f(Math.cos(a)*k,Math.sin(a)*k,.07))}return new T.Mesh(merge([P,part(tubeP(E,.07,60,5,true),(x,y,z)=>lin('#7a4526').multiplyScalar(.7+.5*noise(x*5,y*5+z*5)))]),DS)}
// ---------- плавучий кран ----------
let CG=null;
function crane(){if(CG)return new T.Group().add(new T.Mesh(CG,CL));const L=[],P=(g,c,p,r,s)=>L.push(part(g,c,p,r,s)),wn=c=>(x,y,z)=>lin(noise(x*.8+z,y*1.6+z*.5)>.42?'#8a5a3a':c).multiplyScalar(.9+.12*noise(x*2,z*2+y*2));
 P(new T.BoxGeometry(24,1.5,11,16,2,8),wn('#c8452f'),[0,-.45,0]);P(new T.BoxGeometry(24.1,1.3,11.1,16,2,8),wn('#2b4a5e'),[0,.95,0]);P(new T.BoxGeometry(24.4,.22,11.4),'#20282d',[0,1.62,0]);P(new T.BoxGeometry(23.6,.1,10.6,24,1,1),wn('#7f8a86'),[0,1.76,0]);
 for(const s of[-1,1])for(let i=0;i<7;i++)P(new T.TorusGeometry(.52,.2,7,14),'#17191b',[-10.5+i*3.5,.75,s*5.72]);
 // рубка на кормі
 P(new T.BoxGeometry(5,2.7,6),wn('#eef0ea'),[-8.6,3.15,0]);P(new T.BoxGeometry(3.6,2.2,4.4),wn('#eef0ea'),[-8.9,5.6,0]);P(new T.BoxGeometry(5.5,.16,6.5),'#c8452f',[-8.6,4.55,0]);P(new T.BoxGeometry(4.1,.16,4.9),'#c8452f',[-8.9,6.75,0]);for(const z of[-1.4,0,1.4])P(new T.BoxGeometry(.06,.9,1.05),'#163445',[-7.08,5.8,z]);for(const s of[-1,1])for(const x of[-10.2,-8.6,-7])P(new T.BoxGeometry(.8,.8,.06),'#163445',[x,3.5,s*3.02]);P(cyl(.4,.45,2.2,14),'#20282d',[-10.6,7.4,1.2]);P(cyl(.05,.07,4,6),'#e9e6da',[-8.6,8.6,0]);
 // поворотна башта й решітчаста стріла
 P(cyl(1.7,2,1.5,22),wn('#f0ae24'),[2,2.5,0]);P(new T.BoxGeometry(4.2,2.4,3.2),wn('#f0ae24'),[1.2,4.4,0]);P(new T.BoxGeometry(1.5,1.5,1.3),'#cfe6ee',[3.4,4.8,1.3]);
 const a=[3,5,0],b=[15.5,25,0],d=V(b[0]-a[0],b[1]-a[1],0),l=d.length(),u=d.clone().divideScalar(l),v=V(-u.y,u.x,0),at=(t,p,q)=>{const k=1-.62*Math.abs(t-.35)/.65;return[a[0]+u.x*l*t+v.x*p*k,a[1]+u.y*l*t+v.y*p*k,q*k]},rod=(p,q,r=.075)=>P(new T.TubeGeometry(new T.LineCurve3(V(...p),V(...q)),1,r,5),'#f0ae24');
 for(const p of[-.8,.8])for(const q of[-.8,.8])for(let i=0;i<8;i++)rod(at(i/8,p,q),at((i+1)/8,p,q),.10);for(let i=0;i<16;i++){const t=i/16,w=(i+1)/16,e=i%2?1:-1;for(const q of[-.8,.8])rod(at(t,-.8*e,q),at(w,.8*e,q),.05);for(const p of[-.8,.8])rod(at(t,p,-.8*e),at(w,p,.8*e),.05)}
 rod([0,5.4,0],[-1,12,0],.16);for(const z of[-.5,.5]){rod([-1,12,z],[...b.slice(0,2),z*.4],.04);rod([-1,12,z],[-4.5,2,z*3],.06)}P(cyl(.5,.5,.5,16),'#20282d',[b[0],b[1],0],[H,0,0]);
 // лебідки й бухти на палубі, рятувальні круги
 for(const[x,z]of[[6,-3.4],[6,3.4]]){P(cyl(.75,.75,1.7,18),'#8a8f8d',[x,2.6,z],[H,0,0]);for(const e of[-1,1])P(cyl(1,1,.12,18),'#c8452f',[x,2.6,z+e*.9],[H,0,0])}for(let i=0;i<4;i++)P(new T.TorusGeometry(.6-.05*i,.09,6,20),'#c9b98a',[9.6,1.9+i*.14,2.8],[H,0,0]);for(const s of[-1,1])P(new T.TorusGeometry(.4,.11,7,18),'#ff5b2e',[-6.05,3.3,s*2]);
 for(const s of[-1,1]){for(let i=0;i<=11;i++)P(cyl(.035,.035,1,5),'#e9e6da',[-11.8+i*2.15,2.25,s*5.3]);for(const y of[2.3,2.75])P(new T.BoxGeometry(23.6,.05,.05),'#e9e6da',[0,y,s*5.3])}
 CG=merge(L);return new T.Group().add(new T.Mesh(CG,CL))}
const HOOK=[15.5,25,0];// вершина стріли
// канат від гака вниз
const rope=(a,b,r=.05,c='#3a3f42')=>{const m=new T.Mesh(part(new T.TubeGeometry(new T.LineCurve3(a,b),1,r,6),c),CL);m.ghost=true;return m};
const chain=(a,b)=>{const P=[];for(let i=0;i<=10;i++){const t=i/10;P.push(V(lerp(a.x,b.x,t),lerp(a.y,b.y,Math.pow(t,.62)),lerp(a.z,b.z,t)))}const m=new T.Mesh(part(new T.TubeGeometry(new T.CatmullRomCurve3(P),24,.07,5),'#54504a'),CL);m.ghost=true;return m};
// ---------- бризки, піна, салют ----------
const ADDM={transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,toneMapped:false},MIXM={transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor};
const tex=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
let TX=null;const TXS=()=>TX||(TX={dot:tex(64,x=>{const g=x.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}),
 foam:tex(256,(x,n)=>{const d=x.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const u=(i/n-.5)*2,v=(j/n-.5)*2,r=Math.hypot(u,v),q=noise(u*7+3,v*7)*.6+noise(u*19,v*19+4)*.4,a=clamp((q+.55-Math.abs(r-.62)*1.9)*1.5,0,1)*sstep(1,.86,r),k=(j*n+i)*4;d.data[k]=d.data[k+1]=d.data[k+2]=255;d.data[k+3]=a*235}x.putImageData(d,0,0)})});
// краплі, що стікають і летять: src() дає місце народження
function spray(N,size,col='#eef8fb',add){const g=new T.BufferGeometry(),P=new Float32Array(N*3).fill(-999),v=[...Array(N)].map(()=>({t:9,x:0,y:0,z:0})),m=new T.Points(g,new T.PointsMaterial({map:TXS().dot,size,color:col,sizeAttenuation:true,opacity:.8,...(add?ADDM:MIXM)}));g.setAttribute('position',new T.BufferAttribute(P,3));m.frustumCulled=false;m.renderOrder=6;let n=0;
 return{m,put(p,q,l=1.4){const o=v[n];o.t=0;o.l=l;o.x=q[0];o.y=q[1];o.z=q[2];P[n*3]=p.x;P[n*3+1]=p.y;P[n*3+2]=p.z;n=(n+1)%N},tick(dt,gr=9.8,fl=0){for(let i=0;i<N;i++){const o=v[i];if(o.t>=9)continue;o.t+=dt;o.y-=gr*dt;P[i*3]+=o.x*dt;P[i*3+1]+=o.y*dt;P[i*3+2]+=o.z*dt;if(o.t>o.l||P[i*3+1]<fl){o.t=9;P[i*3+1]=-999}}g.attributes.position.needsUpdate=true}}}
function foam(w,l){const m=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-H),new T.MeshBasicMaterial({map:TXS().foam,opacity:0,...MIXM}));m.scale.set(l,1,w);m.position.y=.09;m.renderOrder=4;return m}
const FW=['#ffd447','#ff6a4d','#7fe3ff','#ff9be0','#b8ff8a','#fff0c8'];
function works(root){const L=[];return{fire(x,y,z,R=9){const N=130,g=new T.BufferGeometry(),P=new Float32Array(N*3),D=[];for(let i=0;i<N;i++){const a=Math.random()*6.283,b=Math.acos(2*Math.random()-1),r=R*(.82+.2*Math.random());D.push([Math.sin(b)*Math.cos(a)*r,Math.cos(b)*r,Math.sin(b)*Math.sin(a)*r]);P.set([x,y,z],i*3)}g.setAttribute('position',new T.BufferAttribute(P,3));const m=new T.Points(g,new T.PointsMaterial({map:TXS().dot,size:1.5,color:FW[Math.random()*FW.length|0],opacity:1,...ADDM}));m.frustumCulled=false;m.renderOrder=8;root.add(m);L.push({m,P,D,o:[x,y,z],t:0})},
 tick(dt){for(let i=L.length;i--;){const q=L[i];q.t+=dt;const k=1-Math.exp(-q.t*2.6);q.D.forEach((d,j)=>{q.P[j*3]=q.o[0]+d[0]*k;q.P[j*3+1]=q.o[1]+d[1]*k-1.5*q.t*q.t;q.P[j*3+2]=q.o[2]+d[2]*k});q.m.geometry.attributes.position.needsUpdate=true;q.m.material.opacity=clamp(1.9-q.t*.9,0,1);if(q.t>2.3){root.remove(q.m);q.m.geometry.dispose();q.m.material.dispose();L.splice(i,1)}}},clear(){for(const q of L)root.remove(q.m);L.length=0}}}
// натовп: P [[x,z],…], усі дивляться на to; махають у різний час
let LT=null;const lamp=(s,o,c)=>{if(!LT){const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.16,'#ffffffcc');g.addColorStop(.4,'#ffffff44');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,0,64,64);LT=new T.CanvasTexture(k)}const m=new T.Sprite(new T.SpriteMaterial({map:LT,color:c,opacity:o,...ADDM}));m.renderOrder=7;m.scale.setScalar(s);return m};
// pf частка людей із порту: вони не махають, а вночі (lm) дехто тримає ліхтар
function crowd(root,P,to,h,pf=0,lm=0){const L=P.map(([x,z,y],i)=>{const o=pf>hash(i,5)?FOLK.PORT[(i*5+1)%FOLK.PORT.length]:FOLK.LOOKS[(i*7+3)%FOLK.LOOKS.length],p=FOLK.make(o);p.g.position.set(x,y==null?h(x,z):y,z);p.y0=p.g.position.y;p.sd=i*1.7;p.g.rotation.y=Math.atan2(to.x-x,to.z-z)+noise(i*3.1,1)*.35;p.pt=FOLK.PORT.includes(o);if(p.pt&&lm&&i%3==1){p.lm=lamp(1.1,1,'#ffd08a');p.lm.position.set(.02,-.66,.10);const q=lamp(2.8,.24,'#ff9a3c');q.position.copy(p.lm.position);p.A[1].add(p.lm,q)}root.add(p.g);return p});
 return{L,tick(t,joy){L.forEach((p,i)=>{if(p.pt){const w=Math.sin(t*1.3+p.sd);p.A[1].rotation.x=p.lm?lerp(-.2,-1.25+.05*w,joy):-.1;p.A[1].rotation.z=.10;p.A[0].rotation.x=i%5==2?lerp(-.1,-2.5-.05*w,joy):-.1;p.b.rotation.y=Math.sin(t*.5+p.sd)*.04;return}const k=clamp(joy*1.35-((i*37)%11)/11*.35,0,1),w=Math.sin(t*5.2+p.sd*2);p.A[1].rotation.x=lerp(0,-2.75+.18*w,k);p.A[1].rotation.z=.10+.35*w*k;p.A[0].rotation.x=i%3?lerp(-.1,-2.6-.2*w,k):-.1;p.g.position.y=p.y0+(i%2?Math.max(0,w)*.10*k:0);p.b.rotation.y=Math.sin(t*.6+p.sd)*.05})},clear(){for(const p of L)root.remove(p.g)}}}
// сяйво над місцем роботи: видно здалека крізь воду
let GT=null;function beacon(){if(!GT)GT=DGLOW.material.map;const m=new T.Sprite(new T.SpriteMaterial({map:GT,color:'#ffd98a',...ADDM}));m.renderOrder=7;return m}
// ---------- місце «Атланта» ----------
// половини на дні: c середина половини вздовж X, (x,z) де вона лежить, a поворот, y кіль
const LIE={b:{c:5,x:9,z:12,a:.42,y:-45.2,rx:.07,rz:-.015},s:{c:-45,x:-17,z:-41,a:-.35,y:-44.9,rx:-.05,rz:.012}};
const matOf=o=>new T.Matrix4().makeRotationFromEuler(new T.Euler(o.rx,o.a,o.rz,'YXZ')).setPosition(o.x,o.y,o.z).multiply(new T.Matrix4().makeTranslation(-o.c,0,0));
const inHull=(x,z,m=0)=>['b','s'].some(k=>{const o=LIE[k],c=Math.cos(o.a),s=Math.sin(o.a),X=(x-o.x)*c-(z-o.z)*s,Z=(x-o.x)*s+(z-o.z)*c;return Math.abs(X)<(k=='b'?28:25.5)+m&&Math.abs(Z)<9+m});
const G=new Map();const cached=(p,old)=>{const k=p+(old?1:0);if(!G.has(k))G.set(k,atlant(p,old));return G.get(k)};
function mesh(p,old){const o=cached(p,old),g=new T.Group();g.add(new T.Mesh(o.g,DS));if(o.w)g.add(new T.Mesh(o.w,new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,side:T.DoubleSide})));return g}
function buildAtl(){const l=LOC.atl=newLoc(groundAtl);scene.add(l.root);useLoc(l);seed=1912;const a=lin('#a8a796'),b=lin('#76806f'),c=lin('#5f6660');
 siteBed(l,230,150,(k,x,y,z)=>{const n=noise(x*.07+3,z*.07);k.copy(a).lerp(b,clamp(.3+n*.7,0,.9)).lerp(c,sstep(-41,-34,y)*.7);const q=noise(x*.2,z*.2+11);if(inHull(x,z,7))k.lerp(lin('#7a5a42'),clamp(.18+q*.5,0,.5))});
 l.half={};DARK.atl=[];for(const p of['b','s']){const o=LIE[p],M=matOf(o),g=mesh(p,1),L=[];g.matrixAutoUpdate=false;g.matrix.copy(M);l.root.add(g);for(let X=o.c-(p=='b'?24:22);X<=o.c+(p=='b'?24:21);X+=3.4){const r=half(X,11),q=V(X,8,0).applyMatrix4(M);if(r<1.5)continue;for(const s of r>5?[-1,1]:[0]){const w=V(X,8,s*(r-r*.52)).applyMatrix4(M),d={x:w.x,z:w.z,r:s?r*.52:r,y0:-99,y1:o.y+AH-.6};solid.push(d);L.push(d)}}
  const t={hx:p=='b'?9:9.6,hz:5.4,...(q=>({x:q.x,z:q.z}))(V(p=='b'?-14:-34,0,0).applyMatrix4(M)),c:Math.cos(o.a),s:Math.sin(o.a),y0:o.y+AH-1.5,y1:o.y+AH+4.6};solid.push(t);L.push(t);
  l.half[p]={g,M,s:L,on:true}}
 // уламки між половинами: казани, скрині, труба, ілюмінатори, посуд
 {const K=[PROP.crate(.9,.62,.66,{gap:2}),PROP.crate(.72,.72,.72),PROP.crate(1,.5,.62,{open:1}),PROP.keg(),PROP.drum('#8a4a2a',{rust:.3}),PROP.block()],D=[];for(let i=0,g=0;i<40&&g++<900;){const x=rr(-34,30),z=rr(-34,16),k=i%6;if(inHull(x,z,2)||solid.some(s=>s.r&&Math.hypot(x-s.x,z-s.z)<s.r+1))continue;const p=PROP.lay(K[k],x,z,{ry:rr(0,6),sink:rr(.08,.2),side:k>2&&k<5&&rnd()<.6});D.push(p);p.computeBoundingBox();solid.push({x,z,r:.55,y0:-99,y1:p.boundingBox.max.y});i++}add(merge(D),IM);
  const B=[],rst=(b)=>(x,y,z)=>lin(noise(x*.9+z,y*1.4)>.2?'#6b3a22':b).multiplyScalar(.75+.3*noise(x*3,z*3+y*3));for(const[x,z,ry]of[[-6,-13,.4],[1,-17,1.3],[-13,-12,2.2]]){const y=ground(x,z);B.push(part(cyl(2.1,2.1,3.8,26),rst('#4a4540'),[x,y+1.7,z],[H,ry,0,'YXZ']));for(const e of[-1,1]){const dx=Math.sin(ry)*1.93*e,dz=Math.cos(ry)*1.93*e;for(const u of[-.9,0,.9])B.push(part(cyl(.42,.42,.12,14),rst('#8a6a3a'),[x+dx+Math.cos(ry)*u,y+1.5+(u?0:.7),z+dz-Math.sin(ry)*u],[H,ry,0,'YXZ']))}solid.push({x,z,r:2.1,y0:-99,y1:y+3.7})}
  {const x=19,z=-13,y=ground(x,z);B.push(part(new T.CylinderGeometry(1.8,1.9,8,24,6,true),rst('#a8662c'),[x,y+1.5,z],[H,.9,0,'YXZ']));for(const k of[-2.6,0,2.6])solid.push({x:x+Math.sin(.9)*k,z:z+Math.cos(.9)*k,r:1.8,y0:-99,y1:y+3.2})}for(const g of B)for(const k of Object.keys(g.attributes))if(!/^(position|normal|color)$/.test(k))g.deleteAttribute(k);add(merge(B),DS)}
 const A=[];for(const q of[[-46,16,5,-30],[45,-26,5,-31],[-52,-50,6,-29],[38,38,4,-33]])A.push(stackRock(...q));A.push(rockArch(40,2,.9,9,6,1));add(merge(A),MROCK);
 const at_=siteAt(84),at=(o,p,q)=>at_(o,p,q)&&!inHull(o.position.x,o.position.z,1.5);seaFlora((o,p,q)=>at(o,26,45),(o,p,q)=>rnd()<.6&&at(o,26,45),.24);seaCarpet({near:k=>{const t=rnd()*6.283,R=Math.sqrt(rnd())*34*k;return[Math.cos(t)*R,-10+Math.sin(t)*R]},wide:()=>[rr(-66,66),rr(-66,66)],dmax:46,no:(x,z)=>inHull(x,z,.6),rock:44,grass:700,turf:1500,rub:3000,cl:50,kn:12,kp:[[-28,2],[30,-22]]});
 rocks(190,'#87877c',(o,big)=>{if(!at(o,20,46))return;const s=big?rr(.8,2.2):rr(.12,.55);o.scale.set(s,s*rr(.5,.9),s*rr(.7,1.2));if(s>.7)solid.push({x:o.position.x,z:o.position.z,r:s*.9,y0:-99,y1:o.position.y+s*.7});return tint(.55,1.05)});
 farView();const bw=V(-20,8,0).applyMatrix4(l.half.b.M);
 shoal('mack',50,.36,{x:-4,y:-26,z:-14,s:3,R:18,w:.06});shoal('tang',14,.42,{x:bw.x-6,y:-33,z:bw.z,s:2,R:6,w:.09});shoal('butter',12,.34,{x:20,y:-25,z:4,s:2,R:8,w:.1});shoal('perch',14,.55,{x:-14,y:-38,z:-18,s:2,R:8,w:.08});shoal('cat',3,2.1,{x:-2,y:-41.5,z:-16,s:3,R:9,w:.04});shoal('mack',34,.3,{x:-24,y:-22,z:-30,s:2.4,R:12,w:.07})}
BUILD.atl=buildAtl;Object.assign(LOOK,{atl:{hi:'#4cc4e6',lo:'#083a74',att:.215,murk:.235,clr:.08,moss:.25,deep:1,td:30}});
const pick=()=>{const t=Math.random()*6.283,r=Math.sqrt(Math.random())*(Math.random()<.7?36:62);return[-4+Math.cos(t)*r,-12+Math.sin(t)*r]};
return{pick,LIE,matOf,inHull,mesh,AH,CUT,bow,stn,half,atlant,pont,plate,gash,crane,HOOK,rope,chain,spray,foam,works,crowd,beacon,CL,DS}})();
