// «Повідомити про помилку»: запис іде в Google Форму власника гри. Поки F порожнє, кнопки в налаштуваннях немає.
// F: адреса форми до /formResponse, E: номери полів (entry.N) для типу, тексту й даних гри. Обидва є в «заповненому посиланні» форми.
const REPORT=(()=>{
const VER=63,F='https://docs.google.com/forms/d/e/1FAIpQLSfhVrF9MaCAWWopY9ztTiMiFunX-njF4gU-X2lMrCwDpGVgJA/formResponse',E={t:'entry.608113641',x:'entry.1739632102',d:'entry.1312317190'},KEY='aqualanger-rep',MAX=1500,KIND=['Bug','Idea','Feedback'],$=i=>document.getElementById(i);
// TYPE: варіанти відповіді у формі (Помилка, Ідея, Відгук). Записані кодами, щоб переклад їх не зачепив: інше слово форма відхиляє, а гра цього не бачить.
const TYPE=['\u041f\u043e\u043c\u0438\u043b\u043a\u0430','\u0406\u0434\u0435\u044f','\u0412\u0456\u0434\u0433\u0443\u043a'];
const HINT={'Bug':'What happened, and what were you doing just before?','Idea':'What is the game missing?','Feedback':'What do you like and what don\'t you like?'};
let kind=KIND[0],back=null,busy=false,url=F,ent=E;
// модель телефона браузер не каже, тож лише система, її версія й розмір екрана
function phone(){const u=navigator.userAgent,m=u.match(/OS (\d+)[_.](\d+)/)||[],v=u.match(/Version\/([\d.]+)/),a=u.match(/Android ([\d.]+)/),s=/iPhone/.test(u)?'iPhone, iOS '+(v?v[1]:m[1]?m[1]+'.'+m[2]:'?'):/iPad/.test(u)||/Mac/.test(u)&&navigator.maxTouchPoints>1?'iPad'+(v?', Safari '+v[1]:''):a?'Android '+a[1]:/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':/Linux/.test(u)?'Linux':'other';
 return s+', screen '+innerWidth+'×'+innerHeight+(SCR.app?', from icon':'')}
const MODE={shore:'on shore',dive:'underwater',title:'title screen',sail:'in the boat',work:'workshop',box:'chest'};
function data(){const S=game.S,o=['version '+VER+' (EN)',phone()];if(S.seen){o.push((LOC_N[S.loc]||S.loc)+', '+(MODE[game.mode]||game.mode)+(game.mode=='dive'?', depth '+Math.max(0,-game.me.p.y).toFixed(1)+' m':''));o.push('day '+S.dn+', dive '+S.day)}if(typeof SHADE!='undefined')o.push('graphics '+SHADE.level);return o.join('; ')}
const LOC_N={river:'river',lake:'lake',sea:'sea',ocean:'ocean',shoal:'shoal',ship:'ship',abyss:'the deep',exp:'expedition',atl:'Atlant'};
const kept=()=>{try{return localStorage.getItem(KEY)||''}catch(e){return''}},keep=t=>{try{t?localStorage.setItem(KEY,t):localStorage.removeItem(KEY)}catch(e){}};
const say=(t,c='')=>{const e=$('rpS');if(e){e.textContent=t;e.className=c}};
function open(){back=document.activeElement;busy=false;$('rep').hidden=false;draw();$('repX').focus();if(document.exitPointerLock)try{document.exitPointerLock()}catch(e){}}
function close(){$('rep').hidden=true;$('repB').textContent='';if(back&&back.focus)back.focus()}
function draw(){$('repB').innerHTML=`<div class="seg" role="group" aria-label="Type">${KIND.map(k=>`<button data-k="${k}" class="${k==kind?'on':''}" aria-pressed="${k==kind}">${k}</button>`).join('')}</div><textarea id="rpT" maxlength="${MAX}" aria-label="Text" placeholder="${HINT[kind]}"></textarea><p class="n">Sent along with your text: <span id="rpD"></span>. The game doesn't know or send your name, email or location.</p><p id="rpS" role="status"></p><div class="act"><button id="rpG" class="go">Send</button></div>`;
 const a=$('rpT');a.value=kept();$('rpD').textContent=data();a.oninput=()=>{keep(a.value);say('');$('rpG').disabled=!a.value.trim()};for(const n of['keydown','keyup'])a.addEventListener(n,e=>e.stopPropagation());$('rpG').disabled=!a.value.trim();$('rpG').onclick=send;
 for(const b of $('repB').querySelectorAll('[data-k]'))b.onclick=()=>{kind=b.dataset.k;for(const q of $('repB').querySelectorAll('[data-k]')){const y=q.dataset.k==kind;q.className=y?'on':'';q.setAttribute('aria-pressed',y)}a.placeholder=HINT[kind]}}
// форма не дозволяє прочитати відповідь (no-cors): дізнаємось лише, що запит дійшов до сервера
async function send(){const x=$('rpT').value.trim();if(!x||busy)return;busy=true;$('rpG').disabled=true;say('Sending…');const f=new URLSearchParams();f.set(ent.t,TYPE[KIND.indexOf(kind)]);f.set(ent.x,x.slice(0,MAX));f.set(ent.d,data());
 const c=new AbortController(),t=setTimeout(()=>c.abort(),12e3);try{await fetch(url,{method:'POST',mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',body:f,signal:c.signal});keep('');$('repB').innerHTML='<p class="ok big">Sent. Thank you!</p><p>The game\'s author reads every message.</p><div class="act"><button id="rpY" class="go">Next</button></div>';$('rpY').onclick=close;$('rpY').focus()}
 catch(e){say('Not sent: no connection. Your text is saved, try again later.','bad');if($('rpG'))$('rpG').disabled=false}clearTimeout(t);busy=false}
const ready=()=>!!url&&!window.claude,show=()=>{$('repO').hidden=!ready()};
$('repX').onclick=close;$('rep').onclick=e=>{if(e.target==$('rep'))close()};$('repO').onclick=open;
addEventListener('keydown',e=>{if($('rep').hidden)return;if(e.code=='Escape')close();if(e.target.tagName!='BUTTON'||e.code!='Enter'&&e.code!='Space')e.stopImmediatePropagation()},true);show();
return{open,close,data,VER,test(u,e){url=u;ent=e;show()}}})();
