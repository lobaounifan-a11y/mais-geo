// Bares, pubs, pit dogs, pamonharias e lanchonetes de Goiânia no endereço real (vista aérea), com a cara copiada de fotos públicas (guia O Melhor da Cidade, do Curta Mais).
// ap:1 = não achei foto boa da frente: lugar e tamanho são reais, os detalhes da frente são aproximados.
// Mesmo jeito dos hospitais: x,z = meio da fachada; d = para onde a frente olha; frente em z=0, prédio em z>0. Quem olha da rua vê o +x à esquerda.
{const{fc,telha}=KIT,{bx,lt,jz,jx,laje,grd:grade_,muro,palm,arv,moita,chao,disco}=KES,{O,nova}=KFA,PI=Math.PI,{cos,sin,hypot}=Math;
const BR='#ffffff',NG='#23272a',TJ='#b0623a',TJ2='#9a5230',VD='#2c3f4d',ES='#1e1a17',MD='#6b4a33',CZ='#8b8e8d';
const grd=(p,a,b,c,d,h,cor,base=0,...r)=>grade_(p,a,b,c,d,h,cor,base,...r);
const bar=(id,...r)=>{nova(id,...r);ESCOLAS[ESCOLAS.length-1].c='Comer e sair'};
// mesa com cadeiras: c cadeira, t tampo ou toalha
const mesa=(p,x,z,c,t='#f5f3ec',n=4)=>{p.cx(x,0,z,.14,.7,.14,'#55504a');p.cx(x,.7,z,.95,.07,.95,t);for(const[a,b]of[[-.85,0],[.85,0],[0,-.85],[0,.85]].slice(0,n)){p.cx(x+a,0,z+b,.42,.45,.42,c);p.cx(x+a*1.24,.42,z+b*1.24,a?.07:.44,.5,a?.44:.07,c)}};
const mesas=(p,x0,x1,z,n,c,t,k)=>{for(let i=0;i<n;i++)mesa(p,x0+(x1-x0)*(i+.5)/n,z+(i%2?.12:-.12),c,t,k)};
const sol=(p,x,z,c='#2f8f5a',r=1.7)=>{p.ca([x,-.2,z],[x,2.5,z],.05,'#d8d4ca',.05);p.co(x,2.1,z,r,.7,c,{n:8})};
// toldo inclinado que sai da parede em z, com a barra na ponta
const toldo=(p,L,x0,x1,y,f,c,z=0,q=.7,b=.3)=>{const a=[x0,y,z],e=[x1,y,z],g=[x1,y-q,z-f],h=[x0,y-q,z-f];fc(L,a,e,g,h,[0,1,-.3],c);fc(L,a,e,g,h,[0,-1,.3],c);bx(p,x0,x1,y-q-b,y-q+.03,z-f-.05,z-f+.02,c)};
// toldo do lado: x da parede, s sentido
const toldoL=(p,L,z0,z1,y,f,c,x,s,q=.7,b=.3)=>{const a=[x,y,z0],e=[x,y,z1],g=[x+s*f,y-q,z1],h=[x+s*f,y-q,z0];fc(L,a,e,g,h,[s*.3,1,0],c);fc(L,a,e,g,h,[-s*.3,-1,0],c);bx(p,x+s*f-.04,x+s*f+.04,y-q-b,y-q+.03,z0,z1,c)};
// salão aberto: fundo escuro, prateleira de garrafas e luzes quentes
const salao=(p,x0,x1,h,z=0,c=ES)=>{bx(p,x0,x1,.05,h,z-.06,z+.12,c);const w=x1-x0,n=Math.round(w/.55);bx(p,x0+w*.2,x1-w*.2,1,1.12,z-.14,z-.05,'#8a5a36');bx(p,x0+w*.3,x1-w*.3,h*.62,h*.62+.06,z-.12,z-.05,'#8a5a36');for(let i=0;i<n;i++){const x=x0+w*(i+.5)/n;if(x>x0+w*.32&&x<x1-w*.32)p.cx(x,h*.62+.06,z-.1,.12,.34,.08,['#c98a2e','#3f7a45','#8f2f25','#d9c28a'][i%4])}for(let x=x0+1.2;x<x1-.5;x+=2.4)p.bo(x,h-.45,z-.16,.13,'#ffd98a',{n:6,m:5})};
// quadro com o nome: painel na parede em z
const placa=(p,L,x,y,w,h,t,c,cl,lh,z=-.05,ly)=>{bx(p,x-w/2,x+w/2,y,y+h,z-.1,z,c);const H=lh||h*.55;lt(L,t,x,ly??y+(h-H)/2,z-.14,w*.92,H,cl)};
const caixa=(p,x0,x1,z0,z1,h,c,t,pb)=>{bx(p,x0,x1,0,h,z0,z1,c);laje(p,x0,x1,h,z0,z1,t||'#a9a79f',pb||c)};
const tij=(p,x0,x1,y0,y1,z0,z1,c=TJ)=>{bx(p,x0,x1,y0,y1,z0,z1,c);for(let y=y0+.5;y<y1-.1;y+=.5)bx(p,x0+.01,x1-.01,y,y+.05,z0-.025,z0,'#d9b79b')};
const vidraca=(p,x0,x1,y0,y1,z,n,c='#33454f',q=NG)=>{bx(p,x0,x1,y0,y1,z-.08,z+.1,c);for(let i=0;i<=n;i++)p.cx(x0+(x1-x0)*i/n,y0,z-.1,.1,y1-y0,.1,q);bx(p,x0,x1,y1-.1,y1,z-.14,z-.06,q);bx(p,x0,x1,y0,y0+.1,z-.14,z-.06,q)};
const vaso=(p,x,z,h=1.1)=>{p.cl(x,-.1,z,.3,.55,'#8d5a3c',{n:8});p.ic(x,.45+h*.35,z,h*.5,'#4b8239')};

// ---------- bares
// Bahrem Ricardo Paranhos: a caixa de vidro com a faixa cor de terra na esquina, o paredão de concreto com o escudo B, guarda-sóis e palmeiras
bar('bahrem','Bahrem',-304.5,2421,.74,-.67,[[-14,-7,14,25]],O([-14,14,0,24]),(p,L)=>{const T='#c9814f',K='#cfcecb';
 caixa(p,-9,8,1.5,24,7.6,K,'#e9e8e4');for(let y=.9;y<7.4;y+=.55)bx(p,-9,8,y+3.4,y+3.44,1.46,1.5,'#b9b8b4');tij(p,-14,-9,0,6.2,1,22,'#6d4133');laje(p,-14,-9,6.2,1,22,'#8a8984','#54342a');
 caixa(p,8,14,-.5,10,4,NG,'#8a8984',T);vidraca(p,8.1,14.1,.5,3.7,-.5,5,'#3a4a50');bx(p,13.9,14.2,.5,3.7,-.5,9,'#3a4a50');for(let i=0;i<=6;i++)p.cx(14.2,.5,-.5+i*1.55,.1,3.3,.1,NG);bx(p,7.9,14.3,0,.5,-.65,9.2,T);bx(p,-9,14.35,3.75,4.75,-.75,1.5,T);bx(p,13.6,14.4,3.75,4.75,-.75,10,T);
 salao(p,-9,7.9,3.6,1.4);toldo(p,L,-9,8,3.75,2.2,NG,-.7,.35,.2);for(let i=0;i<5;i++)p.cx(-8.6+i*4.1,0,-.6,.16,3.7,.16,NG);
 // escudo com o B e o nome
 const E=[[-.95,1.1],[.95,1.1],[.95,0],[0,-1.25],[-.95,0]];for(let i=1;i<4;i++)fc(L,[5+E[0][0],6.5+E[0][1],1.3],[5+E[i][0],6.5+E[i][1],1.3],[5+E[i+1][0],6.5+E[i+1][1],1.3],[5+E[i+1][0],6.5+E[i+1][1],1.3],[0,0,-1],NG);lt(L,'B',5,6,1.24,1.1,1.1,BR);lt(L,'BAHREM',0,6.15,1.38,6.4,.95,'#3a3d3f');lt(L,'COZINHA E BAR',-1.9,5.6,1.38,3,.28,'#5a5d5f')},
 (p,L)=>{chao(L,-14,8,-4,0,'#bdb8ad');for(let i=0;i<4;i++){sol(p,-7+i*4,-2.6,'#5b5f61',1.3);mesa(p,-7+i*4,-2.6,NG)}for(const x of[-12,-8,-4,0,4.6])palm(p,x,-5.4,3.3);moita(p,8.5,13.5,-2,'#5f9a44',.5)},0,/bahrem/i);

// Celsin & Cia: o paredão de tijolinho claro com o nome em letra de mão, o vão grande com grade e a lateral de toldos
bar('celsin','Celsin & Cia',-1315,1077,-.12,-.993,[[-12,-6,12,20]],O([-11,11,.4,19]),(p,L)=>{const T='#d08a55',M='#5c3a28';
 caixa(p,-1,11,.5,19,6.6,T,'#a9a79f','#b87446');for(let y=.5;y<7;y+=.5)for(const[a,b]of[[-1,.8],[9.2,11]])bx(p,a,b,y,y+.05,.46,.5,'#e9bd93');for(let y=4.8;y<7;y+=.5)bx(p,-1,11,y,y+.05,.46,.5,'#e9bd93');
 bx(p,.8,9.2,0,4.6,.42,.6,'#3a3029');bx(p,.6,9.4,4.3,4.75,.1,.6,M);for(const x of[.75,9.25])p.cx(x,0,.3,.3,4.5,.4,M);vidraca(p,3.6,9,1,4,.3,4,'#48575a',M);lt(L,'CELSIN',6.4,3,.14,2.6,.5,'#2b2b2b');[...'KIDS'].forEach((c,i)=>lt(L,c,7.5-i*.75,2.1,.14,.7,.75,['#8a3fa8','#2a7de1','#2fa35a','#e23c33'][i]));
 bx(p,-1.2,11.2,5,5.15,-.3,.5,M);lt(L,'Celsin',8.2,5.7,.44,3.6,1,'#6a4020');
 // lateral baixa
 bx(p,-11,-1,0,3.4,2.5,18,'#5c4a3c');laje(p,-11,-1,3.4,2.5,18,'#7d6a58','#4a3628');salao(p,-10.8,-1.1,3,2.45);for(let i=0;i<3;i++)bx(p,-10.8+i*3.3,-7.8+i*3.3,3.1,4.3,2.2,2.5,i==1?'#7a5a3f':'#65472f');lt(L,'Celsin & Cia',-6,3.45,2.15,2.6,.5,'#e9d9b0');toldo(p,L,-11.2,-1,3.3,4,'#cdb893',2.3,.9);toldoL(p,L,2.5,18,3.3,3,'#cdb893',-11,-1,.9);for(let i=0;i<4;i++)p.cx(-10.9+i*3.2,0,-1.5,.12,2.3,.12,M)},
 (p,L)=>{chao(L,-12,12,-4.6,2,'#cfc8ba');grd(p,1,-.6,9,-.6,1,'#5c3a28');for(const z of[-1.8,-3.8])mesas(p,1,11,z,5,'#1f5a3c');mesas(p,-11,-.5,-3.2,5,'#1f5a3c');mesas(p,-10.6,-1.4,.6,4,'#1f5a3c');palm(p,11.4,-1.4,2.6)},0,/cels[io]n/i);

// Glória: letreiro vermelho em neon, toldo escuro, pilares de azulejo, quadros na parede, mesas brancas e cadeiras vermelhas
bar('gloria','Glória Bar e Restaurante',-349,535.5,-.998,.062,[[-9,-4,9,17]],O([-8.5,8.5,.3,17]),(p,L)=>{const W='#e4e1d6';
 caixa(p,-8.5,8.5,.3,17,6.4,'#3d2a24','#9fa29b','#2c1d19');for(let i=0;i<22;i++)p.cx(-8.2+i*.78,4.2,.24,.08,2.7,.08,'#4d362e');salao(p,-8.3,8.3,3.3,.25,'#3a281d');
 for(let i=0;i<5;i++){p.cx(-8.2+i*4.1,0,.1,.6,3.6,.6,W);for(let k=0;k<6;k++)p.cx(-8.2+i*4.1,.5+k*.5,-.21,.62,.04,.02,'#b9b5a8')}for(let i=0;i<14;i++)p.cx(-7.4+i*1.14,1.5+i%3*.5,.1,.42,.34+i%2*.16,.06,['#d9c28a','#c0392b','#e9e4d6','#4a6a7a'][i%4]);
 toldo(p,L,-8.7,8.7,4.1,2.6,'#2b2725',.3,.8);bx(p,-3.6,3.6,4.5,6.2,0,.2,'#1d1412');lt(L,'GLÓRIA',0,4.75,-.06,6.2,1.15,'#ff3a24')},
 (p,L)=>{chao(L,-9,9,-3.2,.3,'#d9d5ca');for(let i=0;i<12;i++)for(let k=0;k<2;k++)piso4(L,-8.5+i*1.5,-2.6+k*1.5);grd(p,-8.5,-2.9,-1.4,-2.9,.9,'#26292b');grd(p,1.4,-2.9,8.5,-2.9,.9,'#26292b');for(let i=0;i<8;i++)for(const s of[1])anel(p,(i<4?-7.6+i*1.8:2.2+(i-4)*1.8),.5,-2.95,.24);mesas(p,-8.4,8.4,-1.3,6,'#c0392b');arv(p,7.2,-3.7,5.4)},0,/gl[oó]ria bar/i);

// Botequim Mercatto: faixa de chapa marrom ondulada, toldo cinza, calçada de pedrinha com a onda de Copacabana
bar('mercatto','Botequim Mercatto',-904.5,3111.5,-.999,.045,[[-8,-4.5,8,11]],O([-7.5,7.5,.3,11]),(p,L)=>{const M='#6e3f2b';
 caixa(p,-7.5,7.5,.3,11,6,M,'#9a958a','#5a3222');for(let i=0;i<50;i++)p.cx(-7.35+i*.3,3.9,.24,.12,2.7,.12,i%2?'#7f4b34':'#5d3423');salao(p,-7.3,7.3,3.4,.25);for(let i=0;i<4;i++)p.cx(-7.2+i*4.8,0,.1,.5,3.6,.5,CZ);toldo(p,L,-7.7,7.7,4,3,'#56595b',.3,.9,.35);placa(p,L,0,4.5,5.6,1.15,'Botequim Mercatto','#2b211c','#f0d9a0',.55,.1);disco(L,4.4,5.1,-.02,.62,'#f0d9a0',18);lt(L,'BM',4.4,4.85,-.06,.8,.5,M)},
 (p,L)=>{onda(L,-8,8,-4.2,.3);mesas(p,-7.4,7.4,-1,5,'#232628');mesas(p,-5.4,7.2,-3,4,'#8a5a30');arv(p,-7.6,-4.2,7.5);arv(p,7.8,-4.2,7);for(const s of[-1,1])p.cx(s*7.6,0,-3.6,.5,.45,.5,'#8a5a30')},0,/botequim mercatto/i);

// Aquarius Marista: a faixa cinza-escura com o Q azul, o vidro preto de dois andares atrás e os guarda-sóis verdes
bar('aquarius','Aquarius Marista',-245.7,2176.6,.217,.976,[[-7,-5,7,21]],O([-6.5,6.5,.3,20]),(p,L)=>{const G='#4b5155';
 caixa(p,-6.2,6.2,3,20,7.6,'#2b3236','#8b8d8a');vidraca(p,-6,6,4.6,7.3,3,8,'#3f5566','#5a666c');bx(p,-6.5,6.5,0,5.2,.3,3.1,'#33383b');bx(p,-6.7,6.7,3.1,5.3,-.1,.4,G);salao(p,-6.2,6.2,3,.25,'#24201d');const S='A UARIUS';lt(L,'A',4.35,3.75,-.16,1,1.05,'#e9ecec');lt(L,'Q',3.2,3.65,-.18,1.3,1.25,'#1fb3b3');lt(L,'UARIUS',.15,3.75,-.16,5,1.05,'#e9ecec');lt(L,'MARISTA',-2.3,3.3,-.16,2,.34,'#4f8fd6');bx(p,-6.5,-1.4,0,.7,-.1,.2,'#7a4a38');bx(p,1.4,6.5,0,.7,-.1,.2,'#7a4a38');for(const s of[-1,1])bx(p,s>0?1.4:-6.5,s>0?6.5:-1.4,.7,1.5,0,.05,'#9fb5b8')},
 (p,L)=>{chao(L,-6.8,6.8,-4,0,'#6a6d6c');for(const s of[-1,1]){sol(p,s*4.4,-2.2,'#3f9a72',2.1);mesa(p,s*4.4,-2.2,'#a8683a','#a8683a');mesa(p,s*2.2,-1,'#a8683a','#a8683a',2)}for(const x of[-6.9,6.9]){p.ca([x,-.2,-.6],[x,1,-.6],.1,MD);p.co(x,2.8,-.6,.55,5,'#2f5a33',{n:8})}p.cx(0,.08,-2,.3,.02,3,'#e0b23a');p.cx(0,.08,-3.4,1.6,.02,.3,'#e0b23a')},0,/aquarius marista/i);

// Officina Cervejaria: parede escura com o nome em neon amarelo, luminárias de braço, grade de ferro trabalhado e bandeirinhas
bar('officina','Officina Cervejaria',-730,3834,0,1,[[-11,-5,11,17]],O([-11,11,.3,17]),(p,L)=>{const T='#4a3228';
 caixa(p,-11,11,.3,17,6.6,T,'#a59f92','#2f201a');for(let y=4;y<6.6;y+=.42)bx(p,-11,11,y,y+.05,.26,.3,'#6b4a3a');lt(L,'OFFICINA',-1.5,4.95,.2,6.2,1.25,'#ffe21a');for(let i=0;i<8;i++){const x=-9.6+i*2.75;if(x>2||x<-5){p.ca([x,6.2,.2],[x,6.3,-.7],.04,NG);p.co(x,5.85,-.8,.3,.34,NG,{n:8});p.bo(x,5.84,-.8,.14,'#fff0c0',{n:6,m:5})}}salao(p,-10.8,10.8,3.4,.25);toldo(p,L,-11,11,4.1,3.6,'#5a3a30',.3,.8);
 for(const[x,c]of[[3.4,'#d8302a'],[-4.4,'#1f8a4a'],[8.6,'#ffc21a']]){p.cx(x,2.5,.05,1.1,.45,.08,c)}for(const x of[-9.4,6])bx(p,x-.9,x+.9,1.9,2.9,0,.1,'#3f86c4')},
 (p,L)=>{chao(L,-11,11,-3.9,.3,'#8f8a80');grd(p,-11,-3.7,-1.6,-3.7,1.05,'#1f2123');grd(p,1.6,-3.7,11,-3.7,1.05,'#1f2123');for(let i=0;i<12;i++)anel(p,i<6?-10.4+i*1.55:2.4+(i-6)*1.55,.62,-3.75,.3);mesas(p,-10.6,10.6,-1.9,8,'#5d4030','#8a6a48');for(let i=0;i<26;i++)p.cx(-10.6+i*.85,2.35-Math.abs(sin(i*PI/6.5))*.3,-3.2,.34,.4,.03,i%2?'#d8302a':'#f0b429')},0,/officina cerv/i);

// Barzim: faixa alaranjada com as letras brancas grandes de pé em cima, guarda-sóis verdes e floreira branca
bar('barzim','Barzim',-625,1978,.917,-.4,[[-8,-5,8,15]],O([-7.5,7.5,.3,14]),(p,L)=>{const T='#c8683a';
 caixa(p,-7.5,7.5,.3,14,4.9,'#3a322d','#8f8c84',T);bx(p,-7.8,7.8,3.2,5.1,-.3,.5,T);for(const s of[-1,1])bx(p,s>0?7.5:-7.8,s>0?7.8:-7.5,3.2,5.1,-.3,14,T);for(const x of[-7.5,-2.5,2.5,7.5])p.cx(x,0,0,.5,3.3,.5,T);salao(p,-7.2,7.2,3.1,.25);bx(p,-7.6,7.6,2.95,3.2,-.4,.3,NG);
 lt(L,'BARZIM',2.2,5.15,-.3,8.4,1.9,'#8d8f8c');lt(L,'BARZIM',2.2,5.18,-.42,8.4,1.9,BR);for(const x of[-1,5.4])p.cx(x,5,.1,.1,1.6,.1,CZ)},
 (p,L)=>{chao(L,-8,8,-4,.3,'#b9b2a4');for(let i=0;i<4;i++){const x=-5.9+i*3.9;sol(p,x,-1.9,'#2f9a68',1.7);mesa(p,x,-1.9,'#5d4030','#7d5a3c')}for(let i=0;i<8;i++){p.cx(-7+i*2,-.1,-3.9,1.7,.45,.4,'#efece4');for(let k=0;k<5;k++)p.ca([-7.6+i*2+k*.3,.3,-3.9],[-7.7+i*2+k*.35,1+k%2*.25,-3.9],.05,'#5f9a44',.01)}},1,/barzim/i);

// Madalena: esquina com a faixa vermelha trabalhada, o nome creme em duas linhas, as cortinas de lona bege e a empena clara atrás
bar('madalena','Madalena',-392,1852.5,.21,.977,[[-8,-5,8,26]],O([-7.5,7.5,.5,25]),(p,L)=>{const V='#b5322c',B='#d9cbb0';
 bx(p,-7.5,7.5,0,5,.5,25,'#d8cfbf');for(const z of[1.2,25])fc(L,[-7.5,5,z],[7.5,5,z],[0,7.8,z],[0,7.8,z],[0,0,z<5?-1:1],'#e3dccd');for(const s of[-1,1])fc(L,[s*7.5,5,1.2],[0,7.8,1.2],[0,7.8,25],[s*7.5,5,25],[s*.35,1,0],'#a8a59b');
 bx(p,-7.9,7.9,3.9,5.2,-.1,.6,V);bx(p,-1.7,2.5,5.1,6.1,-.1,.5,V);bx(p,-7.9,-7.4,3.9,5.2,-.1,16,V);for(let i=0;i<30;i++)p.cx(-7.6+i*.52,4.1,-.14,.3,.9,.06,i%2?'#c9463f':'#9c2822');for(const[a,z,c]of[[.07,-.26,'#7a2a1f'],[0,-.3,'#f8edc8']]){lt(L,'Mada',.9-a,5.05-a,z,2.9,1,c);lt(L,'lena',-.5-a,4.1-a,z,2.6,1,c)};
 salao(p,-7.3,7.3,3.7,.4);bx(p,-7.8,-7.5,.1,3.7,1,15.5,ES);for(let i=0;i<3;i++)bx(p,-7.3+i*5,-2.6+i*5,2.1,3.9,-.35,-.28,B);toldoL(p,L,1.5,15.5,3.8,2.6,B,-7.9,-1,1.2);for(const x of[-7.6,-2.5,2.5,7.6])p.cx(x,0,-.1,.2,3.9,.2,'#4a4038');bx(p,-1.5,1.5,0,3.2,.2,.35,'#3f6b35')},
 (p,L)=>{chao(L,-8,8,-3.4,.5,'#c9bda6');mesas(p,-7.4,7.4,-1.9,6,'#3f4f3a','#8a6a48');for(let i=0;i<4;i++)mesa(p,-9.2,3+i*3.2,'#3f4f3a','#8a6a48',2);vaso(p,7.5,-.9);vaso(p,-1.9,-.7);vaso(p,1.9,-.7)},0,/madalena/i);

// Cateretê: o portal alto de tijolo claro com a palmeira, as placas do sol e o telhado de telha
bar('caterete','Cateretê',-1595,2551,-.79,.61,[[-7.5,-5,7.5,13]],O([-7,7,2.4,12.5]),(p,L)=>{const T='#cba47e';
 bx(p,-7,7,0,3.4,2.5,12.5,'#e6d6bc');telha(L,p,-7.4,2,7.4,13,3.4,'#8f5038',1.8,'#a8624a');salao(p,-6.6,1.4,3,2.45);
 bx(p,1.6,2.8,0,5.6,-.4,1.2,T);bx(p,4.8,6,0,6.6,-.4,1.2,T);bx(p,1.6,6,4.1,5.6,-.4,1.2,T);for(let y=.4;y<6.4;y+=.5)for(const[a,b]of[[1.6,2.8],[4.8,6]])if(y<5.4||a>4)bx(p,a,b,y,y+.04,-.43,-.4,'#a87f5a');for(let i=0;i<8;i++)p.cx(3+i*.25,.1,.3,.05,3.2,.05,NG);lt(L,'Cateretê',5.4,4.3,-.44,1.1,.3,'#c0392b');
 bx(p,-2.6,1.5,4.3,6,-.35,-.15,'#f3ead8');bx(p,-2.7,1.6,4.2,4.3,-.4,-.1,'#8a5a36');lt(L,'CATERETÊ',-.55,4.5,-.4,3.7,.65,'#c0392b');for(let i=0;i<7;i++){const a=PI*(i+.5)/7;p.ca([-.55+cos(a)*.3,5.3+sin(a)*.25,-.4],[-.55+cos(a)*.62,5.3+sin(a)*.55,-.4],.05,'#e0812a')}disco(L,-.55,5.3,-.4,.22,'#e0812a',12);p.ca([-2.4,0,-.2],[-2.4,4.3,-.2],.08,NG);disco(L,-1.9,3.3,-.42,.62,NG,18);lt(L,'CHOPP',-1.9,3.15,-.46,1,.3,BR)},
 (p,L)=>{chao(L,-7,7,-2,2.4,'#b5593c');muro(p,-7,-1.9,1.2,-1.9,.5,'#e6d6bc');grd(p,-7,-1.9,1.2,-1.9,1.3,NG,.5);mesas(p,-6.6,1,.6,4,'#a8813f','#f0ece4');palm(p,3.8,1.9,7.5);moita(p,-6.8,1,-2.6,'#4b8239',.4);arv(p,7.4,-3.4,6.5)},0,/cateret/i);

// Breguella's: a estrutura amarela com a cobertura de abóbadas, o puxado de telha, a placa redonda no poste e as cadeiras amarelas
bar('breguellas','Breguella’s Bar',-592,961.5,.75,.66,[[-8,-5,8,13]],O([-7.5,7.5,5,12]),(p,L)=>{const A='#e6c869',R='#8f3f30';
 bx(p,-7.5,7.5,0,3.5,6,12,'#8a4a6a');laje(p,-7.5,7.5,3.5,6,12,'#a9a49a',A);salao(p,-6.8,6.8,3,5.95,'#3b2a22');
 // três abóbadas amarelas à esquerda
 for(let i=0;i<3;i++){const x0=.6+i*2.4;for(const z of[.3,5.6])for(const x of[x0,x0+2.3])p.cx(x,0,z,.3,3.3,.3,A);for(let k=0;k<6;k++){const a=PI*k/6,b=PI*(k+1)/6,P=t=>[x0+1.15-cos(t)*1.2,3.3+sin(t)*.7];const[u,v]=P(a),[s,t]=P(b);fc(L,[u,v,0],[s,t,0],[s,t,6],[u,v,6],[0,1,0],'#efe6c8');fc(L,[u,v,0],[s,t,0],[s,t,6],[u,v,6],[0,-1,0],'#e0d3a8');bx(p,Math.min(u,s),Math.max(u,s)+.05,3.2,(v+t)/2,-.02,.14,A)}}
 // puxado de telha à direita
 fc(L,[-7.6,2.7,-1],[.4,2.7,-1],[.4,3.9,6],[-7.6,3.9,6],[0,1,-.2],R);fc(L,[-7.6,2.62,-1],[.4,2.62,-1],[.4,3.8,6],[-7.6,3.8,6],[0,-1,.2],'#6b3a2a');for(let i=0;i<4;i++)p.ca([-7.3+i*2.5,0,-.7],[-7.3+i*2.5,2.75,-.7],.1,'#b5483a',.1)},
 (p,L)=>{chao(L,-8,8,-2.5,6,'#9c968b');mesas(p,-7.2,7.2,.9,5,'#ffd21a','#ffd21a');mesas(p,-6,7.2,3.6,5,'#ffd21a','#f0d8d2');mesas(p,-7.4,-2,-1.9,2,'#ffd21a','#ffd21a');p.ca([-6.9,-.3,-3],[-6.9,5.2,-3],.1,CZ,.1);p.cx(-6.9,3.6,-3.1,2.2,1,.16,'#f4f1e6');for(const a of[-3.2])lt(L,'BREGUELLA’S',-6.9,4.1,a,2,.32,'#3a3a3a'),lt(L,'BAR',-6.9,3.7,a,1,.3,'#3a3a3a');disco(L,-6.9,5.5,-3.12,.95,'#ffd21a',22);disco(L,-6.9,5.5,-3.15,.6,'#f0b070',18);disco(L,-6.9,5.5,-3.17,.34,'#b5322c',14);disco(L,-6.9,5.5,-3.06,.95,'#ffd21a',22)},0,/breguell/i);

// Cantinho Frio: a marquise vermelha comprida, a parede rosada em cima, a torre clara com o nome e as duas palmeiras
bar('cantinho-frio','Cantinho Frio',1974,-55,.256,.967,[[-17.5,-3.5,17.5,16]],O([-17,17,.5,15]),(p,L)=>{const V='#b3262b',R='#d98a84';
 caixa(p,-17,17,.5,15,5.6,R,'#e9e7e1','#c9716b');salao(p,-16.6,16.6,2.9,.45);for(let i=0;i<7;i++)p.cx(-15+i*5,0,.3,.35,3,.35,'#e9c34f');bx(p,-17.3,17.3,3,3.7,-2.4,.6,V);bx(p,-17.3,17.3,2.8,3.05,-2.5,-2.2,'#8f1c20');bx(p,.5,6.5,3.7,7.3,.1,.8,'#ece3d2');lt(L,'Cantinho Frio',3.5,6,.04,5,.85,'#6a2a22');lt(L,'RESTAURANTE E BAR',3.5,5.45,.04,3.6,.3,'#6a2a22');disco(L,3.5,4.6,.05,.45,'#a9a05f',16)},
 (p,L)=>{chao(L,-17,17,-2.8,.5,'#c9bfa8');mesas(p,-16,16,-1,11,'#2a2c2d','#3a3030');palm(p,13,-3,8);palm(p,15.4,-3.2,7)},0,/cantinho frio/i);

// Beto's Bar: a faixa preta e rosa da esquina com o escudo do Atlético, toldo rosa e cadeiras cor-de-rosa
bar('betos','Beto’s Bar',-4881.5,2760,.404,.915,[[-6.5,-4,6.5,9]],O([-5.8,5.8,3,9]),(p,L)=>{const RS='#ef8fa0',P='#e86fa8';
 bx(p,-5.8,5.8,0,4.4,3,9,'#8d8a86');laje(p,-5.8,5.8,4.4,0,9,'#a5a39c','#55565a');salao(p,-5.6,5.6,2.8,2.95,'#332c30');bx(p,-6,6,2.9,5,-.25,.1,'#1d1e20');bx(p,3.9,6,2.9,5,-.3,.1,RS);for(let i=0;i<6;i++)p.cx(3.9-(i%2)*.18,2.95+i*.34,-.28,.5,.3,.06,RS);for(const s of[-1,1])bx(p,s>0?5.8:-6,s>0?6:-5.8,2.9,5,-.25,9,s>0?RS:'#1d1e20');
 const esc=(x,y,k)=>{{const q=(a,b)=>[x+a*k,y+b*k,-.34];fc(L,q(-.5,.8),q(.5,.8),q(.5,0),q(-.5,0),[0,0,-1],BR);fc(L,q(-.5,0),q(.5,0),q(0,-.6),q(0,-.6),[0,0,-1],BR)}for(let i=0;i<3;i++)p.cx(x-.28*k+i*.28*k,y+(i==1?-.3:-.08)*k,-.4,.13*k,(i==1?1:.78)*k,.05,i==1?'#1d1e20':'#c9302c');for(let i=0;i<3;i++)p.cx(x-.4*k+i*.4*k,y+.86*k,-.38,.16*k,.16*k,.05,'#f0c040')};esc(5,3.7,1);esc(3.1,3.75,.85);
 lt(L,'BETO’S',.4,3.8,-.3,3.6,.85,BR);lt(L,'BAR',-3.6,3.8,-.3,2.1,.85,RS);lt(L,'A CERVEJA MAIS GELADA E O MELHOR TORRESMO',-.9,3.3,-.3,6.4,.27,BR);toldo(p,L,-5.9,5.9,2.95,1.6,P,-.2,.35,.18);for(const x of[-5.7,0,5.7]){p.cl(x,0,.1,.16,1.2,'#77797b',{n:8});p.cl(x,1.2,.1,.16,1.8,P,{n:8})}},
 (p,L)=>{chao(L,-6.4,6.4,-2.6,3,'#a8a49a');mesas(p,-5.4,5.4,-.6,4,'#e86fa8','#d9568f');mesas(p,-4.4,4.4,1.5,3,'#26282a','#d9568f')},0,/beto.?s bar/i);

// Baiano's: fachada marrom na esquina chanfrada, a placa creme com o nome e as cadeiras vermelhas
bar('baianos','Baiano’s',-1199,-3239,0,-1,[[-7.5,-5,7.5,9]],O([-4,4,1.5,8],[-7,7,4.5,8]),(p,L)=>{const M='#4a342a',B='#d9c39a';
 // três faces: a da esquina e as duas que abrem para os lados
 const P=[[-7.2,4.6],[-3,0],[3,0],[7.2,4.6]];for(let i=0;i<3;i++){const[a,b]=P[i],[c,d]=P[i+1],n=[(b+d)/2?(i?1:-1):0,0,-1];fc(L,[a,2.9,b],[c,2.9,d],[c,i==1?5.6:5.2,d],[a,i==1?5.6:5,b],n,i==1?M:i?'#8a7a66':'#9a8a74');fc(L,[a,2.9,b],[c,2.9,d],[c,5.2,d],[a,5,b],[-n[0],0,1],M);fc(L,[a,0,b+1.6],[c,0,d+1.6],[c,2.9,d+1.6],[a,2.9,b+1.6],n,ES);fc(L,[a,1,b+1.5],[c,1,d+1.5],[c,1.12,d+1.5],[a,1.12,b+1.5],n,'#c9a46a')}
 fc(L,[-7.2,4.95,4.6],[-3,4.95,0],[3,4.95,0],[7.2,4.95,4.6],[0,1,0],'#8f8c84');bx(p,-7.2,7.2,0,4.95,4.7,9,'#b9a684');laje(p,-7.2,7.2,4.3,4.7,9,'#8f8c84');for(const[x,z]of P)p.cx(x,0,z+.15,.35,2.95,.35,'#c9a878');for(let x=-2;x<=2;x+=1.3)p.bo(x,2.5,1.4,.14,'#ffc860',{n:6,m:5});
 disco(L,0,4.75,-.06,1.05,'#8f7a52',22);disco(L,0,4.75,-.08,.9,M,22);for(let i=-1;i<2;i++)disco(L,i*.42,5.15+(i?0:.12),-.11,.16,B,5);lt(L,'BAR E RESTAURANTE',0,4.75,-.11,1.4,.16,B);bx(p,-1.7,1.7,3.35,4.45,-.16,-.06,B);lt(L,'Baiano’s',0,3.6,-.2,3.1,.62,'#3a281d')},
 (p,L)=>{chao(L,-7,7,-4.4,1.5,'#a9a399');mesas(p,-4,4,-1,3,'#d8302a','#d9a8a8');mesas(p,-6,6,-3,5,'#d8302a','#d9a8a8');for(const x of[-2.4,0,2.4])p.cl(x,-.2,-4.3,.14,1.1,'#dcdedd',{n:8});for(const s of[-1,1])mesa(p,s*6,1.6,'#d8302a','#d9a8a8')},0,/baiano/i);

// Thiosti: o toldo escuro comprido e reto, as plaquinhas claras, a parede de tijolo e as árvores na calçada
bar('thiosti','Thiosti',-316.2,2016.3,.22,.975,[[-7,-4,7,11]],O([-6.5,6.5,.5,10.5]),(p,L)=>{bx(p,-6.5,6.5,0,3.6,.5,10.5,'#a8483a');telha(L,p,-6.8,.8,6.8,10.8,3.6,'#b5593c',1.6,'#c96f50');salao(p,-6,6,2.8,.45);bx(p,-6.9,6.9,2.95,3.5,-2.6,.6,'#3c4043');bx(p,-6.9,6.9,2.9,3.6,-2.75,-2.55,'#2c3033');for(const x of[-5.4,-1.7,1.7,5.4])p.cx(x,0,-2.5,.12,3,.12,NG);for(const x of[4.6,-3.8]){bx(p,x-1,x+1,3,3.75,-2.9,-2.75,'#f0eee6');lt(L,'THIOSTI',x,3.24,-2.94,1.7,.34,'#2c3033')}disco(L,0,3.5,-2.9,.5,'#f0eee6',18);lt(L,'T',0,3.25,-2.94,.5,.5,'#2c3033')},
 (p,L)=>{chao(L,-6.9,6.9,-2.6,.5,'#b9b2a4');grd(p,-6.8,-2.5,-1.6,-2.5,.95,NG);grd(p,1.6,-2.5,6.8,-2.5,.95,NG);mesas(p,-6.4,6.4,-1.1,6,'#6b4a33','#8a6a48');arv(p,3.4,-3.9,7.5);arv(p,-5,-3.9,7)},0,/thiosti/i);

// ---------- pubs
// Vikings Pub: tijolo com a placa iluminada, o portal escuro, a varandinha e o Garden azul-petróleo ao lado, com as bandeiras
bar('vikings','Vikings Pub',-2462.5,1350,-.586,-.81,[[-9,-5,9,16]],O([-8.7,8.7,.4,15.5]),(p,L)=>{const AZ='#0f6a72',T='#8f5f45';
 caixa(p,0,8.7,.4,15.5,7,'#7a4f3a','#d9d6cc','#4f3226');for(let y=3.6;y<7.4;y+=.4)bx(p,0,8.7,y,y+.04,.36,.4,'#a87a5f');caixa(p,-8.7,0,.4,15.5,5,AZ,'#d9d6cc','#0b4f56');tij(p,-8.7,0,5,6.6,.2,.8,T);
 // portal de duas águas
 for(const s of[-1,1]){p.ca([4.3+s*3.4,3.3,-1.2],[4.3,5,-1.2],.16,'#2c2622',.16);fc(L,[4.3+s*3.6,3.2,-1.4],[4.3,5.05,-1.4],[4.3,5.05,.4],[4.3+s*3.6,3.2,.4],[s*.5,1,0],'#3a302a');p.cx(4.3+s*3.2,0,-1.2,.24,3.4,.24,'#2c2622')}bx(p,2.1,6.5,3.2,4.2,-1.32,-1.15,'#2c2622');lt(L,'VIKINGS',4.3,3.55,-1.38,3.6,.6,'#f3d9a0');lt(L,'PUB',4.3,3.25,-1.38,.8,.27,'#f3d9a0');bx(p,3.3,5.3,0,2.9,.25,.4,'#b5822f');for(const x of[3.9,4.7])bx(p,x-.25,x+.25,1.3,2.5,.2,.3,'#4a3a1f');for(const s of[-1,1])bx(p,4.3+(s>0?1.5:-3.4),4.3+(s>0?3.4:-1.5),.9,2.7,.25,.4,'#2a2320');
 bx(p,1,7.6,5.1,6.5,.15,.35,'#2c2622');lt(L,'VIKINGS PUB',4.3,5.5,.1,6,.7,'#f3d9a0');
 // Garden
 disco(L,-4.4,4,.33,1.1,'#0b4f56',22);lt(L,'Garden',-4.4,3.65,.28,3.3,.95,'#e9dcae');lt(L,'BAR',-4.4,3.25,.28,.8,.3,'#e9dcae');bx(p,-2.2,-.8,1.1,2.3,.28,.42,BR);for(let i=0;i<3;i++)p.cx(-2+i*.5,1.2,.25,.38,1,.1,NG);for(let i=0;i<=8;i++){const a=PI*i/8;p.cx(-6.9+cos(a)*1.3,1.5+sin(a)*1.3,.2,.5,.5,.4,T)}bx(p,-8,-5.8,0,1.6,.3,.42,ES);
 for(const[x,c,d]of[[.1,'#c9302c',BR],[-1.2,'#2b8a4b','#ffd23e'],[7.9,'#c9302c','#1d57b5']]){p.ca([x,5,.2],[x,6.6,-1.2],.04,CZ);p.cx(x,5.5,-1.1,.06,.9,1.1,c);p.cx(x,5.85,-1.1,.08,.2,1.12,d)}},
 (p,L)=>{chao(L,-8.7,8.7,-4,.4,'#b08a6c');tij2(p,8.4,-3.6);tij2(p,1,-3.6);grd(p,1.3,-3.6,3,-3.6,1,'#2c2622');grd(p,5.4,-3.6,8.1,-3.6,1,'#2c2622');mesas(p,5.3,8.3,-2.4,2,'#4a3628','#6b4a33');mesa(p,1.9,-2.4,'#4a3628','#6b4a33');vaso(p,-3.6,-.4);vaso(p,-.3,-.4);palm(p,8.8,-4.4,2.4)},0,/vikings pub|^r\|vikings/i);

// Bolshoi Pub: casa baixa e escura de tijolo, cortina vermelha e os quadros de rock (a frente é aproximada)
bar('bolshoi','Bolshoi Pub',-1611,2531.5,-.79,.61,[[-6.5,-4,6.5,10]],O([-6,6,.4,9.5]),(p,L)=>{const V='#9c1f22';
 caixa(p,-6,6,.4,9.5,5,'#3a2420','#7d7a74','#201412');for(let y=.5;y<4.9;y+=.45)bx(p,-6,6,y,y+.04,.36,.4,'#5a3a32');bx(p,-4.6,4.6,3.2,4.7,.1,.38,'#160e0d');lt(L,'BOLSHOI PUB',0,3.6,.04,8,.9,'#ffb02e');bx(p,-1.2,1.2,0,2.7,.2,.4,'#1c1210');for(const s of[-1,1]){p.cx(s*1.5,0,.15,.5,2.9,.3,V);bx(p,s>0?2.4:-5.2,s>0?5.2:-2.4,.9,2.7,.2,.4,'#ffbf5e');p.cx(s*3.8,.9,.15,.1,1.8,.1,NG);p.cx(s*3.8,1.7,.15,2.8,.1,.1,NG)}toldo(p,L,-2.2,2.2,3.15,1.5,V,.1,.4);
 // guitarra
 p.bo(5.3,3.5,.1,.34,'#c9302c',{n:10,m:8});p.bo(5.3,3.95,.1,.25,'#c9302c',{n:10,m:8});p.ca([5.3,4.1,.05],[5.3,5.2,.05],.05,'#e9d2a0',.05)},
 (p,L)=>{chao(L,-6,6,-2.4,.4,'#8f8a80');for(const s of[-1,1])vaso(p,s*5.4,-.4);mesas(p,2,6,-1.3,2,'#2a211d','#5d4030');arv(p,-6.6,-3.6,7)},1,/bolshoi/i);

// Zé Latinhas: no prédio antigo da Rua 8, o nome em neon laranja e as mesas na calçada (a frente é aproximada)
bar('ze-latinhas','Zé Latinhas',-301.5,-659,.958,-.286,[[-4.5,-5.5,4.5,22]],O([-4.2,4.2,.3,21]),(p,L)=>{const A='#d9c49a';caixa(p,-4.2,4.2,.3,21,7.2,A,'#7d6a58','#efe2c4');for(const s of[-1,0,1]){p.cx(s*2.7,4.3,.2,1.5,1.9,.16,'#5b7a86');p.cx(s*2.7,6.3,.1,1.9,.16,.5,'#efe2c4')}bx(p,-4.4,4.4,3.6,3.85,-1,.4,'#efe2c4');salao(p,-3.9,3.9,2.7,.25);bx(p,-3.8,3.8,2.75,3.6,.05,.28,'#1d1412');lt(L,'ZÉ LATINHAS',0,2.9,0,6.8,.6,'#ff8a1f');for(const x of[-4,0,4])p.cx(x,0,.15,.4,x?3.6:2.7,.3,'#efe2c4')},
 (p,L)=>{mesas(p,-4,4,-1.4,3,'#ffd21a','#ffd21a');chao(L,-4.2,4.2,-2.4,.3,'#b5ada0')},1,/latinhas/i);

// Kuka Bar: galpão de esquina de tijolo com luz vermelha (a frente é aproximada)
bar('kuka','Kuka Bar',-3079,2001,-.19,.98,[[-17.5,-3.5,17.5,10.5]],O([-17,17,.4,10]),(p,L)=>{const T='#9a4a35';bx(p,-17,17,0,4.4,.4,10,T);for(let y=.5;y<4.3;y+=.5)bx(p,-17,17,y,y+.05,.36,.4,'#c07a5f');laje(p,-17,17,4.4,.4,10,'#8f8c84','#6a2f22');for(let i=0;i<5;i++)salao(p,-16.3+i*6.6,-11+i*6.6,2.9,.33,'#3a1512');bx(p,-5,5,3.1,4.9,0,.35,'#2a0f0d');lt(L,'KUKA BAR',0,3.5,-.06,8.4,1.05,'#ff3a24');for(const s of[-1,1])bx(p,s>0?5.2:-17.1,s>0?17.1:-5.2,3.05,3.2,.1,.35,'#ff5a3a');toldo(p,L,-17,-5.2,3.05,2.2,'#7a2a22',.3,.6);toldo(p,L,5.2,17,3.05,2.2,'#7a2a22',.3,.6)},
 (p,L)=>{chao(L,-17,17,-2.8,.4,'#a8a196');mesas(p,-16,16,-1.1,10,'#d8302a','#f0ece4')},1,/kuka bar/i);

// ---------- pamonharias e padaria
// Frutos da Terra: pilares de tijolinho, faixa marrom, a placa verde saltada, vidro alto, globos de luz e a primavera
const frutos=(id,sub,x,z,dx,dz,w,d)=>bar(id,'Pamonharia Frutos da Terra'+sub,x,z,dx,dz,[[-w-.5,-4,w+.5,d+.5]],O([-w,w,.3,d]),(p,L)=>{const M='#5a2f26',n=Math.round(w*2/4.4);caixa(p,-w,w,.3,d,4.6,M,'#9fa29b','#4a241d');bx(p,-w-.2,w+.2,3.3,4.8,0,.5,M);for(let i=0;i<4;i++)bx(p,-w-.2,w+.2,3.35+i*.36,3.42+i*.36,-.05,0,'#7a473a');for(let i=0;i<=n;i++)tij(p,-w+i*(2*w-.8)/n,-w+.8+i*(2*w-.8)/n,0,3.3,-.15,.5,TJ);vidraca(p,-w+.8,w-.8,.35,3.2,.3,n*3,'#3f5258','#3a2a24');const k=w>10?w/2-2:0;bx(p,k-2,k+2,3.5,5.7,-1.3,.4,M);bx(p,k-1.85,k+1.85,3.65,5.55,-1.38,-1.28,'#8fb83a');lt(L,'Frutos',k+.35,4.95,-1.42,2.6,.55,'#4a241d');lt(L,'da Terra',k-.15,4.4,-1.42,2.9,.52,'#4a241d');bx(p,k-1.85,k+1.85,3.65,4.1,-1.42,-1.36,'#f0eee0');lt(L,'PAMONHARIA',k,3.73,-1.46,3,.3,'#4a241d');bx(p,k-1,k+1,0,2.6,.1,.3,'#1f1714');if(w>8)bx(p,-w+.6,-w+5.6,4.8,6.1,.6,.8,'#8fb83a'),lt(L,'Frutos da Terra',-w+3.1,5.3,.56,4.6,.55,'#4a241d')},
 (p,L)=>{chao(L,-w,w,-3.6,.3,'#c2b8a6');moita(p,w>10?w/2+1:2.4,w-.3,-.7,'#4b8239',.45);moita(p,-w+.3,w>10?w/2-5:-2.4,-.7,'#4b8239',.45);const k=w>10?w/2-2:0;for(const s of[-1,1]){p.ca([k+s*1.9,-.2,-1.9],[k+s*1.9,1.9,-1.9],.05,NG,.05);p.bo(k+s*1.9,2.1,-1.9,.26,'#fff6dc',{n:10,m:8})}p.ca([w-.4,-.2,-1.3],[w-.7,2,-1.1],.09,MD,.06);for(let i=0;i<5;i++)p.ic(w-.7+cos(i*2)*.6,2.2+i*.3,-1+sin(i*2)*.5,.5,i%2?'#d23f8a':'#c03a7c')},0,/frutos da terra/i);
frutos('frutos-bueno',' (Bueno)',-1222.5,2848,-.055,-.998,7,18);frutos('frutos-jardim-america',' (Jardim América)',-1914.5,3381.5,.584,.812,13,15);frutos('frutos-oeste',' (Cidade Jardim)',-2281.5,53,.985,-.174,9,12);

// Chacrinha do Milho: a esquina chanfrada de dois andares, a placa verde grande, janelas com grade e as floreiras
bar('chacrinha','Chacrinha do Milho',84,3863,-1,0,[[-13,-4,15,20]],O([-4,4,.3,15],[-9,-3,5,13],[3,11,6,16]),(p,L)=>{const C='#e6dfd2';const P=[[-4,.3],[4,.3],[14.6,11],[3.5,21.4],[-11.6,8]],G=[1.3,8.4];P.forEach((a,i)=>{const b=P[(i+1)%5],n=[(a[0]+b[0])/2-G[0],0,(a[1]+b[1])/2-G[1]];fc(L,[a[0],0,a[1]],[b[0],0,b[1]],[b[0],7,b[1]],[a[0],7,a[1]],n,C);fc(L,[G[0],6.9,G[1]],[a[0],6.9,a[1]],[b[0],6.9,b[1]],[b[0],6.9,b[1]],[0,1,0],'#a9a79f');const l=hypot(b[0]-a[0],b[1]-a[1]),ry=-Math.atan2(b[1]-a[1],b[0]-a[0]),q=(t,y,w,h,e,c)=>{const nl=hypot(n[0],n[2]);p.cx(a[0]+(b[0]-a[0])*t+n[0]/nl*e*.6,y,a[1]+(b[1]-a[1])*t+n[2]/nl*e*.6,w,h,.18,c,{ry})};
  q(.5,6.9,l,.35,0,'#d9d2c4');if(i==1||i==4){q(.5,3.5,l,.18,.5,'#b5653f');for(const t of[.2,.5,.8]){q(t,4.5,1.7,1.3,.1,VD);for(let k=-2;k<3;k++)q(t+k*.34/l,1.1,.07,1.5,.3,'#4a4038');q(t,1.1,1.8,1.5,.08,'#5a4a40')}}});
 bx(p,-2.9,2.9,3.7,6.7,.05,.25,'#0f7a68');lt(L,'PAMONHARIA',0,3.95,0,5,.6,BR);disco(L,0,5.75,0,.75,'#f0a63a',18);bx(p,-1.3,1.3,5,5.75,-.05,.02,BR);lt(L,'Chacrinha',0,5.38,-.1,2.3,.34,'#0f7a68');lt(L,'do Milho',0,5.04,-.1,1.9,.32,'#0f7a68');bx(p,-1.9,1.1,0,2.8,.15,.3,ES);bx(p,1.6,3.8,1,2.6,.15,.3,'#5a4a40');for(let k=0;k<8;k++)p.cx(1.7+k*.29,1,.1,.06,1.6,.06,'#3a322c')},
 (p,L)=>{for(const s of[-1,1]){p.cx(s*3,-.2,-.5,1.9,.6,.5,'#a8604a');moita(p,s*3-.9,s*3+.9,-.5,'#5f9a44',.3)}p.ca([-3,-.2,-1.6],[-3,2.9,-1.6],.05,CZ);p.cx(-2.6,.5,-1.6,.75,2.5,.05,'#2f9b4a');p.cx(-2.6,.7,-1.64,.4,1.9,.05,'#ffd21a');palm(p,5.6,-1.2,5);palm(p,-6.5,-.6,5)},0,/chacrinha do milho/i);

// Pamonha 85: painel verde grande com a espiga, pilares de tijolo, mesas de madeira
bar('pamonha-85','Pamonha 85',-3746.5,2587,.98,.2,[[-7,-4,7,11]],O([-6.5,6.5,.3,10.5]),(p,L)=>{const V='#16954a';caixa(p,-6.5,6.5,.3,10.5,5.6,'#e6ddcc','#b5653f');bx(p,-6.7,6.7,3.1,6.3,-1,.4,V);bx(p,-6.7,6.7,2.95,3.1,-1.1,.4,BR);lt(L,'Pamonha',1,4.3,-1.06,5.4,1.2,BR);lt(L,'85',-3.9,4.35,-1.06,2.4,1.5,BR);lt(L,'A PUREZA DO MILHO COM TEMPERO GOIANO',-.6,3.6,-1.06,8.4,.3,BR);p.co(5.4,4.8,-1.1,.55,2.3,'#f3f6e8',{n:6});p.co(5.4,4.4,-1.3,.34,1.3,'#ffd21a',{n:6});salao(p,-6.2,6.2,2.8,.25,'#33261c');for(const x of[-6.3,-2.1,2.1,6.3])tij(p,x-.35,x+.35,0,3,-.3,.4,TJ2)},
 (p,L)=>{chao(L,-6.6,6.6,-3.4,.3,'#d9d3c6');mesas(p,-6,6,-1.8,4,'#5d4030','#7a5238');grd(p,-6.3,-.4,-2.4,-.4,1,'#5d4030')},0,/pamonha 85/i);

// Pamonha Oeste: faixa verde comprida com as letras brancas, parede de pedrinha marrom e janelões
bar('pamonha-oeste','Pamonha Oeste',-2119.5,199,.47,.882,[[-10.5,-4,10.5,11]],O([-10,10,.3,10]),(p,L)=>{const V='#1c7a4c';caixa(p,-10,10,.3,10,4.8,'#a8795c','#4a5560','#14603a');tij(p,-10,10,0,2.9,.1,.5,'#a8734f');bx(p,-10.3,10.3,3.3,5.4,-.2,.5,V);bx(p,-10.3,10.3,2.85,3.35,-1.1,.5,'#14532f');lt(L,'PAMONHA OESTE',-.4,4.05,-.27,15.6,1.1,BR);lt(L,'A PRIMEIRA COM CATUPIRY',1.5,3.6,-.27,5,.28,BR);lt(L,'DESDE 1981',-7.4,3.6,-.27,2.4,.28,BR);lt(L,'PAMONHA OESTE',-5.6,2.93,-1.16,5.4,.33,'#dfeee4');lt(L,'PAMONHA OESTE',5.6,2.93,-1.16,5.4,.33,'#dfeee4');for(const x of[-7.6,-3.4,4,8])vidraca(p,x-1.6,x+1.4,1,2.75,.05,3,'#6a7a6a','#3a2a20');bx(p,-.9,1.2,0,2.7,-.02,.2,'#5a3a28');p.ic(9.2,4.4,-.3,.5,'#f0c23a')},
 (p,L)=>{chao(L,-10,10,-3.4,.1,'#b9b2a4');mesas(p,-9,-2,-1.8,3,'#5d4030','#f0ece4');mesas(p,3,9,-1.8,2,'#5d4030','#f0ece4')},0,/pamonha oeste/i);

// Biscoitos Pereira Marista: moldura inclinada de ripas marrons, vidro alto e o letreiro laranja e amarelo
bar('biscoitos-pereira','Biscoitos Pereira (Av. 136)',-37,1893,-.21,-.977,[[-10,-4.5,10,24]],O([-9.5,9.5,.3,23]),(p,L)=>{const M='#6a4234';caixa(p,-9.5,9.5,.8,23,6,'#4a3a34','#b9b7af',M);vidraca(p,-9,9,.9,4.9,.6,9,'#3d515d',NG);
 for(let i=0;i<76;i++){const x=-9.4+i*.25;p.cx(x,4.3,-.35,.16,2.9,.5,i%2?M:'#7d5142');if(i<4||i>71)p.cx(x,0,-.2,.16,4.4,.7,i%2?M:'#7d5142');p.cx(x,0,-.1,.16,.9,.6,i%2?M:'#7d5142')}
 bx(p,1,8.6,4.5,7.1,-.72,-.6,'#3a2620');lt(L,'bp',7.5,5.3,-.78,1.7,1.4,'#f0b429');lt(L,'BISCOITOS',3.6,6.15,-.78,4.2,.66,'#ff5a24');lt(L,'PEREIRA',3.6,5.2,-.78,4.8,.85,'#ff5a24');lt(L,'Marista AV-136',3.9,4.65,-.78,4.2,.42,'#f0b429');bx(p,-1.2,1.2,.1,3,.4,.55,'#2a3238')},
 (p,L)=>{chao(L,-9.5,9.5,-4,.3,'#c9c4b8');for(let i=0;i<3;i++)p.cx(0,-.1+i*.01,-.9-i*.4,4,.42-i*.13,.42,'#a9a49a');grd(p,-2,-2,-2,-.3,1,'#d9dcdd');grd(p,2,-2,2,-.3,1,'#d9dcdd')},0,/pereira biscoitos|biscoitos pereira/i);

// ---------- pit dogs e sanduicherias
// Buldog's da Praça Léo Lynce: a laje branca grande de borda vermelha, o painel de madeira com o B vermelho, balcão de inox e cardápios acesos
bar('buldogs','Buldog’s Sanduicheria',-808,1008,-.964,-.265,[[-6.5,-10,6.5,6]],O([-5,5,0,5]),(p,L)=>{const M='#7a4f35',V='#c4202a';bx(p,-5,5,0,3.6,0,5,'#c9ccce');bx(p,-6.2,6.2,3.6,3.95,-5,5.6,BR);for(const[a,b,c,d]of[[-6.3,6.3,-5.1,-4.9],[-6.3,6.3,5.5,5.7]])bx(p,a,b,3.5,4.15,c,d,V);for(const x of[-6.25,6.25])p.cx(x,3.5,.3,.14,.65,10.7,V);for(const x of[-5.8,5.8])p.cl(x,0,-4.6,.12,3.6,'#e9ebec',{n:8});
 bx(p,2,5,0,3.55,-.12,.02,M);for(let y=.4;y<3.5;y+=.35)bx(p,2,5,y,y+.04,-.15,-.11,'#5a3826');p.cx(3.5,2.45,-.2,.8,.8,.12,'#e5232e');lt(L,'B',3.5,2.55,-.28,.6,.6,BR);lt(L,'Buldog’s',3.5,1.85,-.2,2.5,.5,BR);bx(p,-5,1.9,1.25,2.5,-.06,.02,'#3a4044');bx(p,-5,4.6,0,1.05,-.9,-.1,'#b9bec1');bx(p,-5,4.7,1.05,1.13,-1,0,'#8f9598');for(let i=0;i<7;i++)p.cx(1.4-i*.95,2.65,-.1,.8,.75,.1,'#fff8e6');p.cx(-3.2,.1,-.3,.9,2.3,.3,'#7a2f28');for(const x of[-3,0,3])for(const z of[-3.4,-1.6])p.cx(x,3.55,z,.9,.06,.3,'#fffbe6');lt(L,'BULDOG’S',0,3.58,-5.15,3.4,.48,BR)},
 (p,L)=>{chao(L,-6,6,-9.4,0,'#8f7f70');mesas(p,-5.6,5.6,-2.9,4,'#f2f0e6');mesas(p,-5,5,-5.9,4,'#f2f0e6');mesas(p,-4,4,-8.2,3,'#f2f0e6');p.cx(5.6,0,-.6,.8,1.9,.7,'#eef0f0')},0,/buldog/i);

// Komiketo da Praça Léo Lynce: cobertura branca, testeira vermelha e letras coloridas (a frente é aproximada)
bar('komiketo','Komiketo Sanduicheria',-774.5,1001,.949,-.316,[[-7,-8,7,6]],O([-6,6,0,5]),(p,L)=>{const V='#d8262c';bx(p,-6,6,0,3.4,0,5,'#f0ece2');bx(p,-6.4,6.4,3.4,3.65,-4,5.4,BR);bx(p,-6.5,6.5,3.3,4.5,-4.15,-3.95,V);for(const x of[-6.45,6.45])p.cx(x,3.3,.6,.14,1.2,9.5,V);[...'KOMIKETO'].forEach((c,i)=>lt(L,c,4.2-i*1.2,3.5,-4.2,1.05,.85,['#ffd21a',BR,'#8fd14f',BR][i%4]));for(const x of[-6,6])p.cl(x,0,-3.8,.12,3.4,V,{n:8});bx(p,-5,5,1.1,2.5,-.06,.02,'#2f3a40');bx(p,-5.2,5.2,0,1.05,-.6,0,V);bx(p,-5.3,5.3,1.05,1.13,-.75,0,'#e9ecec');for(let i=0;i<7;i++)p.cx(-4.5+i*1.5,2.6,-.1,1.2,.65,.08,i%2?'#ffd21a':'#fff8e6');for(let i=0;i<24;i++)p.cx(-5+i*.43,.05,-.63,.42,.4,.04,i%2?NG:BR)},
 (p,L)=>{chao(L,-6.4,6.4,-7.4,0,'#a8917a');mesas(p,-5.6,5.6,-2.4,4,'#d8302a','#ffffff');mesas(p,-5,5,-5.4,4,'#d8302a','#ffffff')},1,/komiketo/i);

// Kid Abelha: viga preta com faixa vermelha, tijolinho e o letreiro vermelho com a abelha
bar('kid-abelha','Kid Abelha Sanduicheria',-4524.5,3611,.255,.967,[[-6.8,-4.5,6.8,9]],O([-6.3,6.3,3,9]),(p,L)=>{const V='#d8232a';caixa(p,-6.3,6.3,3,9,6.6,'#d3d0ca','#a9a79f');bx(p,-6.5,6.5,2.9,3.9,-.2,3,NG);bx(p,-1.5,6.6,3,3.95,-.3,3.1,V);tij(p,-6.5,-1.6,3,3.85,-.28,-.2,'#a5614a');for(const x of[-6.3,-2.1,2.1,6.3])p.cx(x,0,0,.22,2.95,.22,NG);bx(p,.5,6.2,0,2.8,2.85,3.05,'#efeee8');bx(p,1.2,5.6,1.1,2.4,2.75,2.95,'#33393d');bx(p,1.1,5.7,0,1.1,2.2,2.9,'#a5614a');bx(p,-6.2,.3,0,2.9,2.85,3.05,'#e6e4de');for(let i=0;i<4;i++){p.cx(-5.4+i*1.5,1.3,2.8,.95,1,.06,NG);p.cl(-5.4+i*1.5,0,0,.01,.01,NG);disco(L,-5.4+i*1.5,1.8,2.74,.28,'#e0702a',12)}
 // letreiro com a abelha
 const sg=(x,k,z)=>{p.cx(x,3.45,z,3.9*k,1.15*k,.16,NG);p.cx(x,3.52,z-.06,3.7*k,1*k,.16,V);lt(L,'Kid Abelha',x-.35*k,3.52+.42*k,z-.18,2.7*k,.46*k,'#ffd21a');lt(L,'SANDUICHERIA',x-.35*k,3.52+.14*k,z-.18,2.2*k,.22*k,BR);p.bo(x+1.55*k,3.52+.3*k,z-.2,.24*k,'#ffd21a',{n:10,m:8});p.cx(x+1.55*k,3.52+.2*k,z-.24,.1*k,.3*k,.46*k,NG);p.bo(x+1.55*k,3.52+.68*k,z-.2,.2*k,'#f6e9c8',{n:10,m:8});for(const s of[-1,1])p.bo(x+1.55*k+s*.26*k,3.52+.95*k,z-.1,.2*k,'#f2f2f2',{n:8,m:6})};sg(3.6,1.2,-.42);sg(-5,.75,-.42)},
 (p,L)=>{chao(L,-6.6,6.6,-3.8,3,'#bdb6a6');grd(p,-6.3,-.1,.2,-.1,1,NG);mesas(p,-6,0,1.3,3,NG,'#3a3d3f');mesas(p,1,6,-1.8,2,NG,'#3a3d3f')},0,/^r\|kid abelha$|^kid abelha$/i);

// Smiley: a aba vermelha com o forro de madeira iluminado, azulejo claro, inox e o tapete laranja
bar('smiley','Smiley Sanduicheria',434.5,-182,.28,.96,[[-5.8,-4.5,5.8,10]],O([-5.2,5.2,0,9.5]),(p,L)=>{const V='#b81f27';bx(p,-5.2,5.2,0,3.1,0,9.5,'#ece5da');for(let y=.3;y<3;y+=.3)bx(p,-5.2,5.2,y,y+.025,-.03,0,'#cfc6b8');bx(p,-5.7,5.7,3.1,3.25,-3.6,9.8,'#c98f4e');bx(p,-5.8,5.8,3.25,4.5,-3.7,9.9,V);bx(p,-5.3,5.3,4.45,4.56,-3.2,9.4,'#8f8c84');for(const[x0,x1,z0,z1]of[[-5,5,-3,-2.8],[-5,5,-1.2,-1]])bx(p,x0,x1,3.06,3.12,z0,z1,'#fff6d6');lt(L,'Smiley',2.4,3.4,-3.78,4.4,.95,BR);disco(L,-.9,3.9,-3.77,.42,'#ffd21a',18);for(const s of[-1,1])disco(L,-.9+s*.14,4,-3.79,.06,NG,8);p.cx(-.9,3.62,-3.79,.24,.06,.03,NG);for(const s of[-1,1])p.cx(-.9+s*.17,3.67,-3.79,.1,.08,.03,NG);lt(L,'SANDUICHERIA',-3.4,3.6,-3.78,3,.4,BR);
 bx(p,1.3,4.6,1,2.6,-.1,.05,'#2f6a9a');bx(p,1.2,4.7,0,1,-.5,0,'#d9d2c4');bx(p,1.1,4.8,1,1.1,-.7,0,'#b9bec1');bx(p,-.8,.4,0,2.3,-.1,.05,'#2f4a3a');bx(p,-4.6,-1.6,0,2.95,-.25,.05,'#b9bec1');for(let i=0;i<4;i++)p.cx(-4.5+i*.97,.1,-.28,.04,2.8,.04,'#8f9598');for(const x of[-5.3,5.3])p.cx(x,0,-3.2,.25,3.1,.25,'#b9bec1')},
 (p,L)=>{chao(L,-5.8,5.8,-4,0,'#b5744f');p.cx(-.2,.06,-.9,1.6,.05,.9,'#ff6a1f');mesas(p,1,5.6,-2.4,2,BR);mesas(p,-5.4,-1.4,-2.4,2,BR)},0,/^r?\|?smiley sand/i);

// peças pequenas usadas acima
function anel(p,x,y,z,r){let a=[x+r,y,z];for(let i=1;i<=8;i++){const t=i*PI/4,b=[x+cos(t)*r,y+sin(t)*r,z];p.ca(a,b,.025,'#1f2123',.025);a=b}}
function piso4(L,x,z){KIT.piso(L,x,z,x+.75,z+.75,.1,'#3a3c3d',1)}
function onda(L,x0,x1,z0,z1){chao(L,x0,x1,z0,z1,'#ece9e0');const n=Math.round((x1-x0)/.5);for(let k=0;k<4;k++)for(let i=0;i<n;i++){const X=x0+(x1-x0)*i/n,f=x=>sin(x*1.6)*.28,c=z0+.7+k*1.05,A=(x,d)=>c+f(x)+d;KIT.piso(L,X,A(X+.25,-.2),X+.5,A(X+.25,.2),.1,'#2f3133',1)}}
function tij2(p,x,z){tij(p,x-.3,x+.3,-.3,1.5,z-.3,z+.3,'#a8684a');p.cx(x,1.5,z,.75,.1,.75,'#c98f6a')}
}
