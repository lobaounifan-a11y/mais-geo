/* TRUNFO MAIS GEO: baralhar, comparar, explicar. Cartas e temas ficam em baralhos.js. */
{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const misturar=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const CORES=['#e0393e','#f0b400','#23a455','#7b4fc9'];
const val=(c,k)=>c.v[k]?.[0]??null,mostra=(c,k)=>val(c,k)==null?'sem dado':ATR[k].f(val(c,k));
let uid=0;

/* ---------- desenho ---------- */
const arte=c=>{if(c.arte)return c.arte;const m=MAPAS[c.id],b=`bandeiras/${c.id.toLowerCase()}.svg`,u='m'+uid++;return m?`<svg viewBox="0 0 300 180" role="img" aria-label="Contorno: ${esc(c.nome)}"><clipPath id="${u}"><path d="${m.d}"/></clipPath><path d="${m.d}" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><image href="${b}" y="-22" width="300" height="225" clip-path="url(#${u})"/><path d="${m.d}" fill="none" stroke="#1d2a30" stroke-width="2" stroke-linejoin="round"/></svg>`:`<svg viewBox="0 0 300 180" role="img" aria-label="Ilhas"><g fill="#fff" stroke="#1d2a30" stroke-width="2"><circle cx="70" cy="40" r="6"/><circle cx="105" cy="62" r="5"/><circle cx="135" cy="58" r="7"/><circle cx="150" cy="85" r="5"/><circle cx="185" cy="80" r="6"/><circle cx="200" cy="108" r="8"/><circle cx="222" cy="104" r="5"/><circle cx="238" cy="135" r="6"/><circle cx="246" cy="160" r="4"/></g></svg>`};
const mini=c=>c.arte?'':`<img src="bandeiras/${c.id.toLowerCase()}.svg" alt="" width="42" height="32">`;
const carta=(c,b,o={})=>{const sp=c.id==b.trunfo;return `<article class="ct ${sp?'sp':''} ${o.cls||''}" style="--c:${b.cor}"><div class="cb"><b>${esc(c.nome)}</b>${mini(c)}</div><div class="ar">${arte(c)}${c.sub?`<span class="cp">${esc(c.sub)}</span>`:''}</div><ul>${b.atr.map(k=>{const a=ATR[k],d=mostra(c,k),t=o.joga?'button':'div',no=o.livre&&!o.livre.includes(k);return `<li class="${o.on==k?'on':''}"><${t} ${t=='button'?`data-k="${k}" ${no?'disabled':''}`:''}><span>${a.n}${a.menor?'<small>menor vence</small>':''}${no&&d!='sem dado'?'<small>falta dado em outra carta</small>':''}</span><strong>${d}</strong></${t}></li>`}).join('')}</ul>${o.cu?`<p class="cu">${esc(c.cu)}</p>`:''}</article>`};
const fechada=(c,b,dono)=>`<article class="ct fe" style="--c:${b.cor}"><div class="cb"><b>${esc(c.nome)}</b></div><div class="ver"><span aria-label="Dados escondidos">?</span></div><p class="do">${esc(dono)}</p></article>`;
const mundo=cs=>`<svg viewBox="0 0 600 302" role="img" aria-label="Onde ficam: ${cs.map(c=>esc(c.nome)).join(', ')}"><path d="${MUNDO}" fill="#a9bfb4"/>${cs.map((c,i)=>{const[x,y]=c.p||MAPAS[c.id]?.p||[575,166],y2=y+(i%2?22:-13),an=x>480?'end':x<110?'start':'middle';return `<circle cx="${x}" cy="${y}" r="6.5" fill="${CORES[c.j%4]||'#e0393e'}" stroke="#1d2a30" stroke-width="2"/><text x="${x}" y="${y2}" text-anchor="${an}" font-size="19" font-weight="800" fill="#1d2a30" stroke="#d8eff6" stroke-width="4" paint-order="stroke">${esc(c.nome)}</text>`}).join('')}</svg>`;

/* ---------- partida ---------- */
let G=null;
const mesa=h=>{$('#mesa').innerHTML=h;scrollTo(0,0);$('#mesa').focus({preventScroll:true})};
const ligar=(s,f)=>$('#mesa').querySelectorAll(s).forEach(e=>e.onclick=()=>f(e));
const topo=()=>{$('#jt').textContent=G.b.nome+(G.max?` · rodada ${Math.min(G.rod,G.max)} de ${G.max}`:` · rodada ${G.rod}`);$('#placar').innerHTML=G.J.map(j=>`<li style="--c:${j.cor}"><b>${j.mao.length} ${j.mao.length==1?'carta':'cartas'}</b>${esc(j.nome)}</li>`).join('')};
const comecar=(b,modo,nomes,max)=>{$('#jogo').style.setProperty('--b',b.cor);
 const n=nomes.length,sp=b.cartas.find(c=>c.id==b.trunfo);let m=misturar(b.cartas.filter(c=>c!=sp));const usar=Math.floor((m.length+1)/n)*n;m=misturar([...m.slice(0,usar-1),sp]);
 G={b,modo,max,rod:0,vez:Math.random()*n|0,pote:[],hist:[],palpites:[0,0],J:nomes.map((nome,i)=>({nome,cor:CORES[i],cpu:modo=='lobinho'||modo=='rocha'?i==1:false,mao:m.filter((_,k)=>k%n==i)}))};
 $('#inicio').hidden=true;$('#jogo').hidden=false;rodada()};
const rodada=()=>{window.BRILHO?.limpa();
 const vivos=G.J.map((_,i)=>i).filter(i=>G.J[i].mao.length);
 if(vivos.length<2||G.max&&G.rod>=G.max)return fim();
 G.rod++;while(!G.J[G.vez].mao.length)G.vez=(G.vez+1)%G.J.length;
 G.mesa=vivos.map(j=>({j,c:G.J[j].mao[0]}));topo();
 if(G.modo=='celular'){const j=G.J[G.vez];mesa(`<div class="pas"><p class="fala">Passe o aparelho para ${esc(j.nome)}</p><p class="sub">Os outros não podem ver a carta.</p><button class="bt am" id="ok">Ver a minha carta</button></div>`);ligar('#ok',escolher)}else escolher()};
const livres=()=>G.b.atr.filter(k=>G.mesa.every(m=>m.c.id==G.b.trunfo||val(m.c,k)!=null));
/* quanto do baralho esta carta vence neste número, de 0 a 1 */
const forca=(c,k)=>{const o=G.b.cartas.filter(x=>x!=c&&val(x,k)!=null);return o.filter(x=>ATR[k].menor?val(x,k)>val(c,k):val(x,k)<val(c,k)).length/o.length};
const boneco=t=>{const r=G.modo=='rocha';return `<div class="vs"><img src="../img/${r?'rocha':'lobinho'}${t?1:0}.webp" alt="${r?'Velho Rocha':'Lobinho'}"></div>`};
const escolher=()=>{
 const jog=G.J[G.vez],minha=G.mesa.find(m=>m.j==G.vez),outros=G.mesa.filter(m=>m!=minha),L=livres(),sp=minha.c.id==G.b.trunfo,pote=G.pote.length?` O monte tem ${G.pote.length} cartas para quem vencer.`:'';
 if(jog.cpu){const eu=G.mesa.find(m=>m!=minha);
  if(sp)return desafio(G.vez);
  const o=L.map(k=>[forca(minha.c,k),k]).sort((a,b)=>b[0]-a[0]),k=(G.modo=='rocha'?o[0]:o[Math.random()*Math.min(4,o.length)|0])[1];
  mesa(`<p class="fala">${esc(jog.nome)} escolheu: ${ATR[k].n}</p><p class="sub">${ATR[k].menor?'Neste número, o menor vence. ':''}Antes de virar a carta, dê o seu palpite.${pote}</p><div class="du"><div class="meu">${carta(eu.c,G.b,{on:k})}</div><div><div class="ad">${fechada(minha.c,G.b,'Carta do '+jog.nome)}</div><div class="op"><button class="bt am" data-p="1">Acho que ganho</button><button class="bt am" data-p="0">Acho que perco</button></div>${boneco(1)}</div></div>`);
  ligar('[data-p]',e=>resolver(k,+e.dataset.p));return}
 mesa(`<p class="fala">${G.modo=='lobinho'||G.modo=='rocha'?'Sua vez':esc(jog.nome)}${G.modo=='lobinho'||G.modo=='rocha'?':':','} escolha um número</p><p class="sub">${sp?'Você tirou o Super Trunfo!':'Qual destes vence '+outros.map(m=>esc(m.c.nome)).join(', ').replace(/, ([^,]*)$/,' e $1')+'?'}${pote}</p><div class="du"><div class="meu">${carta(minha.c,G.b,{joga:!sp,livre:L,cu:1})}${sp?'<div class="op"><button class="bt am" id="sp">Jogar o Super Trunfo</button></div>':''}</div><div><div class="ad n${outros.length}">${outros.map(m=>fechada(m.c,G.b,(G.J[m.j].cpu?'Carta do ':'Carta: ')+G.J[m.j].nome)).join('')}</div>${G.J[1].cpu?boneco(0):''}</div></div>`);
 ligar('[data-k]',e=>resolver(e.dataset.k));ligar('#sp',()=>desafio(G.vez))};
const resolver=(k,palpite)=>{
 const t=G.mesa.find(m=>m.c.id==G.b.trunfo);if(t)return desafio(t.j);
 const vs=G.mesa.map(m=>val(m.c,k)),alvo=ATR[k].menor?Math.min(...vs):Math.max(...vs);let g=G.mesa.filter(m=>val(m.c,k)==alvo),selo=false;
 /* no baralho de poder, o empate vai para quem tem mais selos políticos */
 if(g.length>1&&G.b.selos){const s=Math.max(...g.map(m=>m.c.selo.length)),h=g.filter(m=>m.c.selo.length==s);if(h.length==1){g=h;selo=true}}
 revelar(k,g.length==1?g[0].j:null,palpite,null,selo)};
/* Super Trunfo: quem está contra ele responde a uma pergunta */
const desafio=dono=>{
 const d=G.mesa.find(m=>m.j==dono),r=dono==G.vez?G.mesa[(G.mesa.findIndex(m=>m.j==dono)+1)%G.mesa.length].j:G.vez,q=DESAFIOS[G.b.trunfo][Math.random()*DESAFIOS[G.b.trunfo].length|0],ops=misturar(q.slice(1)),R=G.J[r];
 const fechar=x=>{const ok=x==q[1];revelar(null,ok?r:dono,undefined,{q,x,ok,r,dono})};
 mesa(`<p class="fala">${esc(G.J[dono].nome)} tem o Super Trunfo: ${esc(d.c.nome)}!</p><p class="sub">${R.cpu?esc(R.nome)+' precisa acertar a pergunta para tomar a carta.':esc(R.nome)+', acerte a pergunta e tome a carta.'}</p><div class="du"><div class="meu">${carta(d.c,G.b,{cls:'vira'})}</div><div class="pn"><h3>${esc(q[0])}</h3><div class="op">${R.cpu?`<button class="bt" id="cpu">Ver a resposta de ${esc(R.nome)}</button>`:ops.map(o=>`<button class="bt" data-r="${esc(o)}">${esc(o)}</button>`).join('')}</div></div></div>`);
 ligar('[data-r]',e=>fechar(e.dataset.r));ligar('#cpu',()=>fechar(Math.random()<(G.modo=='rocha'?.6:.3)?q[1]:q[2+(Math.random()*2|0)]))};
const revelar=(k,g,palpite,s,selo)=>{
 const cs=G.mesa.map(m=>({...m.c,j:m.j})),W=g==null?null:G.mesa.find(m=>m.j==g),dono=m=>G.J[m.j].nome;
 let tit,corpo;
 if(s){tit=s.ok?`${G.J[g].nome} tomou o Super Trunfo!`:`O Super Trunfo venceu!`;corpo=`<h3>${esc(s.q[0])}</h3><p>${esc(G.J[s.r].nome)} respondeu “${esc(s.x)}”. ${s.ok?'Certo!':`A resposta certa é “${esc(s.q[1])}”.`}</p>`}
 else{tit=W?`Vitória ${de(W.c).replace(/<.?b>/g,'')}: ${ATR[k].n}`:'Empate! As cartas vão para o monte';
  const mx=Math.max(...G.mesa.map(m=>Math.abs(val(m.c,k)))),or=[...G.mesa].sort((a,b)=>(val(b.c,k)-val(a.c,k))*(ATR[k].menor?-1:1));
  corpo=`<ul class="cmp">${or.map(m=>`<li class="${m.j==g?'ga':''}">${mini(m.c)||'<span></span>'}<b>${esc(m.c.nome)}<small>${esc(dono(m))} · ${m.c.v[k][1]=='IBGE'?'dado do IBGE':'dado de '+m.c.v[k][1]}</small></b><strong>${mostra(m.c,k)}</strong><span class="br"><i style="width:${mx?Math.max(.5,Math.abs(val(m.c,k))/mx*100):0}%"></i></span></li>`).join('')}</ul>${selo?`<p><b>Desempate:</b> ${esc(W.c.nome)} tem mais selos de poder político (${W.c.selo.join(', ')}).</p>`:''}<h3>Por quê?</h3><p>${explica(k,or[0].c,or.at(-1).c)}</p><h3>O que este número mostra</h3><p>${ATR[k].e}</p>`}
 let fala='';if(palpite!==undefined){const ok=g==null?false:(g==0)==!!palpite;G.palpites[0]+=ok;G.palpites[1]++;fala=ok?'Você acertou o palpite!':g==null?'Deu empate, ninguém previu.':'Desta vez o palpite falhou.'}
 const levadas=[...G.mesa.map(m=>G.J[m.j].mao.shift()),...G.pote];if(g==null)G.pote=levadas;else{G.J[g].mao.push(...misturar(levadas));G.pote=[];G.vez=g}
 G.hist.push({tit,g,x:s?s.q[0]+' '+s.q[1]+'.':explica(k,...(o=>[o[0].c,o.at(-1).c])([...G.mesa].sort((a,b)=>(val(b.c,k)-val(a.c,k))*(ATR[k].menor?-1:1))))});
 topo();
 mesa(`<p class="fala">${esc(tit)}</p><p class="sub">${g==null?'Quem vencer a próxima rodada leva tudo.':`${esc(G.J[g].nome)} leva ${levadas.length} cartas.`} ${fala}</p><div class="pn rv"><div>${corpo}</div><div>${mundo(cs)}<h3>Você sabia?</h3>${cs.map(c=>`<p><b>${esc(c.nome)}:</b> ${esc(c.cu)}</p>`).join('')}</div></div><div class="seg"><button class="bt am" id="px">Próxima rodada</button></div><div class="cc">${G.mesa.map(m=>carta(m.c,G.b,{on:k,cls:'vira'})).join('')}</div>`);
 if(g!=null&&(!G.J[1].cpu||g==0))window.BRILHO?.festa(s?60:34,G.J[g].cor);ligar('#px',rodada);$('#px').focus({preventScroll:true})};
const fim=()=>{
 window.BRILHO?.festa(110);const mx=Math.max(...G.J.map(j=>j.mao.length)),v=G.J.filter(j=>j.mao.length==mx);
 $('#jt').textContent=G.b.nome;
 mesa(`<p class="fala">${v.length>1?'Empate entre '+v.map(j=>esc(j.nome)).join(' e '):esc(v[0].nome)+(v[0].nome=='Você'?' venceu a partida!':' venceu a partida')}</p><div class="pn"><div class="pod">${G.J.map(j=>`<div style="--c:${j.cor}"><b>${j.mao.length}</b>${esc(j.nome)}</div>`).join('')}${G.palpites[1]?`<div style="--c:var(--az)"><b>${G.palpites[0]} de ${G.palpites[1]}</b>palpites certos</div>`:''}</div><div class="op"><button class="bt vm" id="dn">Jogar de novo</button><button class="bt" id="vt">Trocar o baralho</button><button class="bt" id="va">Ver o ranking no álbum</button></div><h3 style="margin:26px 0 8px">Para revisar</h3><ul class="fim">${G.hist.map(h=>`<li>${esc(h.tit)}<p>${h.x}</p></li>`).join('')}</ul></div>`);
 const {b,modo,max}=G,n=G.J.map(j=>j.nome);ligar('#dn',()=>comecar(b,modo,n,max));ligar('#vt',()=>voltar('#baralhos'));ligar('#va',()=>{$('#ab').value=b.id;trocaAlbum();voltar('#album')})};
const voltar=s=>{G=null;$('#jogo').hidden=true;$('#inicio').hidden=false;$(s).scrollIntoView({behavior:'instant'})};
$('#sair').onclick=()=>voltar('#baralhos');

/* ---------- início ---------- */
const MODOS=[['lobinho','Lobinho','Contra o sistema, fácil','<img src="../img/lobinho0.webp" alt="">'],['rocha','Velho Rocha','Contra o sistema, difícil','<img src="../img/rocha0.webp" alt="">'],['celular','Mesmo aparelho','2 a 4 pessoas, passando de mão em mão',`<div class="av">${CORES.slice(0,2).map(c=>`<i style="--c:${c}"></i>`).join('')}</div>`],['turma','Turma no projetor','2 a 4 equipes, todos veem as cartas',`<div class="av">${CORES.map(c=>`<i style="--c:${c}"></i>`).join('')}</div>`]];
let bar=BARALHOS[0],modo='lobinho';const nomes=['','','',''];
const pintaB=()=>{$('#lb').innerHTML=BARALHOS.map(b=>`<li><button type="button" data-b="${b.id}" aria-pressed="${b==bar}" style="--c:${b.cor}"><b>${b.nome}</b><span>${b.cartas.length} cartas · ${b.sub}</span></button></li>`).join('');$('#lb').querySelectorAll('button').forEach(e=>e.onclick=()=>{bar=BARALHOS.find(b=>b.id==e.dataset.b);pintaB();$(`[data-b=${bar.id}]`).focus()})};
const pintaN=()=>{const eq=modo=='turma'?'Equipe':'Jogador';$('#nomes').hidden=modo=='lobinho'||modo=='rocha';$('#ln').innerHTML=Array.from({length:+$('#nj').value},(_,i)=>`<label>${eq} ${i+1}<input id="n${i}" maxlength="16" placeholder="${eq} ${i+1}" value="${esc(nomes[i])}"></label>`).join('');$('#ln').querySelectorAll('input').forEach((e,i)=>e.oninput=()=>nomes[i]=e.value)};
const pintaM=()=>{$('#lm').innerHTML=MODOS.map(m=>`<li><button type="button" data-m="${m[0]}" aria-pressed="${m[0]==modo}">${m[3]}<b>${m[1]}</b><span>${m[2]}</span></button></li>`).join('');$('#lm').querySelectorAll('button').forEach(e=>e.onclick=()=>{modo=e.dataset.m;pintaM();$(`[data-m=${modo}]`).focus()});pintaN()};
$('#nj').onchange=pintaN;
$('#cfg').onsubmit=e=>{e.preventDefault();const eq=modo=='turma'?'Equipe':'Jogador';comecar(bar,modo,modo=='lobinho'?['Você','Lobinho']:modo=='rocha'?['Você','Velho Rocha']:nomes.slice(0,+$('#nj').value).map((n,i)=>n.trim()||`${eq} ${i+1}`),+$('#dur').value)};
/* álbum */
const dlg=document.body.appendChild(document.createElement('dialog'));dlg.onclick=e=>{if(e.target==dlg||e.target.closest('.bt'))dlg.close()};
const pintaA=()=>{const b=BARALHOS.find(x=>x.id==$('#ab').value),k=$('#aa').value,a=ATR[k],l=[...b.cartas].sort((x,y)=>{const p=val(x,k),q=val(y,k);return p==null?1:q==null?-1:a.menor?p-q:q-p}),mx=Math.max(...l.map(c=>val(c,k)||0));
 $('#ax').innerHTML=a.e;$('#al').innerHTML=l.map((c,i)=>`<li><button data-c="${c.id}" style="--c:${b.cor}"><span>${val(c,k)==null?'–':i+1}</span>${mini(c)||'<span></span>'}<span>${esc(c.nome)}</span><span class="n">${mostra(c,k)}</span><span class="br"><i style="width:${(val(c,k)||0)/mx*100}%"></i></span></button></li>`).join('');
 $('#al').querySelectorAll('button').forEach(e=>e.onclick=()=>{dlg.innerHTML=carta(b.cartas.find(c=>c.id==e.dataset.c),b,{on:k,cu:1})+'<button class="bt">Fechar</button>';dlg.showModal()})};
const trocaAlbum=()=>{const b=BARALHOS.find(x=>x.id==$('#ab').value);$('#aa').innerHTML=b.atr.map(k=>`<option value="${k}">${ATR[k].n}</option>`).join('');pintaA()};
$('#ab').innerHTML=BARALHOS.map(b=>`<option value="${b.id}">${b.nome}</option>`).join('');$('#ab').onchange=trocaAlbum;$('#aa').onchange=pintaA;
const am=BARALHOS[0],cx=i=>am.cartas.find(c=>c.id==i);$('#leque').innerHTML=carta(cx('MX'),am)+carta(cx('PA'),am)+carta(cx('BR'),am);
$('#fontes').textContent=FONTES;pintaB();pintaM();trocaAlbum();
}
