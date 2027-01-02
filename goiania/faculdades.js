// Universidades e faculdades de Goiânia no endereço e no contorno reais (vista aérea), com a cara copiada de fotos públicas.
// ap:1 = não achei foto boa da frente: volume, telhado e cores são reais, os detalhes da frente são aproximados.
// Mesmo jeito das escolas: x,z = meio da fachada; d = para onde a frente olha; frente em z=0, prédio em z>0. Quem olha da rua vê o +x à esquerda.
{const{fc,letras,piso,telha,volta,tampa}=KIT,{bx,lt,jz,jx,laje,grd,muro,palm,arv,moita,mastros,chao,disco}=KES,PI=Math.PI,{cos,sin,min,max,round,hypot}=Math;
const VD='#2c3f4d',VZ='#3b6f95',W='#f1efe8',GR='#6fa04a',AS='#7d7f80',CR='#e6dcc4';
const O=(...v)=>v.map(([a,b,c,d])=>[(a+b)/2,(c+d)/2,b-a,d-c]);
const faz=(l,x,z,dx,dz,b,ob,f,j,k=13)=>{const a=Math.atan2(-dx,-dz);return Object.assign(l,{x,z,a,s:1,est:1,reto:3.5,b:b[0],bs:b,m:'escola_real',o:{ob,f,j},p:[x+dx*k,z+dz*k]})};
const nova=(id,n,x,z,dx,dz,b,ob,f,j,ap,tira)=>ESCOLAS.push(faz({id:'escola-'+id,n,c:'Ensino e governo',esc:1,ap,tira},x,z,dx,dz,b,ob,f,j));
const troca=(id,...r)=>{const l=LUGARES.find(e=>e.id==id);if(l)faz(l,...r)};
// prédio de n andares com janelas nos quatro lados. o: c parede, v vidro, q moldura, h andar, m vão, lw/lh janela, t telhado, fx faixa entre andares, sem lados sem janela (f frente, t trás, d +x, e -x)
const pr=(p,x0,x1,z0,z1,n,o={})=>{const h=o.h||3.4,H=n*h,m=o.m||3,w=o.lw||m*.66,lh=o.lh||1.6,v=o.v||VD,s=o.sem||'';bx(p,x0,x1,0,H,z0,z1,o.c||W);if(!o.st)laje(p,x0,x1,H,z0,z1,o.t||'#b9b7af',o.pb||o.c||W);
 for(let f=0;f<n;f++){const y=f*h+1,a=max(1,round((x1-x0-1)/m)),b=max(1,round((z1-z0-1)/m));if(!s.includes('f'))jz(p,x0+.5,x1-.5,a,y,w,lh,z0,v,o.q);if(!s.includes('t'))jz(p,x0+.5,x1-.5,a,y,w,lh,z1+.14,v,o.q);if(!s.includes('d'))jx(p,z0+.5,z1-.5,b,y,w,lh,x1,v,o.q);if(!s.includes('e'))jx(p,z0+.5,z1-.5,b,y,w,lh,x0,v,o.q);
  if(o.fx&&f)bx(p,x0-.25,x1+.25,f*h-.25,f*h+.25,z0-.25,z1+.25,o.fx)}return H};
// telhado em arco ao longo de z (eixo) entre x0 e x1
const arco=(L,x0,x1,z0,z1,y,f,c,c2,n=12,t)=>{const P=i=>{const k=i/n*2-1;return[x0+(x1-x0)*i/n,y+f*(1-k*k)]};for(let i=0;i<n;i++){const[a,A]=P(i),[b,B]=P(i+1),nx=-(B-A),ny=b-a;fc(L,[a,A,z0],[b,B,z0],[b,B,z1],[a,A,z1],[nx,ny,0],i%2?c:c2||c);for(const[z,d]of[[z0,-1],[z1,1]])fc(L,[a,y,z],[b,y,z],[b,B,z],[a,A,z],[0,0,d],t||c)}};
// painéis solares deitados no telhado
const solar=(L,x0,x1,z0,z1,y,n)=>{const w=(x1-x0)/n;for(let i=0;i<n;i++)fc(L,[x0+i*w+.15,y,z0],[x0+(i+1)*w-.15,y,z0],[x0+(i+1)*w-.15,y+.12,z1],[x0+i*w+.15,y+.12,z1],[0,1,0],'#1e2b3b')};
const vagas=(p,x0,x1,z,d=4.6)=>{const n=max(1,round((x1-x0)/2.7));for(let i=0;i<=n;i++)p.cx(x0+(x1-x0)*i/n,.1,z+d/2,.1,.04,d,'#e9e7df')};

// 1. UFG, Faculdade de Direito (Praça Universitária): três andares creme com pilares, pátio no fundo e a passarela vermelha para a praça
troca('faculdade-de-direito-da-ufg',1400.3,-585.9,.959,-.283,[[-26,-2,26,62],[26,22,48,45]],O([-26,26,0,40],[-26,-5,40,62],[9,26,40,62]),(p,L)=>{const C='#e9e2cf',G='#a9a79d';
 for(const[a,b,c,d,s]of[[-26,26,0,40,''],[-26,-5,40,62,'f'],[9,26,40,62,'f']])pr(p,a,b,c,d,3,{c:C,m:3.4,lw:2.7,lh:1.7,fx:'#d8cfb8',t:G,sem:s});
 for(let i=0;i<=16;i++)p.cx(-26+i*3.25,0,-.35,.5,10.9,.9,'#f3eedf');for(let i=0;i<=12;i++)p.cx(26.3,0,i*3.33,.9,10.9,.45,'#f3eedf');bx(p,-26.4,26.9,10,11.1,-.8,.2,'#f3eedf');bx(p,26,26.9,10,11.1,-.8,40,'#f3eedf');
 lt(L,'FACULDADE DE DIREITO',-.5,10.15,-.86,24,.8,'#24406b');lt(L,'FACULDADE DE DIREITO',26.96,10.15,20,24,.8,'#24406b',PI/2);bx(p,-3,3,0,2.9,-.5,.2,'#2c3a42');bx(p,-4.5,4.5,3,3.35,-3,.2,'#f3eedf');for(const x of[-4,4])p.cx(x,0,-2.7,.3,3,.3,'#d8cfb8');
 bx(p,26,26.3,0,2.9,30,38,'#2c3a42');bx(p,26,30,3,3.35,29,39,'#f3eedf');bx(p,13,18,11.1,13.4,14,20,G);bx(p,14.2,17,13.4,14,15,19,'#cfcbbf')},
 (p,L)=>{chao(L,-26,26,-3,-.1,'#cfc9bb');chao(L,26,47,31,37,'#b5473c');for(const z of[30.8,37.2])for(let i=0;i<7;i++)p.ca([27+i*3.2,-.2,z],[27+i*3.2,1,z],.05,'#d8d4c8');arv(p,30,8,8);arv(p,33,18,9);arv(p,31,48,8);arv(p,-14,-5,7);arv(p,12,-5,8);for(const x of[-22,-18,18,22])palm(p,x,-2,6);
  p.cx(8,-.3,-6,4.6,2.3,.3,'#1b5a96');lt(L,'UFG',8,1,-6.2,3.4,.8,'#ffffff');lt(L,'Universidade Federal de Goiás',8,.45,-6.2,4.2,.3,'#ffffff')});

// 2. UFG, Câmpus Samambaia: prédio da Reitoria, creme com faixas de janela, vão azul e UFG grande no canto
troca('ufg-campus-samambaia',-646.5,-8330.3,-.955,-.297,[[-25,-2,34,30]],O([-22,30,0,16],[-4,16,16,28]),(p,L)=>{const C='#ece3cd',A='#1d4f86';
 pr(p,-22,30,0,16,3,{c:C,m:4,lw:3.7,lh:1.3,v:'#33424d',sem:'f',t:'#cfcdc4'});pr(p,-4,16,16,28,3,{c:C,m:4,lw:3.4,lh:1.3,sem:'f',t:'#cfcdc4'});
 for(let f=0;f<3;f++){const y=f*3.4+1.1;bx(p,-21,12,y,y+1.35,-.1,.1,'#33424d');for(let i=0;i<=16;i++)p.cx(-21+i*2.06,y,-.12,.09,1.35,.08,'#dfe3e6');bx(p,-21.3,12.3,y-.25,y,-.5,.1,'#f6f1e3')}
 bx(p,12.3,15.3,0,10.9,-.1,.2,A);for(const y of[3.4,6.8])bx(p,12.3,15.3,y-.1,y+.1,-.2,.1,'#5d8fc4');bx(p,15.3,30,0,11.6,-.7,2,C);
 lt(L,'UFG',20.6,5.4,-.76,7.4,3,A);for(const[x,y]of[[27.4,8.5],[25.8,7.6],[25.8,5.8],[27.4,4.9],[28.9,5.8],[28.9,7.6],[27.4,6.7]])disco(L,x,y,-.78,.78,'#2a8fd0',6);lt(L,'UNIVERSIDADE FEDERAL DE GOIÁS',22.8,3.4,-.76,13,.55,'#33424d');
 bx(p,-6,6,3,3.5,-5,0,'#f6f1e3');for(const x of[-5.4,5.4])p.cx(x,0,-4.5,.5,3,.5,C);bx(p,-4,4,0,2.8,-.15,.1,'#27466f')},
 (p,L)=>{chao(L,-20,32,-7,-.1,GR);chao(L,-5,5,-9,-.1,'#d7d2c6');mastros(p,10,-6,9);for(const x of[-17,-11])arv(p,x,-4,6.5);arv(p,32.5,-3,8);moita(p,16,29,-2,'#56893c',.5);p.ic(-9.5,.5,-5.5,1,'#8a8378')},19);

// 3. PUC Goiás, Área I: dois blocos com pátio no meio, empenas de tijolo rosado com topo azul-claro, vigas amarelas, ginásio de tijolo
nova('puc-1','PUC Goiás, Área I',1512,-693.5,-.284,-.959,[[-55,-4,55,31],[60,1,103,39]],O([-54,54,0,29],[62,101,4,37]),(p,L)=>{const R='#b4554f',A='#8fc0dc',Y='#e5b93a',G='#7e858a';
 for(const s of[-1,1]){const a=s<0?-54:2,b=s<0?-2:54;for(const[c,d]of[[0,9.5],[19.5,29]]){pr(p,a+5,b-5,c,d,4,{c:'#ddd8cb',m:2.6,lw:2.2,lh:1.7,v:'#3a5568',t:G,fx:Y,sem:'de'});solar(L,a+7,b-7,c+1.2,d-1.5,14.5,12)}
  for(const[c,d]of[[a,a+5],[b-5,b]]){bx(p,c,d,0,13.6,-.6,29.6,R);bx(p,c-.05,d+.05,13.6,16.8,-.65,29.65,A);laje(p,c,d,16.8,-.6,29.6,'#dfe3e4',A)}bx(p,a+5,b-5,.06,.2,9.5,19.5,s<0?'#c98c55':'#c4605c')}
 bx(p,-2,2,0,16,4,24,'#ddd8cb');bx(p,-2.1,2.1,3.2,3.9,-3,4,Y);for(const x of[-3.6,3.6])p.cx(x,0,-2.6,.5,3.2,.5,'#ddd8cb');bx(p,-6,6,3.2,3.7,-3.4,-.6,Y);
 bx(p,62,101,0,13,4,37,'#a44a41');for(let i=0;i<=9;i++){const x=62+i*4.33;p.cx(x,0,3.9,.5,13.4,.5,'#d9cfc0');p.cx(x,0,37.1,.5,13.4,.5,'#d9cfc0')}for(let i=0;i<=8;i++)p.cx(101.1,0,4+i*4.1,.5,13.4,.5,'#d9cfc0');bx(p,61.6,101.5,12.4,13.6,3.6,37.5,'#d9cfc0');{const q=[[61.6,3.6],[101.5,3.6],[101.5,37.5],[61.6,37.5]];for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];fc(L,[a[0],13.6,a[1]],[b[0],13.6,b[1]],[81.5,17.4,20.5],[81.5,17.4,20.5],[0,1,0],i%2?'#8d8579':'#9a9286')}}
 lt(L,'PUC GOIÁS',81.5,7.4,3.55,26,3.2,'#ffffff');lt(L,'PUC GOIÁS',101.5,7.4,20.5,24,3.2,'#ffffff',PI/2)},
 (p,L)=>{const V='#a3202c';chao(L,-54,54,-3.6,-.7,'#cfc9bb');chao(L,-54,60,-22,-3.8,(i,j)=>(i+j)%2?'#6f7173':'#747678');vagas(p,-52,58,-11);for(let i=0;i<8;i++)arv(p,-50+i*14,-5.5,6.5);p.cx(14,-.3,-3,2.6,9.5,.5,V);p.cx(14,9.2,-3,2.8,.3,.7,'#ffffff');lt(L,'PUC',14,7.4,-3.3,2,1,'#ffffff');lt(L,'GOIÁS',14,6.5,-3.3,2.1,.7,'#ffffff');for(const x of[-30,30])palm(p,x,-2,7)},0,/^PUC Área I$/);

// 4. PUC Goiás, Área II: blocos de cinco andares; na frente, a entrada do Instituto de Pré-História. Ao lado, a igreja de cascas brancas
nova('puc-2','PUC Goiás, Área II',1335.4,-331.6,-.263,-.965,[[-29,-2,34,46],[-30,46,34,86]],O([-28.5,28.5,0,16],[18,33,18,44],[-27,31,48,58],[-28,32,66,83]),(p,L)=>{const C='#d9d3c6',G='#6f7377';
 pr(p,-28.5,28.5,0,16,5,{c:C,m:3,lw:2.6,lh:1.5,v:'#3a5568',t:G,fx:'#efeade'});solar(L,-22,16,2,8,17.9,16);pr(p,18,33,18,44,4,{c:'#e2b75a',m:3,t:'#cfc6b2'});
 pr(p,-27,31,48,58,5,{c:C,m:3,lw:2.6,lh:1.5,v:'#3a5568',t:G,fx:'#efeade'});solar(L,-25,2,49,56,17.9,11);pr(p,-28,32,66,83,5,{c:'#cfc9bd',m:3,lw:2.6,v:'#3a5568',t:'#8b8a83'});bx(p,-9,9,17,20.5,66,82,'#f6f7f5');
 for(const x of[-28.5,28.5])bx(p,x-(x>0?.3:.6),x+(x>0?.6:.3),0,18.6,-.4,16.4,'#8fc0dc');
 bx(p,-28,0,13.9,16.7,-.6,-.1,'#1d4f86');lt(L,'PUC GOIÁS',-14,14.35,-.7,18,1.7,'#ffffff');bx(p,-3,3,0,2.8,-.2,.1,'#27343d');bx(p,-5,5,3,3.4,-3,0,'#e5b93a')},
 (p,L)=>{chao(L,-28,29,-3.2,-.2,'#cfc9bb');chao(L,-28,17,16.5,47.5,'#c9b399');arv(p,-20,30,9);arv(p,-10,36,8);for(const x of[-24,-16,-9])arv(p,x,-5,5.5)},0,/PUC Área II$/);

troca('igreja-sao-joao-evangelista',1289.3,-329.4,-.263,-.965,[[-16,-3,15,56]],O([-14,14,0,54]),(p,L)=>{
 for(let i=0;i<5;i++){const a=i*10.8,b=a+10.8,n=10,r=i==0||i==4?.86:1;for(let k=0;k<n;k++)for(let j=0;j<4;j++){const P=(k,j)=>{const t=PI*k/n,u=j/4*2-1,q=(1-.1*u*u)*r;return[-cos(t)*14*q,sin(t)*13*q,a+(b-a)*j/4]},A=P(k,j),B=P(k+1,j);fc(L,A,B,P(k+1,j+1),P(k,j+1),[-cos(PI*(k+.5)/n),sin(PI*(k+.5)/n)+.05,0],(i+j)%2?'#f4f5f4':'#eaecec')}}
 for(const[z,d]of[[0,-1],[54,1]])for(let k=0;k<10;k++){const t=PI*k/10,u=PI*(k+1)/10,R=12*.9,H=11*.9;fc(L,[0,0,z],[-cos(t)*R,sin(t)*H,z],[-cos(u)*R,sin(u)*H,z],[-cos(u)*R,sin(u)*H,z],[0,0,d],'#e1e4e4')}
 bx(p,-3,3,0,4.2,-.5,.2,'#6b4a3a');bx(p,-.08,.08,0,4.2,-.6,-.4,'#e9dfc8');p.cx(0,5.2,-.5,.5,4.4,.3,'#6b4a3a');p.cx(0,7.6,-.5,2.4,.5,.3,'#6b4a3a');for(const s of[-1,1])for(let i=0;i<4;i++)p.cx(s*(4.6+i*1.5),.8,-.1,.5,5.2-i,.2,['#2a78bd','#e9bd45','#b4323a','#2f8f57'][i])},
 (p,L)=>{chao(L,-5,5,-6,-.3,'#d2cdc1');palm(p,-9,-2.5,7);palm(p,9,-2.5,7)});
troca('instituto-de-pre-historia-ig',1351.3,-337.4,-.263,-.965,[[-8,-2,8,4]],O([-7,7,0,1]),(p,L)=>{const T='#b9794f';bx(p,-7,7,3.3,5.2,-.6,1.4,T);for(const x of[-6.5,6.5])bx(p,x-.5,x+.5,0,5.2,-.6,1.4,'#8a5a2c');bx(p,-6,6,0,3.3,1,1.4,'#27343d');lt(L,'INSTITUTO DE PRÉ-HISTÓRIA',0,3.95,-.66,12.4,.75,'#ffffff')},
 (p,L)=>{for(const x of[-5,5]){p.cl(x*1.5,-.2,-2.6,.5,1.1,'#a5623f');p.cl(x*1.5,.9,-2.6,.28,.35,'#8a4e30')}},26);

// 5. PUC Goiás, Área III: auditório branco de dobras em frente à rotatória, bloco de tijolo e pavilhão comprido
nova('puc-3','PUC Goiás, Área III',1188,-308,-.27,-.963,[[-21,-2,22,37],[-36,-27,-16,23],[-91,7,-37,24]],O([-20,21,0,35],[-34,-18,-24,22],[-90,-37,8,22]),(p,L)=>{const B='#f3f2ee',R='#a9584c';
 bx(p,-20,21,0,8.6,0,35,B);laje(p,-20,21,8.6,0,35,'#f3f3f0');solar(L,-12,18,3,10,9.5,12);solar(L,0,18,12,20,9.5,7);solar(L,4,18,22,30,9.5,6);
 {const P=[[-20,0],[6,0],[6,22],[-20,26]],y=[16.5,11,10,14];for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],c=[a[0]-(a[0]+7)*.12,y[i],a[1]-(a[1]-12)*.12],d=[b[0]-(b[0]+7)*.12,y[(i+1)%4],b[1]-(b[1]-12)*.12];fc(L,[a[0],8.6,a[1]],[b[0],8.6,b[1]],d,c,[b[1]-a[1]?Math.sign(b[1]-a[1]):0,.2,i==0?-1:i==2?1:0],i%2?'#e4e4e0':B);if(i==0||i==2){const q=P.map((v,k)=>[v[0]-(v[0]+7)*.12,y[k],v[1]-(v[1]-12)*.12]);fc(L,i?q[2]:q[0],i?q[3]:q[1],i?q[0]:q[2],i?q[0]:q[2],[0,1,0],i?'#dddeda':'#efefeb')}}}
 bx(p,-19,20,.2,3,-.12,.1,'#2c4452');for(let i=0;i<=13;i++)p.cx(-19+i*3,.2,-.2,.16,2.8,.16,B);bx(p,-20.5,21.5,3,3.7,-2.6,.2,B);for(let i=0;i<=7;i++)p.cx(-20+i*5.85,0,-2.3,.35,3,.35,'#d7d6d0');lt(L,'PUC GOIÁS',4,5.3,-.1,20,2.2,'#1d4f86');
 pr(p,-34,-18,-24,22,3,{c:R,m:3.2,lw:2.2,v:'#3a5568',fx:'#e5b93a',t:'#cdb9a3',sem:'f'});bx(p,-33.9,-18.1,8,10,-24.15,-24,'#8fc0dc');
 pr(p,-90,-37,8,22,4,{c:'#dedbd2',m:2.8,lw:2.3,v:'#3a5568',fx:'#f1efe8',t:'#5f6468'});solar(L,-88,-40,10,20,14.5,18)},
 (p,L)=>{chao(L,-18,22,-7,-.1,(i,j)=>(i+j)%2?'#c9c4b8':'#d2cdc1');for(const[x,z,h]of[[-12,-6,6],[22,-3.5,7]])arv(p,x,z,h);mastros(p,-15,-3.5,8);chao(L,-89,-38,-14,7,'#727476');vagas(p,-88,-39,-3);vagas(p,-88,-39,-13);for(let i=0;i<6;i++)arv(p,-86+i*9,3.5,6)},0,/PUC Área III|PUC Área IV/);

// 6. PUC Goiás, Câmpus V (Av. Jamel Cecílio): dois quadrados de seis andares com vidro escuro, caracóis amarelos nas pontas e a cúpula azul na entrada
nova('puc-5','PUC Goiás, Câmpus V',2101,1331,-.645,.765,[[-53,-14,53,50]],O([9,51,0,44],[-51,-9,0,44],[-9,9,8,34]),(p,L)=>{const B='#f0eee6',Y='#e9bd45',E='#1f3443',A='#27458f';
 for(const s of[-1,1]){const a=s>0?9:-51,b=a+42;for(const[x0,x1,z0,z1]of[[a,b,0,13],[a,b,31,44],[a,a+13,13,31],[b-13,b,13,31]]){bx(p,x0,x1,0,20.6,z0,z1,B);laje(p,x0,x1,20.6,z0,z1,'#8a8d8e',B)}
  for(const[z,d]of[[0,-.1],[44,.1]])for(let f=0;f<6;f++){bx(p,a+4,b-4,f*3.4+.9,f*3.4+3.1,z+d-.06,z+d+.06,E)}for(let i=0;i<=12;i++){p.cx(a+4+i*2.83,.6,-.2,.16,19.6,.14,'#8fa1ad');p.cx(a+4+i*2.83,.6,44.2,.16,19.6,.14,'#8fa1ad')}
  for(const x of[a,b])for(let f=0;f<6;f++)bx(p,x-.12,x+.12,f*3.4+1,f*3.4+3,4,40,E);solar(L,a+2,b-2,2,11,21.5,13);solar(L,a+2,b-2,33,42,21.5,13);
  for(const[x,z]of[[a+1,1],[b-1,1],[a+1,43],[b-1,43]]){p.cl(x,0,z,3.1,23,Y,{n:20});p.cl(x,23,z,3.4,.5,B,{n:20});for(let f=0;f<6;f++)p.cl(x,f*3.4+1.2,z,3.14,1,'#33424d',{n:20})}}
 bx(p,-9,9,0,13.6,8,34,B);laje(p,-9,9,13.6,8,34,'#a9aaa6');for(let f=0;f<4;f++)bx(p,-8,8,f*3.4+.9,f*3.4+2.9,7.86,8,E);
 p.cl(0,0,0,9.4,7.4,B,{n:28});for(const y of[.5,3.9])p.cl(0,y,0,9.5,2.6,'#2b5a84',{n:28});for(let i=0;i<28;i++){const t=i/28*2*PI;p.cx(cos(t)*9.55,0,sin(t)*9.55,.2,7.4,.2,B)}p.co(0,7.4,0,10.4,3.4,A,{n:28});p.cl(0,10.2,0,1.5,1.5,Y,{n:14});
 bx(p,-7,7,7.6,10,-10.4,-9.9,B);lt(L,'PUC GOIÁS',-1.2,8,-10.46,9.6,1.5,'#1d4f86');disco(L,5.2,8.8,-10.46,.85,'#2a78bd',18);disco(L,5.2,8.8,-10.5,.45,Y,6);for(const x of[-6.6,6.6])p.cx(x,0,-10.1,.5,7.6,.5,B);
 lt(L,'PUC GOIÁS',30,17.3,-.5,18,2.3,'#ffffff')},
 (p,L)=>{chao(L,-52,52,-30,-10.6,(i,j)=>(i+j)%2?'#cbc4b2':'#c2bba9');chao(L,-52,-10,-10.6,-.2,GR);chao(L,10,52,-10.6,-.2,GR);vagas(p,-50,-10,-22);vagas(p,10,50,-22);for(let i=0;i<5;i++){palm(p,-47+i*8,-6,8,1);palm(p,15+i*8,-6,8,1)}},0,/^PUC$/);

// 7. UEG, Câmpus ESEFFEGO (Av. Anhanguera): dois andares em U e o ginásio de arco branco
nova('ueg','UEG, ESEFFEGO',1673,-1253,.25,.968,[[-25,-3,26,38],[-25,64,23,103]],O([-24,24,0,12],[-24,-10,12,24],[-24,24,24,36],[-23,21,66,101]),(p,L)=>{const A='#1f5ea8',V='#2f8f57';
 pr(p,-24,24,0,12,2,{c:W,m:3,lw:2.5,lh:1.6,fx:A,t:'#8d8c86'});pr(p,-24,-10,12,24,2,{c:W,t:'#8d8c86',sem:'ft'});pr(p,-24,24,24,36,2,{c:W,m:3,lw:2.5,fx:A,t:'#8d8c86'});
 bx(p,-6,6,0,9.2,-1,1,A);bx(p,-6.4,-6,0,9.2,-1.1,1,V);bx(p,6,6.4,0,9.2,-1.1,1,V);lt(L,'UEG',0,5.2,-1.06,9,3,'#ffffff');lt(L,'ESEFFEGO',0,3.9,-1.06,7,.8,'#ffffff');bx(p,-3,3,0,2.9,-1.1,-.9,'#22303a');lt(L,'UNIVERSIDADE ESTADUAL DE GOIÁS',-15.5,6.95,-.1,15,.62,A);
 bx(p,-23,21,0,6.5,66,101,'#e5e3dc');for(const z of[66,101])bx(p,-22,20,3.6,5.8,z-.1,z+.1,'#58707f');arco(L,-24,22,65,102,6.5,8,'#f4f5f3','#e6e9e8',14,'#dfe2e1')},
 (p,L)=>{chao(L,-24,24,-2.8,-.1,'#cfc9bb');grd(p,24.5,-2.9,4,-2.9,2.2,V,.5);grd(p,-4,-2.9,-24.5,-2.9,2.2,V,.5);for(const x of[-20,-12,12,20])palm(p,x,-1.7,6);arv(p,16,18,8);arv(p,4,18,7)},1,/^UEG$/);

// 8. UNIFAN (Aparecida): prédio de tijolo e concreto com vidro verde e o galpão de arco cinza-azulado atrás
troca('unifan',-375,5302,.816,-.578,[[-19,-3,19,47]],O([-17,17,0,12],[-14,14,12,45]),(p,L)=>{const T='#a85a3e',C='#cfcac0',V='#3d7f74';
 bx(p,-17,17,0,14.2,.4,12,T);laje(p,-17,17,14.2,.4,12,'#b5b2aa',C);for(const y of[3.4,6.9,10.4])bx(p,-17.3,17.3,y,y+.5,0,12.2,C);for(const x of[-17,-6.2,6.2,17])bx(p,x-.45,x+.45,0,14.9,-.2,1,C);
 bx(p,-5.8,5.8,3.4,13.9,-.1,.5,V);for(let i=0;i<=6;i++)p.cx(-5.8+i*1.93,3.4,-.16,.1,10.5,.1,'#dbe6e3');for(const y of[6.9,10.4])bx(p,-5.8,5.8,y,y+.12,-.2,-.1,'#dbe6e3');for(let f=0;f<4;f++)for(const s of[-1,1])jz(p,s<0?-16.3:6.9,s<0?-6.9:16.3,3,f*3.5+1,2.2,1.7,.4,V,C);for(let f=0;f<4;f++){jx(p,1,11.6,3,f*3.5+1,2,1.6,17,V,C);jx(p,1,11.6,3,f*3.5+1,2,1.6,-17,V,C)}
 bx(p,-7.5,7.5,14.2,17.4,-.5,.3,'#1b3f86');lt(L,'UNI',2.5,14.8,-.56,5.2,2,'#ffffff');lt(L,'FAN',-2.6,14.8,-.56,5.2,2,'#f08a24');bx(p,-4.5,4.5,2.9,3.4,-3.6,.4,C);for(const x of[-4,4])p.cx(x,0,-3.3,.4,2.9,.4,C);bx(p,-3.2,3.2,0,2.7,.2,.5,'#22303a');
 bx(p,-14,14,0,7,12,45,'#d9d6cc');for(const x of[-14,14])for(let i=0;i<7;i++)p.cx(x,4.4,15+i*4.5,.2,1.7,3,'#5b7a86');arco(L,-14.8,14.8,12,45.6,7,4.6,'#9fb2ba','#8fa3ac',12,'#c9ccca')},
 (p,L)=>{chao(L,-18,18,-6,-.1,'#cfc9bb');for(const x of[-15,-9,9,15])palm(p,x,-4,6);moita(p,6,16,-1.2);moita(p,-16,-6,-1.2)});

// 9. UNIFASAM: dois blocos compridos de concreto claro com passarela no meio, na esquina do câmpus
nova('unifasam','UNIFASAM',2194,4659,-.6,.8,[[-41,-3,41,74]],O([14,39,0,62],[-39,-12,0,62],[-12,14,24,36],[-38,38,62,73]),(p,L)=>{const A='#1d2f66',LJ='#ee5a24',C='#e7e5de';
 pr(p,14,39,0,62,3,{c:C,m:3.4,lw:2.9,lh:1.5,v:'#34505f',t:'#8c8b86',fx:'#f7f6f2'});pr(p,-39,-12,0,62,4,{c:C,m:3.4,lw:2.9,lh:1.5,v:'#34505f',t:'#8c8b86',fx:'#f7f6f2',sem:'f'});pr(p,-12,14,24,36,3,{c:C,m:3.4,lw:2.9,sem:'de',t:'#8c8b86'});pr(p,-38,38,62,73,4,{c:'#f4f4f1',m:3.4,lw:2.6,sem:'f',t:'#f3f4f2'});
 bx(p,-39.2,-11.8,0,15,-.5,1.2,'#f7f6f2');bx(p,-38,-13,3.6,12.6,-.6,-.4,'#2a4a62');for(let i=0;i<=12;i++)p.cx(-38+i*2.08,3.6,-.66,.1,9,.1,'#dfe5e6');for(const y of[6.6,9.6])bx(p,-38,-13,y,y+.1,-.7,-.55,'#dfe5e6');
 lt(L,'UNI',-18.6,13,-.56,6.6,1.5,A);lt(L,'FASAM',-29,13,-.56,11.4,1.5,LJ);bx(p,-30,-21,2.9,3.4,-4,.2,LJ);for(const x of[-29.5,-21.5])p.cx(x,0,-3.7,.3,2.9,.3,A);bx(p,-29,-22,0,2.8,-.62,-.5,'#22303a')},
 (p,L)=>{chao(L,-40,40,-2.8,-.1,'#cfc9bb');chao(L,-11.5,13.5,0,24,GR);chao(L,-11.5,13.5,36,61.5,GR);for(const[x,z]of[[0,10],[6,18],[-5,45],[7,52]])arv(p,x,z,7);for(const x of[18,26,34])palm(p,x,-1.6,6);p.cx(3,-.3,-1.6,1.8,6,.5,'#1d2f66');lt(L,'UNI',3,4.3,-1.9,1.4,.6,'#ffffff');lt(L,'FASAM',3,3.4,-1.9,1.6,.55,'#ee5a24')},1,/FASAM/);

// 10. UNIP (BR-153): três blocos compridos ligados por passarelas de arco, painéis azuis e amarelos, pirâmide de vidro e a ponta azul
nova('unip','UNIP',2025,4244.4,-.82,-.57,[[-58,-9,58,99]],O([-56,57,0,28],[-52,56,47,64],[-56,53,80,97],[-3,5,28,47],[-4,4,64,80]),(p,L)=>{const A='#1d57a8',Y='#f2c325',B='#f3f3ef',n=5,h=3.7,H=n*h;
 const bl=(x0,x1,z0,z1)=>{bx(p,x0,x1,0,H,z0,z1,B);laje(p,x0,x1,H,z0,z1,'#b3b6b4',B);const m=round((x1-x0)/4.2),w=(x1-x0)/m;for(const[z,d]of[[z0,-1],[z1,1]]){for(let f=0;f<n;f++){bx(p,x0+.6,x1-.6,f*h+1,f*h+2.9,z+d*.04-.05,z+d*.04+.05,'#33505f');bx(p,x0,x1,(f+1)*h-.35,(f+1)*h,z+d*.5-.45,z+d*.5+.45,B)}for(let i=0;i<m;i++)for(let f=0;f<n;f++){const k=(i*3+f*2)%7;if(k>3)continue;p.cx(x0+w*(i+.5),f*h+.9,z+d*.72,w*.8,h-1.5,.1,k%2?A:Y)}for(let i=0;i<=m;i++)p.cx(x0+w*i,0,z+d*.5,.28,H,.9,B)}};
 bl(-56,57,0,28);bl(-52,56,47,64);bl(-56,53,80,97);
 bx(p,57,57.5,0,H+1.6,-1,29,A);for(let i=0;i<=9;i++)p.cx(57.6,.6,i*3.1,.1,H-.4,.12,'#7fb0e0');for(let f=1;f<=n;f++)bx(p,57.5,57.65,f*h-.1,f*h+.1,-1,29,'#7fb0e0');lt(L,'UNIP',57.8,H-3.6,14,15,4,'#ffffff',PI/2);for(const[x,a,b]of[[56,47,64],[53,80,97]]){bx(p,x,x+.5,0,H+.9,a-.6,b+.6,'#f0efe9');bx(p,x+.5,x+.6,2,H-1,a+3,b-3,'#33505f')}
 {const y=H+.75,q=[[2,4],[20,4],[20,22],[2,22]];for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];fc(L,[a[0],y,a[1]],[b[0],y,b[1]],[11,y+6,13],[11,y+6,13],[[0,.7,-1],[1,.7,0],[0,.7,1],[-1,.7,0]][i],i%2?'#3f7d92':'#5596aa');p.ca([a[0],y,a[1]],[11,y+6,13],.12,'#e3eaec')}}bx(p,-16,-9,H+.7,H+2.6,9,16,'#33505f');
 for(const[x0,x1,a,b]of[[-3,5,28,47],[-4,4,64,80]]){bx(p,x0,x1,6.9,7.4,a,b,B);bx(p,x0,x0+.15,7.4,10,a,b,'#7fa7b8');bx(p,x1-.15,x1,7.4,10,a,b,'#7fa7b8');arco(L,x0-.3,x1+.3,a+.6,b-.6,10,2.6,'#c9c3b4','#bdb7a8',8);for(const z of[a+5,b-5])for(const x of[x0+.5,x1-.5])p.cx(x,0,z,.5,6.9,.5,B)}
 bx(p,-7,7,0,9.6,-1.6,.5,A);lt(L,'UNIP',0,6.2,-1.66,9,2.7,'#ffffff');bx(p,-9,9,3.5,4.1,-7,.2,Y);for(const x of[-8.4,8.4])p.cl(x,0,-6.5,.35,3.5,B);bx(p,-4,4,0,3.1,-1.7,-1.5,'#22303a');lt(L,'UNIVERSIDADE PAULISTA',0,5,-1.66,11,.7,Y)},
 (p,L)=>{chao(L,-56,56,-8,-1,GR);chao(L,-8,8,-9,-.9,'#cfc9bb');chao(L,-55,55,29,46,'#737577');chao(L,-55,55,65,79,'#737577');vagas(p,-50,-6,31);vagas(p,8,50,31);vagas(p,-50,-8,66);vagas(p,8,48,66);for(const x of[-48,-38,-28,-18,18,28,38,48])palm(p,x,-4.5,6.5);for(const x of[-44,-24,24,44])arv(p,x,44,5)},0,/^UNIP$/);

// 11. IPOG (Av. T-4 com Rua T-36): volume escuro de vidro e concreto com blocos e totem vermelhos, telhado de painéis solares
nova('ipog','IPOG',-1366.6,2590,-.585,-.81,[[-49,-3,49,27]],O([-47,47,0,25]),(p,L)=>{const V='#d3202e',G='#4a4f55',G2='#8b8f92',E='#1f2d38';
 bx(p,-47,47,0,4,.8,25,G2);bx(p,-46,46,.3,3.6,.6,.9,E);for(let i=0;i<=30;i++)p.cx(-46+i*3.07,.3,.52,.1,3.3,.1,'#aeb6ba');
 bx(p,-47,12,4,11.6,-1,25,G);bx(p,-45.5,10.5,5,10.4,-1.1,-.9,E);for(let i=0;i<=22;i++)p.cx(-45.5+i*2.55,5,-1.16,.1,5.4,.1,'#77838b');bx(p,-45.5,10.5,7.6,7.75,-1.2,-1.1,'#77838b');
 bx(p,12,47,4,13.8,.2,25,G2);for(let f=0;f<2;f++)bx(p,14,45,5+f*4.3,7.8+f*4.3,.05,.3,E);for(let i=0;i<=12;i++)p.cx(14+i*2.58,5,-.02,.12,7.1,.12,'#aeb6ba');
 bx(p,8,30,7.8,10.8,-1.9,1,V);lt(L,'IPOG',19,8.25,-1.96,12,2.1,'#ffffff');bx(p,-40,-22,10.2,13.2,-1.7,1.5,V);lt(L,'IPOG',-31,10.65,-1.76,9,2,'#ffffff');bx(p,-34,-26,3.7,4.3,-3,1,V);bx(p,-33,-27,0,3.3,.4,.6,'#0f171d');
 laje(p,-47,12,11.6,-1,25,'#e9e9e6',G);laje(p,12,47,13.8,.2,25,'#e9e9e6','#eceae4');for(let k=0;k<3;k++){solar(L,-44,-4,1+k*8,7.4+k*8,12.5,16);solar(L,15,44,2+k*7.6,8+k*7.6,14.7,11)}for(const x of[-20,0])bx(p,x-.5,x+.5,12.3,13.6,0,24,'#f6f6f3')},
 (p,L)=>{const V='#d3202e';chao(L,-48,48,-3,.3,(i,j)=>(i+j)%2?'#a9a8a3':'#b4b3ae');p.cx(40,-.4,-2.2,2.4,13,1.1,'#3a3f45');p.cx(40,9.2,-2.2,4.2,4,1.4,V);lt(L,'IPOG',40,10.4,-2.95,3.6,1.4,'#ffffff');for(const x of[-43,-14,-4,6,32])arv(p,x,-2,6);moita(p,-12,26,-.6,'#4f8a3c',.4)},0,/IPOG/);

// 12. IFG, antiga Escola Técnica (Rua 75): fachada creme comprida de dois andares, frisos amarelos, telha de barro e o nome em letras escuras no alto
troca('antiga-escola-tecnica-ifg',172,-1641.7,.23,.973,[[-52,-3,53,11],[53,-15,86,13],[-47,11,-32,130]],O([-50.5,53,0,9],[54,84,-13,11],[-46,-33,9,128]),(p,L)=>{const C='#f0e6c8',Y='#e0ab3a',T='#c0623c',E='#2b3a44';
 const al=(x0,x1,z0,z1,f,lado)=>{bx(p,x0,x1,0,7.6,z0,z1,C);bx(p,x0-.15,x1+.15,7.4,8.1,z0-.15,z1+.15,Y);bx(p,x0-.12,x1+.12,0,.9,z0-.12,z1+.12,'#8f8a7c');bx(p,x0-.1,x1+.1,3.7,4.05,z0-.1,z1+.1,Y)};
 al(-50.5,53,0,9);al(-46,-33,9,128);al(54,84,-13,11);telha(L,p,-51,-.6,53.5,9.6,8.1,T,1.9,'#a95432');
 {const x0=-46.6,x1=-32.4,x=-39.5;for(let i=0;i<14;i++){const a=9+i*8.52,b=a+8.52;fc(L,[x0,8.1,a],[x,10.6,a],[x,10.6,b],[x0,8.1,b],[-1,1.5,0],i%2?T:'#b85c38');fc(L,[x,10.6,a],[x1,8.1,a],[x1,8.1,b],[x,10.6,b],[1,1.5,0],i%2?'#b85c38':T)}fc(L,[x0,8.1,128.3],[x1,8.1,128.3],[x,10.6,128.3],[x,10.6,128.3],[0,0,1],C)}laje(p,54,84,8.1,-13,11,T,C);
 for(const y of[1.3,4.7]){jz(p,-50,-7.4,14,y,2,1.9,0,E,'#fffbee');jz(p,7.4,52,15,y,2,1.9,0,E,'#fffbee');jz(p,-32,52,25,y,2,1.7,9.14,E);jx(p,10,127,36,y,2,1.9,-46,E,'#fffbee');jx(p,10,127,36,y,2,1.7,-33,E);jz(p,55,83,9,y,2,1.9,-13,E,'#fffbee');jx(p,-12,10,7,y,2,1.9,54,E);jx(p,-12,10,7,y,2,1.9,84,E)}
 bx(p,-7,7,0,10.6,-1.2,4,C);for(const x of[-6.4,-2.2,2.2,6.4])bx(p,x-.4,x+.4,0,10.2,-1.5,-1.1,Y);bx(p,-7.3,7.3,10.2,11,-1.5,4.2,Y);for(const x of[-4.3,0,4.3])bx(p,x-1.3,x+1.3,4.6,8.6,-1.3,-1.1,E);bx(p,-1.6,1.6,0,3.2,-1.35,-1.1,'#5a3d28');lt(L,'IFG',0,8.9,-1.36,3.6,1.1,'#2f7d3b');
 lt(L,'INSTITUTO FEDERAL DE EDUCAÇÃO',29.7,6.72,-.22,40,.62,'#2c3440');lt(L,'CIÊNCIA E TECNOLOGIA DE GOIÁS',-29.7,6.72,-.22,40,.62,'#2c3440');lt(L,'INSTITUTO FEDERAL DE GOIÁS',-46.22,6.72,70,38,.62,'#2c3440',-PI/2);disco(L,26,9.1,-.7,.01,T,3)},
 (p,L)=>{chao(L,-52,52,-3,-.1,'#cfc9bb');for(const x of[-46,-36,-26,-16,16,26,36,46])palm(p,x,-1.8,7.5,x%4==0);moita(p,10,50,-.7,'#56893c',.45);moita(p,-50,-10,-.7,'#56893c',.45)});

// 13. UNIALFA (Av. Mutirão): faixa carmim contínua por cima da fachada inteira, com o nome em branco
nova('unialfa','UNIALFA',-1354,1957,.789,-.615,[[-45,-3,45,31]],O([-43,43,0,29]),(p,L)=>{const V='#a8122e',V2='#8c0e26',B='#f1f0ec';
 bx(p,-43,43,0,8.4,1,29,B);laje(p,-43,43,8.4,1,29,'#8d8a82');for(let k=0;k<7;k++)bx(p,-43+k*12.3,-42.7+k*12.3,8.9,9.5,1,29,'#a29f97');
 bx(p,-43.4,43.4,4.1,10.6,-.9,1.2,V);for(let i=1;i<24;i++)p.cx(-43.4+i*3.62,4.1,-.92,.06,6.5,.06,V2);bx(p,-43.4,43.4,4.1,4.35,-1,1.2,'#ffffff');bx(p,-6,6,3.3,12.4,-1.8,1.4,V);bx(p,-6.1,6.1,3.3,3.55,-1.9,1.4,'#ffffff');
 for(const x of[-27,25])lt(L,'UNIALFA',x,5.6,-1,22,3.3,'#ffffff');lt(L,'UNIALFA',0,5,-1.9,9,1.6,'#ffffff');{const q=[[-1.9,11.6],[1.9,11.6],[1.9,9],[0,7.2],[-1.9,9]];for(let i=0;i<5;i++){const a=q[i],b=q[(i+1)%5];p.ca([a[0],a[1],-1.9],[b[0],b[1],-1.9],.1,'#ffffff')}lt(L,'EPE',0,9,-1.95,2.6,1.1,'#ffffff')}
 for(let i=0;i<20;i++){const x=-41+i*4.32;if(Math.abs(x)<6)continue;bx(p,x-1.7,x+1.7,.5,3.8,.8,1.1,'#33424d');for(let k=0;k<8;k++)bx(p,x-1.7,x+1.7,.7+k*.4,.78+k*.4,.74,.82,'#c9ccca')}bx(p,-5,5,0,3.2,.7,1,'#22303a');for(let i=0;i<=5;i++)p.cx(-5+i*2,0,.64,.1,3.2,.1,'#dfe3e6');
 for(const[x,a]of[[43,PI/2],[-43,-PI/2]])bx(p,x-.3,x+.3,4.1,10.6,-.9,14,V)},
 (p,L)=>{chao(L,-43,43,-3,.6,(i,j)=>(i+j)%2?'#b9b6ad':'#c3c0b7');for(const x of[-38,-24,-12,12,24,38])palm(p,x,-2.2,6.5)},0,/Faculdades Alfa|Col[eé]gio Alfa/i);

// 14. UNIVERSO: torre cinza com gomos de vidro azul, frisos vermelhos e o nome em letras brancas de cima a baixo
nova('universo','UNIVERSO',-164,992,.99,-.13,[[-30,-3,30,92]],O([-9,9,0,25],[-27,27,25,90]),(p,L)=>{const G='#8c8f95',V='#c8352e',A='#1f3f63',n=7,h=3.5,H=n*h;
 bx(p,-9,9,0,H+1.5,0,26,G);laje(p,-9,9,H+1.5,0,26,'#77797c',G);bx(p,-27,27,0,H-3,25,90,'#9a948c');laje(p,-27,27,H-3,25,90,'#3c4654','#9a948c');solar(L,-24,24,40,62,H-2.1,16);solar(L,-24,24,65,87,H-2.1,16);bx(p,-7,7,H-3,H+2,30,38,'#cbbfa3');
 for(const s of[-1,1])for(const z of[5,13,21]){for(let f=0;f<n;f++){p.cl(s*9,f*h+.6,z,3,h-.7,A,{n:18});p.cl(s*9,f*h,z,3.12,.6,G,{n:18});p.cl(s*9,f*h+.5,z,3.16,.14,V,{n:18})}p.cl(s*9,H,z,3.12,.8,G,{n:18})}
 for(let f=0;f<=n;f++)bx(p,-9.1,9.1,f*h+.5,f*h+.66,-.1,.1,V);for(let f=1;f<n;f++)for(const s of[-1,1])jz(p,s<0?-8.4:4,s<0?-4:8.4,1,f*h+1.1,3.6,1.8,0,A);bx(p,-2.4,2.4,3.6,H+1.4,-.35,.1,'#70747b');'UNIVERSO'.split('').forEach((c,i)=>lt(L,c,0,H-1.3-i*2.55,-.42,2.5,2,'#ffffff'));
 for(let f=0;f<6;f++){jx(p,27,89,18,f*3.4+1,2.4,1.6,27,A);jx(p,27,89,18,f*3.4+1,2.4,1.6,-27,A);jz(p,-26,26,15,f*3.4+1,2.4,1.6,90.14,A);for(const s of[-1,1])jz(p,s<0?-26:13.5,s<0?-13.5:26,4,f*3.4+1,2.3,1.6,25,A)}for(let f=1;f<6;f++)bx(p,-27.1,27.1,f*3.4+.3,f*3.4+.45,24.9,90.1,V);
 bx(p,-6,6,3.1,3.6,-4,.1,V);for(const x of[-5.5,5.5])p.cl(x,0,-3.6,.25,3.1,'#d9dcdd');bx(p,-4,4,0,2.9,-.2,.1,'#1a242c')},
 (p,L)=>{chao(L,-28,28,-2.8,-.1,'#cfc9bb');chao(L,-28,-13,0,24,'#c9b28a');chao(L,13,28,0,24,'#c9b28a');for(const x of[-24,-17,17,24])palm(p,x,3,7)},0,/^UNIVERSO$/);

// 16. Cambury (Setor Sol Nascente): bloco branco de quatro andares, portal branco, totem alto e muro azul e amarelo
nova('cambury','Faculdade Cambury',-3958.4,541.9,.14,.99,[[-21,-3,21,48]],O([-19.5,19.5,0,46]),(p,L)=>{const A='#1c4f9c',Y='#f2c230';
 pr(p,-19.5,19.5,0,46,4,{c:'#f4f3ef',m:3.2,lw:2.6,lh:1.5,t:'#d8d6ce',fx:'#dfe3e6'});bx(p,-12,16,12,16.4,-.5,.3,'#f6f6f3');lt(L,'FACULDADE CAMBURY',2,13,-.56,26,2.1,A);
 bx(p,-5,-4,0,7.4,-3.3,.2,'#ffffff');bx(p,6,7,0,7.4,-3.3,.2,'#ffffff');bx(p,-5,7,6.2,7.4,-3.3,.2,'#ffffff');lt(L,'CAMBURY',1,6.4,-3.36,8,.9,A);bx(p,-4,6,0,3.4,-.25,.1,'#22303a');bx(p,-19.6,-5,0,3.2,-.3,.1,A);bx(p,7,19.6,0,3.2,-.3,.1,Y)},
 (p,L)=>{const A='#1c4f9c';chao(L,-19,19,-4,-.2,'#cfc9bb');p.cx(-13,-.3,-2.4,3,14.5,.9,'#ffffff');p.cx(-13,11,-2.4,3.1,2.8,1,A);lt(L,'CAMBURY',-13,12,-2.96,2.7,.7,'#ffffff');for(let i=0;i<7;i++)lt(L,'CAMBURY'[i],-13,9.4-i*1.25,-2.9,1,1,A);for(const x of[11,16])palm(p,x,-2.4,6)},0,/Cambury/i);

// 15. UniAraguaia Centro: base com faixa verde e laranja e a torre listrada de branco e preto
nova('uniaraguaia','UniAraguaia',-487.6,636.6,.36,.93,[[-25,-3,21,20]],O([-23,18.5,0,18]),(p,L)=>{const V='#12824a',LJ='#ee7d1f',E='#26313a';
 bx(p,-23,18.5,0,10.5,.4,18,W);laje(p,-23,18.5,10.5,.4,18,'#d8d6ce');for(const y of[4.3,7.6])jz(p,-22,18,14,y,2.5,1.9,.4,E,'#dfe3e6');bx(p,-22,18,.2,3.2,.2,.5,E);for(let i=0;i<=14;i++)p.cx(-22+i*2.85,.2,.14,.1,3,.1,'#cfd5d8');bx(p,-23.2,18.7,3.3,4,-.9,.6,V);bx(p,-23.2,18.7,3.1,3.3,-.95,.6,LJ);
 bx(p,-9,9,7.2,11.6,-.5,.5,V);lt(L,'UniAraguaia',0,8.1,-.56,15.5,2.4,'#ffffff');bx(p,-9,9,6.9,7.2,-.55,.5,LJ);
 bx(p,-15,15,11,74,2,18,'#f4f3ee');for(let f=0;f<18;f++){const y=12+f*3.4;bx(p,-13.5,13.5,y,y+1.8,1.9,18.1,E);bx(p,-15.1,15.1,y,y+1.8,5,15,E)}for(const x of[-4.5,4.5])bx(p,x-.5,x+.5,11,74,1.7,18.3,'#f4f3ee');bx(p,-15.2,15.2,73,75,1.8,18.2,'#f4f3ee');bx(p,-5,5,75,79,8,16,'#dcdad2')},
 (p,L)=>{chao(L,-23,18,-2.6,.2,'#c8c3b7');for(const x of[-18,-10,10,16])palm(p,x,-1.8,5.5)},1,/UniAraguaia/i);
globalThis.KFA={O,faz,nova,troca,pr,arco,solar,vagas};
}
