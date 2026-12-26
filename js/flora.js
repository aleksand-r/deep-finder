// Рослини, корчі й коріння, спільні для всіх водойм.
const FLORA=(()=>{
const geo=(P,N,C)=>{const g=new T.BufferGeometry();for(const[k,v]of[['position',P],['normal',N],['color',C]])g.setAttribute(k,new T.Float32BufferAttribute(v,3));return g};
// листок: ланцет із загостреним кінчиком, вигнутий уздовж і жолобком по середній жилці
const LS=[[0,.06],[.22,.78],[.52,1],[.8,.55],[1,0]];
function leaf(P,N,C,b,d,w,l,c1,c2,fine){const s=V(-d.z,0,d.x).normalize(),R=fine?LS:[LS[0],LS[2],LS[4]],row=R.map(([t,k])=>{const m=b.clone().addScaledVector(d,l*t);m.y+=l*(.34*t*(1-t)-.16*t*t);const L=m.clone().addScaledVector(s,w*k),r=m.clone().addScaledVector(s,-w*k);L.y+=w*k*.35;r.y+=w*k*.35;return[L,m,r,t]});
 const V_=(p,side,t)=>{P.push(p.x,p.y,p.z);N.push(d.x*.35-s.x*side*.45,.8,d.z*.35-s.z*side*.45);const e=c1.clone().lerp(c2,t*.85+(side?.0:.18));C.push(e.r,e.g,e.b)};
 for(let i=1;i<row.length;i++){const A=row[i-1],B=row[i];for(const q of[0,2]){const h=q?-1:1;V_(A[q],h,A[3]);V_(A[1],0,A[3]);V_(B[1],0,B[3]);if(i<row.length-1){V_(A[q],h,A[3]);V_(B[1],0,B[3]);V_(B[q],h,B[3])}}}}
function stems(n,h,lw,ll,cols,spread,pairs){const P=[],N=[],C=[],lo=lin(cols[0]),mi=lin(cols[1]),hi=lin(cols[2]);for(let i=0;i<n;i++){const a=rnd()*6.28,r=rnd()*spread,H=h*rr(.55,1),bx=rr(-.22,.22)*H,bz=rr(-.22,.22)*H,at=t=>V(Math.cos(a)*r+bx*t*t+Math.sin(t*5+i)*.03*H,H*t,Math.sin(a)*r+bz*t*t+Math.cos(t*4+i)*.03*H);
  for(let k=0;k<5;k++){const p=at(k/5),q=at((k+1)/5),w=.011*h**.5*(1-k*.14);for(const[x,z]of[[w,0],[0,w]]){for(const v of[[p.x-x,p.y,p.z-z],[p.x+x,p.y,p.z+z],[q.x,q.y,q.z]]){P.push(...v);N.push(0,.8,.2);const e=lo;C.push(e.r,e.g,e.b)}}}
  for(let k=0;k<pairs;k++){const t=(k+.8)/(pairs+.4),p=at(t),an=k*2.4+i,sz=(1-Math.abs(t-.45)*.75)*rr(.8,1.15);for(const o of[0,3.14]){const d=V(Math.cos(an+o),rr(.15,.75),Math.sin(an+o)).normalize();leaf(P,N,C,p,d,lw*sz,ll*sz,lo.clone().lerp(mi,t),mi.clone().lerp(hi,t),h>1)}}}return geo(P,N,C)}
// звисаюче коріння
function strands(){const P=[],N=[],C=[],a=lin('#3a3222'),b=lin('#7d8a45');for(let i=0;i<9;i++){const x=rr(-.3,.3),z=rr(-.12,.12),H=rr(.35,1.25),bx=rr(-.18,.18),w=rr(.006,.016);for(let k=0;k<5;k++){const f=t=>[x+bx*t*t+Math.sin(t*6+i)*.03,-H*t,z+Math.cos(t*5+i)*.03],p=f(k/5),q=f((k+1)/5),W=w*(1-k*.17),W2=w*(1-(k+1)*.17),m=a.clone().lerp(b,k/5*(i%3?.35:1));for(const v of[[p[0]-W,p[1],p[2]],[p[0]+W,p[1],p[2]],[q[0]-W2,q[1],q[2]],[p[0]+W,p[1],p[2]],[q[0]+W2,q[1],q[2]],[q[0]-W2,q[1],q[2]]]){P.push(...v);N.push(0,.4,.7);C.push(m.r,m.g,m.b)}}}return geo(P,N,C)}
const SM=mat({side:T.DoubleSide,sway:.10,clean:1}),SS=mat({side:T.DoubleSide,sway:.35,clean:1}),SH_=mat({side:T.DoubleSide,sway:.09,clean:1});
let spots=[];
// арка з корча: товстий стовбур дугою, відгалуження, коріння вниз
function arch(x,z,a,w,h,r){const y0=Math.min(ground(x-Math.cos(a)*w/2,z+Math.sin(a)*w/2),ground(x+Math.cos(a)*w/2,z-Math.sin(a)*w/2)),c=Math.cos(a),s=Math.sin(a),W=(X,Y,Z)=>V(x+X*c+Z*s,y0+Y,z-X*s+Z*c),bark=(X,Y,Z)=>lin(noise(X*3,Y*3+Z*2)>.12?'#4b5a34':'#5a4632').multiplyScalar(.75+.35*Math.abs(Math.sin(X*7+Y*5+Z*6)));
 const L=[],tube=(pts,r0,r1,n=22)=>{const cu=new T.CatmullRomCurve3(pts),g=new T.TubeGeometry(cu,n,1,11,false),P=g.attributes.position,q=V();for(let i=0;i<=n;i++){cu.getPointAt(i/n,q);const R=lerp(r0,r1,i/n);for(let j=0;j<=11;j++){const k=i*12+j,X=P.getX(k)-q.x,Y=P.getY(k)-q.y,Z=P.getZ(k)-q.z,b=R*(1+.17*Math.sin(j/11*6.283*3+i*.35)+.22*noise(q.x*1.6+X,q.y*1.6+Z*.7+i*.1));P.setXYZ(k,q.x+X*b,q.y+Y*b,q.z+Z*b)}}g.computeVertexNormals();L.push(part(g,bark));return cu};
 const J=()=>rr(-.12,.12)*w,cu=tube([W(-w*.56,-.7,J()*.5),W(-w*.42,h*.5,J()*.6),W(-w*.15,h*.95,J()*.5),W(w*.18,h,J()*.5),W(w*.42,h*.62,J()*.6),W(w*.6,-.7,J()*.4)],r*1.25,r*.8,34),q=V();
 for(let i=0;i<=16;i++){cu.getPointAt(i/16,q);if(q.y>y0-.2)solid.push({x:q.x,z:q.z,r:r*1.05,y0:q.y-r,y1:q.y+r});if(i>2&&i<14)for(let k=0;k<2;k++)spots.push([q.x+rr(-.15,.15),q.y-r*.55,q.z+rr(-.15,.15),a+rr(-.5,.5)])}
 for(const[t,X,Y,Z,rr_]of[[.2,-.75,-.4,.5,.45],[.3,-.2,-.35,-.75,.4],[.72,.35,-.4,.8,.42],[.8,.85,-.4,-.45,.4],[.5,.25,1.25,.35,.3],[.36,-.45,1.3,-.2,.26]]){cu.getPointAt(t,q);const e=W(X*w*.62,Y>0?h*Y:Y,Z*w*.5),m=q.clone().lerp(e,.5);m.y+=Y>0?.05:h*.16;m.x+=J()*.6;m.z+=J()*.6;e.y=Math.min(e.y,-.35);tube([q.clone(),q.clone().lerp(m,.5).add(V(0,.06,0)),m,e],r*rr_*1.25,r*.07,13)}
 add(merge(L),MBARK)}
function strandsOut(){const l=spots;spots=[];if(!l.length)return;let i=0;scatter(strands(),SH_,l.length,o=>{const p=l[i++%l.length];o.position.set(p[0],p[1],p[2]);o.rotation.y=p[3];o.scale.set(rr(.8,1.4),rr(.6,1.25),1);return tint(.6,1.1)})}
// зарості: at(o,мін,макс) ставить об'єкт у випадкове місце на дні
function grow(at,k,pal){const dense=(o,f,q,e=.1)=>noise(o.position.x*f+q,o.position.z*f-q)>.02||rnd()<e,cap=(o,s,h)=>o.scale.set(s,Math.min(s,(-o.position.y-.25)/h),s);
 scatter(stems(3,1.9,.05,.24,pal[0],.28,11),SM,190*k|0,o=>{if(!at(o,1.5,16)||!dense(o,.13,11,.08))return;cap(o,rr(.55,1.35),1.9);return tint(.7,1.15)});
 scatter(stems(3,1.3,.045,.2,pal[1],.3,9),SM,130*k|0,o=>{if(!at(o,1.2,18)||!dense(o,.17,51,.05))return;cap(o,rr(.5,1.3),1.3);return tint(.75,1.15)});
 scatter(stems(7,.34,.05,.17,pal[2],.26,3),SS,560*k|0,o=>{if(!at(o,.6,26)||!dense(o,.2,31,.2))return;cap(o,rr(.6,1.6),.4);return tint(.65,1.15)});
 scatter(stems(6,.22,.03,.09,pal[3],.24,4),SS,520*k|0,o=>{if(!at(o,.5,26)||!dense(o,.24,71,.2))return;cap(o,rr(.7,1.8),.3);return tint(.7,1.2)})}
return{arch,grow,strandsOut,stems}})();
// річка
{const at=(o,a,b)=>inRiver(o,a,b)&&!solid.some(s=>s.r&&s.y0<-15&&Math.hypot(s.x-o.position.x,s.z-o.position.z)<s.r+.25);
const ta=.62;FLORA.arch(BOAT.x+Math.sin(ta)*2.5,BOAT.z+Math.cos(ta)*2.5,ta,5.4,1.95,.27);
FLORA.arch(cx(-42)-3,-42,.5,6,2.6,.34);FLORA.arch(cx(11)-6,11,-.7,5,1.9,.27);FLORA.arch(cx(-67)+5,-67,1.1,6.5,2.6,.36);FLORA.arch(cx(-23)+6.5,-22,-.4,4.6,1.9,.25);FLORA.strandsOut();
FLORA.grow(at,1,[['#2f5a2a','#6f9a34','#e0b94a'],['#5a2a2a','#b0452f','#f0935a'],['#24512e','#4f9440','#b6d860'],['#3a5a22','#8fae38','#f2d860']])}
