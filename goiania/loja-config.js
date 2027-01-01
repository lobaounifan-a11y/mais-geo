// Loja do Rolê: Pix, WhatsApp e preços. Mude os valores só aqui (em centavos: 199 = R$ 1,99) e aumente o ?v= deste arquivo no index.html e no caixa.html.
const LOJA_CFG={
 pix:{chave:'+5562992270232',nome:'PAULO ALBERTO N JUNIOR',cidade:'GOIANIA'}, // nome: até 25 letras, sem acento
 recebedor:'Paulo Alberto Nascimento Junior (Professor Lobão)',
 site:'https://maisgeo.com.br/goiania/',
 whats:'5562992270232',
 publica:'BLkZjBAl42hPjfXxM0nZ3QMcxpK7FrRDu6MNz_GQn2CMrI4R867bP7i-DU0yOYl9BB3M39ZVUlnEtGRfPF2IN6o',
 // contas que usam as personalizações sem pagar. Guarda só a impressão (SHA-256) do e-mail em minúsculas, para o endereço não ficar público.
 admin:['a9171cd49fa0371cc386fa133f8526da333d2808519ec7adafa845e4b917dc0c'],
 // itens do jogador: liberados por código, para sempre
 jogador:[
  {id:'cor',n:'Pintura da sua cor',d:'Qualquer cor, em qualquer veículo da garagem.',v:199},
  {id:'placa',n:'Placa com seu nome',d:'Até 8 letras na placa do carro.',v:199},
  {id:'buzina',n:'Buzina especial',d:'Berrante, parabéns ou fanfarra.',v:199},
  {id:'neon',n:'Luz neon',d:'Brilho colorido embaixo do carro.',v:299},
  {id:'rastro',n:'Rastro de flores',d:'Flor de ipê, pequi ou confete por onde você passa.',v:299},
  {id:'faixa',n:'Faixa com seu recado',d:'Até 24 letras, em cima do carro.',v:299}],
 pacote:{id:'tudo',n:'Pacote completo',d:'As 6 personalizações de uma vez.',v:790},
 // vídeo do voo automático sem a marca d'água: cada código vale 1 vídeo
 video:{id:'voovideo',n:'Vídeo do voo sem a marca',per:'por vídeo',d:'O vídeo do seu voo automático, limpo, pronto para postar.',v:300},
 // pedidos com recado ou marca: o professor confere antes de publicar. c: campos pedidos. t: tipo da placa. dias: quanto tempo fica.
 recados:[
  {id:'apoio',n:'Nome no mural',d:'Seu nome na lista de apoiadores do jogo.',v:500,c:['nome']},
  {id:'parabens',n:'Recado na cidade por 1 dia',d:'Uma placa com parabéns, pedido ou homenagem no lugar que você escolher.',v:990,c:['texto','lugar','dia'],t:'recado',dias:1},
  {id:'videorecado',n:'Vídeo com o Lobinho e o Velho Rocha',d:'Um vídeo curto com seu recado, para aniversário ou turma.',v:2990,c:['texto','dia']}],
 empresas:[
  {id:'letreiro',n:'Letreiro da loja',per:'por mês',d:'O nome do seu negócio no endereço dele, dentro do jogo.',v:1490,c:['marca','lugar'],t:'letreiro',dias:30},
  {id:'zap',n:'Letreiro com WhatsApp',per:'por mês',d:'O letreiro e um botão que abre o seu WhatsApp quando alguém passa perto.',v:2490,c:['marca','lugar','zap'],t:'letreiro',dias:30},
  {id:'outdoor',n:'Outdoor na avenida',per:'por mês',d:'Uma placa grande na avenida que você escolher, com uma frase.',v:2990,c:['marca','texto','lugar'],t:'outdoor',dias:30},
  {id:'chegada',n:'Vídeo Chegada',d:'O Lobinho e o Velho Rocha dirigem até a sua loja. Vídeo vertical, pronto para postar.',v:9700,c:['marca','lugar','texto']},
  {id:'combo',n:'Vídeo Chegada + 3 meses de letreiro com WhatsApp',d:'Separado, sairia por R$ 171,70.',v:13900,c:['marca','lugar','zap','texto'],t:'letreiro',dias:90},
  {id:'local',n:'Vídeo gravado na loja',d:'Começa no jogo e continua com a gravação de verdade no seu negócio. Em Goiânia, com data combinada.',v:29700,c:['marca','lugar','zap','texto']}]
};
const LOJA_CAMPOS={nome:['Nome que vai aparecer',30],marca:['Nome do negócio',28],texto:['Frase ou recado',60],lugar:['Endereço ou link do Google Maps',160],zap:['WhatsApp do negócio, com DDD',20],dia:['Para que dia?',20]};
const reais=v=>(v/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const b64u={de:b=>btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),para:s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),
 json:o=>b64u.de(new TextEncoder().encode(JSON.stringify(o))),lejson:s=>JSON.parse(new TextDecoder().decode(b64u.para(s)))};
