// Гра з іконки на екрані «Додому» (app): смуг браузера немає, тож кнопка лише кладе гру горизонтально, вибір запам'ятовується.
// Екран: «на весь екран» і горизонтальна гра. Де браузер не вміє повного екрана чи не повертається сам (iPhone),
// уся сторінка повертається на 90° за годинниковою стрілкою, а дотики перераховуються в повернуті координати.
const SCR=(()=>{
const root=document.documentElement,B=document.body,subs=[];let on=false,rot=false,flip=null,W=innerWidth,H=innerHeight;
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement,coarse=matchMedia('(pointer:coarse)').matches,
 ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,app=coarse&&(navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches),LK='aqualanger-land';
if(app)try{on=localStorage.getItem(LK)=='1'}catch(e){}
function apply(){const w=innerWidth,h=innerHeight,was=rot;rot=on&&coarse&&h>w;W=rot?h:w;H=rot?w:h;
 B.style.cssText=rot?`position:fixed;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;transform:translateX(${H}px) rotate(90deg)`:'';
 const c=root.classList;c.toggle('rot',rot);c.toggle('narrow',W<=760);c.toggle('wide',W>=760);c.toggle('short',H<=480);c.toggle('side',W>=760||H<=480);c.toggle('w420',W>=420);c.toggle('w400',W<=400);c.toggle('fs',on);c.toggle('app',app);c.toggle('land',w>h);
 for(const f of subs)f();if(was&&on&&!rot&&!app&&!fsEl()&&w>h&&flip)flip()}
async function toggle(){on=!on;if(app)try{localStorage.setItem(LK,on?'1':'0')}catch(e){}if(app&&ios)return apply();if(on){const rq=root.requestFullscreen||root.webkitRequestFullscreen;try{if(rq)await rq.call(root,{navigationUI:'hide'})}catch(e){}try{if(coarse&&fsEl())await screen.orientation.lock('landscape')}catch(e){}if(!fsEl()&&!coarse)on=false}
 else{try{screen.orientation.unlock()}catch(e){}try{if(fsEl())await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}}apply()}
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{if(!fsEl()&&on&&!rot)on=false;apply()});
addEventListener('resize',apply);apply();
return{toggle,app,ios,sub:f=>subs.push(f),// чи доведеться повертати сторінку самим (iPhone), і що робити, коли телефон повернув екран сам
 get own(){return coarse&&!app&&(/iPhone|iPod/.test(navigator.userAgent)||!(root.requestFullscreen||root.webkitRequestFullscreen))&&innerHeight>innerWidth},set flip(f){flip=f},get w(){return W},get h(){return H},get on(){return on},get rot(){return rot},x:e=>rot?e.clientY:e.clientX,y:e=>rot?innerWidth-e.clientX:e.clientY}})();
