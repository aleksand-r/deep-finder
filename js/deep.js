// Мешканці й рослини глибини: світні медузи, вудильник, актинії, холодноводні корали. Розставляє їх ocean.js.
const DEEPL=(()=>{const TAU=Math.PI*2,ND=T.CustomBlending;
// ніщо живе не заходить у кабіну: точки ближче за 1,7 м відсуваються від скла (у світових координатах)
const PUSH='vec3 pushOff(vec3 w){vec3 e=w-cameraPosition;float l=max(length(e),.01);return w+e/l*max(0.,1.75-l)*.9;}';
// ---------- медузи ----------
// aJ: x частина (0 купол, 1 стрічка, 2 нитка), y відстань від купола вниз, z кут навколо осі, w край купола
function jellyGeo({arms,armL,armW,th,thL,seg=20}){const P=[],N=[],J=[],I=[],v=(x,y,z,n,a,b,c,d)=>{P.push(x,y,z);N.push(...n);J.push(a,b,c,d);return P.length/3-1};
 // купол: зовнішня стінка від маківки до краю, далі край загинається всередину
 const pr=[[0,.40],[.12,.392],[.24,.36],[.35,.30],[.43,.215],[.480,.12],[.500,.03],[.492,-.035],[.462,-.050],[.43,.0],[.36,.10],[.25,.18],[.12,.215],[0,.22]],M=40,o=0;
 pr.forEach(([r,y],i)=>{const a=pr[Math.max(0,i-1)],b=pr[Math.min(pr.length-1,i+1)],tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty),nr=-ty/l,ny=tx/l,e=sstep(.05,-.03,y)*(r>.4?1:0);for(let j=0;j<M;j++){const t=j/M*TAU,k=r*(1+.035*Math.cos(t*10)*e);v(Math.cos(t)*k,y-.025*e*Math.cos(t*10),Math.sin(t)*k,[Math.cos(t)*nr,ny,Math.sin(t)*nr],0,i/(pr.length-1),t,sstep(.3,0,y)*Math.min(1,r*2.2))}
  if(i)for(let j=0;j<M;j++){const q=o+i*M+j,s=o+i*M+(j+1)%M;I.push(q-M,s-M,q,s-M,s,q)}});
 // ротові лопаті: широкі стрічки з рюшами
 for(let k=0;k<arms;k++){const a=k/arms*TAU+.4,c=Math.cos(a),s=Math.sin(a),n=34,q=P.length/3;for(let i=0;i<=n;i++){const t=i/n,w=armW*(.35+1.1*Math.sin(Math.min(1,t*1.5+.12)*Math.PI*.62))*Math.pow(1-t,.55)+.004,y=.17-t*armL,r=.10+.04*Math.sin(t*5+k);for(const u of[-1,-.5,0,.5,1]){const f=Math.sin(t*armL*11+u*2.2+k)*.055*Math.abs(u)*(1-t*.6);v(c*(r+f)-s*w*u,y+Math.abs(u)*.02,s*(r+f)+c*w*u,[c,.1,s],1,t*armL,a,Math.abs(u))}if(i)for(let j=0;j<4;j++){const b=q+i*5+j;I.push(b-5,b-4,b,b-4,b+1,b)}}}
 // нитки від краю
 for(let k=0;k<th;k++){const a=(k+.5*(k%2)*.3)/th*TAU,L=thL*(.62+.38*Math.abs(Math.sin(k*2.7+1))),q=P.length/3;for(let i=0;i<=seg;i++){const t=i/seg,r=.013*(1-t*.75),x=Math.cos(a)*.465,z=Math.sin(a)*.465,y=-.03-t*L;for(let j=0;j<3;j++){const b=j/3*TAU;v(x+Math.cos(b)*r,y,z+Math.sin(b)*r,[Math.cos(b),0,Math.sin(b)],2,t*L,a,t)}if(i)for(let j=0;j<3;j++){const b=q+i*3+j,d=q+i*3+(j+1)%3;I.push(b-3,d-3,b,d-3,d,b)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('aJ',new T.Float32BufferAttribute(J,4));g.setIndex(I);return g}
const JM=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:ND,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,uniforms:U,
 vertexShader:'attribute vec4 aJ;attribute vec2 iP;varying vec4 j;varying vec3 n,e,c;varying float d,ph;uniform float uT;'+PUSH+`void main(){j=aJ;vec3 p=position;float t=uT*iP.y+iP.x,q=pow(.5+.5*sin(t),2.),ql=pow(.5+.5*sin(t-.9),2.);ph=t;
  // купол стискається, край підбирається; нитки йдуть за краєм із запізненням
  float w=aJ.x<.5?aJ.w:aJ.x<1.5?.1:exp(-aJ.y*.9);p.xz*=1.-.27*q*w;p.y+=(aJ.x<.5?.07*q*aJ.w:.07*q*w);
  if(aJ.x>.5){float l=aJ.y,g=1.-exp(-l*.55);p.y+=(ql-.4)*.10*g*sqrt(l);float a=aJ.z*(aJ.x>1.5?1.:.5);p.x+=g*(sin(uT*.55-l*.85+iP.x+a*.7)*.20+sin(uT*1.3-l*2.3+a*3.)*.055)*(.5+l*.22);p.z+=g*(cos(uT*.47-l*.75+iP.x*1.7+a*.9)*.20+cos(uT*1.1-l*2.6+a*2.)*.055)*(.5+l*.22);if(aJ.x>1.5)p.xz*=1.-.45*(1.-exp(-l*.6));}
  vec3 W=pushOff((modelMatrix*instanceMatrix*vec4(p,1.)).xyz);vec4 v=viewMatrix*vec4(W,1.);n=normalMatrix*mat3(instanceMatrix)*normal;e=-v.xyz;d=length(v.xyz);c=instanceColor;gl_Position=projectionMatrix*v;}`,
 fragmentShader:`uniform float uDens,uT,uTorch;varying vec4 j;varying vec3 n,e,c;varying float d,ph;void main(){vec3 E=normalize(e);float f=1.-abs(dot(normalize(n),E)),g=exp(-pow(d*uDens*.33,1.35))*smoothstep(62.,46.,d),to=smoothstep(.72,.97,E.z)*uTorch*.09/(1.+d*d*.012),a;vec3 k;
  if(j.x<.5){float cn=pow(abs(cos(j.z*8.)),26.)*smoothstep(.04,.2,j.y)*smoothstep(.56,.40,j.y),rm=smoothstep(.40,.54,j.y)*smoothstep(.72,.58,j.y),bd=rm*pow(abs(cos(j.z*10.)),8.),go=smoothstep(.62,.8,j.y)*(.5+.5*sin(j.z*4.));
   k=c*(.32+.9*pow(f,1.6)+.55*cn+.55*rm)+mix(c,vec3(1.),.55)*(bd*1.5*(.55+.45*sin(uT*2.4+j.z*3.))+go*.35);a=.13+.55*pow(f,1.7)+.30*cn+.34*rm+.2*go;}
  else if(j.x<1.5){k=mix(c,vec3(1.,.9,.95),.25)*(.5+.55*f+.4*j.w);a=(.30+.34*j.w)*smoothstep(-.1,.25,j.y);}
  // вогники біжать нитками вниз
  else{float r=pow(max(0.,sin(j.y*2.1-uT*1.5+j.z*5.)),14.);k=c*(.62+.3*(1.-j.w))+mix(c,vec3(1.),.5)*r*1.5;a=.50*(1.-.55*j.w)+.45*r;}
  k*=.85+to*1.6;a=min(1.,a*(1.+to));gl_FragColor=vec4(k,a*g);
  #include <colorspace_fragment>
 }`});
let G1=null,G2=null,MJ=null;
// L: {x,y,z,s, c колір, big довгі щупальця}. Малюються лише ті, що поруч: далі вода все одно непрозора
function jellies(root,L){MJ=MJ||JM();G1=G1||jellyGeo({arms:4,armL:1.1,armW:.10,th:20,thL:1.7,seg:12});G2=G2||jellyGeo({arms:5,armL:3.1,armW:.15,th:30,thL:6.6,seg:30});
 const pos=L.map(j=>V(j.x,j.y,j.z)),q=V(),S=[G1,G2].map((g,b)=>{const A=L.map((j,i)=>i).filter(i=>!!L[i].big==!!b),m=new T.InstancedMesh(g.clone(),MJ,A.length),P=new T.InstancedBufferAttribute(new Float32Array(A.length*2),2);m.geometry.setAttribute('iP',P);m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(A.length*3),3);m.frustumCulled=false;m.renderOrder=4;root.add(m);return{A,m,P}});
 return{pos,tick(t){for(const{A,m,P}of S){let n=0;for(const i of A){const j=L[i],o=pos[i],w=j.big?.85:1.25,h=w*t+i*2.1,R=j.big?4:3;o.set(j.x+Math.sin(t*.05+i*1.3)*R,j.y+Math.sin(t*.13+i)*1.3-Math.cos(h)*.10*j.s,j.z+Math.cos(t*.043+i*2.1)*R);
   // біля скла медуза м'яко відпливає вбік
   q.copy(o).sub(cam.position);const d=q.length(),k=1.7+j.s*.9;if(d<k)o.addScaledVector(q,(k-d)/Math.max(d,.05));if(d>62)continue;
   _o.position.copy(o);_o.rotation.set(Math.sin(t*.21+i)*.20,i,Math.cos(t*.17+i)*.20);_o.scale.setScalar(j.s);_o.updateMatrix();m.setMatrixAt(n,_o.matrix);m.setColorAt(n,j.c);P.setXY(n,i*2.1,w);n++}
  m.count=n;m.visible=n>0;m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=P.needsUpdate=true}}}}
// ---------- вудильник ----------
// Шкіра одним полотном: горло, внутрішня щока, губа, голова, тулуб, хвіст. Паща справжня, порожня всередині, зуби ростуть із губи.
const LUR=[0,.60,.66];
const AM=(()=>{const m=mat({clean:1,side:T.DoubleSide}),f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);
 s.vertexShader='attribute vec3 aF;varying vec3 vF;\n'+s.vertexShader.replace('vO=position;',`vO=position;vF=aF;{float T=uT+modelMatrix[3].x*.7;
  // щелепа повільно розтуляється довкола суглоба, зябра дихають, хвіст веде вбік
  float an=aF.x*(.05+.13*(.5+.5*sin(T*.9))),cy=cos(an),sy=sin(an);vec2 h=transformed.yz-vec2(-.03,.06);transformed.yz=vec2(-.03,.06)+vec2(cy*h.x-sy*h.y,sy*h.x+cy*h.y);
  transformed.x*=1.+.025*sin(T*1.8)*smoothstep(.35,.0,abs(position.z-.02));float b=clamp(.02-position.z,0.,1.);transformed.x+=sin(T*2.3+position.z*4.5)*b*b*.42;
  if(aF.y>1.5&&aF.y<2.5)transformed+=vec3(0.,sin(T*3.1+aF.z*2.2)*.035*aF.z,cos(T*2.7+aF.z*3.)*.03*aF.z);}`);
 s.fragmentShader='varying vec3 vF;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float wr=0.;if(vF.y<.5){float a=texture2D(uNoi,vO.zy*1.3+vO.x*.9).r,b=texture2D(uNoi,vO.xy*4.7+vO.z*3.9).r,c=texture2D(uNoi,vO.zx*13.+vO.y*11.).r;diffuseColor.rgb*=.62+.55*smoothstep(.25,.75,a);diffuseColor.rgb*=.80+.34*b;wr=smoothstep(.60,.74,c*.6+b*.4);diffuseColor.rgb*=1.-.35*smoothstep(.42,.30,c);diffuseColor.rgb+=diffuseColor.rgb*wr*.9;}`)
  .replace('gl_FragColor=vec4(col,',`{vec3 L=vec3(${LUR.map(v=>v.toFixed(2)).join()})-vO;float l=length(L);vec3 wN=inverseTransformDirection(normal,viewMatrix);float ex=exp(-dist*uDens*.6);
   float gl=vF.y>2.5?1.:vF.y>.5?.45:.22+.3*wr;col+=vec3(1.,.95,.85)*(pow(max(0.,dot(wN,-rd)),vF.y>2.5?60.:18.)*.5+pow(max(0.,dot(normalize(wN),normalize(-rd+vec3(0.,.8,0.)))),30.)*.35)*uTorch*.085*gl*smoothstep(uCn.x,uCn.y,normalize(vViewPosition).z)/(1.+dist*dist*.03)*(vF.y<.5?1.-smoothstep(.0,.6,vF.z):1.);
   col+=diffuseColor.rgb*vec3(.30,1.,.82)*(.75+.25*sin(uT*3.))*.55/(.10+l*l*2.4)*ex*(1.-.7*vF.z*step(vF.y,.5));}
   gl_FragColor=vec4(col,`)};m.hard=false;m.customProgramCacheKey=()=>'aq-angler';return m})();
function anglerGeo(){const P=[],C=[],F=[],I=[],v=(p,c,f)=>{P.push(...p);C.push(c.r,c.g,c.b);F.push(...f);return P.length/3-1};
 const ring=(x,u,d,z0,zu,zd,y0=0,e=1)=>a=>{const c=Math.cos(a),s=Math.sin(a),k=Math.pow(Math.abs(s),.75);return[Math.sign(c)*Math.pow(Math.abs(c),e)*x,y0+(s>0?u:d)*s,z0+(s>0?zu:zd)*k]};
 // ключові перерізи від горла до хвоста; губа = 3
 const K=[ring(.02,.02,.02,-.10,0,0,-.05),ring(.16,.09,.12,-.02,.05,.06,-.05),ring(.265,.125,.205,.135,.165,.255,-.03,.85),ring(.300,.150,.235,.150,.200,.300,-.03,.85),ring(.345,.225,.285,.100,.195,.275,-.02,.9),ring(.372,.345,.335,.010,.100,.170,-.01),ring(.365,.425,.360,-.105,-.02,.02),ring(.300,.400,.325,-.250,0,0),ring(.190,.275,.230,-.385,0,0,.01),ring(.095,.165,.130,-.500,0,0,.02),ring(.042,.105,.080,-.590,0,0,.025),ring(.012,.085,.065,-.640,0,0,.025)];
 const n=78,m=60,cv=[...Array(m)].map((_,j)=>new T.CatmullRomCurve3(K.map(k=>V(...k(j/m*TAU))),false,'centripetal')),LIP=3/(K.length-1);
 const jaw=(a,t)=>sstep(-.05,-.75,Math.sin(a))*(t<LIP?sstep(.0,LIP*.8,t):1-sstep(LIP,LIP+.30,t));
 const back=lin('#35281f'),bel=lin('#5a463c'),gum=lin('#5a1f22'),thr=lin('#0c0405'),lipc=lin('#241815');
 for(let i=0;i<=n;i++)for(let j=0;j<m;j++){const t=i/n,a=j/m*TAU,p=cv[j].getPoint(t),s=Math.sin(a),c=t<LIP?thr.clone().lerp(gum,sstep(.05,LIP*.92,t)):bel.clone().lerp(back,sstep(-.75,.15,s+.25*noise(p.x*5,p.z*5)));
  if(t>LIP)c.lerp(lipc,.7*(1-sstep(LIP,LIP+.05,t)));
  // бугриста шкіра, складка зябер
  const out=t>LIP+.02?1:0,b=out*(.012*noise(p.x*9+p.y*7,p.z*9)+.006*noise(p.x*23,p.z*23+p.y*19));p.x*=1+b*2.4;p.y*=1+b*2.4;
  v([p.x,p.y,p.z],c,[jaw(a,t),0,t<LIP?1-t/LIP:0]);if(i){const q=i*m+j,r=i*m+(j+1)%m;I.push(q-m,q,r-m,r-m,q,r)}}
 // зуби: довгі тонкі, загнуті всередину; корінь сидить у губі
 const T0=lin('#9a8b6e'),T1=lin('#f3efdf');const tooth=(a,L,r,lean)=>{const at=a=>cv[Math.round(a/TAU*m+m)%m].getPoint(LIP-.012),b=at(a),up=Math.sin(a)<0?1:-1,o=P.length/3,N=7,M=6,w=jaw(a,LIP),dir=V(-b.x*.35+lean,up,-.22);b.y-=up*.022;for(let i=0;i<=N;i++){const t=i/N,k=r*Math.pow(1-t,.8)+.0006,cx=b.x+dir.x*L*t,cy=b.y+up*L*t,cz=b.z+dir.z*L*t*t*1.5;for(let j=0;j<M;j++){const e=j/M*TAU;v([cx+Math.cos(e)*k,cy,cz+Math.sin(e)*k],T0.clone().lerp(T1,sstep(0,.45,t)),[w,3,0]);if(i){const q=o+i*M+j,s=o+i*M+(j+1)%M;I.push(q-M,q,s-M,s-M,q,s)}}}};
 for(let i=0;i<13;i++){const u=(i+.5)/13,a=Math.PI*(1.10+.80*u),k=i%3==1?1:i%3?.62:.42;tooth(a,.09+.15*k*(.6+.4*Math.sin(u*Math.PI)),.0125,Math.sin(i*4.1)*.12)}
 for(let i=0;i<12;i++){const u=(i+.5)/12,a=Math.PI*(.09+.82*u),k=i%3==0?1:i%3==1?.5:.72;tooth(a,.06+.12*k*(.6+.4*Math.sin(u*Math.PI)),.0105,Math.sin(i*3.3)*.12)}
 // віялові плавці з променями: base центр, ax вісь основи, dir напрям росту
 const fan=(b,ax,dir,w,L,ang,R,id=1,cur=0)=>{const A=V(...ax).normalize(),D=V(...dir).normalize(),X=A.clone().cross(D).normalize(),o=P.length/3,nu=R*4,nv=9,c1=lin('#2a1e1a'),c2=lin('#7a5b4a');for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu*2-1,t=j/nv,ry=Math.abs(Math.cos((i/4)*Math.PI)),l=L*(.80+.20*Math.cos(u*1.2))*(1-.13*(1-ry)*t),q=V(...b).addScaledVector(A,u*w*.5+Math.sin(u*ang)*l*t).addScaledVector(D,Math.cos(u*ang)*l*t).addScaledVector(X,(ry-.5)*.010*(1-t)+cur*t*t*L);v([q.x,q.y,q.z],c1.clone().lerp(c2,ry*.75*(1-t*.3)+.1),[0,id,t]);if(i&&j){const q=o+i*(nv+1)+j,k=q-nv-1;I.push(k-1,q-1,k,k,q-1,q)}}};
 fan([0,.025,-.615],[0,1,0],[0,0,-1],.13,.30,.62,9);fan([0,.300,-.36],[0,.45,-1],[0,1,-.55],.18,.17,.35,7);fan([0,-.215,-.39],[0,-.45,-1],[0,-1,-.6],.13,.14,.35,5);
 for(const s of[-1,1])fan([s*.335,-.06,-.16],[0,1,.12],[s*.75,-.05,-.85],.09,.17,.55,7,2,s*.12);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setAttribute('aF',new T.Float32BufferAttribute(F,3));g.setIndex(I);g.computeVertexNormals();
 // маленькі очі в шкірястих повіках
 const L=[g.toNonIndexed()],add=(q,f)=>{const n=q.attributes.position.count,A=new Float32Array(n*3);for(let i=0;i<n;i++)A.set(f,i*3);q.setAttribute('aF',new T.BufferAttribute(A,3));q.deleteAttribute('uv');L.push(q)};
 for(const s of[-1,1]){const j=Math.round((s>0?.150:.350)*m),e=cv[j].getPoint(LIP+.145),nr=V(s*.80,.40,.62).normalize(),b=e.clone().addScaledVector(nr,-.004),r=[Math.asin(-nr.y),Math.atan2(nr.x,nr.z),0];
  add(part(new T.TorusGeometry(.040,.016,10,22),'#3a2a22',[b.x,b.y,b.z],r,[1,1,.8]),[0,0,0]);add(part(sph(.036,18,14),(x,y,z)=>{const d=V(x,y,z).sub(b).normalize().dot(nr);return d>.90?lin('#020304'):d>.62?lin('#8fc7b4'):lin('#1a2422')},[b.x,b.y,b.z],r,[1,1,.75]),[0,3,0])}
 return joinF(L)}
const joinF=L=>{const o=new T.BufferGeometry();for(const[k,s]of[['position',3],['normal',3],['color',3],['aF',3]]){const n=L.reduce((a,g)=>a+g.attributes[k].array.length,0),A=new Float32Array(n);let i=0;for(const g of L){A.set(g.attributes[k].array,i);i+=g.attributes[k].array.length}o.setAttribute(k,new T.BufferAttribute(A,s))}return o};
let AG=null;
function angler(root,GLOW,ADD){AG=AG||anglerGeo();const g=new T.Group(),b=new T.Mesh(AG,AM);
 // вудка гойдається окремо: стрижень від чола, наприкінці світна принада з вусиками
 const rod=new T.Group(),o=V(0,.375,.02),W=a=>[a[0]-o.x,a[1]-o.y,a[2]-o.z],tip=W(LUR);rod.position.copy(o);
 const pole=part(tubeP([[0,-.03,0],[0,.16,.05],[0,.33,.22],[0,.36,.45],[0,tip[1]+.05,tip[2]-.03],tip],.011,34,7),(x,y,z)=>lin('#4a362c').lerp(lin('#8a6f5e'),sstep(.1,.7,z)));{const n=pole.attributes.position.count,A=new Float32Array(n*3);for(let i=0;i<n;i++)A[i*3+1]=1;pole.setAttribute('aF',new T.BufferAttribute(A,3));pole.deleteAttribute('uv')}
 const L=[part(sph(.040,16,12),(x,y,z)=>lin('#a8fff0').lerp(lin('#ffffff'),.4),tip,[0,0,0],[1,1.25,1])];for(let i=0;i<7;i++){const a=i*.9,c=Math.cos(a),s=Math.sin(a);L.push(part(tubeP([[tip[0]+c*.02,tip[1]-.03,tip[2]+s*.02],[tip[0]+c*.05,tip[1]-.08,tip[2]+s*.05],[tip[0]+c*.045,tip[1]-.13-.02*(i%3),tip[2]+s*.045]],.0032,8,4),(x,y)=>lin('#5fe0cc').multiplyScalar(.7)))}
 const h=new T.Mesh(new T.PlaneGeometry(1.25,1.25),new T.ShaderMaterial({...ADD,uniforms:U,vertexShader:'varying vec2 v;varying float d;void main(){v=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);d=length(p.xyz);p.xy+=position.xy;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uDens,uT;varying vec2 v;varying float d;void main(){float r=max(0.,1.-length(v));gl_FragColor=vec4(vec3(.35,1.,.85)*(pow(r,3.)*.75+pow(r,9.)*.6)*(.75+.25*sin(uT*3.))*exp(-d*uDens*.5),0.);}'}));h.position.set(...tip);h.renderOrder=6;
 rod.add(new T.Mesh(pole,AM),new T.Mesh(merge(L),GLOW),h);g.add(b,rod);g.scale.setScalar(1.35);root.add(g);
 return{g,tick(t,i){rod.rotation.set(Math.sin(t*1.3+i)*.07+Math.pow(Math.max(0,Math.sin(t*.7+i*2)),12)*Math.sin(t*14)*.05,0,Math.sin(t*.9+i*1.7)*.11)}}}
// ---------- кістяк кита ----------
// Кожна кістка будується над рівнем піску y=0, а потім усі точки піднімаються на справжню висоту дна під ними,
// тож за будь-якого рельєфу кістка торкається піску там, де мала б, і ніщо не висить.
function whaleFall(F){const L=[],H=Math.PI/2,ca=Math.cos(F.a),sa=Math.sin(F.a),ax=z=>.45*Math.sin(z*.24+.5);
 const col=(x,y,z)=>{const n=noise(x*1.1+3,z*1.1+y),m=noise(x*5,z*5+y*6),k=lin('#cfc5a8').lerp(lin('#94855f'),clamp(.45+n*1.1,0,1)).lerp(lin('#5d5a44'),.75*sstep(.40,-.05,y+.12*m));if(noise(x*2.3+9,z*2.3+y*2)>.42)k.lerp(lin('#7c3b2c'),.35);return k.multiplyScalar(.78+.30*m+.12*noise(x*17,z*17+y*15))},B=[col,.16,0];
 const add_=(g,p,r,s)=>L.push(Q(g,B,p,r,s));
 // кістка-трубка зі змінною товщиною: r(t) від 0 до 1, fl сплющення
 const bone=(pts,r,n=20,m=8,fl=1)=>{const c=new T.CatmullRomCurve3(pts.map(a=>V(...a)),false,'centripetal'),g=new T.TubeGeometry(c,n,1,m),P=g.attributes.position,q=V(),d=V();for(let i=0;i<=n;i++){const t=i/n,o=c.getPointAt(t),k=Math.max(.004,r(t)*(1+.10*noise(o.x*3+i,o.z*3)));for(let j=0;j<=m;j++){const e=i*(m+1)+j;d.fromBufferAttribute(P,e).sub(o).multiplyScalar(k);d.z*=fl;P.setXYZ(e,o.x+d.x,o.y+d.y,o.z+d.z)}}
  // торці закриті
  const I=[...g.index.array],v=[];for(const[i,s]of[[0,1],[n,-1]])for(let j=1;j<m-1;j++){const b=i*(m+1);s>0?v.push(b,b+j,b+j+1):v.push(b,b+j+1,b+j)}g.setIndex(I.concat(v));g.computeVertexNormals();return g};
 // пластинчастий відросток від a до b: еліпс, що звужується
 const wing=(a,b,w0,w1,th)=>{const o=V(...a),e=V(...b),d=e.clone().sub(o).normalize(),u=V(0,0,1),w=d.clone().cross(u).normalize(),R=[];for(let i=0;i<=5;i++){const t=i/5,k=lerp(w0,w1,t)*(i==5?.55:1),p=o.clone().lerp(e,t);R.push([[p.x,p.y,p.z],[u.x*k,u.y*k,u.z*k],[w.x*th*(1-.4*t),w.y*th*(1-.4*t),w.z*th*(1-.4*t)]])}R.push([[e.x,e.y,e.z],[0,0,.002],[.002,0,0]]);return loft(R,10)};
 // хребець: котушка з увігнутими торцями, поперечні відростки лежать на піску, гребінь дивиться вгору
 const vert=(x,y,z,r,l,ry,rz,big)=>{const G=[loft([[[0,0,-l*.42],[.02,0,0],[0,.02,0]],[[0,0,-l*.46],[r*.75,0,0],[0,r*.72,0]],[[0,0,-l*.5],[r*1.04,0,0],[0,r,0]],[[0,0,-l*.40],[r*1.05,0,0],[0,r*1.02,0]],[[0,0,0],[r*.84,0,0],[0,r*.82,0]],[[0,0,l*.40],[r*1.05,0,0],[0,r*1.02,0]],[[0,0,l*.5],[r*1.04,0,0],[0,r,0]],[[0,0,l*.46],[r*.75,0,0],[0,r*.72,0]],[[0,0,l*.42],[.02,0,0],[0,.02,0]]],18)];if(big>.12){for(const s of[-1,1])G.push(wing([s*r*.7,0,0],[s*(r+big*.95),-r*.25,.05],l*.36,l*.26,r*.20));G.push(wing([0,r*.7,0],[.02,r+big*.62,.10],l*.34,l*.20,r*.17))}const e=new T.Euler(0,ry,rz);for(const g of G){g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(e).setPosition(x,y,z));add_(g)}};
 for(let i=0;i<27;i++){const z=-6.7+i*.60,k=i<3?.72+.09*i:1-Math.max(0,i-9)/20,r=.10+.20*k;if(i==22||i==25)continue;vert(ax(z)+rr(-.03,.03),r*.42,z,r,i<3?.34:.50*(.55+.45*k),Math.cos(z*.24+.5)*.108+rr(-.05,.05),rr(-.10,.10)+(i>19?rr(-.4,.4):0),k*.72*(i<3?.5:1))}
 // два хребці відкотились убік
 vert(1.35,.09,6.3,.16,.32,1.1,.5,.2);vert(-1.1,.07,7.9,.13,.28,-.7,1.2,0);
 // ребра: корінь у хребці під піском, дуга вгору й досередини; три зламані
 const RB=[.62,.84,.97,1,1,.98,.94,.88,.80,.70,.58,.46];
 for(let i=0;i<12;i++){const z=-5.3+i*.66,k=RB[i];for(const s of[-1,1]){if(i==4&&s>0||i==8&&s<0)continue;const cut=i==2&&s>0?.58:i==7&&s>0?.45:i==10&&s<0?.5:1,X=ax(z),l=rr(-.10,.10),b=rr(.30,.55),P=[[X+s*.16,.12,z],[X+s*.75*k,.03,z+.05],[X+s*1.55*k,.42*k,z+.12],[X+s*2.05*k,1.25*k,z+.22+l],[X+s*(2.02+l)*k,2.15*k,z+.36+l],[X+s*(1.55+l)*k,2.95*k,z+b+l],[X+s*(.98+l)*k,3.38*k,z+b+.12+l]],c=new T.CatmullRomCurve3(P.map(a=>V(...a)),false,'centripetal'),pts=[...Array(9)].map((_,q)=>c.getPointAt(q/8*cut).toArray());add_(bone(pts,t=>{const u=t*cut;return(.062+.045*Math.sin(Math.min(1,u*1.25)*Math.PI*.8))*(u>.8?1-(u-.8)*2.6:1)*(.75+.25*k)},26,8,1.35))}}
 // ребра, що впали, лежать у піску поруч
 for(const[x,z,a,l]of[[2.7,-1.6,.5,1.15],[-2.9,1.4,2.5,1.05],[3.0,2.6,1.9,.8],[-2.6,-4.2,-.5,.7]]){const c=Math.cos(a),s=Math.sin(a),P=[[-1.25,.35],[-.75,-.02],[0,-.20],[.75,-.05],[1.30,.38]].map(([u,v],i)=>[x+(u*c-v*s)*l,.045+.02*(i%2),z+(u*s+v*c)*l]);add_(bone(P,t=>.045+.05*Math.sin((t*.8+.15)*Math.PI),22,8))}
 // лопатка й плавець: плечова, дві передпліччя, фаланги віялом
 for(const s of[-1,1]){const X=s*2.75,Z=-5.0+s*.5;add_(loft([[[X,.10,Z],[.10,0,0],[0,.10,0]],[[X+s*.12,.08,Z-.25],[.16,0,0],[0,.07,0]],[[X+s*.30,.06,Z-.62],[.50,0,.10],[0,.05,0]],[[X+s*.36,.05,Z-.92],[.62,0,.14],[0,.035,0]],[[X+s*.38,.04,Z-1.0],[.5,0,.12],[0,.01,0]]],20));
  add_(bone([[X+s*.05,.10,Z+.12],[X+s*.18,.09,Z+.38],[X+s*.30,.09,Z+.62]],t=>.12-.05*Math.sin(t*Math.PI),10,10));for(const d of[0,1])add_(bone([[X+s*(.30+d*.14),.07,Z+.74-d*.06],[X+s*(.52+d*.16),.06,Z+1.12-d*.08],[X+s*(.70+d*.20),.06,Z+1.48-d*.10]],t=>.065-.022*Math.sin(t*Math.PI),10,8));
  for(let f=0;f<4;f++){let x=X+s*(.72+f*.10),z=Z+1.62-f*.06;const a=.45+f*.22;for(let q=0;q<5-Math.abs(f-1);q++){const l=.20-q*.022,x2=x+s*Math.sin(a+q*.06)*l,z2=z+Math.cos(a+q*.06)*l;add_(bone([[x,.035,z],[(x+x2)/2,.035,(z+z2)/2],[x2,.032,z2]],t=>.034-.004*q-.012*Math.sin(t*Math.PI),5,6));x=x2+s*Math.sin(a)*.05;z=z2+Math.cos(a)*.05}}}
 // череп: мозкова частина, виличні дуги з очницями, дві довгі верхньощелепні кістки, вигнуті нижні щелепи
 {const X=ax(-7.2)-.1,Z=-7.55,at=(x,y,z)=>[X+x,y,Z+z],l=(R,n=24)=>add_(rough(loft(R.map(([c,u,v,k])=>[at(...c),u,v,k||1]),n),.018));
  l([[[0,.42,.42],[.05,0,0],[0,.05,0]],[[0,.42,.36],[.34,0,0],[0,.26,0]],[[0,.46,.12],[.78,0,0],[0,.48,0]],[[0,.50,-.25],[.86,0,0],[0,.56,0]],[[0,.50,-.70],[.70,0,0],[0,.46,0]],[[0,.46,-1.15],[.60,0,0],[0,.30,0]],[[0,.44,-1.35],[.05,0,0],[0,.05,0]]]);
  for(const s of[-1,1]){add_(sph(.13,12,9),at(s*.16,.36,.40));
   add_(bone([at(s*.55,.46,-.02),at(s*1.05,.44,.02),at(s*1.36,.26,.0),at(s*1.42,.02,-.08)],t=>.24-.08*t,14,12));add_(bone([at(s*.50,.62,-1.05),at(s*.98,.62,-1.18),at(s*1.30,.50,-1.02),at(s*1.36,.30,-.62),at(s*1.36,.16,-.22)],t=>.15-.045*Math.sin(t*Math.PI),18,10));
   l([[[s*.36,.52,-.72],[.05,0,0],[0,.04,0]],[[s*.38,.52,-.80],[.42,0,0],[0,.20,0]],[[s*.42,.60,-1.6],[.36,0,0],[0,.16,0]],[[s*.36,.62,-2.6],[.29,0,0],[0,.13,0]],[[s*.27,.50,-3.7],[.21,0,0],[0,.11,0]],[[s*.16,.28,-4.7],[.12,0,0],[0,.09,0]],[[s*.09,.10,-5.35],[.05,0,0],[0,.05,0]],[[s*.08,.05,-5.45],[.01,0,0],[0,.01,0]]],16);
   add_(bone([at(s*.10,.66,-.9),at(s*.10,.76,-1.7),at(s*.08,.75,-2.7),at(s*.06,.61,-3.7),at(s*.04,.36,-4.7),at(s*.03,.14,-5.4)],t=>.085-.05*t,22,8));
   add_(bone([at(s*1.50,.14,.22),at(s*1.78,.13,-.8),at(s*1.80,.12,-2.1),at(s*1.45,.11,-3.6),at(s*.80,.10,-4.9),at(s*.18,.09,-5.75)],t=>.21-.05*Math.sin(t*3.6)-.09*t,34,12));add_(wing(at(s*1.66,.20,-.55),at(s*1.60,.52,-.62),.20,.05,.06))}
  // темні отвори: очниця й ніздря
  for(const s of[-1,1])L.push(Q(sph(.20,14,10),['#1c1812',.05,0],at(s*.86,.44,-.62),[0,0,0],[.8,.75,1.35]));L.push(Q(sph(.10,12,8),['#1c1812',.05,0],at(0,.72,-1.35),[.2,0,0],[1,.5,3.2]))}
 // розсип дрібних уламків
 for(let i=0;i<34;i++){const x=rr(-3.4,3.4),z=rr(-9,9),a=rr(0,6.28),l=rr(.06,.22);add_(bone([[x-Math.cos(a)*l,.012,z-Math.sin(a)*l],[x,.022,z],[x+Math.cos(a)*l,.012,z+Math.sin(a)*l]],t=>.012+.022*l*5*Math.sin(t*Math.PI),5,6))}
 const g=merge(L),P=g.attributes.position,sm=(x,z)=>(ground(x,z)*2+ground(x+.5,z)+ground(x-.5,z)+ground(x,z+.5)+ground(x,z-.5))/6;
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),X=F.x+x*ca+z*sa,Z=F.z-x*sa+z*ca,k=sstep(.1,.9,y),h=lerp(ground(X,Z),sm(X,Z),k);P.setXYZ(i,X,h+y-.012,Z)}
 const N=g.attributes.normal,q=V();for(let i=0;i<N.count;i++){q.fromBufferAttribute(N,i);N.setXYZ(i,q.x*ca+q.z*sa,q.y,-q.x*sa+q.z*ca)}
 return add(g,mat({obj:1,side:T.DoubleSide}))}
// ---------- сад на дні ----------
// актинія: м'ясиста ніжка, диск і два вінці щупалець
function anemone(){const L=[part(lathe([[.0,0],[.20,.0],[.17,.05],[.125,.16],[.12,.28],[.15,.38],[.185,.42],[.17,.445],[.10,.43],[0,.40]],24),(x,y,z)=>lin('#e8cdb8').multiplyScalar(y>.4?.35:(.30+.9*y)*(.62+.38*Math.abs(Math.sin(Math.atan2(z,x)*6)))*(.8+.4*noise(x*14,z*14+y*11))))];for(const[n,r,h,o]of[[17,.165,.44,0],[12,.115,.34,.2]])for(let i=0;i<n;i++){const a=i/n*TAU+o,c=Math.cos(a),s=Math.sin(a),k=.85+.25*Math.sin(i*2.9),u=[[c*r,.42,s*r],[c*(r+.10*k),.42+h*.45,s*(r+.10*k)],[c*(r+.22*k),.42+h*.72*k,s*(r+.22*k)],[c*(r+.33*k),.42+h*.70*k,s*(r+.33*k)]],g=new T.TubeGeometry(new T.CatmullRomCurve3(u.map(q=>V(...q))),5,.021,4),P=g.attributes.position;for(let q=0;q<=5;q++){const f=1-.72*q/5,ctr=new T.CatmullRomCurve3(u.map(q=>V(...q))).getPointAt(q/5);for(let j=0;j<=4;j++){const b=q*5+j;P.setXYZ(b,ctr.x+(P.getX(b)-ctr.x)*f,ctr.y+(P.getY(b)-ctr.y)*f,ctr.z+(P.getZ(b)-ctr.z)*f)}}L.push(part(g,(x,y,z)=>lin('#c9b0a4').lerp(lin('#ffffff'),sstep(r+.12,r+.33,Math.hypot(x,z))).multiplyScalar(.45+.75*sstep(r,r+.33,Math.hypot(x,z)))))}return merge(L)}
// кущ холодноводного корала: гілки розходяться віялом, на кінцях поліпи
function coldCoral(){const L=[],f=(p,a,e,l,r,n)=>{const d=V(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)),q=p.clone().addScaledVector(d,l),b=p.clone().addScaledVector(d,l*.5);b.x+=rr(-.03,.03);b.z+=rr(-.03,.03);const g=new T.TubeGeometry(new T.CatmullRomCurve3([p,b,q]),3,r,5);L.push(part(g,(x,y,z)=>lin('#b98a72').lerp(lin('#fff4ea'),clamp(y*.95+.25*noise(x*9,z*9+y*8),0,1))));if(n){const k=n>2?3:2;for(let i=0;i<k;i++)f(q,a+(i-(k-1)/2)*rr(.9,1.4)+rr(-.2,.2),clamp(e+rr(-.45,.35),.25,1.45),l*rr(.68,.85),r*.74,n-1)}else L.push(part(new T.ConeGeometry(.034,.05,7,1,true),'#ffe3d2',[q.x,q.y+.01,q.z],[Math.PI+(1.3-e)*Math.sin(a),0,(e-1.3)*Math.cos(a)]))};
 for(let i=0;i<4;i++)f(V(Math.cos(i*1.57)*.05,-.03,Math.sin(i*1.57)*.05),i*1.57+.3,rr(.8,1.2),.30,.046,3);return merge(L)}
function garden(at){const near=(o,R)=>{for(let i=0;i<8;i++)if(at(o))return 1};
 scatter(anemone(),mat({clean:1,sway:.05,side:T.DoubleSide}),64,o=>{if(!near(o))return;o.position.y-=.03;o.scale.setScalar(rr(.7,1.5));return lin(['#d98a70','#d9a898','#a88cc4','#c9788c','#d8c8a8'][rnd()*5|0]).multiplyScalar(rr(.45,.7))});
 const cm=mat({tex:'coral',side:T.DoubleSide});scatter(coldCoral(),cm,30,o=>{if(!near(o))return;const s=rr(.75,1.35);o.scale.setScalar(s);o.position.y-=.04;solid.push({x:o.position.x,z:o.position.z,r:.5*s,y0:-999,y1:o.position.y+s});return lin(['#e6e0d6','#d9bca4','#c98a6c','#cfa0a4'][rnd()*4|0]).multiplyScalar(rr(.6,.85))});
 starfish(o=>near(o),44,1.5)}
return{jellies,angler,garden,whaleFall,PUSH}})();
