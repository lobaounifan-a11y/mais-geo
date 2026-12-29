/* BARALHOS, NÚMEROS E EXPLICAÇÕES.
   ATR: cada número comparável. n = nome, f = como escrever, e = o que significa, menor = o menor vence.
   BARALHOS: atr = números da carta; trunfo = sigla da carta Super Trunfo (perguntas em textos.js). */
const nf=(v,d=0)=>v.toLocaleString('pt-BR',{maximumFractionDigits:d,minimumFractionDigits:d});
const curto=v=>{const a=Math.abs(v),[q,s]=a>=1e12?[1e12,a>=2e12?' trilhões':' trilhão']:a>=1e9?[1e9,a>=2e9?' bilhões':' bilhão']:a>=1e6?[1e6,a>=2e6?' milhões':' milhão']:a>=1e4?[1e3,' mil']:[1,''];const x=v/q;return nf(x,q==1||Math.abs(x)>=100?0:1)+s};
const pct=v=>nf(v,1)+'%',usd=v=>'US$ '+curto(v),anos=v=>nf(v,1)+' anos',met=v=>nf(v)+' m',km=v=>nf(v)+' km',twh=v=>nf(v,v<10?1:0)+' TWh';
const ATR={
area:{n:'Área',f:v=>nf(v)+' km²',e:'É o tamanho do território. País grande costuma ter mais climas, solos e recursos, mas também distâncias maiores para vencer.',x:'cabe'},
pop:{n:'População',f:curto,e:'É o total de habitantes. Não confunda <b>populoso</b> (muita gente no total) com <b>povoado</b> (muita gente por km²).',x:'pop'},
pibpc:{n:'PIB per capita',f:v=>'US$ '+nf(v),e:'É a riqueza produzida no ano dividida pelo número de habitantes. É uma <b>média</b>: não mostra se essa renda é bem ou mal distribuída.',x:'pc'},
idh:{n:'IDH',f:v=>nf(v,3),e:'O Índice de Desenvolvimento Humano junta <b>saúde, educação e renda</b> numa nota de 0 a 1. Quanto mais perto de 1, melhor.',x:'idh'},
vida:{n:'Expectativa de vida',f:anos,e:'É quanto vive, em média, quem nasce hoje no país. Melhora com saúde, vacina, água tratada, comida e segurança.',x:'anos'},
urb:{n:'População urbana',f:pct,e:'Mostra quantas pessoas, em cada 100, vivem em cidades. Urbanização alta não garante cidade bem planejada.',x:'cem',q:'vivem em cidades'},
pib:{n:'PIB total',f:usd,e:'É o valor de tudo o que o país produziu no ano. Mede o tamanho da economia, não a vida de cada pessoa.',x:'pib'},
exp:{n:'Exportações',f:usd,e:'É o valor de bens e serviços vendidos a outros países. Países com portos movimentados podem exportar até mais que o próprio PIB, porque revendem produtos.',x:'vez'},
infl:{n:'Inflação',menor:1,f:pct,e:'É a alta geral dos preços em um ano. Com inflação alta, o mesmo dinheiro compra menos.',x:'pp'},
gini:{n:'Desigualdade (Gini)',menor:1,f:v=>nf(v,1),e:'O índice de Gini vai de 0 (todos com a mesma renda) a 100 (uma pessoa com tudo). Quanto menor, mais bem distribuída é a renda. Alguns países, como a Índia, medem o consumo das famílias, o que reduz o índice.',x:'pp'},
mil:{n:'Gasto militar',f:usd,e:'É o dinheiro gasto com forças armadas em um ano. Gastar mais mostra poder militar, não que o país seja melhor ou mais seguro.',x:'vez'},
milp:{n:'Gasto militar (% do PIB)',f:pct,e:'Mostra o peso das forças armadas na economia. Sobe muito em países em guerra ou em áreas de tensão.',x:'cem',q:'vão para as forças armadas'},
trop:{n:'Militares e paramilitares',f:curto,e:'Conta pessoas em serviço ativo e forças paramilitares treinadas. O número é de 2020, o último da base do Banco Mundial.',x:'vez'},
ogiv:{n:'Ogivas nucleares',f:v=>v?nf(v):'nenhuma',e:'Só nove países têm armas nucleares. As contas são estimativas, porque os governos guardam segredo.',x:'ogiva'},
emb:{n:'Embaixadas e consulados',f:v=>nf(v),e:'É o total de representações no exterior. Uma rede grande ajuda a negociar, fazer comércio e ganhar influência: isso é <b>poder político</b>.',x:'vez'},
co2:{n:'CO₂ por pessoa',menor:1,f:v=>nf(v,1)+' t',e:'É o gás carbônico emitido por habitante em um ano pela queima de combustíveis e pela indústria. Não inclui o desmatamento, que pesa muito no Brasil.',x:'vez'},
pm:{n:'Poluição do ar',menor:1,f:v=>nf(v,1)+' µg/m³',e:'Mede as partículas finas (PM2,5) que entram nos pulmões. A OMS recomenda no máximo 5. Além da fumaça, a poeira de desertos também conta.',x:'vez'},
vflor:{n:'Saldo anual de floresta',f:v=>(v>0?'+':'')+(Math.abs(v)<1e4?nf(v):curto(v))+' ha',e:'É a área de floresta que o país ganhou menos a que perdeu. Atenção: plantação de árvores também entra como ganho, e ela não substitui a mata nativa.',x:'saldo'},
flor:{n:'Território com floresta',f:pct,e:'Mostra a parte do país coberta por florestas. Países de clima seco têm pouca floresta por natureza, não só por desmatamento.',x:'cem',q:'têm floresta',t:1},
prot:{n:'Áreas protegidas',f:pct,e:'Soma as áreas de proteção em terra e no mar. Estar protegida na lei é o primeiro passo; falta fiscalizar.',x:'cem',q:'são protegidos por lei',t:1},
saneam:{n:'Saneamento básico',f:pct,e:'Mostra quem tem banheiro próprio ligado a rede ou fossa adequada. Sem isso, o esgoto polui rios e espalha doenças.',x:'cem',q:'têm saneamento básico'},
renov:{n:'Eletricidade renovável',f:pct,e:'É a parte da eletricidade feita com água, vento, sol, biomassa e calor da Terra. Vale só para eletricidade; carros e fábricas usam outras fontes.',x:'cem',q:'vêm de fontes renováveis',u:'unidades'},
elet:{n:'Eletricidade gerada',f:twh,e:'É toda a eletricidade produzida em um ano. 1 TWh equivale a 1 bilhão de kWh, a unidade da conta de luz.',x:'vez'},
hidro:{n:'Energia hidrelétrica',f:twh,e:'Depende de rios com muita água e de desníveis no relevo. É renovável, mas represas alagam terras e deslocam pessoas.',x:'vez'},
solve:{n:'Energia solar e eólica',f:twh,e:'São as fontes que mais crescem no mundo. Dependem do sol e do vento, por isso variam ao longo do dia.',x:'vez'},
petro:{n:'Produção de petróleo',f:v=>v<.05?'quase nada':nf(v,v<10?1:0)+' mi t',e:'Em milhões de toneladas por ano. O petróleo se forma em bacias sedimentares ao longo de milhões de anos e não se renova.',x:'vez'},
cons:{n:'Consumo de energia por pessoa',f:v=>curto(v)+' kWh',e:'Soma toda a energia usada, não só a eletricidade. Cresce com indústria, carro, aquecimento e ar-condicionado.',x:'vez'},
net:{n:'Usuários de internet',f:pct,e:'Quem fica fora da internet perde acesso a estudo, trabalho e serviços. Essa diferença se chama <b>exclusão digital</b>.',x:'cem',q:'usam internet'},
cel:{n:'Celulares por 100 pessoas',f:v=>nf(v),e:'Conta linhas, não pessoas. Passa de 100 quando muita gente tem mais de um chip.',x:'vez'},
voo:{n:'Passageiros de avião',f:curto,e:'Conta quem voou em empresas aéreas registradas no país. Por isso, países pequenos com uma grande companhia aparecem na frente.',x:'vez'},
porto:{n:'Contêineres nos portos',f:curto,e:'Conta contêineres de tamanho padrão (TEU). O navio leva a maior parte das mercadorias do comércio mundial.',x:'vez'},
alto:{n:'Ponto mais alto',f:met,e:'As maiores montanhas são <b>dobramentos modernos</b>, erguidos pelo choque de placas. Áreas antigas, como o Brasil, já foram muito desgastadas.',x:'met'},
baixo:{n:'Ponto mais baixo',menor:1,f:v=>v?met(v):'nível do mar',e:'Número negativo indica <b>depressão absoluta</b>: terra abaixo do nível do mar.',x:'met'},
desn:{n:'Desnível total',f:met,e:'É a diferença entre o ponto mais alto e o mais baixo do país.',x:'met'},
media:{n:'Altitude média',f:met,e:'Resume o relevo do país inteiro. Um pico isolado quase não muda a média; um grande planalto muda muito.',x:'met'},
comp:{n:'Comprimento',f:km,e:'Vai da nascente mais distante até a foz. As medidas variam entre as fontes, porque é difícil decidir onde o rio nasce.',x:'km'},
bacia:{n:'Área da bacia',f:v=>nf(v)+' km²',e:'<b>Bacia hidrográfica</b> é toda a área que manda água para o rio e seus afluentes.',x:'cabeR'},
vazao:{n:'Vazão média',f:v=>nf(v)+' m³/s',e:'É a água que passa em um segundo. 1 m³ são mil litros. Depende da chuva e do tamanho da bacia.',x:'vez'},
vesp:{n:'Água por km² de bacia',f:v=>nf(v,1)+' L/s',e:'Divide a vazão pela área da bacia. Mostra se o rio corre em região chuvosa ou seca, sem importar o tamanho dele.',x:'vez'}};

/* Artigo de cada país, para escrever "do Brasil", "nos Estados Unidos", "em Cuba". */
const ARTIGOS={o:'BR CL UY PY PE EC SR MX CA HT PA GB EG KE MA SN NE JP PK VN KZ IR IQ SD',a:'AR BO CO VE GY JM CR DE FR IT ES RU UA PL SE NO FI IS BE CH AT GR HU RO NG ZA ET LY DZ TZ CN IN KR KP ID TH MN SA TR AU NZ FM CD',os:'US NL AE',as:'PH SB MH'};
const artigo=c=>c.arte?'o':Object.keys(ARTIGOS).find(a=>ARTIGOS[a].split(' ').includes(c.id))||'';
const liga=(pre,sem)=>c=>{const a=artigo(c);return (a?pre+a:sem)+' <b>'+c.nome+'</b>'};
const de=liga('d','de'),em=liga('n','em'),ao=c=>{const a=artigo(c);return (a?a+' ':'')+'<b>'+c.nome+'</b>'},Ao=c=>{const t=ao(c);return t[0]=='<'?t:t[0].toUpperCase()+t.slice(1)},Em=c=>{const t=em(c);return t[0].toUpperCase()+t.slice(1)};
const plural=c=>artigo(c).length>1;

/* Compara a carta que venceu (a) com a última (b) e escreve a frase. */
const explica=(k,a,b)=>{
 const A=ATR[k],p=a.v[k][0],q=b.v[k][0],M=Math.max(p,q),m=Math.min(p,q),G=p>=q?a:b,H=p>=q?b:a,r=m>0?M/m:0,x=(r-1)*100,z=c=>c.v,
 n=nf(r,r<10?1:0),pc=nf(x,x<1?1:0)+'%',muito=r>=1.95,tem=c=>plural(c)?'têm':'tem',teste=c=>z(c).area&&z(c).pop&&z(c).pop[0]/z(c).area[0];
 if(p==q)return `${Ao(a)} e ${ao(b)} têm o mesmo valor: ${A.f(p)}.`;
 const geral=!r?`${Ao(G)} ${tem(G)} ${A.f(M)}. ${Ao(H)} ${tem(H)} ${A.f(m)}.`:muito?`${Ao(G)} ${tem(G)} cerca de ${n} vezes o valor ${de(H)}.`:`${Ao(G)} ${plural(G)?'superam':'supera'} ${ao(H)} em ${pc}.`;
 switch(A.x){
 case'cabe':case'cabeR':{const t=A.x=='cabe';return muito?`${t?'O território':'A bacia'} ${de(H)} cabe ${n} vezes ${t?'no território':'na bacia'} ${de(G)}.`:`Os tamanhos são próximos: a área ${de(G)} é ${pc} maior que a ${de(H)}.`}
 case'pop':{let s=muito?`A população ${de(G)} é cerca de ${n} vezes a ${de(H)}.`:`A população ${de(G)} é ${pc} maior que a ${de(H)}.`;const d=teste(G),e=teste(H),f=v=>nf(v,v<10?1:0)+' hab./km²';if(d&&e)s+=d<e?` Mas a densidade é maior ${em(H)}: ${f(e)}, contra ${f(d)}.`:` A densidade também é maior: ${f(d)}, contra ${f(e)}.`;return s}
 case'pc':{let s=`Se a riqueza fosse dividida por igual, cada habitante ${de(G)} teria ${muito?`cerca de ${n} vezes o valor de cada habitante`:`${pc} a mais que cada habitante`} ${de(H)}.`;if(z(G).pib&&z(H).pib&&z(G).pib[0]<z(H).pib[0])s+=` Repare: o PIB total ${de(H)} é maior, mas é dividido por mais gente.`;return s}
 case'pib':{let s=muito?`A economia ${de(G)} é cerca de ${n} vezes a ${de(H)}.`:`A economia ${de(G)} é ${pc} maior que a ${de(H)}.`;if(z(G).pibpc&&z(H).pibpc)s+=z(G).pibpc[0]<z(H).pibpc[0]?` Por pessoa, porém, o valor é maior ${em(H)}.`:` Por pessoa, o valor também é maior.`;return s}
 case'idh':{const f=v=>v>=.8?'muito alto':v>=.7?'alto':v>=.55?'médio':'baixo';let s=f(p)==f(q)?`Os dois estão na mesma faixa da ONU: IDH ${f(p)}.`:`Pela faixa da ONU, o IDH ${de(a)} é ${f(p)} e o ${de(b)}, ${f(q)}.`;if(z(a).vida&&z(b).vida){const d=z(a).vida[0]-z(b).vida[0];if(d>=1)s+=` Uma pista está na saúde: ${em(a)}, vive-se em média ${nf(d,1)} anos a mais.`}return s}
 case'anos':return `Quem nasce ${em(a)} vive, em média, ${nf(M-m,1)} ${M-m<2?'ano':'anos'} a mais que quem nasce ${em(b)}.`;
 case'cem':{const f=v=>nf(v,v<10?1:0),un=A.t?'de cada 100 km²':A.u?'de cada 100 unidades de eletricidade':k=='milp'?'de cada 100 dólares da economia':'de cada 100 pessoas';return `${Em(a)}, ${un}, ${f(p)} ${A.q}. ${Em(b)}, são ${f(q)}.`}
 case'pp':return `${Ao(a)} ${tem(a)} ${A.f(p)} e ${ao(b)}, ${A.f(q)}. A diferença é de ${nf(M-m,1)} pontos, e aqui o menor é melhor.`;
 case'ogiva':return m?geral:`${Ao(G)} ${tem(G)} ${nf(M)} ogivas; ${ao(H)} não ${tem(H)} nenhuma.`;
 case'saldo':{const h=v=>{const t=curto(Math.abs(v));return t+(/milh|bilh/.test(t)?' de':'')+' hectares'},f=(c,v)=>{const s=plural(c)?'m':'';return v>0?`ganha${s} cerca de ${h(v)}`:v<0?`perde${s} cerca de ${h(v)}`:`não ganha${s} nem perde${s}`};return `Por ano, ${ao(a)} ${f(a,p)} de floresta. Já ${ao(b)} ${f(b,q)}. Um hectare é um quadrado de 100 m por 100 m.`}
 case'met':{const f=c=>`<b>${c.nome}</b>: ${A.f(z(c)[k][0])}${k=='alto'&&c.pico?` (${c.pico})`:''}.`;return `A diferença é de ${nf(M-m)} m. ${f(a)} ${f(b)}`}
 case'km':return `${Ao(a)} tem ${nf(M-m)} km a mais que ${ao(b)}. Para comparar, o Brasil tem cerca de 4.300 km de norte a sul.`}
 return geral+(A.menor?' Aqui, o menor vence.':'')};

{
const T=Object.fromEntries(TEXTOS.map(t=>[t[0],t])),P=Object.fromEntries(PAISES.map(p=>[p.id,{...p,nome:T[p.id][1],cu:T[p.id][2],sub:'Capital: '+p.cap}]));
for(const p of Object.values(P))p.v.ogiv??=[0,2026]; /* só nove países têm ogivas */
const cont=c=>PAISES.filter(p=>p.cont==c).map(p=>P[p.id]),lista=s=>s.split(' ').map(i=>P[i]),geral=['area','pop','pibpc','idh','vida','urb'];
/* poder político: o selo desempata */
const ONU='US RU CN FR GB'.split(' '),G20='US CN RU FR GB DE IT CA JP KR IN ID AU BR MX AR TR SA ZA'.split(' '),BRICS='BR RU IN CN ZA EG ET IR AE ID'.split(' '),OTAN='US CA GB FR DE IT ES PT PL NL BE NO SE FI IS GR HU RO TR'.split(' ');
const selos=c=>[ONU.includes(c)&&'Vaga fixa na ONU',G20.includes(c)&&'G20',BRICS.includes(c)&&'BRICS',OTAN.includes(c)&&'OTAN'].filter(Boolean);
const arteRio=k=>{const t=TRACOS[k];return `<svg viewBox="0 0 300 180" role="img" aria-label="Mapa do rio"><path d="${t.t}" fill="#efe6c8"/><path d="${t.f}" fill="none" stroke="#b9ab82" stroke-width="1" stroke-dasharray="4 3"/><path d="${t.r}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="${t.r}" fill="none" stroke="#0b6fb5" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>`};
var BARALHOS=[
{id:'americas',nome:'Américas',sub:'países',cor:'#b3261e',trunfo:'PA',atr:geral,cartas:cont('americas')},
{id:'europa',nome:'Europa',sub:'países',cor:'#1f5fa8',trunfo:'IS',atr:geral,cartas:cont('europa')},
{id:'africa',nome:'África',sub:'países',cor:'#8a5a00',trunfo:'CD',atr:geral,cartas:cont('africa')},
{id:'asia',nome:'Ásia',sub:'países',cor:'#7b2d8b',trunfo:'SG',atr:geral,cartas:cont('asia')},
{id:'oceania',nome:'Oceania',sub:'todos os países',cor:'#00757f',trunfo:'TV',atr:geral,cartas:cont('oceania')},
{id:'economia',nome:'Economia',sub:'PIB, exportações, inflação',cor:'#0b7a34',trunfo:'NL',atr:['pib','pibpc','exp','infl','gini'],cartas:lista('US CN DE JP IN GB FR IT CA BR RU KR AU MX ES ID NL SA TR CH PL AR SE NO SG AE ZA EG VN CL')},
{id:'poder',nome:'Poder e armas',sub:'militar e diplomacia',cor:'#37474f',trunfo:'CR',selos:1,atr:['mil','milp','trop','ogiv','emb'],cartas:lista('US CN RU IN PK KP IL FR GB DE JP KR TR SA BR IT AU ID ES CA PL ZA MX AR UA IR EG CR').map(c=>({...c,selo:selos(c.id),sub:selos(c.id).join(' · ')||c.sub}))},
{id:'ambiente',nome:'Problemas ambientais',sub:'poluição, florestas, esgoto',cor:'#2e6b2e',trunfo:'TV',atr:['co2','pm','vflor','flor','prot','saneam'],cartas:lista('BR US CN IN ID RU CD NG AU CA DE FR GB JP SA AE EG ZA MX AR BO PE BD PK VN CR MG ET FI TV')},
{id:'energia',nome:'Fontes de energia',sub:'renováveis, petróleo, consumo',cor:'#c04a00',trunfo:'IS',atr:['renov','elet','hidro','solve','petro','cons'],cartas:lista('BR US CN IN RU CA SA IR IQ AE NO IS DE FR GB ES JP KR AU PY VE MX AR CL NG ET EG VN SE ID')},
{id:'redes',nome:'Transportes e comunicações',sub:'aviões, portos, internet',cor:'#5b3fa0',trunfo:'PA',atr:['net','cel','voo','porto'],cartas:lista('BR US CN IN JP KR DE GB FR ES NL TR AE SA SG ID VN TH AU ZA EG NG KE ET MA MX CO CL PA RU')},
{id:'rios',nome:'Rios do mundo',sub:'tamanho, bacia, vazão',cor:'#0b5f95',trunfo:'SFR',atr:['comp','bacia','vazao','vesp'],cartas:RIOS.filter(r=>TRACOS[r.id]).map(r=>({...r,arte:arteRio(r.id),p:TRACOS[r.id].p}))},
{id:'relevo',nome:'Relevo do mundo',sub:'montanhas e depressões',cor:'#6d4c33',trunfo:'CL',atr:['alto','baixo','desn','media'],cartas:PAISES.filter(p=>p.pico).map(p=>({...P[p.id],sub:'Ponto mais alto: '+p.pico}))}];
}
const FONTES='Jogo dos professores Rocha e Lobão. Dados: Banco Mundial, PNUD e Our World in Data (Ember, FAO, Energy Institute), SIPRI, Federação dos Cientistas Americanos, Lowy Institute e Wikipédia (rios e relevo). Mapas: Natural Earth. Bandeiras: flag-icons.';
