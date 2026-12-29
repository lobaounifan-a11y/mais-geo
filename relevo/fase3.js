/* Fase 3, Cerrado. Textos e perguntas podem ser editados à vontade. */
{
const INFO={nome:'Cerrado',curto:'Do Pouso Alto ao Araguaia',le:'Desça do ponto mais alto de Goiás até o Rio Araguaia, entre cachoeiras, veredas e voçorocas.',placa:'ARAGUAIA',chegou:'ao Araguaia',res:'Foram 500 km de relevo e mais de 1.400 m de descida.',km:499,ym:1676,tom:-2,aula:'cerrado',marcos:[[0,'Pouso Alto','start'],[191,'Uruaçu','middle'],[499,'Ilha do Bananal','end']],
 rota:[[-47.51,-14.02],[-48.46,-14.47],[-49.14,-14.52],[-49.97,-14.4],[-50.2,-13.4],[-50.75,-13]],lx:-49.2,ly:-11.9};
const UNIDADES=[
 {km:0,cor:'#b5462b',tipo:'Planalto',nome:'Planaltos e Serras de Goiás-Minas',txt:'Aqui fica a Chapada dos Veadeiros, com rochas de mais de 1 bilhão de anos e muitas cachoeiras.'},
 {km:38,cor:'#d9a514',tipo:'Depressão',nome:'Depressão do Tocantins',txt:'Área rebaixada pela erosão, com serras isoladas, como as de Niquelândia.'},
 {km:225,cor:'#c98a1c',tipo:'Depressão',nome:'Depressão do Araguaia',txt:'Terreno cada vez mais baixo, que se inclina para o oeste até a planície.'},
 {km:440,cor:'#3f9b4b',tipo:'Planície',nome:'Planície do Rio Araguaia',txt:'Área muito plana, que alaga na cheia. O rio deposita areia e forma praias, lagos e a Ilha do Bananal.'}];
const MINERAIS={
 quartzo:{nome:'Quartzo',onde:'Chapada dos Veadeiros'},agua:{nome:'Água',onde:'Nascentes e veredas do Cerrado'},niquel:{nome:'Níquel',onde:'Niquelândia, em Goiás'},ouro:{nome:'Ouro',onde:'Crixás, em Goiás'},areia:{nome:'Areia',onde:'Praias do Araguaia'}};
const POSTAIS=[
 {id:'pouso',nome:'Pouso Alto',txt:'Com 1.676 m, segundo o governo de Goiás, é o ponto mais alto do estado.',dica:'Bem no alto, logo no começo. Só o pulo duplo do Lobinho alcança.'},
 {id:'kalunga',nome:'Povo Kalunga',txt:'Comunidades quilombolas que vivem há séculos nos vãos e serras do norte de Goiás.',dica:'Nas plataformas depois da descida da chapada.'},
 {id:'lua',nome:'Vale da Lua',txt:'O Rio São Miguel girou areia e pedras e esculpiu buracos redondos na rocha, as marmitas.',dica:'Dentro de uma rocha. Só o Velho Rocha quebra.'},
 {id:'mesa',nome:'Lago de Serra da Mesa',txt:'Reservatório no Rio Tocantins, perto de Uruaçu. É o maior do Brasil em volume de água.',dica:'Nas plataformas da Depressão do Araguaia.'},
 {id:'bananal',nome:'Ilha do Bananal',txt:'Fica no Tocantins, entre o Araguaia e o Javaés. É considerada a maior ilha fluvial do mundo.',dica:'Em cima das canoas, no Araguaia.'}];
const DESVIOS=[
 {f:['Por que há tantas cachoeiras na Chapada dos Veadeiros?','A rocha dura forma degraus','O rio é muito plano','A rocha resistente fica de pé, a frágil se desgasta e a água despenca no desnível.'],
  v:['Que rocha resistente sustenta boa parte da Chapada dos Veadeiros?','Quartzito','Basalto','O quartzito é muito duro. O basalto é típico da Bacia do Paraná.']},
 {f:['A enxurrada abriu um buraco que chegou à água do subsolo. O que é isso?','Voçoroca','Vereda','Vereda é uma nascente com buritis. Voçoroca é uma ferida da erosão.'],
  v:['Que prática reduz a erosão em terreno inclinado?','Plantar em curva de nível','Arar morro abaixo','A curva de nível freia a enxurrada. Arar no sentido da descida abre caminho para a água.']},
 {f:['Uma fileira de buritis no campo avisa que ali tem o quê?','Água','Deserto','O buriti cresce na vereda, onde a água do subsolo aparece na superfície.'],
  v:['Como os rios do Cerrado continuam correndo na seca?','A água infiltrada abastece as nascentes','A neve das serras derrete','Na estação chuvosa o solo guarda água, que o aquífero solta aos poucos.']}];
const PARADAS=[
 {f:[['Qual é o ponto mais alto de Goiás?','Pouso Alto','Pico da Neblina','Pico da Bandeira','O Pouso Alto fica na Chapada dos Veadeiros, em Alto Paraíso de Goiás.'],
     ['Que bioma cobre a maior parte de Goiás?','Cerrado','Mata Atlântica','Pampa','O Cerrado tem árvores tortas, casca grossa e raízes profundas.']],
  v:[['O que são as marmitas do Vale da Lua?','Buracos escavados pelo rio com areia e pedras','Crateras de vulcão','Marcas de geleiras atuais','A água gira os grãos dentro das cavidades e vai lixando a rocha.'],
     ['Por que os solos no alto da chapada costumam ser rasos e pobres?','O quartzito se decompõe pouco','Recebem muito sedimento do mar','São feitos de lava recente','A rocha resistente libera poucos nutrientes e forma pouco solo.']]},
 {f:[['Quem são os Kalunga?','Comunidades quilombolas de Goiás','Imigrantes japoneses','Um povo dos Andes','Descendem de africanos escravizados que buscaram liberdade nas serras do norte goiano.'],
     ['Por que chamam o Cerrado de berço das águas?','Muitos rios importantes nascem nele','Chove todos os dias','Fica no litoral','O terreno alto e o solo que infiltra alimentam nascentes de várias bacias.']],
  v:[['Que linha separa as águas que vão para bacias diferentes?','Divisor de águas','Trópico de Capricórnio','Curva de nível','No Planalto Central ele separa as bacias do Tocantins-Araguaia, do São Francisco e do Paraná.'],
     ['Que rio do Planalto Central é um dos formadores do Rio Paraná?','Paranaíba','Tocantins','Araguaia','O Paranaíba se junta ao Rio Grande e forma o Paraná.']]},
 {f:[['Niquelândia tem esse nome por causa de qual minério?','Níquel','Ouro','Ferro','A região tem grandes jazidas de níquel, usado em aço inoxidável e baterias.'],
     ['Por que as raízes de muitas árvores do Cerrado são profundas?','Para buscar água na seca','Para fugir da chuva','Para segurar neve','No tempo seco, a água fica guardada bem abaixo da superfície.']],
  v:[['O que são as serras no meio da Depressão do Tocantins?','Restos de rocha mais resistente','Dunas antigas','Dobramentos modernos','A erosão rebaixou o entorno e as rochas resistentes ficaram.'],
     ['A que bacia pertence o lago de Serra da Mesa?','Tocantins-Araguaia','Paraná','São Francisco','A barragem fica no Rio Tocantins, no norte de Goiás.']]},
 {f:[['O que ajuda a evitar a erosão?','Manter o solo coberto','Queimar a palha','Retirar as árvores','A cobertura amortece a chuva, e as raízes seguram a terra.'],
     ['O que acontece se a vereda seca?','O rio perde água','O mar sobe','Nada muda','A vereda é uma nascente. Sem ela, o rio enfraquece na seca.']],
  v:[['Como a soja se expandiu num solo ácido?','Com a calagem, que corrige a acidez','Com a água do mar','Com o congelamento do solo','Calcário, pesquisa, máquinas e relevo plano favoreceram os grãos. A vegetação nativa perdeu espaço.'],
     ['Compactar o solo da chapada causa o quê?','Menos infiltração e mais enxurrada','Mais recarga do aquífero','Mais nascentes','Sem infiltrar, a água escorre, leva terra e deixa de abastecer o aquífero.']]},
 {f:[['Quando aparecem as praias do Araguaia?','Na seca, quando o rio baixa','Na cheia','Quando neva','O nível cai e os bancos de areia ficam à mostra.'],
     ['O que cerca a Ilha do Bananal?','Braços de rio','O mar','Montanhas de gelo','O Araguaia passa de um lado e o Javaés do outro.']],
  v:[['De onde vem a areia das praias do Araguaia?','Da erosão das áreas mais altas','Das ondas do mar','De vulcões ativos','O rio transporta a areia e a deposita quando perde velocidade.'],
     ['O que o desmatamento da cabeceira causa na planície?','Mais areia no leito e menos água na seca','Rio mais fundo','Fim das cheias para sempre','Bacia hidrográfica é um sistema: o que ocorre no alto chega embaixo.']]}];
const FASE={fim:16900,mar:1,barco:'canoa',nevoa:{a:9500,b:11200},dvento:'O redemoinho da seca joga você para o alto',
 dicas:[[480,'Cachoeira: caiu na água, perde uma vida'],[1440,'Pedra solta: ela cai logo depois que você pisa'],[4080,'Motosserra: pule em cima para desligar'],[14930,'Você chegou à planície do Araguaia']],
 aguas:[{a:620,b:750,t:'agua'},{a:1500,b:1860,t:'agua'},{a:2110,b:2230,t:'agua'},{a:5130,b:5250,t:'vala'},{a:6460,b:6590,t:'vala'},{a:6920,b:7050,t:'vala'},{a:9980,b:10110,t:'vala'},{a:10480,b:10610,t:'vala'},{a:11560,b:11700,t:'vala'},{a:13170,b:13700,t:'agua'},{a:15180,b:15310,t:'agua'},{a:15640,b:16330,t:'agua'}],
 plats:[{x:1595,t:'cai',w:100},{x:1755,t:'cai',w:100},{x:4000,h:110,w:120},{x:4150,h:205,w:130},{x:4330,h:205,w:130},{x:7300,h:110,w:130},{x:9720,h:110,w:130},{x:13290,t:'barco',m:25},{x:13550,t:'barco',m:35},{x:14020,h:110,w:130},{x:14180,h:205,w:130},{x:14350,h:205,w:120},{x:15760,t:'barco',m:30},{x:15985,t:'barco',m:45},{x:16210,t:'barco',m:30}],
 bichos:[['fogo',1240],['fogo',2010],['serra',4600],['serra',4850],['fogo',5000],['fogo',6750],['serra',7200],['fogo',7760],['fogo',8250],['fumo',8700],['serra',9820],['fogo',11330],['fogo',11880],['serra',11960],['fogo',13900],['serra',14250],['fogo',14760],['fumo',15060],['fumo',15480]],
 rochas:[{x:900},{x:4720},{x:8480,postal:'lua'},{x:12900}],
 troncos:[10220,10830],pedras:[4560,7930],ventos:[2420,7480,13060],fofo:[{a:14960,b:15100},{a:16420,b:16760}],
 paradas:[2500,5380,8100,11420,14620],
 desvios:[{a:5560,b:6320},{a:8860,b:9620},{a:12060,b:12800}],
 postais:{pouso:{x:420,h:312},kalunga:{x:4150,h:325},mesa:{x:14180,h:320},bananal:{x:15985,h:180}},
 lama:{a:9880,b:11120,tipo:'fogo',t:'Queimada!',s:'O vento espalhou o fogo pelo capim seco. Corra!'}};
const CENA=[
 {x:0,ceu:['#3f8fdc','#ffe1b4'],longe:'#a98a94',meio:'#7f9a58',grama:'#9bb045',solo:'#a9939c',veio:'#d9ccd2',tipo:'camada',props:['torta','chuveirinho','cachoeira','capim','chuveirinho','torta','lobo'],vao:230,min:['quartzo','agua'],onda:90},
 {x:3750,ceu:['#3a9ae0','#ffd9a4'],longe:'#c98a62',meio:'#94a04a',grama:'#a9b23e',solo:'#b0502f',veio:'#7f3622',tipo:'solto',props:['ipe','torta','capim','lobo','buriti','capim','torta'],vao:210,min:['agua','quartzo'],onda:60},
 {x:7200,ceu:['#4aa0dc','#ffe0b0'],longe:'#9f8f7a',meio:'#7a9a50',grama:'#8bab44',solo:'#7d8a6e',veio:'#4f6a55',tipo:'cristal',props:['torta','capim','ipe','chuveirinho'],vao:220,min:['niquel'],onda:100},
 {x:9500,ceu:['#d98a4c','#ffd08a'],longe:'#a85f3e',meio:'#8a7038',grama:'#b99a3c',solo:'#a8452a',veio:'#6f2a1c',tipo:'solto',props:['seca','capim','torta','seca','capim'],vao:190,min:['niquel','ouro'],onda:40},
 {x:11400,ceu:['#3fa2e2','#fff0c8'],longe:'#9db86a',meio:'#7cad4c',grama:'#7fb23e',solo:'#b86238',veio:'#8f4526',tipo:'solto',props:['soja','soja','buriti','silo','soja','ipe','buriti'],vao:190,min:['ouro','agua'],onda:18},
 {x:14850,ceu:['#2fa6e4','#ffe9b8'],longe:'#6fae7c',meio:'#4f9c6a',grama:'#d9c878',solo:'#dcb876',veio:'#c0924e',tipo:'solto',props:['buriti','arvore','capim','arvore','capivara','buriti'],vao:220,min:['areia'],onda:10}];
FASES[2]={INFO,UNIDADES,MINERAIS,POSTAIS,DESVIOS,PARADAS,FASE,CENA};
}
