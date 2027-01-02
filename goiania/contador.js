// Contador de acessos (Google Analytics do projeto role-em-goiania). Só conta no site de verdade, nunca em teste no computador.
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
bt.onclick=()=>{fora=!fora;try{fora?localStorage[CH]='1':delete localStorage[CH]}catch(e){}liga();mostra()};mostra();
if(document.readyState=='complete')liga();else addEventListener('load',liga)}
