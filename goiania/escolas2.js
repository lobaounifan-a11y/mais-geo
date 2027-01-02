// Mais 25 escolas de Goiânia no endereço e no contorno reais (vista aérea), com a cara copiada das fotos e vídeos públicos que existem.
// ap:1 = não achei foto boa da frente: volume, telhado e cores são reais, os detalhes da frente são aproximados.
// Mesmo jeito das faculdades: x,z = meio da fachada; d = para onde a frente olha; frente em z=0, prédio em z>0. Quem olha da rua vê o +x à esquerda.
{const{fc,piso,quadra,telha}=KIT,{bx,lt,jz,jx,laje,grd,muro,palm,arv,moita,mastros,chao,disco}=KES,{O,nova,troca,pr,arco,solar,vagas}=KFA,PI=Math.PI,{cos,sin}=Math;
const VD='#2c3f4d',W='#f1efe8',GR='#6fa04a',CZ='#a7a9a6',TL='#c2683f',T2='#b25c37',CA='#cfc9bb',BR='#ffffff';
// portal de entrada com porta, marquise e o nome em cima
const portal=(p,L,x,w,h,cor,nome,o={})=>{const z=o.z||0;bx(p,x-w/2,x+w/2,0,h,z-.9,z+.3,cor);bx(p,x-w*.28,x+w*.28,0,2.7,z-1,z-.8,o.porta||'#26343d');p.cx(x,0,z-1.04,.08,2.7,.06,'#dfe5e6');bx(p,x-w*.36,x+w*.36,2.8,3.05,z-2.8,z-.8,o.marq||'#f4f4f1');if(nome)lt(L,nome,x,o.y||3.7,z-.96,w*.88,o.lh||1.1,o.cl||BR);if(o.sub)lt(L,o.sub,x,(o.y||3.7)-.62,z-.96,w*.7,.42,o.cs||o.cl||BR)};
const placa=(p,L,x,y,w,h,z,bg,s,c,hl)=>{bx(p,x-w/2,x+w/2,y,y+h,z-.22,z,bg);lt(L,s,x,y+(h-(hl||h*.6))/2,z-.27,w*.9,hl||h*.6,c)};
const cerca=(p,x0,x1,z,vao,h,cor,base)=>{grd(p,x0,z,vao[0],z,h,cor,base);grd(p,vao[1],z,x1,z,h,cor,base)};
// ginásio: paredes, faixa de luz e telhado em arco
const gin=(p,L,x0,x1,z0,z1,h,c,t,t2,f=2)=>{bx(p,x0,x1,0,h,z0,z1,c);for(const z of[z0-.06,z1+.06])bx(p,x0+1,x1-1,h-1.6,h-.5,z-.05,z+.05,'#9db4bd');arco(L,x0-.4,x1+.4,z0-.5,z1+.5,h,f,t,t2,10,c)};

// 1. Tese Concursos (Av. Tocantins, 196): prédio de esquina de três andares, letreiro escuro com o T no círculo vermelho
nova('tese','Tese Concursos',-263,-315.8,-.72,.69,[[-10,-2,10,12]],O([-9,9,0,10]),(p,L)=>{const R='#c1121f',K='#1d1f22';
 pr(p,-9,9,0,10,3,{c:'#eceae4',m:2.6,lw:2.2,lh:1.7,v:'#35505f',sem:'f',t:CZ});bx(p,-9.1,9.1,3.1,5.6,-.5,.1,K);
 for(let i=0;i<8;i++)p.cx(-7.9+i*2.25,6.4,-.08,1.9,3.1,.16,'#3f6376');for(let i=0;i<9;i++)p.cx(-9+i*2.25,5.6,-.2,.16,4.6,.3,'#d6d4cd');
 disco(L,6.2,4.35,-.54,1.05,BR,26);disco(L,6.2,4.35,-.57,.96,R,26);p.cx(6.2,4.6,-.62,1.1,.24,.05,BR);p.cx(6.2,3.75,-.62,.26,.95,.05,BR);
 lt(L,'TESE',1.9,3.95,-.56,6,1.35,BR);lt(L,'CONCURSOS',-5,4.05,-.56,6.4,.85,R);bx(p,-9.1,9.1,5.6,5.8,-.6,.1,R);
 for(const x of[-6,-1.6,2.8,7])bx(p,x-1.9,x+1.9,0,2.8,-.12,.1,'#2b3f4b');bx(p,.9,4.7,0,2.9,-.2,.05,'#8fa9b3');bx(p,-9.06,-8.9,3.1,5.6,0,10,K);lt(L,'TESE CONCURSOS',-9.12,3.9,5,8.6,.9,BR,-PI/2)},
 (p,L)=>{chao(L,-9,9,-3,-.2,CA);moita(p,-8.6,-7,-1.4);moita(p,7.4,8.8,-1.4)},1);

// 2. Colégio Planeta, prédio da Rua 8 nº 73: bloco branco de dois andares com a marca vermelha
nova('planeta-rua-8','Colégio Planeta, Rua 8',-178.9,-315.9,-.952,.305,[[-7,-2,7,24]],O([-6.1,6.1,0,23]),(p,L)=>{const R='#b5202c';
 pr(p,-6.1,6.1,0,23,2,{c:'#f3f2ef',m:3,h:3.5,t:'#6f7375',sem:'f'});bx(p,-6.2,6.2,3.1,7.9,-.5,.1,R);bx(p,-6.2,6.2,3,3.15,-.6,.1,BR);
 disco(L,3.9,5.5,-.54,1.35,BR,28);disco(L,3.7,5.45,-.56,.72,R,22);disco(L,3.45,5.35,-.58,.4,BR,18);lt(L,'planeta',-1.7,4.75,-.55,6.6,1.6,BR);lt(L,'COLÉGIO',-3.4,6.5,-.55,2.8,.5,BR);
 bx(p,-5.2,.2,0,2.6,-.12,.1,'#b9c0c2');for(let i=0;i<5;i++)p.cx(-2.5,.4+i*.5,-.16,5.3,.06,.05,'#8d9598');bx(p,1.4,5.2,0,2.7,-.15,.1,'#27343d')},
 (p,L)=>{chao(L,-6,6,-2.8,-.2,CA)},1);

// 3. Lyceu de Goiânia: casarão rosa de 1937 com telhado laranja, muro rosa com as letras, ala do pátio, marquise em onda e ginásio
troca('lyceu-de-goiania',270.4,-509.8,.226,-.974,[[-33,-26,33,12],[-40,13,42,86]],O([-32,32,0,11],[-39,-26,14,73],[10,41,20,64],[-38,37,76.5,85.5],[-14,-3.4,-25,-24],[3.4,14,-25,-24]),(p,L)=>{const R='#eab4ad',B='#fbf4ee',G='#dd9a92';
 const ala=(x0,x1,z0,z1)=>{pr(p,x0,x1,z0,z1,2,{c:R,m:3.1,h:4,lw:1.5,lh:2.1,v:'#54606a',q:B,st:1});bx(p,x0-.12,x1+.12,0,.9,z0-.12,z1+.12,G);bx(p,x0-.1,x1+.1,3.85,4.1,z0-.1,z1+.1,B);bx(p,x0-.4,x1+.4,7.9,8.25,z0-.4,z1+.4,B);telha(L,p,x0-.9,z0-.9,x1+.9,z1+.9,8.3,TL,2.6,T2)};
 ala(-32,32,0,11);ala(-39,-26,14,73);
 bx(p,-5,5,0,9.4,-1.3,.2,R);bx(p,-5.3,5.3,9.2,9.7,-1.5,.4,B);for(const x of[-4.6,-1.7,1.7,4.6])p.cx(x,0,-1.45,.5,9.3,.35,B);bx(p,-1.3,1.3,0,3.4,-1.45,-1.2,'#5a3b2c');for(const x of[-3.15,0,3.15])p.cx(x,4.9,-1.38,1.5,2.3,.2,'#54606a');lt(L,'LYCEU',0,7.9,-1.64,5.4,.95,'#8a4a44');
 for(let i=0;i<4;i++)p.cx(0,-.3,-1.8-i*.5,4,.9-i*.22,.5,'#d9d2c4');
 gin(p,L,10,41,20,64,8,'#e9e6de','#f5f5f3','#e3e4e2',2.4);pr(p,-38,37,76.5,85.5,2,{c:'#eadfd2',m:3.4,t:'#efe9dc'});
 for(let i=0;i<14;i++){const a=i/14*2*PI,b=(i+1)/14*2*PI,r=a=>11+2.6*sin(a*4+.6),P=(a,y)=>[-9+cos(a)*r(a),y,53+sin(a)*r(a)*1.15];fc(L,[-9,4.3,53],P(a,4),P(b,4),P(b,4),[0,1,0],i%2?'#a5a8a8':'#9a9d9d');fc(L,P(a,3.55),P(b,3.55),P(b,4),P(a,4),[cos(a),0,sin(a)],'#e2e2de')}
 for(const[x,z]of[[-9,53],[-16,48],[-2,48],[-15,60],[-3,60]])p.cx(x,0,z,.35,4,.35,'#d6d6d2')},
 (p,L)=>{const R='#e7aaa3',B='#fbf4ee';chao(L,-3,3,-24,-3.8,'#d8b999');chao(L,-32,-4,-22,-2,GR);chao(L,4,32,-22,-2,GR);chao(L,-24,9,14,76,'#d6a884');
 for(const s of[-1,1]){muro(p,s*3.4,-24.5,s*14,-24.5,3.1,R,B);p.cx(s*3.4,-.4,-24.5,.9,4.6,.9,R);p.cx(s*3.4,4.1,-24.5,1.1,.3,1.1,B);grd(p,s*14,-24.5,s*32,-24.5,2.3,'#8a4a44',.7)}
 p.cx(0,4.1,-24.5,8,.75,.6,B);lt(L,'LYCEU DE GOIÂNIA',0,4.95,-24.7,8,.9,'#8a4a44');lt(L,'LYCEU DE GOIÂNIA',-9,1.4,-24.72,9.4,.8,'#ffffff');
 for(const[x,z]of[[-24,-14],[-15,-17],[-9,-9],[12,-16],[22,-12],[28,-18]])arv(p,x,z,8.5);palm(p,-6,-6,8);palm(p,6,-6,8)},33);

// 4. CPMG Vasco dos Reis (Polivalente, Setor Bueno): entrada verde com o nome, ginásio claro, piscina e quadra
nova('cpmg-vasco-dos-reis','CPMG Polivalente Vasco dos Reis',-1822.3,1119.4,.785,-.62,[[-24,-2,24,49]],O([-16,8,0,9],[-23,23,14,47]),(p,L)=>{const V='#2f9a55',E='#1d6b3a',C='#efe9cf';
 pr(p,-16,8,0,9,2,{c:C,m:2.8,t:CZ,sem:'f'});bx(p,-16.1,8.1,0,7.6,-.3,.1,V);bx(p,-10.5,2.5,0,2.9,-.4,.05,'#17391f');bx(p,-7.5,-.5,0,2.7,-.5,-.35,'#cfd6cf');
 bx(p,-15,7,3.3,6.7,-.5,-.25,C);lt(L,'COLÉGIO DA POLÍCIA MILITAR DE GOIÁS',-4,5.55,-.56,20.5,.85,E);lt(L,'Polivalente Modelo Vasco dos Reis',-4,4.55,-.56,16,.7,E);lt(L,'Escola de Civismo e Cidadania',-4,3.6,-.56,12,.5,'#b3261e');bx(p,-16.3,8.3,7.5,7.9,-.5,9.2,E);
 gin(p,L,-23,23,14,47,8,C,'#efe9da','#ddd5c2',2.6);bx(p,-23.1,23.1,0,2.2,13.9,47.1,V)},
 (p,L)=>{chao(L,-24,24,-3,-.5,CA);chao(L,8,24,-.4,13,'#b9c3b2');cerca(p,-24,24,-3.2,[-9,1],2.6,'#1d6b3a',.6);mastros(p,14,3,9);arv(p,20,4,7);arv(p,-20,3,7);arv(p,20,9,6)},0,/Pol[ií]cia M|Vasco dos Reis/i);

// 5. CPMG Hugo de Carvalho Ramos (Jardim Goiás): quadra inteira de blocos de dois andares com telhado cinza e pátios
nova('cpmg-hugo','CPMG Hugo de Carvalho Ramos',1432,2160,-.949,.316,[[-40,-2,40,51]],O([-39,39,0,12],[-39,-27,12,49],[27,39,12,49],[-27,27,38,49]),(p,L)=>{const V='#1f6d43',C='#eee6cc';
 for(const[a,b,c,d]of[[-39,39,0,12],[-39,-27,12,49],[27,39,12,49],[-27,27,38,49]]){pr(p,a,b,c,d,2,{c:C,m:3.2,v:'#3c5560',st:1,fx:V});bx(p,a-.1,b+.1,0,1,c-.1,d+.1,V);telha(L,p,a-.5,c-.5,b+.5,d+.5,6.9,'#9a9c9a',1,'#8b8d8b')}
 portal(p,L,0,15,7.8,V,'CPMG HUGO DE CARVALHO RAMOS',{y:5,lh:1,sub:'Colégio da Polícia Militar de Goiás'});bx(p,-26,26,2.9,3.2,12,16,'#b8bcb9')},
 (p,L)=>{chao(L,-39,39,-3.4,-.2,CA);chao(L,-27,27,12,38,'#a8795c');quadra(L,-18,15,18,35,'#2f7a57');cerca(p,-39,39,-3.6,[-6,6],2.6,'#1f6d43',.7);mastros(p,12,-2,10);for(const x of[-32,-22,22,32])arv(p,x,-2,5.5)},1,/CPMG Hugo|A[CÇ]A[IÍ] MIX/i);

// 6. Polivalente Tributário Henrique Silva (T-48): telhadão metálico cinza sobre pilares, com a placa azul, e pavilhões de telha escura
nova('polivalente-tributario','CEPI Polivalente Tributário',-2462.9,1573.8,-.605,-.796,[[-18,-4,18,46]],O([-6,-5,-3,9],[13,14,-3,9],[-17,17,11,24],[-17,17,30,44]),(p,L)=>{const A='#24509b',G='#8f9699';
 for(const x of[-5.5,4,13.5])for(const z of[-2.5,8])p.cx(x,0,z,.7,x==4?8.6:7,.7,'#b9bbb8');
 for(let i=0;i<8;i++){const a=-7.5+i*2.9,b=a+2.9,Y=x=>9.2-Math.abs(x-4)*.17;fc(L,[a,Y(a),-4],[b,Y(b),-4],[b,Y(b),10],[a,Y(a),10],[0,1,0],i%2?G:'#a5abad');fc(L,[a,Y(a)-.35,-4],[b,Y(b)-.35,-4],[b,Y(b)-.35,10],[a,Y(a)-.35,10],[0,-1,0],'#7d8487');fc(L,[a,Y(a)-.5,-4.02],[b,Y(b)-.5,-4.02],[b,Y(b),-4.02],[a,Y(a),-4.02],[0,0,-1],'#6e7578')}
 for(let i=0;i<7;i++){p.ca([-6+i*3,7.3,-3.6],[-4.5+i*3,8.3,-3.6],.06,'#6e7578');p.ca([-4.5+i*3,8.3,-3.6],[-3+i*3,7.3,-3.6],.06,'#6e7578')}
 bx(p,-2.5,10.5,5,7.1,-4.02,-3.8,A);lt(L,'CEPI POLIVALENTE TRIBUTÁRIO',4,6,-4.08,12,.75,BR);lt(L,'Henrique Silva',4,5.25,-4.08,5,.5,BR);
 for(const[c,d]of[[11,24],[30,44]]){pr(p,-17,17,c,d,2,{c:'#e6dfce',m:3.2,v:'#3a5568',st:1,fx:A});telha(L,p,-17.6,c-.6,17.6,d+.6,6.9,'#7d4a3c',1.7,'#6d4035')}},
 (p,L)=>{chao(L,-17,17,-3.6,10.8,CA);chao(L,-17,17,24,30,'#a9a294');cerca(p,-17,17,-4.6,[0,8],2.4,'#5d6a70',.5);arv(p,-13,3,7);moita(p,-16,-8,-3)});

// 7. Colégio Integrado, Jaó (Rua J-47): entrada azul e branca, grade azul, casarões de telha laranja em volta dos pátios, dois ginásios brancos
nova('integrado-jao','Colégio Integrado Jaó',3498.1,-3661.3,.943,.333,[[-31,-2,31,47],[11,36,61,61]],O([-30,-16,0,46],[-16,14,0,12],[14,30,0,34],[12,60,37,60],[-39,-12,48,64]),(p,L)=>{const A='#1f6fb5';
 for(const[a,b,c,d]of[[-30,-16,0,46],[-16,14,0,12],[14,30,0,34]]){pr(p,a,b,c,d,2,{c:'#f0ead9',m:3.1,q:BR,st:1});telha(L,p,a-.8,c-.8,b+.8,d+.8,6.9,TL,1.9,'#cd7348')}
 gin(p,L,12,60,37,60,8.5,'#eceae4','#f6f5f1','#e6e3dc',2);gin(p,L,-39,-12,48,64,7,'#eceae4','#f6f5f1','#e6e3dc',1.6);
 bx(p,-9,7,3.2,5.1,-3,.2,BR);bx(p,-9.1,7.1,3.5,4.9,-3.25,-2.95,A);lt(L,'Integrado',-2.4,3.7,-3.32,9,1.05,BR);disco(L,4.2,4.2,-3.3,.55,BR,18);disco(L,4.2,4.2,-3.33,.3,A,14);for(const x of[-8.5,6.5])p.cx(x,0,-2.6,.5,3.3,.5,A);bx(p,-5,3,0,2.8,-.15,.1,'#27343d')},
 (p,L)=>{chao(L,-9,7,-3.3,-.2,CA);cerca(p,-30,30,-3.1,[-9,7],2.5,'#2a86cf',.5);chao(L,-16,14,12,46,'#c5ab8c');for(const x of[-25,-17,15,23])palm(p,x,-1.6,7);arv(p,-3,28,8);arv(p,6,22,7)},0,/Integrado Ja/i);

// 8. Colégio Integrado, Setor Marista: bloco branco comprido de cinco andares com a faixa azul, galpão cinza ao lado
nova('integrado-marista','Colégio Integrado Marista',-29.7,2415.1,-.743,-.669,[[-18,-2,18,52]],O([-17.5,-4,0,50],[-4,17.5,3,50]),(p,L)=>{const A='#1f6fb5';
 pr(p,-17.5,-4,0,50,5,{c:'#f3f3f0',m:3,h:3.3,v:'#3a5f78',t:'#e4e4e0',sem:'f'});for(let f=1;f<5;f++)bx(p,-16,-5.5,f*3.3+.7,f*3.3+2.5,-.1,.05,'#3a5f78');bx(p,-17.6,-15.4,0,18,-.5,.1,A);bx(p,-17.6,-3.9,16.5,18,-.5,.1,A);lt(L,'INTEGRADO',-10,16.75,-.56,9,.95,BR);
 pr(p,-4,17.5,3,50,3,{c:'#eceae4',m:3.2,h:3.3,t:'#a8a69f',sem:'f'});bx(p,-4,17.6,3.2,9.9,2.6,3.1,'#dfe6ea');for(let i=0;i<7;i++)p.cx(-2.4+i*3.05,3.6,2.5,2.5,5.8,.16,i%2?'#4f83a8':'#3f6f92');bx(p,-3,14,2.9,3.3,-.8,3,A);bx(p,-4,17.6,9.9,12,2.55,3.1,BR);lt(L,'colégio integrado',6.8,10.2,2.49,15,1.5,A);bx(p,0,11,0,2.7,2.7,3.1,'#27343d')},
 (p,L)=>{chao(L,-17,17,-3.2,-.2,CA);chao(L,-3.8,17,-.2,3,'#d8d3c6');arv(p,14,-1.6,5);arv(p,-14,-2,5)},1,/Integrado/i);

// 9. Escola SESI Campinas: ginásio branco de canto curvo, muro com o painel colorido, piscina e quadras atrás
nova('sesi-campinas','Escola SESI Campinas',-4227,-1002.3,-.227,-.974,[[-23,-5,23,30]],O([-21,21,0,27],[-20,20,-3.6,-3]),(p,L)=>{const A='#1c4f9c';
 bx(p,-21,16,0,9,0,27,'#eef0f0');for(let i=0;i<6;i++){const a=i*PI/10;p.cx(16+sin(a)*3.6,0,13.5,1.9,9,27-i*3.4,'#eef0f0')}arco(L,-21.5,20.5,-.4,27.4,9,1.7,'#fbfbfa','#ececea',12,'#eef0f0');
 bx(p,-21.1,16,6.6,8.4,-.15,.05,A);lt(L,'SESI',10,6.85,-.2,7,1.35,BR);lt(L,'ESCOLA SESI CAMPINAS',-7,7,-.2,20,1,BR);for(let i=0;i<9;i++)p.cx(-18+i*4,4.2,-.05,3,1.6,.12,'#4a7f9c')},
 (p,L)=>{const Z=-3.4,c=['#2a8fd0','#2f9b5a','#f0892c','#1f5fa8','#f4c531','#d8433b','#56b6c9'];muro(p,-21,Z,-3,Z,3.2,i=>c[i%7]);muro(p,3,Z,21,Z,3.2,i=>c[(i+3)%7]);
 const g=[[-18,'#8a4b2c','#f4c531'],[-13,'#c98a5c','#d8433b'],[-8,'#5f3a25','#2a8fd0'],[7,'#8a4b2c','#2f9b5a'],[12,'#c98a5c','#f0892c'],[17,'#5f3a25','#f4c531']];for(const[x,k,r]of g){p.cx(x,0,Z-.16,1.9,1.5,.08,r);disco(L,x,2.1,Z-.2,.62,k,14);disco(L,x+.3,2.5,Z-.22,.4,'#22201f',10);p.cx(x-1.1,.9,Z-.2,.9,.65,.05,BR)}
 bx(p,-3,3,2.9,3.5,Z-.3,Z+.3,'#1c4f9c');lt(L,'SESI',0,3,Z-.36,3,.42,BR);chao(L,-21,21,-6,-3.6,CA);piso(L,-20,40,-9,64,.14,'#57c7d6',4);quadra(L,2,34,18,62,'#3d6fa5')},0,/Escola SESI/i);

// 10. Colégio Santa Clara (Campinas): casarão das irmãs, três andares claros em U, de frente para a praça da matriz
nova('santa-clara','Colégio Santa Clara',-3944.2,-1627.5,-.967,-.254,[[-25.5,-2,25.5,48]],O([-24.5,24.5,0,12],[-24.5,-13,12,46],[13,24.5,12,46]),(p,L)=>{const C='#f0e8d3',M='#8c6b4a';
 for(const[a,b,c,d]of[[-24.5,24.5,0,12],[-24.5,-13,12,46],[13,24.5,12,46]]){pr(p,a,b,c,d,3,{c:C,m:2.7,h:3.8,lw:1.25,lh:2.1,v:'#4b5a60',q:BR,st:1,fx:'#fbf6ea'});bx(p,a-.1,b+.1,0,1,c-.1,d+.1,'#cdbf9f');telha(L,p,a-.6,c-.6,b+.6,d+.6,11.6,'#a9aaa5',1.6,'#9b9c97')}
 bx(p,-4,4,0,13.4,-.8,.2,C);fc(L,[-4.4,13.4,-.8],[4.4,13.4,-.8],[0,16,-.8],[0,16,-.8],[0,0,-1],C);fc(L,[-4.4,13.4,.2],[4.4,13.4,.2],[0,16,.2],[0,16,.2],[0,0,1],C);p.cx(0,16,-.3,.16,1.7,.16,M);p.cx(0,16.9,-.3,.9,.16,.16,M);
 bx(p,-1.4,1.4,0,3.3,-.95,-.75,'#5a3b2c');for(const x of[-2.4,0,2.4])for(const y of[4.8,8.6])p.cx(x,y,-.86,1.2,2.1,.16,'#4b5a60');lt(L,'COLÉGIO SANTA CLARA',0,12.1,-.86,7.4,.8,M)},
 (p,L)=>{chao(L,-24,24,-2.8,-.2,CA);chao(L,-13,13,12,46,'#c98c6a');for(const x of[-20,-11,11,20])arv(p,x,-2,5);palm(p,-6,28,8);palm(p,6,28,8)},1,/Santa Clara|Alisuper|Oxford Lang/i);

// 11. Colégio Dinâmico (Setor Bueno): três andares com a marca azul e verde
nova('dinamico','Colégio Dinâmico',-1019.4,2974.3,-.998,.067,[[-15.5,-2,15.5,41]],O([-14.5,14.5,0,40]),(p,L)=>{const A='#1b55a5',V='#7ac143';
 pr(p,-14.5,14.5,0,40,3,{c:'#f2f3f1',m:3.2,h:3.5,v:'#3a5f78',t:'#a9aaa6',sem:'f'});bx(p,-14.6,14.6,3.4,10.6,-.3,.1,'#3a6f95');for(let i=0;i<=10;i++)p.cx(-14.5+i*2.9,3.4,-.36,.14,7.2,.14,'#e5eaec');for(const y of[5.8,8.2])bx(p,-14.5,14.5,y-.06,y+.06,-.42,-.3,'#e5eaec');
 bx(p,-14.8,14.8,10.5,12.6,-.7,.3,A);lt(L,'dinâmico',-2,10.75,-.76,15,1.5,BR);for(let i=0;i<16;i++){const a=i/20*2*PI+.9;p.cx(9+cos(a)*.75,11.45+sin(a)*.75,-.76,.34,.34,.08,V)}
 bx(p,-14.8,14.8,3.1,3.5,-2.4,.1,V);bx(p,-6,6,0,2.9,-.15,.1,'#27343d')},
 (p,L)=>{chao(L,-14,14,-3.2,-.2,CA);arv(p,-12,-2.2,5);arv(p,12,-2.2,5)},1,/Din[aâ]mico/i);

// 12. Colégio Lassale (Nova Suíça): dois andares com painéis azuis e amarelos, quadra azul no fundo
nova('lassale','Colégio Lassale',-632.7,3848.4,-.025,-1,[[-11,-2,18,36]],O([-10.5,10.5,0,15],[-10.5,2,15,34]),(p,L)=>{const A='#174a92',Y='#f2b92e';
 pr(p,-10.5,10.5,0,15,2,{c:'#f1efe8',m:3,t:'#9c9e9b'});pr(p,-10.5,2,15,34,2,{c:'#f1efe8',m:3,t:'#9c9e9b'});bx(p,-10.6,-4,0,8.6,-.4,.1,A);bx(p,-4,-3.5,0,8.6,-.5,.1,Y);bx(p,-10.6,10.6,7.3,8.8,-.45,.1,A);lt(L,'COLÉGIO LASSALE',2.6,7.55,-.5,13,1,BR);lt(L,'L',-7.3,3.2,-.46,3,3,Y);portal(p,L,3.5,5,3.1,Y,'',{marq:A})},
 (p,L)=>{chao(L,-10,10,-3,-.2,CA);quadra(L,4,16,17,35,'#2c6eb2');arv(p,-8,-2,5);arv(p,9,-2.2,5)},1,/Lassale/i);

// 13. Sesc Cidadania (Jardim América): ginásio branco, prédio de aulas com azul, amarelo e vermelho, jardim grande
nova('sesc-cidadania','Sesc Cidadania',-2598.9,2321.8,-.33,-.944,[[-30,-2,30,34],[-30,46,32,70]],O([-28,-10,0,30],[-9,20,0,30],[-28,28,50,68]),(p,L)=>{const A='#1d5fae',Y='#f6c21c',R='#d8392f';
 gin(p,L,-9,20,0,30,9,'#eef0ef','#fafaf8','#e8e9e7',2.2);bx(p,-9.1,20.1,0,1.2,-.1,30.1,A);bx(p,-9.1,20.1,1.2,1.7,-.12,30.1,Y);lt(L,'Sesc',5,4,-.12,12,3.1,A);
 pr(p,-28,-10,0,30,2,{c:'#f4f3ee',m:3,h:3.6,t:CZ});for(let i=0;i<7;i++)p.cx(-27.4+i*2.8,0,-1.4,.6,7.3,.6,[A,Y,R][i%3]);bx(p,-28.5,-9.8,7.2,8.3,-2,0,A);lt(L,'SESC CIDADANIA',-19,7.4,-2.06,15,.75,BR);bx(p,-28.3,-9.8,3.3,3.8,-1.7,0,Y);
 pr(p,-28,28,50,68,1,{c:'#f4f3ee',m:3.4,h:4.4,st:1});telha(L,p,-28.6,49.4,28.6,68.6,4.5,'#8b8d8c',1.8,'#7c7e7d')},
 (p,L)=>{chao(L,-28,20,-3.4,-.2,CA);chao(L,-28,28,32,49,GR);cerca(p,-29,25,-2.6,[-14,-6],2.3,'#e5b71c',.5);for(const[x,z]of[[-22,40],[-10,38],[4,42],[16,38],[25,42],[26,10]])arv(p,x,z,8);palm(p,-4,-2,6);palm(p,24,-1,6)},0,/Sesc Cidad/i);

// 14. Sesc Universitário: bloco branco de quatro andares de frente para a avenida, ginásio atrás
nova('sesc-universitario','Sesc Universitário',1779.4,-598.2,.284,.959,[[-25,-2,25,16],[-17,31,26,73]],O([-23.5,23.5,0,14],[-16,25,32,72]),(p,L)=>{const A='#1d5fae';
 pr(p,-23.5,23.5,0,14,4,{c:'#f6f6f3',m:3.1,lw:2.5,v:'#3a5f78',t:'#fbfbf9',fx:'#dfe3e4'});bx(p,-23.7,-17,0,15.2,-.3,14.2,A);lt(L,'Sesc',-20.3,10.3,-.36,5.6,2.4,BR);bx(p,-8,8,3,3.5,-3.4,0,A);lt(L,'SESC UNIVERSITÁRIO',0,13,-.16,20,1.1,A);bx(p,-5,5,0,2.8,-.15,.1,'#27343d');for(const x of[-7,7])p.cx(x,0,-3,.4,3,.4,'#f6f6f3');
 gin(p,L,-16,25,32,72,9,'#e5e2d9','#c9c3b4','#bcb6a7',2.2)},
 (p,L)=>{chao(L,-23,23,-4,-.2,CA);chao(L,-22,23,15,31,GR);for(const x of[-15,-4,8,18])arv(p,x,23,6.5);arv(p,-14,-3,5.5);arv(p,14,-3,5.5)},1);

// 15. Escola Interamérica (Jardim América): blocos altos com telhado escuro e a marca azul, vermelha, amarela e verde
nova('interamerica','Escola Interamérica',-2170,3204.5,-.482,-.876,[[-12.5,-2,12.5,48]],O([-11.4,11.4,0,46]),(p,L)=>{const A='#1d3f94',R='#d8392f',Y='#f6c21c',V='#2f9b5a';
 pr(p,-11.4,11.4,0,46,4,{c:'#f3f2ed',m:3.1,h:3.5,v:'#3a5568',st:1,sem:'f'});arco(L,-11.9,11.9,-.5,46.5,14,1.9,'#3f4d55','#4a5962',10,'#dfe2e2');
 bx(p,-11.5,11.5,3.3,14.4,-.35,.1,A);for(let f=1;f<4;f++)for(let i=0;i<5;i++)p.cx(-8.8+i*3.1,f*3.5+.8,-.4,2.3,1.7,.1,'#86a9c4');[R,Y,V].forEach((c,i)=>bx(p,8+i*1.15,9.1+i*1.15,3.3,14.4,-.55,-.3,c));
 bx(p,-11.6,11.6,14,16.3,-.6,.2,BR);lt(L,'INTERAMÉRICA',-1,14.4,-.66,17,1.4,A);disco(L,9.5,15.15,-.64,.95,A,20);disco(L,9.5,15.15,-.66,.6,BR,18);disco(L,9.5,15.15,-.68,.35,R,14);
 bx(p,-7,7,2.9,3.3,-2.6,0,Y);bx(p,-4,4,0,2.8,-.2,.1,'#27343d')},
 (p,L)=>{chao(L,-11,11,-3.2,-.2,CA);arv(p,-9.5,-2.2,5);arv(p,9.5,-2.2,5)},1,/Interam[eé]rica/i);

// 16. Escola Americana de Goiânia: dois blocos escuros ligados, marca azul-marinho e vinho
nova('escola-americana','Escola Americana de Goiânia',-2137,3193.3,-.473,-.881,[[-10,-2,10,42]],O([-9,9,0,40]),(p,L)=>{const A='#1f3f6f',V='#8e1f3c';
 pr(p,-9,9,0,40,2,{c:'#f4f3ef',m:3,h:3.6,t:'#3b454b',sem:'f'});solar(L,-7.5,7.5,4,14,8.1,8);bx(p,-9.1,9.1,0,8.6,-.3,.1,A);bx(p,-9.1,9.1,3.3,3.9,-.45,.1,V);for(let i=0;i<5;i++)p.cx(-7+i*3.5,4.4,-.34,2.6,1.7,.1,'#9db9cc');
 lt(L,'ESCOLA AMERICANA',0,7,-.36,15,1.05,BR);lt(L,'de Goiânia',0,6.35,-.36,4.4,.5,BR);bx(p,-3.4,3.4,0,2.8,-.5,-.25,'#cfe0ea');for(let i=-1;i<2;i++)p.cx(i*2.2,0,-.52,.12,2.8,.1,A)},
 (p,L)=>{chao(L,-9,9,-3.2,-.2,CA);arv(p,-8,-2.2,4.6);moita(p,4,8.6,-1.6)},1,/Treats caf|Americana/i);

// 17. Maple Bear Goiânia (Alphaville): blocos brancos baixos com vermelho e a folha
const folha=(L,x,y,z,r,c)=>{const q=[[0,1],[.2,.55],[.45,.68],[.36,.2],[.72,.42],[.95,.3],[.8,.05],[.42,-.28],[.48,-.42],[.06,-.36],[.06,-.8],[-.06,-.8],[-.06,-.36],[-.48,-.42],[-.42,-.28],[-.8,.05],[-.95,.3],[-.72,.42],[-.36,.2],[-.45,.68],[-.2,.55]];for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];fc(L,[x,y,z],[x+a[0]*r,y+a[1]*r,z],[x+b[0]*r,y+b[1]*r,z],[x+b[0]*r,y+b[1]*r,z],[0,0,-1],c)}};
const maple=(p,L,x0,x1,d,n)=>{const R='#c8202f',m=(x0+x1)/2;pr(p,x0,x1,0,d,n,{c:'#f7f6f2',m:3,h:3.6,v:'#3a5568',t:'#f2f0ea',sem:'f'});bx(p,x0-.1,x0+6,0,n*3.6+1.4,-.5,.2,R);folha(L,x0+3,n*3.6-1.6,-.56,1.9,BR);
 for(let f=0;f<n;f++)for(let i=0,k=Math.round((x1-x0-7)/3.2);i<k;i++)if(f||Math.abs(i-(k-1)/2)>1)p.cx(x0+7+(x1-x0-7)*(i+.5)/k,f*3.6+1,-.06,2.2,1.7,.16,'#3a5568');bx(p,x0+6,x1+.1,n*3.6-.1,n*3.6+1.1,-.3,.2,R);lt(L,'Maple Bear',(x0+6+x1)/2,n*3.6+.05,-.36,(x1-x0-7)*.8,.95,BR);
 const e=(x0+6+x1)/2;bx(p,e-2.6,e+2.6,0,2.8,-.15,.1,'#27343d');bx(p,e-4,e+4,3,3.3,-2.6,0,R)};
nova('maple-bear-alphaville','Maple Bear, Alphaville',4042.5,3068.5,.707,.707,[[-15.5,-2,15.5,46]],O([-14.5,14.5,0,20],[-13,9,24,42]),(p,L)=>{maple(p,L,-14.5,14.5,20,3);pr(p,-13,9,24,42,2,{c:'#f7f6f2',m:3,h:3.6,t:'#f2f0ea',fx:'#c8202f'});bx(p,-4,4,3.4,3.8,20,24,'#c8202f')},
 (p,L)=>{chao(L,-14,14,-3.2,-.2,CA);chao(L,-13,9,20.2,23.8,'#d8c6a8');cerca(p,-14,14,-3.4,[-2,10],2,'#c8202f',.4);palm(p,-12,-2,5);palm(p,12.5,-2,5)},1,/Maple Bear/i);
// 18. Maple Bear, Setor Marista
nova('maple-bear-marista','Maple Bear, Setor Marista',-554.8,2411.6,-1,.03,[[-15.5,-2,15.5,32]],O([-14.5,14.5,0,17],[-9,10,17,31]),(p,L)=>{maple(p,L,-14.5,14.5,17,2);pr(p,-9,10,17,31,2,{c:'#f7f6f2',m:3,h:3.6,t:'#39444b'});solar(L,-8,9,18,30,8,9)},
 (p,L)=>{chao(L,-14,14,-3.2,-.2,CA);arv(p,-12,-2.2,5);arv(p,12,-2.2,5)},1,/Canadense Ma/i);

// 19. Centro Educacional Omni (Setor Bueno): dois andares claros em volta do pátio, com laranja e verde
nova('omni','Centro Educacional Omni',-1752.5,2193.6,.804,-.595,[[-13.5,-2,13.5,38]],O([-12.6,12.6,0,36]),(p,L)=>{const N='#f08a24',V='#3d8f4d';
 pr(p,-12.6,12.6,0,36,2,{c:'#efe9dd',m:3.1,h:3.5,t:'#a19d93'});bx(p,-12.7,-6,0,8.4,-.4,.1,N);bx(p,-6,-5.4,0,8.4,-.5,.1,V);lt(L,'omni',-9.3,4.6,-.46,5.6,2,BR);bx(p,-5.4,12.7,7,8.4,-.4,.1,V);lt(L,'CENTRO EDUCACIONAL OMNI',3.6,7.3,-.46,16,.8,BR);bx(p,.6,6.6,0,2.8,-.15,.1,'#27343d');bx(p,-.4,7.6,3,3.3,-2.4,0,N);laje(p,-4,6,7.6,12,24,'#c9b99a','#8c8a82')},
 (p,L)=>{chao(L,-12,12,-3.2,-.2,CA);arv(p,-10,-2.2,5.5);arv(p,10.5,-2.2,5.5)},1,/Centro Educacional O/i);

// 20. Colégio Adventista (Pedro Ludovico): bloco branco de quatro andares com azul e galpão ao lado
nova('adventista','Colégio Adventista',586,3208.7,-.999,.045,[[-14.5,-2,14.5,41]],O([-13.6,13.6,0,39]),(p,L)=>{const A='#1a4a86',Y='#f0b62c';
 pr(p,-13.6,13.6,0,39,4,{c:'#f6f6f3',m:3.1,h:3.4,v:'#3a5f78',t:'#f4f4f0',sem:'f'});solar(L,-12,-4,4,35,14.4,5);bx(p,-13.7,-7.4,0,15.6,-.5,.1,A);bx(p,-7.4,-6.9,0,15.6,-.6,.1,Y);for(let f=1;f<4;f++)for(let i=0;i<6;i++)p.cx(-4.9+i*3.3,f*3.4+1,-.06,2.5,1.6,.16,'#3a5f78');
 p.ca([-12.4,9.6,-.56],[-10.5,13.4,-.56],.2,BR);p.ca([-8.7,9.6,-.56],[-10.5,13.4,-.56],.2,BR);p.ca([-11.6,10.6,-.56],[-9.5,10.6,-.56],.16,BR);bx(p,-6.9,13.7,12.9,14.9,-.35,.1,A);lt(L,'COLÉGIO ADVENTISTA',3.4,13.3,-.4,17.5,1.1,BR);bx(p,0,7,0,2.8,-.15,.1,'#27343d');bx(p,-1.5,8.5,3,3.4,-2.6,0,A)},
 (p,L)=>{chao(L,-13,13,-2.8,-.2,CA);palm(p,-11,-1.8,5.5)},1,/Adventista/i);

// 21. Colégio Goianiense Adventista (Setor Urias Magalhães): bloco branco comprido de quatro andares e ala baixa
nova('goianiense-adventista','Colégio Goianiense Adventista',2248.8,-5736.2,.963,-.27,[[-29,-2,29,22],[2,21,19,42]],O([-27.5,27.5,0,19],[3,18,19,40]),(p,L)=>{const A='#1a4a86',Y='#f0b62c';
 pr(p,-27.5,27.5,0,19,4,{c:'#f6f6f3',m:3.1,h:3.4,v:'#3a5f78',t:'#efefeb',fx:'#d9dddd'});pr(p,3,18,19,40,2,{c:'#f6f6f3',m:3.1,h:3.4,t:'#e9e9e4'});bx(p,-3,6,0,16,-1,.2,A);bx(p,-3.4,-3,0,16,-1.1,.2,Y);p.ca([-.6,10,-1.06],[1.5,14.2,-1.06],.22,BR);p.ca([3.6,10,-1.06],[1.5,14.2,-1.06],.22,BR);p.ca([.3,11.1,-1.06],[2.7,11.1,-1.06],.17,BR);
 lt(L,'ADVENTISTA',1.5,7.6,-1.06,8,1.3,BR);lt(L,'COLÉGIO GOIANIENSE ADVENTISTA',-15.3,13.9,-.36,22,.95,A);bx(p,-1,4,0,2.8,-1.15,-.9,'#9fc0cc');bx(p,-2.4,5.6,3,3.4,-3,-.9,BR)},
 (p,L)=>{chao(L,-27,27,-3.2,-.2,CA);chao(L,-27,2,20,44,'#5f8f84');cerca(p,-27,27,-3.3,[-2,5],2.2,'#1a4a86',.4);for(const x of[-22,-13,14,23])palm(p,x,-2,5.5)},1);

// 22. CEPI Pedro Gomes (Campinas): pavilhões compridos lado a lado, árvores na frente e a quadra coberta atrás
nova('pedro-gomes','CEPI Pedro Gomes',-3493.5,-1692.1,-.338,.941,[[-44,-2,44,34],[-44,40,44,58],[-44,60,12,104]],O([-42,42,0,9],[-42,42,20,31],[-42,42,43,54],[-42,11,62,102]),(p,L)=>{const C='#efe6cf',A='#2f6aa8';
 for(const[c,d,n,t]of[[0,9,2,'#4b4f50'],[20,31,2,'#efe6d4'],[43,54,1,'#d9c7a6']]){pr(p,-42,42,c,d,n,{c:C,m:3.2,v:'#3f5663',t,h:3.5,fx:A});bx(p,-42.1,42.1,0,1,c-.1,d+.1,A)}
 bx(p,-1.6,1.6,3.2,3.6,9,43,'#c9c5b8');gin(p,L,-42,11,62,102,7,'#dcdcd6','#8f9895','#9ba4a1',2.4);portal(p,L,0,14,8.4,A,'CEPI PEDRO GOMES',{y:5.2,lh:1.25,marq:C})},
 (p,L)=>{chao(L,-42,42,-14,-.2,'#8a6d4e');chao(L,-3,3,-14,-.3,CA);chao(L,-42,42,9.2,19.8,'#a98a66');chao(L,-42,42,31.2,42.8,'#a98a66');for(let i=0;i<8;i++)if(i!=3&&i!=4)arv(p,-37+i*10.6,-7+i%2*2,9);cerca(p,-42,42,-14.2,[-4,4],2.3,'#1a4a86',.6)},1,/Pedro Gomes/i);

// 23. Colégio Progressivo (Cidade Jardim): fileira de blocos de dois andares na esquina, placas solares
nova('progressivo','Colégio Progressivo',-6417.9,667.6,.96,.281,[[-27.5,-2,27.5,22]],O([-26,-3,0,19],[-3,26,0,20]),(p,L)=>{const A='#1e4f9a',N='#f07f22';
 pr(p,-26,-3,0,19,1,{c:'#eceae2',m:3.1,h:4.2,t:'#8d8b84'});pr(p,-3,26,0,20,2,{c:'#f3f2ec',m:3.1,h:3.6,t:'#9b9992'});solar(L,10,24,3,16,8,8);bx(p,-3.1,26.1,7,8.6,-.4,.1,A);lt(L,'COLÉGIO PROGRESSIVO',11.5,7.3,-.46,22,1,BR);bx(p,-26.1,-3,3.8,5,-.4,.1,N);bx(p,-3.1,-2.3,0,8.6,-.5,.1,N);portal(p,L,7,6,3.2,A,'',{marq:N});lt(L,'EDUCAÇÃO INFANTIL',-14.5,4,-.46,14,.7,BR)},
 (p,L)=>{chao(L,-26,26,-3.2,-.2,CA);for(const x of[-22,-10,20])arv(p,x,-2.2,4.8)},1,/Progressivo/i);

// 24. Colégio Degraus (Sudoeste): prédio alto com placas solares e a frente em degraus coloridos
nova('degraus','Colégio Degraus',-5074.5,2815.4,.84,-.543,[[-18.5,-2,18.5,28]],O([-17.5,2,0,24],[2,17.5,0,21]),(p,L)=>{const c=['#d8392f','#f08a24','#f6c21c','#3d9b4f','#1d5fae'];
 pr(p,2,17.5,0,21,4,{c:'#f2f0ea',m:3.1,h:3.5,t:'#7f8b88'});solar(L,3,16.5,2,19,14.8,7);pr(p,-17.5,2,0,24,2,{c:'#efe3cf',m:3.1,h:3.5,t:'#c98c5c'});c.forEach((k,i)=>bx(p,1.8-i*1.5,3.3-i*1.5,0,15-i*1.6,-.6,.1,k));bx(p,3.4,17.6,13.3,15.6,-.4,.1,'#1d5fae');lt(L,'DEGRAUS',10.5,13.65,-.46,12,1.5,BR);lt(L,'COLÉGIO DEGRAUS',-11,7.1,-.26,11,.8,'#1d5fae');portal(p,L,-11,6,3.2,'#1d5fae','',{marq:'#f6c21c'})},
 (p,L)=>{chao(L,-17,17,-4,-.2,CA);vagas(p,-16,-2,-3.6,3.4);arv(p,14,-2.4,6)},1,/Degraus/i);

// 25. Colégio Batista Goiano (Campinas): casas antigas de telha laranja, ligadas por uma entrada branca
nova('batista','Colégio Batista',-2913.4,693.7,.796,-.605,[[-15,-2,15,25]],O([-13.7,13.7,0,23]),(p,L)=>{const A='#234f8e';
 pr(p,-13.7,-1,0,23,1,{c:'#f1ead9',m:3,h:4.2,q:BR,st:1});telha(L,p,-14.3,-.6,-.6,23.6,4.3,T2,2,TL);pr(p,1,13.7,0,23,1,{c:'#f1ead9',m:3,h:4.2,q:BR,st:1});telha(L,p,.6,-.6,14.3,23.6,4.3,T2,2,TL);bx(p,-1,1,0,4,1,23,'#f1ead9');
 bx(p,-4.5,4.5,0,6.4,-.7,.3,'#f8f7f2');bx(p,-4.6,4.6,4,5.9,-.85,-.65,A);lt(L,'COLÉGIO BATISTA',0,4.45,-.92,8.4,.95,BR);bx(p,-1.6,1.6,0,2.8,-.85,-.65,'#5a3b2c')},
 (p,L)=>{chao(L,-13,13,-3.2,-.2,CA);cerca(p,-13.5,13.5,-3.4,[-2.5,2.5],2,'#1a4a86',.6);arv(p,-10,-2,4.6);arv(p,10,-2,4.6)},1);

// 26. CEPAE, a escola da UFG no Câmpus Samambaia: pavilhões de concreto com dentes de luz no meio das árvores
nova('cepae','CEPAE, escola da UFG',-948,-7979.8,.321,.947,[[-28,-2,28,36],[-36,38,36,68],[-22,76,18,116]],O([-26,26,0,34],[-34,33,41,66],[-16,14,78,114]),(p,L)=>{const C='#c9c4b7',A='#1d5fae';
 bx(p,-26,26,0,4.6,0,34,C);jz(p,-25,-5,6,1.1,2.4,1.9,0,VD,BR);jz(p,5,25,6,1.1,2.4,1.9,0,VD,BR);jx(p,1,33,10,1.1,2.2,1.9,26,VD);jx(p,1,33,10,1.1,2.2,1.9,-26,VD);for(let i=0;i<12;i++){const x=-26+i*4.33;fc(L,[x,4.6,0],[x+4.33,6.1,0],[x+4.33,6.1,34],[x,4.6,34],[-.3,1,0],i%2?'#5f696d':'#6d777b');fc(L,[x+4.33,4.6,0],[x+4.33,6.1,0],[x+4.33,6.1,34],[x+4.33,4.6,34],[1,0,0],'#a9c6d2');for(const z of[0,34])fc(L,[x,4.6,z],[x+4.33,4.6,z],[x+4.33,6.1,z],[x+4.33,6.1,z],[0,0,z?1:-1],C)}
 pr(p,-34,33,41,66,2,{c:C,m:3.3,h:3.5,v:'#3a5568',t:'#555a5c',fx:A});gin(p,L,-16,14,78,114,8,'#d9d6cc','#c4bda9','#b8b19d',1.6);bx(p,-1.5,1.5,3,3.4,34,41,C);
 bx(p,-5,5,0,5.2,-.8,.2,A);bx(p,-1.8,1.8,0,2.7,-.95,-.75,'#cfe0ea');lt(L,'CEPAE',0,3.3,-.86,7.4,1.3,BR);lt(L,'UFG',0,2.85,-.98,1.6,.3,BR)},
 (p,L)=>{chao(L,-26,26,-4,-.2,'#a8714d');for(const[x,z]of[[-22,-9],[-12,-13],[-5,-8],[8,-10],[17,-14],[25,-8],[-32,12],[32,20],[36,38],[-30,72],[22,80]])arv(p,x,z,9)},1,/CEPAE/i);
}
