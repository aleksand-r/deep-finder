// «Грай на весь екран»: як поставити гру на головний екран телефона. Відкривають його м'яка підказка на березі, кнопка «На весь екран» і кнопка в налаштуваннях.
// Назви пунктів з довідок Apple (uk-ua, iOS 27) і Google Chrome (uk). На комп'ютері, у ярлику та всередині Claude вікна немає.
const HOME=(()=>{
const $=i=>document.getElementById(i),KEY='aqualanger-home',U=navigator.userAgent,droid=/Android/.test(U),ipad=SCR.ios&&!/iPhone|iPod/.test(U),
 framed=(()=>{try{return window.top!==window.self}catch(e){return true}})(),can=(SCR.ios||droid)&&!SCR.app&&!framed&&!window.claude;
// браузер усередині Telegram, X, Instagram тощо ярлика не вміє: спершу треба відкрити справжній
const inner=!!(window.INAPP&&INAPP.on),other=/CriOS|FxiOS|EdgiOS|OPT\//.test(U),
 ver=+(U.match(/Version\/(\d+)/)||[])[1]||0;
const got=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}},put=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
let back=null,ask=null,done=!!got().ok,by=null;// by: вікно відкрила кнопка «На весь екран» {end, go}
const svg=(d,c='')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,
 MENU='M4 6h16M4 12h16M4 18h10',SHARE='M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2',PLUS='M5 4h14v16H5zM12 8v8M8 12h8',DOTS='M12 5v.01M12 12v.01M12 19v.01',DOT3='M5 12h.01M12 12h.01M19 12h.01',DOWN='M12 4v11M8 11l4 4 4-4M5 20h14';
const bar=(l,r)=>`<span class="ib">${l||''}<i>site</i>${r||''}</span>`,hot=d=>`<b class="hot">${svg(d)}</b>`,cold=d=>`<b>${svg(d)}</b>`,
 row=(d,t,on)=>`<span class="ir${on?' hot':''}">${svg(d)}<em>${t}</em></span>`,icon='<span class="ih"><img alt="" src="icons/icon-192.png"><em>Deep Finder</em></span>',sheet=t=>`<span class="is"><img alt="" src="icons/icon-192.png"><em>Deep Finder</em><b class="hot tx">${t}</b></span>`;
// крок: картинка, текст
function steps(){
 if(inner)return[[row(DOT3,SCR.ios?'Open in Safari':'Open in Chrome',1),SCR.ios?'Tap the Safari icon (the compass) or the ••• menu near the edge of the screen and choose “Open in Safari.”':'Tap the ⋮ menu at the top and choose “Open in Chrome” or “Open in browser.”'],[bar(),'No such option? Copy the link and paste it into the browser yourself.']];
 if(droid)return[[bar('',hot(DOTS)),'Tap the ⋮ menu next to the site address.'],[row(DOWN,'Install and create shortcut',1),'Choose “Install and create shortcut” or “Add to Home screen.”'],[sheet('Install'),'Confirm with “Install.”'],[icon,'Open the game from its icon.']];
 const end=[[row(PLUS,'Add to Home Screen',1),'Scroll down to “Add to Home Screen.”'],[sheet('Add'),'Leave the switch on and tap “Add.”'],[icon,'Open the game from its icon.']];
 if(ipad||other||ver&&ver<26)return[[bar('',hot(SHARE)),`Tap “Share” ${other||ipad?'next to the site address':'in the Safari toolbar'}.`],...end];
 return[[bar(hot(MENU),cold(DOT3)),'Tap the lines to the left of the address. No lines? Then •••.'],[row(SHARE,'Share',1),'Choose “Share.”'],...end]}
function note(){if(inner||droid)return'';// Chrome на Android має одне сховище для сайту й ярлика, iPhone різні
 return game.S.seen?'<div class="nb"><p class="n">Progress in the icon version is separate. To avoid starting over, take a save code and paste it there in Settings.</p><button data-code>Get the save code</button></div>':'<p class="n">It\'s better to do this now: the icon version has its own progress, separate from the browser.</p>'}
// ярлик можна відкласти: у браузері лишається те, що він уміє сам
function alt(){return!by?'':SCR.own?'Just turn the game sideways for now':/iPhone|iPod/.test(U)?'':'Keep playing in the browser for now'}
const goB=c=>`<button id="icoA" class="${c}">${SCR.ios?'Open in Safari':'Open in Chrome'}</button>`;
function draw(){const L=steps();$('icoB').innerHTML=done?'<p class="ok">Done. Close the browser and open Deep Finder from the icon on your home screen.</p>':
 `${inner?`<p>The game is open inside another app. Full screen only works in ${SCR.ios?'Safari':'Chrome'}, and your progress won't disappear there.${game.S.seen?' Your game will move with you.':''}</p>${goB('go')}<p class="n">Button didn't work?</p>`:'<p>For the best experience in full screen, we really recommend adding the game to your home screen. You only need to do it once.</p>'}${ask?'<button id="icoG" class="go">Install</button>':`<ol class="k${L.length}">${L.map(([p,t])=>`<li><span class="ip" aria-hidden="true">${p}</span><span class="it">${t}</span></li>`).join('')}</ol>`}${inner?'<button id="icoL">Copy link</button><p id="icoS" role="status"></p>':''}${note()}${alt()?`<button id="icoN">${alt()}</button>`:''}`;
 if($('icoA'))$('icoA').onclick=()=>{location.href=INAPP.url};
 if($('icoN'))$('icoN').onclick=()=>{const g=by.go;close();g()};
 if($('icoG'))$('icoG').onclick=async()=>{const a=ask;ask=null;try{a.prompt();const r=await a.userChoice;if(r&&r.outcome=='accepted')done=true}catch(e){}draw()};
 if($('icoL'))$('icoL').onclick=async()=>{const u=location.href.split('#')[0];try{await navigator.clipboard.writeText(u);$('icoS').textContent='Copied.'}catch(e){$('icoS').textContent=u}}}
function open(o){if(!can)return;by=o&&o.go?o:null;if(inner&&game.S.seen)MOVE.short().then(c=>{INAPP.carry=c.length<6000?c:''},()=>{});back=document.activeElement;$('icoW').hidden=false;draw();$('icoX').focus({preventScroll:true})}
function close(){$('icoW').hidden=true;$('icoB').textContent='';const o=by;by=null;if(o)o.end();if(back&&back.focus)back.focus({preventScroll:true})}
$('icoX').onclick=close;$('icoW').onclick=e=>{if(e.target==$('icoW'))close()}// код збереження відкривається поверх, а після нього видно ті самі кроки;
addEventListener('keydown',e=>{if($('icoW').hidden)return;if(e.code=='Escape')close();if(e.target.tagName!='BUTTON'||e.code!='Enter'&&e.code!='Space')e.stopImmediatePropagation()},true);
// Chrome на Android сам пропонує встановлення: тоді замість кроків одна кнопка
addEventListener('beforeinstallprompt',e=>{if(!can)return;e.preventDefault();ask=e;if(done){done=false;put({})}if(!$('icoW').hidden)draw()});
addEventListener('appinstalled',()=>{done=true;ask=null;put({ok:1});if(!$('icoW').hidden)draw()});
$('icoO').hidden=!can;$('icoO').onclick=open;
// Спершу гра, потім ярлик: на вході вікон немає. М'яка підказка з'являється на березі після першого занурення або коли гравець уперше поверне телефон боком.
// d: день останньої підказки, k: скільки їх було; після «Пізніше» наступна через 4, 10 і далі 20 занурень. ok: ярлик установлено (знає лише Chrome на Android).
if(can){const tip=document.createElement('div');tip.id='fsT';tip.hidden=true;tip.setAttribute('role','status');$('shore').append(tip);let on=false,calm_=0,wide=innerWidth>innerHeight,turned=false;
 const due=()=>{const o=got(),S=game.S;return!o.ok&&(turned&&!o.k||S.seen&&S.day>1&&(!o.k||S.day<o.d||S.day-o.d>=[4,10,20][Math.min(o.k,3)-1]))};
 const hide=()=>{on=false;tip.hidden=true;tip.textContent=''};
 const show=()=>{const o=got();put({...o,k:(o.k||0)+1,d:game.S.day});on=true;tip.innerHTML='<p><b>Enjoying it?</b> It\'s even better in full screen.</p><div><button id="fsN">Later</button><button id="fsY" class="go">Show me how</button></div>';$('fsN').onclick=hide;$('fsY').onclick=()=>{hide();open()}};
 SCR.sub(()=>{const w=innerWidth>innerHeight;if(w&&!wide&&!SCR.on&&game.mode!='title'){turned=true;if((game.mode=='dive'||game.mode=='sail')&&!got().k&&!got().s){put({...got(),s:1});game.say('It\'s even better in full screen. I\'ll show you how on the shore.',5)}}wide=w});
 setInterval(()=>{const q=game.quiet&&$('icoW').hidden&&!$('push').className&&!document.querySelector('#achT.on');calm_=q?calm_+1:0;tip.hidden=!on||!game.quiet;if(on&&!['shore','work','box'].includes(game.mode))hide();if(!on&&calm_>2&&!SCR.on&&due())show()},500)}
return{open,close,can}})();
