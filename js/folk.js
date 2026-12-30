// Люди для музею: відвідувачі й покупці. Тулуб з головою одна форма, руки й ноги окремі, щоб ходити й підіймати таблички.
const FOLK=(()=>{
const SK=['#f0c4a0','#e3ab82','#c98d62','#f3d0b2','#8d5a3b'],HR=['#2a1c14','#5b3a20','#b98a4a','#8f8f8c','#7a2f1c','#161616','#d8d4cb'];
// k: вигляд (m, f, kid), top верх, leg низ, hs зачіска (0 коротка, 1 довга, 2 гулька, 3 лисина, 4 кашкет, 5 хвіст), dr сукня, j піджак
const LOOKS=[
 {k:'m',s:0,h:1,top:'#c9523a',leg:'#2c3a4e',hs:0},{k:'f',s:3,h:2,top:'#e8b23c',leg:'#33465e',hs:1},{k:'m',s:1,h:3,top:'#4a5a6a',leg:'#3a342e',hs:3,j:'#5d6b58'},
 {k:'f',s:0,h:4,top:'#2f8f86',leg:'#2f8f86',hs:2,dr:1},{k:'kid',s:0,h:2,top:'#e2574a',leg:'#3b6ea8',hs:0},{k:'m',s:2,h:5,top:'#f0ead8',leg:'#5a4a3a',hs:4,cap:'#27415c'},
 {k:'f',s:2,h:0,top:'#8a4f8f',leg:'#2a2a33',hs:5},{k:'kid',s:3,h:4,top:'#5bb0c9',leg:'#d8a441',hs:5},{k:'m',s:4,h:5,top:'#e7e2d6',leg:'#23272e',hs:0,j:'#2b3b56'},
 {k:'f',s:1,h:6,top:'#b8586a',leg:'#4a3a44',hs:2,j:'#6d3a48'}],
 // покупці на торгах: ошатніші
 RICH=[{k:'m',s:0,h:3,top:'#f2eee4',leg:'#20242c',hs:3,j:'#7f8d9c',tie:'#a8322a'},{k:'f',s:3,h:6,top:'#6a2f52',leg:'#6a2f52',hs:2,dr:1,prl:1},{k:'m',s:1,h:3,top:'#e9e6dc',leg:'#1c2430',hs:4,cap:'#f1efe6',j:'#3f6e9c',tie:'#c79a3e'},{k:'m',s:2,h:1,top:'#d9c7a0',leg:'#3a2f28',hs:0,j:'#a07a4e',tie:'#355a4a'},
 {k:'f',s:0,h:5,top:'#e8dcc2',leg:'#242428',hs:1,j:'#4a979b'},{k:'m',s:4,h:5,top:'#f4f1ea',leg:'#2a2230',hs:0,j:'#8a5590',tie:'#d9a83c'},{k:'f',s:1,h:4,top:'#1f6b5a',leg:'#1f6b5a',hs:5,dr:1,prl:1},{k:'m',s:3,h:6,top:'#e6ecf0',leg:'#2c2c30',hs:0,j:'#94a39a',tie:'#2f5a86'}];
// люди з порту: темні пальта й сукні, капелюхи (hs 6 федора, 7 широкі криси), gl темні окуляри, sf шарф, ct довге пальто
const PORT=[{k:'m',s:0,h:3,top:'#3a3d44',leg:'#0f1115',hs:6,cap:'#6d727a',j:'#23262c',tie:'#14161a',ct:1},{k:'f',s:3,h:5,top:'#14141a',leg:'#14141a',hs:7,cap:'#0e0e12',dr:1,prl:1,gl:1},{k:'m',s:1,h:5,top:'#17181d',leg:'#0f1115',hs:6,cap:'#121317',j:'#17191e',ct:1,gl:1,sf:'#5a1f26'},
 {k:'f',s:0,h:4,top:'#1b1d25',leg:'#121318',hs:7,cap:'#2a2430',j:'#1f1b27',ct:1,sf:'#3a3444'},{k:'m',s:4,h:5,top:'#2a2c33',leg:'#101216',hs:6,cap:'#2b2622',j:'#1b1f28',tie:'#5a1f26',ct:1},{k:'m',s:2,h:0,top:'#141519',leg:'#0f1115',hs:6,cap:'#1c2230',j:'#14161b',ct:1,gl:1}];
const E=(y,x,z,cz=0,k=1)=>[[0,y,cz],[x,0,0],[0,0,-z],k],limb=(P,n=12)=>loft(P.map(([x,y,z,r,q=r])=>[[x,y,z],[r,0,0],[0,0,-q],1]),n);
// густіші перерізи тулуба, щоб межі кольорів були чіткі
const dense=A=>A.flatMap((q,i)=>{if(!i)return[q];const p=A[i-1],n=Math.max(1,Math.round((q[0][1]-p[0][1])/.022));return[...Array(n)].map((_,j)=>{const t=(j+1)/n,m=(a,b)=>a.map((v,k)=>lerp(v,b[k],t));return[m(p[0],q[0]),m(p[1],q[1]),m(p[2],q[2]),lerp(p[3]||1,q[3]||1,t)]})});
function build(o){const L=[],sk=SK[o.s],hr=HR[o.h],f=o.k=='f',kid=o.k=='kid',out=o.j||o.top,w=f?.90:1,cloth=c=>(x,y,z)=>lin(c).multiplyScalar(.90+.16*noise(x*13+3,y*9+z*13));
 // тулуб: таз, талія, груди, плечі
 L.push(part(loft(dense([E(.80,.155*w,.115),E(.90,.168*w,.122),E(1.00,.150*w*(f?.92:1),.108),E(1.12,(f?.142:.162),.108,.004),E(1.26,.178*w,.122,.012,.9),E(1.36,.192*w,.112,.004,.85),E(1.425,.150*w,.088,-.006,.9),E(1.46,.066,.060,-.008)]),44),(x,y,z)=>{const c=cloth(y<.93&&!o.dr&&!o.j?o.leg:out)(x,y,z);
  if(Math.abs(y-.925)<.013&&!o.dr&&!o.j)return lin('#2a1f18');return c}));
 // виріз піджака, сорочка, краватка й лацкани окремими клаптями з рівним краєм: раніше край ішов зубцями
 if(o.j){const TS=[[.90,.168*w,.122,0,1],[1.00,.150*w*(f?.92:1),.108,0,1],[1.12,(f?.142:.162),.108,.004,1],[1.26,.178*w,.122,.012,.9],[1.36,.192*w,.112,.004,.85],[1.425,.150*w,.088,-.006,.9],[1.46,.066,.060,-.008,1]],sz=(x,y)=>{let i=0;while(i<TS.length-2&&y>TS[i+1][0])i++;const A=TS[i],B=TS[i+1],t=clamp((y-A[0])/(B[0]-A[0]),0,1),m=j=>lerp(A[j],B[j],t);return m(3)+m(2)*Math.pow(Math.max(0,1-Math.pow(Math.min(1,Math.abs(x)/m(1)),2/m(4))),m(4)/2)},V0=.985,V1=1.448,vw=y=>.004+(y-V0)/(V1-V0)*.060,
   strip=(n,m,fx,up,c)=>part(grid(n,m,(i,j)=>{const y=lerp(V0,V1,j/m),x=fx(i/n,y);return[x,y,sz(x,y)+up]}),c),clt=cloth(o.top),jk=cloth(o.j);
  L.push(strip(8,22,(u,y)=>(u*2-1)*(vw(y)+.004),.0035,clt));
  for(const s of[-1,1])L.push(strip(5,22,(u,y)=>s*(vw(y)+u*(.012+.030*sstep(1.06,1.30,y)*(1-.45*sstep(1.36,1.448,y)))),.0075,(x,y,z)=>jk(x,y,z).multiplyScalar(.74)),part(grid(4,5,(i,j)=>{const u=i/4,q=j/5,x=s*lerp(.008,.050,u),y=1.452-.040*q*(1.25-u*.5);return[x,y,Math.max(sz(x,y),.050-.25*Math.abs(x))+.010+.010*q]}),clt));
  if(o.tie){const tc=lin(o.tie);L.push(strip(3,20,(u,y)=>(u*2-1)*lerp(.020,.011,sstep(V0+.03,1.40,y))*sstep(V0-.004,V0+.03,y),.0085,(x,y,z)=>tc.clone().multiplyScalar(.84+.18*Math.sin(y*150+x*90))),part(rbox(.024,.022,.014,.005,2),o.tie,[0,1.425,sz(0,1.425)+.012]))}else for(let i=0;i<4;i++)L.push(part(sph(.0042,8,6),'#cfc6b4',[0,1.10+i*.075,sz(0,1.10+i*.075)+.006]))}
 const SK_=o.ct?part(loft([E(.44,.205,.175),E(.60,.198,.160),E(.78,.186,.142),E(.93,.172,.124)],26),(x,y,z)=>cloth(o.j||o.top)(x,y,z).multiplyScalar((z>0&&Math.abs(x-.012)<.006?.45:.86)+.12*Math.cos(Math.atan2(z,x)*7))):o.dr&&part(loft([E(.42,.255,.215),E(.55,.235,.195),E(.72,.205,.165),E(.88,.170,.128)],24),(x,y,z)=>cloth(o.top)(x,y,z).multiplyScalar(.86+.16*Math.cos(Math.atan2(z,x)*9)));
 L.push(part(limb([[0,1.42,-.004,.052],[0,1.50,.002,.047],[0,1.55,.008,.050]],14),sk));
 // голова: череп, щелепа, ніс, вуха, очі, брови, рот
 L.push(part(loft([E(1.505,.030,.034,.034),E(1.525,.052,.058,.022),E(1.56,.070,.078,.012),E(1.605,.080,.092,.006),E(1.65,.083,.098,.001),E(1.70,.078,.092,-.004),E(1.735,.058,.070,-.007),E(1.757,.022,.028,-.008)],22),(x,y,z)=>{const c=lin(sk);if(z>.045&&Math.abs(y-1.578)<.018)c.lerp(lin('#d4705c'),.18*Math.max(0,1-Math.abs(Math.abs(x)-.045)/.03));return c}));
 L.push(part(sph(.013,10,8),sk,[0,1.603,.103],[0,0,0],[.85,1.5,1]));for(const s of[-1,1])L.push(part(sph(.019,10,8),sk,[s*.082,1.615,-.004],[0,0,0],[.45,1,.8]),part(sph(.0135,10,8),'#fbfaf5',[s*.031,1.637,.083],[0,0,0],[1.1,.72,.55]),part(sph(.0078,8,6),'#1f1a17',[s*.031,1.636,.0905],[0,0,0],[1,1.05,.5]),part(rbox(.030,.006,.008,.0025,1),hr,[s*.032,1.661,.091],[-.1,0,-s*.10]));
 L.push(part(rbox(.036,.006,.008,.003,1),f?'#b0453f':'#a3594b',[0,1.568,.083]));if(o.k=='m'&&o.h==3&&o.hs!=4)L.push(part(rbox(.046,.012,.012,.004,1),hr,[0,1.583,.086]));
 // зачіска
 const cap=(a,b)=>part(loft([E(a,.084,.080,-.032),E(1.66,.092,.092,-.018),E(1.705,.088,.098,-.008),E(1.745,.067,.080,-.008),E(1.772,.026,.034,-.010)],22),(x,y,z)=>lin(b).multiplyScalar(.85+.25*Math.abs(Math.sin(x*90+z*30))));
 if(o.hs==3)L.push(part(loft([E(1.60,.083,.070,-.030),E(1.645,.088,.080,-.026),E(1.672,.080,.072,-.028)],20),hr));else{L.push(cap(o.hs==1?1.62:1.625,hr));L.push(part(rbox(.130,.030,.040,.012,2),hr,[0,1.712,.062],[-.5,0,0]))}
 if(o.hs==1)L.push(part(loft([E(1.38,.090,.034,-.074),E(1.48,.100,.046,-.066),E(1.60,.100,.060,-.046),E(1.69,.090,.070,-.030)],18),hr));if(o.hs==2)L.push(part(sph(.043,14,10),hr,[0,1.765,-.052]));if(o.hs==5)L.push(part(limb([[0,1.70,-.10,.026],[0,1.66,-.132,.030],[0,1.56,-.136,.024],[0,1.48,-.120,.008]],10),hr));
 if(o.hs==4)L.push(part(loft([E(1.682,.092,.100,-.004),E(1.715,.094,.102,-.004),E(1.735,.104,.112,-.004),E(1.765,.090,.098,-.004),E(1.775,.03,.03,-.004)],22),o.cap),part(sph(.075,16,8),'#14181d',[0,1.690,.080],[.25,0,0],[1.05,.14,.75]));
 if(o.prl)for(let i=0;i<13;i++){const a=(i/12-.5)*2.5;L.push(part(sph(.0095,8,6),'#fbf4e4',[Math.sin(a)*.072,1.435-.045*Math.cos(a),.02+Math.cos(a)*.072]))}
 if(o.hs>5){const R=o.hs>6?.200:.142,cc=(k=1)=>(x,y,z)=>lin(o.cap).multiplyScalar(k*(.9+.2*noise(x*30,y*20+z*30)));L.push(part(loft([[[0,1.692,0],[R*.94,0,0],[0,0,-R],1],[[0,1.704,0],[R,0,0],[0,0,-R*1.06],1],[[0,1.713,0],[R*.94,0,0],[0,0,-R],1],[[0,1.716,0],[.090,0,0],[0,0,-.104],1]],32),(x,y,z)=>cc(y<1.703?.55:1)(x,y,z)),part(loft([E(1.708,.097,.110,-.004),E(1.745,.095,.108,-.004),E(1.747,.0935,.106,-.004),E(1.80,.086,.099,-.006),E(o.hs>6?1.822:1.838,.072,.086,-.008),E(o.hs>6?1.828:1.826,.03,.05,-.008)],28),(x,y,z)=>y<1.746?lin(o.sf||'#08080a').multiplyScalar(.9):cc()(x,y,z)))}
 if(o.gl)for(const s of[-1,1])L.push(part(sph(.0225,14,10),'#0b0c10',[s*.032,1.637,.088],[0,s*.18,0],[1.12,.85,.35]),part(rbox(.012,.006,.095,.002,1),'#0b0c10',[s*.068,1.643,.046],[0,s*-.26,0]));if(o.gl)L.push(part(rbox(.024,.005,.006,.002,1),'#0b0c10',[0,1.643,.096]));
 if(o.sf)L.push(part(loft([E(1.425,.082,.076,.004),E(1.455,.092,.088,.008),E(1.495,.084,.082,.010),E(1.52,.066,.068,.008)],24),(x,y,z)=>lin(o.sf).multiplyScalar(.75+.35*Math.abs(Math.sin(y*140+Math.atan2(z,x)*3)))));
 // рука від плеча вниз, нога від стегна
 const sl=out,arm=merge([part(limb([[0,.03,0,.030],[0,.0,0,.052],[.004,-.12,0,.046],[.008,-.25,.004,.038],[.006,-.30,.012,.037],[.002,-.40,.034,.031],[0,-.485,.056,.027]]),cloth(sl)),part(limb([[0,-.475,.054,.019],[0,-.515,.066,.026,.022],[0,-.555,.080,.028,.017],[0,-.60,.092,.016,.010]],10),sk),part(limb([[-.018,-.505,.074,.010],[-.026,-.535,.094,.008]],8),sk)]),
 lc=o.dr?(o.gl?'#17171c':sk):o.leg,leg=merge([part(limb([[0,.02,0,.080,.090],[0,-.10,0,.082,.092],[0,-.28,.004,.066,.074],[0,-.42,.006,.052,.058],[0,-.60,-.006,.048,.056],[0,-.80,-.004,.036,.042]],14),o.dr?lc:cloth(lc)),part(loft([[[0,-.875,-.052],[.034,0,0],[0,.030,0],.8],[[0,-.862,0],[.043,0,0],[0,.044,0],.75],[[0,-.876,.080],[.046,0,0],[0,.030,0],.75],[[0,-.886,.138],[.026,0,0],[0,.016,0],.8]],14),f&&o.dr?out:'#231c18')]),
 // сидячі ноги: стегно вперед, гомілка вниз
 sit=merge([-1,1].flatMap(s=>[part(limb([[0,.02,0,.080],[0,-.16,0,.078],[0,-.34,0,.062],[0,-.42,0,.052]],12),cloth(o.dr?o.top:lc),[s*.088,.86,0],[-1.45,0,s*.05]),part(limb([[0,0,0,.056],[0,-.16,-.006,.052],[0,-.38,0,.038]],12),cloth(lc),[s*.108,.80,.42]),part(sph(.05,12,8),'#231c18',[s*.108,.385,.47],[0,0,0],[.85,.7,1.8])]));
 return{body:merge(SK_?[...L,SK_]:L),torso:SK_?merge(L):null,arm,leg,sit,sc:kid?.68:f?.95:1}}
const C=new Map(),geo=o=>{if(!C.has(o))C.set(o,build(o));return C.get(o)};let M=null;const mt=()=>M||(M=mat({clean:1,side:T.DoubleSide}));
// людина: g група, рухати через walk(p, фаза, сила) і рукою raise(0..1)
function make(o,seat){const G=geo(o),g=new T.Group(),b=new T.Mesh(seat&&G.torso||G.body,mt());g.add(b);const P={g,b,o,L:[],A:[],sc:G.sc*(.97+Math.random()*.06)};g.scale.setScalar(P.sc);
 for(const s of[-1,1]){const a=new T.Mesh(G.arm,mt()),w=o.k=='f'?.165:.182;a.position.set(s*w,1.375,0);a.rotation.set(0,0,s*.10);if(s<0)a.scale.x=-1;g.add(a);P.A.push(a);if(!seat){const l=new T.Mesh(G.leg,mt());l.position.set(s*.082,.88,0);g.add(l);P.L.push(l)}}
 if(seat)g.add(new T.Mesh(G.sit,mt()));return P}
function walk(P,ph,k,t){const s=Math.sin(ph)*(P.o.dr||P.o.ct?.25:.46)*k;P.L[0].rotation.x=s;P.L[1].rotation.x=-s;P.A[0].rotation.x=-s*.75;P.A[1].rotation.x=s*.75;P.b.position.y=0;P.g.position.y=P.y0+Math.abs(Math.cos(ph))*.022*k*P.sc-.012*k;P.b.rotation.y=Math.sin(ph)*.05*k+Math.sin(t*.6+P.sd)*.05*(1-k);P.b.rotation.x=.02*k}
return{LOOKS,RICH,PORT,make,walk}})();
