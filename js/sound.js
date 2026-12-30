// Звуки берега: справжні записи (файли snd-*.js, їх робить sound-src/make.py), своя петля для кожної водойми й поодинокі голоси поверх неї.
// Під водою берег глухне. Файл водойми підвантажується, коли гравець туди потрапляє.
const AMB=(()=>{
// водойма: чиї записи, гучність, крутість (океан нижчий і важчий)
const PL={river:['river',1],lake:['lake',1],sea:['sea',1],ocean:['ocean',1],shoal:['sea',.85],ship:['ocean',.9],exp:['sea',.95],atl:['ocean',.9],dream:['sea',1]},
// голоси: назва, пауза від і до (с), гучність, коли: d удень, n уночі, a завжди
 VO={river:[['horn',14,34,.13,'a'],['bike',11,30,.12,'d'],['dog',22,55,.10,'a'],['toll',70,150,.12,'d']],lake:[['bird',7,18,.17,'d'],['duck',18,44,.15,'d'],['crow',26,60,.12,'d'],['frog',9,24,.13,'n'],['owl',16,40,.16,'n']],sea:[['gull',4,13,.17,'d'],['gull',22,50,.08,'n']],ocean:[['gull',26,60,.07,'d']]},SEAG={ocean:'sea'};
let ac=null,bus,lp,out,cur='',L={},buf={},wait={},T=[],night,rain,seen=0;const V='40';
const need=k=>wait[k]=wait[k]||new Promise((ok,no)=>{if(window.SND_&&SND_[k])return ok(SND_[k]);const s=document.createElement('script');s.src=`js/snd-${k}.js?v=${V}`;s.onload=()=>ok(SND_[k]);s.onerror=()=>{delete wait[k];no()};document.head.appendChild(s)});
function dec(o){if(o.a)return Promise.resolve(o.a);const s=atob(o.b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const c=ac;return new Promise((ok,no)=>{const p=c.decodeAudioData(u.buffer,a=>ok(o.a=a),no);p&&p.catch&&p.catch(()=>{})})}
const pan=x=>{if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=x;return p}return ac.createGain()};
// петля звучить двома копіями зі зсувом на пів кола, ліворуч і праворуч: ширше, і повтору не чути
function loop(o,to){const g=ac.createGain();g.gain.value=0;g.connect(to);const S=[-.65,.65].map((x,i)=>{const s=ac.createBufferSource(),p=pan(x);s.buffer=o.a;s.loop=true;s.loopStart=.2;s.loopEnd=.2+o.l;s.connect(p);p.connect(g);s.start(0,.2+i*o.l/2);return s});return{g,stop(t){S.forEach(s=>s.stop(t))}}}
function init(c,m){ac=c;bus=ac.createGain();lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=16000;lp.Q.value=.3;out=ac.createGain();bus.connect(lp);lp.connect(out);out.connect(m);cur='';L={};night=rain=null;T=[];
 need('all').then(async a=>{const me=ac;await dec(a.night);await dec(a.rain);if(me!=ac)return;night=loop(a.night,bus);rain=loop(a.rain,bus)}).catch(()=>{})}
function go(k){if(cur==k)return;const was=L[cur],t=ac.currentTime;cur=k;if(was){was.g.gain.setTargetAtTime(0,t,.7);was.stop(t+4);delete L[was.k]}
 const[f]=PL[k]||PL.river;T=[];need(f).then(async d=>{const me=ac;await dec(d.bed);if(me!=ac||cur!=k||L[k])return;for(const o in buf)if(o!=f&&SND_[o])SND_[o].bed.a=null;buf={[f]:1};const l=loop(d.bed,bus);l.k=k;L[k]=l;T=(VO[f]||[]).map(v=>({v,t:v[1]*(.25+Math.random()*.75)}));if(SEAG[f])need(SEAG[f])}).catch(()=>{if(cur==k)cur=''})}
function voice(v,f){const D=SND_[f][v[0]]?SND_[f]:SND_[SEAG[f]];if(!D||!D[v[0]])return;const A=D[v[0]],o=A[Math.random()*A.length|0],me=ac;dec(o).then(a=>{if(me!=ac||ac.state!='running')return;const s=ac.createBufferSource(),g=ac.createGain(),p=pan(Math.random()*1.6-.8);s.buffer=a;s.playbackRate.value=v[0]=='toll'?1:.94+Math.random()*.12;g.gain.value=v[3]*(.55+Math.random()*.6)*2.4;s.connect(g);g.connect(p);p.connect(bus);s.start()}).catch(()=>{})}
// loc: водойма; un: голова під водою; dep: глибина; n: ніч 0..1; r: дощ; duck: приглушити (музей, вікна)
function tick(dt,{loc,un,dep,n,r,duck}){if(!ac)return;go(PL[loc]?loc:'river');const t=ac.currentTime,[f,g]=PL[cur],w=(x,v,s=.25)=>x.setTargetAtTime(v,t,s);
 w(lp.frequency,un?Math.max(170,520-dep*70):16000,un?.05:.12);w(out.gain,(un?Math.max(0,.55-dep*.075):1)*(duck||1),un?.08:.2);
 const l=L[cur];if(l)w(l.g.gain,g*(f=='river'?1-.55*n:f=='lake'?1-.86*n:1),.8);if(night)w(night.g.gain,n*(f=='river'?.55:f=='lake'?1:f=='sea'?.12:0),.8);if(rain)w(rain.g.gain,Math.min(1.2,r)*.8,.8);
 if(un||!l||ac.state!='running')return;for(const x of T)if((x.t-=dt)<0){const v=x.v;x.t=v[1]+Math.random()*(v[2]-v[1]);if(v[4]=='a'||(v[4]=='n')==(n>.5)){if(v[4]=='a'&&n>.5&&Math.random()<.6||r>.5&&Math.random()<.6)continue;voice(v,f)}}}
return{init,tick,get dbg(){return{cur,st:ac&&ac.state,on:!!L[cur],night:!!night,T:T.length,out:out&&out.gain.value,lp:lp&&lp.frequency.value}},get _t(){return T}}})();
