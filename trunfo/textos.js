/* TEXTOS DAS CARTAS. Uma linha por país: sigla | nome na carta | curiosidade.
   Pode editar à vontade; os números ficam em dados.js. */
const TEXTOS=`
BR|Brasil|Faz fronteira com quase toda a América do Sul. Só Chile e Equador não encostam nele.
AR|Argentina|Tem a montanha mais alta das Américas, o Aconcágua, com mais de 6.900 m.
CL|Chile|Tem cerca de 4.300 km de norte a sul e, em média, menos de 200 km de largura.
UY|Uruguai|Quase toda a sua eletricidade vem de fontes renováveis, como vento e água.
PY|Paraguai|Não tem mar, mas divide com o Brasil a usina de Itaipu. O guarani é língua oficial, ao lado do espanhol.
BO|Bolívia|O Salar de Uyuni é o maior deserto de sal do mundo e guarda muito lítio, usado em baterias. O governo funciona em La Paz.
PE|Peru|A batata nasceu na região dos Andes, e o Peru ainda cultiva milhares de variedades.
EC|Equador|Leva o nome da linha que corta o país. Suas ilhas Galápagos inspiraram Charles Darwin.
CO|Colômbia|É o único país da América do Sul com praia no Pacífico e no mar do Caribe.
VE|Venezuela|Tem a maior queda-d'água do mundo, o Salto Ángel, com 979 m, e enormes reservas de petróleo.
GY|Guiana|É o único país da América do Sul com inglês como língua oficial. O petróleo, explorado desde 2019, fez a economia disparar.
SR|Suriname|É o menor país independente da América do Sul, fala holandês e tem mais de 90% do território com floresta.
MX|México|A capital foi construída sobre um antigo lago e, por isso, afunda um pouco a cada ano.
US|Estados Unidos|Compraram o Alasca da Rússia em 1867.
CA|Canadá|Tem o litoral mais longo do mundo e uma população concentrada perto da fronteira com os Estados Unidos.
CU|Cuba|É a maior ilha do Caribe e vive sob embargo dos Estados Unidos desde os anos 1960.
HT|Haiti|Ficou independente em 1804, depois de uma revolução feita por pessoas escravizadas.
JM|Jamaica|É o berço do reggae e tem grandes reservas de bauxita, o minério do alumínio.
CR|Costa Rica|Aboliu o exército em 1948 e ficou famosa pela proteção das florestas.
PA|Panamá|O canal, com cerca de 80 km, liga o Atlântico ao Pacífico e poupa aos navios a volta pela América do Sul.
DE|Alemanha|Ficou dividida em dois países de 1949 a 1990. O Muro de Berlim caiu em 1989.
FR|França|Sua fronteira terrestre mais longa é com o Brasil, na Guiana Francesa.
GB|Reino Unido|Reúne quatro nações: Inglaterra, Escócia, País de Gales e Irlanda do Norte.
IT|Itália|Tem dois países inteiros dentro do seu território: o Vaticano e San Marino.
ES|Espanha|Tem duas cidades no norte da África: Ceuta e Melilla.
PT|Portugal|O Cabo da Roca é o ponto mais a oeste da Europa continental.
RU|Rússia|É o maior país do mundo, com 11 fusos horários, na Europa e na Ásia.
UA|Ucrânia|Seu solo escuro e fértil, o tchernoziom, faz dela um grande celeiro de grãos.
PL|Polônia|Depois da Segunda Guerra, suas fronteiras foram deslocadas para o oeste.
SE|Suécia|Depois de cerca de 200 anos fora de alianças militares, entrou na OTAN em 2024.
NO|Noruega|Guarda boa parte do dinheiro do petróleo em um dos maiores fundos de investimento do mundo.
FI|Finlândia|É conhecida como terra dos mil lagos, mas tem mais de 180 mil.
IS|Islândia|Fica sobre a dorsal onde as placas Norte-Americana e Euroasiática se afastam. Tem vulcões, gêiseres e energia limpa.
NL|Países Baixos|Cerca de um quarto do território fica abaixo do nível do mar, protegido por diques.
BE|Bélgica|Bruxelas abriga as sedes da OTAN e das principais instituições da União Europeia.
CH|Suíça|Tem quatro línguas nacionais: alemão, francês, italiano e romanche.
AT|Áustria|Os Alpes cobrem mais da metade do país.
GR|Grécia|Tem milhares de ilhas, mas só pouco mais de 200 são habitadas.
HU|Hungria|A capital nasceu da união de Buda e Peste, uma de cada lado do rio Danúbio.
RO|Romênia|Abriga a maior parte do delta do Danúbio, uma das maiores áreas úmidas da Europa.
NG|Nigéria|É o país mais populoso da África e tem um cinema gigante, apelidado de Nollywood.
EG|Egito|Cerca de 95% da população vive perto do rio Nilo. O resto do país é quase todo deserto.
ZA|África do Sul|Tem três capitais: Pretória, Cidade do Cabo e Bloemfontein.
ET|Etiópia|Seu calendário tem 13 meses. Foi ocupada pela Itália de 1936 a 1941, mas não virou colônia na Partilha da África.
CD|RD Congo|Produz mais da metade do cobalto do mundo, metal usado nas baterias de celulares e carros elétricos.
KE|Quênia|É cortado pelo Vale do Rift, uma enorme fenda onde a África está se abrindo.
AO|Angola|Fala português e tem no petróleo o seu principal produto de exportação.
MZ|Moçambique|Fala português e está na rota dos ciclones do oceano Índico, como o Idai, de 2019.
MA|Marrocos|Fica a cerca de 14 km da Espanha, do outro lado do estreito de Gibraltar.
DZ|Argélia|É o maior país da África, e mais de 80% dele fica no deserto do Saara.
LY|Líbia|Leva água de aquíferos do Saara até o litoral por uma rede gigante de tubulações.
GH|Gana|O lago Volta, criado por uma barragem, é um dos maiores lagos artificiais do mundo.
SN|Senegal|A península de Cabo Verde, onde fica Dacar, é o ponto mais a oeste da África continental.
TZ|Tanzânia|Abriga o Kilimanjaro, a montanha mais alta da África, com 5.895 m.
RW|Ruanda|É um dos poucos países em que as mulheres são maioria no Parlamento.
BW|Botsuana|Enriqueceu com diamantes. O rio Okavango termina num delta no interior, sem chegar ao mar.
MG|Madagascar|Cerca de 90% das suas plantas e animais não existem em nenhum outro lugar.
CV|Cabo Verde|São dez ilhas vulcânicas no Atlântico, onde a língua oficial é o português.
SD|Sudão|Tem mais pirâmides que o Egito, herança do reino de Cuxe.
NE|Níger|É um dos países mais jovens do mundo: quase metade da população tem menos de 15 anos.
CN|China|É enorme de leste a oeste, mas usa um único fuso horário oficial.
IN|Índia|Segundo a ONU, passou a China em 2023 e virou o país mais populoso do mundo.
JP|Japão|É formado por mais de 14 mil ilhas e fica no encontro de quatro placas tectônicas.
KR|Coreia do Sul|Tem uma das menores taxas de filhos por mulher do mundo.
KP|Coreia do Norte|Uma faixa desmilitarizada de cerca de 4 km de largura a separa da Coreia do Sul desde 1953. Poucos dados do país são confiáveis.
ID|Indonésia|Tem mais de 17 mil ilhas e muitos vulcões ativos, no Círculo de Fogo do Pacífico.
PK|Paquistão|Na divisa com a China fica o K2, a segunda montanha mais alta do mundo.
BD|Bangladesh|Ocupa o delta dos rios Ganges e Brahmaputra. É baixo, plano e sujeito a grandes inundações.
VN|Vietnã|É o segundo maior produtor de café do mundo, atrás só do Brasil.
TH|Tailândia|É o único país do Sudeste Asiático que não foi colônia europeia.
PH|Filipinas|Tem mais de 7 mil ilhas e recebe cerca de 20 ciclones tropicais por ano na sua região.
SG|Singapura|É uma cidade que é um país. Aumentou o território em cerca de 25% com aterros sobre o mar.
KZ|Cazaquistão|É o maior país do mundo sem saída para o oceano.
MN|Mongólia|É o país independente com menor densidade demográfica do mundo.
IR|Irã|Fica ao lado do estreito de Ormuz, passagem de boa parte do petróleo mundial.
IQ|Iraque|Entre os rios Tigre e Eufrates ficava a Mesopotâmia, berço das primeiras cidades.
IL|Israel|Tira do mar, por dessalinização, grande parte da água que bebe.
SA|Arábia Saudita|É o maior país do mundo sem rios permanentes.
AE|Emirados Árabes|É a união de sete emirados. A maior parte dos moradores é imigrante.
TR|Turquia|Istambul fica em dois continentes, separados pelo estreito de Bósforo.
AU|Austrália|É o único país que ocupa um continente inteiro. Quase todos vivem perto do litoral.
NZ|Nova Zelândia|Em 1893, foi o primeiro país em que as mulheres puderam votar em eleições nacionais.
PG|Papua Nova Guiné|Tem mais de 800 línguas, mais que qualquer outro país.
FJ|Fiji|Tem mais de 300 ilhas, e cerca de um terço delas é habitado.
SB|Ilhas Salomão|Foram palco da batalha de Guadalcanal, na Segunda Guerra Mundial.
VU|Vanuatu|O vulcão Yasur está em erupção quase contínua há séculos.
WS|Samoa|Pulou o dia 30 de dezembro de 2011 para mudar de lado na Linha Internacional de Data.
TO|Tonga|É um reino. Em 2022, teve uma das erupções vulcânicas mais fortes já registradas.
KI|Kiribati|Suas ilhas se espalham pelos quatro hemisférios: Norte, Sul, Leste e Oeste.
FM|Micronésia|Guarda Nan Madol, uma antiga cidade de pedra erguida sobre um recife de coral.
MH|Ilhas Marshall|Foram palco de 67 testes nucleares dos Estados Unidos entre 1946 e 1958.
PW|Palau|Criou, em 2009, o primeiro santuário nacional de tubarões do mundo.
NR|Nauru|É a menor república do mundo. Enriqueceu com fosfato, até a mineração destruir quase toda a ilha.
TV|Tuvalu|Suas ilhas ficam, em média, só uns 2 m acima do mar. O país corre o risco de perder terras com a subida do mar.
`.trim().split('\n').map(l=>l.split('|'));

/* Perguntas do Super Trunfo: a primeira resposta é a certa. */
const DESAFIOS={
PA:[['Quais oceanos o Canal do Panamá liga?','Atlântico e Pacífico','Atlântico e Índico','Pacífico e Índico'],['O Panamá fica em que parte da América?','América Central','América do Sul','América do Norte'],['O que os navios evitam ao usar o canal?','A volta pelo sul da América do Sul','A volta pelo sul da África','A passagem pelo Ártico']],
IS:[['Por que a Islândia tem tantos vulcões?','Fica onde duas placas se afastam','Fica no Círculo de Fogo do Pacífico','Fica no centro de uma placa antiga'],['De onde vem quase toda a eletricidade da Islândia?','Da água e do calor da Terra','Do carvão e do petróleo','Da energia nuclear'],['Em que oceano fica a Islândia?','Atlântico Norte','Pacífico Norte','Índico']],
CD:[['Que metal da RD Congo vai para baterias de celular?','Cobalto','Ferro','Estanho'],['Qual grande bioma cobre boa parte da RD Congo?','Floresta equatorial','Taiga','Tundra'],['Qual é a capital da RD Congo?','Kinshasa','Nairóbi','Brazzaville']],
SG:[['Como Singapura aumentou o seu território?','Com aterros sobre o mar','Comprando terras da Malásia','Secando um grande lago'],['Singapura fica perto de qual linha imaginária?','Equador','Trópico de Câncer','Círculo Polar Ártico'],['Por que o porto de Singapura é tão importante?','Fica na rota do estreito de Malaca','Fica na entrada do Canal de Suez','Fica no mar Mediterrâneo']],
TV:[['Que problema ambiental mais ameaça Tuvalu?','A subida do nível do mar','A desertificação','O derretimento do solo congelado'],['De que são feitas as ilhas de Tuvalu?','De corais','De granito antigo','De gelo'],['Em que oceano fica Tuvalu?','Pacífico','Atlântico','Índico']],
NL:[['O que protege as terras baixas dos Países Baixos?','Diques','Cordilheiras','Geleiras'],['Que grande porto europeu fica nos Países Baixos?','Roterdã','Hamburgo','Marselha'],['Como se chama a terra conquistada do mar ali?','Pôlder','Fiorde','Planalto']],
CL:[['Que cordilheira atravessa o Chile de norte a sul?','Andes','Alpes','Himalaia'],['Por que o Chile tem tantos terremotos?','A placa de Nazca mergulha sob a Sul-Americana','Fica no meio de uma placa','As placas ali se afastam'],['Que deserto muito seco fica no norte do Chile?','Atacama','Saara','Gobi']],
SFR:[['Em que estado nasce o rio São Francisco?','Minas Gerais','Bahia','Goiás'],['Que clima domina o médio e o baixo São Francisco?','Semiárido','Equatorial','Subtropical'],['Para onde a transposição leva água do rio?','Nordeste Setentrional','Sul do Brasil','Amazônia']],
CR:[['O que a Costa Rica aboliu em 1948?','O exército','A moeda','A eleição'],['A Costa Rica fica entre quais países?','Nicarágua e Panamá','México e Guatemala','Colômbia e Equador'],['Pelo que a Costa Rica é conhecida no mundo?','Proteção das florestas','Exportação de petróleo','Armas nucleares']]};
