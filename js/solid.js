// Тверде: пірнальник упирається в ті самі трикутники, які бачить. Рослини, корали, дрібне каміння й ланцюг не заважають.
let ME_R=.3;// батискаф товстіший за пірнальника
function triGrid(l){let T_=new Float32Array(9*65536),n=0;const G=new Map(),A=V(),B=V(),C=V(),M=new T.Matrix4(),W=new T.Matrix4(),key=(i,j,k)=>(i+512)*1048576+(k+512)*1024+(j+512);
 const put=()=>{if(Math.min(A.y,B.y,C.y)>.75)return;if((n+1)*9>T_.length){const q=new Float32Array(T_.length*2);q.set(T_);T_=q}const o=n*9;T_[o]=A.x;T_[o+1]=A.y;T_[o+2]=A.z;T_[o+3]=B.x;T_[o+4]=B.y;T_[o+5]=B.z;T_[o+6]=C.x;T_[o+7]=C.y;T_[o+8]=C.z;
  const f=Math.floor,x0=f(Math.min(A.x,B.x,C.x)),x1=f(Math.max(A.x,B.x,C.x)),y0=f(Math.min(A.y,B.y,C.y)),y1=Math.min(1,f(Math.max(A.y,B.y,C.y))),z0=f(Math.min(A.z,B.z,C.z)),z1=f(Math.max(A.z,B.z,C.z));let N=null,d=0;if((x1-x0+1)*(y1-y0+1)*(z1-z0+1)>8){N=B.clone().sub(A).cross(C.clone().sub(A)).normalize();d=N.dot(A)}
  for(let i=x0;i<=x1;i++)for(let k=z0;k<=z1;k++)for(let j=y0;j<=y1;j++){if(N&&Math.abs(N.x*(i+.5)+N.y*(j+.5)+N.z*(k+.5)-d)>.88)continue;const q=key(i,j,k),L=G.get(q);L?L.push(n):G.set(q,[n])}n++};
 l.root.updateMatrixWorld(true);l.root.traverse(o=>{if(!o.isMesh||!o.material.hard||o.material==MBED||o.ghost)return;const g=o.geometry,P=g.attributes.position,ix=g.index,m=ix?ix.count:P.count;if(!g.boundingSphere)g.computeBoundingSphere();const b=g.boundingSphere;
  for(let q=0;q<(o.isInstancedMesh?o.count:1);q++){W.copy(o.matrixWorld);if(o.isInstancedMesh){o.getMatrixAt(q,M);W.multiply(M);const r=b.radius*W.getMaxScaleOnAxis();if(r<.55||o.material.soft)continue;A.copy(b.center).applyMatrix4(W);if(A.y-r>.75)continue}
   for(let i=0;i<m;i+=3){A.fromBufferAttribute(P,ix?ix.getX(i):i).applyMatrix4(W);B.fromBufferAttribute(P,ix?ix.getX(i+1):i+1).applyMatrix4(W);C.fromBufferAttribute(P,ix?ix.getX(i+2):i+2).applyMatrix4(W);put()}}});
 l.tri={T:T_.slice(0,n*9),G,key,n}}
// найближча точка трикутника (Ericson, Real-Time Collision Detection 5.1.5)
const _cp=[0,0,0];function closeTri(t,o,px,py,pz){const ax=t[o],ay=t[o+1],az=t[o+2],bx=t[o+3]-ax,by=t[o+4]-ay,bz=t[o+5]-az,cx_=t[o+6]-ax,cy=t[o+7]-ay,cz=t[o+8]-az,x=px-ax,y=py-ay,z=pz-az,d1=bx*x+by*y+bz*z,d2=cx_*x+cy*y+cz*z;let v=0,w=0;
 if(!(d1<=0&&d2<=0)){const bb=bx*bx+by*by+bz*bz,bc=bx*cx_+by*cy+bz*cz,cc=cx_*cx_+cy*cy+cz*cz,d3=d1-bb,d4=d2-bc,d5=d1-bc,d6=d2-cc,vc=d1*d4-d3*d2,vb=d5*d2-d1*d6,va=d3*d6-d5*d4;
  if(d3>=0&&d4<=d3)v=1;else if(vc<=0&&d1>=0&&d3<=0)v=d1/(d1-d3);else if(d6>=0&&d5<=d6)w=1;else if(vb<=0&&d2>=0&&d6<=0)w=d2/(d2-d6);else if(va<=0&&d4-d3>=0&&d5-d6>=0){w=(d4-d3)/((d4-d3)+(d5-d6));v=1-w}else{const s=1/(va+vb+vc);v=vb*s;w=vc*s}}
 _cp[0]=ax+bx*v+cx_*w;_cp[1]=ay+by*v+cy*w;_cp[2]=az+bz*v+cz*w}
// чи перетинає крок хоч один трикутник
function crossTri(t,o,ax,ay,az,dx,dy,dz){const e1x=t[o+3]-t[o],e1y=t[o+4]-t[o+1],e1z=t[o+5]-t[o+2],e2x=t[o+6]-t[o],e2y=t[o+7]-t[o+1],e2z=t[o+8]-t[o+2],hx=dy*e2z-dz*e2y,hy=dz*e2x-dx*e2z,hz=dx*e2y-dy*e2x,a=e1x*hx+e1y*hy+e1z*hz;if(Math.abs(a)<1e-9)return false;const f=1/a,sx=ax-t[o],sy=ay-t[o+1],sz=az-t[o+2],u=f*(sx*hx+sy*hy+sz*hz);if(u<0||u>1)return false;const qx=sy*e1z-sz*e1y,qy=sz*e1x-sx*e1z,qz=sx*e1y-sy*e1x,v=f*(dx*qx+dy*qy+dz*qz);if(v<0||u+v>1)return false;const k=f*(e2x*qx+e2y*qy+e2z*qz);return k>=0&&k<=1}
const _hit=new Set();function around3(p,r,fn){const{G,key}=CUR.tri,f=Math.floor;_hit.clear();for(let i=f(p.x-r);i<=f(p.x+r);i++)for(let k=f(p.z-r);k<=f(p.z+r);k++)for(let j=f(p.y-r);j<=f(p.y+r);j++){const L=G.get(key(i,j,k));if(L)for(const n of L)if(!_hit.has(n)){_hit.add(n);if(fn(n*9))return true}}return false}
// рух від o до p короткими кроками: кулю виштовхує з поверхонь, а крізь поверхню крок не проходить ніколи
const _p0=V(),_p1=V(),_dp=V();function solidMove(o,p){if(!CUR.tri)triGrid(CUR);const t=CUR.tri.T;_p1.copy(p);_dp.copy(p).sub(o);const n=Math.max(1,Math.ceil(_dp.length()/.12));if(n>40)return;_dp.multiplyScalar(1/n);p.copy(o);
 for(let s=0;s<n;s++){_p0.copy(p);p.add(_dp);for(let i=0;i<4;i++){let m=0;around3(p,ME_R,q=>{closeTri(t,q,p.x,p.y,p.z);const x=p.x-_cp[0],y=p.y-_cp[1],z=p.z-_cp[2],d=Math.sqrt(x*x+y*y+z*z);if(d<ME_R-.001&&d>1e-5){const k=(ME_R-d)/d;p.x+=x*k;p.y+=y*k;p.z+=z*k;m=1}});if(!m)break}
  const X=p.x-_p0.x,Y=p.y-_p0.y,Z=p.z-_p0.z;if(around3(_p0,Math.max(.3,Math.hypot(X,Y,Z)),q=>crossTri(t,q,_p0.x,_p0.y,_p0.z,X,Y,Z))){p.copy(_p0);break}}}
