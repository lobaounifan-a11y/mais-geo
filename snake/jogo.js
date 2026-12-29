{
const $=i=>document.getElementById(i),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const guarda={le(k,p){try{return JSON.parse(localStorage.getItem('snakegeo-'+k))??p}catch{return p}},poe(k,v){try{localStorage.setItem('snakegeo-'+k,JSON.stringify(v))}catch{}}};
const sorteia=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const CORES=[['#007a99'],['#f0b400',1],['#0b7a34'],['#c4161c']],LETRAS='ABCD',PINO=['#6b2fa0','#f0b400','#007090','#d1490c'],PINOT=['#fff','#1d2a30','#fff','#fff'];
const FAIXAS=['#e3262e','#ffc21a','#17a34a','#25b5dc'];
/* ---------- desenho do tabuleiro ---------- */
const aneis=[];{const anda=g=>{if(g.type=='Polygon')aneis.push(...g.coordinates);else if(g.type=='MultiPolygon')g.coordinates.forEach(p=>aneis.push(...p));else if(g.geometry)anda(g.geometry);(g.features||g.geometries||[]).forEach(anda)};anda(G.terra)}
/* contorno que cruza a borda do mapa (Rússia, Fiji): segue reto e é repetido dos dois lados, para não riscar o mapa */
const terra=aneis.flatMap(r=>{let s=0,cruza=false;const o=[];r.forEach((p,i)=>{if(i){const d=p[0]-r[i-1][0];if(Math.abs(d)>180){s-=Math.sign(d)*360;cruza=true}}o.push(p[0]+s,p[1])});return cruza?[-360,0,360].map(k=>o.map((v,i)=>i%2?v:v+k)):[o]}),brasil=Object.values(ESTADOS).flat();
class Mesa{
 constructor(cv,tela){this.cv=cv;this.x=cv.getContext('2d');this.t=0;this.tela=tela;this.luz=LUZ.nova();this.luz.caiu=()=>this.liga(0);this.rico=0;this.part=[];this.lento=this.quad=0}
 /* rico: 2 = luz completa, 1 = em resolução menor, 0 = só o desenho */
 liga(n){n=n&&this.luz.inicia(this.tela,'mapa')?n:0;const mudou=n!=this.rico;this.rico=n;this.tela.hidden=!n;if(mudou&&this.C)this.mede()}
 /* se o aparelho não acompanhar, reduz sozinho */
 vigia(ms){if(!this.rico||TRAVA||ms>400)return;this.lento+=ms;if(++this.quad<100&&this.lento<3000)return;const m=this.lento/this.quad;this.lento=this.quad=0;if(m>27)this.liga(this.rico-1)}
 estoura(o,cor,n=22){if(!this.rico||calmo)return;const X=(o.x+o.n/2)*this.c,Y=(o.y+o.n/2)*this.c;for(let i=0;i<n;i++){const a=Math.random()*6.3,v=(2+Math.random()*7)*this.c;this.part.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:.45+Math.random()*.4,c:i%3?cor:'#ffe27a',r:(.07+Math.random()*.13)*this.c})}}
 grade(alvo){const w=this.cv.clientWidth,h=this.cv.clientHeight,c=Math.max(15,Math.sqrt(w*h/alvo));this.C=Math.max(12,Math.floor(w/c));this.L=Math.max(10,Math.floor(h/c))}
 mede(){const w=this.cv.clientWidth,h=this.cv.clientHeight,d=Math.min(devicePixelRatio||1,this.rico==2?1.75:this.rico?1:2);if(!w||!h||!this.C)return false;this.c=Math.min(w/this.C,h/this.L);this.w=w;this.h=h;this.ox=(w-this.c*this.C)/2;this.oy=(h-this.c*this.L)/2;this.cv.width=w*d;this.cv.height=h*d;this.d=d;this.mapa();return true}
 /* o mapa fica pronto em uma imagem; só é refeito quando muda o tamanho, a vista ou o estado em destaque */
 mapa(){const f=this.fundo=document.createElement('canvas'),W=this.c*this.C,H=this.c*this.L;f.width=W*this.d;f.height=H*this.d;const x=f.getContext('2d');x.scale(this.d,this.d);if(!this.rico){x.fillStyle='#12a0c6';x.fillRect(0,0,W,H)}
  const[a,b,c,e]=this.vista||V.mundo,k=Math.min(W/(c-a),H/(e-b))*(this.vista===V.mundo&&H>W*.7?Math.min(2,H/W*1.6):1),cx=this.vista===V.mundo&&H>W*.7?-30:(a+c)/2,cy=this.vista===V.mundo&&H>W*.7?0:(b+e)/2,X=l=>W/2+(l-cx)*k,Y=l=>H/2-(l-cy)*k;
  const traca=A=>{x.beginPath();for(const r of A){x.moveTo(X(r[0]),Y(r[1]));for(let i=2;i<r.length;i+=2)x.lineTo(X(r[i]),Y(r[i+1]));x.closePath()}};
  traca(terra);
  /* águas rasas junto à costa e sombra da terra no mar */
  if(this.rico){x.lineJoin='round';for(const[l,a]of[[1.5,'2b'],[.85,'38'],[.35,'66']]){x.strokeStyle='#8ff0ea'+a;x.lineWidth=this.c*l;x.stroke()}x.save();x.shadowColor='#00334d99';x.shadowBlur=this.c*.3*this.d;x.shadowOffsetX=-this.c*.08*this.d;x.shadowOffsetY=this.c*.16*this.d;x.fillStyle='#efe8d2';x.fill('evenodd');x.restore()}
  x.fillStyle=this.rico?'#efe8d2':'#f4efe0';x.fill('evenodd');const grao=a=>{if(!this.rico)return;const p=x.createPattern(LUZ.encosta(),'repeat');p.setTransform(new DOMMatrix().scale(.32));x.globalAlpha=a;x.fillStyle=p;x.fill('evenodd');x.globalAlpha=1};grao(.42);
  traca(brasil);x.fillStyle='#ffd34d';x.fill();grao(.3);
  if(this.uf){x.strokeStyle='#b98a00';x.lineWidth=1;x.lineJoin='round';x.stroke();if(ESTADOS[this.destaque]){traca(ESTADOS[this.destaque]);x.fillStyle='#e3262e';x.fill();x.strokeStyle='#fff';x.lineWidth=2.5;x.stroke();
    /* estado pequeno ganha um anel para ser achado */
    const r=ESTADOS[this.destaque].reduce((m,q)=>q.length>m.length?q:m),xs=r.filter((_,i)=>!(i%2)).map(X),ys=r.filter((_,i)=>i%2).map(Y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);if(Math.max(x1-x0,y1-y0)<34){x.beginPath();x.arc((x0+x1)/2,(y0+y1)/2,26,0,7);x.strokeStyle='#e3262e';x.lineWidth=4;x.stroke()}}}
  x.strokeStyle='#0036481c';x.lineWidth=1;x.beginPath();for(let i=1;i<this.C;i++){x.moveTo(i*this.c,0);x.lineTo(i*this.c,H)}for(let i=1;i<this.L;i++){x.moveTo(0,i*this.c);x.lineTo(W,i*this.c)}x.stroke()}
 nova(){const y=this.L>>1,x=Math.max(5,this.C/3|0);this.b=[0,1,2,3,4,5].map(i=>({x:x-i,y}));this.fimAnt={...this.b.at(-1)};this.dir={x:1,y:0};this.cresce=0;this.f=1}
 em(x,y){return{x:(x+this.C)%this.C,y:(y+this.L)%this.L}}
 /* anda uma casa; devolve true se mordeu o próprio corpo */
 passo(d){this.dir=d;const n=this.em(this.b[0].x+d.x,this.b[0].y+d.y);this.fimAnt={...this.b.at(-1)};if(this.cresce>0)this.cresce--;else this.b.pop();const m=this.b.some(p=>p.x==n.x&&p.y==n.y);this.b.unshift(n);this.f=0;return m}
 longe(a,b){let x=Math.abs(a.x-b.x),y=Math.abs(a.y-b.y);x=Math.min(x,this.C-x);y=Math.min(y,this.L-y);return Math.max(x,y)}
 /* acha lugar livre para um quadrado de n casas */
 vaga(n,ocup,min=7){for(let t=0;t<500;t++){const p={x:Math.random()*(this.C-n+1)|0,y:Math.random()*(this.L-n-1)|0},r=t<250?min:t<400?3:2,m={x:p.x+(n-1)/2,y:p.y+(n-1)/2};
   if(this.longe(m,this.b[0])<r||ocup.some(o=>this.longe(m,{x:o.x+(o.n-1)/2,y:o.y+(o.n-1)/2})<(t<400?3:2.1)))continue;if(t<400&&this.b.some(q=>q.x>=p.x&&q.x<p.x+n&&q.y>=p.y&&q.y<p.y+n))continue;return{...p,n}}return null}
 desenha(ob,dt){const{x,c,d}=this;if(!this.fundo)return;this.t+=dt;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,this.w,this.h);x.translate(this.ox,this.oy);const W=c*this.C,H=c*this.L;x.save();x.beginPath();x.rect(0,0,W,H);x.clip();x.drawImage(this.fundo,0,0,W,H);
  for(const o of ob)this.peca(o);this.cobra(W,H);
  this.part=this.part.filter(p=>(p.t-=dt)>0);for(const p of this.part){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-dt*3;p.vy*=1-dt*3;x.globalAlpha=Math.min(1,p.t*3);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}x.globalAlpha=1;x.restore();
  if(this.rico)this.luz.pinta(this.cv,{R:[this.w,this.h],T:calmo?0:this.t,sol:[0,0,0],c0:FORA,quadro:[this.ox,this.oy,this.ox+W,this.oy+H],mov:[0,0,0,0],eu:[0,0],raio:[0,0,0],som:[-.004,.004,.016],luz:[.012,.008,-.01],viv:1.08,forca:.55,branco:0})}
 /* sombra no chão e brilho de esfera nas fichas */
 sombra(f){if(!this.rico)return;const{x,c}=this;x.save();x.translate(-c*.1,c*.2);f();x.fillStyle='#00263c59';x.fill();x.restore()}
 peca(o){const{x}=this,X=(o.x+o.n/2)*this.c,Y=(o.y+o.n/2)*this.c,c=this.c*(o.k=='pino'?1:1.45),q=calmo?1:1+Math.sin(this.t*4+o.x)*.035,r=(o.k=='pino'?2*.46:.44)*c*q;x.textAlign='center';x.textBaseline='middle';x.lineWidth=Math.max(2,c*.11);
  const vidro=(R)=>{if(!this.rico)return;const v=x.createRadialGradient(X+R*.35,Y-R*.45,R*.05,X,Y,R);v.addColorStop(0,'#ffffff8c');v.addColorStop(.45,'#ffffff14');v.addColorStop(1,'#00000040');x.fillStyle=v;x.fill()};
  if(o.k=='pino'){this.sombra(()=>{x.beginPath();x.arc(X,Y,r+c*.12,0,7)});x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=PINO[o.i];x.fill();vidro(r);x.strokeStyle='#1d2a30';x.lineWidth=c*.24;x.stroke();x.strokeStyle='#fff';x.lineWidth=c*.12;x.stroke();x.fillStyle=PINOT[o.i];x.font=`800 ${r*1.35}px "Alegreya Sans",sans-serif`;x.fillText(LETRAS[o.i],X,Y+r*.07);return}
  const e=ITENS[o.k],forma=()=>{x.beginPath();if(e.bom)x.arc(X,Y,r*1.12,0,7);else{const s=r*1.42;x.moveTo(X,Y-s);x.lineTo(X+s,Y);x.lineTo(X,Y+s);x.lineTo(X-s,Y);x.closePath()}};this.sombra(forma);forma();x.lineJoin='round';x.fillStyle=e.bom?'#0b7a34':'#c4161c';x.fill();vidro(r*1.3);x.strokeStyle='#1d2a30';x.lineWidth=c*.2;x.stroke();x.strokeStyle='#fff';x.lineWidth=c*.09;x.stroke();
  if(o.k=='bomba'){x.fillStyle='#1d2a30';x.beginPath();x.arc(X-c*.03,Y+c*.07,c*.24,0,7);x.fill();x.strokeStyle='#1d2a30';x.lineWidth=c*.08;x.beginPath();x.moveTo(X+c*.12,Y-c*.12);x.lineTo(X+c*.24,Y-c*.26);x.stroke();x.fillStyle='#ffc21a';x.beginPath();x.arc(X+c*.26,Y-c*.29,c*.08,0,7);x.fill()}
  else{x.fillStyle='#fff';x.font=`800 ${c*.56}px "Alegreya Sans",sans-serif`;x.fillText(e.s,X,Y+c*.03)}}
 cobra(W,H){const{x,c,b,f}=this,dl=(v,n)=>v>n/2?v-n:v<-n/2?v+n:v,vai=(a,z)=>({x:dl(z.x-a.x,this.C),y:dl(z.y-a.y,this.L)});
  /* caminho contínuo, da cabeça à ponta do rabo, mesmo quando ela dá a volta no mapa */
  const h=vai(b[1],b[0]),P=[{x:b[1].x+h.x*f,y:b[1].y+h.y*f},{x:b[1].x,y:b[1].y}];let u=P[1];for(let i=2;i<b.length;i++){const s=vai(b[i-1],b[i]);u={x:u.x+s.x,y:u.y+s.y};P.push(u)}const s=vai(b.at(-1),this.fimAnt);P.push({x:u.x+s.x*(1-f),y:u.y+s.y*(1-f)});
  const Q=P.map(p=>({x:(p.x+.5)*c,y:(p.y+.5)*c})),xs=Q.map(p=>p.x),ys=Q.map(p=>p.y),x0=Math.min(...xs)-c,x1=Math.max(...xs)+c,y0=Math.min(...ys)-c,y1=Math.max(...ys)+c;
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const X=i*W,Y=j*H;if(x1+X<0||x0+X>W||y1+Y<0||y0+Y>H)continue;x.save();x.translate(X,Y);const p=()=>{x.beginPath();Q.forEach((p,i)=>i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y))};x.lineJoin='round';x.lineCap='round';
   const luzCorpo=(dx,dy,l,k)=>{x.save();x.translate(dx*c,dy*c);p();x.strokeStyle=k;x.lineWidth=c*l;x.stroke();x.restore()};if(this.rico)luzCorpo(-.12,.24,.95,'#00263c59');
   p();x.strokeStyle='#1d2a30';x.lineWidth=c*.92;x.stroke();x.strokeStyle='#fff';x.lineWidth=c*.68;x.stroke();x.lineCap='butt';const l=c*1.25;FAIXAS.forEach((k,n)=>{p();x.setLineDash([l,l*3]);x.lineDashOffset=-l*n;x.strokeStyle=k;x.lineWidth=c*.68;x.stroke()});x.setLineDash([]);if(this.rico){x.lineCap='round';luzCorpo(-.1,.2,.26,'#0a0f3a42');luzCorpo(.07,-.13,.22,'#ffffff59');luzCorpo(.08,-.16,.08,'#ffffffb3')}
   this.cabeca(Q[0].x,Q[0].y,c,Math.atan2(h.y,h.x));x.restore()}}
 /* de óculos, como o Lobinho */
 cabeca(X,Y,c,a){const{x}=this;x.save();x.translate(X,Y);x.rotate(a);x.lineWidth=c*.1;x.strokeStyle='#c4161c';x.lineCap='round';if(this.t%1.6<.5||calmo){x.beginPath();x.moveTo(c*.6,0);x.lineTo(c*.95,0);x.lineTo(c*1.1,-c*.12);x.moveTo(c*.95,0);x.lineTo(c*1.1,c*.12);x.stroke()}
  x.beginPath();x.ellipse(c*.1,0,c*.68,c*.6,0,0,7);if(this.rico){const lx=Math.cos(a)*.3-Math.sin(a)*.3,ly=-Math.sin(a)*.3-Math.cos(a)*.3,v=x.createRadialGradient(c*(.1+lx),c*ly,0,c*.1,0,c*.75);v.addColorStop(0,'#7be08f');v.addColorStop(.5,'#17a34a');v.addColorStop(1,'#0b6b34');x.fillStyle=v}else x.fillStyle='#17a34a';x.fill();x.strokeStyle='#1d2a30';x.lineWidth=c*.13;x.stroke();
  for(const s of[-1,1]){x.beginPath();x.arc(c*.2,s*c*.29,c*.25,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=c*.1;x.stroke();x.beginPath();x.arc(c*.27,s*c*.27,c*.11,0,7);x.fillStyle='#1d2a30';x.fill()}x.beginPath();x.moveTo(c*.2,-c*.05);x.lineTo(c*.2,c*.05);x.stroke();x.restore()}
}
const FORA=[0,90/255,116/255],TRAVA=new URLSearchParams(location.search).get('graf');
const ITENS={lento:{bom:1,s:'½',n:'Metade da velocidade'},menos:{bom:1,s:'−¼',n:'Encolhe 25%'},tira:{bom:1,s:'−1',n:'Tira uma errada'},mais:{s:'+3',n:'Cobra cresce'},rapido:{s:'»',n:'Acelera'},bomba:{s:'',n:'Bomba: tira 1 vida'}};
/* ---------- sons ---------- */
let ac,som=guarda.le('som',true);const toca=(...n)=>{if(!som)return;try{ac??=new AudioContext;ac.resume();n.forEach(([f,t,d=.12])=>{const o=ac.createOscillator(),g=ac.createGain(),q=ac.currentTime+t;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.16,q);g.gain.exponentialRampToValueAtTime(.001,q+d);o.connect(g).connect(ac.destination);o.start(q);o.stop(q+d)})}catch{}};
const S={certo:()=>toca([523,0],[659,.09],[784,.18,.25]),erro:()=>toca([196,0,.2],[147,.16,.35]),bom:()=>toca([880,0],[1175,.07]),ruim:()=>toca([130,0,.3]),fim:()=>toca([523,0],[659,.12],[784,.24],[1047,.36,.5])};
/* ---------- partida ---------- */
const DIR={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}},VEL={calma:5.6,normal:8,rapida:11.5};
const mesa=new Mesa($('tab'),$('luz'));let P=null,fila=[],raf=0,ult=0,acum=0;
const nivelG=()=>(TRAVA||guarda.le('graf','luz'))=='leve'?0:2;document.querySelectorAll('input[name=graf]').forEach(e=>{e.checked=(e.value=='luz')==!!nivelG();e.onchange=()=>{guarda.poe('graf',e.value);dm.liga(nivelG());dm.desenha(dob,0)}});
const opc=n=>document.querySelector(`input[name=${n}]:checked`).value;
const prepara=(m,todas)=>{let q;const n=todas?1e3:+opc('qtd');if(m.niveis){q=[];const k=n>=20?4:2;for(let i=0;i<5;i++)q.push(...sorteia(m.q.filter(a=>a.n==i)).slice(0,k))}else q=sorteia(m.q).slice(0,n);return q};
const comeca=(m,todas)=>{const q=prepara(m,todas);if(!q.length)return;const ja=P;P={m,todas,q,i:-1,aura:0,combo:0,melhor:0,vidas:3,certas:0,erros:[],est:'intro',ob:[],efeito:null,ate:0};document.body.classList.add('jogando');$('jogo').hidden=false;$('jogo').focus();if(!ja)history.pushState({jogo:1},'');
 $('jt').textContent=m.t;mesa.vista=V[m.v]||V.mundo;mesa.uf=m.uf;mesa.destaque=null;$('fim').hidden=true;altura();mesa.part=[];mesa.liga(nivelG());mesa.grade(innerWidth>900?1000:520);mesa.nova();mesa.mede();placar();$('perg').textContent=q[0].p;$('ops').replaceChildren();$('nivel').textContent='';$('dica').textContent='';
 avisa('intro');cancelAnimationFrame(raf);ult=performance.now();raf=requestAnimationFrame(quadro)};
/* reserva a altura da maior pergunta, para o tabuleiro não mudar de tamanho no meio do jogo */
const altura=()=>{const p=$('painel');p.style.minHeight='';if(innerWidth>900)return;let m=0;$('num').textContent='1';for(const q of P.q){$('perg').textContent=q.p;poeOps([q.c,...q.e].slice(0,4));m=Math.max(m,p.offsetHeight)}p.style.minHeight=Math.min(m,innerHeight*.48)+'px'};
const poeOps=L=>$('ops').replaceChildren(...L.map((t,i)=>{const l=el('li'),b=el('b',0,LETRAS[i]);b.style.cssText=`background:${PINO[i]};color:${PINOT[i]}`;l.append(b,el('span',0,t));return l}));
const placar=()=>{$('aura').textContent=P.aura;$('combo').textContent='×'+P.combo;$('tam').textContent=mesa.b.length+mesa.cresce;$('vidas').textContent='♥'.repeat(P.vidas)+'♡'.repeat(3-P.vidas);$('vidas').setAttribute('aria-label',P.vidas+' vidas')};
const proxima=()=>{P.i++;if(P.i>=P.q.length)return termina();const q=P.q[P.i];$('aviso').hidden=true;P.ops=sorteia([q.c,...q.e]);$('num').textContent=`${P.i+1} de ${P.q.length}`;$('nivel').textContent=q.n==null?'':NIVEIS[q.n];$('perg').textContent=q.p;poeOps(P.ops);
 if(q.uf||mesa.destaque){mesa.destaque=q.uf;mesa.mapa()}
 P.ob=[];P.ops.forEach((_,i)=>{const v=mesa.vaga(2,P.ob);if(v)P.ob.push({...v,k:'pino',i})});
 if(P.ob.length<P.ops.length){mesa.nova();P.ob=[];P.ops.forEach((_,i)=>P.ob.push({...(mesa.vaga(2,P.ob)||{x:i*3+1,y:1,n:2}),k:'pino',i}))}
 const poe=k=>{const v=mesa.vaga(2,P.ob,5);if(v)P.ob.push({...v,k})},um=a=>a[Math.random()*a.length|0];if(P.i>0&&Math.random()<.6)poe(um(['lento','tira',...(mesa.b.length>9?['menos','menos']:[])]));if(P.i>1)poe(um(['mais','rapido','bomba']));if(P.i>9)poe(um(['mais','rapido','bomba'].filter(k=>!P.ob.some(o=>o.k==k))));
 $('dica').replaceChildren(...P.ob.filter(o=>o.k!='pino').map(o=>el('span',ITENS[o.k].bom?'bom':'ruim',(ITENS[o.k].bom?'Pegue ':'Desvie ')+(ITENS[o.k].s||'●')+' '+ITENS[o.k].n)));
 P.efeito=null;fila=[];acum=0;mesa.f=1;P.est='lendo';$('leia').hidden=false;placar();$('jogo').focus()};
const vira=d=>{if(!P)return;const n=DIR[d];if(P.est=='lendo'){let v=mesa.dir;if(n.x==-v.x&&n.y==-v.y){mesa.b.reverse();mesa.fimAnt={...mesa.b.at(-1)}}const p=mesa.em(mesa.b[0].x+n.x,mesa.b[0].y+n.y);if(mesa.b.some((q,i)=>i&&i<mesa.b.length-1&&q.x==p.x&&q.y==p.y)){if(n.x==-v.x&&n.y==-v.y)mesa.b.reverse(),mesa.fimAnt={...mesa.b.at(-1)};return}
  $('leia').hidden=true;P.est='andando';fila=[n];acum=1;return}
 if(P.est!='andando')return;const u=fila.at(-1)||mesa.dir;if(fila.length<3&&(u.x!=n.x||u.y!=n.y)&&(u.x!=-n.x||u.y!=-n.y))fila.push(n)};
const perde=(tipo)=>{P.vidas--;P.combo=0;S.ruim();placar();if(P.vidas<=0)return avisa(tipo,true);if(tipo=='rabo'){avisa('rabo')}else piscar('Bomba! Você perdeu 1 vida.')};
let pt;const piscar=t=>{$('pisca').textContent=t;$('pisca').hidden=false;clearTimeout(pt);pt=setTimeout(()=>$('pisca').hidden=true,1600)};
const anda=()=>{const m=mesa.passo(fila.shift()||mesa.dir),h=mesa.b[0];if(m)return perde('rabo');
 const o=P.ob.find(o=>h.x>=o.x&&h.x<o.x+o.n&&h.y>=o.y&&h.y<o.y+o.n);if(!o)return placar();
 if(o.k=='pino'){const q=P.q[P.i],ok=P.ops[o.i]==q.c;mesa.estoura(o,PINO[o.i],ok?34:12);P.ob=[];if(ok){P.combo++;P.melhor=Math.max(P.melhor,P.combo);P.certas++;P.ganho=100+(P.combo-1)*20+(q.n||0)*10;P.aura+=P.ganho;mesa.cresce+=1;S.certo()}else{P.combo=0;mesa.cresce+=3;P.erros.push({q,r:P.ops[o.i]});S.erro()}
  [...$('ops').children].forEach((l,i)=>l.classList.add(P.ops[i]==q.c?'certa':i==o.i?'errada':'fora'));placar();return avisa(ok?'certo':'errado')}
 P.ob=P.ob.filter(b=>b!=o);const e=ITENS[o.k];mesa.estoura(o,e.bom?'#3ddc78':'#ff5a4a');[...$('dica').children].forEach(s=>s.textContent.endsWith(e.n)&&s.remove());if(e.bom)S.bom();
 if(o.k=='bomba')return perde('bomba');if(o.k=='mais'){mesa.cresce+=3;S.ruim()}if(o.k=='lento'||o.k=='rapido'){P.efeito=o.k;P.ate=5;if(o.k=='rapido')S.ruim()}
 if(o.k=='menos'){const n=Math.max(4,Math.round(mesa.b.length*.75));mesa.b.length=Math.min(mesa.b.length,n);mesa.fimAnt={...mesa.b.at(-1)};mesa.cresce=0}
 if(o.k=='tira'){const e=P.ob.filter(b=>b.k=='pino'&&P.ops[b.i]!=P.q[P.i].c)[0];if(e){P.ob=P.ob.filter(b=>b!=e);$('ops').children[e.i].classList.add('fora')}}piscar(e.n);placar()};
const quadro=t=>{if(!P)return;const dt=Math.min(.1,(t-ult)/1e3);mesa.vigia(t-ult);ult=t;if(P.est=='andando'){if(P.efeito&&(P.ate-=dt)<=0)P.efeito=null;const v=(VEL[opc('vel')]+(P.q[P.i].n||0)*.35)*(P.efeito=='lento'?.5:P.efeito=='rapido'?1.6:1);acum+=dt*v;while(acum>=1&&P&&P.est=='andando'){acum--;anda()}mesa.f=P.est=='andando'?acum:1}
 mesa.desenha(P.ob,dt);raf=requestAnimationFrame(quadro)};
/* ---------- avisos: Lobinho comemora, Velho Rocha explica ---------- */
const FALA={certo:['Isso! Eu sabia. Mais ou menos.','Acertou! Farmou aura!','Olha a cobra inteligente!','Boa! Essa cai na prova.'],errado:['Calma, menino. Eu explico.','Quase! Guarda essa.','Errar também ensina.']};
let botao=()=>{};
const avisa=(k,morreu)=>{P.est=k=='pausa'?'pausa':'aviso';const q=P.q[Math.max(0,P.i)],um=a=>a[Math.random()*a.length|0],lob=k=='certo'||k=='intro';$('aviso').className='av-'+k;$('aimg').src='../img/'+(lob?'lobinho1':'rocha1')+'.webp';$('leg').hidden=k!='intro';$('acerta').textContent='';$('aviso').scrollTop=0;
 const T={intro:['Leve a cobra até a resposta certa','Leia a pergunta com calma: a cobra só anda quando você mandar. No celular, deslize o dedo. No computador, use as setas.','Começar',proxima],certo:[um(FALA.certo),q.x||'','Próxima pergunta',proxima],errado:[um(FALA.errado),q.x||'','Próxima pergunta',proxima],
  rabo:['Você mordeu o próprio rabo!',morreu?'':'Perdeu 1 vida. A cobra volta menor, na mesma pergunta.','Tentar de novo',()=>{P.i--;const c=Math.max(6,mesa.b.length*.6|0);mesa.nova();mesa.cresce=c-6;proxima()}],bomba:['Bum! Era uma bomba.','','Ver o resultado',termina],
  pausa:['Jogo pausado','','Continuar',()=>{$('aviso').hidden=true;P.est=P.antes;ult=performance.now();$('jogo').focus()}]}[k];
 if(k=='certo')$('acerta').textContent=`+${P.ganho} de aura`;if(k=='errado')$('acerta').textContent='Resposta certa: '+q.c;
 $('at').textContent=T[0];$('ap').textContent=T[1];$('ab').textContent=morreu?'Ver o resultado':T[2];botao=morreu?termina:T[3];if((k=='certo'||k=='errado')&&P.i+1>=P.q.length)$('ab').textContent='Ver o resultado';
 $('leia').hidden=true;$('aviso').hidden=false;$('ab').focus({preventScroll:true})};
$('ab').onclick=()=>botao();
const pausa=()=>{if(P&&(P.est=='andando'||P.est=='lendo')){P.antes=P.est=='lendo'?'lendo':'andando';avisa('pausa')}};
$('pausar').onclick=()=>P.est=='pausa'?botao():pausa();document.addEventListener('visibilitychange',()=>document.hidden&&P?.est=='andando'&&pausa());
/* ---------- fim ---------- */
const termina=()=>{const{m,q}=P,feitas=P.certas+P.erros.length,todas=P.vidas>0&&P.i>=q.length;P.est='fim';$('aviso').hidden=true;P.ob=[];const nota=P.certas/q.length,rec=guarda.le('recordes',{});let novo=false;
 if(m.id){const r=rec[m.id]||{a:0,n:0};novo=P.aura>r.a;rec[m.id]={a:Math.max(r.a,P.aura),n:Math.max(r.n,nota),ok:r.ok||(todas&&nota>=.6)};guarda.poe('recordes',rec);azulejos()}
 S.fim();$('ft').textContent=todas?(nota==1?'Gabaritou!':nota>=.6?'Mundo concluído!':'Chegou ao fim!'):'Fim de jogo';$('fp').textContent=`Você acertou ${P.certas} de ${feitas} ${feitas==1?'pergunta':'perguntas'} em ${m.t}.`+(novo&&P.aura?' É o seu recorde neste mundo.':'')+(todas&&nota<.6&&m.niveis?' Acerte 60% para concluir o mundo.':'');
 $('fa').textContent=P.aura;$('fc').textContent='×'+P.melhor;$('fn').textContent=q.length?Math.round(nota*100)+'%':'0%';$('fimg').src='../img/'+(nota>=.6?'lobinho1':'rocha0')+'.webp';
 $('rev').hidden=!P.erros.length;$('revl').replaceChildren(...P.erros.map(e=>{const l=el('li');l.append(el('b',0,e.q.p),el('span','ce',e.q.c),el('span','er','Você marcou: '+e.r));if(e.q.x)l.append(el('p',0,e.q.x));return l}));
 const au=(m.a||[]).map(id=>AULAS.find(a=>a.id==id)).filter(Boolean).slice(0,3);$('est').hidden=!au.length;$('estl').replaceChildren(...au.map(a=>{const l=el('a','bt',a.t);l.href=BASE+a.id+'/';l.target='_blank';l.rel='noopener';return l}));
 const px=m.niveis&&!m.extra&&MUNDOS[MUNDOS.indexOf(m)+1];$('prox').hidden=!(px&&!px.extra&&nota>=.6);$('prox').textContent=px?'Próximo mundo: '+px.t:'';$('prox').onclick=()=>comeca(px);$('rk').hidden=!P.aura;$('rok').hidden=true;$('nomej').value=guarda.le('nome','');$('fim').hidden=false;$('fim').scrollTop=0;$('ft').focus()};
$('denovo').onclick=()=>comeca(P.m,P.todas);$('rk').onsubmit=e=>{e.preventDefault();const n=$('nomej').value.trim();if(!n)return $('nomej').focus();guarda.poe('nome',n);const r=guarda.le('ranking',[]);r.push({n,a:P.aura,t:P.m.t});r.sort((a,b)=>b.a-a.a);guarda.poe('ranking',r.slice(0,10));$('rk').hidden=true;$('rok').hidden=false;ranking()};
const fecha=()=>{P=null;cancelAnimationFrame(raf);$('jogo').hidden=true;document.body.classList.remove('jogando')};
const sair=()=>history.state?.jogo?history.back():fecha();$('sair').onclick=sair;$('outros').onclick=sair;addEventListener('popstate',()=>P&&fecha());
if(history.state?.jogo)history.replaceState(null,'');
/* ---------- controles ---------- */
const TEC={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
addEventListener('keydown',e=>{if(!P||P.est=='fim'||e.ctrlKey||e.metaKey||e.altKey)return;const d=TEC[e.key]||TEC[e.key.toLowerCase()];if(d&&(P.est=='andando'||P.est=='lendo')){e.preventDefault();vira(d)}else if(e.key=='Escape'||e.key.toLowerCase()=='p'){e.preventDefault();P.est=='pausa'?botao():pausa()}});
let tq=null;const pc=$('palco');pc.addEventListener('pointerdown',e=>{if(!$('aviso').hidden||e.target.closest('button'))return;tq={x:e.clientX,y:e.clientY,v:0};pc.setPointerCapture(e.pointerId)});
pc.addEventListener('pointermove',e=>{if(!tq)return;const x=e.clientX-tq.x,y=e.clientY-tq.y;if(Math.hypot(x,y)<22)return;vira(Math.abs(x)>Math.abs(y)?x>0?'right':'left':y>0?'down':'up');tq={x:e.clientX,y:e.clientY,v:1}});
/* toque sem arrastar: vira para o lado tocado */
pc.addEventListener('pointerup',e=>{if(tq&&!tq.v&&P&&(P.est=='andando'||P.est=='lendo')){const r=$('tab').getBoundingClientRect(),x=e.clientX-r.left-mesa.ox-(mesa.b[0].x+.5)*mesa.c,y=e.clientY-r.top-mesa.oy-(mesa.b[0].y+.5)*mesa.c,h=mesa.dir.x!=0;vira(P.est=='andando'?(h?y>0?'down':'up':x>0?'right':'left'):Math.abs(x)>Math.abs(y)?x>0?'right':'left':y>0?'down':'up')}tq=null});pc.addEventListener('pointercancel',()=>tq=null);
const botSom=()=>{$('som').setAttribute('aria-pressed',som);$('som').textContent=som?'Som':'Mudo';$('som').setAttribute('aria-label','Som do jogo')};botSom();$('som').onclick=()=>{som=!som;guarda.poe('som',som);botSom()};
$('cheia').hidden=!document.documentElement.requestFullscreen;$('cheia').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
new ResizeObserver(()=>P&&mesa.mede()).observe($('tab'));
/* ---------- mundos ---------- */
MUNDOS.forEach(m=>m.niveis=true);const TUDO={t:'Tudo misturado',id:'tudo',v:'mundo',niveis:true,extra:1,a:[],q:MUNDOS.filter(m=>!m.extra).flatMap(m=>m.q)};
const azulejos=()=>{const rec=guarda.le('recordes',{});$('mundos').replaceChildren(...MUNDOS.map((m,i)=>{const l=el('li'),b=el('button'),[c,e]=CORES[(i+(i>>2))%4],r=rec[m.id];b.type='button';b.style.cssText=`--c:${c}${e?';--t:#1d2a30':''}`;
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');p.setAttribute('d',ICONES[m.i]);s.append(p);b.append(s,el('b',0,m.t),el('span',0,m.d));if(r?.a)b.append(el('small',0,(r.ok?'✓ ':'')+r.a+' de aura'));b.onclick=()=>comeca(m);l.append(b);return l}));
 const px=MUNDOS.filter(m=>!m.extra).find(m=>!rec[m.id]?.ok)||MUNDOS[0],n=MUNDOS.filter(m=>!m.extra&&rec[m.id]?.ok).length;$('camp').onclick=()=>comeca(px);$('campt').textContent=n?`${n} de 25 mundos concluídos. Próximo: ${px.t}.`:'A campanha começa em Cartografia. Acerte 60% para concluir cada mundo.'};
azulejos();$('tudo').onclick=()=>comeca(TUDO);$('total').textContent=MUNDOS.reduce((s,m)=>s+m.q.length,0);
for(const n of['vel','qtd']){const v=guarda.le(n,'');const r=v&&document.querySelector(`input[name=${n}][value="${v}"]`);if(r)r.checked=true;document.querySelectorAll(`input[name=${n}]`).forEach(i=>i.onchange=()=>guarda.poe(n,i.value))}
const ranking=()=>{const r=guarda.le('ranking',[]);$('rkl').replaceChildren(...r.map(a=>{const l=el('li');l.append(el('b',0,a.n),el('span',0,a.t),el('strong',0,a.a));return l}));$('rkv').hidden=r.length>0;$('rkz').hidden=!r.length};ranking();$('rkz').onclick=()=>{if(confirm('Apagar o ranking deste aparelho?')){guarda.poe('ranking',[]);ranking()}};
/* ---------- criar o seu jogo ---------- */
const MAX=100,corpo=$('linhas');let editando=null;
const linha=(v=[])=>{const n=corpo.children.length+1,tr=el('tr');tr.append(el('th',0,n));Planilha.COL.forEach((c,i)=>{const td=el('td'),t=el('textarea');t.rows=1;t.value=v[i]||'';t.maxLength=[220,90,90,90,90,300][i];t.setAttribute('aria-label',`${c}, linha ${n}`);td.append(t);tr.append(td)});const td=el('td'),b=el('button','x','×');b.type='button';b.setAttribute('aria-label','Apagar linha '+n);b.onclick=()=>{tr.remove();if(!corpo.children.length)linha();numera()};td.append(b);tr.append(td);corpo.append(tr);return tr};
const numera=()=>[...corpo.children].forEach((tr,i)=>{tr.firstChild.textContent=i+1;tr.classList.remove('ruim');tr.querySelectorAll('textarea').forEach((t,j)=>t.setAttribute('aria-label',`${Planilha.COL[j]}, linha ${i+1}`));tr.querySelector('.x').setAttribute('aria-label','Apagar linha '+(i+1))});
const linhas=()=>[...corpo.children].map(tr=>[...tr.querySelectorAll('textarea')].map(t=>t.value.trim().replace(/\s+/g,' '))),cheias=()=>linhas().filter(l=>l.some(v=>v));
const poeLinhas=L=>{corpo.replaceChildren();L.slice(0,MAX).forEach(l=>linha(l));while(corpo.children.length<5)linha();numera()};
const diz=(t,k='')=>{$('msg').textContent=t;$('msg').className=k};
const junta=(L,de)=>{L=L.filter(l=>l.some(v=>v));if(!L.length)return diz('Não achei perguntas '+de+'. Confira se há uma pergunta por linha.','mau');const J=[...cheias(),...L];poeLinhas(J);diz(J.length>MAX?`O jogo aceita até ${MAX} perguntas. Usei as primeiras ${MAX}.`:`${L.length} ${L.length==1?'pergunta entrou':'perguntas entraram'} na planilha. Confira e toque em Gerar o jogo.`,J.length>MAX?'mau':'ok');$('plan').scrollIntoView({block:'nearest'})};
/* colar várias células de uma vez, vindas do Excel ou do Google Planilhas */
corpo.addEventListener('paste',e=>{const s=e.clipboardData.getData('text');if(!s.includes('\t')&&!/\n./.test(s.trim()))return;e.preventDefault();const tr=e.target.closest('tr'),r0=[...corpo.children].indexOf(tr),c0=[...tr.querySelectorAll('textarea')].indexOf(e.target),L=(s.includes('\t')&&c0==0)||!s.includes('\t')&&c0==0?Planilha.lista(s):s.trimEnd().split(/\r?\n/).map(l=>l.split('\t'));L.slice(0,MAX-r0).forEach((l,i)=>{const t=(corpo.children[r0+i]||linha()).querySelectorAll('textarea');l.forEach((v,j)=>{if(t[c0+j]&&v)t[c0+j].value=v.trim()})});numera();diz(`${L.length} ${L.length==1?'linha colada':'linhas coladas'}.`,'ok')});
corpo.addEventListener('input',e=>{const tr=e.target.closest('tr');tr.classList.remove('ruim');if(tr==corpo.lastChild&&corpo.children.length<MAX){linha()}});
$('usar').onclick=()=>{junta(Planilha.lista($('colar').value),'nesse texto');};
$('arq').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const L=await Planilha.ler(f);if(!$('titulo').value)$('titulo').value=f.name.replace(/\.\w+$/,'').replace(/[-_]+/g,' ').slice(0,60);junta(L,'no arquivo')}catch(x){diz(x.message=='formato'?'Esse formato não abre aqui. Na sua planilha, use Salvar como e escolha .xlsx ou .csv.':x.message=='grande'?'O arquivo passa de 5 MB. Deixe só as perguntas nele.':'Não consegui ler o arquivo. Salve como .xlsx ou .csv e tente de novo.','mau')}};
$('exemplo').onchange=e=>{const m=MUNDOS.find(m=>m.id==e.target.value);e.target.value='';if(m)junta(m.q.map(q=>[q.p.replace(', em destaque no mapa?','?'),q.c,q.e[0],q.e[1],'',q.x]),'')};MUNDOS.forEach(m=>{const o=el('option',0,m.t);o.value=m.id;$('exemplo').append(o)});
/* transforma as linhas em jogo; se faltar errada, usa as respostas certas das outras linhas */
const lp=s=>s.trim().toLowerCase();
const monta=L=>{const q=[],mau=[],todas=[...new Map(L.filter(l=>l[1]).map(l=>[lp(l[1]),l[1]])).values()];L.forEach((l,i)=>{if(!l[0])return mau.push([i,'falta a pergunta']);if(!l[1])return mau.push([i,'falta a resposta certa']);const vis=new Set([lp(l[1])]),e=l.slice(2,5).filter(v=>v&&!vis.has(lp(v))&&vis.add(lp(v)));if(e.length<2)for(const r of sorteia(todas)){if(e.length>=2)break;if(!vis.has(lp(r))){vis.add(lp(r));e.push(r)}}if(!e.length)return mau.push([i,'falta uma resposta errada']);q.push({p:l[0],c:l[1],e,x:l[5]||''})});return{q,mau}};
const gera=()=>{const vazias=linhas(),L=vazias.filter(l=>l.some(v=>v)),idx=vazias.map((l,i)=>l.some(v=>v)?i:-1).filter(i=>i>=0);numera();if(!L.length)return diz('Escreva pelo menos uma pergunta com a resposta certa.','mau'),null;const{q,mau}=monta(L);if(mau.length){mau.forEach(m=>corpo.children[idx[m[0]]].classList.add('ruim'));corpo.children[idx[mau[0][0]]].scrollIntoView({block:'center'});diz(mau.slice(0,4).map(m=>`Linha ${idx[m[0]]+1}: ${m[1]}.`).join(' ')+(mau.length>4?` E mais ${mau.length-4}.`:''),'mau');return null}
 return{t:$('titulo').value.trim()||'Meu jogo',v:$('fundo').value,L}};
const meus=()=>guarda.le('meus',[]);const salva=j=>{const M=meus();const i=editando!=null?M.findIndex(m=>m.k==editando):-1;j.k=i>=0?editando:Date.now();if(i>=0)M[i]=j;else M.unshift(j);editando=j.k;guarda.poe('meus',M.slice(0,40));mostraMeus()};
const joga=j=>comeca({t:j.t,v:j.v,uf:j.v=='brasil',a:[],q:monta(j.L).q},true);
$('gerar').onclick=()=>{const j=gera();if(j){salva(j);diz('Jogo salvo neste aparelho, em Meus jogos.','ok');joga(j)}};
$('limpa').onclick=()=>{if(cheias().length&&!confirm('Apagar tudo o que está na planilha?'))return;editando=null;$('titulo').value='';$('colar').value='';poeLinhas([]);diz('')};
$('baixar').onclick=()=>{const a=el('a');a.href=URL.createObjectURL(new Blob([Planilha.emCsv(cheias())],{type:'text/csv'}));a.download=($('titulo').value.trim()||'perguntas-snake').replace(/[\\/:*?"<>|]/g,'')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)};
/* o jogo inteiro vai dentro do link, comprimido: não precisa de servidor */
const b64=u=>{let s='';for(const b of u)s+=String.fromCharCode(b);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},de64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const passa=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer());
const link=async j=>location.href.split('#')[0]+'#j='+b64(await passa(new TextEncoder().encode(JSON.stringify([j.t,j.v,j.L])),CompressionStream));
const manda=async j=>{let u;try{u=await link(j)}catch{return diz('Este navegador não gera o link. Baixe a planilha e envie o arquivo.','mau')}const longo=u.length>7500?' O link ficou comprido e alguns aplicativos podem cortar. Se não abrir, envie a planilha.':'';if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:j.t,text:'Jogue: '+j.t,url:u});return diz('Pronto.'+longo,'ok')}catch(e){if(e.name=='AbortError')return}}try{await navigator.clipboard.writeText(u);diz('Link copiado. Cole no grupo da turma.'+longo,'ok')}catch{prompt('Copie o link:',u)}};
$('link').onclick=()=>{const j=gera();if(j){salva(j);manda(j)}};
const mostraMeus=()=>{const M=meus();$('meus').hidden=!M.length;$('meusl').replaceChildren(...M.map(j=>{const l=el('li'),d=el('div'),B=(t,f)=>{const b=el('button','bt cl',t);b.type='button';b.setAttribute('aria-label',t+': '+j.t);b.onclick=f;return b};d.append(el('b',0,j.t),el('span',0,`${j.L.length} ${j.L.length==1?'pergunta':'perguntas'}`));l.append(d,B('Jogar',()=>joga(j)),B('Editar',()=>{editando=j.k;$('titulo').value=j.t;$('fundo').value=j.v;poeLinhas(j.L);diz('Editando: '+j.t,'ok');$('plan').scrollIntoView()}),B('Enviar link',()=>manda(j)),B('Apagar',()=>{if(confirm('Apagar o jogo '+j.t+'?')){guarda.poe('meus',meus().filter(m=>m.k!=j.k));if(editando==j.k)editando=null;mostraMeus()}}));return l}))};
poeLinhas([]);mostraMeus();
const recebe=async()=>{if(!location.hash.startsWith('#j='))return $('conv').hidden=true;try{const[t,v,L]=JSON.parse(new TextDecoder().decode(await passa(de64(location.hash.slice(3)),DecompressionStream))),j={t:String(t).slice(0,60),v:v=='brasil'?v:'mundo',L:L.slice(0,MAX).map(l=>Array.from({length:6},(_,i)=>String(l[i]??'').slice(0,300)))};const n=monta(j.L).q.length;if(!n)throw 0;$('convt').textContent=j.t;$('convp').textContent=`${n} ${n==1?'pergunta':'perguntas'}. Leve a cobra até a resposta certa.`;$('convb').onclick=()=>joga(j);$('convb').hidden=false}catch{$('convt').textContent='Este link está incompleto';$('convp').textContent='Peça para quem enviou copiar o link de novo ou mandar a planilha.';$('convb').hidden=true}$('conv').hidden=false};recebe();addEventListener('hashchange',recebe);
/* ---------- abertura: a cobra passeia sozinha ---------- */
const dm=new Mesa($('demo'),$('demol')),dob=[];const dini=()=>{dm.vista=V.mundo;dm.liga(dm.caiuG?dm.rico:nivelG());dm.caiuG=1;dm.grade(520);dm.nova();dm.cresce=12;dob.length=0;for(let i=0;i<3;i++){const v=dm.vaga(2,dob);if(v)dob.push({...v,k:'pino',i})}dm.mede();if(!calmo)for(let i=0;i<9;i++)dguia();dm.desenha(dob,0)};
const dguia=()=>{const h=dm.b[0],a=dob[0],m=(n,t)=>n>t/2?n-t:n<-t/2?n+t:n;let best=null;for(const d of Object.values(DIR)){if(d.x==-dm.dir.x&&d.y==-dm.dir.y)continue;const p=dm.em(h.x+d.x,h.y+d.y);if(dm.b.some(q=>q.x==p.x&&q.y==p.y))continue;const s=Math.abs(m(a.x-p.x,dm.C))+Math.abs(m(a.y-p.y,dm.L))+(d==dm.dir?0:.5);if(!best||s<best.s)best={s,d}}if(!best){dm.nova();return}dm.passo(best.d);const q=dm.b[0];if(q.x>=a.x&&q.x<a.x+2&&q.y>=a.y&&q.y<a.y+2){dob.shift();const v=dm.vaga(2,dob);if(v)dob.push({...v,k:'pino',i:a.i})}};
let dv=true,du=0,da=0;new IntersectionObserver(e=>dv=e[0].isIntersecting).observe($('demo'));const dq=t=>{const dt=Math.min(.1,(t-du)/1e3);if(dv&&!P)dm.vigia(t-du);du=t;if(dv&&!P){da+=dt*7;while(da>=1){da--;dguia()}dm.f=da;dm.desenha(dob,dt)}requestAnimationFrame(dq)};
let dl=0;new ResizeObserver(()=>{const w=$('demo').clientWidth;if(w&&w!=dl){dl=w;dini()}}).observe($('demo'));document.fonts?.ready.then(()=>dm.fundo&&dm.desenha(dob,0));if(!calmo)requestAnimationFrame(dq);
}
