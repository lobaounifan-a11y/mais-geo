# Site do Mais Geo

Aulas interativas de Geografia do canal Mais Geo.

- Aula nova: copie um bloco no começo da lista `AULAS`, em `aulas.js`. O próprio arquivo explica cada campo. Ao mudar `aulas.js` ou `site.js`, aumente o `?v=` dele no `index.html`, para o navegador não usar a versão guardada.
- Aula do jogo Corrida do Relevo leva `serie:'relevo'`: aparece no fim da lista geral e no botão "Corrida do Relevo".
- Aulas do Rolê em Goiânia: lista `ROTAS`, em `site.js`. Aparecem no botão "Rolê em Goiânia".
- Jogo novo: inclua um cartão na faixa `#jogos`, no topo do `index.html`. O selo "Nova" vai sozinho nas 3 primeiras aulas da lista.
- Vídeo curto novo: inclua uma linha em `VIDEOS`, no mesmo arquivo.
- Playlists: rode `python3 playlists.py` para atualizar as seções com os vídeos novos do canal. Playlist nova entra na lista `GRUPOS`.
- As aulas ficam no repositório `lobaounifan-a11y.github.io`, na pasta `aulas/`.
- `mapa.js` junta d3-geo (licença ISC), topojson-client (ISC) e o mapa world-atlas (Natural Earth, domínio público).
- Números do canal (topo): `canal.js`, atualizado todo dia pelo GitHub. Para atualizar na hora, rode `python3 canal.py`.
- Visitas ao site (topo): `contador.js`. O total fica no serviço gratuito Abacus; se ele sair do ar, só esse número some da página. O contador só soma nos endereços da linha `noAr`: se o site mudar de endereço, inclua o novo ali.

## Snake Mais Geo (`snake/`)

- `temas.js`: os 25 mundos e o mundo extra de capitais. Cada linha é uma pergunta: `Pergunta | certa | errada | errada | explicação`. São 20 por mundo, 4 de cada nível, na ordem.
- `jogo.js`: tabuleiro, partida, ranking e criador de jogos. Tudo fica no aparelho; o link da turma leva o jogo dentro dele.
- `planilha.js`: lê .xlsx, .csv e listas coladas. `modelo-snake-mais-geo.xlsx` é o modelo para baixar.
- `estados.js`: contornos do IBGE. `icones.js`: Material Design Icons.

## Rolê em Goiânia (`goiania/`)

- `lugares.js`: os 104 lugares, com posição, fala e pergunta (a primeira opção é a certa; o jogo embaralha). Mantenha as opções com tamanho parecido.
- `conteudo.js`: falas e perguntas dos 8 lugares principais e as curiosidades dos pequis.
- `modelos.js`: personagens, carro e monumentos em 3D (Three.js). `jogo.js`: cidade, trânsito, GPS, mapa e telas. `rede.js`: ruas e menor caminho.
- `rotas.js`: as 6 rotas (nome, cor, selo e as 6 paradas de cada uma). O jogo, as aulas e a página inicial usam os mesmos lugares. Link direto para uma rota: `?rota=capital`. O roteiro completo, com os 104 lugares, é `?rota=completo`.
- `aulas/`: as aulas-passeio, uma pasta por rota. O texto, as atividades, o quiz, as notas do professor e as fontes ficam em `dados.js`. `aula.js` e `aula.css` servem para todas. `mapa.js` é gerado.
- `aulas/postais/`: imagens tiradas do jogo. `aulas/fotos/` e `aulas/fotos.js`: fotos livres do Wikimedia Commons, com autor e licença.
- `predios/`: 676 mil construções reais (lugar, altura e uso), em quadrados que baixam conforme o jogador anda. Mantenha o crédito a Overture Maps, Google Open Buildings e Microsoft.
- `cidade.json`: ruas, parques, lagos e rios reais. Dados © colaboradores do OpenStreetMap (licença ODbL): mantenha o crédito na tela.
- Loja (botão "Personalizar e anunciar", na capa): `loja-config.js` tem a chave Pix, o WhatsApp, os itens e os preços. `loja.js` e `loja.css` fazem as telas, o Pix copia e cola e o visual do carro. `patrocinadores.js` tem as placas pagas e os apoiadores; cada placa some sozinha no fim do prazo. `caixa.html` é a página do professor: confere o pedido, gera o link de liberação e monta a linha da placa. O link é assinado; a chave fica cifrada com a senha do caixa. `?semanuncio` abre o jogo sem loja e sem placas, para aula. `qrcode.js`: qrcode-generator (MIT).
- Contador da capa: `numeros.js` e `contador.js`. Visitas, abas abertas e contas Google somam no Abacus, só em maisgeo.com.br. `painel.html` é a página do professor, com os números ao vivo, as visitas por dia e os atalhos do Firebase e do Analytics.
- Ao mudar um arquivo, aumente o `?v=` dele no `index.html` (o de `cidade.json` fica no `jogo.js`).
- O original do jogo e das aulas fica no repositório `jogo-3d-de-goiania`. Mude lá, teste e copie para cá.

## Trunfo Mais Geo (`trunfo/`)

- `textos.js`: nome e curiosidade de cada país e as perguntas do Super Trunfo. Pode editar à vontade.
- `dados.js`: os números das cartas, cada um com o ano (`[valor, ano]`), e as cartas de rios.
- `baralhos.js`: quais cartas entram em cada baralho, quais números aparecem, o que cada número significa e as frases de explicação.
- `jogo.js`: partida, palpites, Super Trunfo e álbum. `mapas.js` e `rios.js`: desenhos (Natural Earth). `bandeiras/`: flag-icons (licença MIT).

## Tela cheia (`tela.js`)

- Põe o botão no topo de todas as páginas. Em página nova, basta incluir o script; ele usa a faixa `.tp`.

## Corrida do Relevo (`relevo/`)

- `fase1.js` a `fase5.js` (Centro-Sudeste, Nordeste, Cerrado, Sul e Amazônia): textos, perguntas (`f` = Fundamental, `v` = Vestibular), cartões-postais, cenário e posição dos obstáculos. A resposta certa é sempre a primeira; o jogo embaralha.
- Link direto para uma fase: `relevo/?fase=3`.
- `perfil.js`: elevação real das cinco rotas (Terrain Tiles da AWS, com dados SRTM). Gerado, não editar.
- `arte.js` e `arte2.js`: desenhos do cenário em SVG. `jogo.js`: física, desenho e telas. Os contornos do mapa vêm de `snake/estados.js`.

## Luz dos três jogos (`luz.js`)

- Camada WebGL sobre o desenho 2D: ruído, normal map, céu ou mar, reflexo, brilho, raios de sol, desfoque e cor. Corrida usa a cena `relevo`; Snake, a cena `mapa`.
- Aparelho lento ou sem WebGL cai sozinho para os gráficos leves. Para testar na Corrida e no Snake: `?graf=max` trava a luz, `?graf=leve` desliga.
- No Trunfo a luz fica em `trunfo/luz.css` e `trunfo/brilho.js` (texturas, verniz das cartas, confete). Bandeiras e números ficam sem efeito.
- A textura da terra no Snake é só decoração: não representa relevo real.
- Ao mudar um arquivo, aumente o `?v=` dele no `index.html`.
