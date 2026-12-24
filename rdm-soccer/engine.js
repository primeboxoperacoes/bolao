(function(G) {
  "use strict";
  const SA = [
    ["Flamengo", "FLA", "#d00000", "#000", 78e3, 10, 38, "G:Rossi:41:30,G:Matheus Cunha:30:24,D:Varela:37:33,D:Emerson Royal:36:27,D:L\xE9o Ortiz:40:30,D:L\xE9o Pereira:39:30,D:Danilo:37:35,D:Alex Sandro:36:35,D:Ayrton Lucas:35:28,M:Jorginho:40:34,M:Pulgar:37:32,M:De la Cruz:39:29,M:Sa\xFAl:38:31,M:Evertton Ara\xFAjo:33:23,M:Arrascaeta:44:32,M:Lucas Paquet\xE1:43:29,M:Carrascal:40:27,A:Pedro:43:29,A:Bruno Henrique:36:35,A:Samuel Lino:39:26,A:Plata:39:25,A:Luiz Ara\xFAjo:37:30"],
    ["Palmeiras", "PAL", "#006437", "#fff", 43e3, 9, 38, "G:Carlos Miguel:39:27,G:Marcelo Lomba:30:39,D:Gustavo G\xF3mez:39:33,D:Murilo:37:29,D:Bruno Fuchs:37:27,D:Giay:36:22,D:Khellven:35:25,D:Piquerez:37:27,D:Jeft\xE9:34:22,M:An\xEDbal Moreno:38:27,M:Andreas Pereira:39:30,M:Marlon Freitas:37:31,M:Lucas Evangelista:36:31,M:Maur\xEDcio:37:25,M:Allan:34:22,A:Vitor Roque:42:21,A:Flaco L\xF3pez:40:25,A:Facundo Torres:39:26,A:Ram\xF3n Sosa:37:26,A:Paulinho:37:25,A:Felipe Anderson:36:33"],
    ["Cruzeiro", "CRU", "#0033a0", "#fff", 61e3, 9, 36, "G:C\xE1ssio:37:39,G:Ot\xE1vio:29:23,D:William:35:31,D:Fagner:34:37,D:Fabr\xEDcio Bruno:38:30,D:Jonathan Jesus:35:27,D:Villalba:34:27,D:Kaiki:35:23,D:Kau\xE3 Prates:33:20,M:Lucas Romero:37:32,M:Christian:36:25,M:Matheus Henrique:38:28,M:Gerson:41:29,M:Lucas Silva:35:33,M:Eduardo:35:36,M:Matheus Pereira:41:30,A:Kaio Jorge:41:24,A:Arroyo:36:22,A:Wanderson:35:31,A:Sinisterra:36:27,A:Gabigol:37:29"],
    ["Fluminense", "FLU", "#7a0026", "#fff", 78e3, 8, 35, "G:F\xE1bio:37:46,G:Vitor Eudes:29:26,D:Samuel Xavier:34:36,D:Guga:34:28,D:Thiago Silva:39:42,D:Freytes:36:25,D:Ign\xE1cio:35:28,D:Ren\xEA:34:34,D:Fuentes:34:28,M:Martinelli:37:25,M:H\xE9rcules:37:25,M:Bernal:35:26,M:Nonato:35:27,M:Lucho Acosta:40:31,M:Ganso:36:37,M:Savarino:38:29,M:Canobbio:37:27,A:Germ\xE1n Cano:36:38,A:Everaldo:34:35,A:Serna:37:27,A:Soteldo:36:29"],
    ["Bahia", "BAH", "#0050a0", "#fff", 47e3, 8, 34, "G:Ronaldo:34:29,G:Marcos Felipe:35:30,D:Gilberto:35:33,D:Santiago Arias:35:34,D:David Duarte:35:30,D:Kanu:35:28,D:Ramos Mingo:35:26,D:Luciano Juba:37:26,M:Jean Lucas:37:27,M:Caio Alexandre:37:27,M:Rodrigo Nestor:36:25,M:Everton Ribeiro:37:37,M:Michel Ara\xFAjo:35:29,M:Cauly:36:30,A:Erick Pulga:37:25,A:Willian Jos\xE9:37:34,A:Ademir:35:30,A:Tiago:34:24,A:Kayky:33:23"],
    ["Athletico-PR", "CAP", "#c8102e", "#000", 42e3, 7, 33, "G:Santos:36:36,G:Mycael:32:22,D:Esquivel:34:26,D:Benav\xEDdez:34:25,D:Arthur Dias:34:26,D:Aguirre:33:27,D:L\xE9o Derik:33:24,D:Gamarra:34:26,M:Felipinho:35:24,M:Zapelli:37:24,M:Raul:34:29,M:Patrick:34:32,M:Luiz Fernando:33:30,M:Bruninho:34:23,A:Kevin Viveros:39:26,A:Mendoza:36:26,A:Julimar:34:29,A:Renan Peixoto:32:26"],
    ["Santos", "SAN", "#ffffff", "#000", 16e3, 8, 33, "G:Gabriel Braz\xE3o:36:26,G:Di\xF3genes:29:24,D:Igor Vin\xEDcius:33:28,D:Z\xE9 Ivaldo:34:29,D:Luan Peres:34:31,D:Adonis Fr\xEDas:35:27,D:Escobar:34:28,D:Souza:33:21,M:Z\xE9 Rafael:36:32,M:Jo\xE3o Schmidt:35:33,M:Thaciano:35:31,M:Gabriel Bontempo:34:23,M:Rollheiser:36:25,M:Neymar:41:34,M:Miguelito:34:22,A:Guilherme:35:30,A:Barreal:36:25,A:Tiquinho Soares:35:35,A:Lautaro D\xEDaz:35:28"],
    ["RB Bragantino", "RBB", "#ffffff", "#d50032", 17e3, 4, 33, "G:Cleiton:36:28,G:Luc\xE3o:30:25,D:Hurtado:33:26,D:Pedro Henrique:35:30,D:Alix Vinicius:34:25,D:Guilherme Lopes:34:25,D:Juninho Capixaba:34:28,D:Gustavo Marques:34:23,M:Gabriel:35:27,M:Eric Ramires:35:26,M:Jhon Jhon:36:24,M:Lucas Barbosa:34:24,M:Matheus Fernandes:34:28,A:Eduardo Sasha:35:34,A:Isidro Pitta:36:27,A:Laquintana:35:25,A:Vinicinho:34:23,A:Fernando:33:23"],
    ["Vasco", "VAS", "#000000", "#fff", 22e3, 9, 33, "G:L\xE9o Jardim:38:31,G:Daniel Fuzato:30:29,D:Paulo Henrique:34:29,D:Puma Rodr\xEDguez:35:27,D:Robert Renan:35:23,D:Cuesta:35:29,D:Lucas Freitas:34:24,D:Lucas Piton:36:26,M:Thiago Mendes:35:34,M:Hugo Moura:35:28,M:Tch\xEA Tch\xEA:34:34,M:Philippe Coutinho:38:34,M:Nuno Moreira:36:27,M:Andr\xE9s G\xF3mez:36:24,A:Vegetti:38:38,A:Adson:35:25,A:David:35:31,A:GB:33:22"],
    ["Atl\xE9tico-MG", "CAM", "#000000", "#fff", 46e3, 9, 34, "G:Everson:37:36,G:Gabriel Delfim:30:24,D:Natanael:34:24,D:Lyanco:36:29,D:Junior Alonso:36:33,D:Ruan:34:31,D:Vitor Hugo:34:35,D:Guilherme Arana:38:29,M:Alan Franco:35:27,M:Fausto Vera:36:26,M:Alexsander:35:23,M:Igor Gomes:35:27,M:Gustavo Scarpa:38:32,M:Bernard:36:33,A:Hulk:39:40,A:Dudu:37:34,A:Cuello:36:26,A:Rony:35:31,A:Biel:34:25,A:Cassierra:34:29"],
    ["S\xE3o Paulo", "SAO", "#ffffff", "#e30613", 66e3, 9, 34, "G:Rafael:37:36,G:Young:29:23,D:Rafinha:33:41,D:C\xE9dric:33:34,D:Arboleda:36:34,D:Alan Franco:35:29,D:Sabino:35:29,D:Ferraresi:36:27,D:Wendell:35:32,D:Enzo D\xEDaz:35:30,M:Marcos Ant\xF4nio:36:26,M:Alisson:35:32,M:Pablo Maia:36:24,M:Bobadilla:35:26,M:Oscar:36:35,M:Luciano:36:33,A:Lucas Moura:38:34,A:Calleri:37:32,A:Ferreirinha:35:28,A:Tapia:35:24"],
    ["Corinthians", "COR", "#ffffff", "#000", 49e3, 10, 34, "G:Hugo Souza:38:27,G:Felipe Longo:29:21,D:Matheuzinho:35:26,D:Gustavo Henrique:35:33,D:Andr\xE9 Ramalho:35:34,D:F\xE9lix Torres:35:29,D:Cac\xE1:34:27,D:Angileri:35:32,D:Matheus Bidu:34:27,M:Raniele:35:29,M:Jos\xE9 Mart\xEDnez:36:31,M:Breno Bidon:36:21,M:Maycon:35:29,M:Andr\xE9 Carrillo:36:35,M:Rodrigo Garro:39:28,M:Memphis Depay:41:32,A:Yuri Alberto:39:25,A:Romero:35:33,A:Talles Magno:35:24,A:Gui Neg\xE3o:32:19"],
    ["Coritiba", "CFC", "#00543c", "#fff", 4e4, 6, 31, "G:Pedro Morisco:34:22,D:Maicon:34:37,D:Jacy:33:31,D:Bruno Melo:33:34,D:Alex Silva:32:31,M:Sebasti\xE1n G\xF3mez:34:27,M:Vini Paulista:33:27,M:Josu\xE9:34:36,M:Lucas Ronier:33:21,A:Clayson:33:31,A:Pedro Rocha:34:31,A:Dellatorre:33:31"],
    ["Vit\xF3ria", "VIT", "#e30613", "#000", 3e4, 7, 31, "G:Lucas Arcanjo:34:27,D:Ra\xFAl C\xE1ceres:33:34,D:Lucas Halter:33:26,D:Edu:33:31,D:Neris:33:33,D:Jamerson:32:30,M:Ronald:34:25,M:Baralhas:33:27,M:Willian Oliveira:33:32,M:Matheuzinho:34:26,M:Erick:33:28,A:Renato Kayzer:35:30,A:Renzo L\xF3pez:34:30,A:Osvaldo:33:38,A:Fabri:33:29"],
    ["Gr\xEAmio", "GRE", "#0a9bd7", "#000", 55e3, 9, 33, "G:Weverton:36:38,G:Tiago Volpi:34:35,D:Jo\xE3o Pedro:33:28,D:Kannemann:34:35,D:Gustavo Martins:34:22,D:Wagner Leonardo:34:26,D:Marlon:33:29,D:Viery:33:21,M:Arthur:36:30,M:Villasanti:36:29,M:Dodi:34:30,M:Eden\xEDlson:34:36,M:Cristian Olivera:35:24,M:Tet\xEA:35:26,A:Carlos Vin\xEDcius:37:31,A:Amuzu:35:27,A:Braithwaite:35:35,A:Andr\xE9 Henrique:33:23"],
    ["Mirassol", "MIR", "#ffd200", "#006837", 15e3, 3, 31, "G:Walter:34:38,D:Lucas Ramon:33:32,D:Jo\xE3o Victor:33:27,D:Jemmes:33:30,D:Reinaldo:34:36,D:Daniel Borges:32:32,M:Danielzinho:34:32,M:Neto Moura:34:29,M:Gabriel:33:26,M:Chico da Costa:34:30,A:Negueba:33:33,A:Alesson:34:29,A:Edson Carioca:33:28"],
    ["Novorizontino", "NOV", "#ffd200", "#000", 16e3, 2, 30, ""],
    ["Juventude", "JUV", "#009a44", "#fff", 19e3, 5, 30, ""],
    ["Fortaleza", "FOR", "#0a3d91", "#e30613", 63e3, 8, 31, "G:Jo\xE3o Ricardo:34:37,D:Tinga:33:32,D:Br\xEDtez:34:34,D:Kuscevic:33:30,D:Bruno Pacheco:33:31,D:Mancuso:33:33,M:Pochettino:35:30,M:Lucas Sasha:33:30,M:Matheus Rossetto:33:30,M:Pikachu:34:34,A:Lucero:36:34,A:Mois\xE9s:34:30,A:Marinho:34:36,A:Breno Lopes:33:30"],
    ["Vila Nova", "VNO", "#c8102e", "#fff", 11e3, 4, 29, ""]
  ];
  const SB = [
    ["Botafogo", "BOT", "#000000", "#fff", 44e3, 9, 33, "G:John:35:29,G:L\xE9o Linck:30:25,D:Vitinho:33:26,D:Alexander Barboza:36:31,D:Bastos:34:35,D:Kaio Pantale\xE3o:33:30,D:Alex Telles:35:33,D:Cuiabano:34:23,M:Danilo Barbosa:34:30,M:Newton:33:30,M:Allan:33:35,M:Montoro:35:22,M:Joaqu\xEDn Correa:36:32,A:Artur:35:28,A:Arthur Cabral:35:28,A:Chris Ramos:34:29,A:Matheus Martins:34:23,A:Santi Rodr\xEDguez:35:25"],
    ["Internacional", "INT", "#e30613", "#fff", 5e4, 9, 33, "G:Rochet:37:33,G:Anthoni:30:24,D:Aguirre:33:27,D:Vit\xE3o:35:26,D:Mercado:34:39,D:Clayton Sampaio:33:26,D:Bernabei:36:26,D:Bruno Gomes:33:25,M:Thiago Maia:35:29,M:Bruno Henrique:34:36,M:Alan Patrick:37:35,M:Carbonero:35:26,M:Vitinho:34:27,M:Bruno Tabata:34:29,A:Borr\xE9:37:31,A:Enner Valencia:35:37,A:Ricardo Mathias:33:21"],
    ["Cear\xE1", "CEA", "#000000", "#fff", 63e3, 8, 30, "G:Bruno Ferreira:33:30,D:Fabiano Souza:32:28,D:Marllon:33:34,D:Willian Machado:33:30,D:Matheus Bahia:33:26,M:Fernando Sobral:34:31,M:Dieguinho:33:22,M:Lucas Mugni:34:34,M:Vina:34:35,A:Pedro Raul:34:30,A:Aylon:33:34,A:Galeano:33:27"],
    ["Sport", "SPO", "#e30613", "#000", 32e3, 8, 30, "G:Gabriel:32:23,G:Ca\xEDque Fran\xE7a:31:30,D:Rafael Thyere:33:33,D:Chico:32:34,D:Matheus Alexandre:32:26,M:Lucas Lima:34:36,M:Christian Rivera:33:28,A:Pablo:33:34,A:Barletta:33:29,A:Romarinho:33:32"],
    ["Chapecoense", "CHA", "#00843d", "#fff", 2e4, 5, 29, ""],
    ["Remo", "REM", "#002d72", "#fff", 35e3, 7, 29, ""],
    ["Cuiab\xE1", "CUI", "#ffd200", "#00843d", 44e3, 4, 28, ""],
    ["Goi\xE1s", "GOI", "#00843d", "#fff", 14e3, 6, 28, ""],
    ["Crici\xFAma", "CRI", "#ffd200", "#000", 19e3, 5, 28, ""],
    ["Atl\xE9tico-GO", "ACG", "#e30613", "#000", 23e3, 4, 28, ""],
    ["CRB", "CRB", "#e30613", "#fff", 23e3, 4, 27, ""],
    ["N\xE1utico", "NAU", "#e30613", "#fff", 19e3, 5, 26, ""],
    ["Oper\xE1rio-PR", "OPE", "#000000", "#fff", 1e4, 3, 26, ""],
    ["S\xE3o Bernardo", "SBE", "#ffd200", "#000", 12e3, 2, 25, ""],
    ["Botafogo-SP", "BSP", "#e30613", "#fff", 29e3, 3, 25, ""],
    ["Athletic", "ATH", "#000000", "#fff", 6e3, 2, 25, ""],
    ["Maring\xE1", "MAR", "#000000", "#fff", 21e3, 2, 24, ""],
    ["Ferrovi\xE1ria", "FER", "#8b1a1a", "#fff", 2e4, 3, 24, ""],
    ["Santa Cruz", "STC", "#000000", "#e30613", 6e4, 6, 24, ""],
    ["Inter de Limeira", "IDL", "#000000", "#fff", 16e3, 2, 24, ""]
  ];
  const SC = [
    ["ABC", "ABC", "#000000", "#fff", 3e4, 6, 22],
    ["Am\xE9rica-MG", "AME", "#00843d", "#000", 23e3, 6, 23],
    ["Amazonas", "AMZ", "#ffd200", "#000", 44e3, 3, 21],
    ["An\xE1polis", "ANA", "#e30613", "#fff", 18e3, 2, 20],
    ["ASA", "ASA", "#000000", "#fff", 17e3, 3, 20],
    ["Ava\xED", "AVA", "#0057b8", "#fff", 17e3, 6, 23],
    ["Barra-SC", "BAR", "#e30613", "#fff", 8e3, 1, 20],
    ["Botafogo-PB", "BPB", "#000000", "#fff", 25e3, 5, 21],
    ["Brusque", "BRU", "#ffd200", "#e30613", 1e4, 3, 21],
    ["Caxias", "CAX", "#8b1a1a", "#fff", 22e3, 4, 21],
    ["Figueirense", "FIG", "#000000", "#fff", 19e3, 6, 22],
    ["Floresta", "FLO", "#00843d", "#fff", 1e4, 2, 20],
    ["Gama", "GAM", "#00843d", "#fff", 45e3, 3, 20],
    ["Goiatuba", "GTB", "#0057b8", "#fff", 8e3, 1, 19],
    ["Guarani", "GUA", "#00843d", "#fff", 3e4, 6, 22],
    ["Ituano", "ITU", "#e30613", "#000", 18e3, 3, 21],
    ["Londrina", "LON", "#0a9bd7", "#fff", 3e4, 5, 23],
    ["Maranh\xE3o", "MAA", "#0057b8", "#e30613", 4e4, 3, 20],
    ["Nacional-AM", "NAC", "#0057b8", "#fff", 44e3, 3, 19],
    ["Paysandu", "PAY", "#0a9bd7", "#fff", 5e4, 8, 22],
    ["Ponte Preta", "PON", "#000000", "#fff", 19e3, 6, 23],
    ["Uberl\xE2ndia", "UBE", "#00843d", "#fff", 5e4, 3, 20],
    ["Volta Redonda", "VRE", "#ffd200", "#000", 15e3, 3, 21],
    ["Ypiranga-RS", "YPI", "#ffd200", "#00843d", 11e3, 2, 20]
  ];
  const FN = "Gabriel,Lucas,Matheus,Pedro,Jo\xE3o,Guilherme,Rafael,Felipe,Bruno,Diego,Thiago,Vin\xEDcius,Caio,Igor,Renan,Wesley,Kau\xE3,Luan,Ruan,Davi,Erick,Yago,Jean,L\xE9o,Dudu,Fabinho,Rodrigo,Marcelo,Andr\xE9,Henrique,Alisson,Wellington,Ronaldo,Everton,Juninho,Paulinho,Kaique,\xCDtalo,Nathan,Samuel,Ot\xE1vio,Emerson,Jefferson,Cristiano,Robson,Douglas,Anderson,F\xE1bio,Willian,Hugo,Jonas,Ramon,Tiago,Murilo,Luiz,Danilo,Alan,Edson,Matias,Maur\xEDcio".split(",");
  const LN = "Silva,Souza,Santos,Oliveira,Pereira,Lima,Costa,Ferreira,Almeida,Ribeiro,Carvalho,Gomes,Martins,Rocha,Barbosa,Ara\xFAjo,Moura,Nascimento,Cardoso,Teixeira,Batista,Freitas,Pinto,Vieira,Mendes,Cavalcante,Dias,Nunes,Machado,Correia,Moreira,Monteiro,Ramos,Farias,Sampaio,Queiroz,Bezerra,Tavares,Fonseca,Brito,Paiva,Xavier,Leite,Bastos".split(",");
  const NICK = "Gabrielzinho,Thiaguinho,Pedrinho,Matheuzinho,Luquinhas,Neto,Ca\xEDque,Bruninho,Felipinho,Robinho,Carlinhos,Didi,Nen\xEA,Tutu,Biro,Pituca,Tor\xF3,Marquinhos,Zezinho,Juca,Tita,Careca,Dinho,Bebeto".split(",");
  function seeded(a) {
    return function() {
      a |= 0;
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function H() {
    let h = 2166136261;
    const s = Array.prototype.join.call(arguments, "|");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  let R = Math.random, W = null;
  const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const pick = (a) => a[Math.floor(R() * a.length)];
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(R() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  const genName = () => {
    const x = R();
    return x < 0.15 ? pick(NICK) : x < 0.55 ? pick(FN) + " " + pick(LN) : pick(FN);
  };
  const value = (p) => {
    const f2 = p.f * p.f;
    const af = p.a <= 21 ? 1.4 : p.a <= 25 ? 1.2 : p.a <= 29 ? 1 : p.a <= 31 ? 0.75 : p.a <= 33 ? 0.5 : 0.3;
    return Math.max(0.05, Math.round(f2 * f2 * p.f / 4e6 * af * 100) / 100);
  };
  const wage = (p) => Math.round(value(p) * 1.1 + 3);
  const REFP = [40, 25, 15, 30], TV = [1.1, 0.4, 0.15, 0.8], SPON = [0.9, 0.35, 0.12, 0.6];
  const DIVN = ["S\xE9rie A", "S\xE9rie B", "S\xE9rie C", "Exterior"];
  const LIBN = ["Quartas de final", "Semifinal", "Final"], LIBAT = [13, 27, 41], SULAT = [15, 29, 43], CONTN = { lib: "Libertadores", sul: "Sul-Americana" };
  const PRZ = {
    A: [48.1, 45.7, 43.4, 40.9, 38.5, 36.1, 33.7, 31.3, 28.8, 26.4, 20.7, 19.2, 17.8, 17.3, 16.8, 16.3, 15.8, 15.3, 14.8, 14.3],
    C8: 0.31,
    C4: 0.34,
    CUP: [1.07, 2, 3, 4, 9],
    CUPF: [78, 34],
    LIB: [20.5, 12],
    LIBF: [130, 36.4],
    SUL: [8.3, 4.2],
    SULF: [52, 13],
    SUP: [6.35, 5.2]
  };
  const PK = { lib: ["LIB", "LIBF"], sul: ["SUL", "SULF"] };
  const ok = (p) => p.inj <= 0 && p.sus <= 0;
  const str = (t) => {
    const x = t.pl.slice().sort((a, b) => b.f - a.f).slice(0, 14);
    let s = 0;
    for (const p of x) s += p.f;
    return s / x.length;
  };
  const team = (id) => W.teams[id];
  function mkP(p, n, f, a) {
    return { id: W.nid++, n, p, f: Math.max(5, Math.min(50, f)), a, inj: 0, sus: 0, yc: 0, g: 0, j: 0, mo: 0, nj: 0, ct: W.season + 1 + Math.floor(R() * 3) };
  }
  const ef = (p) => p.f + (p.mo || 0) * 0.5;
  function news(t, s) {
    W.news.unshift({ t, s, md: W.md });
    if (W.news.length > 60) W.news.length = 60;
  }
  const FOR = [["River Plate", "RIV", "#ffffff", "#d50000", 84e3, 9, 38], ["Boca Juniors", "BOC", "#0a3d91", "#f5c400", 57e3, 10, 37], ["Pe\xF1arol", "PEN", "#f5c400", "#111111", 4e4, 8, 33], ["Nacional (URU)", "NAC", "#ffffff", "#0a3d91", 34e3, 8, 32], ["Racing", "RAC", "#7ec8f0", "#ffffff", 51e3, 8, 35], ["Olimpia", "OLI", "#ffffff", "#111111", 22e3, 7, 31], ["LDU Quito", "LDU", "#ffffff", "#c8102e", 41e3, 7, 32], ["Colo-Colo", "COL", "#ffffff", "#111111", 47e3, 8, 31], ["Estudiantes", "EST", "#d50000", "#ffffff", 3e4, 7, 34], ["Independiente del Valle", "IDV", "#0a3d91", "#111111", 12e3, 6, 33]];
  function buildTeam(d, div) {
    const t = { id: W.teams.length, n: d[0], s: d[1], c1: d[2], c2: d[3], cap: d[4], fan: d[5], lv: d[6], div, pl: [], cash: 0, price: REFP[div] };
    const src = G.T98SQ && G.T98SQ[d[1]] || d[7];
    const real = !!src;
    if (real) for (const s of src.split(",")) {
      const x = s.split(":");
      t.pl.push(mkP(x[0], x[1], +x[2], +x[3]));
    }
    const need = { G: 3, D: 8, M: 7, A: 5 };
    for (const p of "GDMA") {
      let c = t.pl.filter((x) => x.p === p).length;
      while (c < need[p]) {
        t.pl.push(mkP(p, genName(), (real ? t.lv - 3 : t.lv) + ri(-3, 2), ri(18, 30)));
        c++;
      }
    }
    t.cash = Math.round((t.fan * [5, 3, 1.2, 4][div] + [20, 4, 1, 15][div] + ri(0, 4)) * 10) / 10;
    W.teams.push(t);
  }
  function initWorld(seed) {
    W = { seed, nid: 1, season: 2027, teams: [], md: 0, news: [], honors: [], last: null, job: {}, conf: {}, offers: {} };
    R = seeded(98);
    for (const d of SA) buildTeam(d, 0);
    for (const d of SB) buildTeam(d, 1);
    for (const d of SC) buildTeam(d, 2);
    for (const d of FOR) buildTeam(d, 3);
    W.libq = W.teams.filter((t) => t.div === 0).sort((a, b) => str(b) - str(a) || a.id - b.id).slice(0, 4).map((t) => t.id);
    startSeason();
    return W;
  }
  function roundRobin(ids) {
    ids = shuffle(ids.slice());
    const n = ids.length, arr = ids.slice(), rs = [];
    for (let r = 0; r < n - 1; r++) {
      const m = [];
      for (let i = 0; i < n / 2; i++) {
        let h = arr[i], a = arr[n - 1 - i];
        if ((r + i) % 2) {
          const t = h;
          h = a;
          a = t;
        }
        m.push([h, a]);
      }
      rs.push(m);
      arr.splice(1, 0, arr.pop());
    }
    return rs.concat(rs.map((m) => m.map((x) => [x[1], x[0]])));
  }
  const CUPAT = [3, 10, 17, 24, 31, 38], CUPN = ["1\xAA fase", "16 avos de final", "Oitavas de final", "Quartas de final", "Semifinal", "Final"];
  function startSeason() {
    R = seeded(H(W.seed, "season", W.season));
    W.fx = [0, 1, 2].map((dv) => roundRobin(W.teams.filter((t) => t.div === dv).map((t) => t.id)));
    const hum = humanSet(), fos = shuffle(W.teams.filter((t) => t.div === 3).map((t) => t.id)), q = (W.libq || []).filter((id) => team(id).div !== 3);
    const libLive = q.some((id) => hum[id]);
    W.lib = { alive: shuffle(q.concat(fos.slice(0, 4))), stage: 0, hist: [], champ: null, live: libLive };
    if (!W.sulq) W.sulq = W.teams.filter((t) => t.div === 0).sort((a, b) => str(b) - str(a) || a.id - b.id).slice(4, 10).map((t) => t.id);
    const sq = W.sulq.filter((id) => team(id).div !== 3), sulLive = sq.some((id) => hum[id]);
    W.sul = { alive: shuffle(sq.concat(fos.slice(4, 6))), stage: 0, hist: [], champ: null, live: sulLive };
    W.sup = null;
    if (W.supq && W.supq[0] !== W.supq[1]) {
      const sl = W.supq.some((id) => hum[id]);
      W.sup = { h: W.supq[0], a: W.supq[1], live: sl, res: null };
      if (!sl) supSim();
    }
    for (const t of W.teams) t.spon = Math.round(SPON[t.div] * (1 + t.fan / 25) * 100) / 100;
    W.sched = [];
    if (W.sup && W.sup.live) W.sched.push({ sup: 1 });
    for (let k = 0; k < 46; k++) {
      const ci = CUPAT.indexOf(k);
      if (ci >= 0) W.sched.push({ cup: ci });
      const li = LIBAT.indexOf(k);
      if (li >= 0 && libLive) W.sched.push({ lib: li });
      const si = SULAT.indexOf(k);
      if (si >= 0 && sulLive) W.sched.push({ sul: si });
      const a = Math.floor((k + 1) * 38 / 46), b = Math.floor(k * 38 / 46);
      W.sched.push({ c: k, ab: a > b ? a - 1 : -1 });
    }
    W.s0 = W.md;
    W.tab = {};
    for (const t of W.teams) {
      W.tab[t.id] = { P: 0, J: 0, V: 0, E: 0, D: 0, GP: 0, GC: 0, form: "" };
      for (const p of t.pl) {
        p.g = 0;
        p.j = 0;
        p.yc = 0;
      }
    }
    W.results = [[], [], []];
    W.cup = { alive: shuffle(W.teams.filter((t) => t.div < 3).map((t) => t.id)), stage: 0, hist: [], champ: null };
    W.goal = {};
    for (const u in W.job || {}) if (W.job[u] != null) setGoal(u, W.job[u]);
    for (const t of W.teams) for (const p of t.pl) {
      p.last = p.a >= 34 && R() < (p.a - 32) * 0.22 ? 1 : 0;
      if (p.last && hum[t.id]) news(t.id, `\u{1F474} ${p.n} (${p.a} anos) anunciou que esta ser\xE1 sua \xFAltima temporada.`);
    }
  }
  const NAT = {
    ca: [["Argentina", 44], ["Uruguai", 40], ["Col\xF4mbia", 40], ["Equador", 37], ["Paraguai", 36], ["Chile", 35], ["Peru", 34], ["Venezuela", 33], ["M\xE9xico", 37], ["EUA", 37]],
    wc: [["Fran\xE7a", 46], ["Argentina", 45], ["Espanha", 45], ["Inglaterra", 44], ["Portugal", 43], ["Alemanha", 43], ["Holanda", 42], ["B\xE9lgica", 40], ["Cro\xE1cia", 40], ["Marrocos", 40], ["Uruguai", 40], ["Jap\xE3o", 38]]
  };
  function selPool() {
    const r = [];
    for (const t of W.teams) if (t.div < 3) for (const p of t.pl) r.push([p, t]);
    return r;
  }
  function selXI(squad) {
    const P = selPool(), by = {};
    for (const x of P) by[x[0].id] = x;
    let pl = (squad || []).map((id) => by[id]).filter(Boolean).map((x) => x[0]);
    if (pl.length < 11) pl = P.map((x) => x[0]).sort((a, b) => b.f - a.f || a.id - b.id).slice(0, 40);
    const pk = (pp, n) => pl.filter((p) => p.p === pp).sort((a, b) => b.f - a.f || a.id - b.id).slice(0, n);
    const xi = pk("G", 1).concat(pk("D", 4), pk("M", 4), pk("A", 2));
    return xi.length ? xi.reduce((s, p) => s + p.f, 0) / xi.length : 30;
  }
  function selTournament(sum, st) {
    var _a;
    const y = W.season, kind = y % 4 === 2 ? "wc" : y % 2 === 1 ? "ca" : null;
    if (kind) {
      const nm = kind === "wc" ? "Copa do Mundo" : "Copa Am\xE9rica", opp = shuffle(NAT[kind].slice()).slice(0, 7).map((x) => ({ n: x[0], s: x[1] + ri(-1, 1) }));
      const br = { n: "Brasil", s: Math.round(selXI(W.sel && W.sel.squad) * 10) / 10, br: 1 };
      let al = shuffle(opp.concat(br));
      const rounds = [];
      for (const rn of LIBN) {
        const nx = [], games = [];
        for (let i = 0; i < al.length; i += 2) {
          const a = al[i], b = al[i + 1], g = [0, 0];
          for (let q = 0; q < 2; q++) {
            const x = q ? b.s : a.s, yy = q ? a.s : b.s;
            for (let mn = 0; mn < 6; mn++) if (R() < 0.12 * (x / yy) * (x / yy)) g[q]++;
          }
          let pen = null;
          if (g[0] === g[1]) {
            pen = [3 + (R() < 0.5 ? 1 : 0), 3];
            if (R() < 0.5) pen = [pen[1], pen[0] + 1];
          }
          const w = g[0] > g[1] || pen && pen[0] > pen[1] ? a : b;
          games.push({ a: a.n, b: b.n, g, pen: pen ? w.n : null });
          nx.push(w);
        }
        rounds.push({ rn, games });
        if (!nx.some((x) => x.br) && !rounds.brOut) rounds.brOut = rn;
        al = nx;
      }
      const champ = al[0].n, brRes = champ === "Brasil" ? "campe\xE3o" : rounds.brOut === "Final" ? "vice-campe\xE3o" : "eliminado na " + (rounds.brOut || "").toLowerCase();
      sum.sel = { comp: nm, rounds, champ, res: brRes, coach: W.sel ? W.sel.uid : null, str: br.s };
      (W.selHist = W.selHist || []).push({ season: y, comp: nm, res: brRes, uid: W.sel ? W.sel.uid : null });
      news(-1, `\u{1F1E7}\u{1F1F7} ${nm} ${y}: Brasil ${brRes}. Campe\xE3o: ${champ}.`);
      if (W.sel) {
        const u = W.sel.uid;
        jnews(u, `\u{1F1E7}\u{1F1F7} ${nm}: o Brasil foi ${brRes}.`);
        if (W.job[u] != null && champ === "Brasil") W.conf[u] = Math.min(100, ((_a = W.conf[u]) != null ? _a : 60) + 15);
        if (champ !== "Brasil" && rounds.brOut !== "Final" && (kind === "wc" || rounds.brOut === "Quartas de final")) {
          jnews(u, `\u{1F1E7}\u{1F1F7} Ap\xF3s a campanha, a CBF demitiu ${W.coachN && W.coachN[u] || "o t\xE9cnico"} da Sele\xE7\xE3o.`);
          W.sel = null;
        }
      }
    }
    if (!W.sel) {
      let best = null, bs = 0;
      for (const u in W.job || {}) {
        const tid = W.job[u];
        if (tid == null) continue;
        const t = team(tid);
        if (t.div > 1) continue;
        const pos = st[t.div].findIndex((x) => x.id === tid);
        let sc = (t.div === 0 ? 40 : 15) - pos * 2 + (W.honors.some((h) => h.season === y && h.team === tid) ? 20 : 0);
        if (sc > bs) {
          bs = sc;
          best = u;
        }
      }
      W.selOff = best && bs >= 25 ? { uid: best, season: y + 1 } : null;
      if (W.selOff) jnews(best, "\u{1F1E7}\u{1F1F7} A CBF convidou voc\xEA para ser t\xE9cnico da Sele\xE7\xE3o Brasileira (sem deixar o clube). Responda na tela principal.");
    }
  }
  function supSim() {
    const a = team(W.sup.h), b = team(W.sup.a), g = [0, 0];
    for (let k = 0; k < 2; k++) {
      const x = str(k ? b : a), y = str(k ? a : b);
      for (let mn = 0; mn < 3; mn++) if (R() < 0.14 * (x / y) * (x / y)) g[k]++;
    }
    let pen = null;
    if (g[0] === g[1]) {
      pen = [4, 3];
      if (R() < 0.5) pen = [3, 4];
    }
    supEnd({ h: a.id, a: b.id, sc: g, pen });
  }
  function supEnd(m) {
    const w = winner(m), l = w === m.h ? m.a : m.h;
    W.sup.res = { sc: m.sc.slice(), pen: m.pen, w };
    team(m.h).cash += PRZ.SUP[0];
    team(m.a).cash += PRZ.SUP[0];
    team(w).cash += PRZ.SUP[1];
    W.honors.push({ season: W.season, comp: "Supercopa", team: w });
    news(-1, `\u{1F3C6} ${team(w).n} vence a Supercopa ${W.season}!`);
    const hs = humanSet();
    if (hs[w]) news(w, `\u{1F3C6} CAMPE\xC3O DA SUPERCOPA! (+${fmt(PRZ.SUP[0] + PRZ.SUP[1])})`);
    if (hs[l]) news(l, `Supercopa: vice (+${fmt(PRZ.SUP[0])}).`);
  }
  function cur() {
    return W.sched[W.md - W.s0];
  }
  function humanSet() {
    const h = {};
    for (const k in W._humans || {}) h[k] = 1;
    for (const u in W.job || {}) if (W.job[u] != null) h[W.job[u]] = 1;
    return h;
  }
  function setGoal(u, tid) {
    const t = team(tid);
    if (!t || t.div > 2) return;
    W.goal = W.goal || {};
    const n = W.teams.filter((x) => x.div === t.div).length;
    const er = W.teams.filter((x) => x.div === t.div).sort((a, b) => str(b) - str(a) || a.id - b.id).indexOf(t);
    let g;
    if (t.div === 0) g = er < 4 ? { k: "lib", pos: 4, txt: "terminar no G4 (vaga na Libertadores)" } : er < 10 ? { k: "top", pos: Math.floor(n / 2), txt: "terminar na metade de cima" } : { k: "stay", pos: n - 4, txt: "n\xE3o ser rebaixado" };
    else if (t.div === 1) g = er < 6 ? { k: "up", pos: 4, txt: "subir para a S\xE9rie A (G4)" } : er < 12 ? { k: "top", pos: Math.floor(n / 2), txt: "terminar na metade de cima" } : { k: "stay", pos: n - 4, txt: "n\xE3o ser rebaixado" };
    else g = er < 8 ? { k: "up", pos: 4, txt: "subir para a S\xE9rie B (G4)" } : { k: "top", pos: Math.floor(n / 2), txt: "terminar na metade de cima" };
    W.goal[u] = Object.assign({ t: tid, season: W.season }, g);
  }
  const FORMS = ["4-4-2", "4-3-3", "3-5-2", "4-5-1", "5-3-2", "3-4-3", "5-4-1"];
  function autoXI(t, form) {
    const fm = (FORMS.includes(form) ? form : "4-4-2").split("-").map(Number);
    const av = t.pl.filter(ok).sort((x, y) => y.f - x.f), xi = [];
    const take = (pos, n) => {
      for (const p of av) if (n > 0 && p.p === pos && xi.indexOf(p) < 0) {
        xi.push(p);
        n--;
      }
      return n;
    };
    if (take("G", 1)) {
      for (const p of av) if (xi.indexOf(p) < 0) {
        xi.push(p);
        break;
      }
    }
    let left = take("D", fm[0]) + take("M", fm[1]) + take("A", fm[2]);
    for (const p of av) if (left > 0 && p.p !== "G" && xi.indexOf(p) < 0) {
      xi.push(p);
      left--;
    }
    return xi;
  }
  function fillXI(t, keep, form) {
    const fm = (FORMS.includes(form) ? form : "4-4-2").split("-").map(Number), want = { G: 1, D: fm[0], M: fm[1], A: fm[2] };
    let xi = [];
    const gk = keep.filter((p) => p.p === "G");
    if (gk.length) xi.push(gk[0]);
    for (const p of keep) if (p.p !== "G" && xi.length < 11) xi.push(p);
    const av = t.pl.filter((p) => ok(p) && xi.indexOf(p) < 0).sort((x, y) => y.f - x.f || x.id - y.id);
    const cnt = (pp) => xi.filter((p) => p.p === pp).length;
    if (!cnt("G")) {
      const g = av.find((p) => p.p === "G");
      if (g) {
        xi.unshift(g);
        av.splice(av.indexOf(g), 1);
      }
    }
    for (const pp of ["D", "M", "A"]) while (xi.length < 11 && cnt(pp) < want[pp]) {
      const q = av.find((p) => p.p === pp);
      if (!q) break;
      xi.push(q);
      av.splice(av.indexOf(q), 1);
    }
    for (const q of av.filter((p) => p.p !== "G")) if (xi.length < 11) xi.push(q);
    return xi.length >= 7 ? xi : autoXI(t, form);
  }
  function humanXI(t, mv) {
    const xi = [];
    for (const id of mv && mv.xi || []) {
      const p = t.pl.find((x) => x.id === id);
      if (p && ok(p) && xi.indexOf(p) < 0) xi.push(p);
    }
    if (xi.length === 11 && xi.filter((p) => p.p === "G").length === 1) return xi;
    return fillXI(t, xi, mv && mv.f);
  }
  function humanTeams() {
    return W._humans || {};
  }
  function humKey() {
    return Object.keys(humanTeams()).map(Number).sort((a, b) => a - b).join(",");
  }
  function mkSnap() {
    const hk = humKey();
    if (W._mk && W._mk.md === W.md && W._mk.h === hk) return W._mk;
    const r0 = R;
    R = seeded(H(W.seed, "mkt", W.md));
    const hum = humanTeams(), all = [];
    for (const t of W.teams) if (!hum[t.id]) {
      for (const p of t.pl) if (ok(p) && !p.ln) all.push(p.id);
    }
    shuffle(all);
    const pv = (id) => value(pById(id)[0]);
    const cheap = all.filter((id) => pv(id) < 3), exp = all.filter((id) => pv(id) >= 3);
    const lists = {}, hs = hk ? hk.split(",").map(Number) : [];
    let ci = 0, ei = 0;
    for (const h of hs) {
      const l = [];
      for (let k = 0; k < 22 && ei < exp.length; k++) l.push(exp[ei++]);
      for (let k = 0; k < 14 && ci < cheap.length; k++) l.push(cheap[ci++]);
      lists[h] = l;
    }
    const ai = W.teams.filter((t) => !hum[t.id]).map((t) => t.id);
    R = r0;
    W._mk = { md: W.md, h: hk, lists, ai };
    return W._mk;
  }
  function marketList(tid) {
    const s = mkSnap();
    if (tid == null) {
      const k = Object.keys(s.lists);
      tid = k[0];
    }
    return (s.lists[tid] || []).slice();
  }
  const RATE = 8e-3, loanLimit = (t) => Math.round(([60, 25, 8, 30][t.div] + t.fan * [4, 2, 0.8, 2][t.div]) * 10) / 10, medCost = (t) => [3, 6, 12][t.med || 0] * [1, 0.6, 0.35, 1][t.div];
  const renewCost = (p) => Math.round(value(p) * 0.2 * 100) / 100;
  function buyPrice(p) {
    return Math.round(value(p) * 1.3 * 100) / 100;
  }
  function sellOffer(pid) {
    const [p, t] = pById(pid);
    if (!p) return null;
    const s = mkSnap();
    const r0 = R;
    R = seeded(H(W.seed, "sell", W.md, pid));
    const v = value(p), buyers = s.ai.filter((id) => id !== t.id);
    const res = { buyer: pick(buyers), price: Math.round(v * (0.75 + R() * 0.4) * 100) / 100 };
    R = r0;
    return res;
  }
  function pById(id) {
    for (const t of W.teams) for (const p of t.pl) if (p.id === id) return [p, t];
    return [null, null];
  }
  function movePl(p, from, to, price) {
    from.pl.splice(from.pl.indexOf(p), 1);
    to.pl.push(p);
    from.cash += price;
    to.cash -= price;
    p.yc = 0;
  }
  function applyMoves(tid, mv, log) {
    const t = team(tid);
    if (!mv) return;
    mkSnap();
    const L = log || {};
    L.sold = [];
    L.bought = [];
    L.fail = [];
    if (mv.pr >= 1 && mv.pr <= 500) t.price = Math.round(mv.pr);
    const buys = (mv.buy || []).filter((x, i, a) => a.indexOf(x) === i), sells = (mv.sell || []).filter((x, i, a) => a.indexOf(x) === i && buys.indexOf(x) < 0);
    for (const pid of sells) {
      const [p, o] = pById(pid);
      if (!p || o.id !== tid) {
        L.fail.push(pid);
        continue;
      }
      if (t.pl.length <= 14) {
        L.fail.push(pid);
        news(tid, `Venda de ${p.n} cancelada (elenco m\xEDnimo).`);
        continue;
      }
      const off = sellOffer(pid), b = team(off.buyer);
      movePl(p, t, b, off.price);
      L.sold.push(pid);
      news(tid, `Voc\xEA vendeu ${p.n} ao ${b.n} por ${fmt(off.price)}.`);
      if (b.pl.length > 30) {
        const w = b.pl.filter((x) => x !== p).sort((x, y) => x.f - y.f || x.id - y.id)[0];
        b.pl.splice(b.pl.indexOf(w), 1);
      }
    }
    for (const pid of (mv.loan || []).filter((x, i, a) => a.indexOf(x) === i && buys.indexOf(x) < 0 && sells.indexOf(x) < 0)) {
      const [p, o] = pById(pid);
      if (!p || o.id !== tid || t.pl.length <= 14) {
        L.fail.push(pid);
        continue;
      }
      const r0 = R;
      R = seeded(H(W.seed, "loan", W.md, pid));
      const pool = mkSnap().ai.filter((id) => team(id).div >= t.div && team(id).pl.length < 30);
      const b = team(pool.length ? pick(pool) : mkSnap().ai[0]);
      R = r0;
      t.pl.splice(t.pl.indexOf(p), 1);
      b.pl.push(p);
      p.ln = { from: tid, to: b.id };
      L.loaned = (L.loaned || []).concat(pid);
      news(tid, `\u{1F504} ${p.n} emprestado ao ${b.n} at\xE9 o fim da temporada.`);
    }
    if (mv.bank) {
      const lim = loanLimit(t);
      t.debt = t.debt || 0;
      if (mv.bank > 0) {
        const v = Math.min(+mv.bank, lim - t.debt);
        if (v > 0) {
          t.debt = Math.round((t.debt + v) * 100) / 100;
          t.cash += v;
          L.bank = v;
          news(tid, `\u{1F3E6} Empr\xE9stimo de ${fmt(v)} no banco (juros de ${(RATE * 100).toFixed(1)}% por rodada).`);
        }
      } else {
        const v = Math.min(-mv.bank, t.debt, Math.max(0, t.cash));
        if (v > 0) {
          t.debt = Math.round((t.debt - v) * 100) / 100;
          t.cash -= v;
          L.bank = -v;
          news(tid, `\u{1F3E6} Voc\xEA pagou ${fmt(v)} da d\xEDvida com o banco.`);
        }
      }
    }
    if (mv.med) {
      t.med = t.med || 0;
      const c = medCost(t);
      if (t.med < 3 && t.cash - c >= -5) {
        t.cash -= c;
        t.med++;
        L.med = 1;
        news(tid, `\u{1F3E5} Departamento m\xE9dico melhorado para o n\xEDvel ${t.med} (${fmt(c)}).`);
      }
    }
    for (const pid of (mv.ren || []).filter((x, i, a) => a.indexOf(x) === i)) {
      const p = t.pl.find((x) => x.id === pid);
      if (!p || p.ct > W.season + 1) continue;
      const c = renewCost(p);
      if (t.cash - c < -5) {
        L.fail.push(pid);
        continue;
      }
      t.cash -= c;
      p.ct = Math.max(p.ct, W.season) + 2;
      p.mo = Math.min(3, (p.mo || 0) + 1);
      L.renewed = (L.renewed || []).concat(pid);
      news(tid, `\u270D\uFE0F ${p.n} renovou at\xE9 ${p.ct} (${fmt(c)}).`);
    }
    const mk = marketList(tid);
    for (const pid of buys) {
      const [p, o] = pById(pid);
      if (!p || mk.indexOf(pid) < 0 || o.id === tid || humanTeams()[o.id]) {
        L.fail.push(pid);
        if (p) news(tid, `Compra de ${p.n} cancelada (jogador indispon\xEDvel).`);
        continue;
      }
      const price = buyPrice(p);
      if (t.pl.length >= 30 || t.cash - price < -5) {
        L.fail.push(pid);
        news(tid, `Compra de ${p.n} cancelada (dinheiro ou elenco).`);
        continue;
      }
      movePl(p, o, t, price);
      if (p.ct <= W.season) p.ct = W.season + 2;
      L.bought.push(pid);
      news(tid, `Voc\xEA contratou ${p.n} (${o.s}) por ${fmt(price)}.`);
    }
    if (mv.ex && t.cash >= 12) {
      t.cash -= 12;
      t.cap += 5e3;
      news(tid, `Est\xE1dio ampliado para ${t.cap.toLocaleString("pt-BR")} lugares.`);
    }
    return L;
  }
  function refillAI() {
    const hum = humanTeams();
    for (const t of W.teams) {
      if (hum[t.id]) continue;
      const need = { G: 2, D: 5, M: 5, A: 3 };
      for (const pp of "GDMA") {
        let c = t.pl.filter((x) => x.p === pp).length;
        while (c < need[pp]) {
          t.pl.push(mkP(pp, genName(), t.lv - 6 + ri(-2, 2), ri(17, 19)));
          c++;
        }
      }
      while (t.pl.length < 18) {
        const pp = pick(["D", "M", "A"]);
        t.pl.push(mkP(pp, genName(), t.lv - 6 + ri(-2, 2), ri(17, 19)));
      }
    }
  }
  const fmt = (v) => (v < 0 ? "-" : "") + "R$ " + (Math.abs(v) >= 1 ? Math.abs(v).toFixed(1).replace(".", ",") + " mi" : Math.round(Math.abs(v) * 1e3) + " mil");
  const STY = { d: [0.82, 1.15], e: [1, 1], o: [1.18, 0.88] };
  function power(xi, st, tr, min) {
    let G2 = 0, D = 0, M = 0, A = 0;
    for (const p of xi) {
      const v = ef(p);
      if (p.p === "G") G2 = Math.max(G2, v);
      else if (p.p === "D") D += v;
      else if (p.p === "M") M += v;
      else A += v;
    }
    if (!G2) G2 = 8;
    let att = A + M * 0.45 + D * 0.1, def = D + M * 0.35 + G2 * 1.6;
    const k = STY[st] || STY.e;
    att *= k[0];
    def *= k[1];
    if (tr === "a") att *= 1.05;
    else if (tr === "d") def *= 1.05;
    if (min > 70 && tr !== "f") {
      att *= 0.96;
      def *= 0.96;
    }
    return { att, def };
  }
  function newMatch(h, a, comp, moves) {
    const pickXI = (id) => moves[id] !== void 0 ? humanXI(team(id), moves[id]) : autoXI(team(id), pick(["4-4-2", "4-4-2", "4-3-3", "3-5-2", "4-5-1"]));
    const xh = pickXI(h), xa = pickXI(a);
    const sty = (id) => moves[id] !== void 0 ? STY[moves[id].st] ? moves[id].st : "e" : "e", trn = (id) => moves[id] !== void 0 ? moves[id].tr || "" : "";
    const tac = (id) => moves[id] !== void 0 && (moves[id].tac === "c" || moves[id].tac === "p") ? moves[id].tac : "n", gv = (id, k) => moves[id] !== void 0 ? moves[id][k] || 0 : 0;
    return { h, a, comp, sc: [0, 0], xi: [xh.slice(), xa.slice()], used: [xh.slice(), xa.slice()], subs: [0, 0], ev: [], pen: null, yc: {}, inj: {}, st: [sty(h), sty(a)], tr: [trn(h), trn(a)], tac: [tac(h), tac(a)], cap: [gv(h, "cap"), gv(a, "cap")], pk: [gv(h, "pk"), gv(a, "pk")] };
  }
  function bench(m, s) {
    const t = team(s ? m.a : m.h);
    return t.pl.filter((p) => ok(p) && m.used[s].indexOf(p) < 0).sort((x, y) => y.f - x.f);
  }
  function ev(m, s, k, txt, min) {
    m.ev.push({ min, s, k, txt });
  }
  function doSub(m, s, out, inn, min, why) {
    const i = m.xi[s].indexOf(out);
    if (i < 0 || m.subs[s] >= 5) return;
    m.xi[s][i] = inn;
    m.used[s].push(inn);
    m.subs[s]++;
    ev(m, s, "s", `\u{1F501} ${inn.n} entra no lugar de ${out.n}${why || ""}`, min);
  }
  function red(m, s, p, why, min) {
    const i = m.xi[s].indexOf(p);
    if (i < 0) return;
    m.xi[s].splice(i, 1);
    p.sus = 2;
    ev(m, s, "r", `\u{1F7E5} ${p.n} expulso (${why})`, min);
  }
  function playRange(m, a, b) {
    for (let min = a; min <= b; min++) {
      for (let s = 0; s < 2; s++) {
        const A = mpow(m, s, min), B = mpow(m, 1 - s, min);
        const x = A.att / Math.max(30, B.def) / 0.6;
        let pr = 0.0123 * x * Math.sqrt(x) * (s === 0 ? 1.1 : 0.92);
        if (pr > 0.04) pr = 0.04;
        if (R() < pr) {
          const c = m.xi[s].filter((p) => p.p !== "G");
          if (c.length) {
            let tot = 0;
            const w = c.map((p) => {
              const v = p.f * (p.p === "A" ? 6 : p.p === "M" ? 3 : 1);
              tot += v;
              return v;
            });
            let r = R() * tot, sc = c[0];
            for (let i = 0; i < c.length; i++) {
              r -= w[i];
              if (r <= 0) {
                sc = c[i];
                break;
              }
            }
            m.sc[s]++;
            sc.g++;
            sc.mo = Math.min(3, (sc.mo || 0) + 1);
            const how = R();
            ev(m, s, "g", `\u26BD GOL! ${sc.n}${how < 0.1 ? " de cabe\xE7a" : how < 0.18 ? " de fora da \xE1rea" : ""}`, min);
          }
        } else if (R() < pr * 1.6) {
          const c = m.xi[s].filter((p) => p.p !== "G");
          const gk = m.xi[1 - s].find((p) => p.p === "G");
          if (c.length) {
            const p = pick(c), x2 = R();
            if (x2 < 0.45 && gk) ev(m, s, "c", `\u{1F9E4} ${gk.n} defende o chute de ${p.n}`, min);
            else if (x2 < 0.6) ev(m, s, "c", `\u{1F4A5} Na trave! ${p.n} quase marca`, min);
            else ev(m, s, "c", `\u{1F631} ${p.n} perde gol feito`, min);
          }
        }
        if (R() < 22e-4 * (m.tac && m.tac[1 - s] === "p" ? 1.4 : 1)) penalty(m, s, min);
        if (R() < 0.028 * (m.tac && m.tac[s] === "p" ? 1.5 : 1)) {
          const p = pick(m.xi[s]);
          m.yc[p.id] = (m.yc[p.id] || 0) + 1;
          if (m.yc[p.id] >= 2) red(m, s, p, "2\xBA amarelo", min);
          else {
            p.yc++;
            ev(m, s, "y", `\u{1F7E8} ${p.n}`, min);
            if (p.yc >= 3) {
              p.sus = 2;
              p.yc = 0;
            }
          }
        }
        if (R() < 12e-4) red(m, s, pick(m.xi[s]), "direto", min);
        const md_ = team(s ? m.a : m.h).med || 0;
        if (R() < (m.tr && m.tr[s] === "f" ? 22e-4 : 35e-4) * (1 - 0.15 * md_)) {
          const p = pick(m.xi[s]);
          if (!m.inj[p.id]) {
            m.inj[p.id] = 1;
            p.inj = Math.max(1, ri(1, 4) - Math.floor(md_ / 2)) + 1;
            ev(m, s, "i", `\u{1F691} ${p.n} se machucou (${p.inj - 1} rod.)`, min);
            const bb = bench(m, s), rep = bb.find((x2) => x2.p === p.p) || bb[0];
            if (rep) doSub(m, s, p, rep, min, " (les\xE3o)");
          }
        }
      }
      if ((min === 46 || min === 70) && m.st) for (let s = 0; s < 2; s++) {
        if (m.human && m.human[s]) continue;
        const d = m.sc[s] - m.sc[1 - s];
        m.st[s] = d < 0 ? "o" : d > 0 && min === 70 ? "d" : "e";
      }
      if (min === 65 || min === 78) for (let s = 0; s < 2; s++) {
        if (m.human && m.human[s]) continue;
        const bb = bench(m, s);
        if (bb.length && m.subs[s] < 5) {
          const out = m.xi[s].filter((p) => p.p !== "G").sort((x, y) => x.f - y.f)[0];
          if (out) {
            const inn = bb.find((x) => x.p === out.p);
            if (inn && inn.f >= out.f - 2) doSub(m, s, out, inn, min);
          }
        }
      }
    }
  }
  function mpow(m, s, min) {
    const P = power(m.xi[s], m.st && m.st[s], m.tr && m.tr[s], min), tc = m.tac ? m.tac[s] : "n", op = m.st ? m.st[1 - s] : "e";
    if (tc === "c") {
      P.att *= op === "o" ? 1.14 : 0.96;
      P.def *= 1.04;
    } else if (tc === "p") {
      P.att *= 1.06;
      P.def *= 1.04;
      if (min > 60) {
        P.att *= 0.95;
        P.def *= 0.95;
      }
    }
    if (m.cap && m.cap[s] && m.xi[s].some((p) => p.id === m.cap[s])) {
      P.att *= 1.025;
      P.def *= 1.025;
    }
    return P;
  }
  function penalty(m, s, min) {
    const c = m.xi[s].filter((p) => p.p !== "G");
    if (!c.length) return;
    const want = m.pk && m.pk[s] && c.find((p) => p.id === m.pk[s]);
    const tk = want || c.slice().sort((x, y) => (y.p === "A") - (x.p === "A") || y.f - x.f)[0], gk = m.xi[1 - s].find((p) => p.p === "G");
    ev(m, s, "c", `\u{1F3AF} P\xEAnalti! ${tk.n} vai bater`, min);
    if (R() < 0.74 + (tk.f - (gk ? gk.f : 20)) / 120) {
      m.sc[s]++;
      tk.g++;
      tk.mo = Math.min(3, (tk.mo || 0) + 1);
      ev(m, s, "g", `\u26BD GOL de p\xEAnalti! ${tk.n}`, min);
    } else ev(m, s, "c", gk && R() < 0.6 ? `\u{1F9E4} ${gk.n} defende o p\xEAnalti de ${tk.n}!` : `\u274C ${tk.n} perde o p\xEAnalti`, min);
  }
  function finishMatch(m) {
    for (let s = 0; s < 2; s++) {
      const d = m.sc[s] - m.sc[1 - s];
      for (const p of m.used[s]) {
        p.j++;
        p.nj = 0;
        p.mo = Math.max(-3, Math.min(3, (p.mo || 0) + (d > 0 ? 1 : d < 0 ? -1 : 0)));
      }
    }
    if ((m.comp === "cup" || m.comp === "lib" || m.comp === "sul" || m.comp === "sup") && m.sc[0] === m.sc[1]) {
      const a = str(team(m.h)), b = str(team(m.a));
      let ph = 0, pa = 0;
      for (let i = 0; i < 5; i++) {
        if (R() < 0.72 + (a - b) / 200) ph++;
        if (R() < 0.72 + (b - a) / 200) pa++;
      }
      let guard = 0;
      while (ph === pa && guard++ < 50) {
        if (R() < 0.7) ph++;
        if (R() < 0.7) pa++;
      }
      if (ph === pa) ph++;
      m.pen = [ph, pa];
    }
  }
  function contPay(k, m, st) {
    const w = winner(m), l = w === m.h ? m.a : m.h, P = PRZ[PK[k][0]], F = PRZ[PK[k][1]];
    if (st < 2) {
      team(m.h).cash += P[st];
      team(m.a).cash += P[st];
    } else {
      team(l).cash += F[1];
    }
    return [w, l];
  }
  function contRound(k, ms, moves) {
    const C = W[k], st = C.stage, P = PRZ[PK[k][0]], F = PRZ[PK[k][1]];
    C.hist.push(ms.map((m) => ({ h: m.h, a: m.a, sc: m.sc.slice(), pen: m.pen })));
    C.alive = ms.map(winner);
    for (const m of ms) {
      const [w, l] = contPay(k, m, st);
      if (moves[w] !== void 0 && st < 2) news(w, `\u{1F30E} ${CONTN[k]}: classificado! Cota (${LIBN[st]}): +${fmt(P[st])}`);
      if (moves[l] !== void 0) news(l, st < 2 ? `\u{1F30E} ${CONTN[k]}: eliminado (${LIBN[st]}). Cota: +${fmt(P[st])}` : `\u{1F30E} ${CONTN[k]}: vice-campe\xE3o! (+${fmt(F[1])})`);
    }
    C.stage++;
    if (C.alive.length === 1) contChamp(k, C.alive[0]);
  }
  function contChamp(k, id) {
    const C = W[k];
    C.champ = id;
    team(id).cash += PRZ[PK[k][1]][0];
    W.honors.push({ season: W.season, comp: CONTN[k], team: id });
    news(-1, `\u{1F30E} ${team(id).n} \xE9 campe\xE3o da ${CONTN[k]} ${W.season}!`);
    if (humanSet()[id]) news(id, `\u{1F30E} CAMPE\xC3O DA ${CONTN[k].toUpperCase()}! (+${fmt(PRZ[PK[k][1]][0])})`);
  }
  function contSim(k) {
    const C = W[k];
    while (C.alive.length > 1) {
      const al = C.alive, hist = [], nx = [];
      for (let i = 0; i + 1 < al.length; i += 2) {
        const a = team(al[i]), b = team(al[i + 1]), sa = str(a), sb = str(b), g = [0, 0];
        for (let q = 0; q < 2; q++) {
          const x = q ? sb : sa, y = q ? sa : sb;
          for (let mn = 0; mn < 6; mn++) if (R() < 0.13 * (x / y) * (x / y)) g[q]++;
        }
        let pen = null;
        if (g[0] === g[1]) {
          pen = [3 + (R() < 0.5 ? 1 : 0), 3];
          if (R() < 0.5) pen = [pen[1], pen[0] + 1];
        }
        const m = { h: a.id, a: b.id, sc: g, pen };
        hist.push(m);
        nx.push(winner(m));
        contPay(k, m, C.stage);
      }
      C.hist.push(hist);
      C.alive = nx;
      C.stage++;
    }
    contChamp(k, C.alive[0]);
  }
  const winner = (m) => m.sc[0] > m.sc[1] || m.sc[0] === m.sc[1] && m.pen && m.pen[0] > m.pen[1] ? m.h : m.a;
  function standing(dv) {
    return W.teams.filter((t) => t.div === dv).map((t) => Object.assign({ id: t.id }, W.tab[t.id])).sort((a, b) => b.P - a.P || b.V - a.V || b.GP - b.GC - (a.GP - a.GC) || b.GP - a.GP || a.id - b.id);
  }
  function stepA(moves) {
    W._humans = {};
    for (const k in moves) W._humans[k] = 1;
    const sd = cur();
    R = seeded(H(W.seed, "md", W.md));
    const tids = Object.keys(moves).map(Number).sort((a, b) => a - b);
    mkSnap();
    if (W._trades) {
      applyTrades(W._trades);
      W._trades = null;
    }
    for (const tid of tids) applyMoves(tid, moves[tid]);
    refillAI();
    const ms = [];
    if (sd.cup !== void 0) {
      const al = W.cup.alive;
      for (let i = 0; i + 1 < al.length; i += 2) ms.push(newMatch(al[i], al[i + 1], "cup", moves));
    } else if (sd.lib !== void 0 || sd.sul !== void 0) {
      const k = sd.lib !== void 0 ? "lib" : "sul";
      const al = W[k].alive;
      for (let i = 0; i + 1 < al.length; i += 2) ms.push(newMatch(al[i], al[i + 1], k, moves));
    } else if (sd.sup !== void 0) {
      ms.push(newMatch(W.sup.h, W.sup.a, "sup", moves));
    } else {
      for (const dv of [0, 1, 2]) {
        const r = dv === 2 ? sd.c : sd.ab;
        if (r < 0) continue;
        for (const x of W.fx[dv][r]) ms.push(newMatch(x[0], x[1], "lg" + dv, moves));
      }
    }
    for (const m of ms) {
      m.human = [moves[m.h] !== void 0, moves[m.a] !== void 0];
      playRange(m, 1, 45);
    }
    W.pend = { moves, ms, sd };
    return { phase: "A" };
  }
  function halfNeeded() {
    const r = {};
    if (!W.pend) return r;
    for (const m of W.pend.ms) {
      if (m.human[0]) r[m.h] = 1;
      if (m.human[1]) r[m.a] = 1;
    }
    return r;
  }
  function stepB(half) {
    const { moves, ms, sd } = W.pend;
    W._humans = {};
    for (const k in moves) W._humans[k] = 1;
    R = seeded(H(W.seed, "md2", W.md));
    for (const m of ms) for (let s = 0; s < 2; s++) {
      const tid = s ? m.a : m.h, hv = half[tid];
      if (hv && STY[hv.st] && m.st) {
        if (hv.st !== m.st[s]) ev(m, s, "s", `\u{1F4CB} ${team(tid).s} muda para o estilo ${{ d: "defensivo", e: "equilibrado", o: "ofensivo" }[hv.st]}`, 45);
        m.st[s] = hv.st;
      }
      if (!hv || !hv.subs) continue;
      for (const x of hv.subs) {
        if (m.subs[s] >= 5) break;
        const out = m.xi[s].find((p) => p.id === x[0]);
        const inn = bench(m, s).find((p) => p.id === x[1]);
        if (out && inn) doSub(m, s, out, inn, 45);
      }
    }
    for (const m of ms) {
      playRange(m, 46, 90);
      finishMatch(m);
    }
    W.pend = null;
    {
      const pl = {};
      for (const m of ms) {
        pl[m.h] = 1;
        pl[m.a] = 1;
      }
      for (const t of W.teams) {
        if (!pl[t.id]) continue;
        for (const p of t.pl) {
          if (p.nj == null) p.nj = 0;
          if (p.j >= 0 && !ms.some((m) => m.used[0].indexOf(p) >= 0 || m.used[1].indexOf(p) >= 0)) {
            p.nj++;
            if (p.nj % 4 === 0) {
              p.mo = Math.max(-3, (p.mo || 0) - 1);
              if (p.mo <= -3 && moves[t.id] !== void 0 && p.f >= str(t) - 2) news(t.id, `\u{1F620} ${p.n} est\xE1 insatisfeito por n\xE3o jogar e quer sair.`);
            }
          }
        }
      }
    }
    for (const t of W.teams) for (const p of t.pl) {
      if (p.inj > 0) p.inj--;
      if (p.sus > 0) p.sus--;
    }
    if (sd.cup !== void 0) {
      const st = W.cup.stage;
      W.cup.hist.push(ms.map((m) => ({ h: m.h, a: m.a, sc: m.sc.slice(), pen: m.pen })));
      W.cup.alive = ms.map(winner);
      const fin = st === 5, part = fin ? 0 : PRZ.CUP[st];
      for (const m of ms) {
        const w = winner(m), l = w === m.h ? m.a : m.h;
        if (fin) {
          team(w).cash += PRZ.CUPF[0];
          team(l).cash += PRZ.CUPF[1];
          if (moves[l] !== void 0) news(l, `Copa: vice-campe\xE3o! (+${fmt(PRZ.CUPF[1])})`);
        } else {
          team(w).cash += part;
          team(l).cash += part;
          if (moves[w] !== void 0) news(w, `Copa: classificado! Cota da ${CUPN[st]}: +${fmt(part)}`);
          if (moves[l] !== void 0) news(l, `Copa: eliminado na ${CUPN[st]} (cota de ${fmt(part)}).`);
        }
      }
      if (W.cup.alive.length === 1) {
        W.cup.champ = W.cup.alive[0];
        if (moves[W.cup.champ] !== void 0) news(W.cup.champ, `\u{1F3C6} CAMPE\xC3O DA COPA! (+${fmt(PRZ.CUPF[0])})`);
        news(-1, `\u{1F3C6} ${team(W.cup.champ).n} \xE9 campe\xE3o da Copa ${W.season}!`);
        W.honors.push({ season: W.season, comp: "Copa", team: W.cup.champ });
      }
      W.cup.stage++;
    } else if (sd.lib !== void 0) {
      contRound("lib", ms, moves);
    } else if (sd.sul !== void 0) {
      contRound("sul", ms, moves);
    } else if (sd.sup !== void 0) {
      supEnd(ms[0]);
    } else {
      for (const m of ms) {
        const dv = +m.comp[2], H_ = W.tab[m.h], A_ = W.tab[m.a], x = m.sc[0], y = m.sc[1];
        H_.J++;
        A_.J++;
        H_.GP += x;
        H_.GC += y;
        A_.GP += y;
        A_.GC += x;
        if (x > y) {
          H_.V++;
          A_.D++;
          H_.P += 3;
          H_.form += "V";
          A_.form += "D";
        } else if (x < y) {
          A_.V++;
          H_.D++;
          A_.P += 3;
          A_.form += "V";
          H_.form += "D";
        } else {
          H_.E++;
          A_.E++;
          H_.P++;
          A_.P++;
          H_.form += "E";
          A_.form += "E";
        }
        H_.form = H_.form.slice(-5);
        A_.form = A_.form.slice(-5);
        const r = dv === 2 ? sd.c : sd.ab;
        (W.results[dv][r] = W.results[dv][r] || []).push({ h: m.h, a: m.a, sc: m.sc.slice() });
        const ht = team(m.h), pos = standing(ht.div).findIndex((t) => t.id === ht.id);
        let pf = 1.6 - 0.6 * ht.price / REFP[ht.div];
        if (pf < 0.05) pf = 0.05;
        if (pf > 1.3) pf = 1.3;
        const fw = (W.tab[ht.id].form.match(/V/g) || []).length - (W.tab[ht.id].form.match(/D/g) || []).length, big = str(team(m.a)) > str(ht) + 2 || team(m.a).fan >= 8;
        let dem = 0.3 + ht.fan * 0.06 + (10 - pos) / 60 + fw * 0.03 + (big ? 0.12 : 0);
        if (dem > 1) dem = 1;
        if (dem < 0.1) dem = 0.1;
        const att = Math.round(Math.min(ht.cap, ht.cap * dem * pf * (team(m.a).fan > 7 ? 1.1 : 1)));
        const gate = att * ht.price / 1e6;
        ht.cash += gate;
        ht.lastGate = { att, gate, price: ht.price, md: W.md };
      }
      const played = {};
      for (const m of ms) {
        played[m.h] = 1;
        played[m.a] = 1;
      }
      for (const t of W.teams) {
        if (!played[t.id]) continue;
        let w = 0;
        for (const p of t.pl) w += wage(p);
        const sp = t.spon || 0;
        t.cash += TV[t.div] + sp - w / 1e3;
        t.lastFin = { w: w / 1e3, tv: TV[t.div], sp };
      }
      if (sd.c === 23) for (const t of W.teams) for (const p of t.pl) {
        if (p.a <= 22 && R() < 0.5) p.f++;
        if (p.a >= 33 && R() < 0.3) p.f--;
      }
    }
    const hum = W._humans;
    for (const t of W.teams) {
      if (hum[t.id] || t.cash >= -5 || t.pl.length <= 18) continue;
      const p = t.pl.slice().sort((a, b) => value(b) - value(a))[0], v = value(p);
      const bs = W.teams.filter((x) => x.id !== t.id && !hum[x.id] && x.cash > v * 1.2 && x.pl.length < 30);
      if (bs.length) {
        const b = pick(bs);
        movePl(p, t, b, v);
        news(-1, `\u{1F4B8} ${b.n} contrata ${p.n} (${t.s}) por ${fmt(v)}`);
      }
    }
    if (R() < 0.35) {
      const cands = W.teams.filter((x) => !hum[x.id] && x.cash > 8 && x.pl.length < 28);
      if (cands.length) {
        const t = pick(cands);
        const pool = W.teams.filter((x) => x.id !== t.id && !hum[x.id] && x.pl.length > 20);
        if (pool.length) {
          const from = pick(pool), p = pick(from.pl), v = value(p);
          if (p.f > str(t) - 2 && t.cash > v * 1.3) {
            movePl(p, from, t, v * 1.1);
            news(-1, `\u{1F4B8} ${t.n} contrata ${p.n} (${from.s}) por ${fmt(v * 1.1)}`);
          }
        }
      }
    }
    for (const t of W.teams) if (t.debt > 0) {
      const j = Math.round(t.debt * RATE * 1e3) / 1e3;
      t.cash -= j;
      t.lastInt = j;
    }
    jobsAfter(ms, sd);
    W.rec = W.rec || {};
    for (const m of ms) {
      const d = Math.abs(m.sc[0] - m.sc[1]), g = m.sc[0] + m.sc[1];
      if (!W.rec.win || d > W.rec.win.d || d === W.rec.win.d && g > W.rec.win.g) W.rec.win = { d, g, txt: `${team(m.h).n} ${m.sc[0]}\xD7${m.sc[1]} ${team(m.a).n}`, season: W.season };
      if (!W.rec.goals || g > W.rec.goals.g) W.rec.goals = { g, txt: `${team(m.h).n} ${m.sc[0]}\xD7${m.sc[1]} ${team(m.a).n}`, season: W.season };
    }
    W.md++;
    const last = { md: W.md - 1, cup: sd.cup, lib: sd.lib, sul: sd.sul, sup: sd.sup, c: sd.c, ab: sd.ab, ms: ms.map((m) => ({ h: m.h, a: m.a, comp: m.comp, sc: m.sc, pen: m.pen, ev: m.ev })) };
    W.last = last;
    if (W.md - W.s0 >= W.sched.length) endSeason(moves);
    return { phase: "B", last };
  }
  function topScorers(dv) {
    const r = [];
    for (const t of W.teams) if (t.div === dv) {
      for (const p of t.pl) if (p.g > 0) r.push({ p, t });
    }
    return r.sort((a, b) => b.p.g - a.p.g || a.p.id - b.p.id).slice(0, 15);
  }
  function endSeason(moves) {
    var _a;
    R = seeded(H(W.seed, "end", W.season));
    const st = [0, 1, 2].map(standing);
    const sum = { season: W.season, champ: [st[0][0].id, st[1][0].id, st[2][0].id], cup: W.cup.champ, up: [], down: [], final: st.map((s) => s.map((x) => x.id)), scorers: [0, 1, 2].map((d) => {
      const x = topScorers(d)[0];
      return x ? { n: x.p.n, t: x.t.id, g: x.p.g } : null;
    }) };
    for (let d = 0; d < 3; d++) W.honors.push({ season: W.season, comp: DIVN[d], team: st[d][0].id });
    st[0].forEach((x, i) => {
      const v = PRZ.A[i] || PRZ.A[PRZ.A.length - 1];
      team(x.id).cash += v;
      if (moves[x.id] !== void 0) news(x.id, `\u{1F4B0} Premia\xE7\xE3o da S\xE9rie A pelo ${i + 1}\xBA lugar: ${fmt(v)}.`);
    });
    st[2].forEach((x, i) => {
      const v = i < 4 ? PRZ.C8 + PRZ.C4 : i < 8 ? PRZ.C8 : 0;
      if (v) {
        team(x.id).cash += v;
        if (moves[x.id] !== void 0) news(x.id, `\u{1F4B0} Premia\xE7\xE3o da S\xE9rie C (${i < 4 ? "G4" : "G8"}): ${fmt(v)}.`);
      }
    });
    for (const k of ["lib", "sul"]) if (W[k]) {
      if (W[k].champ == null) contSim(k);
      sum[k] = { rounds: W[k].hist.map((r, i) => ({ rn: LIBN[i], games: r.map((g) => ({ a: team(g.h).n, b: team(g.a).n, g: g.sc, pen: g.pen ? team(g.pen[0] > g.pen[1] ? g.h : g.a).n : null })) })), champ: team(W[k].champ).n, champId: W[k].champ, live: W[k].live };
    }
    if (W.sup && W.sup.res) sum.sup = { h: team(W.sup.h).n, a: team(W.sup.a).n, sc: W.sup.res.sc, pen: W.sup.res.pen, w: team(W.sup.res.w).n };
    W.sulq = st[0].slice(4, 10).map((x) => x.id);
    {
      const lc = st[0][0].id;
      let cc = W.cup.champ;
      if (cc === lc) cc = st[0][1].id;
      W.supq = [lc, cc];
    }
    selTournament(sum, st);
    W.libq = st[0].slice(0, 4).map((x) => x.id);
    {
      const all = [];
      for (const t of W.teams) if (t.div < 3) for (const p of t.pl) all.push([p, t]);
      const el = all.filter(([p]) => p.j >= 12), sc = ([p, t]) => p.f + p.g * 0.5 + (3 - t.div) * 1.5 + (standing(t.div).findIndex((x) => x.id === t.id) < 4 ? 2 : 0);
      const best = (arr, f) => arr.slice().sort((x, y) => f(y) - f(x) || x[0].id - y[0].id)[0], o = (x) => x ? { n: x[0].n, t: x[1].id, p: x[0].p, f: x[0].f, g: x[0].g, a: x[0].a } : null;
      const sel = [];
      for (const [pp, k] of [["G", 1], ["D", 4], ["M", 4], ["A", 2]]) sel.push(...el.filter(([p]) => p.p === pp).sort((x, y) => sc(y) - sc(x) || x[0].id - y[0].id).slice(0, k).map(o));
      sum.awards = { craque: o(best(el, sc)), art: o(best(all, (x) => x[0].g * 100 + x[0].f)), rev: o(best(el.filter(([p]) => p.a <= 21), sc)), gk: o(best(el.filter(([p]) => p.p === "G"), sc)), sel };
      W.rec = W.rec || {};
      const a1 = sum.awards.art;
      if (a1 && (!W.rec.art || a1.g > W.rec.art.g)) W.rec.art = { n: a1.n, g: a1.g, t: a1.t, season: W.season };
    }
    for (const u in W.goal || {}) {
      const g = W.goal[u];
      if (W.job[u] !== g.t) continue;
      const t = team(g.t);
      const pos = st[t.div].findIndex((x) => x.id === g.t);
      const met = pos >= 0 && pos < g.pos;
      W.conf[u] = Math.max(0, Math.min(100, ((_a = W.conf[u]) != null ? _a : 60) + (met ? 20 : -25)));
      if (met) {
        const b = [8, 4, 2][t.div] || 2;
        t.cash += b;
        jnews(u, `\u{1F3AF} Meta cumprida: ${g.txt}! A diretoria pagou um b\xF4nus de ${fmt(b)}.`);
      } else jnews(u, `\u{1F3AF} Meta n\xE3o cumprida (${g.txt}). A diretoria est\xE1 decepcionada.`);
      (W.metas = W.metas || {})[u] = (W.metas[u] || []).concat({ season: W.season, t: g.t, txt: g.txt, met });
    }
    const aDown = st[0].slice(-4).map((x) => x.id), bUp = st[1].slice(0, 4).map((x) => x.id), bDown = st[1].slice(-4).map((x) => x.id), cUp = st[2].slice(0, 4).map((x) => x.id);
    for (const id of aDown) team(id).div = 1;
    for (const id of bUp) team(id).div = 0;
    for (const id of bDown) team(id).div = 2;
    for (const id of cUp) team(id).div = 1;
    sum.up = bUp.concat(cUp);
    sum.down = aDown.concat(bDown);
    for (const u in W.job || {}) {
      const t = W.job[u];
      if (t == null) continue;
      if (sum.up.indexOf(t) >= 0) W.conf[u] = Math.min(100, (W.conf[u] || 60) + 25);
      else if (sum.down.indexOf(t) >= 0) {
        W.conf[u] = Math.max(0, (W.conf[u] || 60) - 30);
      } else if (sum.final[0][0] === t || sum.champ.indexOf(t) >= 0) W.conf[u] = 100;
    }
    for (const id in moves) {
      const tid = +id, t = team(tid), dv = sum.final.findIndex((l) => l.indexOf(tid) >= 0), pos = sum.final[dv].indexOf(tid) + 1;
      news(tid, `Fim de ${W.season}: ${pos}\xBA lugar na ${DIVN[dv]}.${bUp.concat(cUp).indexOf(tid) >= 0 ? " \u2B06 ACESSO!" : ""}${aDown.concat(bDown).indexOf(tid) >= 0 ? " \u2B07 Rebaixado." : ""}`);
    }
    for (const tm of W.teams) for (const p of tm.pl.slice()) if (p.ln) {
      const back = team(p.ln.from);
      tm.pl.splice(tm.pl.indexOf(p), 1);
      back.pl.push(p);
      p.ln = null;
      if (moves[back.id] !== void 0) news(back.id, `\u{1F504} ${p.n} voltou de empr\xE9stimo.`);
    }
    const aiT = W.teams.filter((t) => moves[t.id] === void 0);
    for (const tm of W.teams) {
      if (moves[tm.id] === void 0) {
        for (const p of tm.pl) if (p.ct <= W.season) p.ct = W.season + 1 + ri(0, 2);
        continue;
      }
      for (const p of tm.pl.slice()) if (p.ct <= W.season && tm.pl.length > 16) {
        const b = pick(aiT);
        tm.pl.splice(tm.pl.indexOf(p), 1);
        b.pl.push(p);
        p.ct = W.season + 2;
        news(tm.id, `\u{1F4DD} Contrato de ${p.n} acabou: ele foi para o ${b.n} de gra\xE7a.`);
      } else if (p.ct <= W.season) p.ct = W.season + 1;
      for (let i = 0; i < 2; i++) {
        const ps = pick(["D", "M", "A", "M"]), y = mkP(ps, genName(), Math.round(str(tm)) - 9 + ri(0, 8), 17);
        y.yo = 1;
        y.ct = W.season + 3;
        tm.pl.push(y);
        news(tm.id, `\u{1F331} Revela\xE7\xE3o da base: ${y.n} (${ps}, for\xE7a ${y.f}, 17 anos).`);
      }
    }
    for (const tm of W.teams) {
      const ret = [];
      for (const p of tm.pl) {
        p.a++;
        const d = p.a <= 21 ? ri(0, 4) : p.a <= 24 ? ri(-1, 3) : p.a <= 29 ? ri(-1, 1) : p.a <= 32 ? ri(-2, 1) : ri(-4, 0);
        p.f = Math.max(5, Math.min(50, p.f + d));
        p.inj = 0;
        p.sus = 0;
        if (p.last) ret.push(p);
      }
      for (const p of ret) {
        tm.pl.splice(tm.pl.indexOf(p), 1);
        if (moves[tm.id] !== void 0) news(tm.id, `\u{1F44B} ${p.n} se aposentou.`);
      }
      const need = { G: 3, D: 7, M: 7, A: 4 };
      for (const ps of "GDMA") {
        let c = tm.pl.filter((x) => x.p === ps).length;
        while (c < need[ps] || tm.pl.length < 20 && ps === "M" && c < 10) {
          tm.pl.push(mkP(ps, genName(), Math.round(str(tm)) - 8 + ri(-3, 4), ri(17, 19)));
          c++;
        }
      }
    }
    W.summary = sum;
    W.season++;
    news(-1, `\u{1F3C1} Temporada ${sum.season} encerrada. Campe\xF5es: ${team(sum.champ[0]).n} (A), ${team(sum.champ[1]).n} (B), ${team(sum.champ[2]).n} (C).`);
    startSeason();
  }
  function active(players) {
    const d = W.md;
    return players.filter((p) => p.join <= d && (p.left == null || p.left > d)).sort((a, b) => a.join - b.join || (a.uid < b.uid ? -1 : 1));
  }
  function owners(players) {
    const act = active(players), byTeam = {};
    W.job = W.job || {};
    for (const p of act) if (p.uid in W.job) {
      const t = W.job[p.uid];
      if (t != null && !byTeam[t]) byTeam[t] = p;
    }
    for (const p of act) if (!(p.uid in W.job) && p.team != null && !byTeam[p.team]) byTeam[p.team] = p;
    return byTeam;
  }
  function jobless(players) {
    const o = owners(players), has = {};
    for (const t in o) has[o[t].uid] = 1;
    return active(players).filter((p) => !has[p.uid]);
  }
  function canStep(players) {
    const o = owners(players), k = Object.keys(o);
    if (!k.length && !jobless(players).length) return false;
    if (W.pend) {
      const need = halfNeeded();
      return Object.keys(need).every((t) => !o[t] || o[t].moves && o[t].moves[W.md + "h"]);
    }
    return k.every((t) => o[t].moves && o[t].moves[W.md]) && jobless(players).every((p) => p.moves && p.moves[W.md]);
  }
  function stepFrom(players) {
    if (W.pend) {
      const o2 = owners(players), mv2 = {};
      for (const t in o2) if (o2[t].moves && o2[t].moves[W.md + "h"]) mv2[t] = o2[t].moves[W.md + "h"];
      return stepB(mv2);
    }
    const md = W.md, o = owners(players), act = active(players);
    W.conf = W.conf || {};
    W.offers = W.offers || {};
    W.car = W.car || {};
    const carIn = (u, t) => {
      (W.car[u] = W.car[u] || []).push({ t, s: W.season, J: 0, V: 0, E: 0, D: 0 });
      setGoal(u, t);
    }, carOut = (u, why) => {
      const c = W.car[u];
      if (c && c.length && c[c.length - 1].out == null) c[c.length - 1].out = why + " " + W.season;
    };
    for (const t in o) {
      const p = o[t];
      if (!(p.uid in W.job)) {
        W.job[p.uid] = +t;
        W.conf[p.uid] = 60;
        carIn(p.uid, +t);
      }
    }
    for (const p of act) if (!(p.uid in W.job)) W.job[p.uid] = null;
    for (const p of act) {
      const mv2 = p.moves && p.moves[md];
      if (!mv2) continue;
      if (mv2.selAcc && W.selOff && W.selOff.uid === p.uid && (!W.sel || W.sel.uid !== p.uid)) {
        W.sel = { uid: p.uid, since: W.season, squad: [] };
        W.selOff = null;
        jnews(p.uid, `\u{1F1E7}\u{1F1F7} ${p.coach} \xE9 o novo t\xE9cnico da Sele\xE7\xE3o Brasileira!`);
        news(-1, `\u{1F1E7}\u{1F1F7} ${p.coach} assume a Sele\xE7\xE3o Brasileira.`);
      }
      if (mv2.selLeave && W.sel && W.sel.uid === p.uid) {
        W.sel = null;
        jnews(p.uid, `\u{1F1E7}\u{1F1F7} ${p.coach} deixou a Sele\xE7\xE3o.`);
      }
      if (mv2.conv && W.sel && W.sel.uid === p.uid) {
        const ok_ = /* @__PURE__ */ new Set();
        for (const t of W.teams) if (t.div < 3) for (const q of t.pl) ok_.add(q.id);
        W.sel.squad = Object.values(mv2.conv).map(Number).filter((id) => ok_.has(id)).slice(0, 23);
      }
    }
    const hum = {};
    for (const p of act) if (W.job[p.uid] != null) hum[W.job[p.uid]] = p.uid;
    const moved = {};
    for (const p of act) {
      const mv2 = p.moves && p.moves[md];
      if (!mv2 || mv2.job == null) continue;
      const nt = +mv2.job;
      const off = (W.offers[p.uid] || []).find((x) => x.t === nt && x.until >= md);
      if (!off || hum[nt] !== void 0 || !team(nt)) continue;
      const old = W.job[p.uid];
      if (old != null) {
        delete hum[old];
        news(old, `\u{1F44B} ${p.coach} deixou o comando do ${team(old).n}.`);
      }
      carOut(p.uid, "saiu");
      carIn(p.uid, nt);
      W.job[p.uid] = nt;
      hum[nt] = p.uid;
      W.conf[p.uid] = 60;
      (W.since = W.since || {})[p.uid] = md;
      W.offers[p.uid] = [];
      moved[p.uid] = 1;
      jnews(p.uid, `\u{1F91D} ${p.coach} \xE9 o novo t\xE9cnico do ${team(nt).n} (${DIVN[team(nt).div]})!`);
      news(-1, `\u{1F91D} ${p.coach} assume o ${team(nt).n}.`);
    }
    const mv = {};
    W.uidT = {};
    W.coachN = {};
    for (const t in hum) {
      const uid = hum[t], p = act.find((x) => x.uid === uid);
      W.uidT[t] = uid;
      W.coachN[uid] = p.coach;
      const m = p.moves && p.moves[md];
      mv[t] = moved[uid] || !m || m.job != null && !m.xi ? { f: "4-4-2" } : m;
    }
    W._trades = tradesFor(players);
    return stepA(mv);
  }
  function tradesFor(players) {
    const md = W.md, act = active(players), out = [];
    const own = {}, ow = owners(players);
    for (const t in ow) own[ow[t].uid] = +t;
    for (const p of act) {
      const tm = p.moves && p.moves["t" + md];
      if (!tm || !tm.props) continue;
      for (const pr of Object.values(tm.props)) {
        if (!pr || !pr.id) continue;
        const q = act.find((x) => x.uid === pr.to);
        if (!q || own[p.uid] == null || own[q.uid] == null) continue;
        const am = q.moves && q.moves["a" + md];
        if (am && am.acc && Object.values(am.acc).map(String).indexOf(String(pr.id)) >= 0) out.push({ id: String(pr.id), from: own[p.uid], to: own[q.uid], give: Object.values(pr.give || {}).slice(0, 5), get: Object.values(pr.get || {}).slice(0, 5), cash: Math.max(-50, Math.min(50, +pr.cash || 0)), pn: p.coach, qn: q.coach });
      }
    }
    return out.sort((a, b) => a.id < b.id ? -1 : 1);
  }
  function applyTrades(list, only) {
    const done = [];
    for (const tr of list) {
      if (only != null && tr.from !== only && tr.to !== only) continue;
      const A = team(tr.from), B = team(tr.to);
      if (!A || !B || A === B) continue;
      const g = tr.give.map((id) => A.pl.find((p) => p.id === id)), k = tr.get.map((id) => B.pl.find((p) => p.id === id));
      if (g.some((x) => !x) || k.some((x) => !x)) continue;
      const na = A.pl.length - g.length + k.length, nb = B.pl.length - k.length + g.length;
      if (na < 16 || nb < 16 || na > 30 || nb > 30 || A.cash - tr.cash < -5 || B.cash + tr.cash < -5) continue;
      for (const p of g) {
        A.pl.splice(A.pl.indexOf(p), 1);
        B.pl.push(p);
      }
      for (const p of k) {
        B.pl.splice(B.pl.indexOf(p), 1);
        A.pl.push(p);
      }
      A.cash -= tr.cash;
      B.cash += tr.cash;
      const txt = `\u{1F91D} Neg\xF3cio fechado entre ${A.n} e ${B.n}: ${g.map((p) => p.n).join(", ") || "\u2014"} \u21C4 ${k.map((p) => p.n).join(", ") || "\u2014"}${tr.cash ? ` + ${fmt(Math.abs(tr.cash))} (${tr.cash > 0 ? A.s : B.s} pagou)` : ""}`;
      news(A.id, txt);
      news(B.id, txt);
      done.push(tr.id);
    }
    return done;
  }
  function jnews(uid, s) {
    W.news.unshift({ t: -2, u: uid, s, md: W.md });
    if (W.news.length > 80) W.news.length = 80;
  }
  function jobsAfter(ms, sd) {
    var _a;
    if (!W.uidT) return;
    const r0 = R;
    R = seeded(H(W.seed, "jobs", W.md));
    const hum = {};
    for (const u in W.job) if (W.job[u] != null) hum[W.job[u]] = u;
    const expRank = (t) => W.teams.filter((x) => x.div === t.div).sort((a, b) => str(b) - str(a) || a.id - b.id).indexOf(t);
    for (const u in W.job) {
      const tid = W.job[u];
      W.offers[u] = (W.offers[u] || []).filter((x) => x.until >= W.md + 1 && hum[x.t] === void 0);
      const nm = W.coachN && W.coachN[u] || "T\xE9cnico";
      if (tid == null) {
        if (W.offers[u].length < 3) {
          const pool = W.teams.filter((t2) => hum[t2.id] === void 0 && t2.div === 2 && !W.offers[u].some((x) => x.t === t2.id)).sort((a, b) => str(a) - str(b) || a.id - b.id).slice(0, 14);
          const n2 = Math.min(3 - W.offers[u].length, R() < 0.5 ? 2 : 1);
          for (let i = 0; i < n2 && pool.length; i++) {
            const t2 = pool.splice(Math.floor(R() * pool.length), 1)[0];
            W.offers[u].push({ t: t2.id, until: W.md + 3 });
            jnews(u, `\u{1F4E8} O ${t2.n} quer contratar voc\xEA.`);
          }
        }
        continue;
      }
      const t = team(tid);
      let c = (_a = W.conf[u]) != null ? _a : 60;
      const m = ms.find((x) => x.h === tid || x.a === tid);
      const cr = W.car && W.car[u] && W.car[u][W.car[u].length - 1];
      if (m && cr) {
        cr.J++;
        const s = m.h === tid ? 0 : 1, d = m.sc[s] - m.sc[1 - s];
        if (d > 0) cr.V++;
        else if (d < 0) cr.D++;
        else cr.E++;
      }
      if (m) {
        const s = m.h === tid ? 0 : 1, gf = m.sc[s], ga = m.sc[1 - s];
        if (m.comp === "cup") {
          if (winner(m) !== tid) c -= 3;
          else c += 3;
        } else c += gf > ga ? 5 : gf === ga ? 1 : -4;
      }
      const st = standing(t.div), pos = st.findIndex((x) => x.id === tid), J = W.tab[tid].J, n = st.length, er = expRank(t);
      if (J >= 5) {
        if (pos >= n - 4) c -= 2;
        else if (pos < 4) c += 2;
        c += Math.max(-2, Math.min(2, Math.round((er - pos) / 5)));
      }
      if (t.cash < 0) c -= 2;
      if (t.cash < -loanLimit(t) * 0.4) {
        c -= 3;
        if (m) jnews(u, `\u{1F4B8} A diretoria est\xE1 preocupada com as finan\xE7as do ${t.n} (caixa ${fmt(t.cash)}).`);
      }
      c = Math.max(0, Math.min(100, c));
      W.conf[u] = c;
      W.since = W.since || {};
      if (W.since[u] == null) W.since[u] = W.md;
      if (c <= 10 && J >= 6 && W.md - W.since[u] >= 6 && pos >= n - 6) {
        if (cr) cr.out = "demitido " + W.season;
        if (W.goal) delete W.goal[u];
        W.job[u] = null;
        W.conf[u] = 50;
        W.offers[u] = [];
        delete hum[tid];
        jnews(u, `\u{1F525} ${nm} foi DEMITIDO do ${t.n}. A diretoria perdeu a confian\xE7a.`);
        news(-1, `\u{1F525} ${t.n} demite o t\xE9cnico ${nm}.`);
        continue;
      }
      if (c <= 25 && m) jnews(u, `\u26A0\uFE0F A diretoria do ${t.n} est\xE1 insatisfeita (confian\xE7a ${c}%).`);
      if (J >= 8 && W.md - W.since[u] >= 12 && c >= 72 && (pos < 4 || er - pos >= 4) && W.offers[u].length < 2 && R() < 0.15) {
        const my = str(t), up = t.div > 0 ? W.teams.filter((x) => x.div === t.div - 1).sort((a, b) => str(a) - str(b) || a.id - b.id).slice(0, 10) : [];
        const best = W.teams.filter((x) => hum[x.id] === void 0 && !W.offers[u].some((o) => o.t === x.id) && (x.div === t.div && str(x) > my + 1.5 || pos < 4 && up.indexOf(x) >= 0));
        if (best.length) {
          const x = best[Math.floor(R() * best.length)];
          W.offers[u].push({ t: x.id, until: W.md + 3 });
          jnews(u, `\u{1F4E8} Convite! O ${x.n} (${DIVN[x.div]}) quer ${nm} como t\xE9cnico. Vale at\xE9 a data ${W.md + 3 - W.s0 + 1}.`);
        }
      }
    }
    R = r0;
  }
  function rebuild(seed, players, limit) {
    initWorld(seed);
    let n = 0;
    while (canStep(players) && (limit == null || n < limit)) {
      stepFrom(players);
      n++;
    }
    return W;
  }
  G.T98E = { NAT, selPool, selXI, loanLimit, medCost, RATE, CONTN, PRZ, tradesFor, applyTrades, LIBN, setGoal, renewCost, jobless, active, fillXI, mkSnap, initWorld, rebuild, canStep, stepFrom, owners, stepA, stepB, halfNeeded, applyMoves, bench: (m, s) => bench(m, s), get W() {
    return W;
  }, set W(v) {
    W = v;
  }, FORMS, CUPN, DIVN, REFP, TV, autoXI, humanXI, value, wage, ok, str, standing, topScorers, marketList, buyPrice, sellOffer, pById, fmt, cur, setHumans: (h) => {
    W._humans = h;
  } };
})(typeof window !== "undefined" ? window : globalThis);
