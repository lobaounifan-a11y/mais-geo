// Direção em trilho: o carro anda sozinho no centro da sua mão, nunca na contramão. Ele só vira quando a pessoa toca para um lado: sem toque segue reto, diminui perto da esquina para dar tempo e, se a rua acaba em outra, para e espera.
// O caminho é uma lista de pontos: P já está decidido; Q é o que vem depois da próxima esquina e muda a cada toque.
// Ângulos de curva: positivo = direita, negativo = esquerda.
function montaTrilho({E,NO,est,TR,VI,segs,arPerto,toast,$,limite,some,colegas,eu}){
const{hypot,max,min,abs,ceil,sin,cos,sqrt,sign,atan2,PI}=Math,cl=(x,a,b)=>min(b,max(a,x)),volta=a=>atan2(sin(a),cos(a));
const mao=e=>e.ow?e.w*.15:e.w<=11?e.w*.2:e.w/4,curva=(a,b)=>atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1]);
// ponto da mão certa na rua e, a s metros do começo, andando no sentido k
let centro=false;const ponto=(e,k,s)=>{const w=max(.05,min(5,s,e.T-s)),m=naRua(e,s),a=naRua(e,s-w),b=naRua(e,s+w),l=hypot(b.x-a.x,b.z-a.z)||1,ok=l>.02,dx=(ok?(b.x-a.x)/l:m.dx)*k,dz=(ok?(b.z-a.z)/l:m.dz)*k,o=centro?0:mao(e);return{x:(a.x+b.x+m.x*2)/4-dz*o,z:(a.z+b.z+m.z*2)/4+dx*o,y:altR(e,s),e,k,s,dx,dz}};
const fim=(e,k)=>k>0?e.b:e.a,sai=(e,k)=>{const r=naRua(e,k>0?.1:e.T-.1);return[r.dx*k,r.dz*k]},chega=(e,k)=>sai(e,-k).map(v=>-v);
// quanto cortar da ponta da rua para caber a curva
const folgaNo=(n,e)=>{let w=0;for(const[i]of NO[n].v)if(i!=e.i)w=max(w,E[i].w);return min(w?w/2+3:4.5,e.T*.45)};
const faixaDe=(e,k,s0,s1)=>{const o=[],L=abs(s1-s0),n=max(1,ceil(L/2));for(let i=0;i<=n;i++)o.push(ponto(e,k,s0+(s1-s0)*i/n));return o};
const arco=(a,b,f=.4)=>{const d=hypot(b.x-a.x,b.z-a.z),h=d*(a.dx*b.dx+a.dz*b.dz<-.5?max(f,.67):f),n=max(2,ceil(d/1.2)),o=[];for(let i=1;i<n;i++){const t=i/n,u=1-t,A=u*u*u,B=3*u*u*t,C=3*u*t*t,D=t*t*t,q=t<.5?a:b,X=q==a?a.s+((a.k>0?a.e.T:0)-a.s)*t*2:(b.k>0?0:b.e.T)+(b.s-(b.k>0?0:b.e.T))*(t*2-1);o.push({x:A*a.x+B*(a.x+a.dx*h)+C*(b.x-b.dx*h)+D*b.x,z:A*a.z+B*(a.z+a.dz*h)+C*(b.z-b.dz*h)+D*b.z,y:a.e==b.e?a.y+(b.y-a.y)*t:altR(q.e,X),e:q.e,k:q.k,s:cl(X,0,q.e.T)})}return o};
// ---------- rotatórias: volta fechada, sempre para a esquerda, sem quina
function rotatoria(e){if(e.rt!==undefined)return e.rt;e.rt=null;if(!e.ow)return null;const l=[e];let g=0,L=0,c=e;for(let n=0;n<24;n++){L+=c.T;for(let i=2;i<c.p.length;i++){const a=c.p[i-2],b=c.p[i-1],d=c.p[i],v=curva([b[0]-a[0],b[1]-a[1]],[d[0]-b[0],d[1]-b[1]]);if(abs(v)>1.1)return null;g+=v}
  let m=9,q=null;for(const[i,s]of NO[c.b].v){const f=E[i];if(f==c||!f.ow||s<0)continue;const v=curva(chega(c,1),sai(f,1));if(v<m&&v>-1.1){m=v;q=f}}if(!q||L>700)return null;g+=m;c=q;if(c==e)break;if(l.includes(c))return null;l.push(c)}
 if(c!=e||abs(g+2*PI)>.7)return null;const r={l,L};for(const f of l)f.rt=r;return r}
const livres=(n,e)=>NO[n].v.filter(([i,s])=>i!=e.i&&(s>0||!E[i].ow));
// ---------- estado
let P=[],Q=null,L=0,ix=0,cortes=[],arma=0,rt=null,ux=1e9,uz=0,preso=0,calma=0,lado=0,cola=false,avisou=false,ligado=true,av=0;
const rumo=(e,k)=>{const r=naRua(e,k>0?min(22,e.T*.8):e.T-min(22,e.T*.8)),n=NO[k>0?e.a:e.b],l=hypot(r.x-n.x,r.z-n.z)||1;return l>1?[(r.x-n.x)/l,(r.z-n.z)/l]:sai(e,k)};
// saídas da rotatória na ordem em que aparecem
const saidas=(e,r)=>{const o=[];let i=r.l.indexOf(e);for(let n=0;n<r.l.length;n++,i=(i+1)%r.l.length){const c=r.l[i];for(const[j,s]of livres(c.b,c))if(!r.l.includes(E[j]))o.push([j,s])}if(!o.length)for(const c of r.l)for(const[j,s]of NO[c.b].v)if(!r.l.includes(E[j]))o.push([j,s]);return o};
// qual rua pegar no fim desta: [rua, sentido, gastou o toque?]. null = não dá para seguir reto, precisa de um toque
// Com rota no GPS, tocar para o lado dela pega a rua certa mesmo quando há duas saídas para o mesmo lado. Num pedacinho de rua logo depois do toque, segue a rota sem pedir outro
function escolhe(e,k){if(!(rt&&e.rt)&&(arma||cola&&e.T<18)){const g=limite.via?.(e,k);if(g&&livres(fim(e,k),e).some(([i,s])=>E[i]==g[0]&&s==g[1])){if(!arma)return[g[0],g[1],false];const a0=arma;arma=0;const d=escolhe(e,k);arma=a0;if(!(d&&d[0]==g[0]&&d[1]==g[1])){const h=chega(e,k);if((sign(curva(h,rumo(g[0],g[1]))-(d?curva(h,rumo(d[0],d[1])):0))||1)==arma)return[g[0],g[1],true]}}}
 const n=fim(e,k);let op=livres(n,e);{const v=op.filter(([i,s])=>!E[i].ow||livres(fim(E[i],s),E[i]).length);if(v.length)op=v}if(!op.length){op=NO[n].v.filter(([i])=>i!=e.i);if(!arma)return null;if(!op.length)return[e,-k,true]}
 if(rt&&e.rt){for(const[j,s]of NO[n].v)if(rt.alvo&&rt.alvo[0]==j&&rt.alvo[1]==s)return[E[j],s,false];const c=op.find(([j])=>e.rt.l.includes(E[j]));if(c)return[E[c[0]],c[1],false]}
 if(op.length==1&&NO[n].v.length<3)return[E[op[0][0]],op[0][1],!!arma&&sign(curva(chega(e,k),rumo(...[E[op[0][0]],op[0][1]])))==arma&&abs(curva(chega(e,k),rumo(E[op[0][0]],op[0][1])))>.8];
 const h=chega(e,k),l=op.map(([j,s])=>({e:E[j],k:s,a:curva(h,rumo(E[j],s)),j}));
 const custo=o=>abs(o.a)-(o.e.n&&o.e.n==e.n?.3:0)+max(0,o.e.c-e.c)*.05;let r=l.reduce((a,b)=>custo(b)<custo(a)?b:a);
 if(arma){const v=l.filter(o=>o.a*arma>.12&&(o.a-r.a)*arma>.2||o.a*arma>.7).sort((a,b)=>abs(a.a*arma-1.4)-abs(b.a*arma-1.4))[0];if(v)return[v.e,v.k,true]}
 const reta=abs(r.a)<(r.e.n&&r.e.n==e.n?.85:.6); const g=l.find(o=>rotatoria(o.e));if(g&&!e.rt)return[g.e,g.k,false];
 if(!reta){if(!arma||contramao(n,e,h,arma))return null;const v=l.reduce((a,b)=>b.a*arma>a.a*arma?b:a);return[v.e,v.k,true]}
 return[r.e,r.k,false]}
const contramao=(n,e,h,a)=>NO[n].v.some(([i,s])=>{const v=E[i]!=e&&E[i].ow&&s<0?curva(h,rumo(E[i],s))*a:0;return v>.6&&v<2.5});
// saída da rotatória mais perto do lado pedido. Sem nenhuma por ali, dá a volta até a pessoa tocar
const alvoDe=(h,al,e,R)=>{const S=saidas(e,R);let m=9,v=null;for(const o of S){const a=abs(volta(curva(h,rumo(E[o[0]],o[1]))-al));if(a<m){m=a;v=o}}return{alvo:al||m<.95||S.length<2?v:null,S}};
const mede=(l,a)=>{for(let i=0;i<l.length;i++){const p=l[i],q=i?l[i-1]:a;p.l=q?q.l+hypot(p.x-q.x,p.z-q.z):0;p.c=0}const t=a?[a,...l]:l;for(let i=2;i<t.length-2;i++){const A=t[i-2],B=t[i],C=t[i+2],d=C.l-A.l;if(d>.5)B.c=abs(curva([B.x-A.x,B.z-A.z],[C.x-B.x,C.z-B.z]))*2/d}return l};
function planeja(){if(rt&&!rt.mao){const s=limite.saida?.(rt.S,P[P.length-1].e,P[P.length-1].k);if(s)rt.alvo=s}const u=P[P.length-1],n=fim(u.e,u.k),h=chega(u.e,u.k),a0=arma,da={},op={};for(const v of[-1,1]){arma=v;op[v]=escolhe(u.e,u.k);da[v]=u.e.rt&&rt?v>0:!!op[v]?.[2]}arma=a0;const q=escolhe(u.e,u.k);
 if(arma&&!q?.[2]&&!avisou&&!rt&&contramao(n,u.e,h,arma)){avisou=true;toast(['R',q?'Essa rua é contramão. Viro na próxima que der!':'Desse lado é contramão. Toque no outro lado!'],2600)}
 if(!q){arma=0;Q={espera:1,volta:livres(n,u.e).length<1,da,op,l:[],e:u.e,k:u.k};return mostra()}
 const[e,k,usa]=q,r=folgaNo(n,e),r2=folgaNo(fim(e,k),e),s0=k>0?r:e.T-r,s1=k>0?e.T-r2:r2,f=faixaDe(e,k,s0,s1);if(e==u.e){f[0].dx=-u.dx;f[0].dz=-u.dz}Q={e,k,usa,da,op,de:u,l:mede([...arco(u,f[0]),...f],u)};mostra()}
function confirma(){const{e,k,usa,de,da}=Q,era=de.e.rt&&rt;cola=usa||cola&&de.e.T<18;if(!usa&&!era&&(da[1]||da[-1]))calma=de.l+folgaNo(fim(de.e,de.k),de.e)+3;cortes.push({n:P.length,rt,usa});if(cortes.length>6)cortes.shift();
 const R=rotatoria(e);if(R&&!era){rt=alvoDe(chega(de.e,de.k),arma*PI/2,e,R);arma=0}else if(!R)rt=null;
 if(usa)arma=0;P.push(...Q.l);if(ix>220){const c=ix-180;P.splice(0,c);ix-=c;cortes=cortes.filter(o=>(o.n-=c)>0)}planeja()}
const idx=l=>{while(ix<P.length-2&&P[ix+1].l<l)ix++;while(ix>0&&P[ix].l>l)ix--;return ix};
const em=l=>{let a,b;const u=P[P.length-1];if(l>u.l&&Q?.l.length){a=u;b=Q.l[0];for(let i=1;i<Q.l.length&&b.l<l;i++){a=b;b=Q.l[i]}}else{let i=ix;while(i<P.length-2&&P[i+1].l<l)i++;while(i>0&&P[i].l>l)i--;a=P[i];b=P[i+1]||a}const t=cl((l-a.l)/(b.l-a.l||1),0,1);return{x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,y:a.y+(b.y-a.y)*t,q:t<.5?a:b}};
// põe no trilho a partir de onde o carro está
function encaixa(){const F=[-sin(est.a),-cos(est.a)];let m=1e9,g=null;for(const s of segs(est.x,est.z)){const t=cl((est.x-s.ax)*s.dx+(est.z-s.az)*s.dz,0,s.l),c=s.dx*F[0]+s.dz*F[1],d=dSeg(s,est.x,est.z)+abs(altR(s.e,s.s0+t)-est.y)*3+(s.e.ow?1-c:1-abs(c))*6+(s.e.T<6?8:0);if(d<m){m=d;g=s}}if(!g)g=arPerto(est.x,est.z);if(!g)return false;
 lado=0;PAPEL.clear();const e=g.e,s=g.s0+cl((est.x-g.ax)*g.dx+(est.z-g.az)*g.dz,0,g.l),k=e.ow||g.dx*F[0]+g.dz*F[1]>=0?1:-1,rb=folgaNo(fim(e,k),e),s0=k>0?0:e.T,s1=k>0?e.T-rb:rb;
 P=mede(faixaDe(e,k,s0,s1));cortes=[];arma=0;calma=0;rt=null;ix=0;let b=1e9;L=0;for(const p of P){const d=abs(p.s-s);if(d<b){b=d;L=p.l}}const R=rotatoria(e);if(R)rt=alvoDe(F,0,e,R);preso=0;planeja();poe(0);return true}
// amigos na mesma rua: quem está atrás vai para o lado e ultrapassa; quem está na frente fica na faixa. O papel vale até os dois se afastarem.
// O outro aparece na tela com uns 0,4 s de atraso, e eu na dele também: por isso a folga cresce com a velocidade dele
const PAPEL=new Map(),COMP={furacao:30,bombeiro:9};
function desvia(dt){let alvo=0,lim=99;const cm=COMP[eu().carro]||4.6,ql=[];for(const o of colegas()){const X=o.x-est.x,Z=o.z-est.z,fx=-sin(est.a),fz=-cos(est.a);if(hypot(X,Z)>90||abs(o.y-est.y)>3){PAPEL.delete(o.k);continue}
  const lo=X*fx+Z*fz,co=COMP[o.carro]||4.6,ol=abs(o.v),p=em(L+lo),h=em(L+lo+1),g=em(L+lo-1),l=hypot(h.x-g.x,h.z-g.z)||1,la=((o.x-p.x)*-(h.z-g.z)+(o.z-p.z)*(h.x-g.x))/l,junto=(fx*-sin(o.a)+fz*-cos(o.a))>.3;if(!junto||abs(la)>4.5||abs((o.x-p.x)*(h.x-g.x)+(o.z-p.z)*(h.z-g.z))/l>6){PAPEL.delete(o.k);continue}
  const rabo=lo+2-co,ponta=lo+2+ol*.95,real=lo+ol*.45;if(rabo>45||ponta<-cm-12){PAPEL.delete(o.k);continue}if(!PAPEL.has(o.k))PAPEL.set(o.k,abs(real)<1.5?eu().id<o.k:real>0);
  const gap=rabo-2;if(!PAPEL.get(o.k)||gap>10+max(0,est.v-ol)*1.4||ponta<-cm-2)continue;ql.push(la);if(gap>-.5&&abs(lado-la)<2.1)lim=min(lim,max(0,ol+(gap-2)*2.5))}
 if(ql.length){const e=em(L).q.e,r=e.w/2+.5-mao(e);alvo=[0,-2.6,2.5,-5.1].find(a=>a<r-.8&&ql.every(q=>abs(a-q)>=2.3))??-2.6}
 const d=cl((alvo-lado)*5,-5,5)*dt;lado+=abs(alvo-lado)<abs(d)?alvo-lado:d;return[lim,dt?d/dt:0]}
function poe(dt,dl=0){const p=em(L),a=em(max(0,L-1.5)),b=em(L+1.5),dx=b.x-a.x,dz=b.z-a.z,l=hypot(dx,dz);if(l>.05){const n=atan2(-dx,-dz),d=volta(n-est.a);est.a=volta(est.a)+d;const w=dt?d/dt:0;av+=(w-av)*min(1,(dt||1)*8);est.dir+=(cl(av/1.5,-1,1)-est.dir)*min(1,(dt||1)*8);est.py+=(atan2(b.y-a.y,l)-est.py)*min(1,(dt||1)*8)}
 if(l>.05&&lado){est.a+=atan2(-dl,max(9,abs(est.v)));p.x-=dz/l*lado;p.z+=dx/l*lado}est.x=ux=p.x;est.z=uz=p.z;est.y=p.y;est.g=VI.pisa(p.x,p.z,p.y).g||null;T_.rua=p.q.e}
const alto=()=>{for(const t of TR)if(t.x!==undefined&&abs(t.y-est.y)<3){const X=t.x-est.x,Z=t.z-est.z,d=hypot(X,Z);if(d>55)continue;for(let f=1.5;f<min(50,abs(est.v)*1.3+12);f+=1.5){const p=em(L+f);if(hypot(p.x-t.x-t.dx*cl((p.x-t.x)*t.dx+(p.z-t.z)*t.dz,1-t.c,t.c-1),p.z-t.z-t.dz*cl((p.x-t.x)*t.dx+(p.z-t.z)*t.dz,1-t.c,t.c-1))<1.75)return[f,t]}}return null};
function passo(dt,nariz=2.2){if(hypot(est.x-ux,est.z-uz)>.3||!P.length)if(!encaixa())return;
 const[lim,dl]=desvia(dt);if(est.v>lim)est.v=max(lim,est.v-70*dt);
 // segura antes da curva e atrás de outro carro
 if(est.v>0){let m=99;const ve=p=>{const d=p.l-L;if(d<0||d>48)return d<0;if(p.c>.012)m=min(m,sqrt(13/p.c+60*max(0,d-1)));return true};for(let i=ix;i<P.length;i++)if(!ve(P[i]))break;for(const p of Q.l)if(!ve(p))break;
  const falta=P[P.length-1].l-L;if(Q.espera)m=min(m,falta<.4?0:sqrt(22*(falta-.2)));else if(!arma&&!rt&&!limite.dica()?.reto&&(Q.da[1]||Q.da[-1]))m=min(m,sqrt((P[P.length-1].e.c<2?100:49)+12*max(0,falta-5)));if(L<calma&&!arma&&!limite.dica()?.reto)m=min(m,em(L).q.e.c<2?10:7);
  const o=alto();if(o){const g=o[0]-nariz-1.2;m=min(m,sqrt(max(0,g)*36));if(est.v<1.5&&limite.ac()){preso+=dt;if(preso>1.6){preso=0;some(o[1])}}}else preso=0;if(est.v>m)est.v=max(m,est.v-55*dt)}
 L+=est.v*dt;if(L<0){L=0;est.v=0}for(let n=0;n<4&&L>P[P.length-1].l&&!Q.espera;n++)confirma();if(L>P[P.length-1].l){L=P[P.length-1].l;est.v=min(0,est.v)}
 // voltou de ré para antes da esquina: pode escolher de novo
 for(;;){const c=cortes[cortes.length-1];if(!c||est.v>=0||L>=P[c.n-1].l-.5)break;P.length=c.n;rt=c.rt;cortes.pop();ix=min(ix,P.length-2);planeja()}
 idx(L);poe(dt,dl);mostra()}
// acende as setas que valem na esquina que está chegando e diz o que vai acontecer
let visto='';function mostra(){const falta=P.length?P[P.length-1].l-L:99,gp=ligado&&!arma&&!rt&&falta<95?limite.dica():null,gl=gp?.lado||0,ja=ligado&&Q&&falta<(Q.espera?26:38),d=v=>arma==v?'arma':gl==v?'verde':ja&&!arma&&Q.da[v]?'pode':'',t=!ligado?'':arma<0?'À esquerda':arma>0?'À direita':gl?'GPS: vire à '+(gl<0?'esquerda':'direita'):ja&&Q.espera?Q.volta?'Sem saída. Volte':'Escolha o lado':ja&&rt&&!rt.alvo?'Saia à direita':'',c=[d(-1),d(1),t].join();if(c==visto)return;visto=c;
 for(const[i,v]of[['esq',-1],['dir',1]]){const b=document.querySelector(`#toque [data-k=${i}]`);if(b)b.className=d(v)}const p=$('pisca');p.hidden=!t;p.className=(arma||gl)<0?'esq':(arma||gl)>0?'dir':'duvida';if(gl)p.classList.add('gps');p.lastElementChild.textContent=t}
// tocou já na esquina: se ainda dá, refaz a curva a partir de onde o carro está
function emCima(){const c=cortes[cortes.length-1];if(!c||c.usa||c.n>P.length-1)return false;const u=P[c.n-1],n=NO[fim(u.e,u.k)],p=em(L),h=[-sin(est.a),-cos(est.a)],d=(p.x-n.x)*h[0]+(p.z-n.z)*h[1];if(L<u.l||d>4||hypot(p.x-n.x,p.z-n.z)>24)return false;
 const V=[P,Q,rt,ix],a0=arma;P=P.slice(0,c.n);rt=c.rt;planeja();if(!Q.usa){[P,Q,rt,ix]=V;arma=a0;return false}
 const{e,k}=Q,r=folgaNo(fim(u.e,u.k),e),r2=folgaNo(fim(e,k),e),m=min(r+max(0,d+4),max(r,e.T-r2-1)),f=faixaDe(e,k,k>0?m:e.T-m,k>0?e.T-r2:r2),a={x:p.x,z:p.z,y:p.y,e,k,s:k>0?0:e.T,dx:h[0],dz:h[1],l:0,c:0};P=[a];P.push(...mede([...arco(a,f[0],.5),...f],a));L=0;ix=0;cortes=[];arma=0;calma=0;est.v=min(est.v,13);const R=rotatoria(e);rt=R?alvoDe(chega(u.e,u.k),a0*PI/2,e,R):null;planeja();return true}
// toque para um lado: marca. Tocar de novo no mesmo lado não muda nada; o outro lado troca; tocar no aviso desmarca
function toca(v){if(!ligado)return;if(hypot(est.x-ux,est.z-uz)>.3||!P.length)encaixa();const u=P[P.length-1];if(rt&&u.e.rt&&rt.S.length){rt.mao=true;if(v>0)rt.alvo=saidas(u.e,u.e.rt)[0];else{const i=rt.S.indexOf(rt.alvo);rt.alvo=rt.S[(i+1)%rt.S.length]}planeja();return}arma=v;avisou=false;if(!emCima())planeja()}
function meiaVolta(){if(hypot(est.x-ux,est.z-uz)>.3||!P.length)encaixa();const p=em(L),e=p.q.e,k=p.q.k,s=p.q.s;let f=e,j=-k,t=s;if(e.ow){f=null;const q=naRua(e,s);let m=34;for(let d=8;d<34;d+=3)for(const g of segs(q.x+q.dz*d,q.z-q.dx*d)){if(!g.e.ow||g.e==e||g.dx*q.dx+g.dz*q.dz>-.8||g.e.T<12)continue;const u=(q.x-g.ax)*g.dx+(q.z-g.az)*g.dz,D=dSeg(g,q.x,q.z),l=(g.ax-q.x)*q.dz-(g.az-q.z)*q.dx;if(u<0||u>g.l||l<3||D>=m||abs(altR(g.e,g.s0+u)-est.y)>1)continue;m=D;f=g.e;j=1;t=g.s0+u}if(!f){toast(['R','Essa rua é mão única. Vire numa esquina para voltar!'],3200);return false}}
 const ra=folgaNo(j>0?f.a:f.b,f),rb=folgaNo(fim(f,j),f);t=cl(t,min(j>0?ra:rb,f.T/2),f.T-min(j>0?rb:ra,f.T/2));const a={x:p.x,z:p.z,y:p.y,e:f,k:j,s:t,dx:-sin(est.a),dz:-cos(est.a)},l=faixaDe(f,j,t,j>0?f.T-rb:rb);P=[a];a.l=0;a.c=0;P.push(...mede([...arco(a,l[0],.9),...l],a));L=0;ix=0;cortes=[];arma=0;calma=0;rt=null;preso=0;est.v=min(max(est.v,0),7);planeja();poe(0);return true}
// trajeto inteiro de uma vez, pelo meio da rua, para a corrida (corrida.js). l = [rua, sentido, começo, fim]
function percurso(l){centro=true;try{let P=null;for(let i=0;i<l.length;i++){const[e,k,a,b]=l[i],ra=i?folgaNo(k>0?e.a:e.b,e):0,rb=i<l.length-1?folgaNo(fim(e,k),e):0;let s0=a+k*ra,s1=b-k*rb;if((s1-s0)*k<.4)s0=s1=(s0+s1)/2;const f=faixaDe(e,k,s0,s1);if(!P)P=mede(f);else{const u=P[P.length-1];P.push(...mede([...arco(u,f[0]),...f],u))}}return P}finally{centro=false}}
// ponto e rumo do caminho f metros à frente (ou atrás) do carro
const via=f=>{const a=em(max(0,L+f)),b=em(max(0,L+f)+.8),l=hypot(b.x-a.x,b.z-a.z);if(l<.05)return null;const dx=(b.x-a.x)/l,dz=(b.z-a.z)/l;return{x:a.x-dz*lado,z:a.z+dx*lado,y:a.y,dx,dz}};
const T_={via,rua:null,refaz(){if(ligado&&P.length)planeja()},percurso,passo,toca,meiaVolta,encaixa,get on(){return ligado},set on(v){ligado=v;P=[];ux=1e9;arma=0;if(v)est.v=min(est.v,8);mostra()},get arma(){return arma},get P(){return P},get Q(){return Q},get L(){return L},get rt(){return rt},em,mao};
$('pisca').onclick=()=>{arma=0;if(P.length)planeja()};T_.rotatoria=rotatoria;T_.saidas=saidas;return T_}
