/* Botão de tela cheia do topo, igual em todas as páginas. O navegador sai da tela cheia ao trocar de página: guardamos a escolha e voltamos no primeiro toque. */
(()=>{
const D=document,R=D.documentElement,ent=R.requestFullscreen||R.webkitRequestFullscreen,sai=D.exitFullscreen||D.webkitExitFullscreen,em=()=>D.fullscreenElement||D.webkitFullscreenElement;
if(!ent)return; /* iPhone: o Safari não oferece tela cheia para páginas */
const tenta=(f,o)=>{try{f.call(o)?.catch?.(()=>{})}catch{}},mem=v=>{try{v?sessionStorage.setItem('tela-cheia',1):sessionStorage.removeItem('tela-cheia')}catch{}},quer=()=>{try{return sessionStorage.getItem('tela-cheia')}catch{}};
const css=D.createElement('style');css.textContent='.tcb{flex:none;display:inline-grid;grid-auto-flow:column;align-items:center;gap:8px;min-width:44px;min-height:44px;padding:4px 12px;border:0;border-radius:8px;background:#e9f1f4;color:#1d2a30;font:inherit;font-weight:800;cursor:pointer}.tcb:hover{background:#d5e4ea}.tcb svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.jb .tcb{background:#fff2;color:#fff;padding:0;place-content:center}.jb .tcb span{display:none}@media(max-width:820px){.tcb{padding:0;place-content:center}.tcb span{display:none}}@media(max-width:560px){.tp .w{gap:8px!important;width:calc(100% - 24px)}.tp img{height:34px!important;max-width:none}.tp nav a{padding:10px 6px!important;font-size:16.5px}.tp nav+.tcb{margin-left:0}}@media(max-width:430px){.tp .w:has(nav a:nth-child(4)){flex-wrap:wrap;justify-content:space-between;row-gap:2px!important}.tp nav:has(a:nth-child(4)){order:3;width:100%;margin:0;justify-content:space-between}.tp nav:has(a:nth-child(4)) a{padding-inline:8px!important;font-size:18px}}@media(max-width:340px){.tp img{height:26px!important}.tp nav:not(:has(a:nth-child(4))) a{padding-inline:4px!important;font-size:15.5px}}';D.head.append(css);
const bs=[];
const pinta=()=>bs.forEach(b=>{const c=!!em(),t=c?'Sair da tela cheia':'Tela cheia';b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${c?'M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6':'M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6'}"/></svg><span>${t}</span>`;b.setAttribute('aria-label',t);b.title=t});
const novo=()=>{const b=D.createElement('button');b.type='button';b.className='tcb';b.onclick=()=>{if(em()){mem(0);tenta(sai,D)}else tenta(ent,R)};bs.push(b);return b};
D.querySelector('.tp .w')?.append(novo());
D.querySelectorAll('[data-tela]').forEach(e=>e.replaceWith(novo()));pinta();
for(const n of['fullscreenchange','webkitfullscreenchange'])D.addEventListener(n,pinta);
/* link para outra página do site, na mesma aba */
D.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a&&em()&&a.target!=='_blank'&&a.origin===location.origin&&a.pathname!==location.pathname)mem(1)},true);
if(quer()){mem(0);D.addEventListener('click',e=>{if(!em()&&!e.target.closest?.('.tcb,a[href]'))tenta(ent,R);else if(e.target.closest?.('a[href]')&&!em())mem(1)},{once:true,capture:true})}
})();
