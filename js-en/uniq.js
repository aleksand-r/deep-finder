// Колекції: речі, яких немає на дні, лише в замкнених скринях. У кожної водойми своя.
// S.cl {річ: день, коли стала на полицю}, S.cu {скриня: скільки скринь поспіль без унікальної}, S.cw {скриня: колекцію вже відсвятковано}.
// Перша така річ одразу йде в колекцію, не в S.home. Повтори лежать у S.home і найкраще продаються на торгах.
// Нова колекція: рядок у SET (ключ = вид скрині з CRATE.KIND), речі в ITEMS з полем col, моделі в items5.js, іконки в uniq/.
Object.assign(ITEMS,{
 musbox:{n:'Music box',p:420,col:'crate1',t:'The ballerina waited a hundred years for someone to turn the handle again.'},
 pony:{n:'Wooden horse',p:360,col:'crate1',t:'Galloped through a whole childhood without ever moving an inch.'},
 perfume:{n:'Perfume bottle',p:480,col:'crate1',t:'Smells of lilac, an old theater and a little pond mud.'},
 inkwell:{n:'Silver inkwell',p:540,col:'crate1',t:'The last letter was never finished.'},
 kobza:{n:'Master\'s kobza',p:1300,col:'crate2',t:'A Ukrainian lute with every string intact. Underwater it probably played for the fish.'},
 hmirror:{n:'Silver hand mirror',p:1150,col:'crate2',t:'It watched the village until the village went under.'},
 eggp:{n:'Porcelain Easter egg',p:1500,col:'crate2',t:'Stars, ears of wheat and not one crack. Somebody packed it with love.'},
 dukach:{n:'Silver dukach pendant',p:1700,col:'crate2',t:'Worn on holidays and passed from mother to daughter.'},
 capring:{n:'Captain\'s signet ring',p:3900,col:'crate3',t:'The captain went down with his ship but sent the ring off in a lifeboat.'},
 skinmap:{n:'Map on leather',p:3100,col:'crate3',t:'There\'s an X but no label. As usual.'},
 parrot:{n:'Porcelain parrot',p:2900,col:'crate3',t:'The only parrot in the fleet that could keep a secret.'},
 caravel:{n:'Silver caravel',p:3600,col:'crate3',t:'The only ship on this seabed that didn\'t sink.'},
 globe:{n:'Old globe',p:3300,col:'crate3',t:'Half the islands don\'t exist yet, but the dragons are all there.'},
 dolphin:{n:'Golden dolphin statuette',p:7400,col:'crate4',t:'It has been leaping for so long that it became a legend.'},
 jmask:{n:'Jade mask',p:6600,col:'crate4',t:'It looks at everyone the same way: down.'},
 armil:{n:'Armillary sphere',p:5600,col:'crate4',t:'Earth in the center, everything else revolves around it. Some people still think so.'},
 octo:{n:'Amber octopus',p:5200,col:'crate4',t:'Eight arms, all of them holding the lid shut from the inside.'},
 scept:{n:'Sea king\'s scepter',p:8200,col:'crate4',t:'The king is absent-minded: this is the third time he\'s lost it.'}
});
const UNIQ=(()=>{
const SET={crate1:{n:'Treasures of the Old Town',at:'on the river',o:'river'},crate2:{n:'Legacy of Verbove',at:'on the lake',o:'lake'},crate3:{n:'Sailors\' Treasure',at:'at sea',o:'sea'},crate4:{n:'Gifts of the Sea King',at:'in the ocean',o:'ocean'}},
 KS=Object.keys(SET),P=.12,EACH=.38,BID=1.5;// шанс між гарантіями; частка скринь з унікальною річчю в середньому; наскільки щедріші колекціонери на торгах
for(const k in ITEMS)if(ITEMS[k].col){ITEMS[k].oc=1;(SET[ITEMS[k].col].k=SET[ITEMS[k].col].k||[]).push(k)}
const all=KS.flatMap(s=>SET[s].k),have=(S,s)=>SET[s].k.filter(k=>S.cl[k]).length,ok=(S,s)=>have(S,s)==SET[s].k.length,count=S=>all.filter(k=>S.cl[k]).length,full=S=>KS.filter(s=>ok(S,s)),is=e=>!!ITEMS[e.k].col;
// чи буде в наступній скрині унікальна: у першій на новому місці й після двох поспіль без неї точно
const sure=(S,s)=>S.cu[s]==null||S.cu[s]>1;
// вміст скрині: {k, tier, u: унікальна}. Те саме зерно за тих самих обставин завжди дає те саме, тож перезапуск нічого не міняє
function peek(S,e){const s=e.k;if(!SET[s])return CRATE.peek(e);if(!sure(S,s)&&CRATE.rnd(e.z||(e.z=CRATE.seed()),7)>=P)return CRATE.peek(e);const z=e.z||(e.z=CRATE.seed()),M=SET[s].k.filter(k=>!S.cl[k]),L=M.length?M:SET[s].k;return{k:L[Math.min(L.length-1,CRATE.rnd(z,8)*L.length|0)],tier:5,u:1,fresh:M.length>0}}
const opened=(S,s,u)=>{if(SET[s])S.cu[s]=u?0:(S.cu[s]||0)+1};
// колекції, які щойно зібрано й ще не відсвятковано
const news=S=>full(S).filter(s=>!S.cw[s]);
function adopt(S){for(const f of['cl','cu','cw'])S[f]={...S[f]};for(const k in S.cl)if(!ITEMS[k]||!ITEMS[k].col)delete S.cl[k]}
return{SET,KS,EACH,BID,all,have,ok,count,full,is,sure,peek,opened,news,adopt}})();
