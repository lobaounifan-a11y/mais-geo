// O Lobinho e o Velho Rocha são os principais: estes são coadjuvantes, menores, e só existem no sobrevoo (nunca nos carros).
// Quem voa além do Lobinho e do Velho Rocha: cinco bichos do Cerrado e o Tigrão do Vila Nova, cada um com o seu jeito de voar. Olham para -z e pisam em y=0.
// c: código que vai para os amigos (veja amigos.js)
const PERSONAGENS=[
{id:'arara',n:'Arara',d:'Voa batendo as próprias asas',oi:'Arara na área! Deixa que eu conheço esse céu!'},
{id:'tigrao',n:'Tigrão do Vila',d:'Voa de chuteira a jato, com o uniforme do Vila Nova',oi:'Aqui é Vila Nova! Segura o Tigrão!'},
{id:'capivara',n:'Capivara',d:'Voa de asa-delta, na maior calma',oi:'Calma, sem pressa… a vista daqui é linda.'},
{id:'tamandua',n:'Tamanduá',d:'Voa com uma hélice nas costas',oi:'Hélice ligada! Segura meu abraço, Goiânia!'},
{id:'tatu',n:'Tatu',d:'Voa de chapéu-helicóptero',oi:'Cansei de cavar buraco. Agora eu voo!'},
{id:'ema',n:'Ema',d:'Não voa, então pegou um foguete',oi:'Ema não voa? Olha só este foguete!'}];
function personagem3D(id){const{sin,cos,PI,abs,min}=Math,g=new T.Group(),b=new T.Group(),cab=new T.Group(),ap=new T.Group();g.add(b,ap);b.add(cab);
 const faz=(pai,f,m)=>{const L=new Lote();f(pecas(L));const o=malha(L,m);pai.add(o);return o},eixo=(x,y,z,f,pai=b)=>{const o=new T.Group();o.position.set(x,y,z);faz(o,f);pai.add(o);return o};
 const PR='#1d1822',olho=(p,x,y,z,r=.1)=>{for(const k of[-1,1]){p.bo(k*x,y,z,r,'#fff',{s:[1,1.12,.55]});p.bo(k*x*.95,y,z-r*.5,r*.55,PR,{s:[1,1.1,.5]});p.bo(k*x*.95-.02,y+r*.35,z-r*.78,r*.17,'#fff')}};
 // listras de tigre: risquinhos que acompanham a curva de um ovo. Cada uma vai de [ângulo, altura] a [ângulo, altura]
 const lista=(p,c,r,s,cor,t,l)=>{const q=(a,h)=>{const e=Math.sqrt(1-h*h);return[c[0]+r*s[0]*e*sin(a),c[1]+r*s[1]*h,c[2]+r*s[2]*e*cos(a)]};for(const[a,h,b_,i]of l)for(let k=0;k<5;k++){const f=u=>q(a+(b_-a)*u,h+(i-h)*u),g=u=>t*(1-u*.85);p.ca(f(k/5),f((k+1)/5),g(k/5),cor,g((k+1)/5))}};
 const pernas=(x,h,z,r,cor,pe)=>[-1,1].map(k=>eixo(k*x,h,z,p=>{p.ca([0,.06,0],[0,-h+.1,0],r,cor,r*.85);p.bo(0,-h+.08,-.07,r*1.25,pe,{s:[1,.65,1.5]})}));
 const bracos=(x,y,c,r,cor,mao,f)=>[-1,1].map(k=>eixo(k*x,y,0,p=>{p.ca([0,0,0],[k*.05,-c,0],r,cor,r*.85);p.bo(k*.05,-c,0,r*1.25,mao);f?.(p,k,-c)}));
 const gira=(x,y,z,f,pai=ap)=>eixo(x,y,z,f,pai),fogo=(r,h,x,y,z)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,10).rotateX(PI/2).translate(0,0,h/2),new T.MeshBasicMaterial({color:'#ff9a2e',transparent:true,opacity:.88,depthWrite:false,blending:T.AdditiveBlending,side:2,fog:false}));m.position.set(x,y,z);ap.add(m);return m};
 let pe=[],br=[],deita=0,olha=0,bra=PI,voo=()=>{},chao=()=>{},y0=-.8,yc=1.15,solo=()=>{},altura=1.25;
 if(id=='tigrao'){const A='#f0912b',CR='#fff3dd',M='#2a1a12',V_='#d3121f',B='#ffffff';yc=1.15;deita=-1.15;olha=.95;
  faz(b,p=>{p.bo(0,.86,0,.38,V_,{s:[1,1.1,.88],n:20,m:14});p.bo(0,.55,0,.365,B,{s:[1,.72,.9],n:20,m:12});p.an(0,1.17,0,.2,.045,B,{rx:PI/2,n:20});for(const k of[-1,1])p.ca([k*.362,.62,.03],[k*.3,.42,.03],.03,V_)});
  // camisa: nome e número nas costas, nome no peito. O escudo oficial não é copiado
  const pano=(t,w,h,x,y,z,ry,rx,cor='#ffffff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h,10,1),new T.MeshBasicMaterial({map:letreiro(t,w,h,cor,null,null,t.length<3?250:120),transparent:true,polygonOffset:true,polygonOffsetFactor:-2})),P=m.geometry.attributes.position;for(let i=0;i<P.count;i++){const u=P.getX(i);P.setZ(i,-u*u*1.35)}m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');b.add(m);return m};
  pano('VILA NOVA',.5,.13,0,1.06,.325,0,-.5);pano('10',.34,.3,0,.85,.345,0,0);pano('VILA NOVA',.44,.12,0,.93,-.345,PI,-.12);
  faz(cab,p=>{p.bo(0,.32,0,.46,A,{s:[1.08,.95,.95],n:22,m:16});for(const k of[-1,1]){p.bo(k*.36,.68,.02,.16,A,{s:[1,1,.6]});p.bo(k*.36,.68,-.05,.1,CR,{s:[1,1,.5]});p.bo(k*.37,.74,.08,.1,M,{s:[1,.8,.5]});p.bo(k*.13,.18,-.42,.16,CR,{s:[1.05,.85,.8]});p.bo(k*.36,.2,-.24,.17,CR,{s:[.8,1.1,.8]});for(const h of[.15,.22])p.ca([k*.22,h,-.5],[k*.47,h+(h-.18),-.42],.01,M);p.bo(k*.2,.53,-.335,.1,CR,{s:[1,.8,.6]});p.co(k*.09,.06,-.5,.028,.09,B,{rx:PI});p.ca([k*.1,.6,-.4],[k*.3,.66,-.33],.032,M,.02)}p.bo(0,.28,-.545,.085,'#c4485a',{s:[1.3,.8,.7]});p.bo(0,.06,-.42,.1,'#7a1232',{s:[1.25,.5,.6]});olho(p,.19,.41,-.395,.115);
   const L=[[PI,.66,PI,.98]];for(const k of[-1,1])L.push([PI+k*.3,.72,PI+k*.55,.95],[k*1.75,.45,k*2.35,.42],[k*1.7,.18,k*2.3,.1],[k*1.75,-.12,k*2.3,-.22],[k*.02,.5,k*.75,.62],[k*.02,.15,k*.7,.24],[k*.02,-.2,k*.6,-.16]);lista(p,[0,.32,0],.465,[1.08,.95,.95],M,.05,L)});
  pe=pernas(.18,.46,0,.13,A,M);pe.forEach(m=>faz(m,p=>{p.cl(0,-.14,0,.175,.17,B,{r2:.17});p.cl(0,-.4,0,.142,.16,V_);p.cl(0,-.28,0,.146,.035,B);p.bo(0,-.44,-.05,.15,'#fff',{s:[1.04,.18,1.5]})}));
  br=bracos(.34,1.04,.5,.1,A,CR);br.forEach((m,i)=>faz(m,p=>{const k=i?1:-1;p.bo(0,0,0,.15,V_);p.ca([0,0,0],[k*.022,-.2,0],.145,V_,.14);p.ca([k*.02,-.19,0],[k*.024,-.23,0],.146,B);for(const y of[-.3,-.38])p.an(k*.04,y,0,.093,.018,M,{rx:PI/2,n:12})}));
  const ra=eixo(0,.5,.28,p=>{const q=[[0,0,0],[0,-.16,.22],[0,-.13,.42],[0,.06,.58],[0,.28,.62],[0,.42,.56]];for(let i=0;i<5;i++)p.ca(q[i],q[i+1],.065,i%2?M:A);for(const[i,v]of q.entries())p.bo(...v,.066,i>3?M:A)});
  const fo=pe.map(m=>{const f=new T.Mesh(new T.ConeGeometry(.12,.8,10).rotateX(PI).translate(0,-.4,0),new T.MeshBasicMaterial({color:'#ff9a2e',transparent:true,opacity:.88,depthWrite:false,blending:T.AdditiveBlending,side:2,fog:false}));f.position.y=-.46;m.add(f);return f});
  voo=(t,v)=>{fo.forEach((f,k)=>{f.visible=true;f.scale.y=.7+v/60+sin(t*41+k*2)*.22});ra.rotation.set(1.25,sin(t*3)*.35,0)};solo=(t,v)=>{fo.forEach(f=>f.visible=false);ra.rotation.set(0,sin(t*2)*.4,0)}}
 else if(id=='arara'){const A='#1b6fd0',E='#1552a8',Y='#ffc21a';yc=1.02;deita=-1.12;olha=1;altura=1.1;
  faz(b,p=>{p.bo(0,.72,.03,.36,A,{s:[.95,1.25,.9],n:18,m:14});p.bo(0,.7,-.07,.32,Y,{s:[.9,1.25,.85],n:18,m:14});for(const[x,c,l]of[[0,A,1.05],[-.11,E,.85],[.11,E,.85],[-.05,Y,.7],[.05,Y,.7]])p.bo(x,.35-l/2,.3+l*.13,.5,c,{s:[.16,l,.07],rx:-.25})});
  faz(cab,p=>{p.bo(0,.3,0,.4,A,{s:[1,1,.98],n:20,m:14});p.bo(0,.44,-.14,.3,'#4fae4a',{s:[1,.75,.9]});for(const k of[-1,1]){p.bo(k*.19,.27,-.21,.2,'#fff',{s:[.95,1,.9]});for(let i=0;i<3;i++)p.cx(k*.23,.15+i*.07,-.375,.11,.016,.05,PR,{ry:k*.6})}p.bo(0,.08,-.2,.25,Y,{s:[1,.6,.9]});p.bo(0,.28,-.42,.17,PR,{s:[.8,1,1]});p.co(0,.1,-.52,.12,.34,PR,{rx:PI-.25,s:[.85,1,1]});p.bo(0,.12,-.36,.1,'#3a3540');olho(p,.2,.36,-.36,.085)});
  pe=pernas(.15,.3,-.02,.055,'#4a4550','#3a3540');
  const as=[-1,1].map(k=>eixo(k*.28,.98,.08,p=>{for(const[z,c,f]of[[.035,A,1],[-.03,Y,.94]]){p.bo(k*.5,-.14,z,.5,c,{s:[1.15*f,.5*f,.09]});for(let i=0;i<6;i++)p.bo(k*(.35+i*.17),-.38-(i>3?(3-i)*.07:0),z+.012,.3,i%2?(z>0?E:'#f2a900'):c,{s:[.3,1.15*f,.1],rz:k*(.1+i*.13)})}}));
  voo=(t,v)=>{const f=sin(t*(v>60?13:8));as.forEach((a,i)=>{const k=i?1:-1;a.rotation.set(0,k*(f*.62-.1),0);a.scale.set(1.15,1.15,1.15)});b.position.y=y0-f*.09};solo=(t,v)=>as.forEach((a,i)=>{const k=i?1:-1;a.rotation.set(.1,-k*1.25,-k*1.05+sin(t*9)*.05*min(1,abs(v)));a.scale.set(.78,.9,.9)})}
 else if(id=='capivara'){const A='#a06c3c',E='#7f5129',CR='#c6935c';yc=1.08;deita=-1.25;olha=1.05;
  faz(b,p=>{p.bo(0,.74,0,.43,A,{s:[1,1.12,.95],n:18,m:14});p.bo(0,.68,-.13,.34,CR,{s:[.9,1.05,.85]});p.bo(0,.42,.38,.08,E)});
  faz(cab,p=>{p.bo(0,.3,0,.42,A,{s:[1,.92,1.05],n:20,m:14});p.bo(0,.2,-.36,.3,A,{s:[1,.85,1],n:18,m:12});p.bo(0,.22,-.58,.2,E,{s:[1.15,.8,.5]});for(const k of[-1,1]){p.bo(k*.08,.27,-.68,.035,PR);p.bo(k*.33,.64,.08,.12,E,{s:[1,1,.55]});p.bo(k*.33,.63,.03,.07,'#d99a8c',{s:[1,1,.5]});p.bo(k*.3,.45,-.27,.095,'#fff',{s:[.8,1,.8]});p.bo(k*.325,.44,-.33,.055,PR,{s:[.8,1,.6]});p.bo(k*.3,.495,-.275,.1,E,{s:[.9,.62,.9]})}p.cx(0,.05,-.6,.14,.07,.05,'#fff');p.ca([-.16,.1,-.6],[.16,.1,-.6],.018,PR);
   p.bo(0,.83,.02,.17,'#ff9416',{s:[1,.92,1]});p.cl(0,.97,.02,.018,.05,'#5a371f');p.bo(.07,1.01,.02,.07,'#4f9b3a',{s:[1.3,.25,.7]})});
  pe=pernas(.2,.4,0,.15,E,'#4d3018');br=bracos(.4,.95,.42,.11,A,'#4d3018');
  faz(ap,p=>{const L=[['#ffb90f',0],['#d8301f',1],['#1d6fe0',2],['#1f9a63',3]];for(const k of[-1,1]){p.ca([0,1.02,-1.35],[k*2.75,.98,1.05],.035,'#33384a');p.ca([0,.97,-.2],[k*.38,-.12,-.72],.025,'#33384a')}p.ca([0,1.03,-1.4],[0,.98,.95],.04,'#33384a');p.ca([-1.2,1,-.28],[1.2,1,-.28],.03,'#33384a');p.ca([-.42,-.12,-.72],[.42,-.12,-.72],.035,'#33384a');p.ca([0,.97,-.2],[0,-.5,.3],.02,'#33384a')});
  const C_=['#ffb90f','#d8301f','#ffb90f','#1d6fe0'],L=new Lote();for(const k of[-1,1])for(let i=0;i<4;i++){const P=f=>[k*2.75*f,1.03+.1*sin(f*PI),-1.35+2.4*f],Q=f=>[k*2.75*f,1.03+.07*sin(f*PI),.72+.33*f+(f>0&&f<1?.1:0)],q=[P(i/4),P((i+1)/4),Q((i+1)/4),Q(i/4)];L.quad(...q,[0,1,0],C_[i]);L.quad(...q.reverse(),[0,-1,0],C_[i])}const vela=malha(L,new T.MeshLambertMaterial({vertexColors:true,side:2}));ap.add(vela);bra=2.75;
  voo=t=>{ap.rotation.z=sin(t*1.1)*.05;cab.rotation.y=sin(t*.6)*.3}}
 else if(id=='tamandua'){const A='#6b5d52',E='#2a2422',CR='#e9dfcf';yc=1.12;deita=-.75;olha=.55;bra=2.3;
  faz(b,p=>{p.bo(0,.76,0,.38,A,{s:[1,1.2,.9],n:18,m:14});for(const k of[-1,1]){p.ca([k*.06,1.12,-.27],[k*.36,.62,-.1],.07,CR);p.ca([k*.02,1.08,-.29],[k*.33,.52,-.12],.075,E);p.ca([k*.3,1.1,.06],[k*.38,.5,.08],.075,E)}});
  faz(cab,p=>{p.bo(0,.28,.02,.31,A,{s:[1,.98,1],n:18,m:12});p.ca([0,.27,-.15],[0,.1,-.92],.21,A,.085);p.bo(0,.1,-.93,.088,E);p.ca([0,.08,-.97],[0,-.06,-1.22],.022,'#ff6b85');for(const k of[-1,1]){p.bo(k*.25,.53,.08,.1,E,{s:[1,1.1,.5]});p.bo(k*.25,.53,.05,.055,'#d99a8c',{s:[1,1.1,.5]})}olho(p,.19,.38,-.21,.085)});
  pe=pernas(.19,.44,0,.14,E,'#171314');br=bracos(.37,1,.46,.12,CR,E,(p,k,c)=>{for(const i of[-1,0,1])p.co(k*.05+i*.07,c-.16,-.03,.028,.16,'#f4ead8',{rx:PI})});
  const ra=eixo(0,.42,.28,p=>{for(const[y,z,r,c]of[[.02,.12,.2,A],[.02,.42,.3,E],[.1,.78,.34,A],[.22,1.12,.3,E],[.36,1.4,.2,A]])p.bo(0,y,z,r,c,{s:[.6,1.15,1],n:10,m:8})});
  faz(ap,p=>{p.cx(0,.0,.42,.5,.62,.26,'#1d6fe0');p.cl(0,.16,.62,.13,.3,'#4a4550',{rx:PI/2});p.an(0,.31,.78,.92,.045,'#ffb90f',{n:30});for(let i=0;i<4;i++)p.ca([0,.31,.72],[cos(i*PI/2+.78)*.92,.31+sin(i*PI/2+.78)*.92,.78],.025,'#ffb90f')});
  const he=gira(0,.31,.84,p=>{for(const k of[-1,1])p.bo(k*.42,0,0,.42,'#e9edf2',{s:[1,.2,.07],rx:k*.3});p.bo(0,0,.02,.1,'#d8301f')});
  voo=(t,v)=>{ap.position.set(0,-.12,-.42);he.rotation.z=t*(22+v*.2);ra.rotation.set(1.15,sin(t*2)*.25,0)};solo=(t,v)=>ra.rotation.set(-.1,sin(t*2)*.3,0)}
 else if(id=='tatu'){const A='#c39a68',E='#94693f',CR='#f3d3b4';yc=1;deita=-.5;olha=.35;bra=.5;altura=1.15;
  faz(b,p=>{p.bo(0,.7,-.04,.34,CR,{s:[.95,1.12,.8],n:16,m:12});p.bo(0,.72,.07,.42,A,{s:[1,1.12,.86],n:20,m:14});for(let i=-2;i<=2;i++){const h=i*.165,r=.43*Math.sqrt(1-h*h/.23);p.an(0,.72+h,.07,r,.034,E,{rx:PI/2,n:24,s:[1,.87,1]})}p.ca([0,.34,.34],[0,.08,.72],.1,A,.03);for(const u of[.2,.5,.8])p.an(0,.34-.26*u,.34+.38*u,.1-.07*u,.016,E,{rx:.6})});
  faz(cab,p=>{p.bo(0,.28,0,.34,CR,{s:[1,.95,1],n:18,m:12});p.bo(0,.36,.05,.345,A,{s:[1.03,.85,1],n:18,m:12});p.ca([0,.22,-.2],[0,.13,-.62],.19,CR,.08);p.bo(0,.13,-.64,.085,'#c4716a');for(const k of[-1,1]){p.bo(k*.24,.72,.08,.13,E,{s:[.75,1.7,.4],rz:-k*.25});p.bo(k*.24,.71,.04,.085,'#f0a3a8',{s:[.75,1.8,.4],rz:-k*.25})}olho(p,.17,.32,-.29,.1);p.cl(0,.6,.02,.2,.1,'#1d6fe0',{r2:.17});p.bo(0,.69,.02,.17,'#1d6fe0',{s:[1,.5,1]});p.cl(0,.72,.02,.025,.42,'#33384a')});
  pe=pernas(.18,.34,-.02,.12,CR,E);br=bracos(.34,.9,.36,.085,CR,E);
  const he=eixo(0,1.14,.02,p=>{for(const k of[-1,1])p.bo(k*.62,0,0,.6,k>0?'#d8301f':'#ffb90f',{s:[1,.05,.19],rx:k*.15});p.bo(0,0,0,.08,'#33384a')},cab);
  voo=(t,v)=>{he.rotation.y=t*(24+v*.2)};solo=t=>{he.rotation.y=t*1.5}}
 else{const A='#8d8478',E='#6a6157',CR='#cfc6b6';yc=1.35;deita=0;olha=0;y0=-.72;altura=1.35;
  faz(b,p=>{p.bo(0,1.1,.12,.42,A,{s:[1,.85,1.3],n:18,m:14});for(let i=0;i<7;i++)p.bo(((i%3)-1)*.2,1.12-(i>3?.16:0),.5+(i%2)*.09,.19,i%2?E:CR,{s:[.8,.8,1.2],rx:-.5});for(const k of[-1,1]){p.bo(k*.37,1.15,.16,.3,E,{s:[.35,.75,1.2]});p.bo(k*.4,1.05,.34,.22,CR,{s:[.3,.6,1.2],rx:-.3})}p.bo(0,1.2,-.3,.24,A);p.ca([0,1.2,-.36],[0,1.55,-.42],.15,E,.1)});cab.position.z=-.42;
  faz(cab,p=>{p.ca([0,.12,0],[0,.78,-.02],.11,A,.085);p.bo(0,.94,-.03,.24,A,{s:[.95,.95,1.05],n:16,m:12});p.bo(0,1.07,.04,.19,E,{s:[1,.6,1.1]});for(let i=-1;i<2;i++)p.co(i*.07,1.24,.08,.035,.2,E,{rz:-i*.35,rx:.3});p.co(0,.89,-.36,.1,.34,'#c9975a',{rx:-PI/2,s:[1.25,1,.55]});olho(p,.15,.99,-.2,.095);p.an(0,.3,0,.14,.05,'#d8301f',{rx:PI/2});p.cx(.06,.02,-.14,.12,.28,.04,'#d8301f',{rz:.15})});
  pe=[-1,1].map(k=>eixo(k*.19,.92,.12,p=>{p.bo(0,0,0,.16,A,{s:[.9,1.2,1]});p.ca([0,0,0],[0,-.44,.05],.06,'#b09a7a',.05);p.ca([0,-.44,.05],[0,-.86,-.02],.048,'#b09a7a');for(const i of[-1,0,1])p.ca([0,-.87,0],[i*.09,-.89,-.19],.03,'#8a7557')}));
  faz(ap,p=>{const o={rx:-PI/2};p.cl(0,-1.07,0,.34,2,'#eef1f5',o);p.cl(0,-.18,-.1,.352,.22,'#d8301f',{rx:-PI/2});p.co(0,-.07,-1.37,.34,.75,'#d8301f',{rx:-PI/2,n:16});p.cl(0,-.2,1.1,.24,.26,'#4a4550',{rx:-PI/2,r2:.3});for(let i=0;i<3;i++){const a=PI/2+i*PI*2/3;p.cx(cos(a)*.5,-.05+sin(a)*.5-.02,.72,.42,.05,.55,'#1d6fe0',{rz:a})}for(const k of[-1,1])p.bo(k*.33,.0,-.5,.11,'#8fdcf5',{s:[.3,1,1]})});
  const f=fogo(.24,1.7,0,-.07,1.12),f2=fogo(.13,1,0,-.07,1.12);f2.material.color.set('#fff2b0');
  voo=(t,v)=>{f.scale.set(1,1,.7+v/80+sin(t*41)*.2);f2.scale.copy(f.scale);cab.rotation.x=.12+sin(t*2)*.06;b.position.z=.05}}
 cab.position.y=yc;cab.userData={};let noChao=false;
 g.userData={cab,anda(t,v){br.forEach((a,i)=>{a.rotation.set(bra,0,0)});pe.forEach((a,i)=>a.rotation.x=id=='ema'?[-1.15,-1.15][i]:.18+sin(t*3+i*2)*.16);if(id=='ema')pe.forEach((a,i)=>a.rotation.z=(i?1:-1)*.42);b.position.y=y0;voo(t,v)},
  chao(t,v){const f=t*(6+abs(v)*.9),n=min(1,abs(v)/4);pe.forEach((m,k)=>m.rotation.set(sin(f+k*PI)*.7*n,0,0));br.forEach((m,k)=>m.rotation.set(-sin(f+k*PI)*.6*n,0,(k?1:-1)*.22));b.position.set(0,abs(sin(f))*.09*n,0);cab.rotation.y=sin(t*.7)*.3*(1-n);solo(t,v)},
  modo(p){ap.visible=!p;b.rotation.x=p?0:deita;cab.rotation.set(p?0:olha,0,0);if(p)b.position.set(0,0,0)}};
 g.userData.modo(false);g.userData.altura=altura;g.scale.setScalar(id=='ema'?.72:.88);return g}
