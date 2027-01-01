// Relevo real de Goiânia (predios/relevo.bin, feito por ferramentas/relevo.py a partir do Copernicus DEM GLO-30).
// O jogo continua calculando tudo no plano: "y" é sempre a altura acima do chão. Quem sobe e desce é o desenho: cada ponto ganha, na placa de vídeo, a altitude do terreno embaixo dele.
// Começa ligado; o botão "Relevo" da tela inicial desliga (liso=true, tudo plano), para aparelho em que o chão pisque.
// Material com defines:{PLANO:1} fica de fora (céu, nuvens, placas) e usa altura absoluta.
const REL=(()=>{let liso=false;try{liso=localStorage.getItem('role-goiania-relevo')=='0'}catch(e){}const T=THREE,M=16320,fl=Math.floor,uR={value:null},uG={value:null},R={base:0,cH:0,ok:false,liso};let P=40,N=817,A=new Float32Array(N*N),tira=new Map(),novo=new Map();
// altitude do chão (a partir da base), no mesmo triângulo que a placa de vídeo usa
const H=R.H=(x,z)=>{const u=Math.min(N-1.001,Math.max(0,(x+M)/P)),v=Math.min(N-1.001,Math.max(0,(z+M)/P)),i=fl(u),j=fl(v),a=u-i,b=v-j,k=j*N+i,h=A[k],q=A[k+N+1];if(a>b){const d=A[k+1];return h+a*(d-h)+b*(q-d)}const d=A[k+N];return h+b*(d-h)+a*(q-d)};
R.alt=(x,z)=>H(x,z)+R.base;
// quanto o ponto está acima do entorno: serve para saber se é um mirante
R.destaque=(x,z)=>{let s=0;for(const r of[1100,2400])for(let i=0;i<8;i++)s+=H(x+Math.cos(i*Math.PI/4)*r,z+Math.sin(i*Math.PI/4)*r);return H(x,z)-s/16};
const S=T.ShaderChunk,troca=(k,a,b)=>{if(!S[k].includes(a))throw Error('three.js mudou: '+k);S[k]=S[k].replace(a,b)};
S.clipping_planes_pars_vertex=`#ifndef PLANO
uniform highp sampler2D uRel;uniform mediump sampler2D uGra;
${liso?'float relH(vec2 p){return 0.;}\nfloat relHv':'float relH'}(vec2 p){p=clamp((p+16320.)/40.,vec2(0.),vec2(815.999));ivec2 i=ivec2(floor(p));vec2 f=p-vec2(i);float h=texelFetch(uRel,i,0).r,q=texelFetch(uRel,i+ivec2(1,1),0).r;
 if(f.x>f.y){float d=texelFetch(uRel,i+ivec2(1,0),0).r;return h+f.x*(d-h)+f.y*(q-d);}float d=texelFetch(uRel,i+ivec2(0,1),0).r;return h+f.y*(d-h)+f.x*(q-d);}
#endif
`+S.clipping_planes_pars_vertex;
troca('project_vertex','mvPosition = modelViewMatrix * mvPosition;',`#ifdef PLANO
 mvPosition = modelViewMatrix * mvPosition;
#else
 float relY=relH((modelMatrix*mvPosition).xz);mvPosition=modelViewMatrix*mvPosition+viewMatrix*vec4(0.,relY,0.,0.);
#ifdef CHAO
 // folga entre o terreno e o asfalto: 4 cm mais baixo e 0,4% mais longe. Não usar polygonOffset: em alguns celulares ele falha e o chão inteiro pisca
 mvPosition=vec4(mvPosition.xyz*1.004+(viewMatrix*vec4(0.,-.04,0.,0.)).xyz,1.);
#endif
#endif`);
troca('worldpos_vertex','worldPosition = modelMatrix * worldPosition;',`worldPosition = modelMatrix * worldPosition;
#ifndef PLANO
 worldPosition.y+=relH(worldPosition.xz);
#endif`);
// a encosta virada para o sol fica mais clara
if(!liso)S.defaultnormal_vertex+=`
#ifndef PLANO
{vec4 rp=vec4(position,1.);
#ifdef USE_INSTANCING
 rp=instanceMatrix*rp;
#endif
 rp=modelMatrix*rp;vec2 rg=textureLod(uGra,((rp.xz+16320.)/40.+.5)/817.,0.).xy*1.8;transformedNormal=normalize(transformedNormal);transformedNormal-=dot(transformedNormal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)*(viewMatrix*vec4(rg.x,0.,rg.y,0.)).xyz;}
#endif
`;
{const s=T.ShaderLib.sprite,a='vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );';if(!s.vertexShader.includes(a))throw Error('three.js mudou: sprite');s.vertexShader=s.vertexShader.replace(a,a+`
#ifndef PLANO
 mvPosition+=viewMatrix*vec4(0.,relH(modelMatrix[3].xz),0.,0.);
#endif`)}
R.liga=s=>{s.uniforms.uRel=uR;s.uniforms.uGra=uG};T.Material.prototype.onBeforeCompile=function(s){R.liga(s)};
// o recorte do que está fora da tela também precisa saber da altitude
const esf=new T.Sphere();T.Frustum.prototype.intersectsObject=function(o){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();esf.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);if(o.material.defines?.PLANO===undefined){esf.center.y+=H(esf.center.x,esf.center.z);esf.radius=esf.radius*1.3+4}return this.intersectsSphere(esf)};
// placas que olham para a câmera (nomes dos lugares e dos amigos) têm um recorte próprio
T.Frustum.prototype.intersectsSprite=function(o){const p=o.matrixWorld.elements;esf.center.set(p[12],p[13]+(o.material.defines?.PLANO===undefined?H(p[12],p[14]):0),p[14]);esf.radius=Math.hypot(o.scale.x,o.scale.y)*.75;return this.intersectsSphere(esf)};
R.plano=m=>{m.defines={...m.defines,PLANO:1};return m};
// câmera: recebe alturas acima do chão e deixa a câmera na altitude certa. base = chão comum (voo)
R.solta=c=>{c.position.y-=R.cH;R.cH=0};
R.olha=(c,x,y,z,base)=>{const a=base??H(c.position.x,c.position.z),b=base??H(x,z);c.position.y+=a;R.cH=a;c.lookAt(x,y+b,z)};
// corta os triângulos do chão nas linhas da grade: assim cada pedaço encosta certinho no terreno
R.corta=L=>{const p=L.p,c=L.c,q=[],k=[],f=(v,a)=>a==0?v[0]:a==1?v[1]:v[0]-v[1];
 for(let i=0;i<p.length;i+=9){let F=[[[p[i],p[i+2]],[p[i+3],p[i+5]],[p[i+6],p[i+8]]]];const r=c[i],g=c[i+1],b=c[i+2];
  for(let a=0;a<3;a++){const O=[];for(const G of F){let m=1e9,n=-1e9;for(const v of G){const t=f(v,a);if(t<m)m=t;if(t>n)n=t}const i0=fl(m/P+1e-4),i1=Math.ceil(n/P-1e-4);if(i1-i0<2){O.push(G);continue}let G_=G;for(let l=i0+1;l<i1;l++){const w=l*P,A_=[],B_=[];for(let s=0;s<G_.length;s++){const u=G_[s],v=G_[(s+1)%G_.length],du=f(u,a)-w,dv=f(v,a)-w;if(du<=0)A_.push(u);if(du>=0)B_.push(u);if(du*dv<0){const t=du/(du-dv),x=[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t];A_.push(x);B_.push(x)}}if(A_.length>2)O.push(A_);G_=B_;if(G_.length<3)break}if(G_.length>2)O.push(G_)}F=O}
  for(const G of F)for(let s=2;s<G.length;s++){q.push(G[0][0],0,G[0][1],G[s-1][0],0,G[s-1][1],G[s][0],0,G[s][1]);k.push(r,g,b,r,g,b,r,g,b)}}
 L.p=q;L.c=k;L.n=new Float32Array(q.length);for(let i=1;i<q.length;i+=3)L.n[i]=1;L.u=new Float32Array(q.length/3*2);return L};
// deixa uma construção no nível: a base acompanha o chão (alicerce) e o resto fica reto
R.nivel=pts=>{let m=0,x=-1e9;for(const p of pts){const h=H(p[0],p[1]);m+=h/pts.length;if(h>x)x=h}return(m+x)/2};
const sobe=(y,d)=>Math.max(d*Math.min(1,y/3),-.45*y);
R.nivela=(p,i0,ref,fu)=>{for(let i=i0;i<p.length;i+=3){const y=p[i+1];p[i+1]=y<.05?y-fu:y+sobe(y,ref-H(p[i],p[i+2]))}};
R.placa=(p,ref)=>{const h=H(p.x,p.z);p.abs=h+p.y+(ref===undefined?0:sobe(p.y,ref-h))};
// ---------- o terreno: pedaços de 1200 m, com a cor de satélite. É ele que esconde o que está atrás do morro
const CH=R.CH=1200,n=CH/P;R.grade=()=>{const g=new T.PlaneGeometry(CH,CH,n,n).rotateX(-Math.PI/2),I=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1,c=b+1,d=a+1;I.push(a,b,c,a,c,d)}g.setIndex(I);return g};
let gT=null,mT=null;const PE=new Map(),cor={value:null};
const pedaco=(i,j,S_)=>{const X=i*CH+CH/2,Z=j*CH+CH/2,k=i+'_'+j,t=tira.get(k);let g=gT;if(t){const I=[...gT.index.array],o=[];for(let q=0;q<I.length;q+=3)if(!t.has(q/3))o.push(I[q],I[q+1],I[q+2]);const p=[],G=gT.attributes.position;for(const q of o)p.push(G.getX(q),0,G.getZ(q));const V=novo.get(k)||[];for(let q=0;q<V.length;q+=6){let a=[V[q],V[q+1]],b=[V[q+2],V[q+3]],c=[V[q+4],V[q+5]];if((b[1]-a[1])*(c[0]-a[0])-(b[0]-a[0])*(c[1]-a[1])<0)[b,c]=[c,b];for(const v of[a,b,c])p.push(v[0]-X,0,v[1]-Z)}g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const N_=new Float32Array(p.length);for(let q=1;q<N_.length;q+=3)N_[q]=1;g.setAttribute('normal',new T.BufferAttribute(N_,3))}
 const m=new T.Mesh(g,mT);m.position.set(X,0,Z);m.renderOrder=-20;m.receiveShadow=true;S_.add(m);return{i,j,m,p:g!=gT}};
R.perto=(S_,x,z,r)=>{const i0=fl((x-r)/CH),i1=fl((x+r)/CH),j0=fl((z-r)/CH),j1=fl((z+r)/CH);for(const[k,b]of PE)if(b.i<i0-1||b.i>i1+1||b.j<j0-1||b.j>j1+1){S_.remove(b.m);if(b.p)b.m.geometry.dispose();PE.delete(k)}for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)if(i>=-14&&i<14&&j>=-14&&j<14&&!PE.has(i+'_'+j))PE.set(i+'_'+j,pedaco(i,j,S_))};
R.pinta=(mapa,PAL)=>{const n=816,d=new Uint8Array(n*n*4);for(let q=0;q<n*n;q++){const p=PAL[mapa[q>>1]>>(q&1?4:0)&15];d[q*4]=p[0];d[q*4+1]=p[1];d[q*4+2]=p[2];d[q*4+3]=255}const t=new T.DataTexture(d,n,n);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;cor.value=t;mT.userData.tem.value=1};
R.abre=async(base,v)=>{const g=u=>fetch(base+u+v).then(r=>{if(!r.ok)throw 0;return r}),[J,b]=await Promise.all([g('relevo.json').then(r=>r.json()),liso?null:g('relevo.bin').then(r=>r.arrayBuffer())]);R.base=J.base;const D=b&&new DataView(b),q=new Int32Array(N*N);let o=0;
 if(b)for(let j=0,k=0;j<N;j++)for(let i=0;i<N;i++,k++){let e=D.getInt8(o++);if(e==-128){e=D.getInt16(o,true);o+=2}q[k]=e+(j?q[k-N]:0)+(i?q[k-1]:0)-(i&&j?q[k-N-1]:0);A[k]=q[k]/25}
 const t=uR.value=new T.DataTexture(A,N,N,T.RedFormat,T.FloatType);t.needsUpdate=true;const G=new Uint16Array(N*N*2),h=T.DataUtils.toHalfFloat,a=(i,j)=>A[Math.min(N-1,Math.max(0,j))*N+Math.min(N-1,Math.max(0,i))];for(let j=0,k=0;j<N;j++)for(let i=0;i<N;i++){G[k++]=h((a(i+1,j)-a(i-1,j))/2/P);G[k++]=h((a(i,j+1)-a(i,j-1))/2/P)}const u=uG.value=new T.DataTexture(G,N,N,T.RGFormat,T.HalfFloatType);u.magFilter=u.minFilter=T.LinearFilter;u.needsUpdate=true;
 const ch=(x,z)=>fl(x/CH)+'_'+fl(z/CH);for(const id of J.tira){const c=id>>1,i=c%(N-1),j=fl(c/(N-1)),x=i*P-M,z=j*P-M,k=ch(x+1,z+1),li=((x%CH)+CH)%CH/P,lj=((z%CH)+CH)%CH/P;if(!tira.has(k))tira.set(k,new Set());tira.get(k).add((lj*n+li)*2+(id&1?0:1))}
 for(let i=0;i<J.novo.length;i+=6){const v=J.novo.slice(i,i+6).map(q=>q/10),k=ch((v[0]+v[2]+v[4])/3,(v[1]+v[3]+v[5])/3);if(!novo.has(k))novo.set(k,[]);novo.get(k).push(...v)}
 gT=R.grade();mT=new T.MeshLambertMaterial({color:'#fff'});if(liso)mT.depthWrite=false;else mT.defines={CHAO:1};const tem=mT.userData.tem={value:0};mT.onBeforeCompile=s=>{R.liga(s);s.uniforms.uCor=cor;s.uniforms.uTem=tem;s.vertexShader='varying vec2 vCor;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vCor=((modelMatrix*vec4(position,1.)).xz+16320.)/32640.;');s.fragmentShader='varying vec2 vCor;uniform sampler2D uCor;uniform float uTem;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb=uTem>.5?texture2D(uCor,vCor).rgb:vec3(.27,.23,.14);')};mT.customProgramCacheKey=()=>'terreno';R.ok=true};
return R})();
