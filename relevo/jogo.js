{
const $=i=>document.getElementById(i),B=document.body;
const guarda={le(k,p){try{return JSON.parse(localStorage.getItem('relevo-'+k))??p}catch{return p}},poe(k,v){try{localStorage.setItem('relevo-'+k,JSON.stringify(v))}catch{}}};
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,mix=(a,b,t)=>a+(b-a)*t,lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const sorte=a=>a[Math.random()*a.length|0],mist=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

/* ---------- fase escolhida ---------- */
let FN=0,INFO,UNIDADES,MINERAIS,POSTAIS,DESVIOS,PARADAS,FASE,CENA,CHAO,TRECHOS,REAL,PROPS=[];
const cha=k=>FN?k+(FN+1):k;

/* ---------- gráficos: 2 = luz completa, 1 = luz em resolução menor, 0 = só o desenho ---------- */
const QG=new URLSearchParams(location.search).get('graf');let graf=(QG||guarda.le('graf','luz'))==='leve'?0:2;
const bonito=()=>graf>0;

/* ---------- som ---------- */
let ac,som=guarda.le('som',true),mus=null,passo=0,prox=0;
const nota=(f,t,d=.12,tipo='square',v=.05,f2)=>{if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)};
const toca=(...n)=>{if(!som)return;try{ac??=new AudioContext;ac.resume();n.forEach(([f,t,d,f2,ty,v])=>nota(f,ac.currentTime+t,d||.12,ty||'square',v||.05,f2))}catch{}};
const S={pulo:()=>toca([300,0,.16,620]),duplo:()=>toca([430,0,.18,900]),min:()=>toca([988,0,.07],[1319,.06,.14]),dano:()=>toca([260,0,.3,70,'sawtooth',.07]),pisa:()=>toca([200,0,.12,90],[520,.05,.1]),quebra:()=>toca([120,0,.2,40,'sawtooth',.09],[80,.05,.25,30,'square',.08]),vento:()=>toca([300,0,.4,1100,'triangle',.09]),certo:()=>toca([523,0],[659,.1],[784,.2],[1047,.3,.25]),erro:()=>toca([311,0,.18],[233,.17,.3]),cartao:()=>toca([784,0],[988,.08],[1175,.16],[1568,.24,.35]),fim:()=>toca([523,0,.15],[523,.15,.15],[784,.3,.2],[659,.5,.15],[1047,.68,.6])};
/* trilha própria em ritmo de baião */
const LEAD=[0,0,7,0,9,0,10,9,7,0,4,0,5,4,2,0,0,0,7,0,9,0,12,0,10,9,7,0,4,0,0,0],BAIXO=[1,0,0,1,0,0,1,0],AC=[0,0,5,0,7,5,0,0];
const banda=()=>{if(!som||!ac||!J||J.pausa)return;while(prox<ac.currentTime+.25){if(prox<ac.currentTime)prox=ac.currentTime+.03;const c=AC[(passo>>4)%8],tom=INFO?.tom||0,r=110*2**((c+tom)/12),k=J.lama?.on?1.5:1;if(BAIXO[passo%8])nota(r,prox,.2,'triangle',.1);const n=LEAD[passo%32];if(n&&(passo>>5)%4!==3)nota(440*2**((n+c%5+tom)/12),prox,.13,'square',.016);if(passo%4===2)nota(6000,prox,.03,'square',.008);prox+=.135/k;passo++}};
setInterval(banda,90);

/* ---------- arte ---------- */
const ESC=2,SP={},faz=(w,h,s)=>new Promise(ok=>{const i=new Image;i.onload=()=>{const c=document.createElement('canvas');c.width=w*ESC;c.height=h*ESC;c.getContext('2d').drawImage(i,0,0,c.width,c.height);c.w=w;c.h=h;if(bonito())LUZ.volume(c);ok(c)};i.onerror=()=>ok(null);i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*ESC}" height="${h*ESC}" viewBox="0 0 ${w} ${h}">${s}</svg>`)});
const IM={};const imagem=(n,u)=>new Promise(ok=>{const i=new Image;i.onload=i.onerror=()=>{IM[n]=i;ok()};i.src=u});
const BASE=['fogo','fumo','pedra','rocha','tronco','folha','bandeira','bandeirav','postal','nuvem'];
/* só desenha o que a fase usa */
/* uma rocha por vez, para a tela não travar */
const rochas=async l=>{for(const z of l){if(!bonito())return;if(z.rica)continue;z.rica=LUZ.rocha(z.tex,z.tipo);await new Promise(ok=>setTimeout(ok))}};
const prepara=()=>{const n=new Set([...BASE,FASE.barco,...CENA.flatMap(z=>[...z.props,...z.min]),...FASE.bichos.map(b=>b[0]),...FASE.plats.map(p=>p.t).filter(t=>ARTE[t])]);
 return Promise.all([figuras,rochas(CENA),...[...n].filter(k=>k&&!SP[k]).map(async k=>{const[w,h,s]=ARTE[k];SP[k]=await faz(w,h,s)}),(async()=>{const[w,h,s]=ARTE.chegada,t=INFO.placa;SP.chegada=await faz(w,h,s.replace('>#<','>'+t+'<').replace('"44"',`"${t.length>8?32:t.length>6?38:44}"`))})()])};
const figuras=Promise.all([...['lobinho0','lobinho1','rocha0','rocha1'].map(n=>imagem(n,`../img/${n}.webp`))]);
const semente=n=>{let a=n*2654435761>>>0;return()=>((a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),(a^a>>>14)>>>0)/4294967296)};
const textura=z=>{const c=document.createElement('canvas');c.width=c.height=360;const g=c.getContext('2d'),r=semente(z.x+7);g.fillStyle=z.solo;g.fillRect(0,0,360,360);g.fillStyle=g.strokeStyle=z.veio;g.lineCap='round';
 if(z.tipo==='solto')for(let i=0;i<46;i++){g.globalAlpha=.5;g.beginPath();g.ellipse(20+r()*320,20+r()*320,3+r()*9,2+r()*5,0,0,7);g.fill()}
 if(z.tipo==='camada')for(let y=0;y<360;y+=60){g.globalAlpha=.45;g.fillRect(0,y,360,20+(y/60%3)*8);g.globalAlpha=.3;for(let i=0;i<7;i++)g.fillRect(r()*300,y+40,30,4)}
 if(z.tipo==='basalto'){g.globalAlpha=.88;g.fillRect(0,70,360,130);g.globalAlpha=.5;g.strokeStyle='#8a8796';g.lineWidth=3;for(let x=0;x<360;x+=40){g.beginPath();g.moveTo(x+8,70);g.lineTo(x+(x/40%2?14:2),200);g.stroke()}g.fillStyle=z.veio;g.globalAlpha=.25;g.fillRect(0,250,360,14);g.fillRect(0,300,360,8)}
 if(z.tipo==='cristal'){g.lineWidth=9;for(let i=0;i<9;i++){g.globalAlpha=.45;g.beginPath();const y=i*40+10;g.moveTo(0,y);g.bezierCurveTo(90,y-34,150,y+38,210,y);g.bezierCurveTo(260,y-26,310,y+18,360,y);g.stroke()}g.fillStyle='#f3d9e0';g.globalAlpha=.5;for(let i=0;i<40;i++)g.fillRect(r()*350,r()*350,5,5)}
 return c};
const cor=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),corM=(a,b,t)=>{a=cor(a);b=cor(b);return`rgb(${a.map((v,i)=>mix(v,b[i],t)|0)})`};
const cenaEm=x=>{let i=CENA.length-1;while(i&&CENA[i].x>x)i--;return i};
const VE=.95;
const chaoB=x=>{const i=lim(x/30,0,CHAO.length-1.001),k=i|0;return mix(CHAO[k],CHAO[k+1],i-k)*VE};
const buraco=x=>FASE.aguas.find(p=>x>p.a&&x<p.b);
const chao=x=>buraco(x)?null:chaoB(x);
const kmEm=x=>{const t=TRECHOS.find(t=>x<=t[3])||TRECHOS.at(-1);return mix(t[0],t[1],lim((x-t[2])/(t[3]-t[2]),0,1))};
const fazProps=()=>{const r=semente(41+FN),l=[];let x=120,k=0;while(x<FASE.fim+(FASE.mar?90:900)){const z=CENA[cenaEm(x)],n=z.props[k++%z.props.length],a=ARTE[n][0]/2;if(!FASE.aguas.some(p=>x+a>p.a-10&&x-a<p.b+10)&&!FASE.paradas.some(p=>Math.abs(p-x)<90)&&Math.abs(x-FASE.fim)>190)l.push({x,n,e:.85+r()*.3});x+=z.vao*(.6+r()*.8)}return l};
const pxEm=k=>{const t=TRECHOS.find(t=>k<=t[1]&&t[1]>t[0])||TRECHOS.at(-1);return mix(t[2],t[3],lim((k-t[0])/(t[1]-t[0]),0,1))};
/* fileiras de minerais automáticas, quando a fase não traz a lista pronta */
const semeia=()=>{const F=FASE,l=[];for(const b of F.aguas)if(b.b-b.a<200)l.push([(b.a+b.b)/2,b.t==='agua'?120:150,3,1]);
 for(const p of F.plats)l.push(p.h!=null&&!buraco(p.x)?[p.x,p.h+46,p.w>150?4:3]:[p.x,p.h!=null?p.h+130:130,3,1]);for(const v of F.ventos)l.push([v,300,5,1]);for(const r of F.rochas)l.push([r.x,190,3,1]);
 for(let x=380;x<F.fim-150;x+=310)if(!F.aguas.some(b=>x>b.a-130&&x<b.b+130)&&!F.rochas.some(r=>Math.abs(r.x-x)<170)&&!F.paradas.some(p=>Math.abs(p-x)<130)&&!F.desvios.some(d=>x>d.a+300&&x<d.b+60))l.push([x,40,4]);return l};
const carrega=i=>{FN=i;({INFO,UNIDADES,MINERAIS,POSTAIS,DESVIOS,PARADAS,FASE,CENA}=FASES[i]);({CHAO,TRECHOS,REAL}=PERFIS[i]);
 if(!FASE.pronta){FASE.pronta=1;CENA.forEach(z=>z.tex=textura(z));FASE.aguas.forEach(p=>p.n=Math.min(chaoB(p.a),chaoB(p.b))-34);UNIDADES.forEach(u=>u.px??=pxEm(u.km));FASE.min??=semeia();for(const k of['sopros','fofo','pedras','ventos'])FASE[k]??=[]}PROPS=fazProps()};

/* ---------- mapa e início ---------- */
const PX=(lo,la)=>[(lo+74.2)*24.6,(5.6-la)*24.6];
const traço=l=>{let s='';for(let i=0;i<l.length;i+=2){const[a,b]=PX(l[i],l[i+1]);s+=(i?'L':'M')+a.toFixed(1)+' '+b.toFixed(1)}return s+'Z'};
const mapa=()=>{$('mapa').innerHTML=`<g class="uf">${Object.values(ESTADOS).map(e=>`<path d="${e.map(traço).join('')}"/>`).join('')}</g>`+[...FASES.keys()].sort((a,b)=>(a===FN)-(b===FN)).map(i=>{const r=FASES[i].INFO,d=r.rota.map((p,j)=>(j?'L':'M')+PX(...p).join(' ')).join(''),[x,y]=PX(...r.rota[0]),[u,v]=PX(...r.rota.at(-1)),[lx,ly]=PX(r.lx,r.ly);return`<g class="ft ${i===FN?'on':''}" data-f="${i}"><path class="rh" d="${d}"/><path class="rf" d="${d}"/><path class="ro" d="${d}"/><circle cx="${u}" cy="${v}" r="9"/><circle class="ini0" cx="${x}" cy="${y}" r="19"/><text class="nu" x="${x}" y="${y+7}">${i+1}</text><text class="no" x="${lx}" y="${ly}">${r.nome}</text></g>`}).join('');
 const[x,y]=PX(...INFO.rota[0]);$('mapa').insertAdjacentHTML('beforeend',`<image href="../img/${document.querySelector('input[name=quem]:checked').value}0.webp" x="${x-84}" y="${y-92}" width="66" height="88" pointer-events="none"/>`)};
$('fases').innerHTML=FASES.map((f,i)=>`<label><input type="radio" name="fase" value="${i}"><span><b>${i+1}</b> ${f.INFO.nome}</span></label>`).join('');
const escolhe=i=>{carrega(i);document.querySelector(`input[name=fase][value="${i}"]`).checked=true;$('le').textContent=INFO.le;$('jogar').textContent='Jogar a fase '+(i+1);$('aula').href='https://proflobao.com.br/aulas/relevo-'+INFO.aula+'/';$('aula').textContent='Ver a aula da fase '+(i+1);guarda.poe('fase',i);mapa();mostraRec();prepara()};
$('fases').onchange=e=>escolhe(+e.target.value);$('mapa').onclick=e=>{const f=e.target.closest('[data-f]');if(f)escolhe(+f.dataset.f)};
document.querySelectorAll('input[name=quem]').forEach(e=>e.addEventListener('change',mapa));
const mostraRec=()=>{const r=guarda.le(cha('recorde'),null),p=guarda.le(cha('postais'),[]);$('rec').textContent=r?`Seu recorde nesta fase: ${r} pontos. Cartões-postais: ${p.length} de ${POSTAIS.length}.`:'';$('rec').hidden=!r};
{const o=guarda.le('op',{});for(const n of['quem','nivel']){const e=o[n]&&document.querySelector(`input[name=${n}][value=${o[n]}]`);if(e)e.checked=true}}
{const q=+new URLSearchParams(location.search).get('fase');escolhe(q>=1&&q<=FASES.length?q-1:lim(guarda.le('fase',0)|0,0,FASES.length-1))}

/* ---------- estado ---------- */
let J=null;const tecl={e:0,d:0};let pulaT=-1,segura=false;const cv=$('tela'),g=cv.getContext('2d');let W=960,H=520,K=1;
const mede=()=>{const r=cv.parentNode.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,graf===2?1.75:graf?1:2);cv.width=r.width*d;cv.height=r.height*d;const s=Math.min(r.height/520,r.width/560);W=r.width/s;H=r.height/s;K=s*d;$('jogo').classList.toggle('pe',r.height>r.width)};
const robs=new ResizeObserver(mede);robs.observe(cv.parentNode);

const TIPO={lobinho:{v:345,p:790,p2:650,alt:92,larg:38},rocha:{v:300,p:850,p2:0,alt:86,larg:52}};
const novaFase=()=>{const q=document.querySelector('input[name=quem]:checked').value,n=document.querySelector('input[name=nivel]:checked').value;guarda.poe('op',{quem:q,nivel:n});
 J={q,n,c:TIPO[q],t:0,pontos:0,cor:3,quedas:0,min:{},postais:[],resp:[],uni:-1,volta:200,pausa:false,fim:false,part:[],cx:0,cy:0,trem:0,treme:0,dicas:{},
  p:{x:200,y:chaoB(200),vx:0,vy:0,ch:true,pul:0,coy:0,inv:0,ani:0,pod:0,esp:0,olha:1,esm:1},
  paradas:FASE.paradas.map((x,i)=>({x,i,ok:false})),
  desvios:FASE.desvios.map((d,i)=>{const x=DESVIOS[i][n];let m=0;for(let a=d.a;a<d.b;a+=30)m=Math.max(m,chaoB(a));return{...d,y:m+140,q:x,cima:Math.random()<.5,i,porta:d.a+430,v:false,r:null}})};
 J.its=[];FASE.min.forEach(([x,h,k,arco])=>{const z=CENA[cenaEm(x)];for(let i=0;i<k;i++){const u=x+(i-(k-1)/2)*44;J.its.push({x:u,y:(buraco(u)?buraco(u).n+34:chaoB(u))+h+(arco?Math.sin((i+.5)/k*Math.PI)*46:0),t:z.min[i%z.min.length]})}});
 POSTAIS.forEach(p=>{const l=FASE.postais[p.id];if(l)J.its.push({x:l.x,y:(buraco(l.x)?buraco(l.x).n:chaoB(l.x))+l.h,post:p})});
 povoa();mede();J.cx=0;J.cy=J.p.y+H*.62};
/* v = velocidade; voa = altura em que flutua; c = cor ao ser vencido */
const BICHO={fogo:{v:46,c:'#bfe9f7'},fumo:{v:60,voa:34,c:'#d9d5e0'},poeira:{v:74,voa:16,c:'#e3bd84'},oleo:{v:34,c:'#4b4458'},serra:{v:72,c:'#ffd23c'},geada:{v:40,c:'#e8f8ff'},mercurio:{v:48,voa:26,c:'#dfe6ea'}};
const povoa=()=>{J.bichos=FASE.bichos.map(([t,x])=>({t,x,x0:x,v:BICHO[t].v,s:-1}));
 J.rochas=(J.rochas||FASE.rochas.map(r=>({...r,w:86,h:122}))).filter(r=>!r.q);J.troncos=FASE.troncos.map(x=>({x,w:100,h:44}));J.pedras=[];J.fontes=FASE.pedras.map(x=>({x,t:0}));
 J.plats=[...FASE.plats.map(p=>{const b=buraco(p.x);return{...p,x0:p.x,w:p.w||(p.t==='folha'?100:174),y:p.t==='folha'?b.n+16:p.t==='barco'||p.t==='cai'&&b?.t==='agua'?b.n+30:chaoB(p.x)+p.h,af:0,dx:0,tc:0}}),
  ...J.desvios.flatMap(d=>[{x:d.a+185,w:120,y:mix(chaoB(d.a+150),d.y,.5),x0:d.a+185,dx:0,af:0},{x:(d.a+290+d.b)/2,w:d.b-d.a-290,y:d.y,x0:(d.a+290+d.b)/2,dx:0,af:0,ponte:1}])];
 J.lama={x:FASE.lama.a-600,on:false}};
const fala=(t,s,k)=>{$('fxt').textContent=t;$('fxs').textContent=s||'';const f=$('faixa');f.className=k||'';f.hidden=false;clearTimeout(fala.t);fala.t=setTimeout(()=>f.hidden=true,k==='dica'?5200:4200)};
const toque=()=>matchMedia('(pointer:coarse)').matches;
const dica=(k,t)=>{if(J.dicas[k])return;J.dicas[k]=1;fala(t,'','dica')};
const po=(x,y,c,n=10,v=220)=>{if(calmo)n=n/3|0;for(let i=0;i<n;i++){const a=Math.random()*6.3,s=Math.random()*v;J.part.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s+80,t:.4+Math.random()*.4,c,r:3+Math.random()*5})}};
const hud=()=>{$('cora').textContent='♥'.repeat(Math.max(0,J.cor))+'♡'.repeat(Math.max(0,5-J.cor));$('cora').setAttribute('aria-label',J.cor+' de 5 vidas');$('pts').textContent=J.pontos;$('alt').textContent=Math.max(0,Math.round(chaoB(J.p.x)/VE))+' m'};
const dano=(x,queda)=>{const p=J.p;if(p.inv>0&&!queda)return;J.cor--;p.inv=1.8;S.dano();J.treme=calmo?0:.25;if(!queda){p.vy=420;p.vx=(p.x<x?-1:1)*330;p.ch=false}if(J.cor<=0){J.quedas++;abre('fimv')}};
const pula=()=>{pulaT=.13;segura=true};
const poder=()=>{const p=J?.p;if(!p||J.pausa||p.esp>0)return;if(J.q==='lobinho'){p.pod=.3;p.esp=1.3;p.vy=Math.max(p.vy,60);toca([500,0,.25,1200,'triangle',.08])}else{p.pod=.28;p.esp=.55;toca([180,0,.12,320,'triangle',.08])}};
const usaPod=(x,w,y,h)=>{const p=J.p;if(p.pod<=0)return false;const a=J.q==='rocha'?(p.olha>0?[p.x-10,p.x+105]:[p.x-105,p.x+10]):[p.x-40,p.x+40];return x+w/2>a[0]&&x-w/2<a[1]&&y<p.y+J.c.alt+20&&y+h>p.y-12};

/* ---------- passo da física ---------- */
const forca=()=>Math.max(0,Math.sin(J.t*1.5))**.6;
const lzPe=(p,dt)=>bonito()&&!calmo&&p.ch&&p.noChao&&Math.abs(p.vx)>180&&Math.random()<dt*16;
const passoF=dt=>{const p=J.p,c=J.c;J.t+=dt;const dir=tecl.d-tecl.e;if(dir)p.olha=dir;
 p.inv=Math.max(0,p.inv-dt);p.pod=Math.max(0,p.pod-dt);p.esp=Math.max(0,p.esp-dt);pulaT-=dt;p.coy-=dt;J.treme=Math.max(0,J.treme-dt);
 const inc=(chaoB(p.x+14)-chaoB(p.x-14))/28,f=p.ch&&p.noChao?1-lim(inc*dir,-.7,.8)*.42:1,fo=p.ch&&p.noChao&&FASE.fofo.some(q=>p.x>q.a&&p.x<q.b),so=FASE.sopros.find(q=>p.x>q.a&&p.x<q.b),alvo=dir*c.v*f*(fo?.62:1)+(so?so.f*forca():0);if(so)dica('sopro',so.t);if(fo)dica('fofo','Areia fofa: você anda devagar e pula menos');
 p.vx+=(alvo-p.vx)*Math.min(1,dt*(p.ch?(dir?9:13):(dir?6:2.5)));if(p.pod>0&&J.q==='lobinho')p.vx=p.olha*680;
 if(pulaT>0){if(p.ch||p.coy>0){p.vy=c.p*(fo?.88:1);p.ch=false;p.coy=0;p.pul=1;pulaT=0;p.esm=1.2;S.pulo()}else if(c.p2&&p.pul<2){p.vy=c.p2;p.pul=2;pulaT=0;S.duplo();po(p.x,p.y,'#fff',7,120)}}
 if(!segura&&p.vy>260&&p.corta){p.vy=260}p.corta=p.vy>0&&p.vy<=c.p&&!p.voa;
 if(!p.ch)p.vy=Math.max(-980,p.vy-2150*dt);
 /* plataformas móveis */
 J.plats.forEach(q=>{q.dx=0;if(q.t==='barco'){const n=q.x0+Math.sin(J.t*.8+q.x0*.004)*q.m;q.dx=n-q.x;q.x=n}if(q.t==='balao')q.y=chaoB(q.x0)+q.h+Math.sin(J.t*.9)*q.m;if(q.t==='cai'){if(p.em===q&&!q.tc)q.tc=.01;if(q.tc){q.tc+=dt;if(q.tc>.65)q.af+=dt*430;if(q.tc>3.4)q.tc=q.af=0}}if(q.t==='folha'){q.af=lim(q.af+(p.em===q?26:-34)*dt,0,54)}});
 if(p.em)p.x+=p.em.dx;
 let nx=lim(p.x+p.vx*dt,40,FASE.fim+260);const g0=chao(nx);if(g0!=null&&g0-p.y>58){nx=p.x;p.vx=0}
 /* blocos sólidos */
 for(const s of[...J.rochas,...J.troncos]){if(s.q)continue;const b=chaoB(s.x)-4,top=b+s.h,d=(s.w+c.larg)/2;if(Math.abs(nx-s.x)<d&&p.y<top-12&&p.y+c.alt>b){if(Math.abs(p.x-s.x)>=d-14){nx=s.x+Math.sign(p.x-s.x)*d;p.vx=0}}}
 p.x=nx;const y0=p.y;let y=p.y+p.vy*dt,ch=false;p.em=null;p.noChao=false;const gy=chao(p.x);
 if(gy!=null&&(y<=gy||(p.ch&&p.vy<=0&&y-gy<30))){y=gy;ch=true;p.noChao=true}
 if(p.vy<=0){for(const q of J.plats){const t=q.y-q.af;if(Math.abs(p.x-q.x)<q.w/2+c.larg*.3&&y0>=t-12&&y<=t+(p.ch?4:0)&&t>=(gy??-1e9)){y=t;ch=true;p.em=q;p.noChao=false}}
  for(const s of[...J.rochas,...J.troncos]){const t=chaoB(s.x)-4+s.h;if(!s.q&&Math.abs(p.x-s.x)<(s.w+c.larg)/2-4&&y0>=t-14&&y<=t+2){y=t;ch=true;p.noChao=false}}}
 if(ch){if(!p.ch){p.esm=.82;if(p.vy<-500)po(p.x,y,'#fff8',5,90)}p.vy=0;p.pul=0;p.voa=false}else if(p.ch){p.coy=.1;p.pul=Math.max(p.pul,1);}
 p.ch=ch;p.y=y;p.esm+=(1-p.esm)*dt*11;p.ani+=Math.abs(p.vx)*dt*.034;if(p.coy>0)p.pul=1;
 const b=buraco(p.x);if(b&&p.y<b.n-(b.t==='agua'?30:190)){po(p.x,b.n,b.t==='agua'?'#8fdcf5':'#c08a52',16,260);const v=b.a-170;dano(0,true);p.x=v;p.y=chaoB(v);p.vx=p.vy=0;p.ch=true;p.em=null;if(J.lama.on)J.lama.x=Math.min(J.lama.x,v-520)}
 /* ventos */
 for(const v of FASE.ventos)if(Math.abs(p.x-v)<40&&p.y<chaoB(v)+60&&p.vy<=0){p.vy=1060;p.ch=false;p.pul=1;p.voa=true;S.vento();dica('vento',FASE.dvento||'O redemoinho joga você para o alto')}
 /* bichos */
 for(const e of J.bichos){if(e.q||Math.abs(e.x-p.x)>1300)continue;e.x+=e.s*e.v*dt;if(Math.abs(e.x-e.x0)>95)e.s=-Math.sign(e.x-e.x0);const by=chaoB(e.x)+(BICHO[e.t].voa?BICHO[e.t].voa+Math.sin(J.t*3+e.x0)*18:0);e.y=by;
  if(usaPod(e.x,46,by,56)){mata(e);continue}
  if(Math.abs(p.x-e.x)<(c.larg+38)/2&&p.y<by+52&&p.y+c.alt>by){if(p.vy<0&&p.y>by+18){mata(e);p.vy=segura?720:520;p.ch=false;p.pul=1}else dano(e.x)}}
 /* pedras rolando */
 for(const f of J.fontes){f.t-=dt;if(f.t<=0&&p.x<f.x-160&&p.x>f.x-900){f.t=2.7;J.pedras.push({x:f.x,s:-1,v:170,a:0})}}
 if(J.lama.on&&'lama pedra'.includes(FASE.lama.tipo)&&Math.random()<dt*.34)J.pedras.push({x:p.x+W*.8,s:-1,v:70,a:0,y:chaoB(p.x+W*.8)+260,vy:0});
 for(const r of J.pedras){r.x+=r.s*r.v*dt;r.a-=r.v*dt/32;const gy=chaoB(r.x);if(r.y!=null&&r.y>gy){r.vy=(r.vy||0)-1400*dt;r.y=Math.max(gy,r.y+r.vy*dt)}else r.y=gy;if(buraco(r.x)||r.x<p.x-900)r.q=1;
  if(usaPod(r.x,60,r.y,60)){r.q=1;po(r.x,r.y+30,'#8d8478',14);S.quebra();J.pontos+=20}
  else if(Math.abs(p.x-r.x)<(c.larg+48)/2&&p.y<r.y+52&&p.y+c.alt>r.y){dano(r.x);r.q=1;po(r.x,r.y+30,'#8d8478',10)}}
 J.pedras=J.pedras.filter(r=>!r.q);
 for(const s of J.rochas){if(s.q)continue;if(J.q==='rocha'&&p.pod>0&&usaPod(s.x,s.w,chaoB(s.x),s.h)){s.q=1;po(s.x,chaoB(s.x)+60,'#9a8f82',26,340);S.quebra();J.treme=calmo?0:.2;J.pontos+=50;if(s.postal){J.its.push({x:s.x,y:chaoB(s.x)+60,post:POSTAIS.find(k=>k.id===s.postal)})}else for(let i=0;i<5;i++)J.its.push({x:s.x+(i-2)*34,y:chaoB(s.x)+50+(i%2)*30,t:CENA[cenaEm(s.x)].min[0]})}
  else if(Math.abs(p.x-s.x)<170)dica('rocha',J.q==='rocha'?(toque()?'Toque em Quebrar para abrir a rocha':'Aperte X para quebrar a rocha'):'O Lobinho pula a rocha. O Velho Rocha consegue quebrar')}
 /* itens */
 for(const i of J.its)if(!i.q&&Math.abs(i.x-p.x)<c.larg/2+20&&i.y>p.y-16&&i.y<p.y+c.alt+18){i.q=1;if(i.post){J.postais.push(i.post.id);J.pontos+=200;S.cartao();fala('Cartão-postal: '+i.post.nome,i.post.txt,'bom');po(i.x,i.y,'#ffd23c',18)}else{J.min[i.t]=(J.min[i.t]||0)+1;J.pontos+=10;S.min();po(i.x,i.y,'#fff',3,90)}}
 J.its=J.its.filter(i=>!i.q);
 /* deslizamento */
 const l=J.lama;if(!l.on&&p.x>FASE.lama.a&&p.x<FASE.lama.b-300){l.on=true;l.x=p.x-640;fala(FASE.lama.t,FASE.lama.s,'mau');toca([90,0,1,40,'sawtooth',.1])}
 if(l.on){l.x+=dt*(230+Math.max(0,p.x-l.x-560)*.8);if(l.x>FASE.lama.b)l.x=FASE.lama.b;if(p.x-l.x<20){dano(l.x);p.vx=420;l.x-=430}if(p.x>FASE.lama.b+250)l.on=false}
 /* desvios */
 for(const d of J.desvios){if(!d.v&&p.x>d.a-170&&p.x<d.porta){d.v=true;$('dq').textContent=d.q[0];$('dc').textContent=d.cima?d.q[1]:d.q[2];$('db').textContent=d.cima?d.q[2]:d.q[1];$('desvio').hidden=false;$('faixa').hidden=true}
  if(d.v&&d.r==null&&p.x<d.a-260){d.v=false;$('desvio').hidden=true}
  if(d.v&&d.r!=null&&p.x>d.b)$('desvio').hidden=true,d.v=false;
  if(d.r==null&&p.x>=d.porta){const alto=p.y>d.y-40,ok=alto===d.cima;d.r=ok;$('desvio').hidden=true;J.resp.push({q:d.q[0],certa:d.q[1],e:d.q[d.q.length-1],ok});const base=x=>alto?d.y:chaoB(x);
   if(ok){J.pontos+=100;S.certo();fala('Caminho certo: '+d.q[1],d.q[3],'bom');for(let i=0;i<8;i++){const x=d.porta+90+i*38;J.its.push({x,y:base(x)+46,t:CENA[cenaEm(x)].min[0]})}}
   else{S.erro();fala('Resposta certa: '+d.q[1],d.q[3],'mau');[190,290].forEach(k=>J.bichos.push({t:'fumo',x:d.porta+k,x0:d.porta+k,v:40,s:-1,alto:alto?d.y:null}))}}}
 for(const s of J.paradas)if(!s.ok&&p.x>s.x-10){s.ok=true;J.volta=s.x;pergunta(s)}
 if(lzPe(p,dt)){const q=CENA[cenaEm(p.x)];J.part.push({x:p.x-p.olha*12,y:p.y+4,vx:-p.vx*.12,vy:70+Math.random()*50,t:.3+Math.random()*.25,c:q.veio,r:2+Math.random()*3})}
 const z=UNIDADES.findLastIndex(u=>p.x>=u.px);if(z>J.uni){J.uni=z;const u=UNIDADES[z];if($('desvio').hidden)fala(u.nome,u.txt);if(z)J.pontos+=50}
 if(p.x>300&&p.x<500)dica('pulo',toque()?'Segure Pular para saltar mais alto':'Espaço pula. Segure para saltar mais alto');
 for(const[x,t]of FASE.dicas)if(p.x>x&&p.x<x+120)dica(x,t);
 if(p.x>FASE.fim&&!J.fim){J.fim=true;S.fim();setTimeout(acabou,900)}
 J.part.forEach(q=>{q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy-=600*dt});J.part=J.part.filter(q=>q.t>0);
 J.bichos.forEach(e=>{if(e.alto)e.y=e.alto+20})};
const mata=e=>{e.q=1;S.pisa();J.pontos+=30;po(e.x,e.y+26,BICHO[e.t].c,12)};

/* ---------- desenho ---------- */
const sp=(n,x,y,e=1,a=0,ox=.5,oy=1)=>{const s=SP[n];if(!s)return;const w=s.w*e,h=s.h*e;if(a){g.save();g.translate(x,y);g.rotate(a);g.drawImage(s,-w*ox,-h*oy,w,h);g.restore()}else g.drawImage(s,x-w*ox,y-h*oy,w,h)};
const perna=(x,y,a,l,c,pe)=>{const jx=x+Math.sin(a)*l*.55,jy=y+Math.cos(a)*l*.55,k=a>0?a*.2:a*1.5,fx=jx+Math.sin(k)*l*.5,fy=jy+Math.cos(k)*l*.5;for(const[w,s]of[[c.w+5,L],[c.w,c.c]]){g.strokeStyle=s;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(jx,jy);g.lineTo(fx,fy);g.stroke()}g.fillStyle=pe.c;g.strokeStyle=L;g.lineWidth=2.5;g.beginPath();g.roundRect(fx-pe.w*.4,fy-pe.h*.45,pe.w,pe.h,[pe.h*.6,pe.h*.7,2,2]);g.fill();g.stroke();if(pe.s){g.fillStyle='#fff';g.fillRect(fx-pe.w*.4+1,fy+pe.h*.55-4,pe.w-2,3)}};
const heroi=(x,y)=>{const p=J.p,lob=J.q==='lobinho';if(p.inv>0&&(p.inv*12|0)%2)return;const co=Math.abs(p.vx)>25,s=co&&p.ch?Math.sin(p.ani*2.6):0,ab=!p.ch?.75:s*.85,bal=co&&p.ch?Math.abs(Math.cos(p.ani*2.6))*4:Math.sin(J.t*3)*.8;
 if(p.pod>0&&lob){g.globalAlpha=.55;g.fillStyle='#fff';for(let i=0;i<4;i++)g.fillRect(x-p.olha*(60+i*26)-15,y-24-i*17,40,5);g.globalAlpha=1}
 g.save();g.translate(x,y);g.scale(2-p.esm,p.esm);g.lineCap=g.lineJoin='round';const dir=p.olha;
 if(lob){perna(-10,-25,-ab*dir,21,{w:13,c:'#24507f'},{w:23,h:11,c:'#26232e',s:1});perna(9,-25,ab*dir,21,{w:13,c:'#31659c'},{w:23,h:11,c:'#26232e',s:1});g.translate(0,-20-bal);g.rotate(lim(p.vx/345,-2,2)*.1);const i=IM[!p.ch||p.pod>0?'lobinho1':'lobinho0'];g.drawImage(i,0,0,346,378,-41,-93,86,94)}
 else{perna(-19,-20,-ab*dir,17,{w:17,c:'#6f665c'},{w:31,h:13,c:'#8d8478'});perna(17,-20,ab*dir,17,{w:17,c:'#7d7468'},{w:31,h:13,c:'#8d8478'});g.translate(0,-13-bal);g.rotate(lim(p.vx/300,-1,1)*.07+(p.pod>0?Math.sin(p.pod/.28*3.14)*.5*dir:0));const i=IM[!p.ch||p.pod>0?'rocha1':'rocha0'],e=.29;g.drawImage(i,0,0,420,290,-215*e,-290*e,420*e,290*e);g.drawImage(i,0,290,46,46,-215*e,0,46*e,46*e)}
 g.restore();
 if(p.pod>0&&!lob){g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';g.globalAlpha=.85;g.beginPath();const k=1-p.pod/.28;if(dir>0)g.arc(x+20,y-44,74,-1.4+k*.6,-.6+k*1.8);else g.arc(x-20,y-44,74,3.74-k*1.8,4.54-k*.6);g.stroke();g.globalAlpha=1}};
const serraF=(x,s,o)=>(Math.sin(x*.0031+s)+Math.sin(x*.0073+s*2.1)*.5+Math.sin(x*.017+s*3)*.18)*o;
const CHEIA={lama:['#5f3b25','#8a5a36'],agua:['#7a5a3c','#a07c55'],fogo:['#8e1f12','#e8541c'],pedra:['#4d4852','#7d7389']};
const pinta=()=>{const p=J.p,ax=J.t;let tx=p.x-W*(W<700?.3:.38)+p.vx*.16;J.cx=lim(mix(J.cx,tx,.12),0,FASE.fim+300-W*.72);const pe=H>W*1.1,ty=Math.max(p.y,chaoB(p.x)-60)+H*(pe?.57:.6);J.cy=mix(J.cy,ty,.1);
 const cx=J.cx,cy=J.cy,X=x=>x-cx,Y=y=>cy-y;g.setTransform(K,0,0,K,0,0);if(J.treme>0)g.translate((Math.random()-.5)*9,(Math.random()-.5)*9);
 const mei=cx+W*.45,ci=cenaEm(mei),z=CENA[ci],z0=CENA[Math.max(0,ci-1)],m=lim((mei-z.x)/600,0,1),C=(k,i)=>i==null?corM(z0[k],z[k],m):corM(z0[k][i],z[k][i],m),onda=mix(z0.onda,z.onda,m);
 const solF=1-(FASE.nevoa?lim((p.x-FASE.nevoa.a+300)/500,0,1)*lim((FASE.nevoa.b+100-p.x)/400,0,1):0),lz=bonito()&&LUZ.vivo;let gr;
 /* com luz, o céu e o sol são feitos em luz.js e aqui ficam transparentes */
 if(lz)g.clearRect(-20,-20,W+40,H+40);
 else{gr=g.createLinearGradient(0,0,0,H*.75);gr.addColorStop(0,C('ceu',0));gr.addColorStop(1,C('ceu',1));g.fillStyle=gr;g.fillRect(-9,-9,W+18,H+18);
 g.globalAlpha=solF;g.fillStyle='#fff6d0';g.beginPath();g.arc(W*.8,H*.17,34,0,7);g.fill();g.globalAlpha=1}
 /* encosta iluminada e ar que clareia o que está longe */
 const relevo=(o,y,e,topo,ar)=>{if(!lz)return;const pd=g.createPattern(LUZ.encosta(),'repeat');pd.setTransform(new DOMMatrix().translate(-o,y).scale(e));g.fillStyle=pd;g.fill();const a=g.createLinearGradient(0,topo,0,topo+190);a.addColorStop(0,C('ceu',1).replace(')',',0)').replace('rgb','rgba'));a.addColorStop(1,C('ceu',1).replace(')',`,${ar})`).replace('rgb','rgba'));g.fillStyle=a;g.fill()};
 for(let i=0;i<7;i++){const w=W+400;sp('nuvem',((i*317-cx*.07+ax*5)%w+w)%w-200,H*(.13+(i*37%17)/60),.6+(i%3)*.28)}
 const vy=(p.y-J.cy+H*.6)*.08,hz=H*.56+vy;
 g.fillStyle=C('longe');g.beginPath();g.moveTo(-9,H);for(let x=-9;x<=W+20;x+=14)g.lineTo(x,hz-24-serraF(x+cx*.16,1,onda));g.lineTo(W+20,H);g.fill();relevo(cx*.16,hz,.62,hz-60,.75);
 const cid=(z.cidade?m:0)+(z0.cidade?1-m:0);if(cid>0){g.globalAlpha=cid;g.fillStyle='#7f8aa3';const o=cx*.24;for(let i=Math.floor(o/46);i<(o+W)/46+1;i++){const h=60+(i*7919%13+13)%13*13;g.fillRect(i*46-o,hz-h,40,H);if(i%4===0)g.fillRect(i*46-o+18,hz-h-34,4,34)}g.globalAlpha=1}
 g.fillStyle=C('meio');g.beginPath();g.moveTo(-9,H);for(let x=-9;x<=W+20;x+=12)g.lineTo(x,hz+42-serraF(x+cx*.38,4,onda*.55)-Math.abs(Math.sin((x+cx*.38)*.045))*9);g.lineTo(W+20,H);g.fill();relevo(cx*.38,hz,.5,hz+10,.4);
 const mar=FASE.mar?cx+W-FASE.fim-120:-99;
 for(const o of PROPS)if(o.x>cx-150&&o.x<cx+W+150)sp(o.n,X(o.x),Y(chaoB(o.x))+7,o.e);
 /* água atrás */
 for(const b of FASE.aguas){if(b.b<cx-50||b.a>cx+W+50)continue;g.fillStyle=b.t==='agua'?'#1f86b4':'#6b2f1f';const t=Math.min(chaoB(b.a),chaoB(b.b))-(b.t==='agua'?34:0);if(b.t==='agua')g.fillRect(X(b.a)-2,Y(b.n),b.b-b.a+4,H);else{g.fillStyle='#5a261a';g.beginPath();g.moveTo(X(b.a),Y(chaoB(b.a)));g.lineTo(X(b.b),Y(chaoB(b.b)));g.lineTo(X(b.b),Y(t-420));g.lineTo(X(b.a),Y(t-420));g.fill()}}
 /* chão com rochas de cada trecho */
 for(let i=0;i<CENA.length;i++){const a=CENA[i].x,b=CENA[i+1]?.x??FASE.fim+(FASE.mar?130:1500);if(b<cx-60||a>cx+W+60)continue;let ini=null;const x0=Math.max(a,cx-60),x1=Math.min(b,cx+W+60);
  const peda=(u,v)=>{const rica=lz&&CENA[i].rica,pd=g.createPattern(rica||CENA[i].tex,'repeat'),mt=new DOMMatrix().translate(-cx,cy);pd.setTransform(rica?mt.scale(360/LUZ.N):mt);g.beginPath();g.moveTo(X(u),Y(chaoB(u)));for(let x=Math.ceil(u/15)*15;x<v;x+=15)g.lineTo(X(x),Y(chaoB(x)));g.lineTo(X(v),Y(chaoB(v)));const top=new Path2D;g.lineTo(X(v),H+20);g.lineTo(X(u),H+20);g.closePath();g.fillStyle=pd;g.fill();if(lz){const f=Y(chaoB((u+v)/2)),s=g.createLinearGradient(0,f,0,f+330);s.addColorStop(0,'#1a123000');s.addColorStop(1,'#1a12308c');g.fillStyle=s;g.fill()}
   top.moveTo(X(u),Y(chaoB(u)));for(let x=Math.ceil(u/15)*15;x<v;x+=15)top.lineTo(X(x),Y(chaoB(x)));top.lineTo(X(v),Y(chaoB(v)));g.lineCap='butt';g.lineJoin='round';g.save();g.translate(0,9);g.strokeStyle=L;g.lineWidth=24;g.stroke(top);g.strokeStyle=CENA[i].grama;g.lineWidth=17;g.stroke(top);g.restore();g.strokeStyle=lz?'#fff6c899':'#ffffff66';g.lineWidth=4;g.save();g.translate(0,3);g.stroke(top);g.restore()};
  let u=x0;for(const w of FASE.aguas){if(w.b<=u||w.a>=x1)continue;if(w.a>u)peda(u,w.a);u=w.b}if(u<x1)peda(u,x1)}
 g.strokeStyle=L;g.lineWidth=4;g.beginPath();for(const w of FASE.aguas)for(const x of[w.a,w.b])if(x>cx-20&&x<cx+W+20){g.moveTo(X(x),Y(chaoB(x)));g.lineTo(X(x),H+20)}g.stroke();
 if(mar>-60){g.fillStyle='#1686b8';g.fillRect(X(FASE.fim+128),Y(chaoB(FASE.fim)-14)+Math.sin(ax*2)*4,W,H);g.fillStyle='#fff';g.fillRect(X(FASE.fim+122)+Math.sin(ax*1.4)*8,Y(chaoB(FASE.fim)-14)+Math.sin(ax*2)*4,W,6)}
 for(const f of FASE.fofo){if(f.b<cx-40||f.a>cx+W+40)continue;g.strokeStyle='#f3dfa9';g.lineWidth=15;g.lineCap='round';g.beginPath();for(let x=Math.max(f.a,cx-40);x<Math.min(f.b,cx+W+40);x+=12)g.lineTo(X(x),Y(chaoB(x))+7+Math.sin(x*.11)*3);g.stroke();g.strokeStyle='#cfae66';g.lineWidth=3;g.setLineDash([16,20]);g.stroke();g.setLineDash([])}
 /* desvios */
 for(const d of J.desvios){if(d.b<cx-80||d.a>cx+W+80)continue;const placa=(y,t,q)=>{g.fillStyle=d.r==null?'#f0b400':q?'#2ea043':'#9aa7ad';g.strokeStyle=L;g.lineWidth=4;g.beginPath();g.roundRect(X(d.porta)-29,y-29,58,58,10);g.fill();g.stroke();g.strokeStyle=d.r==null?L:'#fff';g.lineWidth=7;g.lineCap=g.lineJoin='round';g.beginPath();const s=t?-1:1;g.moveTo(X(d.porta)-13,y-5*s);g.lineTo(X(d.porta),y+9*s);g.lineTo(X(d.porta)+13,y-5*s);g.stroke()};placa(Y(d.y+88),1,d.cima);placa(Y(Math.min(d.y-52,chaoB(d.porta)+108)),0,!d.cima)}
 for(const q of J.plats){if(q.x+q.w<cx-60||q.x-q.w>cx+W+60)continue;const y=Y(q.y-q.af),x=X(q.x);if(q.t==='folha')sp('folha',x,y-3,1,0,.5,0);else if(q.t==='barco')sp(FASE.barco,x,y-4,1,0,.5,0);else if(q.t==='balao')sp('balao',x,y+44);else{const l=x-q.w/2+(q.tc&&q.tc<.65?Math.sin(ax*60)*3:0);if(q.pil||q.t==='cai'){const h=q.pil?H+40-y:54;g.fillStyle=z.solo;g.strokeStyle=L;g.lineWidth=4;g.beginPath();g.moveTo(l+6,y+8);g.lineTo(l+q.w-6,y+8);if(q.pil){g.lineTo(l+q.w-16,y+90);g.lineTo(l+q.w-2,y+h);g.lineTo(l+2,y+h);g.lineTo(l+15,y+110)}else{g.lineTo(l+q.w*.72,y+h-8);g.lineTo(l+q.w*.5,y+h);g.lineTo(l+q.w*.26,y+h-12)}g.closePath();g.fill();g.stroke();g.strokeStyle=z.veio;g.lineWidth=5;g.beginPath();for(let k=y+36;k<y+h-20;k+=44){g.moveTo(l+24,k);g.lineTo(l+q.w-28,k+5)}g.stroke()}if(q.ponte){g.strokeStyle=L;g.lineWidth=11;g.beginPath();for(let k=l+22;k<l+q.w;k+=130){g.moveTo(k,y+12);g.lineTo(k,Y(chaoB(q.x-q.w/2+k-l)))}g.stroke();g.strokeStyle='#9a6b42';g.lineWidth=5;g.stroke()}g.fillStyle=z.cidade?'#c9675a':'#9a6b42';g.strokeStyle=L;g.lineWidth=3;g.beginPath();g.roundRect(l,y,q.w,26,8);g.fill();g.stroke();g.fillStyle=z.grama;g.beginPath();g.roundRect(l-3,y-3,q.w+6,12,6);g.fill();g.stroke()}}
 /* ventos */
 for(const v of FASE.ventos)if(v>cx-80&&v<cx+W+80){g.strokeStyle='#fff';g.lineCap='round';for(let i=0;i<7;i++){g.globalAlpha=.9-i*.08;g.lineWidth=6;const r=14+i*8,o=Math.sin(ax*7+i)*7;g.beginPath();g.ellipse(X(v)+o,Y(chaoB(v))-8-i*17,r,6,0,ax*9+i,ax*9+i+4.6);g.stroke()}g.globalAlpha=1}
 for(const s of J.paradas)sp(s.ok?'bandeirav':'bandeira',X(s.x)+18,Y(chaoB(s.x))+3);
 sp('chegada',X(FASE.fim+10),Y(chaoB(FASE.fim))+5);
 for(const s of J.rochas)if(!s.q)sp('rocha',X(s.x),Y(chaoB(s.x))+8);
 for(const s of J.troncos)sp('tronco',X(s.x),Y(chaoB(s.x))+7);
 for(const r of J.pedras)sp('pedra',X(r.x),Y(r.y)-31,.95,r.a,.5,.5);
 for(const e of J.bichos)if(!e.q&&e.x>cx-90&&e.x<cx+W+90)sp(e.t,X(e.x),Y(e.y??chaoB(e.x))+3,1+Math.sin(ax*9+e.x0)*.05,'fogo poeira'.includes(e.t)?Math.sin(ax*7+e.x0)*.07:0);
 for(const i of J.its)if(i.x>cx-40&&i.x<cx+W+40)sp(i.post?'postal':i.t,X(i.x),Y(i.y)+Math.sin(ax*4+i.x*.02)*4,i.post?1.1:.86,i.post?Math.sin(ax*3)*.12:0,.5,.5);
 if(lz){const c=p.em?p.y:chao(p.x);if(c!=null&&p.y-c<260){const k=1-lim((p.y-c)/260,0,1);g.fillStyle=`rgba(20,14,44,${.34*k})`;g.beginPath();g.ellipse(X(p.x)-7,Y(c)+3,(J.q==='rocha'?40:29)*(.55+.45*k),6,0,0,7);g.fill()}}
 heroi(X(p.x),Y(p.y)+2);
 /* água na frente */
 for(const b of FASE.aguas)if(b.t==='agua'&&b.b>cx-50&&b.a<cx+W+50){g.save();g.beginPath();g.rect(X(b.a),0,b.b-b.a,H+20);g.clip();g.fillStyle='#38a9d6bb';g.beginPath();g.moveTo(X(b.a),H+20);for(let x=b.a;x<=b.b+8;x+=8)g.lineTo(X(x),Y(b.n-9)+Math.sin(x*.05+ax*3)*3);g.lineTo(X(b.b),H+20);g.fill();g.strokeStyle='#d9f5ff';g.lineWidth=3;g.beginPath();for(let x=b.a;x<=b.b+8;x+=8)g.lineTo(X(x),Y(b.n-9)+Math.sin(x*.05+ax*3)*3);g.stroke();g.restore()}
 /* lama */
 const l=J.lama;if(l.on&&l.x>cx-140){for(let k=0;k<2;k++){g.fillStyle=CHEIA[FASE.lama.tipo][k];g.strokeStyle=L;g.lineWidth=4;g.beginPath();const o=k?0:46;g.moveTo(X(l.x)-W,H+20);g.lineTo(X(l.x)-W,Y(chaoB(l.x)+230));for(let i=-10;i<=0;i++){const u=l.x+o+i*42;g.quadraticCurveTo(X(u)-21,Y(chaoB(Math.max(0,u))+190-(i+10)*6)-34-Math.sin(ax*8+i)*(FASE.lama.tipo==='fogo'?26:9),X(u),Y(chaoB(Math.max(0,u))+175-(i+10)*8))}g.quadraticCurveTo(X(l.x+o)+48,Y(chaoB(l.x)+70),X(l.x+o)+22,Y(chaoB(l.x+o)-12));g.lineTo(X(l.x),H+20);g.fill();g.stroke()}if(FASE.lama.tipo==='fogo')for(let i=0;i<6;i++)sp('fogo',X(l.x)+20-i*52,Y(chaoB(l.x)+i*30-6),1.5+Math.sin(ax*9+i*2)*.2,Math.sin(ax*6+i)*.12);else{sp(FASE.lama.tipo==='agua'?'tronco':'pedra',X(l.x)-60,Y(chaoB(l.x)+120),.9,ax*(FASE.lama.tipo==='agua'?.8:5),.5,.5);sp(FASE.lama.tipo==='pedra'?'pedra':'tronco',X(l.x)-150,Y(chaoB(l.x)+165),.9,ax*3,.5,.5)}}
 for(const q of J.part){g.globalAlpha=Math.min(1,q.t*2.5);g.fillStyle=q.c;g.beginPath();g.arc(X(q.x),Y(q.y),q.r,0,7);g.fill()}g.globalAlpha=1;
 if(lz)ar(cx,cy,z);
 /* neblina e chuva da serra */
 for(const v of FASE.sopros){const n=lim(Math.min((p.x-v.a+250)/250,(v.b+150-p.x)/150),0,1)*forca();if(n<=0)continue;g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=5;for(let i=0;i<13;i++){const w=W+300,x=(((i*173+Math.sign(v.f)*ax*760)%w)+w)%w-150,y=H*(.16+(i*53%64)/100);g.globalAlpha=n*.75;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+40,y-10,x+80,y+10,x+120+i%3*30,y);g.stroke()}g.globalAlpha=1}
 const nv=FASE.nevoa,ne=nv?lim(Math.min((p.x-nv.a)/600,(nv.b-p.x)/500),0,1):0;if(ne>0){for(let i=0;i<3;i++){const y=H*(.16+i*.27);gr=g.createLinearGradient(0,y-80,0,y+110);gr.addColorStop(0,'#eef5f500');gr.addColorStop(.5,`rgba(238,245,245,${.3*ne})`);gr.addColorStop(1,'#eef5f500');g.fillStyle=gr;g.fillRect(0,y-80,W,190)}if(!calmo&&nv.chuva){g.strokeStyle='#ffffff77';g.lineWidth=2;g.beginPath();for(let i=0;i<46*ne;i++){const x=(i*97+ax*-260+4e4)%(W+60),y=(i*61+ax*820)%H;g.moveTo(x,y);g.lineTo(x-7,y+22)}g.stroke()}}
 if(lz)luzQuadro(p,cx,X,Y,z,z0,m,solF,mar);
};
/* partículas do ar: folhas na mata, poeira dourada no campo, respingo no litoral */
const ar=(cx,cy,z)=>{const mata=z.props.includes('mata')||z.props.includes('samambaia'),n=(calmo?8:z.cidade?14:30)*Math.min(1,W/800)|0;for(let i=0;i<n;i++){const f=.7+(i%5)*.16,w=W+80,x=(((i*197.3-cx*f+J.t*(mata?-22:-13)*f)%w)+w)%w-40,h=H*.85,y=(((i*131.7+cy*f*.6+J.t*(mata?34:-7)*f+Math.sin(J.t*1.3+i)*14)%h)+h)%h;
 if(mata&&i%2){g.save();g.translate(x,y);g.rotate(J.t*1.4+i);g.globalAlpha=.85;g.fillStyle=i%3?'#8fc34a':'#e0b13c';g.beginPath();g.ellipse(0,0,6*f,2.6*f,0,0,7);g.fill();g.restore()}
 else{g.globalAlpha=(.35+.35*Math.sin(J.t*1.7+i*2.1))*(z.cidade?.5:1);g.fillStyle='#fff3b8';g.beginPath();g.arc(x,y,1.3+f*1.1,0,7);g.fill()}}g.globalAlpha=1};
/* cor de cada trecho: [sombras, luzes, vivacidade] */
const CORES={cidade:[[-.004,.002,.022],[.012,.004,-.012],1],mata:[[-.01,.012,.018],[.02,.02,-.01],1.12],seco:[[.012,0,.016],[.035,.016,-.03],1.12],mar:[[-.008,.006,.024],[.024,.018,-.008],1.14]};
const corDe=z=>CORES[z.cidade?'cidade':z.props.includes('mata')||z.props.includes('samambaia')?'mata':z.props.includes('coqueiro')?'mar':'seco'];
const luzQuadro=(p,cx,X,Y,z,z0,m,solF,mar)=>{const n01=(a,b)=>{a=cor(a);b=cor(b);return a.map((v,i)=>mix(v,b[i],m)/255)},ag=[];
 for(const b of FASE.aguas)if(b.t==='agua'&&b.b>cx-5&&b.a<cx+W+5)ag.push([X(b.a)+2,X(b.b)-2,Y(b.n-9),1]);if(mar>-60)ag.push([X(FASE.fim+130),W+9,Y(chaoB(FASE.fim)-14)+8,1]);while(ag.length<5)ag.push([0,0,0,0]);
 const a=corDe(z0),b=corDe(z),v3=k=>a[k].map((v,i)=>mix(v,b[k][i],m)),vel=calmo?0:Math.sign(p.vx)*lim((Math.abs(p.vx)-380)/300,0,1)*8,sob=calmo?0:lim((Math.abs(p.vy)-900)/300,0,1)*(p.voa?9:0);
 LUZ.pinta(cv,{R:[W,H],T:calmo?0:J.t,sol:[W*.8,H*.17,solF],c0:n01(z0.ceu[0],z.ceu[0]),c1:n01(z0.ceu[1],z.ceu[1]),ag:ag.slice(0,5).flat(),mov:[vel,sob,Math.abs(vel)+sob>1?1:0,0],eu:[X(p.x),Y(p.y+45)],
  raio:[1,.86,.56].map(c=>c*(.25+.75*solF)*.95),som:v3(0),luz:v3(1),viv:mix(a[2],b[2],m),forca:.6})};
/* liga, desliga e reduz sozinho se o aparelho não acompanhar */
const poeGraf=(v,jogando)=>{const q=v>0,mudou=q!==bonito();graf=q&&LUZ.inicia($('luz'))?v:0;$('luz').hidden=!graf;document.querySelectorAll('input[name=graf]').forEach(e=>e.checked=(e.value==='luz')===bonito());if(!jogando&&(mudou||q!==bonito()))for(const k in SP)delete SP[k];mede()};
LUZ.caiu=()=>poeGraf(0,1);let lento=0,quad=0;
const vigia=ms=>{if(!graf||QG||ms>400)return;lento+=ms;if(++quad<100&&lento<3000)return;const m=lento/quad;lento=quad=0;if(m>27)poeGraf(graf-1,1)};
/* mini perfil no topo */
const mp=$('mini'),mg=mp.getContext('2d');const mini=()=>{const w=mp.width,h=mp.height,xk=k=>k/INFO.km*w,yk=m=>h-4-m/(INFO.ym*1.11)*(h-8);mg.clearRect(0,0,w,h);const at=kmEm(J.p.x);UNIDADES.forEach((u,i)=>{const b=UNIDADES[i+1]?.km??INFO.km+1;mg.fillStyle=u.cor;mg.beginPath();mg.moveTo(xk(u.km),h);REAL.forEach(([k,m])=>{if(k>=u.km-7&&k<=b+7)mg.lineTo(xk(lim(k,u.km,b)),yk(m))});mg.lineTo(xk(b),h);mg.fill()});mg.fillStyle='#fff';mg.strokeStyle=L;mg.lineWidth=4;mg.beginPath();mg.arc(lim(xk(at),9,w-9),Math.max(12,yk(chaoB(J.p.x)/VE)-4),9,0,7);mg.fill();mg.stroke()};

/* ---------- laço ---------- */
let ult=0,acu=0,qd=0;const laco=t=>{requestAnimationFrame(laco);if(!J||$('jogo').hidden)return;const d=Math.min(.05,(t-ult)/1000);if(!J.pausa)vigia(t-ult);ult=t;if(!J.pausa){acu+=d;while(acu>=1/90&&!J.pausa){passoF(1/90);acu-=1/90}}pinta();if(qd++%6===0){hud();mini()}};
requestAnimationFrame(laco);

/* ---------- telas ---------- */
const solta=()=>{tecl.e=tecl.d=0;segura=false;document.querySelectorAll('#ctl .ap').forEach(b=>b.classList.remove('ap'))};
const abre=(k)=>{J.pausa=true;solta();$('caixa').hidden=false;const lob=J.q==='lobinho',im=$('cimg');$('cops').innerHTML='';$('cexp').hidden=true;$('cbt').hidden=false;$('csai').hidden=k!=='pausa';im.src=`../img/${lob?'lobinho':'rocha'}0.webp`;
 if(k==='pausa'){$('ct').textContent='Jogo pausado';$('cp').textContent=toque()?'Setas para andar, Pular e o poder do personagem.':'Setas ou A e D andam. Espaço pula. X usa o poder. P pausa.';$('cbt').textContent='Continuar';$('cbt').onclick=fecha}
 if(k==='fimv'){$('ct').textContent='Acabaram as vidas';$('cp').textContent='Você volta para a última bandeira com 3 vidas e perde 100 pontos.';$('cbt').textContent='Tentar de novo';$('cbt').onclick=()=>{J.cor=3;J.pontos=Math.max(0,J.pontos-100);povoa();Object.assign(J.p,{x:J.volta,y:chaoB(J.volta),vx:0,vy:0,inv:1.5,ch:true,em:null});fecha()}}
 $('cbt').focus({preventScroll:true})};
const fecha=()=>{$('caixa').hidden=true;J.pausa=false;ult=performance.now();$('jogo').focus({preventScroll:true})};
const pergunta=s=>{const q=sorte(PARADAS[s.i][J.n]);abre('q');$('cimg').src='../img/'+(J.q==='lobinho'?'lobinho':'rocha')+'1.webp';$('ct').textContent=q[0];$('cp').textContent='Acerte e ganhe uma vida.';$('cbt').hidden=true;
 $('cops').innerHTML=mist([1,2,3]).map(i=>`<li><button type="button" data-i="${i}">${esc(q[i])}</button></li>`).join('');
 $('cops').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=b.dataset.i==='1';$('cops').querySelectorAll('button').forEach(k=>{k.disabled=true;if(k.dataset.i==='1')k.className='certa';else if(k===b)k.className='errada'});J.resp.push({q:q[0],certa:q[1],e:q[4],ok});
  if(ok){J.pontos+=100;const antes=J.cor;J.cor=Math.min(5,J.cor+1);S.certo();$('cp').textContent=antes<5?'Certo! Mais uma vida.':'Certo! Mais 100 pontos.'}else{S.erro();$('cp').textContent='Não foi dessa vez. A certa está em verde.'}
  hud();$('cexp').textContent=q[4];$('cexp').hidden=false;$('cbt').hidden=false;$('cbt').textContent='Continuar a corrida';$('cbt').onclick=fecha;$('cbt').focus({preventScroll:true})};$('caixa').querySelector('button')?.focus({preventScroll:true})};
const perfilSVG=()=>{const w=innerWidth<620?560:1000,h=300,x=k=>k/INFO.km*w,y=m=>h-26-m/INFO.ym*(h-70);return`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Perfil de relevo da fase, com as unidades numeradas">${UNIDADES.map((u,i)=>{const b=UNIDADES[i+1]?.km??INFO.km,pt=REAL.filter(([k])=>k>=u.km-7&&k<=b+7).map(([k,m])=>`${x(lim(k,u.km,b)).toFixed(1)},${y(m).toFixed(1)}`),mx=Math.max(...REAL.filter(([k])=>k>=Math.max(u.km,(u.km+b)/2-Math.max(9,INFO.km*.032))&&k<=Math.min(b,(u.km+b)/2+Math.max(9,INFO.km*.032))).map(r=>r[1]));return`<polygon points="${x(u.km)},${h-26} ${pt.join(' ')} ${x(b)},${h-26}" fill="${u.cor}"/><circle cx="${lim(x((u.km+b)/2),0,w-18)}" cy="${y(mx)-24}" r="17" fill="${L}"/><text x="${lim(x((u.km+b)/2),0,w-18)}" y="${y(mx)-16}" text-anchor="middle" fill="#fff" font-size="24" font-weight="800">${i+1}</text>`}).join('')}${INFO.marcos.map(([k,n,a])=>`<text x="${x(k)}" y="${h-3}" font-size="21" font-weight="700" text-anchor="${a}">${n}</text>`).join('')}</svg>`};
const acabou=()=>{J.pausa=true;solta();const ok=J.resp.filter(r=>r.ok).length,seg=Math.round(J.t),bonus=J.cor*50+Math.max(0,300-seg);J.pontos+=bonus;const ant=guarda.le(cha('recorde'),0)||0;if(J.pontos>ant)guarda.poe(cha('recorde'),J.pontos);const col=[...new Set([...guarda.le(cha('postais'),[]),...J.postais])];guarda.poe(cha('postais'),col);
 $('fimg').src=`../img/${J.q==='lobinho'?'lobinho':'rocha'}1.webp`;$('ft').textContent=J.pontos>ant&&ant?`Você chegou ${INFO.chegou} com recorde!`:`Você chegou ${INFO.chegou}!`;$('fp').textContent=INFO.res;$('esc').textContent=`A altura está exagerada para dar para ver. Na escala real, ${Math.round(INFO.ym/100)*100} m quase somem em ${INFO.km.toLocaleString('pt-BR')} km.`;$('prox').hidden=FN>=FASES.length-1;$('prox').textContent='Jogar a fase '+(FN+2);
 $('fn').innerHTML=[['Pontos',J.pontos],['Respostas certas',ok+' de '+J.resp.length],['Tempo',(seg/60|0)+':'+String(seg%60).padStart(2,'0')]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 $('perf').innerHTML=perfilSVG();$('unis').innerHTML=UNIDADES.map((u,i)=>`<li><b style="background:${u.cor}">${i+1}</b><div><strong>${u.nome}</strong><span>${u.tipo}. ${u.txt}</span></div></li>`).join('');
 const er=J.resp.filter(r=>!r.ok);$('rev').hidden=!er.length;$('revl').innerHTML=er.map(r=>`<li><strong>${esc(r.q)}</strong><em>${esc(r.certa)}</em><span>${esc(r.e)}</span></li>`).join('');
 $('posl').innerHTML=POSTAIS.map(p=>{const t=col.includes(p.id);return`<li class="${t?'tem':''}"><strong>${t?p.nome:'Ainda não encontrado'}</strong><span>${t?p.txt:p.dica}</span></li>`}).join('');
 $('minl').innerHTML=Object.entries(MINERAIS).filter(([k])=>J.min[k]).map(([k,m])=>{const[w,h,s]=ARTE[k];return`<li><svg viewBox="0 0 ${w} ${h}" width="34" height="38" aria-hidden="true">${s}</svg><div><strong>${J.min[k]} de ${m.nome}</strong><span>${m.onde}</span></div></li>`}).join('');
 $('fim').hidden=false;$('fim').scrollTop=0;$('ft').focus({preventScroll:true});mostraRec()};
const comeca=async()=>{$('jogar').textContent='Preparando…';$('jogo').hidden=false;poeGraf(graf);$('jogo').hidden=true;await new Promise(ok=>setTimeout(ok,20));await prepara();$('jogar').textContent='Jogar a fase '+(FN+1);if(som)try{ac??=new AudioContext;ac.resume()}catch{}$('jogo').hidden=false;B.classList.add('jogando');$('fim').hidden=$('caixa').hidden=$('faixa').hidden=$('desvio').hidden=true;novaFase();$('bpod').textContent=J.q==='lobinho'?'Disparar':'Quebrar';ult=performance.now();$('jogo').focus({preventScroll:true});hud()};
const sai=()=>{J=null;solta();$('jogo').hidden=true;B.classList.remove('jogando');if(emTC())cheia(false);$('jogar').focus()};
/* tela cheia: nas duas posições; o jogo se ajusta quando o aparelho gira */
const DE=document.documentElement,pedeTC=DE.requestFullscreen||DE.webkitRequestFullscreen,emTC=()=>document.fullscreenElement||document.webkitFullscreenElement;
const cheia=v=>{try{const r=v?pedeTC?.call(DE):(document.exitFullscreen||document.webkitExitFullscreen)?.call(document);r?.catch?.(()=>{})}catch{}};
const botTC=()=>{const t=!!emTC();$('cheia').setAttribute('aria-label',t?'Sair da tela cheia':'Tela cheia');$('cheia').setAttribute('aria-pressed',t);$('cheiap').setAttribute('d',t?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')};
$('cheia').hidden=!pedeTC;botTC();for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{botTC();solta()});
$('cheia').onclick=()=>{cheia(!emTC());$('jogo').focus({preventScroll:true})};
$('jogar').onclick=()=>{if(toque()&&!emTC())cheia(true);comeca()};
$('denovo').onclick=comeca;$('prox').onclick=()=>{escolhe(FN+1);comeca()};$('volta').onclick=sai;$('csai').onclick=sai;$('pausar').onclick=()=>{if(J&&!J.pausa)abre('pausa')};
document.querySelectorAll('input[name=graf]').forEach(e=>{e.checked=(e.value==='luz')===bonito();e.onchange=()=>{const v=e.value==='luz'?2:0;guarda.poe('graf',e.value);poeGraf(v);prepara()}});
const botSom=()=>{$('som').textContent=som?'Som':'Mudo';$('som').setAttribute('aria-pressed',som)};botSom();$('som').onclick=()=>{som=!som;guarda.poe('som',som);botSom();S.min();$('jogo').focus({preventScroll:true})};
addEventListener('blur',()=>{if(J&&!J.pausa&&!J.fim&&!$('jogo').hidden)abre('pausa')});
const mapaT={ArrowLeft:'e',KeyA:'e',ArrowRight:'d',KeyD:'d'};
addEventListener('keydown',e=>{if(!J||$('jogo').hidden)return;if(J.pausa){return}if(mapaT[e.code]){tecl[mapaT[e.code]]=1;e.preventDefault()}else if(['Space','ArrowUp','KeyW'].includes(e.code)){e.preventDefault();if(!e.repeat)pula()}else if(['KeyX','ShiftLeft','KeyK'].includes(e.code)){if(!e.repeat)poder()}else if(['KeyP','Escape'].includes(e.code)){e.preventDefault();abre('pausa')}else if(e.code==='ArrowDown')e.preventDefault()});
addEventListener('keyup',e=>{if(mapaT[e.code])tecl[mapaT[e.code]]=0;if(['Space','ArrowUp','KeyW'].includes(e.code))segura=false});
document.querySelectorAll('#ctl button').forEach(b=>{const k=b.dataset.k,on=e=>{e.preventDefault();if(!J||J.pausa)return;b.classList.add('ap');if(k==='e'||k==='d')tecl[k]=1;else if(k==='p')pula();else poder()},off=e=>{e.preventDefault();b.classList.remove('ap');if(k==='e'||k==='d')tecl[k]=0;else if(k==='p')segura=false};b.addEventListener('pointerdown',on);for(const n of['pointerup','pointercancel','pointerleave'])b.addEventListener(n,off);b.addEventListener('contextmenu',e=>e.preventDefault())});
if(new URLSearchParams(location.search).has('teste'))window.TST={get J(){return J},tecl,pula,poder,chaoB,fecha,solta:()=>segura=false,passoF,get FASE(){return FASE},get INFO(){return INFO},buraco};
}
