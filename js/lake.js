// Велике озеро: прозора холодна вода, затоплене село Вербове, млин, церква на глибині 24 м.
const CHURCH={x:-18,z:-34},MILL={x:37,z:-8},HUT={x:7,z:9},SWAN={x:11,z:43},BUOY={x:-12,z:30},LPIER={x:0,z:57};
function groundLake(x,z){const t=Math.hypot(x/88,z/78),n=noise(x*.13+40,z*.13)*.4+noise(x*.5,z*.5+9)*.14;
 if(t>=1){const o=(t-1)*80;return Math.min(1.9,o*.3)+Math.max(0,o-12)*.13+n*Math.min(1,o*.2)}
 const e=1-sstep(.4,1,t);return -12*e-12*Math.exp(-((x-CHURCH.x)**2+(z-CHURCH.z)**2)/430)+n*Math.min(1,e*2)-.05}
function buildLake(){
 LOC.lake=newLoc(groundLake);scene.add(LOC.lake.root);useLoc(LOC.lake);seed=4242;const wet=lin('#a59a78');
 // дно
 {const W=250,geo=new T.PlaneGeometry(W,W,170,170);geo.rotateX(-Math.PI/2);const P=geo.attributes.position,uv=geo.attributes.uv,col=new Float32Array(P.count*3),a=lin('#c3bf9c'),b=lin('#5a7a58'),g=lin('#66913f'),k=new T.Color();
  for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),y=ground(x,z);P.setY(i,y);uv.setXY(i,x/3.6,z/3.6);const n=noise(x*.08+3,z*.08);k.copy(a).lerp(b,clamp(.35+n*.8+(-y-10)*.03,0,1));
   const road=Math.abs((x-z*.35-9)+Math.sin(z*.09)*3);if(z<36&&z>-26&&road<2.4)k.lerp(lin('#b59a6a'),.75*(1-road/2.4));if(y>-.3)k.lerp(wet,sstep(-.3,.1,y));if(y>.25)k.lerp(g,sstep(.25,.8,y+n*.2));col.set([k.r,k.g,k.b],i*3)}
  geo.setAttribute('color',new T.BufferAttribute(col,3));geo.computeVertexNormals();add(geo,MBED);meshGround(LOC.lake,geo,170,170,-W/2,-W/2,W,W)}
 const A=[];let F=null; // F: поточна система координат будівлі
 const frame=(x,z,a,y=ground(x,z))=>{F={x,z,a,y,c:Math.cos(a),s:Math.sin(a)}};
 const pt=(X,Y,Z)=>[F.x+X*F.c+Z*F.s,F.y+Y,F.z-X*F.s+Z*F.c];
 const put_=(g,c,X,Y,Z,r=[0,0,0])=>{const p=part(g,c,[X,Y,Z],r);p.applyMatrix4(new T.Matrix4().makeRotationY(F.a));p.translate(F.x,F.y,F.z);A.push(p)};
 const wall=(c,X,Y,Z,sx,sy,sz,flat)=>{const g=new T.BoxGeometry(...(flat?[sx,sy,sz]:jit(sx,sy,sz)),Math.max(1,Math.round(sx/.5)),Math.max(1,Math.round(sy/.5)),Math.max(1,Math.round(sz/.5)));put_(g,c,X,Y,Z);const p=pt(X,Y,Z);solid.push({x:p[0],z:p[2],hx:sx/2,hz:sz/2,c:F.c,s:F.s,y0:p[1]-sy/2,y1:p[1]+sy/2})};
 const plaster=(b,k=0)=>(x,y,z)=>{const n=noise(x*.9+k,z*.9+y*.8),m=noise(x*2.3,y*2.3+z*2+k);return y<.7+n*.7?lin('#5f7350').lerp(lin(b),clamp(y*.5,0,.6)):m>.40?lin('#b39a7c'):lin(b).multiplyScalar(.82+n*.22)};
 const wood=(b='#6d5638')=>(x,y,z)=>lin(noise(x*2,z*2+y*3)>.15?'#5b6a45':b).multiplyScalar(.85+.2*Math.sin(x*9+z*7));
 // хата в справжніх розмірах: двері 1,05 на 2 м, віконця 0,75 на 0,9 м, стіни стикуються без накладання
 const HS=window.HS_=[];function house(x,z,a,w,d,h,col,trim,roof){HS.push([x,z,a,w/2+.5,d/2+1]);
  // на схилі хата стоїть на кам'яному цоколі врівень із дном біля дверей, на рівному лише глибше вкопана
  const y0=ground(x,z),cr=(i,k)=>ground(x+i*w/2*Math.cos(a)+k*d/2*Math.sin(a),z-i*w/2*Math.sin(a)+k*d/2*Math.cos(a)),lo=Math.min(cr(-1,-1),cr(1,-1),cr(-1,1),cr(1,1)),hi=Math.max(cr(-1,1),cr(1,1)),steep=y0-lo>.7;frame(x,z,a,steep?hi-.05:y0);
  const c=plaster(col,x),t=.32,DW=1.05,DH=2.02,ww=.76,wh=.92,wy=.98,B=steep?.05:.8;if(steep){const h=hi-lo+.5;wall((x,y,z)=>lin(noise(x*2.3,y*3+z*2.3)>.1?'#6f7d60':'#a39a84'),0,-h/2+.02,0,w+.24,h,d+.24)}
  const run=(len,ops,at)=>{const seg=(u0,u1,y0,y1)=>{if(u1-u0>.02&&y1-y0>.02)at((u0+u1)/2,(y0+y1)/2,u1-u0,y1-y0)};let u=-len/2;for(const o of ops){seg(u,o.c-o.w/2,-B,h);seg(o.c-o.w/2,o.c+o.w/2,-B,o.y);seg(o.c-o.w/2,o.c+o.w/2,o.y+o.h,h);u=o.c+o.w/2}seg(u,len/2,-B,h)};
  const W=u=>({c:u,w:ww,y:wy,h:wh}),fr=[W(-w*.31),{c:0,w:DW,y:-B,h:DH+B},W(w*.31)],bk=[W(0)],sd=[W(-d*.23),W(d*.23)],zf=d/2-t/2,xf=w/2-t/2;
  run(w,fr,(u,y,l,k)=>wall(c,u,y,zf,l,k,t,1));run(w,bk,(u,y,l,k)=>wall(c,u,y,-zf,l,k,t,1));for(const s of[-1,1])run(d-2*t,sd,(u,y,l,k)=>wall(c,s*xf,y,u,t,k,l,1));
  // рами, перехрестя, підвіконня, віконниці
  const win=(X,Z,f,sg)=>{const P=(u,v,q,su,sv,sq,cl,r=0)=>f?put_(box(sq,sv,su),cl,X+q*sg,wy+wh/2+v,Z+u,[0,r,0]):put_(box(su,sv,sq),cl,X+u,wy+wh/2+v,Z+q*sg,[0,r,0]),pale='#cfcbb8';
   for(const s of[-1,1]){P(s*(ww/2-.02),0,.10,.07,wh+.1,.2,pale);P(0,s*(wh/2-.01),.10,ww+.1,.07,.2,pale)}P(0,0,.08,.045,wh,.05,pale);P(0,.14,.08,ww,.045,.05,pale);P(0,-wh/2-.07,.2,ww+.26,.05,.22,trim);
   for(const s of[-1,1]){if(rnd()<.2)continue;const o=rr(.05,.5),e=f?-s*o*sg:s*o*sg;P(s*(ww/2+.23),0,.20+Math.sin(o)*.18,.36,wh+.04,.035,trim,-e);P(s*(ww/2+.23),0,.225+Math.sin(o)*.18,.26,wh*.34,.03,trim,-e)}};
  for(const s of[-1,1])for(const o of sd)win(s*xf,o.c,1,s);for(const o of[fr[0],fr[2]])win(o.c,zf,0,1);win(0,-zf,0,-1);
  // двері: одвірок, прочинене дощане полотно, поріг
  for(const s of[-1,1])put_(box(.09,DH+.08,t+.1),wood('#8a7a5a'),s*(DW/2+.02),DH/2,zf);put_(box(DW+.22,.1,t+.1),wood('#8a7a5a'),0,DH+.05,zf);put_(box(DW+.3,.16,.5),wood('#7a6a4a'),0,.0,d/2+.2);
  {const o=1.25,cx_=-DW/2,cz=d/2+.03;for(let i=0;i<5;i++){const r=.1+i*.19;put_(box(.18,DH-.08,.045),(q=>q)(trim),cx_+Math.cos(o)*r,DH/2+.02,cz+Math.sin(o)*r,[0,-o,0])}for(const y of[.45,1.55]){const r=.48;put_(box(.92,.11,.03),wood('#6b5b3c'),cx_+Math.cos(o)*r+Math.sin(o)*.04,y,cz+Math.sin(o)*r-Math.cos(o)*.04,[0,-o,0])}}
  // дах: крокви, сволок, дошки, причілки
  const H=w*.46,ov=.45,sl=Math.atan2(H,w/2),len=Math.hypot(w/2+ov,H*(1+ov*2/w)),mx=(w/2+ov)/2,my=h+H-H*(w/2+ov)/w+.04;
  for(let i=0;i<=8;i++)for(const s of[-1,1])put_(box(len,.13,.09),wood(),s*mx,my,-d/2+.1+i*(d-.2)/8,[0,0,-s*sl]);put_(box(.12,.16,d+.7),wood(),0,h+H+.02,0);for(let i=1;i<4;i++)put_(box(w-.1,.14,.14),wood(),0,h+.08,-d/2+i*d/4);
  if(roof<1)for(const s of[-1,1])for(let i=0;i<(d+.6)/.24;i++){if(rnd()<roof)continue;const k=rnd()<.25?rr(.5,.85):1,g=(1-k)*len/2;put_(box(len*k,.035,.225),wood(['#7c6a45','#6b5b3c','#857350'][i%3]),s*(mx-g*Math.cos(sl))+s*.1*Math.sin(sl),my+g*Math.sin(sl)+.1*Math.cos(sl),-d/2-.3+.12+i*.24,[0,rr(-.012,.012),-s*sl])}
  if(roof<1)for(const s of[-1,1])for(let u=-w/2+.1;u<w/2;u+=.19){if(rnd()<roof*.5)continue;const k=H*(1-Math.abs(u)/(w/2))-.03;if(k>.12)put_(box(.17,k,.035),wood(),u,h+k/2,s*(d/2-.12),[0,0,rr(-.01,.01)])}
  // піч із комином, стіл, лави
  const st=plaster('#e9e4d2',3),bx=-w/2+t+.72,bz=-d/2+t+.95;put_(box(1.35,.95,1.75),st,bx,.45,bz);put_(box(1.35,.5,1.0),st,bx,1.15,bz-.37);put_(box(.42,.34,.04),'#171411',bx,.72,bz+.875);put_(box(1.5,.07,1.9),plaster('#c9c2ab',3),bx,.95,bz);put_(box(.46,h+H*.75-1.4,.46),plaster('#b5694a',5),bx-.2,1.4+(h+H*.75-1.4)/2,bz-.5);put_(box(.58,.12,.58),plaster('#a55a3d',5),bx-.2,h+H*.75,bz-.5);
  const tx=w/2-t-1.05,tz=-d*.12;put_(box(.72,.045,1.15),wood('#8a7350'),tx,.75,tz);put_(box(.58,.09,1.0),wood('#7a6242'),tx,.685,tz);for(const i of[-.28,.28])for(const k of[-.48,.48])put_(box(.065,.73,.065),wood(),tx+i,.365,tz+k);for(const s of[-1,1]){put_(box(.26,.04,1.2),wood('#8a7350'),tx+s*.62,.45,tz,[0,0,s<0?0:.03]);for(const k of[-.48,.48])put_(box(.2,.43,.05),wood(),tx+s*.62,.215,tz+k)}}
 house(HUT.x,HUT.z,.35,5.8,7.6,2.5,'#f1ecdb','#2f8f5b',.35);house(-7,16,-.4,5.4,7,2.45,'#e3e6da','#2f62a8',.75);house(17,-4,1.1,5.5,7.5,2.45,'#f0e2c0','#a5452f',.2);house(-3,-6,-1.2,5.2,6.6,2.4,'#e9e9e2','#2f62a8',1);house(24,12,-.9,5.6,7.2,2.5,'#efe6d2','#8a6a2f',.5);house(4,-19,.8,5.3,6.8,2.45,'#e6ebe0','#2f8f5b',.6);
 // криниця
 {const x=HUT.x-5.6,z=HUT.z+4.5;frame(x,z,.3);for(let i=0;i<5;i++)for(let k=0;k<4;k++)put_(box(1.5,.2,.18),wood('#7a6242'),k%2?0:0,.1+i*.21,0,[0,0,0]),A.pop(),put_(box(k<2?1.5:.18,.2,k<2?.18:1.5),wood('#7a6242'),k<2?0:(k*2-5)*.66,.1+i*.21,k<2?(k*2-1)*.66:0);for(const s of[-1,1])put_(box(.14,2.4,.14),wood(),s*.72,1.2,0);put_(cyl(.09,.09,1.5,10),wood(),0,1.75,0,[0,0,1.57]);for(const s of[-1,1])put_(box(1.15,.06,1.5),wood('#7c6a45'),s*.45,2.6,0,[0,0,-s*.65]);solid.push({x,z,r:.85,y0:-99,y1:F.y+1.15})}
 // тини, стовпи, дорожній знак
// тин: стовпчики, дві поперечки й дошки; де дошка випала, поперечки не дають пропливти крізь отвір
 const fence=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),n=l/.26|0,a=-Math.atan2(z1-z0,x1-x0),m=Math.max(2,Math.round(l/1.9));let gap=false;for(let i=0;i<n;i++){if(!gap&&rnd()<.16){gap=true;continue}gap=false;const t=(i+.5)/n;frame(lerp(x0,x1,t),lerp(z0,z1,t),a);put_(box(.13,rr(.85,1.15),.03),wood('#7a6a4a'),0,.45,.035,[rr(-.03,.03),0,rr(-.07,.07)])}
  const P=[...Array(m+1)].map((_,i)=>{const t=i/m,x=lerp(x0,x1,t),z=lerp(z0,z1,t);return V(x,ground(x,z),z)});P.forEach(p=>{frame(p.x,p.z,a);put_(box(.11,1.5,.11),wood('#6b5a40'),0,.32,-.06,[0,0,rr(-.03,.03)])});
  for(let i=0;i<m;i++){const p=P[i],q=P[i+1],L=Math.hypot(q.x-p.x,q.z-p.z),r=Math.atan2(q.y-p.y,L);frame((p.x+q.x)/2,(p.z+q.z)/2,a);const o=(p.y+q.y)/2-ground((p.x+q.x)/2,(p.z+q.z)/2);for(const y of[.26,.74])put_(box(Math.hypot(L,q.y-p.y)+.06,.085,.04),wood('#75633f'),0,y+o,-.0,[0,0,r])}};
 fence(1,15,-1,6);fence(13,16,14,7);fence(-12,21,-13,12);fence(20,2,25,-3);fence(10,-12,0,-13);fence(28,18,31,10);
 const poles=[[22,33],[18.5,20],[13,3],[9,-9],[3,-26]];poles.forEach(([x,z],i)=>{frame(x,z,.35);const l=[.04,-.09,.03,.16,-.05][i];put_(cyl(.1,.14,7.4,9),wood('#6b5a40'),0,3.4,0,[0,0,l]);put_(box(1.5,.12,.12),wood(),-l*6.6,6.6,0,[0,0,l]);for(const s of[-.6,.6])put_(cyl(.05,.05,.16,8),'#dfe8e2',s-l*6.6,6.75,0);solid.push({x,z,r:.2,y0:-99,y1:F.y+7});
  if(i){const[px_,pz]=poles[i-1],py=ground(px_,pz);for(let k=0;k<10;k++){const p=t=>V(lerp(px_,x,t),lerp(py,F.y,t)+6.6-Math.sin(t*Math.PI)*(i==3?5.4:1.5),lerp(pz,z,t)),a=p(k/10),b=p((k+1)/10),m=a.clone().add(b).multiplyScalar(.5),d=b.clone().sub(a),g=part(cyl(.014,.014,d.length(),5),'#20282a');g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));g.translate(m.x,m.y,m.z);A.push(g)}}});
 frame(24,27,-.5);for(const s of[-.7,.7])put_(cyl(.05,.05,2.3,8),'#8b8f88',s,1,0,[.08,0,s*.06]);
 // віз
 frame(12,17,.9);put_(box(1.4,.1,2.6),wood(),0,.75,0,[.1,0,.08]);for(const s of[-1,1]){put_(box(.07,.5,2.6),wood(),s*.7,1.05,0,[.1,0,s*.25]);for(const k of[-.85,.85]){put_(tor(.48,.05,6.29,22),wood(),s*.92,.48,k,[0,1.57,0]);for(let i=0;i<4;i++)put_(box(.05,.92,.05),wood(),s*.92,.48,k,[i*.785,0,0])}}put_(cyl(.05,.05,2.4,8),wood(),0,.45,-2.3,[1.35,0,0]);solid.push({x:12,z:17,r:1.15,y0:-99,y1:F.y+1.2});
 // млин із колесом
 {frame(MILL.x,MILL.z,-.5);const st=(x,y,z)=>lin(noise(x*1.6,y*2+z*1.6)>.1?'#6f7d60':'#a39a84').multiplyScalar(.75+hash(Math.floor(x*1.7+y*.5),Math.floor(y*2.6)+Math.floor(z*1.7))*.4);wall(st,0,2.2,0,6,5.4,7);const H=2.8;for(const s of[-1,1])put_(box(4.4,.14,7.8),wood('#6b5b3c'),s*1.75,4.9+H/2,0,[0,0,-s*Math.atan2(H,3.6)]);for(const z of[-3.4,3.4]){const q=new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-3,0),new T.Vector2(3,0),new T.Vector2(0,2.45)]),{depth:.12,bevelEnabled:false});q.deleteAttribute('uv');put_(q,wood(),0,4.85,z-.06)};for(let k=0;k<3;k++)solid.push({x:F.x,z:F.z,hx:3-k,hz:3.8,c:F.c,s:F.s,y0:F.y+4.8+k*.9,y1:F.y+5.7+k*.9});
  put_(box(.1,2.2,1.2),wood('#4d6b7a'),-3.05,1.1,1.5);for(const z of[-1.6,1])put_(box(.1,.9,.9),'#122522',-3.03,3.3,z);
  for(const x of[3.6,4.7])put_(tor(2.3,.1,6.29,36),wood(),x,2,0,[0,1.57,0]);for(let i=0;i<14;i++){const a=i/14*6.283;put_(box(1.2,.05,.62),wood('#7c6a45'),4.15,2+Math.cos(a)*2.3,Math.sin(a)*2.3,[a+1.57,0,0]);if(i<7)for(const x of[3.6,4.7])put_(box(.1,4.5,.12),wood(),x,2,0,[a,0,0])}put_(cyl(.16,.16,2.6,12),wood(),4,2,0,[0,0,1.57]);const p=pt(4.15,0,0);solid.push({x:p[0],z:p[2],hx:.75,hz:2.1,c:F.c,s:F.s,y0:F.y-1,y1:F.y+4.2})}
 // церква
 {frame(CHURCH.x,CHURCH.z,.25);const c=plaster('#f2efe2',8),g=(x,y,z)=>lin(noise(x*2,z*2+y)>.2?'#3b6d5a':'#2f8f72'),W=4.4,t=.4,H=13.5;
  const dome=(X,Y,Z,r)=>{put_(cyl(r*.9,r*.9,r*1.1,18),c,X,Y+r*.5,Z);put_(new T.LatheGeometry([[r*1.02,0],[r*1.28,r*.55],[r*1.18,r*1.15],[r*.7,r*1.7],[r*.2,r*2.15],[r*.09,r*2.5],[0,r*2.5]].map(a=>new T.Vector2(...a)),24),g,X,Y+r*1.05,Z);put_(box(.09,r*1.1,.09),'#e6b94e',X,Y+r*4,Z);put_(box(r*.6,.09,.09),'#e6b94e',X,Y+r*4.1,Z);const p=pt(X,0,Z);solid.push({x:p[0],z:p[2],r:r*1.1,y0:F.y+Y,y1:F.y+Y+r*3})};
  // дзвіниця: двері внизу, арки вгорі, всередині можна плавати
  for(const[a,b]of[[0,1],[0,-1],[1,0],[-1,0]]){const f=(y,h,o,w)=>a?wall(c,a*W/2,y,o,t,h,w):wall(c,o,y,b*W/2,w,h,t),door=b>0;if(door){for(const s of[-1,1])f(1.2,3.4,s*1.5,1.4);f(6.1,6.4,0,W)}else f(4.2,10.2,0,W);for(const s of[-1,1])f(10.6,2.6,s*1.65,1.1);f(12.6,1.6,0,W);put_(a?box(t+.15,.25,W+.6):box(W+.6,.25,t+.15),'#e6dfc9',a*W/2,9.3,b*W/2)}
  put_(box(W+.7,.35,W+.7),'#e6dfc9',0,H,0);{const p=pt(0,0,0);solid.push({x:p[0],z:p[2],hx:W/2,hz:W/2,c:F.c,s:F.s,y0:F.y+H-.2,y1:F.y+H+.2})}dome(0,H,0,1.35);
  wall(c,0,2.8,-7.4,7.6,7.2,10);put_(box(8.2,.35,10.5),'#e6dfc9',0,6.4,-7.4);for(const s of[-1,1]){put_(box(4.6,.16,10.6),g,s*2.05,7.4,-7.4,[0,0,-s*.46]);for(const z of[-10,-7.4,-4.8]){put_(box(.1,2,.8),'#132a2c',s*3.82,3.4,z);put_(box(.12,.12,1.1),'#e6dfc9',s*3.86,4.5,z)}}dome(0,7.6,-7.4,1.7);
  for(let i=0;i<9;i++){const a=i*.9,r=rr(7,12);frame(CHURCH.x+Math.cos(a)*r,CHURCH.z+Math.sin(a)*r,rr(0,3));put_(rough(box(.8,.5,.6).toNonIndexed(),.1),c,0,.15,0,[rr(-.3,.3),0,rr(-.3,.3)])}}
 // катамаран-лебідь
 {frame(SWAN.x,SWAN.z,.8);const w=(x,y,z)=>lin(noise(x*2.5,z*2.5+y)>.24?'#93a27c':'#f4f3ea');for(const s of[-.55,.55])put_(new T.CapsuleGeometry(.27,2.1,6,16),w,s,.2,0,[1.57,0,.05]);put_(box(1.5,.12,1.9),w,0,.5,0);put_(box(1.2,.5,.12),'#3e86a8',0,.85,.6);put_(box(1.2,.1,.5),'#3e86a8',0,.65,.35);const N=14;for(let i=0;i<N;i++){const t=i/N;put_(sph(.17-.05*t,12,8),w,0,.6+t*1.35,-1-Math.sin(t*4.2)*.32,[0,0,0])}put_(sph(.19,14,10),w,0,2,-.86,[0,0,0]);put_(new T.ConeGeometry(.08,.3,10),'#ff7b2e',0,1.97,-1.12,[-1.65,0,0]);for(const s of[-1,1])put_(sph(.03),'#111',s*.13,2.06,-1);solid.push({x:SWAN.x,z:SWAN.z,r:1.05,y0:-99,y1:F.y+.8})}
 // буй на ланцюзі
 {const x=BUOY.x,z=BUOY.z,y=ground(x,z);frame(x,z,0,0);put_(sph(.45,18,12),'#ff5b2e',0,.1,0);put_(cyl(.08,.12,.7,10),'#f4f3ea',0,.75,0);put_(sph(.1),'#ffd447',0,1.15,0);put_(cyl(.018,.018,-y,6),'#59666a',0,y/2,0);put_(box(.7,.45,.7),wood('#8b8f88'),0,y+.2,0)}
 // причал
 frame(LPIER.x,LPIER.z,0,0);for(let i=0;i<46;i++)rr(-.01,.01);{const L=[],R=[],y0=0;deck(L,0,y0+.726,LPIER.z,46,2.24,0,0,.4);for(let i=0;i<7;i++)for(const s of[-1.02,1.02]){const z=LPIER.z+.2+i*2.8;pile(L,R,s,z,y0+[1.20,1.06,1.12,1.0,1.16][(i*2+(s>0))%5],.108,s>0?i==1:i==2);solid.push({x:Math.sign(s),z,r:.16,y0:-99,y1:1})}for(const s of[-.9,.9])timber(L,new T.BoxGeometry(.09,.15,18.2,1,1,6),lin2('#7a5d3b'),2,9.1,.075,[s,y0+.61,LPIER.z+9]);coil(R,-.62,y0+.755,LPIER.z+1.5);ringStand(L,R,.86,y0+.75,LPIER.z+4.4,.5);planks(L);add(merge(R))}
 for(const s of[-.25,.25])put_(box(.06,2.3,.06),'#c9ccc4',s,-.1,-.25);for(let i=0;i<5;i++)put_(cyl(.025,.025,.5,6),'#c9ccc4',0,-1.1+i*.42,-.25,[0,0,1.57]);
 add(merge(A));A.length=0;
 // рослини й каміння
 const at=(o,a,b,k=.98)=>{const q=rnd()*6.283,r=Math.sqrt(rnd())*k,x=Math.cos(q)*r*88,z=Math.sin(q)*r*78,y=ground(x,z);if(-y<a||-y>b)return false;for(const[X,Z,q,w,d]of HS){const c=Math.cos(q),s=Math.sin(q),i=x-X,j=z-Z;if(Math.abs(i*c-j*s)<w&&Math.abs(i*s+j*c)<d)return false}for(const s of solid)if(s.hx?Math.hypot(x-s.x,z-s.z)<Math.hypot(s.hx,s.hz)+.5:Math.hypot(x-s.x,z-s.z)<s.r+.5)return false;o.position.set(x,y,z);return true};
 rocks(270,'#a09c8e',(o,big)=>{if(!at(o,.3,30))return;const s=big?rr(.8,2.1):rr(.12,.55);o.scale.set(s,s*rr(.5,.9),s*rr(.7,1.2));if(s>.7){if(Math.hypot(o.position.x,o.position.z-LPIER.z)<7||noise(o.position.x*.1,7)>.3)return;solid.push({x:o.position.x,z:o.position.z,r:s*.9,y0:-99,y1:o.position.y+s*.7})}return tint(.65,1.15)});
 const pch=(o,k)=>noise(o.position.x*.1+k,o.position.z*.1)>.08||rnd()<.06;
 scatter(blades(9,3,.055,'#2a472c','#83a052',.35,7),mat({side:T.DoubleSide,sway:.045}),420,o=>{if(!at(o,3,14)||!pch(o,30))return;const s=rr(.6,1.4);o.scale.set(s,Math.min(s,(-o.position.y-.3)/3),s);return tint(.65,1.1)});
 scatter(blades(14,.5,.022,'#365a40','#84a870',.28,3),mat({side:T.DoubleSide,sway:.22}),760,o=>{if(!at(o,.8,26)||!pch(o,60))return;o.scale.setScalar(rr(.6,1.8));return tint(.7,1.15)});
 FLORA.arch(2,35,.2,6.5,3,.36);FLORA.arch(-23,6,1,7,3.4,.42);FLORA.arch(31,24,-.6,6,2.8,.34);FLORA.arch(-34,-12,.4,8,4,.48);FLORA.arch(9,-33,-1.1,7.5,3.6,.45);FLORA.arch(15,50,.9,5,2,.27);FLORA.strandsOut();
 FLORA.grow(at,1.45,[['#1f5244','#4f9a5a','#d8d46a'],['#5a2440','#b8436a','#f5a06a'],['#1d4f46','#3f9a68','#a8e07a'],['#2f5a3a','#7fb84a','#f4e27a']]);freshCarpet((o,a,b)=>at(o,a,b),['#2f4a30','#8fae5c'],4200,1500);
 // затоплені дерева
 {const L=[part(rough(new T.CylinderGeometry(.09,.26,6,9,10),.08),(x,y)=>lin(noise(x*4,y*2)>.1?'#5c6b50':'#6a5a48'),[0,2.8,0])];const br=(x,y,z,a,e,l,r,n)=>{const d=V(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)),g=part(cyl(r*.45,r,l,6),'#62584a',[0,l/2,0]);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d));g.translate(x,y,z);L.push(g);if(n)for(let i=0;i<3;i++){const t=rr(.45,1);br(x+d.x*l*t,y+d.y*l*t,z+d.z*l*t,a+rr(-1,1),e+rr(-.1,.7),l*.5,r*.5,n-1)}};for(let i=0;i<8;i++)br(0,2+i*.48,0,i*2.4,rr(.25,.9),2-i*.12,.07,1);
  scatter(merge(L),M0,34,o=>{if(!at(o,8,21,.7))return;const x=o.position.x,z=o.position.z;if(Math.hypot(x-CHURCH.x,z-CHURCH.z)<11)return;sink(o,.45);o.position.y-=.12;o.rotation.z=rr(-.12,.12);const s=Math.min(rr(.75,1.25),(-o.position.y-1)/6.4);o.scale.setScalar(s);solid.push({x,z,r:.3,y0:-99,y1:o.position.y+4*s});return tint(.75,1.1)})}
 scatter(merge([part(sph(.09,10,6),(x,y,z)=>lin(Math.sin(Math.hypot(x,z)*120)>.2?'#4c4638':'#b3a88a'),[0,0,0],[0,0,0],[1,.35,.7])]),M0,150,o=>{if(!at(o,2,24))return;o.rotation.z=rr(-.5,.5);o.position.y+=.02;o.scale.setScalar(rr(.6,1.3));return tint(.8,1.3)});
 // береги: сосни, хатки, гори
 const pine=merge([part(cyl(.12,.24,3,7),'#6b4d36',[0,1.3,0]),...[0,1,2,3,4].map(i=>part(rough(new T.ConeGeometry(1.75-i*.31,2.1,7,1),.09),(x,y)=>lin('#274f38').lerp(lin('#6f9a5a'),clamp((y-1.6)/6.5,0,1)),[0,2.5+i*1.2,0]))]);
 const ring=(o,a,b)=>{const q=rnd()*6.283,x=Math.cos(q)*(88+rr(a,b)),z=Math.sin(q)*(78+rr(a,b)),y=ground(x,z);if(Math.abs(x)<5&&z>0||y<.5)return;o.position.set(x,y-.15,z);return true};
 for(const[a,b,n]of[[4,14,170],[12,34,260]])scatter(pine,M0,n,o=>{if(!ring(o,a,b))return;const s=rr(.8,1.9);o.scale.set(s,s*rr(.9,1.25),s);return tint(.7,1.15)},above);
 scatter(rough(new T.IcosahedronGeometry(1,2),.25),mat({vertexColors:false,color:'#6b8f45'}),90,o=>{if(!ring(o,2,7))return;o.scale.set(rr(.5,1.2),rr(.4,.8),rr(.5,1.2));return tint(.7,1.1)},above);
 const B=[];for(let i=0;i<34;i++){const a=i/34*6.283,r=rr(230,330),h=rr(45,110);B.push(part(rough(new T.ConeGeometry(rr(55,85),h,11,6),.16),(x,y)=>lin(y>h*.42?'#e9f0f0':noise(x*.05,y*.08)>.1?'#5f7f86':'#547062'),[Math.cos(a)*r,h/2-22,Math.sin(a)*r],[0,a*3,0]))}
 for(const[x,z,a]of[[-46,77,.5],[34,80,-.4],[84,38,-1],[-90,20,1.5]]){const y=ground(x,z);frame(x,z,a,y-.3);const g=[];const P=(ge,c,X,Y,Z,r)=>{const p=part(ge,c,[X,Y,Z],r);p.applyMatrix4(new T.Matrix4().makeRotationY(a));p.translate(x,y-.3,z);B.push(p)};for(let i=0;i<9;i++)P(box(6,.34,5),i%2?'#8a5f3c':'#7a5233',0,.2+i*.34,0);for(const s of[-1,1])P(box(4.2,.16,6),'#a5452f',s*1.7,4.1,0,[0,0,-s*.62]);for(const[X,Z]of[[1.8,1],[-1.8,1],[1.4,-1],[-1.4,-1]]){P(box(.98,1.02,.1),'#5d4029',X,1.75,Z*2.53);P(box(.78,.82,.1),'#ffe9a8',X,1.75,Z*2.57);P(box(.05,.82,.1),'#5d4029',X,1.75,Z*2.6);P(box(.78,.05,.1),'#5d4029',X,1.82,Z*2.6)}P(box(1.02,2.05,.1),'#4d3521',0,1.3,2.55);P(box(.86,1.94,.1),'#6d4b2f',0,1.27,2.59)}
 add(merge(B),M0,above);
 // риби
 shoal('bleak',30,.24,{x:4,y:-3,z:36,s:1.6,R:10,w:.1});shoal('bleak',34,.24,{x:6,y:-6.5,z:2,s:1.8,R:13,w:.09});shoal('bleak',30,.26,{x:-18,y:-12,z:-32,s:1.8,R:9,w:.1});shoal('perch',8,.55,{x:SWAN.x,y:-4,z:SWAN.z,s:1.6,R:3,w:.12});shoal('perch',8,.55,{x:MILL.x-6,y:-7,z:MILL.z+4,s:1.8,R:4,w:.1});
 shoal('carp',5,1,{x:-4,y:-9.6,z:27,s:2.4,R:7,w:.05});shoal('carp',5,1.1,{x:20,y:-7,z:-16,s:2.4,R:8,w:.05});shoal('pike',2,1.3,{x:-30,y:-7,z:14,s:4,R:9,w:.05});shoal('cat',2,2.6,{x:CHURCH.x,y:-20.5,z:CHURCH.z+7,s:3,R:7,w:.05});}
const LOOK={river:{hi:'#9ce6cb',lo:'#0b3a38',att:.72,murk:.80,clr:.42,moss:1,deep:1,td:12,dw:[.36,.52,.44],de:[1.25,.98,1.14]},lake:{hi:'#74d8d6',lo:'#0b4459',att:.38,murk:.40,clr:.17,moss:.8,deep:1,td:24,dw:[.24,.52,.56],de:[1.6,1.0,1.04]},sea:{hi:'#62dcec',lo:'#0b4d80',att:.27,murk:.30,clr:.09,moss:.35,deep:1}};

