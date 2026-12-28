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
const RUHR={label:"Ruhrgebiet|Ruhr area",r:[36,348,100,72]};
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
// ---------- capitals and flags ----------
// [Deutsch, Englisch, weitere gültige Schreibweisen]
const CAP={
 us:{"Alabama":["Montgomery"],"Alaska":["Juneau"],"Arizona":["Phoenix"],"Arkansas":["Little Rock"],"California":["Sacramento"],"Colorado":["Denver"],"Connecticut":["Hartford"],"Delaware":["Dover"],"Florida":["Tallahassee"],"Georgia":["Atlanta"],"Hawaii":["Honolulu"],"Idaho":["Boise"],"Illinois":["Springfield"],"Indiana":["Indianapolis"],"Iowa":["Des Moines"],"Kansas":["Topeka"],"Kentucky":["Frankfort"],"Louisiana":["Baton Rouge"],"Maine":["Augusta"],"Maryland":["Annapolis"],"Massachusetts":["Boston"],"Michigan":["Lansing"],"Minnesota":["Saint Paul","Saint Paul","St. Paul","Sankt Paul"],"Mississippi":["Jackson"],"Missouri":["Jefferson City"],"Montana":["Helena"],"Nebraska":["Lincoln"],"Nevada":["Carson City"],"New Hampshire":["Concord"],"New Jersey":["Trenton"],"New Mexico":["Santa Fe"],"New York":["Albany"],"North Carolina":["Raleigh"],"North Dakota":["Bismarck"],"Ohio":["Columbus"],"Oklahoma":["Oklahoma City"],"Oregon":["Salem"],"Pennsylvania":["Harrisburg"],"Rhode Island":["Providence"],"South Carolina":["Columbia"],"South Dakota":["Pierre"],"Tennessee":["Nashville"],"Texas":["Austin"],"Utah":["Salt Lake City"],"Vermont":["Montpelier"],"Virginia":["Richmond"],"Washington":["Olympia"],"West Virginia":["Charleston"],"Wisconsin":["Madison"],"Wyoming":["Cheyenne"]},
 bl:{"Baden-Württemberg":["Stuttgart"],"Bayern":["München","Munich"],"Berlin":["Berlin"],"Brandenburg":["Potsdam"],"Bremen":["Bremen"],"Hamburg":["Hamburg"],"Hessen":["Wiesbaden"],"Niedersachsen":["Hannover","Hanover"],"Mecklenburg-Vorpommern":["Schwerin"],"Nordrhein-Westfalen":["Düsseldorf","Düsseldorf","Dusseldorf"],"Rheinland-Pfalz":["Mainz","Mainz","Mayence"],"Saarland":["Saarbrücken"],"Sachsen":["Dresden"],"Sachsen-Anhalt":["Magdeburg"],"Schleswig-Holstein":["Kiel"],"Thüringen":["Erfurt"]},
 eu:{"Albanien":["Tirana","Tirana","Tiranë"],"Andorra":["Andorra la Vella"],"Österreich":["Wien","Vienna"],"Belarus":["Minsk"],"Belgien":["Brüssel","Brussels","Bruxelles","Brussel"],"Bosnien und Herzegowina":["Sarajevo"],"Bulgarien":["Sofia","Sofia","Sofija"],"Kroatien":["Zagreb","Zagreb","Agram"],"Zypern":["Nikosia","Nicosia","Lefkosia"],"Tschechien":["Prag","Prague","Praha"],"Dänemark":["Kopenhagen","Copenhagen","København"],"Estland":["Tallinn","Tallinn","Reval"],"Finnland":["Helsinki"],"Frankreich":["Paris"],"Deutschland":["Berlin"],"Griechenland":["Athen","Athens","Athina"],"Ungarn":["Budapest"],"Island":["Reykjavík"],"Irland":["Dublin"],"Italien":["Rom","Rome","Roma"],"Kosovo":["Pristina","Pristina","Prishtina","Priština","Prishtinë"],"Lettland":["Riga"],"Liechtenstein":["Vaduz"],"Litauen":["Vilnius","Vilnius","Wilna"],"Luxemburg":["Luxemburg","Luxembourg"],"Nordmazedonien":["Skopje"],"Malta":["Valletta","Valletta","Valetta"],"Moldau":["Chișinău","Chișinău","Kischinau","Chisinau","Kischinjow"],"Monaco":["Monaco"],"Montenegro":["Podgorica"],"Niederlande":["Amsterdam"],"Norwegen":["Oslo"],"Polen":["Warschau","Warsaw","Warszawa"],"Portugal":["Lissabon","Lisbon","Lisboa"],"Rumänien":["Bukarest","Bucharest","București"],"Russland":["Moskau","Moscow","Moskva"],"San Marino":["San Marino"],"Serbien":["Belgrad","Belgrade","Beograd"],"Slowakei":["Bratislava","Bratislava","Pressburg"],"Slowenien":["Ljubljana","Ljubljana","Laibach"],"Spanien":["Madrid"],"Schweden":["Stockholm"],"Schweiz":["Bern","Bern","Berne"],"Türkei":["Ankara"],"Ukraine":["Kyjiw","Kyiv","Kiew","Kiev","Kijew"],"Vereinigtes Königreich":["London"],"Vatikanstadt":["Vatikanstadt","Vatican City","Vatikan","Vatican"]}};
const FLAG={};const flagUri=c=>{const v=window.FLAGS[c.toLowerCase()];return v.startsWith("data:")?v:"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(v);};
for(const [s,c] of Object.entries(EU.abbr))FLAG[s]=flagUri(c);
T.us.tx.de.vlabel="Staaten";T.us.tx.en.vlabel="States";T.bl.tx.de.vlabel="Länder";T.bl.tx.en.vlabel="States";T.eu.tx.de.vlabel="Länder";T.eu.tx.en.vlabel="Countries";
const derive=(b,k,extra,tx)=>{T[b+"_"+k]=Object.assign({},T[b],{base:b,v:k,tx},extra);};
derive("us","cap",{cap:CAP.us},{
  de:{label:"USA · Hauptstädte",vlabel:"Hauptstädte",title:"Die 50 Hauptstädte der USA",intro:"Von Montgomery bis Cheyenne: Kennst du alle Hauptstädte der US-Staaten?",ph:"Hauptstadt eintippen …",noun:"Hauptstädte",hint:"Jede gefundene Hauptstadt färbt ihren Staat grün. Tippfehler zählen.",credit:T.us.tx.de.credit},
  en:{label:"USA · Capitals",vlabel:"Capitals",title:"The 50 US state capitals",intro:"From Montgomery to Cheyenne: do you know every state capital?",ph:"Type a capital …",noun:"capitals",hint:"Each capital you find turns its state green. Typos count.",credit:T.us.tx.en.credit}});
derive("bl","cap",{cap:CAP.bl},{
  de:{label:"Bundesländer · Hauptstädte",vlabel:"Hauptstädte",title:"Die 16 Landeshauptstädte",intro:"Von Kiel bis München: Wo regieren die Länder?",ph:"Hauptstadt eintippen …",noun:"Landeshauptstädte",hint:"Jede gefundene Hauptstadt färbt ihr Land grün. Tippfehler zählen, englische Namen wie Munich auch.",credit:T.bl.tx.de.credit},
  en:{label:"German states · Capitals",vlabel:"Capitals",title:"The 16 German state capitals",intro:"From Kiel to Munich: where are the state governments?",ph:"Type a capital …",noun:"capitals",hint:"Each capital you find turns its state green. Typos count, and so do German names like München.",credit:T.bl.tx.en.credit}});
derive("eu","cap",{cap:CAP.eu},{
  de:{label:"Europa · Hauptstädte",vlabel:"Hauptstädte",title:"Die 47 Hauptstädte Europas",intro:"Von Reykjavík bis Ankara: Kennst du alle Hauptstädte?",ph:"Hauptstadt eintippen …",noun:"Hauptstädte",hint:"Jede gefundene Hauptstadt färbt ihr Land grün. Tippfehler zählen, englische und örtliche Namen wie Warsaw oder Praha auch.",credit:"Kartendaten: Natural Earth über world-atlas. Für die Niederlande zählt Amsterdam (Regierungssitz ist Den Haag), für die Schweiz die Bundesstadt Bern."},
  en:{label:"Europe · Capitals",vlabel:"Capitals",title:"The 47 capitals of Europe",intro:"From Reykjavík to Ankara: do you know every capital?",ph:"Type a capital …",noun:"capitals",hint:"Each capital you find turns its country green. Typos count, and so do German and local names like Warschau or Praha.",credit:"Map data: Natural Earth via world-atlas. For the Netherlands Amsterdam counts (the government sits in The Hague), for Switzerland the federal city of Bern."}});
derive("eu","flag",{flag:true},{
  de:{label:"Europa · Flaggen",vlabel:"Flaggen",title:"Die 47 Flaggen Europas",intro:"Rot-weiß-rot oder rot-weiß-rot? Erkennst du alle Flaggen?",ph:"Land eintippen …",noun:"Länder",hint:"",credit:"Flaggen: flag-icons (MIT-Lizenz), alle im Format 4:3. Kartendaten: Natural Earth über world-atlas."},
  en:{label:"Europe · Flags",vlabel:"Flags",title:"The 47 flags of Europe",intro:"Red-white-red or red-white-red? Can you tell every flag?",ph:"Type a country …",noun:"countries",hint:"",credit:"Flags: flag-icons (MIT license), all shown as 4:3. Map data: Natural Earth via world-atlas."}});
// ---------- world by continent ----------
const WD=window.WORLD;
for(const [k,v] of Object.entries(WD.names))ENN[k]=v[0];
const WAL=Object.assign({},EUAL,WD.names),WCAP=Object.assign({},WD.cap,CAP.eu);
const CONT={af:["Afrika","Africa"],as:["Asien","Asia"],na:["Nord- und Mittelamerika","North and Central America"],sa:["Südamerika","South America"],oc:["Ozeanien","Oceania"],all:["die ganze Welt","the whole world"]};
const CONTB={af:["Afrika","Africa"],as:["Asien","Asia"],na:["Nordamerika","North America"],sa:["Südamerika","South America"],oc:["Ozeanien","Oceania"],all:["Alle","All"]};
const WNOTE={as:["Russland und die Türkei zählen zu Europa, Georgien, Armenien, Aserbaidschan und Kasachstan zu Asien. ","Russia and Turkey count as Europe, Georgia, Armenia, Azerbaijan and Kazakhstan as Asia. "],
  na:["Mittelamerika und die Karibik gehören dazu. Grönland gehört zu Dänemark und zählt nicht mit. ","Central America and the Caribbean are included. Greenland belongs to Denmark and does not count. "],
  all:["Gezählt werden die 193 UN-Mitglieder, der Vatikan und das Kosovo. ","Counted are the 193 UN members, Vatican City and Kosovo. "]};
for(const [c,[cd,ce]] of Object.entries(CONT)){const m=WD.maps[c],k="w_"+c,items=Object.keys(m.abbr).sort(byName),N=items.length;
  for(const [s,code] of Object.entries(m.abbr))FLAG[s]=FLAG[s]||flagUri(code);
  const all=c==="all",nt=WNOTE[c]||["",""];
  const crd=[`Kartendaten: Natural Earth über world-atlas, Grenzen vereinfacht. ${nt[0]}Kleine Länder sind als Punkte eingezeichnet.`,`Map data: Natural Earth via world-atlas, borders simplified. ${nt[1]}Small countries are shown as dots.`];
  const ttl=(de,en)=>[all?`Alle ${N} ${de} der Welt`:`${cd}: alle ${N} ${de}`,all?`All ${N} ${en} of the world`:`${ce}: all ${N} ${en}`];
  const lab=[`Welt · ${CONTB[c][0]}`,`World · ${CONTB[c][1]}`];
  const t1=ttl("Länder","countries"),t2=ttl("Hauptstädte","capitals"),t3=ttl("Flaggen","flags");
  T[k]={kind:"shape",group:"world",cont:c,shapes:m.shapes,dots:m.dots,bg:m.bg,items,vb:m.vb,regions:m.regions,abbr:m.abbr,alias:WAL,
    tx:{de:{label:lab[0],vlabel:"Länder",title:t1[0],intro:all?"Einmal um die Welt.":`Wie gut kennst du ${cd}?`,ph:"Land eintippen …",noun:"Länder",q:"Welches Land ist das?",hint:"Tippfehler zählen, englische Namen auch.",credit:crd[0]},
        en:{label:lab[1],vlabel:"Countries",title:t1[1],intro:all?"Once around the world.":`How well do you know ${ce}?`,ph:"Type a country …",noun:"countries",q:"Which country is this?",hint:"Typos count, and so do German names.",credit:crd[1]}}};
  derive(k,"cap",{cap:WCAP},{
    de:{label:lab[0]+" · Hauptstädte",vlabel:"Hauptstädte",title:t2[0],intro:all?"Von Abuja bis Wellington.":`Kennst du alle Hauptstädte in ${cd}?`,ph:"Hauptstadt eintippen …",noun:"Hauptstädte",hint:"Jede gefundene Hauptstadt färbt ihr Land grün. Tippfehler zählen, englische und örtliche Namen auch.",credit:crd[0]+" Bei Ländern mit mehreren Hauptstädten zählen alle, etwa Pretoria, Kapstadt und Bloemfontein. Für Israel zählt Jerusalem und auch Tel Aviv."},
    en:{label:lab[1]+" · Capitals",vlabel:"Capitals",title:t2[1],intro:all?"From Abuja to Wellington.":`Do you know every capital in ${ce}?`,ph:"Type a capital …",noun:"capitals",hint:"Each capital you find turns its country green. Typos count, and so do German and local names.",credit:crd[1]+" Where a country has several capitals, all count, e.g. Pretoria, Cape Town and Bloemfontein. For Israel both Jerusalem and Tel Aviv count."}});
  derive(k,"flag",{flag:true},{
    de:{label:lab[0]+" · Flaggen",vlabel:"Flaggen",title:t3[0],intro:"Erkennst du sie alle?",ph:"Land eintippen …",noun:"Länder",hint:"",credit:"Flaggen: flag-icons (MIT-Lizenz), alle im Format 4:3. "+crd[0]},
    en:{label:lab[1]+" · Flags",vlabel:"Flags",title:t3[1],intro:"Can you tell them all?",ph:"Type a country …",noun:"countries",hint:"",credit:"Flags: flag-icons (MIT license), all shown as 4:3. "+crd[1]}});}
// ---------- rivers, mountains, seas ----------
{const NT=window.NAT;for(const m of ["eu","de"])Object.assign(ENN,NT[m].en);
 const NAL={"Adriatisches Meer":["Adria"],"Ägäisches Meer":["Ägäis","Aegean"],"Atlantischer Ozean":["Atlantik","Atlantic"],"Ärmelkanal":["Kanal","Channel","La Manche"],"Europäisches Nordmeer":["Nordmeer","Norwegische See"],"Kaspisches Meer":["Kaspisee"],
  "Skandinavisches Gebirge":["Skanden","Skandinavische Gebirge"],"Dinarisches Gebirge":["Dinariden","Dinarische Alpen"],"Apennin":["Apenninen","Appennin"],"Kaukasus":["Caucasus Mountains"],"Grampian Mountains":["Grampians","Schottisches Hochland"],"Ural":["Uralgebirge"],
  "Themse":["Thames"],"Weichsel":["Wisla","Wisła"],"Memel":["Neman","Nemunas"],"Düna":["Daugava","Dvina"],"Dnister":["Dnjestr","Dniester","Dnestr"],"Dnepr":["Dnipro","Dnjepr"],"Wolga":["Volga"],"Rhône":["Rhone"],"Tajo":["Tejo","Tagus"],"Tiber":["Tevere"],"Duero":["Douro"],
  "Mosel":["Moselle"],"Neiße":["Neisse","Lausitzer Neiße"],"Mulde":["Zwickauer Mulde"],"Alpen":["Bayerische Alpen","Alps"],"Bayerischer Wald":["Böhmerwald"],"Schwäbische Alb":["Schwäbischer Jura"],"Bodensee":["Lake Constance"]};
 const mk2=(b,m,tx)=>{const G=window.NAT[m].geo,items=Object.keys(G).sort(byName);
   derive(b,"nat",{kind:"geo",geo:G,items,bg:b==="eu"?EU.bg.concat(Object.values(EU.shapes)):Object.values(DED.states),dots:{},abbr:{},alias:NAL},tx);};
 mk2("eu","eu",{de:{label:"Europa · Flüsse, Berge, Meere",vlabel:"Flüsse, Berge, Meere",title:"Flüsse, Gebirge und Meere Europas",intro:"Von der Wolga bis zur Biskaya: 22 Flüsse, 17 Gebirge und 21 Meere.",ph:"Fluss, Gebirge oder Meer …",noun:"Namen",q:"Was ist das?",hint:"Tippfehler zählen, englische Namen auch.",credit:"Kartendaten: Natural Earth (gemeinfrei). Flüsse und Gebirge vereinfacht; Gebirge als ungefähre Flächen."},
   en:{label:"Europe · Rivers, mountains, seas",vlabel:"Rivers, mountains, seas",title:"Rivers, mountains and seas of Europe",intro:"From the Volga to the Bay of Biscay: 22 rivers, 17 mountain ranges and 21 seas.",ph:"River, range or sea …",noun:"names",q:"What is this?",hint:"Typos count, and so do German names.",credit:"Map data: Natural Earth (public domain). Rivers and ranges simplified; ranges as rough areas."}});
 mk2("bl","de",{de:{label:"Deutschland · Flüsse, Berge, Seen",vlabel:"Flüsse, Berge, Seen",title:"Flüsse, Gebirge, Meere und Seen Deutschlands",intro:"20 Flüsse, 18 Gebirge, Nord- und Ostsee und 7 Seen.",ph:"Fluss, Gebirge, Meer oder See …",noun:"Namen",q:"Was ist das?",hint:"Tippfehler zählen, englische Namen auch.",credit:"Kartendaten: svg-maps/germany (CC BY 4.0) und Natural Earth (gemeinfrei). Gebirge sind als Punkte an ihrer ungefähren Mitte eingezeichnet."},
   en:{label:"Germany · Rivers, mountains, lakes",vlabel:"Rivers, mountains, lakes",title:"Rivers, mountains, seas and lakes of Germany",intro:"20 rivers, 18 mountain ranges, the North and Baltic Sea and 7 lakes.",ph:"River, range, sea or lake …",noun:"names",q:"What is this?",hint:"Typos count, and so do German names.",credit:"Map data: svg-maps/germany (CC BY 4.0) and Natural Earth (public domain). Ranges are marked with a dot at their rough center."}});}
// ---------- Austria and Switzerland ----------
const DA=window.DACH;
// Kürzel: [Name, Englisch, Hauptstadt DE, Hauptstadt EN, weitere Namen des Gebiets, weitere Namen der Hauptstadt]
const ATD={"1":["Burgenland","Burgenland","Eisenstadt","Eisenstadt",["Bgld"],[]],"2":["Kärnten","Carinthia","Klagenfurt","Klagenfurt",["Ktn","Kaernten"],["Klagenfurt am Wörthersee"]],
 "3":["Niederösterreich","Lower Austria","St. Pölten","Sankt Pölten",["NÖ","NOE","Niederoesterreich"],["Sankt Pölten","Saint Pölten","St Poelten"]],"4":["Oberösterreich","Upper Austria","Linz","Linz",["OÖ","OOE","Oberoesterreich"],[]],
 "5":["Salzburg","Salzburg","Salzburg","Salzburg",["Sbg"],[]],"6":["Steiermark","Styria","Graz","Graz",["Stmk"],[]],"7":["Tirol","Tyrol","Innsbruck","Innsbruck",[],[]],
 "8":["Vorarlberg","Vorarlberg","Bregenz","Bregenz",["Vbg"],[]],"9":["Wien","Vienna","Wien","Vienna",[],[]]};
const CHD={ZH:["Zürich","Zurich","Zürich","Zurich",[],[]],BE:["Bern","Bern","Bern","Bern",["Berne"],["Berne"]],LU:["Luzern","Lucerne","Luzern","Lucerne",[],[]],UR:["Uri","Uri","Altdorf","Altdorf",[],[]],
 SZ:["Schwyz","Schwyz","Schwyz","Schwyz",[],[]],OW:["Obwalden","Obwalden","Sarnen","Sarnen",[],[]],NW:["Nidwalden","Nidwalden","Stans","Stans",[],[]],GL:["Glarus","Glarus","Glarus","Glarus",[],[]],
 ZG:["Zug","Zug","Zug","Zug",[],[]],FR:["Freiburg","Fribourg","Freiburg","Fribourg",["Fribourg","Friburg"],["Fribourg"]],SO:["Solothurn","Solothurn","Solothurn","Solothurn",[],[]],
 BS:["Basel-Stadt","Basel-Stadt","Basel","Basel",["Basel Stadt","Basel City"],["Bâle"]],BL:["Basel-Landschaft","Basel-Landschaft","Liestal","Liestal",["Baselland","Basel-Land","Basel Country"],[]],
 SH:["Schaffhausen","Schaffhausen","Schaffhausen","Schaffhausen",[],[]],AR:["Appenzell Ausserrhoden","Appenzell Outer Rhodes","Herisau","Herisau",["Ausserrhoden","Appenzell Außerrhoden"],["Trogen"]],
 AI:["Appenzell Innerrhoden","Appenzell Inner Rhodes","Appenzell","Appenzell",["Innerrhoden"],[]],SG:["St. Gallen","St. Gallen","St. Gallen","St. Gallen",["Sankt Gallen","Saint Gallen","St Gallen"],["Sankt Gallen","Saint Gallen"]],
 GR:["Graubünden","Grisons","Chur","Chur",["Grisons","Grigioni","Graubuenden"],["Coira"]],AG:["Aargau","Aargau","Aarau","Aarau",[],[]],TG:["Thurgau","Thurgau","Frauenfeld","Frauenfeld",[],[]],
 TI:["Tessin","Ticino","Bellinzona","Bellinzona",["Ticino"],["Bellenz"]],VD:["Waadt","Vaud","Lausanne","Lausanne",["Vaud","Waadtland"],[]],VS:["Wallis","Valais","Sitten","Sion",["Valais"],["Sion"]],
 NE:["Neuenburg","Neuchâtel","Neuenburg","Neuchâtel",["Neuchâtel","Neuchatel"],["Neuchâtel","Neuchatel"]],GE:["Genf","Geneva","Genf","Geneva",["Genève","Geneve","Geneva"],["Genève","Geneve"]],JU:["Jura","Jura","Delémont","Delémont",[],["Delsberg","Delemont"]]};
for(const [k,D,cfg] of [["at",ATD,{de:["Österreich","Bundesländer","Alle 9 Bundesländer Österreichs","Von Vorarlberg bis ins Burgenland.","Bundesland eintippen …","Bundesländer","Welches Bundesland ist das?","Tippfehler zählen, englische Namen und Kürzel wie NÖ auch.","Landeshauptstädte","Die 9 Landeshauptstädte Österreichs","Von Bregenz bis Eisenstadt."],
    en:["Austria","States","All 9 states of Austria","From Vorarlberg to Burgenland.","Type a state …","states","Which state is this?","Typos count, and so do German names and short forms like NÖ.","Capitals","The 9 state capitals of Austria","From Bregenz to Eisenstadt."]}],
  ["ch",CHD,{de:["Schweiz","Kantone","Alle 26 Kantone der Schweiz","Von Genf bis Graubünden. Die kleinen Kantone der Zentralschweiz lassen sich heranzoomen.","Kanton eintippen …","Kantone","Welcher Kanton ist das?","Tippfehler zählen, französische und italienische Namen und Kürzel wie ZH auch.","Hauptorte","Die 26 Kantonshauptorte","Von Altdorf bis Zug: Wo sitzen die Kantonsregierungen?"],
    en:["Switzerland","Cantons","All 26 cantons of Switzerland","From Geneva to Graubünden. Zoom in for the small cantons of Central Switzerland.","Type a canton …","cantons","Which canton is this?","Typos count, and so do German, French and Italian names and codes like ZH.","Capitals","The 26 cantonal capitals","From Altdorf to Zug: where do the cantons govern?"]}]]){
  const m=DA[k],shapes={},abbr={},alias={},cap={};
  for(const [c,[n,en,cd,ce,al,cal]] of Object.entries(D)){shapes[n]=m.shapes[c];abbr[n]=k==="ch"?c:{"1":"B","2":"K","3":"NÖ","4":"OÖ","5":"S","6":"ST","7":"T","8":"V","9":"W"}[c];if(en!==n)ENN[n]=en;
    alias[n]=[...al,...(k==="ch"?[c]:[])];cap[n]=[cd,ce,...cal];}
  const crd=["Kartendaten: Natural Earth (gemeinfrei), vereinfacht.","Map data: Natural Earth (public domain), simplified."];
  const tx=l=>{const x=cfg[l],i=l==="en"?1:0;return {label:x[0],vlabel:x[1],title:x[2],intro:x[3],ph:x[4],noun:x[5],q:x[6],hint:x[7],credit:crd[i]};};
  T[k]={kind:"shape",shapes,items:Object.keys(shapes).sort(byName),vb:m.vb,regions:m.regions,abbr,alias,tx:{de:tx("de"),en:tx("en")}};
  const ct=l=>{const x=cfg[l];return {label:x[0]+" · "+x[8],vlabel:x[8],title:x[9],intro:x[10],ph:l==="en"?"Type a capital …":"Hauptstadt eintippen …",noun:l==="en"?"capitals":x[8],
    hint:l==="en"?"Each capital you find turns its area green. Typos count, and so do local names.":"Jede gefundene Hauptstadt färbt ihr Gebiet grün. Tippfehler zählen, örtliche Namen auch.",credit:crd[l==="en"?1:0]+(k==="ch"?(l==="en"?" For Appenzell Ausserrhoden Herisau counts, Trogen too.":" Für Appenzell Ausserrhoden zählt Herisau, Trogen auch."):"")};};
  derive(k,"cap",{cap},{de:ct("de"),en:ct("en")});}
// ---------- license plates ----------
const KZ={};for(const [c,p,k,st,acc] of window.KFZ.list)KZ[c]={p,k,st,acc};
const kzName=c=>KZ[c].p+(KZ[c].k?` (${KZ[c].k})`:"");
{const crd=["Kennzeichen: openpotato/kfz-kennzeichen nach der Liste des Kraftfahrt-Bundesamts, Lizenz ODbL. Gezählt wird der Ort, für den das Kürzel steht, oder der heutige Kreis.","Plates: openpotato/kfz-kennzeichen based on the Federal Motor Transport Authority list, ODbL license. The place the code stands for counts, and so does today’s district."];
 T.kfz={plate:true,kind:"plate",pool:window.KFZ.big,items:window.KFZ.big.slice(0,20),mapT:T.bl,vb:T.bl.vb,regions:[],alias:{},abbr:{},
  tx:{de:{label:"Kfz-Kennzeichen",vlabel:"Großstädte",title:"Kfz-Kennzeichen der Großstädte",intro:"Wofür steht HH, wofür GÜ? 20 Kennzeichen pro Runde.",ph:"Stadt oder Kreis …",noun:"Kennzeichen",hint:"",credit:crd[0]},
      en:{label:"German number plates",vlabel:"Big cities",title:"Number plates of German big cities",intro:"What does HH stand for, what GÜ? 20 plates per round.",ph:"City or district …",noun:"plates",hint:"",credit:crd[1]}}};
 derive("kfz","all",{pool:window.KFZ.list.map(x=>x[0])},{
  de:{label:"Kfz-Kennzeichen · alle",vlabel:"Alle 717",title:"Alle 717 Kfz-Kennzeichen",intro:"Von A wie Augsburg bis ZZ wie Zeitz, Altkennzeichen inklusive. 20 zufällige pro Runde.",ph:"Stadt oder Kreis …",noun:"Kennzeichen",hint:"",credit:crd[0]},
  en:{label:"Number plates · all",vlabel:"All 717",title:"All 717 German number plates",intro:"From A for Augsburg to ZZ for Zeitz, old codes included. 20 random ones per round.",ph:"City or district …",noun:"plates",hint:"",credit:crd[1]}});}
const S={
  de:{sub:"Such dir eine Spielvariante aus.",m1:"Eintippen",m2:"Karte beschriften",zoomtip:"Zoomen geht mit zwei Fingern oder den Knöpfen auf der Karte.",name:"Dein Name",nameph:"für die Scorecard",sh1:"Link teilen",sh2:"QR-Code zeigen",quit:"Beenden",
      capital:"Hauptstadt",chcap:"Hauptort",learntip:"Hier stehen nach jedem Treffer Name und Hauptstadt.",
      tipfast:"Tipp: Richtig erkannte Namen werden sofort übernommen.",solve:"Auflösen",holdimg:"Bild gedrückt halten, um es zu speichern oder zu teilen.",copyres:"Ergebnis als Text kopieren",shres:"Ergebnis teilen",saveimg:"Bild speichern",copyimg:"Bild kopieren",shtext:"Text mit Link teilen",copytext:"Text mit Link kopieren",imgfail:"Geht hier nicht",beat:"Schaffst du mehr?",beatall:"Schaffst du das auch?",rsqr:"QR-Code und Link zum Quiz sind schon im Bild.",rsff:"Firefox kann Bilder nicht per Knopf teilen. Halte das Bild gedrückt und wähle „Grafik teilen“.",rstouch:"Dieser Browser kann das Bild nicht per Knopf teilen. Halte es gedrückt, um es zu teilen oder zu speichern.",rsdesk:"Dieser Browser kann das Bild nicht direkt teilen. Kopiere oder speichere es und füge es in deinen Chat ein.",again:"Nochmal",home:"Zur Auswahl",shareapp:"App teilen",
      back:"Zurück",filter:"Liste filtern …",clear:"Zuordnung entfernen",shtitle:"Geo-Quiz teilen",copylink:"Link kopieren",close:"Schließen",cq:"Spiel beenden?",cqt:"Dein bisheriges Ergebnis wird ausgewertet.",cont:"Weiterspielen",
      langbtn:"English",topic:"Thema",all:"Alles",zin:"Hineinzoomen",zout:"Herauszoomen",inp:"Name eintippen",qr:"QR-Code zur App",imgalt:"Scorecard mit Ergebnis und Karte",
      m1t:(n,h)=>`Nenne so viele ${n} wie möglich. ${h}`,m2t:(p)=>`Tippe ${p?"Punkte":"Gebiete"} auf der Karte an und wähle den Namen aus der Liste. Aufgelöst wird erst am Ende.`,
      best1:(a)=>`Dein Bestes beim Eintippen: ${a}`,best2:(a)=>`Karte: ${a}`,unknown:v=>`„${v}“ kenne ich nicht.`,have:s=>`${s} hast du schon.`,counts:(v,s)=>`„${v}“ zählt als ${s} ✓`,
      allset:"Alles zugeordnet. Tippe auf „Auflösen“.",again2:"Nochmal antippen ändert eine Zuordnung.",start2:p=>`Tippe ${p?"einen Punkt":"ein Gebiet"} an und wähle den Namen aus der Liste.`,
      cur:s=>`Bisher: ${s}`,mix:(s,g)=>`${s} hieltest du für ${g}`,perfect:n=>`Perfekt, alle ${n}!`,great:"Stark gemacht!",good:"Gut gespielt!",result:"Ergebnis",
      sub1:(n,t)=>`${n} in ${t}`,sub2:t=>`richtig zugeordnet in ${t}`,record:"Neuer Rekord!",missing:"Gefehlt haben: ",mixes:n=>`Verwechslungen (${n}): `,nomix:"Keine einzige Verwechslung!",open:"Nicht zugeordnet: ",
      lg1:["gefunden","gefehlt"],lg2:["richtig","verwechselt","offen"],copied:"Kopiert ✓",copyfail:"Kopieren nicht erlaubt, Text unten markieren",linkfail:"Bitte Link oben markieren",
      shtxt:"Spiel das Geo-Quiz mit mir: USA, Europa und Deutschland, mit Hauptstädten und Flaggen",stored:"Name, Bestwerte und Einstellungen werden nur in deinem Browser gespeichert. Keine Cookies.",infob:"Datenschutz & Lizenzen",wipe:"Lokale Daten löschen",wiped:"Gelöscht ✓",
      explore:"Welt erkunden",exploret:"Ohne Punkte und Zeit: Tippe ein Land an und sieh Flagge, Hauptstadt und eine Kleinigkeit dazu.",extitle:"Erkunden",extip:"Tippe auf ein Land. Zoomen geht mit zwei Fingern oder den Knöpfen.",m3:"Auf der Karte finden",m3t:"Ein Name wird angezeigt, du tippst die richtige Stelle auf der Karte an. Ein Versuch pro Name.",m3c:"Eine Hauptstadt wird angezeigt, du tippst ihr Gebiet auf der Karte an. Ein Versuch pro Stadt.",m3f:"Eine Flagge wird angezeigt, du tippst das Land auf der Karte an. Ein Versuch pro Flagge.",
      m1f:"Eine Flagge nach der anderen: Tippe das Land ein. Ein Versuch pro Flagge, „Weiß nicht“ springt weiter.",m2c:"Tippe ein Gebiet an und wähle seine Hauptstadt aus der Liste. Aufgelöst wird erst am Ende.",m2f:"Tippe ein Land an und wähle seine Flagge aus. Aufgelöst wird erst am Ende.",
      best3:a=>`Finden: ${a}`,where:"Wo liegt",whereflag:"Wo liegt dieses Land?",whichflag:"Welches Land ist das?",capof:s=>`Hauptstadt von ${s}?`,flagof:s=>`Flagge von ${s}?`,flagn:s=>`Flagge von ${s}`,
      right:"Richtig ✓",wrong3:(t,a)=>`Das war ${t}. Richtig: ${a} (orange markiert).`,miss3:(a,t)=>`${a}: ${t} angetippt`,skip:"Weiß nicht",
      fwrong:(v,s)=>`„${v}“ stimmt nicht, das war ${s}.`,fskip:s=>`Das war ${s}.`,fmiss:(s,t)=>t?`${s} (du: ${t})`:`${s} (übersprungen)`,wrongs:n=>`Falsch oder übersprungen (${n}): `,
      mixc:(s,g,r)=>`${s}: ${g} statt ${r}`,mixf:(s,g)=>`${s}: Flagge von ${g}`,lg3:["richtig","falsch"],sub3:t=>`richtig in ${t}`,
      th_auto:"◐ Auto",th_light:"☀ Hell",th_dark:"☾ Dunkel",thlab:"Farbschema",vibon:"Vibration: an",viboff:"Vibration: aus",
      m1k:"Ein Kennzeichen wird gezeigt, du tippst die Stadt oder den Kreis ein. Ein Versuch pro Kennzeichen.",m2k:"Auswählen",m2kt:"Ein Kennzeichen wird gezeigt, du wählst aus vier Orten den richtigen.",m3kt:"Ein Kennzeichen wird gezeigt, du tippst sein Bundesland auf der Karte an.",
      rvtitle:"Auflösung",rview:"Auflösung auf der Karte",rvtip:"Tippe auf die Karte: Du siehst, was du geantwortet hast und was richtig ist.",rvok:w=>`${w}: richtig ✓`,rvopen:w=>`${w}: nicht beantwortet`,rvnotask:w=>`${w}: kam nicht mehr dran`,
      rvmissing:w=>`${w}: hast du nicht genannt`,rvflag1:(s,g)=>`Flagge von ${s}: du hast ${g} getippt`,rvskip:w=>`${w}: übersprungen`,rvflag2:(s,g)=>`${s}: du hast die Flagge von ${g} gewählt. Blau: wo diese Flagge hingehört.`,
      rvgave:(s,g,r)=>`${s}: deine Antwort ${g}, richtig ist ${r}. Blau: wo ${g} hingehört.`,rvtap:(w,g)=>`${w}: du hast ${g} angetippt (blau).`,rvmine:"Deine Antworten zeigen",rvright:"Richtige Namen zeigen",
      kwhat:"Wofür steht",kwhere:"Welches Bundesland?",kright:(c,n)=>`${c} = ${n} ✓`,kwrong:(c,n)=>`Leider nein: ${c} = ${n}`,kwrong3:(c,n,st)=>`Leider nein: ${c} = ${n}, liegt in ${st} (orange).`,kmiss:(c,n,x)=>x?`${c} = ${n} (du: ${x})`:`${c} = ${n}`},
  en:{sub:"Pick a way to play.",m1:"Type them",m2:"Label the map",zoomtip:"Zoom with two fingers or the buttons on the map.",name:"Your name",nameph:"for the scorecard",sh1:"Share link",sh2:"Show QR code",quit:"Quit",
      capital:"Capital",chcap:"Capital",learntip:"After each hit the name and its capital show up here.",
      tipfast:"Tip: names that match exactly are taken right away.",solve:"Reveal",holdimg:"Press and hold the image to save or share it.",copyres:"Copy result as text",shres:"Share result",saveimg:"Save image",copyimg:"Copy image",shtext:"Share text with link",copytext:"Copy text with link",imgfail:"Not possible here",beat:"Can you beat that?",beatall:"Can you do that too?",rsqr:"The image already contains the QR code and the link to the quiz.",rsff:"Firefox can’t share images from a button. Press and hold the image and choose “Share image”.",rstouch:"This browser can’t share the image from a button. Press and hold it to share or save it.",rsdesk:"This browser can’t share the image directly. Copy or save it and paste it into your chat.",again:"Play again",home:"Back to menu",shareapp:"Share app",
      back:"Back",filter:"Filter list …",clear:"Remove answer",shtitle:"Share Geo Quiz",copylink:"Copy link",close:"Close",cq:"End the game?",cqt:"Your result so far will be scored.",cont:"Keep playing",
      langbtn:"Deutsch",topic:"Topic",all:"All",zin:"Zoom in",zout:"Zoom out",inp:"Type a name",qr:"QR code for the app",imgalt:"Scorecard with result and map",
      m1t:(n,h)=>`Name as many ${n} as you can. ${h}`,m2t:(p)=>`Tap ${p?"dots":"areas"} on the map and pick the name from the list. Answers are revealed at the end.`,
      best1:(a)=>`Your best typing: ${a}`,best2:(a)=>`Map: ${a}`,unknown:v=>`I don’t know “${v}”.`,have:s=>`You already have ${s}.`,counts:(v,s)=>`“${v}” counts as ${s} ✓`,
      allset:"All placed. Tap “Reveal”.",again2:"Tap again to change an answer.",start2:p=>`Tap ${p?"a dot":"an area"} and pick its name from the list.`,
      cur:s=>`Current: ${s}`,mix:(s,g)=>`You took ${s} for ${g}`,perfect:n=>`Perfect, all ${n}!`,great:"Great job!",good:"Well played!",result:"Result",
      sub1:(n,t)=>`${n} in ${t}`,sub2:t=>`placed correctly in ${t}`,record:"New record!",missing:"Missing: ",mixes:n=>`Mix-ups (${n}): `,nomix:"Not a single mix-up!",open:"Not placed: ",
      lg1:["found","missing"],lg2:["correct","mixed up","open"],copied:"Copied ✓",copyfail:"Copying is blocked, select the text below",linkfail:"Please select the link above",
      shtxt:"Play the Geo Quiz with me: USA, Europe and Germany, with capitals and flags",stored:"Your name, scores and settings are stored only in your browser. No cookies.",infob:"Privacy & licenses",wipe:"Delete local data",wiped:"Deleted ✓",
      explore:"Explore the world",exploret:"No score, no clock: tap a country to see its flag, capital and a little fact.",extitle:"Explore",extip:"Tap a country. Zoom with two fingers or the buttons.",m3:"Find on the map",m3t:"A name is shown and you tap the right spot on the map. One try per name.",m3c:"A capital is shown and you tap its area on the map. One try per city.",m3f:"A flag is shown and you tap the country on the map. One try per flag.",
      m1f:"One flag after another: type the country. One try per flag, “Don’t know” skips.",m2c:"Tap an area and pick its capital from the list. Answers are revealed at the end.",m2f:"Tap a country and pick its flag. Answers are revealed at the end.",
      best3:a=>`Find: ${a}`,where:"Where is",whereflag:"Where is this country?",whichflag:"Which country is this?",capof:s=>`Capital of ${s}?`,flagof:s=>`Flag of ${s}?`,flagn:s=>`Flag of ${s}`,
      right:"Correct ✓",wrong3:(t,a)=>`That was ${t}. Correct: ${a} (marked orange).`,miss3:(a,t)=>`${a}: tapped ${t}`,skip:"Don’t know",
      fwrong:(v,s)=>`“${v}” is wrong, that was ${s}.`,fskip:s=>`That was ${s}.`,fmiss:(s,t)=>t?`${s} (you: ${t})`:`${s} (skipped)`,wrongs:n=>`Wrong or skipped (${n}): `,
      mixc:(s,g,r)=>`${s}: ${g} instead of ${r}`,mixf:(s,g)=>`${s}: flag of ${g}`,lg3:["correct","wrong"],sub3:t=>`correct in ${t}`,
      th_auto:"◐ Auto",th_light:"☀ Light",th_dark:"☾ Dark",thlab:"Color scheme",vibon:"Vibration: on",viboff:"Vibration: off",
      m1k:"A plate is shown and you type the city or district. One try per plate.",m2k:"Pick one",m2kt:"A plate is shown and you pick the right place out of four.",m3kt:"A plate is shown and you tap its state on the map.",
      rvtitle:"Solution",rview:"Solution on the map",rvtip:"Tap the map to see what you answered and what is correct.",rvok:w=>`${w}: correct ✓`,rvopen:w=>`${w}: not answered`,rvnotask:w=>`${w}: not asked`,
      rvmissing:w=>`${w}: you didn’t name it`,rvflag1:(s,g)=>`Flag of ${s}: you typed ${g}`,rvskip:w=>`${w}: skipped`,rvflag2:(s,g)=>`${s}: you picked the flag of ${g}. Blue: where that flag belongs.`,
      rvgave:(s,g,r)=>`${s}: you said ${g}, correct is ${r}. Blue: where ${g} belongs.`,rvtap:(w,g)=>`${w}: you tapped ${g} (blue).`,rvmine:"Show your answers",rvright:"Show correct names",
      kwhat:"What is",kwhere:"Which state?",kright:(c,n)=>`${c} = ${n} ✓`,kwrong:(c,n)=>`Not quite: ${c} = ${n}`,kwrong3:(c,n,st)=>`Not quite: ${c} = ${n}, in ${st} (orange).`,kmiss:(c,n,x)=>x?`${c} = ${n} (you: ${x})`:`${c} = ${n}`}};
let lang=null;const L=k=>S[lang][k];
const nmS=s=>lang==="en"&&ENN[s]||s; // Name des Gebiets
const capN=s=>{const c=TP.cap[s];return lang==="en"&&c[1]||c[0];};
const nm=s=>TP.cap?capN(s):nmS(s); // Name, nach dem gefragt wird
const nmL=s=>TP.cap&&capN(s)!==nmS(s)?`${capN(s)} (${nmS(s)})`:nm(s);
const bt=()=>TP.base||topic;
const rl=r=>r.label.split("|")[lang==="en"?1:0];
let topic="us",TP=T.us;
const abl=x=>TP.abbr&&TP.abbr[x]||nmS(x); // short label on a shape
// "Frankreich · Hauptstadt: Paris", for every topic that has capitals
function capOf(s){const t=T[bt()+"_cap"],c=t&&t.cap[s];return c?`${L(bt()==="ch"?"chcap":"capital")}: ${lang==="en"&&c[1]||c[0]}`:"";}
// facts (facts.js): each time a country comes up, the next of its facts
const factTopic=()=>["eu","us","bl","at"].includes(bt())||bt().startsWith("w_");
function nextFact(s){const a=factTopic()&&window.FACTS[s];if(!a)return "";const seen=store.get("facts",{}),n=seen[s]||0;
  seen[s]=n+1;store.set("facts",seen);return a[n%a.length][lang==="en"?1:0];}
// countries from flags.js, states of the USA, Germany and Austria from stateflags.js
function flagOf(s){const b=bt();if(b==="eu"||b.startsWith("w_"))return FLAG[s];
  const c=b==="us"?"US-"+USAB[s]:b==="bl"?"DE-"+(BLAB[s]==="NRW"?"NW":BLAB[s]):b==="at"?"AT-"+Object.keys(ATD).find(k=>ATD[k][0]===s):"";
  return window.STATEFLAGS[c]||"";}
function learn(id,s,ok){const e=$(id),c=s&&capOf(s),fl=c?flagOf(s):"",f=c&&ok?nextFact(s):"";e.hidden=!capOf(TP.items[0]);e.classList.toggle("ok",!!(c&&ok));
  e.classList.toggle("facts",factTopic()&&id!=="g2learn"); // fixed height, so the map does not jump
  e.innerHTML=c?`${fl?`<img class="flag" src="${fl}" alt="">`:""}<b>${ok?"✓ ":""}${nmS(s)}</b> <span>${c}</span>${f?`<em>${f}</em>`:""}`:`<span>${L("learntip")}</span>`;
  return c?(f?3500:1800):0;} // how long to show it before the result screen
const mName=m=>TP.plate&&m===2?L("m2k"):L("m"+m);

// ---------- name matching ----------
const norm = s=>s.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z]/g,"");
let keys=[];
function buildKeys(){keys=[];
  if(TP.cap){for(const s of TP.items)for(const c of TP.cap[s]){const n=norm(c);keys.push([n,s]);
      const plain=c.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z]/g,"");if(plain!==n)keys.push([plain,s]);}
    return;}
  for(const s of TP.items){const n=norm(s);keys.push([n,s]);
    for(const a of TP.alias[s]||[])keys.push([norm(a),s]);
    if(ENN[s])keys.push([norm(ENN[s]),s]);
    // umlauts typed without e (Koln, Munster)
    const plain=s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z]/g,"");if(plain!==n)keys.push([plain,s]);
    if(bt()==="us"){const v=n.replace(/^north/,"nord").replace(/^south/,"sued").replace(/^new/,"neu");if(v!==n)keys.push([v,s]);}}}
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
    if(!exact||q.length<3&&!(TP.cap?TP.cap[exact[1]]:TP.alias[exact[1]]||[]).some(a=>norm(a)===q))return null;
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
  if(tp.kind==="geo"){const G=tp.geo,it=s=>{const g=G[s];return g.t==="l"?`<g class="${cls} line" data-c="${cls} line" data-s="${s}"><path class="h" d="${g.d}"/><path class="v" d="${g.d}"/></g>`:
      g.t==="p"?`<circle class="${cls} pt ${g.c}" data-c="${cls} pt ${g.c}" data-s="${s}" cx="${g.x}" cy="${g.y}" r="5"/>`:`<path class="${cls} ${g.c}" data-c="${cls} ${g.c}" data-s="${s}" d="${g.d}"/>`;};
    const ord={sea:0,riv:1,mtn:2,lake:3};const rest=tp.items.filter(s=>G[s].c!=="sea").sort((a,b)=>(G[a].t==="p")-(G[b].t==="p")||ord[G[a].c]-ord[G[b].c]);
    svg.innerHTML=tp.items.filter(s=>G[s].c==="sea").map(it).join("")+`<g class="bgs">${tp.bg.map(d=>`<path class="bg" d="${d}"/>`).join("")}</g>`+rest.map(it).join("")+`<g class="lbls"></g>`;
    return Object.fromEntries([...svg.querySelectorAll("[data-s]")].map(p=>[p.dataset.s,p]));}
  const dots=tp.dots||{};
  h=`<g class="bgs${tp.kind==="shape"?" dim":""}">${(tp.bg||[]).concat(Object.keys(dots).map(s=>tp.shapes[s]||"")).map(d=>`<path class="bg" d="${d}"/>`).join("")}</g>`;
  if(tp.kind==="shape")h+=tp.items.filter(s=>!dots[s]).map(s=>`<path class="${cls}" data-s="${s}" d="${tp.shapes[s]}"/>`).join("")+
    Object.entries(dots).map(([s,[x,y]])=>`<circle class="${cls} pt" data-s="${s}" cx="${x}" cy="${y}" r="5"/>`).join("");
  else h+=
    tp.items.map(s=>`<circle class="${cls} pt" data-s="${s}" cx="${CITY[s][0]}" cy="${CITY[s][1]}" r="5"/>`).join("");
  svg.innerHTML=h+`<g class="lbls"></g>`;
  return Object.fromEntries([...svg.querySelectorAll("[data-s]")].map(p=>[p.dataset.s,p]));}

function makeMap(box,onTap){
  let tp=null,FULL=null,k=1,paths={},svg,lblG,vb,upp=1,mini=null,cost=null,paint=null,lmap={};
  const cnv=document.createElement("canvas");
  // small states (dots and tiny shapes) on tappable maps get a bigger dot, moved off the neighbours with a pointer line if needed
  const callout={};
  const obs=new MutationObserver(ms=>{for(const {target:t} of ms){const m=callout[t.dataset.s];if(m&&!m.dot)m.c.setAttribute("class",t.getAttribute("class")+" pt");}});
  box.innerHTML=`<svg preserveAspectRatio="xMidYMid meet"></svg>
  <div class="zoom"><button class="sq" data-z="in" data-ia="zin">+</button><button class="sq" data-z="out" data-ia="zout">−</button><span class="regs"></span><button data-z="all" data-i="all">Alles</button></div>`;
  svg=box.querySelector("svg");const regB=box.querySelector('.regs');
  function load(t){tp=t;FULL=[...t.vb];k=FULL[3]/FULL[2];paths=drawMap(svg,t,"st");lblG=svg.querySelector(".lbls");
    obs.disconnect();mini=null;lmap={};for(const s in callout)delete callout[s];
    regB.innerHTML=(t.regions||[]).map((r,i)=>`<button data-z="reg" data-r="${i}">${rl(r)}</button>`).join("");set(FULL);return paths;}
  const set=v=>{const [X,Y,Wd,H]=FULL;const w=Math.min(Wd,Math.max(Wd/(tp.items.length>60?100:40),v[2])),h=w*k;
    let x=Math.min(Math.max(v[0],X-w*.5),X+Wd-w*.5),y=Math.min(Math.max(v[1],Y-h*.5),Y+H-h*.5);
    vb=[x,y,w,h];svg.setAttribute("viewBox",vb.join(" "));scale();};
  const el=(n,a)=>{const e=document.createElementNS(NS,n);for(const [k,v] of Object.entries(a))e.setAttribute(k,v);return e;};
  function initMini(r){mini=[];if(!onTap||tp.kind!=="shape")return;
    const dots=tp.dots||{},uppF=Math.max(FULL[2]/r.width,FULL[3]/r.height),g=el("g",{class:"calls"});
    for(const s of tp.items){const p=paths[s];let ax,ay,size=0;
      if(dots[s])[ax,ay]=dots[s];
      else{const b=p.getBBox();size=Math.sqrt(b.width*b.height);if(tp.items.length>60||size/uppF>=11)continue;ax=b.x+b.width/2;ay=b.y+b.height/2;}
      const m={s,ax,ay,size,dot:!!dots[s],x:ax,y:ay,line:el("line",{class:"lead"}),pin:el("circle",{class:"pin"})};g.append(m.line,m.pin);
      if(m.dot)m.c=p;else{m.c=el("circle",{class:p.getAttribute("class")+" pt","data-s":s});g.append(m.c);obs.observe(p,{attributeFilter:["class"]});}
      mini.push(m);callout[s]=m;}
    svg.insertBefore(g,lblG);
    paint=[...(tp.bg||[]).map(d=>[255,new Path2D(d)]),...tp.items.map((s,i)=>[i+1,new Path2D(tp.shapes[s])])];}
  // Picture of what is on screen (state number as color, one sample per 2 px): where is water, land or a border?
  function survey(r){const S=2,W=Math.ceil((r.width+180)/S),H=Math.ceil((r.height+180)/S),q=1/(S*upp);
    const X=vb[0]+vb[2]/2-W/q/2,Y=vb[1]+vb[3]/2-H/q/2;cnv.width=W;cnv.height=H;
    const x=cnv.getContext("2d",{willReadFrequently:true});x.setTransform(q,0,0,q,-X*q,-Y*q);
    for(const [n,p] of paint){x.fillStyle=`rgb(${n},0,0)`;x.fill(p);}
    const data=x.getImageData(0,0,W,H).data,id=new Uint8Array(W*H),edge=new Uint8Array(W*H);
    for(let i=0;i<id.length;i++)if(data[i*4+3]>127)id[i]=data[i*4];
    for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const o=j*W+i;for(const p of [o+1,o+W])if(id[o]!==id[p])edge[o]=edge[p]=1;}
    // what would a dot at this place cover? Share of border samples, of land and of the dot's own country.
    cost=(px,py,own)=>{const ci=Math.floor((px-X)*q),cj=Math.floor((py-Y)*q),n=tp.items.indexOf(own)+1;let e=0,g=0,o=0;
      for(const [di,dj] of DISC){const i=ci+di,j=cj+dj;if(i<0||j<0||i>=W||j>=H)continue;const at=j*W+i;e+=edge[at];if(id[at]){g++;if(id[at]===n)o++;}}
      return [e/DISC.length,g/DISC.length,o/DISC.length];};
  }
  const around=(n,d)=>Array.from({length:n},(_,i)=>[d*Math.cos(i*2*Math.PI/n),d*Math.sin(i*2*Math.PI/n)]);
  const crosses=(a,b,c,d,e,f,g,h)=>{const side=(x1,y1,x2,y2,x,y)=>Math.sign((x2-x1)*(y-y1)-(y2-y1)*(x-x1));
    return side(a,b,c,d,e,f)!==side(a,b,c,d,g,h)&&side(e,f,g,h,a,b)!==side(e,f,g,h,c,d);};
  const SPOTS=[[0,0],...around(12,24),...around(12,34),...around(12,46),...around(16,60),...around(16,76)],DISC=[]; // samples (2 px each) under a dot and its margin
  for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++)if(i*i+j*j<=64)DISC.push([i,j]);
  function layout(r){survey(r);let flipped=false;const placed=[],far=(a,b,c,d,px)=>Math.hypot(a-c,b-d)>=px*upp;
    for(const m of mini){const was=m.hide;
      const crowd=mini.filter(o=>o!==m&&!far(o.ax,o.ay,m.ax,m.ay,30)).length>=3; // zoomed out too far: leave it alone
      m.hide=!m.dot&&(crowd||m.size/upp>=30);m.reach=crowd?10:22;if(was!==m.hide)flipped=true;
      // countries shown as dots always get the dot beside them, so their borders stay visible
      let best=SPOTS[0],bs=1e9,land=0;
      if(!crowd&&!m.hide)for(const sp of m.dot?SPOTS.slice(1):SPOTS){const x=m.ax+sp[0]*upp,y=m.ay+sp[1]*upp;
        if(x<FULL[0]+9*upp||y<FULL[1]+9*upp||x>FULL[0]+FULL[2]-9*upp||y>FULL[1]+FULL[3]-9*upp)continue;
        if(!mini.every(o=>o===m||far(x,y,o.ax,o.ay,24))||!placed.every(o=>far(x,y,o.x,o.y,26)))continue;
        const [border,ground,own]=cost(x,y,m.s),cover=(border?.3+border:0)+ground*.3+own*2;
        const tangled=placed.some(o=>o.off&&crosses(m.ax,m.ay,x,y,o.ax,o.ay,o.x,o.y));
        const score=cover*100+Math.hypot(...sp)*.9+(tangled?30:0)-(m.spot===sp?12:0);if(score<bs){bs=score;best=sp;land=ground;}}
      m.spot=best;m.x=m.ax+best[0]*upp;m.y=m.ay+best[1]*upp;m.off=best!==SPOTS[0]&&!m.hide;if(!m.hide)placed.push(m);
      m.rad=crowd?5:land>.2?13:9; // a dot that has to lie on another country is drawn bigger
      const R=m.rad*upp;m.c.setAttribute("cx",m.x);m.c.setAttribute("cy",m.y);m.c.setAttribute("r",R);m.c.style.display=m.hide?"none":"";
      m.line.style.display=m.pin.style.display=m.off?"":"none";m.pin.setAttribute("cx",m.ax);m.pin.setAttribute("cy",m.ay);m.pin.setAttribute("r",2.5*upp);
      if(m.off){const d=Math.hypot(m.x-m.ax,m.y-m.ay),f=(d-R)/d;m.line.setAttribute("x1",m.ax);m.line.setAttribute("y1",m.ay);m.line.setAttribute("x2",m.ax+(m.x-m.ax)*f);m.line.setAttribute("y2",m.ay+(m.y-m.ay)*f);}}
    return flipped;}
  function scale(){const r=svg.getBoundingClientRect();if(!r.width)return;upp=Math.max(vb[2]/r.width,vb[3]/r.height);
    for(const c of Object.values(paths))if(c.tagName==="circle")c.setAttribute("r",(tp.items.length>40&&tp.kind==="point"?5:6.5)*upp);
    for(const t of lblG.children){if(t.tagName==="image"){if(t.dataset.x){const w=26*upp;t.setAttribute("width",w);t.setAttribute("height",w*.75);t.setAttribute("x",+t.dataset.x+8*upp);t.setAttribute("y",+t.dataset.y-w*.375);}continue;}
      if(t.dataset.x){t.style.fontSize=12*upp+"px";t.setAttribute("x",+t.dataset.x+9*upp);}else t.style.fontSize=t.dataset.fs+"px";}
    if(!mini)initMini(r);
    if(!mini.length)return;
    if(layout(r))renderLabels();
    for(const t of lblG.children){const m=callout[t.dataset.s];if(!m||m.hide)continue;const img=t.tagName==="image";
      t.setAttribute("x",m.x+(img?11:12)*upp);t.setAttribute("y",img?m.y-26*upp*.375:m.y);
      if(img){t.setAttribute("width",26*upp);t.setAttribute("height",26*.75*upp);}else t.style.fontSize=12*upp+"px";}}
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
  function at(x,y){const el=document.elementFromPoint(x,y),g=el&&el.closest&&el.closest("[data-s]");return g&&svg.contains(g)?g.dataset.s:null;}
  const hitShape=(s,p)=>{const c=cnv.getContext("2d"),path=new Path2D(tp.shapes[s]);c.setTransform(1,0,0,1,0,0);return c.isPointInPath(path,p.x,p.y);};
  function hit(x,y){
    if(tp.kind==="point"){const p=toSvg(x,y);let best=null,bd=1e9; // nearest dot within 24px
      for(const s of tp.items){const d=Math.hypot(CITY[s][0]-p.x,CITY[s][1]-p.y);if(d<bd){bd=d;best=s;}}
      return bd/upp<=24?best:null;}
    if(mini&&mini.length){const p=toSvg(x,y),under=at(x,y);let best=null,bd=1;
      // small states win within a finger's width over water; over a neighbour only on their dot itself
      for(const m of mini){if(m.hide)continue;const reach=under&&under!==m.s?Math.min(m.reach,Math.max(12,m.rad)):m.reach,
          d=Math.min(Math.hypot(m.x-p.x,m.y-p.y)/upp/reach,Math.hypot(m.ax-p.x,m.ay-p.y)/upp/6);if(d<=bd){bd=d;best=m.s;}}
      if(best)return best;
      // zoomed in far enough, the country itself can be tapped too
      for(const m of mini)if(m.dot&&hitShape(m.s,p))return m.s;}
    let s=at(x,y);if(s)return s;
    for(const r of [8,16])for(let i=0;i<8;i++){s=at(x+r*Math.cos(i*Math.PI/4),y+r*Math.sin(i*Math.PI/4));if(s)return s;}return null;}
  function labels(map){lmap=map;renderLabels();scale();} // map: {item: text or {img: url}}
  function renderLabels(){
    lblG.innerHTML=Object.entries(lmap).map(([s,t])=>{
      const el=paths[s],m=callout[s];if(el.tagName==="circle"||m&&!m.hide){const cx=m?m.x:el.getAttribute("cx"),cy=m?m.y:el.getAttribute("cy");
        // tiny shapes keep their place on the scorecard
        const card=m&&!m.dot&&!t.img?` data-card="${m.ax},${m.ay},${Math.max(6,m.size/2)}"`:"";
        if(t.img)return `<image href="${t.img}" data-s="${s}" data-x="${cx}" data-y="${cy}" preserveAspectRatio="none"/>`;
        return `<text class="pl" data-s="${s}" data-x="${cx}"${card} x="${cx}" y="${cy}">${t}</text>`;}
      const b=paths[s].getBBox();let cx=b.x+b.width/2,cy=b.y+b.height/2;
      if(el.classList.contains("line")){const v=el.querySelector(".v"),q=v.getPointAtLength(v.getTotalLength()*.5);cx=q.x;cy=q.y;}
      if(t.img){if(s==="Russland")cx-=b.width*.3,cy+=b.height*.15;if(s==="Norwegen")cx-=b.width*.25,cy+=b.height*.3;
        const w=Math.min(b.width*.75,b.height*.75*4/3,90),h=w*.75;return `<image class="fl" href="${t.img}" x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;}
      if(s==="Florida")cx+=b.width*.2;if(s==="Michigan")cx+=b.width*.15,cy+=b.height*.2;if(s==="Louisiana")cx-=b.width*.15;
      if(s==="Brandenburg")cx+=b.width*.12,cy+=b.height*.25;if(s==="Burgenland")cx+=b.width*.12,cy-=b.height*.27;if(s==="Niedersachsen")cy+=b.height*.15;
      const cap=bt()==="bl"?30:["at","ch"].includes(bt())?22:13;let fs=Math.min(t.length<=3?cap*2:cap,Math.max(9,b.width/2.6));if(t.length>3)fs=Math.min(fs,Math.max(6,b.width/(t.length*.62)));return `<text data-fs="${fs}" x="${cx}" y="${cy}">${t}</text>`;}).join("");}
  function labelData(){return [...lblG.children].filter(e=>e.tagName==="text").map(e=>e.dataset.card?[...e.dataset.card.split(",").map(Number),e.textContent]:[+e.getAttribute("x"),+e.getAttribute("y"),e.dataset.fs?+e.dataset.fs:0,e.textContent]);}
  function ensure(s){const b=paths[s].getBBox(); // make sure the item is visible
    if(b.x<vb[0]||b.y<vb[1]||b.x+b.width>vb[0]+vb[2]||b.y+b.height>vb[1]+vb[3])set(FULL);}
  return {load,get paths(){return paths},reset:()=>set(FULL),labels,labelData,ensure};}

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
  const b3=store.get(bestKey(3),null);if(b3)p.push(L("best3")(`${b3.n}/${N} · ${fmt(b3.t)}`));
  $("best").textContent=p.join(" · ");}
document.querySelectorAll("[data-quit]").forEach(b=>b.onclick=()=>$("confirm").classList.add("on"));
$("cno").onclick=()=>$("confirm").classList.remove("on");
$("cyes").onclick=()=>{$("confirm").classList.remove("on");quitFn&&quitFn();};

// ---------- start screen ----------
function topicButtons(){const b=Object.entries(T).filter(([k,t])=>!t.base&&!t.group).map(([k,t])=>`<button data-t="${k}" role="radio">${t.tx[lang].label}</button>`);
  b.splice(3,0,`<button data-t="w_${T["w_"+store.get("wcont","")]?store.get("wcont",""):"af"}" data-g="world" role="radio">${lang==="en"?"World":"Welt"}</button>`);
  $("topics").innerHTML=b.join("");}
function setTopic(k){topic=T[k]?k:"us";TP=T[topic];Object.assign(TP,TP.tx[lang]);store.set("topic",topic);
  if(TP.group)store.set("wcont",TP.cont);
  for(const b of $("topics").children){const on=b.dataset.g?!!TP.group:b.dataset.t===bt();b.classList.toggle("on",on);b.setAttribute("aria-checked",on);
    if(b.dataset.g&&TP.group)b.dataset.t=bt();}
  $("conts").hidden=!TP.group;
  if(TP.group)$("conts").innerHTML=Object.keys(CONT).map(c=>{const k="w_"+c+(TP.v?"_"+TP.v:"");return `<button data-t="${k}" role="radio" aria-checked="${TP.cont===c}" class="${TP.cont===c?"on":""}">${CONTB[c][lang==="en"?1:0]}</button>`;}).join("");
  const vs=Object.entries(T).filter(([k,t])=>k===bt()||t.base===bt());
  $("variants").hidden=vs.length<2;
  $("variants").innerHTML=vs.map(([k,t])=>`<button data-t="${k}" role="radio" aria-checked="${k===topic}" class="${k===topic?"on":""}">${t.tx[lang].vlabel}</button>`).join("");
  $("stitle").textContent=TP.title;$("sintro").textContent=TP.intro+" "+L("sub");
  $("m1t").textContent=TP.plate?L("m1k"):TP.flag?L("m1f"):L("m1t")(TP.noun,TP.hint);
  $("m2t").textContent=TP.plate?L("m2kt"):TP.flag?L("m2f"):TP.cap?L("m2c"):L("m2t")(TP.kind==="point");
  $("m3t").textContent=TP.plate?L("m3kt"):TP.flag?L("m3f"):TP.cap?L("m3c"):L("m3t");
  $("m2").querySelector("b").textContent=mName(2);
  $("credit").textContent=TP.credit;
  const MT=TP.mapT||TP,sm=$("startmap");sm.setAttribute("viewBox",MT.vb.join(" "));drawMap(sm,MT,"");
  sm.classList.toggle("tall",MT.vb[3]>MT.vb[2]*.9);sm.classList.toggle("dimbg",MT.kind==="shape");
  buildKeys();renderBest();}
$("topics").addEventListener("click",e=>{const k=e.target.dataset.t;if(k)setTopic(TP.v&&T[k+"_"+TP.v]?k+"_"+TP.v:k);});
$("variants").addEventListener("click",e=>{const k=e.target.dataset.t;if(k)setTopic(k);});
$("conts").addEventListener("click",e=>{const k=e.target.dataset.t;if(k)setTopic(k);});

// ---------- variant 1: type ----------
const m1=makeMap($("g1map"),null);
let found=new Set(),fq=[],fi=0,fwrong={};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const canVib=typeof navigator.vibrate==="function";
const vib=()=>{if(canVib&&store.get("vib",true))try{navigator.vibrate(35)}catch(e){}};
function g1start(){mode=1;found=new Set();fwrong={};m1.load(TP);m1.labels({});
  $("g1N").textContent=TP.items.length;$("g1n").textContent=0;$("g1t").textContent="0:00";$("g1in").value="";
  $("g1in").placeholder=TP.ph;renderList(null);
  $("g1fb").className="fb info";$("g1fb").textContent=TP.flag?"":L("tipfast");
  $("g1ask").hidden=!TP.flag;if(TP.flag){fq=shuffle([...TP.items]);fi=0;showFlag();}
  learn("g1learn");show("g1");m1.reset();startTimer("g1t");quitFn=g1end;setTimeout(()=>$("g1in").focus(),50);}
function showFlag(){$("g1flag").src=FLAG[fq[fi]];$("g1k").textContent=`${fi+1}/${fq.length}`;}
function nextFlag(){fi++;if(fi>=fq.length)g1end();else showFlag();}
function renderList(fresh,missing){
  const all=[...found].map(s=>[s,s===fresh?"new":""]);
  if(TP.flag)for(const s of Object.keys(fwrong))all.push([s,"miss"]);
  if(missing)for(const s of missing)all.push([s,"miss"]);
  all.sort((a,b)=>byNm(a[0],b[0]));let F="",h="";
  for(const [s,c] of all){const n=nmL(s);if(n[0]!==F){F=n[0];h+=`<div class="letter">${F}</div>`;}h+=`<span class="chip ${c}">${n}</span>`;}
  $("g1list").innerHTML=h;}
function take(s){found.add(s);m1.paths[s].classList.add("found");$("g1n").textContent=found.size;renderList(s);vib();
  m1.labels(Object.fromEntries([...found].map(x=>[x,TP.kind==="shape"?abl(x):nm(x)])));
  $("g1in").value="";const shown=learn("g1learn",s,true),last=TP.flag?fi+1>=fq.length:found.size===TP.items.length;
  if(last&&shown){clearInterval(timer);const t=secs(),run=found;setTimeout(()=>{if(mode===1&&found===run)g1end(t);},shown);}
  else if(TP.flag)nextFlag();else if(last)g1end();}
function g1try(live){const v=$("g1in").value;const s=match(v,live);const fb=$("g1fb");
  if(TP.flag&&found.size&&fi+1>=fq.length&&found.has(fq[fi]))return; // last flag is solved, result follows
  if(!s){if(!live&&norm(v).length){fb.className="fb bad";fb.textContent=L("unknown")(v.trim());}return;}
  if(TP.flag){const want=fq[fi];
    if(s===want){fb.className="fb ok";fb.textContent=`${nmS(s)} ✓`;take(s);}
    else if(!live){fwrong[want]=s;m1.paths[want].classList.add("miss");learn("g1learn");fb.className="fb bad";fb.textContent=L("fwrong")(v.trim(),nmS(want));
      $("g1in").value="";renderList(null);nextFlag();}
    return;}
  if(found.has(s)){fb.className="fb info";fb.textContent=L("have")(nm(s));$("g1in").value="";return;}
  fb.className="fb ok";fb.textContent=norm(v)===norm(nm(s))?`${nm(s)} ✓`:L("counts")(v.trim(),nm(s));take(s);}
$("g1in").addEventListener("input",()=>g1try(true));
$("g1form").addEventListener("submit",e=>{e.preventDefault();g1try(false);$("g1in").focus();});
$("g1skip").onclick=()=>{if(mode!==1||!TP.flag||found.has(fq[fi]))return;const want=fq[fi];fwrong[want]=null;m1.paths[want].classList.add("miss");
  learn("g1learn");$("g1fb").className="fb info";$("g1fb").textContent=L("fskip")(nmS(want));$("g1in").value="";renderList(null);nextFlag();$("g1in").focus();};
function g1end(at){clearInterval(timer);const t=typeof at==="number"?at:secs();
  if(TP.flag){const miss=Object.keys(fwrong).map(s=>L("fmiss")(nmS(s),fwrong[s]&&nmS(fwrong[s])));
    finish({mode:1,n:found.size,t,miss,ans:{...fwrong},colors:Object.fromEntries(TP.items.map(s=>[s,found.has(s)?"ok":s in fwrong?"miss":"none"]))});return;}
  const miss=TP.items.filter(s=>!found.has(s)).sort(byNm).map(nmL);
  finish({mode:1,n:found.size,t,miss,ans:{},colors:Object.fromEntries(TP.items.map(s=>[s,found.has(s)?"ok":"miss"]))});}

// ---------- variant 2: tap, pick the name ----------
const m2=makeMap($("g2map"),tap2);
let guess={},cur=null;
function g2start(){mode=2;guess={};cur=null;m2.load(TP);m2.labels({});
  $("g2N").textContent=TP.items.length;$("g2t").textContent="0:00";g2count();learn2();show("g2");m2.reset();startTimer("g2t");quitFn=g2end;}
function g2count(){const n=Object.keys(guess).length,N=TP.items.length;$("g2n").textContent=n;
  $("g2fb").className="fb info";$("g2fb").textContent=n===N?L("allset"):n?L("again2"):L("start2")(TP.kind==="point");
  $("g2done").classList.toggle("pri",n===N);}
// only with plain names: after picking a flag or a capital, the country name would give the answer away
function learn2(s){if(TP.flag||TP.cap)$("g2learn").hidden=true;else learn("g2learn",s);}
function paint2(){for(const [k,p] of Object.entries(m2.paths))p.setAttribute("class",(p.dataset.c||"st"+(p.tagName==="circle"?" pt":""))+(k===cur?" show":guess[k]?" set":""));}
function tap2(s){if(mode!==2)return;cur=s;paint2();
  const used=new Set(Object.values(guess));
  const left=TP.items.filter(n=>!used.has(n)||n===guess[s]).sort(byNm);
  $("pkhead").textContent=TP.flag?L("flagof")(nmS(s)):TP.cap?L("capof")(nmS(s))+(guess[s]?" · "+L("cur")(nm(guess[s])):""):guess[s]?L("cur")(nm(guess[s])):TP.q;
  $("pkclear").hidden=!guess[s];$("pkfilter").value="";$("pkfilter").hidden=!!TP.flag;$("pklist").classList.toggle("flags",!!TP.flag);
  $("pklist").innerHTML=left.map(n=>`<button data-n="${n}" class="${n===guess[s]?"pri":""}">${TP.flag?`<img src="${FLAG[n]}" alt="">`:nm(n)}</button>`).join("");
  pkArmed=false;$("picker").classList.add("on");$("pklist").scrollTop=0;}
// The tap that opens the picker must not also pick an entry: on some phones (e.g. Firefox on Android)
// the click that follows the map tap lands on the list that just opened. Only accept clicks whose
// touch started inside the open picker.
let pkArmed=false;
$("picker").addEventListener("pointerdown",()=>{pkArmed=true;});$("picker").addEventListener("keydown",()=>{pkArmed=true;});
function closePick(){$("picker").classList.remove("on");cur=null;paint2();}
const lab2=()=>m2.labels(Object.fromEntries(Object.entries(guess).map(([k,n])=>[k,TP.flag?{img:FLAG[n]}:TP.kind!=="shape"||TP.cap?nm(n):TP.abbr[n]])));
$("pklist").addEventListener("click",e=>{if(!pkArmed)return;const bn=e.target.closest&&e.target.closest("button[data-n]");const n=bn&&bn.dataset.n;if(!n||!cur)return;
  guess[cur]=n;lab2();g2count();learn2(n);closePick();});
$("pkclear").onclick=()=>{if(!pkArmed)return;delete guess[cur];lab2();g2count();learn2();closePick();};
$("pkclose").onclick=()=>{if(pkArmed)closePick();};
$("picker").addEventListener("click",e=>{if(pkArmed&&e.target.id==="picker")closePick();});
$("pkfilter").addEventListener("input",()=>{const q=norm($("pkfilter").value);
  for(const b of $("pklist").children)b.hidden=q&&!(!TP.cap&&norm(b.dataset.n).includes(q))&&!norm(nm(b.dataset.n)).includes(q);});
$("g2done").onclick=()=>{if(Object.keys(guess).length<TP.items.length)$("confirm").classList.add("on");else g2end();};
function g2end(){clearInterval(timer);closePick();const t=secs();
  const ok=TP.items.filter(s=>guess[s]===s).length;
  const mix=TP.items.filter(s=>guess[s]&&guess[s]!==s).map(s=>TP.flag?L("mixf")(nmS(s),nmS(guess[s])):TP.cap?L("mixc")(nmS(s),nm(guess[s]),nm(s)):L("mix")(nm(s),nm(guess[s])));
  const open=TP.items.filter(s=>!guess[s]).sort(byNm).map(TP.flag?nmS:nmL);
  finish({mode:2,n:ok,t,done:Object.keys(guess).length,miss:[],mix,open,ans:{...guess},lbl:TP.kind==="shape"&&!TP.flag?m2.labelData():null,
    colors:Object.fromEntries(TP.items.map(s=>[s,guess[s]===s?"ok":guess[s]?"miss":"none"]))});}

// ---------- variant 3: a name is shown, tap the right spot ----------
const m3=makeMap($("g3map"),tap3);
let q3=[],i3=0,ok3=new Set(),bad3={},lock3=false;
function g3start(){mode=3;q3=shuffle([...TP.items]);i3=0;ok3=new Set();bad3={};lock3=false;m3.load(TP);m3.labels({});
  $("g3N").textContent=TP.items.length;$("g3n").textContent=0;$("g3t").textContent="0:00";
  $("g3fb").className="fb info";$("g3fb").textContent="";learn("g3learn");show("g3");m3.reset();startTimer("g3t");quitFn=g3end;ask3();}
function ask3(){const s=q3[i3];$("g3k").textContent=`${i3+1}/${q3.length}`;
  $("g3lab").textContent=TP.flag?L("whereflag"):L("where");$("g3q").textContent=TP.flag?"":nm(s)+"?";
  $("g3img").hidden=!TP.flag;if(TP.flag)$("g3img").src=FLAG[s];}
const lab3=extra=>m3.labels(Object.assign(Object.fromEntries([...ok3,...Object.keys(bad3)].map(x=>[x,TP.kind==="shape"?abl(x):nm(x)])),extra||{}));
function next3(d,at){lock3=true;const run=q3;setTimeout(()=>{if(mode!==3||q3!==run)return;lock3=false;i3++;if(i3>=q3.length)g3end(at);else ask3();},d);}
function tap3(t){if(mode!==3||lock3)return;const s=q3[i3],fb=$("g3fb");
  if(t===s){ok3.add(s);m3.paths[s].classList.add("found");$("g3n").textContent=ok3.size;vib();
    const shown=learn("g3learn",s,true);fb.className="fb ok";fb.textContent=shown?"":L("right");lab3();
    if(shown&&i3+1>=q3.length){clearInterval(timer);next3(shown,secs());}else next3(250);return;}
  bad3[s]=t;const pt=m3.paths[t],ps=m3.paths[s];pt.classList.add("wrong");ps.classList.add("show");m3.ensure(s);
  learn("g3learn");lab3({[s]:TP.kind==="point"?nm(s):nmS(s)});
  fb.className="fb bad";fb.textContent=L("wrong3")(nmS(t),TP.cap?nmL(s):nmS(s));
  lock3=true;setTimeout(()=>{pt.classList.remove("wrong");ps.classList.remove("show");ps.classList.add("miss");if(mode===3)lab3();next3(0);},1700);}
function g3end(at){clearInterval(timer);const t=typeof at==="number"?at:secs();
  const miss=Object.entries(bad3).map(([s,x])=>L("miss3")(TP.flag?L("flagn")(nmS(s)):TP.cap?nmL(s):nm(s),nmS(x)));
  finish({mode:3,n:ok3.size,t,done:ok3.size+miss.length,miss,ans:{...bad3},colors:Object.fromEntries(TP.items.map(s=>[s,ok3.has(s)?"ok":s in bad3?"miss":"none"]))});}

// ---------- license plate game (modes 1-3) ----------
const mk=makeMap($("gkmap"),kTap);
let kq=[],ki=0,kok=new Set(),kbad={},klock=false,kmode=0;
function kStart(m){mode=4;kmode=m;TP.items=shuffle([...TP.pool]).slice(0,20);kq=TP.items;ki=0;kok=new Set();kbad={};klock=false;
  $("gkN").textContent=kq.length;$("gkn").textContent=0;$("gkt").textContent="0:00";$("gkfb").className="fb info";$("gkfb").textContent="";
  $("gkform").hidden=m!==1;$("gkopts").hidden=m!==2;$("gkmap").hidden=m!==3;$("gklab").textContent=L(m===3?"kwhere":"kwhat");$("gkin").placeholder=TP.ph;
  $("gk").classList.toggle("withmap",m===3);show("gk");if(m===3){mk.load(T.bl);mk.labels({});mk.reset();}
  startTimer("gkt");quitFn=kEnd;kAsk();if(m===1)setTimeout(()=>$("gkin").focus(),50);}
function kAsk(){const c=kq[ki];$("gkplate").textContent=c;$("gkk").textContent=`${ki+1}/${kq.length}`;$("gkin").value="";
  if(kmode===2){const opts=[c],used=new Set([KZ[c].p]);const all=Object.keys(KZ);
    while(opts.length<4){const o=all[Math.floor(Math.random()*all.length)];if(!used.has(KZ[o].p)){used.add(KZ[o].p);opts.push(o);}}
    $("gkopts").innerHTML=shuffle(opts).map(o=>`<button data-k="${o}">${KZ[o].p}</button>`).join("");}}
function kNext(d){klock=true;setTimeout(()=>{if(mode!==4)return;klock=false;ki++;if(ki>=kq.length)kEnd();else kAsk();},d);}
function kRight(c){kok.add(c);$("gkn").textContent=kok.size;vib();$("gkfb").className="fb ok";$("gkfb").textContent=L("kright")(c,kzName(c));}
function kWrong(c,x){kbad[c]=x;$("gkfb").className="fb bad";$("gkfb").textContent=L("kwrong")(c,kzName(c));}
function kCheck(v,c,live){const q=norm(v);if(!q)return false;const keys=[KZ[c].p,...KZ[c].acc].map(norm);if(keys.includes(q))return true;if(live)return false;
  const tol=q.length<=4?0:q.length<=6?1:q.length<=10?2:3;return keys.some(k=>dist(q,k)<=tol);}
$("gkin").addEventListener("input",()=>{if(mode!==4||kmode!==1||klock)return;const c=kq[ki];if(kCheck($("gkin").value,c,true)){kRight(c);kNext(0);}});
$("gkform").addEventListener("submit",e=>{e.preventDefault();if(mode!==4||klock)return;const c=kq[ki],v=$("gkin").value.trim();if(!v)return;
  if(kCheck(v,c))kRight(c);else kWrong(c,v);kNext(0);$("gkin").focus();});
$("gkskip").onclick=()=>{if(mode!==4||klock)return;kWrong(kq[ki],null);kNext(0);$("gkin").focus();};
$("gkopts").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(!b||mode!==4||klock)return;const c=kq[ki];
  for(const o of $("gkopts").children)o.classList.add(o.dataset.k===c?"right":o===b?"wrong":"off");
  if(b.dataset.k===c){kRight(c);kNext(600);}else{kWrong(c,KZ[b.dataset.k].p);kNext(1600);}});
function kTap(st){if(mode!==4||kmode!==3||klock)return;const c=kq[ki],want=KZ[c].st,pt=mk.paths[st],pw=mk.paths[want];
  if(st===want){kRight(c);pt.classList.add("found");mk.labels({[st]:c});setTimeout(()=>{pt.classList.remove("found");mk.labels({});},600);kNext(600);return;}
  kbad[c]=nmS(st);pt.classList.add("wrong");pw.classList.add("show");mk.labels({[want]:nmS(want)});
  $("gkfb").className="fb bad";$("gkfb").textContent=L("kwrong3")(c,kzName(c),nmS(want));
  setTimeout(()=>{pt.classList.remove("wrong");pw.classList.remove("show");mk.labels({});},1800);kNext(1800);}
function kEnd(){clearInterval(timer);const t=secs();
  const miss=Object.entries(kbad).map(([c,x])=>L("kmiss")(c,kzName(c),x));
  finish({mode:kmode,plate:true,n:kok.size,t,done:kok.size+miss.length,miss,colors:{},codes:kq.map(c=>[c,kok.has(c)?"ok":c in kbad?"miss":"none"])});}

// ---------- result / scorecard ----------
let last=null,resText="",resFile=null;
function finish(r){mode=0;last=r;const name=$("pname").value.trim(),N=TP.items.length;
  const key=bestKey(r.mode),b=store.get(key,null);const better=!b||r.n>b.n||(r.n===b.n&&r.t<b.t);
  const record=better&&(r.mode===1||r.done===N);if(record)store.set(key,{n:r.n,t:r.t});renderBest();
  const modeTxt=TP.label+" · "+mName(r.mode);
  $("rtitle").textContent=r.n===N?L("perfect")(N):r.n>=N*.8?L("great"):r.n>=N/2?L("good"):L("result");
  const sub=r.mode===1&&!TP.flag&&!TP.plate?L("sub1")(TP.noun,fmt(r.t)):r.mode===2?L("sub2")(fmt(r.t)):L("sub3")(fmt(r.t));
  const praise=record&&b?L("record"):r.n>=N/2?$("rtitle").textContent:"",beat=L(r.n===N?"beatall":"beat");
  resText=`Geo-Quiz: ${modeTxt}${name?" · "+name:""}\n${r.n}/${N} ${sub}${record&&b?"\n"+L("record"):""}\n${beat}`;
  $("rtext").textContent=resText+"\n"+APP;
  $("rmissed").textContent=r.plate?(r.miss.length?L("wrongs")(r.miss.length)+r.miss.join(" · "):L("nomix")):r.mode===1?(r.miss.length?(TP.flag?L("wrongs")(r.miss.length):L("missing"))+r.miss.join(", "):""):
    r.mode===3?(r.miss.length?L("mixes")(r.miss.length)+r.miss.join(" · ")+".":L("nomix")):
    [r.mix.length?L("mixes")(r.mix.length)+r.mix.join(" · ")+".":L("nomix"),r.open.length?L("open")+r.open.join(", "):""].filter(Boolean).join("\n\n");
  setCard(card(r,name,sub,N,praise,beat));$("rview").hidden=!!r.plate;show("res");}
// ---------- review the solution on a zoomable map ----------
const mr=makeMap($("rvmap"),tapR);
let rsel=null,rmine=false,rfact="";
const rcls={ok:"found",miss:"miss",none:""};
function rvOpen(){if(!last||last.plate)return;rsel=null;rmine=false;mr.load(TP);
  const N=TP.items.length;$("rvn").textContent=last.n;$("rvN").textContent=N;
  $("rvrow").hidden=last.mode!==2;rvPaint();show("rv");mr.reset();}
function rvLabel(x){return TP.flag?{img:FLAG[x]}:TP.kind==="shape"?(TP.cap?nm(x):abl(x)):nm(x);}
function rvPaint(){const r=last,a=r.ans||{};
  for(const [k,p] of Object.entries(mr.paths)){const base=p.dataset.c||"st"+(p.tagName==="circle"?" pt":"");
    let c=rcls[r.colors[k]]||"";if(rsel){if(k===rsel)c="show";else if(a[rsel]&&a[rsel]===k&&r.colors[rsel]==="miss")c="set";}
    p.setAttribute("class",base+(c?" "+c:""));}
  let L1={};
  if(rmine)L1=Object.fromEntries(Object.entries(a).filter(([k,g])=>g).map(([k,g])=>[k,rvLabel(g)]));
  else if(TP.kind==="shape")L1=Object.fromEntries(TP.items.map(x=>[x,rvLabel(x)]));
  else L1=Object.fromEntries(TP.items.filter(x=>r.colors[x]==="miss").map(x=>[x,rvLabel(x)]));
  if(rsel&&!rmine)L1[rsel]=TP.kind==="shape"&&!TP.flag&&!TP.cap?nmS(rsel):rvLabel(rsel);
  if(rsel&&!rmine&&a[rsel]&&r.colors[rsel]==="miss"&&TP.items.includes(a[rsel])&&last.mode!==1)L1[a[rsel]]=TP.kind==="shape"&&!TP.flag&&!TP.cap?nmS(a[rsel]):rvLabel(a[rsel]);
  mr.labels(L1);
  $("rvmine").textContent=L(rmine?"rvright":"rvmine");
  $("rvfact").textContent=rsel?rfact:"";$("rvfact").hidden=!rsel||!rfact;
  const fb=$("rvfb");if(!rsel){fb.className="fb info";fb.textContent=L("rvtip");return;}
  const s=rsel,st=r.colors[s],g=a[s],who=TP.flag?L("flagn")(nmS(s)):nmL(s),more=capOf(s)&&!(TP.cap&&st!=="miss")?" · "+capOf(s):"";
  if(st==="ok"){fb.className="fb ok";fb.textContent=L("rvok")(who)+more;return;}
  fb.className=st==="miss"?"fb bad":"fb info";
  if(st==="none"){fb.textContent=L(r.mode===3?"rvnotask":"rvopen")(who)+more;return;}
  if(r.mode===1)fb.textContent=TP.flag?(g?L("rvflag1")(nmS(s),nmS(g)):L("rvskip")(who)):L("rvmissing")(who);
  else if(r.mode===2)fb.textContent=TP.flag?L("rvflag2")(nmS(s),nmS(g)):L("rvgave")(TP.cap?L("capof")(nmS(s)).replace("?",""):nmS(s),nm(g),nm(s));
  else fb.textContent=L("rvtap")(who,nmS(g));
  if(!TP.cap)fb.textContent+=more;}
function tapR(s){rsel=rsel===s?null:s;rfact=rsel?nextFact(rsel):"";rvPaint();}
$("rview").onclick=rvOpen;
$("rvback").onclick=()=>show("res");
$("rvmine").onclick=()=>{rmine=!rmine;rvPaint();};
// ---------- explore the world: tap a country, see name, capital, flag and a fact ----------
const mx=makeMap($("exmap"),tapX);
let xsel=null,xfact="";
function exOpen(){mode=0;xsel=null;mx.load(T.w_all);mx.labels({});exPaint();show("ex");mx.reset();}
function exPaint(){const s=xsel;
  for(const [k,p] of Object.entries(mx.paths))p.setAttribute("class",(p.dataset.c||"st"+(p.tagName==="circle"?" pt":""))+(k===s?" show":""));
  $("extip").hidden=!!s;$("exinfo").hidden=!s;if(!s)return;
  const i=lang==="en"?1:0,c=Object.keys(CONT).find(k=>k!=="all"&&s in WD.maps[k].abbr),cap=WCAP[s];
  $("exflag").src=FLAG[s];$("exflag").alt=L("flagn")(nmS(s));$("exname").textContent=nmS(s);
  $("excap").textContent=`${L("capital")}: ${lang==="en"&&cap[1]||cap[0]}`;$("excont").textContent=c?CONT[c][i]:["Europa","Europe"][i];$("exfact").textContent=xfact;}
function tapX(s){xsel=xsel===s?null:s;const a=xsel&&window.FACTS[s];
  if(a){const seen=store.get("facts",{}),n=seen[s]||0;seen[s]=n+1;store.set("facts",seen);xfact=a[n%a.length][lang==="en"?1:0];}else xfact="";
  exPaint();}
$("explore").onclick=exOpen;
$("exback").onclick=()=>show("start");
// Scorecard, 1080 x 1350: result on top, map edge to edge (upright maps: right-hand column), below it the
// share of each answer as a bar, then the invitation with link and QR code.
function card(r,name,sub,N,praise,beat){
  const W=1080,H=1350,M=64,MB=1080,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  const A="Archivo, Inter, sans-serif",I="Inter, sans-serif",col={ok:"#17a05d",miss:"#e5483b",none:"#c4cad6"};
  // text that shrinks to fit; returns its width
  const fit=(t,px,py,max,size,font,w)=>{do x.font=`${w} ${size}px ${font}`;while(x.measureText(t).width>max&&--size>16);x.fillText(t,px,py);return x.measureText(t).width;};
  const lines=(t,max)=>{const o=[""];for(const w of t.split(" ")){const n=o[o.length-1]?o[o.length-1]+" "+w:w;if(o[o.length-1]&&x.measureText(n).width>max)o.push(w);else o[o.length-1]=n;}return o;};
  const para=(t,px,py,max,lh)=>{for(const l of lines(t,max)){x.fillText(l,px,py);py+=lh;}return py;};
  x.fillStyle="#1f4ed8";x.fillRect(0,0,W,H);x.fillStyle="#fff";
  const tall=!r.plate&&TP.vb[3]>TP.vb[2]*.95,box=tall?[500,0,W-500,MB]:[0,480,W,MB-480],cw=(tall?500:W)-M-(tall?32:M);
  // who, what
  let y=100;if(name){fit(name,M,y,cw,36,I,600);y+=72;}else y=120;
  const [topicT,...rest]=TP.label.split(" · ");fit(topicT,M,y,cw,68,A,800);y+=52;
  x.globalAlpha=.88;x.font=`600 34px ${I}`;
  if(tall)for(const t of [...rest,mName(r.mode)])y=para(t,M,y,cw,44);else fit([...rest,mName(r.mode)].join(" · "),M,y,cw,34,I,600);
  x.globalAlpha=1;
  // score
  const sy=tall?590:430;let ss=210,nw,Nw;
  do{x.font=`800 ${ss}px ${A}`;nw=x.measureText(String(r.n)).width;x.font=`800 ${ss*.42}px ${A}`;Nw=x.measureText("/"+N).width;}while(nw+Nw+10>(tall?cw:600)&&--ss>80);
  x.font=`800 ${ss}px ${A}`;x.fillText(String(r.n),M-ss*.03,sy);
  x.font=`800 ${ss*.42}px ${A}`;x.globalAlpha=.7;x.fillText("/"+N,M+nw+6,sy);x.globalAlpha=1;
  const tx=tall?M:M+nw+Nw+52,tw=tall?cw:W-M-tx;x.fillStyle="#ffd54a";x.font=`800 44px ${A}`;
  const pl=praise?lines(praise,tw):[];let ty=tall?sy+82:sy-54-(pl.length-1)*48;for(const l of pl){fit(l,tx,ty,tw,44,A,800);ty+=48;}
  x.fillStyle="#fff";x.font=`600 32px ${I}`;para(sub,tx,ty+(tall?4:0),tw,40);
  // map or number plates
  x.fillStyle="#fff";x.fillRect(...box);
  if(r.plate){const cols=4,pw=216,ph=80,gx=(box[2]-cols*pw)/(cols+1),rows=Math.ceil(r.codes.length/cols),gy=(box[3]-rows*ph)/(rows+1);
    r.codes.forEach(([c,st],i)=>{const px=box[0]+gx+(i%cols)*(pw+gx),py=box[1]+gy+Math.floor(i/cols)*(ph+gy);
      x.fillStyle=col[st];roundRect(x,px-7,py-7,pw+14,ph+14,16);x.fill();
      x.fillStyle="#fff";roundRect(x,px,py,pw,ph,9);x.fill();x.fillStyle="#1f4ed8";x.fillRect(px,py,30,ph);
      x.fillStyle="#141821";x.font=`800 46px ${A}`;x.textAlign="center";x.fillText(c,px+30+(pw-30)/2,py+ph/2+17);x.textAlign="left";});
  }else{
  x.save();x.beginPath();x.rect(...box);x.clip();
  const [VX,VY,VW,VH]=TP.vb,s=Math.min((box[2]-48)/VW,(box[3]-48)/VH);
  x.save();x.translate(box[0]+(box[2]-VW*s)/2-VX*s,box[1]+(box[3]-VH*s)/2-VY*s);x.scale(s,s);
  x.lineWidth=1.2/s*.9;x.strokeStyle="#fff";x.lineJoin="round";
  x.fillStyle="#e7eaf0";for(const d of TP.bg||[]){const p=new Path2D(d);x.fill(p);x.stroke(p);}
  if(TP.kind==="geo"){const G=TP.geo,base={sea:"#cfe0f3",mtn:"#d8cdb8",lake:"#cfe0f3",riv:"#7aa7d6"},cc=st=>r.colors[st]==="none"?base[G[st].c]:col[r.colors[st]];
    for(const st of TP.items.filter(k=>G[k].c==="sea")){const p=new Path2D(G[st].d);x.fillStyle=cc(st);x.fill(p);}
    x.fillStyle="#e7eaf0";for(const d of TP.bg){const p=new Path2D(d);x.fill(p);x.stroke(p);}
    for(const st of TP.items){const g=G[st];if(g.c==="sea")continue;
      if(g.t==="a"){const p=new Path2D(g.d);x.fillStyle=cc(st);x.fill(p);}
      else if(g.t==="l"){const p=new Path2D(g.d);x.save();x.strokeStyle=cc(st);x.lineWidth=(r.colors[st]==="none"?2:3.2)/s;x.stroke(p);x.restore();}
      else{x.beginPath();x.moveTo(g.x,g.y-9/s*1.6);x.lineTo(g.x+8/s*1.6,g.y+6/s*1.6);x.lineTo(g.x-8/s*1.6,g.y+6/s*1.6);x.closePath();x.fillStyle=cc(st)==="#d8cdb8"?"#8a7a5c":cc(st);x.fill();}}}
  else if(TP.kind==="shape"){const dots=TP.dots||{};
    for(const st of TP.items){const p=new Path2D(TP.shapes[st]);x.fillStyle=dots[st]?"#e7eaf0":col[r.colors[st]];x.fill(p);x.stroke(p);}
    x.lineWidth=1.5/s;for(const [st,[dx,dy]] of Object.entries(dots)){x.beginPath();x.arc(dx,dy,6/s*1.6,0,7);x.fillStyle=col[r.colors[st]];x.fill();x.stroke();}
    if(r.lbl){x.fillStyle="#fff";x.textAlign="center";x.textBaseline="middle";
      for(const [lx,ly,fs,t] of r.lbl){if(!fs)continue;x.font=`700 ${Math.min(bt()==="bl"?26:["at","ch"].includes(bt())?20:16,fs*1.5)}px Inter, sans-serif`;x.fillText(t,lx,ly);}x.textAlign="left";x.textBaseline="alphabetic";}}
  else{const rr=(N>40?4.5:6)/s*1.8;x.strokeStyle="#fff";x.lineWidth=1.5/s;
    for(const st of TP.items){x.beginPath();x.arc(CITY[st][0],CITY[st][1],rr,0,7);x.fillStyle=col[r.colors[st]];x.fill();x.stroke();}}
  x.restore();
  x.restore();}
  // share of each answer, with numbers
  const st=r.plate?r.codes.map(z=>z[1]):TP.items.map(k=>r.colors[k]),cnt=k=>st.filter(z=>z===k).length;
  const l2=L("lg2"),l1=r.mode===2&&!r.plate?l2:L(r.mode===1&&!TP.flag&&!TP.plate?"lg1":"lg3");
  let bx=0,lx=M;x.font=`600 26px ${I}`;
  for(const [k,t] of [["ok",l1[0]],["miss",l1[1]],["none",l2[2]]]){const n=cnt(k);if(!n)continue;const w=W*n/st.length;
    x.fillStyle=col[k];x.fillRect(bx,MB,w+1,18);bx+=w;
    roundRect(x,lx,1127,24,24,5);x.fill();x.fillStyle="#fff";const s=n+" "+t;x.fillText(s,lx+34,1148);lx+=34+x.measureText(s).width+32;}
  // invitation
  const q=qrPath(APP),qs=184,qx=W-M-qs,qy=1128;let fw=W-2*M;
  if(q){fw=qx-M-32;x.fillStyle="#fff";roundRect(x,qx,qy,qs,qs,14);x.fill();x.save();x.translate(qx,qy);x.scale(qs/(q.n+4),qs/(q.n+4));x.fillStyle="#141821";x.fill(new Path2D(q.d));x.restore();}
  x.fillStyle="#fff";fit(beat,M,1226,fw,46,A,800);fit(APP.replace(/^https?:\/\//,"").replace(/\/$/,""),M,1270,fw,28,I,600);
  x.globalAlpha=.8;fit("Geo-Quiz, "+new Date().toLocaleDateString(lang==="en"?"en-GB":"de-DE"),M,1310,fw,24,I,400);x.globalAlpha=1;
  return c.toDataURL("image/png");}
function roundRect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
// ---------- share the result ----------
function setCard(url){$("rimg").src=$("rsimg").src=url;resFile=null;
  try{const b=atob(url.split(",")[1]);resFile=new File([Uint8Array.from(b,z=>z.charCodeAt(0))],"geo-quiz-scorecard.png",{type:"image/png"});}catch(e){}}
// Firefox has navigator.share but no files yet (as of 162), and inside a claude.ai artifact sharing is off: then the dialog helps.
const canFiles=()=>{try{return !!resFile&&!!navigator.canShare&&navigator.canShare({files:[resFile]})}catch(e){return false}};
function openResShare(){const ff=/Firefox/.test(navigator.userAgent)&&/Android/.test(navigator.userAgent);
  $("rshow").textContent=L(ff?"rsff":matchMedia("(pointer:coarse)").matches?"rstouch":"rsdesk")+" "+L("rsqr");
  $("rssave").hidden=!ONWEB;$("rscopy").hidden=!window.ClipboardItem;$("rstext").textContent=L(navigator.share&&ONWEB?"shtext":"copytext");
  $("rswa").href="https://wa.me/?text="+encodeURIComponent(resText+"\n"+APP);
  $("rstg").href="https://t.me/share/url?url="+encodeURIComponent(APP)+"&text="+encodeURIComponent(resText);
  $("ressh").classList.add("on");}
// The link goes into the text: many apps drop a separate url when a file is attached.
$("rsh").onclick=async()=>{if(!canFiles()){openResShare();return;}
  try{await navigator.share({files:[resFile],text:resText+"\n"+APP});}catch(e){if(e&&(e.name==="AbortError"||e.name==="InvalidStateError"))return;openResShare();}};
const flash=(id,k,back)=>{$(id).textContent=L(k);setTimeout(()=>$(id).textContent=L(back),2500);};
$("rssave").onclick=()=>{const a=document.createElement("a"),u=URL.createObjectURL(resFile);a.href=u;a.download=resFile.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);};
$("rscopy").onclick=async()=>{try{await navigator.clipboard.write([new ClipboardItem({"image/png":resFile})]);flash("rscopy","copied","copyimg");}catch(e){flash("rscopy","imgfail","copyimg");}};
$("rstext").onclick=async()=>{const t=resText+"\n"+APP;
  if(navigator.share&&ONWEB){try{await navigator.share({text:t});return;}catch(e){if(e&&e.name==="AbortError")return;}}
  try{await navigator.clipboard.writeText(t);flash("rstext","copied","copytext");}catch(e){flash("rstext","imgfail","copytext");}};
$("rsclose").onclick=()=>$("ressh").classList.remove("on");
$("ressh").addEventListener("click",e=>{if(e.target.id==="ressh")$("ressh").classList.remove("on");});
$("rcopy").onclick=async()=>{try{await navigator.clipboard.writeText($("rtext").textContent);$("rcopy").textContent=L("copied");}
  catch(e){$("rcopy").textContent=L("copyfail");}setTimeout(()=>$("rcopy").textContent=L("copyres"),2500);};
$("ragain").onclick=()=>last&&(last.plate?kStart(last.mode):[null,g1start,g2start,g3start][last.mode]());
$("rhome").onclick=()=>show("start");
// ---------- share the app ----------
let TOP=true;try{TOP=window.top===window.self}catch(e){TOP=false}
const ONWEB=TOP&&/^https?:$/.test(location.protocol); // eigenes Hosting (z. B. GitHub Pages); im Claude-Artefakt läuft die App in einem Rahmen
const APP=ONWEB?location.origin+location.pathname.replace(/index\.html$/,""):"https://claude.ai/artifact/SXrzQ652Cczv7dfB6Zpcon";
$("shlink").textContent=APP;
function qrPath(t){try{const q=qrcode(0,"M");q.addData(t);q.make();const n=q.getModuleCount();let d="";
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+2},${r+2}h1v1h-1z`;return {n,d};}catch(e){return null}}
{const q=qrPath(APP);if(q)$("qrbox").innerHTML=`<svg viewBox="0 0 ${q.n+4} ${q.n+4}" shape-rendering="crispEdges"><rect width="${q.n+4}" height="${q.n+4}" fill="#fff"/><path fill="#000" d="${q.d}"/></svg>`;}
// the scorecard is drawn on a canvas, which does not wait for fonts
if(document.fonts)for(const f of ["800 20px Archivo","400 20px Inter","600 20px Inter","700 20px Inter"])document.fonts.load(f).catch(()=>{});
if(ONWEB&&"serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
$("infob").onclick=()=>$("info").classList.add("on");
$("infoclose").onclick=()=>$("info").classList.remove("on");
$("info").addEventListener("click",e=>{if(e.target.id==="info")$("info").classList.remove("on");});
$("wipe").onclick=()=>{try{for(const k of Object.keys(localStorage))if(k.startsWith("usq_"))localStorage.removeItem(k);}catch(e){}
  $("pname").value="";renderBest();applyTheme();vibLabel();$("wipe").textContent=L("wiped");};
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
$("m1").onclick=()=>TP.plate?kStart(1):g1start();$("m2").onclick=()=>TP.plate?kStart(2):g2start();$("m3").onclick=()=>TP.plate?kStart(3):g3start();
// ---------- theme and vibration ----------
function applyTheme(){const t=store.get("theme","auto");if(t==="auto")delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;
  $("themeb").textContent=L("th_"+t);}
$("themeb").onclick=()=>{const o=["auto","light","dark"];store.set("theme",o[(o.indexOf(store.get("theme","auto"))+1)%3]);applyTheme();};
$("vibb").hidden=!canVib;
const vibLabel=()=>$("vibb").textContent=L(store.get("vib",true)?"vibon":"viboff");
$("vibb").onclick=()=>{store.set("vib",!store.get("vib",true));vibLabel();vib();};
// ---------- language ----------
function setLang(l){lang=l==="en"?"en":"de";document.documentElement.lang=lang;
  for(const e of document.querySelectorAll("[data-i]"))e.textContent=L(e.dataset.i);
  for(const e of document.querySelectorAll("[data-ip]"))e.placeholder=L(e.dataset.ip);
  for(const e of document.querySelectorAll("[data-ia]"))e.setAttribute("aria-label",L(e.dataset.ia));
  for(const e of document.querySelectorAll("[data-ialt]"))e.alt=L(e.dataset.ialt);
  for(const e of document.querySelectorAll('[data-z="reg"]'))e.textContent=rl((T[topic].regions||[])[+e.dataset.r]||{label:"|"});
  for(const e of document.querySelectorAll("[data-lang]"))e.hidden=e.dataset.lang!==lang;
  shareLinks();topicButtons();setTopic(topic);applyTheme();vibLabel();}
$("langb").onclick=()=>{const l=lang==="de"?"en":"de";store.set("lang",l);setLang(l);};
topic=T[store.get("topic","us")]?store.get("topic","us"):"us";
setLang(store.get("lang",null)||((navigator.language||"").toLowerCase().startsWith("de")?"de":"en"));
}
