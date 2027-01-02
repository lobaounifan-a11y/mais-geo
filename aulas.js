/* LISTA DE AULAS. Para incluir uma nova, copie um bloco e ponha no começo (a primeira aparece primeiro).
   id    = nome da pasta da aula em lobaounifan-a11y.github.io/aulas/
   tema  = clima, terra, povo ou mundo
   lugar = nome do lugar; ponto = [longitude, latitude] do pino no globo
   mapa  = outros pontos do mapinha; liga: 'sai' (do pino para cada ponto) ou 'rota' (um ponto depois do outro)
   fala  = frase do balão: L| para o Lobinho, R| para o Velho Rocha
   serie = 'relevo' só nas aulas do jogo Corrida do Relevo: elas aparecem no botão "Corrida do Relevo" e no fim da lista geral
   video = código do vídeo no YouTube (opcional); largo:1 se for deitado */
const BASE='https://lobaounifan-a11y.github.io/aulas/';
const TEMAS={
 clima:{t:'Clima e estações',c:'#007a99',k:'#007090'},
 povo:{t:'População e cultura',c:'#f0b400',k:'#7a5a00',e:1},
 terra:{t:'Relevo e águas',c:'#0b7a34',k:'#0b7a34'},
 mundo:{t:'Economia e poder',c:'#c4161c',k:'#c4161c'}
};
const AULAS=[
 {id:'guerra-no-ira',fala:'R|Quem mora do lado da porta ganha poder, menino.',t:'Guerra no Irã: o mapa explica',tema:'mundo',lugar:'Teerã, Irã',ponto:[51.4,35.7],mapa:[[35.2,31.8],[56.4,26.6],[-77,38.9],[-47.9,-15.8]],liga:'sai',d:'Urânio, golpe de 1953, Revolução de 1979, Estreito de Ormuz e Carta da ONU: o que explica os ataques ao Irã e o que muda no Brasil.'},
 {id:'mentira-em-rede',video:'TKVVu93GcXQ',fala:'R|Repetir não é confirmar, menino.',t:'Por que a mentira corre na rede?',tema:'mundo',lugar:'Goiânia, Goiás',ponto:[-49.25,-16.68],mapa:[[-38.5,-3.7],[-9.1,38.7],[-0.1,51.5],[-74,40.7]],liga:'rota',d:'O caminho de um boato, do celular ao fundo do mar: Milton Santos, fixos e fluxos, cabos submarinos, acesso à internet e fonte ou eco.'},
 {id:'boatos-do-zap',fala:'L|Eu sou o tio, tio! Nunca vi esse Lobinho!',t:'Boatos do zap: a Geografia responde',tema:'mundo',lugar:'Amazônia, Brasil',ponto:[-60,-4],mapa:[[-47.9,-15.8],[139.7,35.7],[116.5,40.4],[-43.2,-22.9]],liga:'sai',video:'bPqlx5kuCk0',d:'1 Rocha contra 30 mensagens encaminhadas: soberania na Amazônia, tempo e clima, fusos horários, rios voadores e como checar.'},
 {id:'retrospectiva-2026',fala:'R|O ano inteiro? Para mim foi um cochilo, menino.',t:'Retrospectiva 2026: o ano no mapa',tema:'mundo',lugar:'Estreito de Ormuz',ponto:[56.3,26.5],mapa:[[-66,8],[-120,0],[-48.2,-13.5]],liga:'sai',video:'QsvVCXKP6lE',d:'Venezuela, Ormuz, El Niño, Minaçu e o preço da comida: cinco fatos do ano e o que liga tudo isso.'},
 {id:'voo-pelo-relevo',video:'FGbQBrL-kvo',fala:'R|Pedra só voa uma vez, menino. E foi essa!',t:'O Brasil visto de lado',tema:'terra',lugar:'Monte Roraima a Goiás',ponto:[-60.76,5.14],mapa:[[-60.76,5.14],[-60.33,3.5],[-57.8,-0.1],[-54.8,-4.6],[-47.9,-15.8]],liga:'rota',d:'Quatro perfis reais do relevo: das Guianas ao Planalto Central, do Maranhão a Pernambuco, as chapadas de Goiás e do Pantanal a Santos.'},
 {id:'mapa-da-sorte',video:'eGkew244JMc',fala:'L|Me ajuda com a mala! Vou morar em São Paulo!',t:'A sorte tem endereço?',tema:'povo',lugar:'São Paulo, Brasil',ponto:[-46.63,-23.55],mapa:[[-49.25,-16.82],[-51.71,-17.88],[-47.9,-15.8],[-44.77,-20.18],[-38.5,-12.97]],d:'O mapa da Mega da Virada ensina número absoluto, número relativo e por que tanta gente vive no Sudeste.'},
 {id:'supervulcao-campi-flegrei',video:'OsmZjTrSNWo',fala:'L|Morar em cima de vulcão? Tenho medo até de panela de pressão!',t:'O supervulcão que levanta uma cidade',tema:'terra',lugar:'Campi Flegrei, Itália',ponto:[14.14,40.83],mapa:[[-56,-6.5],[-72,-40]],liga:'sai',d:'Os 136 terremotos de dezembro, o bradissismo, as placas tectônicas e por que o Brasil não tem vulcão ativo.'},
 {id:'pessoa-do-ano',video:'ii8gsRpy71U',fala:'L|Pessoa do Ano? Vou preparar o discurso!',t:'Pessoa do Ano: quem marcou o mundo?',tema:'mundo',lugar:'Nova York, Estados Unidos',ponto:[-74,40.7],mapa:[[78,22],[46,25],[53,32],[-122.4,37.8]],liga:'sai',d:'De Lindbergh à inteligência artificial: a lista da revista Time como mapa do poder, com petróleo, revoluções, Milton Santos e IA na escola.'},
 {id:'rio-nilo',video:'m0HP-XVt4P8',fala:'R|Norte não é subida, menino! O rio desce.',t:'Rio Nilo: quem manda na água?',tema:'mundo',lugar:'Nilo Azul, Etiópia',ponto:[35.1,11.2],mapa:[[32.5,15.6],[32.9,24.1],[31.2,30]],liga:'rota',d:'A cobrança de US$ 22,5 bilhões, a barragem do Renascimento, o acordo de 1959 e a lição de Itaipu: hidropolítica na prática.'},
 {id:'brasil-em-15-cidades',video:'SwhlBN0iKU0',fala:'L|Tanto Brasil e todo mundo no mesmo cantinho?',t:'O Brasil espremido em 15 cidades',tema:'povo',lugar:'São Paulo, Brasil',ponto:[-46.63,-23.55],mapa:[[-43.2,-22.9],[-47.9,-15.8],[-38.5,-3.7],[-38.5,-12.97],[-60,-3.1],[-49.25,-16.7]],d:'Um quinto dos brasileiros vive em 15 municípios: êxodo rural, metrópoles, cidades médias e densidade.'},
 {serie:'relevo',id:'relevo-centro-sudeste',fala:'L|Se eu correr até Santos, ganho praia?',t:'Do Pantanal ao mar',tema:'terra',lugar:'Corumbá a Santos',ponto:[-48.44,-22.9],mapa:[[-57.65,-19], [-54.6,-20.5], [-48.44,-22.9], [-46.63,-23.55], [-46.33,-23.95]],liga:'rota',d:'O corte de Corumbá a Santos: planície, cuesta, depressão e Serra do Mar. No fim, a turma joga a fase 1 da Corrida do Relevo.'},
 {serie:'relevo',id:'relevo-nordeste',fala:'R|Fui fundo do mar antes de virar serra, menino.',t:'Da chapada ao Recife',tema:'terra',lugar:'Floriano a Recife',ponto:[-38.3,-8],mapa:[[-43,-6.8], [-40.45,-7.45], [-38.3,-8], [-36,-8.3], [-34.9,-8.05]],liga:'rota',d:'Araripe, Sertão, Borborema e tabuleiros em 945 km, e por que o relevo não explica a seca sozinho.'},
 {serie:'relevo',id:'relevo-cerrado',fala:'R|Mais de 1 bilhão de anos. Respeita, menino!',t:'Da chapada ao Araguaia',tema:'terra',lugar:'Norte de Goiás',ponto:[-48.3,-13.9],mapa:[[-47.5,-14], [-48.3,-13.9], [-49.1,-14.5], [-50.2,-13.3], [-50.7,-13]],liga:'rota',d:'Chapada dos Veadeiros, nascentes, voçorocas e a planície do Araguaia em um corte de 500 km.'},
 {serie:'relevo',id:'relevo-sul',fala:'L|Bah, esse vento vai levar meu óculos!',t:'Do pampa aos cânions',tema:'terra',lugar:'Uruguaiana a Torres',ponto:[-53.8,-29.7],mapa:[[-57.07,-29.76], [-55.79,-29.78], [-53.8,-29.7], [-51.18,-29.17], [-49.73,-29.34]],liga:'rota',d:'Coxilhas, arenização, Serra Geral, Itaimbezinho e o litoral de Torres.'},
 {serie:'relevo',id:'relevo-amazonia',fala:'L|Novecentos quilômetros no plano e agora isso?',t:'Do Amazonas ao Pico da Neblina',tema:'terra',lugar:'Manaus ao Pico da Neblina',ponto:[-62.92,-0.97],mapa:[[-60.05,-3.1], [-60.95,-2.6], [-62.92,-0.97], [-65.02,-0.41], [-66, 0.8]],liga:'rota',d:'Várzea, igapó, terra firme, solos e o ponto mais alto do Brasil.'},
 {id:'guerra-dos-chips',fala:'R|O chip vem do quartzo, menino. É da minha família!',t:'A guerra dos chips',tema:'mundo',lugar:'Taiwan',ponto:[121,23.8],mapa:[[-98,39],[5.3,52],[104,35],[-51.2,-30]],liga:'sai',video:'figNv3L1p0U',d:'Por que Estados Unidos e China brigam por uma plaquinha de silício, e onde o Brasil entra nisso.'},
 {id:'rio-paraguai-cheia',fala:'L|Nasce no Brasil? Então foi a gente que mandou a água?',t:'O rio Paraguai bateu o recorde',tema:'terra',lugar:'Assunção, Paraguai',ponto:[-57.64,-25.28],mapa:[[-56.5,-14.6],[-57.6,-18.5],[-57.64,-25.28],[-58.6,-27.3],[-58.4,-34.2]],liga:'rota',video:'61oAOXkNcUI',d:'A cheia de 2026, a planície de inundação, o Pantanal, a bacia Platina e o El Niño.'},
 {id:'cerrado-encolhe',fala:'R|Cair não é parar, menino. E respeita a raiz!',t:'O Cerrado está sumindo?',tema:'terra',lugar:'Goiás, Brasil',ponto:[-49.2,-16],mapa:[[-45.3,-6],[-48.3,-10.2],[-44.5,-8.5],[-45,-12.1]],liga:'sai',video:'oOy3l-XBfEQ',d:'O desmatamento caiu, mas o bioma ainda encolhe: solos, águas, Matopiba e Código Florestal.'},
 {id:'cuba-ataque-fidel',fala:'R|1959? Menino, eu já tinha até rachadura!',t:'Cuba sob ataque: de Fidel até hoje',tema:'mundo',lugar:'Havana, Cuba',ponto:[-82.4,23.1],mapa:[[-77,38.9],[37.6,55.7]],liga:'sai',video:'b9-ucCvhyWg',d:'O ataque ao porto de Havana, a revolução de 1959, o governo Fidel e como a ilha está hoje.'},
 {id:'venezuela-democracia',fala:'R|Foi lâmpada por lâmpada, menino.',t:'Venezuela: como uma democracia se apaga',tema:'mundo',lugar:'Caracas, Venezuela',ponto:[-66.9,10.5],mapa:[[-60.7,2.8],[-74,40.7]],liga:'sai',video:'xuYSqKWtRe0',largo:1,d:'Petróleo, Punto Fijo, Caracazo, Chávez e os freios que foram soltos um a um.'},
 {id:'cuba-embargo',fala:'L|É tipo ter uma tomada só em casa!',t:'Cuba no escuro: o embargo explicado',tema:'mundo',lugar:'Cuba',ponto:[-79.5,22],mapa:[[-81.4,28],[-66.9,10.5]],liga:'sai',video:'kvFZm_3o4xA',d:'Embargo, bloqueio, Guerra Fria e por que a ilha está quase sem petróleo.'},
 {id:'terras-raras-minacu',fala:'L|No barro? Meu quintal é cheio de barro! Eu tô rico!',t:'Terras raras: o barro que vale bilhões',tema:'mundo',lugar:'Minaçu, Goiás',ponto:[-48.2,-13.5],mapa:[[110,33],[-98,39]],liga:'sai',video:'jnKjIca6Gu8',d:'Por que Estados Unidos e China disputam o barro de uma cidade goiana.'},
 {id:'concentracao-populacional-de-goias',fala:'R|O resto do estado tem espaço de sobra, menino.',t:'Metade de Goiás mora em só 9 cidades',tema:'povo',lugar:'Goiânia, Goiás',ponto:[-49.25,-16.7],mapa:[[-47.9,-15.8],[-50.9,-17.8],[-48.95,-16.33]],video:'dD2jDTogP1A',d:'Os 246 municípios no mapa, a metrópole de Goiânia e o rio Meia Ponte.'},
 {id:'estreito-de-ormuz',fala:'L|Tão longe e mexe até no preço do pão?',t:'Estreito de Ormuz',tema:'mundo',lugar:'Golfo Pérsico',ponto:[56,26.5],mapa:[[104,1],[121,31]],liga:'rota',video:'NV_I4IWS_vE',d:'Como uma passagem de 39 km mexe com o petróleo, o adubo e o preço da comida.'},
 {id:'rios-voadores',fala:'L|Um rio em cima da minha cabeça? Cadê?',t:'Rios Voadores',tema:'clima',lugar:'Amazônia',ponto:[-60,-3],mapa:[[-72,-10],[-58,-20],[-49,-16],[-47,-23]],liga:'rota',video:'cfGkMk3NplI',d:'Como a Amazônia ajuda a levar chuva para o Centro-Oeste, o Sudeste e o Sul.'},
 {id:'onu',fala:'R|Um só país do Conselho pode dizer não.',t:'ONU: quem vai liderar o mundo?',tema:'mundo',lugar:'Nova York, Estados Unidos',ponto:[-74,40.7],mapa:[[37,55],[2,48],[-49,-16]],liga:'sai',video:'gkj0F_Cz5Mc',d:'Conselho de Segurança, veto e a escolha do Secretário-Geral.'},
 {id:'goias-caixa-dagua',fala:'R|Dois pingos vizinhos, dois mares diferentes.',t:'Goiás, a caixa-d’água do Brasil',tema:'terra',lugar:'Planalto Central',ponto:[-49,-16],mapa:[[-48,-1],[-58,-34],[-36,-10]],liga:'sai',video:'kXerwbk4olo',d:'A gota que cai em Goiás pode ir para o Pará, a Argentina ou o São Francisco.'},
 {id:'el-nino',fala:'L|O mar esquenta lá e chove aqui?',t:'El Niño',tema:'clima',lugar:'Oceano Pacífico',ponto:[-120,0],mapa:[[-85,-2],[-160,0]],video:'i-4YA5J07Ms',d:'Por que o mesmo mar que alaga o Sul seca o Norte do Brasil.'},
 {id:'solsticio',fala:'L|Coitado do Papai Noel, de casaco no calor!',t:'Solstício e Papai Noel',tema:'clima',lugar:'Lapônia, Finlândia',ponto:[25.7,66.5],mapa:[[-49,-16.7]],liga:'sai',video:'lvJpdYEQFPU',d:'Por que o Natal é no calor aqui e na neve lá: a inclinação da Terra explica.'},
 {id:'deserto-de-lava',fala:'R|Eu lembro desse tempo. Era quente!',t:'Deserto de Lava',tema:'terra',lugar:'Sul do Brasil',ponto:[-52,-27],mapa:[[-49,-22],[-56,-23],[-57,-29]],d:'Dunas, derrames de lava, terra roxa e o Aquífero Guarani.'},
 {id:'tupi-que-a-gente-fala',fala:'L|Pipoca é tupi? Então eu falo tupi!',t:'O tupi que a gente fala',tema:'povo',lugar:'Litoral do Brasil',ponto:[-46,-24],mapa:[[-43,-23],[-67,0],[-49,-25]],video:'E6S_aupETl8',d:'Da pipoca ao Ipanema: a herança indígena na mesa, no mapa e na conversa.'},
 {id:'onda-e-ilha-de-calor',fala:'L|Meu pelo não aguenta essa cidade!',t:'Onda de calor ou ilha de calor?',tema:'clima',lugar:'Goiânia, Goiás',ponto:[-49.4,-17],mapa:[],video:'5DrlT8FYBlI',d:'Dois fenômenos que fazem a cidade ferver, quem mais sofre e o que dá para fazer.'},
 {id:'escala-6x1',fala:'R|Descanso também tem história.',t:'O fim da escala 6x1',tema:'mundo',lugar:'Brasil',ponto:[-47.9,-15.8],mapa:[[-19,65],[-2,54]],video:'7b7DJ8Jiw0Q',largo:1,d:'A nova regra, a história da jornada de trabalho e os dois lados do debate.'}
];
/* VÍDEOS CURTOS do canal, sem aula ainda: [código, título] */
const VIDEOS=[
 ['OS8h7jEpynk','Limite, divisa ou fronteira?'],
 ['c3F1UOSQHQQ','Estações do ano'],
 ['sXk5zt8mxVU','O tamanho real dos continentes'],
 ['xLhcQSMninI','De onde vem o sal do mar?'],
 ['QjenxOURCAY','Mata ciliar ou mata de galeria?'],
 ['ywVIOHjEBMg','Teorias demográficas'],
 ['r_YxXA6Z7jM','Conceitos da Geografia'],
 ['NZC-12I84CU','100 anos de Milton Santos'],
 ['eyZ5Il6NIbU','Onde ficam as Américas?'],
 ['T0J7snFsAxI','Pontos cardeais na prática']
];
