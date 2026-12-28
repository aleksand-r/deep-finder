// Натюрморт на причалі для головного екрана: балон, маска, ласти, ліхтар на ящику
import {A} from './gear.js';
const T=window.THREE;
window.TITLE3D=(R,parent)=>{
 // відблиски: простий вечірній «небосхил», щоб метал і скло не були чорними
 const s=new T.Scene();s.background=new T.Color('#2b2742');const p=(c,k,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 p('#ff8a45',2.2,14,3,-3,.8,-7);p('#ffd9a0',7,1.6,1.2,-2.6,1.6,-7);p('#6a6aa8',1,12,8,0,7,0);p('#4a4d78',.9,12,5,3,2,8);p('#5a3d2c',.5,14,14,0,-5,0);
 const env=new T.PMREMGenerator(R).fromScene(s,.04).texture;
 const g=new T.Group(),put=(k,x,y,z,r,sc)=>{const o=A[k]()[0];o.rotation.set(...r);const w=new T.Group();w.add(o);w.scale.setScalar(sc);w.updateMatrixWorld(true);const b=new T.Box3().setFromObject(w,true);w.position.set(x,y-b.min.y,z);w.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true;const q=m.material;q.envMap=env;q.envMapIntensity=.75}});g.add(w);return w};
 window.PUT=put;parent.add(g);return{g,put}};
window.T3OK=1;
