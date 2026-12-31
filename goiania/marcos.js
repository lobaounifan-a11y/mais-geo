// Construções marcantes, com o contorno real: shoppings (telhado, claraboia, entradas e letreiro), Rodoviária, Passeio das Águas e Havan com a estátua.
// Tamanho e posição vêm do OpenStreetMap. Cores e detalhes seguem fotos ou são aproximados.
const SHOPS={
 'Araguaia Shopping':{h:13,cor:'#ece9e1',c2:'#2f78c4',n:'Araguaia Shopping'},
 'Passeio das Águas Shopping':{h:13.5,cor:'#d9cdb8',c2:'#2f97a8',n:'Passeio das Águas',ent:[[-2230,-5575]]},
 'Flamboyant Shopping Center':{h:14,cor:'#ebe4d6',c2:'#9c2626',n:'Flamboyant'},
 'Goiânia Shopping':{h:16,cor:'#e9e2d2',c2:'#7a3f9b'},'Buriti Shopping':{h:13,cor:'#ece6d8',c2:'#1f8a55'},
 'Shopping Bougainville':{h:16,cor:'#efe3da',c2:'#c04f8a'},'Shopping Cerrado':{h:13,cor:'#e2d6c0',c2:'#d07a26'},'Portal Shopping Norte':{h:9,cor:'#e8e2d6',c2:'#1d57b5'}};
const lados_=p=>{let A=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];A+=a[0]*b[1]-b[0]*a[1]});const s=A>0?1:-1;return p.map((a,i)=>{const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])||.01,nx=s*(b[1]-a[1])/l,nz=-s*(b[0]-a[0])/l;return{a,b,l,x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,nx,nz,g:Math.atan2(nx,nz)}})};
const dentro_=(x,z,p)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!=(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])d=!d;return d};
const fundo_=(x,z,p,m)=>dentro_(x,z,p)&&[[m,0],[-m,0],[0,m],[0,-m]].every(([a,b])=>dentro_(x+a,z+b,p));
// letreiro de fachada: x,z do lugar e lado para onde olha
const letra_=(b,x,z,y,a,n,h,c,f=null)=>b.pl.push({x,z,y,a,w:n.length*h*.56,h,n,f,c,longe:1});
const onibus_=(p,x,z,cor,ry)=>{const q=(u,v)=>[x+u*Math.cos(ry)+v*Math.sin(ry),z-u*Math.sin(ry)+v*Math.cos(ry)],c=(u,v,y,w,h,d,k)=>{const[X,Z]=q(u,v);p.cx(X,y,Z,w,h,d,k,{ry})};c(0,0,.5,2.5,3,12,cor);c(0,0,1.9,2.56,1.1,10.6,'#20262e');c(0,6.02,1.5,2.2,1.7,.06,'#20262e');for(const v of[-4,3.6])c(0,v,0,2.4,1,1,'#15171a')};
function vesteShopping(b,lo,p,nome,H,obs,caixa,ruaD,obb){const s=SHOPS[nome]||{cor:'#e9e4d8',c2:'#c8452c'},P=lo('p'),E=lados_(p),n=s.n||nome||'Shopping',big=E.reduce((a,e)=>a+e.l,0)>330;
 // paredes: base escura, faixa colorida em cima, pilares e painéis
 for(const e of E){if(e.l<1)continue;const q=pecas(P,mat(e.x,0,e.z,{ry:e.g}));q.cx(0,0,.1,e.l,1.1,.3,'#8d8a83');q.cx(0,H-1.6,.18,e.l+.3,1.5,.5,s.c2);q.cx(0,H-.1,.05,e.l+.3,.9,.6,'#f3f1ea');
  const m=Math.floor(e.l/11);for(let i=1;i<m;i++)q.cx(-e.l/2+e.l*i/m,0,.25,.8,H-1.6,.6,'#cfc8ba');if(e.l>26)for(let i=0;i<m;i++)if(i%3==1)q.cx(-e.l/2+e.l*(i+.5)/m,H*.36,.2,Math.min(8,e.l/m-2.4),H*.34,.25,['#46607a','#b9a98a','#7c8f7a'][(i>>1)%3])}
 // telhado: claraboias no eixo e aparelhos de ar
 const o=obb(p),R=(u,v)=>[o.x+u*o.c+v*o.s,o.z-u*o.s+v*o.c],a=Math.atan2(o.s,o.c),q=pecas(P);let k=0;
 for(let u=-o.w+9;u<o.w-8;u+=9){const v=[];for(let t=-o.d+3;t<o.d;t+=3)if(fundo_(...R(u,t),p,7))v.push(t);if(!v.length)continue;const c=v[v.length>>1],[x,z]=R(u,c);if(k%5!=4){q.cx(x,H,z,8.6,1.2,6.4,'#dfe4e4',{ry:a});q.cx(x,H+1.2,z,8.2,1.1,3.6,'#5f8ea3',{ry:a})}
  if(k++%2==0)for(const t of[v[0]+4,v[v.length-1]-4,v[Math.floor(v.length*.25)],v[Math.floor(v.length*.75)]]){if(Math.abs(t-c)<8)continue;const[X,Z]=R(u,t);if(!fundo_(X,Z,p,3))continue;q.cx(X,H,Z,3.4,1.9,2.4,'#aeb3b5',{ry:a});q.cl(X,H+1.9,Z,.8,.2,'#4a4f52',{n:8})}}
 // entradas: pórtico, vidro, marquise e nome
 const en=[],ent=(x,z,g,W,h,nm)=>{if(en.some(v=>Math.hypot(v[0]-x,v[1]-z)<55))return;en.push([x,z]);const m=pecas(P,mat(x,0,z,{ry:g}));for(const u of[-1,1])m.cx(u*(W/2-.8),0,2.2,1.6,h,5,s.c2);m.cx(0,h-3.4,2.2,W,3.4,5.2,'#f3f1ea');m.cx(0,0,1.4,W-3.2,h-3.4,2.6,'#6d9db0');for(let u=-W/2+4;u<W/2-3;u+=3)m.cx(u,0,2.75,.18,h-3.4,.12,'#e8ecec');m.cx(0,3.5,3.4,W-3.2,.3,3.6,'#e8ecec');m.cx(0,0,2.8,5,3,.1,'#22333c');const y=h-1.7;letra_(b,x+Math.sin(g)*4.86,z+Math.cos(g)*4.86,y,g,nm,Math.min(2.6,(W-2)/nm.length/.56),s.c2);const c=caixa(x+Math.sin(g)*2.4,z+Math.cos(g)*2.4,W,5,g);c.h=h;obs(c)};
 if(nome=='Araguaia Shopping')rodoviaria_(b,P,E,H,obs,caixa);if(nome.startsWith('Passeio das Águas'))passeio_(b,P,H,obs,caixa);
 E.filter(e=>e.l>13&&!(nome=='Araguaia Shopping'&&e.nx<-.8)&&!(nome.startsWith('Passeio')&&e.nz>.6&&e.x<-2290)).map(e=>[Math.min(e.l,70)-ruaD(e.x+e.nx*4,e.z+e.nz*4)*.5-(dentro_(e.x+e.nx*9,e.z+e.nz*9,p)?99:0),e]).filter(v=>v[0]>-25).sort((a,b)=>b[0]-a[0]).slice(0,big?4:2).forEach(([,e],i)=>ent(e.x,e.z,e.g,Math.min(e.l-1,i?18:26),H+(i?1.5:3.5),n))}
// Terminal Rodoviário: faixa branca comprida sobre as plataformas, pilares azuis e ônibus embaixo (lado da Avenida Goiás)
function rodoviaria_(b,P,E,H,obs,caixa){const e=E.filter(e=>e.nx<-.8).sort((a,b)=>b.l-a.l)[0];if(!e)return;const q=pecas(P,mat(e.x,0,e.z,{ry:e.g})),W=e.l-6,D=17,f=(u,v)=>[e.x+u*Math.cos(e.g)+v*Math.sin(e.g),e.z-u*Math.sin(e.g)+v*Math.cos(e.g)];
 q.cx(0,0,.5,W,6.2,.5,'#3a3f45');q.cx(0,2.6,.8,W,.5,.2,'#e8a21a');q.cx(0,6.2,D/2,W,.6,D,'#8b8f92');q.cx(0,6.6,D-.6,W+2,5.6,1.4,'#f1efe9');q.cx(0,12.1,D/2,W+2,.4,D+.6,'#c9cbc9');q.cx(0,-.05,19,W,.12,37,'#77787a');q.cx(0,-.05,42,W,.16,9,'#6f9a4c');
 const n=6;for(let i=0;i<=n;i++){const u=-W/2+W*i/n;q.cl(u,0,D+.2,2.1,14.4,'#2f78c4',{n:4,r2:.55,ry:Math.PI/4});for(const k of[-1,1])if(u+k*5>-W/2&&u+k*5<W/2)q.ca([u+k*1.2,3.2,D-.8],[u+k*6.5,6.7,D-.8],.75,'#f1efe9');const[x,z]=f(u,D+.2),c=caixa(x,z,3.4,3.4,e.g);c.h=15;obs(c)}
 const K=['#1f4f96','#d8552b','#f1f1ee','#2b7a5c','#b3262c','#5b7fa8'];let j=0;for(let u=-W/2+9;u<W/2-6;u+=6.2){if(Math.abs((u+W/2)%(W/n)-W/n/2)>W/n/2-4)continue;q.cx(u+3.1,.1,7,1.2,.25,12,'#e0b13a');if(j++%4==3)continue;onibus_(q,u,8.6,K[j%6],0);const[x,z]=f(u,8.6),c=caixa(x,z,2.6,12.4,e.g);c.h=3.6;obs(c)}
 const[x,z]=f(-W/12,D+.16);letra_(b,x,z,9.4,e.g,'Terminal Rodoviário Goiânia',2.2,'#24407e')}
// Passeio das Águas: pórtico de 130 m por 12 m com o nome e duas marquises de vidro de 12 m
function passeio_(b,P,H,obs,caixa){const A=[-2417,-5458],B=[-2300,-5517],l=130,a=Math.atan2(.45,.893),x=(A[0]+B[0])/2+4.5,z=(A[1]+B[1])/2+9,q=pecas(P,mat(x,0,z,{ry:a})),f=(u,v)=>[x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a)];
 q.cx(0,9.4,0,l,2.6,2.4,'#f4f2ec');q.cx(0,9.1,0,l,.35,2.6,'#2f97a8');for(let i=0;i<=8;i++){const u=-l/2+1+(l-2)*i/8;q.cx(u,0,0,1.4,9.4,1.8,'#f4f2ec');const[X,Z]=f(u,0),c=caixa(X,Z,2,2.4,a);c.h=12;obs(c)}
 for(const u of[-32,32]){q.cx(u,11.2,-6,24,.4,16,'#8fc0cc');q.cx(u,0,-11,20,11.2,2,'#6d9db0');for(let i=-3;i<=3;i++){q.cx(u+i*3.3,0,-9.9,.2,11.2,.2,'#eef2f2');q.cx(u+i*3.8,11.6,-6,.18,.3,16,'#eef2f2')}q.cx(u,0,-9.85,5,3,.1,'#22333c')}
 letra_(b,...f(0,1.35),10.7,a,'Passeio das Águas Shopping',2.2,'#2f97a8');
 q.cx(0,.03,5,l,.12,8,'#cfc9bb');for(let i=-7;i<=7;i++)if(i%2){q.cl(i*8.4,0,5.5,.22,6,'#8a6b4a',{n:7});q.co(i*8.4,6.6,5.5,2.3,1.6,'#4f8a3c',{n:7})}}
// Havan: colunas brancas, frontão e vidro azul; a réplica da estátua fica na esquina
function havan_(b,lo,p,H,obs,caixa){const P=lo('p'),E=lados_(p),e=E.reduce((a,c)=>c.nz<a.nz?c:a),q=pecas(P,mat(e.x,0,e.z,{ry:e.g})),W=e.l,f=(u,v)=>[e.x+u*Math.cos(e.g)+v*Math.sin(e.g),e.z-u*Math.sin(e.g)+v*Math.cos(e.g)],B='#f6f5f1',Z='#2a5fa0';
 for(const s of E){const m=pecas(P,mat(s.x,0,s.z,{ry:s.g}));m.cx(0,H-1.8,.2,s.l+.5,2.2,.7,B);m.cx(0,H+.3,.2,s.l+1,.5,1.2,'#e2e0d9');if(s!=e)for(let u=-s.l/2+6;u<s.l/2-3;u+=12)m.cx(u,0,.2,1,H-1.8,.5,B)}
 q.cx(0,.6,.12,W-3,H-2.4,.25,Z);for(let u=-W/2+3;u<=W/2-2;u+=3)q.cx(u,.6,.3,.16,H-2.4,.12,B);for(const y of[3.4,6.2])q.cx(0,y,.3,W-3,.16,.12,B);
 q.cx(0,H-1.8,3.4,W,2.2,6.6,B);q.cx(0,H+.4,3.4,W+1.2,.5,7.8,'#e2e0d9');q.cx(0,0,3.4,W,.25,7,'#d9d6cd');const n=Math.round(W/8);for(let i=0;i<=n;i++){const u=-W/2+1+(W-2)*i/n;q.cl(u,.25,5.8,.62,H-2.05,B,{n:14});q.cx(u,.25,5.8,1.7,.5,1.7,B);q.cx(u,H-2.4,5.8,1.7,.6,1.7,B);const[X,Y]=f(u,5.8),c=caixa(X,Y,1.7,1.7,e.g);c.h=H;obs(c)}
 // frontão triangular
 const F=34,h=6.4;for(const v of[7,-2]){const g=(u,y)=>{const[X,Y]=f(u,v);return[X,H+.9+y,Y]};P.quad(...(v>0?[g(-F/2,0),g(F/2,0),g(0,h),g(0,h)]:[g(F/2,0),g(-F/2,0),g(0,h),g(0,h)]),[Math.sin(e.g)*Math.sign(v),0,Math.cos(e.g)*Math.sign(v)],B)}
 for(const k of[-1,1])q.cx(k*F/4,H+.9+h/2-.2,2.5,Math.hypot(F/2,h)+.8,.6,10.4,'#e2e0d9',{rz:-k*Math.atan2(h,F/2)});
 letra_(b,...f(0,7.08),H+3,e.g,'HAVAN',3.2,'#1d4f9c');
 const R=pecas(P);for(let i=-3;i<=3;i++)for(let j=1;j<=3;j++){const[X,Y]=f(i*13,-j*18);R.cx(X,H,Y,3.4,1.8,2.4,'#aeb3b5',{ry:e.g})}}
// réplica da Estátua da Liberdade: pedestal claro e estátua verde, quase 40 m no total
function liberdade_(P,x,z,a){const k=1.0,q=pecas(P,mat(x,0,z,{ry:a})),B='#d8c3aa',B2='#c9b196',G='#74ab93',G2='#639a83',G3='#86bba3';
 const tr=(y,r0,r1,h,c)=>q.cl(0,y,0,r0*Math.SQRT2,h,c,{n:4,r2:r1*Math.SQRT2,ry:Math.PI/4});
 tr(0,6.2,5.6,3.6,B);tr(3.6,5.9,5.9,.5,B2);tr(4.1,5,4.7,2.6,B);tr(6.7,5.1,5.1,.4,B2);tr(7.1,4.4,4.1,5.2,B);for(let s=0;s<4;s++){const g=pecas(P,mat(x,0,z,{ry:a+s*Math.PI/2}));for(const u of[-1.9,0,1.9]){g.cx(u,8,4.2,1.1,3,.3,'#5b4a3c');g.cl(u,11-.55,4.2,.55,.3,'#5b4a3c',{n:10,rx:Math.PI/2})}for(const u of[-3.6,3.6])g.cx(u,7.1,3.9,1,5.2,.9,B2)}
 tr(12.3,5,5,.7,B2);tr(13,4.2,4.2,.8,B);tr(13.8,3.4,3.2,.6,B2);
 // manto com dobras
 const y=14.4;q.cl(0,y,0,2.9,7,G,{n:14,r2:2.25,s:[1,1,.86]});q.cl(0,y+7,0,2.25,4.6,G,{n:14,r2:1.75,s:[1,1,.84]});for(let i=0;i<14;i++){const t=i/14*Math.PI*2,c=Math.cos(t),s=Math.sin(t);q.ca([c*2.85,y,s*2.5],[c*(1.95+.15*(i%2)),y+8.6,s*1.7],.26,i%2?G2:G3,.16)}
 q.ca([-2,y+4,1.9],[1.7,y+10.8,1.2],.55,G3,.5);q.ca([-2.2,y+2.6,1.7],[1.9,y+8.4,1.5],.42,G2,.4);q.bo(0,y+11.4,0,1.85,G,{s:[1.06,.72,.78]});
 // braço direito com a tocha
 q.ca([-1.4,y+11.6,0],[-2.5,y+15,.2],.78,G,.56);q.ca([-2.5,y+15,.2],[-2.6,y+18.4,.3],.56,G,.38);q.cl(-2.6,y+18.3,.3,.24,1.5,G2,{n:8,r2:.34});q.cl(-2.6,y+19.8,.3,.8,.35,G2,{n:12});q.co(-2.6,y+21,.3,.52,1.9,'#f0b93a',{n:8});q.bo(-2.6,y+20.5,.3,.5,'#f5cf5a');
 // braço esquerdo com a tábua
 q.ca([1.5,y+11.2,.1],[2.5,y+8.6,.7],.72,G,.6);q.ca([2.5,y+8.6,.7],[1.8,y+8.5,2],.55,G,.4);q.cx(2.3,y+7.7,1.8,1.7,2.9,.45,G2,{rz:-.16,ry:.35});
 // cabeça e coroa
 q.cl(0,y+12.2,0,.62,1,G,{n:10});q.bo(0,y+13.9,.08,.98,G3,{s:[.86,1.16,.95]});q.bo(0,y+14.1,-.35,1,G2,{s:[.95,1.05,.85]});q.cx(0,y+13.8,1,.2,.42,.22,G3);q.cl(0,y+14.5,.05,1.08,.42,G2,{n:14,r2:1.18});for(let i=-3;i<=3;i++){const t=i*.42;q.ca([Math.sin(t)*1.05,y+14.8,Math.cos(t)*.25],[Math.sin(t)*2.5,y+14.9+Math.cos(t)*1.75,Math.cos(t)*.5],.13,G3,.03)}
 return y+22}
