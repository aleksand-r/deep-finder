// Перенесення прогресу між адресами гри: стан стискається в один рядок, гравець копіює його в одній грі й вставляє в іншій.
// Гра з іконки на екрані «Додому» має власне сховище, окреме від Safari, тож код вставляють уже в самій грі.
const MOVE=(()=>{
const $=i=>document.getElementById(i),KEY='aqualanger-v1',PK='aqualanger-pics',TAG='AKVA1.',inClaude=!!window.claude;
const plu=(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c,num=n=>Math.round(n||0).toLocaleString('uk-UA');
const pipe=async(bytes,T)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(T)).arrayBuffer());
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
// gzip має контрольну суму: обрізаний чи зіпсований код не розпакується
// спершу save(): так усі мітки часу у стані збігаються, і після вставляння речі не здвоюються
async function pack(){if(game.S.seen)game.save();const o={g:'aqualanger',s:game.flat(),p:FILM.covers()};return TAG+b64(await pipe(new TextEncoder().encode(JSON.stringify(o)),new CompressionStream('gzip')))}
async function unpack(text){const t=String(text||'').replace(/\s+/g,''),i=t.indexOf(TAG);if(i<0)throw Error('not a code');const o=JSON.parse(new TextDecoder().decode(await pipe(un64(t.slice(i+TAG.length)),new DecompressionStream('gzip'))));
 const s=o&&o.s;if(!s||o.g!='aqualanger'||!s.gear||typeof s.gear!='object'||!(s.day>=1)||!Number.isFinite(s.money))throw Error('bad state');return o}
const sum=s=>`<div class="sm"><span><b>${num(s.day)}</b><small>день</small></span><span><b>${num(s.money)} ₴</b><small>гроші</small></span><span><b>${num([].concat(s.home||[],s.bag||[]).length)}</b><small>${plu([].concat(s.home||[],s.bag||[]).length,'знахідка','знахідки','знахідок')}</small></span></div>`;
let code='',got=null,back=null;
const say=(id,t,c='')=>{const e=$(id);if(e){e.textContent=t;e.className=c}};
function open(){back=document.activeElement;got=null;code='';$('mov').hidden=false;draw();$('movX').focus();if(document.exitPointerLock)try{document.exitPointerLock()}catch(e){}
 // код готуємо наперед: iPhone дозволяє копіювати лише одразу після дотику
 pack().then(c=>{code=c;const b=$('mvC');if(b)b.disabled=false},()=>say('mvS1','Цей браузер не вміє зібрати код. Онови систему й спробуй ще раз.','bad'))}
function close(){$('mov').hidden=true;$('movB').textContent='';if(back&&back.focus)back.focus()}
const busy=()=>!['title','shore'].includes(game.mode);
function draw(){const out=`<section><p>${inClaude?'Скопіюй код тут, відкрий гру з іконки, а там у налаштуваннях «Код збереження» натисни «Вставити код».':'У коді вся гра: гроші, знахідки, спорядження. Скопіюй його й збережи в нотатці. З ним продовжиш на іншому пристрої або якщо браузер зітре прогрес.'}</p><div class="act"><button id="mvC" class="${inClaude?'go':''}" ${code?'':'disabled'}>Скопіювати код</button></div><p id="mvS1" role="status"></p></section>`,
 inn=inClaude?'':busy()?'<section><p>Щоб вставити прогрес, спершу вийди на берег.</p></section>':`<section><p>Маєш код? Скопіюй його з нотатки або з гри на іншому пристрої, повернись сюди й натисни кнопку.</p><div class="act"><button id="mvV" class="go">Вставити код</button></div><p id="mvS2" role="status"></p><div id="mvP"></div></section>`;
 $('movB').innerHTML=inClaude?out:game.S.seen?out+inn:inn;
 if($('mvC'))$('mvC').onclick=copy;if($('mvV'))$('mvV').onclick=paste}
function field(host,label){const a=document.createElement('textarea');a.setAttribute('aria-label',label);a.spellcheck=false;a.autocapitalize='off';for(const n of['keydown','keyup'])a.addEventListener(n,e=>e.stopPropagation());host.append(a);return a}
async function copy(){try{await navigator.clipboard.writeText(code);say('mvS1',inClaude?'Скопійовано. Тепер відкрий гру з іконки й натисни «Вставити код».':'Скопійовано. Встав код у нотатку, щоб не загубити.','ok')}
 catch(e){let a=$('movB').querySelector('.o');if(!a){a=field($('mvC').closest('section'),'Код збереження');a.className='o';a.readOnly=true}a.value=code;a.focus();a.setSelectionRange(0,code.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}
  say('mvS1',ok?'Скопійовано.':'Телефон не дав скопіювати сам. Затисни код нижче, вибери все й скопіюй.',ok?'ok':'bad')}}
async function paste(){let t;try{t=await navigator.clipboard.readText()}catch(e){manual();return}take(t)}
function manual(){say('mvS2','Затисни поле нижче й вибери «Вставити».');const h=$('mvP');h.textContent='';const a=field(h,'Поле для коду збереження');a.placeholder='Сюди';a.addEventListener('paste',e=>{const t=e.clipboardData&&e.clipboardData.getData('text');if(t){e.preventDefault();take(t)}});a.addEventListener('input',()=>{if(a.value.length>40)take(a.value)});a.focus()}
async function take(t){let o;try{o=await unpack(t)}catch(e){got=null;const f=$('mvP').querySelector('textarea');if(f)f.value='';say('mvS2',/AKVA1\./.test(t||'')?'Код скопійовано не до кінця. Скопіюй його ще раз повністю.':'Тут немає коду збереження. Він починається з AKVA1. Спершу скопіюй його.','bad');return}
 got=o;say('mvS2','');const h=$('mvP');h.innerHTML=`<p style="margin-top:14px"><b>Знайдено прогрес</b></p>${sum(o.s)}${game.S.seen?`<p class="bad">Він замінить теперішній: день ${num(game.S.day)}, ${num(game.S.money)} ₴.</p>`:''}<div class="act"><button id="mvN">Не треба</button><button id="mvY" class="go">Перенести</button></div>`;
 $('mvN').onclick=()=>{got=null;h.textContent=''};$('mvY').onclick=put;$('mvY').scrollIntoView({block:'nearest'})}
function put(){if(!got)return;const s={...got.s,ts:Date.now()};
 for(const k of['keepO','keepC'])if(s[k])s[k]={...s[k],ts:s.ts};s.keepTs=s.ts;// мітки часу мають збігатися з ts
 try{const old=localStorage.getItem(KEY);if(old&&game.S.seen)localStorage.setItem(KEY+'-before',old);localStorage.setItem(KEY,JSON.stringify(s))}catch(e){say('mvS2','Телефон не дав записати прогрес: бракує місця або сховище вимкнено.','bad');return}
 game.frozen=true;try{localStorage.setItem(PK,JSON.stringify(got.p||{}))}catch(e){}// без обкладинок роликів гра теж працює
 say('mvS2','Перенесено. Запускаю гру…','ok');location.reload()}
$('movX').onclick=close;$('mov').onclick=e=>{if(e.target==$('mov'))close()};
addEventListener('keydown',e=>{if($('mov').hidden)return;if(e.code=='Escape')close();if(e.target.tagName!='BUTTON'||e.code!='Enter'&&e.code!='Space')e.stopImmediatePropagation()},true);
// на iPhone у браузері: як поставити гру на екран «Додому», у налаштуваннях, а не на титулі
const framed=(()=>{try{return window.top!==window.self}catch(e){return true}})();
if(!inClaude){if(SCR.ios&&!SCR.app&&!framed){$('inst').hidden=false;const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;$('inst').innerHTML=`<b>Щоб грати без смуг браузера</b><ol><li>Торкнись ${ic('M4 6h16M4 12h16M4 18h10')} ліворуч від адреси сайту. Якщо її там немає, шукай •••.</li><li>«Поширити» ${ic('M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2')}</li><li>«На Початковий екран», «Додати»</li></ol>Гра з іконки зберігається окремо, тож візьми з собою код збереження.`}
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
return{open,close,pack,unpack}})();
