// Річка: рельєф, вода, рослини, риби, міст, місто на березі. Усе будується кодом, без зовнішніх моделей.
const T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+rnd()*(b-a);
const lin=h=>new T.Color(h);

// ---------- рельєф ----------
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
function noise(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);
 return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)*2-1}
const cx=z=>6*Math.sin(z*.045),half=z=>17+3*Math.sin(z*.07+1);
const PIT={x:cx(-58),z:-58},BOAT={x:cx(-14)-3,z:-14},PIER={x:cx(4)+9,z:4},BRZ=-32;
function groundRiver(x,z){
 const d=Math.abs(x-cx(z)),w=half(z),t=d/w,n=noise(x*.22,z*.22)*.45+noise(x*.7,z*.7)*.12;
 if(t>=1){const o=d-w;return Math.min(2.1,o*.42)+Math.max(0,o-14)*.09+n*Math.min(1,o*.2)}
 let D=3.4+.8*Math.sin(z*.11);
 D+=1.6*Math.exp(-((z-BRZ)**2)/60);
 D+=6.4*Math.exp(-((x-PIT.x)**2+(z-PIT.z)**2)/95);
 const e=1-sstep(.3,1,t);return -D*e+n*Math.min(1,e*2)-.05}

// ---------- локації: кожна має свій рельєф, перешкоди й риб ----------
const newLoc=ground=>{const root=new T.Group(),above=new T.Group();root.add(above);return{root,above,solid:[],fishes:[],cells:[],ground}};
const LOC={river:newLoc(groundRiver)};let CUR=LOC.river,above=CUR.above,solid=CUR.solid,fishes=CUR.fishes;const ground=(x,z)=>CUR.ground(x,z);
function useLoc(l){CUR.root.visible=false;CUR=l;l.root.visible=true;above=l.above;solid=l.solid;fishes=l.fishes}

// ---------- спільні шейдери ----------
// край мапи тіней згасає поступово
T.ShaderChunk.shadowmap_pars_fragment=T.ShaderChunk.shadowmap_pars_fragment.replace(/return shadow;/,'vec2 ed_=abs(shadowCoord.xy-.5)*2.;return mix(shadow,1.,smoothstep(.72,.98,max(ed_.x,ed_.y)));');
const U={uT:{value:0},uUnder:{value:0},uDens:{value:.15},uHi:{value:lin('#a9d39a')},uLo:{value:lin('#12504a')},uDim:{value:1},uTorch:{value:0},uTp:{value:V(0,0,0)},uCn:{value:V(.80,.97,.05)},uAtt:{value:1},uCaus:{value:null},uNoi:{value:null},uSun:{value:V(.45,.8,-.4).normalize()},uZen:{value:V(.16,.42,.70)},uHor:{value:V(.80,.87,.80)},uSunC:{value:V(1,.8,.5)},uLit:{value:1},uNight:{value:0},uCloud:{value:.5},uFog:{value:.0042},uRain:{value:0},uShaft:{value:1},uTree:{value:V(.13,.24,.12)},uSand:{value:null},uPeb:{value:null},uRock:{value:null},uBark:{value:null},uSplit:{value:0},uWv:{value:1},uClr:{value:.55},uMoss:{value:1},uDeep:{value:0},uTd:{value:12},uOld:{value:1},uDw:{value:V(.14,.50,.70)},uDe:{value:V(2.,1.16,1.02)},uNear:{value:24},uMe:{value:V(0,99,0)},uMw:{value:V(0,0,0)},uHp:{value:[V(0,99,0),V(0,99,0)]},uHv:{value:[V(0,0,0),V(0,0,0)]},uL0:{value:V(0,0,0)},uLx:{value:V(0,0,0)},uLy:{value:V(0,0,0)},uGlow:{value:0},uDk:{value:[0,1].map(()=>new T.Vector4(0,-999,0,0))},uDs:{value:[0,1].map(()=>V(.01,.01,.01))},uShow:{value:0},uDirt:{value:null},uAmt:{value:0},uFix:{value:0},uAtl:{value:null},uAtb:{value:null},uMn:{value:V(0,0,0)},uIv:{value:V(1,1,1)}};
// текстури: доки картинка не готова, працює рівна сіра плитка
const TEXR=[];
// аркуш малюнків і рельєфів знахідок (items-tex.js)
for(const[k,u]of[['c','uAtl'],['h','uAtb']]){const v=k=='c'?255:0,g=new T.DataTexture(new Uint8Array([v,v,v,255]),1,1);g.needsUpdate=true;U[u].value=g;TEXR.push(new Promise(r=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.flipY=false;t.anisotropy=8;if(k=='c')t.colorSpace=T.SRGBColorSpace;else t.format=T.RedFormat;t.needsUpdate=true;U[u].value=t;r()};i.onerror=r;i.src=ITEX[k]}))}
for(const[k,u]of[['sand','uSand'],['peb','uPeb'],['rock','uRock'],['bark','uBark'],['caus','uCaus']]){const g=new T.DataTexture(new Uint8Array([128,128,128,255]),1,1);g.needsUpdate=true;U[u].value=g;TEXR.push(new Promise(r=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true;U[u].value=t;r()};i.onerror=r;i.src=TEXD[k]}))}
// лінія води на склі маски: точка пікселя на склі нижче хвилі, отже дивимось крізь воду
const LENS=`uniform float uUnder,uSplit,uWv;uniform vec3 uL0,uLx,uLy;
float wave(vec2 p){return (.017*sin(p.x*4.3+uT*1.7)+.010*sin(p.y*7.1-uT*2.3+p.x*2.)+.024*sin(dot(p,vec2(1.3,1.7))+uT*1.1))*uWv;}
vec3 lensP(){return uL0+uLx*gl_FragCoord.x+uLy*gl_FragCoord.y;}
float und(){if(uSplit<.5)return uUnder;vec3 l=lensP();return step(l.y,wave(l.xz));}
float UN=0.;
`;
const DARKF=`uniform vec4 uDk[2];uniform vec3 uDs[2];
// темні місця (печера, трюм, вир): 1 зовні, 0 усередині; туди світло не доходить, лише ліхтар
float dark(vec3 p){float k=1.;for(int i=0;i<2;i++){vec3 q=p-uDk[i].xyz;float c=cos(uDk[i].w),s=sin(uDk[i].w);q=vec3(q.x*c-q.z*s,q.y,q.x*s+q.z*c)/uDs[i];q=min(q*q,vec3(9.));k*=smoothstep(.80,1.08,pow(dot(q,q),.25));}return k;}
`;
const COMMON=`uniform float uT;`+LENS+`uniform float uDens,uDim,uTorch,uAtt,uLit,uNight,uCloud,uFog,uRain,uShaft,uGlow,uClr,uMoss,uDeep,uTd;uniform vec3 uTp,uDw,uDe;uniform vec3 uCn,uTree,uHi,uLo,uSun,uZen,uHor,uSunC;uniform sampler2D uNoi;
// імла: темно внизу, світла бірюзова смуга на рівні очей, м'яке сяйво згори
vec3 waterDeep(vec3 d){vec2 h=normalize(d.xz+1e-4),sh=normalize(uSun.xz+1e-4);float s=pow(dot(h,sh)*.5+.5,2.),n=texture2D(uNoi,vec2(atan(d.z,d.x)*.4775,d.y*.55+uT*.004)).r;
 vec3 lo=uLo*vec3(.6,.72,.80),mid=mix(uLo*vec3(1.,.95,.95),uHi*uDw,.20+.46*s);vec3 c=mix(lo,mid,smoothstep(-.50,.10,d.y));c=mix(c,uHi*mix(vec3(1.),uDw*1.9,.55),smoothstep(-.04,.75,d.y)*(.50+.5*s));c*=.90+.2*n;
 vec3 S=normalize(vec3(uSun.x,uSun.y*1.5,uSun.z));c+=(uHi*.28+.03)*pow(max(0.,dot(d,S)),6.);float vz=-(viewMatrix*vec4(d,0.)).z;return c*uDim+vec3(.5,.5,.38)*min(uTorch,5.2)*.02*(.35+.65*uLit)*smoothstep(uCn.x+.05,1.,vz);}
vec3 waterCol(vec3 d){if(uDeep>.5)return waterDeep(d);float k=smoothstep(-.55,.5,d.y);vec3 c=mix(uLo,uHi,pow(k,1.35)*.74+.06);float n=texture2D(uNoi,vec2(atan(d.z,d.x)*.4775,d.y*.55+uT*.004)).r;c*=.86+.3*n*k;float s=max(0.,dot(normalize(vec3(d.x,d.y*.7+.25,d.z)),uSun));float vz=-(viewMatrix*vec4(d,0.)).z;return (c+uHi*pow(s,4.)*.5)*uDim+vec3(.5,.5,.38)*min(uTorch,5.2)*.035*(.35+.65*uLit)*smoothstep(uCn.x+.05,1.,vz)*(uTorch>5.3?.5:1.);}
vec3 skyCol(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uZen,pow(h,.55));float s=max(0.,dot(d,uSun));return c+uSunC*(pow(s,400.)*3.+pow(s,8.)*.16);}
`;
(function(){
 // плитка шуму для моху, бруду й хмар імли
 const M=256,b=new Uint8Array(M*M*4),vn=(x,y,p)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>hash(((a%p)+p)%p+p*3,((b%p)+p)%p+p);return lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v)};
 for(let y=0;y<M;y++)for(let x=0;x<M;x++){let v=0,a=.5;for(const p of[4,8,16,32,64]){v+=a*vn(x/M*p,y/M*p,p);a*=.55}const i=(y*M+x)*4;b[i]=b[i+1]=b[i+2]=clamp((v/1.05-.5)*1.7+.5,0,1)*255;b[i+3]=255}
 const w=new T.DataTexture(b,M,M);w.wrapS=w.wrapT=T.RepeatWrapping;w.magFilter=T.LinearFilter;w.minFilter=T.LinearMipmapLinearFilter;w.generateMipmaps=true;w.needsUpdate=true;U.uNoi.value=w})();
// шкіра: пори, дрібні зморшки на згинах, ледь видні вени
const SKINF=`#include <color_fragment>
 diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.74);
 {vec3 q=vO*1000.;float a=sin(q.x*3.1+sin(q.z*2.3)*1.3)*sin(q.z*2.9+sin(q.y*2.7+q.x)*1.4);float b=sin(q.x*.37+sin(q.z*.21)*1.6)*sin(q.z*.31+q.y*.4);float w=sin(q.z*4.2+sin(q.x*1.1)*.9);
 diffuseColor.rgb*=1.+a*.035+b*.05;diffuseColor.rgb*=1.-smoothstep(.72,1.,w)*.07;diffuseColor.r*=1.+b*.03;}`;
// знахідки: наліт і подряпини в кольорі, відбиття води в металі й склі, мул на верхніх гранях
// vT: місце на аркуші малюнків (0 = немає), затінення в заглибинах, висота рельєфу
const OBJT=`#include <color_fragment>
 vec3 tA=texture2D(uAtl,vT.xy).rgb;tA=vT.x>0.?tA:vec3(1.);float oc=vT.z;
 float gr=texture2D(uNoi,vO.xz*1.7+vO.y*.9).r*.55+texture2D(uNoi,(vO.xy+vO.zz)*4.3+.37).r*.45;vec2 gM=vG;`;
const OBJF=OBJT+`diffuseColor.rgb*=tA*(.66+.62*gr)*(1.-.62*oc);`;
// майстерня: шар намулу, який стирають пальцем (об'ємна маска), і відновлення, що йде хвилею знизу догори.
// vN: колір відновленої речі (корінь, щоб темні тони не втрачали точності) і її металевість
const OBJW=OBJT+`vec3 tc=(vO-uMn)*uIv,qq=vO*min(uIv.x,min(uIv.y,uIv.z))*1.1;
 float fx=smoothstep(0.,.12,uFix*1.14-tc.y),gB=texture2D(uNoi,qq.xz+qq.y*.7).r*.6+texture2D(uNoi,qq.xy*2.3+qq.z*1.9).r*.4,gC=texture2D(uNoi,qq.zy*.9+qq.x*.6+.21).r;
 vec3 dc=mix(diffuseColor.rgb*tA*(.62+.62*gr),vN.rgb*vN.rgb*tA*(.93+.12*gr),fx)*(1.-.62*oc);
 gM=mix(gM,vec2(max(min(1.,gM.x*1.25+.12),vN.a*.8),vN.a),fx);
 float dt=texture(uDirt,tc).r*uAmt,dm=smoothstep(gB*.80+.02,gB*.80+.24,dt*(1.+oc*.8));
 vec3 mud=mix(vec3(.205,.160,.098),vec3(.070,.056,.034),smoothstep(.25,.75,gB));mud=mix(mud,vec3(.075,.092,.036),smoothstep(.50,.72,gC)*.55)*(.70+.6*gr)*(1.-.45*oc);
 dc=mix(mix(dc,mud,dt*.22),mud,dm);gM*=1.-dm*.95;gM.x*=1.-dt*.35;
 diffuseColor.rgb=dc+vec3(1.,.8,.4)*(1.-smoothstep(0.,.05,abs(uFix*1.14-tc.y-.03)))*step(.001,uFix)*step(uFix,.999)*.6;`;
// рельєф: нахил поверхні за висотою з аркуша; намул і відстань його згладжують
const OBJB=`#include <normal_fragment_maps>
 {vec2 ux=dFdx(vT.xy),uy=dFdy(vT.xy),tz=1./vec2(textureSize(uAtb,0)),ez=max(tz*2.,max(abs(ux),abs(uy)));
  // схил рахується на самому малюнку з кроком не менше точки: зблизька метал не береться зерном
  vec2 hd_=vec2(texture2D(uAtb,vT.xy+vec2(ez.x,0.)).r-texture2D(uAtb,vT.xy-vec2(ez.x,0.)).r,texture2D(uAtb,vT.xy+vec2(0.,ez.y)).r-texture2D(uAtb,vT.xy-vec2(0.,ez.y)).r)/(2.*ez);float dhx=dot(hd_,ux),dhy=dot(hd_,uy);vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),ox=dFdx(vO),oy=dFdy(vO);
  if(vT.w>0.){float k=vT.w*sqrt((dot(sx,sx)+dot(sy,sy))/max(1e-12,dot(ox,ox)+dot(oy,oy)));vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt_=dot(sx,r1);normal=normalize(abs(dt_)*normal-sign(dt_)*(dhx*r1+dhy*r2)*k);}}`;
const OBJS=`{vec3 N=inverseTransformDirection(normal,viewMatrix),R=reflect(rd,N);float fN=length(fwidth(N)),rg=clamp(gM.x*(.55+.8*gr),0.,1.),up=smoothstep(-.35,.95,R.y+(gr-.5)*.25),gl=gM.x*(.55+.8*gr)*(1.-.85*smoothstep(.25,1.1,fN)),lit=UN>.5?uDim*(.12+.88*uLit):uLit;
  vec3 en=mix(vec3(.03,.05,.05),UN>.5?uHi*1.25:vec3(1.),up*up)*lit+vec3(1.,.96,.82)*pow(max(0.,dot(R,uSun)),40.)*1.3*lit;
  if(UN<.5){// студія: темна підлога, смуга обрію, велике тепле вікно спереду ліворуч і вузьке холодне праворуч; матовий метал бачить їх розмито
   float az=atan(R.x,R.z),w=mix(.55,.10,rg)+min(.5,fN*1.2),y=R.y+(gr-.5)*.10;vec3 st=mix(vec3(.10,.095,.09),vec3(.58,.64,.72),smoothstep(-.55,.95,y));st*=1.-.55*exp(-y*y*26.)*rg;
   st+=vec3(1.45,1.32,1.10)*smoothstep(0.,w,.42-abs(az+.62))*smoothstep(0.,w*.8,.30-abs(y-.46))+vec3(.55,.66,.80)*smoothstep(0.,w,.16-abs(az-1.05))*smoothstep(0.,w,.62-abs(y-.15))+vec3(.30,.24,.17)*smoothstep(0.,w,.5-abs(az-.2))*smoothstep(0.,w,.22-abs(y+.55));
   st=mix(st,vec3(.40,.38,.35),smoothstep(.10,.75,fN)*.9);en=mix(en,st*lit,.85);}
  float fr=.05+.7*pow(1.-abs(dot(rd,N)),4.),hd=pow(max(0.,dot(N,-rd)),26.)*min(uTorch,2.2)*UN*.35/(1.+dist*dist*.12),oS=1.-.8*vT.z,mt=gM.y*min(1.,UN>.5?gl:max(gl,.35));
  col=mix(col,col*(UN>.5?.45:.30)+en*diffuseColor.rgb*(UN>.5?1.25:1.35)*oS,mt);col+=(en*fr*(1.-gM.y*.6)*.75+vec3(1.,.95,.8)*hd)*min(1.,gl)*oS;
  float si=smoothstep(.45,.95,N.y)*smoothstep(.42,.70,gr)*.5*UN;col=mix(col,mix(uLo,vec3(.36,.36,.22),.6)*(.35+.75*lit)+vec3(.5,.47,.33)*min(uTorch,3.)*.12/(1.+dist*dist*.1),si);}`;
// пісок, камінь, корч: світлота з текстури в колір, рельєф у нормаль
const TEXF={
bed:`#include <color_fragment>
 vec3 gN=normalize(vWN)*(gl_FrontFacing?1.:-1.);vec2 su=vW.xz;
 // плитка без повтору: шум обирає, з якого місця картинки брати цю ділянку; у вузькій смузі між ділянками вони перетікають одна в одну
 float dst=length(vViewPosition),n1,ix;vec2 nA=texture2D(uNoi,su*.045+.11).rg,nB=texture2D(uNoi,su*.022+.63).rg,nC=texture2D(uNoi,su*.18+.77).rg,nD=texture2D(uNoi,su*.115+.4).rg;n1=nA.g;ix=nA.r*.75+nC.g*.25;float il=ix*17.,ia=floor(il),iw=smoothstep(.26,.74,il-ia),eo=mod(ia,2.),wO=eo<.5?iw:1.-iw;
 // парна й непарна ділянки мають кожна свій зсув: він міняється лише там, де її вага нуль, тож шва немає й похідні рахує сама відеокарта
 vec2 oE=sin(vec2(3.1,7.3)*(ia+eo))*.5,oO=sin(vec2(3.1,7.3)*(ia+1.-eo))*.5;
#define SA(r_,t,q) r_=vec3(0.);if(wO<.996)r_+=texture2D(t,(q)+oE).rgb*(1.-wO);if(wO>.004)r_+=texture2D(t,(q)+oO).rgb*wO;
#define ST(r_,t,q) vec3 SA(r_,t,q)
 vec2 q0=su*.31,qn=mat2(.86,.5,-.5,.86)*su*1.3,q1=su*.52,q2=mat2(.8,.6,-.6,.8)*su*.44,q3=su*.21;
 float n0=nB.r;ST(n2_,uNoi,q0) ST(n3_,uNoi,qn) ST(s1,uSand,q1)
 float n2=n2_.r,n3=n3_.r,nm=n1*.55+n2*.32+n3*.13,stp=0.,pb=0.,rp=0.,rA=0.,fr_=1.-smoothstep(17.,24.,dst);vec3 s2=vec3(.5,.502,.502),s3=s2;
 // камінь потрібен лише на схилах, галька лише у своїх купках: решта дна їх не читає й малюється швидше
 if(gN.y<.90){SA(s3,uRock,q3)stp=smoothstep(.80,.60,gN.y+(s3.r-.5)*.5);}
 // камінці лежать купками в улоговинах, край купки рваний: більші камені виступають з піску далі
 float pk=n0*.55+nD.r*.45-.55+(1.-gN.y)*.9+(n3-.5)*.16;
 if(pk>-.17&&fr_>.0){SA(s2,uPeb,q2)pb=smoothstep(.0,.34,pk+(s2.r-.5)*.34)*(1.-stp)*fr_;}
 // брижі: гребені тягнуться нескінченно й вигинаються шумом, тому не повторюються; є лише на рівному чистому піску
 vec2 rd_=normalize(vec2(.34,1.)),nb=mix((s1.gb-.502)*1.9,(s2.gb-.502)*3.2,pb);float ph=dot(su,rd_)*21.+(n0-.5)*34.+(n1-.5)*22.+(nC.r-.5)*7.,fw=fwidth(ph);
 if(gN.y>.86&&fw<2.2){float cr=sin(ph);rA=smoothstep(.46,.66,nB.g*.7+n1*.3)*(1.-pb)*smoothstep(.86,.97,gN.y)*(1.-smoothstep(.6,2.2,fw))*(.55+.45*n2);rp=(1.-abs(cr))*rA;nb+=rd_*cos(ph)*-sign(cr)*rA*.20;}
 diffuseColor.rgb*=.93*mix(pow(s1.r/.60,1.5),pow(s2.r/.50,2.1),pb)*(1.+(rp-.35*rA)*.20);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.86,.88,.90),pb*.55);
 if(stp>0.){diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*pow(s3.r/.5,1.5)*.78,stp);nb=mix(nb,(s3.gb-.502)*2.2,stp);}
 diffuseColor.rgb*=.82+.20*n0+.18*n1;
 // пологі горбики, які видно під ліхтарем
 if(dst<14.){vec2 e=vec2(.35,0.);nb+=vec2(texture2D(uNoi,(su+e)*.115+.4).r-nD.r,texture2D(uNoi,(su+e.yx)*.115+.4).r-nD.r)*-1.1*(1.-stp)*smoothstep(14.,9.,dst);}
 vec3 tN=normalize(gN+vec3(nb.x,0.,nb.y));
 if(uDeep>.5&&vW.y<-1.){float rf=smoothstep(-uTd-3.,-uTd+3.,vW.y);
  // мул і наліт водоростей: широкий м'який перехід, крізь нього видно зерно й камінці
  float tf=smoothstep(.40,.72,nm)*rf*(1.-.55*pb);vec3 al=mix(vec3(.17,.19,.085),vec3(.27,.235,.125),n2)*(.62+.62*n3)*mix(1.,s1.r/.6,.7);
  al=mix(al,vec3(.27,.19,.15)*(.7+.6*n3),smoothstep(.50,.85,nD.g)*.35);
  diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.72,1.48,1.26)+vec3(.03,.022,.012),al,tf*.66);tN=normalize(tN+vec3(n3-.5,0.,n3_.g-.5)*tf*.7);}`,
rock:`#include <color_fragment>
 vec3 gN=normalize(vWN)*(gl_FrontFacing?1.:-1.),tw=pow(abs(gN),vec3(5.));tw/=tw.x+tw.y+tw.z;vec3 rp=vW*TS;vec3 rx=texture2D(uRock,rp.zy+.31).rgb,ry=texture2D(uRock,rp.xz).rgb,rz=texture2D(uRock,rp.xy+.67).rgb;
 float rl=rx.r*tw.x+ry.r*tw.y+rz.r*tw.z;vec3 gn=vec3(0.,rx.b-.502,rx.g-.502)*tw.x+vec3(ry.g-.502,0.,ry.b-.502)*tw.y+vec3(rz.g-.502,rz.b-.502,0.)*tw.z;vec3 tN=normalize(gN+gn*2.4);
 float big=texture2D(uNoi,(vW.xz+vW.yy*.7)*.11).r;diffuseColor.rgb*=pow(rl/.5,1.7)*(.66+.62*big);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,.98,.78),smoothstep(.5,.75,texture2D(uNoi,vW.xy*.19+vW.z*.13).r)*.8);
 float wtl=smoothstep(.55,-.05,vW.y);diffuseColor.rgb*=mix(1.,.62,wtl*smoothstep(-.9,-.1,vW.y));
 // зелень на горішніх гранях під водою
 float al=wtl*uMoss*smoothstep(-.1,.75,tN.y)*smoothstep(.36,.66,texture2D(uNoi,vW.xz*.17+.3).r+(rl-.5)*.9);diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.34,.5,.16))*vec3(1.10,1.28,.42),al*.85);`,
coral:`#include <color_fragment>
 vec3 gN=normalize(vWN)*(gl_FrontFacing?1.:-1.),cq=vW*1.9;vec3 c1=mix(texture2D(uRock,cq.xy+cq.z*.3).rgb,texture2D(uSand,cq.xz*.7).rgb,smoothstep(.4,.7,abs(gN.y)));float big_=texture2D(uNoi,vW.xz*.9+vW.y).r;diffuseColor.rgb*=pow(c1.r/.55,1.5)*(.62+.55*big_);vec3 tN=normalize(gN+vec3(c1.g-.502,0.,c1.b-.502)*1.6);
 if(uDeep>.5){vec3 aw=abs(gN);vec2 cu=(aw.y>.6?vW.xz:aw.x>aw.z?vW.zy:vW.xy)*2.6;float ce=texture2D(uCaus,cu).r,cf=texture2D(uNoi,cu*2.6).r,ho=big_;
  diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.90);diffuseColor.rgb*=mix(1.18,.92,smoothstep(.15,.7,ce))*(.72+.95*cf);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.70,1.05,.80)+vec3(.02,.03,.008),smoothstep(.5,.7,ho)*.65);diffuseColor.rgb*=mix(.55,1.2,smoothstep(-.05,.40,vO.y));tN=normalize(tN+vec3(cf-.5,.2-ce,cf-.5)*.5);}`,
// дошки й палі: волокно вздовж, сучки, цвяхи, мокре дерево біля води; vP = (вздовж, поперек, пів довжини, пів ширини в см + число дошки)
plank:`#include <color_fragment>
 vec3 gN=normalize(vWN)*(gl_FrontFacing?1.:-1.);float sd=fract(vP.w),hw=floor(vP.w)*.01;vec2 q=vP.xy;
 float wv=texture2D(uNoi,vec2(q.x*.11+sd*7.3,q.y*.35+sd*3.1)).r-.5;float kn=0.;{float kx=(fract(sd*17.3)-.5)*1.7*vP.z,ky=(fract(sd*31.7)-.5)*1.1*hw;vec2 k=vec2((q.x-kx)*.42,q.y-ky);kn=step(.45,fract(sd*57.))*exp(-dot(k,k)*2600.);wv+=.55*exp(-dot(k,k)*700.)*sign(k.y+.0001);}
 float g1=texture2D(uNoi,vec2(q.x*.055+sd*5.,q.y*2.3+wv*.30+sd*9.)).r,g2=texture2D(uBark,vec2(q.y*1.9+wv*.12+sd,q.x*.16+sd*4.)).r,rg=.5+.5*sin((q.y+wv*.07)*190.+sd*40.);
 float gr_=(g1-.5)*1.5+(g2-.5)*.75+(rg-.5)*.20;diffuseColor.rgb*=clamp(.96+gr_*.72,.42,1.45);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.42,.34,.28),kn*.85);
 float lum=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lum)*vec3(1.05,1.,.93),smoothstep(.42,.72,texture2D(uNoi,vW.xz*.31+sd).r)*.45);
 if(vP.z<4.){float ed=hw-abs(q.y);diffuseColor.rgb*=mix(.62,1.,smoothstep(0.,.022,ed))*mix(.72,1.,smoothstep(0.,.05,vP.z-abs(q.x)));
  vec2 nq=vec2(vP.z-.15-abs(q.x),abs(q.y)-hw*.52);float nd=length(nq);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.40*smoothstep(.05,.012,length(nq*vec2(.35,1.)))),vec3(.10,.085,.075),smoothstep(.0125,.009,nd));}
 float wt_=smoothstep(.55,.06,vW.y+(g1-.5)*.35);diffuseColor.rgb*=mix(vec3(1.),vec3(.50,.47,.43),wt_);
 float sl=smoothstep(.16,-.04,vW.y+(g2-.5)*.18)*smoothstep(.30,.56,texture2D(uNoi,vec2(q.y*1.7+sd,vW.y*.9)).r+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.085,.030)*(.7+.9*g2),sl*.75);
 vec3 up_=abs(gN.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.);vec3 tN=normalize(gN+normalize(cross(gN,up_)+vec3(.001))*gr_*.10);`,
bark:`#include <color_fragment>
 vec3 gN=normalize(vWN)*(gl_FrontFacing?1.:-1.);vec3 aw=abs(gN);vec2 bu=aw.y>.75?vW.xz*vec2(1.,.35):aw.x>aw.z?vec2(vW.y,vW.z*.4):vec2(vW.y,vW.x*.4);vec3 b1=texture2D(uBark,bu.xy*1.15).rgb,b2=texture2D(uRock,vW.xz*.5+vW.yy*.6).rgb;
 diffuseColor.rgb*=pow(b1.r/.5,1.4)*(.55+.5*b2.r/.5);vec3 tN=normalize(gN+vec3(b2.g-.502,b1.g-.502,b2.b-.502)*1.3);
 float al=smoothstep(.2,-.6,vW.y)*uMoss*smoothstep(-.2,.7,tN.y)*smoothstep(.42,.66,texture2D(uNoi,vW.xz*.23+vW.y*.2).r);diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.34,.5,.16))*vec3(1.0,1.35,.42),al*.7);`};
function mat(o={}){const{sway,fish,skin,clean,obj,tex,near,...p}=o,det=!(sway||fish||skin||clean||obj||tex),m=new T.MeshLambertMaterial({vertexColors:true,...p});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=(fish?'attribute vec4 aB;attribute float aP;varying vec4 vB;':'')+(obj?'attribute vec2 aG;attribute vec4 aT;varying vec2 vG;varying vec4 vT;'+(obj>1?'attribute vec4 aN;varying vec4 vN;':''):'')+(tex?'varying vec3 vWN;':'')+(tex=='plank'?'attribute vec4 aPl;varying vec4 vP;':'')+'varying vec3 vW,vO;uniform float uT,uNear;uniform vec3 uMe,uMw;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vO=position;${tex=='plank'?'vP=aPl;':''}${obj?'vG=aG;vT=aT;'+(obj>1?'vN=aN;':''):''}
   #ifdef USE_INSTANCING
   vec3 ip=instanceMatrix[3].xyz;${near?'transformed*=1.-smoothstep(uNear-7.,uNear-1.,distance(ip.xz,cameraPosition.xz)+fract(ip.x*7.3)*3.);':''}
   #else
   vec3 ip=vec3(0.);
   #endif
   ${sway?`float sw=position.y*position.y*${sway};transformed.x+=sin(uT*.9+ip.x*.6+position.y*1.4)*sw;transformed.z+=cos(uT*.7+ip.z*.5+position.y*1.1)*sw*.7;
   #ifdef USE_INSTANCING
   {// стебла розходяться перед пірнальником і хитаються йому вслід
   vec3 wp=(instanceMatrix*vec4(position,1.)).xyz;vec2 aw=ip.xz-uMe.xz;float ad=length(aw);if(ad<3.2){float hy=wp.y-uMe.y,bend=min(1.,position.y*position.y*1.6),ne=exp(-ad*ad*1.15)*smoothstep(1.5,.35,abs(hy)-.1);vec2 dr=ad>.02?aw/ad:vec2(1.,0.);vec3 pw=vec3(dr.x,-.30,dr.y)*ne*.62+vec3(uMw.x,uMw.y*.35,uMw.z)*exp(-ad*ad*.55)*smoothstep(2.2,.5,abs(hy))*.17;transformed+=(pw*bend)*mat3(instanceMatrix)/max(.04,dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz));}}
   #endif`:''}
   ${fish==2?BEASTV:fish?`vB=aB;{float fz=clamp(.3-position.z,0.,1.),fw=.010+fz*fz*.15;if(aB.w>8.5)transformed.y+=sin(uT*3.4+position.z*4.)*fw*.9;else transformed.x+=sin(aP+position.z*5.5)*fw;}`:''}`)
   .replace('#include <project_vertex>',`#include <project_vertex>
   vec4 wq=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   wq=instanceMatrix*wq;
   #endif
   vW=(modelMatrix*wq).xyz;${tex?'vWN=inverseTransformDirection(transformedNormal,viewMatrix);':''}`);
  if(fish==2){s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',BEASTN);s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',BEASTB)}
  if(tex)s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',TEXF[tex].replace('TS',o.scale_||'.36')).replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN+(tN-gN)*1.35,0.)).xyz);');
  s.fragmentShader=(tex=='plank'?'varying vec4 vP;':'')+(tex?'varying vec3 vWN;uniform sampler2D uSand,uPeb,uRock,uBark;':det?'uniform sampler2D uRock;':'')+(obj?'varying vec2 vG;varying vec4 vT;uniform float uShow;uniform sampler2D uAtl,uAtb;'+(obj>1?'varying vec4 vN;precision highp sampler3D;uniform sampler3D uDirt;uniform float uAmt,uFix;uniform vec3 uMn,uIv;':''):'')+(fish?'varying vec4 vB;float hash_(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}'+(fish==2?BEASTH:''):'')+'varying vec3 vW,vO;uniform sampler2D uCaus;\n'+COMMON+DARKF+(fish?s.fragmentShader.replace('#include <color_fragment>',fish==2?BEASTF:FISHF):obj?s.fragmentShader.replace('#include <color_fragment>',obj>1?OBJW:OBJF).replace('#include <normal_fragment_maps>',OBJB):skin?s.fragmentShader.replace('#include <color_fragment>',SKINF):sway?s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'):s.fragmentShader).replace('#include <opaque_fragment>',`
   vec3 col=outgoingLight,rd=vW-cameraPosition;float dist=length(rd);rd/=dist;float SH=getShadowMask();
   float dep=max(0.,-vW.y);
   ${det?`vec3 dn=inverseTransformDirection(normal,viewMatrix);float g2=mix(texture2D(uNoi,(vW.xz+vW.yy)*.31).r,texture2D(uNoi,(vW.xy+vW.zz)*.31).r,.5-.5*dn.y),wet=smoothstep(.15,-.3,vW.y);
   col*=mix(1.,.60+.8*g2,.35+.65*wet);vec3 an=abs(dn);float dr=texture2D(uRock,an.y>.7?vW.xz*.45:an.x>an.z?vW.zy*.45:vW.xy*.45).r;col*=mix(1.,pow(dr/.5,1.3),.25+.6*wet);float ms=wet*smoothstep(.1,.8,dn.y)*smoothstep(.40,.62,texture2D(uNoi,vW.xz*.093+.3).r+g2*.18-.06);col=mix(col,dot(col,vec3(.34,.5,.16))*vec3(.62,1.25,.38)*(.75+.6*g2),ms*.75);`:''}
   ${det?'if(vW.y>.4){vec3 w1=vColor-vec3(.034,.102,.133);float wl=step(dot(w1,w1),4e-5)+step(.98,vColor.r)*step(.78,vColor.g)*step(vColor.g,.9)*step(vColor.b,.6);col+=vec3(1.,.62,.22)*min(1.,wl)*uNight*1.1;}':''}
   if(vW.y<.03){
    float wl_=UN>.5?dep+min(dist,14.)*.55:dep;vec3 att=exp(-wl_*uAtt*(uAtt<.9?vec3(.30,.11,.075):vec3(.215,.105,.135)));
    vec2 cp=vW.xz+uSun.xz*vW.y;
    vec2 cw=(texture2D(uNoi,cp*.045+uT*.006).rg-.5+texture2D(uNoi,cp*.031-uT*.005+.37).gr-.5)*.55;float c1_=texture2D(uCaus,cp*.27+cw+uT*vec2(.016,.010)).r,c2_=texture2D(uCaus,cp*.21-cw-uT*vec2(.012,.018)).r,ca=(c1_*c2_*2.1+min(c1_,c2_)*.55+.06)*.62;ca=mix(ca,pow(ca,1.15)*1.25*mix(.10,1.,SH),step(.5,float(NUM_DIR_LIGHT_SHADOWS)));
    vec3 wn=inverseTransformDirection(normal,viewMatrix);
    col*=att*.92;${sway?'col+=diffuseColor.rgb*att*(uHi*.20+vec3(.05,.06,.01)*uLit);':''}if(uDeep>.5){vec3 S2=normalize(vec3(uSun.x,uSun.y*1.5,uSun.z));float bk=pow(max(0.,dot(rd,S2)*.55+.45),3.);${sway?'col*=mix(.40,1.,smoothstep(0.,.30,vO.y));col+=diffuseColor.rgb*att*vec3(1.,.95,.45)*bk*2.6*uShaft*SH*smoothstep(.02,.4,vO.y);':'col+=diffuseColor.rgb*att*uHi*pow(1.-abs(dot(rd,wn)),3.)*(.25+bk)*.8*uDim;'+(tex=='coral'?'col+=diffuseColor.rgb*att*(uHi*.16+vec3(.10,.09,.07))*uDim;':'')}}
    col+=diffuseColor.rgb*ca*3.9*uShaft*att*smoothstep(-.1,.7,wn.y)*smoothstep(0.,.5,dep)*exp(-dep*.12*uAtt);col*=mix(1.,dark(vW),.985);
    {float L=dot(col,vec3(.35,.55,.1)),x=max(0.,L-.8);if(UN>.5&&x>0.)col*=(.8+x/(1.+x*2.2))/L;}// сонце на мілині не вибілює світлий пісок
    vec3 vp=normalize(-vViewPosition);float cone=smoothstep(uCn.x,uCn.y,-vp.z)*UN,Lt=uTorch*mix(1.8,.16,uLit*uDim*sqrt(uLit))*smoothstep(.1,1.3,dist)/(1.9+step(uCn.z,.045)*uTorch*.35+dist*dist*uCn.z);
    Lt/=1.+Lt/(2.4+.05*uTorch)*(uCn.x<.5?.3:1.)*mix(${obj?'.8,2.':'1.,2.8'},smoothstep(.5,1.,dot(diffuseColor.rgb,vec3(.45,.5,.05))))+dot(col,vec3(.6,1.,.4))*1.2;// зблизька світло впирається в межу, як зіниця: що світліша поверхня, то нижча межа; дальність та сама; прожектори батискафа не вибілюють, їх майже не чіпаємо
    col+=diffuseColor.rgb*vec3(1.,.95,.84)*cone*Lt*${tex=='bed'?'(.22+.95*max(0.,dot(normal,normalize(vViewPosition+uTp))))':'(.35+.65*max(0.,dot(normal,normalize(vViewPosition+uTp*.5))))'};
    if(UN>.5)col=col*vec3(1.04,1.12,1.16)/(1.+dot(col,vec3(.3,.5,.2))*.95);
    #if NUM_DIR_LIGHT_SHADOWS > 0
    col+=vec3(.75,.95,1.)*pow(max(0.,dot(reflect(rd,wn),uSun)),14.)*(.25+ca*1.6)*.28*SH*att*uLit;
    #endif
    float wt=1.-exp(-dep*uClr);col=mix(col,uLo*1.5+uHi*.10,wt*(1.-UN)*.9);
   }
   ${skin?'{vec3 e=normalize(vViewPosition);float fr=pow(1.-max(0.,dot(normal,e)),3.);vec3 hh=normalize(e+normalize(vec3(.25,.9,.35)));col+=vec3(.9,1.,.9)*(pow(max(0.,dot(normal,hh)),38.)*.16+fr*.10)*uDim*uLit;col+=diffuseColor.rgb*vec3(1.,.93,.8)*(.05+.045*uTorch)*(1.-uLit)*UN;}':''}${obj?OBJS:''}${fish?FISHS:''}
   float f=UN>.5?1.-exp(-pow(dist*uDens*1.05,1.35)):1.-exp(-dist*uFog);
   vec3 fc=UN>.5?waterCol(rd):skyCol(vec3(rd.x,.03,rd.z));
   if(UN>.5&&uDeep>.5){vec3 tr=exp(-pow(vec3(dist*uDens)*uDe,vec3(1.28)));col=col*tr+fc*(1.-tr);}else col=mix(col,fc,f);
   gl_FragColor=vec4(col,${obj?'max(uShow,clamp(dist*uDens*.42,0.,1.))':'clamp(dist*uDens*.42,0.,1.)'});`).replace('void main() {','void main() {\n UN=und();').replace('#include <shadowmap_pars_fragment>','#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>')};m.lit=1;m.near=near;m.sway=sway||0;
 m.hard=!(sway||fish||skin||clean);m.customProgramCacheKey=()=>'aq'+(tex?'t'+tex:'')+(sway||0)+(fish?'f'+fish:'')+(skin?'s':'')+(det?'d':'')+(obj?'o'+obj:'')+(near?'n':'');return m}

// ---------- складання геометрії ----------
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler();
function part(g,color,p=[0,0,0],r=[0,0,0],s=1){g=g.index?g.toNonIndexed():g;
 _m.compose(V(...p),_q.setFromEuler(_e.set(...r)),Array.isArray(s)?V(...s):V(s,s,s));g.applyMatrix4(_m);
 const n=g.attributes.position.count,c=new Float32Array(n*3),P=g.attributes.position,k=typeof color=='function'?null:lin(color);
 for(let i=0;i<n;i++){const q=k||color(P.getX(i),P.getY(i),P.getZ(i));c[i*3]=q.r;c[i*3+1]=q.g;c[i*3+2]=q.b}
 g.setAttribute('color',new T.BufferAttribute(c,3));return g}
function merge(L,full){const o=new T.BufferGeometry();for(const[k,s]of[['position',3],['normal',3],['color',3]]){let n=0;L.forEach(g=>n+=g.attributes[k].array.length);const a=new Float32Array(n);let i=0;L.forEach(g=>{a.set(g.attributes[k].array,i);i+=g.attributes[k].array.length});o.setAttribute(k,new T.BufferAttribute(a,s))}if(L[0].attributes.aG){let n=0;L.forEach(g=>n+=g.attributes.aG.array.length);const a=new Float32Array(n);let i=0;L.forEach(g=>{a.set(g.attributes.aG.array,i);i+=g.attributes.aG.array.length});o.setAttribute('aG',new T.BufferAttribute(a,2));o.parts=L.map(g=>g.attributes.position.count);if(full)for(const[k,s,A]of[['aT',4,Float32Array],['aN',4,Uint8Array]]){const a=new A(o.attributes.position.count*s);let i=0;L.forEach(g=>{const q=g.attributes[k];if(q)a.set(q.array,i);i+=g.attributes.position.count*s});o.setAttribute(k,new T.BufferAttribute(a,s,A==Uint8Array))}}return o}
// висота намальованого дна (трикутники сітки), а не формули: речі лежать саме на тому, що видно
function meshGround(l,geo,nx,nz,x0,z0,W,L,shift){const P=geo.attributes.position.array,C=geo.attributes.color.array;l.tint=(x,z)=>{const j=clamp(Math.round((z-z0)/L*nz),0,nz),i=clamp(Math.round((x-(shift?shift(z):0)-x0)/W*nx),0,nx),k=(j*(nx+1)+i)*3;return new T.Color(C[k],C[k+1],C[k+2])};const f=l.ground,S=nx+1,dx=W/nx,dz=L/nz;l.ground=(x,z)=>{const j=Math.floor((z-z0)/dz);if(j<0||j>=nz)return f(x,z);const t=(z-z0)/dz-j,xs=x-(shift?lerp(shift(z0+j*dz),shift(z0+j*dz+dz),t):0),i=Math.floor((xs-x0)/dx);if(i<0||i>=nx)return f(x,z);const u=(xs-x0)/dx-i,a=P[(j*S+i)*3+1],b=P[((j+1)*S+i)*3+1],c=P[((j+1)*S+i+1)*3+1],d=P[(j*S+i+1)*3+1];return u+t<=1?a+(d-a)*u+(b-a)*t:c+(b-c)*(1-u)+(d-c)*(1-t)}}
// кожен брус на кілька міліметрів інший: суміщених граней немає, тож нічого не мерехтить
let jt=0;const jit=(...d)=>{const e=(jt=(jt+1)%11)*.007;return d.map(v=>v+e*Math.min(1,v/.2))};
const box=(x,y,z)=>new T.BoxGeometry(...jit(x,y,z)),cyl=(a,b,h,n=12,o=false)=>new T.CylinderGeometry(a,b,h,n,1,o),sph=(r,a=12,b=9)=>new T.SphereGeometry(r,a,b),tor=(r,t,a=6.2832,n=18)=>new T.TorusGeometry(r,t,8,n,a);
function rough(g,k,f=1){const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),n=1+k*(noise(x*2.1*f+z*1.3,y*2.3*f+z*1.7)+.5*noise(x*5*f,z*5*f+y*3));P.setXYZ(i,x*n,y*n,z*n)}g.computeVertexNormals();return soft(g)}
// зливаємо нормалі збіжних вершин: форми стають округлими замість гранчастих
function soft(g){const P=g.attributes.position,N=g.attributes.normal,m=new Map(),K=i=>Math.round(P.getX(i)*500)+','+Math.round(P.getY(i)*500)+','+Math.round(P.getZ(i)*500);for(let i=0;i<P.count;i++){const k=K(i),v=m.get(k);if(v)v.add(_v.fromBufferAttribute(N,i));else m.set(k,V().fromBufferAttribute(N,i))}for(let i=0;i<P.count;i++){const v=_v.copy(m.get(K(i))).normalize();N.setXYZ(i,v.x,v.y,v.z)}return g}
const _v=V();
// валун: сфера, зрізана випадковими площинами, з уступами
function boulder(d){const g=new T.IcosahedronGeometry(1,d),P=g.attributes.position,L=[...Array(11)].map(()=>{const a=rnd()*6.283,y=rr(-1,1),q=Math.sqrt(1-y*y);return[Math.cos(a)*q,y,Math.sin(a)*q,rr(.62,.92)]}),o=rr(0,50);
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);let r=1.05;for(const[a,b,c,e]of L){const k=a*x+b*y+c*z;if(k>.05){const t=e/k,h=clamp(.5+.5*(r-t)/.05,0,1);r=lerp(r,t,h)-.05*h*(1-h)}}r*=1+.07*noise(x*2.6+o,y*2.6+z*2)+.035*noise(x*7+o,y*8+z*7);P.setXYZ(i,x*r,y*r,z*r)}
 g.computeVertexNormals();return soft(g)}
// каміння: три форми, великі деталізовані, дрібні прості
function rocks(n,color,place){for(let i=0;i<3;i++)scatter(boulder(i?2:3),mat({tex:'rock',vertexColors:false,color}),i?n*.42|0:n*.16|0,o=>{const c=place(o,!i);if(c)sink(o,Math.max(o.scale.x,o.scale.z)*.75);return c})}
// на схилі камінь чи стовбур сідає глибше, щоб нижній край не висів у воді
function sink(o,r){const p=o.position,g=ground(p.x,p.z);let m=g;for(let i=0;i<6;i++)m=Math.min(m,ground(p.x+Math.cos(i*1.047)*r,p.z+Math.sin(i*1.047)*r));p.y-=(g-m)*.85}

const scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.09,600);cam.rotation.order='YXZ';scene.add(cam);
const hemi=new T.HemisphereLight('#dff0ff','#6d7a55',1.7),sun=new T.DirectionalLight('#fff0cf',2.3);sun.position.copy(U.uSun.value).multiplyScalar(50);scene.add(hemi,sun);
const below=new T.Group();scene.add(below,LOC.river.root);
const M0=mat(),M2=mat({side:T.DoubleSide}),MBED=mat({tex:'bed'}),MROCK=mat({tex:'rock'}),MBARK=mat({tex:'bark',side:T.DoubleSide}),MCAVE=mat({tex:'rock',side:T.DoubleSide});
const add=(g,m=M0,p=CUR.root)=>{const o=new T.Mesh(g,m);p.add(o);return o};
// перешкоди: циліндри {x,z,r,y0,y1} або стіни {x,z,hx,hz,c,s,y0,y1}

// небо
add(new T.SphereGeometry(450,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:U,
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}',
 fragmentShader:COMMON+`varying vec3 d;
 float h2(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
 float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
 void main(){UN=und();vec3 v=normalize(d);vec3 c;if(UN>.5)c=waterCol(v);else{c=skyCol(v);if(v.y>.0){vec2 p=v.xz/(v.y+.22)*.30+uT*vec2(.0012,.0006);vec2 L=normalize(uSun.xz+.001)*.035;
#define CL(q) (texture2D(uNoi,(q)*.55).r*.58+texture2D(uNoi,(q)*1.7+.2).r*.28+texture2D(uNoi,(q)*5.3+.6).r*.14)
   float cv=mix(.60,.30,clamp(uCloud,0.,1.)),n=CL(p),n2=CL(p+L);float de=smoothstep(cv,cv+.17,n)*smoothstep(.0,.14,v.y);float sh=clamp(.5+(n-n2)*5.,0.,1.);
   vec3 lit=(vec3(1.,.985,.95)*(1.-uCloud*.32)*uLit*1.12+uHor*.18),dk=mix(uHor*.72,uZen,.25)*(.55+.5*uLit);c=mix(c,mix(dk,lit,sh*(1.-de*.35)+.15),de*.95);
  if(uNight>.01){vec3 q=floor(v*170.);float st=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);c+=vec3(.9,.95,1.)*smoothstep(.9965,1.,st)*(.6+.4*sin(uT*2.+st*900.))*uNight*(1.-smoothstep(.35,.9,uCloud))*smoothstep(.02,.25,v.y)*1.4;}}
  float ms=dot(v,uSun);c+=(vec3(.95,.97,.88)*(.75+.25*texture2D(uNoi,v.xy*3.).r)*smoothstep(.99915,.9993,ms))*uNight*(1.-smoothstep(.6,1.,uCloud));}
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}),scene).frustumCulled=false;

// дно і береги
(function(){
 const N=512,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');g.fillStyle='#bdbdbd';g.fillRect(0,0,N,N);
 const blob=(x,y,r,s)=>{g.fillStyle=s;for(const i of[-N,0,N])for(const j of[-N,0,N]){if(x+i<-r||x+i>N+r||y+j<-r||y+j>N+r)continue;g.beginPath();g.ellipse(x+i,y+j,r,r*.75,x,0,7);g.fill()}};
 for(let i=0;i<90;i++)blob(rr(0,N),rr(0,N),rr(20,60),rnd()<.5?'#fff1':'#0001');
 for(let i=0;i<6000;i++)blob(rr(0,N),rr(0,N),rr(.5,1.6),rnd()<.5?'#fff5':'#0004');
 for(let i=0;i<230;i++){const x=rr(0,N),y=rr(0,N),r=rr(2,8),l=rr(130,205)|0;blob(x+1.5,y+2,r,'#0004');blob(x,y,r,`rgb(${l},${l-4},${l-14})`);blob(x-r*.25,y-r*.25,r*.5,'#fff3')}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 window.BEDT=t;const W=130,L=250,geo=new T.PlaneGeometry(W,L,108,210);geo.rotateX(-Math.PI/2);geo.translate(0,0,-30);
 const P=geo.attributes.position,uv=geo.attributes.uv,col=new Float32Array(P.count*3);
 const sand=lin('#c9b98a'),mud=lin('#5f6b3f'),grass=lin('#6f9f3e'),wet=lin('#a08a58'),k=new T.Color();
 for(let i=0;i<P.count;i++){let x=P.getX(i),z=P.getZ(i);x=x+cx(z);P.setX(i,x);const y=ground(x,z);P.setY(i,y);uv.setXY(i,x/3.2,z/3.2);
  const n=noise(x*.13+9,z*.13);k.copy(sand).lerp(mud,clamp(.5+n*.9+(-y-4)*.09,0,1));if(y>-.3)k.lerp(wet,sstep(-.3,.1,y));if(y>.25)k.lerp(grass,sstep(.25,.8,y+n*.2));
  col.set([k.r,k.g,k.b],i*3)}
 geo.setAttribute('color',new T.BufferAttribute(col,3));geo.computeVertexNormals();add(geo,MBED);meshGround(CUR,geo,108,210,-W/2,-30-L/2,W,L,cx)})();

// поверхня води
const surf=add(new T.PlaneGeometry(600,600).rotateX(-Math.PI/2),new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:U,
 vertexShader:'varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
 fragmentShader:COMMON+`varying vec3 vW;uniform sampler2D uCaus;
 vec2 wv(vec2 p){vec2 g=vec2(0.);float a=1.;vec2 d=vec2(.8,.6);for(int i=0;i<6;i++){float ph=dot(p,d)+uT*(1.1+float(i)*.25);g+=d*cos(ph)*a*.05;p+=d.yx*sin(ph)*.18;p*=1.55;a*=.82;d=mat2(.36,.93,-.93,.36)*d;}return g;}
 float ring(vec2 p,float o){vec2 i=floor(p);vec2 h=fract(sin(vec2(dot(i,vec2(12.9,78.2)),dot(i,vec2(39.3,11.1)))+o)*43758.5);float t=fract(uT*1.15+h.x);float r=length(fract(p)-.5-(h-.5)*.4);return smoothstep(.05,.0,abs(r-t*.32))*(1.-t);}
 void main(){UN=und();if(uSplit>.5&&(cameraPosition.y>0.)==(UN>.5))discard;vec3 rd=vW-cameraPosition;float dist=length(rd);rd/=dist;float rn=uRain>.01?(ring(vW.xz*2.1,0.)+ring(vW.xz*3.1+7.,3.))*uRain*exp(-dist*.12):0.;vec2 g=wv(vW.xz*1.3)/(1.+dist*.035);vec3 n=normalize(vec3(-g.x,1.,-g.y));vec4 o;
 if(UN>.5){float c=dot(rd,n);float w=smoothstep(.60,.74,c);vec3 rf=reflect(rd,n);vec3 inn=waterCol(rf)*1.05;
  vec3 r2=normalize(vec3(rd.x*1.33,max(.05,c*1.2-.35),rd.z*1.33));vec3 out_=mix(skyCol(r2),uHi*1.6,.38)*(.85+.5*uDim);
  float tw=texture2D(uCaus,vW.xz*.12+uT*.02).r;vec3 k=mix(inn,out_,w)+vec3(.6,.7,.5)*tw*(.12+w*.35)*uShaft+uHi*rn*.35;
  if(uDeep>.5){vec3 n2=normalize(vec3(-g.x*1.25,1.,-g.y*1.25));float c2=dot(rd,n2),w2=smoothstep(.56,.80,c2);vec3 r3=reflect(rd,n2);r3.y=-abs(r3.y);vec3 S2=normalize(vec3(uSun.x,uSun.y*1.5,uSun.z)),rp=normalize(rd+vec3(g.x,0.,g.y)*1.5);float ds=max(0.,dot(rp,S2));
   k=mix(waterCol(normalize(r3+vec3(0.,.32,0.)))*1.10,(uHi*.75+vec3(.20,.24,.24)*uLit)*uDim*(.8+.5*w2),w2);k+=vec3(1.,.97,.85)*(pow(ds,70.)*3.+pow(ds,10.)*.26)*uShaft*uDim;k+=uHi*max(0.,g.x*uSun.x-g.y*.3+.02)*1.6*uDim+vec3(.6,.75,.7)*tw*tw*(.05+w2*.45)*uShaft*uDim+uHi*rn*.35;}
  float f=1.-exp(-pow(dist*uDens*(uDeep>.5?1.15:.8),1.6));o=vec4(mix(k,waterCol(rd),f),clamp(dist*uDens*.42,0.,1.));}
 else{float fr=.03+.97*pow(1.-max(0.,dot(-rd,n)),4.);vec3 rf=reflect(rd,n);rf.y=abs(rf.y);vec3 s=skyCol(rf);s=mix(uTree*uLit+uHor*.08,s,smoothstep(.02,.3,rf.y+g.x*.6));
  vec3 b=uLo*1.4+uHi*.22;vec3 k=mix(b,s,clamp(fr,0.,1.));k+=uSunC*pow(max(0.,dot(rf,uSun)),220.)*2.+(uHor*.6+.05)*rn;
  k=mix(k,skyCol(vec3(rd.x,.03,rd.z)),1.-exp(-dist*uFog));o=vec4(k,mix(min(.62,uClr*1.1),1.,clamp(fr*1.7+dist*.012,0.,1.)));}
 gl_FragColor=o;
 #include <colorspace_fragment>
 }`}),scene);

// ---------- розсипні об'єкти ----------
const _o=new T.Object3D();
// Екземпляри розкладаємо по клітинках 32 м: далекі й ті, що за спиною, не малюються.
function scatter(g,m,n,place,parent=CUR.root,CS_=m.near?9:g.low?14:32){const cells=new Map();let k=0,guard=0;while(k<n&&guard++<n*40){_o.position.set(0,0,0);_o.rotation.set(0,rnd()*6.28,0);_o.scale.setScalar(1);const c=place(_o);if(!c)continue;_o.updateMatrix();const key=Math.floor(_o.position.x/CS_)+','+Math.floor(_o.position.z/CS_);(cells.get(key)||cells.set(key,[]).get(key)).push([_o.matrix.clone(),c.isColor?c:_white]);k++}
 for(const L of cells.values()){const I=new T.InstancedMesh(g,m,L.length);L.forEach(([a,c],i)=>{I.setMatrixAt(i,a);I.setColorAt(i,c)});I.computeBoundingSphere();I.boundingSphere.radius+=.6;parent.add(I);if(g.low){const l=I.lo=new T.InstancedMesh(g.low,m,L.length);l.instanceMatrix=I.instanceMatrix;l.instanceColor=I.instanceColor;l.boundingSphere=I.boundingSphere;l.visible=false;parent.add(l)}if(parent==CUR.root)CUR.cells.push(I)}}
// дрібні рослини видно однаково далеко з поверхні й з-під води (wet), межа рухається плавно
let nearS=0;function cullCells(p,far,wet){const nw=wet||U.uUnder.value?[0,10,17,24][SHADE.level]:9;nearS=nearS&&Math.abs(nw-nearS)<16?nearS+clamp(nw-nearS,-.12,.12):nw;U.uNear.value=nearS;for(const I of CUR.cells){const b=I.boundingSphere;const d=b.center.distanceTo(p),v=d-b.radius<(I.material.near?U.uNear.value:far);if(I.lo){const n=d<LODD[SHADE.level];I.visible=v&&n;I.lo.visible=v&&!n}else I.visible=v}}
// зблизька повна модель, далі легка
const LODD=[0,9,14,18];
const _white=new T.Color(1,1,1),tint=(a,b)=>{const v=rr(a,b);return new T.Color(v,v*rr(.92,1.05),v*rr(.85,1))};
const inRiver=(o,a,b)=>{const z=rr(-98,40),x=cx(z)+rr(-1,1)*half(z),y=ground(x,z);if(-y<a||-y>b||Math.abs(z-BRZ)<3.6&&Math.abs(Math.abs(x-cx(BRZ))-6)<1.6)return false;o.position.set(x,y,z);return true};
rocks(210,'#8f8a78',(o,big)=>{if(!inRiver(o,.2,12))return;const s=big?rr(.8,1.6):rr(.12,.5);o.scale.set(s,s*rr(.5,.9),s*rr(.7,1.2));if(s>.7&&Math.hypot(o.position.x-PIER.x,o.position.z-PIER.z)<6)return;if(s>.7)solid.push({x:o.position.x,z:o.position.z,r:s*.9,y0:-20,y1:o.position.y+s*.7});return tint(.6,1.15)});
function blades(n,h,w,c1,c2,spread,segs=5){const pos=[],nor=[],col=[],a=lin(c1),b=lin(c2);
 for(let i=0;i<n;i++){const an=rnd()*6.28,r=rnd()*spread,x=Math.cos(an)*r,z=Math.sin(an)*r,f=rnd()*6.28,dx=Math.cos(f),dz=Math.sin(f),H=h*rr(.55,1),lx=rr(-.25,.25)*H,lz=rr(-.25,.25)*H;
  const pt=(k,s)=>{const t=k/segs,W=w*(1-t*t)*(.6+t)*s;return[x+dx*W+lx*t*t,H*t,z+dz*W+lz*t*t]},cc=k=>{const t=k/segs;return[lerp(a.r,b.r,t),lerp(a.g,b.g,t),lerp(a.b,b.b,t)]};
  for(let k=0;k<segs;k++){const A=pt(k,-1),B=pt(k,1),C=pt(k+1,-1),D=pt(k+1,1),q=cc(k),e=cc(k+1);pos.push(...A,...B,...C,...B,...D,...C);col.push(...q,...q,...e,...q,...e,...e);for(let j=0;j<6;j++)nor.push(-dz*.3,.9,dx*.3)}}
 const g=new T.BufferGeometry();for(const[k,v]of[['position',pos],['normal',nor],['color',col]])g.setAttribute(k,new T.Float32BufferAttribute(v,3));return g}
const patch=(o,k)=>noise(o.position.x*.12+k,o.position.z*.12)>.05||rnd()<.12;
scatter(blades(9,1.7,.045,'#3c5a1e','#a3c24a',.3,6),mat({side:T.DoubleSide,sway:.11}),330,o=>{if(!inRiver(o,1.7,6.5)||!patch(o,3))return;const s=rr(.6,1.35);o.scale.set(s,Math.min(s,(-o.position.y-.2)/1.7),s);return tint(.6,1.1)});
scatter(blades(14,.42,.02,'#4b5a22','#b5b553',.22,3),mat({side:T.DoubleSide,sway:.3}),520,o=>{if(!inRiver(o,.6,9)||!patch(o,20))return;o.scale.setScalar(rr(.6,1.6));return tint(.7,1.15)});
// очерет і латаття
const reed=merge([...Array(9)].flatMap(()=>{const x=rr(-.4,.4),z=rr(-.4,.4),h=rr(1.6,2.7);return[part(cyl(.012,.022,h,5),'#7f9a45',[x,h/2,z]),...(rnd()<.6?[part(cyl(.05,.05,.28,7),'#6b4022',[x,h,z])]:[])]}).concat([part(blades(12,2,.03,'#53752a','#a9bf57',.45,3),(x,y)=>new T.Color().setRGB(.13+y*.09,.27+y*.1,.05+y*.03))]));
scatter(reed,mat({side:T.DoubleSide,sway:.015}),110,o=>{const z=rr(-105,45),s=rnd()<.5?-1:1,x=cx(z)+s*half(z)*rr(.88,1.0),y=ground(x,z);if(Math.abs(z-PIER.z)<5||Math.abs(z-BRZ)<5)return;o.position.set(x,y,z);o.scale.setScalar(rr(.8,1.2));return tint(.8,1.1)});
const pad=new T.CircleGeometry(.32,18,.25,5.8);pad.rotateX(-Math.PI/2);
scatter(part(pad,'#7fae3d'),mat({side:T.DoubleSide}),190,o=>{const z=noise(rnd()*9,3)*50-30+rr(-20,20),s=rnd()<.5?-1:1,x=cx(z)+s*half(z)*rr(.66,.9);if(ground(x,z)>-.4||noise(x*.1,z*.12+5)<.02||Math.abs(z-PIER.z)<7)return;o.position.set(x,.012+rnd()*.01,z);o.scale.setScalar(rr(.6,1.35));return tint(.75,1.1)});
scatter(merge([part(sph(.05,8,6),'#ffd447',[0,.07,0]),...[...Array(8)].map((_,i)=>part(sph(.09,6,5),'#fff6f2',[Math.cos(i*.785)*.09,.06,Math.sin(i*.785)*.09],[0,-i*.785,.5],[1,.28,.5]))]),M0,18,o=>{const z=rr(-70,25),x=cx(z)+(rnd()<.5?-1:1)*half(z)*rr(.68,.85);if(noise(x*.1,z*.12+5)<.05)return;o.position.set(x,.02,z);return _white},above);
// мушлі
scatter(merge([part(sph(.09,10,6),(x,y,z)=>lin(Math.sin(Math.hypot(x,z)*120)>.2?'#4c4638':'#86795a'),[0,0,0],[0,0,0],[1,.35,.7])]),M0,130,o=>{if(!inRiver(o,1.5,8))return;o.rotation.z=rr(-.5,.5);o.position.y+=.02;o.scale.setScalar(rr(.6,1.2));return tint(.8,1.3)});

// ---------- дерево причалів і рятувальний круг ----------
// тор як у справжнього круга: вісім рівних секцій, червоні й білі, шви рівні, бо кожна секція окрема; по краю капроновий шнур у чотирьох манжетах
function ringParts(R=.3,r=.085){const L=[],Z=Math.PI/4,wear=(c,d)=>(x,y,z)=>lin(c).multiplyScalar(1-d*clamp(noise(x*19+3,y*19+z*23)+.35*noise(x*61,y*57+z*44),0,1));
 for(let i=0;i<8;i++){const a=i*Z-Z/2,n=9,m=14,g=grid(n,m,(p,q)=>{const t=a+Z*p/n,f=q/m*6.28318,k=R+r*Math.cos(f);return[Math.cos(t)*k,Math.sin(t)*k,Math.sin(f)*r*.86]}),P=g.attributes.position,N=g.attributes.normal;
  for(let j=0;j<P.count;j++){const x=P.getX(j),y=P.getY(j),h=Math.hypot(x,y);N.setXYZ(j,(x-x/h*R)/r,(y-y/h*R)/r,P.getZ(j)/r)}L.push([g,i%2?wear('#f3efe4',.22):wear('#cf3022',.30)])}
 for(let i=0;i<8;i++){const t=i*Z+Z/2;L.push([new T.TorusGeometry(r*1.012,.0035,5,20).rotateX(Math.PI/2).translate(R,0,0).scale(1,1,.88).rotateZ(t),'#8d2a20'])}
 const O=[];for(let i=0;i<=96;i++){const t=i/96*6.28318,k=Math.abs(Math.sin(t*2-Math.PI/2+Math.PI/2));O.push(V(Math.cos(t)*(R+r+.010+.036*k),Math.sin(t)*(R+r+.010+.036*k)-.016*k,.0))}
 L.push([new T.TubeGeometry(new T.CatmullRomCurve3(O,true),120,.0105,6,true),(x,y)=>lin('#e6dcc0').multiplyScalar(.74+.26*Math.abs(Math.sin(Math.atan2(y,x)*70)))]);
 for(let i=0;i<4;i++)L.push([new T.CylinderGeometry(r*1.05,r*1.05,.058,18,1,true).translate(R,0,0).scale(1,1,.9).rotateZ(i*Math.PI/2),'#e9e4d6']);
 return L}
const ringPut=(L,p,r,s=1)=>ringParts().forEach(([g,c])=>L.push(part(g,c,p,r,s)));
// брус або паля з волокном: до position, normal, color додає aPl
function timber(L,g,c,ax,half,hw,p=[0,0,0],r=[0,0,0]){g=g.index?g.toNonIndexed():g;const P=g.attributes.position,N=g.attributes.normal,n=P.count,A=new Float32Array(n*4),sd=hash(L.length*3.7,p[0]*1.3+p[2]*2.1)*.96+.02;
 for(let i=0;i<n;i++){const q=[P.getX(i),P.getY(i),P.getZ(i)],m=[Math.abs(N.getX(i)),Math.abs(N.getY(i)),Math.abs(N.getZ(i))];let u=q[ax],v;if(half>4)v=Math.atan2(q[2],q[0])*hw;else{const o=[0,1,2].filter(k=>k!=ax);v=m[o[0]]>m[o[1]]?q[o[1]]:q[o[0]];if(m[ax]>.7){u=q[1];v=q[o[0]==1?o[1]:o[0]]}}A.set([u,v,half,Math.round(hw*100)+sd],i*4)}
 g=part(g,c,p,r);g.setAttribute('aPl',new T.BufferAttribute(A,4));L.push(g)}
function planks(L,par){PLANKM=PLANKM||mat({tex:'plank'});const g=merge(L);let n=0;L.forEach(q=>n+=q.attributes.aPl.array.length);const a=new Float32Array(n);n=0;L.forEach(q=>{a.set(q.attributes.aPl.array,n);n+=q.attributes.aPl.array.length});g.setAttribute('aPl',new T.BufferAttribute(a,4));return add(g,PLANKM,par||CUR.root)}
let PLANKM=null;const RINGA=.75,lin2=c=>{const k=lin(c);return()=>k};const WOODS=['#a98a60','#9a7b53','#b3966c','#8d7049','#a2855f','#978062','#b09069'];
// настил: дошки трохи різні за тоном, шириною й довжиною, між ними щілини; ax: уздовж якої осі лежать дошки (0 = x, 2 = z)
function deck(L,x,y,z,n,w,ax,sx=0,sz=0){for(let i=0;i<n;i++){const h=hash(i*1.7+x,z+ax*5),h2=hash(i*3.1+z,x+9),h3=hash(i*5.3,x+z),l=w+(h-.5)*.09,d=.366+(h2-.5)*.018,t=.055,g=new T.BoxGeometry(ax?d:l,t,ax?l:d,ax?1:3,1,ax?3:1),P=g.attributes.position;
  for(let j=0;j<P.count;j++){const u=(ax?P.getZ(j):P.getX(j))/w;P.setY(j,P.getY(j)+(h3-.5)*.022*(u*u*4)+(P.getY(j)>0?0:0))}
  const k=lin(WOODS[h3*7|0]).multiplyScalar(.80+.30*h2);timber(L,g,()=>k,ax,l/2,d/2,[x+i*sx+(ax?0:(h2-.5)*.03),y+(h-.5)*.010,z+i*sz+(ax?(h2-.5)*.03:0)],[ax?0:(h3-.5)*.012,(h-.5)*.014,ax?(h3-.5)*.012:0])}}
// паля: трохи нерівна, верх стесаний, на деяких канат
function pile(L,R,x,z,top,r,rope){const y=ground(x,z),H_=top-y+.3,g=new T.CylinderGeometry(r*.94,r*1.08,H_,12,6),P=g.attributes.position,s=hash(x*7,z*3);for(let i=0;i<P.count;i++){const a=Math.atan2(P.getZ(i),P.getX(i)),k=1+.05*Math.sin(a*2+s*9)+.03*Math.sin(a*5+P.getY(i)*3);P.setX(i,P.getX(i)*k);P.setZ(i,P.getZ(i)*k)}
 const k=lin(['#8a6c4a','#7c6143','#937757'][s*3|0]);timber(L,g,(a,b,c)=>b>top-.012?k.clone().multiplyScalar(1.12):k,1,9,r,[x,top-H_/2,z],[(s-.5)*.02,s*3,(hash(z,x)-.5)*.02]);
 if(rope)for(let i=0;i<4;i++)R.push(part(new T.TorusGeometry(r*1.06,.015,6,20),(a,b,c)=>lin('#cdb98c').multiplyScalar(.62+.38*Math.abs(Math.sin(Math.atan2(c-z,a-x)*13+b*60))),[x,top-.14-i*.029,z],[Math.PI/2+.05*(i%2-.5),0,0]))}
// бухта каната на дошках
function coil(R,x,y,z,r=.24){for(let k=0;k<3;k++)for(let i=0;i<5-k;i++)R.push(part(new T.TorusGeometry(r-i*.034-k*.012,.0165,6,26),(a,b,c)=>lin('#c9b483').multiplyScalar(.58+.42*Math.abs(Math.sin(Math.atan2(c-z,a-x)*15+i*2+k))),[x,y+.017+k*.029,z],[Math.PI/2+(hash(i,k)-.5)*.06,0,0]))}
// рятувальний круг висить на гаку просто на палі причалу; паля для нього вища за решту
function ringPile(L,R,x,z,top,r,a){pile(L,R,x,z,top,r);const S=Math.sin(a),C=Math.cos(a),y=top-.17,at=(o,Y,q=0)=>[x+S*o+C*q,Y,z+C*o-S*q],st='#7d8488',tb=(p,k,c,n=12)=>R.push(part(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>V(...q))),n,k,7),c));
 R.push(part(new T.CylinderGeometry(r*1.03,r*1.03,.035,16,1,true),st,[x,y,z]),part(new T.BoxGeometry(.07,.12,.02),st,at(r+.005,y),[0,a,0]));tb([at(r,y),at(r+.10,y-.01),at(r+.17,y+.005),at(r+.19,y+.05)],.012,st);
 ringPut(R,at(r+.10,y-.31),[0,a,0]);for(const k of[-1,1])tb([at(r+.11,y+.012),at(r+.12,y-.10,k*.05),at(r+.11,y-.20,k*.13)],.009,'#d9cda6');
 tb([at(-r-.02,y-.62),at(0,y-.62,-r-.02),at(r+.04,y-.61,-.09),at(r+.17,y-.58),at(r+.04,y-.61,.09),at(0,y-.62,r+.02),at(-r-.02,y-.62)],.011,'#d9cda6',40)}
// сталева драбина: поручні вигнуті й прикручені до настилу, низ на гумових ніжках стоїть на дні або звисає нижче за руку плавця
function ladder(R,x,z,a,top,back=.46){const S=Math.sin(a),C=Math.cos(a),gy=ground(x,z),b=Math.max(gy+.02,-2.6),at=(q,Y,o=0)=>[x+S*o+C*q,Y,z+C*o-S*q],c=(X,Y,Z)=>lin('#c3c9c8').lerp(lin(noise(X*9,Z*9+Y*5)>.1?'#6f8a58':'#93a59a'),Math.min(.75,Math.max(0,(-.05-Y)*1.1)));
 for(const s of[-.25,.25]){R.push(part(new T.TubeGeometry(new T.CatmullRomCurve3([[b+.06,0],[(b+top)/2,0],[top,0],[top+.42,0],[top+.60,.05],[top+.66,.17],[top+.57,.31],[top+.34,back-.05],[top,back]].map(([Y,o])=>V(...at(s,Y,o)))),44,.022,9),c),part(new T.CylinderGeometry(.052,.056,.016,16),'#8b9292',at(s,top+.008,back)),part(new T.CylinderGeometry(.034,.040,.12,12),'#1c2122',at(s,b+.06)));for(const k of[-1,1])R.push(part(new T.CylinderGeometry(.009,.009,.012,6),'#4d5455',at(s+k*.036,top+.02,back)))}
 for(let y=top-.24;y>b+.14;y-=.30)R.push(part(new T.BoxGeometry(.48,.028,.075),c,at(0,y),[0,a,0]))}

// ---------- причал, човен, міст, авто ----------
(function(){for(let i=0;i<114;i++)rnd();// стільки випадкових чисел брав старий причал: решта річки лишається на місцях
 const L=[],R=[],x0=PIER.x-1,z=PIER.z;PLANKM=PLANKM||mat({tex:'plank'});
 deck(L,x0,.728,z,38,2.14,2,.4,0);
 for(let i=0;i<5;i++)for(const s of[-.98,.98]){const x=x0+.1+i*2.6;if(i==1&&s>0)ringPile(L,R,x,z+s,2.02,.112,RINGA);else pile(L,R,x,z+s,[1.22,1.08,1.14,1.05,1.17][(i*2+(s>0))%5],.112,s>0?i==3:i==0);solid.push({x,z:z+Math.sign(s)*.95,r:.16,y0:-20,y1:1})}
 for(const s of[-.86,.86])timber(L,new T.BoxGeometry(15,.15,.09,6,1,1),lin2('#7a5d3b'),0,4.1,.075,[x0+7.3,.615,z+s]);for(let i=0;i<5;i++)timber(L,new T.BoxGeometry(.11,.13,2.0),lin2('#6d5234'),2,1,.065,[x0+.22+i*2.6,.49,z]);
 ladder(R,x0-.27,z,Math.PI/2,.757);
 coil(R,x0+1.15,.757,z-.55);
 planks(L);add(merge(R))})();
// старий човен на дні: суцільний корпус внахлист, глуха корма, планшир, шпангоути, лави
(function(){const Ln=3.9,W=t=>.76*(t<.4?.70+.30*Math.sin(t/.4*Math.PI/2):1-Math.pow((t-.4)/.6,2.5)*.985),kl=t=>-.62+.10*(1-t)**3+.62*Math.pow(Math.max(0,(t-.55)/.45),2.6),tp=t=>.02+.05*(1-t)**2+.30*Math.pow(t,2.4),
  pt=(t,u,k=1,o=0)=>{const q=(u*6)%1,y0=kl(t)+(1-k)*.55;return[W(t)*k*Math.pow(Math.sin(u*Math.PI/2),.72)+(u<.995?o*.022*(1-q):0),y0+(tp(t)-y0)*Math.pow(u,1.4),(t-.5)*Ln]};
 const old=(b,d)=>(x,y,z)=>{const n=noise(x*4+y*3,z*3)+.4*noise(x*13,z*9+y*17);return lin(n>.24?'#56643a':n<-.42?'#3d3020':b).multiplyScalar(.70+.34*Math.abs(Math.sin(d(x,y,z)+noise(z*2,x*7+y*5)*3))+.12*noise(x*19,z*4+y*21))};
 const out=old('#87653c',(x,y,z)=>y*34),inn=old('#74552f',(x,y,z)=>y*30),brd=old('#8d6b42',(x,y,z)=>z*28),L=[];
 for(const s of[-1,1]){L.push(part(grid(34,30,(i,j)=>{const p=pt(i/34,j/30,1,1);return[p[0]*s,p[1],p[2]]}),out),part(grid(34,18,(i,j)=>{const p=pt(i/34,j/18,.945);return[p[0]*s,p[1]+.004,p[2]]}),inn));
  for(let i=0;i<9;i++){const t=.09+i*.095,q=[];for(let j=0;j<=10;j++){const p=pt(t,j/10*.97,.925);q.push(V(p[0]*s,p[1],p[2]))}L.push(part(new T.TubeGeometry(new T.CatmullRomCurve3(q),14,.026,6),inn))}
  const g=[];for(let i=0;i<=26;i++){const p=pt(i/26,1,.985);g.push(V(p[0]*s,p[1]+.012,p[2]))}L.push(part(new T.TubeGeometry(new T.CatmullRomCurve3(g),60,.040,8),brd))}
 // корма: товста дошка на всю ширину, без просвіту
 for(const z of[0,.075])L.push(part(grid(28,8,(i,j)=>{const u=i/14-1,p=pt(0,Math.abs(u),1),y=lerp(p[1],tp(0)+.03,j/8);return[Math.sign(u)*p[0],y,-Ln/2-.022+z]}),(x,y,z)=>lin(noise(x*5,y*7+z)>.38?'#6d7446':'#a37d4e').multiplyScalar((Math.abs(((y+.62)*6.2)%1-.5)>.45?.5:1)*(.86+.2*noise(x*6,y*31)))));
 L.push(part(new T.BoxGeometry(W(0)*2+.10,.075,.17,6,1,1),brd,[0,tp(0)+.045,-Ln/2+.02]));for(const s of[-1,1])L.push(part(new T.BoxGeometry(.05,.20,.05),'#4c3a24',[s*.2,tp(0)+.10,-Ln/2-.05]));
 for(const[t,w]of[[.24,.30],[.5,.28],[.76,.24]]){const h=pt(t,.62,.94);L.push(part(new T.BoxGeometry(h[0]*2,.05,w,6,1,1),brd,[0,h[1],h[2]]))}
 {const q=[];for(let i=0;i<=8;i++){const t=.86+i*.0175;q.push(V(0,kl(t)-.02,(t-.5)*Ln+.01))}q.push(V(0,tp(1)+.10,.5*Ln+.03));L.push(part(new T.TubeGeometry(new T.CatmullRomCurve3(q),20,.045,7),brd))}
 const b=add(merge(L),M2);b.rotation.set(.06,.7,.24);
 // човен осів у пісок: кожен шпангоут хоч десь торкається дна
 {const e=1.2,sx=Math.sin(.7),sz=Math.cos(.7);b.rotation.x=-Math.atan2(ground(BOAT.x+sx*e,BOAT.z+sz*e)-ground(BOAT.x-sx*e,BOAT.z-sz*e),2*e);b.rotation.order='YXZ';let d=-9;for(let i=1;i<9;i++){let m=9;for(const s of[-1,1])for(let j=0;j<=10;j++){const p=pt(i/10,j/10),v=V(p[0]*s,p[1],p[2]).applyEuler(b.rotation);m=Math.min(m,v.y-ground(BOAT.x+v.x,BOAT.z+v.z))}d=Math.max(d,m)}b.position.set(BOAT.x,-d-.05,BOAT.z)}
 // весло й дошка від лави лежать на дні поруч
 {const Q=[],lay=(x,z,a,n,h,parts)=>{const S=Math.sin(a),C=Math.cos(a),g=t=>ground(x+S*t,z+C*t),k=Math.atan2(g(n)-g(-n),2*n);let y=-99;for(let i=-4;i<=4;i++){const t=n*i/4;y=Math.max(y,g(t)-Math.tan(k)*t)}for(const q of parts){q.rotateX(-k);q.rotateY(a);q.translate(x,y+h,z);Q.push(q)}};
  lay(BOAT.x+1.75,BOAT.z+.35,1.15,1.1,.012,[part(new T.CylinderGeometry(.026,.032,1.75,10),brd,[0,.02,-.25],[Math.PI/2,0,0]),part(new T.SphereGeometry(.036,10,8),brd,[0,.02,-1.13]),part(grid(8,18,(i,j)=>{const u=i/4-1,t=j/18,w=.028+.062*Math.sin(Math.min(1,t*1.5)*Math.PI/2);return[u*w*(t>.93?1-(t-.93)*3:1),.028-.010*u*u,.55+t*.62]}),brd),part(grid(8,18,(i,j)=>{const u=1-i/4,t=j/18,w=.028+.062*Math.sin(Math.min(1,t*1.5)*Math.PI/2);return[u*w*(t>.93?1-(t-.93)*3:1),.008+.010*u*u,.55+t*.62]}),brd)]);
  const bd=new T.BoxGeometry(.19,.032,1.25,3,1,8),P=bd.attributes.position;for(let i=0;i<P.count;i++)if(Math.abs(P.getZ(i))>.6)P.setZ(i,P.getZ(i)*(1+.12*Math.sin(P.getX(i)*47+P.getZ(i))));bd.computeVertexNormals();lay(BOAT.x+1.15,BOAT.z-1.75,-.35,.62,.008,[part(bd,brd)]);add(merge(Q),M2)}solid.push({x:BOAT.x,z:BOAT.z,r:.7,y0:-20,y1:b.position.y-.1})})();
// сітка nu×nv за формулою: гладкі нормалі
function grid(nu,nv,f){const P=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)P.push(...f(i,j));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g}
const tube=(pts,r,n=16,m=7)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,m);
const PYL=[];
(function(){const L=[],c=cx(BRZ);for(let i=0;i<246;i++)rnd(); // стільки випадкових чисел брав старий міст: решта річки лишається на місцях
 const tone=(k,j)=>lin(['#a79d88','#978d79','#b3a992','#9c947f'][hash(k*3.1,j*1.7)*4|0]).multiplyScalar(.80+hash(k,j+9)*.30),wetc=(q,x,y,z)=>{if(y<.45){const n=noise(x*1.7+z*1.3,y*2.1+z*.6);q.lerp(lin('#59633f'),clamp((.35-y)*.8+n*.35,0,.62));q.lerp(lin('#3f4030'),(1-sstep(.05,.38,Math.abs(y-.08)))*.55)}return q};
 // опора: тесані камені з фасками, закруглені носи проти течії
 const O=[];{const p=(x,z)=>O.push([x,z]);for(let i=0;i<=20;i++)p(1,-2.5+i*.25);for(let i=1;i<24;i++){const a=i/24*Math.PI;p(Math.cos(a),2.5+1.25*Math.sin(a))}for(let i=0;i<=20;i++)p(-1,2.5-i*.25);for(let i=1;i<24;i++){const a=i/24*Math.PI;p(-Math.cos(a),-2.5-1.25*Math.sin(a))}p(1,-2.5)}
 const AL=[0];for(let i=1;i<O.length;i++)AL.push(AL[i-1]+Math.hypot(O[i][0]-O[i-1][0],O[i][1]-O[i-1][1]));const LEN=AL[AL.length-1];
 const at=(s,d)=>{s=((s%LEN)+LEN)%LEN;let i=1;while(AL[i]<s)i++;const A=O[i-1],B=O[i],l=AL[i]-AL[i-1],t=(s-AL[i-1])/l,tx=(B[0]-A[0])/l,tz=(B[1]-A[1])/l;return[lerp(A[0],B[0],t)+tz*d,lerp(A[1],B[1],t)-tx*d]};
 for(const s of[-6,6]){const X=c+s;PYL.push(X);let y=-7.2,r=0;while(y<2.2){const h=Math.min(2.25-y,.52+hash(r,s)*.16),n=16,w=LEN/n,o=(r%2)*.5*w+hash(r,s+3)*.12;
   for(let b=0;b<n;b++){const s0=o+b*w,U_=[[s0,1],[s0+.03,0],[s0+w*.27,0],[s0+w*.5,0],[s0+w*.73,0],[s0+w-.03,0],[s0+w,1]],W=[[y,1],[y+.03,0],[y+h-.03,0],[y+h,1]],bu=hash(b+r*17,s)*.035,cl=tone(b+r*16,s);
    L.push(part(grid(6,3,(i,j)=>{const e=U_[i][1]||W[j][1],q=at(U_[i][0],(1.2-W[j][0])*.012+(e?-.035:bu));return[X+q[0],W[j][0],BRZ+q[1]]}),(x,y,z)=>wetc(cl.clone(),x,y,z)))}
   y+=h;r++}
  // пояс і похилі шапки носів
  const ring=(y0,y1,d)=>L.push(part(grid(88,3,(i,j)=>{const q=at(i/88*LEN,j==0||j==3?-.1:d);return[X+q[0],j<2?y0:y1,BRZ+q[1]]}),'#b6ac95'));ring(2.2,2.42,.09);
  for(const e of[-1,1])L.push(part(grid(20,6,(i,j)=>{const a=i/20*Math.PI,k=1-j/6;return[X+Math.cos(a)*1.02*k,2.4+1.15*(1-k)*(.6+.4*(1-k)),BRZ+e*(2.45+Math.sin(a)*1.27*k)]}),(x,y,z)=>tone(Math.floor(y*4),s).multiplyScalar(.95)));
  for(const e of[-2,-.6,.6,2])solid.push({x:X,z:BRZ+e,r:1.1,y0:-20,y1:9})}
 // прогони: гладке склепіння, клинчасті камені арки, мурування над нею
 const SP=[[c-27,c-7],[c-5,c+5],[c+7,c+27]],Y0=2.3,YC=4.35,arch=x=>{for(const[a,b]of SP)if(x>a&&x<b){const t=(x-(a+b)/2)/((b-a)/2);return Y0+(YC-Y0)*Math.sqrt(1-t*t)}return Y0};
 const hexa=(p,col)=>{const F=[[0,1,2,3],[7,6,5,4],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]],P=[];for(const[a,b,d,e]of F)for(const i of[a,b,d,a,d,e])P.push(...p[i]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();L.push(part(g,col))};
 const cols=[c-30,c-27];SP.forEach(([a,b],i)=>{const n=i==1?28:40;for(let k=1;k<n;k++)cols.push((a+b)/2-(b-a)/2*Math.cos(k/n*Math.PI));cols.push(b);if(i<2)cols.push(SP[i+1][0])});cols.push(c+30);
 for(const e of[-1,1]){L.push(part(grid(cols.length-1,1,(i,j)=>[cols[i],j?5.12:cols[i]<=c-27||cols[i]>=c+27?(Math.abs(cols[i]-c)>28?-1:Y0):arch(cols[i]),BRZ+e*2.44]),'#7f7663'));
  for(let r=0;r<6;r++){const y0=2.44+r*.445;for(let i=-34;i<34;i++){const w=.9,x0=c+i*w+(r%2)*.45,x1=x0+w;if(x0<c-30||x1>c+30)continue;let hi=0;for(let k=0;k<=4;k++)hi=Math.max(hi,arch(lerp(x0,x1,k/4)));if(hi+.12>y0&&hi>Y0)continue;
    L.push(part(new T.BoxGeometry(w-.035,.41,.12),(q=>()=>q)(tone(i,r+e*20)),[(x0+x1)/2,y0+.21,BRZ+e*(2.44+hash(i,r)*.02)]))}}
  for(const[a,b]of SP){const m=(a+b)/2,hw=(b-a)/2,n=hw>6?33:17,P=t=>[m-hw*Math.cos(t),Y0+(YC-Y0)*Math.sin(t)],N=t=>{let x=-Math.cos(t)/hw,y=Math.sin(t)/(YC-Y0);const l=Math.hypot(x,y);return[x/l,y/l]};
   // кроки однакової довжини вздовж дуги
   const TT=[0],S_=[];let tot=0,pr=P(0);for(let i=1;i<=400;i++){const q=P(i/400*Math.PI);tot+=Math.hypot(q[0]-pr[0],q[1]-pr[1]);S_.push(tot);pr=q}for(let i=1;i<=n;i++){const k=S_.findIndex(v=>v>=tot*i/n-1e-6);TT.push((k+1)/400*Math.PI)}
   for(let i=0;i<n;i++){const g=(TT[i+1]-TT[i])*.025,t0=TT[i]+g,t1=TT[i+1]-g,key=i==(n-1)/2,D=key?.66:.5,z0=BRZ+e*2.2,z1=BRZ+e*(key?2.66:2.58),pt=(t,d,z)=>{const p=P(t),q=N(t);return[p[0]+q[0]*d,Math.max(Y0,p[1]+q[1]*d),z]},A=[pt(t0,-.03,z0),pt(t0,D,z0),pt(t1,D,z0),pt(t1,-.03,z0)],B=[pt(t0,-.03,z1),pt(t0,D,z1),pt(t1,D,z1),pt(t1,-.03,z1)];e>0?hexa([...B.slice().reverse(),...A.slice().reverse()],tone(i,e*7+a).multiplyScalar(1.12)):hexa([...B,...A],tone(i,e*7+a).multiplyScalar(1.12))}}}
 for(const[a,b]of SP){const m=(a+b)/2,hw=(b-a)/2,n=hw>6?40:28;L.push(part(grid(n,1,(i,j)=>{const t=i/n*Math.PI;return[m-hw*Math.cos(t),Y0+(YC-Y0)*Math.sin(t),BRZ+(j?2.45:-2.45)]}),(x,y,z)=>lin('#857c68')))}
 L.push(part(box(60,.25,5.6),'#8b826f',[c,5.2,BRZ]));for(const z of[-2.6,2.6]){L.push(part(box(60,.16,.24),'#c2b8a0',[c,6.15,BRZ+z]));for(let i=0;i<60;i++)L.push(part(box(.2,.8,.16),'#b0a68f',[c-29.5+i,5.7,BRZ+z]))}
 for(const x of[c-13,c,c+13])L.push(part(cyl(.05,.07,3,8),'#22332f',[x,7.4,BRZ-2.5]),part(sph(.24),'#fff1c0',[x,9,BRZ-2.5]));
 add(merge(L),M2)})();
const CAR={x:PIT.x+1.6,z:PIT.z-1.4};
// старе авто: кузов з арками коліс і кабіна, де скло втоплене в рами й не може вилізти назовні
(function(){const L=[],top=z=>z<-.8?lerp(.76,.93,sstep(-2.05,-.7,z)):lerp(.94,.84,sstep(1.1,2.05,z)),wd=z=>.80*(1-.09*Math.pow(Math.abs(z)/2,4)),WZ=[-1.22,1.2];
 const archY=z=>{let y=0;for(const w of WZ){const d=Math.abs(z-w);if(d<.40)y=Math.max(y,.27+Math.sqrt(.16-d*d))}return y};
 const paint=(x,y,z)=>{const n=noise(x*2.1+z*1.1,y*3+z*1.7)+.5*noise(x*6+y*5,z*6),q=lin('#5f8f97').multiplyScalar(.85+.2*noise(x*3,z*3+y));if(archY(z)&&Math.abs(x)<.7&&y<archY(z)+.02||y<.23)return lin('#17130f');q.lerp(lin(n>.55?'#5a2f1c':'#8a4a28'),sstep(.24,.42,n+(.55-y)*.55));if(y>.7)q.lerp(lin('#6f6540'),clamp(.25+noise(x*2.7,z*2.7)*.7,0,.6));return q};
 const Z=[[-2.02,.80],[-2.01,.90],[-1.97,.965],[-1.90,1]];for(let i=1;i<76;i++)Z.push([-1.9+i*.05,1]);Z.push([1.90,1],[1.97,.965],[2.01,.90],[2.02,.80]);
 const sec=z=>{const w=wd(z),t=top(z),a=archY(z),h=[[0,t+.03],[.35*w,t+.026],[.68*w,t+.008],[.88*w,t-.025],[.965*w,t-.075],[w,t-.16],[w*1.006,.60],[w,.48],[.99*w,.38],[.965*w,.29],[.88*w,.21],[.8*w,.205],[0,.2]].map(([x,y])=>[x,Math.max(y,a)]);return[...h,...h.slice(1,-1).reverse().map(([x,y])=>[-x,y]),h[0]]};
 const NS=sec(0).length-1,G=(Zs)=>grid(Zs.length-1,NS,(i,j)=>{const[z,s]=Zs[i],p=sec(z)[j];return[p[0]*s,.52+(p[1]-.52)*s,z]});L.push(part(G(Z),paint));
 for(const e of[0,1]){const[z,s]=Z[e?Z.length-1:0];L.push(part(grid(NS,1,(i,j)=>{const p=sec(z)[i];return j?[0,.5,z]:[p[0]*s,.52+(p[1]-.52)*s,z]}),paint))}
 // кабіна: чотири похилі стінки, у кожній рами й утоплене скло
 const bl=[[-.71,-.80],[.71,-.80],[.71,1.16],[-.71,1.16]],rf=[[-.55,-.26],[.55,-.26],[.55,.80],[-.55,.80]],yb=.90,yr=1.44,glass=(x,y,z)=>lin('#0d211f').lerp(lin('#5d6a44'),clamp((1.08-y)*2.2+noise(x*4+z*3,y*5)*.35,0,.6)).lerp(lin('#3c5f5c'),sstep(.80,1,Math.sin((x+z)*3.2+y*5))*.35);
 for(let f=0;f<4;f++){const a=bl[f],b=bl[(f+1)%4],c_=rf[f],d=rf[(f+1)%4],nx=(b[1]-a[1]),nz=-(b[0]-a[0]),nl=Math.hypot(nx,nz),pt=(u,v,k)=>{const bu=.035*Math.sin(u*Math.PI)*Math.sin(Math.min(1,v+.15)*Math.PI*.5)-k;return[lerp(lerp(a[0],b[0],u),lerp(c_[0],d[0],u),v)+nx/nl*bu,lerp(yb,yr,v),lerp(lerp(a[1],b[1],u),lerp(c_[1],d[1],u),v)+nz/nl*bu]};
  const UU=f%2?(q=>f==1?q:q.map(v=>1-v).reverse())([0,.09,.47,.52,.86,1]):[0,.07,.93,1],gl=i=>f%2?(i==1||i==3):i==1,VV=[0,.16,.87,1];
  for(let i=0;i<UU.length-1;i++)for(let j=0;j<3;j++){const g=j==1&&gl(i),u0=UU[i],u1=UU[i+1],v0=VV[j],v1=VV[j+1];L.push(part(grid(6,4,(p,q)=>pt(lerp(u0,u1,p/6),lerp(v0,v1,q/4),g?.028:0)),g?glass:paint));
   if(g){const E_=[[u0,v0,u1,v0],[u1,v0,u1,v1],[u1,v1,u0,v1],[u0,v1,u0,v0]];for(const[p,q,r,s]of E_)L.push(part(grid(6,1,(i,j)=>pt(lerp(p,r,i/6),lerp(q,s,i/6),j?.028:0)),'#23231f'),part(tube([0,.5,1].map(k=>pt(lerp(p,r,k),lerp(q,s,k),.002)),.009,8,5),'#8b8a78'))}}}
 L.push(part(grid(12,16,(i,j)=>{const u=i/6-1,v=j/8-1,x=u*.55,z=.27+v*.53,b=.035*Math.cos(v*Math.PI/2)*Math.sign(u)*Math.pow(Math.abs(u),6),e=.035*Math.cos(u*Math.PI/2)*Math.sign(v)*Math.pow(Math.abs(v),6);return[x+b,yr+.055*(1-Math.pow(Math.abs(u),2.6))*(1-Math.pow(Math.abs(v),3)),z+e]}),paint));
 L.push(part(tube([[-.57,yr-.005,-.27],[-.585,yr,.27],[-.57,yr-.005,.81]],.014),'#7d7a66'),part(tube([[.57,yr-.005,-.27],[.585,yr,.27],[.57,yr-.005,.81]],.014),'#7d7a66'));
 // колеса в арках
 for(const s of[-1,1])for(const z of WZ){L.push(part(tor(.215,.095,6.2832,26),'#1b1b19',[s*.67,.28,z],[0,Math.PI/2,0]),part(cyl(.2,.2,.1,20),'#6d6a5c',[s*.68,.28,z],[0,0,Math.PI/2]),part(sph(.1,14,8),(x,y)=>lin(noise(x*9,y*30+z)>.1?'#8f8d7c':'#7a4a2c'),[s*.73,.28,z],[0,0,0],[.35,1,1]));
  L.push(part(tube([...Array(9)].map((_,i)=>{const a=i/8*Math.PI,q=z+Math.cos(a)*.40;return[s*(wd(q)+.002),.27+Math.sin(a)*.40,q]}),.014,24,6),'#4a6a6c'))}
 // двері, ручки, молдинг, дзеркала
 const dk='#1d2a29';for(const s of[-1,1]){for(const z of[-.72,.20,.80])L.push(part(tube([[s*(wd(z)-.002),.84,z],[s*(wd(z)+.003),.62,z],[s*(wd(z)-.001),z>.7?.68:.36,z]],.007,8,5),dk));L.push(part(tube([[s*wd(-.72),.355,-.72],[s*wd(0),.355,0],[s*wd(.74),.355,.74]],.007,8,5),dk));
  L.push(part(tube([-1.8,-1,-.3,.4,1.1,1.8].map(z=>[s*(wd(z)+.008),.655,z]),.013,30,6),'#a9a793'));for(const z of[.08,.68])L.push(part(tube([[s*.80,.75,z-.07],[s*.832,.755,z-.04],[s*.832,.755,z+.04],[s*.80,.75,z+.07]],.010,10,6),'#b4b29e'));
  L.push(part(cyl(.008,.008,.12,6),'#8b8a78',[s*.77,.95,-.62],[0,0,s*-.9]),part(sph(.065,12,8),'#8b8a78',[s*.83,1.0,-.62],[0,0,0],[.9,.75,.45]));
  // фари й ліхтарі
  L.push(part(tor(.105,.018,6.2832,24),'#b4b29e',[s*.55,.60,-2.02]),part(sph(.1,18,10),'#c9cbb0',[s*.55,.60,-2.01],[0,0,0],[1,1,.35]),part(sph(.05,12,8),'#b5682c',[s*.55,.43,-1.99],[0,0,0],[1.3,.7,.4]),part(sph(.09,14,8),'#7a1f17',[s*.57,.62,1.99],[0,0,0],[.8,1.3,.4]),part(tor(.09,.012,6.2832,20),'#a9a793',[s*.57,.62,2.01],[0,0,0],[.8,1.3,1]))}
 L.push(part(box(.74,.17,.03),'#141a18',[0,.60,-2.015]));for(let i=0;i<5;i++)L.push(part(tube([[-.37,.535+i*.033,-2.035],[0,.535+i*.033,-2.045],[.37,.535+i*.033,-2.035]],.007,8,5),'#a9a793'));
 for(const e of[-1,1])L.push(part(tube([[-.83,.36,e*1.80],[-.78,.36,e*2.02],[-.5,.36,e*2.10],[0,.36,e*2.12],[.5,.36,e*2.10],[.78,.36,e*2.02],[.83,.36,e*1.80]],.048,40,9),(x,y,z)=>lin(noise(x*4,y*9+z*3)>.18?'#7d4a2a':'#a3a28f')));
 L.push(part(box(.46,.11,.015),'#c9c6b2',[0,.50,2.035]));
 for(const x of[-.28,.18])L.push(part(tube([[x,.945,-.80],[x+.16,1.02,-.745],[x+.36,1.06,-.71]],.008,8,5),'#1c1c1a'));
 for(const x of[-.5,.5])L.push(part(tube([[x*.9,top(-1.85)+.018,-1.85],[x*1.05,top(-1.3)+.02,-1.3],[x*1.1,top(-.86)+.02,-.86]],.006,12,5),dk),part(tube([[x*1.05,top(1.22)+.018,1.22],[x*1.05,top(1.9)+.016,1.9]],.006,8,5),dk));
 const c=add(merge(L),M2);c.position.set(CAR.x,ground(CAR.x,CAR.z)-.12,CAR.z);c.rotation.set(.12,.8,.14);for(const t of[-1,0,1])solid.push({x:CAR.x+Math.sin(.8)*t*1.1,z:CAR.z+Math.cos(.8)*t*1.1,r:.95,y0:-20,y1:c.position.y+1.5})})();
// шини та корч
(function(){const L=[];for(const[x,z]of[[cx(-5)-4,-5],[cx(-24)+7,-24],[cx(-26)+7.6,-25],[cx(-47)-5,-47],[cx(-70)+3,-70]])L.push(part(tor(.36,.14),'#2a2b27',[x,ground(x,z)+.1,z],[1.35+rr(-.2,.2),rr(-.3,.3),0]));
 for(const[x,z,a]of[[cx(-22)-6,-22,.4],[cx(-44)+5,-44,1.9],[cx(-74)-4,-74,2.6],[cx(14)-6,14,1]]){const y=ground(x,z)+.25;L.push(part(rough(new T.CylinderGeometry(.17,.27,4.4,9,8),.1),(a,b)=>lin(noise(a*3,b*4)>.1?'#4e5a30':'#5e4a30'),[x,y+.2,z],[1.45,a,0,'YXZ']));for(let i=0;i<4;i++)L.push(part(cyl(.02,.07,1.2,6),'#574429',[x+Math.sin(a)*(i-1.5)*.9,y+.7,z+Math.cos(a)*(i-1.5)*.9],[rr(-.8,.8),0,rr(-.8,.8)]))}
 add(merge(L))})();

// ---------- місто і дерева ----------
const treeG=()=>{const L=[part(cyl(.14,.24,2.6,7),'#6b4d31',[0,1.2,0])];for(let i=0;i<6;i++){const a=i*1.05,r=i?1.05:0;L.push(part(rough(new T.IcosahedronGeometry(rr(1,1.45),i?1:2),.16),(x,y)=>lin('#4d7f2c').lerp(lin('#a9c454'),clamp((y-2)/3.6,0,1)),[Math.cos(a)*r,3.2+rr(-.4,1)+(i?0:.9),Math.sin(a)*r]))}return merge(L)};
const bank=(o,a,b)=>{const z=rr(-150,60),s=rnd()<.5?-1:1,x=cx(z)+s*(half(z)+rr(a,b));if(Math.abs(z-BRZ)<6||(Math.abs(z-PIER.z)<6&&s>0))return;o.position.set(x,ground(x,z)-.1,z);return true};
for(let i=0;i<2;i++)scatter(treeG(),M0,80,o=>{if(!bank(o,5,45))return;o.scale.setScalar(rr(.8,1.7));return tint(.75,1.1)},above);
scatter(rough(new T.IcosahedronGeometry(1,2),.25),mat({vertexColors:false,color:'#6f9a3a'}),110,o=>{if(!bank(o,2,9))return;o.scale.set(rr(.5,1.2),rr(.4,.9),rr(.5,1.2));return tint(.7,1.1)},above);
(function(){const L=[],house=(x,z,w,d,h,a,wall,roof)=>{const y=ground(x,z)-.3,c=Math.cos(a),s=Math.sin(a),p=(X,Y,Z)=>[x+X*c+Z*s,y+Y,z-X*s+Z*c];
  L.push(part(box(w,h,d),wall,p(0,h/2,0),[0,a,0]));const sh=new T.Shape([new T.Vector2(-w/2-.35,0),new T.Vector2(w/2+.35,0),new T.Vector2(0,w*.55)]),g=new T.ExtrudeGeometry(sh,{depth:d+.6,bevelEnabled:false});g.translate(0,0,-d/2-.3);g.deleteAttribute('uv');L.push(part(g,roof,p(0,h,0),[0,a,0]));
  const win=(X,Z,f)=>{const o=(u,v,q)=>f?p(X+q*f,1.55+v,Z+u):p(X+u,1.55+v,Z+q*Math.sign(Z)),b=(u,v,q)=>f?box(q,v,u):box(u,v,q);L.push(part(b(.86,1.02,.08),'#fbfaf4',o(0,0,.02),[0,a,0]),part(b(.70,.86,.08),'#345a66',o(0,0,.05),[0,a,0]),part(b(.05,.86,.08),'#fbfaf4',o(0,0,.08),[0,a,0]),part(b(.70,.05,.08),'#fbfaf4',o(0,.14,.08),[0,a,0]),part(b(1,.07,.2),'#fbfaf4',o(0,-.54,.07),[0,a,0]))};
  for(const q of[-1,1])for(const k of[-.3,0,.3]){if(q>0&&!k)L.push(part(box(.08,2.06,1.02),'#fbfaf4',p(w/2+.02,1.3,0),[0,a,0]),part(box(.08,1.95,.86),roof,p(w/2+.06,1.27,0),[0,a,0]),part(box(.7,.25,1.3),'#b9b2a2',p(w/2+.35,.3,0),[0,a,0]));else win(q*w/2,k*d,q)}
  for(const q of[-1,1])for(const k of[-.25,.25])win(k*w,q*d/2,0);L.push(part(box(.6,1.5,.6),'#a5553c',p(w*.2,h+w*.42,d*.2),[0,a,0]))};
 const W=['#f3ead2','#e9d6a8','#d9e4dc','#f0c9a4','#ffffff'],R=['#b5482f','#8f3d2b','#5b6f74','#a55a33'];
 for(let i=0;i<20;i++){const z=-100+i*8.2,s=i%2?1:-1;if(Math.abs(z-BRZ)<7||(s>0&&Math.abs(z-PIER.z)<5))continue;const x=cx(z)+s*(half(z)+rr(13,30));house(x,z,rr(5,6.4),rr(7,9.5),rr(2.75,3.1),rr(-.5,.5)+(s>0?.2:0),W[i%5],R[i%4])}
 const x=cx(-52)-half(-52)-20,z=-52,y=ground(x,z);L.push(part(box(8,7,8),'#fbf7ea',[x,y+3.5,z]));for(const[a,b,r,h]of[[0,0,2,9.4],[-2.9,-2.9,.9,8],[2.9,-2.9,.9,8],[-2.9,2.9,.9,8],[2.9,2.9,.9,8]])L.push(part(cyl(r,r,3,14),'#fbf7ea',[x+a,y+h-1.2,z+b]),part(sph(r*1.25,16,12),'#2f8f72',[x+a,y+h+r*.7,z+b],[0,0,0],[1,1.15,1]),part(new T.ConeGeometry(r*.35,r*1.4,10),'#ffd447',[x+a,y+h+r*2.4,z+b]));
 add(merge(L),M0,above);
 const H=[];for(let i=0;i<26;i++){const a=i/26*6.28,r=rr(170,230);H.push(part(rough(new T.IcosahedronGeometry(1,3),.12),i%2?'#6f9455':'#5f8a52',[Math.cos(a)*r,-8,-30+Math.sin(a)*r],[0,a,0],[rr(35,60),rr(18,34),rr(35,60)]))}add(merge(H),M0,above)})();

// риби живуть у fish.js; пропускаємо їхні колишні випадкові числа, щоб рослини й каміння лишилися на своїх місцях
for(let i=0;i<783;i++)rnd();

// ---------- промені, завись, бульбашки ----------
(function(){const n=22,g=new T.PlaneGeometry(1,1,1,1),I=new T.InstancedBufferGeometry();I.index=g.index;I.attributes.position=g.attributes.position;const s=new Float32Array(n*3);for(let i=0;i<s.length;i++)s[i]=rnd();I.setAttribute('s',new T.InstancedBufferAttribute(s,3));I.instanceCount=n;
 const m=/* аркуші променів не ріжуть предмети: яскравість бере з відстані до того, що за ними (альфа кадру), а не з перевірки глибини */new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.DstAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,uniforms:U,vertexShader:`attribute vec3 s;varying vec2 q;varying float a;uniform float uT,uOld;
 void main(){float uDeep_=1.-uOld;vec2 c=cameraPosition.xz;vec2 w=mod(s.xy*18.-c+9.,18.)-9.+c;float y=position.y-.5;vec3 b=vec3(w.x,0.,w.y);vec3 ax=normalize(vec3(-.35,-1.,.3));vec3 to=normalize(b-cameraPosition+vec3(.001));vec3 sd=normalize(cross(ax,to));
 float W=(.4+s.z*s.z*1.9)*(1.-uDeep_);vec3 p=vec3(b)+ax*(-y)*8.+sd*position.x*W*(1.+(-y)*1.2);q=vec2(position.x*2.,-y);float d=length(w-c);
 a=smoothstep(9.,5.,d)*smoothstep(.6,2.4,d)*(.55+.45*sin(uT*(.4+s.z*.5)+s.x*20.));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:COMMON+`varying vec2 q;varying float a;void main(){if(und()<.5)discard;float k=pow(max(0.,1.-abs(q.x)),1.8)*pow(1.-q.y,1.7)*smoothstep(0.,.22,q.y)*a*.62*uDim;gl_FragColor=vec4(mix(uHi,vec3(.9,1.,.75)*uLit,.45)*k*uShaft,0.);}`});
 const o=add(I,m,below);o.frustumCulled=false;o.renderOrder=3;
 const N=420,pg=new T.BufferGeometry(),pp=new Float32Array(N*3);for(let i=0;i<pp.length;i++)pp[i]=rnd();pg.setAttribute('position',new T.BufferAttribute(pp,3));
 const pm=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,uniforms:{...U,uPx:{value:1}},vertexShader:`uniform float uT,uPx;uniform vec3 uHp[2],uHv[2];varying float a,q;void main(){vec3 c=cameraPosition;float h=fract(position.x*57.3+position.y*31.7);q=h<.14?2.:h<.20?1.:0.;
 vec3 p=position*10.+vec3(sin(uT*.13+position.y*9.),(q>1.5?.05:-.05)*uT,uT*.07);p=mod(p-c+5.,10.)-5.+c;for(int i=0;i<2;i++){vec3 hq=p-uHp[i];float hg=exp(-dot(hq,hq)*7.);p+=(uHv[i]*.13+cross(uHv[i],hq)*.8)*hg;}vec4 v=viewMatrix*vec4(p,1.);float d=-v.z;a=smoothstep(5.,2.,d)*smoothstep(q>.5&&q<1.5?.5:.25,.9,d)*step(p.y,-.05);
 float tw=pow(.5+.5*sin(uT*(1.1+position.x*1.7)+position.z*40.),3.);if(q>1.5)a*=tw;gl_PointSize=uPx*(q>1.5?26.+position.z*26.:q>.5?46.+position.z*60.:4.+position.x*9.)/max(d,.3);gl_Position=projectionMatrix*v;}`,
 // пил, розмиті кола світла і чотирипроменеві іскорки
 fragmentShader:COMMON+`varying float a,q;void main(){if(und()<.5)discard;vec2 p=gl_PointCoord*2.-1.;float r=length(p),k;vec3 c;if(q>1.5){k=max(0.,1.-r)*min(1.,.05/(abs(p.x*p.y)*7.+.035));k=min(1.,k*1.3);c=mix(mix(vec3(.95,1.,.55),vec3(.25,1.,.95),uGlow),vec3(1.),k*.6)*(.5+.5*uDim)*max(uLit,max(uGlow,.25*uTorch));}else if(q>.5){k=smoothstep(1.,.78,r)*(.10+.09*smoothstep(.55,.95,r));c=uHi*1.5*uDim;}else{k=smoothstep(1.,.2,r)*.42;c=mix(uHi*uDim*1.4,vec3(1.,.95,.75),min(.6,uTorch*.3));}gl_FragColor=vec4(c,k*a);
 #include <colorspace_fragment>
 }`});window.motes=pm;const pts=new T.Points(pg,pm);pts.frustumCulled=false;pts.renderOrder=4;below.add(pts)})();
const bub=new T.InstancedMesh(sph(1,10,8),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,uniforms:U,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float h=pow(max(0.,dot(normalize(n),normalize(vec3(-.4,.7,.6)))),18.);gl_FragColor=vec4(vec3(.85,1.,.95),f*f*.8+h+.14);}'}),140);
bub.frustumCulled=false;bub.renderOrder=5;scene.add(bub);const bubs=[...Array(140)].map(()=>({p:V(0,-99,0),r:0,h:0}));let bi=0;
// дрібні бульбашки з-під долоні під час гребка
function fizz(p,n,s=.05,u){for(let i=0;i<n;i++){const b=bubs[bi++%140];b.p.set(p.x+(Math.random()-.5)*s,p.y+(Math.random()-.5)*s,p.z+(Math.random()-.5)*s);b.r=.0032+Math.random()**2*.0095;b.h=Math.random()*9;b.u=u?u.clone().multiplyScalar(.75+Math.random()*.25):null}}
function bubble(p,n,spread=.08){for(let i=0;i<n;i++){const b=bubs[bi++%140];b.p.set(p.x+(Math.random()-.5)*spread,p.y+Math.random()*spread,p.z+(Math.random()-.5)*spread);b.u=null;b.r=.006+Math.random()**2*.028;b.h=Math.random()*9}}
let seepT=0;function seep(dt,me){seepT-=dt;if(seepT>0||me.y>0)return;seepT=.5+Math.random()*.9;const a=Math.random()*6.283,r=1.6+Math.random()*4,x=me.x+Math.cos(a)*r,z=me.z+Math.sin(a)*r,y=ground(x,z);if(y<-.8)bubble(_t.set(x,y+.05,z),2+Math.random()*4|0,.16)}
function updateBubbles(dt,t){bubs.forEach((b,i)=>{if(b.r&&b.p.y>-.02)b.r=0;b.p.y+=dt*(b.u?.16+b.r*22:.7+b.r*14);if(b.u){b.p.addScaledVector(b.u,dt);b.u.multiplyScalar(1-Math.min(1,dt*1.1))}const wb=b.u?.05:.16;b.p.x+=Math.sin(t*7+b.h)*dt*wb;b.p.z+=Math.cos(t*6+b.h)*dt*wb;_o.position.copy(b.p);_o.rotation.set(0,0,0);_o.scale.setScalar(b.r||1e-5);_o.updateMatrix();bub.setMatrixAt(i,_o.matrix)});bub.instanceMatrix.needsUpdate=true}
