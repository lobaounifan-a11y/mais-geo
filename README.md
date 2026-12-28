# Site do Mais Geo

Aulas interativas de Geografia do canal Mais Geo.

- Aula nova: copie um bloco no começo da lista `AULAS`, em `aulas.js`. O próprio arquivo explica cada campo.
- Vídeo curto novo: inclua uma linha em `VIDEOS`, no mesmo arquivo.
- Playlists: rode `python3 playlists.py` para atualizar as seções com os vídeos novos do canal. Playlist nova entra na lista `GRUPOS`.
- As aulas ficam no repositório `lobaounifan-a11y.github.io`, na pasta `aulas/`.
- `mapa.js` junta d3-geo (licença ISC), topojson-client (ISC) e o mapa world-atlas (Natural Earth, domínio público).
- Números do canal (topo): `canal.js`, atualizado toda segunda-feira pelo GitHub. Para atualizar na hora, rode `python3 canal.py`.
- Visitas ao site (topo): `contador.js`. O total fica no serviço gratuito Abacus; se ele sair do ar, só esse número some da página.
