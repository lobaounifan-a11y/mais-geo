// As 6 rotas, usadas pelo jogo, pelas aulas (aulas/) e pela página inicial do site. ps = as paradas, na ordem; cada uma é um id de lugares.js.
const ROTAS=[
{id:'capital',n:'A capital planejada',cor:'#c2431d',d:'Quem desenhou Goiânia, por que a capital mudou e o que é art déco.',ps:['praca','palacio','relogio','grande-hotel','teatro','praca-do-cruzeiro']},
{id:'antes',n:'Goiás antes de Goiânia',cor:'#8a4f12',d:'Arte nas pedras, povos indígenas, ouro, bandeiras, Campinas e quilombos.',ps:['instituto-de-pre-historia-ig','museu-antropologico-da-ufg','museu-zoroastro-artiaga','bandeirante','praca-joaquim-lucio','memorial-do-cerrado']},
{id:'cresceu',n:'A cidade que cresceu',cor:'#7a3f9b',d:'Migração, grafite, moradia, prédios altos e a divisa que virou rua.',ps:['mercado-da-vila-nova','beco-da-codorna','hospital-de-urgencias-noroes','shopping-bougainville','parque-flamboyant','buriti-shopping']},
{id:'cerrado',n:'Cerrado, água e clima',cor:'#23743b',d:'Para onde vai a chuva: rio, bosque, nascente, lago, morro e raiz.',ps:['parque-leolidio-caiado','bosque','parque-vaca-brava','parque-cascavel','morro-da-serrinha','jardim-botanico']},
{id:'economia',n:'Economia e transporte',cor:'#1d57b5',d:'Trabalho, indústria, trilhos, rodovias, ônibus e a comida do dia.',ps:['camelodromo-do-centro','antiga-escola-tecnica-ifg','estacao','rodoviaria-e-araguaia-shoppi','praca-da-biblia','ceasa-goias']},
{id:'cidadania',n:'Cidadania, saúde e memória',cor:'#a8233c',d:'Leis, impostos, SUS, Césio-137, ditadura e hanseníase.',ps:['camara-municipal','cesio','hospital-geral-hgg','memorial-dos-desaparecidos-p','paco-municipal','colonia-santa-marta']}
];
// selo de cada rota: moldura art déco com um desenho no meio
const SELOS={
capital:'<path d="M50 72 20 34M50 72 34 26M50 72V22M50 72 66 26M50 72 80 34" stroke-width="5"/><circle cx="50" cy="72" r="8" fill="currentColor"/>',
antes:'<path d="M30 74V50l-10-8V28m10 22h36V74M42 50v24M56 50v24M66 50l8-10V28l-8-8m8 8 10-6" stroke-width="5"/>',
cresceu:'<path d="M22 76V54h14v22M42 76V24h16v52M64 76V40h14v36M16 76h68M47 34h6M47 44h6M47 54h6" stroke-width="5"/>',
cerrado:'<path d="M50 52v24M50 64 36 54M50 60l14-10M36 80h28" stroke-width="5"/><path d="M28 44a13 13 0 0 1 9-20 15 15 0 0 1 27-2 13 13 0 0 1 9 22 11 11 0 0 1-12 8H38a11 11 0 0 1-10-8z" fill="currentColor"/>',
economia:'<rect x="20" y="30" width="60" height="36" rx="5" stroke-width="5"/><path d="M20 50h60M40 30v20M60 30v20" stroke-width="5"/><circle cx="34" cy="70" r="7" fill="currentColor"/><circle cx="66" cy="70" r="7" fill="currentColor"/>',
cidadania:'<path d="M50 22v52M34 76h32M24 34h52M24 34 14 54h20zM76 34 66 54h20z" stroke-width="5"/>'};
const selo=(id,tam=96,on=true)=>{const r=ROTAS.find(r=>r.id==id);return`<svg class="selo" width="${tam}" height="${tam}" viewBox="0 0 100 100" aria-hidden="true" style="color:${on?'#fff8e8':'#8d8672'}"><path d="M30 2h40l28 28v40L70 98H30L2 70V30z" fill="${on?r.cor:'#e9dfc6'}" ${on?'':'stroke="#b9ae91" stroke-width="2" stroke-dasharray="5 4"'}/><path d="M32 7h36l25 25v36L68 93H32L7 68V32z" fill="none" stroke="currentColor" stroke-width="1.6"/><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${SELOS[id]}</g></svg>`};
if(typeof module!='undefined')module.exports={ROTAS};
