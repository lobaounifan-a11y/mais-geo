{
const $=i=>document.getElementById(i),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9z"/></svg>';
const nitido=c=>{const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.scale(d,d);return[x,w,h]};
const forma=(x,p,o,cor)=>{x.beginPath();p(o);x.fillStyle=cor;x.fill()};
/* globo da abertura */
const cv=$('globo');let sel=0,rot=[60,8],alvo=null,arr=null,visivel=true,x,w=0;
const pj=G.orto().clipAngle(90),T=a=>TEMAS[a.tema],gira=a=>[-a.ponto[0],-a.ponto[1]*.75];
const medir=()=>{let h;[x,w,h]=nitido(cv);pj.scale(w*.475).translate([w/2,w/2]);pintar(0)};
const pintar=t=>{if(!w)return;pj.rotate(rot);const p=G.caminho(pj,x),r=w*.475;x.clearRect(0,0,w,w);
 forma(x,p,{type:'Sphere'},'#12a0c6');x.beginPath();p(G.grade());x.strokeStyle='#ffffff2e';x.lineWidth=1;x.stroke();
 forma(x,p,G.terra,'#f4efe0');forma(x,p,G.brasil,'#ffd34d');
 x.save();x.beginPath();x.arc(w/2,w/2,r,0,7);x.clip();const s=x.createRadialGradient(w*.38,w*.34,r*.5,w*.44,w*.42,r*1.25);s.addColorStop(0,'#00334400');s.addColorStop(1,'#003344a0');x.fillStyle=s;x.fillRect(0,0,w,w);x.restore();
 const c=pj.invert([w/2,w/2]),ord=AULAS.map((a,i)=>i).sort((a,b)=>(a==sel)-(b==sel));
 for(const i of ord){const a=AULAS[i];if(G.dist(a.ponto,c)>1.5)continue;const[X,Y]=pj(a.ponto);
  if(i!=sel){x.beginPath();x.arc(X,Y,w*.013,0,7);x.fillStyle=T(a).c;x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke();continue}
  const e=w*.034,q=calmo?0:(t/1400)%1;x.beginPath();x.arc(X,Y,e*(.5+q*1.3),0,7);x.strokeStyle='rgba(29,42,48,'+(.8-q*.8)+')';x.lineWidth=3;x.stroke();
  x.beginPath();x.moveTo(X,Y);x.bezierCurveTo(X-e*.4,Y-e*.9,X-e,Y-e*1.3,X-e,Y-e*2);x.arc(X,Y-e*2,e,Math.PI,0);x.bezierCurveTo(X+e,Y-e*1.3,X+e*.4,Y-e*.9,X,Y);x.fillStyle=T(a).c;x.fill();x.strokeStyle='#fff';x.lineWidth=2.5;x.stroke();x.beginPath();x.arc(X,Y-e*2,e*.4,0,7);x.fillStyle='#fff';x.fill()}};
const ir=(i,voa=true)=>{sel=(i+AULAS.length)%AULAS.length;const a=AULAS[sel];$('cor').style.setProperty('--c',T(a).c);$('lugar').textContent=a.lugar;$('nome').textContent=a.t;$('desc').textContent=a.d;$('abrir').href=BASE+a.id+'/';$('abrir').setAttribute('aria-label','Abrir a aula: '+a.t);{const b=$('ver');b.hidden=!a.video;b.dataset.v=a.video||'';b.dataset.l=a.largo||'';b.dataset.t=a.t;b.setAttribute('aria-label','Ver o vídeo: '+a.t)}const[q,f]=a.fala.split('|'),d=$('dupla');d.className='dp '+q;$('fala').textContent=f;$('lob').src=`img/lobinho${q=='L'?1:0}.webp`;$('roc').src=`img/rocha${q=='R'?1:0}.webp`;if(voa){const p=$(q=='L'?'lob':'roc');p.classList.remove('oi');void p.offsetWidth;p.classList.add('oi')}if(voa&&!calmo)alvo=gira(a);else{rot=gira(a);pintar(0)}};
$('ant').onclick=()=>ir(sel-1);$('pro').onclick=()=>ir(sel+1);
cv.onpointerdown=e=>{arr={x:e.clientX,y:e.clientY,r:[...rot],m:0};alvo=null;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!arr)return;const dx=e.clientX-arr.x,dy=e.clientY-arr.y;arr.m=Math.max(arr.m,Math.hypot(dx,dy));const k=120/w;rot=[arr.r[0]+dx*k,Math.max(-70,Math.min(70,arr.r[1]-dy*k))];if(calmo)pintar(0)};
cv.onpointercancel=()=>arr=null;
cv.onpointerup=e=>{const a=arr;arr=null;if(!a||a.m>8)return;const b=cv.getBoundingClientRect(),m=[e.clientX-b.left,e.clientY-b.top],c=pj.invert([w/2,w/2]);
 const l=AULAS.map((u,i)=>{const p=pj(u.ponto);return[G.dist(u.ponto,c)<1.5?Math.hypot(p[0]-m[0],p[1]-m[1]):1e9,i]}).filter(u=>u[0]<28).map(u=>u[1]);
 /* pontos juntos: cada toque passa para o próximo */
 if(l.length)ir(l.includes(sel)?l[(l.indexOf(sel)+1)%l.length]:l[0])};
const olho=new IntersectionObserver(e=>visivel=e[0].isIntersecting);olho.observe(cv);
const passo=t=>{if(visivel){if(alvo){const d=((alvo[0]-rot[0]+540)%360+360)%360-180;rot=[rot[0]+d*.07,rot[1]+(alvo[1]-rot[1])*.07];if(Math.abs(d)<.05)alvo=null}pintar(t)}requestAnimationFrame(passo)};
/* mapinha de cada aula */
const mini=(c,a)=>{const[x,w,h]=nitido(c),m=T(a),P=[a.ponto,...a.mapa],o=P.length>1?G.centro({type:'MultiPoint',coordinates:P}):a.ponto,far=Math.max(.13,...P.map(p=>G.dist(p,o)));
 const pr=G.orto().clipAngle(90).rotate([-o[0],-o[1]]).scale(Math.min(h*.36/Math.sin(Math.min(far,1.45)),h*1.25)).translate([w/2,h*.54]),p=G.caminho(pr,x);
 x.save();x.beginPath();x.roundRect(0,0,w,h,10);x.clip();x.fillStyle=m.c;x.fillRect(0,0,w,h);forma(x,p,{type:'Sphere'},m.e?'#ffd34d':'#ffffff26');
 x.beginPath();p(G.grade());x.strokeStyle=m.e?'#1d2a3026':'#ffffff30';x.lineWidth=1;x.stroke();forma(x,p,G.terra,m.e?'#fff3cc':'#ffffffd9');x.beginPath();p(G.brasil);x.fillStyle='#fff';x.fill();x.strokeStyle=m.k;x.lineWidth=1.5;x.stroke();
 if(a.liga){x.strokeStyle='#1d2a30';x.lineWidth=3;x.setLineDash([7,6]);x.beginPath();for(let i=1;i<P.length;i++)p({type:'LineString',coordinates:[a.liga=='sai'?P[0]:P[i-1],P[i]]});x.stroke();x.setLineDash([])}
 P.forEach((q,i)=>{const[X,Y]=pr(q),r=i?6:11;x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=i?'#1d2a30':m.e?'#1d2a30':m.c;x.fill();x.strokeStyle='#fff';x.lineWidth=i?2:4;x.stroke()});x.restore()};
const ROTAS=[{r:'capital',t:'A capital planejada',d:'Quem desenhou Goiânia, por que a capital mudou e o que é art déco.',img:'palacio'},{r:'antes',t:'Goiás antes de Goiânia',d:'Arte nas pedras, povos indígenas, ouro, bandeiras, Campinas e quilombos.',img:'bandeirante'},{r:'cresceu',t:'A cidade que cresceu',d:'Migração, grafite, moradia, prédios altos e a divisa que virou rua.',img:'parque-flamboyant'},{r:'cerrado',t:'Cerrado, água e clima',d:'Para onde vai a chuva: rio, bosque, nascente, lago, morro e raiz.',img:'parque-vaca-brava'},{r:'economia',t:'Economia e transporte',d:'Trabalho, indústria, trilhos, rodovias, ônibus e a comida do dia.',img:'estacao'},{r:'cidadania',t:'Cidadania, saúde e memória',d:'Leis, impostos, SUS, Césio-137, ditadura e hanseníase.',img:'camara-municipal'}];
/* todas as aulas em uma lista só: as gerais, as do Rolê e as da Corrida do Relevo */
const limpa=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),PASSO=9;
const TODAS=[...AULAS.filter(a=>!a.serie).map(a=>({a,f:[a.tema]})),...ROTAS.map((r,i)=>({r,n:i+1,f:['goiania']})),...AULAS.filter(a=>a.serie).map(a=>({a,f:[a.tema,'relevo']}))];
const FILTROS=[['','Todas','#1d2a30'],...Object.entries(TEMAS).map(([k,v])=>[k,v.t,v.c,v.e]),['goiania','Rolê em Goiânia','#a8431d'],['relevo','Corrida do Relevo','#5b3f8c']];
const DICA={goiania:'Seis aulas-passeio. A turma segue o conversível pelo mapa real e termina com um quiz. Depois é só jogar a mesma rota.',relevo:'Uma aula para cada fase do jogo. Dê a aula e depois chame a turma para jogar.'};
const cartao=({a,r,n},i)=>a?`<li class="${i<3?'novo':''}" style="--k:${T(a).k}"><canvas class="mp" aria-hidden="true"></canvas><small>${a.lugar}</small><h3>${a.t}</h3><p>${a.d}</p><div class="ac"><a class="bt" href="${BASE+a.id}/" aria-label="Abrir a aula: ${a.t}">Abrir a aula</a>${a.video?`<button class="bt" type="button" data-v="${a.video}" data-l="${a.largo||''}" data-t="${a.t}" aria-label="Ver o vídeo: ${a.t}">${PLAY}Vídeo</button>`:''}</div></li>`
:`<li style="--k:#a8431d"><img class="mp" loading="lazy" src="goiania/aulas/postais/${r.img}.webp" alt=""><small>Goiânia, rota ${n}</small><h3>${r.t}</h3><p>${r.d}</p><div class="ac"><a class="bt" href="goiania/aulas/${r.r}/" aria-label="Abrir a aula: ${r.t}">Abrir a aula</a><a class="bt ro2" href="goiania/?rota=${r.r}" aria-label="Jogar a rota: ${r.t}">Jogar</a></div></li>`;
let tema='',max=PASSO;
$('temas').innerHTML=FILTROS.map(([k,t,c,e])=>`<button type="button" data-k="${k}" style="--c:${c}${e?';--t:#1d2a30':''}">${t} <span>${TODAS.filter(u=>!k||u.f.includes(k)).length}</span></button>`).join('');
$('lista').innerHTML=TODAS.map(cartao).join('');const itens=[...$('lista').children];try{const s=JSON.parse(localStorage['role-aulas-1']||'{}');TODAS.forEach(({r},i)=>r&&itens[i].classList.toggle('feita',s[r.r]?.v?.length==6))}catch{}
const desenha=()=>itens.forEach((l,i)=>{const c=l.querySelector('canvas');if(c&&c.clientWidth)mini(c,TODAS[i].a)});
const filtra=()=>{const q=limpa($('busca').value.trim());let n=0;itens.forEach((l,i)=>{const{a,r,f}=TODAS[i],ok=(!tema||f.includes(tema))&&limpa(a?[a.t,a.d,a.lugar,T(a).t].join(' '):r.t+' '+r.d+' Goiânia').includes(q);if(ok)n++;l.style.display=ok&&n<=max?'':'none'});
 $('nada').hidden=n>0;$('mais').hidden=n<=max;$('mais').textContent=`Ver mais ${n-max} ${n-max==1?'aula':'aulas'}`;$('dica').hidden=!DICA[tema];$('dica').textContent=DICA[tema]||'';for(const b of $('temas').children)b.setAttribute('aria-pressed',b.dataset.k==tema);desenha()};
const poe=k=>{tema=k;max=PASSO;filtra()};
$('temas').onclick=e=>{const b=e.target.closest('button');if(b)poe(b.dataset.k)};
$('mais').onclick=()=>{max=1e3;filtra()};
$('busca').oninput=()=>{max=PASSO;filtra()};$('limpar').onclick=()=>{$('busca').value='';poe('')};
/* vídeos */
$('vids').innerHTML=VIDEOS.map(v=>`<li><button type="button" data-v="${v[0]}" data-t="${v[1]}"><i>${PLAY}</i>${v[1]}</button></li>`).join('');
/* playlists: a lista vem de playlists.js */
{const C=Object.values(TEMAS),est=[...'<>'].map(s=>`<button class="st" type="button" data-d="${s=='<'?-1:1}" aria-label="${s=='<'?'Voltar':'Avançar'} na lista"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${s=='<'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg></button>`).join('');let n=0;
const cor=k=>{const c=C[k%4];return`--c:${c.c}${c.e?';--t:#1d2a30':''}`},q=v=>v+(v==1?' vídeo':' vídeos'),A=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
$('est').innerHTML=PLAYLISTS.map(g=>`<div class="gp"><div class="w"><h2>${g.g}</h2>${g.p.map(p=>`<details class="pl" id="${p.id}" style="${cor(n++)}"><summary><i></i>${p.t}<span>${q(p.v.length)}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></summary><div class="ph"><a href="https://www.youtube.com/playlist?list=${p.id}" target="_blank" rel="noopener">Abrir no YouTube</a>${p.v.length>4?est:''}</div><ul class="fx">${p.v.map(v=>`<li><button type="button" data-v="${v[0]}" data-l="${v[3]?'':1}" data-t="${A(v[1])}"><span class="th">${PLAY}<img src="https://i.ytimg.com/vi/${v[0]}/mqdefault.jpg" alt="" loading="lazy" width="320" height="180"><b>${v[2]}</b></span><span class="tx">${A(v[1])}</span></button></li>`).join('')}</ul></details>`).join('')}</div></div>`).join('');
$('est').addEventListener('error',e=>e.target.tagName=='IMG'&&e.target.remove(),true);
$('est').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b){const u=b.closest('.pl').querySelector('ul');u.scrollBy({left:b.dataset.d*u.clientWidth*.85,behavior:calmo?'auto':'smooth'})}})}
const V=$('video'),qd=$('quadro');
document.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;const d=b.dataset;V.className=d.l?'largo':'';$('vt').textContent=d.t;$('yt').href='https://www.youtube.com/watch?v='+d.v;
 qd.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${d.v}?autoplay=1&rel=0&playsinline=1" title="Vídeo do canal Mais Geo" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;V.showModal()});
V.onclose=()=>qd.innerHTML='';V.onclick=e=>{if(e.target===V)V.close()};$('fechar').onclick=()=>V.close();
filtra();ir(0,false);
/* links antigos para seções que viraram botões da lista */
const antigo=()=>{const k={'#aulas-do-role':'goiania','#aulas-do-relevo':'relevo'}[location.hash];if(k){poe(k);$('aulas').scrollIntoView()}};addEventListener('hashchange',antigo);antigo();
const ro=new ResizeObserver(()=>{medir();desenha()});ro.observe(cv);desenha();
if(!calmo)requestAnimationFrame(passo);
}
