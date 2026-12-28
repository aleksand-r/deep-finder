// Реалістичне світло: тіні від сонця, затінення щілин. Три рівні якості: 3 = усе, 2 = прості тіні, 1 = без тіней.
const SHADE=(()=>{
const KEY='aqualanger-gfx',DAY=864e5;let lv=3;
// рівень, на якому телефон устигав минулого разу; за два дні пробуємо найкращий знову
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&Date.now()-s.t<2*DAY&&[1,2,3].includes(s.l))lv=s.l}catch(e){}
// «Легка графіка» з налаштувань: гравець сам лишає найнижчий рівень, доки не вимкне
const LK='aqualanger-lite';let lite=false;try{lite=localStorage.getItem(LK)=='1'}catch(e){}if(lite)lv=1;
const L=sun.shadow,x=V(),y=V(),z=V(),c=V(),f=V(),up=V(0,1,0);let n=0,loc=null,R0=0,R_=null,tick=0,last=V(0,-999,0),dir=V();
L.bias=-.0006;L.normalBias=.05;scene.add(sun.target);
// під водою берег і міст не малюються, але їхня тінь на дні має лишатися: показуємо їх лише мапі тіней
const um=L.updateMatrices.bind(L);let hid=null;L.updateMatrices=l=>{if(!above.visible){hid=above;above.visible=true}um(l)};scene.onAfterRender=()=>{if(hid){hid.visible=false;hid=null}};
function apply(){sun.castShadow=lv>1;const s=lv>2?2048:1024;if(L.mapSize.x!=s){L.mapSize.set(s,s);if(L.map){L.map.dispose();L.map=null}}n=0;loc=null}
apply();
const cast=o=>{if(!o.isMesh||!o.material||!o.material.lit)return;let a=false;for(let p=o;p;p=p.parent)if(p==cam)a=true;o.receiveShadow=true;o.castShadow=!a&&!o.material.near&&(lv>2||!o.material.sway)};
// викликається перед кожним кадром світу
function update(R){if(!R_){R_=R;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false}
 if(lv<2)return;sun.intensity*=1.4;hemi.intensity*=.95;
 if(loc!=CUR||(tick=(tick+1)%40)==0){scene.traverse(cast);if(loc!=CUR){loc=CUR;n=0}}
 // мапу тіней оновлюємо не щокадру: раз на кілька кадрів або коли пірнальник відплив
 const r=U.uUnder.value?26:46;cam.getWorldDirection(f);c.copy(cam.position).addScaledVector(f,r*.5);
 if(n>0&&r==R0&&last.distanceToSquared(c)<9&&dir.distanceToSquared(U.uSun.value)<1e-6){n--;place();return}
 n=lv>2?2:5;R0=r;last.copy(c);dir.copy(U.uSun.value);R.shadowMap.needsUpdate=true;
 // крок мапи кратний її точці, щоб краї тіней не тремтіли
 z.copy(dir);x.crossVectors(up,z).normalize();y.crossVectors(z,x);const t=2*r/L.mapSize.x,a=Math.round(c.dot(x)/t)*t,b=Math.round(c.dot(y)/t)*t,d=c.dot(z);sc.copy(x).multiplyScalar(a).addScaledVector(y,b).addScaledVector(z,d);
 const k=L.camera;k.left=k.bottom=-r;k.right=k.top=r;k.near=1;k.far=150;k.updateProjectionMatrix();place()}
const sc=V();function place(){sun.target.position.copy(sc);sun.position.copy(sc).addScaledVector(dir,75)}
return{update,get lite(){return lite},set lite(v){lite=v;try{localStorage.setItem(LK,v?'1':'0');localStorage.removeItem(KEY)}catch(e){}lv=v?1:3;apply()},get level(){return lv},set level(v){lv=v;apply();try{localStorage.setItem(KEY,JSON.stringify({l:v,t:Date.now()}))}catch(e){}}}})();
