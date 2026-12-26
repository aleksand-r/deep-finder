// Розкол речі: модель справді розрізають хвилястими площинами, тож кожен трикутник ділиться по лінії зламу,
// а зріз закривається новою поверхнею. Посудина лишається порожньою: на зламі видно товщину стінки.
const SHARD=(()=>{
const HOLLOW=new Set(['bottle','msg','jug','amphora','amph','vase','lamp','helmet','samovar','can','float','rapana','nautil','spy','cup','gramo']),ST=19; // місце 3, нормаль 3, колір 3, блиск 2, малюнок і затінення 4, відновлений колір 4
const area=p=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j].x*p[i].y-p[i].x*p[j].y;return s/2},inside=(q,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i].y>q.y)!=(p[j].y>q.y)&&q.x<(p[j].x-p[i].x)*(q.y-p[i].y)/(p[j].y-p[i].y)+p[i].x)c=!c;return c};
// шматок: {v: числа по ST на вершину, t: номер частини моделі на трикутник}
function cut(s,f,n,R,hollow){const A={v:[],t:[]},B={v:[],t:[]},E=new Map(),v=s.v,W=R*2e-5,key=p=>Math.round(p[0]/W)+','+Math.round(p[1]/W)+','+Math.round(p[2]/W),eps=R*1e-6;
 for(let t=0;t<s.t.length;t++){const P=[0,1,2].map(k=>v.slice((t*3+k)*ST,(t*3+k+1)*ST)),d=P.map(p=>{const q=f(p[0],p[1],p[2]);return Math.abs(q)<eps?eps:q}),k=d.filter(q=>q>0).length,id=s.t[t];
  if(k==3||!k){const o=k?A:B;for(const p of P)for(const q of p)o.v.push(q);o.t.push(id);continue}
  const X=[],Y=[],C=[];for(let i=0;i<3;i++){const j=(i+1)%3;(d[i]>0?X:Y).push(P[i]);if(d[i]>0!=d[j]>0){const a=d[i]>0?i:j,b=a==i?j:i,w=d[a]/(d[a]-d[b]),m=P[a].map((q,z)=>q+(P[b][z]-q)*w);X.push(m);Y.push(m);C.push(m)}}
  for(const[g,o]of[[X,A],[Y,B]])for(let i=2;i<g.length;i++){for(const p of[g[0],g[i-1],g[i]])for(const q of p)o.v.push(q);o.t.push(id)}
  const a=key(C[0]),b=key(C[1]);if(a==b)continue;let G=E.get(id);if(!G)E.set(id,G=new Map());for(const[x,y,p]of[[a,b,C[0]],[b,a,C[1]]]){let e=G.get(x);if(!e)G.set(x,e={p,l:[]});e.l.push(y)}}
 if(!A.t.length||!B.t.length)return null;
 // контури зрізу кожної частини, потім кришки: більші лежать трохи глибше, щоб вкладені не мерехтіли
 const u=new T.Vector3(Math.abs(n.x)<.7?1:0,Math.abs(n.x)<.7?0:1,0).cross(n).normalize(),w=new T.Vector3().crossVectors(n,u),F=[];
 for(const[id,G]of E){const L=[];for(const[k0,e0]of G){if(e0.u)continue;const l=[];let k=k0,e=e0,pr=null,shut=false;while(e&&!e.u){e.u=1;l.push(e.p);const nx=e.l.find(q=>q!=pr&&!G.get(q).u);if(nx==null){shut=l.length>2&&e.l.includes(k0);break}pr=k;k=nx;e=G.get(k)}
   if(shut){const q=l.map(p=>new T.Vector2(p[0]*u.x+p[1]*u.y+p[2]*u.z,p[0]*w.x+p[1]*w.y+p[2]*w.z)),a=area(q);if(Math.abs(a)>R*R*2e-6){if(a<0){q.reverse();l.reverse()}L.push({l,q,a:Math.abs(a),h:[],d:0})}}}
  L.sort((a,b)=>b.a-a.a);L.forEach((c,i)=>{for(let j=i-1;j>=0;j--)if(inside(c.q[0],L[j].q)){c.d=L[j].d+1;if(c.d%2)L[j].h.push(c);break}});for(const c of L)if(c.d%2==0){c.id=id;F.push(c)}}
 F.sort((a,b)=>b.a-a.a);F.forEach((c,i)=>{const cl=[0,0,0],g=[0,0],nc=[0,0,0,0];for(const p of c.l){for(let z=0;z<3;z++)cl[z]+=p[6+z]/c.l.length;g[0]+=p[9]/c.l.length;g[1]+=p[10]/c.l.length;for(let z=0;z<4;z++)nc[z]+=p[15+z]/c.l.length}
  const m=c.q.length,per=c.q.reduce((s,p,j)=>s+p.distanceTo(c.q[(j+1)%m]),0),th=R*.022,up=Math.min(i,12)*R*6e-4;let V_=c.l.map(p=>[p[0],p[1],p[2]]),T_=[];
  if(hollow&&!c.h.length&&2*c.a/per>th*2.2){ // кільце завтовшки зі стінку
   const I=c.q.map((p,j)=>{const a=c.q[(j+m-1)%m],b=c.q[(j+1)%m],x=b.x-a.x,y=b.y-a.y,l=Math.hypot(x,y)||1;return[-y/l*th,x/l*th]});V_=V_.concat(c.l.map((p,j)=>[0,1,2].map(z=>p[z]+u.getComponent(z)*I[j][0]+w.getComponent(z)*I[j][1])));for(let j=0;j<m;j++){const k=(j+1)%m;T_.push([j,k,m+j],[k,m+k,m+j])}}
  else{for(const h of c.h)V_=V_.concat(h.l.map(p=>[p[0],p[1],p[2]]));T_=T.ShapeUtils.triangulateShape(c.q.slice(),c.h.map(h=>h.q.slice()))}
  const sh=g[1]>.5?.8:1.06,col=cl.map(q=>Math.min(1,q*sh+.004)),gl=[g[0]*.35,g[1]*.7],e1=new T.Vector3(),e2=new T.Vector3();
  for(const[o,sg]of[[A,-1],[B,1]])for(let[a,b,q]of T_){e1.set(...V_[b]).sub(e2.set(...V_[a]));e2.set(...V_[q]).sub(new T.Vector3(...V_[a]));if(e1.cross(e2).dot(n)*sg<0)[b,q]=[q,b];for(const z of[a,b,q]){const p=V_[z];o.v.push(p[0]+n.x*sg*up,p[1]+n.y*sg*up,p[2]+n.z*sg*up,n.x*sg,n.y*sg,n.z*sg,...col,...gl,0,0,.25,0,...nc)}o.t.push(c.id)}});
 return[A,B]}
const box=s=>{const b=new T.Box3(),p=new T.Vector3();for(let i=0;i<s.v.length;i+=ST)b.expandByPoint(p.set(s.v[i],s.v[i+1],s.v[i+2]));return b};
// повертає уламки однієї речі: форма, центр, куди відлітає і як повертається. Розкол щоразу той самий
function make(k,N=6){const g=GEO[k],a=g.attributes,n=a.position.count,v=new Array(n*ST),t=[],h=(i,j)=>hash(i*3.7+k.length,j*5.3+k.charCodeAt(0)+k.charCodeAt(1)*.37);for(let i=0;i<n;i++){const o=i*ST;for(let j=0;j<3;j++){v[o+j]=a.position.array[i*3+j];v[o+3+j]=a.normal.array[i*3+j];v[o+6+j]=a.color.array[i*3+j]}v[o+9]=a.aG.array[i*2];v[o+10]=a.aG.array[i*2+1];for(let j=0;j<4;j++){v[o+11+j]=a.aT.array[i*4+j];v[o+15+j]=a.aN.array[i*4+j]}}
 g.parts.forEach((c,i)=>{for(let j=0;j<c/3;j++)t.push(i)});const b0=g.boundingBox,z=b0.getSize(V()),c0=b0.getCenter(V()),R=Math.max(z.x,z.y,z.z);let L=[{v,t}];L[0].b=b0;
 for(let i=0,tr=0;L.length<N&&tr<16;tr++){L.sort((p,q)=>q.b.getSize(V()).length()-p.b.getSize(V()).length());const s=L[0],e=s.b.getSize(V()),o=s.b.getCenter(V()),m=e.x>=e.y&&e.x>=e.z?0:e.y>=e.z?1:2,d=V(h(tr,1)-.5,h(tr,2)-.5,h(tr,3)-.5).multiplyScalar(.95);d.setComponent(m,1).normalize();o.setComponent(m,o.getComponent(m)+(h(tr,4)-.5)*.3*e.getComponent(m));const D=d.dot(o),q=tr*7.3,
   f=(x,y,z)=>x*d.x+y*d.y+z*d.z-D+R*(.05*noise((x+z*.6)/R*6+q,(y-z*.7)/R*6)+.018*noise((x-z*.8)/R*19+q,(y+z*.5)/R*19)),r=cut(s,f,d,R,HOLLOW.has(k));if(!r)continue;r.forEach(p=>p.b=box(p));L.splice(0,1,...r);i++}
 return L.map((s,i)=>{const n=s.t.length*3,G=new T.BufferGeometry(),P=new Float32Array(n*3),N_=new Float32Array(n*3),K=new Float32Array(n*3),A=new Float32Array(n*2),TT=new Float32Array(n*4),NN=new Uint8Array(n*4);for(let j=0;j<n;j++){const o=j*ST;for(let q=0;q<4;q++){TT[j*4+q]=s.v[o+11+q];NN[j*4+q]=s.v[o+15+q]}for(let q=0;q<3;q++){P[j*3+q]=s.v[o+q];N_[j*3+q]=s.v[o+3+q];K[j*3+q]=s.v[o+6+q]}A[j*2]=s.v[o+9];A[j*2+1]=s.v[o+10]}
  G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N_,3));G.setAttribute('color',new T.BufferAttribute(K,3));G.setAttribute('aG',new T.BufferAttribute(A,2));G.setAttribute('aT',new T.BufferAttribute(TT,4));G.setAttribute('aN',new T.BufferAttribute(NN,4,true));
  const c=s.b.getCenter(V()),d=c.clone().sub(c0);return{g:G,c,d:d.clone().multiplyScalar(.30).addScaledVector(d.lengthSq()?d.normalize():d,R*.03),q:new T.Quaternion().setFromAxisAngle(V(h(i,5)-.5,h(i,6)-.5,h(i,7)-.5).normalize(),.12+.25*h(i,8))}})}
return{make}})();
