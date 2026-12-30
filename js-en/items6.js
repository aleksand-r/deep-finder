// Історичні речі для запитів (правила в relic.js): меч, булава, ікона, хрест і пектораль. Мова моделей та сама, що й в items.js.
// Лежать на дні лише за запитом, тож w немає. rel: не рахується в альбомі. Модель будується, коли її вперше показують; іконки готові в gear/uniq/ (game-tests/uico.js).
Object.assign(ITEMS,{
 sword:{n:'Prince\'s sword',p:6000,rel:1,oc:1,metal:1,t:'Straight, broad and still true.'},
 bulava:{n:'Mace',p:6000,rel:1,oc:1,metal:1,t:'Weighs more than it looks.'},
 ikona:{n:'Icon in a silver cover',p:6000,rel:1,oc:1,metal:1,t:'The silver has darkened, the paint hasn\'t.'},
 cross:{n:'Silver cross',p:6000,rel:1,oc:1,metal:1,t:'The engraving survived to the last dot.'},
 pector:{n:'Golden pectoral',p:9000,rel:1,oc:1,metal:1,t:'Steppe, horses and gold.'}});
{const G_=[mixc('#ecb84c','#c99a3e',12,.3),1,1,{n:GOLD}],SV=[mixc('#cfd6d5','#8d9695',16,.25),.95,1,{n:SILV}],mixl=(a,b,k)=>lin(a).lerp(lin(b),clamp(k,0,1)),GM=c=>[c,1,.15],
gemT=(L,p,r,c,s=1)=>L.push(Q(sph(r,16,10),GM(c),p,[0,0,0],[1,s,.6]),Q(tor(r*1.12,r*.2,2*PI,22),G_,[p[0],p[1],p[2]-r*.05],[0,0,0],[1,s,1])),
// вита дротина вздовж дуги: два джгути навперемін
rope=(L,f,n,r,m)=>{for(const o of[0,PI]){const p=[];for(let i=0;i<=n*5;i++){const t=i/(n*5),[c,u]=f(t),a=t*n*2*PI+o,k=c[3]==null?1:c[3];p.push([c[0]+u[0]*Math.cos(a)*r*k,c[1]+u[1]*Math.cos(a)*r*k,c[2]+Math.sin(a)*r*k])}L.push(Q(tubeP(p,r*.84,n*5,5),m))}};
const N={
 sword:()=>{const L=[],BL=[mixc('#aeb7ba','#6f5a4c',12,.34),.95,1,{n:['#ccd3d6',1,1]}],w=t=>.0265*(1-.28*t)*(t>.93?Math.sqrt(Math.max(0,(1-t)/.07)):1),R=[];
  for(let i=0;i<=40;i++){const t=i/40;R.push([[0,.02,.10-t*.62],[Math.max(w(t),.0006),0,0],[0,Math.max(.0052*(1-t*.55),.0006),0],1.35])}L.push(Q(loft(R,20),BL));
  // долівка: темніша смуга посередині клинка
  for(const s of[-1,1])L.push(Q(rbox(.0125,.0012,.44,.0005,1),[mixc('#7d878a','#5c4a3e',14,.2),.9,1,{n:['#9aa5a9',1,1]}],[0,.02+s*.0046,-.13]));
  // перехрестя, руків'я й голівка з золотою насічкою
  L.push(Q(rbox(.165,.024,.024,.009,3),SV,[0,.02,.112]));for(let i=-3;i<=3;i++)L.push(Q(rbox(.005,.0255,.0255,.001,1),G_,[i*.021,.02,.112]));
  L.push(Q(loftS([[[0,.02,.122],[.015,0,0],[0,.012,0]],[[0,.02,.165],[.0165,0,0],[0,.0135,0]],[[0,.02,.205],[.0145,0,0],[0,.012,0]]],20,20),[(x,y,z)=>lin('#4a2a18').multiplyScalar(.6+.6*Math.abs(Math.sin(z*240))),.4,0]));
  for(const z of[.126,.203])L.push(Q(tor(.0145,.0026,2*PI,24),G_,[0,.02,z],[0,0,0],[1.1,.92,1]));
  L.push(Q(rbox(.076,.026,.018,.008,3),SV,[0,.02,.214]),Q(sph(.021,20,14),SV,[0,.02,.226],[0,0,0],[1.0,.62,.9]));for(const s of[-1,1])L.push(Q(sph(.016,18,12),SV,[s*.024,.02,.223],[0,0,0],[1,.75,.9]),Q(tor(.010,.0018,2*PI,18),G_,[s*.0235,.02,.232],[H*.6,0,0]));return L},
 bulava:()=>{const L=[];L.push(Q(lathe(fine([[0,-.26],[.018,-.258],[.021,-.245],[.014,-.232],[.0125,-.20],[.0135,-.05],[.0125,.10],[.0135,.142],[0,.142]],.012),26),[(x,y,z)=>mixl('#3b2114','#6b3d22',.5+.5*Math.sin(Math.atan2(z,x)*2+y*46)),.5,0]));
  for(const[y,r]of[[-.232,.0165],[-.12,.0155],[-.01,.0155],[.10,.0160],[.138,.020]])L.push(Q(lathe(fine([[0,y-.010],[r,y-.009],[r+.003,y],[r,y+.009],[0,y+.010]],.004),28),G_));
  // голівка: груша з шістьма гранями, бірюза й гранати в оправі
  L.push(Q(lathe(fine([[0,.135],[.030,.140],[.052,.165],[.060,.196],[.055,.226],[.036,.250],[.016,.262],[.013,.275],[0,.285]],.008),48),G_));
  around(8,(a,i)=>{const p=[[.030,.142],[.0545,.165],[.0625,.196],[.0575,.226],[.036,.252]].map(([r,y])=>[Math.cos(a)*r,y,Math.sin(a)*r]);L.push(Q(tubeR(p,.0045,26,8,t=>.55+1.1*Math.sin(t*PI)),SV));const b=a+PI/8,g=[],c=i%2?'#b3122e':'#1fa39a';gemT(g,[0,0,.0585],i%2?.0105:.0085,c,1.35);for(const q of g){q.rotateY(b);q.translate(0,.196,0);L.push(q)}});
  L.push(Q(sph(.0105,16,12),GM('#b3122e'),[0,.290,0]));return L},
 ikona:()=>{const L=[],w=.27,h=.34;L.push(Q(rbox(w,h,.026,.005),[(x,y,z)=>mixl('#4a2a18','#7a4a2a',.5+.5*Math.sin(x*110+noise(x*9,y*3)*3)),.3,0],[0,h/2,0]));
  // відкрите лише малюване обличчя, решту закриває карбований срібний оклад із шатами
  const g=new T.RingGeometry(0,.0595,84,40),FC=[0,.225],DK=[mixc('#aeb6b5','#6f7876',18,.2),.8,1,{n:['#b9c2c4',.9,1]}];L.push(Q(g,[(x,y,z)=>{const X=x,Y=y,r=Math.hypot(X/.031,(Y-FC[1])/.042),hd=Math.hypot(X/.045,(Y-FC[1]-.004)/.057),br=Math.hypot((Math.abs(X)-.0112)/.0085,(Y-.2385)/.0016),ey=Math.hypot((Math.abs(X)-.0112)/.0066,(Y-.2325)/.0030),mx=(a,b)=>1-sstep(a,b,r),c=mixl('#a57628','#d0a045',.5+.5*noise(X*40,Y*40));
   c.lerp(mixl('#7c2430','#451219',.5+.5*Math.sin(Math.atan2(Y-FC[1],X)*9+r*5)),Math.max(1-sstep(.96,1.02,hd),Y<.205?1-sstep(.040,.043,Math.abs(X)):0));
   const f=mixl('#d6a06a','#8a5532',Math.pow(r,2.4)*.85+Math.max(0,X)*5);f.lerp(lin('#e9bf8c'),.45*Math.exp(-((X/.006)**2)-(((Y-.222)/.014)**2)));f.lerp(lin('#9a5a3a'),.5*Math.exp(-(((Math.abs(X)-.0112)/.009)**2)-(((Y-.2335)/.0052)**2)));f.lerp(lin('#6b3a22'),.8*(1-sstep(.7,1.2,br)));f.lerp(lin('#f3e6d0'),.8*(1-sstep(.8,1.05,ey)));f.lerp(lin('#241510'),1-sstep(.7,1.1,Math.hypot((Math.abs(X)-.0112)/.0032,(Y-.2325)/.0032)));f.lerp(lin('#7a4428'),.6*(1-sstep(.5,1.3,Math.hypot((X-.0032)/.0014,(Y-.222)/.011))));f.lerp(lin('#8c3a2c'),1-sstep(.7,1.2,Math.hypot(X/.0075,(Y-.2045)/.0024)));
   return c.lerp(f,mx(.95,1.03))},.35,0],[0,FC[1]+.002,.0150]),Q(new T.PlaneGeometry(w-.05,h-.05,2,2),DK,[0,h/2,.0140]));
  // тло: промені від німба й дрібне карбування
  around(36,a=>{const x=Math.cos(a),y=Math.sin(a);for(const r of[.090,.102,.114,.126,.138]){const X=x*r,Y=FC[1]+y*r;if(Math.abs(X)<w/2-.034&&Y<h-.034&&Y>.19)L.push(Q(sph(.0021,7,5),SV,[X,Y,.0145],[0,0,0],[1,1,.6]))}});
  // шати: плечі зі складками, облямівка й хрестик на плечах
  {const o=[[-.103,.034],[-.103,.112],[-.088,.142],[-.058,.160],[-.040,.176],[0,.160],[.040,.176],[.058,.160],[.088,.142],[.103,.112],[.103,.034]];L.push(Q(ext(o,.007,.003),SV,[0,0,.0165]));const f=(p,r,m=SV)=>L.push(Q(tubeR(p.map(q=>[q[0],q[1],.0215]),r,24,7,t=>.55+.9*Math.sin(t*PI)),m,[0,0,0]));
   for(const s of[-1,1]){f([[s*.046,.166],[s*.030,.120],[s*.012,.080],[s*.004,.036]],.0040,G_);f([[s*.062,.154],[s*.050,.112],[s*.034,.074],[s*.026,.038]],.0036);f([[s*.080,.142],[s*.072,.104],[s*.056,.070],[s*.048,.038]],.0036);f([[s*.096,.120],[s*.092,.090],[s*.080,.062],[s*.072,.038]],.0036);const X=s*.074,Y=.126;for(const[a,b]of[[.0125,.0030],[.0030,.0125]])L.push(Q(rbox(a,b,.004,.001,1),G_,[X,Y,.0245]))}for(let i=0;i<5;i++)gemT(L,[0,.050+i*.022,.0225],.0042,i%2?'#1fa39a':'#b3122e')}
  // оклад: рама, німб і карбоване тло з отвором
  const fr=(x,y,a,b)=>L.push(Q(rbox(a,b,.012,.004,2),SV,[x,y,.017]));fr(0,.014,w+.004,.032);fr(0,h-.014,w+.004,.032);fr(-w/2+.014,h/2,.032,h);fr(w/2-.014,h/2,.032,h);
  L.push(Q(tor(.066,.0085,2*PI,60),SV,[0,FC[1]+.002,.019],[0,0,0],[1,1,.6]),Q(tor(.0755,.0024,2*PI,60),G_,[0,FC[1]+.002,.021]));around(18,a=>L.push(Q(sph(.0036,10,8),G_,[Math.cos(a)*.066,FC[1]+.002+Math.sin(a)*.066,.0235])));
  for(const s of[-1,1]){for(let i=0;i<9;i++)L.push(Q(sph(.0058,12,8),SV,[s*(w/2-.014),.045+i*.031,.0235],[0,0,0],[1,1.5,.5]));for(let i=0;i<6;i++)L.push(Q(sph(.0050,12,8),SV,[(i-2.5)*.036,s>0?h-.014:.014,.0235],[0,0,0],[1.5,1,.5]));
   gemT(L,[s*(w/2-.014),h-.014,.025],.0088,'#1560b8');gemT(L,[s*(w/2-.014),.014,.025],.0088,'#b3122e');}return L},
 cross:()=>{const L=[],Z=.013,arm=(a,l,w0,w1)=>{const c=Math.cos(a),s=Math.sin(a),R=(x,y)=>[c*x-s*y,.27+s*x+c*y];const o=[[0,-w0],[l*.6,-w0],[l*.86,-w1],[l*.93,-w1*.95],[l,-w1*.35],[l+.012,0],[l,w1*.35],[l*.93,w1*.95],[l*.86,w1],[l*.6,w0],[0,w0]].map(p=>R(...p));L.push(Q(ext(o,Z*2-.008,.004),SV));
   // круглі кінці з гранатами, карбований кант
   for(const[x,y,r]of[[l+.006,0,.017],[l*.89,-w1,.0125],[l*.89,w1,.0125]]){const[X,Y]=R(x,y);L.push(Q(sph(r,20,14),SV,[X,Y,0],[0,0,0],[1,1,.85]))}const[X,Y]=R(l*.88,0);gemT(L,[X,Y,Z+.001],.0105,'#b3122e');
   for(const e of[-1,1]){const p=[[.030,e*(w0-.006)],[l*.6,e*(w0-.006)],[l*.82,e*(w1-.007)]].map(q=>[...R(...q),Z+.001]);L.push(Q(tubeP(p,.0021,24,6),G_));for(let i=0;i<Math.round(l/.016);i++){const x=.036+i*.0145;if(x>l*.72)break;const[u,v]=R(x,0);if(e>0)L.push(Q(sph(.0036,10,8),SV,[u,v,Z+.001]))}}};
  arm(H,.165,.017,.030);arm(-H,.235,.017,.030);arm(0,.140,.017,.028);arm(PI,.140,.017,.028);
  // сяйво в перехресті
  around(4,a=>{for(const d of[-.26,0,.26]){const b=a+PI/4+d,l=d?.050:.066;L.push(Q(new T.ConeGeometry(.0052,l,8),G_,[Math.cos(b)*(.022+l/2),.27+Math.sin(b)*(.022+l/2),0],[0,0,b-H]))}});
  L.push(Q(cyl(.033,.033,Z*2+.006,40),SV,[0,.27,0],[H,0,0]),Q(tor(.031,.0032,2*PI,44),G_,[0,.27,Z+.004]));around(14,a=>L.push(Q(sph(.0030,8,6),G_,[Math.cos(a)*.0245,.27+Math.sin(a)*.0245,Z+.003])));gemT(L,[0,.27,Z+.004],.0145,'#1560b8');
  L.push(Q(lathe(fine([[0,0],[.017,.002],[.020,.012],[.013,.022],[.014,.040],[0,.042]],.005),24),SV));return L},
 pector:()=>{const L=[],C=[0,.245],A0=-.36,A1=PI+.36,ar=(r,sq=1)=>t=>{const a=PI+.36-(PI+.72)*t+PI,e=Math.pow(Math.sin(clamp(t,0,1)*PI),.55),R=.100+(r-.100)*e;return[[C[0]+Math.cos(a)*R,C[1]+Math.sin(a)*R*1.02,.012*Math.sin(t*PI),.45+.55*e],[Math.cos(a),Math.sin(a)]]};
  // чотири виті обручі, між ними три яруси
  [.112,.146,.180,.216].forEach((r,i)=>rope(L,ar(r),[26,32,38,44][i],[.0062,.0062,.0066,.0078][i],G_));
  // нижній ярус: звірі, силуети з круглим тілом; середній: пагони з квітами на гладкому тлі; верхній: коні
  {const f=ar(.163),p=[];for(let i=0;i<=60;i++){const[c]=f(.07+.86*i/60);p.push(c)}for(const s of[-1,1]){const w=p.map((c,i)=>{const t=i/60,a=Math.atan2(c[1]-C[1],c[0]-C[0]),k=s*.0095*Math.sin(t*2*PI*9)*Math.sin(t*PI);return[c[0]+Math.cos(a)*k,c[1]+Math.sin(a)*k,.014]});L.push(Q(tubeP(w,.0019,150,5),G_))}for(let i=0;i<17;i++){const[c]=f(.12+.76*i/16),e=.6+.4*Math.sin((.12+.76*i/16)*PI),b=i%3;if(b)L.push(Q(sph(.0062*e,12,8),G_,[c[0],c[1],.016],[0,0,0],[1,1,.6]));else{around(6,a=>L.push(Q(sph(.0036*e,10,7),G_,[c[0]+Math.cos(a)*.0072*e,c[1]+Math.sin(a)*.0072*e,.016],[0,0,0],[1,1,.6])));L.push(Q(sph(.0038*e,10,7),GM('#1560b8'),[c[0],c[1],.018]))}}
   const g=[];for(let i=0;i<=80;i++){const t=.06+.88*i/80,[a]=ar(.149)(t),[b]=ar(.177)(t);g.push([[(a[0]+b[0])/2,(a[1]+b[1])/2,.003],[(b[0]-a[0])/2,(b[1]-a[1])/2,0],[0,0,.0016],.6])}L.push(Q(loft(g,10),[mixc('#d9a03c','#b9842e',14,.2),.85,1,{n:['#e0a63e',.9,1]}]))}
  const beast=(t,r,k,fl)=>{const[c]=ar(r)(t),a=Math.atan2(c[1]-C[1],c[0]-C[0])+H,q=[],B=(x,y,rx,ry,ro=0)=>q.push(Q(sph(1,10,7),G_,[x*fl,y,0],[0,0,ro*fl],[rx,ry,Math.min(rx,ry)*.8]));B(0,.004,.0125,.0058);B(.0120,.0105,.0066,.0034,.9);B(.0175,.0150,.0052,.0030,-.25);B(-.0140,.007,.0060,.0014,-.7);for(const x of[-.0095,-.0065,.0065,.0098])B(x,-.0045,.0016,.0068,x>0?.16:-.16);for(const e of q){e.scale(k,k,1.1);e.rotateZ(a);e.translate(c[0],c[1],.014);L.push(e)}};
  for(let i=0;i<9;i++){const t=.15+.70*i/8;if(i!=4)beast(t,.1975,.78+.34*Math.sin(t*PI),t<.5?1:-1)}for(let i=0;i<7;i++){const t=.24+.52*i/6;if(i!=3)beast(t,.1285,.62+.24*Math.sin(t*PI),t<.5?1:-1)}
  for(const[r,k]of[[.1285,1],[.1975,1.15]]){const[c]=ar(r)(.5);around(8,a=>L.push(Q(sph(.0040*k,10,8),G_,[c[0]+Math.cos(a)*.0078*k,c[1]+Math.sin(a)*.0078*k,.014])));gemT(L,[c[0],c[1],.016],.0062*k,'#b3122e')}
  // кінці: муфти, плетінка й левині голівки з кільцями
  for(const s of[0,1]){const[c]=ar(.18)(s),d=s?1:-1,a=Math.atan2(c[1]-C[1],c[0]-C[0]),X=c[0],Y=c[1],q=[Q(cyl(.0165,.0195,.030,28),G_,[0,.012,0]),Q(tor(.0175,.0030,2*PI,28),G_,[0,.027,0],[H,0,0]),Q(tor(.0200,.0034,2*PI,28),G_,[0,-.002,0],[H,0,0]),Q(sph(.0135,18,14),G_,[0,.041,0],[0,0,0],[1,1.1,1]),Q(sph(.0062,12,10),G_,[0,.054,.004]),Q(tor(.0095,.0020,2*PI,24),G_,[0,.066,0])];for(const e of[-1,1])q.push(Q(sph(.0045,10,8),G_,[e*.0095,.048,.004]),Q(sph(.0018,8,6),['#241510',.8,0],[e*.0050,.047,.0118]));for(const e of q){e.rotateZ(-d*.36);e.translate(X,Y,.002);L.push(e)}}return L}
};
Object.assign(REST,{sword:[0,0,.1],bulava:[-1.3,.1,.14],ikona:[-1.3,.1,.12],cross:[-1.3,.1,.12],pector:[-1.3,.1,.12]});
Object.assign(POSE,{sword:[1.0,-.8],bulava:[.10,-.5],ikona:[.02,-.32],cross:[.02,-.32],pector:[.02,-.24]});
for(const k in N){MODEL[k]=N[k];let g=null;Object.defineProperty(GEO,k,{get:()=>g||(g=mk(N[k]())),configurable:true,enumerable:false});ICON[k]=ICON[k+2]=`gear/uniq/${k}.webp`;ICON[k+1]=ICON[k]}}
