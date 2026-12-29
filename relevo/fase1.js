/* Fase 1, Centro-Sudeste. Textos e perguntas podem ser editados à vontade. */
{
const INFO={nome:'Centro-Sudeste',curto:'De Corumbá a Santos',le:'Corra do Pantanal até o mar, passando por cuestas, voçorocas e pela Serra do Mar.',placa:'SANTOS',chegou:'a Santos',res:'Foram 1.390 km de relevo, do Pantanal ao mar.',km:1390,ym:900,tom:0,aula:'centro-sudeste',marcos:[[0,'Corumbá','start'],[686,'Rio Paraná','middle'],[1390,'Santos','end']],
 rota:[[-57.65,-19.01],[-55.79,-20.47],[-54.62,-20.45],[-51.7,-20.79],[-49.06,-22.31],[-46.63,-23.55],[-46.33,-23.96]],lx:-51.6,ly:-18.6};

/* Unidades de relevo do corte, na classificação de Jurandyr Ross. px = onde começa na fase; km = onde começa no perfil. */
const UNIDADES=[
 {px:0,km:0,cor:'#3f9b4b',tipo:'Planície',nome:'Planície do Pantanal',txt:'Terreno muito plano e baixo, onde os rios depositam sedimentos e transbordam na cheia.'},
 {px:3000,km:235,cor:'#d9a514',tipo:'Depressão',nome:'Depressão do Miranda',txt:'Área rebaixada pela erosão, entre o Pantanal e a Serra de Maracaju.'},
 {px:4000,km:330,cor:'#b5462b',tipo:'Planalto',nome:'Planaltos e Chapadas da Bacia do Paraná',txt:'Arenitos cobertos por derrames de basalto. Nas bordas ficam as cuestas de Maracaju e de Botucatu.'},
 {px:12600,km:1112,cor:'#d9a514',tipo:'Depressão',nome:'Depressão Periférica Paulista',txt:'Faixa de rochas sedimentares rebaixada pela erosão, entre a cuesta e o Planalto Atlântico.'},
 {px:14900,km:1232,cor:'#75568f',tipo:'Planalto',nome:'Planaltos e Serras do Atlântico Leste-Sudeste',txt:'Rochas cristalinas antigas e morros arredondados. A Serra do Mar é a escarpa que cai para o litoral.'},
 {px:19600,km:1373,cor:'#3f9b4b',tipo:'Planície',nome:'Planície Litorânea',txt:'Baixada formada por sedimentos do mar e dos rios, com praias e mangues.'}];

const MINERAIS={
 ferro:{nome:'Ferro',onde:'Maciço do Urucum, em Corumbá'},
 manganes:{nome:'Manganês',onde:'Maciço do Urucum, em Corumbá'},
 basalto:{nome:'Basalto',onde:'Bacia do Paraná'},
 agua:{nome:'Água do Guarani',onde:'Arenitos das cuestas'},
 argila:{nome:'Argila',onde:'Depressão Periférica'},
 granito:{nome:'Granito',onde:'Planalto Atlântico'},
 areia:{nome:'Areia',onde:'Planície Litorânea'}};

const POSTAIS=[
 {id:'urucum',nome:'Maciço do Urucum',txt:'Perto de Corumbá, tem ferro e manganês e passa de 1.000 m, bem acima do Pantanal.',dica:'No alto das plataformas do Pantanal.'},
 {id:'jupia',nome:'Usina de Jupiá',txt:'Hidrelétrica no Rio Paraná, entre Três Lagoas (MS) e Castilho (SP).',dica:'Em cima das barcaças do Rio Paraná.'},
 {id:'cuesta',nome:'Cuesta de Botucatu',txt:'De um lado a subida é suave; do outro, um paredão. O arenito dali ajuda a abastecer o Aquífero Guarani.',dica:'Dentro de uma rocha. Só o Velho Rocha quebra.'},
 {id:'varvito',nome:'Varvito de Itu',txt:'Rocha em camadas finas, formada num lago gelado há cerca de 280 milhões de anos.',dica:'Bem no alto. Só o pulo duplo do Lobinho alcança.'},
 {id:'vila',nome:'Vila de Paranapiacaba',txt:'Vila ferroviária inglesa no topo da Serra do Mar, na linha que levava café ao porto de Santos.',dica:'Nas plataformas antes da descida da serra.'}];

/* Bifurcações: a resposta é o caminho escolhido. f = Fundamental, v = Vestibular. [pergunta, certa, errada, explicação] */
const DESVIOS=[
 {f:['O Pantanal é uma planície. O que predomina numa planície?','Depósito de sedimentos','Erosão','Na planície chega mais sedimento do que sai. A erosão predomina nos planaltos e nas depressões.'],
  v:['Na classificação de Jurandyr Ross, que processo predomina numa depressão?','Erosão','Deposição','A depressão foi rebaixada pela erosão. A deposição predomina nas planícies.']},
 {f:['Que rio separa Mato Grosso do Sul de São Paulo?','Rio Paraná','Rio Paraguai','O Rio Paraná faz a divisa. O Rio Paraguai passa por Corumbá, no Pantanal.'],
  v:['A terra roxa vem da decomposição de qual rocha?','Basalto','Granito','O basalto dos derrames da Bacia do Paraná se decompõe e forma a terra roxa, muito fértil.']},
 {f:['Você desceu a cuesta de Botucatu. Em que relevo está agora?','Depressão Periférica','Planalto Atlântico','A Depressão Periférica fica entre a cuesta e o Planalto Atlântico.'],
  v:['Que rochas predominam na Depressão Periférica Paulista?','Sedimentares','Cristalinas','Ela fica na borda da bacia sedimentar do Paraná. As cristalinas predominam no Planalto Atlântico.']}];

/* Paradas: [pergunta, certa, errada, errada, explicação]. Uma é sorteada por parada. */
const PARADAS=[
 {f:[['Por que o Pantanal alaga todo ano?','É muito plano e a água escoa devagar','Fica abaixo do nível do mar','Recebe água do oceano','Com tão pouca inclinação, a água das chuvas demora meses para escoar pelo Rio Paraguai.'],
     ['Qual é o principal rio do Pantanal?','Rio Paraguai','Rio São Francisco','Rio Tietê','O Rio Paraguai e seus afluentes inundam a planície na cheia.']],
  v:[['Como Jurandyr Ross classifica o Pantanal?','Planície, com deposição recente','Depressão absoluta','Planalto sedimentar','O Pantanal ainda recebe sedimentos dos rios, por isso é uma planície.'],
     ['Que relevo fica entre o Pantanal e a Serra de Maracaju?','Depressão do Miranda','Depressão Sertaneja','Depressão Periférica Paulista','É a Depressão do Miranda, que você está atravessando agora.']]},
 {f:[['Você subiu a serra e está a mais de 600 m, num lugar onde a erosão predomina. Que relevo é este?','Planalto','Planície','Fossa oceânica','No planalto a erosão supera a deposição, mesmo quando o topo parece plano.'],
     ['Qual é o bioma da região de Campo Grande?','Cerrado','Caatinga','Pampa','O planalto de Campo Grande fica no Cerrado, de árvores tortas e casca grossa.']],
  v:[['O que caracteriza uma cuesta?','Um lado íngreme e o outro suave','Topo plano e dois paredões iguais','Morro arredondado de granito','A cuesta surge onde camadas inclinadas de rocha resistem de forma diferente à erosão.'],
     ['Os derrames de basalto da Bacia do Paraná estão ligados a quê?','À abertura do Atlântico Sul, no Mesozoico','À formação dos Andes, no Cenozoico','Ao choque de placas, no Pré-Cambriano','A lava saiu por fraturas quando a América do Sul e a África começaram a se separar.']]},
 {f:[['O que ajuda a formar uma voçoroca?','Chuva forte em solo sem vegetação','Excesso de árvores','Falta de vento','Sem raízes e folhas para proteger o solo, a enxurrada abre buracos enormes.'],
     ['Jupiá e Ilha Solteira são usinas de qual rio?','Rio Paraná','Rio Amazonas','Rio Paraguai','As duas ficam no Rio Paraná, na divisa de São Paulo com Mato Grosso do Sul.']],
  v:[['Quando uma ravina passa a ser uma voçoroca?','Quando a erosão chega ao lençol freático','Quando a vegetação volta','Quando o solo congela','A água subterrânea passa a sair no fundo do buraco e acelera o desmoronamento.'],
     ['Que carga é típica da hidrovia Tietê-Paraná?','Grãos, como soja e milho','Minério de ferro de Carajás','Petróleo do pré-sal','A hidrovia leva a produção agrícola do Centro-Oeste e do interior paulista.']]},
 {f:[['Por que este relevo se chama depressão?','É mais baixo que as áreas em volta','Fica abaixo do nível do mar','É um buraco de mineração','Aqui são cerca de 500 m, com terrenos mais altos dos dois lados.'],
     ['O Rio Tietê nasce perto do mar. Para onde ele corre?','Para o interior, até o Rio Paraná','Para o mar, em Santos','Para o Pantanal','O planalto se inclina para o interior, e o Tietê segue essa inclinação.']],
  v:[['Onde ocorre a recarga do Aquífero Guarani?','Onde o arenito aflora, como nas cuestas','No topo da Serra do Mar','No fundo do mar','A chuva infiltra pelo arenito poroso que aparece na superfície.'],
     ['Como se formou a Depressão Periférica Paulista?','Erosão diferencial na borda da bacia','Vulcanismo recente','Depósito de sedimentos marinhos atuais','As rochas menos resistentes da borda da bacia foram desgastadas mais depressa.']]},
 {f:[['Por que chove tanto na Serra do Mar?','O ar úmido do mar sobe a serra e esfria','O ar seco desce do planalto','A serra fica na linha do Equador','Ao subir, o ar esfria, o vapor condensa e a chuva cai na encosta.'],
     ['Que floresta cobre a Serra do Mar?','Mata Atlântica','Floresta Amazônica','Mata dos Cocais','A encosta íngreme ajudou a preservar um dos maiores trechos de Mata Atlântica.']],
  v:[['O que é a Serra do Mar?','A escarpa da borda do Planalto Atlântico','Um dobramento moderno','Uma cuesta de basalto','Ela é um degrau de rochas cristalinas entre o planalto e o litoral. O Brasil não tem dobramentos modernos.'],
     ['O que são os mares de morros?','Morros arredondados pelo clima úmido','Dunas do litoral','Chapadas de topo plano','Aziz Ab\'Sáber usou esse nome para os morros de rocha cristalina muito alterada pela umidade.']]}];

/* Montagem da fase. x em pixels; h = altura acima do chão. */
const FASE={fim:20480,mar:1,barco:'barco',nevoa:{a:17000,b:19700,chuva:1},
 dicas:[[980,'Pule em cima da queimada para apagar o fogo'],[1700,'As vitórias-régias afundam. Não fique parado'],[5800,'Voçoroca à frente: um buraco aberto pela erosão']],
 aguas:[
  {a:760,b:880,t:'agua'},{a:1800,b:2240,t:'agua'},{a:2800,b:2930,t:'agua'},
  {a:5950,b:6090,t:'vala'},{a:7850,b:8650,t:'agua'},
  {a:9250,b:9400,t:'vala'},{a:9810,b:9940,t:'vala'},{a:11160,b:11440,t:'vala'},
  {a:14120,b:14480,t:'agua'},{a:15300,b:15430,t:'agua'},
  {a:18480,b:18590,t:'vala'},{a:19180,b:19290,t:'vala'},{a:19850,b:20160,t:'agua'}],
 /* t: folha (afunda), barco (navega), tabua */
 plats:[
  {x:1300,h:110,w:130},{x:1470,h:205,w:130},{x:1640,h:110,w:110},
  {x:1870,t:'folha'},{x:2020,t:'folha'},{x:2170,t:'folha'},
  {x:4420,h:120,w:130},{x:4900,h:115,w:130},
  {x:6420,h:110,w:130},{x:6590,h:205,w:150},{x:6780,h:200,w:150},
  {x:7990,t:'barco',m:80},{x:8250,t:'barco',m:80},{x:8510,t:'barco',m:80},
  {x:10400,h:110,w:130},{x:10570,h:205,w:130},{x:10740,h:205,w:130},{x:11300,h:30,w:90},
  {x:12080,h:120,w:130},{x:14300,t:'barco',m:50},
  {x:15650,h:110,w:150},{x:15840,h:205,w:150},{x:16040,h:205,w:150},{x:16240,h:110,w:130},
  {x:17090,h:110,w:120},{x:17240,h:205,w:120},{x:20005,t:'barco',m:25}],
 bichos:[ /* fogo = queimada, fumo = poluição */
  ['fogo',1160],['fogo',2420],['fogo',2570],['fogo',4180],['fogo',5620],['fogo',5760],['fogo',6300],['fogo',6680],
  ['fogo',9560],['fogo',9680],['fogo',10650],['fogo',11010],['fogo',12000],['fogo',14650],
  ['fumo',15620],['fumo',15960],['fumo',16240],['fumo',16760]],
 rochas:[{x:4640},{x:10150},{x:11720,postal:'cuesta'},{x:16460}],
 troncos:[17800,18130,18850,19460],
 pedras:[5080,12420],
 ventos:[2690,6960,10900],
 paradas:[3090,5330,9020,12840,16930],
 desvios:[{a:3300,b:4060},{a:7040,b:7760},{a:13120,b:13960}],
 postais:{urucum:{x:1535,h:320},jupia:{x:8250,h:190},varvito:{x:14880,h:312},vila:{x:17300,h:300}},
 /* fileiras de minerais: [x, h, quantos, arco] */
 min:[[330,40,5],[820,150,3,1],[1300,150,3],[1640,150,2],[2020,120,6,1],[2690,260,5,1],[2865,150,3,1],
  [3150,40,3],[4240,60,6],[4420,165,3],[4720,190,3,1],[5450,40,4],[6020,150,3,1],[6420,150,3],[6700,250,6],[6960,300,5,1],
  [8120,160,3,1],[8380,160,3,1],[8780,40,4],[9325,150,3,1],[9620,130,4,1],[9875,150,3,1],[10400,150,3],[10650,250,5],[10900,320,5,1],[11300,130,4,1],
  [11600,40,3],[11950,130,4],[12300,60,7],[12950,40,4],[14300,140,5,1],[14800,60,5],[15080,40,4],[15365,150,3,1],[15650,155,3],[15940,250,7],[16600,60,4],
  [17100,155,3],[17500,40,5],[17980,60,5],[18320,60,5],[18535,140,3,1],[19010,60,3],[19235,140,3,1],[19560,60,5],[20005,140,5,1],[20260,40,6]],
 lama:{a:17480,b:19640,tipo:'lama',t:'Deslizamento!',s:'A chuva encharcou a encosta e a terra desceu. Corra!'}};
/* Aparência de cada trecho da fase. */
const CENA=[
 {x:0,ceu:['#3fb1dc','#ffe6b0'],longe:'#86c3b4',meio:'#58a56b',grama:'#62b440',solo:'#a07a4c',veio:'#8a663d',tipo:'solto',props:['caranda','capim','tuiuiu','ipe','capivara','capim','caranda'],vao:230,min:['ferro','manganes'],onda:18},
 {x:3000,ceu:['#3fa8e0','#ffe9c0'],longe:'#c99a78',meio:'#93a94c',grama:'#96b43c',solo:'#c08a52',veio:'#a5713d',tipo:'solto',props:['torta','capim','ipe','capim','torta'],vao:240,min:['manganes','ferro'],onda:60},
 {x:4000,ceu:['#3a9ae0','#ffdcb0'],longe:'#cf8462',meio:'#8ea044',grama:'#a5b53a',solo:'#a8452a',veio:'#3d3a45',tipo:'basalto',props:['torta','capim','torta','silo','capim','ipe'],vao:250,min:['basalto'],onda:70},
 {x:8700,ceu:['#3f9fe2','#ffe8c4'],longe:'#b9a866',meio:'#7da14a',grama:'#8fb23e',solo:'#b0502f',veio:'#d8a06a',tipo:'camada',props:['cana','cana','cafe','arvore','cafe','cana','silo'],vao:210,min:['basalto','agua'],onda:34},
 {x:11500,ceu:['#4aa0dc','#ffd9ac'],longe:'#c4714f',meio:'#6f9a4a',grama:'#86ac40',solo:'#c26a3c',veio:'#3d3a45',tipo:'basalto',props:['arvore','capim','cafe','torta'],vao:240,min:['agua'],onda:80},
 {x:12600,ceu:['#4db0dd','#f6efd2'],longe:'#a3b98c',meio:'#77ad58',grama:'#6fae45',solo:'#c99a64',veio:'#a8713f',tipo:'camada',props:['arvore','olaria','arvore','capim','ipe','casa'],vao:270,min:['argila'],onda:34},
 {x:14900,ceu:['#6e9fcb','#f3dccb'],longe:'#9aa3b8',meio:'#7a8ba0',grama:'#58a04e',solo:'#8b7f96',veio:'#6a5f78',tipo:'cristal',props:['predio1','predio2','predio3','arvore','predio4','predio2','predio3'],vao:150,min:['granito'],onda:26,cidade:1},
 {x:16880,ceu:['#7fa3b4','#dfe8e6'],longe:'#6f9a94',meio:'#3f7f5c',grama:'#3f9050',solo:'#7d7389',veio:'#5d5470',tipo:'cristal',props:['mata','samambaia','palmito','mata','samambaia'],vao:130,min:['granito'],onda:90},
 {x:19600,ceu:['#2aa6e0','#d9f5f5'],longe:'#5fa58c',meio:'#3e9ab8',grama:'#efd594',solo:'#e2c07a',veio:'#cda45c',tipo:'solto',props:['coqueiro','capim','guindaste','coqueiro'],vao:260,min:['areia'],onda:60}];
FASES[0]={INFO,UNIDADES,MINERAIS,POSTAIS,DESVIOS,PARADAS,FASE,CENA};
}
