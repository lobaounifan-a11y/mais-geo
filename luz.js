/* Luz dos jogos do Mais Geo: pega o desenho 2D pronto e acrescenta céu ou mar, reflexo, brilho (bloom),
   raios de sol, desfoque de movimento e cor. Sem WebGL, o jogo segue só com o desenho 2D.
   Corrida do Relevo usa a cena 'relevo'; o Snake usa a cena 'mapa'; o Trunfo usa só as texturas. */
const LUZ=(()=>{
/* ---------- ruído procedural que se repete sem emenda ---------- */
const N=512;let ruidoP;
const ruido=()=>{if(ruidoP)return ruidoP;const h=new Float32Array(N*N),hash=(x,y,s)=>{let a=Math.imul(x+s*131,374761393)+Math.imul(y+s*57,668265263)|0;a=Math.imul(a^a>>>13,1274126177);return((a^a>>>16)>>>0)/4294967296};
 let amp=.5;for(const per of[4,8,16,32,64]){const cel=N/per,gr=new Float32Array(per*per);for(let y=0;y<per;y++)for(let x=0;x<per;x++)gr[y*per+x]=hash(x,y,per);
  for(let y=0;y<N;y++){const v=y/cel,j=v|0,j1=(j+1)%per;let b=v-j;b=b*b*(3-2*b);for(let x=0;x<N;x++){const u=x/cel,i=u|0,i1=(i+1)%per;let a=u-i;a=a*a*(3-2*a);const p=gr[j*per+i],q=gr[j*per+i1],r=gr[j1*per+i],s=gr[j1*per+i1];h[y*N+x]+=amp*(p+(q-p)*a+(r-p+(p-q-r+s)*a)*b)}}amp*=.52}
 return ruidoP=h};
/* ---------- rochas: relevo do ruído vira normal map; cada rocha tem sua aspereza ---------- */
const ROCHA={solto:{g:9,b:3,asp:.95,esp:.05},camada:{g:3.6,b:7,asp:.8,esp:.1,faixa:1},basalto:{g:11,b:5,asp:.5,esp:.3},cristal:{g:8,b:4,asp:.32,esp:.5}};
const SOL=[.5,-.58,.64],MEIO=(()=>{const v=[SOL[0],SOL[1],SOL[2]+1],l=Math.hypot(...v);return v.map(c=>c/l)})();
const normal=(alt,x,y,f)=>{const e=(x+2)%N,w=(x+N-2)%N,s=(y+2)%N,n=(y+N-2)%N,dx=(alt[y*N+w]-alt[y*N+e])*f,dy=(alt[n*N+x]-alt[s*N+x])*f,l=1/Math.sqrt(dx*dx+dy*dy+1);return[dx*l,dy*l,l]};
const rocha=(base,tipo)=>{const R=ROCHA[tipo]||ROCHA.solto,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(base,0,0,N,N);const im=g.getImageData(0,0,N,N),d=im.data,r=ruido(),alt=new Float32Array(N*N);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,k=i*4,lum=(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/255;alt[i]=(R.faixa?r[(y*3%N)*N+x]*.65+r[i]*.35:r[i])*R.g*.55+lum*R.b*.35}
 const exp=2/(R.asp**4)+2;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,k=i*4,n=normal(alt,x,y,.75),dif=Math.max(0,n[0]*SOL[0]+n[1]*SOL[1]+n[2]*SOL[2]),br=Math.max(0,n[0]*MEIO[0]+n[1]*MEIO[1]+n[2]*MEIO[2])**exp*R.esp*255*(.4+r[(i*7)%(N*N)]),l=.4+dif*.86+(r[i]-.5)*.3;
  d[k]=d[k]*l*1.03+br;d[k+1]=d[k+1]*l+br;d[k+2]=d[k+2]*(l*.93+.07)+br}
 g.putImageData(im,0,0);return c};
/* sombra e luz soltas, para as montanhas do fundo */
let encostaP;const encosta=()=>{if(encostaP)return encostaP;const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N),d=im.data,r=ruido();for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=(y*N+x)*4,n=normal(r,x,y,16),l=n[0]*SOL[0]+n[1]*SOL[1]+n[2]*SOL[2]-.56,cl=l>0;d[k]=cl?255:22;d[k+1]=cl?244:30;d[k+2]=cl?205:70;d[k+3]=Math.min(1,Math.abs(l))*(cl?110:120)}g.putImageData(im,0,0);return encostaP=c};
/* volume nos desenhos: luz do lado do sol, sombra azulada do outro */
const volume=c=>{const g=c.getContext('2d');g.globalCompositeOperation='source-atop';const l=g.createLinearGradient(c.width,0,c.width*.12,c.height);l.addColorStop(0,'#fff3c44d');l.addColorStop(.42,'#fff3c400');l.addColorStop(.55,'#1b1f5200');l.addColorStop(1,'#1b1f5247');g.fillStyle=l;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over'};

/* ---------- WebGL ---------- */
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const CAB='precision highp float;varying vec2 v;uniform sampler2D A,Bt,Ct,Dt;uniform vec2 R,P;uniform float T;\n';/* R: tamanho em unidades do jogo; P: um pixel da textura */
const CENAF=CAB+`uniform vec3 c0,c1;uniform vec3 sol;uniform vec4 ag[5];
vec3 ceu(vec2 q){vec3 c=mix(c0,c1,clamp(q.y/(R.y*.75),0.,1.));vec2 u=vec2(q.x/900.,q.y/260.);
 float n=texture2D(Bt,u*.55+vec2(T*.003,0.)).r*.6+texture2D(Bt,u*1.5-vec2(T*.005,.3)).r*.4;
 c=mix(c,vec3(1.,.985,.95),smoothstep(.5,.72,n)*.42*(1.-smoothstep(.1,.62,q.y/R.y)));
 float d=length(q-sol.xy);c+=vec3(1.,.82,.5)*sol.z*(.3*exp(-d/90.)+.1*exp(-d/330.));
 return mix(c,vec3(1.,.985,.86),sol.z*smoothstep(35.,32.,d));}
vec3 cena(vec2 q){vec4 t=texture2D(A,vec2(q.x/R.x,1.-q.y/R.y));return ceu(q)*(1.-t.a)+t.rgb;}
void main(){vec2 q=vec2(v.x,1.-v.y)*R;vec3 c=cena(q);
 for(int i=0;i<5;i++){vec4 a=ag[i];float d=q.y-a.z;if(a.w>.5&&q.x>a.x&&q.x<a.y&&d>5.){
  float o=texture2D(Bt,vec2(q.x/520.+T*.03,q.y/90.-T*.09)).r-.5,k=1.+d*.05;
  vec2 m=vec2(clamp(q.x+(o*26.+sin(q.y*.35+T*2.6)*1.3)*min(k,3.),a.x+3.,a.y-3.),max(2.,a.z-6.-d*.92+o*10.));
  vec3 rf=cena(m);float f=.7*exp(-d/85.)+.05;c=mix(c,rf*vec3(.8,.95,1.02),f);
  c*=1.-.3*smoothstep(30.,260.,d);
  float b=smoothstep(.13,.24,o)*exp(-d/70.)*(.25+.75*exp(-abs(q.x-sol.x)/170.)*sol.z);c+=vec3(1.,.95,.78)*b*.75;}}
 gl_FragColor=vec4(c,1.);}`;
/* mapa visto de cima: onde o desenho é transparente há mar, com ondas e brilho do sol; sombras de nuvem passam por cima */
const MAPAF=CAB+`uniform vec4 quadro;uniform vec3 c0;
void main(){vec2 q=vec2(v.x,1.-v.y)*R;vec4 t=texture2D(A,v);
 if(q.x<quadro.x||q.y<quadro.y||q.x>quadro.z||q.y>quadro.w){gl_FragColor=vec4(c0,1.);return;}
 float g=texture2D(Bt,q/900.+vec2(T*.004,.1)).r,a=texture2D(Bt,q/300.+vec2(T*.016,T*.01)).r,b=texture2D(Bt,q/250.-vec2(T*.013,-T*.017)).r;
 vec3 mar=mix(vec3(.03,.53,.71),vec3(.07,.63,.78),smoothstep(.3,.68,g));
 float o=a-b;mar+=o*.13;float m=texture2D(Bt,vec2(q.x/70.+T*.03,q.y/26.-T*.05)).r-texture2D(Bt,vec2(q.x/60.-T*.04,q.y/22.)).r;mar+=vec3(.7,.95,1.)*smoothstep(.2,.36,m)*.15;
 vec2 s=vec2(R.x*.82,R.y*.1);mar+=vec3(1.,.93,.7)*smoothstep(.12,.3,m)*exp(-length(q-s)/(R.x*.3))*.55;
 vec3 c=mar*(1.-t.a)+t.rgb;
 float n=texture2D(Bt,q/1500.+vec2(T*.006,T*.002)).r;c*=1.-.13*smoothstep(.5,.64,n);
 gl_FragColor=vec4(c,1.);}`;
const CLARO=CAB+`uniform float branco;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(mod(float(i),2.)*2.-1.,i<2?-1.:1.);c+=texture2D(A,v+o*P).rgb*.25;}
 float m=max(c.r,max(c.g,c.b)),n=min(c.r,min(c.g,c.b)),s=m-n;float k=smoothstep(.86,1.,m)*(branco+.9*s*smoothstep(.45,.8,m));gl_FragColor=vec4(c*k,1.);}`;
const BORRA=CAB+`uniform vec2 dir;void main(){vec3 c=texture2D(A,v).rgb*.227;vec2 d=dir*P;
 c+=(texture2D(A,v+d*1.385).rgb+texture2D(A,v-d*1.385).rgb)*.316;c+=(texture2D(A,v+d*3.231).rgb+texture2D(A,v-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}`;
/* luz volumétrica: soma o céu aberto entre cada ponto e o sol; o que tapa o sol faz sombra no ar */
const RAIOS=CAB+`uniform vec3 sol;void main(){vec2 s=vec2(sol.x/R.x,1.-sol.y/R.y),d=(s-v)/26.,u=v+d*texture2D(Bt,gl_FragCoord.xy/64.).r;float r=0.,w=1.;
 for(int i=0;i<26;i++){vec2 k=(u-s)*R;r+=(1.-texture2D(A,u).a)*w*exp(-length(k)/130.);u+=d;w*=.985;}
 vec2 e=(v-s)*R;gl_FragColor=vec4(vec3(r/26.*exp(-length(e)/620.)),1.);}`;
const FINAL=CAB+`uniform vec4 mov;uniform vec3 raio,som,luz;uniform float forca,viv;uniform vec2 eu;
void main(){vec2 q=vec2(v.x,1.-v.y)*R;vec3 c=texture2D(A,v).rgb;
 if(mov.z>.5){float f=smoothstep(70.,230.,length(q-eu));vec2 d=vec2(mov.x/R.x,mov.y/R.y)*f;vec3 s=c;for(int i=1;i<5;i++){float k=float(i)/4.;s+=texture2D(A,v+d*k).rgb+texture2D(A,v-d*k).rgb;}c=s/9.;}
 vec3 b=texture2D(Bt,v).rgb*.55+texture2D(Ct,v).rgb*.75;c+=b*forca;
 c+=raio*texture2D(Dt,v).r*(1.-clamp(c,0.,1.)*.75);c=clamp(c,0.,1.);
 float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,viv);c=mix(c,c*c*(3.-2.*c),.28);
 c+=som*(1.-smoothstep(0.,.5,l))+luz*smoothstep(.45,1.,l);
 vec2 e=v-.5;c*=1.-dot(e,e)*.36;
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/190.;
 gl_FragColor=vec4(c,1.);}`;
const DIV={cena:1,b1:4,b1x:4,b2:12,b2x:12,raios:4},CENAS={relevo:CENAF,mapa:MAPAF};
/* cada tela do jogo tem a sua luz */
const nova=()=>{
let gl,cv,qual,pr={},tx={},fb={},vivo=false,larg=0,altu=0;
const prog=(f,n)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(n+': '+gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(n+': '+gl.getProgramInfoLog(p));const u={};for(let i=0,k=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<k;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}return pr[n]={p,u}};
const tex=(n,rep)=>{const t=tx[n]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);return t};
const inicia=(alvo,cena='relevo')=>{if(vivo)return true;try{cv=alvo;qual=cena;gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});if(!gl||gl.isContextLost())return false;
 [[CENAS[cena],'cena'],[CLARO,'claro'],[BORRA,'borra'],[RAIOS,'raios'],[FINAL,'final']].forEach(a=>prog(...a));
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 tex('jogo');tex('ruido',1);const r=ruido(),d=new Uint8Array(N*N);for(let i=0;i<d.length;i++)d[i]=Math.min(255,r[i]*255);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,N,N,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,d);
 for(const n in DIV){tex(n);fb[n]=gl.createFramebuffer()}larg=0;
 cv.onwebglcontextlost=e=>{e.preventDefault();vivo=false;eu.caiu?.()};return vivo=true}catch(e){console.warn('Luz desligada:',e.message);return vivo=false}};
const tamanho=(w,h)=>{if(w===larg&&h===altu)return;larg=w;altu=h;cv.width=w;cv.height=h;for(const n in DIV){const f=fb[n];f.w=Math.max(1,w/DIV[n]|0);f.h=Math.max(1,h/DIV[n]|0);gl.bindTexture(gl.TEXTURE_2D,tx[n]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,f.w,f.h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tx[n],0)}};
/* roda um programa: entradas em A, Bt, Ct, Dt; o destino vazio é a tela */
const roda=(n,saida,ent,val={},px)=>{const{p,u}=pr[n],f=fb[saida];gl.useProgram(p);gl.bindFramebuffer(gl.FRAMEBUFFER,f||null);gl.viewport(0,0,f?f.w:larg,f?f.h:altu);['A','Bt','Ct','Dt'].forEach((s,i)=>{if(!ent[i]||!u[s])return;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tx[ent[i]]);gl.uniform1i(u[s],i)});
 const e=fb[ent[0]];val={...val,P:px||(e?[1/e.w,1/e.h]:[1/larg,1/altu])};for(const k in val){if(!u[k])continue;const x=val[k];if(typeof x==='number')gl.uniform1f(u[k],x);else if(x.length>4)gl.uniform4fv(u[k],x);else gl['uniform'+x.length+'fv'](u[k],x)}gl.drawArrays(gl.TRIANGLES,0,3)};
/* o: medidas, cores e posições do quadro (veja luzQuadro em jogo.js) */
const pinta=(fonte,o)=>{if(!vivo)return;tamanho(fonte.width,fonte.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx.jogo);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,fonte);
 const g={R:o.R,T:o.T,sol:o.sol,branco:o.branco??.3};roda('cena','cena',['jogo','ruido'],{...g,c0:o.c0,c1:o.c1,ag:o.ag,quadro:o.quadro});
 roda('claro','b1',['cena'],g);roda('borra','b1x',['b1'],{dir:[1,0]});roda('borra','b1',['b1x'],{dir:[0,1]});
 roda('borra','b2x',['b1'],{dir:[2,0]});roda('borra','b2',['b2x'],{dir:[0,1.6]});roda('borra','b2x',['b2'],{dir:[1.6,0]});roda('borra','b2',['b2x'],{dir:[0,1]});
 if(qual==='relevo')roda('raios','raios',['jogo','ruido'],g);
 roda('final','',['cena','b1','b2','raios'],{...g,mov:o.mov,eu:o.eu,raio:o.raio,som:o.som,luz:o.luz,forca:o.forca,viv:o.viv})};
const eu={inicia,pinta,get vivo(){return vivo}};return eu};
const L=nova();L.nova=nova;Object.assign(L,{rocha,encosta,volume,N});return L;
})();
