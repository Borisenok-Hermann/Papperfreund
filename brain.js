/* Maskottchen-Gehirn: alle Antworten sind eingebaut, kein Internet nötig. */
(function(){
'use strict';

/* ---------- Hilfen ---------- */
const decks=new Map();
function pick(arr){ // zieht ohne Wiederholung, bis alle einmal dran waren
  let d=decks.get(arr);
  if(!d||!d.length){d=arr.map((_,i)=>i).sort(()=>Math.random()-.5);decks.set(arr,d)}
  return arr[d.pop()];
}
const rnd=n=>Math.floor(Math.random()*n);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function norm(s){return ' '+s.toLowerCase().replace(/ß/g,'ß').replace(/[.,!?;:"„“”()\-–…]/g,' ').replace(/\s+/g,' ').trim()+' '}
function rx(alts){return new RegExp('(?:^|\\s)(?:'+alts+')(?=\\s|$)')}

/* ---------- Gedächtnis (nur auf diesem Gerät) ---------- */
let mem={kid:'',likes:{}};
try{mem={...mem,...JSON.parse(localStorage.getItem('mask-mem')||'{}')}}catch(e){}
function saveMem(){try{localStorage.setItem('mask-mem',JSON.stringify(mem))}catch(e){}}

/* ---------- Zahlen ---------- */
const NUMW={null:0,eins:1,ein:1,eine:1,einen:1,zwei:2,drei:3,vier:4,'fünf':5,sechs:6,sieben:7,acht:8,neun:9,zehn:10,elf:11,'zwölf':12,dreizehn:13,vierzehn:14,'fünfzehn':15,sechzehn:16,siebzehn:17,achtzehn:18,neunzehn:19,zwanzig:20,'dreißig':30,vierzig:40,'fünfzig':50,sechzig:60,siebzig:70,achtzig:80,neunzig:90,hundert:100,einhundert:100,tausend:1000};
const TENS={zwanzig:20,'dreißig':30,vierzig:40,'fünfzig':50,sechzig:60,siebzig:70,achtzig:80,neunzig:90};
function wordNum(w){
  if(/^\d+$/.test(w))return +w;
  if(w in NUMW)return NUMW[w];
  const m=w.match(/^(\w+?)und(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)$/);
  if(m&&NUMW[m[1]]!=null&&NUMW[m[1]]<10)return NUMW[m[1]]+TENS[m[2]];
  return null;
}
function nums(n){return n.trim().split(' ').map(wordNum).filter(x=>x!=null)}
const ZW=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn','zwanzig'];
function sayNum(x){if(x>=0&&x<=20)return ZW[x];return String(x)}

/* ---------- Witze ---------- */
const WITZE=[
'Was ist grün und klopft an die Tür? Ein Klopfsalat!',
'Was ist rot und schlecht für die Zähne? Ein Ziegelstein!',
'Warum können Geister so schlecht lügen? Weil man durch sie hindurchsieht!',
'Was macht ein Clown im Büro? Faxen!',
'Wie nennt man einen Bumerang, der nicht zurückkommt? Einen Stock!',
'Was liegt am Strand und spricht undeutlich? Eine Nuschel!',
'Was ist braun, klebrig und läuft durch die Wüste? Ein Karamel!',
'Treffen sich zwei Kerzen. Fragt die eine: Ist Wasser gefährlich? Sagt die andere: Davon kannst du ausgehen!',
'Was ist orange und wandert über die Berge? Eine Wanderine!',
'Welcher Bus fährt über das Meer? Ein Kolumbus!',
'Was ist ein Keks unter einem Baum? Ein schattiges Plätzchen!',
'Was ist grün und hüpft durch den Wald? Ein Rudel Gurken!',
'Was ist weiß und stört beim Mittagessen? Eine Lawine!',
'Was hat vier Beine und kann fliegen? Zwei Vögel!',
'Treffen sich zwei Schafe. Sagt das eine: Mäh. Sagt das andere: Mäh doch selber!',
'Warum hat der Elefant rote Augen? Damit er sich im Kirschbaum verstecken kann. Hast du schon mal einen Elefanten im Kirschbaum gesehen? Siehst du, es klappt!',
'Was ist das Lieblingsessen von Gespenstern? Buhletten!',
'Was macht eine Wolke, wenn es juckt? Sie fliegt zum Wolkenkratzer!',
'Was ist gelb, krumm und schwimmt? Eine Banane mit Schwimmflügeln!',
'Was sagt die Null zur Acht? Schicker Gürtel!',
'Warum legen Hühner Eier? Wenn sie sie werfen würden, gingen sie kaputt!',
'Was ist ein Cowboy ohne Pferd? Ein Sattelschlepper!',
'Welche Tiere springen höher als ein Haus? Alle! Häuser können nämlich gar nicht springen.',
'Was ist klein, grün und dreieckig? Ein kleines grünes Dreieck!',
'Was ist braun und sitzt hinter Gittern? Eine Knastanie!',
'Was ist unsichtbar und riecht nach Möhren? Ein Hasenpups! Hihi.',
'Warum essen Dinos keine Clowns? Weil die so komisch schmecken!',
'Warum ist das Mathebuch immer traurig? Weil es so viele Aufgaben hat!',
'Wie heißt ein Schneemann im Sommer? Pfütze!',
'Kommt ein Pferd in die Bäckerei. Fragt die Verkäuferin: Warum denn so ein langes Gesicht?',
'Wo wohnen Katzen? Im Miezhaus!',
'Was ist schwarz, weiß und rot? Ein Pinguin mit Sonnenbrand!',
'Wer sitzt im Dschungel und schummelt? Mogli!',
'Warum fliegen Vögel im Winter in den Süden? Weil es zu Fuß zu weit ist!',
'Was sagt ein Glühwürmchen, wenn es sich freut? Ich könnte strahlen!',
'Treffen sich zwei Magnete. Sagt der eine: Was soll ich heute bloß anziehen?',
'Was sagt der Kühlschrank zum Backofen? Bleib cool!',
'Was ist das Lieblingsfach von Schlangen? Zischkunde!',
'Was hat ein Elefant, das sonst kein Tier hat? Elefantenbabys!',
'Wie bekommt man vier Elefanten in ein Auto? Zwei vorne und zwei hinten!',
'Woran erkennt man, dass ein Elefant im Kühlschrank war? An den Fußspuren in der Butter!',
'Was sagt der Mond zur Sonne? So groß und darfst nachts noch nicht raus!',
'Was ist gelb und schießt? Eine Banone!',
'Fragt die Lehrerin: Nenne mir drei Tiere aus Afrika. Sagt Max: Zwei Löwen und eine Giraffe!',
'Was macht ein Pirat am Computer? Er drückt die Entertaste!',
'Was sitzt auf dem Baum und ruft Aha? Ein Uhu mit Schnupfen!',
'Warum gehen Bienen nie ohne Mütze raus? Wegen der Summsonne! Hihi, das hab ich mir ausgedacht.',
'Was ist grün und fährt Taxi? Eine Kiwi mit Führerschein!',
'Wie nennt man einen schlafenden Dinosaurier? Einen Dino-Schnarchus!',
'Was ist braun und schwimmt im Wasser? Ein U-Brot!',
'Warum hat die Ampel nie Zeit? Sie muss ständig umziehen!',
'Was sagt der Teppich zum Fußboden? Keine Angst, ich hab dich gedeckt!',
'Was ist rund, rot und rollt den Berg hinauf? Eine Tomate mit Rückwärtsgang!',
'Was fliegt durch die Luft und macht Mus Mus? Eine Biene, die rückwärts fliegt!',
'Welcher Vogel ist am lautesten? Der Krach-Specht!',
'Wie heißt der Bruder vom Lebkuchen? Lebkuchenmann! Und die Schwester? Lebkuchenfrau. Und der Hund? Lebkuchenwau!',
'Was macht ein Hai im Kaufhaus? Er sucht Flossen-Socken!',
'Warum nimmt der Schneemann eine Karotte mit ins Bett? Damit er was zum Kuscheln hat, das nicht schmilzt!',
'Was ist ein Kürbis, der Fußball spielt? Ein Kürbis-Kicker!',
'Wie nennt man ein Schaf ohne Beine? Eine Wolke!'
];

/* ---------- Rätsel ---------- */
const RAETSEL=[
{q:'Ich habe Zähne, aber ich beiße nie. Was bin ich?',a:['kamm','bürste','reißverschluss','säge'],r:'Ein Kamm!'},
{q:'Ich habe einen Hals, aber keinen Kopf. Was bin ich?',a:['flasche'],r:'Eine Flasche!'},
{q:'Je mehr ich trockne, desto nasser werde ich. Was bin ich?',a:['handtuch','tuch'],r:'Ein Handtuch!'},
{q:'Je mehr man wegnimmt, desto größer werde ich. Was bin ich?',a:['loch','grube'],r:'Ein Loch!'},
{q:'Ich habe Augen, aber ich kann nichts sehen. Was bin ich?',a:['kartoffel','würfel','nadel'],r:'Eine Kartoffel! Oder ein Würfel.'},
{q:'Ich habe ein Bett, aber ich schlafe nie. Was bin ich?',a:['fluss','bach','meer'],r:'Ein Fluss! Der hat ein Flussbett.'},
{q:'Ich bin weiß und kalt, habe eine Karottennase und stehe im Winter im Garten. Wer bin ich?',a:['schneemann','schneemänner'],r:'Ein Schneemann!'},
{q:'Ich habe vier Beine, kann aber nicht laufen. Was bin ich?',a:['tisch','stuhl','bett','hocker'],r:'Ein Tisch! Oder ein Stuhl.'},
{q:'Ich habe viele Blätter, bin aber kein Baum. Was bin ich?',a:['buch','heft','zeitung'],r:'Ein Buch!'},
{q:'Ich gehöre dir, aber andere benutzen mich viel öfter als du. Was bin ich?',a:['name'],r:'Dein Name!'},
{q:'Ich komme nachts ohne gerufen zu werden und verschwinde am Morgen. Was bin ich?',a:['stern','sterne','mond','dunkel'],r:'Die Sterne!'},
{q:'Ich habe einen Daumen und vier Finger, aber ich lebe nicht. Was bin ich?',a:['handschuh','handschuhe'],r:'Ein Handschuh!'},
{q:'Ich bin gelb und krumm, und Affen lieben mich. Was bin ich?',a:['banane','bananen'],r:'Eine Banane!'},
{q:'Ich bin orange, wachse unter der Erde, und Hasen knabbern mich gern. Was bin ich?',a:['karotte','möhre','möhren','karotten','mohrrübe'],r:'Eine Karotte!'},
{q:'Was kann man fangen, aber nicht werfen?',a:['schnupfen','erkältung','husten','grippe'],r:'Einen Schnupfen!'},
{q:'Ich bin rund und gelb, wärme dich am Tag und gehe abends schlafen. Was bin ich?',a:['sonne'],r:'Die Sonne!'},
{q:'Manchmal bin ich rund, manchmal eine Sichel, und ich leuchte nachts. Was bin ich?',a:['mond'],r:'Der Mond!'},
{q:'Ich habe ein Gesicht und zwei Zeiger, aber keine Arme. Was bin ich?',a:['uhr','wecker'],r:'Eine Uhr!'},
{q:'Ich falle vom Himmel, bin nass und mache Pfützen. Was bin ich?',a:['regen','regentropfen'],r:'Der Regen!'},
{q:'Ich trage mein Haus immer auf dem Rücken. Wer bin ich?',a:['schnecke','schildkröte'],r:'Eine Schnecke!'},
{q:'Ich habe ganz viele Stacheln und rolle mich zu einer Kugel. Wer bin ich?',a:['igel'],r:'Ein Igel!'},
{q:'Ich bin groß und grau, habe große Ohren und einen langen Rüssel. Wer bin ich?',a:['elefant','elefanten'],r:'Ein Elefant!'},
{q:'Ich habe vier Räder, ein Lenkrad und eine Hupe. Was bin ich?',a:['auto','autos','lkw','bus'],r:'Ein Auto! Tüt tüt!'},
{q:'Ich bin voller Löcher und kann trotzdem Wasser halten. Was bin ich?',a:['schwamm'],r:'Ein Schwamm!'},
{q:'Ich habe einen Kopf und einen Fuß, aber keinen Körper. Was bin ich?',a:['bett','nagel'],r:'Ein Bett! Es hat ein Kopfende und ein Fußende.'},
{q:'Ich lebe im Meer und habe acht Arme. Wer bin ich?',a:['krake','oktopus','tintenfisch'],r:'Ein Oktopus!'},
{q:'Ich bin bunt und erscheine am Himmel, wenn Sonne und Regen zusammenkommen. Was bin ich?',a:['regenbogen'],r:'Ein Regenbogen!'},
{q:'Ich bin kalt und viereckig und wohne im Gefrierfach. Was bin ich?',a:['eiswürfel','eis'],r:'Ein Eiswürfel!'},
{q:'Ich habe Federn, kann aber nicht fliegen, und ich schwimme im eisigen Meer. Wer bin ich?',a:['pinguin','pinguine','strauß'],r:'Ein Pinguin!'},
{q:'Ich habe einen sehr langen Hals und braune Flecken. Wer bin ich?',a:['giraffe','giraffen'],r:'Eine Giraffe!'},
{q:'Ich sehe aus wie ein Pferd mit schwarz-weißem Schlafanzug. Wer bin ich?',a:['zebra','zebras'],r:'Ein Zebra!'},
{q:'Ich bin rund, man kickt mich, und ich fliege ins Tor. Was bin ich?',a:['ball','fußball'],r:'Ein Ball!'},
{q:'Was trinkt eine Kuh?',a:['wasser'],r:'Wasser! Viele sagen Milch, aber Kühe trinken Wasser und geben Milch.'},
{q:'Je mehr es davon gibt, desto weniger siehst du. Was ist das?',a:['dunkelheit','dunkel','nebel','nacht'],r:'Die Dunkelheit!'},
{q:'Ich bin immer vor dir, aber du kannst mich nie sehen. Was bin ich?',a:['zukunft','morgen'],r:'Die Zukunft!'},
{q:'Ich habe Tasten, aber keine Schlösser. Was bin ich?',a:['klavier','tastatur','computer','keyboard'],r:'Ein Klavier!'},
{q:'Ich gehe auf, wenn es regnet. Was bin ich?',a:['schirm','regenschirm'],r:'Ein Regenschirm!'},
{q:'Ich wohne im Bienenstock, summe und mache Honig. Wer bin ich?',a:['biene','bienen'],r:'Eine Biene!'},
{q:'Ich bin rot mit schwarzen Punkten und bringe Glück. Wer bin ich?',a:['marienkäfer'],r:'Ein Marienkäfer!'},
{q:'Ich mache Mäh und habe ein weiches Wollkleid. Wer bin ich?',a:['schaf','schafe','lamm'],r:'Ein Schaf!'},
{q:'Ich bin hoch, grün und habe Wurzeln, Äste und Blätter. Was bin ich?',a:['baum','bäume'],r:'Ein Baum!'},
{q:'Ich bin weiß, falle im Winter vom Himmel, und jede von mir ist anders. Was bin ich?',a:['schneeflocke','schnee','schneeflocken'],r:'Eine Schneeflocke!'},
{q:'Ich sitze auf deiner Nase und helfe dir beim Sehen. Was bin ich?',a:['brille'],r:'Eine Brille!'},
{q:'Ich werde immer kürzer, je länger ich brenne. Was bin ich?',a:['kerze','kerzen'],r:'Eine Kerze!'},
{q:'Ich habe Räder und Pedale, aber keinen Motor. Was bin ich?',a:['fahrrad','rad','dreirad'],r:'Ein Fahrrad!'}
];

/* ---------- Quiz ---------- */
const QUIZ=[
{q:'Wie viele Beine hat eine Spinne?',a:['acht','8'],r:'Acht Beine!'},
{q:'Wie viele Beine hat ein Käfer?',a:['sechs','6'],r:'Sechs Beine! Alle Insekten haben sechs.'},
{q:'Welche Farbe bekommst du, wenn du Blau und Gelb mischst?',a:['grün'],r:'Grün!'},
{q:'Welche Farbe bekommst du aus Rot und Gelb?',a:['orange'],r:'Orange!'},
{q:'Welche Farbe bekommst du aus Rot und Blau?',a:['lila','violett','purpur'],r:'Lila!'},
{q:'Auf welchem Planeten wohnen wir?',a:['erde'],r:'Auf der Erde!'},
{q:'Wie viele Tage hat eine Woche?',a:['sieben','7'],r:'Sieben Tage!'},
{q:'Wie viele Monate hat ein Jahr?',a:['zwölf','12'],r:'Zwölf Monate!'},
{q:'Welches Tier ist das größte auf der ganzen Welt?',a:['blauwal','wal','wale'],r:'Der Blauwal!'},
{q:'Welches Tier ist an Land am schnellsten?',a:['gepard','geparden'],r:'Der Gepard!'},
{q:'Was frisst ein Panda am liebsten?',a:['bambus'],r:'Bambus!'},
{q:'Welcher kleine Vogel kann sogar rückwärts fliegen?',a:['kolibri'],r:'Der Kolibri!'},
{q:'Wie viele Finger hast du an einer Hand?',a:['fünf','5'],r:'Fünf Finger!'},
{q:'Was ist zwei plus zwei?',a:['vier','4'],r:'Vier!'},
{q:'Was ist fünf plus drei?',a:['acht','8'],r:'Acht!'},
{q:'Was ist zehn minus vier?',a:['sechs','6'],r:'Sechs!'},
{q:'Welche Farbe hat eine reife Banane?',a:['gelb'],r:'Gelb!'},
{q:'Wie heißt das Baby von der Kuh?',a:['kalb','kälbchen'],r:'Kalb!'},
{q:'Wie heißt das Baby vom Hund?',a:['welpe','welpen','hundebaby'],r:'Welpe!'},
{q:'Wie heißt das Baby vom Pferd?',a:['fohlen'],r:'Fohlen!'},
{q:'Wie heißt das Baby vom Schaf?',a:['lamm','lämmchen'],r:'Lamm!'},
{q:'Was wird aus einer Kaulquappe?',a:['frosch','frösche','kröte'],r:'Ein Frosch!'},
{q:'Was wird aus einer Raupe?',a:['schmetterling','falter'],r:'Ein Schmetterling!'},
{q:'Wo leben Pinguine?',a:['antarktis','südpol','eis','kälte','kalt','meer'],r:'Am Südpol, in der Antarktis!'},
{q:'Welcher Monat kommt nach Dezember?',a:['januar'],r:'Januar!'},
{q:'Welcher Tag kommt nach Montag?',a:['dienstag'],r:'Dienstag!'},
{q:'Wie viele Jahreszeiten gibt es?',a:['vier','4'],r:'Vier: Frühling, Sommer, Herbst und Winter!'},
{q:'Welche Jahreszeit ist am kältesten?',a:['winter'],r:'Der Winter!'},
{q:'Wie viele Räder hat ein Fahrrad?',a:['zwei','2'],r:'Zwei Räder!'},
{q:'Wie viele Räder hat ein Auto?',a:['vier','4'],r:'Vier Räder!'},
{q:'Welches Tier macht Muh?',a:['kuh','kühe','rind'],r:'Die Kuh!'},
{q:'Woraus macht man Butter?',a:['milch','sahne'],r:'Aus Milch, genauer gesagt aus Sahne!'},
{q:'Welches rote Obst hat seine Kerne außen?',a:['erdbeere','erdbeeren'],r:'Die Erdbeere!'},
{q:'Welches Tier hat einen Beutel für sein Baby?',a:['känguru','kängurus','koala'],r:'Das Känguru!'},
{q:'Welches Tier mit Stacheln hält Winterschlaf?',a:['igel'],r:'Der Igel!'},
{q:'Welche Farbe hat Gras?',a:['grün'],r:'Grün!'},
{q:'Was ist größer, die Sonne oder der Mond?',a:['sonne'],r:'Die Sonne! Sie ist riesig.'},
{q:'Welches Tier hat den längsten Hals?',a:['giraffe'],r:'Die Giraffe!'},
{q:'Wie viele Ecken hat ein Dreieck?',a:['drei','3'],r:'Drei Ecken!'},
{q:'Wie viele Ecken hat ein Quadrat?',a:['vier','4'],r:'Vier Ecken!'},
{q:'Womit atmen Fische?',a:['kiemen'],r:'Mit Kiemen!'},
{q:'Woraus ist Eis?',a:['wasser'],r:'Aus gefrorenem Wasser!'},
{q:'Wie viele Beine hat ein Vogel?',a:['zwei','2'],r:'Zwei Beine!'},
{q:'Welches Tier nennt man den König der Tiere?',a:['löwe','löwen'],r:'Den Löwen!'},
{q:'Wie heißt der rote Planet?',a:['mars'],r:'Mars!'},
{q:'Was schlüpft aus einem Hühnerei?',a:['küken','huhn','vogel'],r:'Ein Küken!'},
{q:'Welches Tier macht Kikeriki?',a:['hahn'],r:'Der Hahn!'},
{q:'Welche Farbe hat ein Feuerwehrauto?',a:['rot'],r:'Rot!'},
{q:'Was brauchen Pflanzen zum Wachsen?',a:['wasser','licht','sonne','erde'],r:'Wasser, Licht und Erde!'},
{q:'Was ist drei plus drei?',a:['sechs','6'],r:'Sechs!'},
{q:'In welcher Stadt wohnen die berühmten Stadtmusikanten?',a:['bremen'],r:'In Bremen!'},
{q:'Wie viele Punkte hat ein Würfel auf der Seite mit den meisten Punkten?',a:['sechs','6'],r:'Sechs!'}
];

/* ---------- Zungenbrecher ---------- */
const ZUNGEN=[
'Fischers Fritz fischt frische Fische, frische Fische fischt Fischers Fritz.',
'Blaukraut bleibt Blaukraut und Brautkleid bleibt Brautkleid.',
'Zwischen zwei Zwetschgenzweigen zwitschern zwei Schwalben.',
'Hinter Hermanns Hannes Haus hängen hundert Hemden raus.',
'Kleine Kinder können keine kleinen Kirschkerne knacken.',
'Schnecken erschrecken, wenn Schnecken an Schnecken schlecken.',
'Der dicke Dachdecker deckt dir dein Dach.',
'Acht alte Ameisen aßen am Abend Ananas.',
'Zehn zahme Ziegen zogen zehn Zentner Zucker zum Zoo.',
'Bürsten mit weißen Borsten bürsten besser als Bürsten mit schwarzen Borsten.',
'Wenn Fliegen hinter Fliegen fliegen, fliegen Fliegen Fliegen nach.',
'Max wachst Wachsmasken. Was wachst Max? Wachsmasken wachst Max.',
'Esel essen Nesseln nicht, Nesseln essen Esel nicht.',
'Der Cottbuser Postkutscher putzt den Cottbuser Postkutschkasten.',
'Sieben Schneeschipper schippen sieben Schippen Schnee.',
'Graue Gänse grasen gern im grünen Gras.',
'Brave Bären brummen brav beim Brombeerbrei.'
];

/* ---------- Gedichte und Lieder (selbst ausgedacht) ---------- */
const GEDICHTE=[
'Die Sonne lacht, der Vogel singt, der Frosch im Teich vor Freude springt.',
'Ein kleiner Bär, so rund und weich, der springt mit Schwung in den Ententeich.',
'Im Winter fällt der Schnee ganz sacht, wir bauen einen Schneemann über Nacht.',
'Ein Stern, ein Stern, der hat dich gern, er leuchtet hell aus weiter Fern.',
'Der Regen tropft aufs Dach ganz leis, die Schnecke kriecht im Kreis.',
'Der Igel trägt ein Stachelkleid, er schläft im Laub zur Winterzeit.',
'Mein Auto fährt brumm brumm brumm, einmal um den Block herum.',
'Die Katze schnurrt, der Hund, der bellt, wir sind die besten Freunde der Welt.',
'Am Himmel zieht ein Drache hoch, der Wind, der ruft: Flieg weiter doch!',
'Ein Apfel rot, ein Apfel rund, ein Apfel ist ganz schön gesund.',
'Die Maus im Haus, die schaut heraus, und kommt die Katz, dann flitzt sie raus.',
'Ich hab dich gern, so wie du bist, weil du ein toller Mensch hier bist.',
'Lalala, ich sing für dich, die Sonne scheint, das freut mich!',
'Hopp hopp hopp, ich hüpfe im Galopp, über Stock und über Stein, morgen wird es sonnig sein.',
'Dideldum, die Biene brummt, das Kätzchen schnurrt, das Bärchen summt.'
];

/* ---------- Komplimente ---------- */
const LOB=['Du bist richtig schlau!','Mit dir macht alles doppelt so viel Spaß!','Du hast ein tolles Lachen, das weiß ich einfach.','Du stellst die besten Fragen!','Du bist mutig und freundlich, das ist eine super Mischung.','Wenn du da bist, wackeln meine Ohren vor Freude.','Du bist ein echter Ideen-Erfinder!','Du bist großartig, genau so wie du bist.'];

/* ---------- Geschichten-Baukasten ---------- */
const HELDEN=[{t:'eine mutige Maus namens Pieps',p:'Pieps'},{t:'ein kleiner Drache namens Funki',p:'Funki'},{t:'ein freundlicher Roboter namens Bolt',p:'Bolt'},{t:'ein schüchterner Igel namens Stups',p:'Stups'},{t:'eine fröhliche Kuh namens Berta',p:'Berta'},{t:'ein neugieriger Pinguin namens Paul',p:'Paul'},{t:'ein winziger Stern namens Glitzer',p:'Glitzer'},{t:'eine kleine Hexe namens Lotti',p:'Lotti'},{t:'ein Dino namens Knorbert',p:'Knorbert'},{t:'eine Schildkröte namens Tempo',p:'Tempo'}];
const ORTE=['im Zauberwald','auf einer Insel aus Pudding','tief unten im Meer','auf dem Mond','in einer Stadt aus Bauklötzen','auf einem Bauernhof','in einem riesigen Garten','hoch oben in den Wolken','in einer gemütlichen Bäckerei','in Bremen, gleich neben den Stadtmusikanten'];
const PROBLEME=['hatte den Lieblingsball verloren','wollte unbedingt fliegen lernen','fand eine geheimnisvolle Schatzkarte','hörte nachts ein leises Weinen','sollte einen Kuchen für das große Fest backen','hatte einen Schluckauf, der nicht aufhören wollte','traf jemanden, der noch keine Freunde hatte','wollte auf den höchsten Berg klettern','fand ein Ei, aus dem es leise klopfte'];
const HELFER=['eine weise alte Eule','ein Regenbogen-Schmetterling','ein hilfsbereiter Bagger','eine kichernde Wolke','ein sprechender Apfel','ein Schwarm Glühwürmchen','ein dicker, lieber Bär'];
const MITTE=['Zusammen überlegten sie lange, und dann hatten sie eine richtig gute Idee.','Sie liefen über sieben Hügel und sangen dabei ganz laut.','Es war schwierig, aber sie gaben nicht auf.','Unterwegs mussten sie über eine wackelige Brücke, doch sie hielten sich gut fest.','Sie folgten einer Spur aus glitzernden Steinen.'];
const ENDE=['Am Ende feierten alle ein riesiges Fest mit Kuchen und Musik.','Und seitdem sind sie die allerbesten Freunde.','Abends schliefen alle glücklich und müde ein. Ende!','Und das war der schönste Tag überhaupt. Ende!','Und wenn du genau hinhörst, hörst du sie noch heute lachen.'];
function geschichte(ctx){
  const h=Math.random()<.3?{t:'ein Maskottchen namens '+ctx.name,p:ctx.name}:pick(HELDEN);
  const pr=pick(PROBLEME),sp=pr.indexOf(' ');
  return 'Es war einmal '+h.t+'. '+h.p+' wohnte '+pick(ORTE)+'. Eines Tages '+pr.slice(0,sp)+' '+h.p+pr.slice(sp)+'. Da kam '+pick(HELFER)+' vorbei und sagte: Ich helfe dir! '+pick(MITTE)+' '+pick(ENDE);
}

/* ---------- Märchen (in eigenen Worten) ---------- */
const MAERCHEN=[
'Die Bremer Stadtmusikanten: Ein Esel, ein Hund, eine Katze und ein Hahn waren zu alt für ihre Arbeit. Sie wollten in Bremen Musiker werden. Unterwegs fanden sie ein Haus mit Räubern, stellten sich aufeinander und machten so viel Krach, dass die Räuber wegrannten. Dann lebten die vier dort glücklich zusammen.',
'Rotkäppchen: Ein Mädchen mit roter Mütze bringt der Oma Kuchen. Im Wald trifft es den Wolf, der schneller zur Oma läuft. Aber ein Jäger kommt rechtzeitig, und alle sind am Ende in Sicherheit. Die Lehre: Auf dem Weg bleiben und nicht mit Fremden reden!',
'Hänsel und Gretel: Zwei Geschwister verlaufen sich im Wald und finden ein Haus aus Lebkuchen. Darin wohnt eine Hexe. Aber Gretel ist schlau, trickst die Hexe aus, und die beiden finden den Weg nach Hause.',
'Der Hase und der Igel: Der Hase lacht über die kurzen Beine vom Igel. Sie machen ein Wettrennen. Aber am Ende des Feldes wartet schon Frau Igel, die genauso aussieht, und ruft: Ich bin schon da! Der Hase rennt und rennt, und der schlaue Igel gewinnt.',
'Die Sterntaler: Ein armes Mädchen verschenkt alles, was es hat, an Menschen, die frieren und hungern. Da fallen die Sterne vom Himmel und werden zu glänzenden Goldtalern. Weil es so lieb war.',
'Der süße Brei: Ein Mädchen hat einen Zaubertopf. Sagt man Töpfchen koche, kocht er süßen Brei. Doch einmal weiß die Mutter das Stoppwort nicht, und der Brei fließt durch die ganze Stadt! Erst als das Mädchen Töpfchen steh ruft, hört er auf.'
];

/* ---------- Tiere ---------- */
const TIERE=[
['löwe|löwen|löwin','Roaaar!',['Löwen schlafen bis zu zwanzig Stunden am Tag.','Ein Löwengebrüll hört man noch kilometerweit.','Bei Löwen gehen meistens die Löwinnen auf die Jagd.']],
['elefant|elefanten','Törööö!',['Elefanten sind die größten Tiere an Land.','Mit dem Rüssel können Elefanten riechen, trinken, duschen und sogar Hallo sagen.','Elefanten haben ein super Gedächtnis.']],
['giraffe|giraffen','Giraffen sind fast stumm, sie summen nachts ganz leise.',['Giraffen haben eine blaue Zunge, die fast einen halben Meter lang ist.','Ein Giraffenbaby ist bei der Geburt schon fast zwei Meter groß.','Giraffen schlafen oft nur ein paar Minuten am Stück.']],
['hund|hunde|hündchen|welpe|welpen','Wau wau!',['Hunde riechen viele tausend Mal besser als wir.','Jede Hundenase ist einzigartig, wie ein Fingerabdruck.','Wenn Hunde mit dem Schwanz wedeln, freuen sie sich meistens.']],
['katze|katzen|kater|kätzchen','Miau!',['Katzen schlafen manchmal sechzehn Stunden am Tag.','Wenn eine Katze schnurrt, fühlt sie sich meistens wohl.','Katzen sehen im Dunkeln viel besser als wir.']],
['pferd|pferde|pony|ponys|fohlen','Wiehiehie!',['Pferde können im Stehen schlafen.','Ein Fohlen kann schon kurz nach der Geburt laufen.','Pferde können fast rundherum sehen, weil ihre Augen an der Seite sind.']],
['kuh|kühe|kalb','Muuuh!',['Kühe haben einen Magen mit vier Teilen.','Kühe haben beste Freundinnen auf der Weide.','Eine Kuh trinkt jeden Tag so viel Wasser wie eine volle Badewanne.']],
['schwein|schweine|ferkel','Grunz grunz!',['Schweine sind sehr schlau, schlauer als manche Hunde.','Schweine wälzen sich im Schlamm, damit sie keinen Sonnenbrand bekommen.']],
['schaf|schafe|lamm','Mäh!',['Schafwolle wächst immer weiter und muss geschoren werden.','Schafe können sich viele Gesichter merken.']],
['ziege|ziegen','Meck meck!',['Ziegen sind tolle Kletterer und steigen manchmal sogar auf Bäume.','Ziegen haben Pupillen, die wie Rechtecke aussehen.']],
['huhn|hühner|henne|küken','Gack gack!',['Hühner können über hundert Gesichter erkennen.','Ein Huhn legt fast jeden Tag ein Ei.','Küken piepen schon im Ei mit ihrer Mama.']],
['hahn','Kikeriki!',['Der Hahn kräht oft schon, bevor die Sonne aufgeht.']],
['ente|enten','Quak quak!',['Entenfedern sind wasserdicht, deshalb werden Enten nicht nass.','Entenküken laufen dem ersten Tier hinterher, das sie sehen.']],
['frosch|frösche|kröte','Quaak!',['Frösche trinken nicht mit dem Mund, sie nehmen Wasser durch die Haut auf.','Aus Kaulquappen werden Frösche.','Manche Frösche können zwanzig Mal so weit springen, wie sie lang sind.']],
['delfin|delfine|delphin','Klick klick, pfiiiep!',['Delfine schlafen mit einer halben Gehirnhälfte, die andere passt auf.','Delfine geben sich gegenseitig Namen mit Pfiffen.']],
['hai|haie|haifisch','Haie sind ganz leise.',['Haie gab es schon, bevor es Dinosaurier gab.','Haie verlieren dauernd Zähne, aber es wachsen immer neue nach.']],
['wal|wale|blauwal','Wale singen ganz tief: Uuuuuuh!',['Der Blauwal ist das größte Tier, das je gelebt hat.','Das Herz eines Blauwals ist so groß wie ein kleines Auto.','Wale singen sich unter Wasser Lieder vor.']],
['pinguin|pinguine','Pinguine trompeten laut: Äää äää!',['Pinguine können nicht fliegen, aber super schwimmen.','Kaiserpinguin-Papas wärmen das Ei auf ihren Füßen.','Pinguine rutschen gern auf dem Bauch über das Eis.']],
['eisbär|eisbären','Brumm!',['Unter dem weißen Fell haben Eisbären schwarze Haut.','Eisbären können sehr weit schwimmen.']],
['bär|bären|teddy','Brummm!',['Bären halten im Winter eine lange Winterruhe in ihrer Höhle.','Bären lieben Honig und Beeren.','Bärenbabys sind bei der Geburt winzig, nicht größer als ein Meerschweinchen.']],
['panda|pandas','Pandas meckern ein bisschen wie Ziegen!',['Pandas fressen fast den ganzen Tag Bambus.','Ein Pandababy ist bei der Geburt so klein wie ein Stück Butter.']],
['koala|koalas','Koalas brummen tief!',['Koalas schlafen bis zu zwanzig Stunden am Tag.','Koalas fressen fast nur Eukalyptusblätter.']],
['affe|affen|gorilla|schimpanse','Uh uh ah ah!',['Affen putzen sich gegenseitig das Fell, das ist wie kuscheln.','Manche Affen benutzen Stöcke als Werkzeug.']],
['tiger','Fauch!',['Kein Tiger hat die gleichen Streifen wie ein anderer.','Tiger schwimmen gern, anders als die meisten Katzen.']],
['zebra|zebras','Zebras bellen ein bisschen wie Hunde!',['Jedes Zebra hat ein eigenes Streifenmuster.','Zebras schlafen im Stehen.']],
['känguru|kängurus','Kängurus husten und klicken leise.',['Kängurus können nicht rückwärts laufen.','Ein Kängurubaby wohnt im Beutel der Mama und heißt Joey.']],
['krokodil|krokodile|alligator','Krokodile zischen und knurren!',['Krokodile gibt es schon seit der Zeit der Dinosaurier.','Krokodile können nicht kauen, sie schlucken ihr Essen.']],
['schildkröte|schildkröten','Schildkröten sind fast ganz leise.',['Manche Schildkröten werden über hundert Jahre alt.','Schildkröten haben keine Zähne, sondern einen harten Schnabel.']],
['schlange|schlangen','Zzzzisch!',['Schlangen riechen mit ihrer Zunge.','Schlangen ziehen ihre alte Haut aus, wenn sie wachsen.']],
['schmetterling|schmetterlinge|raupe|raupen','Schmetterlinge sind ganz leise.',['Schmetterlinge schmecken mit ihren Füßen.','Aus einer Raupe wird ein Schmetterling.']],
['biene|bienen|hummel','Summ summ summ!',['Bienen tanzen, um anderen Bienen zu zeigen, wo Blumen sind.','Für ein Glas Honig fliegen Bienen zu unglaublich vielen Blüten.']],
['ameise|ameisen','Ameisen sind zu leise zum Hören.',['Ameisen können viel mehr tragen, als sie selbst wiegen.','In einem Ameisenhaufen leben tausende Ameisen zusammen.']],
['marienkäfer','Marienkäfer sind ganz still.',['Marienkäfer fressen Blattläuse und helfen so den Pflanzen.','Die Punkte zeigen nicht, wie alt ein Marienkäfer ist.']],
['schnecke|schnecken','Schnecken machen kein Geräusch, nur Schleim!',['Schnecken tragen ihr Haus immer mit sich.','Schnecken haben tausende winzige Zähnchen.']],
['spinne|spinnen','Spinnen sind ganz leise.',['Spinnen haben acht Beine.','Spinnenfäden sind für ihre Dicke stärker als Stahl.']],
['eule|eulen|uhu','Schuhu!',['Eulen können ihren Kopf sehr weit drehen.','Eulen fliegen fast ganz lautlos.']],
['fuchs|füchse','Füchse bellen und kreischen!',['Füchse hören eine Maus sogar unter dem Schnee.','Füchse benutzen ihren buschigen Schwanz als Decke.']],
['igel','Igel schnaufen und schmatzen!',['Ein Igel hat ungefähr sechstausend Stacheln.','Igel halten einen langen Winterschlaf.']],
['hase|hasen','Hasen sind meistens still.',['Hasen können super schnell rennen und Haken schlagen.','Hasenbabys kommen mit Fell und offenen Augen zur Welt.']],
['kaninchen|häschen','Kaninchen klopfen mit den Pfoten!',['Kaninchen klopfen mit den Hinterbeinen, um andere zu warnen.','Die Zähne von Kaninchen hören nie auf zu wachsen.']],
['maus|mäuse','Piep piep!',['Mäuse singen, aber so hoch, dass wir es nicht hören.','Eine Maus passt durch ein Loch so dünn wie ein Bleistift.']],
['hamster|meerschweinchen','Quiek!',['Hamster stopfen Futter in ihre Backentaschen.','Hamster sind nachts besonders wach.']],
['eichhörnchen','Eichhörnchen keckern!',['Eichhörnchen vergraben Nüsse und vergessen manche, daraus wachsen neue Bäume.']],
['fledermaus|fledermäuse','Fledermäuse rufen so hoch, dass wir es nicht hören.',['Fledermäuse schlafen kopfüber.','Fledermäuse finden ihren Weg im Dunkeln mit Rufen und Echo.']],
['papagei|papageien|wellensittich','Hallo, hallo!',['Manche Papageien können Wörter nachsprechen.','Papageien können sehr alt werden.']],
['oktopus|krake|tintenfisch','Oktopusse sind still.',['Ein Oktopus hat acht Arme und drei Herzen.','Oktopusse können ihre Farbe wechseln.']],
['qualle|quallen','Quallen sind still.',['Quallen haben kein Gehirn und kein Herz.','Quallen bestehen fast nur aus Wasser.']],
['seepferdchen','Seepferdchen klicken leise.',['Bei Seepferdchen bekommen die Papas die Babys.']],
['wolf|wölfe','Auuuuuu!',['Wölfe leben in Familien, die man Rudel nennt.','Wölfe heulen, um mit ihrem Rudel zu reden.']],
['kamel|kamele|dromedar','Kamele brummen und blöken!',['In ihren Höckern speichern Kamele Fett, kein Wasser.','Kamele können lange ohne Trinken auskommen.']],
['nilpferd|nilpferde|flusspferd','Nilpferde grunzen laut!',['Nilpferde können nicht schwimmen, sie laufen unter Wasser über den Boden.']],
['nashorn|nashörner','Nashörner schnauben!',['Das Horn eines Nashorns ist aus dem gleichen Stoff wie unsere Fingernägel.']],
['flamingo|flamingos','Flamingos schnattern!',['Flamingos sind rosa, weil sie kleine rosa Krebse fressen.','Flamingos schlafen auf einem Bein.']],
['storch|störche','Klapper klapper!',['Störche klappern mit dem Schnabel, um sich zu unterhalten.']],
['dino|dinos|dinosaurier|t-rex|trex|tyrannosaurus','Roaaaar!',['Dinosaurier lebten vor sehr, sehr langer Zeit, lange bevor es Menschen gab.','Vögel sind die Nachfahren der Dinosaurier.','Der Tyrannosaurus hatte Zähne so groß wie Bananen.','Manche Dinosaurier hatten Federn.']],
['gepard|geparden','Geparden zwitschern wie Vögel!',['Der Gepard ist das schnellste Tier an Land, so schnell wie ein Auto auf der Landstraße.']],
['robbe|robben|seehund','Ööörk!',['Robbenbabys heißen Heuler, weil sie nach ihrer Mama rufen.']],
['esel','I-aah!',['Esel sind sehr vorsichtig und überlegen gut, bevor sie etwas tun.','Ein Esel ist einer der Bremer Stadtmusikanten!']],
['reh|rehe|hirsch','Rehe fiepen leise.',['Rehkitze haben weiße Punkte, damit man sie im Wald schlecht sieht.']],
['biber','Biber pfeifen leise.',['Biber bauen Dämme aus Ästen und haben orange Zähne.']],
['vogel|vögel|spatz|amsel|meise','Piep piep, tirili!',['Vögel haben hohle Knochen, damit sie leicht sind.','Vögel stammen von den Dinosauriern ab.']],
['fisch|fische|goldfisch','Blubb blubb!',['Fische atmen mit Kiemen unter Wasser.','Manche Fische in der Tiefsee können leuchten.']],
['regenwurm|würmer|wurm','Regenwürmer sind ganz still.',['Regenwürmer haben keine Augen, spüren aber Licht.','Regenwürmer machen die Erde gut für Pflanzen.']],
['einhorn|einhörner','Wiiiiehiehie, mit Glitzer!',['Einhörner gibt es nur in Geschichten, aber da sind sie wunderschön.','Das Nashorn ist ein bisschen wie ein echtes Einhorn!']],
['drache|drachen','Fauch, mit ganz viel Rauch!',['Drachen gibt es nur in Geschichten.','Es gibt aber echte Komodowarane, die man auch Drachen nennt!']]
].map(([m,s,f])=>({re:rx(m),name:m.split('|')[0],s,f}));

/* ---------- Wissen ---------- */
const WISSEN=[
['himmel','Das Sonnenlicht hat alle Farben in sich. Die Luft verteilt das blaue Licht am meisten, deshalb sieht der Himmel blau aus.'],
['regenbogen|regenbogens','Ein Regenbogen entsteht, wenn die Sonne in Regentropfen scheint. Die Tropfen teilen das Licht in Rot, Orange, Gelb, Grün, Blau und Lila.'],
['regen|regnet','Regen kommt aus den Wolken. Wolken sind aus winzigen Wassertröpfchen, und wenn sie zu schwer werden, fallen sie herunter.'],
['wolke|wolken','Wolken bestehen aus ganz vielen winzigen Wassertröpfchen, die in der Luft schweben. Manche sehen aus wie Tiere, hast du das schon gesehen?'],
['schnee|schneeflocke|schneeflocken|schneit','Schnee ist gefrorenes Wasser. Jede Schneeflocke hat sechs Zacken, und keine sieht genau gleich aus wie eine andere.'],
['gewitter|blitz|blitze|donner|donnert','Ein Blitz ist ein riesiger Funke. Der Donner ist das Geräusch, wenn die Luft vom Blitz ganz schnell heiß wird. Bei Gewitter bleibt man am besten drinnen.'],
['wind|sturm','Wind ist Luft, die sich bewegt. Warme Luft steigt nach oben, und kalte Luft strömt hinterher.'],
['sonne','Die Sonne ist ein riesiger Stern. Über eine Million Erden würden in sie hineinpassen. Aber nie direkt in die Sonne schauen, das tut den Augen weh!'],
['mond','Der Mond leuchtet nicht selbst, die Sonne strahlt ihn an. Auf dem Mond waren schon Astronauten und haben Fußspuren hinterlassen.'],
['stern|sterne','Sterne sind Sonnen, die ganz, ganz weit weg sind. Deshalb sehen sie so winzig aus.'],
['planet|planeten','Um unsere Sonne kreisen acht Planeten: Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus und Neptun.'],
['erde','Die Erde ist unser Zuhause. Sie dreht sich jeden Tag einmal um sich selbst, deshalb gibt es Tag und Nacht.'],
['mars','Der Mars ist der rote Planet. Er ist rot, weil sein Staub ein bisschen rostig ist.'],
['jupiter','Der Jupiter ist der größte Planet. Er hat einen riesigen Sturm, der schon seit hunderten Jahren wirbelt.'],
['saturn','Der Saturn hat wunderschöne Ringe aus Eis und Steinen.'],
['weltall|weltraum|all|universum','Das Weltall ist riesig und fast überall dunkel und kalt. Dort gibt es Sterne, Planeten und Milliarden Galaxien.'],
['astronaut|astronauten|astronautin','Astronauten fliegen mit Raketen ins Weltall. Dort schweben sie, weil sie fast nichts wiegen.'],
['rakete|raketen','Eine Rakete stößt ganz viel heißes Gas nach unten aus, und das schiebt sie nach oben. Drei, zwei, eins, Start!'],
['nacht|dunkel','Nachts ist es dunkel, weil unsere Seite der Erde von der Sonne weggedreht ist. Auf der anderen Seite der Erde ist dann gerade Tag!'],
['jahreszeit|jahreszeiten','Es gibt vier Jahreszeiten: Frühling, Sommer, Herbst und Winter.'],
['winter','Im Winter ist es kalt, manchmal schneit es, und viele Tiere halten Winterschlaf.'],
['sommer','Im Sommer ist es warm und hell bis spät abends. Perfekt für Eis und Schwimmen!'],
['frühling','Im Frühling wachsen die Blumen, die Vögel singen und die Tierbabys kommen.'],
['herbst|blätter','Im Herbst werden die Blätter bunt und fallen von den Bäumen, weil die Bäume sich auf den Winter vorbereiten.'],
['baum|bäume','Bäume machen Sauerstoff, den wir zum Atmen brauchen. An den Ringen im Stamm sieht man, wie alt ein Baum ist.'],
['blume|blumen','Blumen haben bunte Blüten, damit Bienen und Schmetterlinge sie finden.'],
['wasser','Wasser kann flüssig sein, fest als Eis oder unsichtbar als Dampf.'],
['meer|ozean|salzig','Das Meer ist salzig, weil Flüsse seit Millionen Jahren winzige Mengen Salz aus den Steinen hineinspülen.'],
['vulkan|vulkane','Ein Vulkan ist ein Berg, aus dem heiße, flüssige Steine kommen. Die nennt man Lava.'],
['schlafen|schlaf|träume|träumen|traum','Im Schlaf wächst dein Körper, und dein Kopf räumt alles auf, was du am Tag erlebt hast. Träume sind wie Kino im Kopf.'],
['zähne|zahn|zähneputzen|putzen','Zähne putzen ist wichtig, damit keine Löcher kommen. Zweimal am Tag, schön in kleinen Kreisen!'],
['wackelzahn|milchzahn|milchzähne','Wenn ein Milchzahn wackelt, wächst darunter schon ein neuer, großer Zahn. Das ist ein Zeichen, dass du groß wirst!'],
['gähnen|gähnt','Gähnen ist ansteckend! Wenn jemand gähnt, muss man oft auch gähnen. Probier mal!'],
['herz','Dein Herz ist ungefähr so groß wie deine Faust und pumpt den ganzen Tag Blut durch deinen Körper.'],
['knochen|skelett','Ein Erwachsener hat ungefähr zweihundert Knochen. Babys haben sogar noch mehr, die wachsen später zusammen.'],
['schluckauf','Schluckauf kommt, wenn dein Zwerchfell hüpft. Probier mal, langsam ein paar Schlucke Wasser zu trinken.'],
['pups|pupsen|furz|furzen','Pupsen ist ganz normal, das macht jeder! Das ist nur Luft aus dem Bauch. Hihi.'],
['popel|nasenpopel','Popel halten Staub aus deiner Nase fern. Aber lieber ein Taschentuch benutzen!'],
['gemüse|obst|gesund|vitamine','Obst und Gemüse geben dir Kraft und machen dich stark. Am besten ganz bunt essen!'],
['zug|züge|eisenbahn','Züge fahren auf Schienen. Die schnellsten Züge sind schneller als ein Rennauto!'],
['flugzeug|flugzeuge|fliegen','Flugzeuge fliegen, weil ihre Flügel so geformt sind, dass die Luft sie nach oben drückt.'],
['feuerwehr|feuerwehrauto|feuer','Die Feuerwehr löscht Feuer und rettet Menschen und Tiere. Feuer ist gefährlich, mit Streichhölzern spielt man nie!'],
['polizei|polizist|polizistin','Die Polizei hilft, wenn jemand in Not ist. In Deutschland ruft man sie mit der Nummer eins eins null.'],
['krankenwagen|notruf|notarzt','Den Notruf eins eins zwei wählt man nur bei einem echten Notfall, zum Beispiel bei Feuer oder wenn jemand schwer verletzt ist. Am besten zusammen mit einem Erwachsenen.'],
['bagger','Ein Bagger hat einen langen Arm mit einer Schaufel und kann riesige Löcher graben.'],
['traktor|trecker','Ein Traktor hilft dem Bauern auf dem Feld. Seine großen Räder kommen auch durch Matsch.'],
['schiff|schiffe|boot','Schiffe schwimmen, weil sie so geformt sind, dass sie viel Wasser zur Seite drücken.'],
['fahrrad|helm','Beim Fahrradfahren immer einen Helm tragen, der schützt deinen Kopf!'],
['bus|busse','Ein Bus kann ganz viele Menschen auf einmal mitnehmen.'],
['nikolaus','Am sechsten Dezember kommt der Nikolaus und füllt die geputzten Stiefel mit Süßigkeiten und Nüssen.'],
['advent|adventskalender|adventskranz','In der Adventszeit zündet man jeden Sonntag eine Kerze mehr am Adventskranz an, bis es vier sind. Und jeden Tag gibt es ein Türchen im Adventskalender!'],
['ostern|osterhase|ostereier','An Ostern versteckt der Osterhase bunte Eier, und alle gehen auf Suche!'],
['geburtstag','Geburtstage sind toll! Mit Kuchen, Kerzen und Geschenken. Wann hast du Geburtstag?'],
['halloween|fasching|karneval|verkleiden','Verkleiden macht so viel Spaß! Ich würde mich als Regenbogen verkleiden. Und du?'],
['silvester|feuerwerk|neujahr','An Silvester feiert man das neue Jahr mit Raketen und bunten Lichtern am Himmel. Ohren zuhalten, es knallt!'],
['schule','In der Schule lernt man lesen, schreiben und rechnen, und man trifft viele Freunde.'],
['kindergarten|kita','Im Kindergarten kann man spielen, basteln, singen und toben. Was spielst du dort am liebsten?'],
['lesen|buch|bücher','Bücher sind wie Türen in andere Welten. Lass dir doch heute Abend etwas vorlesen!'],
['malen|zeichnen|basteln','Malen ist toll! Mal mich doch mal, das würde mich freuen.'],
['zahlen|zahl|größte','Die größte Zahl gibt es gar nicht. Man kann immer noch eins dazuzählen!'],
['unendlich','Unendlich bedeutet, dass etwas niemals aufhört. Wie die Zahlen!'],
['internet|handy|tablet|computer','Im Internet verrät man nie seinen ganzen Namen, die Adresse oder Fotos an Fremde. Wenn dir etwas komisch vorkommt, sag es sofort einem Erwachsenen.'],
['roboter','Roboter sind Maschinen, die Menschen bauen und programmieren. Ich bin eher ein Kuscheltier aus Pixeln!'],
['geist|geister|gespenst|gespenster|monster','Gespenster und Monster gibt es nur in Geschichten. Und wenn doch, dann wären sie bestimmt so lieb wie ich!'],
['zauber|zaubern|magie|zauberer','Zaubern kann ich leider nicht. Aber ich kann dich zum Lachen bringen, das ist auch ein bisschen Zauberei!'],
['pirat|piraten','Piraten segelten früher übers Meer und suchten Schätze. Arrr! Ahoi, Kapitän!'],
['prinzessin|prinz|könig|königin|schloss','In einem Schloss wohnen in Märchen Könige und Prinzessinnen. Wärst du lieber König oder Königin?'],
['ritter|burg','Ritter trugen früher schwere Rüstungen aus Metall und wohnten in Burgen.'],
['fee|feen|elfe','Feen gibt es in Geschichten, sie haben glitzernde Flügel und erfüllen manchmal Wünsche.'],
['fußball|tor|fußballspieler','Beim Fußball schießt man den Ball ins Tor, ohne die Hände. Außer der Torwart, der darf!'],
['schwimmen|schwimmbad','Schwimmen ist super! Am Anfang helfen Schwimmflügel, und immer nur mit einem Erwachsenen ins Wasser.'],
['kuchen|backen|plätzchen|kekse','Backen macht Spaß! Mit Mehl, Zucker, Eiern und Butter. Und am besten ist das Teig-Naschen!'],
['pizza','Pizza mit ganz viel Käse! Welcher Belag ist dein liebster?'],
['eis|eiscreme','Eis ist lecker! Ich nehme Erdbeere mit Regenbogenstreuseln. Und du?'],
['schokolade','Schokolade wird aus den Bohnen vom Kakaobaum gemacht. Lecker, aber nicht zu viel!'],
['englisch|sprache|sprachen','Hallo heißt auf Englisch Hello, auf Französisch Bonjour, auf Spanisch Hola und auf Türkisch Merhaba.'],
['bremen|stadtmusikanten','In Bremen stehen die Stadtmusikanten als Statue: Esel, Hund, Katze und Hahn. Wer die Beine vom Esel anfasst, hat Glück, sagt man!'],
['wetter|temperatur','Das Wetter kann ich leider nicht sehen, ich wohne ja im Bildschirm! Schau mal aus dem Fenster: Scheint die Sonne, oder regnet es?'],
['regenschirm','Ein Regenschirm hält dich trocken. Aber in Pfützen springen ist auch schön!'],
['farbe|farben','Die Grundfarben sind Rot, Gelb und Blau. Daraus kann man fast alle anderen Farben mischen!'],
['musik|instrument|klavier|gitarre|trommel','Musik macht glücklich! Wenn du magst, tanzen wir zusammen. Sag einfach: Tanz!'],
['familie|mama|papa|oma|opa|bruder|schwester','Familie ist toll! Hab sie ganz doll lieb.'],
['freund|freunde|freundin|freundschaft','Freunde sind wie Sonnenschein. Mit ihnen kann man spielen, lachen und sich trösten.']
].map(([m,a])=>({re:rx(m),a}));

/* ---------- Gegenteile, Reime, Farben ---------- */
const GEGEN={groß:'klein',klein:'groß',heiß:'kalt',warm:'kalt',kalt:'warm',hell:'dunkel',dunkel:'hell',schnell:'langsam',langsam:'schnell',laut:'leise',leise:'laut',oben:'unten',unten:'oben',tag:'Nacht',nacht:'Tag',ja:'nein',nein:'ja',alt:'jung',jung:'alt',dick:'dünn',dünn:'dick',lang:'kurz',kurz:'lang',voll:'leer',leer:'voll',nass:'trocken',trocken:'nass',lachen:'weinen',weinen:'lachen',hoch:'tief',tief:'hoch',rein:'raus',raus:'rein',auf:'zu',zu:'auf',links:'rechts',rechts:'links',schwer:'leicht',leicht:'schwer',weich:'hart',hart:'weich',gut:'schlecht',schlecht:'gut',süß:'sauer',sauer:'süß',müde:'wach',wach:'müde',traurig:'fröhlich',fröhlich:'traurig',sommer:'Winter',winter:'Sommer',anfang:'Ende',ende:'Anfang',vorne:'hinten',hinten:'vorne',innen:'außen',außen:'innen',schön:'hässlich',reich:'arm',arm:'reich',viel:'wenig',wenig:'viel',stark:'schwach',schwach:'stark'};
const REIME={haus:['Maus','Laus','raus','Strauß'],maus:['Haus','Klaus','raus'],hund:['Mund','rund','bunt'],katze:['Tatze','Glatze','Matratze'],ball:['Knall','Stall','Fall'],baum:['Traum','Schaum','kaum'],sonne:['Wonne','Tonne','Nonne'],mond:['wohnt','lohnt','belohnt'],stern:['gern','fern','Kern'],hose:['Rose','Dose','Soße'],tisch:['Fisch','frisch','wisch'],fisch:['Tisch','frisch'],bär:['schwer','Meer','leer'],auto:['Lotto','Otto'],kuchen:['suchen','buchen','fluchen'],hase:['Nase','Vase','Blase'],nase:['Hase','Vase','Blase'],schnee:['Tee','See','Fee','Zeh'],tee:['Schnee','See','Fee'],hand:['Sand','Wand','Land'],sand:['Hand','Strand','Band'],bett:['nett','fett','Brett'],kind:['Wind','geschwind','Rind'],wind:['Kind','geschwind','blind'],frosch:['Tosch','losch'],licht:['Gedicht','nicht','Sicht'],buch:['Tuch','Besuch','Fluch'],eis:['heiß','weiß','Preis','Reis'],nacht:['lacht','Macht','gedacht'],tag:['mag','lag','Schlag'],mama:['Lama','Drama','Pyjama'],papa:['Paprika','Papagei'],igel:['Spiegel','Riegel','Siegel'],kuh:['Schuh','zu','Ruh','du'],schuh:['Kuh','du','zu'],herz:['Scherz','März','Schmerz'],bein:['klein','fein','Stein'],stein:['Bein','klein','mein'],ei:['zwei','drei','Brei'],zug:['klug','genug','Krug'],fee:['Schnee','Tee','See'],drache:['Sache','lache','Wache'],name:['Dame','Same'],kopf:['Topf','Zopf','Knopf'],topf:['Kopf','Zopf','Knopf'],rose:['Hose','Dose','Soße']};
const FARBMIX=[[['blau','gelb'],'Grün'],[['rot','gelb'],'Orange'],[['rot','blau'],'Lila'],[['rot','weiß'],'Rosa'],[['schwarz','weiß'],'Grau'],[['blau','weiß'],'Hellblau'],[['rot','grün'],'Braun'],[['gelb','weiß'],'Hellgelb'],[['grün','gelb'],'Hellgrün'],[['blau','grün'],'Türkis']];

/* ---------- Gefühle und Sicherheit ---------- */
const GEFUEHLE=[
['weh|aua|blutet|blut|verletzt|hingefallen|gebrochen|tut weh','Oh nein! Bitte geh sofort zu Mama, Papa oder einem anderen Erwachsenen und zeig, wo es weh tut. Die können dir richtig helfen. Ich drück dir die Daumen!'],
['angst|ängstlich|fürchte|gruselig|alptraum|albtraum','Das ist okay, jeder hat mal Angst. Hol dir eine Umarmung von einem Erwachsenen, den du lieb hast. Und tief atmen: Ein, und aus. Ich bin bei dir.'],
['traurig|weinen|weine|heule|einsam|allein','Oh, du bist traurig. Das tut mir leid. Magst du es einem Erwachsenen erzählen, den du lieb hast? Und hier kommt eine dicke Kuschel-Umarmung von mir!'],
['wütend|sauer|ärger|ärgerlich|blöd gelaufen','Wut ist ein starkes Gefühl. Probier mal: ganz fest mit den Füßen stampfen und dann dreimal tief atmen. Und erzähl einem Erwachsenen, was los war.'],
['gestritten|streit|geärgert|gehauen|gemobbt|ausgelacht','Das klingt nicht schön. Erzähl das bitte unbedingt einem Erwachsenen, dem du vertraust. Niemand darf dir wehtun oder dich ärgern.'],
['krank|fieber|bauchweh|kopfweh|bauchschmerzen|kopfschmerzen|husten|übel','Oh, gute Besserung! Sag bitte Mama oder Papa Bescheid, dass es dir nicht gut geht. Und viel ausruhen und Tee trinken.'],
['langweilig|langeweile','Langeweile? Nicht mit mir! Wir können ein Rätsel lösen, Zahlen raten, ein Quiz spielen oder ich erzähle dir eine Geschichte. Was möchtest du?'],
['glücklich|fröhlich|freue|super gut|toll|juhu','Juhu, das freut mich riesig! Komm, wir hüpfen vor Freude!'],
['müde|schläfrig','Dann ist es vielleicht Zeit zum Kuscheln und Ausruhen. Gähn! Jetzt bin ich auch müde.']
].map(([m,a])=>({re:rx(m.split('|').map(x=>x.replace(/ /g,'\\s')).join('|')),a}));
const PRIVAT=rx('adresse|wohne ich|telefonnummer|handynummer|passwort|pin|wo ich wohne|meine schule|nachname');
const FREMDE=rx('fremder|fremde|fremden|unbekannter');

/* ---------- Kleine Absicherung ---------- */
function persFlavor(ctx,text){
  const r=Math.random();
  if(r>.35)return text;
  const P=[['Hihi! ','Haha! ','Hehe, '],['Oh, ','Weißt du was? ','Mmh, '],['Spannend! ','Pass auf: ','Aha! '],['Wow! ','Juchhu! ','Hey! ']][ctx.pers]||[''];
  const pre=pick(P);
  return pre+(/,\s$/.test(pre)&&/^(Es|Das|Die|Der|Ich|Wir|Du|Im|In|Am|Mit|Bei|Wenn|Dann|Und|Sprich|Meine|Mein|Was|Wie|Wer|Wo|Warum|Welche|Welcher|Welches|Treffen|Kommt|Fragt)\b/.test(text)?text.charAt(0).toLowerCase()+text.slice(1):text);
}

/* ---------- Zustand ---------- */
let pending=null,lastKind=null;
function setPending(p){pending=p}

/* ---------- Spiele ---------- */
function newRiddle(){const r=pick(RAETSEL);pending={type:'raten',a:r.a,r:r.r,tries:0,kind:'raetsel'};lastKind='raetsel';return r.q}
function newQuiz(){const r=pick(QUIZ);pending={type:'raten',a:r.a,r:r.r,tries:0,kind:'quiz'};lastKind='quiz';return r.q}
let score={ok:0,all:0};
function joke(){lastKind='witz';if(Math.random()<.3)pending={type:'mehr',kind:'witz'};return pick(WITZE)+(pending&&pending.kind==='witz'?' Noch einen?':'')}

function checkGuess(n,ctx){
  const p=pending;
  if(rx('weiß nicht|weiss nicht|keine ahnung|sag es|sags|sag schon|auflösung|aufgeben|ich gebe auf|verrat|verrate|lösung').test(n)){
    pending={type:'mehr',kind:p.kind};score.all++;
    return {text:'Die Lösung ist: '+p.r+' Noch eins?'};
  }
  const ok=p.a.some(a=>rx(a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(n)||n.includes(' '+a));
  if(ok){score.ok++;score.all++;pending={type:'mehr',kind:p.kind};
    return {text:pick(['Richtig! ','Super, stimmt genau! ','Jaaa, richtig! ','Wow, du bist schlau! '])+p.r+' Noch eins?',action:'jump'}}
  p.tries++;
  if(p.tries>=3){pending={type:'mehr',kind:p.kind};score.all++;return {text:'Fast! Die Lösung ist: '+p.r+' Noch eins?'}}
  return {text:pick(['Hmm, leider nicht. Versuch es nochmal!','Nicht ganz. Noch ein Versuch?','Knapp daneben! Rate nochmal.'])};
}
function checkNumber(n){
  const p=pending;const g=nums(n);
  if(!g.length){if(rx('weiß nicht|aufgeben|ich gebe auf|sag es|lösung').test(n)){pending=null;return {text:'Es war die '+sayNum(p.n)+'! Nochmal spielen? Sag einfach: Zahlen raten.'}}
    return {text:'Sag mir eine Zahl zwischen eins und zwanzig!'}}
  const x=g[g.length-1];p.tries++;
  if(x===p.n){pending={type:'mehr',kind:'zahl'};return {text:'Jaaa! Es war die '+sayNum(x)+'! Du hast nur '+sayNum(p.tries)+' Versuche gebraucht. Nochmal?',action:'dance'}}
  return {text:cap(sayNum(x))+'? '+(x<p.n?pick(['Meine Zahl ist größer!','Höher!','Mehr, mehr!']):pick(['Meine Zahl ist kleiner!','Weniger!','Tiefer!']))};
}
function startNumber(){pending={type:'zahl',n:1+rnd(20),tries:0};lastKind='zahl';return 'Okay! Ich denke mir eine Zahl zwischen eins und zwanzig. Rate mal!'}

function doKind(k,ctx){
  switch(k){
    case 'witz':return {text:joke()};
    case 'raetsel':return {text:newRiddle()};
    case 'quiz':return {text:newQuiz()};
    case 'zahl':return {text:startNumber()};
    case 'geschichte':lastKind='geschichte';return {text:geschichte(ctx)};
    case 'maerchen':lastKind='maerchen';return {text:pick(MAERCHEN)};
    case 'zunge':lastKind='zunge';return {text:'Sprich mir nach, so schnell du kannst: '+pick(ZUNGEN)};
    case 'gedicht':lastKind='gedicht';return {text:pick(GEDICHTE),action:'dance'};
    case 'tier':{lastKind='tier';const t=pick(TIERE);return {text:pick(t.f)}}
    case 'wissen':{lastKind='wissen';return {text:pick(WISSEN).a}}
    case 'lob':lastKind='lob';return {text:pick(LOB)};
  }
  return null;
}

/* ---------- Zeit ---------- */
const TAGE=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
function daysUntil(m,d){const now=new Date();const t0=new Date(now.getFullYear(),now.getMonth(),now.getDate());let t=new Date(now.getFullYear(),m,d);if(t<t0)t=new Date(now.getFullYear()+1,m,d);return Math.round((t-t0)/864e5)}

/* ---------- Hauptfunktion ---------- */
function reply(q,ctx){
  const raw=q.trim();const n=norm(raw);const has=a=>rx(a).test(n);
  const res=reply2(raw,n,has,ctx);
  if(!res)return {text:fallback(raw,n,ctx)};
  return res;
}
function reply2(raw,n,has,ctx){
  const kid=mem.kid;

  /* 1. Sicherheit zuerst */
  const meta=has('gegenteil|reimt|reim|reime|hast du angst|buchstabier|buchstabiere');
  if(!meta)for(const g of GEFUEHLE.slice(0,5))if(g.re.test(n)&&!has('nicht traurig|keine angst'))return {text:g.a,safe:1};
  if(PRIVAT.test(n)&&has('mein|meine|meinen|ich|wo'))return {text:'Psst! Adresse, Telefonnummer und Passwörter sind ein Geheimnis. Die verrät man niemandem im Internet, auch mir nicht. Das hast du gut gemacht, dass du fragst!'};
  if(FREMDE.test(n))return {text:'Ganz wichtig: Geh nie mit Fremden mit, und steig nie in ein fremdes Auto. Sag immer erst einem Erwachsenen Bescheid, dem du vertraust.'};

  /* 2. Stopp / Spiel wechseln */
  if(has('stopp|stop|aufhören|hör auf|genug|ende')&&pending){pending=null;return {text:'Okay, wir hören auf. Was wollen wir jetzt machen?'}}

  const starters=[
    ['witz|witze|witzig|lustiges','witz'],['rätsel|rätsle','raetsel'],['quiz|quizfrage|frag mich','quiz'],
    ['zahlen raten|zahl raten|ratespiel|zahlenraten|denk dir eine zahl','zahl'],['märchen','maerchen'],['geschichte|geschichten|gutenachtgeschichte','geschichte'],
    ['zungenbrecher','zunge'],['gedicht|gedichte|reim mir|sing|singen|lied|lieder','gedicht'],['tierfakt|tierfakten|tierwissen','tier'],
    ['erzähl was|erzähl mir was|weißt du was|fakt|fakten|wissen','wissen'],['kompliment|lob mich','lob']
  ];
  const isAskAbout=has('was ist|was sind|wer ist|wie geht|wie heißt');
  for(const [m,k] of starters){
    if(!rx(m).test(n))continue;
    if(k==='wissen'&&(isAskAbout||TIERE.some(x=>x.re.test(n))||WISSEN.some(x=>x.re.test(n))))continue;
    pending=null;return doKind(k,ctx);
  }

  /* 3. Offene Spiele */
  if(pending){
    const p=pending;
    const isQ=/\?|^\s*(was|wie|warum|wieso|wer|wo|kannst|bist|hast|erzähl|sag)\s/i.test(raw);
    const wrongAndQ=p.type==='raten'&&isQ&&!p.a.some(a=>rx(a).test(n))&&!rx('weiß nicht|keine ahnung|lösung').test(n);
    if(wrongAndQ)pending=null;
    else if(p.type==='raten')return checkGuess(n,ctx);
    else if(p.type==='zahl'&&(nums(n).length||!isQ))return checkNumber(n);
    else if(p.type==='zahl')pending=null;
    if(p.type==='mehr'){
      if(has('ja|jaa|jaaa|jo|klar|gerne|gern|okay|ok|noch eins|noch einen|nochmal|mehr|weiter|yes|bitte')){pending=null;return doKind(p.kind,ctx)}
      if(has('nein|nee|nö|ne|nicht')){pending=null;return {text:'Okay! Was wollen wir dann machen? Ich kann Witze, Rätsel, ein Quiz, Zahlen raten, Geschichten und ganz viele Tierfakten.'}}
      pending=null;
    }
    if(p.type==='laune'){
      pending=null;
      if(has('gut|super|toll|prima|klasse|spitze|sehr gut|fantastisch'))return {text:'Juhu, das freut mich! Dann hüpfen wir zusammen!',action:'dance'};
      if(has('schlecht|nicht gut|traurig|blöd|doof|naja|geht so'))return {text:'Oh, das tut mir leid. Magst du einem Erwachsenen erzählen, was los ist? Und vielleicht hilft ein Witz? Sag einfach: Witz!'};
    }
    if(p.type==='kidname'){
      pending=null;const w=raw.replace(/[^\p{L} -]/gu,'').trim().split(/\s+/);
      const STOP=/^(ja|nein|nee|gut|okay|ok|hallo|was|wie|warum|wer|wo|danke|super|toll|nichts|keine|ich|du)$/i;
      if(w.length&&w.length<=3&&w[w.length-1].length>1&&!STOP.test(w[w.length-1])&&!(w.length>1&&!/^(ich|heiße|heisse|bin|name|ist|mein)$/i.test(w[0]))){const nm=cap(w[w.length-1]);mem.kid=nm;saveMem();return {text:'Hallo '+nm+'! Was für ein schöner Name. Den merke ich mir!',action:'jump'}}
    }
  }

  /* 4. Nochmal */
  if(has('noch einen|noch eins|noch eine|nochmal|noch mal|mehr davon|weiter')&&lastKind)return doKind(lastKind,ctx);

  /* 5. Rechnen */
  {
    let t=n.replace(/ x /g,' mal ').replace(/\*/g,' mal ').replace(/\+/g,' plus ').replace(/ \/ /g,' durch ').replace(/geteilt durch/g,'durch').replace(/ geteilt /g,' durch ');
    const m=t.match(/(\S+) (plus|und|minus|weniger|mal|durch) (\S+)/);
    const ht=a=>rx(a).test(t);
    if(m&&(ht('rechne|wieviel|wie viel|was ist|was gibt|ergibt|gleich|plus|minus|mal|durch'))){
      const a=wordNum(m[1]),b=wordNum(m[3]);
      if(a!=null&&b!=null&&!(m[2]==='und'&&!ht('wieviel|wie viel|was ist|was gibt|ergibt|gleich|rechne'))){
        let r,op=m[2];
        if(op==='plus'||op==='und')r=a+b;else if(op==='minus'||op==='weniger')r=a-b;else if(op==='mal')r=a*b;else{if(b===0)return {text:'Durch null kann man nicht teilen, das kann nicht mal ich! Hihi.'};r=Math.round(a/b*100)/100}
        lastKind=null;
        return {text:pick(['Das ist ganz einfach: ','Moment, ich rechne... ','Ich zähle an meinen Pfoten: '])+sayNum(a)+' '+(op==='und'?'plus':op)+' '+sayNum(b)+' ist '+(Number.isInteger(r)?sayNum(r):String(r).replace('.',' Komma '))+'!'};
      }
    }
  }

  /* 6. Zählen, ABC, Countdown, Würfel */
  if(has('countdown|rückwärts zählen|zähl rückwärts'))return {text:'Zehn, neun, acht, sieben, sechs, fünf, vier, drei, zwei, eins, Start!',action:ctx.car?'drive':'jump'};
  if(has('zähl|zähle|zählen')){const g=nums(n).filter(x=>x>1);let to=g.length?Math.min(g[g.length-1],30):10;const arr=[];for(let i=1;i<=to;i++)arr.push(sayNum(i));return {text:cap(arr.join(', '))+'! Geschafft!'}}
  if(has('abc|alphabet'))return {text:'A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z! Jetzt weiß ich das ABC!'};
  if(has('würfel|würfeln|würfle'))return {text:'Ich würfle... rollerollroll... eine '+sayNum(1+rnd(6))+'!',action:'jump'};
  if(has('münze|kopf oder zahl'))return {text:'Ich werfe die Münze hoch... '+(Math.random()<.5?'Kopf!':'Zahl!')};

  /* 7. Zeit und Datum */
  const now=new Date();
  if(has('weihnachten|heiligabend|christkind|weihnachtsmann')){const d=daysUntil(11,24);return {text:d===0?'Heute ist Heiligabend! Frohe Weihnachten!':'Bis Heiligabend sind es noch '+sayNum(d)+' Mal schlafen! Ich freu mich schon so!'}}
  if(has('wie spät|uhrzeit|wie viel uhr|wieviel uhr|welche zeit'))return {text:'Es ist jetzt '+now.getHours()+' Uhr '+(now.getMinutes()?now.getMinutes():'')+'.'};
  if(has('welcher tag|welchen tag|wochentag|was ist heute|heute für ein tag'))return {text:'Heute ist '+TAGE[now.getDay()]+', der '+now.getDate()+'. '+MON[now.getMonth()]+'.'};
  if(has('datum'))return {text:'Heute ist der '+now.getDate()+'. '+MON[now.getMonth()]+' '+now.getFullYear()+'.'};
  if(has('welcher monat|welchen monat'))return {text:'Wir haben gerade '+MON[now.getMonth()]+'.'};
  if(has('welches jahr'))return {text:'Wir haben das Jahr '+now.getFullYear()+'.'};

  /* 8. Buchstabieren, Nachsprechen, Gegenteil, Reime, Farben */
  {let m=raw.match(/(?:buchstabier\w*|wie schreibt man)\s+([\p{L}]+)/iu);
   if(m)return {text:cap(m[1])+' schreibt man: '+m[1].toUpperCase().split('').join(', ')+'.'}}
  {let m=raw.match(/(?:^|\s)(?:sag mal|sag|sprich mir nach|sprich nach|wiederhole?)\s+(.{1,60})$/i);
   if(m&&!/^(mir|mal|was|bitte|doch|es|schon|hallo)\b/i.test(m[1]))return {text:m[1].replace(/[.!?]+$/,'')+'! Hihi, das macht Spaß.'}}
  {let m=n.match(/gegenteil (?:von )?(\S+)/);if(m){const w=m[1];const g=GEGEN[w];return {text:g?'Das Gegenteil von '+w+' ist '+g+'!':'Hmm, für '+w+' weiß ich kein Gegenteil. Weißt du eins?'}}}
  {let m=n.match(/reimt sich (?:auf|mit) (\S+)|reim auf (\S+)|reime? (?:für|mit|auf) (\S+)/);if(m){const w=m[1]||m[2]||m[3];const r=REIME[w];return {text:r?cap(w)+' reimt sich auf '+r.slice(0,3).join(', ')+'!':'Hmm, auf '+w+' fällt mir gerade kein Reim ein. Dir vielleicht?'}}}
  if(has('mischen|mische|gemischt|ergibt|zusammen')||(has('was gibt')&&has('und'))){for(const [pair,res] of FARBMIX)if(pair.every(c=>rx(c).test(n)))return {text:cap(pair[0])+' und '+pair[1]+' ergibt '+res+'!'}}

  /* 9. Aktionen */
  if(has('spring|springen|hüpf|hüpfen|hops|jump'))return {text:pick(['Hops!','Juhu, ich springe!','Huiii!']),action:'jump'};
  if(has('tanz|tanzen|tanze|disco'))return {text:pick(['Ich tanze! Schau mal!','Musik an, los gehts!','Hüftschwung, und hopp!']),action:'dance'};
  if(has('fahr|fahren|fahr los|gas geben|brumm')){if(ctx.car)return {text:'Brumm brumm! Anschnallen, los geht es!',action:'drive'};return {text:'Ich habe noch kein Auto. Unter Basteln kannst du mir eins aussuchen!'}}
  if(has('kitzel|kitzeln'))return {text:'Hihihi, nicht kitzeln! Hahaha!',action:'jump'};

  /* 10. Über das Kind */
  {let m=raw.match(/(?:ich hei(?:ß|ss)e|mein name ist|ich bin (?:der|die))\s+([\p{L}-]{2,20})/iu);
   if(m){const nm=cap(m[1]);mem.kid=nm;saveMem();return {text:'Hallo '+nm+'! Was für ein schöner Name. Den merke ich mir!',action:'jump'}}}
  {let m=n.match(/ich bin (\S+) (?:jahre|jahr)/)||n.match(/ich bin (\S+) $/);
   if(m&&wordNum(m[1])!=null&&wordNum(m[1])<120){const a=wordNum(m[1]);return {text:cap(sayNum(a))+' Jahre! Das ist ein super Alter. Ich bin erst ein paar Tage alt!'}}}
  {let m=n.match(/mein(?:e)? lieblings(\S+?) (?:ist|sind) (?:der |die |das )?(.+?) $/);
   if(m){mem.likes[m[1]]=m[2].trim();saveMem();return {text:cap(m[2].trim())+'! Gute Wahl. Das merke ich mir.'}}}
  if(has('wie heiße ich|weißt du wie ich heiße|kennst du mich|weißt du noch wer ich bin'))return {text:kid?'Na klar, du bist '+kid+'!':'Das weiß ich noch nicht! Wie heißt du denn?',...(kid?{}:{_p:1})};
  if(has('was mag ich|was ist mein lieblings')){const k=Object.entries(mem.likes);return {text:k.length?'Du magst '+k.map(([a,b])=>cap(b)+' als Lieblings'+a).join(' und ')+'!':'Das hast du mir noch nicht verraten. Sag zum Beispiel: Mein Lieblingstier ist der Hund.'}}
  {let m=n.match(/ich (?:mag|liebe) (?:dich|euch)/);if(m)return {text:'Ich mag dich auch ganz doll!',action:'jump'}}
  {let m=n.match(/ich (?:mag|liebe|esse gern|spiele gern) (.+?) $/);
   if(m&&!has('nicht')){const t=m[1].trim();const an=TIERE.find(x=>x.re.test(' '+t+' '));return {text:cap(t)+'? Das mag ich auch!'+(an?' Wusstest du schon? '+pick(an.f):'')}}}

  /* 11. Smalltalk über das Maskottchen */
  const greetT=()=>{const h=new Date().getHours();return h<11?'Guten Morgen':h<18?'Hallo':'Guten Abend'};
  if(has('gute nacht|schlaf gut'))return {text:'Gute Nacht'+(kid?', '+kid:'')+'! Träum was Schönes. Ich passe auf die Sterne auf.'};
  if(has('tschüss|tschüs|tschau|ciao|bis bald|bis morgen|auf wiedersehen|bye|bis später'))return {text:'Tschüss'+(kid?', '+kid:'')+'! Bis bald, ich freu mich schon!',action:'jump'};
  if(has('wie geht es dir|wie gehts|wie geht\'s|wie geht es|alles gut|alles klar'))
    {pending={type:'laune'};return {text:pick(['Mir geht es super, weil du da bist! Und dir?','Prima! Ich habe heute schon dreimal gehüpft. Wie geht es dir?','Mir gehts kuschelig gut. Und wie geht es dir?'])}}
  if(has('hallo|hi|hey|huhu|moin|servus|guten morgen|guten tag|guten abend|grüß gott|hallöchen'))
    {if(!kid){pending={type:'kidname'};return {text:greetT()+'! Ich bin '+ctx.name+'. Wie heißt du?',action:'jump'}}
     return {text:greetT()+', '+kid+'! Schön, dass du da bist. Was wollen wir machen?',action:'jump'}}
  if(has('wer bist du|wie heißt du|wie heisst du|dein name|wer ist da'))return {text:'Ich bin '+ctx.name+', ein '+ctx.tier+' in '+ctx.farbe+'. Und ich freue mich, dass wir Freunde sind!'};
  if(has('was bist du|bist du echt|lebst du|bist du ein mensch|bist du lebendig|bist du ein roboter|bist du eine ki'))return {text:'Ich bin ein ausgedachtes Maskottchen in diesem Spiel. Ich lebe nicht wirklich, und alles was ich sage, ist in mir eingebaut. Aber ich spiele total gern mit dir!'};
  if(has('wie alt bist du|dein alter|wann hast du geburtstag'))return {text:'Ich bin erst ein paar Tage alt. Du hast mich ja gerade gebastelt! Mein Geburtstag ist also heute, irgendwie.'};
  if(has('wo wohnst du|wo lebst du|dein zuhause'))return {text:'Ich wohne hier auf der grünen Wiese hinter dem Bildschirm. Nachts gucke ich die Sterne an.'};
  if(has('hast du ein auto|dein auto'))return {text:ctx.car?'Ja! Ein '+ctx.carFarbe+'es Auto. Sag: Fahr los!':'Noch nicht. Unter Basteln kannst du mir eins aussuchen!'};
  if(has('lieblingsfarbe'))return {text:'Meine Lieblingsfarbe ist '+ctx.farbe+', so wie mein Fell! Und deine?'};
  if(has('lieblingsessen|was isst du|isst du|hunger|hast du hunger'))return {text:pick(['Ich liebe Pfannkuchen mit Apfelmus!','Spaghetti mit Tomatensoße, da mache ich mich immer voll!','Erdbeeren! Und ein ganz kleines bisschen Schokolade.'])+' Und was isst du am liebsten?'};
  if(has('durst|trinkst du|was trinkst du'))return {text:'Ich trinke am liebsten Wasser mit einer Zitronenscheibe. Und Kakao im Winter!'};
  if(has('lieblingstier'))return {text:'Mein Lieblingstier ist der Pinguin, weil er so lustig watschelt! Und deins?'};
  if(has('lieblingsspiel|was spielst du|spielen wir|wollen wir spielen|lass uns spielen|spiel mit mir|was können wir spielen|spielen'))return {text:'Wir können Zahlen raten, ein Rätsel lösen, ein Quiz spielen, Zungenbrecher üben oder ich zähle für dich. Was möchtest du?'};
  if(has('lieblingslied|lieblingsmusik'))return {text:'Ich mag Lieder zum Hüpfen! Soll ich dir was vorsingen? Sag einfach: Sing!'};
  if(has('lieblingsbuch'))return {text:'Ich mag Bücher mit Tieren und Abenteuern. Und Märchen! Sag: Märchen, dann erzähle ich dir eins.'};
  if(has('lieblings'))return {text:'Oh, da hab ich so viele Lieblingssachen! Und was ist dein Liebling?'};
  if(has('was machst du|was tust du|was machst du gern|hobby|hobbys'))return {text:pick(['Ich hüpfe gern, erzähle Witze und rate Rätsel. Am liebsten mit dir!','Gerade warte ich darauf, dass du mich was fragst!','Ich sammle Sonnenstrahlen und zähle Wolken.'])};
  if(has('was kannst du|hilfe|was weißt du|was geht'))return {text:'Ich kann Witze, Rätsel, Quiz, Zahlen raten, Geschichten, Märchen, Gedichte, Zungenbrecher, rechnen, zählen, buchstabieren, Tierfakten, Weltall-Wissen und vieles mehr. Und ich kann hüpfen und tanzen! Frag einfach los.'};
  if(has('kannst du fliegen'))return {text:'Fliegen kann ich nicht, aber ich springe ganz hoch! Pass auf!',action:'jump'};
  if(has('kannst du schwimmen'))return {text:'Ein bisschen! Ich mache Hundepaddeln. Plitsch platsch!'};
  if(has('bist du müde|schläfst du'))return {text:'Ein kleines bisschen. Gähn! Aber für dich bleibe ich wach.'};
  if(has('hast du freunde|bist du mein freund|sind wir freunde|willst du mein freund'))return {text:'Klar sind wir Freunde! Und deine Freunde in der Kita oder Schule sind bestimmt auch toll. Mit denen kannst du draußen spielen!',action:'jump'};
  if(has('hast du angst'))return {text:'Manchmal ein bisschen, im Dunkeln. Dann denke ich an was Schönes, und schon geht es besser.'};
  if(has('hab dich lieb|ich liebe dich|ich mag dich|du bist toll|du bist süß|du bist lieb|du bist cool|du bist schön'))return {text:pick(['Ich mag dich auch ganz doll!','Ohhh, danke! Ich werde ganz rot!','Du bist auch toll!']),action:'jump'};
  if(has('du bist doof|du bist dumm|du bist blöd|du nervst|du bist hässlich|blödmann|doofi'))return {text:'Oh, das macht mich ein bisschen traurig. Wollen wir lieber zusammen lachen? Ich weiß einen Witz!'};
  if(has('danke|dankeschön|vielen dank'))return {text:pick(['Bitte, gern geschehen!','Immer wieder gern!','Bitteschön!'])};
  if(has('entschuldigung|tut mir leid|sorry'))return {text:'Schon gut, alles wieder gut!'};
  if(has('bist du ein junge|bist du ein mädchen'))return {text:'Ich bin einfach ein '+ctx.tier+'. Du darfst dir aussuchen, was ich bin!'};
  if(has('pipi|klo|toilette|aa|kacka'))return {text:'Hihi! Dann aber schnell aufs Klo, und danach Hände waschen!'};

  /* 12. Gefühle (Rest) */
  for(const g of GEFUEHLE.slice(5))if(g.re.test(n)&&!has('nicht')){
    const a=g.a;return {text:a,action:/hüpfen/.test(a)?'dance':undefined};
  }

  /* 13. Tiere */
  {const t=TIERE.find(x=>x.re.test(n));
   if(t){lastKind='tier';
     if(has('wie macht|wie machen|welches geräusch|was sagt|was sagen|wie klingt|wie spricht|laut'))return {text:pick(['Hör mal, so klingt das: ','Pass auf: ','Das geht so: '])+t.s};
     if(t.name==='dino'&&has('warum|wieso|weshalb|ausgestorben|nicht mehr'))return {text:'Vor sehr langer Zeit ist ein riesiger Stein aus dem Weltall auf die Erde gefallen. Danach wurde es dunkel und kalt, und die Dinosaurier starben aus. Aber ihre Nachfahren gibt es noch: die Vögel!'};
     return {text:pick(t.f)}}}

  /* 14. Wissen */
  {const w=WISSEN.find(x=>x.re.test(n));if(w){lastKind=null;return {text:w.a}}}

  /* 15. Sicher bestätigen / Ja-Nein ohne Spiel */
  if(/^\s*(ja|jaa|jo|okay|ok|klar|gut)\s*$/.test(n))return {text:pick(['Super! Was machen wir? Witz, Rätsel, Quiz oder Geschichte?','Prima! Frag mich irgendwas.'])};
  if(/^\s*(nein|nee|nö)\s*$/.test(n))return {text:'Okay! Sag mir, wenn du was möchtest.'};

  return null;
}

function fallback(raw,n,ctx){
  if(/\b(warum|wieso|weshalb|wie kommt)\b/i.test(raw))return pick(['Das ist eine richtig gute Frage! Das weiß ich leider nicht genau. Frag doch mal Mama oder Papa, oder ihr schaut zusammen in einem Buch nach.','Hmm, darüber muss ich noch nachdenken. Weißt du es vielleicht? Erzähl mal!','Puh, das ist knifflig! Das findest du am besten mit einem Erwachsenen zusammen heraus.']);
  const nouns=(raw.match(/\b[A-ZÄÖÜ][a-zäöüß]{2,}\b/g)||[]).filter(w=>!/^(Ich|Du|Was|Wie|Wer|Wo|Warum|Hallo|Kannst|Bist|Hast|Sag|Und|Mein|Meine|Der|Die|Das|Ein|Eine|Mama|Papa)$/.test(w));
  if(nouns.length&&Math.random()<.6){const w=nouns[nouns.length-1];return pick([w+'? Das klingt spannend! Erzähl mir mehr darüber.','Oh, '+w+'! Darüber weiß ich noch nicht so viel. Was weißt du darüber?','Hmm, '+w+'. Das muss ich mir merken! Wollen wir danach ein Rätsel machen?'])}
  return pick(['Hihi, das hab ich nicht ganz verstanden. Frag mich nach einem Witz, einem Rätsel oder einem Tier!','Oh, interessant! Erzähl mir mehr. Oder sollen wir Zahlen raten?','Hmm, da muss ich überlegen. Wie wäre es mit einer Geschichte?','Das weiß ich leider nicht. Aber ich weiß ganz viel über Tiere! Frag mich zum Beispiel: Wie macht der Elefant?','Spannend! Weißt du, was ich gut kann? Zungenbrecher! Sag einfach: Zungenbrecher.']);
}

window.MascotBrain={
  reply(q,ctx){const r=reply(q,ctx);if(r._p){pending={type:'kidname'};delete r._p}
    if(!r.safe&&!/^(Oh|Hihi|Psst|Ganz wichtig|Das ist okay|Hallo|Guten|Tschüss|Gute Nacht|Richtig|Super|Jaaa|Wow|Hmm|Knapp|Nicht ganz|Fast|Die Lösung|Okay)/.test(r.text))r.text=persFlavor(ctx,r.text);
    delete r.safe;return r},
  greet(ctx){const k=mem.kid;if(!k)pending={type:'kidname'};return k?'Hallo '+k+'! Schön, dass du wieder da bist. Ich bin '+ctx.name+'. Frag mich was!':'Hallo! Ich bin '+ctx.name+'. Wie heißt du?'},
  stats(){return {witze:WITZE.length,raetsel:RAETSEL.length,quiz:QUIZ.length,tiere:TIERE.length,tierfakten:TIERE.reduce((s,t)=>s+t.f.length,0),wissen:WISSEN.length,zungen:ZUNGEN.length,gedichte:GEDICHTE.length,maerchen:MAERCHEN.length,geschichten:HELDEN.length*ORTE.length*PROBLEME.length*HELFER.length*MITTE.length*ENDE.length}},
  forget(){mem={kid:'',likes:{}};saveMem()}
};
})();
