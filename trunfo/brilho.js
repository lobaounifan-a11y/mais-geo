/* Texturas, inclinação das cartas e partículas do Trunfo. O jogo funciona igual sem este arquivo. */
const BRILHO=(()=>{
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,raiz=document.documentElement;
/* a mesma textura de ruído com normal map dos outros jogos, em tamanho de papel */
const textura=(nome,lado,alfa,sx,sy)=>{try{const c=document.createElement('canvas');c.width=c.height=lado;const g=c.getContext('2d');g.globalAlpha=alfa;g.drawImage(LUZ.encosta(),0,0,lado*sx,lado*sy);c.toBlob(b=>b&&raiz.style.setProperty(nome,`url(${URL.createObjectURL(b)})`))}catch{}};
setTimeout(()=>{textura('--grao',256,.38,1,1);textura('--onda',256,.6,1,1)},60);
/* a carta inclina e o verniz segue o ponteiro */
let ativa=null;const solta=()=>{if(ativa)for(const p of['--rx','--ry','--mx','--my'])ativa.style.removeProperty(p);ativa=null};
if(!calmo){document.addEventListener('pointermove',e=>{const c=e.target.closest?.('.ct');if(c!==ativa)solta();if(!c)return;ativa=c;const r=c.getBoundingClientRect(),x=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),y=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height)),f=e.pointerType==='mouse'?1:.5;for(const[k,v]of[['--ry',(x-.5)*9*f+'deg'],['--rx',(.5-y)*6*f+'deg'],['--mx',x*100+'%'],['--my',y*100+'%']])c.style.setProperty(k,v)},{passive:true});
 for(const n of['pointerup','pointercancel','pointerleave'])document.addEventListener(n,e=>e.pointerType!=='mouse'&&solta())}
/* faíscas e papel picado; o desenho para quando acabam */
let cv,g,P=[],raf=0,ult=0;
const quadro=t=>{const dt=Math.min(.04,(t-ult)/1000);ult=t;const d=cv.width/innerWidth;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,innerWidth,innerHeight);P=P.filter(p=>(p.t-=dt)>0&&p.y<innerHeight+30);
 for(const p of P){p.vy+=620*dt;p.vx*=1-dt*1.1;p.vy*=1-dt*.9;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.g*dt;g.globalAlpha=Math.min(1,p.t*2);if(p.luz){g.globalCompositeOperation='lighter';const r=p.r*3,q=g.createRadialGradient(p.x,p.y,0,p.x,p.y,r);q.addColorStop(0,'#fff6cf');q.addColorStop(.3,'#ffc21aaa');q.addColorStop(1,'#ffc21a00');g.fillStyle=q;g.fillRect(p.x-r,p.y-r,r*2,r*2);g.globalCompositeOperation='source-over'}else{g.save();g.translate(p.x,p.y);g.rotate(p.a);g.scale(1,Math.cos(p.a*1.7));g.fillStyle=p.c;g.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);g.restore()}}
 g.globalAlpha=1;if(P.length)raf=requestAnimationFrame(quadro);else{raf=0;cv.hidden=true}};
const festa=(n=40,cor)=>{if(calmo)return;if(!cv){cv=document.body.appendChild(document.createElement('canvas'));cv.id='festa';cv.setAttribute('aria-hidden','true');g=cv.getContext('2d')}const d=Math.min(devicePixelRatio||1,1.5);cv.width=innerWidth*d;cv.height=innerHeight*d;cv.hidden=false;const K=[cor||'#f0b400','#e3262e','#17a34a','#25b5dc','#ffc21a'];
 for(let i=0;i<n;i++){const e=i%2;P.push({x:e?-10:innerWidth+10,y:innerHeight*.55,vx:(e?1:-1)*(200+Math.random()*innerWidth*.9),vy:-250-Math.random()*520,a:Math.random()*6,g:(Math.random()-.5)*14,r:4+Math.random()*5,t:1.3+Math.random()*1.1,c:K[i%K.length],luz:i%3===0})}
 if(!raf){ult=performance.now();raf=requestAnimationFrame(quadro)}};
return{festa,limpa(){P=[]}}})();
window.BRILHO=BRILHO;
