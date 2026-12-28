// Головний екран: під час кожного запуску випадкова картинка. Логотип, опис і кнопки ті самі.
// river: затонулий човен під старим деревом (його камера в idle(), game.js); pier: вечірній причал із маяком.
// Нова сцена = новий рядок у TITLES. Перевірка однієї сцени: window.TPICK до завантаження.
(async()=>{const root=document.documentElement,TITLES={river:null,pier:pier},K=Object.keys(TITLES),k=TITLES.hasOwnProperty(window.TPICK)?window.TPICK:K[Math.random()*K.length|0];
 if(TITLES[k])root.classList.add('twait');// поки сцена будується, не показуємо чужу картинку
 try{while(!window.texOk)await new Promise(r=>setTimeout(r,60));if(game.mode=='title'&&TITLES[k])await TITLES[k]()}
 catch(e){console.warn(e);TSC='river';window.TCAM=null;if(game.mode=='title')game.setLoc('river')}
 if(game.mode=='title')game.snap();window.TITLEOK=k;setTimeout(()=>root.classList.remove('twait'),120);

async function pier(){const M=await import(new URL('t3d-b482f5ff/scene.js',document.baseURI));if(game.mode!='title')return;game.setLoc('sea');TSC='sea';const{g,put}=TITLE3D(RR,above);g.position.set(-.42,.985,40.75);
 const L=[],C=['#8d7049','#a98a60','#9a7b53','#b3966c'];
 for(let i=0;i<3;i++){for(const s of[-1,1])timber(L,new THREE.BoxGeometry(.80,.118,.03),lin2(C[i]),0,.40,.06,[-.05,.06+i*.125,.55+s*.25]);for(const s of[-1,1])timber(L,new THREE.BoxGeometry(.03,.118,.47),lin2(C[i+1]),2,.235,.06,[-.05+s*.385,.06+i*.125,.55])}
 for(let i=0;i<5;i++)timber(L,new THREE.BoxGeometry(.84,.028,.108),lin2(C[i%4]),0,.42,.054,[-.05,.39,.324+i*.113]);planks(L,g);
 put('tank',.02,0,-.28,[0,-.25,0],.40);put('tank',.42,0,-.12,[0,-.5,0],.40);put('mask',-.18,.405,.60,[-.10,-.55,0],.20);put('torch',.22,.405,.62,[Math.PI/2,0,.9],.17);
 // маяк світиться: ті самі два промені, що й уночі в морі, лише яскравіші, і сяйво лампи, що спалахує, коли промінь дивиться на нас
 const lb=above.children.find(o=>o.isGroup&&Math.abs(o.position.y-13.75)<.01&&o.position.x==LIGHT.x),un=[];if(lb)for(const m of lb.children){un.push([m.material.uniforms,m.material.uniforms.uNight]);m.material.uniforms.uNight={value:1.7}}
 const cv=document.createElement('canvas');cv.width=cv.height=128;{const c=cv.getContext('2d'),q=c.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,250,225,1)');q.addColorStop(.12,'rgba(255,232,160,.85)');q.addColorStop(.4,'rgba(255,196,110,.22)');q.addColorStop(1,'rgba(255,180,90,0)');c.fillStyle=q;c.fillRect(0,0,128,128)}
 const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,depthTest:false,toneMapped:false}));gl.position.set(LIGHT.x+.9,13.75,LIGHT.z+1.1);gl.renderOrder=8;above.add(gl);
 const st=document.getElementById('start'),go=st.onclick;st.onclick=e=>{g.visible=gl.visible=false;for(const[u,v]of un)u.uNight=v;TSC='river';window.TCAM=null;go(e)};
 window.TCAM=(cam,t,as)=>{const s=Math.sin(t*.16)*.10,w=Math.sin(t*.45)*.025;if(as<1){cam.position.set(-1.5+s,2.45+w,45.6);cam.lookAt(-4.6,1.7,30)}else{cam.position.set(-.55+s,1.92+w,44.1);cam.lookAt(-7.4+s*.4,1.62,34.4)}
  // кут між променем і напрямом на камеру
  const a=lb?Math.atan2(cam.position.x-LIGHT.x,cam.position.z-LIGHT.z)-lb.rotation.y:0,f=Math.pow(Math.abs(Math.cos(a)),14);gl.scale.setScalar(9+f*15);gl.material.opacity=.8+.2*f}}
})();
