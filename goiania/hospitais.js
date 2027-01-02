// Teatro Goiânia, Estação Ferroviária e hospitais no endereço e no contorno reais (vista aérea), com a cara copiada de fotos públicas do Governo de Goiás.
// ap:1 = não achei foto boa da frente: volume, telhado e cores são reais, os detalhes da frente são aproximados.
// Mesmo jeito das faculdades: x,z = meio da fachada; d = para onde a frente olha; frente em z=0, prédio em z>0. Quem olha da rua vê o +x à esquerda.
{const{fc,telha}=KIT,{bx,lt,jz,jx,laje,grd,muro,palm,arv,moita,mastros,chao,disco}=KES,{O,nova,troca,pr,arco,vagas}=KFA,PI=Math.PI,{cos,sin,hypot,atan2}=Math;
const VD='#2c3f4d',W='#f4f3ef',BR='#ffffff',VC='#12806f',CZ='#a7a9a6',NG='#2a3238',VID='#2f6f9f';
const sau=(id,...r)=>{nova(id,...r);ESCOLAS[ESCOLAS.length-1].c='Saúde'};
// parede entre dois pontos da planta; peça presa nela: t de 0 a 1, off para fora
const lado=(L,A,B,y0,y1,c,C)=>{const nx=(A[0]+B[0])/2-C[0],nz=(A[1]+B[1])/2-C[1];fc(L,[A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]],[nx,0,nz],c)};
const planta=(L,P,y0,y1,c,ct)=>{const C=[0,0];for(const q of P){C[0]+=q[0]/P.length;C[1]+=q[1]/P.length}P.forEach((a,i)=>{const b=P[(i+1)%P.length];lado(L,a,b,y0,y1,c,C);fc(L,[C[0],y1,C[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y1,b[1]],[0,1,0],ct||c);fc(L,[C[0],y0,C[1]],[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y0,b[1]],[0,-1,0],ct||c)})};
const fixa=(p,A,B,t,off,y,w,h,d,c)=>{const l=hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/l,uz=(B[1]-A[1])/l;p.cx(A[0]+ux*l*t+uz*off,y,A[1]+uz*l*t-ux*off,w,h,d,c,{ry:-atan2(uz,ux)})};
// faixa do SUS: cor com o nome e a ponta branca com SUS e Goiás (à direita de quem olha)
const faixa=(p,L,x0,x1,y,h,z,nome,o={})=>{const w=x1-x0,b=o.b??.3,m=x0+w*b,c=o.c||VC;bx(p,x0,x1,y,y+h,z-.18,z,c);if(b){bx(p,x0+w*.02,m,y,y+h,z-.24,z-.1,BR);const k=h/2;lt(L,'SUS',m-w*b*.25,y+k-.28*h,z-.28,w*b*.26,h*.4,'#1f4fa0');p.cx(m-w*b*.5,y+h*.2,z-.27,h*.18,h*.6,.08,'#2b7fd0');p.cx(m-w*b*.5,y+h*.41,z-.27,h*.55,h*.18,.08,'#2b7fd0');p.cx(x0+w*b*.24,y+h*.12,z-.27,w*b*.34,h*.76,.06,'#2f9b4a');p.cx(x0+w*b*.24,y+h*.62,z-.3,w*b*.34,h*.12,.06,'#ffd23e');lt(L,'GOIÁS',x0+w*b*.24,y+h*.2,z-.34,w*b*.3,h*.3,BR)}if(nome)lt(L,nome,(m+x1)/2,y+h*(o.sub?.4:.26),z-.25,(x1-m)*.92,o.lh||h*.5,BR);if(o.sub)lt(L,o.sub,(m+x1)/2,y+h*.12,z-.25,(x1-m)*.86,h*.2,BR)};
const porta=(p,x,w,h,z)=>{bx(p,x-w/2,x+w/2,0,h,z-.12,z+.1,'#1f2c33');for(let i=0;i<=4;i++)p.cx(x-w/2+w*i/4,0,z-.16,.08,h,.08,'#cfd6d8')};
// pano de vidro com a grade
const pano=(p,x0,x1,y0,y1,z,c=VID,cg='#8fb0c4',mx=2,my=1.7)=>{bx(p,x0,x1,y0,y1,z-.1,z+.1,c);const a=Math.round((x1-x0)/mx),b=Math.round((y1-y0)/my);for(let i=0;i<=a;i++)p.cx(x0+(x1-x0)*i/a,y0,z-.13,.08,y1-y0,.06,cg);for(let i=0;i<=b;i++)bx(p,x0,x1,y0+(y1-y0)*i/b-.04,y0+(y1-y0)*i/b+.04,z-.15,z-.09,cg)};
const cruz=(p,x,y,z,t,c)=>{p.cx(x,y-t/2,z,t/3,t,.1,c);p.cx(x,y-t/6,z,t,t/3,.1,c)};

// Teatro Goiânia (1942), art déco: todo branco, a torre do letreiro na ponta, a parede curva com frisos e a marquise que dá a volta
troca('teatro',-543,-529,-.275,-.961,[[-20,-3,21,48]],O([-9,9,4,14],[-14,14,12,20],[-19,19,20,46]),(p,L)=>{const B='#fbfaf6',R='#d9d7cf',S='#3f4a52',OU='#c99a2e',H=13.4;
 const curva=s=>{const P=[];for(let i=0;i<=18;i++){const t=i/18,b=sin(t*PI)*3;P.push([s*(12.6+5*t+b*.94),13.5+18*t-b*.28])}return P};const D=curva(1),E=curva(-1);
 const P=[[-8.6,4.6],[8.6,4.6],[12.6,13.5],...D,[17.6,31.5],[19,40],[17.6,40.3],[17.9,46.4],[-17.9,46.4],[-17.6,40.3],[-19,40],...[...E].reverse(),[-12.6,13.5]];
 planta(L,P,0,H,B,'#aeaca5');planta(L,P.map(([x,z])=>[x*.985,24+(z-24)*.985]),H,H+.7,B,'#aeaca5');
 // rodapé escuro e marquise de faixas
 planta(L,P.map(([x,z])=>[x*1.008,24+(z-24)*1.006]),0,.9,'#565d61');
 const M=[];for(let i=0;i<=14;i++){const a=PI*i/14;M.push([-cos(a)*13,6-sin(a)*8.4])}const Q=[...M,[14.8,13],...D.map(([x,z])=>[x+1.7,z]),[21,40],[20,45],[-20,45],[-21,40],...[...E].reverse().map(([x,z])=>[x-1.7,z]),[-14.8,13]];
 planta(L,Q,3.9,4.35,B,R);planta(L,Q.map(([x,z])=>[x*.985,24+(z-24)*.985]),4.35,4.55,S);planta(L,Q.map(([x,z])=>[x*.99,24+(z-24)*.99]),4.55,4.85,B,R);planta(L,Q.map(([x,z])=>[x*.965,24+(z-24)*.965]),4.85,5.05,S);planta(L,Q.map(([x,z])=>[x*.955,24+(z-24)*.955]),5.05,5.3,B,R);
 // blocos em degrau dos dois lados da torre, com a fita de ondas
 for(const s of[-1,1]){bx(p,s>0?5.2:-8.8,s>0?8.8:-5.2,5,15,2.6,6,B);bx(p,s>0?2.2:-5.4,s>0?5.4:-2.2,5,14.2,3.2,6,B);p.cx(s*7.6,5.4,2.52,.75,9,.14,S);for(let i=0;i<14;i++)p.bo(s*7.6+(i%2?.14:-.14),5.9+i*.62,2.46,.17,B,{n:6,m:4});
  bx(p,s>0?2.5:-5,s>0?5:-2.5,5.4,12.2,3.05,3.3,'#e7e3d8');for(let i=0;i<3;i++)for(let j=0;j<10;j++)p.cx(s*(2.95+i*.8),5.55+j*.66,3.02,.58,.48,.1,'#2e3a42')}
 // torre do letreiro: lâmina com topo redondo e quatro frisos
 for(let k=0;k<4;k++){const w=.62-.1*k,z0=.6+k*.95,hh=20-k*.55,N=[];for(let i=0;i<=8;i++){const a=PI/2*i/8;N.push([z0+sin(a)*(4.6-k*.95),hh-2.6+cos(a)*2.6])}for(const s of[-1,1]){const x=s*(1.5-.18*k+(k?.0:0));for(let i=0;i<8;i++)fc(L,[x+s*.001*k,5,N[i][0]],[x,5,N[i+1][0]],[x,N[i+1][1],N[i+1][0]],[x,N[i][1],N[i][0]],[s,0,0],k%2?'#c9c7bf':B)}for(let i=0;i<8;i++)fc(L,[-1.5,N[i][1],N[i][0]],[1.5,N[i][1],N[i][0]],[1.5,N[i+1][1],N[i+1][0]],[-1.5,N[i+1][1],N[i+1][0]],[0,1,.3],B)}
 for(const s of[-1,1])for(let k=0;k<4;k++){const z0=1.5+k*.85,R=4.1-k*.85,T=19.5-k*.6;let a=[s*1.53,5.4,z0+R*.98];for(let i=0;i<=9;i++){const t=PI/2*(1-i/9),b=[s*1.53,T-2.6+cos(t)*2.6,z0+sin(t)*R*.98];p.ca(a,b,.09,S,.09);a=b}}
 bx(p,-1.5,1.5,5,20,.5,.7,B);bx(p,-1.7,1.7,4.9,5.9,.2,2,'#cfcdc5');for(let i=0;i<4;i++)p.cx(0,5+i*.24,.16,3.2,.08,.1,S);
 [...'TEATRO GOIÂNIA'].forEach((c,i)=>{if(c!=' '){const y=18-i*.9;lt(L,c,-.07,y-.06,.42,1.15,.74,'#6d6a62');lt(L,c,0,y,.38,1.15,.74,OU)}});p.ca([0,19,3],[0,23.4,3],.05,'#4a4f52',.03);
 // lados: janelão de grade, parede curva com frisos, janelão
 for(const s of[-1,1]){const jan=(A,Z,t,w,y0,n,m)=>{const o=s>0?[A,Z]:[[-A[0],A[1]],[-Z[0],Z[1]]],l=hypot(Z[0]-A[0],Z[1]-A[1]);fixa(p,...o,t,s*.06,y0-.15,w+.3,m*.8+.3,.16,'#e7e3d8');for(let i=0;i<n;i++)for(let j=0;j<m;j++)fixa(p,...o,t+((i+.5)/n-.5)*w/l,s*.13,y0+.1+j*.8,w/n-.16,.6,.16,i*j%5==3?'#56626a':'#2e3a42')};
  jan([8.6,4.6],[12.6,13.5],.62,3.6,5.5,4,9);jan([17.6,31.5],[19,40],.42,4,5.5,4,9);
  const C=s>0?D:E;C.forEach(([x,z],i)=>{if(i&&i<18){const a=C[i-1],b=C[i+1],ry=-atan2(b[1]-a[1],b[0]-a[0]),l=hypot(b[0]-a[0],b[1]-a[1]);p.cx(x+s*(b[1]-a[1])/l*.16,5.3,z-s*(b[0]-a[0])/l*.16,.2,H-4.6,.62,i%2?B:'#dcd9d0',{ry})}});
  for(let i=0;i<18;i++){const a=C[i],b=C[i+1];fixa(p,a,b,.5,0,H-.1,1.3,.9,.7,B)}
  jan([18.3,20],[18.9,27],.3,3.2,1.6,3,2);for(let i=0;i<3;i++){p.cx(s*18.75,2.3,35+i*.9,.3,.6,.6,NG);p.cx(s*18.8,2.1,35+i*.9,.2,.12,.9,CZ)}}
 bx(p,-5.4,5.4,.2,3.6,4.3,4.7,'#23292d');for(let i=-2;i<=2;i++)p.cx(i*2.1,.2,4.2,.16,3.4,.2,'#b88a3a');for(const x of[-7.4,7.4])p.cl(x,0,2.4,.45,4,B,{n:12});jz(p,-16,16,8,7,1.6,1.4,46.6,VD);bx(p,-8,8,H+.5,H+3.2,30,44,'#dcdad2')},
 (p,L)=>{chao(L,-12,12,-2.6,4.6,'#c9c4b8');moita(p,-16.8,-12.6,8,'#9a4f9f',.7);arv(p,19.6,10,5);p.cx(9.5,-.3,-1.6,2.6,1.8,.2,'#2b3a42');lt(L,'TEATRO GOIÂNIA',9.5,.9,-1.74,2.3,.34,'#e0b64a')});

// Estação Ferroviária (1950), art déco: torre fina do relógio no meio, dois vitrais de bloquinhos, marquise em arco e pontas de telha
troca('estacao',-569.5,-1929.5,.276,.961,[[-36,-4.5,36,18]],O([-35,35,1,15]),(p,L)=>{const C='#f0e4c3',C2='#faf3dd',T='#c05a35',J='#3d6f9c',S='#b9ab86';
 bx(p,-25,25,0,9.4,3,15,C);laje(p,-25,25,9.4,3,15,'#8d8c86',C2);for(const s of[-1,1]){const a=s>0?25:-35,b=s>0?35:-25;bx(p,a,b,0,6.6,2,15,C);bx(p,a-.5,b+.5,6.4,6.8,1.5,15.5,C2);
  // telhado de quatro águas
  const X=(a+b)/2,q=[[a-.6,1.4],[b+.6,1.4],[b+.6,15.6],[a-.6,15.6]],cu=[[X,6],[X,6],[X,11],[X,11]];q.forEach((u,i)=>{const v=q[(i+1)%4],c=cu[i],d=cu[(i+1)%4];fc(L,[u[0],6.8,u[1]],[v[0],6.8,v[1]],[d[0],9.6,d[1]],[c[0],9.6,c[1]],[(u[0]+v[0])/2-X,8,(u[1]+v[1])/2-8.5],T)});
  // janelas de cima e de baixo das alas
  jz(p,s>0?10.6:-24.4,s>0?24.4:-10.6,3,6.1,3.7,2,3,J,C2);jz(p,s>0?10.6:-24.4,s>0?24.4:-10.6,4,1.1,2.5,2.1,3,J,C2);jz(p,a+.6,b-.6,3,1.1,2.2,2.1,2,J,C2);for(const x of[15.3,19.8])p.cx(s*x,6,2.8,.3,3.2,.4,C2);
  bx(p,s>0?9.5:-35.6,s>0?35.6:-9.5,3.7,4.05,-1.4,3,C2);for(let i=0;i<7;i++)p.cx(s*(11+i*3.9),0,-.9,.28,3.7,.28,C);
  // vitral de bloquinhos
  bx(p,s>0?3.5:-9.6,s>0?9.6:-3.5,0,12.8,1.2,15,C);bx(p,s>0?4:-9.1,s>0?9.1:-4,4.9,11.7,1,1.3,'#fff3cc');for(let i=0;i<=8;i++)p.cx(s*(4+i*.64),4.9,.95,.09,6.8,.1,'#d9c68e');for(let i=0;i<=10;i++)p.cx(s*6.55,4.9+i*.68,.95,5.1,.09,.1,'#d9c68e');
  laje(p,s>0?3.5:-9.8,s>0?9.8:-3.5,12.8,1,15,'#9b9a92',C2)}
 // torre
 bx(p,-3.5,3.5,0,21.4,-.2,7,C);bx(p,-3,3,21.4,23.2,0,6.4,C);bx(p,-2.5,2.5,23.2,28.2,-.5,5.6,C2);for(const s of[-1,1]){p.cx(s*3.05,4,-.4,.8,18,.5,C2);p.cx(s*2,4,-.35,.5,20,.4,C2);p.cx(s*1,4,-.3,.35,19.2,.3,C2)}bx(p,-.9,.9,4,23.2,-.55,0,C2);
 const R=(z,ang)=>{};bx(p,-2.1,2.1,24,28,-.75,-.4,C2);disco(L,0,26,-.8,1.75,'#ffffff',24);for(let i=0;i<12;i++){const a=i*PI/6;p.cx(sin(a)*1.45,26+cos(a)*1.45-.12,-.84,.13,.26,.06,NG)}p.ca([0,26,-.88],[.62,26.75,-.88],.07,NG);p.ca([0,26,-.88],[-.3,27.3,-.88],.05,NG);p.cx(0,23.8,-.8,4.4,.25,.4,S);
 for(const s of[-1,1]){p.cx(s*2.53,24.3,2.5,.1,3.4,3.4,'#fff');p.ca([s*2.62,26,2.5],[s*2.62,27.2,2.9],.07,NG);p.ca([s*2.62,26,2.5],[s*2.62,26.4,1.7],.07,NG)}
 bx(p,-1.9,1.9,28.2,29,.4,4.8,C);bx(p,-1.3,1.3,29,29.9,1,4.2,C);p.co(0,29.9,2.6,.9,2.6,S,{n:6});p.ca([0,32,2.6],[0,34,2.6],.05,S,.02);
 // asa em degrau que desce atrás da torre
 for(let i=0;i<4;i++)bx(p,-2.2,2.2,12,20.6-i*2,7+i*1.9,9+i*1.9,i%2?C:C2);
 // marquise em arco da entrada
 const A=[];for(let i=0;i<=14;i++){const a=PI*i/14;A.push([-cos(a)*9.8,1.2-sin(a)*5.2])}planta(L,[...A],4.15,4.6,C2,'#8d8c86');for(const[x,z]of[[-7.4,-1.3],[7.4,-1.3],[-3.6,-3.1],[3.6,-3.1]])p.cl(x,0,z,.24,4.2,C2,{n:10});lt(L,'ESTAÇÃO FERROVIÁRIA',0,4.66,-3.3,8,.62,'#7a5a22');bx(p,-9,9,0,3.9,.9,1.15,'#22303a');for(let i=0;i<=9;i++)p.cx(-9+i*2,0,.82,.14,3.9,.14,C2);bx(p,-9,9,2.7,2.84,.75,.95,C2);
 for(let i=0;i<3;i++)bx(p,-9+i*.4,9-i*.4,0,.14+i*.12,-3.4+i*.5,1,'#cfc6ac')},
 (p,L)=>{chao(L,-35,35,-4.4,1,'#d0c8b4');for(const x of[-31,-25,-18,18,25,31])palm(p,x,-2.8,5.5);moita(p,11,33,-3.6,'#4f8a3c',.45);moita(p,-33,-11,-3.6,'#4f8a3c',.45)});

// HUGO: bloco comprido cinza com a faixa verde, letreiros verdes nas pontas e a base larga de telha com beiral verde
troca('hospital-de-urgencias-hugo',105,3157,.251,.968,[[-58,-9,43,66]],O([-57,42,1,34],[10,42,-7,2],[-51,11,34,64]),(p,L)=>{const V='#1f8f3f',G='#dfe1de',K='#a9aaa4',T='#8d8b84';
 const tel=(x0,x1,z0,z1,y)=>{const n=Math.round((x1-x0)/1.6);for(let i=0;i<n;i++)fc(L,[x0+(x1-x0)*i/n,y,z0],[x0+(x1-x0)*(i+1)/n,y,z0],[x0+(x1-x0)*(i+1)/n,y+.9,z1],[x0+(x1-x0)*i/n,y+.9,z1],[0,1,0],i%2?T:'#7c7a74')};
 bx(p,-56,41,0,4.2,1.5,34,'#e9e7e0');bx(p,11,41,0,4.2,-6,2,'#e9e7e0');jz(p,-55,-2,20,1.3,1.9,1.3,1.5,VD);jz(p,14,40,9,1.3,1.9,1.3,-6,VD);jx(p,3,33,10,1.3,1.8,1.3,-56,VD);jx(p,-5,33,12,1.3,1.8,1.3,41,VD);tel(-57,42,.3,14,4.9);tel(10,42,-7,.3,4.5);
 bx(p,-57.4,3,4,5.3,0,.4,V);bx(p,10,42.4,4,5.3,-7.4,-7,V);bx(p,42,42.4,4,5.3,-7.4,35,V);bx(p,-57.4,-57,4,5.3,0,35,V);{const a=[3,.2],b=[10,-7.2];fixa(p,a,b,.5,0,4,10.3,1.3,.4,V);fc(L,[3,4.6,.2],[10,4.6,-7.2],[10,4.9,.4],[3,4.9,.4],[0,1,0],T)}
 // bloco alto
 bx(p,-43,41,4,10.6,15.2,33,'#c9cac5');for(let i=0;i<=14;i++)p.cx(-43+i*6,4.5,14.6,.5,6.2,1.4,K);jz(p,-42.6,40.6,28,7.9,1.7,1.5,15.2,VD);bx(p,-43.4,41.4,10.4,12.6,13.6,33.4,K);bx(p,-43.2,41.2,12.6,20,13.8,33.2,G);
 jz(p,-42.6,40.6,38,12.9,.95,2,13.8,VD);jz(p,-42.6,40.6,38,16.4,.95,1.5,13.8,VD);jz(p,-42.6,40.6,34,12.9,1,2,33.4,VD);jz(p,-42.6,40.6,34,16.4,1,1.5,33.4,VD);for(const x of[-43.2,41.2]){jx(p,14,33,6,12.9,1,2,x,VD);jx(p,14,33,6,16.4,1,1.5,x,VD)}bx(p,-43.5,41.5,15,16.2,13.5,33.5,V);bx(p,-43.3,41.3,18.2,20.4,13.6,33.3,'#c3c6c4');tel(-42.5,40.5,14.4,32.8,20.4);
 lt(L,'HOSPITAL DE URGÊNCIAS DE GOIÂNIA',-1,18.6,13.5,48,1.35,BR);for(const x of[35.5,-37]){lt(L,'HUGO',x+.5,18.5,13.5,7.4,1.55,V);disco(L,x-4.4,19.25,13.48,.8,V);cruz(p,x-4.4,19.25,13.4,1,BR)}lt(L,'GOIÁS',-38,11.1,13.5,4,.8,V);bx(p,-11,-3,20.4,25.2,19,30,V);bx(p,-3,8,20.4,23.6,21,29,V);bx(p,-11.3,8.3,23.6,24,20,29.6,'#dfe1de');
 pr(p,-50,11,37,64,2,{c:'#dcdcd6',m:3.4,t:T});
 // portal branco da emergência
 for(const x of[1.4,12.2])p.cx(x,0,-11,.7,6,.7,BR);bx(p,1,12.6,5.2,6.4,-11.5,-10.6,BR);lt(L,'EMERGÊNCIA',6.8,5.4,-11.56,8.6,.8,'#d3222a');bx(p,2.4,11.2,4.3,4.6,-11,-2,BR)},
 (p,L)=>{for(const[x,z]of[[-50,-3],[-38,-3],[-26,-3],[-14,-3],[20,-10],[32,-10],[40,-11]])palm(p,x,z,8,1);moita(p,-55,-6,-1.2,'#4f8a3c',.6);chao(L,-50,-6,-10.5,-5,'#6f7274');vagas(p,-50,-6,-10.3)});

// HGG: prédio de concreto marrom com brises, faixa vermelha com o nome e o pavilhão branco do letreiro na esquina
troca('hospital-geral-hgg',-1584.4,-206.4,-.259,-.966,[[-31,-3,30,74]],O([-29,29,17,31],[-27,0,2,15],[-31,-12,31,72],[-10,24,38,74]),(p,L)=>{const M='#4b3d38',M2='#3a302d',R='#a8483f',S='#c9c0b4';
 bx(p,-29,29,0,16.6,17.6,31,M2);laje(p,-29,29,16.6,17.6,31,'#dedbd2',R);bx(p,-29.3,29.3,13.8,17,17,31.2,R);for(let f=0;f<4;f++){const y=f*3.4+.9;jz(p,-28.6,28.6,34,y,1.3,1.9,17.6,'#1f2a30');for(let i=0;i<34;i++)if((i*7+f*3)%5<3)p.cx(-28+i*1.7,y,17.3,.5,1.9,.1,S);bx(p,-29.2,29.2,f*3.4+2.95,f*3.4+3.35,16.9,17.6,M)}for(let i=0;i<=18;i++)p.cx(-29+i*58/18,0,16.9,.42,14,1.3,M);jz(p,-28,28,18,2,2,1.5,31.2,VD);for(const y of[5.2,8.6,12])jz(p,-28,28,18,y,2,1.5,31.2,VD);
 lt(L,'Hospital Estadual Alberto Rassi',4,14.6,16.9,38,1.7,BR);p.ca([-20,17,20],[-20,22,20],.07,CZ,.04);p.cx(-20.9,20,20,1.7,1.9,.05,BR);
 // pavilhão branco de duas águas
 const A='#e6eaee';bx(p,-27,-1,0,4.2,2,15,A);for(const z of[1.98,15.02])fc(L,[-27,4.2,z],[-1,4.2,z],[-14,8.4,z],[-14,8.4,z],[0,0,z<5?-1:1],A);for(const s of[-1,1])fc(L,[-14,8.5,1.6],[-14,8.5,15.4],[-14+s*13.4,4.1,15.4],[-14+s*13.4,4.1,1.6],[s*.3,1,0],'#f6f7f8');for(let i=0;i<27;i++){const x=-26.5+i;p.cx(x,0,1.9,.06,4.2+(13-Math.abs(x+14))*.32,.08,'#c3ccd4')}lt(L,'HGG',-19,1.1,1.8,9,3.4,'#aab8c4');porta(p,-10,4.5,2.8,1.95);
 // muro cinza e a marquise verde da calçada
 bx(p,0,10,0,2.7,1.2,1.5,'#6d7378');lt(L,'Hospital Estadual Alberto Rassi',5,1.5,1.14,9,.62,BR);
 for(let i=0;i<5;i++)p.cx(12+i*4.2,0,1.6,.9,3.4,.9,'#a5583a');bx(p,11,29.6,3.4,3.7,.4,7,'#8c8a82');faixa(p,L,11,29.6,3.5,1.9,.5,'HGG',{c:'#1f8f4a',b:.42,lh:.8,sub:'HOSPITAL ESTADUAL GERAL DE GOIÂNIA'});grd(p,12,1.7,29,1.7,3,'#23282b',.2,.28);
 pr(p,-31,-12,33,72,3,{c:'#cdc4b6',m:3.6,t:'#9a978e'});pr(p,-9,24,40,74,2,{c:'#dedad0',m:4,t:'#e9e7e0'})},
 (p,L)=>{chao(L,-30,30,-2.6,.3,'#c8c3b7');moita(p,11,29,-.2,'#3f7a35',.8);for(const x of[3,7,15,22,27])palm(p,x,11,7);moita(p,1,29,15,'#4f8a3c',.6)});

// Hospital das Clínicas da UFG: torre de 20 andares bege com colunas cinza, faixa UFG | EBSERH e o totem verde
troca('hospital-das-clinicas-da-ufg',1187,-708,-.954,.3,[[-19,-3,19,78],[14,-9,24,6]],O([-18,18,0,52],[-16,16,52,76]),(p,L)=>{const C='#dcd8cf',G='#77777c',G2='#606167',H=64;
 bx(p,-14,14,0,H,1,52,C);laje(p,-14,14,H,1,52,'#9fa09c',C);for(const s of[-1,1]){const a=s>0?14:-18,b=s>0?18:-14;bx(p,a,b,7,H-2,1.6,51,G);laje(p,a,b,H-2,1.6,51,G2,G);p.cx(s*16,0,4,1,7,1,C);p.cx(s*16,0,26,1,7,1,C);p.cx(s*16,0,48,1,7,1,C);
  // coluna de varandas
  const u=s>0?8:-13,v=s>0?13:-8;bx(p,u,v,16,H+3,-.7,1.2,G2);for(let f=0;f<16;f++){const y=17+f*3;bx(p,u+.3,v-.3,y,y+1.5,-.8,-.6,'#33424d');bx(p,u-.1,v+.1,y-.9,y-.1,-1.1,-.6,f%5==4?G:'#eceae4');for(let i=0;i<4;i++)p.cx(u+.9+i*1.07,y,-.86,.09,1.5,.06,BR)}
  jx(p,3,50,15,19,1.7,1.5,s*18,VD,C);for(let f=0;f<14;f++)jx(p,3,50,12,18+f*3,2,1.3,s*18,VD)}
 for(let f=0;f<14;f++){const y=20+f*3;bx(p,-7.6,7.6,y,y+1.2,.85,1.1,'#3b4850');for(let i=0;i<6;i++)p.cx(-6.4+i*2.55,y+.1,.7,1.9,1.1,.25,(i+f)%3?'#8a8c8e':'#6d7074')}
 bx(p,-12.8,12.8,13,16.4,.6,1,'#22406e');lt(L,'UFG',7,13.9,.5,5,1.7,BR);lt(L,'EBSERH',-5.5,13.9,.5,8.4,1.5,BR);p.cx(2,13.6,.5,.12,2.3,.06,BR);jz(p,-12,12,7,9,2.4,1.1,1,'#4a555c');jz(p,-12,12,6,5,2.2,1.6,1,'#4a555c');porta(p,0,6,3.2,1);bx(p,-5,5,3.6,4,-2.2,1,'#eceae4');
 [...'Hospital das Clínicas'].forEach((c,i)=>{if(c!=' ')lt(L,c,-16,59-i*1.25,1.5,1.3,1,'#8fd0c8')});lt(L,'HC',-16,H-4,1.5,2.7,1.9,'#8fd0c8');
 for(let f=0;f<18;f++)jz(p,-13,13,8,8+f*3,2,1.3,52.2,VD);pr(p,-16,16,53,76,4,{c:'#d8d4ca',m:3.4});bx(p,-6,6,H+.5,H+5,18,34,C);
 // totem verde e o cilindro branco
 bx(p,20.4,22.8,0,13.5,-8,-7,VC);[...'Hospital das Clínicas'].forEach((c,i)=>{if(c!=' ')lt(L,c,21.5,9.9-i*.45,-8.1,.9,.5,BR)});lt(L,'HC',21.6,11.2,-8.1,1.8,1.5,BR);p.cl(21,0,2,1.5,9,BR,{n:14})},
 (p,L)=>{chao(L,-18,18,-2.8,.9,'#bdb9ae');grd(p,18,-2.9,3,-2.9,2.1,'#2c5a45',.2);grd(p,-4,-2.9,-18,-2.9,2.1,'#2c5a45',.2);arv(p,-16,-1.5,7)});

// CRER: parede curva creme com cobogó, faixa verde-água e o pórtico vermelho de arcos
sau('crer','CRER',862,-2760,.913,.408,[[-44,-13,42,52],[-90,-4,-60,28]],O([-43,42,3,51],[-88,-62,-2,26]),(p,L)=>{const C='#f3e7bd',V='#0f8f80',R='#a93f2c';
 const S=[];for(let i=0;i<=16;i++){const t=i/16;S.push([20-62*t,1+3.4*(2*t-1)**2*(t>.5?1:.5)])}planta(L,[...S,[-42,50],[20,50]],0,7.6,C,'#e9e7e0');planta(L,[...S.map(([x,z])=>[x,z-.15]),[-42,50.1],[20,50.1]],7.6,8.3,'#fbf6e2','#e9e7e0');
 for(let i=0;i<16;i++){const a=S[i],b=S[i+1];if(i<15)fixa(p,b,a,.5,.1,.5,3.5,2.5,.35,'#fdfbf1');for(let k=0;k<4;k++)for(let j=0;j<3;j++)if(i<15)fixa(p,b,a,.14+k*.24,.3,.75+j*.75,.5,.45,.1,'#cdbf92')}
 for(let i=1;i<13;i++)fixa(p,S[i+1],S[i],.5,.25,4.3,3.95,2.5,.25,i>9?BR:V);{const q=S[3],r=S[7];lt(L,'CRER',10,4.8,.0,8,1.6,BR,PI);lt(L,'Centro Estadual de Reabilitação',-4,5.7,.3,14,.75,BR);lt(L,'e Readaptação Dr. Henrique Santillo',-4,4.8,.3,14,.65,BR)}lt(L,'SUS',-21,5,.65,2.8,1,'#1f4fa0');lt(L,'GOIÁS',-25.5,5,1,3.8,1,'#2f9b4a');
 // bloco de vidro verde
 pr(p,22,41,5,50,4,{c:'#dfeee9',h:3.5,m:2.4,lw:2.2,lh:2.3,v:'#1f8f84',t:'#8fa5a8',fx:V});bx(p,16,24,0,7,3,6,C);
 // pórtico
 bx(p,17,31,4.4,5.8,-11,2.5,R);bx(p,17.5,30.5,4.3,4.45,-10.6,2.5,'#e9dcc8');for(const[x,z]of[[18,-10],[30,-10],[18,1],[30,1]])p.cx(x,0,z,1.2,4.6,1.2,R);for(const[z,r]of[[-10.4,3.4],[1,4.6]])for(let i=0;i<14;i++){const a=PI*i/14,b=PI*(i+1)/14;p.ca([24+cos(a)*r,5.6+sin(a)*r,z],[24+cos(b)*r,5.6+sin(b)*r,z],.45,R,.45)}porta(p,24,8,3.4,2.9);
 // blocos altos do fundo e a torre de internação
 pr(p,-38,12,24,49,4,{c:'#efe6cd',m:3.6,lw:1.5,lh:1.4,v:'#4f86b0',t:'#f2f0ea'});pr(p,-88,-62,-2,26,6,{c:'#e6dcc6',m:3.4,lw:1.6,lh:1.5,v:'#55809c',t:'#eceae4',fx:'#cfd6bd'})},
 (p,L)=>{chao(L,-42,36,-5,.6,'#c6c1b5');chao(L,-42,14,-30,-14,'#6f7274');vagas(p,-40,12,-29.6);vagas(p,-40,12,-19);for(let i=0;i<8;i++)palm(p,8-i*6.5,-2.6,8);moita(p,-40,-4,-3.8,'#58963f',.5);for(const[x,z]of[[15,-12.4],[33,-8],[34,-3]])moita(p,x-1.6,x+1.6,z,'#7aa03a',.7)},0,/^CRER$|crer\b/i);

// HECAD: cortina de vidro com a marquise verde-água comprida e os blocos brancos em pente
troca('hospital-da-crianca-hecad',3309,6115,.259,.966,[[-37,-4,38,118],[18,-34,40,0],[36,1,86,20]],O([-36,20,0,16],[18,38,-26,115],[38,84,3,17],[-20,18,24,38],[-20,18,48,62],[-20,18,72,86],[-20,18,96,112]),(p,L)=>{const C='#e7e3da',V='#1d8a78',G='#3b5a5e',GG='#9fb5b3';
 pr(p,-36,18,1,16,4,{c:C,h:3.8,m:3.6,lw:1,lh:1.5,t:'#f1efe9',sem:'f'});pano(p,-20,18,5.6,15.4,.9,G,GG,2.1,1.9);jz(p,-35,-21,4,6.2,1,1.6,1,VD);jz(p,-35,-21,4,10.4,1,1.6,1,VD);pano(p,-34,18,0,4.4,.9,'#22343a',GG,2.3,2.2);bx(p,-36.5,18,4.3,4.7,-6.5,1,'#efeee9');
 faixa(p,L,-36.5,18,4.4,2,-6.4,'Hospital Estadual da Criança e do Adolescente',{c:V,b:.26});for(const x of[-34,-18,-2,14])p.cx(x,0,-5.6,.8,4.3,.8,'#efeee9');
 // espinha que avança para a avenida
 bx(p,18.5,37.5,0,8.2,-26,115,C);laje(p,18.5,37.5,8.2,-26,115,'#d8d3c6',C);pano(p,19,37,0,5,-26.1,G,GG,2.2,1.7);bx(p,18,38,5,5.4,-33,-26,'#efeee9');faixa(p,L,18,38,5.1,2.1,-32.9,'HECAD',{c:V,b:.34,lh:1.2});for(const x of[19,37])p.cx(x,0,-32,.8,5,.8,'#efeee9');porta(p,28,6,3,-26.3);jx(p,-24,0,8,1.6,2.2,3.4,18.5,G);
 lt(L,'Seja Bem-vindo',33,2.1,-26.4,5.6,.7,BR);
 pr(p,38,84,3,17,4,{c:C,h:3.6,m:3.8,lw:1.1,lh:1.5,t:'#f3f1eb'});bx(p,56,72,8.6,11.6,2.7,3,V);lt(L,'HECAD',64,9.2,2.64,13,1.9,BR);
 for(const z of[24,48,72,96]){pr(p,-22,18,z,z+15,3,{c:C,h:3.6,m:4,lw:1.6,t:'#f4f2ec'})}},
 (p,L)=>{chao(L,-36,17,-10,-6.6,'#6f7274');chao(L,-34,15,-32,-12,'#6f7274');vagas(p,-32,13,-31.6);vagas(p,-32,13,-18);moita(p,-35,-22,-3,'#4f8a3c',.5);for(const x of[-31,-26])palm(p,x,-3.4,6);for(const x of[44,54,64,74])arv(p,x,-2,5)});

// CORA: caixa de vidro azul com o nome, marquise branca enorme em pilares e a imagem do santo na frente
troca('hospital-cora',5708,-5124,1,0,[[-24,-20,46,110]],O([-22,17,1,72],[22,44,8,106],[2,20,74,106]),(p,L)=>{const P='#c9cdd0',A='#1f86c4',A2='#9fd0ea',T='#2b3f86';
 pr(p,-22,17,1.6,72,3,{c:P,h:3.9,m:4,lw:3.2,lh:1.6,v:'#2a6a94',t:T,sem:'f'});bx(p,-12,13,0,18.4,.6,20,P);laje(p,-12,13,18.4,.6,20,T,P);pano(p,-9.6,10.6,5,16.6,.5,A,A2,2,1.95);for(const s of[0,1])for(let i=0;i<9;i++)p.cx(s?11.8:-10.8,.3+i*2,.52,2.2,1.85,.1,i%2?'#d9dcde':'#b9bec2');for(let i=0;i<12;i++)p.cx(-11+i*2.1,16.8,.52,1.95,1.5,.1,i%2?'#d9dcde':'#c3c8cb');
 lt(L,'CORA',5,12.9,.3,7.6,2.1,BR);lt(L,'Complexo Oncológico de Referência',5.4,11.9,.3,8.6,.5,BR);for(let i=0;i<14;i++){const a=i*PI/7;p.ca([10+cos(a)*.0-.35+cos(a)*.85,13.8+sin(a)*.85,.28],[9.65+cos(a)*1.5,13.8+sin(a)*1.5,.28],.1,i%2?'#8fd04a':BR,.06)}lt(L,'SUS',-1.3,13.2,.3,2.6,1,BR);lt(L,'GOIÁS',-6.3,13,.3,4.6,1.3,BR);
 // frente baixa de painéis e vidro
 for(const[a,b]of[[-22,-12],[13,17]])pano(p,a,b,.6,7.6,1.5,A,A2);bx(p,17,20,0,7,2,20,P);
 // marquise
 bx(p,-15,16,5.2,7.4,-16,1,'#eef0f0');for(let i=0;i<=15;i++)p.cx(-15+i*31/15,5.25,-16.05,.06,2.1,.06,'#b9bec2');bx(p,-14.6,15.6,5.1,5.25,-15.6,1,'#d9c9b4');for(const x of[-10,11])for(const z of[-12.6,-3])p.cx(x,0,z,1.7,5.2,1.7,'#d5d8d9');porta(p,0,8,3.6,.4);
 pr(p,22,44,8,106,2,{c:P,h:4.4,m:4.4,lw:3.8,lh:2.2,v:'#2a6a94',t:T});pr(p,2,20,74,106,1,{c:P,h:5,m:4,lw:3,lh:2,v:'#2a6a94',t:T});bx(p,-14,-7,11.7,14.2,28,48,'#dfe2e3')},
 (p,L)=>{const S='#efe6cf',z=-18.4,x=3.4;p.cx(x,-.3,z,1.7,1.1,1.7,'#d8d4ca');p.cl(x,.8,z,.62,2.1,S,{n:10});p.cl(x,2.6,z,.5,.9,S,{n:10});p.bo(x,3.85,z,.32,S,{n:9,m:7});p.ca([x+.45,3.2,z],[x+.1,2.5,z-.5],.14,S,.11);p.ca([x-.45,3.2,z],[x-.6,2.1,z-.2],.14,S,.11);moita(p,-3,1,z+.6,'#7aa03a',.5);moita(p,6,11,z+.6,'#7aa03a',.5);chao(L,-14,15,-15.8,.4,'#b9b6ae');chao(L,-22,24,-26,-20.5,'#6f7274');chao(L,-24,-16,-20.5,0,'#6f9f45');chao(L,17,40,-20.5,0,'#6f9f45');for(const X of[-20,21,27])palm(p,X,-5,5)});

// HDT: térreo branco entre aletas verde-água, beiral verde-água com o nome e palmeiras de tronco caiado
sau('hdt','Hospital de Doenças Tropicais (HDT)',2133,5444,-.21,-.977,[[-26,-8,56,63]],O([-24,36,0,14],[-25,55,21,37],[-21,47,45,61]),(p,L)=>{const V='#0f7f78',B='#f4f5f2',T='#8a8780';
 const bl=(x0,x1,z0,z1)=>{bx(p,x0,x1,0,3.5,z0,z1,B);bx(p,x0-.5,x1+.5,3.3,5,z0-.9,z1+.5,V);bx(p,x0,x1,5,5.15,z0-.4,z1,T);const n=Math.round((x1-x0)/2);for(let i=0;i<=n;i++)p.cx(x0+(x1-x0)*i/n,0,z0-.3,.32,3.4,.7,V);for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n;for(let k=0;k<4;k++)p.cx(x,1.5+k*.45,z0-.08,1.45,.36,.12,k%2?'#c9d3d4':'#b3c0c2')}jz(p,x0,x1,n>>1,1.4,2,1.4,z1+.14,VD);jx(p,z0,z1,4,1.4,1.8,1.4,x1,VD);jx(p,z0,z1,4,1.4,1.8,1.4,x0,VD)};
 bl(-24,36,0,14);bl(-25,55,21.5,37);bl(-21,47,45,61);for(const[a,b]of[[14,21.5],[37,45]])bx(p,8,12,0,3.2,a,b,B);
 lt(L,'HDT',19,3.5,-.98,5,1.3,BR);cruz(p,14.6,4.15,-.98,1.1,'#2b7fd0');lt(L,'GOIÁS',9,3.55,-.98,6.4,1.2,BR);
 // recepção
 for(const x of[-5.6,.6])for(const z of[-5,-1.2])p.cx(x,0,z,.6,3.2,.6,BR);bx(p,-6.2,1.2,3.1,3.5,-5.6,0,BR);bx(p,-6,1,3.3,4.5,-5.7,-5.4,V);lt(L,'RECEPÇÃO',-2.5,3.55,-5.78,6,.75,BR);porta(p,-2.5,4,2.7,-.35)},
 (p,L)=>{chao(L,-6,1,-7.6,-.3,'#d2c7b4');const pal=(x,z)=>{palm(p,x,z,10,1);p.cl(x,-.3,z,.5,1.9,BR,{n:10})};for(const x of[-20,-13,4.4,25.5,33])pal(x,-4.4);moita(p,3,34,-2.2,'#6f9f3c',.5);moita(p,-23,-8,-2.2,'#6f9f3c',.5)},0,/Doen[çc]as Tropicais|\bHDT\b/i);

// HUGOL: frente térrea de pedra com a marquise inclinada e a faixa do nome, totens azuis, e as torres de internação atrás
troca('hospital-de-urgencias-noroes',-8642,-3663,.832,-.555,[[-56,-14,52,62],[-108,62,52,146]],O([-54,50,2,16],[-52,-38,16,48],[-30,-16,16,48],[-8,6,16,48],[14,28,16,48],[36,49,16,48],[-54,50,48,60],[-58,-15,66,94],[-4,48,64,92],[-4,40,100,144],[-105,-72,68,118]),(p,L)=>{const P='#cdbb98',V='#2f5f52',VE='#1f3b33',C='#ddd8cb',N='#1f3270';
 bx(p,-54,34,0,5,2,16,P);laje(p,-54,34,5,2,16,'#cfc8b8',P);for(let i=0;i<70;i++)p.cx(-53+i*1.24,.35+(i*13%9)*.42,1.96,.8,.22,.1,i%3?'#bda982':'#dccba9');
 for(const x of[-44,-34,-10,0,8])bx(p,x-2.6,x+2.6,1.4,3.2,1.85,2.1,'#26333a');for(const[x,l]of[[18,'B'],[-22,'C']]){porta(p,x,7,3.2,1.95);lt(L,l,x-5,1.9,1.84,1,1.5,'#6d5a3a')}
 // marquise inclinada e faixa
 fc(L,[-54,4.2,-4],[32,4.2,-4],[32,3.4,2],[-54,3.4,2],[0,-1,-.1],'#e4e6e5');fc(L,[-54,5,-4],[32,5,-4],[32,5.1,2],[-54,5.1,2],[0,1,0],'#d5d8d7');bx(p,-54,32,4.2,5,-4.2,-3.9,'#eceeed');faixa(p,L,-50,29,5.1,4,1.9,'HUGOL',{c:'#55796c',b:.3,lh:2,sub:'Hospital Estadual de Urgências Governador Otávio Lage de Siqueira'});bx(p,-54.4,-50,0,10.2,1,17,VE);
 bx(p,29,35,0,8.4,1,16,'#e7a13c');lt(L,'HUGOL',32,6,.94,4.6,1,N);bx(p,35,50,0,5.6,2,16,VE);bx(p,37,49,4.4,5.6,-8,2,'#d3222a');lt(L,'EMERGÊNCIA',43,4.6,-8.1,10,.8,BR);for(const x of[37.6,48.4])p.cx(x,0,-7.4,.5,4.4,.5,BR);porta(p,43,7,3.2,1.9);
 for(const[a,b]of[[-52,-38],[-30,-16],[-8,6],[14,28],[36,49]])pr(p,a,b,16,48,1,{c:C,h:4.6,m:4,t:'#dcd2be',sem:'ft'});bx(p,-54,50,0,5,48,60,C);laje(p,-54,50,5,48,60,'#d8cdb8',C);
 for(const[a,b,c,d,n]of[[-58,-15,66,94,6],[-4,48,64,76,6],[-4,48,80,92,6],[-4,40,100,144,5],[-105,-72,68,118,4]]){pr(p,a,b,c,d,n,{c:C,h:3.7,m:3.8,lw:1.7,lh:1.4,t:'#d8cdb8'});bx(p,a-.1,a+5,0,n*3.7+1.6,c-.1,c+5,V)}bx(p,40,45,23,26.5,68,73,'#2b7fd0');
 const tot=(x,z,c,l,h)=>{bx(p,x-1.1,x+1.1,0,h,z-.25,z+.25,c);lt(L,l,x,h-3.2,z-.3,1.5,1.9,BR);lt(L,'HUGOL',x,.9,z-.3,1.5,.35,BR)};tot(-8,-11,N,'C',7.4);tot(12,-11,N,'B',5.8);tot(33,-11,'#c92a30','A',5.8)},
 (p,L)=>{chao(L,-54,50,-8.6,1.6,'#b3a58c');mastros(p,24,-10,9);for(const x of[-48,-38,-28])palm(p,x,-11,6);moita(p,-50,-14,-9.6,'#58963f',.45);moita(p,0,8,-9.6,'#58963f',.45);chao(L,-52,46,-26,-15,'#6f7274');vagas(p,-50,44,-25.6)});

// Hospital Estadual da Mulher (HEMU): branco, marquise em triângulo com a faixa verde-água e a coluna redonda
sau('hemu','Hospital Estadual da Mulher (HEMU)',-2415,-475,.76,.65,[[-33,-9,32,73]],O([-31,-15,1,71],[11,30,4,72],[-14,10,14,64]),(p,L)=>{const B='#f3f2ec',V='#0f8378';
 pr(p,-31,-15,1,71,2,{c:B,m:3.6,lw:1.8,lh:1.3,t:'#c9b9a3'});pr(p,11,30,4,72,2,{c:B,m:3.6,lw:1.8,lh:1.3,t:'#c9b9a3'});pr(p,-14,10,14,64,2,{c:B,h:3.6,m:3.8,lw:2,lh:1.3,t:'#a5aaa5'});for(const[a,b,z]of[[-31,-15,1],[11,30,4]])bx(p,a-.2,b+.2,7,7.9,z-.25,z+.1,V);
 // marquise em triângulo
 const T=[[10.5,13.8],[-14.8,13.8],[-14.8,-5]];planta(L,T,3.9,4.1,'#8fa7a2');planta(L,T,4.1,6.3,B,'#b9b7af');const a=[-14.8,-5],b=[10.5,13.8],l=hypot(25.3,18.8);fixa(p,a,b,.5,.2,4.1,l,2.2,.3,V);fixa(p,a,b,.15,.32,4.1,l*.28,2.2,.3,BR);const A=atan2(.597,-.803);
 const em=(s,t,y,w,h,c)=>lt(L,s,a[0]+25.3*t+.3,y,a[1]+18.8*t-.42,w,h,c,A);em('Hospital Estadual da Mulher',.64,4.75,19,.95,BR);em('SUS',.22,4.8,2.2,.9,'#1f4fa0');em('GOIÁS',.1,4.8,3,.8,'#2f9b4a');p.cl(-13.4,0,-2.4,.55,3.9,BR,{n:16});
 pano(p,-13.5,9.5,.9,3.4,13.9,'#1c262c','#8b989d');porta(p,-4,4,2.8,13.7);bx(p,-15.2,-14.9,0,7,1,13,V)},
 (p,L)=>{chao(L,-14,10,-6,13.6,'#bdb7aa');arv(p,26,-3,8);arv(p,18,-4,8);arv(p,-22,-4,7);moita(p,-30,-17,-1.4,'#4f8a3c',.5);moita(p,2,10,11.8,'#4f8a3c',.5)},0,/Materno Infantil|Hospital Estadual da Mulher/i);

// Araújo Jorge: dois blocos claros de cinco e quatro andares na Rua 239 (frente aproximada)
troca('hospital-araujo-jorge',973,-467,-.957,.29,[[-106,-3,21,37]],O([-20,20,0,36],[-105,-27,5,21]),(p,L)=>{const B='#eceae3',A='#2a6fa8';pr(p,-20,20,0,29,5,{c:B,m:3.2,lw:2.5,lh:1.5,t:'#8f8c84',fx:'#d5d2c8'});pr(p,-20,20,29,36,5,{c:BR,h:3.3,m:3.4,lw:1.2,lh:1.3,t:BR,sem:'f'});pr(p,-105,-27,5,21,4,{c:B,m:3.4,lw:2.4,lh:1.4,t:'#d5d1c6',fx:'#d5d2c8'});
 bx(p,-4.5,4.5,0,18.4,-.3,1,A);bx(p,-7,7,3.3,3.9,-2.8,0,BR);porta(p,0,6,3,-.7);cruz(p,0,15.4,-.75,3,BR);lt(L,'HOSPITAL',0,11.4,-.7,7.6,1,BR);lt(L,'ARAÚJO JORGE',0,9.8,-.7,8,1,BR)},
 (p,L)=>{chao(L,-26,20,-2.8,.1,'#c8c3b7');for(const x of[-16,-11,11,16])arv(p,x,-1.6,5)});
LUGARES.find(l=>l.id=='hospital-araujo-jorge').ap=1;

// Santa Casa de Misericórdia: bloco de cinco andares e as alas baixas de telhado em fileira (frente aproximada)
sau('santa-casa','Santa Casa de Misericórdia',-3528,952,-.96,.28,[[-70,-7,26,41]],O([-17,25,0,31],[-69,-24,-4,38]),(p,L)=>{const B='#eeebe2',A='#1f5f9a';pr(p,-17,25,0,31,5,{c:B,m:3.2,lw:2.2,lh:1.5,t:'#cfc3ae',fx:'#d9d4c6'});bx(p,-66,-24,0,8.4,-4,38,B);for(let i=0;i<5;i++)telha(L,p,-66+i*8.4,-4,-66+(i+1)*8.4,38,8.6,'#b3a898',1.3,'#9d9386');for(const y of[1.1,4.9])jz(p,-65,-25,12,y,2.1,1.6,-4,VD,BR);jx(p,-3,37,11,4.9,2,1.5,-66,VD);
 bx(p,0,8,0,18.4,-.7,1,A);cruz(p,4,15.2,-.85,3.4,BR);bx(p,-4,12,3.4,4,-3,0,BR);porta(p,4,6,3,-.8);lt(L,'SANTA CASA',4,10.8,-.82,7.2,1,BR);lt(L,'DE MISERICÓRDIA',4,9.4,-.82,7.2,.7,BR);lt(L,'SANTA CASA DE MISERICÓRDIA DE GOIÂNIA',-45,7,-4.1,34,.9,A)},
 (p,L)=>{chao(L,-17,25,-3,.1,'#c8c3b7');for(const x of[-13,-8,17,22])arv(p,x,-1.8,5)},1,/Santa Casa/i);

// Maternidade Dona Íris: quatro blocos brancos em fileira, com roxo (frente aproximada)
sau('dona-iris','Hospital da Mulher e Maternidade Dona Íris',1592,4030,-.91,-.41,[[-35,-4,40,46]],O([-33,-13,0,42],[-12,2,2,42],[3,18,2,43],[20,38,3,45]),(p,L)=>{const B='#f2f0ec',R='#7a4a9a',T='#8b8a83';
 for(const[a,b,z0,z1,t]of[[-33,-13,0,42,T],[-12,2,2,42,'#f4f4f2'],[3,18,2,43,T],[20,38,3,45,T]]){pr(p,a,b,z0,z1,4,{c:B,m:3.4,lw:2.2,lh:1.5,t,fx:'#dcd8d0'});bx(p,a,a+1.2,0,14.4,z0-.3,z0+1,R)}
 bx(p,-13,3,3.4,5.2,-3,2,R);lt(L,'MATERNIDADE DONA ÍRIS',-5,3.95,-3.08,14,.85,BR);for(const x of[-12,2])p.cx(x,0,-2.6,.5,3.4,.5,BR);porta(p,-5,6,3,1.8);bx(p,-31,-15,9.3,12.2,-.3,.1,R);lt(L,'HOSPITAL DA MULHER',-23.6,10.2,-.36,12.4,1.05,BR);disco(L,-16.3,10.75,-.36,.95,BR);disco(L,-16.3,10.75,-.4,.5,R)},
 (p,L)=>{chao(L,-33,38,-3.6,.4,'#c8c3b7');for(const x of[-28,-19,10,24,33])arv(p,x,-2,5)},1,/Dona [ÍI]ris/i);
}
