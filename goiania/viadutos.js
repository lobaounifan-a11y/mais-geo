// Viadutos, pontes e passagens por baixo, nos lugares reais. Dados: predios/pontes.json (ferramentas/pontes.py, a partir do OpenStreetMap).
// e.H = altura ao longo da rua [[s,h],…]; e.V = trechos com vão embaixo [[s0,s1],…]. h>0 sobe, h<0 passa por baixo do chão.
const altR=(e,s)=>{const H=e.H;if(!H)return 0;if(s<=H[0][0])return H[0][1];for(let i=1;i<H.length;i++)if(s<=H[i][0]){const a=H[i-1],b=H[i];return a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0]||1)}return H[H.length-1][1]};
const largR=(e,h)=>e.w+(Math.min(e.w,e.ow?8.4:13)-e.w)*Math.min(1,Math.abs(h)/1.5);
function montaViadutos({RD,S,D,poe}){
const{E,NO}=RD,{hypot,max,min,abs,ceil,floor,atan2,round}=Math,cl=(x,a,b)=>min(b,max(a,x)),lp=(a,b,t)=>a+(b-a)*t;
// ---------- alturas em cada rua do jogo
const corta=(L,a,b)=>{const at=s=>{for(let i=2;i<L.length;i+=2)if(s<=L[i]+.01){const t=(s-L[i-2])/(L[i]-L[i-2]||1);return L[i-1]+(L[i+1]-L[i-1])*cl(t,0,1)}return L[L.length-1]},o=[[0,at(a)]];for(let i=0;i<L.length;i+=2)if(L[i]>a+.1&&L[i]<b-.1)o.push([L[i]-a,L[i+1]]);o.push([b-a,at(b)]);return o};
const ES=[];for(const e of E){const h=D.alt[e.R],v=D.deck[e.R];if(h){const H=corta(h,e.r0,e.r0+e.T);if(H.some(q=>abs(q[1])>.05))e.H=H}if(v){const V=[];for(let i=0;i<v.length;i+=2){const a=max(0,v[i]-e.r0),b=min(e.T,v[i+1]-e.r0);if(b-a>.5)V.push([a,b])}if(V.length)e.V=V}if(e.H||e.V)ES.push(e)}
// Complexo Luiz José Costa (três andares): a rotatória do meio é plana, a 5,9 m. No dado, ela afundava até o chão do lado oeste. As rampas de acesso descem dela em 70 m
{const Y=5.9,L=70,an=E.filter(e=>e.n=='Complexo Viário Luiz José Costa'&&hypot(NO[e.a].x-1290,NO[e.a].z-2338)<60),nos=new Map();for(const e of an)for(const[n,s]of[[e.a,0],[e.b,e.T]])nos.set(n,min(nos.get(n)??9,altR(e,s)));
 for(const e of an)e.H=[[0,Y],[e.T,Y]];for(const[n,h]of nos)if(h<Y-.1)for(const[i]of NO[n].v){const e=E[i];if(an.includes(e)||e.T<L)continue;e.H=[0,.15,.5,.85,1].map(t=>[t*L,Y*(1-t*t*(3-2*t))]);if(e.a!=n)e.H=e.H.map(([s,y])=>[e.T-s,y]).reverse();if(e.H[0][0]>0)e.H.unshift([0,0]);if(!ES.includes(e))ES.push(e)}}
// ---------- quem está em cada quadrado de 32 m
const Q=32,kq=(x,z)=>(floor(x/Q)+800)*2000+floor(z/Q)+800,GV=new Map(),junta=(M,x,z,r,o)=>{for(let i=floor((x-r)/Q);i<=floor((x+r)/Q);i++)for(let j=floor((z-r)/Q);j<=floor((z+r)/Q);j++){const k=(i+800)*2000+j+800,l=M.get(k);l?l.includes(o)||l.push(o):M.set(k,[o])}};
const dirNo=(e,fim)=>{const n=e.p.length,a=fim?e.p[n-2]:e.p[0],b=fim?e.p[n-1]:e.p[1],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
// corte da rua a cada 5 m: ponto, altura, lado (já com a esquadria das curvas) e largura
for(const e of ES){const s=new Set([0,round(e.T*100)/100]);for(const l of e.L)s.add(round(l*100)/100);for(const q of e.H||[])s.add(round(q[0]*100)/100);for(const v of e.V||[])for(const q of v)s.add(round(q*100)/100);let L=[...s].sort((a,b)=>a-b).filter((v,i,a)=>!i||v-a[i-1]>.15);const o=[];L.forEach((v,i)=>{if(i){const n=ceil((v-L[i-1])/5);for(let k=1;k<n;k++)o.push(lp(L[i-1],v,k/n))}o.push(v)});
 const viz=fim=>{const d=dirNo(e,fim),no=NO[fim?e.b:e.a];let m=.6,q=null;for(const[i,s]of no.v){const f=E[i];if(f==e)continue;const u=dirNo(f,s<0),k=(s>0?1:-1)*(fim?1:-1),c=(u[0]*d[0]+u[1]*d[1])*k+(f.n==e.n?.1:0)+(f.H?.1:0);if(c>m){m=c;q=[u[0]*k,u[1]*k]}}return q?[d[0]+q[0],d[1]+q[1]]:d},ini=viz(false),fim=viz(true);
 e.C=o.map((s,i)=>{const a=naRua(e,max(0,s-.05)),b=naRua(e,min(e.T,s+.05)),h=altR(e,s),t=i?i==o.length-1?fim:[a.dx+b.dx,a.dz+b.dz]:ini,l=hypot(...t)||1,nx=-t[1]/l,nz=t[0]/l,k=max(.6,abs(nx*-b.dz+nz*b.dx));return{s,x:(a.x+b.x)/2,z:(a.z+b.z)/2,h,nx:nx/k,nz:nz/k,w:largR(e,h)}});
 for(let i=1;i<e.C.length;i++){const a=e.C[i-1],b=e.C[i],m=(a.s+b.s)/2,V=!!e.V?.some(v=>m>v[0]&&m<v[1]);if(!V&&abs(a.h)<.05&&abs(b.h)<.05)continue;const l=hypot(b.x-a.x,b.z-a.z)||1,g={e,a,b,V,x:a.x,z:a.z,dx:(b.x-a.x)/l,dz:(b.z-a.z)/l,l};junta(GV,(a.x+b.x)/2,(a.z+b.z)/2,l/2+a.w/2+1,g)}}
const CN=[];for(const v of D.canal){const P=[];for(let i=0;i<v.length;i+=4)P.push({x:v[i],z:v[i+1],h:v[i+2],w:v[i+3]});P.forEach((p,i)=>{const a=P[max(0,i-1)],b=P[min(P.length-1,i+1)],l=hypot(b.x-a.x,b.z-a.z)||1;p.nx=-(b.z-a.z)/l;p.nz=(b.x-a.x)/l});for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=hypot(b.x-a.x,b.z-a.z)||1,c={a,b,canal:1,x:a.x,z:a.z,dx:(b.x-a.x)/l,dz:(b.z-a.z)/l,l};CN.push(c);junta(GV,(a.x+b.x)/2,(a.z+b.z)/2,l/2+max(a.w,b.w)+1,c)}}
// pistas que passam no ponto: [altura, trecho, distância ao eixo]
const pistas=(x,z,f=0)=>{const l=GV.get(kq(x,z)),o=[];if(l)for(const g of l){const t=(x-g.x)*g.dx+(z-g.z)*g.dz;if(t<-.6||t>g.l+.6)continue;const u=cl(t/g.l,0,1),d=-(x-g.x)*g.dz+(z-g.z)*g.dx,w=g.canal?lp(g.a.w,g.b.w,u):lp(g.a.w,g.b.w,u)/2;if(abs(d)<=w+f)o.push([lp(g.a.h,g.b.h,u),g,d])}return o};
// onde o carro pisa, vindo da altura y. {y,g}, ou {bate:trecho} quando há muro, guarda-corpo ou barranco
const pisa=(x,z,y)=>{const l=pistas(x,z,-.75);let m=null,bate=null,buraco=null;for(const q of l){if(q[1].canal){buraco=q[1];continue}if(abs(q[0]-y)<1.15){if(!m||abs(q[0]-y)<abs(m.y-y))m={y:q[0],g:q[1]}}else if(q[0]<-1)buraco=q[1];else if(q[0]>1&&q[0]>y&&(!q[1].V||q[0]<3.4))bate=q[1]}
 if(m)return m;if(bate)return{bate};if(buraco&&y>-1.15)return{bate:buraco};if(abs(y)<1.15&&!buraco)return{y:0,g:null};return{bate:l[0]?.[1]||null}};
const alto=(x,z)=>{let h=0;for(const q of pistas(x,z,.6))h=max(h,q[0]>.3?q[0]+1:q[0]<-.8?.9:0);return h};
const buraco=(x,z)=>{const l=pistas(x,z,.3);return l.some(q=>q[0]<-.8)&&!l.some(q=>abs(q[0])<.8)};
const teto=(x,z,y)=>{let h=1e9;for(const q of pistas(x,z,1))if(q[0]>y+3)h=min(h,q[0]-1);return h};
// onde a alça encosta na pista, as duas ocupam o mesmo lugar com alturas diferentes. Quanto subir para ficar sobre o asfalto de cima, e a inclinação, com rampa suave antes e depois
// Só vale pista no mesmo rumo do carro (a alça); rampa que cruza a esquina só conta quando está debaixo do carro
const acima=(x,z,y,X,Z,f)=>{let h=0;for(const q of pistas(x,z,.3)){const g=q[1],d=q[0]-y;if(!g.canal&&d>0&&d<2.3)h=max(h,d*max(cl((abs(g.dx*X+g.dz*Z)-.6)/.25,0,1),cl((7-abs(f))/5,0,1)))}return h};
// via(f): ponto do caminho f metros à frente, quando se sabe por onde o carro vai
const sobre=(x,z,y,a,via)=>{const X=-Math.sin(a),Z=-Math.cos(a);let f0=0,f1=0,m=0;if(!GV.has(kq(x,z))&&!GV.has(kq(x+X*12,z+Z*12))&&!GV.has(kq(x-X*12,z-Z*12)))return[0,0];for(let f=-12;f<=12;f+=1.5){const c=via?.(f),h=c?acima(c.x,c.z,c.y,c.dx,c.dz,f):acima(x+X*f,z+Z*f,y,X,Z,f);if(h<.03)continue;m=max(m,h-abs(f)*.17);f0=max(f0,h-abs(f+1.5)*.17);f1=max(f1,h-abs(f-1.5)*.17)}return[m,atan2(f1-f0,3)]};
// ---------- desenho
const COR={asf:C('#5b5a60'),con:C('#b9b4a9'),con2:C('#a8a399'),con3:C('#8f8a80'),cal:C('#c4beb1'),bra:C('#f4efe4'),ama:C('#e8b43a'),agu:C('#56857f'),ver:C('#5f7b43')},CEL_=480,GR_=new Map();
const guarda=g=>{const k=floor(g.x/CEL_)+','+floor(g.z/CEL_),l=GR_.get(k);l?l.g.push(g):GR_.set(k,{x:(floor(g.x/CEL_)+.5)*CEL_,z:(floor(g.z/CEL_)+.5)*CEL_,g:[g],m:null})};
{const v=new Set();for(const l of GV.values())for(const g of l)if(!v.has(g)){v.add(g);guarda(g)}}
const P=(c,o,y)=>[c.x+c.nx*o,y,c.z+c.nz*o];
function face(L,a,b,c,d,k){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=hypot(...n)||1;L.quad(a,b,c,d,n.map(q=>q/l),k)}
const chapa=(L,a,b,o1,o2,ya,yb,k)=>{L.quad(P(a,o2,ya),P(b,o2,yb),P(b,o1,yb),P(a,o1,ya),[0,1,0],k)};
// mureta: caixa fina ao longo do trecho
function mureta(L,a,b,o,ya,yb,h,k,e=.13){for(const s of[-1,1])face(L,...(s>0?[P(b,o+e,yb),P(a,o+e,ya),P(a,o+e,ya+h),P(b,o+e,yb+h)]:[P(a,o-e,ya),P(b,o-e,yb),P(b,o-e,yb+h),P(a,o-e,ya+h)]),k);chapa(L,a,b,o-e,o+e,ya+h,yb+h,k)}
function monta(c){const L=new Lote(),p=pecas(L);for(const g of c.g){const{a,b}=g;
 if(g.canal){const ya=a.h-.12,yb=b.h-.12;for(const s of[-1,1]){const w=[min(2.6,a.w*.5)*s,a.w*s],v=[min(2.6,b.w*.5)*s,b.w*s];chapaV(L,a,b,s>0?w:[w[1],w[0]],s>0?v:[v[1],v[0]],ya,yb,COR.con3);face(L,...(s>0?[P(a,w[0],ya-1.8),P(b,v[0],yb-1.8),P(b,v[0],yb),P(a,w[0],ya)]:[P(b,v[0],yb-1.8),P(a,w[0],ya-1.8),P(a,w[0],ya),P(b,v[0],yb)]),COR.con2)}chapaV(L,a,b,[-2.7,2.7],[-2.7,2.7],ya-1.2,yb-1.2,COR.agu);continue}
 const e=g.e,hm=(a.h+b.h)/2,xm=(a.x+b.x)/2,zm=(a.z+b.z)/2,fu=abs(hm)<.3&&g.V,wa=a.w/2,wb=b.w/2,ou=(o,f)=>pistas(xm+(a.nx+b.nx)/2*o,zm+(a.nz+b.nz)/2*o,f).filter(q=>q[1].e!=e);
 const vazio=fu&&(pistas(xm,zm,3).some(q=>q[0]<-1.5)||[-1,1].some(s=>ou(s*(wa+1),2).some(q=>q[0]<-1.5))),ca=fu?2.2:0;
 if(fu&&!vazio){ // ponte baixa, sobre córrego: a rua já está pintada no chão, falta o guarda-corpo
  for(const s of[-1,1]){const o=s*(wa+(e.c>3?2.2:3));if(!pistas(xm+a.nx*o,zm+a.nz*o,1.5).some(q=>q[1].e!=e)&&livreRua_(xm+a.nx*o,zm+a.nz*o,.6))mureta(L,a,b,o,0,0,.95,COR.con)}continue}
 // pista
 const y0=a.h+.02,y1=b.h+.02;chapaV(L,a,b,[-wa-.05,wa+.05],[-wb-.05,wb+.05],y0,y1,COR.asf);
 if(ca)for(const s of[-1,1])chapa(L,a,b,s>0?wa:-wa-ca,s>0?wa+ca:-wa,y0+.12,y1+.12,COR.cal);
 if(floor(a.s/5)%2==0&&e.c<4){chapaV(L,a,b,[-.1,.1],[-.1,.1],y0+.025,y1+.025,e.ow?COR.bra:COR.ama);if(!e.ow&&wa>5)for(const s of[-1,1])chapaV(L,a,b,[s*wa/2-.08,s*wa/2+.08],[s*wb/2-.08,s*wb/2+.08],y0+.025,y1+.025,COR.bra)}
 if(abs(hm)>.5)for(const s of[-1,1])chapaV(L,a,b,[s*(wa-.45)-.07,s*(wa-.45)+.07],[s*(wb-.45)-.07,s*(wb-.45)+.07],y0+.025,y1+.025,COR.bra);
 for(const s of[-1,1]){const oa=s*(wa+ca+.12),ob=s*(wb+ca+.12),A={...a},B={...b},mesma=ou(s*(wa+.5),.2).some(q=>!q[1].canal&&abs(q[0]-hm)<1.3),v=(y,o,c)=>P(c,o,y);
  if(hm<-.05){if(ou(s*(wa+.7),.3).some(q=>q[0]<-1||q[1].canal))continue;const ta=.12,k=COR.con2;face(L,...(s<0?[v(y0-.1,oa,a),v(y1-.1,ob,b),v(ta,ob,b),v(ta,oa,a)]:[v(y1-.1,ob,b),v(y0-.1,oa,a),v(ta,oa,a),v(ta,ob,b)]),k);
   if(ou(s*(wa+.3),0).some(q=>abs(q[0])<.6))continue;chapaV(L,a,b,s>0?[oa-.05,oa+.6]:[oa-.6,oa+.05],s>0?[ob-.05,ob+.6]:[ob-.6,ob+.05],.13,.13,COR.con);if(hm<-.8)muro(L,a,b,oa+s*.3,ob+s*.3,.1,.1,.85,COR.con);continue}
  // lateral: laje fina no vão, muro de arrimo na rampa
  const vao=g.V&&(hm>2.4||vazio),fa=vao?y0-1.05:-.05,fb=vao?y1-1.05:-.05;if(!mesma||vao)face(L,...(s>0?[v(fb,ob,b),v(fa,oa,a),v(y0,oa,a),v(y1,ob,b)].reverse():[v(fa,oa,a),v(fb,ob,b),v(y1,ob,b),v(y0,oa,a)].reverse()),vao?COR.con:COR.con2),face(L,...(s>0?[v(fb,ob,b),v(fa,oa,a),v(y0,oa,a),v(y1,ob,b)]:[v(fa,oa,a),v(fb,ob,b),v(y1,ob,b),v(y0,oa,a)]),vao?COR.con:COR.con2);
  if(!mesma&&(hm>.5||vazio))muro(L,a,b,oa,ob,y0-.02,y1-.02,.95,COR.con)}
 const vao=g.V&&(hm>2.4||vazio);if(vao){const oa=wa+ca+.12,ob=wb+ca+.12;L.quad(P(a,-oa,y0-1.05),P(b,-ob,y1-1.05),P(b,ob,y1-1.05),P(a,oa,y0-1.05),[0,-1,0],COR.con3);
  if(hm>3.2&&floor(a.s/5)%4==2){const A=atan2(-g.dz,g.dx),n=wa>5?[-.55,.55]:[0];for(const k of n){const x=a.x+a.nx*wa*k,z=a.z+a.nz*wa*k;if(pistas(x,z,1).some(q=>q[0]<hm-2&&!q[1].canal)||!livreRua_(x,z,.9,hm))continue;p.cx(x,-.05,z,1.1,a.h-1,1.3,'#aaa59a',{ry:A});if(poe)poe({x,z,w:.55,d:.65,c:Math.cos(A),s:Math.sin(A),R:.9,h:a.h-1})}
   if(n.length>1||wa<=5){const q=mat(a.x,a.h-1.6,a.z,{ry:A});L.add(new T.BoxGeometry(1.4,.6,wa*1.7).translate(0,.3,0),q,'#b3aea3')}}}
 // cabeceira: fecha a ponta do aterro onde começa o vão
 for(const[c_,out]of[[a,-1],[b,1]]){const m=c_.s+out*.5,V2=!!e.V?.some(v=>m>v[0]&&m<v[1])&&altR(e,m)>2.4;if(!vao&&V2&&c_.h>1){const w=c_.w/2,q=[P(c_,-w,-.05),P(c_,w,-.05),P(c_,w,c_.h),P(c_,-w,c_.h)];face(L,...q,COR.con2);face(L,...q.reverse(),COR.con2)}}
 }
 const m=malha(L);m.matrixAutoUpdate=false;return m}
function chapaV(L,a,b,oa,ob,ya,yb,k){L.quad(P(a,oa[1],ya),P(b,ob[1],yb),P(b,ob[0],yb),P(a,oa[0],ya),[0,1,0],k)}
function muro(L,a,b,oa,ob,ya,yb,h,k){const e=.13;for(const s of[-1,1])face(L,...(s>0?[P(b,ob+e,yb),P(a,oa+e,ya),P(a,oa+e,ya+h),P(b,ob+e,yb+h)]:[P(a,oa-e,ya),P(b,ob-e,yb),P(b,ob-e,yb+h),P(a,oa-e,ya+h)]),k);chapaV(L,a,b,[oa-e,oa+e],[ob-e,ob+e],ya+h,yb+h,k)}
// ponto fora das outras ruas (só as que passam abaixo de y contam)
const livreRua_=(x,z,f,y)=>{for(const g of RD.GS.get(kc(x,z))||VAZIO)if(dSeg(g,x,z)<g.e.w/2+f){if(y===undefined)return false;const h=altR(g.e,g.s0+cl((x-g.ax)*g.dx+(z-g.az)*g.dz,0,g.l));if(h<y-2)return false}return true};
// com relevo, os buracos das passagens por baixo já vêm recortados no terreno (relevo.json); sem relevo, uma máscara tapa o que está abaixo do chão
if(REL.liso){const L=[];for(const R of D.masc){const r=R.map(v=>{const o=[];for(let i=0;i<v.length;i+=2)o.push(new T.Vector2(v[i]/10,v[i+1]/10));return o}),t=T.ShapeUtils.triangulateShape(r[0],r.slice(1)),f=r.flat();for(const q of t)for(const i of q)L.push(f[i].x,-.03,f[i].y)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(L,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({colorWrite:false,side:2}));m.renderOrder=-14;m.frustumCulled=false;S.add(m)}
function perto_(x,z,r,tudo){let n=0;for(const c of GR_.values()){const d=max(abs(c.x-x),abs(c.z-z))-CEL_/2;if(!c.m&&d<r&&(tudo||n++<1)){c.m=monta(c);S.add(c.m)}else if(c.m&&d>r+250){S.remove(c.m);c.m.geometry.dispose();c.m=null}}}
return{sobre,pistas,pisa,alto,buraco,teto,perto:perto_,GV,GR_,ES}}
if(typeof module!='undefined')module.exports={altR,largR};
