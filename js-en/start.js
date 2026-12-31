// Поступове відкриття меню й короткі картки з живою сценкою.
// S.op: які розділи вже відкрито; S.cd: які картки вже бачили. Старі збереження відкрито повністю (all у adopt, game.js).
// Сценки намальовано картинками з гри й рухами CSS, тому перекладати чи перезнімати нічого не треба.
const START=(()=>{const TB=['finds','gear','feed','work','trip','mus'],LOCKI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3"/></svg>';
const all=()=>Object.fromEntries(TB.map(k=>[k,1])),cnt=S=>Object.values(S.found).reduce((a,n)=>a+(+n||0),0);
// n назва, w що всередині, ask умова, ok чи виконано, p поступ [є, треба, підпис]
const LOCK_=(S,m)=>({finds:{n:'Finds',w:'Everything you bring up from the bottom will be waiting here.',ask:'bring your first item up from the bottom',ok:cnt(S)>0},
 gear:{n:'Shop',w:'A mask, fins, a flashlight and a tank, and later a boat and even a submersible.',ask:'sell or return your first find',ok:S.money>0},
 feed:{n:'Social',w:'Deep Wave, the local social network: people ask you to find lost things, and followers wait for your finds.',ask:'return a lost item to its owner, it has a heart on it',ok:S.rep!=0||!!S.bm.k},
 work:{n:'Workshop',w:'A cleaned and repaired item is worth much more.',ask:'bring 4 items up from the bottom',ok:cnt(S)>3,p:[Math.min(4,cnt(S)),4,`${Math.min(4,cnt(S))} of 4`]},
 trip:{n:'Travel',w:'A lake with a flooded village, the sea and the ocean.',ask:'save up '+m(2000),ok:S.money>=2000||S.gear.tank>0||S.lake,p:[S.money,2000,`${m(Math.min(2000,S.money))} of ${m(2000)}`]},
 mus:{n:'Museum',w:'Your very own hall, where people buy tickets to see your finds.',ask:'reach the lake',ok:!!S.lake}});
// ---------- сценки ----------
const I=(n,c='',s='')=>`<img alt="" class="${c}" src="${n}"${s?` style="${s}"`:''}>`,bg=(n,c='')=>I(`gram/${ENP(n)}.webp`,'bg '+c),g=(k,c,s)=>I(`gear/${k}.webp`,c,s),it=(k,c,s)=>I(IC(k),c,s),FING='<svg class="fg" viewBox="0 0 24 24"><path d="M9 11V4.500a1.500 1.500 0 013 0V10l5.500 1.200a2 2 0 011.500 2.200l-.700 5.100a3 3 0 01-3 2.500h-4a3 3 0 01-2.300-1.100L5 15.500a1.500 1.500 0 012.200-2z"/></svg>',
 dial=c=>`<svg class="dl ${c}" viewBox="0 0 100 100"><defs><clipPath id="dlc"><circle cx="50" cy="50" r="38"/></clipPath></defs><circle cx="50" cy="50" r="46" class="r"/><circle cx="50" cy="50" r="38" class="b"/><g clip-path="url(#dlc)"><path class="w" d="M-20 12q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0V120H-20z"/><path class="m" d="M10 70H90"/></g><text x="50" y="60">O₂</text></svg>`,pop=(t,c)=>`<b class="tg_ ${c}">${t}</b>`;
const SC={finds:()=>bg('loc_river')+it('keys','fl a1')+it('watch','fl a2')+`<i class="net">${'<svg viewBox="0 0 24 24"><path d="M7 7a5 4 0 0110 0M4 7h16l-2 14H6zM9 7l-1 14M15 7l1 14M5 14h14"/></svg>'}</i>`,
 gear:(m,nm)=>bg('loc_river','dm')+pop('+'+m(180),'c1')+['mask','fins','torch','tank'].map((k,i)=>g(k,'gx'+(nm&&!i?' rec':''),`left:${7+i*23}%;animation-delay:${.7+i*.35}s`)).join(''),
 work:()=>bg('st_mus','dm')+it('watch1','wk d')+it('watch','wk c')+FING+pop('worth more','c2'),
 crew:()=>{const f=(n,c)=>`<span class="face ${c}" style="background:${FEED.color(n)}">${n[0]}</span>`;return bg('st_mus','dm')+it('watch1','cr0')+it('watch','cr1')+f('Taras','f1')+f('Vira','f2')+pop('Taras cleans','n1')+pop('Ms. Vira repairs','n2')},
 feed:()=>bg('loc_river','dm')+'<span class="bb l">I dropped my keys off the pier. Can you help?</span>'+it('keys','gv')+'<span class="bb r">Thank you, you\'re pure gold! ♥</span>',
 trip:()=>bg('loc_river')+bg('loc_lake','x1')+bg('loc_sea','x2')+pop('River','p0')+pop('Lake','p1')+pop('Sea','p2'),
 mus:m=>bg('st_mus','zm')+[1,2,3].map(i=>pop('+'+m(20*i),'tk t'+i)).join(''),
 air:()=>bg('loc_lake','dm')+dial('go_')+'<i class="up_"></i>'+it('watch','dr r1')+it('phone','dr r2'),
 tank:()=>bg('st_sea','dm')+g('tank','tki')+dial('fi')+pop('on the water: just a breath','c3')+pop('shore or boat: full tank','c4'),
 boat:()=>bg('st_sea')+g('boat','bt')+pop('Shoal','p1')+pop('Orion','p2'),
 sub:()=>bg('st_sub','zm')};
// картка нової позначки репутації: що люди кажуть і що тепер відкрито назавжди
const LV={c1:'People in town greet you by name now.',c2:'They tell visitors about you. People will take you at your word, but a scandal will be louder too.',c3:'Children are being named after you. Well, almost.',p1:'The docks learned your name and pretended to forget it.',p2:'The pier greets you with a nod. Just a nod, and only at night.',p3:'Nobody has seen you. Everyone will confirm it.'};
const CARD={finds:['Finds','Everything you bring up is kept here. Sell an item, or return it to its owner if it has a heart on it.','finds'],
 gear:['Shop','Now you have money to spend: gear gives you more air, speed and light.','gear'],
 feed:['Deep Wave','People post what they\'ve lost here, and you find it. The more trust you have, the better the prices.','feed'],
 work:['Workshop','Rub an item with your finger to wipe off the mud. A clean one is worth more, and a repaired one even more.','work'],
 crew:['Hire a crew','Don\'t want to clean things yourself? Taras cleans your finds and Ms. Vira repairs the clean ones while you dive. You pay per dive, and only when there\'s work.','','','Repairs require a repair kit: % in the Shop. Repaired items sell for even more.'],
 trip:['Travel','Past the river are the lake, the sea and the ocean. Here you can see what you still need to get there.','trip'],
 mus:['Museum','You can open your own hall: put finds on stands and people pay for tickets.','mus'],
 air:['Watch your air','This time you were just brought back to shore. From now on, running out of air will cost you half your finds.','','When you run out of air, you\'re brought back to shore and half your finds stay on the bottom. The yellow line shows how much you need for the way up.'],
 tank:['Air tank','At the surface you only fill your lungs. The tank refills on shore or on the boat.'],
 boat:['Boat','Head out to sea and choose a point on the chart. On the boat you can refill your tank and stow your finds.'],
 sub:['Submersible','It goes down to where there\'s no sun. The claw grabs an item by itself when you get close.']};
return{TB,LOCKI,all,LOCK_,CARD,SC,cnt,
 make(c){const $=i=>document.getElementById(i),B=$('card');let after=null,cool=0,busy='',nw='';const S=()=>c.S(),lk=k=>TB.includes(k)&&!S().op[k];
  const ui=(k,h,a)=>{busy=k;B.innerHTML=`<div>${h}<div class="act">${a}</div></div>`;B.hidden=false;const b=B.querySelector('.go');b&&b.focus({preventScroll:true})},
  close=()=>{if(!busy)return;busy='';B.hidden=true;B.innerHTML='';cool=1.2;const f=after;after=null;if(f)f()};
  // картка: live перегляд із налаштувань не веде в розділ
  function show(k,o={}){const[t,x0,to,x1,x2]=CARD[k],nm=k=='gear'&&!o.live&&!S().gear.mask,x=nm?`The water looks murky because you have no mask. Spend your first money on one, it's only ${c.money(GEAR.mask.c[0])}: the bottom will look clear, almost like in the dream.`:o.live&&x1||x0;after=o.after||null;c.icons([['watch',1],['watch',0]]);S().cd[k]=1;ui(k,`<div class="scn s-${k}" aria-hidden="true">${SC[k](c.money,nm)}</div><h2>${k=='feed'?`<small>${o.nw?'Local social network unlocked':'Local social network'}</small>`:o.nw?'<small>Unlocked</small>':''}${t}</h2><p>${x}${x2?`<b class="cx">${x2.replace('%',c.money(GEAR.tools.c[0]))}</b>`:''}</p>`,!o.live&&to?'<button data-c="x">Later</button><button class="go" data-c="go">Try it</button>':`<button class="go" data-c="x">${o.ok||'Got it'}</button>`);if(!o.live){c.save();c.sfx.pop(1)}}
  function level(q){const k=q[0],n=+q[1];ui('lv',`<div class="lvh ${k}">${REP.IC[k]}</div><h2><small class="${k}">${k=='c'?'A new name in town':'A new name at the docks'}</small>${REP[k=='c'?'CITY':'PORT'][n]}</h2><p>${LV[q]}</p>${REP.scale(S())}<p class="ask">${REP.GIVE[k][n-1]}. This is permanent.</p>`,'<button class="go" data-c="x">Great</button>');c.sfx.pop(1)}
  // перша подяка: окремою карткою, щоб крамниця не відкрилася поверх слів власника
  function thank(who,thx,sum){after=()=>{cool=.3};ui('th',`<div class="thx" style="background:${FEED.color(who)}33"><span class="face" style="background:${FEED.color(who)}">${who.split(' ').pop()[0]}</span></div><h2><small>The keys are home</small>${who}</h2><p class="q_">“${thx}”</p><p class="ask">+${c.money(sum)}</p>`,'<button class="go" data-c="x">Next</button>');c.sfx.pop(1)}
  function open(k){const s=S();s.op[k]=1;s.opd=s.opd&&s.opd[0]==s.day?[s.day,s.opd[1]+1]:[s.day,1];nw=k;c.draw();show(k,{nw:1})}
  function tap(k){const L=LOCK_(S(),c.money)[k];if(L.ok){open(k);return}ui('l',`<div class="lh">${LOCKI}</div><h2>${L.n}</h2><p>${L.w}</p><p class="ask">To unlock, ${L.ask}.</p>${L.p?`<div class="lp"><u><i style="width:${Math.min(1,L.p[0]/L.p[1])*100}%"></i></u><span>${L.p[2]}</span></div>`:''}`,'<button class="go" data-c="x">Got it</button>');c.sfx.tick()}
  B.onclick=e=>{if(e.target==B){close();return}const b=e.target.closest('[data-c]');if(!b)return;const k=busy;if(b.dataset.c=='go'){after=null;close();nw='';c.go(CARD[k][2])}else close()};
  addEventListener('keydown',e=>{if(busy&&e.code=='Escape'){e.stopPropagation();close()}},true);
  return{lk,tap,show,close,open,thank,get on(){return!!busy},get nw(){return nw},seen:k=>{if(nw==k)nw=''},
   // нові розділи з'являються по одному й не більше двох за день
   tick(dt){if(busy||(cool-=dt)>0)return;const s=S();if(s.lq.length){const q=s.lq.pop();s.lq=s.lq.filter(x=>x[0]!=q[0]);level(q);c.save();return}if(!s.cd.crew&&!(s.team.w&&s.team.r)&&c.at()=='work'){show('crew');return}if(s.opd&&s.opd[0]==s.day&&s.opd[1]>1)return;cool=.5;const L=LOCK_(s,c.money),k=TB.find(k=>!s.op[k]&&L[k].ok);if(k)open(k)},wait:t=>{cool=Math.max(cool,t)},
   // у налаштуваннях: усе, що вже відкрито
   list:()=>Object.keys(CARD).filter(k=>TB.includes(k)?S().op[k]:S().cd[k]||{crew:S().op.work,air:S().bo,tank:S().gear.tank,boat:S().gear.boat,sub:S().gear.sub}[k])}}}})();
