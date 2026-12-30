// Тексти «Deep Wave»: дописи міста, подяки, скарги, підписи й коментарі. Правила в gram.js, вигляд у gram-ui.js.
// Стать гравця невідома, тож люди звертаються без «знайшов» і «знайшла».
const GTX={
ME:'thediver',
// дописи людей і міста. l: яка водойма має бути відкрита, im: фото з gram/, k: річ замість фото, f: скільки вподобайок звичних
TOWN:[
 {id:'t1',l:'river',im:'pier',who:'Sonia',f:140,x:'Six in the morning, an empty pier, water like glass. Worth getting up for.',c:['That\'s our pier!','That\'s when I go to bed.','Take me along tomorrow.']},
 {id:'t2',l:'river',im:'bridge',who:'Liza on a bike',f:210,x:'Stopped on the bridge for a minute. The minute lasted forty.',c:['What a sunset!','Just hold on to that camera.','My favorite bridge.']},
 {id:'t3',l:'river',im:'boat',who:'Uncle Vitia',f:96,x:'My grandson downloaded this for me: that\'s how my old boat looks now. Settled in nicely.',c:['It\'s at peace down there.','The pike say thank you.','Check the hull, old man!']},
 {id:'t4',l:'river',im:'car',who:'Mr. Myron',f:320,x:'My old “swallow” in the pool past the bridge. Forty years on, and the wheels are still there.',c:['Will it start?','You can still tell the color!','What a story.']},
 {id:'t5',l:'river',k:'jug',who:'Lesia the potter',f:88,x:'A new batch of jugs. This time they\'re going to the fair by cart, not by boat.',c:['Wise!','How much?','Mine is still in my kitchen.']},
 {id:'t6',l:'river',k:'lure',who:'Stepan the fisherman',f:61,x:'Made a lure out of a spoon. My wife is looking for the spoon. Don\'t tell her.',c:['I can see this! Your wife.','Hang in there, Stepan.','What are they biting on?']},
 {id:'t7',l:'river',im:'bridge',who:'Town Council',f:75,x:'A reminder: please do not throw keys, phones or wedding rings off the bridge. Not even for luck.',c:['Ihor the taxi driver says hi.','What about coins?','Our diver would be so bored without it.']},
 {id:'t8',l:'river',k:'toy',who:'Ustym\'s mom',f:130,x:'Ustym has built a harbor in the bathtub. I only get in with a ticket.',c:['Strict captain!','Is there an anchor?','A sailor in the making.']},
 {id:'t9',l:'lake',im:'lake',who:'Tymur the lifeguard',f:180,x:'The lake is gentle today. Wear a life vest anyway.',c:['Thanks for keeping watch.','Still got your sunglasses?','The best job there is.']},
 {id:'t10',l:'lake',im:'village',who:'Verbove Community',f:410,x:'Garden Street, third post from the well. Some of us still remember whose fence it was.',c:['It was ours! Grandpa Petro.','Chills.','I showed it to Mom and we both cried.']},
 {id:'t11',l:'lake',im:'church',who:'Local History Museum',f:365,x:'The dome of the church in Verbove. The cross still points up, even with twelve meters of water above it.',c:['When is the next exhibition?','It\'s so quiet there.','You have to see this.']},
 {id:'t12',l:'lake',k:'samovar',who:'Granny Hanna',f:290,x:'Tea from Mom\'s samovar. If you\'re passing by, come in, there are plenty of bagels.',c:['Putting my shoes on!','Granny Hanna, you\'re the best.','Will there be jam?']},
 {id:'t13',l:'lake',k:'skate',who:'Ostap',f:72,x:'Four more months until the ice. I\'m counting.',c:['Stay strong, champ.','Me too!','Skate closer to shore this time.']},
 {id:'t14',l:'sea',im:'light',who:'Mrs. Zoya',f:520,x:'Lit the lighthouse. It doesn\'t shine to be seen, but so you can see the shore.',c:['Writing that down.','We saw you from the yacht!','What an evening...']},
 {id:'t15',l:'sea',im:'port',who:'Stepanych the crane operator',f:240,x:'Morning shift. From up here I can see who overslept.',c:['Stepanych, I\'m stuck in traffic!','The colors look like toy blocks.','Don\'t lose your watch.']},
 {id:'t16',l:'sea',im:'reef',who:'Milana the diver',f:610,x:'A reef at six meters. Not touching a thing, just looking.',c:['Is that really our sea?','I want to go!','That\'s right, corals are alive.']},
 {id:'t17',l:'sea',im:'turtle',who:'Nazar the biologist',f:880,x:'Ran into an old friend. She\'s about sixty and in no hurry.',c:['My kind of lifestyle.','What a distinguished lady!','What\'s her name?']},
 {id:'t18',l:'sea',im:'storm',who:'Orest the yachtsman',f:330,x:'Storm. Sitting on shore, drinking tea and respecting the sea.',c:['Good call.','Can you at least see the lighthouse?','Stay safe, everyone.']},
 {id:'t19',l:'sea',im:'moor',who:'Captain Levko',f:275,x:'A sunset, a pier and my pipe. I don\'t need anything else from this life.',c:['Maybe some fish soup.','Captain, you\'re a poet.','Whose pretty boat is that?']},
 {id:'t20',l:'sea',im:'split',who:'Yulian the painter',f:450,x:'Half the frame is air, half is water. Which half is more real?',c:['The bottom one.','Is that a painting?','Both!']},
 {id:'t21',l:'shoal',im:'shoal',who:'Rada the yacht captain',f:560,x:'A garden in the middle of the open sea. The shoal is where it should be, and so is the anchor.',c:['Like another planet.','Is it far?','That water color!']},
 {id:'t22',l:'shoal',im:'arch',who:'Depth Magazine',f:940,x:'Water spent thousands of years carving this stone arch. You\'ll need just one breath to see it.',c:['Cover shot!','I want to swim through it.','Where is this?']},
 {id:'t23',l:'shoal',im:'lagoon',who:'Kvitka the biologist',f:390,x:'The lagoon in the morning. You can hear the shrimp clicking.',c:['They really click?','Record it!','Silence and shrimp.']},
 {id:'t24',l:'ocean',im:'isle',who:'Keoni the lifeguard',f:720,x:'On the island we say: if the sunset is beautiful, the fish are already asleep. So we sit quietly too.',c:['Don\'t drown the ukulele!','I need a vacation...','Aloha!']},
 {id:'t25',l:'ocean',im:'manta',who:'Wave Dance School',f:810,x:'Our new teacher. No arms, but look at her dance!',c:['Five meters of grace.','Signing up for the class.','Now that\'s technique.']},
 {id:'t26',l:'ocean',im:'whale',who:'Lani the whale scientist',f:1500,x:'Mira is in a good mood today: she swam past twice and sighed.',c:['Hi, Mira!','I need a bigger screen.','Crying, it\'s so beautiful.']},
 {id:'t27',l:'ocean',k:'heart',who:'Elder Tane',f:640,x:'The heart is home. The fish have returned. The children can hear the reef breathing again.',c:['Thank you for your wisdom.','Beautifully said.','Silence.']}
],
// скільки людей читає автора; решта рахується з імені
FAME:{'Nazar the vlogger':46000,'Vysota Studio':9200,'Local History Museum':5200,'Depth Magazine':28000,'Prychal TV':51000,'Horizon Airlines':31000,'Lani the whale scientist':22000,'Emma the oceanographer':17000,'Iryna the archaeologist':12000,'Coach Inna':3100,'Milana the diver':7400,'Zakhar, age 8':3,'Tarasyk, age 6':2,'Olenka, age 5':4,'Granny Hanna':38,'Mrs. Halyna':11,'Grandpa Petro':9,'Mrs. Stefa':14},
// хто власник речі без прохання, і що він напише, коли побачить її на базарі. risk: шанс, що впізнають; sev: скільки довіри це коштує
OWNER:{
 phone:{who:['Iryna','Liia the student','Mrs. Tamara'],risk:.30,sev:3,x:'My phone is for sale at the market. My number was on the case! @thediver, was it so hard to just call?'},
 watch:{who:['Andriy','Andriy from the waterfront','Andriy Jr.'],risk:.48,sev:5,x:'There\'s a watch at the market engraved “To Andriy, from Dad.” I\'m Andriy. They say it came from @thediver. Why would you do that?'},
 camera:{who:['Denys the tourist','Olia the traveler','The Kravchuk family'],risk:.40,sev:4,x:'Our camera with our whole vacation on it is in a shop window, and they threw out the memory card. The seller showed me who it came from: @thediver.'},
 beads:{who:['Mariyka\'s granddaughter','Mariyka\'s great-granddaughter'],risk:.58,sev:6,x:'The necklace “For Mariyka\'s wedding. Verbove, 1958” is at an antique shop with a price tag on it. There was a note in the case! @thediver, how could you?'},
 recorder:{who:['Horizon Airlines'],risk:.66,sev:7,x:'The flight recorder we spent years looking for was bought by a collector. It said right on it where to return it. We are waiting for an explanation, @thediver.'}
},
DEAR:new Set('medal ring beads watch toy plate iron lamp spy millkey samovar tin locket logbook heart'.split(' ')),
// подяки: {N} назва речі з великої літери
THX:{
 any:['{N}, home again! Somebody dove down, found it and simply gave it back. @thediver, dinner\'s on me!','People, kindness is real. {N}: lost, found, returned. All thanks to @thediver.','I thought nothing ever came back from the bottom. Now look at the photo! Thank you, @thediver.','If something falls in the water, don\'t cry just yet. Message @thediver, it works.'],
 fix:['{N}: it was on the bottom, and now it shines like the day we bought it. @thediver, that\'s some kind of magic.','They didn\'t just return what I lost, they repaired it too. @thediver, nobody does that anymore!'],
 dear:['Some things are worth more than money. {N}, for example. @thediver, the whole family sends hugs.','It\'s quiet and very warm at home today. {N}, back where it belongs. Thank you, @thediver.'],
 brk:['A little battered, but ours. {N}, home again, and that\'s what matters. Thank you, @thediver.']},
THXC:['People, this is how it\'s done.','Faith in humanity restored.','Following!','I\'m crying, honestly.','Now that\'s real news, unlike what\'s on TV.','May everything lost be found!','Who is this wonderful person? I need an address.','Our town is the best.'],
CHAIN:['Can you help me too? Sending you a message!','Oh, I\'ve lost something too. Messaging you.','Reading this and thinking about what I lost. Check your messages!'],
// відповіді на подяку: k множник підписників, tr довіра
RTHX:[{n:'Warmly',x:['So happy for you! May it never get lost again.','Thank you for sharing. This is why I dive.','Hugs to the whole family. Take care of each other.'],k:1,h:'a safe bet, people like it'},
 {n:'With a joke',x:['The bottom says hi and asks you to stop giving it presents.','The fish resisted, but I insist on justice.','You bring dinner, I\'ll bring an appetite.'],k:0,h:'either a hit or crickets'},
 {n:'Modestly',x:['Oh, it\'s nothing. Anyone would have done it.','It found itself, I just swim nearby.','What matters is that it\'s home.'],k:.6,tr:1,h:'fewer followers, trust +1'}],
BADC:['What a disappointment.','And I recommended you to my friends...','Maybe there\'s an explanation?','Unfollowing.','Really, over money?','Let\'s wait and hear the other side.','I didn\'t expect that from you.','It literally had a name on it!'],
RBAD:[{id:'pay',n:'Apologize and pay it back',x:'I\'m so ashamed. I\'ve sent you the money, and I\'ll help you buy the item back.'},{id:'sorry',n:'Apologize',x:'I\'m sorry. It won\'t happen again.'},{id:'bold',n:'Admit nothing',x:'What falls in the water belongs to whoever gets it out.'}],
RBADC:{pay:['Now that\'s decent. Everyone makes mistakes.','Respect for not making excuses.'],sorry:['Well, at least it\'s honest.','We\'ll see how it goes from here.'],bold:['Wow, what a reply!','Some would say that\'s logical...','Getting the popcorn.']},
// підписи до знахідок: {n} назва з малої, {N} з великої
CAP:{raw:['Fresh from the bottom: {n}. Guess how old it is.','Mud, weeds and a story underneath. Clean it or leave it?','{N}. The bottom is generous today.'],cln:['Cleaning it and can\'t believe my eyes: {n}.','An hour with a brush, and here\'s your miracle.','{N}. There was beauty hiding under the mud.'],fix:['A second life: {n}. Remember what it looked like on the bottom?','Was sad, now pretty. Before and after.','{N}: repaired, you can breathe again.'],brk:['Not everything can be saved: {n}. I\'ll be more careful next time.','A moment of silence for my clumsy hands.','It was in one piece. Then my hands got to work.'],vid:['Watch with sound on.','Hold your breath and press play.','It\'s a whole different life down there.']},
CAPN:['Tell the story','Tease it','Keep it short'],
// коментарі до твоїх дописів
COM:{raw:['How old is it?','Clean it carefully, there could be a maker\'s mark!','It was that muddy?','My guess: a hundred years.'],cln:['Do my car next!','Look at it shine!','What a contrast.'],fix:['Like new! What do you clean it with?','That before and after is a miracle.','Hands of gold.','Teach me to restore like that!'],brk:['Don\'t be sad, it happens.','Can you glue it?','Too bad, it was lovely.'],art:['That belongs in a museum!','What\'s something like that worth?','The historian in me is screaming.'],vid:['Goosebumps.','Who was that swimming by?','The whole family is watching.','More!'],ret:['I\'m crying, honestly.','People, this is how it\'s done.','Faith in humanity restored.','May everything lost be found!'],mile:['Well deserved!','I\'ve been here since day one!','Onward and upward.','Congratulations!'],
 any:['Great job!','I watch every dive.','Can I come along?','Showing everyone at work.','Better than any TV show.','What\'s it like down there, scary?','Stories like this are why I come here.','Come to our place, half a garage is underwater.','Stay safe down there.','Can\'t wait for the next one!','My grandma says hello.','The kindest channel in town.']},
FAN:['Mykola from Podil','Aunt Raya','Olezhka','Ivanka','Vasyl the Cat','Mr. Bohdan','Yulia Diver','Serhiiko','Lesia','Hryts','Alina','Coach Pasha','Daryna','Stepan the fisherman','Tolia Next Door','Mariana','Grandpa Panas','Zoriana','Artem','Coffee on the Pier','Nanny Liuba','Oksana','Matvii','Charlie the Gull'],
// що зараз заходить найкраще: змінюється кожні три дні
TREND:[['raw','Fresh from the bottom','muddy items'],['fix','Before and after','cleaned and repaired items'],['art','Antiques','artifacts and valuable items'],['vid','Underwater video','any video']],
// повідомлення в приватних
DM:{yes:['I\'m on it! Stand by for news.','Already packing my gear.','I\'ll definitely look for it.'],ty:['Thank you! I\'ll be waiting.','Oh, really? Thank you!','You\'re our only hope.'],rem:['So how\'s the search going? Time is running short...','I don\'t want to nag, but I\'m really waiting. There\'s almost no time left.'],held:'I see it\'s been found! When can I pick it up?',late:['I guess you forgot... It\'s fine, I\'ll ask someone else.','The wait is over. Too bad, I was really counting on you.'],no:'Thanks for being honest. I\'ll ask someone else.',skip:'I see. Have a nice day!',bye:'Sorry, I can\'t this time.'}
};
