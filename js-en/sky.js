// Час доби й погода: небо, сонце чи місяць, світло над водою й під нею, дощ, туман, гроза.
const TIMES=['Morning','Day','Evening','Night'],WX=[['clear',.40],['cloudy',.2],['rain',.18],['fog',.12],['thunderstorm',.10]];
const SKY=(()=>{
const c3=(...a)=>a,K=[ // небо, обрій, сонце, напрям, світло, відтінок води, сила променів, ніч
 {z:c3(.27,.44,.68),h:c3(1,.76,.58),s:c3(1,.68,.42),d:c3(-.42,.34,-.84),l:.74,w:c3(.92,.80,.80),f:.7,n:0},
 {z:c3(.075,.29,.66),h:c3(.62,.80,.90),s:c3(1,.8,.5),d:c3(.45,.8,-.4),l:1,w:c3(1,1,1),f:1,n:0},
 {z:c3(.16,.18,.40),h:c3(1,.44,.22),s:c3(1.1,.42,.16),d:c3(-.30,.17,-.94),l:.44,w:c3(.62,.42,.50),f:.42,n:.25},
 {z:c3(.008,.020,.060),h:c3(.035,.065,.125),s:c3(.16,.21,.30),d:c3(-.26,.42,-.87),l:.085,w:c3(.035,.075,.15),f:.07,n:1}];
const W=[{c:.42,g:1,f:.0022,r:0,m:1,s:0},{c:.88,g:.72,f:.006,r:0,m:1,s:0},{c:1,g:.52,f:.011,r:1,m:1.12,s:0},{c:.75,g:.80,f:.034,r:0,m:1.06,s:0},{c:1.05,g:.36,f:.013,r:1.3,m:1.15,s:1}];
const cur={t:1,c:.42,g:1,f:.0042,r:0,m:1,s:0},hi=new T.Color(),lo=new T.Color(),a=V(),gray=V();let base=LOOK.river,flash=0,next=4,ps=[],booms=[];
// блискавка: ламана світна стрічка з гілками, одна сітка на всі розряди. Живе чверть секунди, видно лише над водою
const BOLT=(()=>{const M=300,g=new T.BufferGeometry(),p=new Float32Array(M*18),u=new Float32Array(M*6);for(let i=0;i<M;i++)u.set([-1,1,1,-1,1,-1],i*6);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('u',new T.BufferAttribute(u,1));
 const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{k:{value:0}},vertexShader:'attribute float u;varying float v;void main(){v=u;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float k;varying float v;void main(){float a=1.-abs(v);gl_FragColor=vec4((vec3(.34,.42,1.)*a*a*.8+vec3(1.)*smoothstep(.72,.92,a)*1.6)*k,1.);}'}));m.frustumCulled=false;m.visible=false;m.renderOrder=2;scene.add(m);
 let n=0,az=0;const seg=(ax,ay,bx,by,w)=>{if(n>=M)return;const q=[ax-w,ay,bx+w,by,ax+w,ay,ax-w,ay,bx+w,by,bx-w,by],D=m.D,c=Math.cos(az),s=Math.sin(az);[0,1,2,3,4,5].forEach(i=>{const x=q[i*2];p.set([m.O.x+s*D+c*x,q[i*2+1],m.O.z+c*D-s*x],n*18+i*3)});n++};
 const path=(x,y,dx,to,w,br)=>{while(y>to&&n<M){const l=2.500+Math.random()*4.500,nx=x+dx*l+(Math.random()-.5)*l*1.7,ny=y-l;seg(x,y,nx,ny,w);if(br&&Math.random()<.2)path(nx,ny,(Math.random()<.5?-1:1)*(.6+Math.random()*.7),ny-10-Math.random()*22,w*.5,0);x=nx;y=ny}};
 m.strike=d=>{n=0;m.D=d;m.O=cam.position.clone();cam.getWorldDirection(a);az=Math.atan2(a.x,a.z)+(Math.random()-.5)*(Math.random()<.75?1.1:6);path(0,60+d*.35,(Math.random()-.5)*.5,-2,.55+d*.006,1);g.setDrawRange(0,n*6);g.attributes.position.needsUpdate=true;return m};return m})();
const N=520,g=new T.BufferGeometry(),P=new Float32Array(N*6),E=new Float32Array(N*2);for(let i=0;i<N;i++){const r=[Math.random(),Math.random(),Math.random()];P.set(r,i*6);P.set(r,i*6+3);E[i*2+1]=1}g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('e',new T.BufferAttribute(E,1));
const rain=new T.LineSegments(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:`attribute float e;uniform float uT;void main(){vec3 c=cameraPosition,p=position*vec3(18.,12.,18.);p.y-=uT*13.*(.85+.3*position.x);p.x-=uT*1.1;p=mod(p-c+vec3(9.,5.,9.),vec3(18.,12.,18.))-vec3(9.,5.,9.)+c;p+=e*vec3(.03,.42,0.);p.y=max(p.y,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform float uRain,uLit;uniform vec3 uHor;void main(){gl_FragColor=vec4(uHor*.8+.25*uLit+.04,.30*min(1.,uRain));}`}));rain.frustumCulled=false;rain.renderOrder=7;scene.add(rain);
const mix3=(k,i,j,t)=>a.set(lerp(K[i][k][0],K[j][k][0],t),lerp(K[i][k][1],K[j][k][1],t),lerp(K[i][k][2],K[j][k][2],t));
const wrap=t=>((t%4)+4)%4;
// t: 0 ранок, 1 день, 2 вечір, 3 ніч, дробове між ними; snap: без плавного переходу
function update(dt,t,wx,under,snap,thunder,calm){const w=W[wx]||W[0],k=snap?1:1-Math.exp(-dt*1.7);let d=wrap(t)-cur.t;if(d>2)d-=4;if(d<-2)d+=4;cur.t=wrap(cur.t+d*k);for(const q of['c','g','f','r','m','s'])cur[q]=lerp(cur[q],w[q],k);
 const i=Math.floor(cur.t)%4,j=(i+1)%4,f=sstep(0,1,cur.t-i),L=q=>lerp(K[i][q],K[j][q],f);
 // гроза: розряд раз на 6-14 с, один спалах або два з паузою (щонайбільше два за секунду, щоб не різало очі), грім запізнюється з відстанню.
 // Зі спокійним режимом лишається тільки грім
 if(wx==4){next-=dt;if(next<0){next=6+Math.random()*8;const d=55+Math.random()*115;if(!calm){BOLT.strike(d);ps=[{t:0,a:1.15-d*.003}];if(Math.random()<.45)ps.push({t:-.42,a:.95-d*.003})}booms.push([.25+d*.014,1.25-d*.005])}}else{ps=[];next=Math.min(next,4)}
 booms=booms.filter(b=>{if((b[0]-=dt)>0)return 1;thunder&&thunder(b[1])});
 {let f=0,b=0;for(const q of ps){q.t+=dt;if(q.t>0){f=Math.max(f,q.a*Math.min(1,q.t/.05)*Math.exp(-q.t*4.2));b=Math.max(b,q.t<.3?1-q.t/.3:0)}}ps=ps.filter(q=>q.t<1.4);flash=f;BOLT.visible=b>0&&!under;BOLT.material.uniforms.k.value=b}
 const n=L('n'),lit=L('l')*cur.g+flash*(under?.85:.4),ov=clamp((cur.c-.5)*1.7,0,1)*(1-n*.2);
 const gr=v=>{const m=(v.x*.3+v.y*.5+v.z*.2)*lerp(1,.86,ov);return v.lerp(gray.set(m*.95,m*1.0,m*1.04),ov*.82)};
 U.uZen.value.copy(gr(mix3('z',i,j,f))).multiplyScalar(1-cur.s*.62).addScalar(flash*.16);U.uHor.value.copy(gr(mix3('h',i,j,f))).multiplyScalar(lerp(1,.80,ov)*(1-cur.s*.5)).addScalar(flash*.17);U.uSunC.value.copy(mix3('s',i,j,f)).multiplyScalar(1-ov*.94);
 mix3('d',i,j,f).normalize();U.uSun.value.copy(a);sun.position.copy(a).multiplyScalar(50);
 U.uLit.value=Math.min(1,lit);U.uNight.value=n;U.uCloud.value=cur.c;U.uFog.value=cur.f*(1-n*.35);U.uRain.value=cur.r;U.uShaft.value=L('f')*(1-ov*.75)+flash*.9;
 mix3('w',i,j,f).multiplyScalar(lerp(1,cur.g,.8)).addScalar(flash*.6);hi.set(base.hi);lo.set(base.lo);U.uHi.value.setRGB(hi.r*a.x,hi.g*a.y,hi.b*a.z);U.uLo.value.setRGB(lo.r*a.x,lo.g*a.y,lo.b*a.z);U.uAtt.value=base.att;U.uClr.value=base.clr;U.uMoss.value=base.moss;U.uDeep.value=base.deep||0;U.uOld.value=base.deep&&SHADE.level>1?0:1;U.uTd.value=base.td||12;U.uDw.value.set(...(base.dw||[.14,.50,.70]));U.uDe.value.set(...(base.de||[2,1.16,1.02]));
 mix3('s',i,j,f);const m=Math.max(a.x,a.y,a.z);sun.color.setRGB(lerp(1,a.x/m,.55),lerp(1,a.y/m,.55),lerp(1,a.z/m,.55));sun.intensity=2.3*lit*(1-ov*.55);hemi.intensity=1.7*lit*(1+ov*.12)+.03;
 rain.visible=!under&&cur.r>.03;return cur}
return{update,set look(l){base=l},get cur(){return cur},get flash(){return flash},bolt(){next=0}}})();
// промінь ліхтаря: видно в темряві
const BEAM=(()=>{const g=new T.CylinderGeometry(.05,1.5,6.5,28,1,true);g.translate(0,-3.25,0);g.rotateX(Math.PI/2);const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,uniforms:{k:{value:0},uT:U.uT},vertexShader:'varying vec3 n,v;varying float l;void main(){l=-position.z/6.5;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float k,uT;varying vec3 n,v;varying float l;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(vec3(1.,.92,.72)*k*pow(e,2.2)*pow(1.-l,1.6)*smoothstep(0.,.05,l),0.);}'}));m.frustumCulled=false;m.renderOrder=6;m.position.set(.17,-.2,-.5);cam.add(m);return m})();
// темні місця поточної водойми
function setDark(L){for(let i=0;i<2;i++){const d=L[i];if(d){U.uDk.value[i].set(d.x,d.y,d.z,d.a||0);U.uDs.value[i].set(d.hx,d.hy,d.hz)}else{U.uDk.value[i].set(0,-999,0,0);U.uDs.value[i].set(.01,.01,.01)}}}
function inDark(p){let k=1;for(let i=0;i<2;i++){const d=U.uDk.value[i],h=U.uDs.value[i];if(d.y<-900)continue;const X=p.x-d.x,Z=p.z-d.z,c=Math.cos(d.w),s=Math.sin(d.w),q=[(X*c-Z*s)/h.x,(p.y-d.y)/h.y,(X*s+Z*c)/h.z].map(v=>Math.min(v*v,9));k*=sstep(.8,1.08,Math.hypot(...q)**.5)}return 1-k}
const BUILD={lake:()=>buildLake(),sea:()=>buildSea()},DARK={river:[{x:PIT.x,y:-8.6,z:PIT.z,hx:7.5,hy:3.4,hz:7.5}],lake:[{x:CHURCH.x,y:groundLake(CHURCH.x,CHURCH.z)+3,z:CHURCH.z,a:.25,hx:2,hy:3.4,hz:2}]};
function setLoc(k){if(!LOC[k])BUILD[k]();useLoc(LOC[k]);LITTER.add(k);SKY.look=LOOK[k];U.uTree.value.set(...(k!='river'&&k!='lake'?[.12,.27,.36]:[.13,.24,.12]));setDark(DARK[k]||[])}
