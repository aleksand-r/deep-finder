// Дрібниці на дні: купки камінців, мушлі, гілочки й листя. Видно лише зблизька (near), тож кадр майже не важчає.
// Додається один раз до кожної водойми, коли її вперше відкрито (setLoc у sky.js); знахідки лежать вільно, бо partGrass розсуває й ці дрібниці.
const LITTER=(()=>{
const M={};const mt=()=>{if(!M.r){M.r=Object.assign(mat({tex:'rock',near:1,scale_:'1.7'}),{soft:1});M.s=Object.assign(mat({clean:1,near:1,side:T.DoubleSide}),{soft:1})}return M};
const stone=(r,c,p,q,s)=>part(rough(new T.IcosahedronGeometry(r,r>.045?1:0),.22),c,p,q,s);
// купка: один-два більші камінці й дрібнота довкола, усі втоплені в пісок
const pile=(n,c)=>{const L=[];for(let i=0;i<n;i++){const big=i<2,a=rnd()*6.28,d=big?rr(0,.10):rr(.08,.36),r=big?rr(.050,.085):rr(.014,.036);L.push(stone(r,c[rnd()*c.length|0],[Math.cos(a)*d,r*.18,Math.sin(a)*d],[rr(-.3,.3),rnd()*6.28,rr(-.3,.3)],[rr(1,1.35),rr(.5,.75),1]))}return merge(L)};
// стулка гребінця: віяло з ребрами
const fan=(c1,c2)=>{const g=grid(16,5,(i,j)=>{const a=(i/16-.5)*2.5,t=j/5,r=.055*t*(1+.05*Math.cos(i*Math.PI)*t),y=.020*Math.sin(t*2.6)+.004*Math.cos(i*Math.PI)*t;return[Math.sin(a)*r,y,Math.cos(a)*r]});return part(g,(x,y,z)=>lin(c1).lerp(lin(c2),clamp(.5+.5*Math.sin(Math.hypot(x,z)*260),0,1)*.6),[0,.004,-.02],[.12,0,.08])};
// закручена мушля
const whelk=(c1,c2)=>{const g=grid(30,7,(i,j)=>{const t=i/30,a=t*15.7,R=.024*Math.pow(1-t,1.1),r=.018*Math.pow(1-t,1.05)+.0006,f=j/7*6.283;return[Math.cos(a)*(R+r*Math.cos(f)),.062*t+r*Math.sin(f)*1.1,Math.sin(a)*(R+r*Math.cos(f))]});return part(g,(x,y,z)=>lin(c1).lerp(lin(c2),clamp(.5+.5*Math.sin(y*420+x*90),0,1)),[0,.014,0],[1.35,.4,0])};
const twig=()=>{const c=(x,y,z)=>lin('#4a3823').multiplyScalar(.75+.5*Math.abs(noise(x*30,z*30))),L=[part(tubeL([[-.22,.010,0],[-.06,.022,.02],[.08,.014,-.01],[.24,.012,.03]],.0085),c),part(tubeL([[-.02,.018,.015],[.05,.030,.08],[.10,.020,.13]],.005),c)];return merge(L)};
const tubeL=(p,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>V(...a))),9,r,5,false);
const leaves=()=>merge([0,1,2].map(i=>{const g=grid(6,2,(a,b)=>{const t=a/6,w=.026*Math.sin(Math.PI*Math.pow(t,.8)),s=b-1;return[(t-.5)*.10,.006+.010*Math.sin(t*4+i)+Math.abs(s)*.005,s*w]});return part(g,(x,y,z)=>lin(['#6b5426','#57461f','#7d5a2a'][i]).multiplyScalar(Math.abs(z)<.004?.6:1),[rr(-.12,.12),.002*i,rr(-.12,.12)],[0,rnd()*6.28,0])}));
const GEO_={},geo=(k,f)=>GEO_[k]||(GEO_[k]=f());
return{add(k){const l=LOC[k];if(l.lit_)return;l.lit_=1;const sd=seed;seed=4242;const m=mt(),fresh=k=='river'||k=='lake',deep=k=='abyss',W=k=='river'?0:k=='lake'?92:k=='abyss'?84:k=='sea'?98:82;
 const cols=fresh?['#8a8470','#6f6a5a','#a39a80','#5d5a50','#8d7a62']:deep?['#77736c','#55524f','#8f8a80']:['#a89f8c','#857d70','#c4b89c','#6d6a66','#a58a78','#d9cfba'];
 const at=(o,a,b,q,f)=>{let x,z;if(k=='river'){z=rr(-90,28);x=cx(z)+rr(-1,1)*half(z)*.93}else{x=rr(-W,W);z=rr(-W,W)-(k=='sea'?22:0)}const y=ground(x,z);if(-y<a||-y>b||noise(x*f+q,z*f-q)<-.02&&rnd()>.16)return false;for(const s of l.solid)if(!s.hx&&Math.hypot(x-s.x,z-s.z)<s.r+.1)return false;o.position.set(x,y-.004,z);
  // лягає вздовж схилу
  const e=.25,nx=(ground(x-e,z)-ground(x+e,z))/(2*e),nz=(ground(x,z-e)-ground(x,z+e))/(2*e);if(Math.hypot(nx,nz)>1)return false;const ry=o.rotation.y;o.quaternion.setFromUnitVectors(V(0,1,0),V(nx,1,nz).normalize()).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),ry));return true};
 const n=k=='river'?420:k=='lake'?1300:1500,D=deep?999:60;
 for(let i=0;i<3;i++)scatter(geo((fresh?'f':deep?'d':'s')+i,()=>pile(7+i*3,cols)),m.r,n,o=>{if(!at(o,.7,D,13+i*0,.21))return;o.scale.setScalar(rr(.55,1.35)*(i==2?1.25:1));return tint(.6,1.1)});
 if(!fresh&&!deep){scatter(geo('fan',()=>fan('#e8cdb4','#c98a72')),m.s,900,o=>{if(!at(o,1,D,41,.19))return;o.scale.setScalar(rr(.7,1.5));return tint(.7,1.1)});scatter(geo('wh',()=>whelk('#d8c3a0','#8a5a40')),m.s,500,o=>{if(!at(o,1,D,67,.23))return;o.scale.setScalar(rr(.7,1.5));return tint(.7,1.1)})}
 if(fresh){const q=k=='river'?1:2.4;scatter(geo('tw',twig),m.s,260*q|0,o=>{if(!at(o,.8,D,23,.17))return;o.scale.setScalar(rr(.7,1.9));return tint(.6,1.1)});scatter(geo('lv',leaves),m.s,420*q|0,o=>{if(!at(o,.8,D,29,.2))return;o.scale.setScalar(rr(.7,1.3));return tint(.6,1.2)})}
 seed=sd}}})();
