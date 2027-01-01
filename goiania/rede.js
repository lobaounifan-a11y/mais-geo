// Rede de ruas de Goiânia (dados: © colaboradores do OpenStreetMap). Serve para desenhar, colidir, guiar o trânsito e traçar rotas.
const LARG=(c,ow)=>(ow?[12,11,10,9,8]:[18,16,14,11,9])[c];
const CEL=64,kc=(x,z)=>(Math.floor(x/CEL)+400)*1000+Math.floor(z/CEL)+400;
function montaRede(D){
 const nomes=D[0].nomes,R=[],cnt=new Map(),kp=(x,z)=>(x+20000)*50000+z+20000;
 for(let i=4;i<D.length;i++){const r=D[i],p=[[r[3],r[4]]];for(let k=5;k<r.length;k+=2){const u=p[p.length-1];p.push([u[0]+r[k],u[1]+r[k+1]])}R.push(p);p.forEach((q,k)=>{const h=kp(q[0],q[1]);cnt.set(h,(cnt.get(h)||0)+(k&&k<p.length-1?1:2))})}
 const NO=[],ino=new Map(),E=[],no=q=>{const h=kp(q[0],q[1]);let i=ino.get(h);if(i===undefined){i=NO.length;ino.set(h,i);NO.push({x:q[0],z:q[1],v:[]})}return i};
 R.forEach((p,j)=>{const[c,ow,n]=D[j+4];let k=0,ac=0;for(let i=1;i<p.length;i++)if(i==p.length-1||cnt.get(kp(p[i][0],p[i][1]))>1){const q=p.slice(k,i+1),L=[0];k=i;for(let m=1;m<q.length;m++)L.push(L[m-1]+Math.hypot(q[m][0]-q[m-1][0],q[m][1]-q[m-1][1]));const T=L[L.length-1],r0=ac;ac+=T;if(T<.5)continue;const e={i:E.length,R:j,r0,a:no(q[0]),b:no(q[q.length-1]),p:q,L,T,w:LARG(c,ow),c,ow,n:nomes[n]};E.push(e);NO[e.a].v.push([e.i,1]);NO[e.b].v.push([e.i,-1])}});
 const GS=new Map(),SEG=[];for(const e of E)for(let k=1;k<e.p.length;k++){const a=e.p[k-1],b=e.p[k],l=e.L[k]-e.L[k-1];if(l<.01)continue;const s={e,s0:e.L[k-1],ax:a[0],az:a[1],l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l},vi=new Set();SEG.push(s);for(let t=0;;t=Math.min(l,t+20)){for(const u of[-25,25])for(const v of[-25,25]){const h=kc(a[0]+s.dx*t+u,a[1]+s.dz*t+v);if(!vi.has(h)){vi.add(h);const g=GS.get(h);g?g.push(s):GS.set(h,[s])}}if(t>=l)break}}
 return{E,NO,SEG,GS}}
const VAZIO=[],naRua=(e,s)=>{s=Math.min(e.T,Math.max(0,s));let k=1;while(k<e.L.length-1&&s>e.L[k])k++;const a=e.p[k-1],b=e.p[k],l=e.L[k]-e.L[k-1]||1,t=(s-e.L[k-1])/l;return{x:a[0]+(b[0]-a[0])*t,z:a[1]+(b[1]-a[1])*t,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}};
const dSeg=(g,x,z)=>{const t=Math.min(g.l,Math.max(0,(x-g.ax)*g.dx+(z-g.az)*g.dz));return Math.hypot(x-g.ax-g.dx*t,z-g.az-g.dz*t)};
// menor caminho (A*) com preferência por avenidas. A contramão existe, mas custa caro.
const PESO=[.62,.68,.74,.86,1];
// livre: voando pelas ruas, a mão da rua não importa
function caminho(RD,de,ate,livre){const{E,NO}=RD,n=NO.length,g=new Float32Array(n).fill(1e9),v=new Int32Array(n).fill(-1),f=new Uint8Array(n),H=[],hv=new Float32Array(n),X=NO[ate].x,Z=NO[ate].z;
 const sobe=(i,k)=>{hv[i]=k;H.push(i);let c=H.length-1;const kk=[k,i];while(c){const p=c-1>>1;if(F[p]<=k)break;H[c]=H[p];F[c]=F[p];c=p}H[c]=i;F[c]=k},F=[];
 const tira=()=>{const r=H[0],u=H.pop(),k=F[H.length];F.length=H.length;if(H.length){let c=0;for(;;){let d=2*c+1;if(d>=H.length)break;if(d+1<H.length&&F[d+1]<F[d])d++;if(F[d]>=k)break;H[c]=H[d];F[c]=F[d];c=d}H[c]=u;F[c]=k}return r};
 g[de]=0;sobe(de,0);while(H.length){const u=tira();if(f[u])continue;f[u]=1;if(u==ate)break;for(const[ei,s]of NO[u].v){const e=E[ei],w=s>0?e.b:e.a,c=g[u]+e.T*PESO[e.c]*(e.ow&&s<0&&!livre?7:1)+6;if(c<g[w]){g[w]=c;v[w]=ei*2+(s>0?1:0);sobe(w,c+Math.hypot(NO[w].x-X,NO[w].z-Z)*.62)}}}
 if(ate!=de&&v[ate]<0)return null;const o=[];for(let u=ate;u!=de;){const q=v[u],e=E[q>>1],s=q&1;o.push([e,s?1:-1]);u=s?e.a:e.b}return o.reverse()}
if(typeof module!='undefined')module.exports={montaRede,naRua,dSeg,caminho,kc};
