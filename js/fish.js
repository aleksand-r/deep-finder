// Риби: тіло за профілем виду, плавці з променями, луска й візерунки в шейдері, поведінка косяків.
// ---------- вигляд ----------
// aB: x уздовж тіла (0 ніс, 1 корінь хвоста), y поперек (-1 черево, 1 спина), z частина (0 тіло, 1 плавець, 2 око), w візерунок
const FISHF=`#include <color_fragment>
 float fs=vB.x,fv=vB.y,fT=vB.z,fP=vB.w,ang=asin(clamp(fv,-1.,1.))/1.5708,shn=0.;vec3 fc_=diffuseColor.rgb;
 if(fT<.5){shn=1.;
  float n1=texture2D(uNoi,vO.zy*2.3+.21).r,n2=texture2D(uNoi,vO.zy*6.1).r;
  if(fP>.5&&fP<1.5){float b=sin(fs*42.+sin(ang*3.)*.5);fc_=mix(fc_,vec3(.018,.028,.012),smoothstep(.25,.75,b)*smoothstep(-.55,.1,ang)*smoothstep(.2,.3,fs)*.85);}
  else if(fP>1.5&&fP<2.5){vec2 p=vec2(fs*19.,ang*7.);p.x+=.5*mod(floor(p.y),2.);vec2 f=fract(p)-.5;fc_=mix(fc_,vec3(.50,.52,.26),smoothstep(.36,.2,length(f*vec2(.8,1.25)))*smoothstep(-.6,-.25,ang)*smoothstep(.95,.6,ang)*smoothstep(.2,.27,fs)*.75);}
  else if(fP>2.5&&fP<3.5){float b=sin(fs*66.+sin(ang*17.)*1.3);fc_=mix(fc_,vec3(.008,.02,.035),smoothstep(.0,.5,b)*smoothstep(.08,.22,ang)*smoothstep(.16,.2,fs));}
  else if(fP>3.5&&fP<4.5){float w=.035*cos(ang*2.6),d=min(min(abs(fs-.27-w)-.035,abs(fs-.56-w*1.6)-.04),abs(fs-.9)-.025);fc_=mix(fc_,vec3(.01,.008,.008),smoothstep(.022,.012,d));fc_=mix(fc_,vec3(.88,.92,.95),smoothstep(.004,-.004,d));}
  else if(fP>4.5&&fP<5.5){float a=smoothstep(.07,.04,abs(ang-.42-.25*sin(fs*3.1)+.1))*smoothstep(.16,.3,fs),b=smoothstep(.13,.09,length(vec2((fs-.62)*1.1,(ang-.12)*.42)))-smoothstep(.085,.05,length(vec2((fs-.6)*1.1,(ang-.1)*.42)));fc_=mix(fc_,vec3(.006,.009,.03),clamp(max(a,b),0.,1.));fc_=mix(fc_,vec3(.95,.66,.03),smoothstep(.9,.96,fs));}
  else if(fP>5.5&&fP<6.5){fc_=mix(fc_,vec3(.02,.015,.01),smoothstep(.03,.02,abs(fs-.115-.02*ang))*smoothstep(-.75,-.5,ang));fc_=mix(fc_,vec3(.75,.3,.02),smoothstep(.55,.95,abs(ang))*.6);fc_=mix(fc_,vec3(.9,.9,.8),smoothstep(.05,.03,abs(fs-.17-.02*ang))*.55*(1.-smoothstep(.03,.02,abs(fs-.115-.02*ang))));fc_=mix(fc_,vec3(.02,.015,.01),smoothstep(.03,.022,abs(fs-.9)));}
  else if(fP>7.5&&fP<8.5){fc_*=mix(.45,1.45,smoothstep(.35,.65,n1*.6+n2*.4));shn=.45;}
  else if(fP>8.5){shn=.6;fc_*=.92+.16*n1;}
  if(fP<7.5){ // луска: дахівкою, дрібнішає в далечі до рівного кольору
   float N=fP>6.5?24.:40.;vec2 p=vec2(fs*N,ang*N*.36);float r=floor(p.y),aa=1.-smoothstep(.22,.55,fwidth(p.x));p.x+=.5*mod(r,2.);vec2 f=fract(p);float d=length(vec2(f.x,(f.y-.5)*1.15)),e=smoothstep(.62,.95,d),c=smoothstep(.95,.2,d);
   float k=smoothstep(.22,.27,fs)*aa*(fP>6.5?1.:.7);fc_*=1.+k*(c*.30-e*.42);fc_*=1.+k*(hash_(floor(p))-.5)*.28;
   fc_*=1.-.3*smoothstep(.035,.012,abs(ang-.07-.12*sin(fs*3.)))*smoothstep(.25,.3,fs)*aa;}
  if(fP<8.5){float g=fs-(.205+.035*cos(ang*2.));fc_*=1.-.55*smoothstep(.013,.003,abs(g))*smoothstep(.8,.55,abs(ang));fc_*=1.+.12*smoothstep(0.,-.02,g);}
  float my=fP>8.5?-.12:-.22;fc_*=1.-.7*smoothstep(.09,.04,abs(ang-my+fs*.8))*smoothstep(fP>8.5?.15:.075,fP>8.5?.13:.05,fs);
 }else if(fT<1.5){shn=.12;float a=1.-smoothstep(.3,.7,fwidth(fs*13.)),r=sin(fs*81.7);fc_*=mix(1.,.80+.34*smoothstep(-.5,.7,r),fP>8.5?0.:a);fc_*=mix(.82,1.18,fv);
  if(fP>3.5&&fP<4.5)fc_=mix(fc_,vec3(.01,.008,.008),smoothstep(.62,.8,fv));
  if(fP>4.5&&fP<5.5)fc_=mix(fc_,vec3(.006,.009,.03),max(smoothstep(.8,.9,fv),smoothstep(.36,.44,abs(fs-.5)))*.9);
  if(fP>7.5&&fP<8.5)fc_*=.7+.6*texture2D(uNoi,vO.zy*3.).r;
 }else{float e=fs;fc_=e>.80?vec3(.004):e>.74?vec3(.02):fc_*(.75+.5*texture2D(uNoi,vO.zy*21.).r);if(e<.42)fc_*=.25;shn=2.;}
 diffuseColor.rgb=fc_;`,
// сріблястий відблиск боку, мокре око
FISHS=`{vec3 e=normalize(vViewPosition),wn2=inverseTransformDirection(normal,viewMatrix),hh=normalize(inverseTransformDirection(e,viewMatrix)+normalize(vec3(.3,1.,.2)));float sp=pow(max(0.,dot(wn2,hh)),shn>1.5?60.:14.),fl=pow(max(0.,1.-abs(dot(normal,e))),2.);
 col+=(diffuseColor.rgb*.8+vec3(.10,.12,.12))*sp*min(shn,1.)*(shn>1.5?3.:.55)*(uHi*.7+.3)*uDim*uLit*dark(vW);col+=diffuseColor.rgb*uHi*(.27+.25*fl)*min(shn,1.)*uDim*uLit*dark(vW);}`;
const crv=(L,s,k)=>{let i=0;while(i<L.length-2&&s>L[i+1][0])i++;const a=L[Math.max(0,i-1)],b=L[i],c=L[i+1],d=L[Math.min(L.length-1,i+2)],h=c[0]-b[0],t=clamp((s-b[0])/h,0,1),m0=i?(c[k]-a[k])/(c[0]-a[0])*h:c[k]-b[k],m1=i<L.length-2?(d[k]-b[k])/(d[0]-b[0])*h:c[k]-b[k],t2=t*t,t3=t2*t;return Math.max(.004,(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m0+(3*t2-2*t3)*c[k]+(t3-t2)*m1)};
const ip=(L,t)=>{const x=t*(L.length-1),i=Math.min(L.length-2,Math.floor(x)),f=x-i;return Array.isArray(L[0])?L[0].map((_,k)=>lerp(L[i][k],L[i+1][k],f)):lerp(L[i],L[i+1],f)};
// f: b профіль [s, спина, черево, пів ширини], c кольори [спина, бік, черево], fc плавці, d спинні, a анальний, t хвіст, p грудні, v черевні, e око
function fishGeo(f,lo){const P=[],C=[],B=[],I=[],R=lo?14:22,S=lo?8:12,pat=f.pat||0,[c0,c1,c2]=f.c.map(lin),Z=s=>.5-.9*s,vtx=(x,y,z,c,a,b,t)=>{P.push(x,y,z);C.push(c.r,c.g,c.b);B.push(a,b,t,pat);return P.length/3-1};
 for(let i=0;i<=R;i++){const s=Math.pow(i/R,1.25),t=crv(f.b,s,1),u=crv(f.b,s,2),w=crv(f.b,s,3);for(let j=0;j<S;j++){const a=j/S*6.2832,y=Math.sin(a),x=Math.cos(a),c=y>0?c1.clone().lerp(c0,sstep(.1,.75,y)):c1.clone().lerp(c2,sstep(-.05,-.6,-(-y)));vtx(Math.sign(x)*Math.pow(Math.abs(x),.85)*w,y*(y>0?t:u),Z(s),c,s,y,0);if(i){const q=(i-1)*S,n=(j+1)%S;I.push(q+j,q+n,q+S+j,q+n,q+S+n,q+S+j)}}}
 {const o=vtx(0,(crv(f.b,0,1)-crv(f.b,0,2))*.5,Z(0)+Math.min(.012,crv(f.b,0,3)*.7),c1.clone().lerp(c2,.35),0,0,0);for(let j=0;j<S;j++)I.push(o,(j+1)%S,j)}
 const N=lo?6:10,M=2,FC=lin(f.fc),grid=(root,tip,c=FC,bend=0,n=N)=>{const o=P.length/3;for(let i=0;i<=n;i++)for(let k=0;k<=M;k++){const t=i/n,q=k/M,a=root(t),b=tip(t);vtx(lerp(a[0],b[0],q)+bend*q*q,lerp(a[1],b[1],q),lerp(a[2],b[2],q),c,t,q,1);if(i&&k){const v=o+i*(M+1)+k,l=v-M-1;I.push(l-1,l,v-1,l,v,v-1)}}};
 // непарні плавці сидять на профілі спини чи черева
 const med=(d,k)=>grid(t=>{const s=lerp(d.a,d.b,t);return[0,k*crv(f.b,s,k>0?1:2)*.9,Z(s)]},t=>{const s=lerp(d.a,d.b,t);return[0,k*(crv(f.b,s,k>0?1:2)*.95+ip(d.h,t)),Z(s)-(d.w||.05)]},d.c?lin(d.c):FC);
 for(const d of f.d||[])med(d,1);for(const d of f.a||[])med(d,-1);
 const tz=-.385,th=crv(f.b,.98,1),TC=f.tc?lin(f.tc):FC;
 if(f.fluke)for(const s of[-1,1])grid(t=>[0,0,lerp(-.34,-.42,t)],t=>[s*.17,-.005,lerp(-.44,-.5,t)],TC);
 else grid(t=>[0,lerp(th,-th,t)*.95,tz],t=>{const q=ip(f.t,t);return[0,q[1],q[0]]},TC,0,N+2);
 // парні плавці: корінь на боці, віяло назад і вбік
 const pair=(q,k)=>{const y=q.y,h=y>0?crv(f.b,q.s,1):crv(f.b,q.s,2),x=crv(f.b,q.s,3)*Math.sqrt(1-y*y)*.9,o=q.o||.6;for(const s of[-1,1])grid(t=>[s*x,y*h-t*.012,Z(q.s)-t*q.w],t=>{const a=lerp(.15,1,t),l=q.l*(1-.45*t);return[s*(x+l*o*Math.cos(a*.5)),y*h-l*(q.dn||.35)*(.5+a*.6),Z(q.s)-t*q.w-l*lerp(1,.35,t)*(1-o*.35)]},q.c?lin(q.c):FC)};
 if(f.p)pair(f.p);if(f.v)pair(f.v);
 // вуса сома
 for(const[y,l,dn]of f.wh||[])for(const s of[-1,1]){const x=crv(f.b,.03,3)*.9;grid(t=>[s*x,y+(t-.5)*.012,.47],t=>[s*(x+l*.75),y-dn+(t-.5)*.003,.47-l*.55],c0,0,1)}
 const e=f.e,ec=lin(e.c||'#d9c26a'),W=lo?6:9,H=lo?5:7;for(const s of[-1,1]){const y=e.y*crv(f.b,e.s,1),x=crv(f.b,e.s,3)*Math.sqrt(1-e.y*e.y),o=P.length/3;for(let i=0;i<=H;i++)for(let j=0;j<=W;j++){const a=i/H*3.1416*.62,b=j/W*6.2832,u=Math.cos(a);vtx(s*(x-e.r*.25+u*e.r*.55),y+Math.sin(a)*Math.sin(b)*e.r,Z(e.s)+Math.sin(a)*Math.cos(b)*e.r,ec,u,0,2);if(i&&j){const v=o+i*(W+1)+j,l=v-W-1;s>0?I.push(l-1,v-1,l,l,v-1,v):I.push(l-1,l,v-1,l,v,v-1)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setAttribute('aB',new T.Float32BufferAttribute(B,4));g.setIndex(I);g.computeVertexNormals();return g}
const fork=(h,l,n)=>[[-l,h],[-(l*.86+n*.14),h*.62],[-n,0],[-(l*.86+n*.14),-h*.62],[-l,-h]],round=(h,l)=>[[-l+.05,h],[-l+.005,h*.6],[-l,0],[-l+.005,-h*.6],[-l+.05,-h]];
const FISH={
 // верховодка: струнка, срібна, з глибоко вирізаним хвостом
 bleak:{c:['#3f6358','#c9d8d6','#f4f8f4'],fc:'#a9b7a4',b:[[0,.008,.014,.01],[.06,.034,.042,.026],[.2,.062,.08,.044],[.42,.074,.1,.05],[.7,.052,.066,.034],[.92,.026,.028,.014],[1,.03,.03,.007]],d:[{a:.52,b:.63,h:[.085,.07,.035],w:.06}],a:[{a:.62,b:.82,h:[.07,.045,.03],w:.04}],t:fork(.12,.63,.49),p:{s:.25,y:-.55,l:.13,w:.03},v:{s:.47,y:-.85,l:.09,w:.03,o:.35},e:{s:.095,y:.12,r:.024,c:'#e6e2c4'}},
 // плітка: висока спина, червоні плавці й око
 roach:{c:['#40533a','#b9bf9a','#f2efdc'],fc:'#d8482a',b:[[0,.01,.016,.012],[.06,.05,.045,.032],[.2,.105,.095,.056],[.4,.158,.135,.068],[.7,.085,.085,.042],[.91,.04,.04,.018],[1,.045,.045,.008]],d:[{a:.42,b:.58,h:[.13,.11,.05],w:.06,c:'#8a6a45'}],a:[{a:.64,b:.79,h:[.09,.065,.03],w:.05}],t:fork(.17,.66,.52),tc:'#b5563a',p:{s:.25,y:-.6,l:.14,w:.04},v:{s:.45,y:-.88,l:.12,w:.04,o:.35},e:{s:.1,y:.18,r:.027,c:'#e0532a'}},
 // окунь: смуги, колючий перший спинний плавець
 perch:{pat:1,c:['#4d5a22','#9aa04a','#f0e6c2'],fc:'#e8501c',b:[[0,.012,.018,.014],[.06,.05,.05,.036],[.2,.115,.095,.062],[.37,.165,.115,.072],[.7,.088,.08,.042],[.9,.04,.04,.02],[1,.045,.045,.008]],d:[{a:.29,b:.56,h:[.05,.12,.125,.1,.07,.02],w:.05,c:'#6a6f3a'},{a:.59,b:.77,h:[.09,.085,.04],w:.05,c:'#8f8a40'}],a:[{a:.66,b:.79,h:[.1,.075,.03],w:.05}],t:fork(.14,.63,.54),p:{s:.26,y:-.35,l:.14,w:.035,c:'#d8a24a'},v:{s:.32,y:-.88,l:.14,w:.04,o:.35},e:{s:.1,y:.25,r:.028,c:'#e2b63a'}},
 // короп: важкий, велика золота луска, довгий спинний плавець
 carp:{pat:7,c:['#4a3c1c','#a8802e','#e6cf8a'],fc:'#7a4a28',b:[[0,.02,.028,.022],[.06,.058,.05,.045],[.2,.125,.1,.078],[.38,.172,.135,.092],[.68,.108,.1,.058],[.9,.052,.05,.024],[1,.055,.055,.009]],d:[{a:.34,b:.74,h:[.05,.13,.085,.065,.06,.045],w:.06}],a:[{a:.72,b:.82,h:[.1,.07,.03],w:.05}],t:fork(.18,.66,.53),tc:'#94502a',p:{s:.24,y:-.7,l:.15,w:.045},v:{s:.44,y:-.9,l:.13,w:.045,o:.35},e:{s:.105,y:.28,r:.02,c:'#d6a23a'},wh:[[-.022,.035,.02]]},
 // щука: качиний ніс, плавці біля хвоста, світлі плями
 pike:{pat:2,c:['#2f4420','#5f7a34','#e9e8cc'],fc:'#9a6a35',b:[[0,.01,.016,.026],[.06,.018,.026,.034],[.12,.034,.036,.038],[.2,.058,.055,.048],[.48,.08,.082,.06],[.74,.074,.072,.046],[.89,.034,.034,.02],[1,.036,.036,.008]],d:[{a:.7,b:.85,h:[.06,.1,.085,.04],w:.05}],a:[{a:.73,b:.86,h:[.055,.09,.075,.035],w:.05}],t:fork(.13,.62,.52),p:{s:.25,y:-.7,l:.1,w:.035},v:{s:.52,y:-.9,l:.09,w:.035,o:.35},e:{s:.125,y:.62,r:.018,c:'#e0c04a'}},
 // сом: широка плеската голова, вуса, довгий анальний плавець
 cat:{pat:8,c:['#23281e','#4c4f38','#b9ad8c'],fc:'#34372a',b:[[0,.02,.03,.062],[.05,.045,.05,.098],[.17,.076,.088,.118],[.32,.088,.112,.096],[.6,.062,.07,.05],[.9,.032,.036,.02],[1,.03,.032,.008]],d:[{a:.33,b:.38,h:[.06,.05,.02],w:.04}],a:[{a:.48,b:.95,h:[.03,.055,.06,.06,.055,.04],w:.03}],t:round(.075,.55),p:{s:.23,y:-.45,l:.13,w:.05,o:.8},v:{s:.44,y:-.9,l:.07,w:.03,o:.4},e:{s:.085,y:.75,r:.011,c:'#b99a4a'},wh:[[.01,.3,.05],[-.03,.09,.05]]},
 // синій хірург
 tang:{pat:5,c:['#1546b8','#1f62dc','#2f7be6'],fc:'#1d56cc',b:[[0,.012,.016,.012],[.05,.06,.055,.03],[.2,.165,.145,.048],[.45,.215,.19,.058],[.75,.14,.13,.038],[.92,.045,.045,.018],[1,.045,.045,.007]],d:[{a:.2,b:.88,h:[.02,.05,.06,.065,.07,.05],w:.05}],a:[{a:.42,b:.88,h:[.02,.05,.06,.065,.045],w:.05}],t:fork(.17,.6,.54),tc:'#ffc91a',p:{s:.27,y:-.1,l:.15,w:.05,c:'#f2c22a',dn:.1},v:{s:.36,y:-.95,l:.08,w:.03,o:.25},e:{s:.13,y:.38,r:.025,c:'#3a3420'}},
 // риба-метелик: високе жовте тіло, темна смуга через око
 butter:{pat:6,c:['#f0b416','#ffd83a','#fff0a0'],fc:'#ffc21f',b:[[0,.009,.012,.01],[.055,.024,.026,.018],[.12,.09,.075,.032],[.25,.2,.165,.05],[.45,.25,.22,.055],[.72,.19,.175,.038],[.91,.055,.055,.016],[1,.05,.05,.007]],d:[{a:.26,b:.9,h:[.03,.075,.07,.07,.08,.06],w:.06}],a:[{a:.5,b:.9,h:[.04,.08,.085,.05],w:.06}],t:round(.09,.54),tc:'#fff2b8',p:{s:.29,y:-.15,l:.13,w:.045,dn:.15},v:{s:.36,y:-.95,l:.12,w:.035,o:.25},e:{s:.115,y:.3,r:.022,c:'#2a2412'}},
 // риба-клоун
 clown:{pat:4,c:['#e2480e','#ff6a14','#ff8a2e'],fc:'#ff7a1c',b:[[0,.016,.02,.016],[.06,.065,.055,.042],[.22,.135,.115,.07],[.45,.158,.145,.076],[.75,.105,.1,.046],[.92,.062,.062,.022],[1,.06,.06,.008]],d:[{a:.27,b:.86,h:[.03,.075,.065,.05,.09,.08,.04],w:.05}],a:[{a:.6,b:.84,h:[.05,.095,.06],w:.05}],t:round(.11,.57),p:{s:.28,y:-.15,l:.16,w:.06,o:.8,dn:.15},v:{s:.36,y:-.9,l:.12,w:.04,o:.35},e:{s:.115,y:.3,r:.026,c:'#d8641c'}},
 // скумбрія: веретено, хвилясті смуги на спині, серпастий хвіст
 mack:{pat:3,c:['#1d6a78','#b4cfd2','#f6faf8'],fc:'#6f8f94',b:[[0,.008,.012,.01],[.07,.036,.04,.03],[.25,.076,.082,.056],[.45,.086,.096,.066],[.7,.056,.062,.04],[.9,.018,.018,.016],[1,.022,.022,.006]],d:[{a:.32,b:.46,h:[.085,.07,.02],w:.05},{a:.62,b:.72,h:[.06,.035,.015],w:.04},{a:.77,b:.9,h:[.018,.02,.014],w:.02}],a:[{a:.64,b:.74,h:[.055,.035,.015],w:.04},{a:.78,b:.9,h:[.018,.02,.014],w:.02}],t:fork(.15,.62,.45),p:{s:.24,y:.05,l:.1,w:.03,dn:.1},v:{s:.34,y:-.92,l:.07,w:.025,o:.3},e:{s:.1,y:.15,r:.021,c:'#d8dcc8'}}};
const FM=mat({side:T.DoubleSide,fish:1});
// ---------- поведінка ----------
let fsd=7;const frn=()=>{fsd=(fsd*16807)%2147483647;return fsd/2147483647},fr_=(a,b)=>a+frn()*(b-a);
function shoal(k,n,len,cfg){const small=len<.7,g=fishGeo(FISH[k],n>9),I=new T.InstancedMesh(g,FM,n),L=[];I.frustumCulled=false;CUR.root.add(I);g.setAttribute('aP',new T.InstancedBufferAttribute(new Float32Array(n),1).setUsage(T.DynamicDrawUsage));
 for(let i=0;i<n;i++){const c=fr_(.82,1.14);I.setColorAt(i,new T.Color(c*fr_(.96,1.04),c,c*fr_(.95,1.05)));L.push({p:V(cfg.x,cfg.y,cfg.z),d:V(fr_(-1,1),0,fr_(-1,1)).normalize(),w:V(0,0,1),o:V(fr_(-1,1)*cfg.s,fr_(-.5,.5)*cfg.s*.6,fr_(-1,1)*cfg.s),k:fr_(.75,1.25)*len,h:frn()*6,v:.2,sp:.2,tm:frn()*.15,sg:frn()<.5?-1:1,fe:0,ph:frn()*6,j:V(),st:0})}
 fishes.push({k,I,L,cfg,small,c:V(cfg.x,cfg.y,cfg.z),fl:V(0,0,1),al:0,sc:0})}
const _t=V(),_a=V(),_b=V(),_nf=V();
// сітка зайнятих місць: усе тверде, що намальоване під водою (каміння, хати, дахи, корчі, кораблі)
const CELL=.5;function occGrid(l){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const{cfg:c}of l.fishes){const a=c.R+c.s+14,b=c.R*1.4+c.s+14;x0=Math.min(x0,c.x-a);x1=Math.max(x1,c.x+a);z0=Math.min(z0,c.z-b);z1=Math.max(z1,c.z+b)}
 const nx=Math.ceil((x1-x0)/CELL),nz=Math.ceil((z1-z0)/CELL),ny=l==LOC.ocean?130:72,g=new Uint8Array(nx*ny*nz),set=(x,y,z)=>{const i=(x-x0)/CELL|0,j=-y/CELL|0,k=(z-z0)/CELL|0;if(x>x0&&z>z0&&y<=0&&i<nx&&j<ny&&k<nz)g[(k*nx+i)*ny+j]=1},A=V(),B=V(),C=V(),M=new T.Matrix4(),W=new T.Matrix4();
 l.root.updateMatrixWorld(true);l.root.traverse(o=>{if(!o.isMesh||!o.material.hard||o.material==MBED)return;const P=o.geometry.attributes.position,ix=o.geometry.index,n=ix?ix.count:P.count;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const br=o.geometry.boundingSphere;
  for(let q=0;q<(o.isInstancedMesh?o.count:1);q++){W.copy(o.matrixWorld);if(o.isInstancedMesh){o.getMatrixAt(q,M);W.multiply(M)}const r=br.radius*W.getMaxScaleOnAxis();A.copy(br.center).applyMatrix4(W);if(A.y-r>0||A.x+r<x0||A.x-r>x1||A.z+r<z0||A.z-r>z1)continue;if(r<.3){set(A.x,A.y,A.z);continue}
   for(let i=0;i<n;i+=3){A.fromBufferAttribute(P,ix?ix.getX(i):i).applyMatrix4(W);B.fromBufferAttribute(P,ix?ix.getX(i+1):i+1).applyMatrix4(W);C.fromBufferAttribute(P,ix?ix.getX(i+2):i+2).applyMatrix4(W);if(A.y>0&&B.y>0&&C.y>0)continue;
    const m=Math.ceil(Math.max(A.distanceTo(B),B.distanceTo(C),C.distanceTo(A))/(CELL*.8));if(m>400)continue;for(let u=0;u<=m;u++)for(let v=0;v<=m-u;v++){const a=u/m,b=v/m,c=1-a-b;set(A.x*a+B.x*b+C.x*c,A.y*a+B.y*b+C.y*c,A.z*a+B.z*b+C.z*c)}}}});
 l.occ=(x,y,z)=>{if(y>0)return false;const i=(x-x0)/CELL|0,j=-y/CELL|0,k=(z-z0)/CELL|0;return x>x0&&z>z0&&i<nx&&j<ny&&k<nz&&g[(k*nx+i)*ny+j]==1}}
const okF=(x,y,z,k)=>{if(y>-.12-.14*k||y<CUR.ground(x,z)+.08+.16*k)return false;const o=CUR.occ,r=.12+.16*k;return!(o(x,y,z)||o(x+r,y,z)||o(x-r,y,z)||o(x,y,z+r)||o(x,y,z-r)||o(x,y+r,z)||o(x,y-r,z))};
const TRY=[[0,0],[.45,0],[-.45,0],[0,.5],[.9,.15],[-.9,.15],[1.4,.3],[-1.4,.3],[0,1],[0,-.45],[2.1,.2],[-2.1,.2],[2.8,.2]];
// вільне місце біля точки: спершу поряд, далі ширшими колами
function freeAt(p,x,y,z,k){for(let i=0;i<90;i++){const r=i*.13,a=i*2.4,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,g=CUR.ground(X,Z)+.3+.2*k;for(const Y of[Math.max(y,g),Math.max(y,g)+1.2])if(okF(X,Y,Z,k)&&okF(X,Y,Z+k*.5,k)&&okF(X,Y,Z-k*.5,k)){p.set(X,Y,Z);return true}}return false}
function centre(s,t,me,o){const c=s.cfg;o.set(c.x+Math.cos(t*c.w)*c.R,c.y,c.z+Math.sin(t*c.w*1.3)*c.R*1.4);const R=s.small?(s.sc>0?9.5:0):2.6,dx=o.x-me.x,dz=o.z-me.z,d=Math.hypot(dx,dz);if(R&&d<R&&Math.abs(o.y-me.y)<R){const q=d>.2?R/d:0;if(q){o.x=me.x+dx*q;o.z=me.z+dz*q}else o.x=me.x+R}return o}
function updateFish(dt,t,me){if(!fishes.length)return;if(!CUR.occ){occGrid(CUR);for(const s of fishes)for(const f of s.L){centre(s,t,me,_b);if(!freeAt(f.p,_b.x+f.o.x,_b.y+f.o.y,_b.z+f.o.z,f.k))freeAt(f.p,s.cfg.x,s.cfg.y+2,s.cfg.z,f.k)}}
 for(const s of fishes){centre(s,t,me,s.c);const far=s.L[0].p.distanceTo(me)>58&&s.c.distanceTo(me)>58;s.I.visible=!far;if(far)continue;s.al-=dt;s.sc-=dt;const ap=s.I.geometry.attributes.aP,calm=s.small?3.3:1.7;
  s.L.forEach((f,i)=>{const k=f.k;f.fe-=dt;f.tm-=dt;
   if(f.tm<0){f.tm=.1+frn()*.06;const q=f.p.distanceTo(me);
    // переляк: найближчі рвуться геть, решта косяка підхоплює
    if(q<calm&&f.fe<.8){f.fe=s.small?fr_(1.3,2.1):1.2;if(s.al<=0){const a=Math.atan2(f.p.z-me.z,f.p.x-me.x)+fr_(-.5,.5);s.fl.set(Math.cos(a),0,Math.sin(a))}s.al=.7;s.sc=7;f.j.set(fr_(-1,1),fr_(-.5,.6),fr_(-1,1))}
    else if(s.small&&s.al>0&&f.fe<0&&q<7.5&&frn()<.45){f.fe=fr_(.9,1.7);f.j.set(fr_(-1,1),fr_(-.4,.5),fr_(-1,1))}
    if(f.fe>0){_a.copy(f.p).sub(me);_a.y*=.4;_a.normalize().multiplyScalar(.75).addScaledVector(s.fl,.7).addScaledVector(f.j,.42);f.sp=s.small?1.1+2.9*Math.min(1,f.fe):1.5*Math.min(1,f.fe+.3)}
    else{_a.set(s.c.x+f.o.x+Math.sin(t*.4+f.h)*.5,s.c.y+f.o.y+Math.sin(t*.3+f.h)*.3,s.c.z+f.o.z);const g=CUR.ground(_a.x,_a.z)+.35+.3*k;if(_a.y<g)_a.y=g;_a.sub(f.p);const d=_a.length();f.sp=Math.min(s.small?1.5:1.1,.12+d*.45);if(d>24&&q>17&&(f.st+=.12)>1){f.st=0;freeAt(f.p,s.c.x+f.o.x,s.c.y+f.o.y,s.c.z+f.o.z,k)}if(d<.5)_a.addScaledVector(f.d,.5)}
    _a.normalize();_a.y=clamp(_a.y*.7,-.45,.45);const y0=Math.atan2(_a.x,_a.z),e0=_a.y,n1=.5*k+.3,n2=.5*k+(f.fe>0?1.5:.9);let hit=0;
    for(const[a,e]of TRY){const y=y0+a*f.sg,E=clamp(e0+e,-.8,1.1),c=Math.cos(E),X=Math.sin(y)*c,Y=Math.sin(E),Z=Math.cos(y)*c;if(okF(f.p.x+X*n1,f.p.y+Y*n1,f.p.z+Z*n1,k)&&okF(f.p.x+X*n2,f.p.y+Y*n2,f.p.z+Z*n2,k)){f.w.set(X,Y,Z);hit=1;break}}
    if(!hit){f.w.set(-f.d.x,.25,-f.d.z).normalize();f.sp=Math.min(f.sp,.25)}}
   // поворот плавний, швидкість залежить від того, чи риба вже дивиться куди пливе
   const cs=f.d.dot(f.w);_nf.copy(f.w);if(cs<-.3){_nf.set(f.d.z*f.sg,f.w.y,-f.d.x*f.sg)}f.d.lerp(_nf,1-Math.exp(-dt*(f.fe>0?8:2.8)/Math.sqrt(Math.max(.4,k)))).normalize();f.v+=(f.sp*(.35+.65*Math.max(0,cs))-f.v)*Math.min(1,dt*(f.fe>0?7:1.6));
   const h=.5*k+.04;_nf.copy(f.p).addScaledVector(f.d,f.v*dt);
   if(okF(_nf.x+f.d.x*h,_nf.y+f.d.y*h,_nf.z+f.d.z*h,k)){f.p.copy(_nf);f.bk=0}else{f.v*=Math.exp(-dt*9);f.tm=Math.min(f.tm,.03);f.bk=(f.bk||0)+dt;_nf.copy(f.p).addScaledVector(f.d,-dt*(.35+k*.3));if(okF(_nf.x-f.d.x*h,_nf.y,_nf.z-f.d.z*h,k))f.p.copy(_nf);if(f.bk>2.5&&f.p.distanceTo(me)>9){f.bk=0;freeAt(f.p,s.c.x+f.o.x,s.c.y+f.o.y,s.c.z+f.o.z,k)}}
   f.ph+=dt*(2.6+f.v*(k<.7?9:5))/Math.sqrt(Math.max(.18,k))*.8;ap.array[i]=f.ph%6.28318;
   _o.position.copy(f.p);_o.scale.setScalar(k);_t.copy(f.p).add(f.d);_o.lookAt(_t);_o.updateMatrix();s.I.setMatrixAt(i,_o.matrix)});ap.needsUpdate=true;s.I.instanceMatrix.needsUpdate=true}}

shoal('bleak',26,.2,{x:cx(-6),y:-1.5,z:-8,s:1.3,R:7,w:.13});shoal('bleak',24,.18,{x:cx(-36),y:-2,z:-38,s:1.3,R:8,w:.11});shoal('roach',12,.36,{x:cx(-16),y:-2.3,z:-17,s:1.7,R:6,w:.09});shoal('roach',10,.4,{x:cx(8),y:-2,z:9,s:1.6,R:5,w:.1});
shoal('perch',7,.5,{x:cx(-31),y:-3.2,z:-30,s:2.2,R:5,w:.08});shoal('perch',6,.46,{x:BOAT.x-1.5,y:-2.1,z:BOAT.z-3,s:1.4,R:1.6,w:.12});shoal('cat',2,1.7,{x:PIT.x,y:-7.6,z:PIT.z,s:2.4,R:4,w:.07});
