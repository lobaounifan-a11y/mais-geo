/* Fase 4, Sul. Textos e perguntas podem ser editados à vontade. */
{
const INFO={nome:'Sul',curto:'De Uruguaiana a Torres',le:'Cruze o pampa contra o vento minuano, suba a Serra Geral, atravesse o cânion e desça até Torres.',placa:'TORRES',chegou:'a Torres',res:'Foram 757 km de relevo, da fronteira ao mar.',km:757,ym:1050,tom:-4,aula:'sul',marcos:[[0,'Uruguaiana','start'],[316,'Santa Maria','middle'],[757,'Torres','end']],
 rota:[[-57.07,-29.76],[-55.79,-29.78],[-53.8,-29.7],[-52.4,-29.7],[-51.18,-29.17],[-50.14,-29.05],[-49.73,-29.34]],lx:-53.4,ly:-27.9};
const UNIDADES=[
 {km:0,cor:'#b5462b',tipo:'Planalto',nome:'Planaltos e Chapadas da Bacia do Paraná (Campanha)',txt:'Coxilhas baixas, perto de 100 m. É planalto pelo processo: a erosão supera a deposição.'},
 {km:215,cor:'#d9a514',tipo:'Depressão',nome:'Depressão Periférica Sul-Rio-Grandense',txt:'Faixa rebaixada entre planaltos, drenada pelo Rio Jacuí.'},
 {km:555,cor:'#75568f',tipo:'Planalto',nome:'Planaltos e Chapadas da Bacia do Paraná (Serra Geral)',txt:'Derrames de lava da época em que a América do Sul e a África se separavam.'},
 {km:729,cor:'#3f9b4b',tipo:'Planície',nome:'Planície Litorânea',txt:'Areias depositadas pelo mar, com lagoas. Em Torres, a rocha da serra chega à praia.'}];
const MINERAIS={
 agua:{nome:'Água',onde:'Rios Uruguai e Jacuí'},basalto:{nome:'Basalto',onde:'Derrames da Bacia do Paraná'},carvao:{nome:'Carvão mineral',onde:'Depressão Periférica gaúcha'},ametista:{nome:'Ametista',onde:'Cavidades dos derrames da Serra Geral'},pinhao:{nome:'Pinhão',onde:'Mata de Araucárias'},areia:{nome:'Areia',onde:'Litoral'}};
const POSTAIS=[
 {id:'ponte',nome:'Ponte de Uruguaiana',txt:'Liga o Brasil a Paso de los Libres, na Argentina, sobre o Rio Uruguai.',dica:'Bem no alto, no começo. Só o pulo duplo do Lobinho alcança.'},
 {id:'dino',nome:'Fósseis da Quarta Colônia',txt:'Geoparque da Unesco perto de Santa Maria, com fósseis de dinossauros de cerca de 230 milhões de anos.',dica:'Dentro de uma rocha. Só o Velho Rocha quebra.'},
 {id:'uva',nome:'Festa da Uva, em Caxias do Sul',txt:'Celebra a colheita e a imigração italiana, que ocupou encostas da serra no século XIX.',dica:'Nas plataformas em cima da serra.'},
 {id:'itaimbe',nome:'Cânion Itaimbezinho',txt:'Tem cerca de 5,8 km de extensão. A água dos rios abriu o corte nas fraturas da rocha vulcânica.',dica:'Em cima de uma coluna de pedra, no meio do cânion.'},
 {id:'guarita',nome:'Parque da Guarita, em Torres',txt:'Paredões de rocha vulcânica diante do mar. A cidade também é famosa pelos balões.',dica:'Suba no balão, já perto do mar.'}];
const DESVIOS=[
 {f:['Como se chamam as colinas suaves do pampa?','Coxilhas','Chapadas','Coxilhas são baixas e arredondadas. Chapadas têm topo plano e bordas íngremes.'],
  v:['As manchas de areia do sudoeste gaúcho resultam de que processo?','Arenização','Desertificação','A região tem clima úmido. A desertificação está ligada a climas secos.']},
 {f:['Que rio importante corre na região central do Rio Grande do Sul?','Rio Jacuí','Rio Tocantins','O Jacuí drena a Depressão Periférica e deságua no Guaíba.'],
  v:['Que combustível fóssil é encontrado na Depressão Periférica gaúcha?','Carvão mineral','Petróleo do pré-sal','O carvão se formou de restos de plantas em antigos pântanos. O pré-sal fica no fundo do mar.']},
 {f:['Que árvore é símbolo do planalto frio do Sul?','Araucária','Buriti','A araucária dá o pinhão. O buriti cresce nas veredas do Cerrado.'],
  v:['O frio da serra gaúcha se explica pela massa polar, pela latitude e por qual outro fator?','Altitude','Maritimidade','Perto de 1.000 m o ar é mais frio que em Porto Alegre, quase no nível do mar.']}];
const PARADAS=[
 {f:[['Que rio faz fronteira entre Uruguaiana e a Argentina?','Rio Uruguai','Rio Paraná','Rio Amazonas','Do outro lado fica Paso de los Libres.'],
     ['O que é o minuano?','Um vento frio e seco','Uma dança do Norte','Um tipo de solo','Ele sopra depois da passagem de uma frente fria.']],
  v:[['A Campanha gaúcha tem cerca de 100 m de altitude. Por que é planalto para Ross?','A erosão supera a deposição','É mais alta que toda depressão','Recebe sedimentos do mar','O critério é o processo, e não só a altura.'],
     ['No Brasil, em que estado existe o bioma Pampa?','Só no Rio Grande do Sul','Em Santa Catarina e no Paraná','Em Mato Grosso do Sul','Ele continua no Uruguai e na Argentina.']]},
 {f:[['Que atividade marca o pampa desde a colônia?','Pecuária','Extração de látex','Cultivo de cacau','Os campos naturais servem de pasto para o gado.'],
     ['O que pode piorar os areais do Alegrete?','Gado demais no mesmo campo','Excesso de capim','Falta de vento','O pisoteio retira a cobertura e deixa a areia exposta.']],
  v:[['Que agente abre as ravinas no começo da arenização?','A água da chuva','O gelo permanente','A lava','A água começa, e o vento espalha a areia.'],
     ['Por que não se usa o termo desertificação para o Alegrete?','O clima é úmido','Não há areia ali','Fica no litoral','Desertificação ocorre em climas árido, semiárido e subúmido seco.']]},
 {f:[['Que cereal é plantado nas várzeas alagadas do Sul?','Arroz','Café','Cacau','O Rio Grande do Sul é o maior produtor de arroz do país.'],
     ['Este corredor é mais baixo que os planaltos dos dois lados. O que ele é?','Depressão','Montanha','Ilha','É a Depressão Periférica, entre a serra e os planaltos do sul do estado.']],
  v:[['Fósseis de dinossauros perto de Santa Maria aparecem em que tipo de rocha?','Sedimentar','Vulcânica','Granítica','Os sedimentos cobriram os restos e preservaram os ossos.'],
     ['O que diferencia uma depressão relativa de uma absoluta?','A absoluta fica abaixo do nível do mar','A relativa é sempre um deserto','A absoluta tem mais chuva','No Brasil, as depressões são relativas: mais baixas que as áreas vizinhas.']]},
 {f:[['De que são feitas as rochas da Serra Geral?','De lava que esfriou','De corais','De gelo','São derrames muito antigos. Não há vulcão ativo ali hoje.'],
     ['Que imigrantes marcaram a região de Caxias do Sul?','Italianos','Japoneses','Libaneses','Eles receberam lotes na encosta no século XIX. Antes, a serra já era ocupada por povos indígenas.']],
  v:[['A que evento se ligam os derrames da Serra Geral?','À separação da América do Sul e da África','À formação dos Andes','À última era glacial','A lava saiu por fraturas no Mesozoico, junto com a abertura do Atlântico Sul.'],
     ['Que povos indígenas têm no pinhão um alimento tradicional?','Kaingang e Laklãnõ-Xokleng','Yanomami e Tikuna','Karajá e Xavante','Eles manejam o planalto das araucárias desde muito antes das colônias.']]},
 {f:[['O que abriu o cânion Itaimbezinho?','A água dos rios','Uma explosão','O vento minuano','A água aproveitou as fraturas da rocha por muito tempo.'],
     ['Você está perto de 1.000 m de altitude. O que pode acontecer no inverno?','Gear e até nevar','Chegar a 40 °C','Alagar com a maré','Altitude, latitude e massas de ar polar explicam o frio.']],
  v:[['Por que as paredes do cânion são tão verticais?','A rocha se solta em blocos nas fraturas','A areia é fofa','O mar as escava hoje','Os blocos caem ao longo das fraturas e o paredão recua.'],
     ['Qual a diferença entre a Serra Geral e a Serra do Mar?','Uma é de rocha vulcânica; a outra, de cristalina','As duas são de coral','Uma é dobramento moderno; a outra, duna','A Serra Geral é borda da Bacia do Paraná; a do Mar, do Planalto Atlântico.']]}];
const FASE={fim:18300,mar:1,barco:'barco',nevoa:{a:13300,b:16700},dvento:'O redemoinho joga você para o alto',
 dicas:[[950,'Geada: pule em cima para derreter'],[13480,'Cânion! As pedras rachadas caem quando você pisa'],[17000,'Balão à vista: ele sobe e desce']],
 aguas:[{a:620,b:760,t:'agua'},{a:2240,b:2680,t:'agua'},{a:3080,b:3210,t:'vala'},{a:4060,b:4190,t:'vala'},{a:5560,b:6210,t:'agua'},{a:7000,b:7130,t:'agua'},{a:8040,b:8170,t:'agua'},{a:9950,b:10060,t:'vala'},{a:11300,b:11430,t:'vala'},{a:13640,b:14340,t:'vala'},{a:16950,b:17080,t:'agua'},{a:17400,b:17800,t:'agua'}],
 plats:[{x:2460,t:'barco',m:50},{x:2900,h:110,w:120},{x:5675,t:'barco',m:35},{x:5885,t:'barco',m:45},{x:6100,t:'barco',m:30},{x:6760,h:110,w:120},{x:9250,h:120,w:140},
  {x:10880,h:110,w:130},{x:11040,h:205,w:130},{x:11210,h:205,w:110},{x:12780,h:110,w:120},{x:13760,h:10,w:110,pil:1},{x:13910,h:14,w:90,t:'cai'},{x:14060,h:20,w:110,pil:1},{x:14220,h:14,w:90,t:'cai'},{x:17200,h:170,m:75,w:104,t:'balao'},{x:17600,t:'barco',m:45}],
 bichos:[['geada',1120],['fogo',2050],['poeira',3700],['poeira',3900],['fogo',4330],['geada',6400],['geada',6550],['fumo',6850],['fumo',8350],['geada',8620],['geada',9100],['geada',9700],['geada',10500],['geada',11150],['geada',12700],['geada',13230],['fumo',16820],['oleo',17250],['oleo',17960]],
 rochas:[{x:1000},{x:6660,postal:'dino'},{x:9500},{x:12900}],
 troncos:[15250,15650,16100],pedras:[9400,10500],ventos:[2850,6330,10760],fofo:[{a:3330,b:3820},{a:17900,b:18120}],
 sopros:[{a:1250,b:1880,f:-190,t:'Vento minuano! Avance quando ele enfraquecer'},{a:12380,b:12640,f:-170,t:'Vento forte na serra'}],
 paradas:[2130,4440,8480,10700,13080],
 desvios:[{a:4640,b:5400},{a:7230,b:7970},{a:11560,b:12330}],
 postais:{ponte:{x:460,h:312},uva:{x:11040,h:325},itaimbe:{x:14060,h:190},guarita:{x:17200,h:420}},
 lama:{a:14780,b:16480,tipo:'pedra',t:'Queda de blocos!',s:'Os blocos se soltaram das fraturas da rocha. Corra!'}};
const CENA=[
 {x:0,ceu:['#5fb0e0','#eaf4e4'],longe:'#a9c08a',meio:'#8fb562',grama:'#8dbb48',solo:'#b0704a',veio:'#7f4a30',tipo:'solto',props:['capim','boi','capim','galpao','arvore','boi','eolica'],vao:250,min:['agua','basalto'],onda:36},
 {x:3260,ceu:['#6ab2de','#f6eccb'],longe:'#c9bd86',meio:'#b0b266',grama:'#bdb95a',solo:'#d3925c',veio:'#efc592',tipo:'camada',props:['capim','eolica','capim','boi','eolica'],vao:240,min:['areia','basalto'],onda:26},
 {x:4600,ceu:['#58aede','#f0f2d4'],longe:'#9dbb84',meio:'#79ac58',grama:'#7cb244',solo:'#a87a58',veio:'#4a3f42',tipo:'camada',props:['arroz','arroz','arvore','galpao','arroz','silo','capim'],vao:180,min:['carvao','agua'],onda:20},
 {x:8550,ceu:['#6fa6cc','#e4ecee'],longe:'#7f9ca6',meio:'#4f8468',grama:'#5a9c50',solo:'#7a5f58',veio:'#3d3a45',tipo:'basalto',props:['mata','parreira','araucaria','enxaimel','parreira','mata'],vao:170,min:['ametista','basalto'],onda:80},
 {x:10800,ceu:['#8bb6d4','#f0f4f6'],longe:'#9ab0b8',meio:'#6f9a7a',grama:'#a3b872',solo:'#6f5a5c',veio:'#3d3a45',tipo:'basalto',props:['araucaria','capim','araucaria','enxaimel','boi','araucaria'],vao:180,min:['pinhao','ametista'],onda:30},
 {x:14700,ceu:['#7fa3b4','#dfe8e6'],longe:'#6f8f9a',meio:'#3f7f5c',grama:'#4a9450',solo:'#75605e',veio:'#3d3a45',tipo:'basalto',props:['mata','samambaia','palmito','mata','samambaia'],vao:140,min:['ametista'],onda:100},
 {x:16700,ceu:['#3aa9e0','#e4f6f4'],longe:'#6f8f8c',meio:'#4a9ab4',grama:'#e6cf90',solo:'#dcbb78',veio:'#c49a58',tipo:'solto',props:['capim','farol','coqueiro','capim','casa'],vao:260,min:['areia'],onda:50}];
FASES[3]={INFO,UNIDADES,MINERAIS,POSTAIS,DESVIOS,PARADAS,FASE,CENA};
}
