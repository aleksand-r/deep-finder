// Гра з іконки на екрані «Додому» (app): смуг браузера немає, гра й так на весь екран, а кладеться так, як тримають телефон. Кнопка там не потрібна.
// Екран: «на весь екран» і горизонтальна гра. Де браузер не вміє повного екрана чи не повертається сам (iPhone),
// уся сторінка повертається на 90° за годинниковою стрілкою, а дотики перераховуються в повернуті координати.
const SCR=(()=>{
const root=document.documentElement,B=document.body,subs=[];let on=false,rot=false,W=innerWidth,H=innerHeight;
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement,coarse=matchMedia('(pointer:coarse)').matches,
 ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,app=coarse&&(navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches);let lw=0,lh=0;
function apply(){const w=lw=innerWidth,h=lh=innerHeight;rot=on&&coarse&&h>w;W=rot?h:w;H=rot?w:h;
 B.style.cssText=rot?`position:fixed;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;transform:translateX(${H}px) rotate(90deg)`:'';
 const c=root.classList;c.toggle('rot',rot);c.toggle('narrow',W<=760);c.toggle('wide',W>=760);c.toggle('short',H<=480);c.toggle('side',W>=760||H<=480);c.toggle('w420',W>=420);c.toggle('w400',W<=400);c.toggle('fs',on);c.toggle('app',app);c.toggle('land',w>h);c.toggle('touch',coarse);c.toggle('phone',coarse&&Math.min(W,H)<=500);c.toggle('hz',coarse&&H<=480&&W>H);const big=W>=760&&H>480;c.toggle('dsk',big);root.style.setProperty('--uz',big?Math.max(1,Math.min(2,W/1440,H/860)).toFixed(3):1);const side=w>h?((window.orientation??screen.orientation?.angle)==90?1:-1):0;c.toggle('isl',side>0);c.toggle('isr',side<0);// з якого боку острівець: з другого боку відступ не потрібен

 for(const f of subs)f()}
async function toggle(){if(app)return;on=!on;if(on){const rq=root.requestFullscreen||root.webkitRequestFullscreen;try{if(rq)await rq.call(root,{navigationUI:'hide'})}catch(e){}try{if(coarse&&fsEl())await screen.orientation.lock('landscape')}catch(e){}if(!fsEl()&&!coarse)on=false}
 else{try{screen.orientation.unlock()}catch(e){}try{if(fsEl())await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}}apply()}
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{if(!fsEl()&&on&&!rot)on=false;apply()});
// iPhone повідомляє про поворот раніше, ніж міняє розміри, тому перевіряємо їх ще кілька разів і далі зрідка
// Після повороту iPhone буває лишає сторінку з іконки прокрученою на висоту рядка стану (scrollY -59…-62): намальовано все на місці, а дотики влучають зі зсувом.
// Гра ніколи не прокручується, тож повертаємо в нуль; не чіпаємо лише під час набору тексту (зсув від клавіатури) і збільшення пальцями.
const home=()=>{const v=window.visualViewport,a=document.activeElement;if(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)||v&&Math.abs(v.scale-1)>.01)return;if(window.scrollX||window.scrollY||v&&(Math.abs(v.offsetTop)>.5||Math.abs(v.offsetLeft)>.5))window.scrollTo(0,0)};
const chk=()=>{if(innerWidth!=lw||innerHeight!=lh)apply();home()},turn=()=>{apply();home();for(const t of[80,250,500,900,1400])setTimeout(chk,t);setTimeout(apply,350)};
addEventListener('resize',turn);addEventListener('orientationchange',turn);if(window.visualViewport)for(const n of['resize','scroll'])visualViewport.addEventListener(n,chk);addEventListener('scroll',home,{passive:true});document.addEventListener('focusout',()=>setTimeout(home,300));document.addEventListener('visibilitychange',turn);setInterval(chk,800);apply();
return{toggle,app,ios,sub:f=>subs.push(f),// own: чи доведеться повертати сторінку самим (iPhone)
 get own(){return coarse&&!app&&(/iPhone|iPod/.test(navigator.userAgent)||!(root.requestFullscreen||root.webkitRequestFullscreen))&&innerHeight>innerWidth},get w(){return W},get h(){return H},get on(){return on},get rot(){return rot},x:e=>rot?e.clientY:e.clientX,y:e=>rot?innerWidth-e.clientX:e.clientY}})();
