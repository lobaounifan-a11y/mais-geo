// Amigos: entrar com a conta Google, adicionar amigos por código e passear juntos na mesma cidade.
// Usa o Firebase (Authentication e Realtime Database), baixado só quando a pessoa abre "Amigos" ou já entrou antes.
// Privacidade: os outros jogadores nunca recebem o e-mail nem a foto. Só os amigos veem o apelido. Não há conversa livre, só frases prontas.
// No banco (regras em nuvem/regras.json): perfis, codigos, pedidos, enviados, bloqueados, amigos, online, convites e salas.
// Cada turma tem o nome da conta de quem a criou, e só os amigos dessa pessoa entram.
function montaAmigos(G){
if(typeof NUVEM=='undefined'||!NUVEM)return null;
const{S,est,$,nota,toast,CARROS,ID,POR_SALA=8}=G,{sin,cos,abs,min,max,hypot}=Math,lp=(a,b,t)=>a+(b-a)*t;
const VS='13.5.1',CDN=`https://cdn.jsdelivr.net/npm/firebase@${VS}/`,CONTA='role-goiania-conta';
const CORES=['#1d6fe0','#c04fa0','#0d8a6a','#d8552b','#6a4fc0','#8a6a00','#b3261e','#0d7c86'],FRASES=['','Oi!','Me segue!','Espera aí!','Bora apostar corrida?','Que lugar bonito!','Kkkk!'];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},bt=(x,f,c)=>{const b=el('button',c,x);b.onclick=f;return b};
const guarda=v=>{try{v?localStorage.setItem(CONTA,'1'):localStorage.removeItem(CONTA)}catch(e){}};
let fb,au,db,eu=null,perfil,ligado=false,dif=0,carga=null,erroCarga=false,aviso='',ocup=false,pedeCod=(new URLSearchParams(location.search).get('amigo')||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
let AM={},PED={},ON={},PF={},CV={},sala=null,entrando=false;const M=new Map(); // M: colegas de turma na tela
const ref=c=>db.ref(c),AGORA=()=>fb.database.ServerValue.TIMESTAMP,hora=()=>Date.now()+dif;
const js=u=>new Promise((s,n)=>{const e=el('script');e.src=u;e.onload=s;e.onerror=()=>{e.remove();n()};document.head.append(e)});
const nega=e=>/permission.denied/i.test((e?.code||'')+(e?.message||''));

// ---------- conta
function baixa(){return carga??=(async()=>{erroCarga=false;await js(CDN+'firebase-app-compat.js');await Promise.all(['auth','database'].map(n=>js(CDN+`firebase-${n}-compat.js`)));fb=firebase;fb.initializeApp(NUVEM);au=fb.auth();db=fb.database();au.languageCode='pt-BR';
  if(NUVEM.emulador){au.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});db.useEmulator('127.0.0.1',9000)}
  db.goOffline();await new Promise(r=>au.onAuthStateChanged(u=>{muda(u);r()}))})().catch(()=>{carga=null;erroCarga=true}).finally(tela)}
let OUV=[];const ouve=(c,ev,f,g)=>{const r=ref(c);r.on(ev,f,e=>g?.(e));const x=()=>r.off(ev,f);OUV.push(x);return x};
function muda(u){if(u?.uid==eu?.uid&&perfil!==undefined)return;for(const f of OUV)f();OUV=[];for(const k in FA)delete FA[k];tiraTurma();AM={};PED={};ON={};PF={};CV={};sala=null;eu=u;perfil=undefined;if(!u){db.goOffline();return tela()}
 guarda(true);db.goOnline();ouve('.info/serverTimeOffset','value',s=>dif=s.val()||0);
 ouve('perfis/'+u.uid,'value',s=>{const p=s.val(),novo=!perfil&&p;perfil=p;if(novo){presenca();placar();if(pedeCod)$('amigos').hidden&&G.abre()}tela()},()=>{perfil=undefined;aviso='Não consegui abrir sua conta. Tente de novo mais tarde.';tela()});
 ouve('amigos/'+u.uid,'value',s=>{const n=s.val()||{};for(const k in n)if(!FA[k])FA[k]=[ouve('perfis/'+k,'value',v=>{PF[k]=v.val();tela()}),ouve('online/'+k,'value',v=>{const era=ON[k];ON[k]=v.val();if(!era&&ON[k]&&PF[k]&&AM[k]&&!sala)toast(['L',PF[k].nome+' entrou no jogo!'],3000);tela()})];
  for(const k in FA)if(!n[k]){FA[k].forEach(f=>f());delete FA[k];delete PF[k];delete ON[k]}if(Object.keys(n).some(k=>!AM[k]))aviso='';AM=n;if(sala&&sala!=u.uid&&!n[sala])sai();tela()});
 ouve('pedidos/'+u.uid,'value',s=>{const n=s.val()||{};for(const k in n)if(!PED[k])toast(['R',n[k].nome+' quer ser seu amigo. Veja em Amigos.'],5000);PED=n;tela()});
 ouve('convites/'+u.uid,'value',s=>{CV=s.val()||{};convite()});
 ouve('.info/connected','value',s=>{ligado=!!s.val();if(ligado&&perfil)presenca();if(ligado&&sala)entraNo(sala).catch(()=>{});tela()})}
const FA={};
function presenca(){if(!ligado||!perfil||!eu)return;const r=ref('online/'+eu.uid);r.onDisconnect().remove();r.set({t:AGORA(),sala}).catch(()=>{})}
const ERR={'auth/popup-blocked':'O navegador bloqueou a janela do Google. Libere os pop-ups deste site e tente de novo.','auth/network-request-failed':'Sem internet. Confira a conexão e tente de novo.','auth/unauthorized-domain':'Este endereço ainda não foi liberado no Firebase.','auth/operation-not-supported-in-this-environment':'Este navegador não abre o login do Google. Abra o jogo no Chrome ou no Safari.'};
async function entra(){if(ocup)return;ocup=true;aviso='';const p=au.signInWithPopup(new fb.auth.GoogleAuthProvider().setCustomParameters({prompt:'select_account'}));tela();try{await p}catch(e){if(!/popup-closed|cancelled-popup/.test(e.code))aviso=ERR[e.code]||'Não deu para entrar. Se você abriu o jogo dentro do WhatsApp ou do Instagram, abra no Chrome ou no Safari.'}ocup=false;tela()}
async function saiConta(){await sai();try{await ref('online/'+eu.uid).remove()}catch(e){}guarda(false);await au.signOut()}
const LET='ABCDEFGHJKMNPQRSTUVWXYZ23456789',sorteiaCod=()=>[...crypto.getRandomValues(new Uint32Array(6))].map(n=>LET[n%LET.length]).join('');
const limpaNome=t=>t.replace(/[\p{C}<>]/gu,'').replace(/\s+/g,' ').trim().slice(0,16).trim();
async function salvaNome(t){const nome=limpaNome(t);if(nome.length<2){aviso='O apelido precisa ter pelo menos 2 letras.';return tela()}aviso='';ocup=true;tela();let ok=false;
 try{if(perfil){await ref(`perfis/${eu.uid}/nome`).set(nome);ok=true;if(sala)await ref(`salas/${sala}/membros/${eu.uid}`).set(ficha())}
  else for(let i=0;i<5&&!ok;i++){const c=sorteiaCod();try{await ref().update({['codigos/'+c]:eu.uid,['perfis/'+eu.uid]:{nome,codigo:c,...numeros()}});ok=true}catch(e){if(!nega(e))throw e}}}catch(e){}
 ocup=false;editando=false;if(!ok)aviso='Não consegui salvar. Confira a internet e tente de novo.';tela()}
async function apaga(){const u=eu.uid;aviso='';try{await eu.reauthenticateWithPopup(new fb.auth.GoogleAuthProvider())}catch(e){aviso='Para apagar, confirme com a mesma conta Google.';return tela()}
 try{await sai();const[a,p,v]=await Promise.all(['amigos/','pedidos/','enviados/'].map(c=>ref(c+u).once('value').then(s=>Object.keys(s.val()||{})))),x={};for(const k of a)x[`amigos/${u}/${k}`]=x[`amigos/${k}/${u}`]=x[`convites/${k}/${u}`]=x[`convites/${u}/${k}`]=null;for(const k of p)x[`pedidos/${u}/${k}`]=x[`enviados/${k}/${u}`]=null;for(const k of v)x[`enviados/${u}/${k}`]=x[`pedidos/${k}/${u}`]=null;
  x['bloqueados/'+u]=x['online/'+u]=x['perfis/'+u]=null;if(perfil)x['codigos/'+perfil.codigo]=null;await ref().update(x);guarda(false);await eu.delete();aviso='Conta apagada do jogo.'}catch(e){aviso='Não consegui apagar tudo. Tente de novo.'}tela()}

// ---------- placar: vai para o perfil no máximo a cada 5 s
let tPl=0;const numeros=()=>({pts:G.J.pts,lug:Object.keys(G.J.feitas).length});
function placar(){clearTimeout(tPl);tPl=setTimeout(()=>{if(!perfil||!ligado)return;const n=numeros();if(n.pts!=perfil.pts||n.lug!=perfil.lug)ref('perfis/'+eu.uid).update(n).catch(()=>{});if(sala)ref(`salas/${sala}/membros/${eu.uid}`).set(ficha()).catch(()=>{})},NUVEM.emulador?300:5000)}

// ---------- amizade
async function pede(cod){cod=cod.toUpperCase().replace(/[^A-Z0-9]/g,'');aviso='';if(cod.length!=6)aviso='O código tem 6 letras e números.';else if(cod==perfil.codigo)aviso='Esse é o seu próprio código. Mande para um amigo!';if(aviso)return tela();ocup=true;tela();
 try{const u=(await ref('codigos/'+cod).once('value')).val();if(!u)aviso='Não achei ninguém com esse código.';else if(AM[u])aviso='Vocês já são amigos!';else if(PED[u])await aceita(u);else{await ref().update({[`pedidos/${u}/${eu.uid}`]:{nome:perfil.nome,t:AGORA()},[`enviados/${eu.uid}/${u}`]:true});aviso='Pedido enviado! Quando a pessoa aceitar, ela aparece aqui.'}pedeCod=''}
 catch(e){aviso=nega(e)?'Não foi possível enviar o pedido para esse código.':'Sem internet. Tente de novo.'}ocup=false;tela()}
const mexe=(x,erro)=>ref().update(x).catch(()=>{aviso=erro;tela()});
const aceita=k=>mexe({[`amigos/${eu.uid}/${k}`]:true,[`amigos/${k}/${eu.uid}`]:true,[`pedidos/${eu.uid}/${k}`]:null,[`enviados/${k}/${eu.uid}`]:null},'Não consegui aceitar. Tente de novo.');
const recusa=(k,bloq)=>mexe({[`pedidos/${eu.uid}/${k}`]:null,[`enviados/${k}/${eu.uid}`]:null,...bloq?{[`bloqueados/${eu.uid}/${k}`]:true}:{}},'Não consegui. Tente de novo.');
const desfaz=k=>mexe({[`amigos/${eu.uid}/${k}`]:null,[`amigos/${k}/${eu.uid}`]:null},'Não consegui. Tente de novo.');
async function manda(){const url=location.origin+location.pathname+'?amigo='+perfil.codigo,text=`Vem dar um rolê em Goiânia comigo! Meu código de amigo é ${perfil.codigo}.`;try{if(navigator.share)return await navigator.share({title:'Rolê em Goiânia',text,url})}catch(e){if(e.name=='AbortError')return}try{await navigator.clipboard.writeText(text+' '+url);aviso='Convite copiado. Agora é só colar na conversa.'}catch(e){aviso='Mande este código: '+perfil.codigo}tela()}

// ---------- turma: até 8 pessoas na mesma cidade
const ficha=()=>({nome:perfil.nome,carro:G.carro,lug:numeros().lug,...ult?{ult}:{}});let ult='',OS=[];
async function entraNo(s){const u=eu.uid;for(const c of['pos','gestos','membros'])ref(`salas/${s}/${c}/${u}`).onDisconnect().remove();await ref(`salas/${s}/membros/${u}`).set(ficha());ant='';presenca()}
async function entraSala(s){if(entrando||!perfil)return false;if(sala==s)return true;entrando=true;try{await sai();const n=Object.keys((await ref(`salas/${s}/membros`).once('value')).val()||{}).filter(k=>k!=eu.uid).length;if(n>=POR_SALA-1){aviso='Essa turma já está cheia.';return false}ult='';await entraNo(s);sala=s;presenca();
  const o=(c,ev,f)=>OS.push(ouve(`salas/${s}/${c}`,ev,f));
  o('membros','child_added',v=>membro(v,true));o('membros','child_changed',v=>membro(v));o('membros','child_removed',v=>{const m=M.get(v.key);if(m){toast(['R',m.nome+' saiu da turma.'],2500);solta(m);M.delete(v.key);turma();tela()}});
  o('pos','child_added',posi);o('pos','child_changed',posi);o('pos','child_removed',v=>{const m=M.get(v.key);if(m){m.p=null;esconde(m)}});o('gestos','child_added',gesto);o('gestos','child_changed',gesto);return true}
 catch(e){sala=null;aviso=nega(e)?'Só entra nessa turma quem é amigo de quem a criou.':'Não consegui entrar na turma. Tente de novo.';return false}finally{entrando=false;turma();tela()}}
async function sai(){if(!sala)return;const s=sala,u=eu.uid;tiraTurma();presenca();for(const c of['pos','gestos','membros']){const r=ref(`salas/${s}/${c}/${u}`);r.onDisconnect().cancel();await r.remove().catch(()=>{})}tela()}
function tiraTurma(){for(const f of OS)f();OUV=OUV.filter(f=>!OS.includes(f));OS=[];for(const m of M.values())solta(m);M.clear();sala=null;$('turma').hidden=true;$('frases').hidden=true}
async function chama(k){aviso='';if(!sala&&!await entraSala(eu.uid))return;try{const r=ref(`convites/${k}/${eu.uid}`);r.onDisconnect().remove();await r.set({sala,t:AGORA()});aviso=`Convite enviado para ${PF[k]?.nome||'seu amigo'}.`}catch(e){aviso='Não consegui convidar. Tente de novo.'}tela()}
const vale=c=>hora()-c.t<12e4;let cvDe=null,tCv=0;
function convite(){clearTimeout(tCv);const k=Object.keys(CV).find(k=>vale(CV[k])&&CV[k].sala!=sala);cvDe=k;$('convite').hidden=!k;if(k){const nm=()=>PF[k]?.nome||'Um amigo';$('cvTxt').textContent=nm()+' chamou você para dar um rolê!';nota(659);nota(880,.12,.25);tCv=setTimeout(convite,max(1000,12e4-(hora()-CV[k].t)))}}
$('cvSim').onclick=async()=>{const k=cvDe,c=CV[k];if(!c)return;$('convite').hidden=true;ref(`convites/${eu.uid}/${k}`).remove();if(await entraSala(c.sala)){G.fecha();G.comeca();vaiQuando(k)}else G.abre()};
$('cvNao').onclick=()=>{if(cvDe)ref(`convites/${eu.uid}/${cvDe}`).remove();$('convite').hidden=true};
// espera a posição do amigo chegar e leva o carro para perto dele
async function vaiQuando(k){for(let i=0;i<20&&sala;i++){if(M.get(k)?.p&&G.pode())return irAte(k);await new Promise(r=>setTimeout(r,250))}}
function irAte(k){const m=M.get(k);if(!m?.p)return toast(['L',(m?.nome||'Seu amigo')+' ainda não saiu com o carro.'],3000);G.irAte(m.p,m.nome)}

// ---------- colegas na tela
function membro(v,novo){const k=v.key,d=v.val();if(k==eu?.uid)return;let m=M.get(k);if(!m){const us=new Set([...M.values()].map(m=>m.cor));m={k,cor:CORES.find(c=>!us.has(c))||CORES[0],p:null,g:null,tipo:'',x:0,z:0,y:0,a:0,vis:false};M.set(k,m);toast(['L',d.nome+' está na turma!'],3000);nota(784);nota(988,.1,.2)}
 else if(d.ult&&d.ult!=m.ult&&ID.has(d.ult))toast(['R',`${d.nome} visitou: ${ID.get(d.ult).n}.`],3500);
 if(m.nome!=d.nome){m.nome=d.nome;if(m.pl){S.remove(m.pl);m.pl.material.map.dispose();m.pl.material.dispose()}m.pl=new T.Sprite(new T.SpriteMaterial({map:letreiro(d.nome,4,1,'#ffffff',m.cor,null,110),fog:false,depthTest:false}));m.pl.renderOrder=20;m.pl.visible=false;S.add(m.pl)}
 m.ult=d.ult;m.lug=d.lug||0;m.carro=CARROS.some(c=>c.id==d.carro)?d.carro:CARROS[0].id;turma();tela()}
function posi(v){const m=M.get(v.key);if(!m)return;m.p=v.val();m.t=performance.now()/1000}
function gesto(v){const m=M.get(v.key),d=v.val();if(!m||!d||hora()-d.t>8000)return;if(!d.g){if(m.p&&hypot(m.p.x-est.x,m.p.z-est.z)<400)G.buzina(m.carro);return}m.fr=FRASES[d.g];nota(988,0,.12,.08);clearTimeout(m.tf);m.tf=setTimeout(()=>{m.fr='';turma()},6000);turma()}
// os modelos voltam para uma reserva quando alguém sai ou troca de carro, em vez de serem refeitos
const RES={};const pega=t=>{let g=(RES[t]??=[]).pop();if(!g){if(t=='voa1'||t=='voa2')g=G.VOO.voador(t=='voa1'?'L':'R');else{g=CARROS.find(c=>c.id==t).faz();S.add(g);for(const v of g.userData.vagoes||[])S.add(v)}}g.visible=true;for(const v of g.userData.vagoes||[]){v.visible=true;v.userData.x=undefined}return g};
function esconde(m){if(m.g){m.g.visible=false;for(const v of m.g.userData.vagoes||[])v.visible=false;RES[m.tipo].push(m.g);m.g=null;m.tipo=''}if(m.pl)m.pl.visible=false}
function solta(m){esconde(m);clearTimeout(m.tf);if(m.pl){S.remove(m.pl);m.pl.material.map.dispose();m.pl.material.dispose()}}
function quadro(dt,t){if(!M.size)return;const ag=performance.now()/1000,cam=G.cam;for(const m of M.values()){const p=m.p;if(!p){if(m.g)esconde(m);continue}
  // segue em frente pela velocidade até a próxima posição chegar
  const q=min(.6,ag-m.t),X=p.x-sin(p.a)*p.v*q,Z=p.z-cos(p.a)*p.v*q,d=hypot(X-est.x,Z-est.z),f=min(1,dt*7);if(!m.g||hypot(X-m.x,Z-m.z)>60){m.x=X;m.z=Z;m.y=p.y;m.a=p.a}else{m.x=lp(m.x,X,f);m.z=lp(m.z,Z,f);m.y=lp(m.y,p.y,f);const da=p.a-m.a;m.a+=Math.atan2(sin(da),cos(da))*f}
  if(d>1600){if(m.g)esconde(m);continue}
  const tipo=p.m?p.m%2?'voa1':'voa2':m.carro;if(tipo!=m.tipo){esconde(m);m.g=pega(tipo);m.tipo=tipo}const g=m.g,u=g.userData;
  g.position.set(m.x,m.y,m.z);if(p.m){const pe=p.m>2;u.modo(pe);g.rotation.set(0,m.a,0);if(pe)u.chao(t,p.v);else{g.rotateX(p.v<20?.45*(1-p.v/20):-(p.v-42)*.004);g.rotateZ(p.d*.62);u.anda(t,p.v)}}
  else{g.rotation.set(p.p,m.a,0,'YXZ');for(const c of[g,...u.vagoes||[]])c.userData.rodas.forEach(r=>{r.rotation.order='YXZ';r.rotation.x-=p.v*dt/c.userData.r;if(r.userData.vira)r.rotation.y=p.d*.45});if(u.vagoes)G.vagoes(m,g,u.vagoes);u.anima?.(t,p.v)}
  const e=max(1,min(d,700)/34);m.pl.visible=true;m.pl.position.set(m.x,m.y+(p.m?3.4:m.carro=='bombeiro'||m.carro=='furacao'?4.6:3)+e*.8,m.z);m.pl.scale.set(4.4*e,1.1*e,1)}}
// bolinhas no mapa pequeno (borda=true prende na beirada quem está longe) e no mapa grande
function mapa(c,e,borda,giro=0){for(const m of M.values()){if(!m.p)continue;let x=m.p.x-est.x,z=m.p.z-est.z;if(borda){const d=hypot(x,z)*e;if(d>122){x*=122/d;z*=122/d}}c.save();c.translate(est.x+x,est.z+z);c.rotate(-giro);c.scale(1/e,1/e);c.beginPath();c.arc(0,0,15,0,7);c.fillStyle=m.cor;c.fill();c.lineWidth=4;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.font='18px "Lilita One",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(m.nome[0].toUpperCase(),0,1);if(!borda){c.font='17px "Lilita One",sans-serif';c.lineWidth=5;c.strokeText(m.nome,0,-28);c.fillStyle=m.cor;c.fillText(m.nome,0,-28)}c.restore()}}

// ---------- manda a própria posição 4 vezes por segundo, só quando muda
let ant='';setInterval(()=>{if(!sala||!ligado||!perfil||entrando||!G.rodando)return;const n=(v,c=100)=>Math.round(v*c)/c||0,o=G.VOO?.V,vo=G.voa,m=vo?(o.quem=='L'?1:2)+(o.pe==2?2:0):0,P={x:n(est.x),z:n(est.z),y:n(vo?o.y:est.y),a:n(Math.atan2(sin(est.a),cos(est.a))),v:n(G.movendo?est.v:0,10),d:n(est.dir),p:n(vo?0:est.py),m},s=JSON.stringify(P);if(s!=ant){ant=s;ref(`salas/${sala}/pos/${eu.uid}`).set(P).catch(()=>{ant=''})}},250);
setInterval(()=>{if(sala&&!$('turma').hidden)dist()},700);
const manda_g=g=>{if(sala&&ligado)ref(`salas/${sala}/gestos/${eu.uid}`).set({g,t:AGORA()}).catch(()=>{})};
const km=p=>{const d=hypot(p.x-est.x,p.z-est.z);return d<950?Math.round(d/10)*10+' m':(d/1000).toFixed(1).replace('.',',')+' km'};
function turma(){const b=$('turma');b.hidden=!sala;if(!sala)return;$('tLista').replaceChildren(...[...M.values()].map(m=>{const r=bt('',()=>{r.blur();irAte(m.k)});r.dataset.k=m.k;r.setAttribute('aria-label','Ir até '+m.nome);const n=el('b','',m.nome);r.style.setProperty('--c',m.cor);r.append(n,el('span','',''));if(m.fr)r.append(el('em','',m.fr));return r}));$('tVazia').hidden=M.size>0;dist()}
function dist(){for(const r of $('tLista').children){const m=M.get(r.dataset.k);if(m)r.children[1].textContent=m.p?km(m.p):'chegando'}}
$('frases').replaceChildren(...FRASES.slice(1).map((f,i)=>bt(f,()=>{manda_g(i+1);$('frases').hidden=true;toast(['L','Você disse: '+f],1800)})));$('tFala').onclick=()=>{$('tFala').blur();$('frases').hidden=!$('frases').hidden};$('tSai').onclick=()=>sai();

// ---------- painel
let editando=false,certeza='';const cert=(k,t,f,c='')=>bt(certeza==k?'Tem certeza?':t,()=>{if(certeza==k){certeza='';f()}else{certeza=k;tela()}},c+(certeza==k?' certeza':''));
let tT=0;function tela(){if(tT)return;tT=requestAnimationFrame(()=>{tT=0;desenha()})}
function desenha(){const n=Object.keys(PED).length;for(const i of['bAm','iAm']){$(i).textContent=n?`Amigos (${n})`:'Amigos';$(i).classList.toggle('tem',n>0)}if($('amigos').hidden)return;
 const C=$('amCorpo'),foco=document.activeElement,cod=$('amCod')?.value,nom=$('amNome')?.value,fid=C.contains(foco)&&foco.id,L=[];const P=(t,c)=>L.push(el('p',c,t));
 if(erroCarga){P('Não consegui carregar os amigos. Confira a internet.');L.push(bt('Tentar de novo',baixa))}
 else if(!au||eu&&perfil===undefined&&!aviso)P('Carregando…');
 else if(!eu){P('Entre com sua conta Google para adicionar amigos e passear com eles na mesma cidade.');const b=bt('Entrar com Google',entra,'google');b.disabled=ocup;L.push(b);P('O jogo guarda sua conta Google (nome e e-mail) só para reconhecer você. Os outros jogadores veem apenas o apelido que você escolher. Se você é menor de idade, peça a um responsável antes de entrar.','mi')}
 else if(!perfil||editando){const f=el('form'),i=el('input');i.id='amNome';i.maxLength=16;i.autocomplete='off';i.value=nom??perfil?.nome??limpaNome((eu.displayName||'').split(' ')[0]);const l=el('label','','Como seus amigos vão ver você?');l.htmlFor='amNome';const b=el('button','','Salvar apelido');b.disabled=ocup;f.append(l,i,b);f.onsubmit=e=>{e.preventDefault();salvaNome(i.value)};L.push(f);P('Use um apelido, sem sobrenome.','mi')}
 else{if(!ligado)P('Sem conexão. Tentando de novo…','av');const k=el('div','cod'),kt=el('div');kt.append(el('span','','Seu código de amigo'),el('b','',perfil.codigo));k.append(kt,bt('Mandar convite',manda));L.push(k);
  const f=el('form','add'),i=el('input');i.id='amCod';i.maxLength=8;i.placeholder='Código do amigo';i.setAttribute('aria-label','Código do amigo');i.autocomplete='off';i.autocapitalize='characters';i.value=cod??pedeCod;const b=el('button','','Adicionar');b.disabled=ocup;f.append(i,b);f.onsubmit=e=>{e.preventDefault();const v=i.value;i.value='';pede(v)};L.push(f);
  const li=(nome,sub,...bs)=>{const r=el('li'),d=el('div');d.append(el('b','',nome),el('span','',sub));r.append(d,...bs);return r},ul=(t,x)=>{const u=el('ul');u.append(...x);L.push(el('h3','',t),u)};
  if(n)ul('Pedidos de amizade',Object.entries(PED).map(([k,p])=>li(p.nome,'quer ser seu amigo',bt('Aceitar',()=>aceita(k)),bt('Recusar',()=>recusa(k),'cl'),cert('b'+k,'Bloquear',()=>recusa(k,true),'cl'))));
  if(sala){const d=el('div','cod');d.append(el('span','',M.size?`Você está na turma com ${[...M.values()].map(m=>m.nome).join(', ')}.`:'Sua turma está aberta. Chame alguém!'),bt('Sair da turma',sai,'cl'));L.push(d)}
  const A=Object.keys(AM).filter(k=>PF[k]).sort((a,b)=>!!ON[b]-!!ON[a]||(PF[b].pts||0)-(PF[a].pts||0));
  if(A.length)ul('Meus amigos',A.map(k=>{const p=PF[k],o=ON[k],s=o?.sala,b=[];if(M.has(k))b.push(bt('Ir até',()=>{G.fecha();G.comeca();vaiQuando(k)}));else if(o){if(s&&s!=sala&&(AM[s]||s==eu.uid))b.push(bt('Entrar',async()=>{if(await entraSala(s)){G.fecha();G.comeca();vaiQuando(k)}}));b.push(bt('Chamar',()=>chama(k),b.length?'cl':''))}b.push(cert('d'+k,'Remover',()=>desfaz(k),'cl'));const r=li(p.nome,`${o?s?'em uma turma':'jogando agora':'fora do jogo'} · ${p.pts||0} pontos, ${p.lug||0} lugares`,...b);r.classList.toggle('on',!!o);return r}));else P('Você ainda não tem amigos aqui. Mande seu código para alguém!');
  const r=el('div','pe');r.append(bt('Mudar apelido',()=>{editando=true;tela()},'cl'),bt('Sair da conta',saiConta,'cl'),cert('apaga','Apagar conta',apaga,'cl'));L.push(r)}
 if(aviso){const a=el('p','av',aviso);a.setAttribute('role','status');L.unshift(a)}C.replaceChildren(...L);if(fid)$(fid)?.focus({preventScroll:true})}
$('iAm').hidden=$('bAm').hidden=false;document.body.classList.add('social');$('iAm').onclick=$('bAm').onclick=()=>G.abre();$('amFecha').onclick=()=>G.fecha();
let salvo=false;try{salvo=!!localStorage.getItem(CONTA)}catch(e){}if(salvo)baixa();if(pedeCod)setTimeout(()=>G.abre(),0);
return{quadro,mapa,placar,abriu(){aviso=certeza='';editando=false;tela();if(!au)baixa()},buzina(){manda_g(0)},trocou(){if(sala&&perfil)ref(`salas/${sala}/membros/${eu.uid}`).set(ficha()).catch(()=>{})},visitou(id){ult=id;placar()},get perto(){return M.size>0},get teste(){return{au,fb,db,M,sala,eu,perfil,AM,PED,ON,CV,entraSala}}}}
