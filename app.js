{
const US=GEO.us, DED=GEO.de, EU=GEO.eu;
const $ = id=>document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";
const byName=(a,b)=>a.localeCompare(b,"de");
const byNm=(a,b)=>nm(a).localeCompare(nm(b),lang);

// ---------- topics ----------
const USAB={"Alabama":"AL","Alaska":"AK","Arizona":"AZ","Arkansas":"AR","California":"CA","Colorado":"CO","Connecticut":"CT","Delaware":"DE","Florida":"FL","Georgia":"GA","Hawaii":"HI","Idaho":"ID","Illinois":"IL","Indiana":"IN","Iowa":"IA","Kansas":"KS","Kentucky":"KY","Louisiana":"LA","Maine":"ME","Maryland":"MD","Massachusetts":"MA","Michigan":"MI","Minnesota":"MN","Mississippi":"MS","Missouri":"MO","Montana":"MT","Nebraska":"NE","Nevada":"NV","New Hampshire":"NH","New Jersey":"NJ","New Mexico":"NM","New York":"NY","North Carolina":"NC","North Dakota":"ND","Ohio":"OH","Oklahoma":"OK","Oregon":"OR","Pennsylvania":"PA","Rhode Island":"RI","South Carolina":"SC","South Dakota":"SD","Tennessee":"TN","Texas":"TX","Utah":"UT","Vermont":"VT","Virginia":"VA","Washington":"WA","West Virginia":"WV","Wisconsin":"WI","Wyoming":"WY"};
const USAL={"California":["Kalifornien"],"New Mexico":["Neumexiko","Neu Mexiko"],"North Carolina":["Nordkarolina","Nord Carolina","Nordcarolina"],"South Carolina":["Südkarolina","Süd Carolina","Südcarolina"],"North Dakota":["Norddakota"],"South Dakota":["Süddakota"],"Pennsylvania":["Pennsylvanien","Pensilvanien"],"Virginia":["Virginien"],"West Virginia":["Westvirginien","West Virginien"],"New York":["Neuyork"],"New Jersey":["Neujersey"],"New Hampshire":["Neuhampshire"],"Hawaii":["Hawai"],"Georgia":["Georgien"],"Louisiana":["Luisiana"]};
const BLAB={"Baden-Württemberg":"BW","Bayern":"BY","Berlin":"BE","Brandenburg":"BB","Bremen":"HB","Hamburg":"HH","Hessen":"HE","Niedersachsen":"NI","Mecklenburg-Vorpommern":"MV","Nordrhein-Westfalen":"NRW","Rheinland-Pfalz":"RP","Saarland":"SL","Sachsen":"SN","Sachsen-Anhalt":"ST","Schleswig-Holstein":"SH","Thüringen":"TH"};
const BLAL={"Nordrhein-Westfalen":["NRW"],"Mecklenburg-Vorpommern":["Meck-Pomm","MV","Mecklenburg"],"Baden-Württemberg":["BaWü","BW"],"Bayern":["Bavaria","Bavarien"],"Rheinland-Pfalz":["RLP"],"Schleswig-Holstein":["SH"],"Hessen":["Hesse"],"Thüringen":["Thueringen"],"Niedersachsen":["Lower Saxony"],"Saarland":["Saar"]};
const CITY={},CAL={};for(const [n,x,y,al] of DED.cities){CITY[n]=[x,y];CAL[n]=al;}
const RUHR={label:"Ruhrgebiet",r:[36,348,100,72]};
const EUAL={"Vereinigtes Königreich":["Großbritannien","England","UK","United Kingdom","Great Britain","Britain","Grossbritannien","GB"],"Niederlande":["Holland","Netherlands"],"Belarus":["Weißrussland","Weissrussland"],"Moldau":["Moldawien","Moldova","Republik Moldau"],"Nordmazedonien":["Mazedonien","North Macedonia","Macedonia"],"Bosnien und Herzegowina":["Bosnien","Bosnia","Bosnien Herzegowina","Bosnia and Herzegovina"],"Tschechien":["Tschechische Republik","Czechia","Czech Republic"],"Vatikanstadt":["Vatikan","Vatican"],"Türkei":["Turkey","Türkiye"],"Russland":["Russia"],"Österreich":["Austria"],"Schweiz":["Switzerland"],"Deutschland":["Germany"],"Frankreich":["France"],"Spanien":["Spain","España"],"Italien":["Italy","Italia"],"Griechenland":["Greece"],"Dänemark":["Denmark"],"Schweden":["Sweden"],"Norwegen":["Norway"],"Finnland":["Finland"],"Island":["Iceland"],"Irland":["Ireland"],"Polen":["Poland"],"Ungarn":["Hungary"],"Rumänien":["Romania"],"Bulgarien":["Bulgaria"],"Kroatien":["Croatia"],"Serbien":["Serbia"],"Slowenien":["Slovenia"],"Slowakei":["Slovakia"],"Albanien":["Albania"],"Belgien":["Belgium"],"Luxemburg":["Luxembourg"],"Estland":["Estonia"],"Lettland":["Latvia"],"Litauen":["Lithuania"],"Zypern":["Cyprus"],"Ukraine":["Ukraina"]};

const ENN={"Baden-Württemberg":"Baden-Württemberg","Bayern":"Bavaria","Hessen":"Hesse","Niedersachsen":"Lower Saxony","Mecklenburg-Vorpommern":"Mecklenburg-Western Pomerania","Nordrhein-Westfalen":"North Rhine-Westphalia","Rheinland-Pfalz":"Rhineland-Palatinate","Sachsen":"Saxony","Sachsen-Anhalt":"Saxony-Anhalt","Thüringen":"Thuringia",
"München":"Munich","Köln":"Cologne","Nürnberg":"Nuremberg","Hannover":"Hanover",
"Albanien":"Albania","Belgien":"Belgium","Bosnien und Herzegowina":"Bosnia and Herzegovina","Bulgarien":"Bulgaria","Dänemark":"Denmark","Deutschland":"Germany","Estland":"Estonia","Finnland":"Finland","Frankreich":"France","Griechenland":"Greece","Irland":"Ireland","Island":"Iceland","Italien":"Italy","Kroatien":"Croatia","Lettland":"Latvia","Litauen":"Lithuania","Luxemburg":"Luxembourg","Moldau":"Moldova","Niederlande":"Netherlands","Nordmazedonien":"North Macedonia","Norwegen":"Norway","Österreich":"Austria","Polen":"Poland","Rumänien":"Romania","Russland":"Russia","Schweden":"Sweden","Schweiz":"Switzerland","Serbien":"Serbia","Slowakei":"Slovakia","Slowenien":"Slovenia","Spanien":"Spain","Tschechien":"Czechia","Türkei":"Turkey","Ungarn":"Hungary","Vatikanstadt":"Vatican City","Vereinigtes Königreich":"United Kingdom","Zypern":"Cyprus"};
const T={
  us:{kind:"shape",shapes:US,items:Object.keys(US).sort(byName),vb:[-60,10,1020,600],regions:[{label:"Nordost|Northeast",r:[760,40,200,250]}],abbr:USAB,alias:USAL,
      tx:{de:{label:"USA",title:"Alle 50 US-Staaten",intro:"Wie gut kennst du die USA?",ph:"Staat eintippen …",noun:"Staaten",q:"Welcher Staat ist das?",hint:"Tippfehler und deutsche Namen wie „Kalifornien“ zählen.",credit:"Kartendaten: US Census Bureau über us-atlas. Alaska und Hawaii sind verkleinert neben der Karte gezeigt."},
          en:{label:"USA",title:"All 50 US states",intro:"How well do you know the USA?",ph:"Type a state …",noun:"states",q:"Which state is this?",hint:"Typos count, and so do German names like “Kalifornien”.",credit:"Map data: US Census Bureau via us-atlas. Alaska and Hawaii are shown smaller next to the map."}}},
  bl:{kind:"shape",shapes:DED.states,items:Object.keys(DED.states).sort(byName),vb:[-15,-8,616,808],regions:[],abbr:BLAB,alias:BLAL,
      tx:{de:{label:"Bundesländer",title:"Alle 16 Bundesländer",intro:"Kennst du Deutschland von oben?",ph:"Bundesland eintippen …",noun:"Bundesländer",q:"Welches Bundesland ist das?",hint:"Tippfehler zählen, englische Namen und Kürzel wie NRW oder Meck-Pomm auch.",credit:"Kartendaten: svg-maps/germany von Victor Cazanave, CC BY 4.0."},
          en:{label:"German states",title:"All 16 German states",intro:"Do you know Germany from above?",ph:"Type a state …",noun:"states",q:"Which state is this?",hint:"Typos count, and so do German names and short forms like NRW.",credit:"Map data: svg-maps/germany by Victor Cazanave, CC BY 4.0."}}},
  eu:{kind:"shape",shapes:EU.shapes,dots:EU.dots,bg:EU.bg,items:Object.keys(EU.shapes).sort(byName),vb:[-352,-448,800,752],
      regions:[{label:"Mitte|Central",r:[-215,-20,250,215]},{label:"Balkan|Balkans",r:[30,90,200,170]}],abbr:EU.abbr,alias:EUAL,
      tx:{de:{label:"Europa",title:"Alle 47 Länder Europas",intro:"Von Island bis zur Türkei, Kleinstaaten inklusive.",ph:"Land eintippen …",noun:"Länder",q:"Welches Land ist das?",hint:"Tippfehler zählen, englische Namen und Holland, England oder Weißrussland auch.",credit:"Kartendaten: Natural Earth über world-atlas. Die sechs Kleinstaaten sind als Punkte eingezeichnet. Russland und die Türkei zählen mit, Zypern auch."},
          en:{label:"Europe",title:"All 47 countries of Europe",intro:"From Iceland to Turkey, microstates included.",ph:"Type a country …",noun:"countries",q:"Which country is this?",hint:"Typos count, and so do German names like Deutschland or Holland.",credit:"Map data: Natural Earth via world-atlas. The six microstates are shown as dots. Russia, Turkey and Cyprus are included."}}},
  c30:{kind:"point",items:DED.cities.slice(0,30).map(c=>c[0]).sort(byName),vb:[-15,-8,616,808],regions:[RUHR],bg:Object.values(DED.states),alias:CAL,
      tx:{de:{label:"30 größte Städte",title:"Die 30 größten Städte",intro:"Von Berlin bis Bielefeld: Wo liegen Deutschlands größte Städte?",ph:"Stadt eintippen …",noun:"Städte",q:"Welche Stadt ist das?",hint:"Tippfehler zählen, „Munich“ oder „Frankfurt am Main“ auch.",credit:"Kartendaten: svg-maps/germany (CC BY 4.0), Stadtlagen und Einwohner: GeoNames."},
          en:{label:"30 largest cities",title:"Germany’s 30 largest cities",intro:"From Berlin to Bielefeld: where are Germany’s biggest cities?",ph:"Type a city …",noun:"cities",q:"Which city is this?",hint:"Typos count, and so do German names like „München“ or „Köln“.",credit:"Map data: svg-maps/germany (CC BY 4.0), city locations and populations: GeoNames."}}},
  c82:{kind:"point",items:DED.cities.map(c=>c[0]).sort(byName),vb:[-15,-8,616,808],regions:[RUHR],bg:Object.values(DED.states),alias:CAL,
      tx:{de:{label:"Alle 82 Großstädte",title:"Alle 82 Großstädte",intro:"Jede Stadt ab 100.000 Einwohnern. Das Ruhrgebiet wird eng.",ph:"Stadt eintippen …",noun:"Städte",q:"Welche Stadt ist das?",hint:"Tippfehler zählen, „Munich“ oder „Frankfurt am Main“ auch.",credit:"Kartendaten: svg-maps/germany (CC BY 4.0), Stadtlagen und Einwohner: GeoNames. Bei Städten knapp um 100.000 Einwohner kann die aktuelle Statistik abweichen."},
          en:{label:"All 82 big cities",title:"All 82 German big cities",intro:"Every city with 100,000 people or more. The Ruhr area gets crowded.",ph:"Type a city …",noun:"cities",q:"Which city is this?",hint:"Typos count, and so do German names like „München“ or „Köln“.",credit:"Map data: svg-maps/germany (CC BY 4.0), city locations and populations: GeoNames. Cities close to 100,000 people may differ from the latest statistics."}}}
};
const S={
  de:{sub:"Such dir eine Spielvariante aus.",m1:"Eintippen",m2:"Karte beschriften",zoomtip:"Zoomen geht mit zwei Fingern oder den Knöpfen auf der Karte.",name:"Dein Name",nameph:"für die Scorecard",sh1:"Link teilen",sh2:"QR-Code zeigen",quit:"Beenden",
      tipfast:"Tipp: Richtig erkannte Namen werden sofort übernommen.",solve:"Auflösen",holdimg:"Bild gedrückt halten, um es zu speichern oder zu teilen.",copyres:"Ergebnis als Text kopieren",again:"Nochmal",home:"Zur Auswahl",shareapp:"App teilen",
      back:"Zurück",filter:"Liste filtern …",clear:"Zuordnung entfernen",shtitle:"Geo-Quiz teilen",copylink:"Link kopieren",close:"Schließen",cq:"Spiel beenden?",cqt:"Dein bisheriges Ergebnis wird ausgewertet.",cont:"Weiterspielen",
      langbtn:"English",topic:"Thema",all:"Alles",zin:"Hineinzoomen",zout:"Herauszoomen",inp:"Name eintippen",qr:"QR-Code zur App",imgalt:"Scorecard mit Ergebnis und Karte",
      m1t:(n,h)=>`Nenne so viele ${n} wie möglich. ${h}`,m2t:(p)=>`Tippe ${p?"Punkte":"Gebiete"} auf der Karte an und wähle den Namen aus der Liste. Aufgelöst wird erst am Ende.`,
      best1:(a)=>`Dein Bestes beim Eintippen: ${a}`,best2:(a)=>`Karte: ${a}`,unknown:v=>`„${v}“ kenne ich nicht.`,have:s=>`${s} hast du schon.`,counts:(v,s)=>`„${v}“ zählt als ${s} ✓`,
      allset:"Alles zugeordnet. Tippe auf „Auflösen“.",again2:"Nochmal antippen ändert eine Zuordnung.",start2:p=>`Tippe ${p?"einen Punkt":"ein Gebiet"} an und wähle den Namen aus der Liste.`,
      cur:s=>`Bisher: ${s}`,mix:(s,g)=>`${s} hieltest du für ${g}`,perfect:n=>`Perfekt, alle ${n}!`,great:"Stark gemacht!",good:"Gut gespielt!",result:"Ergebnis",
      sub1:(n,t)=>`${n} in ${t}`,sub2:t=>`richtig zugeordnet in ${t}`,record:"Neuer Rekord!",missing:"Gefehlt haben: ",mixes:n=>`Verwechslungen (${n}): `,nomix:"Keine einzige Verwechslung!",open:"Nicht zugeordnet: ",
      lg1:["gefunden","gefehlt"],lg2:["richtig","verwechselt","offen"],copied:"Kopiert ✓",copyfail:"Kopieren nicht erlaubt, Text unten markieren",linkfail:"Bitte Link oben markieren",
      shtxt:"Spiel das Geo-Quiz mit mir: USA, Europa und Deutschland",stored:"Name, Bestwerte und Sprache werden nur in deinem Browser gespeichert. Keine Cookies.",infob:"Datenschutz & Lizenzen",wipe:"Lokale Daten löschen",wiped:"Gelöscht ✓"},
  en:{sub:"Pick a way to play.",m1:"Type them",m2:"Label the map",zoomtip:"Zoom with two fingers or the buttons on the map.",name:"Your name",nameph:"for the scorecard",sh1:"Share link",sh2:"Show QR code",quit:"Quit",
      tipfast:"Tip: names that match exactly are taken right away.",solve:"Reveal",holdimg:"Press and hold the image to save or share it.",copyres:"Copy result as text",again:"Play again",home:"Back to menu",shareapp:"Share app",
      back:"Back",filter:"Filter list …",clear:"Remove answer",shtitle:"Share Geo Quiz",copylink:"Copy link",close:"Close",cq:"End the game?",cqt:"Your result so far will be scored.",cont:"Keep playing",
      langbtn:"Deutsch",topic:"Topic",all:"All",zin:"Zoom in",zout:"Zoom out",inp:"Type a name",qr:"QR code for the app",imgalt:"Scorecard with result and map",
      m1t:(n,h)=>`Name as many ${n} as you can. ${h}`,m2t:(p)=>`Tap ${p?"dots":"areas"} on the map and pick the name from the list. Answers are revealed at the end.`,
      best1:(a)=>`Your best typing: ${a}`,best2:(a)=>`Map: ${a}`,unknown:v=>`I don’t know “${v}”.`,have:s=>`You already have ${s}.`,counts:(v,s)=>`“${v}” counts as ${s} ✓`,
      allset:"All placed. Tap “Reveal”.",again2:"Tap again to change an answer.",start2:p=>`Tap ${p?"a dot":"an area"} and pick its name from the list.`,
      cur:s=>`Current: ${s}`,mix:(s,g)=>`You took ${s} for ${g}`,perfect:n=>`Perfect, all ${n}!`,great:"Great job!",good:"Well played!",result:"Result",
      sub1:(n,t)=>`${n} in ${t}`,sub2:t=>`placed correctly in ${t}`,record:"New record!",missing:"Missing: ",mixes:n=>`Mix-ups (${n}): `,nomix:"Not a single mix-up!",open:"Not placed: ",
      lg1:["found","missing"],lg2:["correct","mixed up","open"],copied:"Copied ✓",copyfail:"Copying is blocked, select the text below",linkfail:"Please select the link above",
      shtxt:"Play the Geo Quiz with me: USA, Europe and Germany",stored:"Your name, scores and language are stored only in your browser. No cookies.",infob:"Privacy & licenses",wipe:"Delete local data",wiped:"Deleted ✓"}};
let lang=null;const L=k=>S[lang][k];
const nm=s=>lang==="en"&&ENN[s]||s;
const rl=r=>r.label.split("|")[lang==="en"?1:0];
let topic="us",TP=T.us;

// ---------- name matching ----------
const norm = s=>s.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z]/g,"");
let keys=[];
function buildKeys(){keys=[];for(const s of TP.items){const n=norm(s);keys.push([n,s]);
    for(const a of TP.alias[s]||[])keys.push([norm(a),s]);
    if(ENN[s])keys.push([norm(ENN[s]),s]);
    // umlauts typed without e (Koln, Munster)
    const plain=s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z]/g,"");if(plain!==n)keys.push([plain,s]);
    if(topic==="us"){const v=n.replace(/^north/,"nord").replace(/^south/,"sued").replace(/^new/,"neu");if(v!==n)keys.push([v,s]);}}}
function dist(a,b){
  const m=a.length,n=b.length,d=[];for(let i=0;i<=m;i++){d[i]=[i];}for(let j=0;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){const c=a[i-1]===b[j-1]?0:1;
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);}
  return d[m][n];}
function match(input,live){
  const q=norm(input);if(!q)return null;
  const exact=keys.find(k=>k[0]===q);
  if(live){ // while typing: take only an exact name that is not the start of a longer one (Bremen / Bremerhaven)
    if(!exact||q.length<3&&!(TP.alias[exact[1]]||[]).some(a=>norm(a)===q))return null;
    return keys.some(k=>k[0]!==q&&k[0].startsWith(q)&&k[1]!==exact[1])?null:exact[1];}
  if(exact)return exact[1];
  if(q.length<3)return null;
  const tol=q.length<=5?1:q.length<=9?2:3;
  let best=null,bd=99,tie=false;
  for(const [k,s] of keys){const d=dist(q,k);if(d<bd){bd=d;best=s;tie=false}else if(d===bd&&s!==best)tie=true;}
  return bd<=tol&&!tie?best:null;}

// ---------- map ----------
function drawMap(svg,tp,cls){
  let h="";
  const dots=tp.dots||{};
  h=`<g class="bgs${tp.kind==="shape"?" dim":""}">${(tp.bg||[]).concat(Object.keys(dots).map(s=>tp.shapes[s])).map(d=>`<path class="bg" d="${d}"/>`).join("")}</g>`;
  if(tp.kind==="shape")h+=tp.items.filter(s=>!dots[s]).map(s=>`<path class="${cls}" data-s="${s}" d="${tp.shapes[s]}"/>`).join("")+
    Object.entries(dots).map(([s,[x,y]])=>`<circle class="${cls} pt" data-s="${s}" cx="${x}" cy="${y}" r="5"/>`).join("");
  else h+=
    tp.items.map(s=>`<circle class="${cls} pt" data-s="${s}" cx="${CITY[s][0]}" cy="${CITY[s][1]}" r="5"/>`).join("");
  svg.innerHTML=h+`<g class="lbls"></g>`;
  return Object.fromEntries([...svg.querySelectorAll("[data-s]")].map(p=>[p.dataset.s,p]));}

function makeMap(box,onTap){
  let tp=null,FULL=null,k=1,paths={},svg,lblG,vb,upp=1;
  box.innerHTML=`<svg preserveAspectRatio="xMidYMid meet"></svg>
  <div class="zoom"><button class="sq" data-z="in" data-ia="zin">+</button><button class="sq" data-z="out" data-ia="zout">−</button><span class="regs"></span><button data-z="all" data-i="all">Alles</button></div>`;
  svg=box.querySelector("svg");const regB=box.querySelector('.regs');
  function load(t){tp=t;FULL=[...t.vb];k=FULL[3]/FULL[2];paths=drawMap(svg,t,"st");lblG=svg.querySelector(".lbls");
    regB.innerHTML=(t.regions||[]).map((r,i)=>`<button data-z="reg" data-r="${i}">${rl(r)}</button>`).join("");set(FULL);return paths;}
  const set=v=>{const [X,Y,Wd,H]=FULL;const w=Math.min(Wd,Math.max(Wd/25,v[2])),h=w*k;
    let x=Math.min(Math.max(v[0],X-w*.5),X+Wd-w*.5),y=Math.min(Math.max(v[1],Y-h*.5),Y+H-h*.5);
    vb=[x,y,w,h];svg.setAttribute("viewBox",vb.join(" "));scale();};
  function scale(){const r=svg.getBoundingClientRect();if(!r.width)return;upp=Math.max(vb[2]/r.width,vb[3]/r.height);
    for(const c of Object.values(paths))if(c.tagName==="circle")c.setAttribute("r",(tp.items.length>40&&tp.kind==="point"?5:6.5)*upp);
    for(const t of lblG.children){if(t.dataset.x){t.setAttribute("font-size",12*upp);t.setAttribute("x",+t.dataset.x+9*upp);}else t.setAttribute("font-size",t.dataset.fs);}}
  new ResizeObserver(()=>tp&&scale()).observe(box);
  const zoomAt=(f,cx,cy)=>set([cx-(cx-vb[0])*f,cy-(cy-vb[1])*f,vb[2]*f]);
  const toSvg=(x,y)=>{const p=svg.createSVGPoint();p.x=x;p.y=y;return p.matrixTransform(svg.getScreenCTM().inverse());};
  function fit(R){const rw=box.clientWidth,rh=box.clientHeight;
    const u=Math.max(R[2]/rw,R[3]/rh),w=u/Math.max(1/rw,k/rh);
    set([R[0]+R[2]/2-w/2,R[1]+R[3]/2-w*k/2,w]);}
  box.querySelector(".zoom").addEventListener("click",e=>{const z=e.target.dataset.z;if(!z)return;
    if(z==="all")set(FULL);else if(z==="reg")fit(tp.regions[+e.target.dataset.r].r);
    else zoomAt(z==="in"?.6:1/.6,vb[0]+vb[2]/2,vb[1]+vb[3]/2);});
  const pts=new Map();let start=null,moved=false,pinch=null;
  svg.addEventListener("pointerdown",e=>{svg.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===1){start={x:e.clientX,y:e.clientY,vb:[...vb]};moved=false;}
    if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),vb:[...vb],c:toSvg((a.x+b.x)/2,(a.y+b.y)/2)};moved=true;}});
  svg.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2&&pinch){const [a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);
      vb=[...pinch.vb];zoomAt(pinch.d/d,pinch.c.x,pinch.c.y);}
    else if(pts.size===1&&start&&!pinch){const dx=e.clientX-start.x,dy=e.clientY-start.y;
      if(Math.hypot(dx,dy)>8)moved=true;
      if(moved){const r=svg.getBoundingClientRect(),s=Math.max(start.vb[2]/r.width,start.vb[3]/r.height);set([start.vb[0]-dx*s,start.vb[1]-dy*s,start.vb[2]]);}}});
  const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);
    if(pts.size===0){if(!moved&&onTap){const s=hit(e.clientX,e.clientY);if(s)onTap(s);}start=null;pinch=null;}
    else if(pts.size===1){const [a]=[...pts.values()];start={x:a.x,y:a.y,vb:[...vb]};pinch=null;}};
  svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",e=>{pts.delete(e.pointerId);if(!pts.size){start=null;pinch=null}});
  svg.addEventListener("wheel",e=>{e.preventDefault();const c=toSvg(e.clientX,e.clientY);zoomAt(e.deltaY>0?1.15:1/1.15,c.x,c.y);},{passive:false});
  function at(x,y){const el=document.elementFromPoint(x,y);return el&&el.dataset&&el.dataset.s&&svg.contains(el)?el.dataset.s:null;}
  function hit(x,y){
    if(tp.kind==="point"){const p=toSvg(x,y);let best=null,bd=1e9; // nearest dot within 24px
      for(const s of tp.items){const d=Math.hypot(CITY[s][0]-p.x,CITY[s][1]-p.y);if(d<bd){bd=d;best=s;}}
      return bd/upp<=24?best:null;}
    let s=at(x,y);if(s)return s;
    for(const r of [8,16])for(let i=0;i<8;i++){s=at(x+r*Math.cos(i*Math.PI/4),y+r*Math.sin(i*Math.PI/4));if(s)return s;}return null;}
  function labels(map){ // map: {item: text}
    lblG.innerHTML=Object.entries(map).map(([s,t])=>{
      const el=paths[s];if(el.tagName==="circle"){const cx=el.getAttribute("cx"),cy=el.getAttribute("cy");return `<text class="pl" data-x="${cx}" x="${cx}" y="${cy}">${t}</text>`;}
      const b=paths[s].getBBox();let cx=b.x+b.width/2,cy=b.y+b.height/2;
      if(s==="Florida")cx+=b.width*.2;if(s==="Michigan")cx+=b.width*.15,cy+=b.height*.2;if(s==="Louisiana")cx-=b.width*.15;
      if(s==="Brandenburg")cx-=b.width*.3,cy+=b.height*.15;if(s==="Niedersachsen")cy+=b.height*.15;
      const fs=Math.max(5,Math.min(topic==="bl"?30:13,b.width/2.6));return `<text data-fs="${fs}" x="${cx}" y="${cy}">${t}</text>`;}).join("");
    scale();}
  function labelData(){return [...lblG.children].map(e=>[+e.getAttribute("x"),+e.getAttribute("y"),e.dataset.fs?+e.dataset.fs:0,e.textContent]);}
  return {load,get paths(){return paths},reset:()=>set(FULL),labels,labelData};}

// ---------- shared ----------
let mode=0,timer=null,t0=0,quitFn=null;
const fmt=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
const secs=()=>Math.round((Date.now()-t0)/1000);
function startTimer(el){t0=Date.now();clearInterval(timer);timer=setInterval(()=>$(el).textContent=fmt(secs()),500);}
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on",s.id===id));scrollTo(0,0);}
const store={get(k,d){try{return JSON.parse(localStorage.getItem("usq_"+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem("usq_"+k,JSON.stringify(v))}catch(e){}}};
const bestKey=m=>"best"+m+(topic==="us"?"":"_"+topic);
$("pname").value=store.get("name","");
$("pname").addEventListener("input",()=>store.set("name",$("pname").value.trim()));
function renderBest(){const N=TP.items.length,b1=store.get(bestKey(1),null),b2=store.get(bestKey(2),null),p=[];
  if(b1)p.push(L("best1")(`${b1.n}/${N} · ${fmt(b1.t)}`));
  if(b2)p.push(L("best2")(`${b2.n}/${N} · ${fmt(b2.t)}`));
  $("best").textContent=p.join(" · ");}
document.querySelectorAll("[data-quit]").forEach(b=>b.onclick=()=>$("confirm").classList.add("on"));
$("cno").onclick=()=>$("confirm").classList.remove("on");
$("cyes").onclick=()=>{$("confirm").classList.remove("on");quitFn&&quitFn();};

// ---------- start screen ----------
function topicButtons(){$("topics").innerHTML=Object.entries(T).map(([k,t])=>`<button data-t="${k}" role="radio">${t.tx[lang].label}</button>`).join("");}
function setTopic(k){topic=T[k]?k:"us";TP=T[topic];Object.assign(TP,TP.tx[lang]);store.set("topic",topic);
  for(const b of $("topics").children){const on=b.dataset.t===topic;b.classList.toggle("on",on);b.setAttribute("aria-checked",on);}
  $("stitle").textContent=TP.title;$("sintro").textContent=TP.intro+" "+L("sub");
  $("m1t").textContent=L("m1t")(TP.noun,TP.hint);
  $("m2t").textContent=L("m2t")(TP.kind==="point");
  $("credit").textContent=TP.credit;
  const sm=$("startmap");sm.setAttribute("viewBox",TP.vb.join(" "));drawMap(sm,TP,"");
  sm.classList.toggle("tall",TP.vb[3]>TP.vb[2]*.9);sm.classList.toggle("dimbg",TP.kind==="shape");
  buildKeys();renderBest();}
$("topics").addEventListener("click",e=>{const k=e.target.dataset.t;if(k)setTopic(k);});

// ---------- variant 1: type ----------
const m1=makeMap($("g1map"),null);
let found=new Set();
function g1start(){mode=1;found=new Set();m1.load(TP);m1.labels({});
  $("g1N").textContent=TP.items.length;$("g1n").textContent=0;$("g1t").textContent="0:00";$("g1in").value="";
  $("g1in").placeholder=TP.ph;renderList(null);
  $("g1fb").className="fb info";$("g1fb").textContent=L("tipfast");
  show("g1");m1.reset();startTimer("g1t");quitFn=g1end;setTimeout(()=>$("g1in").focus(),50);}
function renderList(fresh,missing){
  const all=[...found].map(s=>[s,s===fresh?"new":""]);
  if(missing)for(const s of missing)all.push([s,"miss"]);
  all.sort((a,b)=>byNm(a[0],b[0]));let F="",h="";
  for(const [s,c] of all){const n=nm(s);if(n[0]!==F){F=n[0];h+=`<div class="letter">${F}</div>`;}h+=`<span class="chip ${c}">${n}</span>`;}
  $("g1list").innerHTML=h;}
function take(s){found.add(s);m1.paths[s].classList.add("found");$("g1n").textContent=found.size;renderList(s);
  if(TP.kind==="point")m1.labels(Object.fromEntries([...found].map(x=>[x,nm(x)])));
  $("g1in").value="";if(found.size===TP.items.length)g1end();}
function g1try(live){const v=$("g1in").value;const s=match(v,live);const fb=$("g1fb");
  if(!s){if(!live&&norm(v).length){fb.className="fb bad";fb.textContent=L("unknown")(v.trim());}return;}
  if(found.has(s)){fb.className="fb info";fb.textContent=L("have")(nm(s));$("g1in").value="";return;}
  fb.className="fb ok";fb.textContent=norm(v)===norm(nm(s))?`${nm(s)} ✓`:L("counts")(v.trim(),nm(s));take(s);}
$("g1in").addEventListener("input",()=>g1try(true));
$("g1form").addEventListener("submit",e=>{e.preventDefault();g1try(false);$("g1in").focus();});
function g1end(){clearInterval(timer);const t=secs();const miss=TP.items.filter(s=>!found.has(s)).sort(byNm).map(nm);
  finish({mode:1,n:found.size,t,miss,colors:Object.fromEntries(TP.items.map(s=>[s,found.has(s)?"ok":"miss"]))});}

// ---------- variant 2: tap, pick the name ----------
const m2=makeMap($("g2map"),tap2);
let guess={},cur=null;
function g2start(){mode=2;guess={};cur=null;m2.load(TP);m2.labels({});
  $("g2N").textContent=TP.items.length;$("g2t").textContent="0:00";g2count();show("g2");m2.reset();startTimer("g2t");quitFn=g2end;}
function g2count(){const n=Object.keys(guess).length,N=TP.items.length;$("g2n").textContent=n;
  $("g2fb").className="fb info";$("g2fb").textContent=n===N?L("allset"):n?L("again2"):L("start2")(TP.kind==="point");
  $("g2done").classList.toggle("pri",n===N);}
function paint2(){for(const [k,p] of Object.entries(m2.paths))p.setAttribute("class","st"+(p.tagName==="circle"?" pt":"")+(k===cur?" show":guess[k]?" set":""));}
function tap2(s){if(mode!==2)return;cur=s;paint2();
  const used=new Set(Object.values(guess));
  const left=TP.items.filter(n=>!used.has(n)||n===guess[s]).sort(byNm);
  $("pkhead").textContent=guess[s]?L("cur")(nm(guess[s])):TP.q;
  $("pkclear").hidden=!guess[s];$("pkfilter").value="";
  $("pklist").innerHTML=left.map(n=>`<button data-n="${n}" class="${n===guess[s]?"pri":""}">${nm(n)}</button>`).join("");
  $("picker").classList.add("on");$("pklist").scrollTop=0;}
function closePick(){$("picker").classList.remove("on");cur=null;paint2();}
const lab2=()=>m2.labels(Object.fromEntries(Object.entries(guess).map(([k,n])=>[k,TP.kind==="point"?nm(n):TP.abbr[n]])));
$("pklist").addEventListener("click",e=>{const n=e.target.dataset&&e.target.dataset.n;if(!n||!cur)return;
  guess[cur]=n;lab2();g2count();closePick();});
$("pkclear").onclick=()=>{delete guess[cur];lab2();g2count();closePick();};
$("pkclose").onclick=closePick;
$("picker").addEventListener("click",e=>{if(e.target.id==="picker")closePick();});
$("pkfilter").addEventListener("input",()=>{const q=norm($("pkfilter").value);
  for(const b of $("pklist").children)b.hidden=q&&!norm(b.dataset.n).includes(q)&&!norm(nm(b.dataset.n)).includes(q);});
$("g2done").onclick=()=>{if(Object.keys(guess).length<TP.items.length)$("confirm").classList.add("on");else g2end();};
function g2end(){clearInterval(timer);closePick();const t=secs();
  const ok=TP.items.filter(s=>guess[s]===s).length;
  const mix=TP.items.filter(s=>guess[s]&&guess[s]!==s).map(s=>L("mix")(nm(s),nm(guess[s])));
  const open=TP.items.filter(s=>!guess[s]).sort(byNm).map(nm);
  finish({mode:2,n:ok,t,done:Object.keys(guess).length,miss:[],mix,open,lbl:TP.kind==="shape"?m2.labelData():null,
    colors:Object.fromEntries(TP.items.map(s=>[s,guess[s]===s?"ok":guess[s]?"miss":"none"]))});}

// ---------- result / scorecard ----------
let last=null;
function finish(r){mode=0;last=r;const name=$("pname").value.trim(),N=TP.items.length;
  const key=bestKey(r.mode),b=store.get(key,null);const better=!b||r.n>b.n||(r.n===b.n&&r.t<b.t);
  const record=better&&(r.mode===1||r.done===N);if(record)store.set(key,{n:r.n,t:r.t});renderBest();
  const modeTxt=TP.label+" · "+L(r.mode===1?"m1":"m2");
  $("rtitle").textContent=r.n===N?L("perfect")(N):r.n>=N*.8?L("great"):r.n>=N/2?L("good"):L("result");
  const sub=r.mode===1?L("sub1")(TP.noun,fmt(r.t)):L("sub2")(fmt(r.t));
  $("rtext").textContent=`Geo-Quiz: ${modeTxt}${name?" · "+name:""}\n${r.n}/${N} ${sub}${record&&b?"\n"+L("record"):""}`;
  $("rmissed").textContent=r.mode===1?(r.miss.length?L("missing")+r.miss.join(", "):""):
    [r.mix.length?L("mixes")(r.mix.length)+r.mix.join(" · ")+".":L("nomix"),r.open.length?L("open")+r.open.join(", "):""].filter(Boolean).join("\n\n");
  $("rimg").src=card(r,name,modeTxt,sub,N);show("res");}
function card(r,name,modeTxt,sub,N){
  const W=1080,H=1080,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  x.fillStyle="#1f4ed8";x.fillRect(0,0,W,H);
  x.fillStyle="#fff";x.font="800 64px Archivo, Inter, sans-serif";x.fillText("Geo-Quiz",64,120);
  const tall=TP.vb[3]>TP.vb[2];
  x.font="600 34px Inter, sans-serif";x.globalAlpha=.85;
  const ml=tall?modeTxt.split(" · "):[modeTxt];ml.forEach((t,i)=>x.fillText(t,64,176+i*44));
  if(name){x.font="600 30px Inter, sans-serif";x.fillText(name,64,176+ml.length*44+2);}x.globalAlpha=1;
  x.font="800 200px Archivo, Inter, sans-serif";x.fillText(String(r.n),56,440);
  const nw=x.measureText(String(r.n)).width;x.font="800 80px Archivo, Inter, sans-serif";x.globalAlpha=.7;x.fillText("/"+N,72+nw,440);x.globalAlpha=1;
  x.font="600 34px Inter, sans-serif";x.fillText(sub,64,496);
  // map box: below on wide maps, right side on tall maps
  let box=[48,510,984,520];
  if(tall){const bw=476,bh=(bw-48)/TP.vb[2]*TP.vb[3]+48;box=[W-56-bw,(H-bh)/2,bw,bh];}
  x.fillStyle="#fff";roundRect(x,...box,28);x.fill();
  const [VX,VY,VW,VH]=TP.vb,s=Math.min((box[2]-48)/VW,(box[3]-48)/VH);
  x.save();x.translate(box[0]+(box[2]-VW*s)/2-VX*s,box[1]+(box[3]-VH*s)/2-VY*s);x.scale(s,s);
  const col={ok:"#17a05d",miss:"#e5483b",none:"#c4cad6"};
  x.lineWidth=1.2/s*.9;x.strokeStyle="#fff";x.lineJoin="round";
  x.fillStyle="#e7eaf0";for(const d of TP.bg||[]){const p=new Path2D(d);x.fill(p);x.stroke(p);}
  if(TP.kind==="shape"){const dots=TP.dots||{};
    for(const st of TP.items){const p=new Path2D(TP.shapes[st]);x.fillStyle=dots[st]?"#e7eaf0":col[r.colors[st]];x.fill(p);x.stroke(p);}
    x.lineWidth=1.5/s;for(const [st,[dx,dy]] of Object.entries(dots)){x.beginPath();x.arc(dx,dy,6/s*1.6,0,7);x.fillStyle=col[r.colors[st]];x.fill();x.stroke();}
    if(r.lbl){x.fillStyle="#fff";x.textAlign="center";x.textBaseline="middle";
      for(const [lx,ly,fs,t] of r.lbl){if(!fs)continue;x.font=`700 ${Math.min(topic==="bl"?26:16,fs*1.5)}px Inter, sans-serif`;x.fillText(t,lx,ly);}x.textAlign="left";x.textBaseline="alphabetic";}}
  else{const rr=(N>40?4.5:6)/s*1.8;x.strokeStyle="#fff";x.lineWidth=1.5/s;
    for(const st of TP.items){x.beginPath();x.arc(CITY[st][0],CITY[st][1],rr,0,7);x.fillStyle=col[r.colors[st]];x.fill();x.stroke();}}
  x.restore();
  x.font="400 24px Inter, sans-serif";x.fillStyle="#ffffffcc";
  x.fillText(new Date().toLocaleDateString(lang==="en"?"en-GB":"de-DE"),64,1040);
  const l1=L("lg1"),l2=L("lg2"),lg=r.mode===1?[["#17a05d",l1[0]],["#e5483b",l1[1]]]:[["#17a05d",l2[0]],["#e5483b",l2[1]],["#c4cad6",l2[2]]];
  if(tall){let ly=580;for(const [cc,t] of lg){x.fillStyle=cc;x.fillRect(64,ly-18,22,22);x.fillStyle="#ffffffcc";x.fillText(t,98,ly);ly+=40;}}
  else{let lx=W-64;x.textAlign="right";for(const [cc,t] of [...lg].reverse()){x.fillText(t,lx,1062);lx-=x.measureText(t).width+12;x.fillStyle=cc;x.fillRect(lx-20,1044,20,20);x.fillStyle="#ffffffcc";lx-=40;}x.textAlign="left";}
  return c.toDataURL("image/png");}
function roundRect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
$("rcopy").onclick=async()=>{try{await navigator.clipboard.writeText($("rtext").textContent);$("rcopy").textContent=L("copied");}
  catch(e){$("rcopy").textContent=L("copyfail");}setTimeout(()=>$("rcopy").textContent=L("copyres"),2500);};
$("ragain").onclick=()=>last&&last.mode===1?g1start():g2start();
$("rhome").onclick=()=>show("start");
// ---------- share the app ----------
let TOP=true;try{TOP=window.top===window.self}catch(e){TOP=false}
const ONWEB=TOP&&/^https?:$/.test(location.protocol); // eigenes Hosting (z. B. GitHub Pages); im Claude-Artefakt läuft die App in einem Rahmen
const APP=ONWEB?location.origin+location.pathname.replace(/index\.html$/,""):"https://claude.ai/artifact/SXrzQ652Cczv7dfB6Zpcon";
$("shlink").textContent=APP;
try{const q=qrcode(0,"M");q.addData(APP);q.make();const n=q.getModuleCount();let d="";
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+2},${r+2}h1v1h-1z`;
  $("qrbox").innerHTML=`<svg viewBox="0 0 ${n+4} ${n+4}" shape-rendering="crispEdges"><rect width="${n+4}" height="${n+4}" fill="#fff"/><path fill="#000" d="${d}"/></svg>`;}catch(e){}
if(ONWEB&&"serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
$("infob").onclick=()=>$("info").classList.add("on");
$("infoclose").onclick=()=>$("info").classList.remove("on");
$("info").addEventListener("click",e=>{if(e.target.id==="info")$("info").classList.remove("on");});
$("wipe").onclick=()=>{try{for(const k of Object.keys(localStorage))if(k.startsWith("usq_"))localStorage.removeItem(k);}catch(e){}
  $("pname").value="";renderBest();$("wipe").textContent=L("wiped");};
function shareLinks(){$("shwa").href="https://wa.me/?text="+encodeURIComponent(L("shtxt")+" "+APP);
$("shtg").href="https://t.me/share/url?url="+encodeURIComponent(APP)+"&text="+encodeURIComponent(L("shtxt"));}
const openShare=()=>$("share").classList.add("on");
async function shareLink(){try{await navigator.share({title:"Geo-Quiz",text:L("shtxt"),url:APP});}catch(e){if(e&&e.name==="AbortError")return;openShare();}}
$("sh1").onclick=()=>navigator.share?shareLink():openShare();
$("sh2").onclick=openShare;$("rshare").onclick=openShare;
$("shclose").onclick=()=>$("share").classList.remove("on");
$("share").addEventListener("click",e=>{if(e.target.id==="share")$("share").classList.remove("on");});
$("shcopy").onclick=async()=>{try{await navigator.clipboard.writeText(APP);$("shcopy").textContent=L("copied");}
  catch(e){$("shcopy").textContent=L("linkfail");}setTimeout(()=>$("shcopy").textContent=L("copylink"),2500);};
$("m1").onclick=g1start;$("m2").onclick=g2start;
// ---------- language ----------
function setLang(l){lang=l==="en"?"en":"de";document.documentElement.lang=lang;
  for(const e of document.querySelectorAll("[data-i]"))e.textContent=L(e.dataset.i);
  for(const e of document.querySelectorAll("[data-ip]"))e.placeholder=L(e.dataset.ip);
  for(const e of document.querySelectorAll("[data-ia]"))e.setAttribute("aria-label",L(e.dataset.ia));
  for(const e of document.querySelectorAll("[data-ialt]"))e.alt=L(e.dataset.ialt);
  for(const e of document.querySelectorAll('[data-z="reg"]'))e.textContent=rl((T[topic].regions||[])[+e.dataset.r]||{label:"|"});
  for(const e of document.querySelectorAll("[data-lang]"))e.hidden=e.dataset.lang!==lang;
  shareLinks();topicButtons();setTopic(topic);}
$("langb").onclick=()=>{const l=lang==="de"?"en":"de";store.set("lang",l);setLang(l);};
topic=T[store.get("topic","us")]?store.get("topic","us"):"us";
setLang(store.get("lang",null)||((navigator.language||"").toLowerCase().startsWith("de")?"de":"en"));
}
