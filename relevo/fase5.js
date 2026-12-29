/* Fase 5, Amazônia. Textos e perguntas podem ser editados à vontade. */
{
const INFO={nome:'Amazônia',curto:'Do Solimões ao Pico da Neblina',le:'Vença a várzea, o igapó e a terra firme. No fim, escale o ponto mais alto do Brasil.',placa:'NEBLINA',chegou:'ao Pico da Neblina',res:'Foram 892 km de relevo, até os 2.995 m do ponto mais alto do Brasil.',km:892,ym:2995,tom:5,aula:'amazonia',marcos:[[0,'Rio Solimões','start'],[462,'Barcelos','middle'],[892,'Pico da Neblina','end']],
 rota:[[-60.35,-3.55],[-60.05,-3.03],[-60.95,-2.6],[-62.92,-0.97],[-65.02,-0.41],[-66.1,0.6],[-66.01,0.8]],lx:-62.4,ly:-5.6};
const UNIDADES=[
 {km:0,cor:'#3f9b4b',tipo:'Planície',nome:'Planície do Rio Amazonas',txt:'Faixa junto aos grandes rios, que alaga na cheia. É pequena perto do tamanho da Amazônia.'},
 {km:62,cor:'#d9a514',tipo:'Depressão e planalto baixo',nome:'Terras baixas da Amazônia',txt:'Depressões e baixos planaltos quase sempre fora do alcance da cheia. É a terra firme.'},
 {km:866,cor:'#75568f',tipo:'Planalto',nome:'Planaltos Residuais Norte-Amazônicos',txt:'Rochas muito antigas e resistentes. Em poucos quilômetros, o terreno sobe mais de 2.000 m.'}];
const MINERAIS={
 acaib:{nome:'Açaí',onde:'Palmeiras das áreas úmidas'},argila:{nome:'Argila',onde:'Sedimentos da várzea'},castanha:{nome:'Castanha',onde:'Matas de terra firme'},latex:{nome:'Látex',onde:'Seringueiras'},agua:{nome:'Água',onde:'Rios Negro e Solimões'},quartzito:{nome:'Quartzito',onde:'Serras do Norte'}};
const POSTAIS=[
 {id:'encontro',nome:'Encontro das Águas',txt:'Perto de Manaus, o Negro escuro e o Solimões barrento correm lado a lado antes de se misturar.',dica:'Em cima das canoas, no rio mais largo depois da várzea.'},
 {id:'teatro',nome:'Teatro Amazonas',txt:'Símbolo da riqueza do ciclo da borracha, em Manaus. Os seringueiros viviam outra realidade.',dica:'Bem no alto, na terra firme. Só o pulo duplo do Lobinho alcança.'},
 {id:'anavilhanas',nome:'Anavilhanas',txt:'Arquipélago com centenas de ilhas no Rio Negro, perto de Novo Airão. É parque nacional.',dica:'Em cima das vitórias-régias do Rio Negro.'},
 {id:'barcelos',nome:'Peixes de Barcelos',txt:'A cidade do Médio Rio Negro é conhecida pela pesca de peixes ornamentais, como o cardinal.',dica:'Dentro de uma rocha. Só o Velho Rocha quebra.'},
 {id:'yaripo',nome:'Yaripo',txt:'É o nome yanomami do Pico da Neblina. A montanha é sagrada, e a visita depende da participação deles.',dica:'Nas plataformas, quase no topo da escalada.'}];
const DESVIOS=[
 {f:['A maior parte da Amazônia é alagada pelos rios?','Não, é terra firme','Sim, é toda planície','A planície alagável é só a faixa perto dos grandes rios.'],
  v:['Por que Ross reduziu a área chamada de planície na Amazônia?','Na maior parte não há deposição atual','Quase tudo passa de 2.000 m','São depressões e baixos planaltos. Só junto aos rios a deposição predomina.']},
 {f:['O solo da terra firme costuma ser rico ou pobre em nutrientes?','Pobre','Rico','A floresta vive da própria reciclagem: as folhas caem, se decompõem e alimentam as árvores.'],
  v:['A chuva lava os nutrientes do solo desmatado. Que processo é esse?','Lixiviação','Calagem','Calagem é a correção da acidez com calcário. Lixiviação é a lavagem dos nutrientes.']},
 {f:['Por que o Amazonas é ótimo para navegar?','É largo e quase sem queda','É raso e cheio de cachoeiras','O rio perde pouca altitude no trecho brasileiro.'],
  v:['Por que as hidrelétricas da Amazônia ficam nos afluentes?','Neles há desníveis','O Amazonas tem pouca água','A usina precisa de volume e de queda. O Amazonas tem muita água e quase nenhum desnível.']}];
const PARADAS=[
 {f:[['Como se chama a área que alaga na cheia e recebe sedimentos do rio?','Várzea','Terra firme','Chapada','Quando a água baixa, as famílias ribeirinhas plantam no solo renovado.'],
     ['Como são as palafitas?','Casas sobre estacas','Barcos de guerra','Casas de gelo','Elas ficam acima do nível da água na época da cheia.']],
  v:[['Por que a várzea do Solimões é fértil?','Recebe sedimentos vindos dos Andes','Recebe sal do mar','Nunca alaga','Os rios barrentos renovam os nutrientes a cada cheia.'],
     ['O que são as terras caídas?','Desmoronamento das margens pelo rio','Crateras de meteoro','Voçorocas de chapada','A correnteza escava a margem, e o barranco desaba. Isso ameaça casas ribeirinhas.']]},
 {f:[['Por que a água do Rio Negro é escura?','Tem matéria orgânica dissolvida','Está sempre poluída','Tem petróleo','Folhas e restos da floresta tingem a água, que carrega poucos sedimentos.'],
     ['Que cidade fica perto do Encontro das Águas?','Manaus','Belém','Cuiabá','O Negro e o Solimões se encontram ao lado da capital do Amazonas.']],
  v:[['O que atrasa a mistura do Negro com o Solimões?','Diferenças de temperatura, velocidade e densidade','A diferença de fuso horário','A maré do oceano','O Solimões é mais frio, mais rápido e leva mais sedimentos.'],
     ['O que diferencia o igapó da várzea?','O igapó é típico de rios de água preta','O igapó nunca alaga','A várzea fica na montanha','A várzea acompanha rios barrentos e tem solo mais fértil.']]},
 {f:[['O que o desmatamento faz com o solo da Amazônia?','Deixa a chuva levar os nutrientes','Deixa o solo mais rico para sempre','Congela o solo','Sem folhas e raízes, o solo empobrece em pouco tempo.'],
     ['O que a seringueira produz?','Látex','Açaí','Castanha','O látex deu origem ao ciclo da borracha, no fim do século XIX.']],
  v:[['O que indica a terra preta de índio?','Ocupação e manejo indígena antigos','Vulcões recentes','Fundo de mar atual','Restos de alimentos, carvão e cerâmica criaram manchas de solo fértil.'],
     ['Como o garimpo ilegal de ouro contamina os rios?','Com mercúrio','Com calcário','Com sal','O mercúrio se acumula nos peixes e adoece quem depende deles.']]},
 {f:[['Qual é o ponto mais alto do Brasil?','Pico da Neblina','Pico da Bandeira','Pouso Alto','Tem 2.995,3 m e fica no Amazonas, segundo o IBGE.'],
     ['Que povo vive na região do Pico da Neblina?','Yanomami','Kaingang','Pataxó','O pico fica na Terra Indígena Yanomami e em um parque nacional.']],
  v:[['Uma área baixa da Amazônia onde a erosão predomina é o quê?','Depressão','Planície','Restinga','O processo define a forma, mesmo perto dos 100 m de altitude.'],
     ['O que são os rios voadores?','Correntes de ar úmido que saem da floresta','Rios subterrâneos','Cheias do Rio Negro','A floresta devolve vapor ao ar, e os ventos levam a umidade para outras regiões.']]},
 {f:[['Por que há tanta nuvem no pico?','O ar úmido sobe, esfria e condensa','O mar está ao lado','Há um vulcão ativo','É o mesmo processo que faz chover na Serra do Mar.'],
     ['Por que a serra ficou tão alta?','A rocha dura resistiu à erosão','Nasceu no ano passado','É feita de areia','As partes frágeis se desgastaram e as resistentes ficaram.']],
  v:[['O Pico da Neblina é um dobramento moderno?','Não, são rochas antigas soerguidas e erodidas','Sim, como os Andes','Sim, e ainda está em erupção','O Brasil não tem dobramentos modernos.'],
     ['Por que o IBGE mudou a altitude do pico de 3.014 m para 2.995 m?','A medição ficou mais precisa','O pico desabou','O mar subiu 19 metros','Satélites e novos modelos melhoraram o cálculo.']]}];
const FASE={fim:18400,barco:'canoa',nevoa:{a:13700,b:17700,chuva:1},dvento:'A corrente de ar quente joga você para o alto',
 dicas:[[480,'As vitórias-régias afundam. Não fique parado'],[1100,'Motosserra: pule em cima para desligar'],[6780,'Terras caídas: o barranco desaba depois que você pisa'],[7440,'Mercúrio do garimpo: pule em cima para limpar o rio'],[13350,'Começa a escalada. O redemoinho ajuda a subir']],
 aguas:[{a:600,b:1000,t:'agua'},{a:1300,b:1950,t:'agua'},{a:2240,b:2370,t:'agua'},{a:4290,b:4940,t:'agua'},{a:5880,b:6010,t:'agua'},{a:6900,b:7290,t:'agua'},{a:7900,b:8620,t:'agua'},{a:9870,b:10000,t:'agua'},{a:11900,b:12330,t:'agua'},{a:12780,b:12900,t:'agua'},{a:16560,b:16680,t:'vala'}],
 plats:[{x:670,t:'folha'},{x:800,t:'folha'},{x:930,t:'folha'},{x:1410,t:'barco',m:30},{x:1625,t:'barco',m:45},{x:1840,t:'barco',m:30},{x:4400,t:'barco',m:30},{x:4615,t:'barco',m:45},{x:4830,t:'barco',m:30},
  {x:5760,h:110,w:120},{x:7020,t:'cai',w:124},{x:7195,t:'cai',w:124},{x:7980,t:'folha'},{x:8120,t:'folha'},{x:8260,t:'folha'},{x:8400,t:'cai',w:104},{x:8540,t:'folha'},{x:12115,t:'barco',m:55},
  {x:14080,h:130,w:150},{x:14850,h:140,w:150},{x:15080,h:140,w:150},{x:15650,h:130,w:150},{x:16860,h:110,w:120},{x:17600,h:130,w:140},{x:17800,h:215,w:140},{x:17990,h:170,w:120}],
 bichos:[['serra',1160],['fogo',2120],['mercurio',2500],['serra',4120],['fogo',6450],['serra',6600],['mercurio',7430],['mercurio',7560],['mercurio',10130],['serra',11260],['fogo',11400],['mercurio',11760],['serra',12560],['fogo',13080],['fumo',16250],['fumo',16950]],
 rochas:[{x:6300},{x:9600,postal:'barcelos'},{x:11080},{x:13550}],
 troncos:[2870,3230,3600],pedras:[14700,15500,16250,17900],ventos:[6120,11540,13780,15300,17200],
 sopros:[{a:16760,b:17040,f:-150,t:'Vento forte lá no alto'}],
 paradas:[2090,4080,7720,11680,13280],
 desvios:[{a:5000,b:5690},{a:8760,b:9500},{a:10180,b:10950}],
 postais:{encontro:{x:4615,h:180},teatro:{x:6680,h:312},anavilhanas:{x:8260,h:190},yaripo:{x:17800,h:330}},
 lama:{a:2560,b:3950,tipo:'agua',t:'Cheia do rio!',s:'A água subiu e está invadindo a várzea. Corra!'}};
const CENA=[
 {x:0,ceu:['#3fb1dc','#fdf0c0'],longe:'#6fb08c',meio:'#3f9560',grama:'#55a845',solo:'#a9794a',veio:'#7f5532',tipo:'camada',props:['palafita','acai','capim','mata','acai','palafita','arara'],vao:190,min:['acaib','argila'],onda:14},
 {x:3600,ceu:['#45a8d6','#f4efcb'],longe:'#5da07c',meio:'#2f8450',grama:'#3f9a45',solo:'#b8743f',veio:'#8a4f28',tipo:'solto',props:['sumauma','samambaia','acai','mata','arara','bromelia','mata'],vao:160,min:['castanha','latex'],onda:22},
 {x:6700,ceu:['#3a94c4','#dff0dc'],longe:'#4a8c74',meio:'#256f48',grama:'#368f48',solo:'#a3683c',veio:'#6f4226',tipo:'solto',props:['mata','acai','sumauma','bromelia','palafita','samambaia','mata'],vao:160,min:['agua','acaib'],onda:18},
 {x:10050,ceu:['#4fa6d0','#eef2d0'],longe:'#5a9680',meio:'#2f7d50',grama:'#469c48',solo:'#b5663a',veio:'#844022',tipo:'solto',props:['sumauma','mata','bromelia','arara','samambaia','acai'],vao:160,min:['castanha','latex'],onda:40},
 {x:13200,ceu:['#7fa3b8','#dce8ea'],longe:'#6f8a9a',meio:'#3f7566',grama:'#4c9254',solo:'#8a7684',veio:'#5c4a5c',tipo:'cristal',props:['mata','samambaia','bromelia','samambaia','mata'],vao:170,min:['quartzito'],onda:130},
 {x:16300,ceu:['#6d93bc','#eef3f6'],longe:'#8797ab',meio:'#5f7f84',grama:'#8aa86a',solo:'#97848f',veio:'#66546a',tipo:'cristal',props:['bromelia','capim','samambaia','bromelia'],vao:210,min:['quartzito'],onda:150}];
FASES[4]={INFO,UNIDADES,MINERAIS,POSTAIS,DESVIOS,PARADAS,FASE,CENA};
}
