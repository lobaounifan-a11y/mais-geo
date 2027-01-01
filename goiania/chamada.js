// Chamada da turma: microfone aberto, todo mundo se ouve ao mesmo tempo. Ninguém entra sem tocar no botão.
// O som vai direto de um aparelho para o outro (WebRTC). O banco só leva o "aperto de mão" (chamada/sala/para/de) e quem está na chamada (salas/…/call).
// Algumas redes de celular não deixam os aparelhos se ligarem direto: aí o som daquele par passa pelo banco (salas/…/som), em pedaços de meio segundo.
function montaChamada({ref,AGORA,hora,ouve,nega,M,el,$,toast,nota,som,adp,TX_,tela,sala:qs,eu:qe,ligado,emulador}){
const{min,max,abs,sqrt,round}=Math,GELO={iceServers:emulador?[]:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}]};
let cal=null;const QUEM=new Map(),PAR=new Map(),SIN=new Map(); // cal: minha chamada; QUEM: quem está nela; PAR: ligações; SIN: último aperto de mão recebido
const aqui=c=>`salas/${qs()}/${c}/${qe()}`,mao=(p,d)=>`chamada/${qs()}/${p}/${d}`,novo=()=>Math.random().toString(36).slice(2,10);
const anuncia=()=>{if(!cal||!ligado())return Promise.resolve();const c=ref(aqui('call')),r={};for(const[k,p]of PAR)if(p.banco)r[k]=true;c.onDisconnect().remove().catch(()=>{});ref(aqui('som')).onDisconnect().remove().catch(()=>{});return c.set({j:cal.j,...Object.keys(r).length?{r}:{}})};
async function entra(){if(cal||!qs())return;if(!navigator.mediaDevices?.getUserMedia)return toast(['R','Este navegador não deixa usar o microfone.'],3500);const c=cal={j:novo(),mudo:false,abrindo:true};botoes();som();
 try{c.s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){if(cal==c)cal=null;botoes();return toast(['R',e.name=='NotAllowedError'?'Para conversar, libere o microfone para este site no navegador.':'Não encontrei o microfone.'],4500)}
 const larga=()=>c.s.getTracks().forEach(t=>t.stop());if(cal!=c)return larga();
 try{await anuncia()}catch(e){if(cal==c)cal=null;larga();botoes();return toast(['R',nega(e)?'A chamada ainda não foi liberada no servidor. Falta publicar as regras novas.':'Não consegui ligar. Confira a internet.'],5000)}
 if(cal!=c)return larga();c.abrindo=false;c.s.getTracks()[0].onended=()=>{if(cal==c){sai();toast(['R','O microfone foi desligado.'],3000)}};nota(660,0,.12,.1);nota(880,.12,.18,.1);botoes();
 toast(['L',QUEM.size?'Você entrou na chamada. Pode falar!':'Chamada aberta. Avise a turma para tocar em Chamada!'],3500);for(const k of QUEM.keys())liga(k)}
function sai(){const c=cal;if(!c)return;cal=null;for(const k of[...PAR.keys()])desliga(k);c.s?.getTracks().forEach(t=>t.stop());fechaBanco(c);if(qs()&&ligado())for(const n of['call','som']){const r=ref(aqui(n));r.onDisconnect().cancel().catch(()=>{});r.remove().catch(()=>{})}botoes();tela()}
function mudo(v=!cal?.mudo){if(!cal?.s)return;cal.mudo=v;cal.s.getTracks().forEach(t=>t.enabled=!v);nota(v?330:660,0,.08,.08);botoes()}

// ---------- uma ligação por pessoa. Quem tem o código menor chama; o outro responde
function liga(k){const q=QUEM.get(k);if(!cal?.s||cal.abrindo||!q||q.fora)return;let p=PAR.get(k);if(p&&p.j==q.j)return;if(p)desliga(k);p={k,j:q.j,n:0,pc:null,banco:false,ok:false,fala:0};PAR.set(k,p);if(q.r)return pelobanco(p);
 if(typeof RTCPeerConnection=='undefined')return pelobanco(p);p.prazo=setTimeout(()=>{if(!p.ok)pelobanco(p)},14000);if(qe()<k)oferece(p);else{const s=SIN.get(k);if(s)recebe(k,s)}}
function cano(p){p.pc?.close();const pc=p.pc=new RTCPeerConnection(GELO);for(const t of cal.s.getTracks())pc.addTrack(t,cal.s);pc.ontrack=e=>{const a=p.a??=new Audio();a.srcObject=e.streams[0]||new MediaStream([e.track]);a.autoplay=true;a.muted=!!M.get(p.k)?.mudo;a.play().catch(()=>addEventListener('pointerdown',()=>a.play().catch(()=>{}),{once:true}))};
 pc.onconnectionstatechange=()=>{if(p.pc!=pc||PAR.get(p.k)!=p)return;const s=pc.connectionState;if(s=='connected'){p.ok=true;clearTimeout(p.prazo);clearTimeout(p.cai);botoes()}else if(s=='disconnected'||s=='failed'){clearTimeout(p.cai);p.cai=setTimeout(()=>{if(p.pc!=pc||pc.connectionState=='connected')return;p.ok=false;if(++p.n>1)return pelobanco(p);clearTimeout(p.prazo);p.prazo=setTimeout(()=>{if(!p.ok)pelobanco(p)},14000);if(qe()<p.k)oferece(p)},s=='failed'?300:4000)}};return pc}
// espera o aparelho descobrir os próprios endereços e manda tudo de uma vez só
const pronto=pc=>new Promise(r=>{if(pc.iceGatheringState=='complete')return r();const t=setTimeout(r,2500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState=='complete'){clearTimeout(t);r()}})});
const manda=(p,o)=>{const r=ref(mao(p.k,qe()));r.onDisconnect().remove().catch(()=>{});return r.set({j:cal.j,p:p.j,o,s:p.pc.localDescription.sdp,t:AGORA()})};
async function oferece(p){const pc=cano(p);try{await pc.setLocalDescription(await pc.createOffer());await pronto(pc);if(p.pc==pc&&cal)await manda(p,1)}catch(e){if(p.pc==pc&&cal)pelobanco(p)}}
async function recebe(k,d){if(!d)return SIN.delete(k);SIN.set(k,d);if(!cal?.s||d.p!=cal.j)return;const p=PAR.get(k);if(!p||p.j!=d.j||p.banco)return;ref(mao(qe(),k)).remove().catch(()=>{});SIN.delete(k);
 try{if(d.o){const pc=cano(p);await pc.setRemoteDescription({type:'offer',sdp:d.s});await pc.setLocalDescription(await pc.createAnswer());await pronto(pc);if(p.pc==pc&&cal)await manda(p,0)}else if(p.pc?.signalingState=='have-local-offer')await p.pc.setRemoteDescription({type:'answer',sdp:d.s})}catch(e){}}
function desliga(k){const p=PAR.get(k);if(!p)return;PAR.delete(k);clearTimeout(p.prazo);clearTimeout(p.cai);const pc=p.pc;p.pc=null;pc?.close();if(p.a)p.a.srcObject=null;p.para?.();if(qs()&&ligado())ref(mao(k,qe())).remove().catch(()=>{});if(cal&&![...PAR.values()].some(p=>p.banco))fechaBanco(cal)}

// ---------- reserva: o som passa pelo banco
function pelobanco(p){if(p.banco||PAR.get(p.k)!=p||!cal)return;clearTimeout(p.prazo);clearTimeout(p.cai);const pc=p.pc;p.pc=null;pc?.close();p.banco=p.ok=true;abreBanco();anuncia().catch(()=>{});let u=-1,em=0;
 p.para=ouve(`salas/${qs()}/som/${p.k}`,'value',s=>{const d=s.val();if(!d||d.n==u||!cal)return;const velho=u<0&&hora()-d.t>3000;u=d.n;if(velho||M.get(p.k)?.mudo)return;try{const b=atob(d.d),h=b.charCodeAt(0)|b.charCodeAt(1)<<8,c=adp(h-32768,b.charCodeAt(2)),n=b.length-3,o=new Float32Array(n*2);for(let i=0;i<n;i++){const k=b.charCodeAt(i+3);o[i*2]=c.poe(k&15)/32768;o[i*2+1]=c.poe(k>>4)/32768}
  const x=som(),B=x.createBuffer(1,o.length,TX_),q=x.createBufferSource();B.copyToChannel(o,0);q.buffer=B;q.connect(x.destination);if(em<x.currentTime)em=x.currentTime+.25;if(em>x.currentTime+1.6)return;q.start(em);em+=B.duration;p.fala=performance.now()+600;p.veio=(p.veio||0)+1}catch(e){}});botoes()}
function abreBanco(){const c=cal;if(c.b)return;const x=som(),f=x.createMediaStreamSource(c.s),p=x.createScriptProcessor(4096,1,1),st=adp(),R=x.sampleRate/TX_,TAM=TX_/2;let L=[],pos=0,resto=0,n=0,cala=0,soma=0;c.b={f,p};
 p.onaudioprocess=e=>{const d=e.inputBuffer.getChannelData(0);if(cal!=c)return;for(;pos<d.length;pos+=R){const a=Math.floor(pos),b=min(d.length,max(a+1,Math.floor(pos+R)));let s=0;for(let i=a;i<b;i++)s+=d[i];s/=b-a;L.push(s);soma+=s*s}pos-=d.length;
  if(L.length<TAM)return;const l=L;L=[];const forte=sqrt(soma/l.length);soma=0;if(c.mudo||!ligado()||!qs()){cala=9;return}cala=forte>.006?0:cala+1;if(cala>2)return; // silêncio não gasta internet
  const[y,i]=st.est;let t=String.fromCharCode(y+32768&255,y+32768>>8,i);for(let k=0;k<l.length;k+=2)t+=String.fromCharCode(st.cod(max(-1,min(1,l[k]))*32767)|st.cod(max(-1,min(1,l[k+1]||0))*32767)<<4);ref(aqui('som')).set({d:btoa(t),n:n=(n+1)%1e6,t:AGORA()}).catch(()=>{})};f.connect(p);p.connect(x.destination)}
function fechaBanco(c){if(!c.b)return;c.b.f.disconnect();c.b.p.disconnect();c.b=null;if(qs()&&ligado())ref(aqui('som')).remove().catch(()=>{})}

// ---------- quem está na chamada
function chegou(v){const k=v.key,d=v.val();if(k==qe()||!d?.j)return;const q=QUEM.get(k),n=!q;clearTimeout(q?.fora);QUEM.set(k,{j:d.j,r:!!d.r?.[qe()]});if(n){if(cal&&!cal.abrindo)nota(784,0,.12,.1);else if(!cal)setTimeout(()=>QUEM.has(k)&&!cal&&toast(['L',(M.get(k)?.nome||'Seu amigo')+' está na chamada. Toque em Atender para conversar!'],5000),900)}
 const p=PAR.get(k);if(p&&p.j==d.j){if(d.r?.[qe()])pelobanco(p)}else liga(k);botoes();tela()}
function saiu(v){const k=v.key;if(k==qe()){if(cal&&!cal.abrindo)setTimeout(()=>anuncia().catch(()=>{}),700);return}const q=QUEM.get(k);if(!q)return;clearTimeout(q.fora);q.fora=setTimeout(()=>tira(k),6000)} // a internet pode só ter oscilado
function tira(k){const q=QUEM.get(k);if(!q)return;clearTimeout(q.fora);QUEM.delete(k);SIN.delete(k);desliga(k);botoes();tela()}
function botoes(){const on=!!cal,b=$('tCall'),t=!on?QUEM.size?'Atender':'Chamada':cal.abrindo?'Ligando…':cal.mudo?'Mic mudo':'Mic ligado';for(const i of['tCall','cCall']){const b=$(i);b.textContent=t;b.className=!on?QUEM.size?'chama':'':cal.mudo?'mudo':'aovivo';b.setAttribute('aria-pressed',on&&!cal.mudo)}for(const i of['tDes','cDes'])$(i).hidden=!on;for(const i of['tVoz','cVoz'])$(i).hidden=on}
// quem está falando agora acende na lista
setInterval(()=>{if(!qs())return;const ag=performance.now();for(const r of $('tLista').children){const k=r.dataset.k,p=PAR.get(k);if(p?.pc&&p.ok)for(const x of p.pc.getReceivers())if((x.getSynchronizationSources?.()[0]?.audioLevel||0)>.02)p.fala=ag+350;r.classList.toggle('nacall',QUEM.has(k));r.classList.toggle('falando',!!p&&p.fala>ag)}},200);
for(const i of['tCall','cCall'])$(i).onclick=e=>{e.currentTarget.blur();cal?mudo():entra()};for(const i of['tDes','cDes'])$(i).onclick=e=>{e.currentTarget.blur();sai()};
const S_=[];return{sai,mudo,entra,volta(){if(cal&&!cal.abrindo)anuncia().catch(()=>{})},
 abre(s){const o=(c,ev,f)=>S_.push(ouve(c,ev,f));o(`salas/${s}/call`,'child_added',chegou);o(`salas/${s}/call`,'child_changed',chegou);o(`salas/${s}/call`,'child_removed',saiu);const c=`chamada/${s}/${qe()}`,f=v=>recebe(v.key,v.val());o(c,'child_added',f);o(c,'child_changed',f);botoes()},
 fecha(){sai();for(const f of S_)f();S_.length=0;for(const k of[...QUEM.keys()])tira(k);SIN.clear();botoes()},tira,
 silencia(k,v){const a=PAR.get(k)?.a;if(a)a.muted=v},get on(){return!!cal},teste:{PAR,QUEM,pelobanco,get cal(){return cal}}}}
