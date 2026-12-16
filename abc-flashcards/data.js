/* ABC Facile — contenu des trois langues.
   Mot : syllabes séparées par "-", puis ":" et la clé de l'illustration (img/<clé>.webp).
   Lettre : L|nom affiché|nom dit|son dit|son affiché|mots... */
window.ABC_DATA={
fr:{flag:'🇫🇷',label:'Français',tts:'fr-FR',vowels:'AEIOUY',
sound:(l)=>l.L==='H'?`${l.say}. ${l.L} ne fait pas de bruit, chut !`:`${l.say}. ${l.L} fait ${l.snd}.`,
soundLabel:(l)=>l.L==='H'?'chut, muet':`fait « ${l.sndTxt} »`,
letters:`A|a|a|a|a|a-na-nas:pineapple|a-rai-gnée:spider|a-vion:airplane|a-beille:bee
B|bé|bé|beu|b|bal-lon:balloon|ba-nane:banana|bé-bé:baby|ba-teau:sailboat
C|cé|cé|keu|k|chat:cat|ca-nard:duck|cœur:heart|ca-mion:truck
D|dé|dé|deu|d|dau-phin:dolphin|dent:tooth|doigt:finger|di-no-saure:dinosaur
E|e|eu|eu|eu|é-lé-phant:elephant|é-toile:star|es-car-got:snail|eau:water
F|èf|èfe|feu|f|fleur:flower|fraise:strawberry|feu:fire|fu-sée:rocket
G|gé|gé|gueu|g|gâ-teau:cake|gi-rafe:giraffe|glace:icecream|go-rille:gorilla
H|ache|ache|||hi-bou:owl|hé-ris-son:hedgehog|hé-li-co-ptère:helicopter|hip-po-po-tame:hippo
I|i|i|i|i|î-le:island|i-guane:iguana|in-secte:ladybug|i-gloo:igloo
J|ji|ji|jeu|j|jus:juice|jou-et:teddy|jupe:skirt
K|ka|ka|keu|k|ki-wi:kiwi|ko-a-la:koala|kan-gou-rou:kangaroo|ka-ra-té:karate
L|èl|èle|leu|l|li-on:lion|lune:moon|lait:milk|la-pin:rabbit
M|èm|ème|meu|m|mai-son:house|mou-ton:sheep|main:hand|mo-to:motorbike
N|èn|ène|neu|n|nez:nose|nu-age:cloud|nid:nest|neige:snowflake
O|o|o|o|o|oi-seau:bird|o-range:orange|œuf:egg|ours:bear
P|pé|pé|peu|p|pomme:apple|pois-son:fish|poule:hen|pa-pil-lon:butterfly
Q|ku|ku|keu|k|quatre:four|quille:bowling|quiche:quiche
R|èr|ère|reu|r|ro-bot:robot|re-nard:fox|rose:rose|rai-sin:grapes
S|ès|èsse|seu|s|so-leil:sun|ser-pent:snake|singe:monkey|sa-pin:firtree
T|té|té|teu|t|tor-tue:turtle|train:train|to-mate:tomato|tigre:tiger
U|u|u|u|u|u-ku-lé-lé:ukulele|un:one|u-sine:factory
V|vé|vé|veu|v|vache:cow|voi-ture:car|vé-lo:bicycle|vi-o-lon:violin
W|double vé|double vé|veu|v|wa-gon:wagon|wa-pi-ti:elk|ki-wi:kiwi
X|iks|iks|kse|ks|xy-lo-phone:xylophone|ta-xi:taxi|sa-xo-phone:saxophone|boxe:boxing
Y|i grec|i grec|i|i|yo-yo:yoyo|yeux:eyes|ya-ourt:yogurt|yack:yak
Z|zèd|zèd|zeu|z|zè-bre:zebra|zé-ro:zero|zoo:zoo`,
ui:{title:'ABC Facile',sub:'Les lettres en jouant',lang:'Choisis la langue',name:"Prénom de l'enfant",ph:'Awa',go:"C'est parti !",
hi:'Bonjour {n} !',rep:'Répéter',h0:'Touche la carte',h1:'Touche encore',hEnd:'Bravo !',
bravo:'Bravo {n} !',t:["Bonjour {n} ! Touche une lettre pour l'ouvrir.","Touche la carte : tu entends la lettre et son son.","Touche encore : la carte se retourne et montre un mot.","Chaque lettre finie te donne une étoile. On joue ?"],
skip:'Passer',next:'Suivant',play:'Jouer !',fT:'Bravo {n} !',fX:"Tu as découvert tout l'alphabet.",again:'Recommencer',board:'Les lettres',
pT:'Espace parent',pLang:'Changer langue ou prénom',pTuto:'Revoir le tutoriel',pReset:'Effacer les étoiles',pClose:'Fermer',hold:'Maintiens appuyé pour ouvrir',
install:"Installer l'appli",installIos:"Sur iPhone ou iPad : touche Partager, puis « Sur l'écran d'accueil »."}},

en:{flag:'🇬🇧',label:'English',tts:'en-US',vowels:'AEIOU',
sound:(l)=>`${l.say}. ${l.L} says ${l.snd}.`,
soundLabel:(l)=>`says “${l.sndTxt}”`,
letters:`A|ay|A|ah|a|ap-ple:apple|ant:ant|air-plane:airplane|al-li-ga-tor:alligator
B|bee|B|buh|b|ball:ball|ba-na-na:banana|bee:bee|ba-by:baby
C|see|C|kuh|k|cat:cat|car:car|cake:cake|cow:cow
D|dee|D|duh|d|dog:dog|duck:duck|drum:drum|door:door
E|ee|E|eh|e|egg:egg|el-e-phant:elephant|ear:ear
F|ef|F|fuh|f|fish:fish|frog:frog|flow-er:flower|fire:fire
G|jee|G|guh|g|goat:goat|grapes:grapes|gift:gift|gui-tar:guitar
H|aitch|H|huh|h|hat:hat|horse:horse|house:house|heart:heart
I|eye|I|ih|i|ig-loo:igloo|in-sect:ladybug|ice cream:icecream
J|jay|J|juh|j|juice:juice|jel-ly-fish:jellyfish|jeans:jeans
K|kay|K|kuh|k|kite:kite|key:key|ki-wi:kiwi|ko-a-la:koala
L|el|L|luh|l|li-on:lion|leaf:leaf|lem-on:lemon|lamp:lamp
M|em|M|muh|m|moon:moon|milk:milk|mouse:mouse|mon-key:monkey
N|en|N|nuh|n|nose:nose|nest:nest|nut:nut|noo-dles:noodles
O|oh|O|o|o|or-ange:orange|owl:owl|oc-to-pus:octopus|ox:ox
P|pee|P|puh|p|pig:pig|piz-za:pizza|pan-da:panda|pear:pear
Q|cue|Q|kwuh|kw|queen:queen|quilt:quilt|quail:quail
R|ar|R|ruh|r|rab-bit:rabbit|rain:rain|ro-bot:robot|rose:rose
S|ess|S|sss|s|sun:sun|star:star|sock:sock|snake:snake
T|tee|T|tuh|t|tree:tree|train:train|tur-tle:turtle|ti-ger:tiger
U|you|U|uh|u|um-brel-la:umbrella|u-ni-corn:unicorn|u-ku-le-le:ukulele
V|vee|V|vuh|v|van:van|vi-o-lin:violin|vol-ca-no:volcano|vase:vase
W|double-you|double you|wuh|w|whale:whale|wa-ter:water|watch:watch|worm:worm
X|ex|X|ks|ks|xy-lo-phone:xylophone|box:box|fox:fox
Y|why|Y|yuh|y|yo-yo:yoyo|yak:yak|yarn:yarn|yo-gurt:yogurt
Z|zee|zee|zzz|z|ze-bra:zebra|zoo:zoo|ze-ro:zero|zip-per:zipper`,
ui:{title:'ABC Facile',sub:'Letters through play',lang:'Choose the language',name:"Child's first name",ph:'Awa',go:"Let's go!",
hi:'Hello {n}!',rep:'Again',h0:'Tap the card',h1:'Tap again',hEnd:'Well done!',
bravo:'Well done {n}!',t:["Hello {n}! Tap a letter to open it.","Tap the card to hear the letter and its sound.","Tap again: the card flips and shows a word.","Each letter you finish gives you a star. Let's play!"],
skip:'Skip',next:'Next',play:'Play!',fT:'Well done {n}!',fX:'You discovered the whole alphabet.',again:'Play again',board:'Letters',
pT:'Grown-ups corner',pLang:'Change language or name',pTuto:'Show the tutorial',pReset:'Clear the stars',pClose:'Close',hold:'Press and hold to open',
install:'Install the app',installIos:'On iPhone or iPad: tap Share, then “Add to Home Screen”.'}},

es:{flag:'🇪🇸',label:'Español',tts:'es-ES',vowels:'AEIOU',
sound:(l)=>l.L==='H'?`${l.say}. La ${l.L} no suena, ¡shhh!`:`${l.say}. ${l.L} suena ${l.snd}.`,
soundLabel:(l)=>l.L==='H'?'muda, shhh':`suena «${l.sndTxt}»`,
letters:`A|a|a|a|a|a-vión:airplane|a-be-ja:bee|ár-bol:tree|a-gua:water
B|be|be|ba|ba|be-bé:baby|bar-co:sailboat|ba-lle-na:whale|bo-ca:mouth
C|ce|ce|ca|ca|ca-sa:house|ca-ma:bed|co-che:car|co-ne-jo:rabbit
D|de|de|da|da|de-do:finger|da-do:dice|del-fín:dolphin|dien-te:tooth
E|e|e|e|e|e-le-fan-te:elephant|es-tre-lla:star|e-ri-zo:hedgehog|es-co-ba:broom
F|efe|efe|fa|fa|flor:flower|fo-ca:seal|fre-sa:strawberry|fue-go:fire
G|ge|ge|ga|ga|ga-to:cat|ga-llo:rooster|glo-bo:balloon|ga-lle-ta:cookie
H|hache|hache|||he-la-do:icecream|hue-vo:egg|ho-ja:leaf|hor-mi-ga:ant
I|i|i|i|i|is-la:island|i-gua-na:iguana|i-mán:magnet|in-sec-to:ladybug
J|jota|jota|ja|ja|ji-ra-fa:giraffe|ju-go:juice|ju-gue-te:teddy|ja-bón:soap
K|ka|ka|ka|ka|ki-wi:kiwi|ko-a-la:koala|ká-ra-te:karate
L|ele|ele|la|la|lu-na:moon|le-ón:lion|le-che:milk|li-bro:book
M|eme|eme|ma|ma|ma-má:mom|ma-no:hand|man-za-na:apple|mo-no:monkey
N|ene|ene|na|na|nu-be:cloud|na-riz:nose|ni-do:nest|na-ran-ja:orange
Ñ|eñe|eñe|ña|ña|ñu:gnu|ni-ño:boy|pi-ña:pineapple|a-ra-ña:spider
O|o|o|o|o|o-so:bear|o-ve-ja:sheep|o-jo:eyes|o-la:wave
P|pe|pe|pa|pa|pa-to:duck|pe-rro:dog|pez:fish|pe-lo-ta:ball
Q|cu|cu|que|que|que-so:cheese|quet-zal:quetzal|mos-qui-to:mosquito
R|erre|erre|rra|rra|ra-tón:mouse|ra-na:frog|ro-sa:rose|re-loj:clock
S|ese|ese|sa|sa|sol:sun|si-lla:chair|ser-pien-te:snake|san-dí-a:watermelon
T|te|te|ta|ta|tor-tu-ga:turtle|tren:train|to-ma-te:tomato|ta-za:cup
U|u|u|u|u|u-va:grapes|u-no:one|u-ni-cor-nio:unicorn
V|uve|uve|va|va|va-ca:cow|va-so:glass|ven-ta-na:window|vio-lín:violin
W|uve doble|uve doble|ua|ua|wa-fle:waffle|sánd-wich:sandwich|ki-wi:kiwi
X|equis|equis|ks|ks|ta-xi:taxi|sa-xo-fón:saxophone|xi-ló-fo-no:xylophone
Y|ye|ye|ya|ya|yo-yo:yoyo|ya-te:yacht|yo-gur:yogurt
Z|zeta|zeta|za|za|za-pa-to:shoe|zo-rro:fox|za-na-ho-ria:carrot`,
ui:{title:'ABC Facile',sub:'Las letras jugando',lang:'Elige el idioma',name:'Nombre del niño o la niña',ph:'Awa',go:'¡Vamos!',
hi:'¡Hola {n}!',rep:'Repetir',h0:'Toca la tarjeta',h1:'Toca otra vez',hEnd:'¡Muy bien!',
bravo:'¡Muy bien {n}!',t:["¡Hola {n}! Toca una letra para abrirla.","Toca la tarjeta: escuchas la letra y su sonido.","Toca otra vez: la tarjeta gira y muestra una palabra.","Cada letra terminada te da una estrella. ¿Jugamos?"],
skip:'Saltar',next:'Siguiente',play:'¡Jugar!',fT:'¡Muy bien {n}!',fX:'Descubriste todo el abecedario.',again:'Otra vez',board:'Letras',
pT:'Espacio para padres',pLang:'Cambiar idioma o nombre',pTuto:'Ver el tutorial',pReset:'Borrar las estrellas',pClose:'Cerrar',hold:'Mantén pulsado para abrir',
install:'Instalar la app',installIos:'En iPhone o iPad: toca Compartir y luego «Añadir a pantalla de inicio».'}}
};
/* Emoji de secours, utilisés seulement si une illustration manque. */
window.ABC_EMOJI={cow:'🐄',car:'🚗',bicycle:'🚲',violin:'🎻',wagon:'🚃',elk:'🦌',xylophone:'🎶',taxi:'🚕',saxophone:'🎷',boxing:'🥊',yoyo:'🪀',eyes:'👀',yogurt:'🥣',yak:'🐃',zebra:'🦓',zero:'0️⃣',zoo:'🦁',ant:'🐜',alligator:'🐊',ball:'⚽',dog:'🐶',drum:'🥁',door:'🚪',ear:'👂',frog:'🐸',goat:'🐐',gift:'🎁',guitar:'🎸',hat:'🎩',horse:'🐴',jellyfish:'🪼',jeans:'👖',kite:'🪁',key:'🔑',leaf:'🍃',lemon:'🍋',lamp:'💡',mouse:'🐭',nut:'🥜',noodles:'🍜',octopus:'🐙',ox:'🐂',pig:'🐷',pizza:'🍕',panda:'🐼',pear:'🍐',queen:'👸',quilt:'🧵',quail:'🐦',rain:'🌧️',sock:'🧦',tree:'🌳',umbrella:'☂️',unicorn:'🦄',van:'🚐',volcano:'🌋',vase:'🏺',whale:'🐳',watch:'⌚',worm:'🪱',box:'📦',yarn:'🧶',zipper:'🤐',mouth:'👄',bed:'🛏️',dice:'🎲',broom:'🧹',seal:'🦭',rooster:'🐓',cookie:'🍪',magnet:'🧲',soap:'🧼',book:'📖',mom:'👩',gnu:'🐃',boy:'👦',wave:'🌊',cheese:'🧀',quetzal:'🦜',mosquito:'🦟',clock:'⏰',chair:'🪑',watermelon:'🍉',cup:'☕',glass:'🥛',window:'🪟',waffle:'🧇',sandwich:'🥪',yacht:'🛥️',shoe:'👟',carrot:'🥕'};
