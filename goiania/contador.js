// Contador de acessos. O número da capa vem de numeros.js; os detalhes vão para o Google Analytics (Google Analytics do projeto role-em-goiania). Só conta no site de verdade, nunca em teste no computador.
// Sem anúncios, sem nome, e-mail ou apelido: vai a visita e quais botões principais foram usados. Quem toca em "Não contar" fica de fora.
{const ID='G-DPJF9BF250',CH='role-goiania-sem-contar',le=()=>{try{return localStorage[CH]=='1'}catch(e){return false}};let fora=le(),ligado=false;
const site=/(^|\.)maisgeo\.com\.br$/.test(location.hostname);
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
// o endereço vai limpo: código de turma e de amigo não sai daqui, só a origem da divulgação (utm)
const limpo=()=>{const q=new URLSearchParams;for(const[k,v]of new URLSearchParams(location.search))if(/^utm_(source|medium|campaign|content)$/.test(k))q.set(k,v);const s=q.toString();return location.origin+location.pathname+(s?'?'+s:'')};
const liga=()=>{window['ga-disable-'+ID]=fora;if(ligado||fora||!site)return;ligado=true;
 gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());
 gtag('config',ID,{page_location:limpo(),page_title:'Rolê em Goiânia',allow_google_signals:false,allow_ad_personalization_signals:false});
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s)};
const conta=n=>{if(ligado&&!fora)gtag('event',n)};
const BOT={jogar:'clicou_jogar',rVoar:'clicou_voar',bLoja:'abriu_loja',bAm:'abriu_amigos',bGrava:'clicou_gravar'};
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&BOT[b.id])conta(BOT[b.id])},true);
const bt=document.getElementById('bConta'),mostra=()=>{bt.previousElementSibling.textContent=fora?'Sua visita não é contada.':'O jogo conta as visitas com o Google Analytics.';bt.textContent=fora?'Voltar a contar':'Não contar'};
// contador que aparece na capa (numeros.js): visitas, hoje e jogando agora. Atualiza a cada 30 s
const cx=document.getElementById('numeros'),N={},n=(v,um,x)=>{const b=document.createElement('span'),f=document.createElement('b');f.textContent=v.toLocaleString('pt-BR');b.append(f,' '+(v==1?um:x));return b};
const pinta=()=>{const L=[];if(N.tot)L.push(n(N.tot,'visita','visitas'));if(N.hoje)L.push(n(N.hoje,'hoje','hoje'));if(N.agora)L.push(n(N.agora,'jogando agora','jogando agora'));cx.replaceChildren(...L);cx.hidden=!L.length};
const poe=(k,v)=>{if(v!=null)N[k]=v;pinta()};let ant=null,visitou=false;
const visita=async()=>{let ja=visitou;try{ja=ja||!!sessionStorage.getItem('role-visita')}catch(e){}const f=!fora&&!ja?NUM.soma:NUM.le;if(!fora){visitou=true;try{sessionStorage.setItem('role-visita','1')}catch(e){}}
 const[a,b]=await Promise.all([f('visitas'),f(NUM.dia())]);poe('tot',a);poe('hoje',b)};
const pulso=async()=>{if(document.hidden){ant=null;return}const v=await(fora?NUM.le:NUM.soma)('pulso'),t=Date.now();if(v==null){ant=null;return}if(ant&&t-ant.t<NUM.PULSO*1.6)poe('agora',NUM.abas(ant,{v,t}));ant={v,t};
 if(!document.getElementById('inicio').hidden){poe('tot',await NUM.le('visitas'));poe('hoje',await NUM.le(NUM.dia()))}};
visita();pulso();setInterval(pulso,NUM.PULSO);
// conta Google: soma uma vez por conta em cada aparelho. A conta fica anotada só no próprio aparelho
addEventListener('role-google',e=>{if(fora||!NUM.site)return;const K='role-goiania-google';let L=[];try{L=JSON.parse(localStorage[K]||'[]')}catch(e){}if(L.includes(e.detail))return;
 NUM.soma('google').then(v=>{if(v!=null)try{localStorage[K]=JSON.stringify([...L,e.detail])}catch(e){}})});
bt.onclick=()=>{fora=!fora;try{fora?localStorage[CH]='1':delete localStorage[CH]}catch(e){}liga();mostra()};mostra();
if(document.readyState=='complete')liga();else addEventListener('load',liga)}
