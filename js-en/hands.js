// Руки гравця: кисть, ліхтар, годинник, рукав і браслет із Blender (дані в hand-data.js).
// Простір кисті: пальці вперед (-z), долоня вниз (-y), великий палець правої руки ліворуч (-x), зап'ясток у нулі.
const TILT=.24;
const HANDS=(()=>{
const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const geo=D=>{const g=new T.BufferGeometry(),q=new Int16Array(raw(D.pos)),p=new Float32Array(q.length);for(let i=0;i<p.length;i++)p[i]=q[i]/32767*.55;g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(raw(D.nrm)),3,true));g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(raw(D.uv)),2,true));g.setIndex(new T.BufferAttribute(new Uint16Array(raw(D.idx)),1));return g};
// колір вершин: відтінок поверх текстури; червоний понад 1.5 = метал, синій понад 1.5 = світиться
const paint=(D,g,c)=>{const k=new Uint8Array(raw(D.kind)),o=new Float32Array(k.length*3),W=[1,1,1],K=[W,[2,1,1],c?c[0].toArray():W,c?c[1].toArray():W,[1,1,2]];for(let i=0;i<k.length;i++)o.set(K[k[i]],i*3);g.setAttribute('color',new T.BufferAttribute(o,3));return g};
const tx=(s,c)=>{const t=new T.Texture();t.anisotropy=8;if(c)t.colorSpace=T.SRGBColorSpace;TEXR.push(new Promise(r=>{const i=new Image();i.onload=()=>{t.image=i;t.needsUpdate=true;r()};i.onerror=r;i.src=s}));return t};
// текстура нормалей: r, g = рельєф, b = блиск. Відбиття води й сонця рахуємо самі
const NRM=`{vec3 nq=texture2D(normalMap,vNormalMapUv).xyz;gK=nq.b;nq.xy=(nq.xy*2.-1.)*normalScale;normal=normalize(tbn*vec3(nq.xy,sqrt(max(.05,1.-dot(nq.xy,nq.xy)))));}`;
const LITE=`float lit=UN>.5?uDim*(.12+.88*uLit):uLit;vec3 N=inverseTransformDirection(normal,viewMatrix),Rr=reflect(rd,N);float ndv=max(0.,dot(N,-rd)),up=smoothstep(-.45,.95,Rr.y),sr=max(0.,dot(Rr,uSun)),hd=max(0.,dot(N,-rd))*uTorch*UN/(1.+dist*dist*.12);vec3 en=mix(vec3(.02,.035,.04),UN>.5?uHi*1.2:vec3(1.),up*up)*lit;`;
const SKIN=`{${LITE}float w=pow(1.-ndv,3.);
 col+=diffuseColor.rgb*vec3(.34,.085,.04)*(.35+.65*w)*lit*.5;
 col+=en*(.012+.10*w)*gK+vec3(1.,.97,.88)*pow(sr,14.)*gK*gK*.16*lit*(.35+.65*SH);// шкіра матова: лише м'який відблиск
 col+=diffuseColor.rgb*vec3(1.,.93,.8)*(.05+.045*uTorch)*(1.-uLit)*UN+vec3(1.,.95,.8)*pow(ndv,30.)*hd*gK*.04;}`;
const GEAR=`{${LITE}float f0=pow(1.-ndv,4.),me=step(1.5,vColor.r),gl=gK*gK;
 col=mix(col,col*.40+en*diffuseColor.rgb*1.5,me);col+=en*(.045+.55*f0)*gl*(1.-me*.5)*1.25+vec3(1.,.97,.88)*pow(sr,mix(8.,110.,gK))*gl*mix(.8,1.6,me)*lit*(.3+.7*SH)*mix(vec3(1.),diffuseColor.rgb,me);
 col+=vec3(1.,.95,.8)*pow(ndv,24.)*hd*gl*.16+diffuseColor.rgb*vec3(1.,.93,.8)*(.045+.04*uTorch)*(1.-uLit)*UN;if(vColor.b>1.5)col+=diffuseColor.rgb*(.35+1.2*uTorch);}`;
const mk=(col,nrm,body,key,ns)=>{const m=mat({skin:1,map:tx(col,1),normalMap:tx(nrm)}),old=m.onBeforeCompile;m.normalScale=new T.Vector2(ns,ns);
 m.onBeforeCompile=s=>{old(s);const f=s.fragmentShader.replace(SKINF,'#include <color_fragment>\n'+(key=='g'?'diffuseColor.rgb/=vec3(step(1.5,vColor.r)+1.,1.,step(1.5,vColor.b)+1.);':'diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.88);')).replace('#include <normal_fragment_maps>',NRM).replace(/\{vec3 e=normalize\(vViewPosition\);float fr=[^}]*UN;\}/,()=>body);if(!f.includes('gK=nq.b')||!f.includes('float w=pow')&&key=='h'||!f.includes('float f0=')&&key=='g')console.warn('hands: шейдер не підмінено');s.fragmentShader='float gK=.3;\n'+f};
 m.customProgramCacheKey=()=>'aqHand'+key;return m};
const skinM=mk(HAND.hc,HAND.hn,SKIN,'h',1),gearM=mk(HAND.gc,HAND.gn,GEAR,'g',1);
// кисть: повна сітка для голої руки й коротша, коли передпліччя сховане в рукаві
const hg=geo(HAND.hand),nV=HAND.hand.n;hg.setAttribute('skinIndex',new T.Uint8BufferAttribute(new Uint8Array(raw(HAND.hand.si)),4));hg.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(raw(HAND.hand.sw)),4,true));hg.setAttribute('color',new T.BufferAttribute(new Float32Array(nV*3).fill(1),3));
const hs=new T.BufferGeometry();for(const k in hg.attributes)hs.setAttribute(k,hg.attributes[k]);hs.setIndex(hg.index);hs.setDrawRange(0,HAND.hand.nh);
const J=HAND.joints.map(p=>V(...p)),AX=HAND.axes.map(a=>V(...a)),YA=V(0,1,0),Qa=new T.Quaternion(),Qb=new T.Quaternion(),v_=V();
const watchG=paint(HAND.watch,geo(HAND.watch)),bandG=paint(HAND.band,geo(HAND.band)),torchG=paint(HAND.torch,geo(HAND.torch)),sleeveG=geo(HAND.sleeve);
const GR=HAND.grip,Q0=new T.Quaternion();
function make(side,o){const root=new T.Group(),bones=[...J,0].map(()=>new T.Bone());
 // кістки: 0 кисть, далі по три на палець від великого до мізинця, 16 передпліччя (нерухоме в просторі root)
 for(let i=1;i<16;i++){const p=(i-1)%3?i-1:0;bones[i].position.copy(J[i]).sub(J[p]);bones[p].add(bones[i])}
 const m=new T.SkinnedMesh(o.suit?hs:hg,skinM);m.frustumCulled=false;m.add(bones[0],bones[16]);m.updateMatrixWorld(true);m.bind(new T.Skeleton(bones),new T.Matrix4());root.add(m);
 const put=(g,s=1,flip)=>{const e=new T.Mesh(g,gearM);e.frustumCulled=false;e.scale.set(flip?-s:s,s,1);if(s!=1)e.position.y=.006*(s-1);root.add(e);return e};
 if(o.suit){const g=new T.BufferGeometry();for(const k in sleeveG.attributes)g.setAttribute(k,sleeveG.attributes[k]);g.setIndex(sleeveG.index);put(paint(HAND.sleeve,g,o.suit.map(lin)))}
 if(side<0){put(watchG,o.suit?1.12:1,1);root.scale.x=-1}else if(!o.suit)put(bandG);
 const flex=(b,k,a,sp=0)=>{bones[b].quaternion.setFromAxisAngle(AX[k],a);if(sp)bones[b].quaternion.premultiply(Qb.setFromAxisAngle(YA,sp))};
 // f: чотири пальці [основа, середній, крайній суглоб, розведення] відносно розслабленої кисті; t: великий [вектор повороту основи, згин, згин]
 return{root,bones,hand:bones[0],pose(p){for(let i=0;i<4;i++){const[a,b,c,s]=p.f[i],n=4+i*3;flex(n,i+1,a,s);flex(n+1,i+1,b);flex(n+2,i+1,c)}const t=p.t,l=Math.hypot(t[0],t[1],t[2]);l>1e-5?bones[1].quaternion.setFromAxisAngle(v_.set(t[0]/l,t[1]/l,t[2]/l),l):bones[1].quaternion.identity();flex(2,0,t[3]);flex(3,0,t[4])}}}
const POSE={swim:t=>({f:[[-.26+t*.15,-.12+t*.15,-.08+t*.1,.02],[-.31+t*.16,-.04+t*.16,-.07+t*.1,0],[-.27+t*.18,-.02+t*.17,-.07+t*.1,-.02],[-.30+t*.21,-.05+t*.2,-.02+t*.1,-.05]],t:[0,.06*t,0,-.05+t*.14,-.10+t*.14]}),grip:()=>({f:GR.f,t:GR.th})};
// ліхтар із пістолетним руків'ям: промінь у -z, руків'я вниз. Рівні: кишеньковий, потужний, прожектор
const heads=[.80,1,1.17].map((k,i)=>{if(i==1)return torchG;const g=torchG.clone(),p=g.attributes.position;for(let j=0;j<p.count;j++){const z=p.getZ(j),y=p.getY(j);if(y<.03||z>-.069)continue;const s=lerp(1,k,sstep(-.069,-.10,z));p.setXY(j,p.getX(j)*s,.072+(y-.072)*s)}return g});
const torch=l=>{const m=new T.Mesh(heads[clamp(l,1,3)-1],gearM);hold(m);m.frustumCulled=false;return m};
// предмет із руків'ям у кулаці: місце, нахил і масштаб відносно кисті
const HQ=new T.Quaternion(...GR.q),hold=m=>{m.position.set(...GR.t);m.quaternion.copy(HQ);m.scale.setScalar(GR.sc);return m};
// рука цілком: плече нерухоме, лікоть рахуємо, кисть згинається в зап'ястку. Усе для правої руки, ліва дзеркальна
const UA=.29,FA=.255,sh=V(),el=V(),dz=V(),dx=V(),dy=V(),pl=V(),Mx=new T.Matrix4(),Qh=new T.Quaternion(),Eh=new T.Euler(0,0,0,'YXZ');
// up: 0..1 підіймає лікоть убік, коли під ним дно
function reach(h,s,S,W,Q,up=0){dz.copy(W).sub(S);let L=dz.length();if(L>UA+FA-.004){W.copy(S).addScaledVector(dz,(UA+FA-.004)/L);L=UA+FA-.004;dz.copy(W).sub(S)}dz.divideScalar(L);
 const a=(UA*UA-FA*FA+L*L)/(2*L),k=Math.sqrt(Math.max(0,UA*UA-a*a));pl.set(.62+.4*up,-.78+1.05*up,.05);pl.addScaledVector(dz,-pl.dot(dz)).normalize();el.copy(S).addScaledVector(dz,a).addScaledVector(pl,k);
 dz.copy(el).sub(W).normalize();dy.set(0,1,0).applyQuaternion(Q);dy.addScaledVector(dz,-dy.dot(dz)).normalize();dx.crossVectors(dy,dz);Mx.makeBasis(dx,dy,dz);const r=h.root,q=r.quaternion.setFromRotationMatrix(Mx);
 h.bend=q.angleTo(Q);h.hand.quaternion.copy(q).invert().multiply(Q);r.position.copy(W);if(s<0){r.position.x*=-1;q.y*=-1;q.z*=-1}}
return{make,POSE,torch,hold,HQ,GR,reach,el}})();
