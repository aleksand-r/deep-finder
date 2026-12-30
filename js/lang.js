// Вибір мови. Англійська копія js-en/ і window.LANG з'являються лише в зібраному сайті (build.py), без них розділу немає.
// Збереження несе свою мову в S.lg; рядки в ньому перекладає js-en/swap.js під час запуску, коли мова гри інша.
{const $=i=>document.getElementById(i),L=window.LANG;
if(L){$('lngO').hidden=false;const G=()=>['title','shore'].includes(game.mode);
 for(const b of $('lngO').querySelectorAll('button')){b.setAttribute('aria-pressed',b.lang==L);b.onclick=()=>{if(b.lang==L)return;if(!G()){$('lngN').hidden=false;return}if(game.S.seen)game.save();try{localStorage.setItem('aqualanger-lang',b.lang)}catch(e){}location.reload()}}
 $('setX').addEventListener('click',()=>{$('lngN').hidden=true})}}
