/* Zeichnet das Maskottchen */
const DK='#2b2140';
const COLORS=[
 {n:'Himbeere',a:'#ff6b9a',b:'#d63a6e',l:'#ffd0df'},{n:'Mandarine',a:'#ffa24a',b:'#e0701a',l:'#ffe3c4'},
 {n:'Sonne',a:'#ffd54a',b:'#e5a50c',l:'#fff4c9'},{n:'Minze',a:'#4fdba5',b:'#1fa673',l:'#d2f7e8'},
 {n:'Himmel',a:'#5ec8f5',b:'#228fca',l:'#d5f1fd'},{n:'Flieder',a:'#a98bf5',b:'#7354d6',l:'#e6ddff'},
 {n:'Koralle',a:'#ff8270',b:'#df4e3b',l:'#ffd9d2'},{n:'Schoko',a:'#b8835c',b:'#7d4e30',l:'#f0dccb'}];
const SHAPES=[['blob','Knuddel'],['bear','Bär'],['cat','Katze'],['bunny','Hase'],['dino','Dino'],['monster','Monster']];
const EYES=[['round','Kuller'],['sparkle','Glitzer'],['happy','Fröhlich'],['sleepy','Schläfrig']];
const MOUTHS=[['smile','Lächeln'],['open','Lachen'],['tooth','Zähnchen'],['cat','Schnute']];
const ACCS=[['none','Nichts'],['crown','Krone'],['bow','Schleife'],['party','Partyhut'],['glasses','Brille'],['phones','Kopfhörer'],['flower','Blume']];
const CARS=[['','Kein Auto',''],['#ff4b4b','Rot','#c92a2a'],['#3a8dff','Blau','#1f62c4'],['#ffc83a','Gelb','#d99a0a'],['#36c98a','Grün','#1f9a65'],['#ff6fb5','Pink','#d1408a']];
const PATS=[['none','Glatt'],['spots','Punkte'],['stripes','Streifen']];
const PERS=[['Lustig','witzig und albern, macht gern kleine Späße und Wortspiele'],['Lieb','sanft, geduldig, herzlich und tröstend'],['Schlau','neugierig, erklärt Dinge einfach mit staunenswerten Fakten'],['Abenteuer','mutig und abenteuerlustig, erzählt gern von Entdeckungen']];
const VOICES=[['a','Weich',1.25,1],['b','Luftig',1.5,1.05],['c','Hell',1.9,1.1],['d','Brummig',.6,.92]];
const NAMES=['Fluffi','Pumpel','Kiki','Momo','Bruno','Lulu','Tapsi','Wuschel','Pipa','Knorri'];
const DEF={name:'Fluffi',shape:1,color:4,eyes:1,mouth:0,acc:5,pat:1,pers:0,voice:0,car:0};

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function ears(s,C,p){
 const G=`url(#${p}g)`;
 if(s==='bear')return `<circle cx="88" cy="98" r="30" fill="${G}"/><circle cx="212" cy="98" r="30" fill="${G}"/><circle cx="88" cy="98" r="15" fill="${C.l}"/><circle cx="212" cy="98" r="15" fill="${C.l}"/>`;
 if(s==='cat')return `<g stroke="${C.a}" stroke-width="10" stroke-linejoin="round"><path d="M72 130 L84 42 L140 92Z" fill="${G}"/><path d="M228 130 L216 42 L160 92Z" fill="${G}"/></g><path d="M90 112 L94 68 L124 95Z" fill="${C.l}"/><path d="M210 112 L206 68 L176 95Z" fill="${C.l}"/>`;
 if(s==='bunny')return `<g transform="rotate(-10 115 110)"><ellipse cx="115" cy="52" rx="22" ry="58" fill="${G}"/><ellipse cx="115" cy="56" rx="10" ry="40" fill="${C.l}"/></g><g class="wig"><g transform="rotate(12 185 110)"><ellipse cx="185" cy="52" rx="22" ry="58" fill="${G}"/><ellipse cx="185" cy="56" rx="10" ry="40" fill="${C.l}"/></g></g>`;
 if(s==='dino'){let o='';for(const x of [92,120,150,180,208]){const y=175-100*Math.sqrt(Math.max(0,1-((x-150)/95)**2));o+=`<path d="M${x-15} ${y+12} L${x} ${y-24} L${x+15} ${y+12}Z" fill="${C.b}" stroke="${C.b}" stroke-width="6" stroke-linejoin="round"/>`}return o}
 if(s==='monster')return `<path d="M100 102 Q76 62 94 34 Q104 70 126 90Z" fill="#fff4dc" stroke="#e8d3a8" stroke-width="3"/><path d="M200 102 Q224 62 206 34 Q196 70 174 90Z" fill="#fff4dc" stroke="#e8d3a8" stroke-width="3"/>`;
 return `<g class="wig"><path d="M150 80 Q144 52 162 36" stroke="${C.b}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="163" cy="33" r="11" fill="${C.a}"/><circle cx="159" cy="29" r="3.5" fill="#fff" opacity=".8"/></g>`;
}
function eyes(t,C){
 let o='';
 for(const x of [118,182]){
  if(t==='round')o+=`<circle cx="${x}" cy="150" r="18" fill="#fff"/><g class="pup"><circle cx="${x+2}" cy="152" r="10" fill="${DK}"/><circle cx="${x+5}" cy="147" r="4" fill="#fff"/></g>`;
  else if(t==='sparkle')o+=`<ellipse cx="${x}" cy="150" rx="19" ry="21" fill="#fff"/><g class="pup"><ellipse cx="${x+1}" cy="152" rx="14" ry="16" fill="${DK}"/><ellipse cx="${x+1}" cy="158" rx="9" ry="7" fill="${C.b}" opacity=".7"/><circle cx="${x+6}" cy="145" r="5.5" fill="#fff"/><circle cx="${x-4}" cy="160" r="2.5" fill="#fff"/></g>`;
  else if(t==='happy')o+=`<path d="M${x-15} 156 Q${x} 136 ${x+15} 156" stroke="${DK}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  else o+=`<circle cx="${x}" cy="152" r="17" fill="#fff"/><g class="pup"><circle cx="${x+1}" cy="157" r="9" fill="${DK}"/><circle cx="${x+4}" cy="154" r="3" fill="#fff"/></g><path d="M${x-19} 151 A19 19 0 0 1 ${x+19} 151Z" fill="${C.a}"/><path d="M${x-18} 151 H${x+18}" stroke="${DK}" stroke-width="4" stroke-linecap="round"/>`;
 }
 return o;
}
function mouth(t){
 if(t==='open')return `<path d="M126 190 Q150 228 174 190Z" fill="#5a1f3a" stroke="#5a1f3a" stroke-width="4" stroke-linejoin="round"/><ellipse cx="150" cy="209" rx="11" ry="6" fill="#ff7a9a"/>`;
 if(t==='tooth')return `<path d="M128 192 Q150 220 172 192Z" fill="#5a1f3a" stroke="#5a1f3a" stroke-width="4" stroke-linejoin="round"/><rect x="144" y="191" width="12" height="10" rx="3" fill="#fff"/>`;
 if(t==='cat')return `<path d="M130 194 Q140 206 150 194 Q160 206 170 194" stroke="${DK}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="150" cy="186" rx="6" ry="4" fill="${DK}"/>`;
 return `<path d="M128 192 Q150 214 172 192" stroke="${DK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
}
function acc(t){
 if(t==='crown')return `<g transform="translate(0 4)"><path d="M114 86 L118 48 L134 66 L150 38 L166 66 L182 48 L186 86Z" fill="#ffcf33" stroke="#e0a100" stroke-width="4" stroke-linejoin="round"/><circle cx="150" cy="72" r="6" fill="#ff4f8b"/><circle cx="128" cy="76" r="4" fill="#4cc9f0"/><circle cx="172" cy="76" r="4" fill="#4cc9f0"/></g>`;
 if(t==='bow')return `<g transform="translate(196 92) rotate(18)"><path d="M0 0 L-30 -18 L-30 18Z" fill="#ff4f8b" stroke="#d92c6a" stroke-width="4" stroke-linejoin="round"/><path d="M0 0 L30 -18 L30 18Z" fill="#ff4f8b" stroke="#d92c6a" stroke-width="4" stroke-linejoin="round"/><circle r="9" fill="#ff7aa8" stroke="#d92c6a" stroke-width="4"/></g>`;
 if(t==='party')return `<g transform="rotate(-12 150 80)"><path d="M124 84 L150 14 L176 84Z" fill="#4cc9f0"/><path d="M133 60 L167 60 L171 72 L129 72Z M141 38 L159 38 L162 46 L138 46Z" fill="#ffcf33"/><circle cx="150" cy="14" r="11" fill="#ff4f8b"/></g>`;
 if(t==='glasses')return `<g fill="#ffffff22" stroke="${DK}" stroke-width="6"><circle cx="118" cy="151" r="24"/><circle cx="182" cy="151" r="24"/></g><path d="M142 148 Q150 142 158 148" stroke="${DK}" stroke-width="6" fill="none"/>`;
 if(t==='phones')return `<path d="M66 168 A86 92 0 0 1 234 168" stroke="${DK}" stroke-width="11" fill="none" stroke-linecap="round"/><rect x="46" y="140" width="30" height="52" rx="14" fill="#ff4f8b" stroke="${DK}" stroke-width="4"/><rect x="224" y="140" width="30" height="52" rx="14" fill="#ff4f8b" stroke="${DK}" stroke-width="4"/>`;
 if(t==='flower')return `<g transform="translate(198 86)" class="wig">${[0,72,144,216,288].map(a=>`<ellipse rx="11" ry="17" cy="-15" fill="#fff" stroke="#ffd0df" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="10" fill="#ffcf33"/></g>`;
 return '';
}
function pat(t,C,p){
 if(t==='spots')return `<g clip-path="url(#${p}c)" fill="${C.b}" opacity=".3"><circle cx="84" cy="138" r="14"/><circle cx="222" cy="126" r="10"/><circle cx="72" cy="232" r="18"/><circle cx="230" cy="228" r="13"/><circle cx="150" cy="96" r="9"/><circle cx="208" cy="262" r="8"/></g>`;
 if(t==='stripes')return `<g clip-path="url(#${p}c)" fill="${C.b}" opacity=".26"><path d="M40 92 Q150 70 260 92 V106 Q150 84 40 106Z M40 120 Q150 98 260 120 V132 Q150 110 40 132Z M40 238 Q150 216 260 238 V252 Q150 230 40 252Z"/></g>`;
 return '';
}
function car(i){
 if(!i)return '';const [a,,d]=CARS[i];
 const wh=x=>`<g class="wheel"><circle cx="${x}" cy="274" r="24" fill="${DK}"/><circle cx="${x}" cy="274" r="11" fill="#dfe3ec"/><path d="M${x-10} 274 H${x+10} M${x} 264 V284" stroke="#9aa1b5" stroke-width="4" stroke-linecap="round"/></g>`;
 return `<g><path d="M232 224 Q238 196 222 184" stroke="${d}" stroke-width="5" fill="#bfe9ff88" stroke-linecap="round"/>
 <path d="M24 238 Q24 222 42 222 H244 Q270 222 276 246 L278 260 Q278 274 264 274 H38 Q24 274 24 260Z" fill="${a}" stroke="${d}" stroke-width="4" stroke-linejoin="round"/>
 <path d="M44 230 H236" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>
 <rect x="40" y="246" width="226" height="7" rx="3.5" fill="#fff" opacity=".7"/>
 <path d="M150 226 V270" stroke="${d}" stroke-width="3"/><rect x="158" y="232" width="18" height="6" rx="3" fill="${d}"/>
 <ellipse cx="272" cy="238" rx="6" ry="9" fill="#fff6b0" stroke="${d}" stroke-width="2"/><rect x="22" y="232" width="8" height="14" rx="3" fill="#ff3d3d"/>
 ${wh(80)}${wh(218)}</g>`;
}
function mascot(c,p){
 const C=COLORS[c.color],G=`url(#${p}g)`,K=c.car||0;
 return `<svg viewBox="0 0 300 300" aria-hidden="true"><defs><radialGradient id="${p}g" cx="38%" cy="30%" r="78%"><stop offset="0" stop-color="${C.l}"/><stop offset=".42" stop-color="${C.a}"/><stop offset="1" stop-color="${C.b}"/></radialGradient><clipPath id="${p}c"><ellipse cx="150" cy="175" rx="95" ry="100"/></clipPath></defs>
 <ellipse class="shadow" cx="150" cy="${K?298:290}" rx="${K?130:82}" ry="10" fill="#1b1430" opacity=".2"/>
 <g class="m-all"><g class="bod">
 ${ears(SHAPES[c.shape][0],C,p)}
 <g class="armL"><ellipse cx="62" cy="200" rx="17" ry="30" fill="${G}" transform="rotate(28 62 200)"/></g>
 <g class="armR"><ellipse cx="238" cy="200" rx="17" ry="30" fill="${G}" transform="rotate(-28 238 200)"/></g>
 ${K?'':`<ellipse cx="115" cy="272" rx="27" ry="15" fill="${C.b}"/><ellipse cx="185" cy="272" rx="27" ry="15" fill="${C.b}"/>`}
 <ellipse cx="150" cy="175" rx="95" ry="100" fill="${G}"/>
 ${pat(PATS[c.pat][0],C,p)}
 <ellipse cx="150" cy="222" rx="54" ry="44" fill="${C.l}" opacity=".85"/>
 <ellipse cx="118" cy="104" rx="26" ry="12" fill="#fff" opacity=".35" transform="rotate(-20 118 104)"/>
 <ellipse cx="98" cy="184" rx="14" ry="8" fill="#ff5c8f" opacity=".42"/><ellipse cx="202" cy="184" rx="14" ry="8" fill="#ff5c8f" opacity=".42"/>
 <g class="eyes">${eyes(EYES[c.eyes][0],C)}</g>
 <g class="eyesS"><path d="M101 152 Q118 164 135 152 M165 152 Q182 164 199 152" stroke="${DK}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
 <g class="dirt" fill="#8a6a45"><ellipse cx="96" cy="230" rx="13" ry="9"/><ellipse cx="206" cy="122" rx="10" ry="7"/><ellipse cx="178" cy="248" rx="9" ry="6"/><circle cx="120" cy="112" r="5"/><circle cx="224" cy="210" r="6"/></g>
 <g class="mouth">${mouth(MOUTHS[c.mouth][0])}</g>
 <g class="talkm"><ellipse cx="150" cy="200" rx="15" ry="13" fill="#5a1f3a"/><ellipse cx="150" cy="207" rx="9" ry="5" fill="#ff7a9a"/></g>
 ${acc(ACCS[c.acc][0])}
 ${car(K)}
 </g></g></svg>`;
}

