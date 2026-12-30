// «Грай на весь екран»: як поставити гру на головний екран телефона. На заставці під час першого входу з браузера й далі кожного третього, а ще кнопкою в налаштуваннях.
// Назви пунктів з довідок Apple (uk-ua, iOS 27) і Google Chrome (uk). На комп'ютері, у ярлику та всередині Claude вікна немає.
const HOME=(()=>{
const $=i=>document.getElementById(i),KEY='aqualanger-home',U=navigator.userAgent,droid=/Android/.test(U),ipad=SCR.ios&&!/iPhone|iPod/.test(U),
 framed=(()=>{try{return window.top!==window.self}catch(e){return true}})(),can=(SCR.ios||droid)&&!SCR.app&&!framed&&!window.claude;
// браузер усередині Telegram, X, Instagram тощо ярлика не вміє: спершу треба відкрити справжній
const inner=/Twitter|Instagram|FBAN|FBAV|Telegram|Line\/|; wv\)/.test(U)||SCR.ios&&!/Safari\//.test(U),other=/CriOS|FxiOS|EdgiOS|OPT\//.test(U),
 ver=+(U.match(/Version\/(\d+)/)||[])[1]||0;
const EACH=3,GAP=18e5,got=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}},put=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
let back=null,ask=null,done=false;
const svg=(d,c='')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,
 MENU='M4 6h16M4 12h16M4 18h10',SHARE='M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2',PLUS='M5 4h14v16H5zM12 8v8M8 12h8',DOTS='M12 5v.01M12 12v.01M12 19v.01',DOT3='M5 12h.01M12 12h.01M19 12h.01',DOWN='M12 4v11M8 11l4 4 4-4M5 20h14';
const bar=(l,r)=>`<span class="ib">${l||''}<i>сайт</i>${r||''}</span>`,hot=d=>`<b class="hot">${svg(d)}</b>`,cold=d=>`<b>${svg(d)}</b>`,
 row=(d,t,on)=>`<span class="ir${on?' hot':''}">${svg(d)}<em>${t}</em></span>`,icon='<span class="ih"><img alt="" src="icons/icon-192.png"><em>Deep Finder</em></span>',sheet=t=>`<span class="is"><img alt="" src="icons/icon-192.png"><em>Deep Finder</em><b class="hot tx">${t}</b></span>`;
// крок: картинка, текст
function steps(){
 if(inner)return[[row(DOT3,SCR.ios?'Відкрити в Safari':'Відкрити в Chrome',1),`Гру відкрито всередині іншого застосунку. Відкрий його меню ••• і вибери «Відкрити в ${SCR.ios?'Safari':'Chrome'}».`],[bar(),'Немає такого пункту? Скопіюй посилання й встав його в браузер сам.']];
 if(droid)return[[bar('',hot(DOTS)),'Торкнись меню ⋮ біля адреси сайту.'],[row(DOWN,'Установити й створити ярлик',1),'Вибери «Установити й створити ярлик» або «Додати на головний екран».'],[sheet('Установити'),'Підтверди: «Установити».'],[icon,'Відкривай гру з іконки.']];
 const end=[[row(PLUS,'На Початковий екран',1),'Прокрути вниз до «На Початковий екран».'],[sheet('Додати'),'Лиши перемикач увімкненим, торкнись «Додати».'],[icon,'Відкривай гру з іконки.']];
 if(ipad||other||ver&&ver<26)return[[bar('',hot(SHARE)),`Торкнись «Поширити» ${other||ipad?'біля адреси сайту':'на панелі Safari'}.`],...end];
 return[[bar(hot(MENU),cold(DOT3)),'Торкнись рисок ліворуч від адреси. Немає рисок? Тоді •••.'],[row(SHARE,'Поширити',1),'Вибери «Поширити».'],...end]}
function note(){if(inner||droid)return'';// Chrome на Android має одне сховище для сайту й ярлика, iPhone різні
 return game.S.seen?'<div class="nb"><p class="n">У грі з іконки прогрес окремий. Щоб не починати спочатку, візьми код збереження і встав його там у налаштуваннях.</p><button data-code>Взяти код збереження</button></div>':'<p class="n">Краще зробити це зараз: у грі з іконки прогрес свій, окремий від браузера.</p>'}
function draw(){const L=steps();$('icoB').innerHTML=done?'<p class="ok">Готово. Закрий браузер і відкрий Deep Finder з іконки на головному екрані.</p>':
 `<p>Для найкращих вражень і повноекранного режиму дуже радимо додати гру на головний екран. Це потрібно зробити лише один раз.</p>${ask?'<button id="icoG" class="go">Установити</button>':`<ol class="k${L.length}">${L.map(([p,t])=>`<li><span class="ip" aria-hidden="true">${p}</span><span class="it">${t}</span></li>`).join('')}</ol>`}${inner?'<button id="icoL" class="go">Скопіювати посилання</button><p id="icoS" role="status"></p>':''}${note()}`;
 if($('icoG'))$('icoG').onclick=async()=>{const a=ask;ask=null;try{a.prompt();const r=await a.userChoice;if(r&&r.outcome=='accepted')done=true}catch(e){}draw()};
 if($('icoL'))$('icoL').onclick=async()=>{const u=location.href.split('#')[0];try{await navigator.clipboard.writeText(u);$('icoS').textContent='Скопійовано.'}catch(e){$('icoS').textContent=u}}}
function open(){if(!can)return;back=document.activeElement;$('icoW').hidden=false;draw();$('icoX').focus({preventScroll:true})}
function close(){$('icoW').hidden=true;$('icoB').textContent='';if(back&&back.focus)back.focus({preventScroll:true})}
$('icoX').onclick=close;$('icoW').onclick=e=>{if(e.target==$('icoW'))close()}// код збереження відкривається поверх, а після нього видно ті самі кроки;
addEventListener('keydown',e=>{if($('icoW').hidden)return;if(e.code=='Escape')close();if(e.target.tagName!='BUTTON'||e.code!='Enter'&&e.code!='Space')e.stopImmediatePropagation()},true);
// Chrome на Android сам пропонує встановлення: тоді замість кроків одна кнопка
addEventListener('beforeinstallprompt',e=>{if(!can)return;e.preventDefault();ask=e;if(!$('icoW').hidden)draw()});
addEventListener('appinstalled',()=>{done=true;ask=null;put({...got(),ok:1});if(!$('icoW').hidden)draw()});
$('icoO').hidden=!can;$('icoO').onclick=open;
// n: скільки разів заходили з браузера, t: коли востаннє, ok: ярлик установлено (знає лише Chrome на Android).
// Перезавантаження протягом GAP є тим самим входом: iPhone сам перезавантажує вкладку, коли бракує пам'яті.
if(can){const o=got(),now=Date.now(),fresh=!(now-o.t<GAP);if(fresh)o.n=(o.n||0)+1;o.t=now;put(o);
 if(fresh&&!o.ok&&(o.n==1||o.n%EACH==0)){const t=setInterval(()=>{if(game.mode!='title'){clearInterval(t);return}if(window.TITLEOK&&!$('start').disabled&&$('set').hidden&&$('mov').hidden){clearInterval(t);setTimeout(()=>{if(game.mode=='title'&&$('set').hidden&&$('mov').hidden)open()},900)}},200)}}
return{open,close,can}})();
