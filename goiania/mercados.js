// Supermercados, atacarejos, mercados municipais e Ceasa de Goiânia no lugar e no tamanho reais (vista aérea), com a cara copiada de fotos públicas (Curta Mais, Jornal Opção, Wikimedia Commons).
// ap:1 = não achei foto boa da frente: lugar e tamanho são reais, a frente é aproximada.
// Mesmo jeito dos bares: x,z = meio da fachada; d = para onde a frente olha; frente em z=0, prédio em z>0. Quem olha da rua vê o +x à esquerda.
{const{fc,telha,grade}=KIT,{bx,lt,laje,muro,palm,arv,moita,chao,disco}=KES,{O,nova,troca,arco,vagas}=KFA,PI=Math.PI,{cos,sin,hypot,min,max,round,abs,atan2}=Math;
const BR='#ffffff',NG='#23272a',VD='#2c3f4d',AS='#54575a',CZ='#b4b2aa',PS='#c9c4b8';
const COR=['#e9e9e6','#b3261f','#2b2f33','#8f979c','#2b4a7d','#d9d6cd','#5c6166','#7a1f24'];
// carro parado, de frente para o prédio
const carro=(p,x,z,i)=>{p.cx(x,.32,z,1.75,.62,4,COR[i%8]);p.cx(x,.94,z+.25,1.5,.52,2.2,'#1f272d');p.cx(x,1.46,z+.25,1.4,.05,1.9,COR[i%8]);for(const s of[-1.25,1.25])p.cx(x,0,z+s,1.8,.6,.62,'#17191b')};
const poste=(p,x,z,h=8)=>{p.ca([x,-.3,z],[x,h,z],.09,'#cfd3d5',.06);p.cx(x,h,z,2.2,.1,.35,'#e6e9ea')};
// estacionamento na frente: e = quanto espaço livre tem até a rua
const patio=(p,L,x0,x1,e,o={})=>{chao(L,x0,x1,-e,0,o.c||AS);if(e<9){chao(L,x0,x1,-min(e,2.4),0,PS);if(e>6.4)filas(p,x0,x1,-e+.3,o.k||0);return}chao(L,x0,x1,-2.6,0,PS);let n=0;for(let z=-e+.6;z<-7.5;z+=10.6){filas(p,x0+2,x1-2,z,n++);if(z+5<-8.5&&n<4)filas(p,x0+2,x1-2,z+5,n++)}for(let x=x0+9;x<x1-4;x+=min(34,x1-x0-14))poste(p,x,-e*.55);for(let x=x0+5;x<x1;x+=26)for(let k=0;k<5;k++){p.cx(x+k*.32,.55,-3.2,.07,.5,.8,'#b9bfc3');p.cx(x+k*.32,.1,-3.2,.06,.45,.06,'#b9bfc3')}};
const filas=(p,x0,x1,z,s)=>{const n=max(1,round((x1-x0)/2.75)),w=(x1-x0)/n;if(n<50)vagas(p,x0,x1,z);for(let i=0;i<n;i++)if((i*7+s*5+(i*i)%11)%10<(n>24?4:6))carro(p,x0+(i+.5)*w,z+2.3,i*3+s)};
// galpão com telhado claro, claraboias e máquinas de ar
const galpao=(p,x0,x1,z0,z1,h,c,t='#d5d2c9',pb)=>{bx(p,x0,x1,0,h,z0,z1,c);laje(p,x0,x1,h,z0,z1,t,pb||c);const W=x1-x0,D=z1-z0,n=min(8,max(2,round(W/12)));for(let i=1;i<n;i++)bx(p,x0+W*i/n-.35,x0+W*i/n+.35,h+.74,h+.84,z0+2,z1-2,'#eef0ee');for(let i=0;i<min(5,round(W*D/900));i++)p.cx(x0+W*(.15+.18*i),h+.74,z0+D*(i%2?.62:.38),2.6,1.3,1.8,'#a9aeb0')};
// faixa de cor em volta do prédio todo
const volta=(p,x0,x1,z0,z1,y0,y1,c,q=.12)=>{for(const[z,d]of[[z0,-1],[z1,1]])bx(p,x0-q,x1+q,y0,y1,d<0?z-q:z-.3,d<0?z+.3:z+q,c);for(const[x,d]of[[x0,-1],[x1,1]])bx(p,d<0?x-q:x-.3,d<0?x+.3:x+q,y0,y1,z0,z1,c)};
const vidro=(p,x0,x1,y0,y1,z,c='#31434d',q='#d5d9da')=>{bx(p,x0,x1,y0,y1,z-.1,z+.05,c);const n=max(1,round((x1-x0)/2.6));for(let i=0;i<=n;i++)p.cx(x0+(x1-x0)*i/n,y0,z-.13,.1,y1-y0,.08,q);bx(p,x0,x1,y1*.68,y1*.68+.09,z-.15,z-.08,q)};
const larg=(s,h)=>grade(s,24).w*h/24;
// palavras de cores diferentes na mesma linha; x = meio; a partir da esquerda de quem olha
const linha=(L,ps,x,y,z,h,ang=PI,g=.12)=>{const w=ps.map(([s])=>larg(s,h)),T=w.reduce((a,b)=>a+b)+g*h*(ps.length-1);let u=T/2;ps.forEach(([s,c],i)=>{const d=u-w[i]/2;if(ang==PI)lt(L,s,x+d,y,z,99,h,c);else lt(L,s,x,y,z+d*(ang>0?1:-1),99,h,c,ang);u-=w[i]+g*h})};
const anel=(L,x,y,z,r,c,n=24)=>disco(L,x,y,z,r,c,n);
const totem=(p,x,z,h,c='#cfd3d5',r=.28)=>p.ca([x,-.3,z],[x,h,z],r,c,r*.85);

// ---------- as redes
// Assaí: faixa azul de metal canelado, placa laranja com o sol nascendo, ATACADISTA em branco, colunas azuis e bandeirinhas
const AZ='#1b3f9c',assai=(p,L,W,D,e)=>{const a=-W/2,b=W/2,H=8.6;galpao(p,a,b,0,D,H,'#eae7df','#d9d6cd',AZ);volta(p,a,b,0,D,4.9,H+.75,AZ);volta(p,a,b,0,D,5.15,5.4,'#f6b21b',.18);
 const c=e>9?7:1.2,m=min(W/2-2,42);bx(p,-m,m,4.7,H+.9,-c,-.1,AZ);bx(p,-m-.05,m+.05,5.15,5.4,-c-.06,0,'#f6b21b');const n=min(60,round(m*2/1.1));for(let i=0;i<n;i++)p.cx(-m+(i+.5)*m*2/n,5.5,-c-.05,.14,H-4.7,.1,'#2b55bd');
 vidro(p,-m*.9,m*.9,.1,4.1,0);for(const s of[-1,1])bx(p,s*m*.96-1.4,s*m*.96+1.4,0,4.6,-.3,0,s<0?'#f08a24':'#f6b21b');if(c>2)for(let x=-m+.8;x<=m;x+=(m*2-1.6)/max(2,round(m/7))){p.cx(x,0,-c+.6,.55,4.8,.55,AZ);p.cx(x,0,-c+.6,.7,1,.7,'#f6b21b')}
 const x=min(7,m*.34),z=-c-.2;anel(L,x,H-.1,z-.02,2.7,'#f59c1d',32);anel(L,x,H+.3,z-.05,2,'#ffd04a',28);bx(p,x-4.9,x+4.9,5.55,H+.1,z-.12,z,'#d8401f');bx(p,x-4.8,x+4.8,7,H+.05,z-.15,z-.1,'#f07d22');bx(p,x-4.8,x+4.8,7.9,H+.02,z-.17,z-.13,'#f8ad2c');lt(L,'ASSAÍ',x,5.85,z-.2,8.6,2.05,BR);lt(L,'ATACADISTA',x-5.4-min(6,m*.3),6.2,z-.12,min(12,m*.58),1.5,BR)},
 assaiJ=(p,L,W,D,e)=>{patio(p,L,-W/2,W/2,e);if(e>9){const C=['#c5212c','#1b3f9c','#f08a24','#f6c81b'];for(let i=0;i<12;i++){const x=-W/2+2+i*3.1;p.ca([x,-.2,-e+.3],[x,4.4,-e+.3],.04,'#e6e6e2',.03);p.cx(x-.55,3.4,-e+.3,1.1,.9,.04,C[i%4])}const x=W/2-4;totem(p,x,-e+1.5,9.4,AZ,.4);p.cx(x,8.2,-e+1.5,5.4,2.4,.5,'#e2571f');anel(L,x,10.5,-e+1.22,1.4,'#f8ad2c');lt(L,'ASSAÍ',x,8.6,-e+1.2,4.8,1.3,BR)}};
// Atacadão: cobertura alta de postes laranja, testeira laranja com o meio branco, o A grandão com as listras verdes
const LJ='#ef4423',VA='#1f7a3d',atacadao=(p,L,W,D,e)=>{const a=-W/2,b=W/2,H=9;galpao(p,a,b,0,D,H-.6,'#eceae4','#d9d6cd',LJ);volta(p,a,b,0,D,6.3,H-.1,LJ);const c=e>10?9:1,m=min(W/2-1,38),z=-c;
 bx(p,-m,m,5.9,9.4,z,z+.5,LJ);bx(p,-m,m,5.9,6.1,z,.1,'#f1efe9');bx(p,-m,m,6.1,6.3,z+.3,.1,'#c9c8c2');for(const s of[-m,m])bx(p,s-.15,s+.15,5.9,9.4,z,.1,LJ);
 {const w=min(m*.86,19),t=(x0,x1,y0,y1,k)=>fc(L,[x0,y0,z-.05],[x1,y0,z-.05],[x1-k*1.6,y1,z-.05],[x0+k*1.6,y1,z-.05],[0,0,-1],'#f4f2ea');t(-w,w,5.95,9.35,-1)
  const X=w-4.2;lt(L,'A',X,6.1,z-.3,7,5.2,LJ);for(let i=0;i<4;i++)bx(p,X-3.1+i*.15,X+3.1-i*.15,7.5+i*.52,7.82+i*.52,z-.42,z-.34,VA);lt(L,'ATACADÃO',-2.6,6.75,z-.25,w*1.35,2,VA)}
 vidro(p,-m*.9,m*.9,.1,3.9,0);bx(p,-m*.95,m*.95,4,5.2,-.4,0,LJ);if(c>2)for(let x=-m+1;x<=m-.9;x+=(m*2-2)/max(2,round(m/7)))for(const zz of[z+.8,z+5]){p.cx(x,0,zz,.5,6,.5,LJ);for(let k=0;k<4;k++)p.cx(x,k*.3,zz,.56,.3,.56,k%2?NG:'#f6c81b')}};
// Bretas: laranja por cima e cinza por baixo, a torre marrom de ripas com a bola laranja; no atacarejo, a faixa é vermelha e amarela
const LB='#e5692f',bola=(p,L,x,y,z,r,c=LB)=>{anel(L,x,y,z,r,BR,28);anel(L,x,y,z-.03,r*.94,c,28);lt(L,'Bretas',x,y-r*.02,z-.08,r*1.5,r*.55,'#1f4a35');lt(L,'cencosud',x,y-r*.5,z-.08,r*1,r*.26,BR);anel(L,x-r*.72,y+r*.72,z-.05,r*.14,'#1f7a5a',10)},
 bretas=(p,L,W,D,e,k=0)=>{const a=-W/2,b=W/2,H=7;galpao(p,a,b,0,D,H,LB,'#e0ddd4','#e9e4da');volta(p,a,b,0,D,0,3.1,'#b7ab9c',.08);volta(p,a,b,0,D,0,.5,'#8b8378',.14);const X=k*(W/2-4.9);
  bx(p,X-4.9,X+4.9,0,8.8,-.6,6,'#3b2a22');for(let y=4.2;y<8.7;y+=.3)bx(p,X-4.92,X+4.92,y,y+.07,-.66,-.6,'#5a4133');for(const s of[-1,1])bx(p,X+s*4.6-.35,X+s*4.6+.35,0,3.5,-.75,0,LB);bx(p,X-4.9,X+4.9,3.5,4.1,-.8,0,LB);lt(L,'Seja Bem-vindo!',X,3.6,-.84,5,.36,BR);vidro(p,X-4.2,X+4.2,.1,3.4,-.64,'#2b3437','#e9ecec');bola(p,L,X,6.9,-.72,1.55);lt(L,'SUPERMERCADOS',X,4.45,-.72,7.6,.72,BR);
  for(const s of[-1,1]){const x=X+s*(4.9+W*.13);if(abs(x)<W/2-3&&W>34){bx(p,x-2,x+2,3.6,6.2,-.16,0,s<0?'#f2c230':'#4f9a3f');lt(L,s<0?'OFERTAS':'FEIRA',x,4.6,-.2,3.4,.8,s<0?'#a3281c':BR)}}
  for(const s of[-1,1])if(k!=-s){bola(p,L,s*(W/2-3.4),5.6,-.16,1)}},
 ataB=(p,L,W,D,e)=>{const a=-W/2,b=W/2,H=8,R='#d0232a',Y='#f5c21c';galpao(p,a,b,0,D,H,'#e7e3d9','#e0ddd4',R);volta(p,a,b,0,D,4.5,H+.72,R);volta(p,a,b,0,D,4.1,4.6,Y,.2);const c=e>8?4.5:.6;bx(p,a,b,4.1,4.6,-c,0,Y);bx(p,a,b,4.6,H+.5,-c,-c+.3,R);if(c>1)for(let x=a+1;x<b;x+=(W-2)/max(3,round(W/9)))p.cx(x,0,-c+.5,.5,4.1,.5,Y);vidro(p,-W*.3,W*.3,.1,3.6,0);
  const X=min(W*.16,11);lt(L,'Atacarejo',X-9.5,5.2,-c-.1,min(12,W*.3),2.1,BR);p.cx(X,4.4,-c-.2,1,2,.3,R);bola(p,L,X,7.5,-c-.3,2.5,R)},
 bretasJ=(p,L,W,D,e,k=0)=>{patio(p,L,-W/2,W/2,e,{k:1});if(e>3.5){const X=k*(W/2-4.9);for(const s of k?[-k]:[-1,1]){palm(p,X+s*7.5,-2.2,7.5,1);moita(p,X+s*7.5-1.4,X+s*7.5+1.4,-2.2,'#4f8a3c',.45)}}},
 ataBJ=(p,L,W,D,e)=>{patio(p,L,-W/2,W/2,e);if(e>6){const x=-W/2+5,z=-e+2;totem(p,x,z,9.5,'#f5c21c',.35);p.cl(x,-.2,z,.5,1.4,'#d0232a');for(const s of[-1,1])bola(p,L,x,11.2,z-.3,2.3,'#d0232a');p.cx(x,9.4,z,1.6,3.6,.4,'#d0232a')}};
// Prezunic: azul-royal por cima, cinza por baixo, o painel de azulejos azuis, verdes e brancos e a bola azul
const AR='#1f2fa6',VL='#7ec832',pz=(L,x,y,z,h,ang)=>linha(L,[['prez',BR],['un',VL],['ic',BR]],x,y,z,h,ang,.02),
 prezunic=(p,L,W,D,e,k=0)=>{const a=-W/2,b=W/2,H=8,X=k*(W/2-3.9);galpao(p,a,b,0,D,H,'#a9adb2','#d5d5d2',AR);volta(p,a,b,0,D,3.3,H+.72,AR);volta(p,a,b,0,D,0,.4,'#6f7479');
  bx(p,X-3.9,X+3.9,0,9.3,-.5,4,AR);const T=['#2743c9','#3f8fe0',VL,'#173a86','#dfeaf5','#2f9b6a'];for(let i=0;i<7;i++)for(let j=0;j<5;j++){const x=X-3.5+i,y=4+j;bx(p,x+.04,x+.96,y+.04,y+.96,-.56,-.5,T[(i*3+j*5+(i*j)%4)%6]);if((i+j)%3==0)disco(L,x+.5,y+.5,-.6,.42,T[(i+j*2+2)%6],12)}
  anel(L,X,8.4,-.66,1.7,'#5fb0ee',26);anel(L,X,8.4,-.69,1.58,'#2a62c8',26);pz(L,X,8.05,-.75,.72);bx(p,X-3.9,X+3.9,3.1,3.9,-.7,0,AR);pz(L,X,3.25,-.76,.5);vidro(p,X-3,X+3,.1,3,-.54,'#1f282e','#9aa0a5');
  const w=W/2-3.9;if(k){pz(L,-k*3.9,5,-.2,1.5);const s=k,g=s*PI/2;for(const zz of[D*.14,D*.55])pz(L,s*(W/2+.2),5,zz,2,g)}else for(const s of[-1,1])pz(L,s*(3.9+w*.5),5,-.2,1.8)},
 prezJ=(p,L,W,D,e,k)=>{patio(p,L,-W/2,W/2,e,{k:2});if(!k&&e>4)for(const s of[-1,1])palm(p,s*6,-2,8,1)};
// Pão de Açúcar: chapa preta canelada, os painéis verdes de triângulos com os dois morros, tijolinho na entrada e o totem verde
const VP='#3f9a3c',folha=(p,L,x,y,z,s)=>{const P=[];for(let i=0;i<20;i++){const t=i/20*2*PI;P.push([x+cos(t)*2.3*s*(1+.12*sin(t)),y+sin(t)*1.45*s*(1+.1*cos(t))])}for(const[k,c,d]of[[1.08,'#1f6b2c',0],[1,BR,-.03]])for(let i=1;i<19;i++){const q=j=>[x+(P[j][0]-x)*k,y+(P[j][1]-y)*k,z+d];fc(L,q(0),q(i),q(i+1),q(i+1),[0,0,-1],c)}for(const[u,r,c]of[[.35,.62,'#1f7a3d'],[-.4,.46,'#8cc63f']]){for(let i=0;i<8;i++){const A=i*PI/8,B=(i+1)*PI/8;fc(L,[x+u*s,y+.05*s,z-.06],[x+u*s+cos(A)*r*s,y+.05*s+sin(A)*r*1.5*s,z-.06],[x+u*s+cos(B)*r*s,y+.05*s+sin(B)*r*1.5*s,z-.06],[x+u*s+cos(B)*r*s,y+.05*s+sin(B)*r*1.5*s,z-.06],[0,0,-1],c)}}lt(L,'Pão de Açúcar',x,y-.72*s,z-.1,3.5*s,.5*s,'#1f5a2c')},
 pda=(p,L,W,D,e)=>{const a=-W/2,b=W/2,H=7.4,N='#1b2026',G='#0f6b43',V='#7bc62d',X=W*.1,g=6.6;galpao(p,a,b,0,D,H-.7,'#e9e2d4','#d5d2c9','#3a3f43');volta(p,a,b,0,D,3.2,H,N,.14);
  // chapa preta canelada à esquerda, os três painéis verdes, tijolinho e vidro à direita
  for(let x=X+g;x<b;x+=.55)p.cx(x,3.2,-.2,.12,H-3.2,.14,'#2b3239');bx(p,a-.2,X-g,0,6.3,-.35,0,'#b9713f');for(let y=.4;y<6.2;y+=.4)bx(p,a-.22,X-g,y,y+.04,-.38,-.35,'#d39a6b');bx(p,a-.25,X-g,6.3,6.55,-.45,.1,'#6d4a35');bx(p,X-g-.35,X-g,0,7.3,-.4,0,'#e9e2d4');
  const P=[[G,V],[V,N],[N,V],[G,G],[V,G],[G,N]];for(const u of[-4.6,4.6])for(let r=0;r<4;r++)for(let c=0;c<2;c++){const x=X+u-1.9+c*1.9,y=2.3+r*1.55,q=P[(r*2+c+(u>0?0:3))%6],z=-.62,k=(r+c)%2;bx(p,x,x+1.9,y,y+1.55,-.6,-.1,q[0]);fc(L,[x+1.9,y,z],[x,y+(k?0:1.55),z],[x+(k?1.9:0),y+1.55,z],[x+(k?1.9:0),y+1.55,z],[0,0,-1],q[1])}
  bx(p,X-2,X+2,2.3,8.7,-.75,-.1,G);for(const[u,v,r,c]of[[.45,.0,.95,G],[-.6,-.1,.68,V]])for(const[k,d,C]of[[1.1,-.78,BR],[1,-.8,c]]){for(let i=0;i<10;i++){const q=t=>[X+u+cos(t)*r*k,6.1+v+sin(t)*r*(sin(t)>0?1.45:.25)*k,d-(u<0?.03:0)];fc(L,[X+u,6.1+v,d-(u<0?.03:0)],q(i*PI/5),q((i+1)*PI/5),q((i+1)*PI/5),[0,0,-1],C)}}lt(L,'Pão de Açúcar',X,4.9,-.82,3.7,.62,BR);
  const r0=a+1.2,r1=X-g-1.2;if(r1-r0>7){const m=(r0+r1)/2;vidro(p,m,r1,.6,5.2,-.4,'#31434d','#eef0ee');for(const y of[1.8,3])bx(p,m,r1,y,y+.07,-.56,-.48,'#eef0ee');vidro(p,r0,m-1,.1,3.1,-.4,'#3a4750');bx(p,r0-.6,m-.4,3.1,3.9,-3,0,N);lt(L,'ENTRADA',(r0+m-1)/2,3.3,-3.05,5,.42,BR)}},
 pdaJ=(p,L,W,D,e)=>{patio(p,L,-W/2,W/2,e,{c:'#6d6f70'});if(e>5){const x=-W/2+3.4,z=-e+1.6;p.cx(x,-.3,z,1.7,5.6,.7,'#6db33f');p.cx(x,1.8,z,1.74,.06,.74,'#3f8a2c');p.cx(x,3.6,z,1.74,.06,.74,'#3f8a2c');p.cx(x,5.2,z,.7,.9,.4,'#2f7a3a');p.cx(x,6.2,z,3.4,2,.34,'#1f6b2c');folha(p,L,x,7.2,z-.22,1);arv(p,W/2-3,-e+2,5.5)}};
// Costa Atacadão: cobertura alta de metal claro com a faixa azul em cima e a vermelha embaixo, colunas prateadas, placa azul e vermelha
const AC='#1d3d8f',placaC=(p,L,x,y,z,w)=>{const h=w*.4;bx(p,x-w/2-.12,x+w/2+.12,y-.12,y+h+.12,z-.05,z+.1,BR);bx(p,x-w/2,x+w/2,y+h*.34,y+h,z-.1,z,AC);bx(p,x-w/2,x+w/2,y,y+h*.34,z-.1,z,'#c8202f');lt(L,'COSTA',x,y+h*.42,z-.15,w*.88,h*.48,BR);lt(L,'ATACADÃO',x,y+h*.07,z-.15,w*.8,h*.19,BR)},
 costa=(p,L,W,D,e)=>{const a=-W/2,b=W/2,H=8.6;galpao(p,a,b,0,D,H,'#dcdedf','#cfd1cf','#2f5fb5');volta(p,a,b,0,D,H-.2,H+.72,'#2f5fb5',.16);volta(p,a,b,0,D,5,5.35,'#c8202f',.16);volta(p,a,b,0,D,0,1.7,AC,.1);const c=min(8,max(.8,e-1)),m=min(W/2-1,40);
  bx(p,-m,m,5.2,8.5,-c,-c+.3,'#d4d7d9');for(let i=0,n=min(70,round(m*2));i<n;i++)p.cx(-m+(i+.5)*2*m/n,5.5,-c-.04,.1,2.9,.08,'#b4b9bc');bx(p,-m,m,8.4,9.2,-c-.02,-c+.35,'#2f5fb5');bx(p,-m,m,5,5.4,-c-.06,-c+.35,'#c8202f');bx(p,-m,m,8.9,9.1,-c,.1,'#c9ccce');for(const s of[-m,m])bx(p,s-.15,s+.15,5,9.2,-c,.1,'#d4d7d9');if(c>3)for(let x=-m+2;x<m;x+=(m*2-4)/max(2,round(m/8)))p.cl(x,-.2,-c+1.2,.4,5.5,'#c3c8cb',{n:10});
  vidro(p,-m*.45,m*.45,.1,4.3,0);placaC(p,L,min(9,m*.3),5.7,-c-.2,8.4);for(let i=0;i<4;i++){const x=(i<2?1:-1)*m*(.58+.24*(i%2));bx(p,x-2.3,x+2.3,2.1,3.9,-.2,0,BR);lt(L,['ARROZ','FEIJÃO','CARNE','LEITE'][i],x,3,-.25,3.8,.6,AC);lt(L,'OFERTA',x,2.3,-.25,3,.5,'#c8202f')}};
// Barão Atacarejo: faixa vermelha lisa, beiral amarelo, placa branca com a bola amarela
const baraoP=(p,L,x,y,z,w,h)=>{bx(p,x-w/2,x+w/2,y,y+h,z-.1,z+.1,'#f6f5f0');disco(L,x,y+h/2,z-.14,h*.43,'#f7c61c',26);lt(L,'BARÃO',x,y+h*.33,z-.2,w*.86,h*.36,'#1c3f8f');lt(L,'ATACADISTA',x,y+h*.72,z-.2,w*.5,h*.1,'#c8202f');lt(L,'ATACAREJO',x,y+h*.18,z-.2,w*.5,h*.1,'#c8202f')},
 barao=(p,L,W,D,e)=>{const a=-W/2,b=W/2,H=8.2,R='#d3201f';galpao(p,a,b,0,D,H,'#b9a68f','#d9d6cd',R);volta(p,a,b,0,D,4.6,H+.72,R);const c=min(3.5,max(.5,e-.5));bx(p,a,b,4,4.7,-c,0,'#f5bd1a');volta(p,a,b,0,D,4,4.7,'#f5bd1a',.2);bx(p,a,b,4.7,H+.7,-.5,0,R);baraoP(p,L,W*.06,4.75,-.62,8.4,4.3);for(let x=a+2;x<b;x+=(W-4)/max(3,round(W/10)))p.cx(x,0,-c+.3,.3,4,.3,'#8c7d6b');vidro(p,W*.06-6,W*.06+6,.1,3.5,0);for(let i=0;i<5;i++)bx(p,-W*.1-i*3.4-1,-W*.1-i*3.4+1,1.4,3.2,-.1,0,'#5a4638')},
 baraoJ=(p,L,W,D,e)=>{patio(p,L,-W/2,W/2,e);if(e>3){const x=-W/2+4,z=-e+1;totem(p,x,z,9,NG,.3);p.cx(x,8.8,z,6,3.4,.4,NG);baraoP(p,L,x,9,z-.24,5.6,3)}};
// Carrefour, Tatico e Oba: cores da marca
const carref=(p,L,W,D,e)=>{const a=-W/2,b=W/2,H=9,A='#1f4fa3',R='#d8262c';galpao(p,a,b,0,D,H,'#efeee9','#cfcfca',BR);volta(p,a,b,0,D,H-.5,H+.72,A,.16);volta(p,a,b,0,D,0,.9,'#8f979c');const m=min(W/2-2,34);bx(p,-m,m,4.4,5,-3.4,0,A);for(let x=-m+1;x<m;x+=(m*2-2)/max(2,round(m/6)))p.cx(x,0,-3.1,.4,4.4,.4,'#d5d9da');vidro(p,-m*.9,m*.9,.1,4.1,0);bx(p,-15,15,5,11.4,-.5,1.5,BR);bx(p,-15.2,15.2,11.3,11.7,-.6,1.6,A);
  const X=10.2,Y=8.1,z=-.6,t=(...q)=>{const c=q.pop();fc(L,...q.map(([x,y])=>[X+x,Y+y,z]),[0,0,-1],c)};t([3.1,0],[.5,2.1],[.5,1],[1.7,0],R);t([3.1,0],[.5,-2.1],[.5,-1],[1.7,0],R);t([-3.1,0],[-.5,2.1],[-.5,1],[-1.7,0],A);t([-3.1,0],[-.5,-2.1],[-.5,-1],[-1.7,0],A);lt(L,'Carrefour',-4,6.9,-.6,17,2.5,A)},
 tatico=(p,L,W,D,e)=>{const a=-W/2,b=W/2,H=7.6,R='#cf2027';galpao(p,a,b,0,D,H,'#eee9e0','#dfdbd1',R);volta(p,a,b,0,D,4.4,H+.72,R);volta(p,a,b,0,D,4.2,4.5,BR,.2);const c=min(2.6,max(.4,e-.4)),m=min(W/2-1,32);bx(p,-m,m,4,4.5,-c,0,'#f4c11c');const g=min(W*.3,15);bx(p,-g,g,4.5,9.6,-.5,2,R);bx(p,-g-.2,g+.2,9.5,9.8,-.6,2.1,BR);lt(L,'TATICO',0,5.5,-.58,g*1.6,2.9,BR);vidro(p,-m*.7,m*.7,.1,3.7,0);for(const s of[-1,1])if(W/2>g+8)lt(L,'SUPERMERCADO',s*(g+(W/2-g)/2),5.6,-.2,(W/2-g)*.8,1,BR)},
 oba=(p,L,W,D,e)=>{const a=-W/2,b=W/2,H=9,A='#f28c1e';galpao(p,a,b,0,D,H,'#efece4','#e6e3da',BR);volta(p,a,b,0,D,0,1,'#6b8f3f');bx(p,-W*.4,W*.4,4.3,4.8,-3.4,0,'#8a5f3c');for(let x=-W*.38;x<W*.39;x+=W*.76/6)p.cx(x,0,-3,.3,4.3,.3,'#8a5f3c');vidro(p,-W*.36,W*.36,.1,4,0);const x=0;bx(p,-9,9,5,10.6,-.5,1.5,A);lt(L,'oba',0,6.7,-.6,14,3.1,BR);for(const[u,c]of[[3.2,'#5fae3a'],[4,'#8cc63f']])fc(L,[u,9.5,-.62],[u+.9,10.1,-.62],[u+.5,10.9,-.62],[u-.1,10.3,-.62],[0,0,-1],c);lt(L,'HORTIFRUTI',0,5.45,-.6,9,.8,BR)},
 feira=(p,x0,x1,z)=>{const C=['#e0442c','#f28c1e','#f5c832','#5fae3a','#8a3f7a','#c8d94a'];for(let i=0,x=x0;x<x1;x+=2.1,i++){p.cx(x,.1,z,1.8,.6,1.2,'#9a6b3f');for(let k=0;k<6;k++)p.bo(x-.6+k%3*.6,.85,z-.28+(k/3|0)*.55,.24,C[(i+k%2)%6],{n:6,m:4})}};
const so=(p,L,W,D,e)=>patio(p,L,-W/2,W/2,e);
// Moreira menor: amarelo com a faixa azul
const moreira=(p,L,W,D,e)=>{const a=-W/2,b=W/2,A='#23479c';galpao(p,a,b,0,D,7,'#ecc15f','#cfd1cb','#ecc15f');volta(p,a,b,0,D,0,1,A);const c=.9;bx(p,a,b,3.7,4.4,-c,0,A);const g=min(W*.34,11);bx(p,-g,g,4.4,9,-.5,1,A);bx(p,-g,g,4.4,5.3,-.6,0,'#d8432a');lt(L,'gente da gente - 100% goiano',0,4.6,-.66,g*1.7,.5,'#f7d34a');lt(L,'HIPER',g*.55,7.7,-.58,g*.7,1,'#e8452c');lt(L,'moreira',0,5.55,-.58,g*1.75,1.95,BR);vidro(p,-W*.34,W*.34,.1,3.5,0)};

// ---------- as lojas: nome, fachada, pátio, [x, z, dx, dz, largura, fundo, espaço livre na frente], esquina, ap, nome no mapa que sai
const rede=(id,n,f,j,[x,z,dx,dz,W,D,e],k=0,ap=0,t)=>{const E=min(e,34);nova(id,n,x,z,dx,dz,[[-W/2-1,-max(E,1),W/2+1,D+1]],O([-W/2,W/2,0,D]),(p,L)=>f(p,L,W,D,E,k),(p,L)=>j(p,L,W,D,E,k),ap,t);ESCOLAS[ESCOLAS.length-1].c='Compras'};
const TA=/assa[ií]/i,TT=/atacad[aã]o$/i,TB=/bretas/i,TP=/p[aã]o de a/i,TC=/costa atac/i;
rede('assai-t8','Assaí Atacadista (Praça Walter Santos)',assai,assaiJ,[-1485.9,1283.2,.993,-.121,114.8,150.3,34],0,0,TA);
rede('assai-t9','Assaí Atacadista (T-9)',assai,assaiJ,[-5910.1,3230.7,.031,1,133.9,71.9,1.5],0,0,TA);
rede('assai-perimetral','Assaí Atacadista (Perimetral Norte)',assai,assaiJ,[-6525,-3315.2,.633,.774,100.4,151.7,34],0,0,TA);
rede('assai-independencia','Assaí Atacadista (Independência)',assai,assaiJ,[108.2,-1992.3,-.289,-.957,157.9,90.7,28],0,0,TA);
rede('assai-buritis','Assaí Atacadista (Av. Rio Verde)',assai,assaiJ,[-2654.2,7006.9,.433,.902,104.7,164.3,11],0,0,TA);
rede('atacadao-norte','Atacadão (Independência)',atacadao,so,[-803.2,-1823.4,.961,-.278,73.1,171.3,22],0,0,TT);
rede('atacadao-goias-norte','Atacadão (Goiás Norte)',atacadao,so,[-1988.9,-5420.5,.995,-.101,207.5,113,34],0,0,TT);
rede('atacadao-perimetral','Atacadão (Perimetral Norte)',atacadao,so,[-5781.6,-3855,.518,.855,70.2,90.2,34],0,0,TT);
rede('atacadao-garavelo','Atacadão (Rio Verde, Garavelo)',atacadao,so,[-7403.9,5400.8,.746,-.666,128.4,65.5,13.6],0,0,TT);
rede('atacadao-rio-verde','Atacadão (Jardins Mônaco)',atacadao,so,[-5005.1,7589,.762,-.648,97.1,124.3,13],0,0,TT);
rede('atacadao-romeiros','Atacadão (Rodovia dos Romeiros)',atacadao,so,[-11759.5,-2547,0,1,92.1,132.7,34],0,0,TT);
rede('bretas-t34','Bretas (Avenida T-34)',bretas,bretasJ,[-1216.8,2501.9,.788,-.615,44,46.2,4.3],-1,0,TB);
rede('bretas-fuad-rassi','Bretas (Setor Nova Vila)',bretas,bretasJ,[341.2,-2993.4,.307,.952,88.7,37.4,18],0,0,TB);
rede('bretas-gameleiras','Bretas (Av. das Gameleiras)',bretas,bretasJ,[4305.8,1862,.976,-.217,61.5,68.5,9],0,0,TB);
rede('bretas-floresta','Bretas (Rua Floresta)',bretas,bretasJ,[2434.8,5483.3,.999,-.053,95,61.6,26],0,0,TB);
rede('bretas-t2','Bretas (Avenida T-2)',bretas,bretasJ,[-3897,417.9,.155,.988,56.6,81.7,26],0,0,TB);
rede('bretas-sereno','Bretas (Rua do Sereno)',bretas,bretasJ,[-6918.6,-6914.4,-.424,.906,102.6,60.5,11],0,0,TB);
rede('bretas-goia','Bretas (Avenida E-6)',bretas,bretasJ,[-5861.8,1732.5,.074,.997,24.2,26.1,1.2],0,0,TB);
rede('bretas-sol-nascente','Bretas Atacarejo (Sol Nascente)',ataB,ataBJ,[-4174.6,466.2,.981,-.195,55.5,44.2,34],0,0,TB);
rede('bretas-ana-lucia','Bretas Atacarejo (Jardim Ana Lúcia)',ataB,ataBJ,[-6164.5,1818.6,-.184,-.983,80.7,59.6,1],0,0,TB);
rede('bretas-santa-maria','Bretas Atacarejo (Bairro Goiá)',ataB,ataBJ,[-7586.1,-28.4,.195,.981,39,35.8,24],0,0,TB);
rede('bretas-sao-jose','Bretas Atacarejo (Setor São José)',ataB,ataBJ,[-4443.2,-1905.9,0,1,49.8,70.5,21],0,0,TB);
rede('bretas-cardoso','Bretas Atacarejo (Bairro Cardoso)',ataB,ataBJ,[-6952.6,9596.4,-.325,.946,103,65.6,4.5],0,0,TB);
rede('bretas-garavelo','Bretas Atacarejo (Garavelo)',ataB,ataBJ,[-10154.6,9796.6,.982,.191,117.4,58.7,30],0,0,TB);
rede('bretas-vila-pedroso','Bretas Atacarejo (Vila Pedroso)',ataB,ataBJ,[7374,-2388,-.08,.997,64,68,15],0,0,TB);
rede('prezunic','Prezunic (Anhanguera)',prezunic,prezJ,[-706.4,-527.1,.282,.959,22,92.3,1.2],1,0,TB);
rede('prezunic-veiga-jardim','Prezunic (Veiga Jardim)',prezunic,prezJ,[-2450,11734.5,-.244,.97,109,56,1],0,1,TB);
rede('pao-de-acucar-t63','Pão de Açúcar (T-63)',pda,pdaJ,[-1431.6,3703,-.037,-.999,65.4,48.5,9.7],0,0,TP);
rede('pao-de-acucar-t15','Pão de Açúcar (T-15)',pda,pdaJ,[-1712.5,3162.7,.803,-.596,44.8,51.2,12],0,0,TP);
rede('pao-de-acucar-oeste','Pão de Açúcar (Setor Oeste)',pda,pdaJ,[-920.1,336.7,.294,.956,56.8,51.6,13.5],0,0,TP);
rede('pao-de-acucar-sul','Pão de Açúcar (Avenida E)',pda,pdaJ,[1343.4,1728.1,0.937,-0.348,49.1,49.4,2.9],0,0,TP);
rede('costa-br153','Costa Atacadão (BR-153)',costa,so,[2339,3640.5,.775,.632,144.8,63.1,3.8],0,0,TC);
rede('costa-pedro-ludovico','Costa Atacadão (Pedro Ludovico)',costa,so,[-72.6,3728.4,.999,-.046,147.1,59.6,2.1],0,0,TC);
rede('costa-ville','Costa Atacadão (Avenida Ville)',costa,so,[-8799.2,7891.3,-.69,.724,36.2,23.8,20],0,0,TC);
rede('barao-novo-mundo','Barão Atacarejo (Jardim Novo Mundo)',barao,baraoJ,[4668.7,-1903.5,.76,.64,61,106,6],0,0,/bar[aã]o atac/i);
rede('carrefour-sul','Carrefour (BR-153)',carref,so,[2499.9,3423.7,.895,.446,140.9,159.1,13.5],0,1,/carrefour/i);
rede('carrefour-sudoeste','Carrefour (Sudoeste)',carref,so,[-4351.4,3159.9,.192,.981,134.7,116.6,34],0,1,/\|carrefour/i);
rede('tatico-campinas','Tatico (Setor Centro-Oeste)',tatico,so,[-3192.3,-1532.9,.301,-.954,89.2,40.8,1.2],0,1,/tat[ií]co/i);
rede('tatico-c4','Tatico (Avenida C-4)',tatico,so,[-3038.1,1725.6,.226,-.974,68.8,88.6,1],0,1,/tat[ií]co/i);
rede('tatico-garavelo','Tatico (Av. da Igualdade)',tatico,so,[-8668.7,10145,.697,-.717,70.5,57.5,1],0,1,/tat[ií]co/i);
rede('tatico-aparecida','Tatico (Aparecida)',tatico,so,[-1795.6,9754,-.975,-.224,94.2,71.3,34],0,1,/tat[ií]co/i);
rede('oba','Oba Hortifruti (T-5)',oba,(p,L,W,D,e)=>{patio(p,L,-W/2,W/2,min(e,30));feira(p,-W*.33,-4,-1.6);feira(p,5,W*.33,-1.6)},[-1327.5,3611.4,.049,.999,47.8,41.2,30],0,1,/oba hort/i);
rede('moreira-t63','Hiper Moreira (T-63)',moreira,so,[-468.4,3622.4,.025,1,53,22.8,1],0,0,/moreira/i);
rede('moreira-sudoeste','Moreira (Sudoeste)',moreira,so,[-4254.8,4133.2,.383,.924,37.2,33.9,1],0,0,/moreira/i);
const COM=id=>{ESCOLAS[ESCOLAS.length-1].c='Compras'};

// Hiper Moreira da Perimetral: a caixona azul com o letreiro, o toldo azul em curva e o paredão amarelo acompanhando a avenida
nova('hiper-moreira','Hiper Moreira (Perimetral)',-2745,688,-.02,1,[[-46,-4,46,52],[46,3,104,70],[100,24,146,86]],O([-45,45,0,50],[46,95,6,58],[98,136,26,47],[98,121,47,72]),(p,L)=>{const A='#23479c',Y='#e8b64c',T='#cfd1cb';
 const S=(x0,z0,x1,z1,d,h,c)=>{const l=hypot(x1-x0,z1-z0),ry=-atan2(z1-z0,x1-x0),nx=-(z1-z0)/l,nz=(x1-x0)/l,m=(k)=>[(x0+x1)/2+nx*k,(z0+z1)/2+nz*k],r=(k,w,y,hh,dd,cc)=>{const[a,b]=m(k);p.cx(a,y,b,w,hh,dd,cc,{ry})};r(d/2,l,0,h,d,c);r(d/2,l-.5,h,.3,d-.5,T);r(-.1,l,h-.3,.9,.5,c);r(-1.6,l,3.6,.5,3.4,A);r(-.15,l*.96,.3,2.9,.3,'#3a4750');for(let i=0;i<8;i++){const u=(i+.5)/8-.5;const[a,b]=m(-.12);p.cx(a+(x1-x0)*u,5.2,b+(z1-z0)*u,1.5,1.5,.3,'#8a5f2c',{ry})}for(let i=0;i<5;i++){const u=(i+.5)/5-.5;const[a,b]=m(d/2);p.cx(a+(x1-x0)*u,h+.3,b+(z1-z0)*u,.8,.12,d-3,'#eef0ee',{ry})}};
 S(100,20,136,37,46,7.4,Y);S(45,0,101,20.5,52,8.2,Y);
 galpao(p,-45,45,0,50,7.6,Y,T);bx(p,-45,8,0,8.6,-.2,12,'#c9ccd0');for(const[x0,x1]of[[-45,-4],[-4,45]]){fc(L,[x0,4.9,0],[x1,4.9,0],[x1,3.7,-4],[x0,3.7,-4],[0,1,-.3],A);fc(L,[x0,4.9,0],[x1,4.9,0],[x1,3.7,-4],[x0,3.7,-4],[0,-1,.3],A);bx(p,x0,x1,3.2,3.75,-4.1,-3.95,A)}for(let x=-44;x<45;x+=8.8)p.cx(x,0,-3.7,.3,3.5,.3,A);vidro(p,-43,43,.1,3.5,0);
 bx(p,2,34,4.9,14,-1,6,A);bx(p,2,34,4.9,6.5,-1.15,0,'#d8432a');lt(L,'gente da gente - 100% goiano',18,5.2,-1.2,27,1,'#f7d34a');lt(L,'HIPER',27.5,11.3,-1.1,11,2.3,'#ee4a2f');lt(L,'moreira',18,6.9,-1.1,29,4.1,BR);bx(p,20,28,8,18,8,16,A);bx(p,20.5,27.5,18,18.3,8.5,15.5,T);p.ca([10,7,12],[10,21,12],.1,'#d9dcdd',.06);p.cx(8.6,18.6,12,2.8,1.9,.05,'#2b8a4b');p.cx(8.6,19.2,12,2.82,.5,.06,'#f5d020');
 bx(p,-45,-36,0,14,-.6,5,A);bx(p,-44,-37,8.4,13.4,-.7,-.5,'#d8432a');lt(L,'HIPER',-40.5,7,-.66,6,1.1,BR);{const t=i=>i*PI/12;for(let i=-2;i<14;i++)p.ca([-40.5+cos(t(i))*1.7,10.8+sin(t(i))*1.7,-.8],[-40.5+cos(t(i+1))*1.7,10.8+sin(t(i+1))*1.7,-.8],.3,'#f7d34a',.3)}},
 (p,L)=>{chao(L,-46,46,-4,0,PS)},0,/hiper moreira/i);COM();

// Mercadinho Jaó: o casarão azul-claro de frontões em degraus com moldura branca, a torre branca da porta, janelas de blocos de vidro e as palmeirinhas
nova('mercadinho-jao','Mercadinho Jaó',3023.1,-3324.7,-.845,-.535,[[-17,-7,17,30]],O([-16,16,.3,29]),(p,L)=>{const A='#74a9d8',B='#4f86bd',M='#1f4f86';
 galpao(p,-16,16,.5,29,6.4,A,'#3a4552',BR);const fr=(x0,x1,h,z=0)=>{const w=x1-x0;bx(p,x0,x1,0,h,z,z+1.2,A);bx(p,x0+w*.14,x1-w*.14,h,h+.55,z,z+1.2,A);bx(p,x0+w*.3,x1-w*.3,h+.55,h+1.1,z,z+1.2,A);for(const[u,y]of[[0,h],[.14,h+.55]])for(const s of[0,1]){const q=s?[x1-w*(u+.16),x1-w*u]:[x0+w*u,x0+w*(u+.16)];bx(p,q[0]-.1,q[1]+.1,y-.02,y+.16,z-.1,z+1.3,BR)}bx(p,x0+w*.3-.1,x1-w*.3+.1,h+1.08,h+1.26,z-.1,z+1.3,BR);for(const x of[x0,x1])p.cx(x,0,z,.22,h,.16,BR)};
 fr(-16,-10.4,7.6,-.3);fr(-10.3,-5.8,6.2);fr(-5.7,-1.9,5.6);fr(1.9,5.8,5.6);fr(5.9,10.3,6.2);fr(10.4,16,7.6,-.3);bx(p,-1.9,1.9,0,5.2,.2,1.4,A);
 for(const s of[-1,1]){const X=s*13.2;bx(p,X-2.5,X+2.5,4.3,6.7,-.5,-.3,BR);bx(p,X-2.9,X+2.9,4.8,6.2,-.5,-.3,BR);bx(p,X-2.35,X+2.35,4.45,6.55,-.55,-.4,M);bx(p,X-2.75,X+2.75,4.95,6.05,-.55,-.4,M);lt(L,'MERCADINHO',X,5.6,-.6,4.9,.58,BR);lt(L,'JAÓ',X,4.65,-.6,2.6,.66,BR);
  for(const[x,y,w,h]of[[X,1.1,4,1.7],[s*8.1,1.1,3.2,1.7],[s*8.1,4,3.2,1.2],[s*3.8,1.1,2.6,1.7]]){const z=x==X?-.34:-.04;bx(p,x-w/2-.15,x+w/2+.15,y-.15,y+h+.15,z-.06,z,M);bx(p,x-w/2,x+w/2,y,y+h,z-.1,z,'#bfe3d4');for(let i=1;i<w/.5;i++)p.cx(x-w/2+i*.5,y,z-.11,.04,h,.04,BR);for(let k=1;k<h/.5;k++)bx(p,x-w/2,x+w/2,y+k*.5,y+k*.5+.04,z-.13,z-.09,BR)}}
 bx(p,-.55,.55,3.4,10.6,-.5,.6,BR);for(const s of[-1,1])bx(p,s*.85-.3,s*.85+.3,3.4,8.6,-.3,.6,BR);bx(p,-2.7,2.7,3.1,3.45,-2.6,.3,'#2f6fb0');bx(p,-2.8,2.8,3.4,3.55,-2.7,.3,BR);for(const s of[-1,1])p.cl(s*2.3,-.2,-2.2,.2,3.4,BR,{n:10});vidro(p,-1.7,1.7,.1,2.9,.15,'#2b3a44',BR)},
 (p,L)=>{chao(L,-17,17,-5.8,0,'#a9a59c');for(const x of[-11.5,-6.2,6.2,11.5])palm(p,x,-1.2,2.4);for(const[i,x]of[-15,-8.6,-4,4.2,9,14].entries())carro(p,x,-3.7,i*3+1)},0,/mercadinho ja/i);COM();

// ---------- mercados municipais e Ceasa (lugares com perguntas: só troca o desenho)
const mun=(id,x,z,dx,dz,b,ob,f,j,ap,t)=>{troca(id,x,z,dx,dz,b,ob,f,j);const l=LUGARES.find(e=>e.id==id);if(l){l.ap=ap;l.tira=t}};
const mesa=(p,x,z,c='#d9a62e')=>{p.cx(x,0,z,.12,.7,.12,NG);p.cx(x,.7,z,.9,.06,.9,c);for(const s of[-1,1]){p.cx(x+s*.8,0,z,.4,.45,.4,c);p.cx(x+s*1,.42,z,.06,.45,.4,c)}};
// loja de porta de enrolar, com a mercadoria na frente
const loja=(p,x,w,h,z,c,ab,i)=>{bx(p,x-w/2,x+w/2,0,h,z-.06,z+.05,ab?'#2a2420':'#9aa0a3');if(ab){const C=['#e0442c','#f28c1e','#f5c832','#5fae3a','#c98f4e','#8a3f7a'];for(let k=0;k<4;k++){p.cx(x-w*.36+k*w*.24,0,z-.5,w*.2,.7,.7,'#8a5f3c');p.cx(x-w*.36+k*w*.24,.7,z-.5,w*.18,.22,.6,C[(i+k)%6]);p.cx(x-w*.36+k*w*.24,1.5,z-.12,w*.16,.8,.1,C[(i*2+k+1)%6])}p.bo(x,h-.4,z-.2,.12,'#ffe3a0',{n:6,m:4})}else for(let y=.3;y<h;y+=.3)bx(p,x-w/2,x+w/2,y,y+.03,z-.1,z-.05,'#7d8386');bx(p,x-w/2,x+w/2,h+.05,h+.75,z-.12,z,c)};
const NOM=['QUEIJOS','PASTEL','FRUTAS','PAMONHA','AÇOUGUE','DOCES','ERVAS','PEIXARIA','CALDO DE CANA','EMPÓRIO'];
// bloco municipal: lojas em volta, marquise, nome na testeira
const bloco=(p,L,W,D,H,c,c2,nome,o={})=>{const a=-W/2,b=W/2;bx(p,a,b,0,H,0,D,c);laje(p,a,b,H,0,D,o.t||'#8f8d86',c);const n=round(W/4.6),w=W/n;for(let i=0;i<n;i++){const x=a+(i+.5)*w;loja(p,x,w*.8,2.7,0,[c2,'#c8332b','#2f6fb0','#d99a2b','#3f8a4a'][i%5],i%4!=2,i);lt(L,NOM[(i*3+(o.k||0))%10],x,2.95,-.16,w*.7,.42,BR)}
 const m=round(D/5);for(const s of[a,b])for(let i=0;i<m;i++){const z=(i+.5)*D/m;p.cx(s,0,z,.16,2.7,D/m*.78,i%3?'#9aa0a3':'#2a2420');p.cx(s,2.8,z,.24,.65,D/m*.78,[c2,'#2f6fb0','#d99a2b'][i%3])}volta(p,a,b,0,D,3.7,4,o.m||'#d9d6cd',1.5);lt(L,nome,0,H-(H-4)*.5-.55,-.16,W*.62,1.25,c2)};

// Mercado do Bairro Popular (Mercado da 74): paredão ocre com a beirada de telha em curva, o portão em arco e o nome em cima; dentro, telhados em volta do pátio e os pilares ocre
mun('mercado-do-bairro-popular',-645.2,-1386.4,.953,-.304,[[-28,-4,28,24]],O([-28,-3.2,0,23],[3.2,28,0,23],[-3.2,3.2,14,23]),(p,L)=>{const C='#d3a141',C2='#b98a34',T='#a8512f',W='#f3efe4';
 const P=x=>abs(x)>8?0:2.1*cos(x/8*PI/2)+.55;for(let i=0;i<32;i++){const x0=-8+i*.5,y=4.9+(P(x0)+P(x0+.5))/2,g=x0+.25;bx(p,x0,x0+.5,abs(g)<2.9?3.5+.75*cos(g/2.9*PI/2):0,y,-.25,.35,C);p.cx(g,y,.05,.5,.16,1,W);if(i%2)p.cx(g,y+.15,.05,.42,.16,1.1,T)}
 for(const s of[-1,1]){bx(p,s<0?-28:8,s<0?-8:28,0,4.9,-.25,.35,C);bx(p,s<0?-28:8,s<0?-8:28,4.9,5.06,-.5,.6,W);for(let x=8.3;x<28;x+=.8)p.cx(s*x,5.05,.05,.5,.16,1.1,T)}
 for(let i=0;i<12;i++){const a=-3.1+i*6.2/12,b=a+6.2/12,y=x=>3.5+.75*cos(x/3.1*PI/2);p.ca([a,y(a),-.34],[b,y(b),-.34],.16,W,.16)}for(const s of[-1,1])bx(p,s*3.1-.18,s*3.1+.18,0,3.6,-.4,.4,W);bx(p,-2.9,2.9,2.3,3.5,0,.2,'#4f2f2a');for(let y=2.4;y<3.5;y+=.2)bx(p,-2.9,2.9,y,y+.03,-.03,0,'#3a211e');
 {const s='MERCADO POPULAR',w=[...s].map(c=>c==' '?.36:larg(c,.82)+.1),t=w.reduce((a,b)=>a+b);let u=t/2;[...s].forEach((c,i)=>{const x=u-w[i]/2;if(c!=' ')lt(L,c,x,4.5+.62*cos(x/(t/2)*PI/2),-.31,2,.82,'#2f3338');u-=w[i]})}
 for(const s of[-1,1])for(const[x,y,w,h]of[[s*6,1.3,1.2,2.3]]){for(const k of[-.3,.3])p.cx(x+k,y,-.3,.05,h,.05,'#7a5a24');for(const k of[.2,h/2,h-.2])p.cx(x,y+k,-.3,w,.05,.05,'#7a5a24')}for(const k of[-.12,.12])p.cx(k,5.2,-.3,.05,1.1,.05,'#7a5a24');for(let i=0;i<14;i++)for(let j=0;j<2;j++)p.cx(8.2+i*.5,.7+j*.5,-.32,.42,.42,.12,'#b9bcbb');
 // lojas em volta do pátio
 for(const[x0,x1,z0,z1]of[[-28,-3.4,.4,6],[3.4,28,.4,6],[-28,28,17,23]]){bx(p,x0,x1,0,3.4,z0,z1,C2);telha(L,p,x0-.5,z0-.1,x1+.5,z1+.7,3.7,T,1.7,'#954527')}for(const s of[-1,1]){bx(p,s*25-3,s*25+3,0,3.4,6,17,C2);telha(L,p,s*25-3.5,5,s*25+3.5,18,3.7,T,1.6,'#954527')}
 for(let i=0;i<9;i++){const x=-21+i*5.2;loja(p,x,4,2.5,16.9,['#c8332b','#2f6fb0','#3f8a4a'][i%3],i%3!=1,i)}telha(L,p,-20,8.6,20,14.4,4.3,T,1.7,'#954527');for(let i=0;i<7;i++)for(const z of[9.1,13.9])p.cx(-18+i*6,0,z,.5,4,.5,C);for(let i=0;i<6;i++)p.bo(-15+i*6,3.7,11.5,.2,'#ffe3a0',{n:6,m:5})},
 (p,L)=>{chao(L,-28,28,-4,0,PS);chao(L,-22,22,0,17,'#8f5f4a');for(let i=0;i<14;i++)mesa(p,-16.5+(i%7)*5.5,10.2+(i/7|0)*2.6,i%3?'#e6b82e':'#b3261f')},0,/optiv.s/i);

// Mercado Central: três andares de cobogó bege com a faixa laranja em cima, o pátio de carros na Rua 3 com a placa branca, palmeiras e os ciprestes
mun('mercado-central',277.5,-720,.28,.96,[[-18,-32,18,0],[-22,0,56,33]],O([-21,55.5,1,32],[-5,-3.6,-32,-30.6],[3.6,5,-32,-30.6]),(p,L)=>{const C='#d8cdb4',B='#8c7a5f',J='#e8912a';
 bx(p,-21,55.5,0,13,1,32,C);bx(p,-21.3,55.8,10.6,13,.5,32.3,J);bx(p,-20.5,55,12.9,13.1,1.5,31.5,'#4a4946');for(let y=11;y<12.9;y+=.35)bx(p,-21.3,55.8,y,y+.05,.44,.5,'#c77518');bx(p,-21,55.5,0,3.5,.9,1.2,'#2f3234');for(let x=-20.5;x<55.5;x+=5.05)p.cx(x,0,.8,.7,3.6,.7,C);
 for(const y of[3.6,7.1]){bx(p,-21.1,55.6,y,y+.5,.4,1,'#efe6d0');bx(p,-21,55.5,y+.5,y+3.3,.85,1,'#4a4034');for(let i=0;i<102;i++)p.cx(-20.6+i*.75,y+.5,.7,.3,2.9,.35,C);bx(p,-21,55.5,y+1.9,y+2.1,.5,1,C)}bx(p,16,34,9.5,10.7,.3,.9,'#efe6d0');lt(L,'MERCADO MUNICIPAL',25,9.75,.22,16,.75,'#b3261f');lt(L,'MERCADO MUNICIPAL',-5,11.3,.38,20,1,BR);
 // placa da entrada
 for(const s of[-1,1]){bx(p,s*4.3-.7,s*4.3+.7,-.4,3.1,-32,-30.6,'#6d6a66');for(let y=.3;y<3;y+=.5)bx(p,s*4.3-.72,s*4.3+.72,y,y+.05,-32.03,-30.58,'#8a8782')}bx(p,-7.6,7.6,3.1,5,-32.3,-30.4,'#f3f1ec');lt(L,'Mercado Central de Goiânia',0,3.55,-32.36,14,.95,'#c5212c')},
 (p,L)=>{chao(L,-18,18,-32,1,'#77787a');for(const[z,x0,x1]of[[-24,-17.5,-4.5],[-12,-17.5,-4.5],[-24,4.5,17.5],[-12,4.5,17.5]]){for(const x of[x0+.4,x1-.4])p.cx(x,0,z+2.5,.2,2.7,.2,'#8f9598');p.cx((x0+x1)/2,2.7,z+2.5,x1-x0,.16,5.4,'#cfcabd');filas(p,x0,x1,z,x0)}
 for(const s of[-1,1]){const a=s<0?-17.8:8,b=s<0?-8:17.8;p.cx((a+b)/2,1.9,-30.8,b-a,.9,1.2,'#e8912a');for(let x=a;x<=b;x+=1.4)p.cx(x,-.3,-31,.07,2.4,.07,'#8a5a20')}
 for(const x of[-10,-12.4,-15.6]){p.ca([x,-.3,-29],[x,2,-29],.2,'#6b5138',.16);p.co(x,6.2,-29,.95,8.8,'#2f4a2c',{n:8})}for(const[x,h]of[[9.5,6.5],[11.5,8],[13.4,6.8]])palm(p,x,-28.6,h);arv(p,15.8,-28.8,4.6);p.ca([-7.2,-.3,-32.5],[-7.2,1.7,-32.5],.05,NG,.05);p.bo(-7.2,1.8,-32.5,.5,'#2f8fc0',{n:10,m:7})},0,/central queijos|fid.lis/i);

// Mercado da Vila Nova: o quarteirão baixo na 5ª Avenida, com lojas em volta e os dois telhados claros no meio
mun('mercado-da-vila-nova',1124.6,-1866.4,.957,-.29,[[-29,-2,29,55]],O([-28,28,.5,53]),(p,L)=>{bloco(p,L,56,52,5.6,'#ece4d0','#b3261f','MERCADO DA VILA NOVA',{k:1,t:'#5f5d58'});for(const s of[-1,1]){bx(p,s*6.6-6.4,s*6.6+6.4,6,7.6,14,38,'#d9d2c2');telha(L,p,s*6.6-6.8,13.4,s*6.6+6.8,38.6,7.8,'#efe3cf',1.5,'#e2d5bf')}},(p,L)=>{chao(L,-29,29,-2,.4,PS)},1,/dom emp/i);
// Mercado de Campinas: a quadra inteira entre a Benjamin Constant e a São Paulo, telhado claro com o rasgo escuro no meio
mun('mercado-de-campinas',-3589.5,-1104.8,-.33,.944,[[-35,-1.6,35,37]],O([-34,34,.3,36]),(p,L)=>{bloco(p,L,68,35.5,6,'#f0ead9','#1f5aa3','MERCADO DE CAMPINAS',{k:4,t:'#e9e5db'});bx(p,-24,20,6.7,6.9,16,19.5,'#3a3d40');for(const z of[10,25])bx(p,-30,30,6.7,7.5,z-3,z+3,'#f4f1ea')},(p,L)=>{chao(L,-34,34,-1.6,.3,PS)},1,/restaurante do jesus/i);
// Mercado Pedro Ludovico: o bloco da Avenida Circular, com o lanternim branco
mun('mercado-pedro-ludovico',190.5,3648.2,-.998,.05,[[-14,-3,14,50]],O([-12,12,.4,48]),(p,L)=>{bloco(p,L,23.6,47,5.4,'#efe9da','#237a8c','MERCADO PEDRO LUDOVICO',{k:7,t:'#a7aaa8'});bx(p,-7,7,6,7.4,7,42,'#f6f5f0');bx(p,-.4,.4,7.4,7.5,7,42,'#9aa0a3');for(let i=0;i<8;i++)for(const s of[-1,1])p.cx(s*7,6.3,10+i*4.1,.1,.8,2.6,VD)},(p,L)=>{chao(L,-14,14,-3,.3,PS);for(const x of[-9,-3.4,8.5])mesa(p,x,-1.7,'#f3f1ec')},1,/liq shoes/i);
// Camelódromo do Centro: o galpão comprido com a entrada larga, boxes cheios de mercadoria e o telhado gasto
mun('camelodromo-do-centro',60.5,-818,-.96,.28,[[-16,-3,16,84]],O([-15,-5,.3,82],[5,15,.3,82],[-5,5,16,82]),(p,L)=>{const A='#2b6fb3';for(const s of[-1,1])bx(p,s*10-5,s*10+5,0,6,.3,82,'#ddd2bd');bx(p,-5,5,0,6,16,82,'#ddd2bd');bx(p,-5,5,4.2,6,.3,16,'#ddd2bd');laje(p,-15,15,6,.3,82,'#a2958c','#cfc4b0');for(let z=8;z<80;z+=9)bx(p,-14,14,6.7,7.1,z,z+.6,'#8c8079');
 bx(p,-15.2,15.2,4.4,7.4,-.7,.4,A);lt(L,'CAMELÓDROMO',0,5.2,-.78,22,1.6,BR);lt(L,'CENTRO COMERCIAL POPULAR',0,4.6,-.78,13,.4,'#ffe08a');bx(p,-15.5,15.5,4,4.3,-2.6,0,'#d9d6cd');const C=['#e0442c','#f5c832','#2f8fc0','#5fae3a','#d94f9a','#f28c1e'];for(let i=0;i<4;i++){const x=(i<2?-1:1)*(7.6+(i%2)*4.9);bx(p,x-2.1,x+2.1,0,3.2,.1,.3,'#2a2420');for(let k=0;k<12;k++)p.cx(x-1.7+(k%6)*.68,1+(k/6|0)*1.1,-.1,.5,.9,.25,C[(i*3+k*5)%6]);bx(p,x-2.1,x+2.1,3.2,3.9,-.05,.3,C[i])}for(const s of[-1,1])for(let i=0;i<5;i++)for(let k=0;k<2;k++)p.cx(s*4.7,.9+k*1.2,2+i*2.7,.3,1,1.9,C[(i+k*2)%6]);bx(p,-5,5,0,4.2,15.9,16,'#2a2420');for(let i=0;i<4;i++)bx(p,-3.5,3.5,4,4.1,2+i*3.6,2.3+i*3.6,'#fff6d6')},(p,L)=>{chao(L,-16,16,-3,.3,PS);chao(L,-4.6,4.6,0,16,'#8f8c84')},1,/anhanguera shopping/i);

// Ceasa: os galpões compridos com a cobertura de conchas de concreto na beirada, caminhões e caixas coloridas entre eles
const cam=(p,x,z,c,i,ry=0)=>{const C=cos(ry),S=sin(ry),q=(u,y,v,w,h,d,k)=>p.cx(x+u*C+v*S,y,z-u*S+v*C,w,h,d,k,{ry});q(0,.9,1.2,2.3,i%3?2.4:.9,5.4,i%3?'#e9e7e0':'#9a6b3f');q(0,.5,-2.6,2.2,2,1.8,c);q(0,1.5,-3.52,1.9,.8,.1,'#1f272d');for(const v of[-2.4,2.6])q(0,0,v,2.35,.95,.95,'#17191b')};
mun('ceasa-goias',5560,-6000,-.998,.06,[[-122,-88,126,148]],O([64,108,31,145],[-26,18,27,143],[-118,-74,29,144],[10,118,-85,-49],[-70,-66,-50,-38],[-46,-42,-50,-38]),(p,L)=>{const C='#d9d2c3';
 const gal=(x0,x1,z0,z1,h)=>{bx(p,x0+5,x1-5,0,h,z0+4,z1-4,'#d5cfc0');bx(p,x0+1,x1-1,h-.3,h,z0+1,z1-1,'#8a867c');const n=round((z1-z0)/7),w=(z1-z0)/n;for(let i=0;i<n;i++){const a=z0+i*w,N=7,P=k=>{const t=k/N;return[a+w*t,h+1.9*sin(t*PI)]};for(let k=0;k<N;k++){const[A,B]=P(k),[E,F]=P(k+1);fc(L,[x0-1,B,A],[x0-1,F,E],[x1+1,F,E],[x1+1,B,A],[0,1,(k-N/2+.5)*.3],i%2?'#efe6d6':'#e2d8c6');for(const[s,x]of[[-1,x0-1],[1,x1+1]])fc(L,[x,h-.1,A],[x,h-.1,E],[x,F,E],[x,B,A],[s,0,0],k%2?'#b7ad9b':'#a89e8c')}for(const x of[x0+1.5,x1-1.5])p.cx(x,0,a,.5,h,.5,C)}
  const K=['#c8332b','#2f8f4a','#2f6fb0','#e0a62e','#e9e7e0'];for(let i=0;i<round((z1-z0)/6);i++)for(const[s,x]of[[-1,x0+2.8],[1,x1-2.8]]){const z=z0+7+i*6;if(z<z1-5){const H=1+((i*7+(s>0?3:0))%4)*.45;p.cx(x,0,z,1.4,H,2.4,K[(i*3+(s>0?1:0))%5]);p.cx(x+s*.2,H,z+.4,1,.5,1.4,K[(i+2)%5])}p.cx(s<0?x0+4.95:x1-4.95,0,z,.12,3,3.6,i%3?'#3a3530':'#7d8386')}};
 gal(65,107,32,144,5.4);gal(-25,17,28,142,5.4);gal(-117,-75,30,143,5.4);gal(12,116,-84,-50,6);for(const[x,z]of[[86,28.5],[-4,24.5],[-96,26.5]]){bx(p,x-7,x+7,4,5.2,z-.3,z,'#1f8a55');lt(L,x>50?'GALPÃO 1':x>-50?'GALPÃO 2':'GALPÃO 3',x,4.25,z-.36,11,.75,BR)}
 // portaria
 for(const x of[-68,-44]){bx(p,x-1.2,x+1.2,0,6.4,-45.2,-42.8,'#e9e5da')}bx(p,-70,-42,6.2,8.6,-46.5,-41.5,'#1f8a55');bx(p,-70.1,-41.9,6.1,6.5,-46.6,-41.4,'#f5c832');lt(L,'CEASA GOIÁS',-56,6.75,-46.64,20,1.5,BR);for(const x of[-61,-51]){bx(p,x-1.1,x+1.1,0,2.8,-46,-42,'#efece3');bx(p,x-1.12,x+1.12,1.1,2.1,-45.6,-42.4,VD)}},
 (p,L)=>{chao(L,-122,122,-34,148,'#6f6d69');chao(L,-122,6,-88,-34,'#6f6d69');const K=['#2b6fb3','#c8332b','#e9e7e0','#e0a62e','#3f8a4a'];for(let i=0;i<9;i++){cam(p,60.5,40+i*11.5,K[i%5],i,-PI/2);if(i%2)cam(p,22,38+i*11.5,K[(i+2)%5],i+1,PI/2);if(i%3)cam(p,-30,36+i*11.5,K[(i+1)%5],i+2,-PI/2);if(i%2==0)cam(p,-69.5,40+i*11.5,K[(i+3)%5],i,PI/2)}for(let i=0;i<12;i++){const x=i%2?44:-50,z=40+i*8;for(let k=0;k<3;k++)p.cx(x+k*1.3-1.3,0,z,1.1,.9+(i+k)%3*.55,1.1,['#c8332b','#2f8f4a','#2f6fb0','#e0a62e'][(i+k)%4])}p.cl(0,-.3,-5,9,.5,'#b9b3a4',{n:24});p.cl(0,.1,-5,8.4,.25,'#6fa04a',{n:24});arv(p,-4,-8,5.5);arv(p,5,-3,6);arv(p,0,0,5);feira(p,-6,6,-15.5)},0);
globalThis.KME={carro,poste,patio,filas,galpao,volta,vidro,linha,anel,totem,rede};
}
