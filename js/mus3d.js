// Музей: зала у 3D. Кімната росте з рівнем, стенди й речі справжні, люди ходять між вітринами. Окрема сцена для торгів.
const MUS3D=(()=>{
const Y=6,W=[7.4,10.6,14.4,18.6],D=[6,7.4,9,10.6],Hh=[3.5,4,4.6,5.4],c=new T.PerspectiveCamera(40,1,.2,80);
// місця стендів: ряди в шаховому порядку, щоб задні було видно між передніми
const ROW=[[[3,-1.75],[1,.55]],[[4,-2.4],[3,.15]],[[5,-3.1],[4,-.55],[2,1.85]],[[6,-3.8],[6,-1.1],[4,1.75]]],
 SP=ROW.map((R,l)=>R.flatMap(([n,z],r)=>[...Array(n)].map((_,i)=>({x:n==1?0:(i-(n-1)/2)*(W[l]-2.3)/(R[0][0]-1)*(n==R[0][0]&&r?.86:1),z}))));
// порядок заповнення: спершу середина
const ORD=SP.map(L=>L.map((p,i)=>i).sort((a,b)=>Math.hypot(L[a].x,(L[a].z+1)*.6)-Math.hypot(L[b].x,(L[b].z+1)*.6))),spot=(l,i)=>SP[l][ORD[l][i]];
const ADD={transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor},
 MIX={transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor};
const wood=(a,b,f=1)=>(x,y,z)=>lin(a).lerp(lin(b),.5+.5*noise(x*2.3+y*5,z*2+y*3)).multiplyScalar(f*(.86+.16*Math.abs(Math.sin((y*3+x*.6+noise(x*3,y*3+z*3)*.3)*22))));
let s=null,room=null,M=null,MC=null,IMD=null,blob=null,pool=null,LT=[];
const tx=(n,f)=>{const q=document.createElement('canvas');q.width=n[0];q.height=n[1];f(q.getContext('2d'),n[0],n[1]);const t=new T.CanvasTexture(q);t.colorSpace=T.SRGBColorSpace;return t},grad=(a,b)=>tx([64,64],x=>{const g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,64,64)});
function lights(sc){const d=new T.DirectionalLight('#ffe9c8',1.25);d.position.set(-3,Y+7,7);d.target.position.set(0,Y,0);const h=new T.HemisphereLight('#f2f4ea','#7d5f45',1.15),p=new T.PointLight('#ffc27a',22,0,1.7);p.position.set(0,Y+3,1);sc.add(d,d.target,h,p);return[d,h,p]}
function init(){if(s)return;s=new T.Scene();s.background=new T.Color('#0f1a26');M=mat({clean:1,side:T.DoubleSide});MC=mat({clean:1});IMD=mat({side:T.DoubleSide,obj:1,color:'#8c7a58'});blob=new T.MeshBasicMaterial({map:grad('rgba(8,6,6,.62)','rgba(8,6,6,0)'),...MIX});pool=new T.MeshBasicMaterial({map:grad('rgba(120,92,52,1)','rgba(0,0,0,1)'),...ADD});LT=lights(s)}
const flat=(w,h,m,x,y,z,ord=1)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.rotation.x=-H;q.position.set(x,y,z);q.renderOrder=ord;return q};
const H=Math.PI/2;
// ---------- кімната ----------
const WALL=[['#6f8f96','#4a3222'],['#35687a','#4a2f1d'],['#2b5a66','#3b2416'],['#7a3036','#2e1b12']];
function pic3(w,h,f){const t=tx([w*200|0,h*200|0],f);return new T.MeshBasicMaterial({map:t})}
const sea=(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f3c98a');g.addColorStop(.45,'#e9a27a');g.addColorStop(.46,'#2f7f97');g.addColorStop(1,'#123c55');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff2cc';x.beginPath();x.arc(w*.68,h*.34,h*.09,0,7);x.fill();x.strokeStyle='#ffe2b055';x.lineWidth=2;for(let i=0;i<9;i++){x.beginPath();x.moveTo(w*(.1+.09*i),h*(.52+.05*i));x.lineTo(w*(.3+.08*i),h*(.52+.05*i));x.stroke()}},
 ship=(x,w,h)=>{sea(x,w,h);x.fillStyle='#2a1c18';x.beginPath();x.moveTo(w*.18,h*.5);x.lineTo(w*.52,h*.5);x.lineTo(w*.46,h*.6);x.lineTo(w*.24,h*.6);x.fill();x.fillRect(w*.33,h*.14,w*.012,h*.38);x.fillStyle='#f4ead2';x.beginPath();x.moveTo(w*.35,h*.16);x.quadraticCurveTo(w*.52,h*.34,w*.35,h*.47);x.fill();x.beginPath();x.moveTo(w*.32,h*.2);x.quadraticCurveTo(w*.2,h*.36,w*.32,h*.47);x.fill()},
 chart=(x,w,h)=>{x.fillStyle='#e6d5a8';x.fillRect(0,0,w,h);x.strokeStyle='#8a6a3a';x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();for(let a=0;a<=6.4;a+=.2){const r=h*(.12+.08*i)*(1+.16*Math.sin(a*3+i)+.1*Math.sin(a*5));x.lineTo(w*.42+Math.cos(a)*r*1.5,h*.52+Math.sin(a)*r)}x.stroke()}x.strokeStyle='#b03a2a';x.setLineDash([9,7]);x.beginPath();x.moveTo(w*.08,h*.85);x.quadraticCurveTo(w*.6,h*.95,w*.8,h*.3);x.stroke();x.setLineDash([]);x.lineWidth=5;x.beginPath();x.moveTo(w*.77,h*.24);x.lineTo(w*.84,h*.36);x.moveTo(w*.84,h*.24);x.lineTo(w*.77,h*.36);x.stroke()};
const word=(t,w,h,fg,bg)=>pic3(w,h,(x,a,b)=>{x.fillStyle=bg;x.fillRect(0,0,a,b);x.strokeStyle=fg;x.lineWidth=5;x.strokeRect(9,9,a-18,b-18);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let q=b*.52;do{x.font=`800 ${q}px Tektur,sans-serif`;q-=2}while(x.measureText(t).width>a*.88);x.fillText(t,a/2,b*.54)});
function shell(l,up){const g=new T.Group(),L=[],w=W[l],d=D[l],h=Hh[l],[cw,cd]=WALL[l],P=(m,x,y,z)=>{m.position.set(x,y,z);g.add(m);return m};
 // підлога: дошки в малих залах, плити у великих; біля стін темніше
 {const n=l<2?Math.round(w/.42):Math.round(w/.9),m=l<2?Math.round(d/1.5):Math.round(d/.9),f=new T.PlaneGeometry(w,d,n*2,m*4),q=(x,z)=>.52+.48*Math.min(1,Math.max(0,Math.min(w/2-Math.abs(x),z+d/2))/1.4)**.7;f.rotateX(-H);const G=f.toNonIndexed(),A=G.attributes.position,C=new Float32Array(A.count*3);for(let i=0;i<A.count;i+=3){let X=0,Z=0;for(let j=i-i%6;j<i-i%6+6;j++){X+=A.getX(j)/6;Z+=A.getZ(j)/6}const a=Math.floor((X+w/2)/(w/n)),zi=Math.floor((Z+d/2)/(d/m/4)),b=l<2?Math.floor((zi+(a%2)*2+(a%3))/4):Math.floor(zi/4),r=hash(a*7+3,b*13+5),k=l<2?lin(['#8a5c36','#7b4f2e'][l]).multiplyScalar(.80+.36*r):l==2?lin((a+b)%2?'#c4b79d':'#a89a80').multiplyScalar(.9+.14*r):lin((a+b)%2?'#e4dccb':'#3a3f47').multiplyScalar(.92+.12*r);for(let j=0;j<3;j++){const e=q(A.getX(i+j),A.getZ(i+j));C[(i+j)*3]=k.r*e;C[(i+j)*3+1]=k.g*e;C[(i+j)*3+2]=k.b*e}}G.setAttribute('color',new T.BufferAttribute(C,3));g.add(new T.Mesh(G,MC))}
 // стіни з панелями, карнизом і стовпцями
 const sh=(x,y,z)=>.72+.28*Math.min(1,(y)/1.6)-.10*Math.max(0,(y-h+.9)/.9),wall=(ww,x,z,ry)=>{const G=new T.PlaneGeometry(ww,h,Math.ceil(ww*2),10);G.translate(0,h/2,0);const p0=part(G,(a,b,e)=>lin(cw).multiplyScalar(sh(a,b)*(.94+.10*noise(a*1.7+x,b*2+z))),[0,0,0]);p0.applyMatrix4(new T.Matrix4().makeRotationY(ry).setPosition(x,0,z));L.push(p0);
  const B=(bw,bh,bd,ox,oy,oz,col)=>{const q=part(new T.BoxGeometry(bw,bh,bd),col,[ox,oy,oz]);q.applyMatrix4(new T.Matrix4().makeRotationY(ry).setPosition(x,0,z));L.push(q)},ww_=wood(cd,'#6b4830');
  B(ww,.95,.05,0,.475,.025,ww_);B(ww,.07,.10,0,.98,.05,ww_);B(ww,.16,.09,0,.08,.045,wood(cd,cd,.7));B(ww,.12,.14,0,h-.06,.07,ww_);B(ww,.05,.20,0,h-.15,.10,ww_);const n=Math.round(ww/1.05);for(let i=0;i<n;i++)B(ww/n-.26,.56,.03,(i+.5-n/2)*ww/n,.54,.058,wood(cd,'#7c5638',1.08));
  for(let i=0;i<=Math.round(ww/3.6);i++)B(.17,h-1.0,.07,(i/Math.round(ww/3.6)-.5)*(ww-.17),1+(h-1.15)/2,.035,lin(cw).multiplyScalar(.80).getStyle())};
 wall(w,0,-d/2,0);wall(d,-w/2,0,H);wall(d,w/2,0,-H);
 // балки стелі
 for(let i=0;i<=Math.round(w/2.6);i++)L.push(part(new T.BoxGeometry(.16,.20,d),wood(cd,cd,.62),[(i/Math.round(w/2.6)-.5)*(w-.2),h+.08,0]));
 // килим
 if(l){const cw_=l>2?2.4:1.6,cc=l>2?'#8c2430':l>1?'#234a63':'#9a3b2c';L.push(part(new T.BoxGeometry(cw_,.012,d-1.1),(x,y,z)=>Math.abs(Math.abs(x)-cw_/2+.12)<.035?lin('#d9b15a'):lin(cc).multiplyScalar(.9+.14*noise(x*9,z*9)),[0,.008,.45]))}
 const fr=(m,ww,hh,x,y,z,ry=0)=>{for(const[a,b,e,f]of[[ww+.14,.07,0,hh/2+.035],[ww+.14,.07,0,-hh/2-.035],[.07,hh,-ww/2-.035,0],[.07,hh,ww/2+.035,0]]){const q=part(new T.BoxGeometry(a,b,.06),'#c29545',[e,f,.02]);q.applyMatrix4(new T.Matrix4().makeRotationY(ry).setPosition(x,y,z));L.push(q)}const q=P(new T.Mesh(new T.PlaneGeometry(ww,hh),m),x+Math.sin(ry)*.028,y,z+Math.cos(ry)*.028);q.rotation.y=ry};
 const ym=1.15+(h-1.3)*.52,zb=-d/2+.05,NM=[['МУЗЕЙ ПІРНАЛЬНИКА',2.3,.5],['МОРСЬКА ЗАЛА',2.5,.55],['МОРСЬКА ГАЛЕРЕЯ',3.3,.7],['МОРСЬКИЙ МУЗЕЙ',4,.85]][l];
 fr(word(NM[0],NM[1],NM[2],'#ffdf96',up.sign?'#123247':'#2a2018'),NM[1],NM[2],0,h-.62-(l>1?.12:0),zb);
 const px=w/2-(l?2.1:1.35);fr(pic3(1.3,.85,ship),1.3,.85,-px,ym,zb);fr(pic3(1.3,.85,chart),1.3,.85,px,ym,zb);if(l>2){fr(pic3(1.3,.85,sea),1.3,.85,-px/2.1,ym,zb);fr(pic3(1.3,.85,ship),1.3,.85,px/2.1,ym,zb)}if(l>1){fr(pic3(1.5,.9,sea),1.5,.9,-w/2+.05,ym,-.6,H);fr(pic3(1.5,.9,ship),1.5,.9,w/2-.05,ym,-.6,-H)}
 // двері ліворуч
 {const z=d/2-1.5,x=-w/2+.06;L.push(part(new T.BoxGeometry(.10,2.35,1.35),wood(cd,cd,.6),[x,1.17,z]),part(new T.BoxGeometry(.07,2.15,1.08),(q,y,e)=>lin('#f8e4b4').multiplyScalar(.8+.1*y),[x+.035,1.09,z]),part(new T.BoxGeometry(.12,.30,1.1),'#1f5a3a',[x+.04,2.52,z]))}
 // лавки, гардероб і кав'ярня
 const bench=(x,z,ry=0)=>{const q=[part(new T.BoxGeometry(1.5,.07,.42),wood('#7a4f2e','#a5713f'),[0,.46,0])];for(const e of[-.6,.6])q.push(part(new T.BoxGeometry(.06,.44,.36),'#1d2329',[e,.22,0]));for(const a of q){a.applyMatrix4(new T.Matrix4().makeRotationY(ry).setPosition(x,0,z));L.push(a)}};
 if(up.bench){bench(w/2-.55,.2,H);if(l)bench(-w/2+.55,-1.2,H);if(l>1){bench(w/2-.55,-2.4,H);bench(-w/2+.55,-3,H)}}
 if(up.bench>1){const x=w/2-1.15,z=d/2-1.0;L.push(part(new T.BoxGeometry(1.7,.95,.55),wood('#5a3620','#7c4f2e'),[x,.475,z]),part(new T.BoxGeometry(1.8,.05,.65),'#e6dcc8',[x,.97,z]),part(rbox(.42,.42,.36,.03),'#b9402e',[x-.45,1.21,z]),part(new T.BoxGeometry(.34,.10,.02),'#2b2f33',[x-.45,1.2,z+.19]));for(let i=0;i<4;i++)L.push(part(cyl(.045,.032,.09,14),'#f6f1e6',[x+.05+i*.15,1.04,z+.08]));
  for(let i=0;i<5;i++)L.push(part(cyl(.012,.012,.10,6),'#c29545',[-w/2+.14,1.72,d/2-2.6-i*.2],[0,0,H]),part(loft([[[0,0,0],[.09,0,0],[0,0,.05]],[[0,-.35,0],[.13,0,0],[0,0,.06]],[[0,-.75,0],[.15,0,0],[0,0,.07]]],12),['#3b5a78','#a34a35','#4d5b45','#c79a3e','#5b3b5e'][i],[-w/2+.2,1.68,d/2-2.6-i*.2],[0,H,0]))}
 g.add(new T.Mesh(merge(L),MC));
 // світильники
 const LQ=[],n=l?Math.round(w/2.6):2;for(let i=0;i<n;i++){const x=(i/(n-1)-.5)*(l?w-2.4:3.5),y=h-.22;LQ.push(part(cyl(.012,.012,.62,6),'#171b20',[x,y+.38,.4]),part(new T.ConeGeometry(.24,.2,20,1,true),'#c29545',[x,y,.4]));const b=new T.Mesh(sph(.085,14,10),new T.MeshBasicMaterial({color:'#ffe9bd'}));P(b,x,y-.07,.4)}g.add(new T.Mesh(merge(LQ),M));return g}
// ---------- стенд ----------
let ST_=null,GLS=null,EDGE=null,CONE=null;const PH=.78,GS=.96;
function stand(){const g=new T.Group();if(!ST_){const L=[part(rbox(1.02,.12,1.02,.02),'#1d2b38',[0,.06,0]),part(rbox(.90,.60,.90,.015),wood('#e6ddca','#d5c8ae'),[0,.40,0]),part(rbox(1.0,.08,1.0,.02),'#1d2b38',[0,.74,0]),part(rbox(.86,.012,.86,.004,1),(x,y,z)=>lin('#7d1f2b').multiplyScalar(.85+.2*noise(x*20,z*20)),[0,.786,0]),part(new T.BoxGeometry(.40,.14,.02),'#d5a548',[0,.47,.462])];for(let i=0;i<3;i++)L.push(part(new T.BoxGeometry(.30-.06*i,.012,.004),'#4a3413',[0,.505-.035*i,.474]));ST_=merge(L);
  GLS=new T.MeshBasicMaterial({color:'#bfe6f2',opacity:.075,side:T.DoubleSide,...MIX});const E=[],y0=PH+.01,y1=y0+GS,r=.455,q=.010;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])E.push(part(new T.BoxGeometry(q,GS,q),'#dff2f7',[a*r,(y0+y1)/2,b*r]));for(const e of[-1,1])E.push(part(new T.BoxGeometry(r*2,q,q),'#dff2f7',[0,y1,e*r]),part(new T.BoxGeometry(q,q,r*2),'#dff2f7',[e*r,y1,0]));EDGE=merge(E);
  const cg=new T.CylinderGeometry(.16,.72,1,28,1,true);cg.translate(0,.5,0);CONE=[cg,new T.ShaderMaterial({...ADD,side:T.DoubleSide,vertexShader:'varying float v;varying float e;void main(){v=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);e=abs(dot(n,normalize(p.xyz)));gl_Position=projectionMatrix*p;}',fragmentShader:'varying float v;varying float e;void main(){gl_FragColor=vec4(vec3(1.,.80,.50)*.085*pow(v,1.3)*e*e,1.);}'})]}
 g.add(new T.Mesh(ST_,M),new T.Mesh(EDGE,M));const gl=new T.Mesh(new T.BoxGeometry(.91,GS,.91),GLS);gl.position.y=PH+.01+GS/2;gl.renderOrder=4;g.add(gl);const sh=flat(1.9,1.9,blob,0,.017,0);g.add(sh);return g}
let mark=null;
let stands=[],key='',exK='',vis=[],lv=0;
function sync(S){init();const m=S.mu,k=[m.lv,m.up.light,m.up.bench,m.up.sign].join();if(k!=key){if(room){s.remove(room);room.traverse(o=>{if(o.geometry&&o.geometry!=ST_&&o.geometry!=EDGE&&o.geometry!=(CONE&&CONE[0]))o.geometry.dispose()})}for(const p of vis)s.remove(p.g);vis=[];key=k;exK='';lv=m.lv;room=shell(lv,m.up);room.position.y=Y;s.add(room);stands=[];room.st=new T.Group();room.add(room.st);cx_=clamp(cx_,-mx(),mx())}
 const e=m.st+'|'+m.ex.map(e=>e?e.k+e.c+(e.b||''):'-').join();if(e==exK)return;exK=e;room.st.clear();stands=[];
 for(let i=0;i<MUS.HALL[lv].pl;i++){const p=spot(lv,i),o={i,p,e:null};if(i<m.st){const g=stand();g.position.set(p.x,0,p.z);room.st.add(g);o.g=g;if(m.up.light){const h=Hh[lv]-.5,q=new T.Mesh(CONE[0],CONE[1]);q.scale.set(1,h-.9,1);q.position.set(p.x,.9,p.z);q.renderOrder=5;room.st.add(q);room.st.add(flat(2.4,2.4,pool,p.x,.02,p.z,2))}
   const e=m.ex[i];if(e){o.e=e;const q=mount(e.k,e.c&&!e.b?IM:IMD),sp=new T.Group();q.p.scale.setScalar(.40/q.q);if(e.b)q.p.rotation.z+=.6;sp.add(q.p);sp.position.set(p.x,PH+.50,p.z);sp.rotation.y=i*1.3;room.st.add(sp);o.m=sp}}
  else{if(!mark)mark=new T.MeshBasicMaterial({map:tx([128,128],x=>{x.strokeStyle='#ffe2a0';x.lineWidth=5;x.setLineDash([13,9]);x.strokeRect(8,8,112,112)}),opacity:.42,...MIX});room.st.add(flat(1,1,mark,p.x,.019,p.z))}stands.push(o)}}
// ---------- відвідувачі ----------
let want=0;const crowd=n=>{want=Math.min(n,[5,8,11,14][lv])};
function spawn(first){const o=FOLK.LOOKS[(Math.random()*FOLK.LOOKS.length)|0],P=FOLK.make(o),w=W[lv],d=D[lv];P.y0=Y;P.sd=Math.random()*9;P.ph=Math.random()*6;P.k=0;P.t=0;P.sh=flat(.75,.75,blob,0,.012,0);P.g.add(P.sh);P.p=V(first?(Math.random()-.5)*(w-2):-w/2+.7,0,first?(Math.random()-.5)*(d-2):d/2-1.5);P.yaw=1.6;P.g.position.set(P.p.x,Y,P.p.z);s.add(P.g);vis.push(P);goal(P)}
function goal(P){const L=stands.filter(o=>o.e),w=W[lv],d=D[lv];if(P.out){P.to=V(-w/2+.2,0,d/2-1.5);P.at=null;return}const o=L[Math.random()*L.length|0];if(!o||Math.random()<.12){P.to=V((Math.random()-.5)*(w-1.6),0,(Math.random()*.4+.05)*(d-1.6));P.at=null;return}const a=(Math.random()-.5)*2.1,r=1.02+Math.random()*.35;P.to=V(clamp(o.p.x+Math.sin(a)*r,-w/2+.5,w/2-.5),0,clamp(o.p.z+Math.cos(a)*r,-d/2+.5,d/2-.5));P.at=o}
const _d=V();function people(dt,t,calm){const n=stands.some(o=>o.e)?want:0,act=vis.filter(P=>!P.out);if(act.length<n){if(!vis.first){vis.first=1;while(vis.length<n)spawn(1)}else if(Math.random()<dt*.8)spawn(0)}else if(act.length>n&&Math.random()<dt)act[0].out=1,act[0].t=0,goal(act[0]);
 for(const P of vis){if(P.t>0){P.t-=dt;if(P.t<=0)goal(P);P.k=lerp(P.k,0,1-Math.exp(-dt*8));if(P.at){const a=Math.atan2(P.at.p.x-P.p.x,P.at.p.z-P.p.z);P.yaw+=Math.atan2(Math.sin(a-P.yaw),Math.cos(a-P.yaw))*Math.min(1,dt*4)}}
  else{_d.copy(P.to).sub(P.p);const l=_d.length();if(l<.14||(P.w=(P.w||0)+dt)>14){P.w=0;if(P.out&&l<.5){P.gone=1;continue}P.t=2.5+Math.random()*5}else{_d.divideScalar(l);for(const o of stands){if(o.i>=exN())continue;const x=P.p.x-o.p.x,z=P.p.z-o.p.z,q=Math.hypot(x,z);if(q<1.15){const f=(1.15-q)*3.4;_d.x+=(x/q)*f+(-z/q)*f*.8*(P.sd>4.5?1:-1);_d.z+=(z/q)*f+(x/q)*f*.8*(P.sd>4.5?1:-1)}}for(const o of vis)if(o!=P){const x=P.p.x-o.p.x,z=P.p.z-o.p.z,q=Math.hypot(x,z);if(q<.62&&q>.01){_d.x+=x/q*(.62-q)*3;_d.z+=z/q*(.62-q)*3}}
    const m=Math.max(1,_d.length()),v=(P.o.k=='kid'?.95:.72);_d.divideScalar(m);P.p.addScaledVector(_d,v*dt);P.p.x=clamp(P.p.x,-W[lv]/2+.4,W[lv]/2-.4);P.p.z=clamp(P.p.z,-D[lv]/2+.4,D[lv]/2-.4);const a=Math.atan2(_d.x,_d.z);P.yaw+=Math.atan2(Math.sin(a-P.yaw),Math.cos(a-P.yaw))*Math.min(1,dt*6);P.k=lerp(P.k,1,1-Math.exp(-dt*6));P.ph+=dt*v*(P.o.k=='kid'?8.4:6.2)}}
  FOLK.walk(P,P.ph,P.k,t);P.g.position.x=P.p.x;P.g.position.z=P.p.z;P.g.rotation.y=P.yaw;P.sh.position.y=.012+(Y-P.g.position.y)}
 for(let i=vis.length;i--;)if(vis[i].gone){s.remove(vis[i].g);vis.splice(i,1)}}
const exN=()=>+exK.split('|')[0];
// ---------- камера ----------
let cx_=0,cv_=0,sel=-1,T_=0,cur=null,vw=8;const mx=()=>Math.max(0,(W[lv]-vw)/2+.3);
function pan(dx){cx_=clamp(cx_-dx*vw/SCR.w*1.1,-mx(),mx())}
// кадр у вільній частині екрана v={x,y,w,h}
function frame(cam,v,ang,p,look){const w=SCR.w,h=SCR.h;cam.aspect=w/h;cam.fov=2*Math.atan(Math.tan(ang/2)*h/v.h)*57.2958;cam.setViewOffset(w,h,w/2-(v.x+v.w/2),h/2-(v.y+v.h/2),w,h);cam.position.copy(p);cam.lookAt(look);cam.updateProjectionMatrix();cam.updateMatrixWorld()}
const _p=V(),_l=V();
function draw(dt,R,calm,v){if(!room)return;WORK.light(dt);T_+=dt;const L_=[0,1,2][+key.split(',')[1]];LT[0].intensity=1.05+.2*L_;LT[1].intensity=.95+.14*L_;LT[2].intensity=16+5*L_;LT[2].position.set(0,Y+Hh[lv]-.7,1);people(dt,T_,calm);if(!calm)for(const o of stands)if(o.m)o.m.rotation.y+=dt*.35;
 const a=v.w/v.h,ang=.66,o=sel>=0&&stands[sel],d=D[lv];vw=Math.min(W[lv]+.4,Math.max(6.4,W[lv]*(a>1.5?.86:.62)));let dist=vw/a/2/Math.tan(ang/2)/1.0;dist=clamp(dist,4.6,11);vw=Math.min(vw,2*dist*Math.tan(ang/2)*a);cx_=clamp(cx_,-mx(),mx());
 if(o){const z=1.5/Math.min(1,a)/Math.tan(ang/2)/1.55;_p.set(o.p.x+.35,Y+1.85,o.p.z+z);_l.set(o.p.x,Y+1.12,o.p.z)}else{_p.set(cx_,Y+1.75+dist*.20,d*.02+dist);_l.set(cx_,Y+1.18+(Hh[lv]-3.5)*.12,-d*.10)}
 if(!cur||calm)cur={p:_p.clone(),l:_l.clone()};for(const b of stands)if(b.g){const v_=!(o&&b!=o&&b.p.z>o.p.z+.4&&Math.abs(b.p.x-o.p.x)<2.4);b.g.visible=v_;if(b.m)b.m.visible=v_}for(const P of vis)P.g.visible=!(o&&P.p.z>o.p.z+.35&&Math.abs(P.p.x-o.p.x)<1.1);const k=1-Math.exp(-dt*5);cur.p.lerp(_p,k);cur.l.lerp(_l,k);frame(c,v,ang,cur.p,cur.l);POST.render(R,s,c)}
const ray=new T.Raycaster(),nd=new T.Vector2(),bx=new T.Box3();
function pick(x,y){nd.set(x/SCR.w*2-1,1-y/SCR.h*2);c.updateMatrixWorld();ray.setFromCamera(nd,c);let b=null,bd=1e9;for(const o of stands){bx.min.set(o.p.x-.55,Y,o.p.z-.55);bx.max.set(o.p.x+.55,Y+(o.i<exN()?1.8:.1),o.p.z+.55);const q=ray.ray.intersectBox(bx,_p);if(q){const e=q.distanceTo(c.position);if(e<bd){bd=e;b=o.i}}}return b}
const proj=(p,cam)=>{_p.copy(p).project(cam);return[(_p.x+1)*SCR.w/2,(1-_p.y)*SCR.h/2,_p.z<1]};
// хтось із відвідувачів, над ким показати слова
function speaker(v){const L=vis.filter(P=>!P.out).map(P=>({P,q:proj(_l.set(P.p.x,Y+1.95*P.sc,P.p.z),c)})).filter(o=>o.q[2]&&o.q[0]>v.x+70&&o.q[0]<v.x+v.w-70&&o.q[1]>v.y+46&&o.q[1]<v.y+v.h-30);return L.length?L[Math.random()*L.length|0].P:null}
const over=P=>proj(_l.set(P.p.x,Y+1.95*P.sc,P.p.z),c);
// ---------- торги ----------
let q=null;const AC=new T.PerspectiveCamera(40,1,.1,60);
function auction(e,B){init();endAuc();const sc=new T.Scene();sc.background=new T.Color('#160f14');const lt=lights(sc);lt[2].position.set(0,Y+3.6,1.5);const L=[],w=9.4,h=4.6,z0=-3.4,LX=-.5;
 {const f=new T.PlaneGeometry(w+3,9,24,18);f.rotateX(-H);L.push(part(f,(x,y,z)=>lin('#5a3524').multiplyScalar((.62+.38*sstep(-3.4,-1,z))*(.84+.22*hash(Math.floor(x/.36),Math.floor(z/1.6)))),[0,0,0]))}
 // оксамитова завіса й карниз
 {const G=new T.PlaneGeometry(w+3,h,220,8),A=G.attributes.position;for(let i=0;i<A.count;i++)A.setZ(i,Math.sin(A.getX(i)*9)*.075+Math.sin(A.getX(i)*4.1)*.05);G.computeVertexNormals();L.push(part(G,(x,y,z)=>lin('#7a1f2a').multiplyScalar(.45+.60*clamp((z-z0+.13)/.26,0,1)+.22*sstep(-2.2,2,y)),[0,h/2,z0]));L.push(part(new T.BoxGeometry(w+3,.34,.3),wood('#4a2c1a','#7a5232'),[0,h-.1,z0+.12]));for(let i=0;i<27;i++)L.push(part(sph(.05,8,6),'#d5a548',[(i-13)*.42,h-.33,z0+.26]))}
 // подіум для другого ряду
 L.push(part(new T.BoxGeometry(6.6,.40,1.7),wood('#4a2c1a','#6b4329'),[0,.2,-2.15]));
 const P=[],N=B.length,back=Math.ceil(N/2),pos=[];for(let i=0;i<back;i++)pos.push([(i-(back-1)/2)*1.22,.40,-2.0]);for(let i=0;i<N-back;i++)pos.push([(i-(N-back-1)/2)*1.30+(back==N-back?.61:0),0,-.55]);
 B.forEach((b,i)=>{const[x,y,z]=pos[i];L.push(part(rbox(.52,.09,.50,.03),'#23415c',[x,y+.46,z]),part(rbox(.50,.62,.07,.03),'#23415c',[x,y+.86,z-.25],[-.08,0,0]));for(const a of[-1,1])for(const c_ of[-1,1])L.push(part(cyl(.018,.018,.44,8),'#c29545',[x+a*.21,y+.22,z+c_*.2]));
  const F=FOLK.make(FOLK.RICH[MUS.WHO?MUS.WHO.indexOf(b.n)%8:i%8],1);F.g.position.set(x,Y+y-.36*F.sc,z+.02);F.y=Y+y-.36*F.sc;F.x=x;F.z=z;F.up=0;F.to=0;F.lean=0;F.sd=i*1.7;F.yaw=-x*.10;
  // табличка з номером у правій руці
  const pd=new T.Group(),tm=new T.MeshBasicMaterial({map:tx([128,128],c_=>{c_.fillStyle='#fbf3dc';c_.fillRect(0,0,128,128);c_.lineWidth=9;c_.strokeStyle='#b03a2a';c_.beginPath();c_.arc(64,64,56,0,7);c_.stroke();c_.fillStyle='#2a1d12';c_.font='800 74px Tektur,sans-serif';c_.textAlign='center';c_.textBaseline='middle';c_.fillText(b.i+1,64,69)}),side:T.DoubleSide});const cd=new T.Mesh(new T.CircleGeometry(.125,28),tm);cd.position.y=.24;cd.scale.x=-1;pd.add(cd,new T.Mesh(merge([part(cyl(.011,.013,.22,8),'#7a5232',[0,.03,0]),part(cyl(.13,.13,.012,28),'#b03a2a',[0,.24,-.009],[H,0,0])]),M));F.A[0].add(pd);pd.position.set(0,-.55,.08);pd.rotation.set(Math.PI,0,0);F.pd=pd;
  sc.add(F.g);P.push(F)});
 // лот на столику й кафедра з молотком
 L.push(part(cyl(.36,.40,.52,40),(x,y,z)=>lin('#23415c').multiplyScalar(.75+.3*Math.abs(Math.sin(Math.atan2(z,x)*12))),[LX,.26,1.7]),part(cyl(.40,.40,.04,40),'#d5a548',[LX,.54,1.7]));const st=new T.Mesh(merge(L),M);st.position.y=Y;sc.add(st);const sh=flat(1.5,1.5,blob,LX,Y+.01,1.7);sc.add(sh);const m=mount(e.k,e.c&&!e.b?IM:IMD),sp=new T.Group();m.p.scale.setScalar(.33/m.q);sp.add(m.p);sp.position.set(LX,Y+.91,1.7);sc.add(sp);
 const GW=wood('#6b3a1c','#9a5a30'),gv=new T.Group(),gm=new T.Mesh(merge([part(lathe([[0,-.10],[.052,-.10],[.056,-.085],[.056,-.06],[.046,-.05],[.046,.05],[.056,.06],[.056,.085],[.052,.10],[0,.10]],28),GW,[0,0,0],[0,0,H]),part(cyl(.0475,.0475,.022,24),'#d5a548',[0,0,0],[0,0,H]),part(lathe([[.010,0],[.013,.04],[.011,.14],[.016,.24],[.012,.28],[0,.285]],16),GW,[0,0,.04],[H,0,0])]),M);gm.position.z=-.30;gv.add(gm);const dk=new T.Mesh(merge([part(new T.BoxGeometry(1.5,.06,.55),wood('#5a3420','#7e5030'),[0,-.075,0]),part(cyl(.085,.09,.035,28),GW,[0,-.028,0])]),M);gv.scale.setScalar(.62);dk.scale.setScalar(.62);sc.add(gv,dk);
 q={sc,P,sp,gv,dk,B,hit:0,flash:0,t:0,cur:null,lt};return q}
const endAuc=()=>{if(!q)return;q.sc.traverse(o=>{if(o.isMesh&&o.geometry&&o.parent!=q.sp&&!q.P.some(F=>F.g==o.parent))o.geometry.dispose();if(o.material&&o.material.map&&o.material!=blob&&o.material!=pool)o.material.map.dispose()});q=null};
const strike=()=>{if(q)q.hit=1};
function drawAuc(dt,R,calm,v,A){if(!q)return;WORK.light(dt);q.t+=dt;const a=v.w/v.h,n=q.P.length,ang=.62;
 q.P.forEach((F,i)=>{const b=q.B[i],w=A.lead==b?1:b.st=='think'?.42:0;F.up=lerp(F.up,w,1-Math.exp(-dt*(w>F.up?9:5)));const k=F.up,T1=q.t+F.sd;F.A[0].rotation.x=-.62-2.25*k-(b.st=='think'?Math.sin(q.t*9+i)*.05:0);F.A[0].rotation.z=-.10+.10*k;F.A[1].rotation.x=-.70;F.A[1].rotation.z=.02;F.pd.visible=!b.out;F.pd.rotation.x=lerp(1.9,Math.PI-.25,k);F.lean=lerp(F.lean,b.out?-.13:b.st=='think'?.10:.02+.03*A.heat,1-Math.exp(-dt*4));F.g.rotation.x=F.lean;F.g.rotation.y=F.yaw+Math.sin(T1*.5)*.05;F.g.position.y=F.y+(calm?0:Math.sin(T1*1.7)*.003)});
 if(!calm)q.sp.rotation.y+=dt*.5;q.lt[2].intensity=13+12*A.heat;q.lt[1].intensity=.72+.40*A.heat;q.lt[0].intensity=.95+.35*A.heat;
 const wd=Math.max(4.3,(Math.ceil(n/2)-1)*1.25+1.5),dist=Math.max(4.4,wd/a/2/Math.tan(ang/2)*.98);_p.set(0,Y+2.75,-1.0+dist);_l.set(0,Y+.98,-.9);if(!q.cur)q.cur=_p.clone();q.cur.lerp(_p,1-Math.exp(-dt*5));frame(AC,v,ang,q.cur,_l);
 // молоток унизу праворуч, прив'язаний до камери
 const tn=Math.tan(ang/2)*1.25,g_=q.gv,X=Math.min(tn*a-.17,.50);q.hit=Math.max(0,q.hit-dt*3.2);const e=q.hit,sw=e>.72?(1-e)/.28:e>0?e/.72:0,up=1-Math.min(1,sw*1.0);_l.set(X,-tn+.135,-1.25);AC.localToWorld(_l);q.dk.position.copy(_l);q.dk.quaternion.copy(AC.quaternion);_l.set(X+.01,-tn+.155,-1.08);AC.localToWorld(_l);g_.position.copy(_l);g_.quaternion.copy(AC.quaternion).multiply(_q2.setFromEuler(_e2.set(e?lerp(.06,.95,up):.42,.10,0)));
 POST.render(R,q.sc,AC)}
const _q2=new T.Quaternion(),_e2=new T.Euler();
const head=i=>{const F=q.P[i];return proj(_l.set(F.x,F.y+1.86*F.sc,F.z),AC)};
return{sync,crowd,draw,pan,pick,speaker,over,auction,drawAuc,strike,head,endAuc,set sel(i){sel=i},get sel(){return sel},get tris(){return window.tris},reset(){cur=null;sel=-1},get vis(){return vis}}})();
