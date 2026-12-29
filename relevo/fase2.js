/* Fase 2, Nordeste. Textos e perguntas podem ser editados à vontade. */
{
const INFO={nome:'Nordeste',curto:'De Floriano ao Recife',le:'Do Rio Parnaíba ao Recife: suba a Chapada do Araripe, cruze o Sertão e vença a Borborema.',placa:'RECIFE',chegou:'ao Recife',res:'Foram 945 km de relevo, do Rio Parnaíba ao mar.',km:945,ym:880,tom:3,aula:'nordeste',marcos:[[0,'Floriano','start'],[557,'Serra Talhada','middle'],[945,'Recife','end']],
 rota:[[-43.02,-6.77],[-41.47,-7.08],[-40.45,-7.45],[-39.12,-8.07],[-38.3,-7.99],[-37.06,-8.42],[-35.97,-8.28],[-34.88,-8.05]],lx:-39.6,ly:-5.5};
const UNIDADES=[
 {km:0,cor:'#b5462b',tipo:'Planalto',nome:'Planaltos e Chapadas da Bacia do Parnaíba',txt:'Terrenos sedimentares com chapadas de topo plano. A do Araripe fica na borda leste deste trecho.'},
 {km:360,cor:'#d9a514',tipo:'Depressão',nome:'Depressão Sertaneja e do São Francisco',txt:'Área rebaixada pela erosão, com clima semiárido, Caatinga e inselbergs.'},
 {km:640,cor:'#75568f',tipo:'Planalto',nome:'Planalto da Borborema',txt:'Rochas cristalinas. A encosta leste recebe os ventos úmidos do mar.'},
 {km:885,cor:'#3f9b4b',tipo:'Planície',nome:'Planícies e Tabuleiros Litorâneos',txt:'Terras baixas de sedimentos, com tabuleiros, mangues e praias.'}];
const MINERAIS={
 gipsita:{nome:'Gipsita',onde:'Polo gesseiro do Araripe, em Pernambuco'},fossil:{nome:'Fóssil de peixe',onde:'Chapada do Araripe. Na vida real, é patrimônio e não pode ser vendido'},
 agua:{nome:'Água',onde:'Nascentes das chapadas e cisternas do Sertão'},granito:{nome:'Granito',onde:'Depressão Sertaneja e Borborema'},argila:{nome:'Argila',onde:'Barro dos artesãos de Caruaru'},areia:{nome:'Areia',onde:'Litoral'}};
const POSTAIS=[
 {id:'geopark',nome:'Geopark Araripe',txt:'Fica no Ceará, é reconhecido pela Unesco e guarda fósseis de peixes, insetos e pterossauros.',dica:'No alto das plataformas da subida da chapada.'},
 {id:'exu',nome:'Exu, terra de Luiz Gonzaga',txt:'O Rei do Baião nasceu aos pés da Chapada do Araripe, em Pernambuco.',dica:'Bem no alto. Só o pulo duplo do Lobinho alcança.'},
 {id:'talhada',nome:'Serra Talhada',txt:'A cidade tem o nome da serra que parece cortada a faca. É a terra natal de Lampião.',dica:'Dentro de uma rocha. Só o Velho Rocha quebra.'},
 {id:'moura',nome:'Alto do Moura, em Caruaru',txt:'Bairro de artesãos do barro, no Agreste. Ali trabalhou o Mestre Vitalino.',dica:'Nas plataformas em cima da Borborema.'},
 {id:'marco',nome:'Recife Antigo',txt:'O centro histórico nasceu junto ao porto, numa planície cortada por rios e quase no nível do mar.',dica:'Em cima da jangada, já perto do mar.'}];
const DESVIOS=[
 {f:['Uma chapada tem o topo de que jeito?','Plano','Pontudo','A chapada parece uma mesa: topo plano e bordas íngremes.'],
  v:['Os fósseis de peixes do Araripe indicam que a região já foi o quê?','Ambiente aquático','Campo de lava','As camadas com os fósseis se formaram em ambientes aquáticos, no Cretáceo.']},
 {f:['Você está no Sertão. Que forma de relevo é esta?','Depressão','Planície','A Depressão Sertaneja foi rebaixada pela erosão, entre chapadas e planaltos.'],
  v:['Morros isolados que resistiram à erosão no Sertão são chamados de quê?','Inselbergs','Falésias','Inselbergs são blocos de rocha resistente. Falésias são paredões junto ao mar.']},
 {f:['Que lado da Borborema recebe mais chuva?','O lado do mar','O lado do Sertão','O vento úmido vem do mar, sobe a encosta leste, esfria e chove.'],
  v:['O lado seco, protegido do vento úmido, tem que nome?','Sotavento','Barlavento','Barlavento recebe o vento. Sotavento fica do outro lado, na sombra de chuva.']}];
const PARADAS=[
 {f:[['Que rio separa o Piauí do Maranhão?','Rio Parnaíba','Rio São Francisco','Rio Tietê','O Parnaíba faz a divisa entre os dois estados até chegar ao mar.'],
     ['Em que região fica a Chapada do Araripe?','Nordeste','Sul','Norte','Ela fica na divisa de Ceará, Pernambuco e Piauí.']],
  v:[['Que tipo de rocha predomina na Bacia do Parnaíba?','Sedimentar','Metamórfica','Vulcânica recente','É uma bacia sedimentar. As camadas quase horizontais ajudam a formar chapadas.'],
     ['Como o entorno de uma chapada fica mais baixo que ela?','A erosão desgasta as áreas em volta','O topo recebe lava','O mar empurra as bordas','A chapada é o que restou. Quem mudou mais foi o entorno.']]},
 {f:[['Por que existem nascentes no pé da Chapada do Araripe?','A chuva infiltra no topo e sai na encosta','A neve derrete no topo','O mar sobe até a serra','A rocha porosa do topo funciona como uma caixa-d’água.'],
     ['O que a gipsita do Araripe vira na indústria?','Gesso','Gasolina','Vidro','O polo gesseiro do Araripe, em Pernambuco, é o maior produtor do país.']],
  v:[['O Vale do Cariri é mais verde que o Sertão em volta por quê?','Recebe água das nascentes da chapada','Fica no litoral','Tem clima temperado','A água infiltrada no topo aflora na encosta e abastece o vale.'],
     ['O Geopark Araripe é reconhecido pela Unesco. O que mais o tornou conhecido?','O patrimônio de fósseis','Os vulcões ativos','As geleiras','Os fósseis do Cretáceo do Araripe estão entre os mais bem preservados do mundo.']]},
 {f:[['Que vegetação é típica do Sertão?','Caatinga','Mata de Araucárias','Pampa','Muitas plantas da Caatinga perdem as folhas para poupar água na seca.'],
     ['Como se chama o rio que seca em parte do ano?','Intermitente','Perene','Subterrâneo','Muitos rios do Sertão são intermitentes. O São Francisco é perene.']],
  v:[['Por que o São Francisco não seca ao cruzar o semiárido?','Recebe água de áreas mais úmidas','É alimentado por geleiras','Recebe água do mar','A nascente e grandes afluentes ficam em Minas Gerais, onde chove mais.'],
     ['O que explica melhor o clima semiárido do Sertão?','Vários fatores somados','Só o relevo','Só o desmatamento','Circulação do ar, temperatura dos oceanos e relevo atuam juntos.']]},
 {f:[['Qual sub-região fica entre o Sertão e a Zona da Mata?','Agreste','Meio-Norte','Pantanal','O Agreste é a faixa de transição. Em Pernambuco, ocupa boa parte da Borborema.'],
     ['Você subiu a Borborema. O que acontece com a temperatura?','Costuma cair','Costuma dobrar','Fica igual à do Sertão','Quanto mais alto, mais frio. Por isso Garanhuns e Gravatá têm noites frescas.']],
  v:[['O que são os brejos de altitude?','Áreas úmidas no alto das serras do semiárido','Pântanos no nível do mar','Desertos frios','A altitude esfria o ar e favorece a chuva e a neblina.'],
     ['Que rochas predominam na Borborema?','Cristalinas antigas','Sedimentos atuais','Lavas recentes','São granitos e gnaisses, entre outras rochas muito antigas.']]},
 {f:[['Qual planta marcou a ocupação da Zona da Mata desde a colônia?','Cana-de-açúcar','Soja','Uva','O clima úmido e o solo de massapê favoreceram os engenhos, movidos a trabalho escravizado.'],
     ['O que é um manguezal?','Ambiente onde o rio encontra o mar','Floresta de montanha','Plantação de manga','Ali a água doce se mistura com a salgada, e muitos animais se reproduzem.']],
  v:[['O que são os tabuleiros costeiros?','Relevos baixos e planos de sedimentos','Montanhas jovens','Ilhas de coral','Quando o mar corta a borda do tabuleiro, forma-se a falésia.'],
     ['Por que o Recife alaga com facilidade?','É plano, baixo e sofre com a maré e a má drenagem','Fica abaixo do nível do mar inteiro','Está em cima de um vulcão','Aterrar mangues e cobrir o solo de asfalto piora o problema.']]}];
const FASE={fim:17900,mar:1,barco:'jangada',nevoa:{a:14500,b:16150,chuva:1},dvento:'O redemoinho de poeira joga você para o alto',
 dicas:[[840,'O redemoinho de poeira flutua. Pule em cima dele'],[7440,'Rio intermitente: na seca, só sobra o leito vazio'],[9880,'Açude: guarda água da chuva para a seca'],[17080,'Mancha de óleo na praia: pule em cima para limpar']],
 aguas:[{a:690,b:810,t:'agua'},{a:1250,b:1640,t:'agua'},{a:3560,b:3690,t:'vala'},{a:4720,b:4860,t:'vala'},{a:5250,b:5530,t:'vala'},{a:7560,b:7690,t:'vala'},{a:9500,b:9640,t:'vala'},{a:10030,b:10690,t:'agua'},{a:12780,b:12900,t:'vala'},{a:14220,b:14350,t:'vala'},{a:16370,b:16480,t:'agua'},{a:16710,b:17050,t:'agua'}],
 plats:[{x:1445,t:'barco',m:50},{x:2960,h:110,w:120},{x:3960,h:110,w:130},{x:4120,h:205,w:130},{x:4290,h:205,w:130},{x:5390,h:16,w:110,t:'cai'},
  {x:8880,h:120,w:130,pil:1},{x:9050,h:215,w:130,pil:1},{x:10140,t:'barco',m:35},{x:10360,t:'barco',m:50},{x:10580,t:'barco',m:35},
  {x:11350,h:110,w:130},{x:14040,h:110,w:120},{x:14560,h:110,w:130},{x:14720,h:205,w:130},{x:16875,t:'barco',m:40}],
 bichos:[['poeira',980],['poeira',1130],['fogo',3400],['fogo',3860],['poeira',4500],['fogo',5080],['poeira',5800],['fogo',6050],['fogo',7350],['fogo',9250],['fogo',9380],['poeira',9800],['fogo',11600],['fogo',12080],['fumo',12620],['fumo',14100],['oleo',17230],['oleo',17450],['oleo',17620]],
 rochas:[{x:3240},{x:8750,postal:'talhada'},{x:13050},{x:14460}],
 troncos:[15080,15450,15900],pedras:[3480,11900],ventos:[4440,7230,11050],fofo:[{a:17150,b:17500}],
 paradas:[2920,6150,9180,12420,16290],
 desvios:[{a:2080,b:2760},{a:7900,b:8640},{a:13170,b:13920}],
 postais:{geopark:{x:4120,h:325},exu:{x:5880,h:312},moura:{x:14720,h:320},marco:{x:16875,h:180}},
 lama:{a:14850,b:16080,tipo:'agua',t:'Enxurrada!',s:'Choveu forte na serra e a água desceu de uma vez. Corra!'}};
const CENA=[
 {x:0,ceu:['#35a3df','#ffe3ae'],longe:'#d3a067',meio:'#9caf4e',grama:'#a3b341',solo:'#c98350',veio:'#e8c08a',tipo:'camada',props:['caranda','capim','ipe','taipa','capim','bode'],vao:240,min:['agua','argila'],onda:40},
 {x:3050,ceu:['#3a9ae0','#ffd9a0'],longe:'#cf7a4c',meio:'#a08a4a',grama:'#8fae40',solo:'#d8935a',veio:'#f0cf9c',tipo:'camada',props:['arvore','capim','torta','xique','arvore'],vao:230,min:['gipsita','fossil'],onda:26},
 {x:6980,ceu:['#2f9fe6','#ffcf8c'],longe:'#c98a5c',meio:'#c0a05c',grama:'#c9ae52',solo:'#b8693f',veio:'#8f4a30',tipo:'solto',props:['mandacaru','seca','xique','taipa','mandacaru','bode','cisterna','seca'],vao:200,min:['granito','agua'],onda:80},
 {x:11000,ceu:['#5aa8d8','#f6e6c8'],longe:'#93a08a',meio:'#6f9a58',grama:'#6fa848',solo:'#8b7490',veio:'#62506e',tipo:'cristal',props:['arvore','taipa','capim','mandacaru','casa','arvore'],vao:230,min:['granito','argila'],onda:70},
 {x:14800,ceu:['#7fa3b4','#dfe8e6'],longe:'#6f9a80',meio:'#3f8a55',grama:'#46984e',solo:'#8a6f86',veio:'#5d4a66',tipo:'cristal',props:['mata','samambaia','cana','mata','cana'],vao:150,min:['granito'],onda:80},
 {x:16150,ceu:['#2aa6e0','#d9f5f5'],longe:'#5fa58c',meio:'#3e9ab8',grama:'#c9bf6a',solo:'#dcae6e',veio:'#c08a4e',tipo:'camada',props:['coqueiro','sobrado1','sobrado2','sobrado3','coqueiro','sobrado2','sobrado1'],vao:120,min:['areia'],onda:40,cidade:1}];
FASES[1]={INFO,UNIDADES,MINERAIS,POSTAIS,DESVIOS,PARADAS,FASE,CENA};
}
