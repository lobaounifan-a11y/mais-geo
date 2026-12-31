/* Contador do topo: números do canal (canal.js) e visitas ao site.
   A visita conta uma vez por aba aberta. O total fica no Abacus, serviço gratuito.
   Fora do site publicado (teste no computador), só lê o total, sem somar. */
{
const VISITAS='https://abacus.jasoncameron.dev/',CHAVE='mais-geo-proflobao/visitas';
const cx=document.getElementById('contador'),nota=(n,t)=>{const d=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=t;b.textContent=n;d.append(a,b);cx.append(d)};
nota(CANAL.inscritos,'inscritos no canal');nota(CANAL.videos,'vídeos no YouTube');nota(CANAL.visualizacoes,'visualizações no canal');
let ja=false;try{ja=!!sessionStorage.getItem('visita')}catch{}
const noAr=/(^|\.)(maisgeo|proflobao)\.com\.br$|^lobaounifan-a11y\.github\.io$/.test(location.hostname);
fetch(VISITAS+(noAr&&!ja?'hit/':'get/')+CHAVE).then(r=>r.ok?r.json():Promise.reject()).then(j=>{if(!Number.isFinite(j.value))return;try{if(noAr)sessionStorage.setItem('visita','1')}catch{}nota(j.value.toLocaleString('pt-BR'),j.value==1?'visita ao site':'visitas ao site')}).catch(()=>{});
}
