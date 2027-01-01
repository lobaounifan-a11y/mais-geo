// Grava o voo automático em vídeo, no próprio aparelho: nada é enviado. Saem dois vídeos ao mesmo tempo, um com a marca d'água (grátis) e um limpo,
// que fica guardado e é liberado pelo código da Loja (1 código = 1 vídeo). Em aparelho lento grava só um. A voz do guia não entra: o navegador não deixa gravar; a fala vira legenda.
function montaGravador(G){const{$,el,VOO}=G,V=VOO.V,MAX=300,GUARDA=3,BIT=3.5e6;
const pode=!!(window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream&&window.indexedDB);
const TIPOS=['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4;codecs=avc1.42E01F,opus','video/mp4','video/webm;codecs=vp8,opus','video/webm'];
const tipo=()=>TIPOS.find(t=>MediaRecorder.isTypeSupported(t))||'',LOJA_=()=>window.LOJA?.video||null;
const le=k=>{try{return localStorage.getItem(k)}catch(e){return null}},poe=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
// ---------- vídeos guardados no aparelho
let bd;const abreBD=()=>bd??=new Promise((s,n)=>{const r=indexedDB.open('role-videos',1);r.onupgradeneeded=()=>r.result.createObjectStore('v',{keyPath:'id'});r.onsuccess=()=>s(r.result);r.onerror=()=>{bd=null;n(r.error)}});
const faz=async(m,f)=>{const d=await abreBD();return new Promise((s,n)=>{const t=d.transaction('v',m),r=f(t.objectStore('v'));t.oncomplete=()=>s(r.result);t.onerror=t.onabort=()=>n(t.error)})};
const lista=async()=>{let L=[];try{L=await faz('readonly',s=>s.getAll())}catch(e){}for(const v of solto)if(!L.some(o=>o.id==v.id))L.push(v);return L.sort((a,b)=>b.id-a.id)};let solto=[];
async function guarda(v){try{navigator.storage?.persist?.()}catch(e){}try{await faz('readwrite',s=>s.put(v));solto=solto.filter(o=>o.id!=v.id)}catch(e){solto=[v,...solto.filter(o=>o.id!=v.id)].slice(0,1);v.solto=true}}
const apaga=async id=>{solto=solto.filter(o=>o.id!=id);try{await faz('readwrite',s=>s.delete(id))}catch(e){}};
// sobra: sai primeiro o mais antigo que ninguém tentou comprar
async function arruma(){const L=(await lista()).reverse(),ped=new Set(Object.values(LOJA_()?.pedidos()||{}));while(L.length>GUARDA){const i=Math.max(0,L.findIndex(v=>!v.pago&&!ped.has(v.id)));await apaga(L.splice(i,1)[0].id)}}
// ---------- desenho do quadro
const logo=new Image();logo.src='logo.png';let g=null,quer=false;
const quebra=(c,t,w)=>{const L=[''];for(const p of String(t).split(/\s+/)){const s=(L[L.length-1]+' '+p).trim();if(c.measureText(s).width>w&&L[L.length-1])L.push(p);else L[L.length-1]=s}return L};
function marca(W,H){const k=document.createElement('canvas');k.width=W;k.height=H;const c=k.getContext('2d'),f=(t,x,y,z,a)=>{c.globalAlpha=a;c.font=`${z}px "Lilita One","Arial Black",sans-serif`;c.lineWidth=z*.12;c.strokeStyle='#1c2f63';c.fillStyle='#fff';c.strokeText(t,x,y);c.fillText(t,x,y)};c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 c.save();c.translate(W/2,H/2);c.rotate(-.5);for(let i=-3;i<4;i++)for(let j=-2;j<3;j++)if(i)f('maisgeo.com.br/goiania',j*430+(i%2)*215,i*190,30,.26);f('Rolê em Goiânia',0,0,82,.5);c.restore();
 c.globalAlpha=.95;const w=W<H?210:230,h=w*.324;c.fillStyle='#fff8e8';c.beginPath();c.roundRect(20,20,w+24,h+20,16);c.fill();if(logo.naturalWidth)c.drawImage(logo,32,30,w,h);return k}
const GOTA=new Path2D('M17 43C7 29 2 24 2 16a15 15 0 0 1 30 0c0 8-5 13-15 27z');
function desenha(t){const{c,W,H,R}=g,cw=R.width,ch=R.height,e=Math.max(W/cw,H/ch),ox=(W-cw*e)/2,oy=(H-ch*e)/2,q=cw/innerWidth*e;c.drawImage(R,ox,oy,cw*e,ch*e);
 // nomes dos lugares. A casa da pessoa não aparece com nome no vídeo
 const L=VOO.PIN.filter(p=>p.id&&p.id!='casa'&&!p.e.hidden).sort((a,b)=>a.k-b.k);c.textAlign='center';c.lineJoin='round';c.textBaseline='top';
 for(const p of L){const x=ox+p.X*q,y=oy+p.Y*q,z=p.k*q;c.save();c.translate(x,y);c.scale(z,z);c.translate(-17,-44);c.fillStyle=p.cor;c.strokeStyle='#fff';c.lineWidth=2.5;c.fill(GOTA);c.stroke(GOTA);c.fillStyle='#fff';c.beginPath();c.arc(17,16,5,0,7);c.fill();c.restore();
  if(p.nome){c.font=`700 ${Math.round(15*z)}px "Baloo 2",sans-serif`;c.strokeStyle='#fff';c.fillStyle=p.cor;c.lineWidth=4.5*z;quebra(c,p.b.textContent,190*z).slice(0,2).forEach((l,i)=>{c.strokeText(l,x,y+(1+i*15)*z);c.fillText(l,x,y+(1+i*15)*z)})}}
 // a fala do guia, em legenda
 const b=$('toast');if(b.classList.contains('on')){const im=b.firstElementChild,z=W<H?30:28,w=Math.min(W-60,700);c.font=`700 ${z}px "Baloo 2",sans-serif`;c.textAlign='left';const T=quebra(c,b.lastElementChild.textContent,w-132).slice(0,5),h=Math.max(104,T.length*z*1.18+30),x=(W-w)/2,y=H-h-(W<H?150:54);c.fillStyle='#fff8e8';c.strokeStyle='#1c2f63';c.lineWidth=5;c.beginPath();c.roundRect(x,y,w,h,22);c.fill();c.stroke();if(im.naturalWidth){const a=92,k=Math.min(a/im.naturalWidth,a/im.naturalHeight),iw=im.naturalWidth*k,ih=im.naturalHeight*k;c.drawImage(im,x+12+(a-iw)/2,y+(h-ih)/2,iw,ih)}c.fillStyle='#1c2f63';c.textBaseline='middle';T.forEach((l,i)=>c.fillText(l,x+116,y+h/2+(i-(T.length-1)/2)*z*1.18+2))}
 c.font='600 17px "Baloo 2",sans-serif';c.textAlign='right';c.textBaseline='bottom';c.globalAlpha=.8;c.lineWidth=3;c.strokeStyle='#0008';c.fillStyle='#fff';c.strokeText('Mapa © OpenStreetMap',W-16,H-12);c.fillText('Mapa © OpenStreetMap',W-16,H-12);c.globalAlpha=1;
 if(g.m){g.m.drawImage(g.A,0,0);g.m.drawImage(g.sel,0,0)}}
// ---------- gravar
function liga(){if(g||!pode)return false;const em=innerHeight>innerWidth*1.05,W=em?720:1280,H=em?1280:720,A=document.createElement('canvas');A.width=W;A.height=H;const lj=LOJA_(),livre=!!lj?.chefe()||le('role-goiania-grava')=='leve'&&lj?.creditos().length>0,leve=le('role-goiania-grava')=='leve';
 g={R:G.tela,A,c:A.getContext('2d',{alpha:false}),W,H,R_:[],t:0,ant:0,pr:0,len:0,n:0,livre,tp:tipo(),nome:V.auto?.d.id=='casa'?'Voo para casa':'Voo até '+(V.auto?.d.n||'o destino')};
 let som=null;try{const ac=G.ac;if(ac?.sai){g.ds=ac.createMediaStreamDestination();ac.sai.connect(g.ds);som=g.ds.stream.getAudioTracks()[0]}}catch(e){}
 const rec=(k,cv)=>{const s=cv.captureStream(30);if(som)s.addTrack(som.clone());const r=new MediaRecorder(s,{...(g.tp?{mimeType:g.tp}:{}),videoBitsPerSecond:BIT,audioBitsPerSecond:96e3}),o={k,r,p:[],s};r.ondataavailable=e=>e.data.size&&o.p.push(e.data);r.onerror=()=>{o.mal=true;if(k=='limpo'&&!g?.livre)corta();else para()};r.start(1000);g.R_.push(o)};
 try{if(!livre){const B=document.createElement('canvas');B.width=W;B.height=H;g.B=B;g.m=B.getContext('2d',{alpha:false});g.sel=marca(W,H)}desenha();if(!livre)rec('marca',g.B)}catch(e){solta();G.toast(['L','Este navegador não consegue gravar o voo. Tente no Chrome.']);return false}
 if(livre||!leve)try{rec('limpo',A)}catch(e){if(livre){solta();G.toast(['L','Este navegador não consegue gravar o voo. Tente no Chrome.']);return false}}
 quer=false;bt();return true}
const solta=()=>{for(const o of g?.R_||[]){try{o.r.state!='inactive'&&o.r.stop()}catch(e){}o.s.getTracks().forEach(t=>t.stop())}try{g?.ds&&G.ac.sai.disconnect(g.ds)}catch(e){}g=null;bt()};
// aparelho lento: larga a cópia limpa e, dali em diante, grava um vídeo só
function corta(){const i=g?g.R_.findIndex(o=>o.k=='limpo'):-1;if(i<0||g.livre)return;const[o]=g.R_.splice(i,1);try{o.r.stop()}catch(e){}o.s.getTracks().forEach(t=>t.stop());poe('role-goiania-grava','leve')}
async function para(){if(!g||g.fim)return;const x=g;x.fim=true;bt();await Promise.all(x.R_.map(o=>o.r.state=='inactive'?0:new Promise(s=>{const t=setTimeout(s,6000);o.r.onstop=()=>{clearTimeout(t);s()};try{o.r.stop()}catch(e){s()}})));
 const B=k=>{const o=x.R_.find(o=>o.k==k);return o&&!o.mal&&o.p.length?new Blob(o.p,{type:(x.tp||o.p[0].type||'video/webm').split(';')[0]}):null},v={id:Date.now(),nome:x.nome,dur:Math.round(x.t),marca:B('marca'),limpo:B('limpo'),junto:1,pago:false,deitado:x.W>x.H};solta();for(const k of['marca','limpo'])if(v[k])v[k]=await videoInteiro(v[k]);
 if(!v.marca&&!v.limpo||v.dur<1){G.toast(['L','A gravação não deu certo. Tente outra vez.']);return}
 if(x.livre){v.pago=true;v.marca=null;const lj=LOJA_();if(!lj?.chefe()){const p=lj?.creditos()[0];if(p)lj.usa(p)}}
 await guarda(v);await arruma();abre()}
const tempo=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function bt(){const b=$('bGrava'),on=pode&&V.on&&(!!V.auto||!!g);b.hidden=!on;if(!on)return;b.classList.toggle('on',!!g);const t=g?g.fim?'Salvando…':'Parar '+tempo(g.t):'Gravar';if(b.lastChild.textContent!=t)b.lastChild.textContent=t;b.disabled=!!g?.fim}
// chamado logo depois de cada quadro desenhado
let tb=0;function quadro(ms){if(ms-tb>250){tb=ms;bt()}if(quer&&!g&&V.auto&&G.modo=='voar')liga();if(!g||g.fim)return;const anda=G.modo=='voar';
 for(const o of g.R_)try{if(!anda&&o.r.state=='recording')o.r.pause();if(anda&&o.r.state=='paused')o.r.resume()}catch(e){}
 if(!anda){g.ant=0;if(!V.on)para();return}if(!g.ant)g.ant=g.pr=ms;const d=Math.min(500,ms-g.ant);g.ant=ms;g.t+=d/1000;g.len=g.len*.97+d*.03;if(++g.n>120&&g.len>62&&g.R_.length>1)corta();
 if(ms-g.pr>=30){g.pr=ms;desenha()}
 if(V.auto)g.che=0;else if(V.pe==2)g.che=(g.che||0)+d/1000;if(!V.on||g.che>6||g.t>=MAX)para()}
document.addEventListener('visibilitychange',()=>{if(!g)return;for(const o of g.R_)try{document.hidden?o.r.state=='recording'&&o.r.pause():0}catch(e){}g.ant=0});
// ---------- tela "Meus vídeos"
let urls=[];const limpaUrls=()=>{urls.forEach(u=>URL.revokeObjectURL(u));urls=[]};
const arq=(v,b)=>new File([b],`role-em-goiania-${new Date(v.id).toISOString().slice(0,10)}-${String(v.id).slice(-4)}.${/mp4/.test(b.type)?'mp4':'webm'}`,{type:b.type});
// junta o código pago com o vídeo que a pessoa tinha escolhido na hora do Pix
async function concilia(){const lj=LOJA_();if(!lj)return;const ped=lj.pedidos(),L=await lista();for(const p of lj.creditos()){const v=L.find(v=>v.id==ped[p]&&v.limpo&&!v.pago);if(v){v.pago=true;lj.usa(p);await guarda(v)}}}
async function tela(){await concilia();const L=await lista();
 // vídeos gravados antes desse conserto
 for(const v of L)if(!v.junto){for(const k of['marca','limpo'])if(v[k])v[k]=await videoInteiro(v[k]);v.junto=1;if(!v.solto)await guarda(v)}const lj=LOJA_(),vende=!!lj?.vende,cr=lj?.creditos().length||0;limpaUrls();
 const B=(t,f,c)=>{const b=el('button',c||'',t);b.type='button';b.onclick=f;return b};
 $('vdLista').replaceChildren(...L.map((v,i)=>{const ok=v.pago||!v.marca&&lj?.chefe(),b=ok?v.limpo:v.marca,li=el('li'),d=el('div','vdB');if(!b)return li;const u=URL.createObjectURL(b);urls.push(u);
  const vi=el('video');vi.src=u;vi.controls=true;vi.playsInline=true;vi.preload='metadata';if(v.deitado)vi.className='dt';
  const env=arq(v,b),pd=(()=>{try{return navigator.canShare?.({files:[env]})}catch(e){}})();if(pd)d.append(B('Enviar',async()=>{try{await navigator.share({files:[env],title:'Rolê em Goiânia'})}catch(e){}},'pri'));
  d.append(B('Salvar no aparelho',()=>{const a=el('a');a.href=u;a.download=env.name;document.body.append(a);a.click();a.remove()},pd?'':'pri'));
  if(!ok&&v.limpo&&(cr||lj?.chefe()))d.append(B(lj.chefe()?'Tirar a marca':'Usar meu vídeo pago neste',async()=>{if(!lj.chefe())lj.usa(lj.creditos()[0]);v.pago=true;await guarda(v);tela()},'ven'));else if(!ok&&vende)d.append(B('Tirar a marca: '+lj.preco,()=>lj.compra(v.limpo?v.id:null),'ven'));
  const ap=B('Apagar',()=>{if(ap.dataset.c)apaga(v.id).then(tela);else{ap.dataset.c=1;ap.textContent='Apagar mesmo?'}},'zera');d.append(ap);
  const x=el('div','vdT');x.append(el('b','',v.nome),el('span','',`${tempo(v.dur)} · ${(b.size/1e6).toFixed(1).replace('.',',')} MB · ${ok?'sem marca':'com marca'}`));if(!ok&&!v.limpo&&vende)x.append(el('span','',cr?'Seu vídeo pago está valendo: grave o voo de novo e ele sai sem a marca.':'Este aparelho guardou só a versão com a marca. Depois de pagar, grave o voo de novo e ele sai sem ela.'));if(v.solto)x.append(el('span','','Sem espaço no aparelho: salve agora, porque este vídeo some ao fechar o jogo.'));li.append(vi,x,d);return li}));
 $('vdNada').hidden=!!L.length;$('vdNota').textContent=`Os vídeos ficam só neste aparelho e neste navegador, até ${GUARDA} de cada vez.`+(vende?` Sem a marca custa ${lj.preco} por vídeo. Já pagou? Abra aqui mesmo, neste navegador, o link que o professor mandar.`:'')}
async function abre(){if(!G.abreTela())return;await tela();$('vdFecha').focus({preventScroll:true});$('video').querySelector('.caixa').scrollTop=0}
function fecha(){for(const v of $('vdLista').querySelectorAll('video'))v.pause();limpaUrls();$('vdLista').replaceChildren();G.fechaTela()}
$('vdFecha').onclick=fecha;VOO.toca2($('bGrava'),()=>{$('bGrava').blur();if(g)para();else if(liga())G.toast(['L','Gravando! O vídeo para sozinho quando a gente chegar.'],3000)});
const opc=()=>{$('aGrN').setAttribute('aria-pressed',!quer);$('aGrS').setAttribute('aria-pressed',quer);const lj=LOJA_();$('aGrT').textContent=lj?.chefe()?'Conta de administrador: o vídeo sai sem a marca.':'De graça, com a marca do jogo.'+(lj?.vende?` Sem a marca: ${lj.preco}.`:'')+' O vídeo mostra o caminho: pense bem antes de postar um voo até a sua casa.'};
$('aGrN').onclick=()=>{quer=false;opc()};$('aGrS').onclick=()=>{quer=true;opc()};$('aVid').onclick=()=>abre();if(!pode)$('aGrav').hidden=true;
addEventListener('role-video',()=>{if(!$('video').hidden)tela()});
return{quadro,abre,fecha,para,liga,async opcoes(){if(!pode)return;opc();$('aVid').hidden=!(await lista()).length},get gravando(){return!!g},teste:{lista,guarda,apaga,concilia,get g(){return g},corta,inteiro:videoInteiro}}}
