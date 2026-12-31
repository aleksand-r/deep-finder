// Перенесення прогресу між адресами гри: стан стискається в один рядок, гравець копіює його в одній грі й вставляє в іншій.
// Гра з іконки на екрані «Додому» має власне сховище, окреме від Safari, тож код вставляють уже в самій грі.
const MOVE=(()=>{
const $=i=>document.getElementById(i),KEY='aqualanger-v1',PK='aqualanger-pics',TAG='AKVA1.',T2='AKVA2.',inClaude=!!window.claude;
const plu=(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c,num=n=>Math.round(n||0).toLocaleString('uk-UA');
const pipe=async(bytes,T)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(T)).arrayBuffer());
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
// gzip має контрольну суму: обрізаний чи зіпсований код не розпакується
// спершу save(): так усі мітки часу у стані збігаються, і після вставляння речі не здвоюються
async function pack(){if(game.S.seen)game.save();const o={g:'aqualanger',s:game.flat(),p:FILM.covers()};return TAG+b64(await pipe(new TextEncoder().encode(JSON.stringify(o)),new CompressionStream('gzip')))}
// короткий код для нотатки чи месенджера: увесь прогрес, але без обкладинок роликів, давніх дописів і їхніх коментарів. Вони є лише у файлі.
// Замість _ тут плюс: Telegram перетворює __ на курсив і псує код
const cut=(L,n,c)=>(L||[]).slice(0,n).map((p,i)=>i<c||!p.m?p:{...p,m:[]});
function slim(f){const s={...f},G=s.gr||{},W=G.w||[];for(const k of['keep','keepO','keepC','keepU','keepTs','ts','said'])delete s[k];if(s.bm)s.bm={...s.bm,box:null};s.posts=cut(s.posts,12,2);s.gr={...G,n:(G.n||[]).slice(0,10),w:cut(W.filter(p=>p.t!='town'),6,2).concat(cut(W.filter(p=>p.t=='town'),4,0))};return s}
const MB=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function short(){if(game.S.seen)game.save();const s=slim(game.flat()),K=Object.keys(s.map||{}).slice(0,15),text=JSON.stringify({...s,map:K}),u=ZIP.pack(text,K.map(k=>MB(s.map[k])));
 // перевіряємо код одразу: якщо він не читається назад, віддаємо старий, довгий
 const c=T2+b64(u).replace(/_/g,'+');const o=await unpack(c);if(JSON.stringify({...o.s,map:K})!=text||K.some(k=>o.s.map[k]!=s.map[k]))throw Error('mismatch');return c}
const un2=t=>{const r=ZIP.unpack(un64(t.replace(/\+/g,'_'))),s=JSON.parse(r.text),m={};s.map.forEach((k,i)=>{let b='';for(const v of r.grids[i])b+=String.fromCharCode(v);m[k]=btoa(b)});s.map=m;return{g:'aqualanger',s,p:{}}};
async function unpack(text){const t=String(text||'').replace(/\s+/g,''),j=t.indexOf(T2),i=t.indexOf(TAG);if(i<0&&j<0)throw Error('not a code');const o=j>=0?un2((t.slice(j+T2.length).match(/^[\w+-]*/)||[''])[0]):JSON.parse(new TextDecoder().decode(await pipe(un64((t.slice(i+TAG.length).match(/^[\w-]*/)||[''])[0]),new DecompressionStream('gzip'))));
 const s=o&&o.s;if(!s||o.g!='aqualanger'||!s.gear||typeof s.gear!='object'||!(s.day>=1)||!Number.isFinite(s.money))throw Error('bad state');return o}
const sum=s=>`<div class="sm"><span><b>${num(s.dn||s.day)}</b><small>день</small></span><span><b>${num(s.money)} ₴</b><small>гроші</small></span><span><b>${num([].concat(s.home||[],s.bag||[]).length)}</b><small>${plu([].concat(s.home||[],s.bag||[]).length,'знахідка','знахідки','знахідок')}</small></span></div>`;
let code='',file=null,got=null,back=null;
const say=(id,t,c='')=>{const e=$(id);if(e){e.textContent=t;e.className=c}};
function open(){back=document.activeElement;got=null;code='';file=null;$('mov').hidden=false;draw();$('movX').focus();if(document.exitPointerLock)try{document.exitPointerLock()}catch(e){}
 // код готуємо наперед: iPhone дозволяє копіювати лише одразу після дотику
 short().catch(()=>pack()).then(c=>{code=c;const b=$('mvC');if(b)b.disabled=false},()=>say('mvS1','Цей браузер не вміє зібрати код. Онови систему й спробуй ще раз.','bad'));
 pack().then(c=>{const n='deep-finder-den-'+game.S.dn+'.txt';file=new File(['Deep Finder: збереження, день '+game.S.dn+'\n'+c],n,{type:'text/plain'});const b=$('mvG');if(b)b.disabled=false},()=>{})}
function close(){$('mov').hidden=true;$('movB').textContent='';if(back&&back.focus)back.focus()}
const busy=()=>!['title','shore'].includes(game.mode);
function draw(){const out=`<section><p>${inClaude?'Скопіюй код тут, відкрий гру з іконки, а там у налаштуваннях «Код збереження» натисни «Вставити код».':'У коді вся гра: гроші, знахідки, спорядження. Скопіюй його й збережи в нотатці. З ним продовжиш на іншому пристрої або якщо браузер зітре прогрес.'}</p><div class="act"><button id="mvC" class="${inClaude?'go':''}" ${code?'':'disabled'}>Скопіювати код</button>${inClaude?'':`<button id="mvG" ${file?'':'disabled'}>Поділитися файлом</button>`}</div>${inClaude?'':'<p class="n">Код уміщається в одне повідомлення. У файлі ще й обкладинки роликів і давні дописи.</p>'}<p id="mvS1" role="status"></p></section>`,
 inn=inClaude?'':busy()?'<section><p>Щоб вставити прогрес, спершу вийди на берег.</p></section>':`<section><p>Маєш код або файл? Скопіюй код, повернись сюди й натисни «Вставити код», або вибери збережений файл.</p><div class="act"><button id="mvV" class="go">Вставити код</button><button id="mvO">Відкрити файл</button><input id="mvF" type="file" accept=".txt,text/plain" tabindex="-1" aria-hidden="true"></div><p id="mvS2" role="status"></p><div id="mvP"></div></section>`;
 $('movB').innerHTML=inClaude?out:game.S.seen?out+inn:inn;
 if($('mvC'))$('mvC').onclick=copy;if($('mvV')){$('mvV').onclick=paste;$('mvO').onclick=()=>$('mvF').click();$('mvF').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>9e6){say('mvS2','Це не файл збереження.','bad');return}take(await f.text(),1)}}if($('mvG'))$('mvG').onclick=share}
// меню «Поділитися» телефона; де його немає, файл просто завантажується
async function share(){if(!file)return;const d={files:[file]};if(navigator.canShare&&navigator.canShare(d)&&matchMedia('(pointer:coarse)').matches){try{await navigator.share(d);say('mvS1','Файл передано. Збережи його там, де не загубиш.','ok');return}catch(e){if(e.name=='AbortError')return}}
 const a=document.createElement('a'),u=URL.createObjectURL(file);a.href=u;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4e3);say('mvS1','Файл завантажено: '+file.name,'ok')}
function field(host,label){const a=document.createElement('textarea');a.setAttribute('aria-label',label);a.spellcheck=false;a.autocapitalize='off';for(const n of['keydown','keyup'])a.addEventListener(n,e=>e.stopPropagation());host.append(a);return a}
async function copy(){try{await navigator.clipboard.writeText(code);say('mvS1',inClaude?'Скопійовано. Тепер відкрий гру з іконки й натисни «Вставити код».':'Скопійовано. Встав код у нотатку, щоб не загубити.','ok')}
 catch(e){let a=$('movB').querySelector('.o');if(!a){a=field($('mvC').closest('section'),'Код збереження');a.className='o';a.readOnly=true}a.value=code;a.focus();a.setSelectionRange(0,code.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}
  say('mvS1',ok?'Скопійовано.':'Телефон не дав скопіювати сам. Затисни код нижче, вибери все й скопіюй.',ok?'ok':'bad')}}
async function paste(){let t;try{t=await navigator.clipboard.readText()}catch(e){manual();return}take(t)}
function manual(){say('mvS2','Затисни поле нижче й вибери «Вставити».');const h=$('mvP');h.textContent='';const a=field(h,'Поле для коду збереження');a.placeholder='Сюди';a.addEventListener('paste',e=>{const t=e.clipboardData&&e.clipboardData.getData('text');if(t){e.preventDefault();take(t)}});a.addEventListener('input',()=>{if(a.value.length>40)take(a.value)});a.focus()}
async function take(t,f){let o;try{o=await unpack(t)}catch(e){got=null;const q=$('mvP').querySelector('textarea');if(q)q.value='';say('mvS2',/AKVA[12]\./.test(t||'')?(f?'Файл пошкоджено, прогрес із нього не прочитати.':'Код скопійовано не до кінця. Скопіюй його ще раз повністю.'):f?'У цьому файлі немає збереження гри.':'Тут немає коду збереження. Він починається з AKVA. Спершу скопіюй його.','bad');return}
 got=o;say('mvS2','');const h=$('mvP');h.innerHTML=`<p style="margin-top:14px"><b>Знайдено прогрес</b></p>${sum(o.s)}${game.S.seen?`<p class="bad">Він замінить теперішній: день ${num(game.S.dn)}, ${num(game.S.money)} ₴.</p>`:''}<div class="act"><button id="mvN">Не треба</button><button id="mvY" class="go">Перенести</button></div>`;
 $('mvN').onclick=()=>{got=null;h.textContent=''};$('mvY').onclick=put;$('mvY').scrollIntoView({block:'nearest'})}
function put(){if(!got)return;const s={...got.s,ts:Date.now()};
 for(const k of['keepO','keepC','keepU'])if(s[k])s[k]={...s[k],ts:s.ts};s.keepTs=s.ts;// мітки часу мають збігатися з ts
 try{const old=localStorage.getItem(KEY);if(old&&game.S.seen)localStorage.setItem(KEY+'-before',old);localStorage.setItem(KEY,JSON.stringify(s))}catch(e){say('mvS2','Телефон не дав записати прогрес: бракує місця або сховище вимкнено.','bad');return}
 game.frozen=true;try{localStorage.setItem(PK,JSON.stringify(got.p||{}))}catch(e){}// без обкладинок роликів гра теж працює
 say('mvS2','Перенесено. Запускаю гру…','ok');location.reload()}
$('movX').onclick=close;$('mov').onclick=e=>{if(e.target==$('mov'))close()};
addEventListener('keydown',e=>{if($('mov').hidden)return;if(e.code=='Escape')close();if(e.target.tagName!='BUTTON'||e.code!='Enter'&&e.code!='Space')e.stopImmediatePropagation()},true);
if(!inClaude){if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
// Прогрес із браузера всередині X тощо приходить у Safari в самому посиланні (…#g=AKVA2.код). Беремо його до запуску гри й лише коли тут своєї гри ще немає.
// Посилання може скласти будь-хто, тому з рядків прибираємо розмітку, крім простих тегів
const wash=v=>typeof v=='string'?v.replace(/<(?!\/?(?:b|i|br|small|em)>)[^>]*>?/gi,'').replace(/"/g,'″'):Array.isArray(v)?v.map(wash):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[wash(k),wash(x)])):v;
const link=/[#&?]g=(AKVA2\.[\w+-]+)/.exec(location.href);let bring=null;
if(link&&!inClaude){try{history.replaceState(null,'',location.pathname)}catch(e){}
 bring=(async()=>{try{const old=JSON.parse(localStorage.getItem(KEY)||'null');if(old&&old.seen)return;const s=wash((await unpack(link[1])).s);s.ts=Date.now();localStorage.setItem(KEY,JSON.stringify(s))}catch(e){console.warn('link',e.message)}})()}
return{open,close,pack,short,unpack,bring}})();window.AQWAIT=MOVE.bring;
