// Великі мешканці: синій кит, рифова й китова акули, дельфін, манта, скат-хвостокол.
// Моделі одиничної довжини (манта й скат: половина розмаху = 1), ніс у +z. Дрібні деталі (паща, зябра, борозни, плями) малює шейдер.
// aB: x уздовж (0 ніс, 1 хвіст; у плавцях від переднього краю до заднього), y кут -1..1 або розмах плавця, z частина (0 тіло, 1 плавець, 2 око, 3 диск), w вид
const BST={whale:10,shark:11,whshark:12,dolph:13,manta:14,ray:15};
// рух: кити й дельфін хвилею вгору-вниз, акули вбік, манта змахує, скат жене хвилю краєм. sl = нахил для нормалі
const BEASTV=`vB=aB;{float fz=clamp(.32-position.z,0.,1.2),id=aB.w,T=uT+aP;vec3 q=position;
 if(id<10.5){transformed.y+=sin(T*1.05+q.z*3.2)*fz*fz*.105;if(aB.z>.5&&aB.z<1.5&&q.z>.05)transformed.y+=sin(T*1.05-1.)*abs(q.x)*.12;}
 else if(id<11.5)transformed.x+=sin(T*3.1+q.z*5.2)*(.007+fz*fz*.135);
 else if(id<12.5)transformed.x+=sin(T*1.35+q.z*4.6)*(.005+fz*fz*.115);
 else if(id<13.5)transformed.y+=sin(T*4.6+q.z*4.2)*(.006+fz*fz*.17);
 else if(id<14.5){float e=abs(q.x);transformed.y+=BW14;transformed.x*=1.-.10*e*abs(sin(T*1.5-e*1.1));if(q.z<-.5)transformed.y+=sin(T*1.1+q.z*2.)*(-.5-q.z)*.09;}
 else{float e=aB.z>2.5?abs(q.x):0.;transformed.y+=BW15;if(q.z<-.6)transformed.x+=sin(T*1.6+q.z*2.2)*(-.6-q.z)*.10;}}`
 .replace('BW14','sin(T*1.5-e*1.1)*e*e*.34').replace('BW15','(sin(T*3.4+q.z*4.4)*.115+sin(T*1.7)*.05)*e*e');
const BEASTN=`#include <beginnormal_vertex>
 {float id=aB.w,T=uT+aP,x=position.x,e=abs(x),sg=x<0.?-1.:1.;if(id>13.5&&id<14.5)objectNormal=normalize(objectNormal-vec3(sg*(sin(T*1.5-e*1.1)*e*.68-cos(T*1.5-e*1.1)*e*e*.374),0.,0.)*sign(objectNormal.y)*abs(objectNormal.y));
 else if(id>14.5&&aB.z>2.5)objectNormal=normalize(objectNormal-vec3(sg*(sin(T*3.4+position.z*4.4)*.23+sin(T*1.7)*.10)*e,0.,cos(T*3.4+position.z*4.4)*.5*e*e)*objectNormal.y);}`;
const BEASTF=`#include <color_fragment>
 float shn=.35,bH=0.;{vec3 c=diffuseColor.rgb,p=vO;float s=vB.x,a=vB.y,fT=vB.z,id=vB.w,ax=abs(p.x),n1=texture2D(uNoi,vec2(s*1.7,a*.45)+p.xy*.7).r,n2=texture2D(uNoi,p.zy*5.3+p.x*3.1).r,n3=texture2D(uNoi,p.zx*17.+p.y*11.).r;
 if(fT>1.5&&fT<2.5){ // око: зіниця, райдужка, повіка
  shn=2.;c=id<10.5||id>12.5&&id<13.5?(s>.45?vec3(.006):c):s>.93?vec3(.004):s>.55?mix(c,vec3(.004),smoothstep(.10,.07,abs(a))*step(id,11.5)+smoothstep(.80,.84,s)):vec3(.012);}
 else if(id<10.5){ // синій кит
  float m=smoothstep(.40,.66,n1*.55+n2*.45);c*=.80+.55*m;c*=.92+.16*n3;
  if(fT<.5){float ym=.0015+.010*sin(min(1.,s/.15)*2.6)-.034*smoothstep(.135,.188,s),d=p.y-ym;
   // борозни на горлі: від підборіддя до середини черева
   float pl=smoothstep(.0,-.007,d+.010*smoothstep(.13,.2,s))*smoothstep(.56,.40,s+.10*(a+1.))*smoothstep(-.02,-.14,a+.10*smoothstep(.16,.3,s)),w=a*32.,fw=1.-smoothstep(.22,.55,fwidth(w)),g=abs(fract(w)-.5)*2.;
   bH+=pl*fw*.0035*smoothstep(0.,.8,g);c*=1.-pl*fw*.50*(1.-smoothstep(.05,.5,g));
   if(s<.19){float l=ln_(d,.0009);c*=1.-.80*l;bH-=l*.03;c*=1.+.20*smoothstep(.0075,.003,abs(d+.006));}
   c*=1.-.75*smoothstep(.0030,.0018,abs(ax-.0042))*smoothstep(.011,.007,abs(s-.176))*step(0.,p.y); // дихала
  }else{if(p.z<-.3)c*=1.-.3*smoothstep(.75,1.,s);}}
 else if(id<11.5){ // рифова акула
  c*=.90+.12*n1+.10*n3;shn=.5;
  if(fT<.5){float k=.03+.05*sin(s*7.)-.06*smoothstep(.28,.42,s)*smoothstep(.62,.5,s)+.03*(n1-.5)-.9*smoothstep(.72,.84,s);vec3 up=c;c=mix(vec3(.80,.83,.82)*(.94+.1*n1),up,smoothstep(k-.17,k+.10,a));
   for(int i=0;i<5;i++){float f=float(i),q=p.y+.006,d=s-(.197+f*.0125+q*.16-q*q*5.);float h=.030-.0022*abs(f-1.5),l=ln_(d,.0012)*smoothstep(h,h-.007,abs(q));c*=1.-.80*l;bH+=.012*smoothstep(-.009,-.001,d)*smoothstep(.0015,-.0005,d)*smoothstep(h,h-.01,abs(q));}
   // паща: тонкий півмісяць знизу
   float d=s-(.064+.0+34.*p.x*p.x),u=smoothstep(-.008,-.016,p.y)*smoothstep(.0305,.0275,ax);c*=1.-.86*ln_(d,.0017)*u;c=mix(c,vec3(.50,.40,.39),.45*smoothstep(.0055,.002,abs(d-.0035))*u);bH-=.02*ln_(d,.003)*u;
   c*=1.-.8*smoothstep(.0042,.0026,length((vec2(ax,s)-vec2(.0185,.037))*vec2(.75,1.5)))*step(p.y,-.002);
   c*=1.-.45*ln_(a-.12+.1*s,.012)*smoothstep(.25,.3,s)*smoothstep(.8,.7,s)*.5;
  }else if(fT<1.5){float t=smoothstep(.66,.74,a+.10*(s-.5)),w=smoothstep(.40,.60,a)*(1.-t);c=mix(c,c*1.25+.06,w*.6);c=mix(c,vec3(.022,.026,.030),t);c*=1.-.35*smoothstep(.86,1.,s);c*=.94+.10*sin(s*70.)*(1.-smoothstep(.3,.8,fwidth(s*11.)));}}
 else if(id<12.5){ // китова акула: ряди цяток між світлими смугами, гребені вздовж боків
  c*=.82+.36*n1;c*=.93+.14*n3;float up=smoothstep(-.34,-.10,a);
  if(fT<.5){vec3 lt=vec3(.62,.72,.70);float hd=smoothstep(.25,.17,s),A=a*6.5;
   vec2 g=mix(vec2(s*27.,A),vec2(s*60.,a*15.),step(.5,hd));g.y+=.5*mod(floor(g.x),2.)*step(.5,hd);vec2 f=fract(g)-.5,h=vec2(hash_(floor(g)),hash_(floor(g)+7.3))-.5;f-=h*.26;float r=length(f*vec2(1.,hd>.5?1.:.62)),R=hd>.5?.20:.17+.06*h.x,fw=fwidth(g.x)+.03;
   float sp=smoothstep(R+fw,R-fw,r)*(.75+.5*h.y)*smoothstep(.004,.03,s);sp=max(sp,.30*ln_(fract(s*27.+(n2-.5)*.35)-.1,.06)*smoothstep(.24,.29,s)*smoothstep(.88,.8,s)*smoothstep(.3,.5,texture2D(uNoi,vec2(s*3.,a*2.)).r+.15));sp*=1.-smoothstep(.5,1.1,fwidth(g.x));
   c=mix(c,lt,sp*up*.85);
   float rg=0.;rg=max(rg,smoothstep(.055,.0,abs(a-.50)));rg=max(rg,smoothstep(.055,.0,abs(a-.24+.08*s)));rg=max(rg,smoothstep(.055,.0,abs(a-.0+.12*s)));bH+=rg*.10*smoothstep(.2,.32,s)*smoothstep(.95,.7,s);c*=1.+.12*rg*smoothstep(.2,.32,s);
   for(int i=0;i<5;i++){float f=float(i),q=p.y-.002,d=s-(.165+f*.0165+q*.10);float hh=.040-.003*f,l=ln_(d,.0014)*smoothstep(hh,hh-.01,abs(q));c*=1.-.78*l;bH+=.045*smoothstep(-.012,-.001,d)*smoothstep(.002,-.0005,d)*smoothstep(hh,hh-.01,abs(q));}
   // широка паща спереду: губи й темна щілина
   float d=p.y+.004-.5*ax*ax,u=smoothstep(.040,.030,s);c*=1.-.90*ln_(d,.0024)*u;c=mix(c,lt*.75,.35*smoothstep(.007,.0045,abs(d))*u);bH-=.07*ln_(d,.006)*u;
   c*=1.-.8*smoothstep(.0022,.0012,length(vec2((ax-.036)*.5,p.y-.0035)))*step(s,.03);
  }else if(fT<1.5){vec2 g=vec2(s*5.,a*8.),f=fract(g)-.5;f-=(vec2(hash_(floor(g)),hash_(floor(g)+3.))-.5)*.4;c=mix(c,vec3(.55,.66,.66),smoothstep(.24,.15,length(f))*.65*(1.-smoothstep(.4,.9,fwidth(g.y))));}}
 else if(id<13.5){ // дельфін
  c*=.90+.16*n1;shn=.8;if(fT<.5){float d=p.y-(-.004+.012*smoothstep(.06,.135,s)-.004*smoothstep(.02,.06,s));if(s<.15){float l=ln_(d,.0013)*smoothstep(.141,.134,s);c*=1.-.80*l;bH-=l*.0015;}
   c*=1.-.8*smoothstep(.007,.005,length(vec2(ax,(s-.155)*1.4)))*step(0.,p.y);}}
 else if(id<14.5){ // манта: темна спина зі світлими плечима, біле черево із зябрами
  shn=.45;float z=p.z;if(fT>2.5&&fT<3.5){if(a>0.){float sh=smoothstep(.030,-.030,abs(z-.17+.34*(ax-.32)-.05*(n1-.5))-.085+.10*smoothstep(.45,.75,ax)+.12*smoothstep(.20,.10,ax)+.03*(n2-.5))*smoothstep(.12,.22,ax)*smoothstep(.80,.60,ax);c*=.75+.5*n1;c=mix(c,vec3(.50,.55,.56)*(.85+.3*n2),sh*.68);c=mix(c,c*2.4,.35*smoothstep(.93,1.,ax));}
    else{c*=.92+.12*n1;c=mix(c,vec3(.10,.12,.14),smoothstep(.62,1.,ax+.35*smoothstep(.75,1.,s)+.2*(n1-.5))*.85);
     for(int i=0;i<5;i++){float f=float(i),q=ax-(.165-.012*f),d=z-(.235-.070*f)-q*.30+q*q*1.2;float l=ln_(d,.006)*smoothstep(.068,.052,abs(q));c*=1.-.82*l;c=mix(c,vec3(.33,.35,.37),.45*smoothstep(.0,-.026,d)*step(-.03,d)*(1.-l)*smoothstep(.068,.05,abs(q)));bH+=.02*l;}
     vec2 g=p.xz*13.,f=fract(g)-.5;float h=hash_(floor(g));f-=(vec2(h,hash_(floor(g)+5.))-.5)*.5;c=mix(c,vec3(.03),step(.72,h)*smoothstep(.17+.1*h,.10+.1*h,length(f))*smoothstep(.06,.0,abs(ax-.10)-.12)*smoothstep(.02,-.05,z));}
    // паща на передньому краї: видно темну порожнину за світлою губою
    float u=smoothstep(.150,.138,ax),d=p.y+.028;c=mix(c,vec3(.60,.64,.65),u*smoothstep(.030,.018,abs(d))*step(.40,z)*.35);c=mix(c,vec3(.012,.016,.020),u*smoothstep(.004,-.002,abs(d)-.019*sqrt(max(0.,1.-ax*ax/.0205)))*step(.42,z));
   }else c*=.8+.4*n1;}
 else{ // хвостокол: піщаний, сині цятки
  float z=p.z;shn=.4;if(fT>2.5&&fT<3.5){if(a>0.){c*=.72+.55*n1;c*=.90+.20*n3;vec2 g=p.xz*6.4;vec2 ig=floor(g);float sp=0.,rim=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 k=ig+vec2(float(i),float(j));vec2 o=vec2(hash_(k),hash_(k+9.1));float r=.05+.12*hash_(k+4.7),l=length(g-k-.2-.6*o);sp=max(sp,smoothstep(r+.03+fwidth(g.x),r-.02,l));rim=max(rim,smoothstep(r+.16,r+.03,l));}
     c*=1.-.35*rim;c=mix(c,vec3(.045,.15,.30),sp*.85);c=mix(c,vec3(.05,.25,.55),.25*smoothstep(.04,.0,s)*step(.35,ax));}
    else{c*=.92+.12*n1;c=mix(c,vec3(.42,.36,.26),smoothstep(.75,1.,ax+.25*smoothstep(.8,1.,s)));
     for(int i=0;i<5;i++){float f=float(i),q=ax-(.150-.010*f),d=z-(.30-.055*f)-q*.35;c*=1.-.75*ln_(d,.005)*smoothstep(.030,.022,abs(q));}
     float d=z-.475+1.2*p.x*p.x;c*=1.-.8*ln_(d,.008)*smoothstep(.085,.075,ax);c*=1.-.6*smoothstep(.016,.011,length(vec2(ax-.055,z-.53)));}
   }else{c*=.80+.4*n1;}}
 diffuseColor.rgb=c;bH*=id<10.5?15.:id<11.5?2.5:id<12.5?8.5:2.;}`;
const BEASTB=`#include <normal_fragment_maps>
 {vec3 vp_=-vViewPosition,sx=dFdx(vp_),sy=dFdy(vp_),r1=cross(sy,normal),r2=cross(normal,sx);float dt_=dot(sx,r1);vec3 gr_=sign(dt_)*(dFdx(bH)*r1+dFdy(bH)*r2);normal=normalize(abs(dt_)*normal-gr_);}`;
const BEASTH=`float ln_(float d,float w){float f=max(fwidth(d),w*.25);return(1.-smoothstep(w*.5-f*.5,w*.5+f,abs(d)))*min(1.,w*1.6/f);}\n`;
const BM=mat({side:T.DoubleSide,fish:2});
const GIANT=(()=>{
const PI=Math.PI,C=a=>new T.Color(a[0],a[1],a[2]),mixl=(a,b,t)=>a.clone().lerp(b,clamp(t,0,1));
// збирач вершин
const maker=id=>{const P=[],K=[],B=[],I=[];const v=(x,y,z,c,a,b,t)=>{P.push(x,y,z);K.push(c.r,c.g,c.b);B.push(a,b,t,id);return P.length/3-1};
 // сітка n x m з точок f(i,j); wrap замикає кільце
 const net=(n,m,f,wrap)=>{const o=P.length/3,w=wrap?m:m+1;for(let i=0;i<=n;i++)for(let j=0;j<w;j++)v(...f(i,j));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=o+i*w+j,b=o+i*w+(j+1)%w,c=a+w,d=b+w;I.push(a,b,c,b,d,c)}};
 return{P,I,v,net,geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('aB',new T.Float32BufferAttribute(B,4));g.setIndex(I);g.computeVertexNormals();return g}}};
// тіло: b = [s, верх, низ, півширина], ex округлість перерізу, r0 радіус заокруглення носа, sh(s,кут) правка форми, cy(s) осьова лінія
const body=(M,b,{c,r0=.02,R=72,S=40,ex=()=>1,sh,cy=()=>0,z0=.5})=>{const rnd_=s=>s<r0?Math.sqrt(Math.max(0,1-Math.pow(1-s/r0,2))):1,at=(s,a)=>{const y=Math.sin(a),x=Math.cos(a),e=ex(s),q=rnd_(s);let w=crv(b,s,3)*q,h=(y>0?crv(b,s,1):crv(b,s,2))*q,X=Math.sign(x)*Math.pow(Math.abs(x),e)*w,Y=Math.sign(y)*Math.pow(Math.abs(y),e)*h;if(sh)[X,Y]=sh(s,X,Y,w,h);return[X,Y+cy(s),z0-s]};
 M.net(R,S,(i,j)=>{const s=Math.pow(i/R,1.55)*b[b.length-1][0],a=j/S*2*PI,k=Math.asin(Math.sin(a))/(PI/2),p=at(s,a);return[...p,c(s,k),s,k,0]},true);return at};
// плавець із товщиною: le, te точки переднього й заднього краю від кореня до кінця; th товщина біля кореня
const fin=(M,le,te,{th,c,N=16,m=8,mir=0,swap=0})=>{for(const g of mir?[1,-1]:[1]){const L=new T.CatmullRomCurve3(le.map(p=>V(p[0]*g,p[1],p[2]))),E=new T.CatmullRomCurve3(te.map(p=>V(p[0]*g,p[1],p[2])));const n0=[];
  M.net(N,m*2,(i,j)=>{const u=i/N,a=L.getPoint(u),e=E.getPoint(u);if(!j){const d=Math.min(1,u+.05),f=Math.max(0,u-.05),sp=L.getPoint(d).add(E.getPoint(d)).sub(L.getPoint(f)).sub(E.getPoint(f)),ch=e.clone().sub(a);n0[i]=ch.cross(sp).normalize();if(n0[i].y<0||Math.abs(n0[i].y)<.05&&n0[i].x<0)n0[i].negate()}
   const side=j<=m?1:-1,k=(side>0?j:2*m-j)/m,q=k*k*(3-2*k)*.35+k*k*.65,t=th*Math.pow(1-u,.8)*(1+1.2*Math.pow(1-u,6))*2.6*(.2969*Math.sqrt(q)-.126*q-.3516*q*q+.2843*q*q*q-.1015*q*q*q*q)+.0004*(1-u)*Math.sin(k*PI),p=a.lerp(e,q).addScaledVector(n0[i],side*t);return[p.x,p.y,p.z,c(u,q,side),q,u,1]},false)}};
const eye=(M,x,y,z,r,c,f=.6,dir=[1,0,0])=>{for(const g of[1,-1]){const d=V(dir[0]*g,dir[1],dir[2]).normalize(),u=V(0,1,0).cross(d).normalize(),w=d.clone().cross(u);M.net(10,18,(i,j)=>{const a=i/10*PI*.55,b=j/18*2*PI,R=Math.sin(a)*r,h=Math.cos(a),p=V(x*g,y,z).addScaledVector(d,(h-.35)*r*f).addScaledVector(u,Math.cos(b)*R).addScaledVector(w,Math.sin(b)*R);return[p.x,p.y,p.z,c,h,Math.sin(a)*Math.cos(b),2]},true)}};
// хвіст-батіг уздовж -z
const whip=(M,z0,l,r,y,c,k=1.6)=>M.net(26,10,(i,j)=>{const t=i/26,a=j/10*2*PI,q=r*(Math.pow(1-t,k)*.9+.10*(1-t)+.012);return[Math.cos(a)*q,y+Math.sin(a)*q*.8,z0-t*l,c,t,Math.sin(a),4]},true);
// диск ската: le, te по |x|, верх і низ профілю
const disc=(M,{le,te,up,dn,cU,cD,N=60,m=16,bump,lift=()=>0})=>{const hgt=(x,z)=>{const a=Math.abs(x),l=crv_(le,a),e=crv_(te,a),q=clamp((l-z)/Math.max(1e-4,l-e),0,1);return[prof(q)*crv_(up,a)+(bump?bump(x,z):0)*Math.min(1,prof(q)*2.2)+lift(a),q]},prof=q=>Math.pow(Math.sin(PI*Math.pow(q,.62)),.72);
 M.net(N,m*2,(i,j)=>{const v=i/N*2-1,x=Math.sign(v)*(1-Math.pow(1-Math.abs(v),1.12)),a=Math.abs(x),l=crv_(le,a),e=crv_(te,a),s=j<=m?1:-1,k=(s>0?j:2*m-j)/m,q=(1-Math.cos(k*PI))/2,z=lerp(l,e,q),pr=prof(q),y=lift(a)+(s>0?pr*crv_(up,a)+(bump?bump(x,z):0)*Math.min(1,pr*2.2):-pr*crv_(dn,a));return[x,y,z,j==0||j==m?mixl(cU,cD,.5):s>0?cU:cD,q,j==0||j==m||j==2*m?0:s,3]},false);return hgt};
// плавна крива через точки, може бути від'ємною
const crv_=(L,s)=>{let i=0;while(i<L.length-2&&s>L[i+1][0])i++;const a=L[Math.max(0,i-1)],b=L[i],c=L[i+1],d=L[Math.min(L.length-1,i+2)],h=c[0]-b[0],t=clamp((s-b[0])/h,0,1),m0=i?(c[1]-a[1])/(c[0]-a[0])*h:c[1]-b[1],m1=i<L.length-2?(d[1]-b[1])/(d[0]-b[0])*h:c[1]-b[1],u=t*t,w=u*t;return(2*w-3*u+1)*b[1]+(w-2*u+t)*m0+(3*u-2*w)*c[1]+(w-u)*m1};
const MK={
 whale(){const M=maker(10),top=lin('#4f6a7c'),bl=lin('#93aab5'),c=(s,k)=>mixl(bl,top,(k+.55)/.7);
  body(M,[[0,.007,.010,.024],[.03,.013,.030,.040],[.08,.020,.050,.055],[.14,.030,.064,.066],[.20,.043,.071,.071],[.30,.054,.071,.073],[.45,.056,.060,.066],[.60,.046,.046,.050],[.74,.034,.034,.031],[.86,.022,.022,.016],[.95,.012,.012,.008],[.975,.007,.007,.005]],{c,r0:.022,R:90,S:56,ex:s=>s<.2?.82+.18*s/.2:1,
   sh:(s,X,Y,w,h)=>{if(s<.24&&Y>0){const g=Math.exp(-Math.pow(X/.011,2));Y+=g*.007*sstep(.02,.10,s)*(1-sstep(.19,.24,s))+g*.005*Math.exp(-Math.pow((s-.165)/.014,2))}if(s<.2)X*=1+.07*(Y<.004?1:0)*(1-sstep(.12,.2,s));if(s>.72&&Y>0&&Math.abs(X)<w*.4)Y+=.0;return[X,Y]}});
  fin(M,[[0,.020,-.455+.02],[.035,.012,-.462],[.085,.008,-.492],[.128,.006,-.533]],[[0,.004,-.482],[.022,.005,-.500],[.075,.006,-.516],[.128,.006,-.535]],{th:.014,c:u=>mixl(top,lin('#3d5464'),u),N:18,mir:1});
  fin(M,[[0,.024,-.225],[0,.044,-.247],[0,.054,-.264]],[[0,.020,-.285],[0,.040,-.274],[0,.054,-.267]],{th:.008,c:()=>lin('#46606f')});
  fin(M,[[.045,-.038,.255],[.085,-.058,.215],[.122,-.075,.165],[.140,-.083,.128]],[[.045,-.040,.205],[.075,-.060,.180],[.110,-.076,.143],[.140,-.083,.126]],{th:.013,c:(u,q,s)=>s>0?mixl(top,bl,.25):lin('#a9bac2'),mir:1});
  eye(M,.0715,-.0215,.306,.0036,lin('#5b7484'),.8);return M.geo()},
 shark(){const M=maker(11),top=lin('#6d7468'),c=(s,k)=>top;const B=[[0,.006,.006,.010],[.02,.014,.013,.023],[.05,.023,.022,.036],[.10,.036,.034,.050],[.20,.054,.050,.061],[.31,.066,.058,.065],[.42,.063,.056,.061],[.56,.047,.042,.046],[.70,.028,.025,.026],[.78,.017,.015,.015],[.83,.013,.012,.009],[.875,.005,.005,.004]];
  body(M,B,{c,r0:.022,R:76,S:44,cy:s=>.85*Math.pow(Math.max(0,s-.775),1.3),ex:s=>s<.2?.9+.1*s/.2:1});
  const g=()=>top,lt=lin('#c9d0cb');
  fin(M,[[0,.055,.195],[0,.085,.155],[0,.125,.112],[0,.150,.070]],[[0,.055,.080],[0,.082,.090],[0,.118,.083],[0,.150,.066]],{th:.013,c:g,N:20});
  fin(M,[[0,.055,.082],[0,.063,.072]],[[0,.052,.060],[0,.062,.050]],{th:.003,c:g,N:4});
  fin(M,[[0,.030,-.135],[0,.046,-.160],[0,.058,-.185]],[[0,.024,-.185],[0,.040,-.186],[0,.057,-.196]],{th:.006,c:g});
  fin(M,[[0,-.028,-.135],[0,-.046,-.165],[0,-.058,-.190]],[[0,-.022,-.180],[0,-.040,-.185],[0,-.057,-.200]],{th:.006,c:()=>lt});
  // хвіст: довга верхня лопать із вирізом, коротка нижня
  fin(M,[[0,.004,-.292],[0,.052,-.365],[0,.105,-.440],[0,.142,-.497]],[[0,-.008,-.352],[0,.034,-.386],[0,.092,-.440],[0,.118,-.490],[0,.141,-.505]],{th:.010,c:g,N:20});
  fin(M,[[0,.002,-.296],[0,-.036,-.340],[0,-.078,-.396]],[[0,.004,-.365],[0,-.024,-.368],[0,-.077,-.401]],{th:.009,c:g});
  fin(M,[[.045,-.028,.285],[.105,-.050,.235],[.165,-.070,.165],[.205,-.082,.095]],[[.045,-.032,.195],[.085,-.050,.175],[.140,-.068,.138],[.205,-.082,.091]],{th:.013,c:(u,q,s)=>s>0?top:lt,mir:1,N:20});
  fin(M,[[.020,-.036,-.030],[.048,-.050,-.065],[.064,-.058,-.092]],[[.014,-.034,-.085],[.036,-.047,-.092],[.063,-.058,-.098]],{th:.006,c:(u,q,s)=>s>0?top:lt,mir:1});
  eye(M,.0435,.006,.418,.0068,lin('#8d8f6a'),.6,[1,.05,.25]);return M.geo()},
 whshark(){const M=maker(12),top=lin('#3b5768'),bl=lin('#b9c4c2'),c=(s,k)=>mixl(bl,top,(k+.42)/.34);const B=[[0,.010,.011,.060],[.02,.022,.022,.072],[.05,.034,.034,.080],[.10,.047,.047,.086],[.20,.064,.058,.087],[.32,.072,.061,.081],[.46,.061,.051,.064],[.62,.042,.034,.041],[.74,.026,.021,.026],[.82,.017,.014,.015],[.86,.011,.010,.009],[.89,.005,.005,.004]];
  body(M,B,{c,r0:.026,R:90,S:56,ex:s=>lerp(.72,.95,sstep(.02,.35,s)),cy:s=>.85*Math.pow(Math.max(0,s-.79),1.3)});
  const g=()=>top,lt=lin('#9fb0b2');
  fin(M,[[0,.052,.060],[0,.090,.020],[0,.128,-.018],[0,.148,-.048]],[[0,.045,-.045],[0,.080,-.030],[0,.118,-.040],[0,.147,-.053]],{th:.014,c:g,N:18});
  fin(M,[[0,.028,-.190],[0,.044,-.212],[0,.055,-.230]],[[0,.022,-.235],[0,.038,-.232],[0,.054,-.238]],{th:.006,c:g});
  fin(M,[[0,-.024,-.195],[0,-.040,-.218],[0,-.050,-.235]],[[0,-.018,-.235],[0,-.034,-.235],[0,-.049,-.243]],{th:.006,c:()=>lt});
  fin(M,[[0,.004,-.305],[0,.070,-.375],[0,.135,-.450],[0,.185,-.520]],[[0,-.012,-.382],[0,.045,-.412],[0,.112,-.468],[0,.184,-.528]],{th:.012,c:g,N:20});
  fin(M,[[0,.002,-.310],[0,-.050,-.360],[0,-.105,-.435]],[[0,.006,-.395],[0,-.036,-.396],[0,-.104,-.441]],{th:.010,c:g});
  fin(M,[[.060,-.032,.262],[.122,-.055,.215],[.180,-.076,.145],[.218,-.088,.075]],[[.055,-.036,.165],[.100,-.055,.148],[.158,-.074,.112],[.218,-.088,.070]],{th:.016,c:(u,q,s)=>s>0?top:lt,mir:1,N:20});
  fin(M,[[.030,-.036,-.070],[.054,-.050,-.100],[.066,-.056,-.122]],[[.022,-.032,-.115],[.044,-.046,-.120],[.065,-.056,-.128]],{th:.006,c:(u,q,s)=>s>0?top:lt,mir:1});
  eye(M,.0800,-.006,.441,.0052,lin('#24333c'),.7,[1,0,.25]);return M.geo()},
 dolph(){const M=maker(13),top=lin('#46545f'),md=lin('#8795a0'),bl=lin('#dfe4e4'),c=(s,k)=>k>.05?mixl(md,top,(k-.05)/.45):mixl(md,bl,(-.05-k)/.45);
  body(M,[[0,.009,.010,.013],[.03,.012,.015,.018],[.07,.017,.020,.025],[.092,.024,.024,.033],[.115,.046,.032,.046],[.15,.066,.044,.060],[.22,.080,.066,.074],[.34,.092,.082,.082],[.46,.088,.080,.076],[.60,.066,.064,.055],[.74,.043,.042,.032],[.86,.024,.024,.015],[.95,.011,.011,.007],[.97,.006,.006,.004]],{c,r0:.016,R:80,S:40});
  const g=()=>top;
  fin(M,[[0,.080,.095],[0,.122,.048],[0,.156,.000],[0,.170,-.040]],[[0,.074,-.040],[0,.110,-.030],[0,.146,-.034],[0,.170,-.044]],{th:.011,c:g,N:18});
  fin(M,[[.050,-.050,.262],[.090,-.076,.215],[.124,-.098,.158],[.136,-.106,.120]],[[.046,-.054,.190],[.076,-.076,.172],[.112,-.097,.140],[.136,-.106,.116]],{th:.012,c:g,mir:1});
  fin(M,[[0,.012,-.425],[.040,.006,-.440],[.095,.004,-.480],[.132,.002,-.520]],[[0,.002,-.478],[.026,.003,-.492],[.080,.003,-.506],[.132,.002,-.524]],{th:.012,c:g,mir:1,N:18});
  eye(M,.0575,.002,.342,.0055,lin('#4c5963'),.7);return M.geo()},
 manta(){const M=maker(14),U_=lin('#1a232b'),D_=lin('#dfe5e4');
  const h=disc(M,{le:[[0,.500],[.10,.498],[.17,.470],[.24,.405],[.36,.345],[.52,.262],[.68,.145],[.82,.010],[.93,-.125],[1,-.250]],te:[[0,-.485],[.05,-.475],[.12,-.405],[.22,-.300],[.36,-.205],[.52,-.150],[.68,-.130],[.82,-.150],[.93,-.205],[1,-.262]],up:[[0,.125],[.10,.120],[.22,.090],[.36,.055],[.60,.026],[.85,.010],[1,.002]],dn:[[0,.085],[.10,.080],[.20,.055],[.36,.032],[.60,.017],[.85,.008],[1,.002]],cU:U_,cD:D_,N:72,m:20});
  // рогаті лопаті обабіч пащі
  fin(M,[[.150,.040,.435],[.172,.038,.545],[.172,.020,.630],[.150,-.012,.690]],[[.158,-.058,.430],[.172,-.056,.520],[.166,-.058,.605],[.148,-.030,.680]],{th:.022,c:()=>U_,mir:1,N:16});
  fin(M,[[0,.040,-.400],[0,.075,-.440],[0,.088,-.470]],[[0,.010,-.490],[0,.045,-.490],[0,.087,-.482]],{th:.010,c:()=>U_});
  whip(M,-.44,.78,.028,.006,U_,1.3);eye(M,.196,.020,.436,.014,lin('#1c242b'),.8,[1,.1,.35]);return M.geo()},
 ray(){const M=maker(15),U_=lin('#85714c'),D_=lin('#e9e4d6');
  // горбик голови й очей
  const bump=(x,z)=>.060*Math.exp(-(x*x/.030+Math.pow(z-.10,2)/.16))+.030*Math.exp(-(Math.pow(Math.abs(x)-.115,2)/.0028+Math.pow(z-.36,2)/.0060))-.022*Math.exp(-(Math.pow(Math.abs(x)-.135,2)/.0012+Math.pow(z-.255,2)/.0028));
  const h=disc(M,{le:[[0,.690],[.08,.676],[.25,.600],[.45,.470],[.65,.300],[.82,.120],[.94,-.010],[1,-.150]],te:[[0,-.700],[.08,-.690],[.25,-.665],[.45,-.600],[.65,-.500],[.82,-.385],[.94,-.320],[1,-.215]],up:[[0,.090],[.14,.080],[.30,.052],[.55,.028],[.80,.013],[1,.003]],dn:[[0,.040],[.25,.030],[.55,.016],[.80,.008],[1,.003]],cU:U_,cD:D_,N:84,m:30,bump});
  fin(M,[[.045,.000,-.600],[.120,-.004,-.700],[.150,-.008,-.780]],[[.020,.000,-.780],[.075,-.004,-.835],[.140,-.008,-.815]],{th:.016,c:(u,q,s)=>s>0?U_:D_,mir:1});
  whip(M,-.60,1.75,.052,.016,lin('#6f5a34'),1.5);
  fin(M,[[0,.030,-1.18],[0,.040,-1.27],[0,.042,-1.38]],[[0,.018,-1.20],[0,.030,-1.29],[0,.041,-1.385]],{th:.006,c:()=>lin('#d9ceb0'),N:6,m:4});
  const y=h(.128,.372)[0];eye(M,.128,y-.004,.372,.030,lin('#b99a4e'),.85,[1,.55,.35]);return M.geo()}};
const G={};const mesh=(k,len,root,ph=0)=>{const g0=G[k]||(G[k]=MK[k]()),g=g0.clone();g.setAttribute('aP',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(ph),1));const m=new T.Mesh(g,BM);m.scale.setScalar(len);m.frustumCulled=false;root.add(m);return m};
return{MK,mesh}})();
