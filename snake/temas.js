/* OS 25 MUNDOS DO SNAKE MAIS GEO
   Cada linha é uma pergunta:  Pergunta | certa | errada | errada | explicação
   São 20 por mundo, em ordem: 4 de cada nível (Começando, Fácil, Médio, Difícil, Desafio).
   O jogo embaralha as respostas sozinho.
   v = pedaço do mapa que vira tabuleiro; i = ícone (icones.js); a = aulas do site sugeridas no fim.
   No mundo "capitais", a linha começa com o código do IBGE do estado que fica em destaque. */
const V={mundo:[-170,-58,180,80],brasil:[-75,-34.5,-33.5,6],america:[-130,-56,-30,60],europa:[-24,34,50,71],africa:[-20,-36,54,38],asia:[40,-48,180,65],sul:[-83,-56,-33,13]};
const NIVEIS=['Começando','Fácil','Médio','Difícil','Desafio'];
const MUNDOS=[
{id:'cartografia',t:'Cartografia',d:'Mapas, escalas e projeções',i:'bussola',v:'mundo',a:['estreito-de-ormuz'],q:`
Para que serve a legenda do mapa?|Explicar cores e símbolos|Indicar a direção do norte|Relacionar mapa e distância real|Sem a legenda, ninguém sabe o que cada cor significa. A distância é assunto da escala.
Em que lado do céu o Sol aparece de manhã?|Leste|Oeste|Norte|Ele nasce para os lados do leste. O ponto exato muda um pouco ao longo do ano.
Qual linha separa os hemisférios Norte e Sul?|Equador|Greenwich|Trópico de Capricórnio|O Equador é o paralelo de latitude 0°.
O que a rosa dos ventos indica no mapa?|As direções|As distâncias|As altitudes|Ela mostra norte, sul, leste, oeste e os pontos entre eles.
O que o Meridiano de Greenwich marca?|A longitude 0°|A latitude 0°|A longitude 180°|Ele divide a Terra em leste e oeste e serve de base para os fusos horários.
Quais linhas medem a latitude?|Paralelos|Meridianos|Isotermas|A latitude vai de 0°, no Equador, a 90°, nos polos.
Um mapa que mostra rios, montanhas e planícies é…|físico|político|temático de população|O político mostra países, estados e cidades. O demográfico mostra a população.
O GPS calcula a sua posição usando…|satélites|antenas de celular|radares em terra|O aparelho compara o sinal de pelo menos quatro satélites.
Na escala 1:100.000, 1 cm no mapa vale quanto no terreno?|1 km|100 m|10 km|São 100.000 cm, que dão 1.000 metros, ou 1 km.
Qual escala mostra mais detalhes?|1:5.000|1:50.000|1:500.000|Quanto menor o número depois dos dois pontos, maior a escala e o nível de detalhe.
O que as curvas de nível ligam?|Pontos de mesma altitude|Pontos de mesma pressão|Pontos de mesma temperatura|Curvas bem juntas indicam terreno íngreme.
Quantos graus tem cada fuso horário teórico?|15°|12°|24°|A Terra gira 360° em 24 horas. 360 dividido por 24 dá 15.
Na projeção de Mercator, a Groenlândia parece…|muito maior do que é|muito menor do que é|do tamanho certo, mas torta|A África é cerca de 14 vezes maior, mas no Mercator as duas parecem próximas em tamanho.
A projeção de Peters preserva melhor…|a proporção das áreas|o formato dos continentes|os ângulos e as direções|Ela deforma os contornos, mas compara tamanhos corretamente.
São 12h em Londres (fuso 0). Que horas são em Brasília (fuso −3)?|9h|15h|10h|Brasília está a oeste, por isso o relógio marca 3 horas a menos.
Duas cidades estão a 4 cm no mapa, em escala 1:2.000.000. Qual é a distância real?|80 km|8 km|40 km|4 vezes 2.000.000 dá 8.000.000 cm, ou 80 km.
Por que nenhum mapa-múndi plano é perfeito?|Não dá para achatar a esfera sem deformar|Os satélites não enxergam os polos|A escala muda conforme o país|Toda projeção sacrifica alguma coisa: forma, área, distância ou direção.
Um mapa com o Sul para cima está errado?|Não, a orientação é uma convenção|Sim, o norte magnético fica em cima|Sim, só o norte pode ficar no alto|No espaço não há “em cima”. Pôr o norte no alto é um costume, não uma regra da natureza.
Um mapa aumenta o tamanho dos países conforme a população. Como ele se chama?|Anamorfose|Mapa coroplético|Carta topográfica|A anamorfose deforma a área de propósito para mostrar um dado.
Avião e satélite registram a Terra sem tocar nela. Que técnica é essa?|Sensoriamento remoto|Geoprocessamento|Levantamento topográfico|Os sensores captam a energia refletida ou emitida pela superfície.`},
{id:'planeta',t:'Planeta Terra',d:'Movimentos e estrutura',i:'terra',v:'mundo',a:['solsticio'],q:`
Quanto tempo a Terra leva para girar em torno de si mesma?|Cerca de 24 horas|Cerca de 12 horas|Cerca de 27 dias|É a rotação, que faz o dia e a noite.
Qual movimento da Terra dura cerca de um ano?|Translação|Rotação|Precessão|É a volta em torno do Sol. Ela leva 365 dias e quase 6 horas.
Qual é a camada mais externa e sólida da Terra?|Crosta|Manto superior|Núcleo externo|Vivemos sobre a crosta. Abaixo dela vêm o manto e o núcleo.
O que cobre a maior parte da superfície da Terra?|Água|Gelo|Terra firme|Cerca de 71% da superfície é coberta por oceanos e mares.
O que causa as estações do ano?|A inclinação do eixo da Terra|A distância entre a Terra e o Sol|A velocidade de rotação da Terra|O eixo tem cerca de 23,5° de inclinação. Cada hemisfério recebe mais luz em uma época do ano.
Quando é verão no Brasil, que estação é na Finlândia?|Inverno|Outono|Primavera|As estações são opostas nos hemisférios Norte e Sul.
Para que existe o ano bissexto?|Compensar as quase 6 horas que sobram|Compensar 1 hora que falta por mês|Ajustar o calendário às fases da Lua|Quatro anos com 6 horas a mais dão um dia inteiro: 29 de fevereiro.
Em que camada da atmosfera acontecem as nuvens e a chuva?|Troposfera|Estratosfera|Mesosfera|É a camada mais próxima do chão, onde nós respiramos.
No equinócio, dia e noite têm…|quase a mesma duração|a maior diferença do ano|12 minutos de diferença por mês|Isso ocorre em março e em setembro.
No solstício de verão, acontece…|o dia mais longo do ano|o dia mais curto do ano|dia e noite com a mesma duração|É quando aquele hemisfério recebe luz por mais tempo.
De que é feito principalmente o núcleo da Terra?|Ferro e níquel|Silício e alumínio|Magnésio e silício|A parte externa do núcleo é líquida e a interna é sólida, por causa da pressão.
Onde fica a camada de ozônio?|Na estratosfera|Na troposfera|Na termosfera|Ela filtra boa parte da radiação ultravioleta do Sol.
Por que faz mais calor perto do Equador?|O Sol incide de forma mais direta|O Equador fica mais perto do Sol|Os dias são mais longos o ano todo|Perto dos polos os raios chegam inclinados e se espalham por uma área maior.
O que gera o campo magnético da Terra?|O ferro líquido do núcleo externo|O ferro sólido do núcleo interno|As correntes de magma da crosta|O metal em movimento funciona como um dínamo gigante e ajuda a nos proteger do vento solar.
A Terra está mais perto do Sol em janeiro. O que isso mostra?|A distância não explica as estações|O verão ocorre quando ela se aproxima|A órbita da Terra é um círculo perfeito|Em janeiro é inverno no hemisfério Norte. Quem manda é a inclinação do eixo.
O que causa as marés?|A atração da Lua e do Sol|Os ventos e as correntes marítimas|A rotação do núcleo da Terra|A Lua tem o maior efeito, porque está bem mais perto.
Qual região vê o Sol à meia-noite em parte do ano?|Dentro dos círculos polares|Entre os trópicos|Entre os trópicos e os círculos polares|Com o eixo inclinado, os polos ficam iluminados o dia inteiro no verão.
Se o eixo da Terra não fosse inclinado, o que sumiria?|As estações do ano|O dia e a noite|Os fusos horários|O dia e a noite dependem da rotação. As estações dependem da inclinação.
Por que vemos sempre o mesmo lado da Lua?|Ela gira em si no tempo da volta à Terra|Ela não gira em torno de si mesma|Ela gira em si a cada 24 horas|A rotação e a órbita da Lua duram o mesmo tempo, cerca de 27 dias.
Como sabemos que há camadas dentro da Terra, se ninguém foi lá?|Pelas ondas dos terremotos|Pelas perfurações até o manto|Pelas imagens de satélite|As ondas sísmicas mudam de velocidade e de direção conforme o material.`},
{id:'geologia',t:'Geologia e Tectonismo',d:'Placas, rochas e vulcões',i:'vulcao',v:'mundo',a:['deserto-de-lava','terras-raras-minacu'],q:`
Como se chamam os grandes blocos que formam a crosta?|Placas tectônicas|Escudos cristalinos|Bacias sedimentares|Elas flutuam sobre o manto e se movem alguns centímetros por ano.
O que sai de um vulcão em erupção?|Lava, gases e cinzas|Magma, sal e petróleo|Lava, calcário e carvão|Dentro da Terra o material se chama magma. Na superfície, lava.
Como se chama o antigo continente único?|Pangeia|Gondwana|Laurásia|Ele começou a se separar há cerca de 200 milhões de anos.
Terremotos no fundo do mar podem causar…|tsunami|maré alta|ressaca|O movimento do fundo empurra a água e forma ondas enormes na costa.
Qual rocha se forma quando a lava esfria?|Basalto|Granito|Gnaisse|O basalto esfria na superfície. O granito esfria devagar, dentro da crosta. O gnaisse é metamórfico.
Em qual tipo de rocha é mais comum achar fósseis?|Sedimentar|Magmática|Metamórfica|Os restos são cobertos por camadas de areia e lama, sem o calor que os destruiria.
Por que o Brasil tem poucos terremotos fortes?|Está no interior de uma placa|Está na borda de uma placa antiga|Está sobre duas placas que se afastam|Os tremores mais fortes acontecem nas bordas das placas.
O que mede a escala Richter?|A energia do terremoto|Os estragos do terremoto|A duração do terremoto|Hoje os cientistas usam mais a escala de magnitude de momento, com a mesma ideia.
O que é o Círculo de Fogo do Pacífico?|Área com muitos vulcões e terremotos|Área de águas quentes do El Niño|Área de vulcões já extintos|Ele contorna o Pacífico, onde várias placas se encontram.
O calcário virou mármore. Que tipo de rocha é o mármore?|Metamórfica|Sedimentar|Magmática|Calor e pressão transformam a rocha sem derretê-la.
De que encontro de placas nasceu a Cordilheira dos Andes?|Nazca e Sul-Americana|Pacífico e Sul-Americana|Nazca e Africana|A placa de Nazca mergulha sob a Sul-Americana e o continente se dobra.
De qual rocha vem a terra roxa, boa para o café?|Basalto|Arenito|Gnaisse|O ferro do basalto dá a cor vermelha. “Roxa” veio do italiano “rossa”.
O que acontece quando duas placas se afastam no oceano?|Surge crosta nova|A crosta antiga é destruída|Uma placa mergulha sob a outra|O magma sobe e forma uma dorsal. É assim que o Atlântico continua crescendo.
A falha de San Andreas é um limite em que as placas…|deslizam lado a lado|se afastam|se chocam de frente|É um limite transformante, na Califórnia, com muitos terremotos.
Há basaltos iguais no Sul do Brasil e na Namíbia. O que explica isso?|Os continentes já estiveram unidos|Os dois lugares têm a mesma latitude|Um mesmo vulcão espalhou lava pelo mar|A lava saiu quando o Gondwana estava se partindo, há cerca de 134 milhões de anos.
Por que o Havaí tem vulcões no meio de uma placa?|Fica sobre um ponto quente|Fica no encontro de duas placas|Fica sobre uma dorsal oceânica|O calor sobe do manto em um lugar fixo e a placa passa por cima.
Em camadas de rocha sem dobras, a mais antiga é…|a de baixo|a de cima|a do meio|É como uma pilha de livros: o primeiro fica embaixo.
Por que o Himalaia ainda cresce?|A placa Indiana segue empurrando a Euroasiática|A placa de Nazca mergulha sob a Euroasiática|As placas Indiana e Euroasiática se afastam|São dois blocos continentais em choque, por isso a crosta se dobra e sobe.
O Brasil tem muitos escudos cristalinos antigos. O que é comum achar neles?|Minério de ferro e ouro|Petróleo e gás natural|Carvão mineral e sal-gema|Petróleo, gás e carvão são típicos de bacias sedimentares.
Por que as terras raras têm esse nome, se não são tão raras?|São difíceis de separar|São encontradas só na China|São radioativas e perigosas|São 17 elementos, em geral misturados e em baixa concentração no solo e na rocha.`},
{id:'relevo',t:'Relevo',d:'Formas e agentes do relevo',i:'montanha',v:'sul',a:['deserto-de-lava'],q:`
Qual forma de relevo é baixa e quase plana?|Planície|Planalto|Chapada|Nas planícies, o acúmulo de sedimentos é maior que o desgaste.
Qual é a montanha mais alta do mundo acima do mar?|Everest|K2|Aconcágua|Tem cerca de 8.849 metros e fica entre o Nepal e a China.
O que é erosão?|Desgaste e transporte do solo e das rochas|Depósito de sedimentos trazidos pela água|Quebra da rocha sem sair do lugar|Água, vento, gelo e ação humana podem causar erosão.
O planalto é uma área…|elevada, com topo irregular ou plano|baixa, que recebe muitos sedimentos|mais baixa que tudo ao redor|Nos planaltos o desgaste é maior que o acúmulo de sedimentos.
Qual é o ponto mais alto do Brasil?|Pico da Neblina|Pico 31 de Março|Pico da Bandeira|Tem 2.995 m e fica no Amazonas, perto da Venezuela.
Onde fica a maior planície alagável do Brasil?|No Pantanal|Na Ilha do Bananal|No litoral do Rio Grande do Sul|Os rios da bacia do Paraguai transbordam na cheia.
O que é sedimentação?|Depósito de material trazido pela água ou vento|Retirada de material pela água ou vento|Transformação da rocha por calor e pressão|É o fim da viagem do sedimento que a erosão arrancou.
O que protege uma encosta do deslizamento?|A vegetação|O corte reto do barranco|O aterro com entulho|As raízes seguram o solo e as folhas diminuem o impacto da chuva.
Quais são os agentes internos do relevo?|Tectonismo e vulcanismo|Intemperismo e erosão|Vulcanismo e geleiras|Os internos criam o relevo. Os externos, como chuva e vento, esculpem.
O que é intemperismo?|Quebra ou alteração da rocha no lugar|Transporte dos sedimentos pelo rio|Acúmulo de sedimentos na planície|A rocha se desfaz por calor, água e seres vivos. Quando o material é levado, já é erosão.
Vales em forma de “U” costumam ser feitos por…|geleiras|rios de planalto|ventos do deserto|O gelo raspa o fundo e os lados. O rio tende a cavar um “V”.
O que é uma voçoroca?|Grande abertura no solo feita pela erosão|Vale fundo aberto por uma geleira|Buraco em rocha calcária, com caverna|Ela cresce quando a água escorre em solo sem proteção e chega ao lençol freático.
As chapadas do Brasil central têm topo plano e bordas…|íngremes|suaves e arredondadas|em degraus feitos por geleiras|Um exemplo é a Chapada dos Guimarães, em Mato Grosso.
Por que o Brasil não tem montanhas como os Andes?|O relevo é antigo e muito desgastado|O relevo é novo e ainda não se ergueu|O país está na borda de uma placa|Sem choque recente de placas, a erosão teve milhões de anos para rebaixar o terreno.
O que são mares de morros?|Morros arredondados do leste do Brasil|Morros de topo plano do Centro-Oeste|Dunas do litoral do Nordeste|São típicos da Mata Atlântica e o calor úmido ajuda a arredondar as formas.
Uma encosta íngreme de um lado e suave do outro, em rochas de resistência diferente, é…|uma cuesta|uma chapada|uma escarpa de falha|A camada mais dura sustenta o topo. Há exemplos no interior de São Paulo.
Na classificação de Jurandyr Ross, qual unidade foi destacada junto de planaltos e planícies?|Depressões|Chapadas|Montanhas|Ross usou imagens de radar do projeto RadamBrasil e contou 28 unidades de relevo.
Uma área abaixo do nível do mar, como a do Mar Morto, é uma depressão…|absoluta|relativa|periférica|A relativa é mais baixa que o entorno, mas ainda fica acima do nível do mar.
A Serra do Mar é, na verdade, a borda de um planalto. Por isso é chamada de…|escarpa|cordilheira|cuesta|Quem sobe do litoral para São Paulo vence o paredão e chega ao planalto.
Em uma cidade, bairros em encosta sofrem mais deslizamentos. A causa principal é…|a ocupação sem infraestrutura em área de risco|a chuva mais forte nos bairros altos|a presença de rocha dura no subsolo|Chuva forte existe em muitos lugares. O desastre vem quando ela encontra moradia vulnerável.`},
{id:'clima',t:'Climatologia',d:'Tempo, clima e atmosfera',i:'clima',v:'mundo',a:['el-nino','rios-voadores','onda-e-ilha-de-calor'],q:`
“Hoje está chovendo.” Essa frase fala de…|tempo|clima|estação do ano|Tempo é o momento. Clima é o padrão observado ao longo de cerca de 30 anos.
O que mede o termômetro?|Temperatura|Umidade do ar|Pressão do ar|A chuva é medida pelo pluviômetro e o vento, pelo anemômetro.
Quanto mais alto o lugar, a temperatura geralmente…|diminui|aumenta|fica igual|Em média, cai cerca de 6,5 °C a cada mil metros.
Qual clima é quente e chove o ano quase todo?|Equatorial|Tropical|Subtropical|É o clima da Amazônia, da bacia do Congo e de parte da Indonésia.
O que o pluviômetro mede?|A quantidade de chuva|A umidade do ar|A pressão do ar|O resultado sai em milímetros. 1 mm equivale a 1 litro de água por metro quadrado.
O centro da cidade fica mais quente que o campo ao lado. Isso é…|ilha de calor|onda de calor|inversão térmica|Asfalto e concreto guardam calor. Onda de calor são vários dias quentes em uma área grande.
O encontro de uma massa de ar frio com uma de ar quente forma…|uma frente|um ciclone|uma brisa|Se o ar frio avança, é frente fria. É comum chover na passagem.
Qual região do Brasil tem clima subtropical na maior parte?|Sul|Sudeste|Centro-Oeste|As estações são bem marcadas e as massas de ar frio chegam com força.
O que é o El Niño?|Aquecimento anormal do Pacífico equatorial|Resfriamento anormal do Pacífico equatorial|Aquecimento anormal do Atlântico tropical|Ele muda ventos e chuvas em várias partes do planeta.
Em anos de El Niño, o Sul do Brasil costuma ter…|mais chuva|menos chuva|chuva dentro da média|Já parte do Norte e do Nordeste tende a ficar mais seca.
Do que é feito um rio voador?|Vapor de água levado pelo vento|Gotas de chuva levadas pelas nuvens|Água evaporada das represas|A Floresta Amazônica devolve umidade ao ar e ajuda a levar chuva para longe.
Cidades longe do mar têm maior diferença entre calor e frio. Que efeito é esse?|Continentalidade|Maritimidade|Altitude|A água esquenta e esfria devagar. Longe dela, a temperatura varia mais.
Chuva que cai quando o ar úmido sobe uma serra é…|orográfica|convectiva|frontal|Também se chama chuva de relevo e é comum na Serra do Mar.
Qual corrente fria ajuda a formar o deserto do Atacama?|Humboldt|Benguela|Falklands|A água fria evapora pouco. Os Andes ainda barram a umidade que vem do leste.
Um climograma tem barras e uma linha. O que elas mostram?|Barras: chuva; linha: temperatura|Barras: temperatura; linha: chuva|Barras: chuva; linha: umidade|Juntas, elas permitem reconhecer o tipo de clima.
O ar parado sobre o interior impede a chegada de frentes frias. Isso se chama…|bloqueio atmosférico|inversão térmica|zona de convergência|É uma causa comum das ondas de calor no Brasil.
Por que os grandes desertos ficam perto de 30° de latitude?|O ar seco desce nessa faixa|O ar úmido sobe nessa faixa|O Sol fica a pino o ano todo|O ar que subiu no Equador desce ali, aquecido e seco. É a célula de Hadley.
Na inversão térmica, comum no inverno, a poluição…|fica presa perto do chão|sobe e se espalha no alto|é levada embora pela chuva|Uma camada de ar quente por cima funciona como tampa sobre o ar frio.
O que muda na La Niña em relação ao El Niño?|O Pacífico equatorial esfria|O Pacífico equatorial esquenta|O Atlântico Norte esfria|Os alísios ficam mais fortes e o Sul do Brasil tende a ter menos chuva.
O que faz os ventos se curvarem no hemisfério Sul para a esquerda?|A rotação da Terra|A translação da Terra|A inclinação do eixo|É o efeito Coriolis. No hemisfério Norte o desvio é para a direita.`},
{id:'hidrografia',t:'Hidrografia',d:'Rios, bacias e aquíferos',i:'agua',v:'sul',a:['rio-paraguai-cheia','goias-caixa-dagua'],q:`
Onde o rio começa?|Na nascente|Na foz|Na jusante|A foz é o fim, onde o rio encontra o mar, um lago ou outro rio.
Qual é o maior oceano do mundo?|Pacífico|Atlântico|Índico|Ele cobre cerca de um terço da superfície do planeta.
Um rio que deságua em outro é chamado de…|afluente|efluente|subterrâneo|O rio Negro, por exemplo, deságua no Amazonas.
A maior parte da água da Terra é…|salgada|doce em rios e lagos|doce em geleiras|Cerca de 97% está nos oceanos. Só uns 3% são de água doce.
O que é uma bacia hidrográfica?|Área drenada por um rio e seus afluentes|Área alagada por um rio na cheia|Área entre dois rios paralelos|A chuva que cai na área escoa para o mesmo rio principal.
Qual rio lança mais água no mar?|Amazonas|Congo|Nilo|A vazão dele é maior que a dos sete rios seguintes somados, em várias estimativas.
Que vegetação protege a margem do rio?|Mata ciliar|Mata de cocais|Mata de araucárias|As raízes seguram o barranco e evitam que a terra entupa o rio.
Rio que nunca seca é chamado de…|perene|intermitente|efêmero|O intermitente seca em parte do ano, como muitos rios da Caatinga.
O que é um aquífero?|Rocha com água nos poros e fraturas|Lago formado dentro de cavernas|Rio que corre embaixo da terra|Pense em uma esponja, não em uma piscina.
Onde está a maior parte da água doce do planeta?|Nas geleiras|No subsolo|Nos rios e lagos|Cerca de dois terços estão no gelo. Quase todo o resto é água subterrânea.
O rio São Francisco nasce em qual estado?|Minas Gerais|Bahia|Goiás|Ele nasce na Serra da Canastra e deságua entre Alagoas e Sergipe.
Rio de planalto, com quedas-d’água, é bom para…|gerar energia|navegar sem eclusas|formar planícies alagadas|O desnível move as turbinas. Rios de planície são melhores para navegar.
O Aquífero Guarani fica sob quais países?|Brasil, Argentina, Paraguai e Uruguai|Brasil, Argentina, Bolívia e Paraguai|Brasil, Argentina, Chile e Uruguai|Ele tem cerca de 1,2 milhão de km². A maior parte está no Brasil.
Por que o rio Negro e o Solimões demoram a se misturar?|Têm densidade, temperatura e velocidade diferentes|Têm a mesma densidade e temperatura|Um corre para leste e o outro para oeste|Eles correm lado a lado por alguns quilômetros perto de Manaus.
O que separa uma bacia hidrográfica de outra?|O divisor de águas|O leito maior do rio|A confluência|É a parte alta do terreno, como a cumeeira de um telhado.
Sem mata, a chuva passa a escorrer mais e infiltrar menos. O resultado é…|cheia maior e seca pior|cheia menor e seca pior|cheia maior e seca mais leve|A água chega ao rio de uma vez e falta depois, porque o subsolo não foi abastecido.
Por que o Mar de Aral quase secou?|Desvio dos rios para irrigação|Construção de um canal até o oceano|Queda natural das chuvas na região|Os rios Amu Daria e Sir Daria foram desviados para plantações, sobretudo de algodão.
Um pingo cai em Goiás e pode ir para o Pará ou para a Argentina. Por quê?|O estado tem divisores de grandes bacias|O estado tem uma única bacia que se divide|Os aquíferos levam a água para longe|Nascem ali rios das bacias do Tocantins, do Paraná e do São Francisco.
Pela lei brasileira, na falta de água, quem tem prioridade?|Pessoas e animais|Pessoas e lavouras|Hospitais e indústrias|É o que diz a Lei das Águas, a nº 9.433, de 1997.
Produzir 1 kg de carne gasta muita água, mesmo que ninguém a veja. Essa água é chamada de…|virtual|de reúso|residual|Conta a água da ração, do pasto e do processamento. Quem exporta carne exporta água.`},
{id:'biomas-mundo',t:'Biomas do Mundo',d:'As grandes paisagens naturais',i:'floresta',v:'mundo',a:['rios-voadores'],q:`
Em qual bioma vivem leões, girafas e zebras?|Savana|Estepe|Pradaria|A savana africana tem gramíneas e árvores espalhadas, com uma estação seca.
Qual paisagem tem pouquíssima chuva?|Deserto|Estepe|Savana|Em geral, são menos de 250 mm de chuva por ano.
Onde fica a floresta tropical mais extensa do mundo?|Na Amazônia|Na bacia do Congo|No Sudeste Asiático|Ela se espalha por nove territórios da América do Sul.
O cacto guarda água em qual parte?|No caule|Na raiz|Nas folhas|Os espinhos são folhas modificadas, que perdem pouca água.
A taiga é formada principalmente por…|pinheiros e outras coníferas|carvalhos e outras árvores de folha larga|gramíneas e arbustos baixos|Ela cobre áreas frias do Canadá, da Rússia e da Escandinávia.
Qual vegetação baixa cresce perto do Ártico?|Tundra|Taiga|Estepe|São musgos, liquens e arbustos, que crescem no curto verão.
O maior deserto quente do mundo é…|o Saara|o da Arábia|o Kalahari|Ele tem cerca de 9 milhões de km² e ocupa o norte da África.
As pradarias são formadas por…|gramíneas|coníferas|arbustos com espinhos|São campos usados para agricultura e criação de gado, como nos Estados Unidos.
Na floresta temperada, as árvores perdem folhas no outono. Elas são…|caducifólias|perenifólias|xerófitas|Perder as folhas economiza água e energia no inverno.
O Cerrado brasileiro se parece mais com qual bioma?|Savana|Pradaria|Floresta temperada|Os dois têm verão chuvoso, inverno seco e árvores espaçadas.
O que é permafrost?|Solo congelado por anos seguidos|Neve que derrete todo verão|Gelo que flutua no mar|Ele existe em partes da Sibéria, do Canadá e do Alasca.
Florestas tropicais têm solo naturalmente…|pobre, com nutrientes na camada de cima|fértil, com nutrientes no fundo|fértil, por causa das cinzas vulcânicas|A própria mata se alimenta das folhas que caem. Sem ela, a fertilidade some depressa.
Onde crescem oliveiras e videiras, com verão seco e inverno chuvoso?|No clima mediterrâneo|No clima subtropical|No clima temperado oceânico|Além do sul da Europa, aparece na Califórnia, no Chile e no sul da África.
A faixa entre o Saara e as savanas sofre com seca e desertificação. Qual é?|Sahel|Magreb|Chifre da África|Ela corta a África do Atlântico ao Mar Vermelho.
As estepes têm chuva…|pouca, entre a do deserto e a da pradaria|muita, parecida com a da savana|quase nenhuma, menor que a do deserto|São campos secos, como os da Ásia Central.
Qual fator mais define a distribuição dos biomas?|O clima|O tipo de rocha|A longitude|Temperatura e chuva determinam que plantas conseguem crescer.
Por que o derretimento do permafrost preocupa?|Libera metano e gás carbônico|Libera ozônio e oxigênio|Aumenta o reflexo da luz do Sol|Os gases reforçam o aquecimento, que derrete mais solo.
Subindo o Kilimanjaro, a vegetação muda de savana para gelo. Que fator explica?|A altitude|A latitude|A continentalidade|A montanha repete, em poucos quilômetros, a mudança que se vê do Equador aos polos.
Animais da Austrália são tão diferentes por causa…|do longo isolamento geográfico|do clima mais seco do planeta|da chegada recente à ilha|Separada há milhões de anos, a fauna evoluiu por conta própria. É o endemismo.
O deserto da Antártida é chamado assim porque…|quase não tem precipitação|quase não tem seres vivos|não tem água em nenhum estado|Deserto é questão de pouca chuva ou neve, não de calor. Ele é o maior do mundo.`},
{id:'biomas-brasil',t:'Biomas do Brasil',d:'Do Pampa à Amazônia',i:'folha',v:'brasil',uf:1,a:['cerrado-encolhe','rios-voadores','rio-paraguai-cheia'],q:`
Qual é o maior bioma do Brasil?|Amazônia|Cerrado|Mata Atlântica|Ela cobre perto de metade do país. O Cerrado vem em segundo.
Qual bioma alaga boa parte do ano e tem muitos jacarés e tuiuiús?|Pantanal|Amazônia|Pampa|Ele fica em Mato Grosso e Mato Grosso do Sul.
O mandacaru é uma planta de qual bioma?|Caatinga|Cerrado|Pantanal|É um cacto adaptado ao clima semiárido.
Em qual estado fica o Pampa brasileiro?|Rio Grande do Sul|Santa Catarina|Mato Grosso do Sul|São campos nativos, usados há séculos na pecuária.
Quantos biomas continentais o IBGE reconhece no Brasil?|6|5|7|Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa e Pantanal.
Qual bioma perdeu a maior proporção da vegetação original?|Mata Atlântica|Cerrado|Pampa|A ocupação começou pelo litoral, com pau-brasil, cana, café e cidades.
Qual bioma existe só no Brasil?|Caatinga|Pantanal|Mata Atlântica|O Pantanal segue por Bolívia e Paraguai. A Mata Atlântica, por Paraguai e Argentina.
Pequi, buriti e lobo-guará lembram qual bioma?|Cerrado|Caatinga|Pantanal|O lobo-guará ajuda a espalhar as sementes da lobeira.
Por que o Cerrado é a “floresta de cabeça para baixo”?|Tem raízes muito profundas|Tem árvores que perdem as folhas|Tem troncos tortos e casca grossa|As raízes buscam água no fundo do solo durante a seca.
Por que o Cerrado é o “berço das águas”?|Abriga nascentes de grandes bacias|Recebe mais chuva que a Amazônia|Tem os rios mais largos do país|Alimenta bacias como a do Tocantins, a do São Francisco e a do Paraná.
Plantas adaptadas à falta de água, como as da Caatinga, são…|xerófitas|higrófitas|halófitas|Elas têm espinhos, casca grossa ou folhas que caem na seca.
Qual ambiente costeiro é berçário de peixes e caranguejos?|Manguezal|Restinga|Costão rochoso|Ele vive na água salobra, onde o rio encontra o mar.
O Matopiba, frente de expansão da soja, avança sobre qual bioma?|Cerrado|Caatinga|Amazônia|O nome junta as siglas de Maranhão, Tocantins, Piauí e Bahia.
Para que se usa calcário no solo do Cerrado?|Corrigir a acidez|Repor o nitrogênio|Segurar a umidade|A calagem também fornece cálcio e magnésio às plantas.
Quem chamou de “domínios morfoclimáticos” as grandes paisagens do Brasil?|Aziz Ab’Sáber|Jurandyr Ross|Milton Santos|Ele juntou relevo, clima, vegetação, solo e água na classificação.
Áreas de transição entre biomas, como o Agreste e a Mata dos Cocais, reúnem…|características de mais de um domínio|espécies que não vivem nos vizinhos|só vegetação plantada pelo homem|Ab’Sáber chamou essas áreas de faixas de transição.
O que faz de um lugar um hotspot de biodiversidade?|Muitas espécies únicas e grande perda de habitat|Muitas espécies únicas e pouca ameaça|Poucas espécies e grande perda de habitat|No Brasil, Cerrado e Mata Atlântica estão nessa lista.
Fora da Amazônia Legal, qual é a reserva legal mínima em um imóvel rural?|20%|35%|80%|É a regra geral do Código Florestal, de 2012. Na floresta da Amazônia Legal são 80%.
O desmatamento anual caiu. O que se pode concluir?|A perda continua, em ritmo menor|A área de vegetação voltou a crescer|A perda parou naquele ano|Reduzir a velocidade não é parar. A área derrubada segue se somando.
Lixiviação é comum em solos tropicais. O que ela faz?|A água leva embora os nutrientes|A água acumula sais na superfície|O ferro forma uma crosta dura|É a lavagem do solo pela água da chuva que se infiltra.`},
{id:'ambiente',t:'Meio Ambiente',d:'Impactos e sustentabilidade',i:'recicla',v:'mundo',a:['onda-e-ilha-de-calor','cerrado-encolhe'],q:`
Transformar garrafa usada em produto novo é…|reciclar|reutilizar|reduzir|Reciclar economiza matéria-prima e reduz o lixo.
Dos três Rs, qual deve vir primeiro?|Reduzir|Reutilizar|Reciclar|Evitar o lixo gasta menos energia do que tratar dele depois.
Qual é uma fonte de energia limpa e renovável?|Solar|Gás natural|Carvão mineral|Carvão e petróleo são fósseis e liberam gás carbônico na queima.
A derrubada da vegetação de uma área é…|desmatamento|desertificação|assoreamento|Ela afeta o solo, a água, o clima e os animais.
Qual gás da queima de combustíveis mais intensifica o efeito estufa?|Gás carbônico|Metano|Óxido nitroso|Ele se acumula na atmosfera e retém mais calor.
O efeito estufa natural é…|necessário para a vida|causado só pela indústria|o mesmo que buraco na camada de ozônio|Sem ele, a média da Terra seria de cerca de 18 °C abaixo de zero. O problema é o exagero.
Para onde o lixo deve ir, segundo as normas brasileiras?|Aterro sanitário|Aterro controlado|Lixão a céu aberto|O aterro protege o solo e trata o chorume e os gases. O lixão não protege nada.
O que o plástico no mar vira com o tempo?|Microplástico|Matéria orgânica|Plástico biodegradável|Ele se quebra em pedaços minúsculos, que entram na cadeia alimentar.
O que é desenvolvimento sustentável?|Atender ao presente sem prejudicar o futuro|Preservar a natureza sem usar recursos|Crescer primeiro e recuperar depois|A ideia ficou conhecida no Relatório Brundtland, de 1987.
O que é chuva ácida?|Chuva com ácidos formados pela poluição|Chuva com excesso de gás ozônio|Chuva com fertilizantes das lavouras|Óxidos de enxofre e nitrogênio reagem com a água e danificam plantas e construções.
Qual acordo de 2015 trata do aquecimento global?|Acordo de Paris|Protocolo de Kyoto|Protocolo de Montreal|A meta é ficar bem abaixo de 2 °C e tentar limitar a 1,5 °C.
Fertilizante no lago faz as algas explodirem e o oxigênio cair. É a…|eutrofização|salinização|bioacumulação|Sem oxigênio, os peixes morrem.
O Protocolo de Montreal, de 1987, protegeu…|a camada de ozônio|a biodiversidade marinha|as florestas tropicais|Ele cortou os gases CFC e a camada vem se recuperando.
A pegada ecológica calcula…|a natureza necessária para manter um consumo|o carbono retirado do ar pelas florestas|a área de mata que cada país preserva|Ela mostra que países ricos, em média, usam muito mais recursos por pessoa.
O que é desertificação?|Perda de produtividade do solo em áreas secas|Avanço das dunas sobre as praias|Falta de chuva por alguns meses|Ela vem do clima e do mau uso do solo. No Brasil, atinge partes do Semiárido.
Que documento avalia os danos de uma grande obra antes da licença?|EIA-Rima|Plano diretor|Zoneamento agrícola|É o Estudo de Impacto Ambiental e seu relatório, em linguagem acessível.
Lixões e indústrias poluentes ficam mais perto de bairros pobres. O conceito é…|injustiça ambiental|gentrificação|passivo ambiental|Quem menos polui costuma sofrer mais. No caso de populações negras, fala-se em racismo ambiental.
A empresa se diz verde, mas só muda a embalagem. Isso é…|greenwashing|economia circular|certificação ambiental|É propaganda ambiental enganosa, a “lavagem verde”.
O que é logística reversa?|O fabricante recebe de volta o produto usado|O consumidor leva o lixo ao aterro|A loja vende o produto usado mais barato|No Brasil ela vale para pilhas, pneus, lâmpadas, eletrônicos e outros itens.
No mercado de carbono, quem emite acima do limite pode…|comprar créditos de quem emitiu menos|pagar para aumentar o limite de todos|transferir a emissão para o ano anterior|Um crédito equivale a uma tonelada de CO₂. Críticos dizem que isso pode adiar cortes reais.`},
{id:'populacao',t:'População',d:'Quantos somos e como vivemos',i:'pessoas',v:'mundo',a:['concentracao-populacional-de-goias'],q:`
Quem faz o Censo no Brasil?|IBGE|Ipea|Inep|O IBGE conta a população, em regra, a cada dez anos.
Quantas pessoas vivem no mundo, aproximadamente?|8 bilhões|6 bilhões|10 bilhões|A ONU estima que a marca foi atingida em novembro de 2022.
Qual é a região mais populosa do Brasil?|Sudeste|Nordeste|Sul|Ela reúne cerca de 4 em cada 10 brasileiros.
Qual é o país mais populoso do mundo?|Índia|China|Estados Unidos|Pelas estimativas da ONU, a Índia passou a China em 2023.
O que é densidade demográfica?|Habitantes por km²|Habitantes por município|Habitantes por domicílio|É a população dividida pela área.
Taxa de natalidade mede…|nascimentos|filhos por mulher|mortes de bebês|Em geral, é o número de nascidos vivos a cada mil habitantes por ano.
O que a pirâmide etária mostra?|População por idade e sexo|População por renda e idade|População por região e sexo|Base larga indica muitas crianças. Topo mais largo indica envelhecimento.
A média de filhos por mulher no Brasil, desde os anos 1960…|caiu muito|caiu pouco|ficou estável|Era de cerca de 6 e hoje está abaixo de 2.
Um país com muita gente e território enorme pode ser…|populoso e pouco povoado|povoado e pouco populoso|populoso e muito povoado|Populoso fala do total. Povoado fala da densidade. O Brasil é um exemplo.
Crescimento vegetativo é…|nascimentos menos mortes|nascimentos mais imigrantes|imigrantes menos emigrantes|A migração não entra nessa conta.
O que compõe o IDH?|Saúde, educação e renda|Saúde, emprego e segurança|Educação, renda e moradia|Usa expectativa de vida, escolaridade e renda por pessoa. Vai de 0 a 1.
Malthus dizia que a população cresceria mais que…|os alimentos|os empregos|as cidades|Ele escreveu em 1798 e não previu quanto a técnica elevaria a produção.
O que é o bônus demográfico?|Período com mais gente em idade de trabalhar|Período com mais crianças que adultos|Período com mais nascimentos que mortes|Há menos dependentes por trabalhador. É uma chance que não dura para sempre.
Na transição demográfica, o que cai primeiro?|A mortalidade|A natalidade|A expectativa de vida|Com vacina e saneamento, morre menos gente. A natalidade cai depois, e no intervalo a população dispara.
Para os reformistas, qual é a causa da pobreza?|A desigualdade|O excesso de filhos|A falta de terras férteis|Eles invertem Malthus: a miséria leva a famílias maiores, não o contrário.
Uma população envelhecida exige mais…|gastos com saúde e aposentadoria|vagas em creches e escolas|empregos para o primeiro trabalho|O Brasil está envelhecendo mais depressa do que os países europeus envelheceram.
Nascem 68 mil, morrem 136 mil e 245 mil saem do país. A população diminui…|313 mil|245 mil|177 mil|Perda natural de 68 mil mais a emigração de 245 mil dá 313 mil.
Uma cidade média tem renda alta, mas muitos pobres. Que índice mostra isso?|Gini|IDH|PIB por pessoa|O Gini mede a desigualdade: 0 é igualdade total e 1 é concentração máxima.
A política do filho único, na China, deixou como efeito…|envelhecimento e menos mulheres|envelhecimento e menos homens|população jovem e menos mulheres|Ela valeu até 2015. Hoje o país incentiva os nascimentos, e a população encolhe.
Por que a expectativa de vida média pode enganar?|Esconde diferenças entre grupos e bairros|Conta só quem chega aos 60 anos|Deixa de fora as mortes na infância|Na mesma cidade, bairros vizinhos podem ter anos de diferença.`},
{id:'migracoes',t:'Migrações',d:'Quem parte, quem chega e por quê',i:'mala',v:'mundo',a:['cuba-ataque-fidel','tupi-que-a-gente-fala'],q:`
Quem sai do seu país é, para ele, um…|emigrante|imigrante|refugiado|Imigrante é como o país que recebe chama quem entra.
A mudança do campo para a cidade é…|êxodo rural|migração pendular|migração de retorno|No Brasil, foi mais intensa entre as décadas de 1960 e 1980.
Quem foge de guerra ou perseguição pode pedir…|refúgio|naturalização|visto de trabalho|O refúgio é protegido por leis internacionais e pela lei brasileira.
Muitos imigrantes japoneses chegaram ao Brasil para trabalhar…|nas lavouras de café|nos engenhos de açúcar|nos seringais da Amazônia|O navio Kasato Maru chegou a Santos em 1908.
Morar em uma cidade e trabalhar em outra todo dia é migração…|pendular|sazonal|de retorno|Vai e volta como um pêndulo. É comum nas regiões metropolitanas.
Quem migra só na época da colheita faz migração…|sazonal|pendular|definitiva|Ela acompanha as estações ou as safras.
Dinheiro que o migrante manda para a família é…|remessa|repatriação|subsídio|Em alguns países, as remessas são uma parte importante da economia.
Como se chama a aversão a estrangeiros?|Xenofobia|Etnocentrismo|Nacionalismo|No Brasil, discriminação por procedência nacional é crime.
Venezuelanos entram no Brasil principalmente por qual estado?|Roraima|Amazonas|Acre|A cidade de Pacaraima fica na fronteira. De lá, muitos são levados a outros estados.
A saída de profissionais qualificados de um país é a…|fuga de cérebros|exportação de mão de obra|migração de retorno|O país de origem perde quem ajudou a formar.
Entre as décadas de 1950 e 1980, muitos nordestinos foram para…|o Sudeste|o Sul|o Centro-Oeste|Eles buscavam emprego na indústria e na construção e ajudaram a erguer São Paulo.
A vinda de africanos escravizados para o Brasil foi uma migração…|forçada|econômica|sazonal|Foram cerca de 5 milhões de pessoas, mais do que em qualquer outro país.
A diferença entre migrante econômico e refugiado é que o refugiado…|corre risco se voltar|saiu sem documentos|procura melhores salários|O refúgio exige temor de perseguição, guerra ou grave violação de direitos.
Fatores de repulsão são aqueles que…|empurram a pessoa para fora|atraem a pessoa para o destino|impedem a pessoa de partir|Guerra e desemprego empurram. Trabalho e segurança atraem.
O que é diáspora?|Povo espalhado que mantém laços de origem|Povo que se mistura e perde os laços|Povo nômade que muda a cada estação|Há a diáspora africana, a judaica, a libanesa e a haitiana, entre outras.
Nos anos 1970, gaúchos e paranaenses migraram para o Centro-Oeste atrás de…|terras para plantar|empregos na indústria|ouro nos garimpos|Foi a expansão da fronteira agrícola, com incentivo do governo.
Hoje, a maior parte dos refugiados do mundo é acolhida em…|países vizinhos e de renda baixa ou média|países ricos da Europa Ocidental|países ricos da América do Norte|Os dados da ONU mostram cerca de 7 em cada 10 em países vizinhos.
Pessoas que fogem de guerra sem cruzar a fronteira são…|deslocados internos|refugiados|asilados políticos|Elas continuam no próprio país e costumam ter menos proteção internacional.
Quem não é reconhecido como cidadão por país nenhum é…|apátrida|asilado|estrangeiro residente|Sem nacionalidade, fica difícil estudar, trabalhar e viajar. Os rohingyas são um exemplo.
Secas, enchentes e avanço do mar já fazem gente mudar. A lei internacional do refúgio…|não cita esses casos de forma clara|inclui esses casos desde 1951|deixa esses casos para a Justiça da ONU|A convenção de 1951 fala em perseguição, não em clima. Por isso há debate.`},
{id:'urbanizacao',t:'Urbanização',d:'Cidades, metrópoles e redes',i:'cidade',v:'brasil',uf:1,a:['concentracao-populacional-de-goias','onda-e-ilha-de-calor'],q:`
A maioria dos brasileiros vive…|em cidades|no campo|em áreas de fronteira|No Censo de 2022, cerca de 87% viviam em áreas urbanas.
Qual é a cidade mais populosa do Brasil?|São Paulo|Rio de Janeiro|Brasília|São mais de 11 milhões de habitantes só no município.
O centro histórico geralmente é a parte…|mais antiga da cidade|mais alta da cidade|mais populosa da cidade|Foi ali que a cidade começou.
Qual capital foi planejada e inaugurada em 1960?|Brasília|Goiânia|Belo Horizonte|O plano urbano é de Lúcio Costa e os prédios mais famosos, de Oscar Niemeyer.
Duas cidades crescem até se encostar. Isso é…|conurbação|metropolização|verticalização|É o caso de Goiânia e Aparecida de Goiânia.
Trocar casas por muitos prédios altos é…|verticalização|conurbação|gentrificação|Ela cabe mais gente no mesmo terreno, mas pede mais água, esgoto e rua.
Urbanização é quando a população urbana…|cresce mais que a rural|cresce no mesmo ritmo da rural|cresce, mas menos que a rural|Não basta a cidade crescer: a proporção de moradores urbanos precisa subir.
O Brasil ficou mais urbano que rural em qual década?|1960|1940|1980|O Censo de 1970 foi o primeiro a mostrar maioria urbana.
Um bairro popular é reformado, encarece e expulsa moradores antigos. É a…|gentrificação|favelização|verticalização|A palavra vem de “gentry”, a pequena nobreza inglesa.
O que é uma metrópole?|Cidade que influencia uma grande região|Cidade com mais de 1 milhão de habitantes|Cidade que é capital de estado|Ela concentra serviços, empresas e decisões que as outras cidades procuram.
Terrenos vazios guardados à espera de valorização são…|especulação imobiliária|função social da propriedade|expansão da zona rural|A cidade se espalha e o morador pobre vai para mais longe.
Quando se asfalta tudo, a água da chuva…|escorre depressa e alaga|infiltra mais e enche o aquífero|escorre devagar até o rio|É a impermeabilização. Parques e jardins ajudam a cidade a absorver a água.
O que significa macrocefalia urbana?|Uma cidade concentra demais população e serviços|Várias cidades médias dividem os serviços|A cidade cresce para cima, com muitos prédios|O resto da rede urbana fica fraco em comparação com a cidade principal.
Qual lei de 2001 criou regras para a cidade cumprir função social?|Estatuto da Cidade|Lei de Terras|Estatuto da Terra|Ele traz instrumentos como o IPTU progressivo e o plano diretor.
O plano diretor é obrigatório para cidades com mais de…|20 mil habitantes|50 mil habitantes|100 mil habitantes|Também vale para áreas metropolitanas e turísticas, entre outros casos.
O que é uma megacidade, segundo a ONU?|Cidade com mais de 10 milhões de habitantes|Cidade com mais de 1 milhão de habitantes|Cidade com bolsa de valores e sedes de empresas|Megacidade é tamanho. Cidade global é influência.
Nova York, Londres e Tóquio são cidades globais por causa…|do peso nas decisões da economia mundial|do número de habitantes|da função de capital de seus países|Elas reúnem bolsas, bancos e sedes de empresas. Nem toda cidade global é megacidade.
Milton Santos dizia que a cidade tem dois circuitos da economia. Quais?|Superior e inferior|Formal e informal|Central e periférico|O superior tem bancos e grandes empresas. O inferior, o pequeno comércio popular. Os dois se ligam.
A segregação socioespacial aparece quando…|a renda define onde cada grupo mora|os prédios ocupam o lugar das casas|duas cidades vizinhas se juntam|Condomínios fechados e periferias sem serviço são dois lados do mesmo processo.
Nas últimas décadas, quais cidades brasileiras cresceram em ritmo mais forte?|As médias|As metrópoles nacionais|As pequenas do interior|Indústrias e serviços se espalharam pelo interior, e as metrópoles desaceleraram.`},
{id:'agrario',t:'Espaço Agrário',d:'Campo, produção e terra',i:'trator',v:'brasil',uf:1,a:['cerrado-encolhe','estreito-de-ormuz'],q:`
Criar gado faz parte da…|pecuária|silvicultura|agricultura|A pecuária inclui bois, porcos, aves, ovelhas e outros animais.
Qual grão o Brasil mais exporta?|Soja|Milho|Café|O Brasil é o maior produtor e exportador de soja. A China é a principal compradora.
Agricultura feita pela própria família é a…|familiar|patronal|comercial|Ela emprega a maior parte de quem trabalha no campo brasileiro.
Levar água até a plantação é…|irrigação|drenagem|adubação|Ela permite plantar em lugares ou épocas de pouca chuva.
Uma propriedade rural muito grande é um…|latifúndio|minifúndio|módulo rural|Minifúndio é a propriedade pequena demais para sustentar bem uma família.
Plantar um só produto em área enorme é…|monocultura|policultura|rotação de culturas|Ela facilita as máquinas, mas favorece pragas e desgasta o solo.
Pecuária com o gado solto no pasto, em grande área, é…|extensiva|intensiva|semi-intensiva|Na intensiva há mais tecnologia e mais animais por área.
O que é reforma agrária?|Redistribuição de terras|Modernização das máquinas|Regularização de grandes fazendas|A Constituição prevê a desapropriação de terra que não cumpre sua função social.
O agronegócio envolve…|do adubo à venda no mercado|do plantio à colheita|só as grandes fazendas de exportação|Ele junta indústria, lavoura, transporte, crédito e comércio.
Trocar o tipo de cultura a cada safra na mesma área é…|rotação de culturas|consórcio de culturas|pousio|Isso ajuda a conservar o solo e a quebrar o ciclo das pragas.
O que foi a Revolução Verde?|Pacote de sementes, adubos e máquinas|Volta ao cultivo sem agrotóxicos|Distribuição de terras a camponeses|Desde os anos 1960 ela aumentou a produção, mas também a dependência de insumos.
Quem ocupa terra há anos sem ter o documento é…|posseiro|grileiro|arrendatário|O grileiro usa documento falso. O arrendatário paga para usar a terra.
A Lei de Terras, de 1850, fez com que a terra só fosse obtida por…|compra|doação do governo|ocupação e uso|Ela dificultou o acesso de ex-escravizados e imigrantes pobres à terra.
Em quais regiões a produção de grãos mais avançou desde os anos 1970?|Centro-Oeste e Matopiba|Sudeste e Zona da Mata|Sul e litoral do Nordeste|Correção do solo, novas sementes e estradas abriram o Cerrado.
O que são alimentos transgênicos?|Os que receberam gene de outra espécie|Os que cresceram com muito agrotóxico|Os que vieram do cruzamento de duas plantas iguais|A soja resistente a herbicida é o caso mais comum no Brasil.
O que é o MST?|Movimento que luta por reforma agrária|Sindicato dos grandes produtores|Órgão do governo que distribui terras|O Movimento dos Trabalhadores Rurais Sem Terra surgiu nos anos 1980.
Por que uma crise no Golfo Pérsico encarece a comida no Brasil?|O país importa muito fertilizante|O país importa quase toda a comida|O país exporta sua soja por lá|O Brasil importa cerca de 85% dos fertilizantes que usa.
A concentração de terra no Brasil tem origem…|nas sesmarias da colônia|nas vilas dos imigrantes europeus|na abolição da escravidão|A Coroa portuguesa doava áreas enormes a poucos. O padrão atravessou os séculos.
Agricultura que imita a natureza e dispensa veneno é a…|agroecologia|agricultura de precisão|agricultura de plantation|Ela junta conhecimento científico e saber tradicional.
Quando a cidade e a indústria passam a comandar o que o campo produz, fala-se em…|industrialização do campo|agricultura de subsistência|reforma agrária|Máquinas, sementes e contratos vêm de fora. O campo se integra ao mercado mundial.`},
{id:'industria',t:'Industrialização',d:'Fábricas e modos de produzir',i:'fabrica',v:'mundo',a:['escala-6x1'],q:`
O que a indústria faz?|Transforma matéria-prima em produto|Extrai matéria-prima da natureza|Distribui produtos para as lojas|Minério vira aço, aço vira carro.
Em qual país começou a Revolução Industrial?|Inglaterra|França|Alemanha|Foi na segunda metade do século XVIII.
Qual combustível moveu as primeiras fábricas a vapor?|Carvão mineral|Petróleo|Carvão vegetal|A Inglaterra tinha muito carvão, o que ajudou no pioneirismo.
Indústria que faz roupa e comida é de bens de…|consumo|base|capital|Ela produz para o consumidor final.
Uma siderúrgica, que faz aço, é indústria de…|base|bens duráveis|bens não duráveis|Ela produz material para outras indústrias.
O operário repete o mesmo gesto na esteira. Isso é marca do…|fordismo|toyotismo|volvismo|Henry Ford usou a linha de montagem para fabricar carros em massa.
Qual cidade da região Norte tem uma zona franca com muitas fábricas?|Manaus|Belém|Porto Velho|Criada em 1967, ela dá incentivos fiscais. Fabrica motos, TVs e celulares.
Em qual região se concentrou a indústria brasileira?|Sudeste|Sul|Nordeste|O dinheiro do café, os trabalhadores e as ferrovias ajudaram São Paulo.
Produzir só o necessário, na hora certa, é a ideia do…|just in time|linha de montagem|estoque em massa|É a base do toyotismo, criado no Japão: pouco estoque e produção flexível.
O que é um tecnopolo?|Polo com universidades e empresas de tecnologia|Polo de fábricas com isenção de impostos|Polo de indústrias pesadas perto de minas|O Vale do Silício é o mais famoso. No Brasil, há Campinas e São José dos Campos.
Qual governo criou a Companhia Siderúrgica Nacional, em Volta Redonda?|Getúlio Vargas|Juscelino Kubitschek|Eurico Gaspar Dutra|Foi nos anos 1940, com a aposta do Estado na indústria de base.
“Cinquenta anos em cinco” era o lema de…|Juscelino Kubitschek|Getúlio Vargas|João Goulart|O Plano de Metas atraiu montadoras estrangeiras e abriu estradas.
Fabricar aqui o que antes se importava é a…|substituição de importações|abertura comercial|plataforma de exportação|Foi o caminho da industrialização do Brasil, da Argentina e do México.
O que buscava o taylorismo?|Controlar tempos e movimentos|Produzir com estoque mínimo|Dar várias funções ao operário|O trabalho foi dividido em tarefas simples e cronometradas.
A saída de fábricas da Grande São Paulo para o interior é a…|desconcentração industrial|desindustrialização|concentração industrial|Terreno caro, trânsito e incentivos de outros lugares explicam a mudança.
Estados disputam fábricas oferecendo menos imposto. É a…|guerra fiscal|reserva de mercado|zona de livre comércio|Atrai empresas, mas reduz o dinheiro para serviços públicos.
A empresa desenha em um país, produz em outro e monta em um terceiro. É a…|divisão internacional do trabalho|substituição de importações|integração vertical da empresa|Quem fica com o projeto e a marca costuma ficar com a maior parte do lucro.
O Brasil perdeu peso da indústria no PIB nas últimas décadas. Fala-se em…|desindustrialização|desconcentração industrial|industrialização tardia|O debate é se ela veio cedo demais, antes de o país ficar rico.
Sensores, robôs e dados conectados definem qual fase?|Indústria 4.0|Segunda Revolução Industrial|Terceira Revolução Industrial|É a chamada Quarta Revolução Industrial, com internet das coisas e inteligência artificial.
Coreia do Sul e Taiwan cresceram com indústria voltada para…|exportação|mercado interno|substituir importações|Foi diferente da América Latina, que mirou primeiro o mercado interno.`},
{id:'energia',t:'Energia',d:'Fontes, matrizes e escolhas',i:'eolica',v:'mundo',a:['estreito-de-ormuz','cuba-embargo'],q:`
Qual fonte usa a força do vento?|Eólica|Geotérmica|Maremotriz|O Nordeste concentra a maior parte dos parques eólicos do Brasil.
De onde vem a maior parte da eletricidade do Brasil?|Hidrelétricas|Termelétricas a gás|Parques eólicos|A água dos rios de planalto move as turbinas. Eólica e solar crescem depressa.
Petróleo é uma fonte…|não renovável|renovável|alternativa|Ele levou milhões de anos para se formar.
A placa no telhado gera energia a partir…|da luz do Sol|do calor do telhado|da diferença de temperatura|É a energia solar fotovoltaica.
De onde vem o etanol brasileiro, principalmente?|Cana-de-açúcar|Soja|Beterraba|Também cresce o etanol de milho, no Centro-Oeste.
Qual usina fica na fronteira entre Brasil e Paraguai?|Itaipu|Belo Monte|Jirau|Ela fica no rio Paraná e é administrada pelos dois países.
Carvão, petróleo e gás natural são combustíveis…|fósseis|nucleares|de biomassa|Vêm de restos de seres vivos soterrados há milhões de anos.
Onde ficam as usinas nucleares do Brasil?|Angra dos Reis|Cubatão|Macaé|Angra 1 e Angra 2 ficam no estado do Rio de Janeiro.
O que é biomassa?|Matéria orgânica usada como energia|Restos orgânicos virados em petróleo|Calor retirado do interior da Terra|Bagaço de cana, lenha e biogás são exemplos.
O pré-sal é petróleo que está…|abaixo de uma camada de sal, no fundo do mar|acima de uma camada de sal, no fundo do mar|misturado ao sal, em minas no continente|Fica na costa do Sudeste, a até 7 km abaixo do nível do mar.
Qual é a vantagem do gás natural sobre o carvão?|Polui menos na queima|Não emite gás carbônico|Vem de fonte renovável|Ele também é fóssil e contribui para o aquecimento, em menor grau.
A energia geotérmica vem…|do calor interno da Terra|do calor do Sol no solo|do movimento das marés|É muito usada na Islândia, sobre uma área vulcânica.
Matriz energética é diferente de matriz elétrica porque inclui…|também os combustíveis de transporte|só a eletricidade das casas|só as fontes renováveis|A elétrica é só uma parte. Gasolina e diesel entram na energética.
Hidrelétrica é renovável, mas pode causar…|alagamento de terras e deslocamento de gente|grande emissão de enxofre na geração|resíduos radioativos no reservatório|Belo Monte, no rio Xingu, afetou indígenas e ribeirinhos.
Usina a fio d’água é aquela que…|tem reservatório pequeno|tem reservatório muito grande|usa a força das ondas|Ela alaga menos, mas gera pouco na seca.
Por que o país liga termelétricas em ano de seca?|Os reservatórios baixam|O consumo de luz cai|O gás fica mais barato|A conta de luz sobe: é a bandeira vermelha.
Cerca de 20 milhões de barris de petróleo passavam por dia em Ormuz em 2025. Isso faz do estreito um…|ponto de estrangulamento|porto de transbordo|canal artificial|Se ele fecha, faltam rotas e o preço sobe no mundo todo.
Em 1973, a alta do petróleo levou o Brasil a criar…|o Proálcool|a Petrobras|a Eletrobras|O programa do etanol é de 1975. A Petrobras já existia desde 1953.
O principal problema da energia nuclear é…|o destino do lixo radioativo|a emissão de CO₂ na geração|a dependência da chuva|A geração emite pouco carbono, mas o resíduo fica perigoso por milhares de anos.
Solar e eólica dependem do tempo. O que ajuda a compensar isso?|Baterias e redes interligadas|Painéis maiores e torres mais altas|Linhas mais curtas até as cidades|São fontes intermitentes. Guardar energia e unir regiões equilibra a oferta.`},
{id:'transportes',t:'Transportes e Logística',d:'Modais, redes e circulação',i:'trem',v:'brasil',uf:1,a:['estreito-de-ormuz'],q:`
Caminhões e carros usam o transporte…|rodoviário|ferroviário|dutoviário|É o modal que mais leva carga no Brasil.
Qual transporte anda sobre trilhos?|Ferroviário|Rodoviário|Dutoviário|É bom para carga pesada em longas distâncias.
O maior porto do Brasil fica em qual cidade?|Santos|Paranaguá|Itajaí|Ele fica no litoral de São Paulo e exporta soja, açúcar e café, entre outros.
Qual transporte é o mais rápido em longas distâncias?|Aéreo|Ferroviário|Rodoviário|Também é caro, por isso leva pouco peso e muito valor.
O que é modal de transporte?|O meio usado, como trem ou navio|O caminho feito, como rota ou linha|O tipo de carga, como grão ou óleo|Rodoviário, ferroviário, aquaviário, aéreo e dutoviário.
Transporte por canos, de óleo ou gás, é…|dutoviário|aquaviário|ferroviário|Oleodutos e gasodutos funcionam sem parar e têm baixo custo de operação.
Navegar pelos rios é usar uma…|hidrovia|cabotagem|dutovia|A Tietê-Paraná leva grãos e outras cargas no Sudeste.
Para levar minério por mil quilômetros em terra, o melhor é…|trem|caminhão|barcaça|Um trem carrega o peso de centenas de caminhões e gasta menos por tonelada.
Usar caminhão, trem e navio na mesma viagem é transporte…|multimodal|unimodal|de cabotagem|O contêiner facilita: a carga muda de veículo sem ser aberta.
Quem deu grande impulso às rodovias nos anos 1950?|Juscelino Kubitschek|Getúlio Vargas|Washington Luís|A chegada das montadoras e a ligação com Brasília puxaram as estradas.
Qual canal liga o Atlântico ao Pacífico?|Panamá|Suez|Kiel|Antes dele, os navios contornavam a América do Sul.
O que faz uma eclusa?|Eleva ou abaixa barcos entre níveis de água|Aprofunda o leito para passar navios|Desvia a água do rio para a usina|Funciona como um elevador de navios. Há eclusas em Tucuruí e no rio Tietê.
Qual ferrovia corta o Brasil no sentido norte-sul, passando por Goiás e Tocantins?|Norte-Sul|Transnordestina|Oeste-Leste|Ela liga Açailândia, no Maranhão, a Estrela d’Oeste, em São Paulo.
Depender demais de caminhões deixa o país frágil. Que fato de 2018 mostrou isso?|A greve dos caminhoneiros|O apagão aéreo|A crise do petróleo|Em poucos dias faltaram combustível e alimentos.
O que é o “custo Brasil”, na logística?|Gasto extra com transporte e burocracia|Preço do frete dentro das cidades|Imposto cobrado só na importação|Estrada ruim e porto lento encarecem o produto na exportação.
O que é cabotagem?|Navegação entre portos do mesmo país|Navegação entre portos de países vizinhos|Navegação pelos rios do interior|Com quase 7,5 mil km de litoral, o Brasil poderia usá-la mais.
Aeroportos que recebem e redistribuem voos são…|hubs|terminais de carga|zonas francas|Eles funcionam como nós de uma rede.
O Arco Norte mudou a exportação de grãos ao usar portos…|do Norte e do Nordeste|do Sul e do Sudeste|do Peru e do Chile|Miritituba, Barcarena e Itaqui encurtam o caminho para quem planta em Mato Grosso.
Por que trens brasileiros têm dificuldade de ir de uma ferrovia a outra?|As bitolas são diferentes|As locomotivas são importadas|As ferrovias são todas estatais|Bitola é a distância entre os trilhos. Quando muda, é preciso trocar de trem.
“Redução das distâncias pelo tempo” é um efeito…|do avanço dos transportes e das comunicações|do crescimento das cidades médias|da padronização dos fusos horários|Os quilômetros são os mesmos, mas o mundo ficou “menor” em horas. David Harvey fala em compressão do espaço-tempo.`},
{id:'globalizacao',t:'Globalização e Economia',d:'Comércio, blocos e trabalho',i:'navio',v:'mundo',a:['terras-raras-minacu','escala-6x1','estreito-de-ormuz'],q:`
O que é globalização?|Maior integração entre os países|Maior isolamento entre os países|União política de todos os países|Mercadorias, dinheiro, pessoas e informação circulam mais.
Uma empresa que atua em vários países é…|multinacional|estatal|cooperativa|Também se usa o termo transnacional.
Vender produtos para outro país é…|exportar|importar|reexportar|Importar é comprar de fora.
Qual moeda é usada por boa parte da União Europeia?|Euro|Libra esterlina|Franco suíço|Nem todos usam: Dinamarca e Suécia mantêm moedas próprias.
Quem fundou o Mercosul, em 1991?|Brasil, Argentina, Paraguai e Uruguai|Brasil, Argentina, Bolívia e Uruguai|Brasil, Argentina, Chile e Paraguai|O bloco nasceu com o Tratado de Assunção.
O que são commodities?|Matérias-primas com preço mundial|Produtos industriais de alta tecnologia|Produtos feitos só para o mercado interno|Soja, petróleo e minério de ferro são exemplos.
O que o PIB soma?|Bens e serviços finais produzidos|Bens e serviços exportados|Salários pagos no ano|Ele mede a produção, não a distribuição da riqueza.
Comércio, saúde e educação ficam em qual setor?|Terciário|Secundário|Primário|O primário extrai e planta. O secundário transforma.
Quando exporta mais do que importa, o país tem…|superávit comercial|déficit comercial|equilíbrio comercial|No déficit, importa mais do que exporta.
Mudar a fábrica para um país com salário menor é…|deslocalização da produção|desindustrialização planejada|substituição de importações|A empresa busca custo baixo. O emprego vai junto.
O que faz a OMC?|Cuida das regras do comércio mundial|Empresta dinheiro a países em crise|Financia obras em países pobres|É a Organização Mundial do Comércio. A da saúde é a OMS.
Zona de livre comércio é quando os países…|retiram tarifas entre si|usam a mesma moeda|cobram a mesma tarifa de quem é de fora|É a etapa mais simples dos blocos econômicos.
Na união aduaneira, além do livre comércio, há…|tarifa externa comum|moeda única|livre circulação de pessoas|O Mercosul tem essa proposta, mas com várias exceções.
Defender um Estado menor, privatizações e abertura é ideia do…|neoliberalismo|keynesianismo|protecionismo|Ele ganhou força nos anos 1980, com Thatcher e Reagan.
Fluxo de dinheiro que entra e sai depressa atrás de lucro é…|capital especulativo|capital produtivo|capital estatal|Ele pode sair em horas e derrubar a moeda de um país.
Quem criou os BRICS?|Brasil, Rússia, Índia e China|Brasil, Rússia, Irã e China|Brasil, Reino Unido, Índia e Canadá|A África do Sul entrou em 2011 e, desde 2024, o grupo ficou maior.
Milton Santos separou a globalização em fábula, perversidade e…|possibilidade|modernidade|desigualdade|A fábula é como a contam, a perversidade é como ela é, e a possibilidade é outra globalização.
Um celular tem projeto dos EUA, chip de Taiwan e montagem na China. Isso é uma…|cadeia global de valor|união aduaneira|economia de escala|Cada etapa fica onde é mais vantajosa. Uma crise em um elo para tudo.
Quem trabalha por aplicativo, sem vínculo nem direitos garantidos, vive a…|precarização do trabalho|terceirização do Estado|automação do trabalho|O processo é chamado de uberização. Há debate sobre como regular.
Dois trabalham 40 horas, um em 6 dias e outro em 5. Eles têm…|mesma jornada e escalas diferentes|mesma escala e jornadas diferentes|jornadas e escalas diferentes|Jornada é o total de horas. Escala é como os dias são distribuídos.`},
{id:'geopolitica',t:'Geopolítica',d:'Território, poder e ordem mundial',i:'bandeira',v:'mundo',a:['onu','cuba-ataque-fidel','venezuela-democracia'],q:`
A linha que separa dois países é a…|fronteira|divisa|limite municipal|No uso didático: fronteira entre países, divisa entre estados e limite entre municípios.
O que quer dizer ONU?|Organização das Nações Unidas|Organização dos Estados Unidos|Ordem das Nações Unidas|Ela foi criada em 1945, depois da Segunda Guerra, para buscar a paz.
O que um Estado precisa ter?|Território, povo e governo|Território, moeda e exército|Povo, idioma e religião|Também precisa de soberania, o poder de decidir por si.
Onde fica a sede principal da ONU?|Nova York|Genebra|Washington|Ela também tem escritórios em Genebra, Viena e Nairóbi.
Soberania é…|o poder do Estado sobre seu território|o conjunto de pessoas do mesmo povo|o território ocupado por um povo|Um Estado soberano faz suas leis sem obedecer a outro país.
Quantos membros permanentes tem o Conselho de Segurança?|5|10|15|Estados Unidos, Rússia, China, França e Reino Unido.
O que é o poder de veto?|Um membro permanente pode barrar a decisão|A maioria dos membros pode barrar a decisão|O Secretário-Geral pode barrar a decisão|Basta o “não” de um dos cinco para a resolução cair.
Proibir o comércio com um país para pressioná-lo é…|embargo|bloqueio naval|boicote do consumidor|Os Estados Unidos mantêm um embargo contra Cuba desde os anos 1960.
O que é a Otan?|Aliança militar|Bloco econômico|Tribunal internacional|Foi criada em 1949. Um ataque a um membro é tratado como ataque a todos.
O mundo dividido entre EUA e URSS era…|bipolar|multipolar|unipolar|Foi a ordem da Guerra Fria, até 1991.
Uma nação sem Estado próprio, espalhada por Turquia, Iraque, Irã e Síria, é a dos…|curdos|palestinos|armênios|São dezenas de milhões de pessoas com língua e cultura próprias.
As resoluções da Assembleia Geral da ONU têm caráter de…|recomendação|lei para os membros|sentença judicial|Elas mostram a opinião da maioria. Só o Conselho de Segurança pode obrigar.
Até quantas milhas da costa vai a zona econômica exclusiva?|200|12|24|Nela o país explora peixes, petróleo e outros recursos. O mar territorial vai a 12 milhas.
Influenciar por cultura, cinema e ideias, sem força, é…|soft power|hard power|dissuasão|O termo é de Joseph Nye. Cinema, música e futebol contam.
Por que estreitos como Ormuz e Malaca são estratégicos?|Concentram rotas do comércio mundial|Concentram as maiores reservas de petróleo|Ficam em águas que pertencem à ONU|Quem controla ou ameaça a passagem ganha poder de pressão.
Uma democracia se enfraquece quando o governo…|controla a Justiça e a imprensa|perde a maioria no Congresso|troca ministros com frequência|Os freios e contrapesos existem para que ninguém mande sozinho.
Para Mackinder, dominar o mundo passava por controlar…|o interior da Eurásia|o litoral da Eurásia|os grandes oceanos|É a teoria do “Heartland”, de 1904, a região central do continente.
Quando a Carta da ONU admite o uso da força?|Defesa contra ataque ou autorização do Conselho|Ameaça futura ou autorização da Assembleia|Defesa de aliados ou da economia nacional|São as duas exceções à regra que proíbe a guerra contra outro Estado.
Por que Brasil, Índia, Alemanha e Japão querem reformar o Conselho de Segurança?|Ele reflete o mundo de 1945|Ele tem vagas permanentes demais|Ele decide só por unanimidade dos 15|Os quatro formam o G4 e pedem novas vagas permanentes.
Dois governos dizem coisas opostas sobre um ataque, sem prova independente. O leitor crítico deve…|tratar as duas como versões|ficar com a que saiu primeiro|escolher a do país mais democrático|Em guerra, informação também é arma. Vale perguntar quem fala e com que prova.`},
{id:'conflitos',t:'Conflitos Mundiais',d:'Disputas de ontem e de hoje',i:'escudo',v:'mundo',a:['cuba-ataque-fidel','cuba-embargo','estreito-de-ormuz'],q:`
Em que ano terminou a Segunda Guerra Mundial?|1945|1939|1943|Ela começou em 1939. A Alemanha se rendeu em maio de 1945 e o Japão, em agosto.
Qual muro dividiu uma cidade alemã até 1989?|O de Berlim|O de Potsdam|O de Varsóvia|Ele foi o símbolo da divisão do mundo na Guerra Fria.
Quais potências disputaram a Guerra Fria?|Estados Unidos e União Soviética|Estados Unidos e China|Reino Unido e União Soviética|Elas não se enfrentaram diretamente, mas apoiaram lados em outras guerras.
A Rússia invadiu qual país em 2022?|Ucrânia|Geórgia|Belarus|A Crimeia já havia sido tomada pela Rússia em 2014.
O que foi o apartheid?|Segregação racial na África do Sul|Segregação racial nos Estados Unidos|Colonização inglesa na África do Sul|Era lei desde 1948 e terminou nos anos 1990. Nelson Mandela foi eleito em 1994.
Israelenses e palestinos disputam…|território|rotas marítimas|reservas de petróleo|O Estado de Israel foi criado em 1948. A criação de um Estado palestino segue em disputa.
A península da Coreia foi dividida logo depois…|da Segunda Guerra Mundial|da Primeira Guerra Mundial|da Guerra do Vietnã|A divisão é de 1945. A guerra de 1950 a 1953 parou em um armistício, sem tratado de paz.
A crise de 1962, que quase virou guerra nuclear, foi por mísseis em…|Cuba|Turquia|Vietnã|Acabou com a retirada dos mísseis e a promessa americana de não invadir a ilha.
A Caxemira é disputada por…|Índia e Paquistão|Índia e Bangladesh|Paquistão e Afeganistão|Os dois têm armas nucleares. A China também controla uma parte.
O que aconteceu em Ruanda em 1994?|Genocídio contra os tutsis|Genocídio contra os hutus|Guerra de independência da Bélgica|Cerca de 800 mil pessoas foram mortas em cem dias, segundo a ONU.
A Primavera Árabe, a partir de 2010, foi uma onda de…|protestos contra governos|golpes de grupos religiosos|guerras entre países vizinhos|Começou na Tunísia e chegou a países como Egito, Líbia e Síria.
Guerra por procuração é quando…|potências apoiam lados em outro país|duas potências lutam no próprio território|a ONU envia tropas de paz|Foi comum na Guerra Fria, como no Vietnã e em Angola.
Muitas fronteiras africanas geram conflito porque…|foram traçadas por potências europeias|foram traçadas pelos reinos africanos|foram redesenhadas depois de 1960|A partilha juntou povos rivais e separou povos unidos.
O que levou à fragmentação da Iugoslávia nos anos 1990?|Nacionalismos e rivalidades étnicas|Invasão da União Soviética|Disputa pela entrada na União Europeia|Dela saíram países como Sérvia, Croácia e Bósnia e Herzegovina.
Taiwan é foco de tensão entre…|China e Estados Unidos|China e Japão|China e Coreia do Sul|A China considera a ilha parte do seu território. Os EUA dão apoio militar a Taiwan.
O Mar do Sul da China é disputado por causa…|de rotas, pesca e petróleo|de rotas, ouro e diamantes|de bases deixadas pela União Soviética|China, Vietnã, Filipinas, Malásia e outros têm reivindicações sobrepostas.
Por que a bomba atômica trouxe a “paz armada”?|O ataque destruiria os dois lados|Só um dos lados tinha a bomba|Os dois lados destruíram seus arsenais|É a dissuasão, ou destruição mútua assegurada.
Qual região opõe Armênia e Azerbaijão?|Nagorno-Karabakh|Ossétia do Sul|Chechênia|Em 2023, o Azerbaijão retomou a área e quase toda a população armênia saiu.
O Saara Ocidental é disputado entre a Frente Polisário e…|Marrocos|Argélia|Mauritânia|A ONU o lista como território não autônomo.
Água pode ser motivo de conflito? Um caso atual é a barragem etíope no…|rio Nilo|rio Níger|rio Zambeze|A Grande Barragem do Renascimento preocupa Egito e Sudão, que ficam rio abaixo.`},
{id:'brasil',t:'Geografia do Brasil',d:'Território, sociedade e economia',i:'congresso',v:'brasil',uf:1,a:['tupi-que-a-gente-fala','cerrado-encolhe','goias-caixa-dagua'],q:`
Qual é a capital do Brasil?|Brasília|Goiânia|Rio de Janeiro|Salvador e Rio de Janeiro já foram capitais antes dela.
Quantos estados o Brasil tem?|26|27|25|São 26 estados mais o Distrito Federal: 27 unidades da federação.
Qual oceano banha o Brasil?|Atlântico|Pacífico|Índico|O litoral tem quase 7,5 mil km.
Qual destas palavras veio do tupi?|Pipoca|Açúcar|Quitanda|Açúcar vem do árabe e quitanda, do quimbundo.
O Brasil está em qual posição entre os maiores países em área?|5ª|4ª|6ª|Fica atrás de Rússia, Canadá, China e Estados Unidos.
Quais países da América do Sul não fazem fronteira com o Brasil?|Chile e Equador|Chile e Peru|Equador e Suriname|O Brasil toca todos os outros países do continente.
Qual tratado de 1494 dividiu as terras entre Portugal e Espanha?|Tordesilhas|Madri|Santo Ildefonso|O de Madri, de 1750, aproximou o Brasil do formato atual.
Quantos fusos horários o Brasil tem?|4|3|2|O de Brasília é o oficial. Fernando de Noronha fica uma hora à frente.
O ponto mais ao norte do Brasil fica em…|Roraima|Amapá|Amazonas|É o Monte Caburaí. O Oiapoque, no Amapá, é o ponto extremo do litoral.
Quem povoou o interior no século XVIII atrás de ouro foi, sobretudo, para…|Minas, Goiás e Mato Grosso|Minas, Bahia e Piauí|São Paulo, Paraná e Goiás|Os bandeirantes abriram caminho, com violência contra povos indígenas.
O que o Acre tem de diferente na história?|Foi comprado da Bolívia|Foi tomado do Peru em guerra|Foi trocado com a Colômbia|O Tratado de Petrópolis é de 1903 e tem ligação com a borracha.
Comunidades de descendentes de quem resistiu à escravidão são…|quilombolas|caiçaras|ribeirinhas|A Constituição de 1988 reconhece o direito às terras que ocupam.
Segundo o Censo de 2022, quantos indígenas vivem no Brasil?|Cerca de 1,7 milhão|Cerca de 900 mil|Cerca de 5 milhões|São centenas de povos e línguas, em aldeias e também em cidades.
O “Amazônia Azul” é…|o mar sob controle do Brasil|a bacia do rio Amazonas|o litoral da região Norte|São milhões de km² de oceano, com petróleo, pesca e biodiversidade.
Qual conjunto de regiões é de Milton Santos e María Laura Silveira?|Concentrada, Nordeste, Centro-Oeste e Amazônia|Centro-Sul, Nordeste, Pantanal e Amazônia|Sudeste, Sul, Nordeste e Amazônia|Eles usaram técnica, ciência e informação como critério: são os “quatro Brasis”.
A Amazônia Legal foi definida para…|planejar o desenvolvimento da região|marcar o limite exato da floresta|separar os estados da região Norte|É um conceito político. Ela inclui Tocantins, Mato Grosso e parte do Maranhão, com áreas de Cerrado.
A economia colonial em “arquipélago” significava…|regiões isoladas, ligadas ao exterior|regiões ligadas por comércio interno|produção concentrada nas ilhas|Açúcar, ouro e café tinham mais ligação com a Europa do que entre si.
A Marcha para o Oeste, de Vargas, buscava…|ocupar o interior do país|industrializar o litoral|levar nordestinos ao Sudeste|Goiânia, inaugurada na época, virou símbolo desse avanço.
Por que se diz que o Brasil é desigual mesmo com PIB alto?|A renda é muito concentrada|A renda total é muito baixa|A população é muito grande|PIB total esconde a distribuição. O índice de Gini mostra melhor.
A faixa de fronteira do Brasil tem quantos quilômetros de largura?|150 km|100 km|200 km|Está na Constituição. Nela há regras especiais para terras e obras.`},
{id:'regioes',t:'Regiões do Brasil',d:'Norte a Sul, com suas diferenças',i:'mapa',v:'brasil',uf:1,a:['concentracao-populacional-de-goias','goias-caixa-dagua','rio-paraguai-cheia'],q:`
Quantas regiões o IBGE usa hoje?|5|4|6|Norte, Nordeste, Centro-Oeste, Sudeste e Sul.
Em qual região ficam Goiás e o Distrito Federal?|Centro-Oeste|Sudeste|Norte|Mato Grosso e Mato Grosso do Sul completam a região.
Qual região tem mais estados?|Nordeste|Norte|Sudeste|São 9 estados. O Norte tem 7 e o Sudeste, 4.
Qual é a maior região em área?|Norte|Centro-Oeste|Nordeste|Ela ocupa cerca de 45% do território.
Qual região tem apenas três estados?|Sul|Sudeste|Norte|Paraná, Santa Catarina e Rio Grande do Sul.
O Carnaval de Olinda e o frevo são de qual região?|Nordeste|Norte|Sudeste|Olinda fica em Pernambuco, ao lado do Recife.
Goiás mudou de tamanho em 1988, com a criação de qual estado?|Tocantins|Mato Grosso do Sul|Rondônia|O norte goiano virou o Tocantins, que entrou na região Norte.
Qual região é a menos povoada (menos gente por km²)?|Norte|Centro-Oeste|Nordeste|Área imensa e população concentrada em cidades como Manaus e Belém.
Quais são as sub-regiões do Nordeste?|Zona da Mata, Agreste, Sertão e Meio-Norte|Zona da Mata, Agreste, Caatinga e Litoral|Recôncavo, Agreste, Sertão e Matopiba|Vão do litoral úmido ao interior semiárido e à transição com a Amazônia.
Qual sub-região nordestina é a mais seca?|Sertão|Agreste|Meio-Norte|O clima é semiárido, com chuva pouca e irregular.
O Círio de Nazaré, grande festa religiosa, acontece em…|Belém|Manaus|São Luís|Ele reúne multidões em outubro, no Pará.
O Vale do Itajaí, com forte herança alemã, fica em…|Santa Catarina|Paraná|Rio Grande do Sul|Blumenau é a cidade mais conhecida.
A regionalização geoeconômica divide o país em…|Amazônia, Nordeste e Centro-Sul|Norte, Centro-Oeste e Centro-Sul|Amazônia, Sertão e Sudeste|Pedro Geiger propôs em 1967. Ela não segue os limites dos estados.
Pela divisão geoeconômica, o norte de Minas Gerais entra no…|Nordeste|Centro-Sul|Centro-Oeste|Ele tem clima e economia mais parecidos com o Sertão.
Por que a indústria da seca é criticada?|Usa a seca para manter poder e lucro|Gasta demais com indústrias no Sertão|Leva água só para as capitais|Obras e carros-pipa viram troca de favores, sem resolver o acesso à água.
Metade da população de Goiás vive em apenas…|9 municípios|20 municípios|50 municípios|São 246 no total. É um caso de forte concentração urbana.
A Sudene, criada em 1959, tinha como objetivo…|desenvolver o Nordeste|desenvolver a Amazônia|desenvolver o Centro-Oeste|Celso Furtado defendia a industrialização e a mudança da estrutura agrária.
O polígono que reúne áreas de seca do Nordeste inclui também…|o norte de Minas Gerais|o norte de Goiás|o sul do Pará|O Semiárido oficial é definido por critérios de chuva, aridez e risco de seca.
O que mostra que região é uma criação humana?|Os critérios e limites já mudaram várias vezes|Os limites seguem sempre os rios e serras|Os estados de uma região têm o mesmo clima|São Paulo, por exemplo, já esteve junto do Sul em divisões antigas do IBGE.
Por que o Entorno do DF é uma RIDE, e não região metropolitana comum?|Reúne municípios de mais de uma unidade da federação|Reúne municípios com menos de 100 mil habitantes|Reúne municípios que não fazem divisa entre si|A Região Integrada de Desenvolvimento junta DF, Goiás e Minas Gerais.`},
{id:'america',t:'América',d:'Do Alasca à Terra do Fogo',i:'piramide',v:'america',a:['cuba-embargo','venezuela-democracia','rio-paraguai-cheia'],q:`
Qual é o maior país da América do Sul?|Brasil|Argentina|Colômbia|Ele ocupa quase metade do continente.
Qual é a língua mais falada na Argentina?|Espanhol|Italiano|Guarani|O Brasil é o único país da América do Sul com o português como língua oficial.
Machu Picchu fica em qual país?|Peru|Bolívia|Equador|A cidade foi construída pelos incas no século XV.
Qual cordilheira atravessa o oeste da América do Sul?|Andes|Montanhas Rochosas|Serra Nevada|Ela tem mais de 7 mil km, da Venezuela à Terra do Fogo.
Qual é a capital do Canadá?|Ottawa|Toronto|Montreal|Toronto é a maior cidade, mas não a capital.
Quais povos construíram pirâmides no México e na América Central?|Maias e astecas|Incas e aimarás|Olmecas e incas|Eles tinham calendários, cidades e agricultura avançada.
Quais países da América do Sul não têm saída para o mar?|Bolívia e Paraguai|Bolívia e Equador|Paraguai e Uruguai|A Bolívia perdeu o litoral para o Chile na Guerra do Pacífico, no século XIX.
A América Latina tem esse nome por causa…|das línguas vindas do latim|da colonização só pela Espanha|da posição ao sul do Equador|Espanhol, português e francês vieram do latim.
O Haiti divide uma ilha com qual país?|República Dominicana|Porto Rico|Jamaica|A ilha é Hispaniola. O Haiti foi a primeira república negra independente, em 1804.
Que povo indígena é maioria nas áreas altas da Bolívia, junto dos quéchuas?|Aimarás|Mapuches|Guaranis|O país se define como Estado Plurinacional desde 2009.
Qual acordo une Estados Unidos, México e Canadá?|USMCA|Alca|Alba|Ele substituiu o Nafta em 2020.
Fábricas estrangeiras no norte do México, perto dos EUA, são as…|maquiladoras|montadoras estatais|haciendas|Elas montam peças importadas e exportam o produto pronto.
O que Simón Bolívar defendia?|A união da América hispânica|A independência com a volta dos reis|A divisão da América em muitos países|Ele liderou independências no norte da América do Sul no século XIX.
O “triângulo do lítio” fica entre…|Argentina, Bolívia e Chile|Argentina, Chile e Peru|Bolívia, Peru e Equador|O metal é usado em baterias e fica em salares, como o de Uyuni.
O que dizia a Doutrina Monroe, de 1823?|“América para os americanos”|“América para os latinos”|“Fale macio e use um grande porrete”|Ela rejeitava a Europa no continente, mas depois serviu à influência dos Estados Unidos.
O Rust Belt, nos Estados Unidos, é uma área…|de indústrias em decadência|de indústrias de alta tecnologia|de agricultura irrigada|O nome quer dizer “cinturão da ferrugem” e fica nos Grandes Lagos.
A migração para o Sun Belt, no sul dos EUA, foi puxada por…|novas indústrias, petróleo e clima quente|minas de carvão, aço e clima ameno|fábricas de carros perto dos Grandes Lagos|Texas, Califórnia e Flórida ganharam gente e tecnologia.
O Tratado de Tlatelolco, de 1967, tornou a América Latina…|livre de armas nucleares|livre de bases estrangeiras|livre de tarifas de comércio|Foi a primeira grande área povoada do mundo com essa proibição.
A Emenda Platt, de 1901, limitou a soberania de…|Cuba|Porto Rico|Panamá|Ela permitia a intervenção dos Estados Unidos e bases na ilha, como Guantánamo.
Colônias de povoamento e de exploração são ideias criticadas hoje porque…|simplificam realidades misturadas|ignoram a colonização inglesa|foram criadas pelos próprios colonos|O sul dos Estados Unidos, por exemplo, teve escravidão e monocultura.`},
{id:'europa',t:'Europa',d:'População, integração e história',i:'castelo',v:'europa',a:['solsticio'],q:`
Qual é a capital da França?|Paris|Lyon|Bruxelas|A Torre Eiffel, em Paris, é de 1889.
Em qual país fica o Coliseu?|Itália|Grécia|Croácia|Ele fica em Roma e tem quase 2 mil anos.
Qual é o menor país do mundo?|Vaticano|Mônaco|San Marino|Ele fica dentro de Roma e tem menos de 1 km².
Portugal faz fronteira com quantos países?|1|2|3|Só com a Espanha. O resto é Oceano Atlântico.
Qual cordilheira tem o Mont Blanc?|Alpes|Pireneus|Cárpatos|Ela passa por França, Suíça, Itália, Áustria e outros países.
Qual país saiu da União Europeia em 2020?|Reino Unido|Irlanda|Noruega|O processo ficou conhecido como Brexit. O plebiscito foi em 2016.
O que divide, por convenção, a Europa da Ásia?|Os Montes Urais|Os Montes Cárpatos|O rio Danúbio|A Rússia e a Turquia têm terras nos dois continentes.
Uma península é…|terra cercada de água, menos por um lado|terra cercada de água por todos os lados|faixa estreita que liga duas terras|A Itália, a Ibérica e a Escandinava são exemplos na Europa.
Os fiordes da Noruega são vales…|abertos por geleiras e invadidos pelo mar|abertos por rios e secos no verão|abertos por falhas e cheios de lava|São braços de mar estreitos, com paredões altos.
O Espaço Schengen permite…|circular sem controle nas fronteiras internas|usar a mesma moeda entre os membros|vender sem tarifas para fora do bloco|Ele não é igual à União Europeia: Suíça e Noruega participam sem ser do bloco.
Qual corrente deixa o oeste da Europa menos frio?|Corrente do Golfo|Corrente do Labrador|Corrente das Canárias|Ela leva água quente do Caribe para o norte do Atlântico.
Muitos países da Europa têm população…|envelhecida|jovem|em rápido crescimento|Nascem poucos bebês, por isso a imigração ajuda a manter a força de trabalho.
Qual tratado criou a União Europeia em 1992?|Maastricht|Roma|Lisboa|O bloco cresceu a partir da Comunidade do Carvão e do Aço, dos anos 1950.
A Catalunha, com forte movimento separatista, fica na…|Espanha|França|Itália|Barcelona é a capital. Há idioma próprio, o catalão.
Qual região industrial alemã cresceu com o carvão?|Vale do Ruhr|Vale do Pó|Alta Silésia|Hoje ela trocou parte das minas por serviços, cultura e tecnologia.
Quais países formam o Benelux?|Bélgica, Holanda e Luxemburgo|Bélgica, Dinamarca e Luxemburgo|Bélgica, Holanda e Liechtenstein|A sigla vem de Belgique, Nederland e Luxembourg.
Qual porto é o maior da Europa, na foz do Reno?|Roterdã|Hamburgo|Antuérpia|Ele fica nos Países Baixos e atende boa parte do centro industrial europeu.
Os pôlderes dos Países Baixos são…|terras tomadas do mar|canais que levam ao mar|ilhas naturais de areia|Diques e bombas mantêm secas áreas que ficam abaixo do nível do mar.
Kaliningrado é um território russo separado do resto do país. Isso é…|um exclave|um microestado|um protetorado|Ele fica entre a Polônia e a Lituânia.
Na política agrícola europeia, os subsídios são criticados porque…|prejudicam produtores de países pobres|encarecem a comida dentro da Europa|proíbem a exportação do bloco|Com ajuda do governo, o produto europeu fica artificialmente barato.`},
{id:'africa',t:'África',d:'Natureza, povos e economia',i:'leao',v:'africa',a:['tupi-que-a-gente-fala'],q:`
A África é um…|continente com mais de 50 países|continente com cerca de 30 países|continente com mais de 80 países|São 54 países reconhecidos pela ONU.
Qual grande deserto fica no norte da África?|Saara|Kalahari|Namibe|Ele é o maior deserto quente do mundo.
Qual rio famoso atravessa o Egito?|Nilo|Níger|Congo|Ele corre para o norte e deságua no Mediterrâneo.
Qual língua oficial Angola e Moçambique têm em comum com o Brasil?|Português|Francês|Espanhol|Lá também se falam muitas línguas africanas.
Qual é a montanha mais alta da África?|Kilimanjaro|Monte Quênia|Monte Atlas|Fica na Tanzânia, tem cerca de 5.895 m e gelo no topo.
Qual é o país mais populoso da África?|Nigéria|Etiópia|Egito|São mais de 220 milhões de habitantes. Lagos é uma das maiores cidades do continente.
Qual canal egípcio liga o Mediterrâneo ao Mar Vermelho?|Suez|Corinto|Bósforo|Ele evita que os navios contornem toda a África.
A “África Subsaariana” é a parte…|ao sul do Saara|ao norte do Saara|ao sul do Trópico de Capricórnio|É a região com a maioria dos países e da população do continente.
Na Conferência de Berlim, em 1884 e 1885, a África foi…|partilhada por potências europeias|libertada pelas potências europeias|dividida entre reinos africanos|Nenhum povo africano foi ouvido na divisão.
A maioria dos países africanos ficou independente…|depois da Segunda Guerra|entre as duas Guerras|logo após a Conferência de Berlim|1960 ficou conhecido como o Ano da África, com 17 independências.
O que é o Magreb?|O noroeste da África|O nordeste da África|O extremo sul da África|Marrocos, Argélia e Tunísia fazem parte. A maioria fala árabe e línguas berberes.
A República Democrática do Congo é grande produtora de…|cobalto|petróleo|urânio|O metal vai para baterias. Há denúncias de trabalho infantil nas minas.
A África tem a população mais…|jovem do mundo|envelhecida do mundo|urbanizada do mundo|A idade mediana fica perto de 19 anos.
O Vale do Rift, no leste, mostra que o continente está…|se partindo lentamente|se chocando com a Ásia|parado há milhões de anos|É um limite em que as placas se afastam. Daqui a milhões de anos pode surgir um oceano.
Qual império ficou famoso pelo ouro e por Timbuktu?|Mali|Axum|Zulu|Timbuktu tinha grandes bibliotecas. O rei Mansa Musa é o mais lembrado.
A União Africana busca…|integração e paz no continente|moeda única em todo o continente|defesa militar contra a Europa|Ela foi lançada em 2002 e tem sede em Adis Abeba, na Etiópia.
Por que a China investe tanto na África?|Busca minérios, mercado e influência|Busca terras para instalar colônias|Busca mão de obra para suas fábricas|Ela constrói ferrovias e portos. Há debate sobre dívida e dependência.
Qual país africano nunca foi colônia de longa duração?|Etiópia|Gana|Quênia|Ela venceu a Itália em Ádua, em 1896, e só ficou ocupada entre 1936 e 1941.
A Grande Muralha Verde, no Sahel, é…|um projeto para recuperar terras secas|um muro para conter migrantes|uma floresta nativa já protegida|A ideia é restaurar solo e vegetação do Senegal ao Djibuti.
Falar em “África” como um lugar só, pobre e igual, é problema porque…|apaga a diversidade do continente|exagera a riqueza do continente|valoriza demais a história africana|São milhares de línguas e realidades muito diferentes. Chimamanda Adichie chama isso de história única.`},
{id:'asia',t:'Ásia e Oceania',d:'Potências, povos e ilhas',i:'torii',v:'asia',a:['terras-raras-minacu','estreito-de-ormuz'],q:`
Qual é o maior continente em área e população?|Ásia|África|América|Ela reúne cerca de 6 em cada 10 pessoas do mundo.
Em qual país vivem cangurus e coalas?|Austrália|Nova Zelândia|Indonésia|Eles são marsupiais, e as mães levam os filhotes na bolsa.
Qual muralha enorme fica na China?|A Grande Muralha|A Muralha de Gorgan|A Cidade Proibida|Ela foi construída ao longo de séculos, por várias dinastias.
Qual é a capital do Japão?|Tóquio|Quioto|Osaka|A Grande Tóquio é uma das maiores aglomerações urbanas do mundo.
Qual é a capital da Austrália?|Camberra|Sydney|Melbourne|Ela foi planejada como solução para a disputa entre Sydney e Melbourne.
Qual cordilheira tem o Everest?|Himalaia|Hindu Kush|Montes Altai|Ela nasceu do choque da placa Indiana com a Euroasiática.
Na Índia, qual rio é sagrado para os hindus?|Ganges|Indo|Bramaputra|Milhões de pessoas se banham nele em festivais.
O Japão é formado por…|um conjunto de ilhas|uma península|uma ilha e uma península|É um arquipélago com milhares de ilhas. Quatro delas são as principais.
As monções são ventos que trazem…|chuva forte no verão|chuva forte no inverno|seca no verão|A agricultura do sul da Ásia, como a do arroz, depende delas.
Os aborígenes são os povos originários da…|Austrália|Nova Zelândia|Papua-Nova Guiné|Eles vivem ali há mais de 50 mil anos. Na Nova Zelândia, são os maoris.
Qual país tem mais ilhas e a maior população muçulmana do mundo?|Indonésia|Paquistão|Malásia|São mais de 17 mil ilhas e mais de 200 milhões de muçulmanos.
Os Tigres Asiáticos originais são Coreia do Sul, Taiwan, Cingapura e…|Hong Kong|Malásia|Tailândia|Eles se industrializaram rápido, com foco na exportação.
As ZEEs chinesas foram criadas para…|atrair empresas estrangeiras|proteger empresas estatais|distribuir terras a camponeses|As Zonas Econômicas Especiais surgiram com Deng Xiaoping, por volta de 1980.
Qual estreito liga o Índico ao Pacífico, perto de Cingapura?|Malaca|Ormuz|Sunda|Boa parte do comércio entre o Oriente Médio e o leste da Ásia passa por ali.
O Oriente Médio é a…|porção sudoeste da Ásia|porção sudeste da Ásia|porção central da Ásia|O Egito, na África, costuma ser incluído por laços culturais e políticos.
O que é a Nova Rota da Seda?|Plano chinês de obras e comércio|Plano japonês de ajuda à Ásia|Acordo militar entre China e Rússia|Ela financia portos, ferrovias e energia em dezenas de países.
Por que Tuvalu e Kiribati estão ameaçados?|O nível do mar está subindo|O solo afunda por causa do petróleo|Os vulcões das ilhas voltaram à atividade|São ilhas muito baixas, que quase não emitem gases do efeito estufa.
Bangalore, na Índia, é conhecida por…|empresas de tecnologia|indústria têxtil|siderúrgicas|O país forma muitos engenheiros e presta serviços para o mundo todo.
A Partilha da Índia, em 1947, criou…|Índia e Paquistão|Índia e Bangladesh|Índia e Sri Lanka|Milhões migraram por causa da religião. Bangladesh se separou do Paquistão em 1971.
A China domina qual etapa das terras raras?|O refino e a separação|A pesquisa de novas minas|O transporte marítimo|Ter o minério não basta. Quem domina o processamento controla o mercado.`}
];
/* Mundo extra: os 26 estados. O estado perguntado aparece pintado no tabuleiro. */
MUNDOS.push({id:'capitais',t:'Estados e capitais',d:'O estado acende no mapa',i:'mapa',v:'brasil',uf:1,extra:1,a:['concentracao-populacional-de-goias','goias-caixa-dagua'],q:`
35|de São Paulo|São Paulo|Campinas|Santos|É a cidade mais populosa do Brasil.
33|do Rio de Janeiro|Rio de Janeiro|Niterói|Petrópolis|A cidade foi capital do Brasil até 1960.
29|da Bahia|Salvador|Feira de Santana|Ilhéus|Salvador foi a primeira capital do Brasil, de 1549 a 1763.
52|de Goiás|Goiânia|Anápolis|Rio Verde|Goiânia foi planejada nos anos 1930 para ser a nova capital.
31|de Minas Gerais|Belo Horizonte|Uberlândia|Ouro Preto|Minas é o estado com mais municípios: 853.
43|do Rio Grande do Sul|Porto Alegre|Caxias do Sul|Pelotas|É o estado mais ao sul, na fronteira com Uruguai e Argentina.
41|do Paraná|Curitiba|Londrina|Maringá|No oeste do estado ficam Itaipu e as Cataratas do Iguaçu.
23|do Ceará|Fortaleza|Juazeiro do Norte|Sobral|Pelo Censo de 2022, é a capital mais populosa do Nordeste.
26|de Pernambuco|Recife|Olinda|Caruaru|Recife cresceu entre rios, pontes e mangues.
13|do Amazonas|Manaus|Parintins|Belém|É o maior estado em área. Em Manaus o Negro encontra o Solimões.
15|do Pará|Belém|Santarém|Macapá|Belém sediou a COP30, em 2025.
42|de Santa Catarina|Florianópolis|Joinville|Blumenau|Joinville tem mais habitantes, mas não é a capital.
51|de Mato Grosso|Cuiabá|Rondonópolis|Campo Grande|O estado reúne Amazônia, Cerrado e Pantanal.
50|de Mato Grosso do Sul|Campo Grande|Dourados|Cuiabá|O estado foi criado em 1977, separado de Mato Grosso.
21|do Maranhão|São Luís|Imperatriz|Teresina|A cidade fica em uma ilha e foi fundada por franceses, em 1612.
32|do Espírito Santo|Vitória|Vila Velha|Serra|Boa parte de Vitória fica em uma ilha.
24|do Rio Grande do Norte|Natal|Mossoró|João Pessoa|O estado é o maior produtor de sal marinho do Brasil.
25|da Paraíba|João Pessoa|Campina Grande|Natal|Ali fica a Ponta do Seixas, extremo leste do continente americano.
27|de Alagoas|Maceió|Arapiraca|Aracaju|O nome do estado lembra suas muitas lagoas.
22|do Piauí|Teresina|Parnaíba|São Luís|É a única capital do Nordeste fora do litoral.
17|do Tocantins|Palmas|Araguaína|Gurupi|É a capital estadual mais nova, planejada no fim dos anos 1980.
11|de Rondônia|Porto Velho|Ji-Paraná|Rio Branco|A cidade cresceu com a Estrada de Ferro Madeira-Mamoré.
12|do Acre|Rio Branco|Cruzeiro do Sul|Porto Velho|O Acre foi incorporado ao Brasil em 1903.
28|de Sergipe|Aracaju|Itabaiana|Maceió|Sergipe é o menor estado do Brasil em área.
16|do Amapá|Macapá|Santana|Boa Vista|Macapá é cortada pela linha do Equador.
14|de Roraima|Boa Vista|Rorainópolis|Macapá|É a única capital brasileira toda no hemisfério Norte.`});
/* linhas -> perguntas {p, c, e:[erradas], x:explicação, n:nível, uf} */
for(const m of MUNDOS){const L=m.q.trim().split('\n');m.q=L.map((l,i)=>{const a=l.split('|'),n=Math.min(4,Math.floor(i*5/L.length));
 return m.id=='capitais'?{p:'Qual é a capital '+a[1]+', em destaque no mapa?',c:a[2],e:[a[3],a[4]],x:a[5],n,uf:+a[0]}:{p:a[0],c:a[1],e:[a[2],a[3]],x:a[4],n}})}
