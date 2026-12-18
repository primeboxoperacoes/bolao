/* Técnico 98 — motor determinístico.
   Mesmo seed + mesmas jogadas = mesmo resultado em qualquer aparelho.
   Regras: sem Math.pow/exp/random no motor; embaralhar só com Fisher-Yates. */
(function(G){
"use strict";
// Formato jogador: POS:Nome:Força:Idade
const SA=[
["Flamengo","FLA","#d00000","#000",78000,10,38,"G:Rossi:41:30,G:Matheus Cunha:30:24,D:Varela:37:33,D:Emerson Royal:36:27,D:Léo Ortiz:40:30,D:Léo Pereira:39:30,D:Danilo:37:35,D:Alex Sandro:36:35,D:Ayrton Lucas:35:28,M:Jorginho:40:34,M:Pulgar:37:32,M:De la Cruz:39:29,M:Saúl:38:31,M:Evertton Araújo:33:23,M:Arrascaeta:44:32,M:Lucas Paquetá:43:29,M:Carrascal:40:27,A:Pedro:43:29,A:Bruno Henrique:36:35,A:Samuel Lino:39:26,A:Plata:39:25,A:Luiz Araújo:37:30"],
["Palmeiras","PAL","#006437","#fff",43000,9,38,"G:Carlos Miguel:39:27,G:Marcelo Lomba:30:39,D:Gustavo Gómez:39:33,D:Murilo:37:29,D:Bruno Fuchs:37:27,D:Giay:36:22,D:Khellven:35:25,D:Piquerez:37:27,D:Jefté:34:22,M:Aníbal Moreno:38:27,M:Andreas Pereira:39:30,M:Marlon Freitas:37:31,M:Lucas Evangelista:36:31,M:Maurício:37:25,M:Allan:34:22,A:Vitor Roque:42:21,A:Flaco López:40:25,A:Facundo Torres:39:26,A:Ramón Sosa:37:26,A:Paulinho:37:25,A:Felipe Anderson:36:33"],
["Cruzeiro","CRU","#0033a0","#fff",61000,9,36,"G:Cássio:37:39,G:Otávio:29:23,D:William:35:31,D:Fagner:34:37,D:Fabrício Bruno:38:30,D:Jonathan Jesus:35:27,D:Villalba:34:27,D:Kaiki:35:23,D:Kauã Prates:33:20,M:Lucas Romero:37:32,M:Christian:36:25,M:Matheus Henrique:38:28,M:Gerson:41:29,M:Lucas Silva:35:33,M:Eduardo:35:36,M:Matheus Pereira:41:30,A:Kaio Jorge:41:24,A:Arroyo:36:22,A:Wanderson:35:31,A:Sinisterra:36:27,A:Gabigol:37:29"],
["Fluminense","FLU","#7a0026","#fff",78000,8,35,"G:Fábio:37:46,G:Vitor Eudes:29:26,D:Samuel Xavier:34:36,D:Guga:34:28,D:Thiago Silva:39:42,D:Freytes:36:25,D:Ignácio:35:28,D:Renê:34:34,D:Fuentes:34:28,M:Martinelli:37:25,M:Hércules:37:25,M:Bernal:35:26,M:Nonato:35:27,M:Lucho Acosta:40:31,M:Ganso:36:37,M:Savarino:38:29,M:Canobbio:37:27,A:Germán Cano:36:38,A:Everaldo:34:35,A:Serna:37:27,A:Soteldo:36:29"],
["Bahia","BAH","#0050a0","#fff",47000,8,34,"G:Ronaldo:34:29,G:Marcos Felipe:35:30,D:Gilberto:35:33,D:Santiago Arias:35:34,D:David Duarte:35:30,D:Kanu:35:28,D:Ramos Mingo:35:26,D:Luciano Juba:37:26,M:Jean Lucas:37:27,M:Caio Alexandre:37:27,M:Rodrigo Nestor:36:25,M:Everton Ribeiro:37:37,M:Michel Araújo:35:29,M:Cauly:36:30,A:Erick Pulga:37:25,A:Willian José:37:34,A:Ademir:35:30,A:Tiago:34:24,A:Kayky:33:23"],
["Athletico-PR","CAP","#c8102e","#000",42000,7,33,"G:Santos:36:36,G:Mycael:32:22,D:Esquivel:34:26,D:Benavídez:34:25,D:Arthur Dias:34:26,D:Aguirre:33:27,D:Léo Derik:33:24,D:Gamarra:34:26,M:Felipinho:35:24,M:Zapelli:37:24,M:Raul:34:29,M:Patrick:34:32,M:Luiz Fernando:33:30,M:Bruninho:34:23,A:Kevin Viveros:39:26,A:Mendoza:36:26,A:Julimar:34:29,A:Renan Peixoto:32:26"],
["Santos","SAN","#ffffff","#000",16000,8,33,"G:Gabriel Brazão:36:26,G:Diógenes:29:24,D:Igor Vinícius:33:28,D:Zé Ivaldo:34:29,D:Luan Peres:34:31,D:Adonis Frías:35:27,D:Escobar:34:28,D:Souza:33:21,M:Zé Rafael:36:32,M:João Schmidt:35:33,M:Thaciano:35:31,M:Gabriel Bontempo:34:23,M:Rollheiser:36:25,M:Neymar:41:34,M:Miguelito:34:22,A:Guilherme:35:30,A:Barreal:36:25,A:Tiquinho Soares:35:35,A:Lautaro Díaz:35:28"],
["RB Bragantino","RBB","#ffffff","#d50032",17000,4,33,"G:Cleiton:36:28,G:Lucão:30:25,D:Hurtado:33:26,D:Pedro Henrique:35:30,D:Alix Vinicius:34:25,D:Guilherme Lopes:34:25,D:Juninho Capixaba:34:28,D:Gustavo Marques:34:23,M:Gabriel:35:27,M:Eric Ramires:35:26,M:Jhon Jhon:36:24,M:Lucas Barbosa:34:24,M:Matheus Fernandes:34:28,A:Eduardo Sasha:35:34,A:Isidro Pitta:36:27,A:Laquintana:35:25,A:Vinicinho:34:23,A:Fernando:33:23"],
["Vasco","VAS","#000000","#fff",22000,9,33,"G:Léo Jardim:38:31,G:Daniel Fuzato:30:29,D:Paulo Henrique:34:29,D:Puma Rodríguez:35:27,D:Robert Renan:35:23,D:Cuesta:35:29,D:Lucas Freitas:34:24,D:Lucas Piton:36:26,M:Thiago Mendes:35:34,M:Hugo Moura:35:28,M:Tchê Tchê:34:34,M:Philippe Coutinho:38:34,M:Nuno Moreira:36:27,M:Andrés Gómez:36:24,A:Vegetti:38:38,A:Adson:35:25,A:David:35:31,A:GB:33:22"],
["Atlético-MG","CAM","#000000","#fff",46000,9,34,"G:Everson:37:36,G:Gabriel Delfim:30:24,D:Natanael:34:24,D:Lyanco:36:29,D:Junior Alonso:36:33,D:Ruan:34:31,D:Vitor Hugo:34:35,D:Guilherme Arana:38:29,M:Alan Franco:35:27,M:Fausto Vera:36:26,M:Alexsander:35:23,M:Igor Gomes:35:27,M:Gustavo Scarpa:38:32,M:Bernard:36:33,A:Hulk:39:40,A:Dudu:37:34,A:Cuello:36:26,A:Rony:35:31,A:Biel:34:25,A:Cassierra:34:29"],
["São Paulo","SAO","#ffffff","#e30613",66000,9,34,"G:Rafael:37:36,G:Young:29:23,D:Rafinha:33:41,D:Cédric:33:34,D:Arboleda:36:34,D:Alan Franco:35:29,D:Sabino:35:29,D:Ferraresi:36:27,D:Wendell:35:32,D:Enzo Díaz:35:30,M:Marcos Antônio:36:26,M:Alisson:35:32,M:Pablo Maia:36:24,M:Bobadilla:35:26,M:Oscar:36:35,M:Luciano:36:33,A:Lucas Moura:38:34,A:Calleri:37:32,A:Ferreirinha:35:28,A:Tapia:35:24"],
["Corinthians","COR","#ffffff","#000",49000,10,34,"G:Hugo Souza:38:27,G:Felipe Longo:29:21,D:Matheuzinho:35:26,D:Gustavo Henrique:35:33,D:André Ramalho:35:34,D:Félix Torres:35:29,D:Cacá:34:27,D:Angileri:35:32,D:Matheus Bidu:34:27,M:Raniele:35:29,M:José Martínez:36:31,M:Breno Bidon:36:21,M:Maycon:35:29,M:André Carrillo:36:35,M:Rodrigo Garro:39:28,M:Memphis Depay:41:32,A:Yuri Alberto:39:25,A:Romero:35:33,A:Talles Magno:35:24,A:Gui Negão:32:19"],
["Coritiba","CFC","#00543c","#fff",40000,6,31,"G:Pedro Morisco:34:22,D:Maicon:34:37,D:Jacy:33:31,D:Bruno Melo:33:34,D:Alex Silva:32:31,M:Sebastián Gómez:34:27,M:Vini Paulista:33:27,M:Josué:34:36,M:Lucas Ronier:33:21,A:Clayson:33:31,A:Pedro Rocha:34:31,A:Dellatorre:33:31"],
["Vitória","VIT","#e30613","#000",30000,7,31,"G:Lucas Arcanjo:34:27,D:Raúl Cáceres:33:34,D:Lucas Halter:33:26,D:Edu:33:31,D:Neris:33:33,D:Jamerson:32:30,M:Ronald:34:25,M:Baralhas:33:27,M:Willian Oliveira:33:32,M:Matheuzinho:34:26,M:Erick:33:28,A:Renato Kayzer:35:30,A:Renzo López:34:30,A:Osvaldo:33:38,A:Fabri:33:29"],
["Grêmio","GRE","#0a9bd7","#000",55000,9,33,"G:Weverton:36:38,G:Tiago Volpi:34:35,D:João Pedro:33:28,D:Kannemann:34:35,D:Gustavo Martins:34:22,D:Wagner Leonardo:34:26,D:Marlon:33:29,D:Viery:33:21,M:Arthur:36:30,M:Villasanti:36:29,M:Dodi:34:30,M:Edenílson:34:36,M:Cristian Olivera:35:24,M:Tetê:35:26,A:Carlos Vinícius:37:31,A:Amuzu:35:27,A:Braithwaite:35:35,A:André Henrique:33:23"],
["Mirassol","MIR","#ffd200","#006837",15000,3,31,"G:Walter:34:38,D:Lucas Ramon:33:32,D:João Victor:33:27,D:Jemmes:33:30,D:Reinaldo:34:36,D:Daniel Borges:32:32,M:Danielzinho:34:32,M:Neto Moura:34:29,M:Gabriel:33:26,M:Chico da Costa:34:30,A:Negueba:33:33,A:Alesson:34:29,A:Edson Carioca:33:28"],
["Novorizontino","NOV","#ffd200","#000",16000,2,30,""],
["Juventude","JUV","#009a44","#fff",19000,5,30,""],
["Fortaleza","FOR","#0a3d91","#e30613",63000,8,31,"G:João Ricardo:34:37,D:Tinga:33:32,D:Brítez:34:34,D:Kuscevic:33:30,D:Bruno Pacheco:33:31,D:Mancuso:33:33,M:Pochettino:35:30,M:Lucas Sasha:33:30,M:Matheus Rossetto:33:30,M:Pikachu:34:34,A:Lucero:36:34,A:Moisés:34:30,A:Marinho:34:36,A:Breno Lopes:33:30"],
["Vila Nova","VNO","#c8102e","#fff",11000,4,29,""]];
const SB=[
["Botafogo","BOT","#000000","#fff",44000,9,33,"G:John:35:29,G:Léo Linck:30:25,D:Vitinho:33:26,D:Alexander Barboza:36:31,D:Bastos:34:35,D:Kaio Pantaleão:33:30,D:Alex Telles:35:33,D:Cuiabano:34:23,M:Danilo Barbosa:34:30,M:Newton:33:30,M:Allan:33:35,M:Montoro:35:22,M:Joaquín Correa:36:32,A:Artur:35:28,A:Arthur Cabral:35:28,A:Chris Ramos:34:29,A:Matheus Martins:34:23,A:Santi Rodríguez:35:25"],
["Internacional","INT","#e30613","#fff",50000,9,33,"G:Rochet:37:33,G:Anthoni:30:24,D:Aguirre:33:27,D:Vitão:35:26,D:Mercado:34:39,D:Clayton Sampaio:33:26,D:Bernabei:36:26,D:Bruno Gomes:33:25,M:Thiago Maia:35:29,M:Bruno Henrique:34:36,M:Alan Patrick:37:35,M:Carbonero:35:26,M:Vitinho:34:27,M:Bruno Tabata:34:29,A:Borré:37:31,A:Enner Valencia:35:37,A:Ricardo Mathias:33:21"],
["Ceará","CEA","#000000","#fff",63000,8,30,"G:Bruno Ferreira:33:30,D:Fabiano Souza:32:28,D:Marllon:33:34,D:Willian Machado:33:30,D:Matheus Bahia:33:26,M:Fernando Sobral:34:31,M:Dieguinho:33:22,M:Lucas Mugni:34:34,M:Vina:34:35,A:Pedro Raul:34:30,A:Aylon:33:34,A:Galeano:33:27"],
["Sport","SPO","#e30613","#000",32000,8,30,"G:Gabriel:32:23,G:Caíque França:31:30,D:Rafael Thyere:33:33,D:Chico:32:34,D:Matheus Alexandre:32:26,M:Lucas Lima:34:36,M:Christian Rivera:33:28,A:Pablo:33:34,A:Barletta:33:29,A:Romarinho:33:32"],
["Chapecoense","CHA","#00843d","#fff",20000,5,29,""],["Remo","REM","#002d72","#fff",35000,7,29,""],
["Cuiabá","CUI","#ffd200","#00843d",44000,4,28,""],["Goiás","GOI","#00843d","#fff",14000,6,28,""],
["Criciúma","CRI","#ffd200","#000",19000,5,28,""],["Atlético-GO","ACG","#e30613","#000",23000,4,28,""],
["CRB","CRB","#e30613","#fff",23000,4,27,""],["Náutico","NAU","#e30613","#fff",19000,5,26,""],
["Operário-PR","OPE","#000000","#fff",10000,3,26,""],["São Bernardo","SBE","#ffd200","#000",12000,2,25,""],
["Botafogo-SP","BSP","#e30613","#fff",29000,3,25,""],["Athletic","ATH","#000000","#fff",6000,2,25,""],
["Maringá","MAR","#000000","#fff",21000,2,24,""],["Ferroviária","FER","#8b1a1a","#fff",20000,3,24,""],
["Santa Cruz","STC","#000000","#e30613",60000,6,24,""],["Inter de Limeira","IDL","#000000","#fff",16000,2,24,""]];
const SC=[
["ABC","ABC","#000000","#fff",30000,6,22],["América-MG","AME","#00843d","#000",23000,6,23],["Amazonas","AMZ","#ffd200","#000",44000,3,21],
["Anápolis","ANA","#e30613","#fff",18000,2,20],["ASA","ASA","#000000","#fff",17000,3,20],["Avaí","AVA","#0057b8","#fff",17000,6,23],
["Barra-SC","BAR","#e30613","#fff",8000,1,20],["Botafogo-PB","BPB","#000000","#fff",25000,5,21],["Brusque","BRU","#ffd200","#e30613",10000,3,21],
["Caxias","CAX","#8b1a1a","#fff",22000,4,21],["Figueirense","FIG","#000000","#fff",19000,6,22],["Floresta","FLO","#00843d","#fff",10000,2,20],
["Gama","GAM","#00843d","#fff",45000,3,20],["Goiatuba","GTB","#0057b8","#fff",8000,1,19],["Guarani","GUA","#00843d","#fff",30000,6,22],
["Ituano","ITU","#e30613","#000",18000,3,21],["Londrina","LON","#0a9bd7","#fff",30000,5,23],["Maranhão","MAA","#0057b8","#e30613",40000,3,20],
["Nacional-AM","NAC","#0057b8","#fff",44000,3,19],["Paysandu","PAY","#0a9bd7","#fff",50000,8,22],["Ponte Preta","PON","#000000","#fff",19000,6,23],
["Uberlândia","UBE","#00843d","#fff",50000,3,20],["Volta Redonda","VRE","#ffd200","#000",15000,3,21],["Ypiranga-RS","YPI","#ffd200","#00843d",11000,2,20]];
const FN="Gabriel,Lucas,Matheus,Pedro,João,Guilherme,Rafael,Felipe,Bruno,Diego,Thiago,Vinícius,Caio,Igor,Renan,Wesley,Kauã,Luan,Ruan,Davi,Erick,Yago,Jean,Léo,Dudu,Fabinho,Rodrigo,Marcelo,André,Henrique,Alisson,Wellington,Ronaldo,Everton,Juninho,Paulinho,Kaique,Ítalo,Nathan,Samuel,Otávio,Emerson,Jefferson,Cristiano,Robson,Douglas,Anderson,Fábio,Willian,Hugo,Jonas,Ramon,Tiago,Murilo,Luiz,Danilo,Alan,Edson,Matias,Maurício".split(",");
const LN="Silva,Souza,Santos,Oliveira,Pereira,Lima,Costa,Ferreira,Almeida,Ribeiro,Carvalho,Gomes,Martins,Rocha,Barbosa,Araújo,Moura,Nascimento,Cardoso,Teixeira,Batista,Freitas,Pinto,Vieira,Mendes,Cavalcante,Dias,Nunes,Machado,Correia,Moreira,Monteiro,Ramos,Farias,Sampaio,Queiroz,Bezerra,Tavares,Fonseca,Brito,Paiva,Xavier,Leite,Bastos".split(",");
const NICK="Gabrielzinho,Thiaguinho,Pedrinho,Matheuzinho,Luquinhas,Neto,Caíque,Bruninho,Felipinho,Robinho,Carlinhos,Didi,Nenê,Tutu,Biro,Pituca,Toró,Marquinhos,Zezinho,Juca,Tita,Careca,Dinho,Bebeto".split(",");

function seeded(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function H(){let h=2166136261;const s=Array.prototype.join.call(arguments,"|");for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
let R=Math.random,W=null;
const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
const pick=a=>a[Math.floor(R()*a.length)];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a}
const genName=()=>{const x=R();return x<.15?pick(NICK):x<.55?pick(FN)+" "+pick(LN):pick(FN)};
const value=p=>{const f2=p.f*p.f;const af=p.a<=21?1.4:p.a<=25?1.2:p.a<=29?1:p.a<=31?.75:p.a<=33?.5:.3;return Math.max(.05,Math.round(f2*f2*p.f/4e6*af*100)/100)};
const wage=p=>Math.round(value(p)*1.1+3); // R$ mil por rodada
const REFP=[40,25,15],TV=[1.1,.4,.15];
const DIVN=["Série A","Série B","Série C"];
const ok=p=>p.inj<=0&&p.sus<=0;
const str=t=>{const x=t.pl.slice().sort((a,b)=>b.f-a.f).slice(0,14);let s=0;for(const p of x)s+=p.f;return s/x.length};
const team=id=>W.teams[id];
function mkP(p,n,f,a){return{id:W.nid++,n,p,f:Math.max(5,Math.min(50,f)),a,inj:0,sus:0,yc:0,g:0,j:0,mo:0,nj:0,ct:W.season+1+Math.floor(R()*3)}}
const ef=p=>p.f+(p.mo||0);
function news(t,s){W.news.unshift({t,s,md:W.md});if(W.news.length>60)W.news.length=60}

function buildTeam(d,div){
  const t={id:W.teams.length,n:d[0],s:d[1],c1:d[2],c2:d[3],cap:d[4],fan:d[5],lv:d[6],div,pl:[],cash:0,price:REFP[div]};
  const src=(G.T98SQ&&G.T98SQ[d[1]])||d[7];
  const real=!!src;
  if(real)for(const s of src.split(",")){const x=s.split(":");t.pl.push(mkP(x[0],x[1],+x[2],+x[3]))}
  const need={G:3,D:8,M:7,A:5};
  for(const p of "GDMA"){let c=t.pl.filter(x=>x.p===p).length;while(c<need[p]){t.pl.push(mkP(p,genName(),(real?t.lv-3:t.lv)+ri(-3,2),ri(18,30)));c++}}
  t.cash=Math.round((t.fan*[5,3,1.2][div]+[20,4,1][div]+ri(0,4))*10)/10;
  W.teams.push(t);
}
function initWorld(seed){
  W={seed,nid:1,season:2027,teams:[],md:0,news:[],honors:[],last:null,job:{},conf:{},offers:{}};
  R=seeded(98); // elencos iguais em todas as salas
  for(const d of SA)buildTeam(d,0);for(const d of SB)buildTeam(d,1);for(const d of SC)buildTeam(d,2);
  startSeason();
  return W;
}
function roundRobin(ids){
  ids=shuffle(ids.slice());const n=ids.length,arr=ids.slice(),rs=[];
  for(let r=0;r<n-1;r++){const m=[];for(let i=0;i<n/2;i++){let h=arr[i],a=arr[n-1-i];if((r+i)%2){const t=h;h=a;a=t}m.push([h,a])}rs.push(m);arr.splice(1,0,arr.pop())}
  return rs.concat(rs.map(m=>m.map(x=>[x[1],x[0]])));
}
const CUPAT=[3,10,17,24,31,38],CUPN=["1ª fase","16 avos de final","Oitavas de final","Quartas de final","Semifinal","Final"];
function startSeason(){
  R=seeded(H(W.seed,"season",W.season));
  W.fx=[0,1,2].map(dv=>roundRobin(W.teams.filter(t=>t.div===dv).map(t=>t.id)));
  W.sched=[];
  for(let k=0;k<46;k++){
    const ci=CUPAT.indexOf(k);if(ci>=0)W.sched.push({cup:ci});
    const a=Math.floor(((k+1)*38)/46),b=Math.floor((k*38)/46);
    W.sched.push({c:k,ab:a>b?a-1:-1});
  }
  W.s0=W.md;W.tab={};
  for(const t of W.teams){W.tab[t.id]={P:0,J:0,V:0,E:0,D:0,GP:0,GC:0,form:""};for(const p of t.pl){p.g=0;p.j=0;p.yc=0}}
  W.results=[[],[],[]];
  W.cup={alive:shuffle(W.teams.map(t=>t.id)),stage:0,hist:[],champ:null};
}
function cur(){return W.sched[W.md-W.s0]}

/* ---------- escalação ---------- */
const FORMS=["4-4-2","4-3-3","3-5-2","4-5-1","5-3-2","3-4-3","5-4-1"];
function autoXI(t,form){
  const fm=(FORMS.includes(form)?form:"4-4-2").split("-").map(Number);
  const av=t.pl.filter(ok).sort((x,y)=>y.f-x.f),xi=[];
  const take=(pos,n)=>{for(const p of av)if(n>0&&p.p===pos&&xi.indexOf(p)<0){xi.push(p);n--}return n};
  if(take("G",1))for(const p of av)if(xi.indexOf(p)<0){xi.push(p);break}
  let left=take("D",fm[0])+take("M",fm[1])+take("A",fm[2]);
  for(const p of av)if(left>0&&p.p!=="G"&&xi.indexOf(p)<0){xi.push(p);left--}
  return xi;
}
/* completa a escalação do técnico (ex.: titular vendido ou lesionado) sem desmontar o resto */
function fillXI(t,keep,form){
  const fm=(FORMS.includes(form)?form:"4-4-2").split("-").map(Number),want={G:1,D:fm[0],M:fm[1],A:fm[2]};
  let xi=[];const gk=keep.filter(p=>p.p==="G");if(gk.length)xi.push(gk[0]);
  for(const p of keep)if(p.p!=="G"&&xi.length<11)xi.push(p);
  const av=t.pl.filter(p=>ok(p)&&xi.indexOf(p)<0).sort((x,y)=>y.f-x.f||x.id-y.id);
  const cnt=pp=>xi.filter(p=>p.p===pp).length;
  if(!cnt("G")){const g=av.find(p=>p.p==="G");if(g){xi.unshift(g);av.splice(av.indexOf(g),1)}}
  for(const pp of["D","M","A"])while(xi.length<11&&cnt(pp)<want[pp]){const q=av.find(p=>p.p===pp);if(!q)break;xi.push(q);av.splice(av.indexOf(q),1)}
  for(const q of av.filter(p=>p.p!=="G"))if(xi.length<11)xi.push(q);
  return xi.length>=7?xi:autoXI(t,form);
}
function humanXI(t,mv){
  const xi=[];for(const id of(mv&&mv.xi)||[]){const p=t.pl.find(x=>x.id===id);if(p&&ok(p)&&xi.indexOf(p)<0)xi.push(p)}
  if(xi.length===11&&xi.filter(p=>p.p==="G").length===1)return xi;
  return fillXI(t,xi,mv&&mv.f);
}

/* ---------- mercado (determinístico) ----------
   Tudo é calculado sobre o estado do INÍCIO da data (antes de qualquer jogada),
   então o que o técnico vê na tela é exatamente o que acontece na rodada. */
function humanTeams(){return W._humans||{}}
function humKey(){return Object.keys(humanTeams()).map(Number).sort((a,b)=>a-b).join(",")}
function mkSnap(){
  const hk=humKey();if(W._mk&&W._mk.md===W.md&&W._mk.h===hk)return W._mk;
  const r0=R;R=seeded(H(W.seed,"mkt",W.md));const hum=humanTeams(),all=[];
  for(const t of W.teams)if(!hum[t.id])for(const p of t.pl)if(ok(p)&&!p.ln)all.push(p.id);
  shuffle(all);const pv=id=>value(pById(id)[0]);
  const cheap=all.filter(id=>pv(id)<3),exp=all.filter(id=>pv(id)>=3);
  const lists={},hs=hk?hk.split(",").map(Number):[];
  /* listas separadas por técnico: dois técnicos nunca disputam o mesmo jogador */
  let ci=0,ei=0;for(const h of hs){const l=[];for(let k=0;k<22&&ei<exp.length;k++)l.push(exp[ei++]);for(let k=0;k<14&&ci<cheap.length;k++)l.push(cheap[ci++]);lists[h]=l}
  const ai=W.teams.filter(t=>!hum[t.id]).map(t=>t.id);
  R=r0;W._mk={md:W.md,h:hk,lists,ai};return W._mk;
}
function marketList(tid){const s=mkSnap();if(tid==null){const k=Object.keys(s.lists);tid=k[0]}return(s.lists[tid]||[]).slice()}
const renewCost=p=>Math.round(value(p)*.2*100)/100;
function buyPrice(p){return Math.round(value(p)*1.3*100)/100}
/* proposta de venda: depende só do jogador, da data e de quem é humano — sempre existe */
function sellOffer(pid){
  const[p,t]=pById(pid);if(!p)return null;const s=mkSnap();
  const r0=R;R=seeded(H(W.seed,"sell",W.md,pid));
  const v=value(p),buyers=s.ai.filter(id=>id!==t.id);
  const res={buyer:pick(buyers),price:Math.round(v*(.75+R()*.4)*100)/100};
  R=r0;return res;
}
function pById(id){for(const t of W.teams)for(const p of t.pl)if(p.id===id)return[p,t];return[null,null]}
function movePl(p,from,to,price){from.pl.splice(from.pl.indexOf(p),1);to.pl.push(p);from.cash+=price;to.cash-=price;p.yc=0}
/* resultado de cada jogada de mercado, para mostrar ao técnico */
function applyMoves(tid,mv,log){
  const t=team(tid);if(!mv)return;mkSnap();
  const L=log||{};L.sold=[];L.bought=[];L.fail=[];
  if(mv.pr>=1&&mv.pr<=500)t.price=Math.round(mv.pr);
  const buys=(mv.buy||[]).filter((x,i,a)=>a.indexOf(x)===i),sells=(mv.sell||[]).filter((x,i,a)=>a.indexOf(x)===i&&buys.indexOf(x)<0);
  for(const pid of sells){
    const[p,o]=pById(pid);if(!p||o.id!==tid){L.fail.push(pid);continue}
    if(t.pl.length<=14){L.fail.push(pid);news(tid,`Venda de ${p.n} cancelada (elenco mínimo).`);continue}
    const off=sellOffer(pid),b=team(off.buyer);
    movePl(p,t,b,off.price);L.sold.push(pid);news(tid,`Você vendeu ${p.n} ao ${b.n} por ${fmt(off.price)}.`);
    if(b.pl.length>30){const w=b.pl.filter(x=>x!==p).sort((x,y)=>x.f-y.f||x.id-y.id)[0];b.pl.splice(b.pl.indexOf(w),1)}
  }
  for(const pid of (mv.loan||[]).filter((x,i,a)=>a.indexOf(x)===i&&buys.indexOf(x)<0&&sells.indexOf(x)<0)){
    const[p,o]=pById(pid);if(!p||o.id!==tid||t.pl.length<=14){L.fail.push(pid);continue}
    const r0=R;R=seeded(H(W.seed,"loan",W.md,pid));const pool=mkSnap().ai.filter(id=>team(id).div>=t.div&&team(id).pl.length<30);const b=team(pool.length?pick(pool):mkSnap().ai[0]);R=r0;
    t.pl.splice(t.pl.indexOf(p),1);b.pl.push(p);p.ln={from:tid,to:b.id};L.loaned=(L.loaned||[]).concat(pid);news(tid,`🔄 ${p.n} emprestado ao ${b.n} até o fim da temporada.`)}
  for(const pid of (mv.ren||[]).filter((x,i,a)=>a.indexOf(x)===i)){const p=t.pl.find(x=>x.id===pid);if(!p||p.ct>W.season+1)continue;
    const c=renewCost(p);if(t.cash-c<-5){L.fail.push(pid);continue}t.cash-=c;p.ct=Math.max(p.ct,W.season)+2;p.mo=Math.min(3,(p.mo||0)+1);L.renewed=(L.renewed||[]).concat(pid);news(tid,`✍️ ${p.n} renovou até ${p.ct} (${fmt(c)}).`)}
  const mk=marketList(tid);
  for(const pid of buys){
    const[p,o]=pById(pid);
    if(!p||mk.indexOf(pid)<0||o.id===tid||humanTeams()[o.id]){L.fail.push(pid);if(p)news(tid,`Compra de ${p.n} cancelada (jogador indisponível).`);continue}
    const price=buyPrice(p);if(t.pl.length>=30||t.cash-price<-5){L.fail.push(pid);news(tid,`Compra de ${p.n} cancelada (dinheiro ou elenco).`);continue}
    movePl(p,o,t,price);if(p.ct<=W.season)p.ct=W.season+2;L.bought.push(pid);news(tid,`Você contratou ${p.n} (${o.s}) por ${fmt(price)}.`);
  }
  if(mv.ex&&t.cash>=12){t.cash-=12;t.cap+=5000;news(tid,`Estádio ampliado para ${t.cap.toLocaleString("pt-BR")} lugares.`)}
  return L;
}
/* clubes da máquina que ficaram com poucos jogadores sobem garotos da base */
function refillAI(){const hum=humanTeams();for(const t of W.teams){if(hum[t.id])continue;
  const need={G:2,D:5,M:5,A:3};for(const pp of "GDMA"){let c=t.pl.filter(x=>x.p===pp).length;while(c<need[pp]){t.pl.push(mkP(pp,genName(),t.lv-6+ri(-2,2),ri(17,19)));c++}}
  while(t.pl.length<18){const pp=pick(["D","M","A"]);t.pl.push(mkP(pp,genName(),t.lv-6+ri(-2,2),ri(17,19)))}}}
const fmt=v=>(v<0?"-":"")+"R$ "+(Math.abs(v)>=1?Math.abs(v).toFixed(1).replace(".",",")+" mi":Math.round(Math.abs(v)*1000)+" mil");

/* ---------- partida ---------- */
const STY={d:[.82,1.15],e:[1,1],o:[1.18,.88]};
function power(xi,st,tr,min){let G=0,D=0,M=0,A=0;for(const p of xi){const v=ef(p);if(p.p==="G")G=Math.max(G,v);else if(p.p==="D")D+=v;else if(p.p==="M")M+=v;else A+=v}
  if(!G)G=8;let att=A+M*.45+D*.1,def=D+M*.35+G*1.6;const k=STY[st]||STY.e;att*=k[0];def*=k[1];
  if(tr==="a")att*=1.05;else if(tr==="d")def*=1.05;
  if(min>70&&tr!=="f"){att*=.96;def*=.96}
  return{att,def}}
function newMatch(h,a,comp,moves){
  const pickXI=id=>moves[id]!==undefined?humanXI(team(id),moves[id]):autoXI(team(id),pick(["4-4-2","4-4-2","4-3-3","3-5-2","4-5-1"]));
  const xh=pickXI(h),xa=pickXI(a);
  const sty=id=>moves[id]!==undefined?(STY[moves[id].st]?moves[id].st:"e"):"e",trn=id=>moves[id]!==undefined?moves[id].tr||"":"";
  return{h,a,comp,sc:[0,0],xi:[xh.slice(),xa.slice()],used:[xh.slice(),xa.slice()],subs:[0,0],ev:[],pen:null,yc:{},inj:{},st:[sty(h),sty(a)],tr:[trn(h),trn(a)]};
}
function bench(m,s){const t=team(s?m.a:m.h);return t.pl.filter(p=>ok(p)&&m.used[s].indexOf(p)<0).sort((x,y)=>y.f-x.f)}
function ev(m,s,k,txt,min){m.ev.push({min,s,k,txt})}
function doSub(m,s,out,inn,min,why){const i=m.xi[s].indexOf(out);if(i<0||m.subs[s]>=5)return;m.xi[s][i]=inn;m.used[s].push(inn);m.subs[s]++;ev(m,s,"s",`🔁 ${inn.n} entra no lugar de ${out.n}${why||""}`,min)}
function red(m,s,p,why,min){const i=m.xi[s].indexOf(p);if(i<0)return;m.xi[s].splice(i,1);p.sus=2;ev(m,s,"r",`🟥 ${p.n} expulso (${why})`,min)}
function playRange(m,a,b){
  for(let min=a;min<=b;min++){
    for(let s=0;s<2;s++){
      const A=power(m.xi[s],m.st&&m.st[s],m.tr&&m.tr[s],min),B=power(m.xi[1-s],m.st&&m.st[1-s],m.tr&&m.tr[1-s],min);
      const x=(A.att/Math.max(30,B.def))/.6;
      let pr=.0135*x*Math.sqrt(x)*(s===0?1.1:.92);if(pr>.06)pr=.06;
      if(R()<pr){
        const c=m.xi[s].filter(p=>p.p!=="G");
        if(c.length){let tot=0;const w=c.map(p=>{const v=p.f*(p.p==="A"?6:p.p==="M"?3:1);tot+=v;return v});
          let r=R()*tot,sc=c[0];for(let i=0;i<c.length;i++){r-=w[i];if(r<=0){sc=c[i];break}}
          m.sc[s]++;sc.g++;sc.mo=Math.min(3,(sc.mo||0)+1);const how=R();ev(m,s,"g",`⚽ GOL! ${sc.n} (${team(s?m.a:m.h).s})${how<.08?" de pênalti":how<.18?" de cabeça":how<.26?" de fora da área":""}`,min)}
      }else if(R()<pr*1.6){const c=m.xi[s].filter(p=>p.p!=="G");const gk=m.xi[1-s].find(p=>p.p==="G");if(c.length){const p=pick(c),x=R();
        if(x<.45&&gk)ev(m,s,"c",`🧤 ${gk.n} defende o chute de ${p.n}`,min);else if(x<.6)ev(m,s,"c",`💥 Na trave! ${p.n} quase marca`,min);else ev(m,s,"c",`😱 ${p.n} perde gol feito`,min)}}
      if(R()<.028){const p=pick(m.xi[s]);m.yc[p.id]=(m.yc[p.id]||0)+1;
        if(m.yc[p.id]>=2)red(m,s,p,"2º amarelo",min);else{p.yc++;ev(m,s,"y",`🟨 ${p.n}`,min);if(p.yc>=3){p.sus=2;p.yc=0}}}
      if(R()<.0012)red(m,s,pick(m.xi[s]),"direto",min);
      if(R()<(m.tr&&m.tr[s]==="f"?.0022:.0035)){const p=pick(m.xi[s]);if(!m.inj[p.id]){m.inj[p.id]=1;p.inj=ri(1,4)+1;ev(m,s,"i",`🚑 ${p.n} se machucou (${p.inj-1} rod.)`,min);
        const bb=bench(m,s),rep=bb.find(x=>x.p===p.p)||bb[0];if(rep)doSub(m,s,p,rep,min," (lesão)")}}
    }
    if((min===46||min===70)&&m.st)for(let s=0;s<2;s++){if(m.human&&m.human[s])continue;const d=m.sc[s]-m.sc[1-s];m.st[s]=d<0?"o":d>0&&min===70?"d":"e"}
    if(min===65||min===78)for(let s=0;s<2;s++){if(m.human&&m.human[s])continue;const bb=bench(m,s);if(bb.length&&m.subs[s]<5){const out=m.xi[s].filter(p=>p.p!=="G").sort((x,y)=>x.f-y.f)[0];if(out){const inn=bb.find(x=>x.p===out.p);if(inn&&inn.f>=out.f-2)doSub(m,s,out,inn,min)}}}
  }
}
function finishMatch(m){
  for(let s=0;s<2;s++){const d=m.sc[s]-m.sc[1-s];for(const p of m.used[s]){p.j++;p.nj=0;p.mo=Math.max(-3,Math.min(3,(p.mo||0)+(d>0?1:d<0?-1:0)))}}
  if(m.comp==="cup"&&m.sc[0]===m.sc[1]){
    const a=str(team(m.h)),b=str(team(m.a));let ph=0,pa=0;
    for(let i=0;i<5;i++){if(R()<.72+(a-b)/200)ph++;if(R()<.72+(b-a)/200)pa++}
    let guard=0;while(ph===pa&&guard++<50){if(R()<.7)ph++;if(R()<.7)pa++}
    if(ph===pa)ph++;
    m.pen=[ph,pa];
  }
}
const winner=m=>m.sc[0]>m.sc[1]||(m.sc[0]===m.sc[1]&&m.pen&&m.pen[0]>m.pen[1])?m.h:m.a;
function standing(dv){return W.teams.filter(t=>t.div===dv).map(t=>Object.assign({id:t.id},W.tab[t.id])).sort((a,b)=>b.P-a.P||b.V-a.V||(b.GP-b.GC)-(a.GP-a.GC)||b.GP-a.GP||a.id-b.id)}

/* ---------- uma rodada (matchday) ----------
   moves: {teamId: jogada}  (apenas times humanos) */
/* 1º tempo: aplica jogadas, escala e joga até o intervalo */
function stepA(moves){
  W._humans={};for(const k in moves)W._humans[k]=1;
  const sd=cur();R=seeded(H(W.seed,"md",W.md));
  const tids=Object.keys(moves).map(Number).sort((a,b)=>a-b);
  mkSnap();for(const tid of tids)applyMoves(tid,moves[tid]);
  refillAI();
  const ms=[];
  if(sd.cup!==undefined){
    const al=W.cup.alive;for(let i=0;i+1<al.length;i+=2)ms.push(newMatch(al[i],al[i+1],"cup",moves));
  }else{
    for(const dv of[0,1,2]){const r=dv===2?sd.c:sd.ab;if(r<0)continue;for(const x of W.fx[dv][r])ms.push(newMatch(x[0],x[1],"lg"+dv,moves))}
  }
  for(const m of ms){m.human=[moves[m.h]!==undefined,moves[m.a]!==undefined];playRange(m,1,45)}
  W.pend={moves,ms,sd};
  return {phase:"A"};
}
/* quem precisa decidir no intervalo: times humanos com jogo nesta data */
function halfNeeded(){const r={};if(!W.pend)return r;for(const m of W.pend.ms){if(m.human[0])r[m.h]=1;if(m.human[1])r[m.a]=1}return r}
/* 2º tempo: substituições do intervalo e resto da rodada */
function stepB(half){
  const {moves,ms,sd}=W.pend;
  W._humans={};for(const k in moves)W._humans[k]=1;
  R=seeded(H(W.seed,"md2",W.md));
  for(const m of ms)for(let s=0;s<2;s++){const tid=s?m.a:m.h,hv=half[tid];if(hv&&STY[hv.st]&&m.st){if(hv.st!==m.st[s])ev(m,s,"s",`📋 ${team(tid).s} muda para o estilo ${{d:"defensivo",e:"equilibrado",o:"ofensivo"}[hv.st]}`,45);m.st[s]=hv.st}if(!hv||!hv.subs)continue;
    for(const x of hv.subs){if(m.subs[s]>=5)break;const out=m.xi[s].find(p=>p.id===x[0]);const inn=bench(m,s).find(p=>p.id===x[1]);if(out&&inn)doSub(m,s,out,inn,45)}}
  for(const m of ms){playRange(m,46,90);finishMatch(m)}
  W.pend=null;
  {const pl={};for(const m of ms){pl[m.h]=1;pl[m.a]=1}
   for(const t of W.teams){if(!pl[t.id])continue;for(const p of t.pl){if(p.nj==null)p.nj=0;if(p.j>=0&&!ms.some(m=>m.used[0].indexOf(p)>=0||m.used[1].indexOf(p)>=0)){p.nj++;if(p.nj%4===0){p.mo=Math.max(-3,(p.mo||0)-1);if(p.mo<=-3&&moves[t.id]!==undefined&&p.f>=str(t)-2)news(t.id,`😠 ${p.n} está insatisfeito por não jogar e quer sair.`)}}}}}
  for(const t of W.teams)for(const p of t.pl){if(p.inj>0)p.inj--;if(p.sus>0)p.sus--}
  if(sd.cup!==undefined){
    const st=W.cup.stage;W.cup.hist.push(ms.map(m=>({h:m.h,a:m.a,sc:m.sc.slice(),pen:m.pen})));
    W.cup.alive=ms.map(winner);
    const prize=[.3,.6,1.2,2.5,5,10][st];for(const id of W.cup.alive)team(id).cash+=prize;
    for(const m of ms){const w=winner(m),l=w===m.h?m.a:m.h;if(moves[w]!==undefined)news(w,`Copa: classificado na ${CUPN[st]}! (+${fmt(prize)})`);if(moves[l]!==undefined)news(l,`Copa: eliminado na ${CUPN[st]}.`)}
    if(W.cup.alive.length===1){W.cup.champ=W.cup.alive[0];team(W.cup.champ).cash+=15;news(-1,`🏆 ${team(W.cup.champ).n} é campeão da Copa ${W.season}!`);W.honors.push({season:W.season,comp:"Copa",team:W.cup.champ})}
    W.cup.stage++;
  }else{
    for(const m of ms){
      const dv=+m.comp[2],H_=W.tab[m.h],A_=W.tab[m.a],x=m.sc[0],y=m.sc[1];
      H_.J++;A_.J++;H_.GP+=x;H_.GC+=y;A_.GP+=y;A_.GC+=x;
      if(x>y){H_.V++;A_.D++;H_.P+=3;H_.form+="V";A_.form+="D"}else if(x<y){A_.V++;H_.D++;A_.P+=3;A_.form+="V";H_.form+="D"}else{H_.E++;A_.E++;H_.P++;A_.P++;H_.form+="E";A_.form+="E"}
      H_.form=H_.form.slice(-5);A_.form=A_.form.slice(-5);
      const r=dv===2?sd.c:sd.ab;(W.results[dv][r]=W.results[dv][r]||[]).push({h:m.h,a:m.a,sc:m.sc.slice()});
      const ht=team(m.h),pos=standing(ht.div).findIndex(t=>t.id===ht.id);
      let pf=1.6-.6*ht.price/REFP[ht.div];if(pf<.05)pf=.05;if(pf>1.3)pf=1.3;
      let dem=.3+ht.fan*.06+(10-pos)/60;if(dem>1)dem=1;if(dem<.1)dem=.1;
      const att=Math.round(Math.min(ht.cap,ht.cap*dem*pf*(team(m.a).fan>7?1.1:1)));
      const gate=att*ht.price/1e6;ht.cash+=gate;ht.lastGate={att,gate,price:ht.price,md:W.md};
    }
    const played={};for(const m of ms){played[m.h]=1;played[m.a]=1}
    for(const t of W.teams){if(!played[t.id])continue;let w=0;for(const p of t.pl)w+=wage(p);t.cash+=TV[t.div]-w/1000;t.lastFin={w:w/1000,tv:TV[t.div]}}
    if(sd.c===23)for(const t of W.teams)for(const p of t.pl){if(p.a<=22&&R()<.5)p.f++;if(p.a>=33&&R()<.3)p.f--}
  }
  // IA: vendas por dívida e contratações (nunca envolve times humanos)
  const hum=W._humans;
  for(const t of W.teams){if(hum[t.id]||t.cash>=-5||t.pl.length<=18)continue;
    const p=t.pl.slice().sort((a,b)=>value(b)-value(a))[0],v=value(p);
    const bs=W.teams.filter(x=>x.id!==t.id&&!hum[x.id]&&x.cash>v*1.2&&x.pl.length<30);
    if(bs.length){const b=pick(bs);movePl(p,t,b,v);news(-1,`💸 ${b.n} contrata ${p.n} (${t.s}) por ${fmt(v)}`)}}
  if(R()<.35){const cands=W.teams.filter(x=>!hum[x.id]&&x.cash>8&&x.pl.length<28);if(cands.length){const t=pick(cands);
    const pool=W.teams.filter(x=>x.id!==t.id&&!hum[x.id]&&x.pl.length>20);if(pool.length){const from=pick(pool),p=pick(from.pl),v=value(p);
      if(p.f>str(t)-2&&t.cash>v*1.3){movePl(p,from,t,v*1.1);news(-1,`💸 ${t.n} contrata ${p.n} (${from.s}) por ${fmt(v*1.1)}`)}}}}
  jobsAfter(ms,sd);
  W.md++;
  const last={md:W.md-1,cup:sd.cup,c:sd.c,ab:sd.ab,ms:ms.map(m=>({h:m.h,a:m.a,comp:m.comp,sc:m.sc,pen:m.pen,ev:m.ev}))};
  W.last=last;
  if(W.md-W.s0>=W.sched.length)endSeason(moves);
  return {phase:"B",last};
}
function topScorers(dv){const r=[];for(const t of W.teams)if(t.div===dv)for(const p of t.pl)if(p.g>0)r.push({p,t});return r.sort((a,b)=>b.p.g-a.p.g||a.p.id-b.p.id).slice(0,15)}
function endSeason(moves){
  R=seeded(H(W.seed,"end",W.season));
  const st=[0,1,2].map(standing);
  const sum={season:W.season,champ:[st[0][0].id,st[1][0].id,st[2][0].id],cup:W.cup.champ,up:[],down:[],final:st.map(s=>s.map(x=>x.id)),scorers:[0,1,2].map(d=>{const x=topScorers(d)[0];return x?{n:x.p.n,t:x.t.id,g:x.p.g}:null})};
  for(let d=0;d<3;d++)W.honors.push({season:W.season,comp:DIVN[d],team:st[d][0].id});
  const prizes=[[40,30,24,20,16,13,11,10,9,8,7,6,5,5,4,4,3,3,3,3],[8,6,5,4,3,3,2.5,2.5,2,2,2,2,1.5,1.5,1.5,1.5,1,1,1,1]];
  st[0].forEach((x,i)=>team(x.id).cash+=prizes[0][i]);st[1].forEach((x,i)=>team(x.id).cash+=prizes[1][i]);st[2].forEach((x,i)=>team(x.id).cash+=Math.max(.3,3-i*.12));
  /* Libertadores: 4 primeiros da Série A + 4 estrangeiros, mata-mata no fim da temporada */
  {const FOR=[["River Plate",40],["Boca Juniors",39],["Peñarol",35],["Nacional-URU",34],["Racing",37],["Olimpia",33],["LDU Quito",34],["Colo-Colo",33],["Estudiantes",36],["Independiente del Valle",35]];
   const fo=shuffle(FOR.slice()).slice(0,4).map(x=>({n:x[0],s:x[1]+ri(-1,1),f:1}));
   let al=st[0].slice(0,4).map(x=>({id:x.id,n:team(x.id).n,s:str(team(x.id))}));al=shuffle(al.concat(fo));const rounds=[];
   for(const rn of["Quartas","Semifinal","Final"]){const nx=[],games=[];for(let i=0;i<al.length;i+=2){const a=al[i],b=al[i+1];
     const g=[0,0];for(let k=0;k<2;k++){const sa=k?b.s:a.s,sb=k?a.s:b.s;for(let mn=0;mn<6;mn++)if(R()<.13*(sa/sb)*(sa/sb))g[k]++}
     let w=g[0]>g[1]?a:g[1]>g[0]?b:(R()<.5+(a.s-b.s)/40?a:b);games.push({a:a.n,b:b.n,g,pen:g[0]===g[1]?w.n:null});nx.push(w)}rounds.push({rn,games});al=nx}
   const ch=al[0];sum.lib={rounds,champ:ch.n,champId:ch.id==null?null:ch.id};
   if(ch.id!=null){team(ch.id).cash+=20;W.honors.push({season:W.season,comp:"Libertadores",team:ch.id})}
   news(-1,`🌎 ${ch.n} é campeão da Libertadores ${W.season}!`);
   for(const x of st[0].slice(0,4))if(moves[x.id]!==undefined)news(x.id,ch.id===x.id?"🌎 CAMPEÃO DA LIBERTADORES! (+R$ 20 mi)":"🌎 Libertadores: "+rounds.map(r=>r.games.find(g=>g.a===team(x.id).n||g.b===team(x.id).n)).filter(Boolean).map(g=>`${g.a} ${g.g[0]}×${g.g[1]} ${g.b}`).join(" · "))}
  const aDown=st[0].slice(-4).map(x=>x.id),bUp=st[1].slice(0,4).map(x=>x.id),bDown=st[1].slice(-4).map(x=>x.id),cUp=st[2].slice(0,4).map(x=>x.id);
  for(const id of aDown)team(id).div=1;for(const id of bUp)team(id).div=0;for(const id of bDown)team(id).div=2;for(const id of cUp)team(id).div=1;
  sum.up=bUp.concat(cUp);sum.down=aDown.concat(bDown);
  for(const u in (W.job||{})){const t=W.job[u];if(t==null)continue;if(sum.up.indexOf(t)>=0)W.conf[u]=Math.min(100,(W.conf[u]||60)+25);else if(sum.down.indexOf(t)>=0){W.conf[u]=Math.max(0,(W.conf[u]||60)-30)}else if(sum.final[0][0]===t||sum.champ.indexOf(t)>=0)W.conf[u]=100}
  for(const id in moves){const tid=+id,t=team(tid),dv=sum.final.findIndex(l=>l.indexOf(tid)>=0),pos=sum.final[dv].indexOf(tid)+1;
    news(tid,`Fim de ${W.season}: ${pos}º lugar na ${DIVN[dv]}.${bUp.concat(cUp).indexOf(tid)>=0?" ⬆ ACESSO!":""}${aDown.concat(bDown).indexOf(tid)>=0?" ⬇ Rebaixado.":""}`)}
  /* empréstimos voltam */
  for(const tm of W.teams)for(const p of tm.pl.slice())if(p.ln){const back=team(p.ln.from);tm.pl.splice(tm.pl.indexOf(p),1);back.pl.push(p);p.ln=null;if(moves[back.id]!==undefined)news(back.id,`🔄 ${p.n} voltou de empréstimo.`)}
  /* contratos: humanos perdem quem não renovou; máquina renova */
  const aiT=W.teams.filter(t=>moves[t.id]===undefined);
  for(const tm of W.teams){if(moves[tm.id]===undefined){for(const p of tm.pl)if(p.ct<=W.season)p.ct=W.season+1+ri(0,2);continue}
    for(const p of tm.pl.slice())if(p.ct<=W.season&&tm.pl.length>16){const b=pick(aiT);tm.pl.splice(tm.pl.indexOf(p),1);b.pl.push(p);p.ct=W.season+2;news(tm.id,`📝 Contrato de ${p.n} acabou: ele foi para o ${b.n} de graça.`)}
      else if(p.ct<=W.season)p.ct=W.season+1;
    /* revelações da base */
    for(let i=0;i<2;i++){const ps=pick(["D","M","A","M"]),y=mkP(ps,genName(),Math.round(str(tm))-9+ri(0,8),17);y.yo=1;y.ct=W.season+3;tm.pl.push(y);news(tm.id,`🌱 Revelação da base: ${y.n} (${ps}, força ${y.f}, 17 anos).`)}}
  for(const tm of W.teams){
    const ret=[];
    for(const p of tm.pl){p.a++;const d=p.a<=21?ri(0,4):p.a<=24?ri(-1,3):p.a<=29?ri(-1,1):p.a<=32?ri(-2,1):ri(-4,0);p.f=Math.max(5,Math.min(50,p.f+d));p.inj=0;p.sus=0;if(p.a>=35&&R()<(p.a-33)*.25)ret.push(p)}
    for(const p of ret){tm.pl.splice(tm.pl.indexOf(p),1);if(moves[tm.id]!==undefined)news(tm.id,`👋 ${p.n} se aposentou.`)}
    const need={G:3,D:7,M:7,A:4};for(const ps of"GDMA"){let c=tm.pl.filter(x=>x.p===ps).length;while(c<need[ps]||(tm.pl.length<20&&ps==="M"&&c<10)){tm.pl.push(mkP(ps,genName(),Math.round(str(tm))-8+ri(-3,4),ri(17,19)));c++}}
  }
  W.summary=sum;W.season++;
  news(-1,`🏁 Temporada ${sum.season} encerrada. Campeões: ${team(sum.champ[0]).n} (A), ${team(sum.champ[1]).n} (B), ${team(sum.champ[2]).n} (C).`);
  startSeason();
}

/* ---------- reconstrução a partir das jogadas ----------
   players: [{uid,coach,team,join,left,moves:{md:jogada}}] */
function active(players){const d=W.md;return players.filter(p=>p.join<=d&&(p.left==null||p.left>d)).sort((a,b)=>a.join-b.join||(a.uid<b.uid?-1:1))}
/* quem comanda cada clube agora: emprego atual (W.job) ou o clube escolhido ao entrar */
function owners(players){
  const act=active(players),byTeam={};W.job=W.job||{};
  for(const p of act)if(p.uid in W.job){const t=W.job[p.uid];if(t!=null&&!byTeam[t])byTeam[t]=p}
  for(const p of act)if(!(p.uid in W.job)&&p.team!=null&&!byTeam[p.team])byTeam[p.team]=p;
  return byTeam;
}
/* técnicos ativos sem clube (demitidos ou que entraram num clube já ocupado) */
function jobless(players){const o=owners(players),has={};for(const t in o)has[o[t].uid]=1;return active(players).filter(p=>!has[p.uid])}
function canStep(players){const o=owners(players),k=Object.keys(o);if(!k.length&&!jobless(players).length)return false;
  if(W.pend){const need=halfNeeded();return Object.keys(need).every(t=>!o[t]||(o[t].moves&&o[t].moves[W.md+"h"]))}
  return k.every(t=>o[t].moves&&o[t].moves[W.md])&&jobless(players).every(p=>p.moves&&p.moves[W.md])}
function stepFrom(players){
  if(W.pend){const o=owners(players),mv={};for(const t in o)if(o[t].moves&&o[t].moves[W.md+"h"])mv[t]=o[t].moves[W.md+"h"];return stepB(mv)}
  const md=W.md,o=owners(players),act=active(players);W.conf=W.conf||{};W.offers=W.offers||{};
  W.car=W.car||{};const carIn=(u,t)=>{(W.car[u]=W.car[u]||[]).push({t,s:W.season,J:0,V:0,E:0,D:0})},carOut=(u,why)=>{const c=W.car[u];if(c&&c.length&&c[c.length-1].out==null)c[c.length-1].out=why+" "+W.season};
  for(const t in o){const p=o[t];if(!(p.uid in W.job)){W.job[p.uid]=+t;W.conf[p.uid]=60;carIn(p.uid,+t)}}
  for(const p of act)if(!(p.uid in W.job))W.job[p.uid]=null;
  /* aceitar convites */
  const hum={};for(const p of act)if(W.job[p.uid]!=null)hum[W.job[p.uid]]=p.uid;
  const moved={};
  for(const p of act){const mv=p.moves&&p.moves[md];if(!mv||mv.job==null)continue;const nt=+mv.job;
    const off=(W.offers[p.uid]||[]).find(x=>x.t===nt&&x.until>=md);if(!off||hum[nt]!==undefined||!team(nt))continue;
    const old=W.job[p.uid];if(old!=null){delete hum[old];news(old,`👋 ${p.coach} deixou o comando do ${team(old).n}.`)}
    carOut(p.uid,"saiu");carIn(p.uid,nt);W.job[p.uid]=nt;hum[nt]=p.uid;W.conf[p.uid]=60;(W.since=W.since||{})[p.uid]=md;W.offers[p.uid]=[];moved[p.uid]=1;
    jnews(p.uid,`🤝 ${p.coach} é o novo técnico do ${team(nt).n} (${DIVN[team(nt).div]})!`);news(-1,`🤝 ${p.coach} assume o ${team(nt).n}.`)}
  const mv={};W.uidT={};W.coachN={};
  for(const t in hum){const uid=hum[t],p=act.find(x=>x.uid===uid);W.uidT[t]=uid;W.coachN[uid]=p.coach;const m=p.moves&&p.moves[md];
    mv[t]=moved[uid]||!m||m.job!=null&&!m.xi?{f:"4-4-2"}:m}
  return stepA(mv);
}
function jnews(uid,s){W.news.unshift({t:-2,u:uid,s,md:W.md});if(W.news.length>80)W.news.length=80}
/* diretoria: confiança, demissões e convites (fim de cada data) */
function jobsAfter(ms,sd){
  if(!W.uidT)return;const r0=R;R=seeded(H(W.seed,"jobs",W.md));
  const hum={};for(const u in W.job)if(W.job[u]!=null)hum[W.job[u]]=u;
  const expRank=t=>W.teams.filter(x=>x.div===t.div).sort((a,b)=>str(b)-str(a)||a.id-b.id).indexOf(t);
  for(const u in W.job){
    const tid=W.job[u];W.offers[u]=(W.offers[u]||[]).filter(x=>x.until>=W.md+1&&hum[x.t]===undefined);
    const nm=(W.coachN&&W.coachN[u])||"Técnico";
    if(tid==null){
      /* desempregado: clubes da máquina, mais fracos, oferecem emprego */
      if(W.offers[u].length<3){const pool=W.teams.filter(t=>hum[t.id]===undefined&&t.div===2&&!W.offers[u].some(x=>x.t===t.id)).sort((a,b)=>str(a)-str(b)||a.id-b.id).slice(0,14);
        const n=Math.min(3-W.offers[u].length,R()<.5?2:1);for(let i=0;i<n&&pool.length;i++){const t=pool.splice(Math.floor(R()*pool.length),1)[0];W.offers[u].push({t:t.id,until:W.md+3});jnews(u,`📨 O ${t.n} quer contratar você.`)}}
      continue}
    const t=team(tid);let c=W.conf[u]??60;
    const m=ms.find(x=>x.h===tid||x.a===tid);
    const cr=W.car&&W.car[u]&&W.car[u][W.car[u].length-1];
    if(m&&cr){cr.J++;const s=m.h===tid?0:1,d=m.sc[s]-m.sc[1-s];if(d>0)cr.V++;else if(d<0)cr.D++;else cr.E++}
    if(m){const s=m.h===tid?0:1,gf=m.sc[s],ga=m.sc[1-s];
      if(m.comp==="cup"){if(winner(m)!==tid)c-=3;else c+=3}else c+=gf>ga?5:gf===ga?1:-4;}
    const st=standing(t.div),pos=st.findIndex(x=>x.id===tid),J=W.tab[tid].J,n=st.length,er=expRank(t);
    if(J>=5){if(pos>=n-4)c-=2;else if(pos<4)c+=2;c+=Math.max(-2,Math.min(2,Math.round((er-pos)/5)))}
    c=Math.max(0,Math.min(100,c));W.conf[u]=c;
    W.since=W.since||{};if(W.since[u]==null)W.since[u]=W.md;
    if(c<=10&&J>=6&&W.md-W.since[u]>=6&&pos>=n-6){if(cr)cr.out="demitido "+W.season;W.job[u]=null;W.conf[u]=50;W.offers[u]=[];delete hum[tid];
      jnews(u,`🔥 ${nm} foi DEMITIDO do ${t.n}. A diretoria perdeu a confiança.`);news(-1,`🔥 ${t.n} demite o técnico ${nm}.`);continue}
    if(c<=25&&m)jnews(u,`⚠️ A diretoria do ${t.n} está insatisfeita (confiança ${c}%).`);
    /* convites para quem vai bem */
    if(J>=8&&W.md-W.since[u]>=12&&c>=72&&(pos<4||er-pos>=4)&&W.offers[u].length<2&&R()<.15){
      const my=str(t),up=t.div>0?W.teams.filter(x=>x.div===t.div-1).sort((a,b)=>str(a)-str(b)||a.id-b.id).slice(0,10):[];
      const best=W.teams.filter(x=>hum[x.id]===undefined&&!W.offers[u].some(o=>o.t===x.id)&&((x.div===t.div&&str(x)>my+1.5)||(pos<4&&up.indexOf(x)>=0)));
      if(best.length){const x=best[Math.floor(R()*best.length)];W.offers[u].push({t:x.id,until:W.md+3});
        jnews(u,`📨 Convite! O ${x.n} (${DIVN[x.div]}) quer ${nm} como técnico. Vale até a data ${W.md+3-W.s0+1}.`)}}
  }
  R=r0;
}
function rebuild(seed,players,limit){initWorld(seed);let n=0;while(canStep(players)&&(limit==null||n<limit)){stepFrom(players);n++}return W}

G.T98E={renewCost,jobless,active,fillXI,mkSnap,initWorld,rebuild,canStep,stepFrom,owners,stepA,stepB,halfNeeded,applyMoves,bench:(m,s)=>bench(m,s),get W(){return W},set W(v){W=v},FORMS,CUPN,DIVN,REFP,TV,autoXI,humanXI,value,wage,ok,str,standing,topScorers,marketList,buyPrice,sellOffer,pById,fmt,cur,setHumans:h=>{W._humans=h}};
})(typeof window!=="undefined"?window:globalThis);
