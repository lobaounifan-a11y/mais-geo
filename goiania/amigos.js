// Amigos: entrar com a conta Google, adicionar amigos por código e passear juntos na mesma cidade.
// Usa o Firebase (Authentication e Realtime Database), baixado só quando a pessoa abre "Amigos" ou já entrou antes.
// Privacidade: os outros jogadores nunca recebem o e-mail nem a foto. Só os amigos veem o apelido. Conversa (texto e áudio curto) só dentro da turma: o banco guarda apenas a última mensagem de cada um e apaga em segundos.
// No banco (regras em nuvem/regras.json): perfis, codigos, pedidos, enviados, bloqueados, amigos, online, convites e salas.
// Cada turma tem o nome da conta de quem a criou, e só os amigos dessa pessoa entram.
function montaAmigos(G){
if(typeof NUVEM=='undefined'||!NUVEM)return null;
const{S,est,$,nota,toast,CARROS,ID,POR_SALA=8}=G,{sin,cos,abs,min,max,hypot}=Math,lp=(a,b,t)=>a+(b-a)*t;
const VS='13.5.1',CDN=`https://cdn.jsdelivr.net/npm/firebase@${VS}/`,CONTA='role-goiania-conta';
const CORES=['#1d6fe0','#c04fa0','#0d8a6a','#d8552b','#6a4fc0','#8a6a00','#b3261e','#0d7c86'],FRASES=['','Oi!','Me segue!','Espera aí!','Bora apostar corrida?','Que lugar bonito!','Kkkk!'];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},bt=(x,f,c)=>{const b=el('button',c,x);b.onclick=f;return b};
const guarda=v=>{try{v?localStorage.setItem(CONTA,'1'):localStorage.removeItem(CONTA)}catch(e){}};
let fb,au,db,eu=null,perfil,ligado=false,dif=0,carga=null,erroCarga=false,aviso='',ocup=false,segue=null,pedeCod=(new URLSearchParams(location.search).get('amigo')||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
let AM={},PED={},ON={},PF={},CV={},sala=null,entrando=false;const M=new Map(); // M: colegas de turma na tela
const ref=c=>db.ref(c),AGORA=()=>fb.database.ServerValue.TIMESTAMP,hora=()=>Date.now()+dif;
const js=u=>new Promise((s,n)=>{const e=el('script');e.src=u;e.onload=s;e.onerror=()=>{e.remove();n()};document.head.append(e)});
const nega=e=>/permission.denied/i.test((e?.code||'')+(e?.message||''));

// ---------- conta
function baixa(){return carga??=(async()=>{erroCarga=false;await js(CDN+'firebase-app-compat.js');await Promise.all(['auth','database'].map(n=>js(CDN+`firebase-${n}-compat.js`)));fb=firebase;fb.initializeApp(NUVEM);au=fb.auth();db=fb.database();au.languageCode='pt-BR';
  if(NUVEM.emulador){au.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});db.useEmulator('127.0.0.1',9000)}
  db.goOffline();await new Promise(r=>au.onAuthStateChanged(u=>{muda(u);r()}))})().catch(()=>{carga=null;erroCarga=true}).finally(tela)}
let OUV=[];const ouve=(c,ev,f,g)=>{const r=ref(c);r.on(ev,f,e=>g?.(e));const x=()=>r.off(ev,f);OUV.push(x);return x};
function muda(u){if(u?.uid==eu?.uid&&perfil!==undefined)return;for(const f of OUV)f();OUV=[];for(const k in FA)delete FA[k];tiraTurma();AM={};PED={};ON={};PF={};CV={};sala=null;eu=u;perfil=undefined;dispatchEvent(new Event('role-conta'));if(!u){db.goOffline();return tela()}dispatchEvent(new CustomEvent('role-google',{detail:u.uid}));
 guarda(true);db.goOnline();ouve('.info/serverTimeOffset','value',s=>dif=s.val()||0);
 ouve('perfis/'+u.uid,'value',s=>{const p=s.val(),novo=!perfil&&p;perfil=p;if(novo){presenca();placar();if(pedeCod){$('amigos').hidden&&G.abre();pede(pedeCod,true)}}tela()},()=>{perfil=undefined;aviso='Não consegui abrir sua conta. Tente de novo mais tarde.';tela()});
 ouve('amigos/'+u.uid,'value',s=>{const n=s.val()||{};for(const k in n)if(!FA[k])FA[k]=[ouve('perfis/'+k,'value',v=>{PF[k]=v.val();tela()}),ouve('online/'+k,'value',v=>{const era=ON[k];ON[k]=v.val();vaiJunto();if(!era&&ON[k]&&PF[k]&&AM[k]&&!sala)toast(['L',PF[k].nome+' entrou no jogo!'],3000);tela()})];
  for(const k in FA)if(!n[k]){FA[k].forEach(f=>f());delete FA[k];delete PF[k];delete ON[k]}if(Object.keys(n).some(k=>!AM[k]))aviso='';AM=n;vaiJunto();if(sala&&sala!=u.uid&&!n[sala])sai();tela()});
 ouve('pedidos/'+u.uid,'value',s=>{const n=s.val()||{};for(const k in n)if(!PED[k]){pvNao.delete(k);nota(659);nota(880,.12,.25)}PED=n;pedidoTela();tela()});
 ouve('online/'+u.uid,'value',s=>{if(!s.val()&&perfil)cura('on',presenca)});
 ouve('convites/'+u.uid,'value',s=>{CV=s.val()||{};convite()});
 ouve('.info/connected','value',s=>{ligado=!!s.val();if(ligado&&perfil)presenca();if(ligado&&sala)entraNo(sala).catch(()=>{});tela()})}
const FA={};
function presenca(){if(!ligado||!perfil||!eu)return;const r=ref('online/'+eu.uid);r.onDisconnect().remove();r.set({t:AGORA(),sala}).catch(()=>{})}
// a internet oscilou: o servidor às vezes apaga a conexão antiga depois que a nova já entrou. Quem se vê apagado volta sozinho
const CURA={};const cura=(k,f)=>{if(!CURA[k])CURA[k]=setTimeout(()=>{CURA[k]=0;if(ligado&&perfil&&eu)f()},700)};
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
// quem abriu o link de convite entra na turma do amigo assim que ele aceitar, sem tocar em mais nada
async function vaiJunto(){const k=segue;if(!k||sala||entrando||!AM[k]||ON[k]?.sala!=k)return;segue=null;if(await entraSala(k)){G.fecha();G.comeca();vaiQuando(k)}else segue=null}
// pedido de amizade aparece por cima do jogo. Aceitar já abre a turma, e a pessoa entra sozinha
const pvNao=new Set();function pedidoTela(){const k=Object.keys(PED).find(k=>!pvNao.has(k));$('pedido').hidden=!k||!$('amigos').hidden;if(k){$('pvTxt').textContent=PED[k].nome+' quer jogar com você!';$('pvSim').onclick=async()=>{$('pedido').hidden=true;await aceitaJunto(k)};$('pvNao').onclick=()=>{pvNao.add(k);pedidoTela()}}}
async function aceitaJunto(k){const n=PED[k]?.nome;if(!await aceita(k))return;if(!sala)await entraSala(eu.uid);if(sala==eu.uid)toast(['L',`Pronto! ${n||'Seu amigo'} já está entrando na sua turma.`],3500)}
async function pede(cod,link){cod=cod.toUpperCase().replace(/[^A-Z0-9]/g,'');aviso='';if(cod.length!=6)aviso='O código tem 6 letras e números.';else if(cod==perfil.codigo)aviso='Esse é o seu próprio código. Mande para um amigo!';if(aviso)return tela();ocup=true;tela();
 try{const u=(await ref('codigos/'+cod).once('value')).val();if(!u)aviso='Não achei ninguém com esse código.';else if(AM[u]){aviso='Vocês já são amigos!';if(link){segue=u;if(ON[u]?.sala!=u)aviso+=' Quando a turma abrir, você entra sozinho.';vaiJunto()}}else if(PED[u]){segue=u;await aceita(u)}else{await ref().update({[`pedidos/${u}/${eu.uid}`]:{nome:perfil.nome,t:AGORA()},[`enviados/${eu.uid}/${u}`]:true});segue=u;aviso='Pedido enviado! Deixe esta página aberta: quando seu amigo aceitar, você entra na turma dele sozinho.'}pedeCod=''}
 catch(e){aviso=nega(e)?'Não foi possível enviar o pedido para esse código.':'Sem internet. Tente de novo.'}ocup=false;tela()}
const mexe=(x,erro)=>ref().update(x).then(()=>true,()=>{aviso=erro;tela();return false});
const aceita=k=>mexe({[`amigos/${eu.uid}/${k}`]:true,[`amigos/${k}/${eu.uid}`]:true,[`pedidos/${eu.uid}/${k}`]:null,[`enviados/${k}/${eu.uid}`]:null},'Não consegui aceitar. Tente de novo.');
const recusa=(k,bloq)=>mexe({[`pedidos/${eu.uid}/${k}`]:null,[`enviados/${k}/${eu.uid}`]:null,...bloq?{[`bloqueados/${eu.uid}/${k}`]:true}:{}},'Não consegui. Tente de novo.');
const desfaz=k=>mexe({[`amigos/${eu.uid}/${k}`]:null,[`amigos/${k}/${eu.uid}`]:null},'Não consegui. Tente de novo.');
// o link só serve se a turma já estiver aberta quando o amigo chegar
const convida=()=>{if(!sala)entraSala(eu.uid);return manda()};
async function manda(){const url=location.origin+location.pathname+'?amigo='+perfil.codigo,text=`Vem dar um rolê em Goiânia comigo! Meu código de amigo é ${perfil.codigo}.`;try{if(navigator.share)return await navigator.share({title:'Rolê em Goiânia',text,url})}catch(e){if(e.name=='AbortError')return}try{await navigator.clipboard.writeText(text+' '+url);aviso='Convite copiado. Agora é só colar na conversa.'}catch(e){aviso='Mande este código: '+perfil.codigo}tela()}

// ---------- turma: até 8 pessoas na mesma cidade
const ficha=()=>({nome:perfil.nome,carro:G.carro,lug:numeros().lug,...ult?{ult}:{}});let ult='',OS=[];
const NOS=['corredores','pos','gestos','chat','voz','membros'];async function entraNo(s){const u=eu.uid;for(const c of NOS)ref(`salas/${s}/${c}/${u}`).onDisconnect().remove().catch(()=>{});await ref(`salas/${s}/membros/${u}`).set(ficha());ant='';presenca();if(sala==s)CH.volta()}
async function entraSala(s){if(entrando||!perfil)return false;if(sala==s)return true;entrando=true;try{await sai();const n=Object.keys((await ref(`salas/${s}/membros`).once('value')).val()||{}).filter(k=>k!=eu.uid).length;if(n>=POR_SALA-1){aviso='Essa turma já está cheia.';return false}ult='';await entraNo(s);sala=s;presenca();
  const o=(c,ev,f)=>OS.push(ouve(`salas/${s}/${c}`,ev,f));
  o('membros','child_added',v=>membro(v,true));o('membros','child_changed',v=>membro(v));o('membros','child_removed',v=>{if(v.key==eu?.uid)return cura('sala',()=>{if(sala)entraNo(sala).catch(()=>{})});const m=M.get(v.key);if(m&&!m.saiu){m.saiu=setTimeout(()=>foi(m),20000);turma()}});
  o('pos','child_added',posi);o('pos','child_changed',posi);o('pos','child_removed',v=>{if(v.key==eu?.uid)ant=''});for(const[c,f]of[['gestos',gesto],['chat',recebe],['voz',recebe]]){o(c,'child_added',f);o(c,'child_changed',f)}for(const c of['corrida','corredores'])o(c,'value',v=>G.COR()?.rede(c,v.val()));CH.abre(s);return true}
 catch(e){sala=null;aviso=nega(e)?'Só entra nessa turma quem é amigo de quem a criou.':'Não consegui entrar na turma. Tente de novo.';return false}finally{entrando=false;turma();tela()}}
// saiu de vez (avisou, ou passou 20 s sem voltar)
function foi(m){if(M.get(m.k)!=m)return;toast(['R',m.nome+' saiu da turma.'],2500);solta(m);M.delete(m.k);CH.tira(m.k);turma();tela()}
async function sai(){if(!sala)return;const s=sala,u=eu.uid;if(G.COR()?.minha)ref(`salas/${s}/corrida`).remove().catch(()=>{});tiraTurma();presenca();if(ligado)ref(`salas/${s}/gestos/${u}`).set({g:9,t:AGORA()}).catch(()=>{});for(const c of NOS){const r=ref(`salas/${s}/${c}/${u}`);r.onDisconnect().cancel().catch(()=>{});await r.remove().catch(()=>{})}tela()}
function tiraTurma(){if(sala){CH.fecha();G.COR()?.saiuTurma()}for(const f of OS)f();OUV=OUV.filter(f=>!OS.includes(f));OS=[];for(const m of M.values())solta(m);M.clear();sala=null;$('turma').hidden=true;$('papoT').hidden=true;LOG.length=0;para(false)}
async function chama(k){aviso='';if(!sala&&!await entraSala(eu.uid))return;try{const r=ref(`convites/${k}/${eu.uid}`);r.onDisconnect().remove();await r.set({sala,t:AGORA()});aviso=`Convite enviado para ${PF[k]?.nome||'seu amigo'}.`}catch(e){aviso='Não consegui convidar. Tente de novo.'}tela()}
const vale=c=>hora()-c.t<12e4;let cvDe=null,tCv=0;
function convite(){clearTimeout(tCv);const k=Object.keys(CV).find(k=>vale(CV[k])&&CV[k].sala!=sala);cvDe=k;$('convite').hidden=!k;if(k){const nm=()=>PF[k]?.nome||'Um amigo';$('cvTxt').textContent=nm()+' chamou você para dar um rolê!';nota(659);nota(880,.12,.25);tCv=setTimeout(convite,max(1000,12e4-(hora()-CV[k].t)))}}
$('cvSim').onclick=async()=>{const k=cvDe,c=CV[k];if(!c)return;$('convite').hidden=true;ref(`convites/${eu.uid}/${k}`).remove();if(await entraSala(c.sala)){G.fecha();G.comeca();vaiQuando(k)}else G.abre()};
$('cvNao').onclick=()=>{if(cvDe)ref(`convites/${eu.uid}/${cvDe}`).remove();$('convite').hidden=true};
// espera a posição do amigo chegar e leva o carro para perto dele
async function vaiQuando(k){for(let i=0;i<20&&sala;i++){if(M.get(k)?.p&&G.pode())return irAte(k);await new Promise(r=>setTimeout(r,250))}}
function irAte(k){const m=M.get(k);if(!m?.p)return toast(['L',(m?.nome||'Seu amigo')+' ainda não começou a jogar.'],3000);if(G.VOO?.V.seg!=k)G.VOO?.larga();Promise.resolve(G.irAte(m.p,m.nome)).then(()=>pergunta(k))}

// ---------- colegas na tela
function membro(v,novo){const k=v.key,d=v.val();if(k==eu?.uid)return;let m=M.get(k);if(!m){const us=new Set([...M.values()].map(m=>m.cor));m={k,mudo:!!mudos[k],cor:CORES.find(c=>!us.has(c))||CORES[0],p:null,g:null,tipo:'',x:0,z:0,y:0,a:0,vis:false};M.set(k,m);toast(['L',d.nome+' está na turma!'],3000);nota(784);nota(988,.1,.2)}
 else if(m.saiu){clearTimeout(m.saiu);m.saiu=0}else if(d.ult&&d.ult!=m.ult&&ID.has(d.ult))toast(['R',`${d.nome} visitou: ${ID.get(d.ult).n}.`],3500);
 if(m.nome!=d.nome){m.nome=d.nome;if(m.pl){S.remove(m.pl);m.pl.material.map.dispose();m.pl.material.dispose()}m.pl=new T.Sprite(new T.SpriteMaterial({map:letreiro(d.nome,4,1,'#ffffff',m.cor,null,110),fog:false,depthTest:false}));m.pl.renderOrder=20;m.pl.visible=false;S.add(m.pl)}
 m.ult=d.ult;m.lug=d.lug||0;m.carro=CARROS.some(c=>c.id==d.carro)?d.carro:CARROS[0].id;turma();tela()}
// guarda as últimas posições com a hora estimada do envio (uma a cada 0,25 s), para desenhar o caminho sem trancos
const ATRASO=.38;function posi(v){const m=M.get(v.key),p=v.val();if(!m||!p)return;const ag=performance.now()/1000,B=m.B??=[],u=B[B.length-1];let t=ag;if(u){const n=max(1,Math.round((ag-u.t)/.25));t=u.t+n*.25;t+=(ag-t)*.15;if(n>2)B.push({...u,v:0,t:t-.25});if(hypot(p.x-u.x,p.z-u.z)>90||p.m!=u.m)B.length=0}B.push({...p,t});while(B.length>8)B.shift();m.p=p}
const naHora=(B,t)=>{let i=B.length-1;while(i>0&&B[i].t>t)i--;const a=B[i],b=B[i+1];if(!b){const q=a.t<t?min(.5,t-a.t):0;return{...a,x:a.x-sin(a.a)*a.v*q,z:a.z-cos(a.a)*a.v*q}}const f=min(1,max(0,(t-a.t)/(b.t-a.t||1))),da=b.a-a.a,o={...a};for(const k of['x','y','z','v','d','p'])o[k]=lp(a[k],b[k],f);o.a=a.a+Math.atan2(sin(da),cos(da))*f;return o};
function gesto(v){const m=M.get(v.key),d=v.val();if(!m||!d||hora()-d.t>8000)return;if(d.g==9)return foi(m);if(!d.g){if(m.p&&hypot(m.p.x-est.x,m.p.z-est.z)<400)G.buzina(m.carro);return}if(FRASES[d.g]&&!m.mudo)fala(m,FRASES[d.g])}
function fala(m,t,voz){m.fr=t;nota(988,0,.12,.08);clearTimeout(m.tf);m.tf=setTimeout(()=>{m.fr='';turma()},9000);LOG.push({n:m.nome,c:m.cor,t,voz});if(LOG.length>40)LOG.shift();turma();conversa();if($('papoT').hidden)toast(['L',m.nome+': '+t],min(7000,2500+t.length*45))}
// os modelos voltam para uma reserva quando alguém sai ou troca de carro, em vez de serem refeitos
// m: 0 no carro; 1 e 2 Lobinho e Rocha voando, 3 e 4 a pé; do 5 em diante, os outros personagens (par = a pé)
const Q_=['L','R'],codM=(q,pe)=>{const i=Q_.indexOf(q);return i>=0?1+i+(pe?2:0):5+max(0,PERSONAGENS.findIndex(c=>c.id==q))*2+(pe?1:0)},quemM=m=>m<5?Q_[(m-1)%2]:PERSONAGENS[m-5>>1]?.id||'L',peM=m=>m<5?m>2:!(m&1);
const RES={};const pega=t=>{let g=(RES[t]??=[]).pop();if(!g){if(t.startsWith('voa'))g=G.VOO.voador(t.slice(3));else{g=CARROS.find(c=>c.id==t).faz();S.add(g);for(const v of g.userData.vagoes||[])S.add(v)}}g.visible=true;for(const v of g.userData.vagoes||[]){v.visible=true;v.userData.x=undefined}return g};
function esconde(m){if(m.g){m.g.visible=false;for(const v of m.g.userData.vagoes||[])v.visible=false;RES[m.tipo].push(m.g);m.g=null;m.tipo=''}if(m.pl)m.pl.visible=false}
function solta(m){esconde(m);clearTimeout(m.tf);clearTimeout(m.saiu);if(m.pl){S.remove(m.pl);m.pl.material.map.dispose();m.pl.material.dispose()}}
// ---------- voar junto: no voo, o campo p da posição diz quem a pessoa está seguindo e de que lado (número do amigo x 10 + lugar)
const nu=u=>{let h=7;for(const c of u)h=(h*31+c.charCodeAt(0))%997;return h+1},codP=m=>m.p?.m?Math.round(m.p.p)||0:0;
// quem o amigo segue: 'eu', outro amigo ou null
const guiaDe=m=>{const c=codP(m);if(!c)return null;const n=Math.floor(c/10);return eu&&n==nu(eu.uid)?'eu':[...M.values()].find(o=>o!=m&&nu(o.k)==n)||null};
const vemComigo=m=>{for(let i=0,o=m;i<8&&o;i++){o=guiaDe(o);if(o=='eu')return true}return false};
const lugarDe=k=>{const us=new Set([...M.values()].filter(m=>m.k!=k&&guiaDe(m)?.k==k).map(m=>codP(m)%10));let i=0;while(us.has(i)&&i<7)i++;return i};
function seguir(k){const m=M.get(k),V=G.VOO?.V;$('junto').hidden=true;if(!m||!V)return;if(!m.p?.m)return toast(['L',m.nome+' não está voando agora.'],3000);if(vemComigo(m))return toast(['L',m.nome+' já está voando com você. Pode ir que '+m.nome+' vai junto!'],3500);if(COR_())return;
 const perto=G.voa&&hypot(m.p.x-est.x,m.p.z-est.z)<700;const vai=()=>{if(!G.voa||!M.get(k)?.p?.m)return;G.VOO.segue(k,lugarDe(k));toast(['L','Seguindo '+m.nome+', lado a lado! Para voar sozinho, toque em Voar livre.'],3800);juntos()};if(perto)vai();else Promise.resolve(G.irAte(m.p,m.nome,true)).then(vai)}
function voaLivre(){$('junto').hidden=true;if(G.VOO?.V.seg){G.VOO.larga();toast(['L','Voo livre! Agora você vai para onde quiser.'],2500)}juntos()}
const COR_=()=>G.COR()?.on;let pergK=null,tPer=0;
// pergunta uma vez, quando a pessoa chega voando perto de um amigo que já voa
function pergunta(k){const m=M.get(k);if(!m?.p?.m||!G.voa||G.VOO.V.seg||vemComigo(m))return;pergK=k;$('juTxt').textContent=m.nome+' está voando! Como você quer ir?';$('juSim').textContent='Seguir '+m.nome;$('junto').hidden=false;clearTimeout(tPer);tPer=setTimeout(()=>{$('junto').hidden=true},15000)}
$('juSim').onclick=()=>seguir(pergK);$('juNao').onclick=voaLivre;
let sigJ='';function juntos(){const V=G.VOO?.V,F=G.voa&&!COR_()?[...M.values()].filter(m=>m.p?.m):[];
 if(!G.voa)$('junto').hidden=true;
 if(V?.seg){const m=M.get(V.seg);if(!G.voa)G.VOO.larga();else if(!m||!m.p?.m){G.VOO.larga();toast(['L',(m?m.nome+' pousou e foi de carro.':'Seu amigo saiu da turma.')+' Agora você voa livre.'],3500)}
  else if(vemComigo(m)&&eu.uid<m.k){G.VOO.larga()} // os dois tocaram em Seguir ao mesmo tempo: um guia, o outro segue
  else{const s=V.slot,ch=[...M.values()].some(o=>o.k<eu.uid&&guiaDe(o)?.k==V.seg&&codP(o)%10==s);if(ch){V.slot=lugarDe(V.seg);V.erro=null}}}
 for(const m of M.values()){const c=guiaDe(m)=='eu';if(c&&!m.veio&&G.voa){toast(['L',m.nome+' está voando com você, lado a lado!'],3500);if(pergK==m.k)$('junto').hidden=true}m.veio=c}
 const sig=JSON.stringify([F.map(m=>[m.k,m.nome,vemComigo(m)]),V?.seg||'']);if(sig==sigJ)return;sigJ=sig;$('vJunto').hidden=!F.length;if(!F.length)return;
 const b=(t,f,on)=>{const x=el('button','',t);x.type='button';x.setAttribute('aria-pressed',!!on);G.VOO.toca2(x,()=>{x.blur();f()});return x};
 $('vJunto').replaceChildren(...F.map(m=>{if(!vemComigo(m))return b((V.seg==m.k?'Seguindo ':'Seguir ')+m.nome,()=>seguir(m.k),V.seg==m.k);return el('p','',m.nome+' vai com você')}),...F.some(m=>!vemComigo(m))?[b('Voar livre',voaLivre,!V.seg)]:[])}
setInterval(juntos,400);
function quadro(dt,t){if(!M.size)return;const ag=performance.now()/1000;for(const m of M.values()){if(!m.p){if(m.g)esconde(m);continue}const p=naHora(m.B,ag-ATRASO);m.o={k:m.k,carro:m.carro,x:p.x,z:p.z,y:p.y,a:p.a,v:p.v,m:p.m};
  // dois carros no mesmo lugar: o do amigo aparece ao lado, e os dois ficam visíveis
  let al=0;if(!p.m&&!G.voa){const ex=est.x-p.x,ez=est.z-p.z,lo=abs(ex*-sin(p.a)+ez*-cos(p.a)),la=ex*cos(p.a)-ez*sin(p.a),K=abs(la);if(lo<5.5&&K<2&&abs(p.y-est.y)<3)al=(K>.5?-Math.sign(la):eu.uid<m.k?1:-1)*(2.3-K)}m.al=lp(m.al||0,al,min(1,dt*7));
  const X=p.x+cos(p.a)*m.al,Z=p.z-sin(p.a)*m.al,d=hypot(X-est.x,Z-est.z),f=min(1,dt*14);if(!m.g||hypot(X-m.x,Z-m.z)>60){m.x=X;m.z=Z;m.y=p.y;m.a=p.a}else{m.x=lp(m.x,X,f);m.z=lp(m.z,Z,f);m.y=lp(m.y,p.y,f);const da=p.a-m.a;m.a+=Math.atan2(sin(da),cos(da))*f}
  // quem segue alguém aparece sempre ao lado dessa pessoa, sem o atraso da internet
  const gu=p.m&&guiaDe(m),pg=p.m&&peM(p.m);let b=null;if(gu=='eu'){const V=G.VOO?.V;if(G.voa&&V.pe!=1&&!!V.pe==pg)b={x:est.x,z:est.z,y:V.y,a:est.a,v:est.v,d:est.dir}}else if(gu&&gu.g&&peM(gu.p.m)==pg)b={x:gu.x,z:gu.z,y:gu.y,a:gu.a,v:gu.o?.v||0,d:gu.o?.d||0};
  if(b){const l=G.VOO.lado(codP(m)%10,pg),x=b.x+cos(b.a)*l,z=b.z-sin(b.a)*l;if(pg&&G.VOO.teto(x,z,.9))b=null;else{const y=pg?0:max(b.y+REL.H(b.x,b.z)-REL.H(x,z),G.VOO.teto(x,z)+1.5),e=m.er??=[m.x-x,m.z-z,m.y-y];if(hypot(e[0],e[1])>400)e[0]=e[1]=0;const q=Math.exp(-dt*3);for(let i=0;i<3;i++)e[i]*=q;m.x=x+e[0];m.z=z+e[1];m.y=y+e[2];m.a=b.a;p.v=b.v;p.d=b.d}}if(!b)m.er=null;if(p.m)Object.assign(m.o,{x:m.x,z:m.z,y:m.y,a:m.a,v:p.v,d:p.d,comigo:gu=='eu'});
  if(d>1600&&!b){if(m.g)esconde(m);continue}
  const tipo=p.m?'voa'+quemM(p.m):m.carro;if(tipo!=m.tipo){esconde(m);m.g=pega(tipo);m.tipo=tipo}const g=m.g,u=g.userData;
  const sb=p.m?0:G.VI.sobre(m.x,m.z,m.y,m.a)[0];g.position.set(m.x,m.y+sb,m.z);if(p.m){const pe=peM(p.m);u.modo(pe);g.rotation.set(0,m.a,0);if(pe)u.chao(t,p.v);else{g.rotateX(p.v<20?.45*(1-p.v/20):-(p.v-42)*.004);g.rotateZ(p.d*.62);u.anda(t,p.v)}}
  else{g.rotation.set(p.p,m.a,0,'YXZ');for(const c of[g,...u.vagoes||[]])c.userData.rodas.forEach(r=>{r.rotation.order='YXZ';r.rotation.x-=p.v*dt/c.userData.r;if(r.userData.vira)r.rotation.y=p.d*.45});if(u.vagoes)G.vagoes(m,g,u.vagoes);u.anima?.(t,p.v)}
  const e=max(.5,min(d,700)/34);m.pl.visible=true;m.pl.position.set(m.x,m.y+(p.m?3.4:m.carro=='bombeiro'||m.carro=='furacao'?4.6:3)+e*.8,m.z);m.pl.scale.set(4.4*e,1.1*e,1)}}
function depois(dt){const V=G.VOO?.V;if(!V?.seg)return;const m=M.get(V.seg);if(m?.p?.m&&m.g)G.VOO.aoLado(dt,{x:m.x,z:m.z,y:m.y,a:m.a,v:m.o.v,d:m.o.d,pe:peM(m.p.m)});else if(m?.p?.m&&hypot(m.p.x-est.x,m.p.z-est.z)>1500)G.VOO.larga()}
// bolinhas no mapa pequeno (borda=true prende na beirada quem está longe) e no mapa grande
function mapa(c,e,borda,giro=0){for(const m of M.values()){if(!m.p)continue;let x=m.p.x-est.x,z=m.p.z-est.z;if(borda){const d=hypot(x,z)*e;if(d>122){x*=122/d;z*=122/d}}c.save();c.translate(est.x+x,est.z+z);c.rotate(-giro);c.scale(1/e,1/e);c.beginPath();c.arc(0,0,15,0,7);c.fillStyle=m.cor;c.fill();c.lineWidth=4;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.font='18px "Lilita One",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(m.nome[0].toUpperCase(),0,1);if(!borda){c.font='17px "Lilita One",sans-serif';c.lineWidth=5;c.strokeText(m.nome,0,-28);c.fillStyle=m.cor;c.fillText(m.nome,0,-28)}c.restore()}}

// ---------- manda a própria posição 4 vezes por segundo, só quando muda
let ant='';setInterval(()=>{if(!sala||!ligado||!perfil||entrando||!G.rodando)return;const n=(v,c=100)=>Math.round(v*c)/c||0,o=G.VOO?.V,vo=G.voa,m=vo?codM(o.quem,o.pe==2):0,P={x:n(est.x),z:n(est.z),y:n(vo?o.y:est.y),a:n(Math.atan2(sin(est.a),cos(est.a))),v:n(G.movendo?est.v:0,10),d:n(est.dir),p:vo?o.seg&&o.junto&&M.has(o.seg)?nu(o.seg)*10+o.slot:0:n(est.py),m},s=JSON.stringify(P);if(s!=ant){ant=s;ref(`salas/${sala}/pos/${eu.uid}`).set(P).catch(()=>{ant=''})}},250);
setInterval(()=>{if(sala&&!$('turma').hidden)dist()},700);
const manda_g=g=>{if(sala&&ligado)ref(`salas/${sala}/gestos/${eu.uid}`).set({g,t:AGORA()}).catch(()=>{})};
const km=p=>{const d=hypot(p.x-est.x,p.z-est.z);return d<950?Math.round(d/10)*10+' m':(d/1000).toFixed(1).replace('.',',')+' km'};
function turma(){const b=$('turma');b.hidden=!sala;if(!sala)return;$('tLista').replaceChildren(...[...M.values()].map(m=>{const r=bt('',()=>{r.blur();irAte(m.k)});r.dataset.k=m.k;r.setAttribute('aria-label','Ir até '+m.nome);const n=el('b','',m.nome);r.style.setProperty('--c',m.cor);r.append(n,el('span','',''));if(m.fr)r.append(el('em','',m.fr));return r}));$('tVazia').hidden=M.size>0;dist()}
function dist(){for(const r of $('tLista').children){const m=M.get(r.dataset.k);if(m)r.children[1].textContent=m.saiu?'sem sinal':m.p?km(m.p):'chegando'}}
$('frases').replaceChildren(...FRASES.slice(1).map((f,i)=>bt(f,()=>{manda_g(i+1);minha(f);abreConversa(false)})));$('tSai').onclick=()=>sai();

// ---------- conversa da turma: texto e áudio curto
const LOG=[],SEM='A conversa ainda não foi liberada no servidor. Use as frases prontas.';let gr=null,ca=null,mudos={};try{mudos=JSON.parse(localStorage.getItem('role-goiania-mudos'))||{}}catch(e){}
const minha=(t,voz)=>{LOG.push({n:'Você',c:'#1c2f63',t,voz});if(LOG.length>40)LOG.shift();conversa()};
function abreConversa(v){if(v&&!sala)return;$('papoT').hidden=!v;if(v){G.solta();$('tFala').blur();conversa();if(matchMedia('(pointer:fine)').matches)$('cTxt').focus({preventScroll:true})}else document.activeElement?.blur()}
function conversa(){if($('papoT').hidden)return;const L=$('cLog');L.replaceChildren(...LOG.length?LOG.map(l=>{const p=el('p');const b=el('b','',l.n+': ');b.style.color=l.c;p.append(b,l.t);if(l.voz)p.append(bt('Ouvir',()=>toca(l.voz)));return p}):[el('p','mi','Só quem está na turma lê e ouve. As mensagens somem quando você sai.')]);L.scrollTop=1e6;
 $('cMudo').replaceChildren(...[...M.values()].map(m=>{const b=bt((m.mudo?'Voltar a ouvir ':'Silenciar ')+m.nome,()=>{m.mudo=!m.mudo;CH.silencia(m.k,m.mudo);if(m.mudo)mudos[m.k]=1;else delete mudos[m.k];try{localStorage.setItem('role-goiania-mudos',JSON.stringify(mudos))}catch(e){}conversa()});b.setAttribute('aria-pressed',!!m.mudo);return b}))}
const poeMsg=(c,v)=>{const r=ref(`salas/${sala}/${c}/${eu.uid}`);return r.set({...v,t:AGORA()}).then(()=>{clearTimeout(poeMsg[c]);poeMsg[c]=setTimeout(()=>r.remove().catch(()=>{}),15000);return true},e=>{toast(['R',nega(e)?SEM:'Não consegui mandar. Confira a internet.'],3500);return false})};
async function mandaTexto(t){t=t.replace(/[\p{C}]/gu,' ').replace(/\s+/g,' ').trim().slice(0,120);if(!t||!sala||!ligado)return false;if(!await poeMsg('chat',{x:t}))return false;minha(t);return true}
function recebe(v){const m=M.get(v.key),d=v.val();if(!m||!d||m.mudo||hora()-d.t>12000)return;if(d.x)return fala(m,String(d.x).slice(0,120));if(d.d){fala(m,'mandou um áudio',d.d);if(!G.mudo)toca(d.d)}}
// áudio: 12 mil amostras por segundo em ADPCM (4 bits), que toca em qualquer aparelho. 10 s dão uns 80 KB
const TX_=12000,PASSO=Array.from({length:89},(_,i)=>min(32767,Math.round(7*1.1**i))),IND=[-1,-1,-1,-1,2,4,6,8];
const adp=(y=0,i=0)=>{return{get est(){return[y,i]},poe(n){const s=PASSO[i];let d=s>>3;if(n&4)d+=s;if(n&2)d+=s>>1;if(n&1)d+=s>>2;y=max(-32768,min(32767,n&8?y-d:y+d));i=max(0,min(88,i+IND[n&7]));return y},cod(x){const s=PASSO[i];let d=x-y,n=0;if(d<0){n=8;d=-d}if(d>=s){n|=4;d-=s}if(d>=s>>1){n|=2;d-=s>>1}if(d>=s>>2)n|=1;this.poe(n);return n}}};
function aperta(l,tx){const n=Math.floor(l.length*TX_/tx),o=new Float32Array(n);let pk=.02;for(let i=0;i<n;i++){const a=Math.floor(i*tx/TX_),b=max(a+1,Math.floor((i+1)*tx/TX_));let s=0;for(let k=a;k<b;k++)s+=l[k]||0;o[i]=s/(b-a);pk=max(pk,abs(o[i]))}const g=min(6,.9/pk)*32767,c=adp();let t='';for(let i=0;i<n;i+=2)t+=String.fromCharCode(c.cod(o[i]*g)|c.cod((o[i+1]||0)*g)<<4);return btoa(t)}
function abreAudio(s){const b=atob(s),c=adp(),o=new Float32Array(b.length*2);for(let i=0;i<b.length;i++){const k=b.charCodeAt(i);o[i*2]=c.poe(k&15)/32768;o[i*2+1]=c.poe(k>>4)/32768}return o}
const som=()=>{ca??=new(window.AudioContext||window.webkitAudioContext)();if(ca.state!='running')ca.resume().catch(()=>{});return ca};let livreEm=0;
function toca(s){try{const c=som(),o=abreAudio(s),b=c.createBuffer(1,o.length,TX_),q=c.createBufferSource();b.copyToChannel(o,0);q.buffer=b;q.connect(c.destination);livreEm=max(livreEm,c.currentTime);q.start(livreEm);livreEm+=b.duration+.15}catch(e){}}
addEventListener('pointerdown',()=>{if(sala)som()});
// um toque começa a gravar; outro (ou 10 s) manda
const botVoz=t=>{for(const i of['tVoz','cVoz']){$(i).textContent=t||'Voz';$(i).classList.toggle('grava',!!t)}};
async function grava(){if(gr)return para(true);if(!sala)return;if(!navigator.mediaDevices?.getUserMedia)return toast(['R','Este navegador não deixa usar o microfone.'],3500);const g=gr={l:[],n:0};botVoz('Abrindo…');
 try{g.s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){if(gr==g)gr=null;botVoz();return toast(['R',e.name=='NotAllowedError'?'Para falar, libere o microfone para este site no navegador.':'Não encontrei o microfone.'],4500)}
 if(gr!=g)return g.s.getTracks().forEach(t=>t.stop());const c=g.c=new(window.AudioContext||window.webkitAudioContext)();c.resume().catch(()=>{});g.p=c.createScriptProcessor(4096,1,1);g.p.onaudioprocess=e=>{const d=new Float32Array(e.inputBuffer.getChannelData(0));g.l.push(d);g.n+=d.length;if(gr==g){const s=g.n/c.sampleRate;if(s>=10)para(true);else botVoz('Mandar '+Math.ceil(10-s))}};c.createMediaStreamSource(g.s).connect(g.p);g.p.connect(c.destination);botVoz('Mandar 10');nota(880,0,.08,.1)}
async function para(manda){const g=gr;if(!g)return;gr=null;botVoz();g.s?.getTracks().forEach(t=>t.stop());if(!g.c)return;const tx=g.c.sampleRate;g.p.disconnect();g.c.close().catch(()=>{});if(!manda||!sala)return;if(g.n<tx*.4)return toast(['L','Áudio muito curto. Toque em Voz, fale e toque em Mandar.'],3500);const l=new Float32Array(g.n);let k=0;for(const d of g.l){l.set(d,k);k+=d.length}const s=aperta(l.subarray(0,tx*10),tx);if(await poeMsg('voz',{d:s}))minha('áudio enviado',s)}
const CH=montaChamada({ref,AGORA,hora,ouve,nega,M,el,$,toast,nota,som,adp,TX_,tela,sala:()=>sala,eu:()=>eu?.uid,ligado:()=>ligado,emulador:NUVEM.emulador});
$('tFala').onclick=()=>abreConversa($('papoT').hidden);$('cFecha').onclick=()=>abreConversa(false);$('tVoz').onclick=$('cVoz').onclick=e=>{e.currentTarget.blur();grava()};
$('cForm').onsubmit=async e=>{e.preventDefault();const i=$('cTxt'),t=i.value;i.value='';if(!await mandaTexto(t))i.value=i.value||t};
addEventListener('keydown',e=>{if(e.code=='Escape'&&!$('papoT').hidden)return abreConversa(false);if(!sala||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName=='INPUT'||!G.movendo)return;if(e.code=='KeyT'){e.preventDefault();abreConversa(true)}if(e.code=='KeyB'&&!CH.on)grava()});

// ---------- painel
let editando=false,certeza='';const cert=(k,t,f,c='')=>bt(certeza==k?'Tem certeza?':t,()=>{if(certeza==k){certeza='';f()}else{certeza=k;tela()}},c+(certeza==k?' certeza':''));
let tT=0;function tela(){if(tT)return;tT=requestAnimationFrame(()=>{tT=0;desenha()})}
function desenha(){const n=Object.keys(PED).length;for(const i of['bAm','iAm']){$(i).textContent=n?`Amigos (${n})`:'Amigos';$(i).classList.toggle('tem',n>0)}if($('amigos').hidden)return;
 const C=$('amCorpo'),foco=document.activeElement,cod=$('amCod')?.value,nom=$('amNome')?.value,fid=C.contains(foco)&&foco.id,L=[];const P=(t,c)=>L.push(el('p',c,t));
 if(erroCarga){P('Não consegui carregar os amigos. Confira a internet.');L.push(bt('Tentar de novo',baixa))}
 else if(!au||eu&&perfil===undefined&&!aviso)P('Carregando…');
 else if(!eu){P('Entre com sua conta Google para adicionar amigos e passear com eles na mesma cidade.');const b=bt('Entrar com Google',entra,'google');b.disabled=ocup;L.push(b);P('O jogo guarda sua conta Google (nome e e-mail) só para reconhecer você. Os outros jogadores veem apenas o apelido que você escolher. Se você é menor de idade, peça a um responsável antes de entrar. Na turma dá para conversar por texto e voz: aceite só amigos que você conhece.','mi')}
 else if(!perfil||editando){const f=el('form'),i=el('input');i.id='amNome';i.maxLength=16;i.autocomplete='off';i.value=nom??perfil?.nome??limpaNome((eu.displayName||'').split(' ')[0]);const l=el('label','','Como seus amigos vão ver você?');l.htmlFor='amNome';const b=el('button','','Salvar apelido');b.disabled=ocup;f.append(l,i,b);f.onsubmit=e=>{e.preventDefault();salvaNome(i.value)};L.push(f);P('Use um apelido, sem sobrenome.','mi')}
 else{if(!ligado)P('Sem conexão. Tentando de novo…','av');const k=el('div','cod'),kt=el('div');kt.append(el('span','','Seu código de amigo'),el('b','',perfil.codigo));k.append(kt,bt('Mandar link',convida));L.push(k);
  const f=el('form','add'),i=el('input');i.id='amCod';i.maxLength=8;i.placeholder='Código do amigo';i.setAttribute('aria-label','Código do amigo');i.autocomplete='off';i.autocapitalize='characters';i.value=cod??pedeCod;const b=el('button','','Adicionar');b.disabled=ocup;f.append(i,b);f.onsubmit=e=>{e.preventDefault();const v=i.value;i.value='';pede(v)};L.push(f);
  const li=(nome,sub,...bs)=>{const r=el('li'),d=el('div');d.append(el('b','',nome),el('span','',sub));r.append(d,...bs);return r},ul=(t,x)=>{const u=el('ul');u.append(...x);L.push(el('h3','',t),u)};
  if(n)ul('Pedidos de amizade',Object.entries(PED).map(([k,p])=>li(p.nome,'quer ser seu amigo',bt('Aceitar',()=>aceitaJunto(k)),bt('Recusar',()=>recusa(k),'cl'),cert('b'+k,'Bloquear',()=>recusa(k,true),'cl'))));
  if(sala){const d=el('div','cod');d.append(el('span','',M.size?`Você está na turma com ${[...M.values()].map(m=>m.nome).join(', ')}.`:'Sua turma está aberta. Chame alguém!'),bt('Fazer uma corrida',()=>{G.fecha();G.abreCorrida()}),bt('Sair da turma',sai,'cl'));L.push(d)}
  const A=Object.keys(AM).filter(k=>PF[k]).sort((a,b)=>!!ON[b]-!!ON[a]||(PF[b].pts||0)-(PF[a].pts||0));
  if(A.length)ul('Meus amigos',A.map(k=>{const p=PF[k],o=ON[k],s=o?.sala,b=[];if(M.has(k))b.push(bt('Ir até',()=>{G.fecha();G.comeca();vaiQuando(k)}));else if(o){if(s&&s!=sala&&(AM[s]||s==eu.uid))b.push(bt('Entrar',async()=>{if(await entraSala(s)){G.fecha();G.comeca();vaiQuando(k)}}));b.push(bt('Chamar',()=>chama(k),b.length?'cl':''))}b.push(cert('d'+k,'Remover',()=>desfaz(k),'cl'));const r=li(p.nome,`${o?s?'em uma turma':'jogando agora':'fora do jogo'} · ${p.pts||0} pontos, ${p.lug||0} lugares`,...b);r.classList.toggle('on',!!o);return r}));else P('Você ainda não tem amigos aqui. Mande seu código para alguém!');
  const r=el('div','pe');r.append(bt('Mudar apelido',()=>{editando=true;tela()},'cl'),bt('Sair da conta',saiConta,'cl'),cert('apaga','Apagar conta',apaga,'cl'));L.push(r)}
 if(aviso){const a=el('p','av',aviso);a.setAttribute('role','status');L.unshift(a)}C.replaceChildren(...L);if(fid)$(fid)?.focus({preventScroll:true})}
$('iAm').hidden=$('bAm').hidden=false;document.body.classList.add('social');$('iAm').onclick=$('bAm').onclick=()=>G.abre();$('amFecha').onclick=()=>G.fecha();
let salvo=false;try{salvo=!!localStorage.getItem(CONTA)}catch(e){}if(salvo)baixa();if(pedeCod)setTimeout(()=>G.abre(),0);
return{convida,get pronto(){return!!(eu&&perfil&&ligado)},async abreTurma(){return!!perfil&&ligado&&(!!sala||await entraSala(eu.uid))},pedidoTela,M,hora,agora:AGORA,get sala(){return sala},poe:(c,v)=>ref(`salas/${sala}/${c}/${eu.uid}`).set(v),poeSala:(c,v)=>ref(`salas/${sala}/${c}`).set(v),quadro,mapa,placar,abriu(){aviso=certeza='';editando=false;$('pedido').hidden=true;tela();if(!au)baixa()},buzina(){manda_g(0)},depois,pergunta(){const m=[...M.values()].find(m=>m.p?.m);if(m)pergunta(m.k)},trocou(){if(sala&&perfil)ref(`salas/${sala}/membros/${eu.uid}`).set(ficha()).catch(()=>{})},visitou(id){ult=id;placar()},colegas(){const o=[];for(const m of M.values())if(m.o&&!m.o.m&&m.g)o.push(m.o);return o},noAr(){const o=[];for(const m of M.values())if(m.o?.m&&m.g)o.push({...m.o,pe:peM(m.o.m)});return o},get eu(){return eu?.uid},get conta(){return eu},prepara:baixa,async entrar(){await baixa();if(!au)return'Sem internet para entrar. Tente de novo.';await entra();return aviso},async sairConta(){if(au){await sai();await au.signOut()}},get perto(){return M.size>0},get teste(){return{sai,au,fb,db,M,sala,eu,perfil,AM,PED,ON,CV,entraSala,LOG,aperta,abreAudio,poeMsg,mandaTexto,CH}}}}
