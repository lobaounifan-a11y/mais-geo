// Voo automático: a pessoa escolhe um endereço, uma escola ou uma loja e o personagem voa sozinho até lá, mostrando os lugares conhecidos do caminho.
// Endereços: enderecos/*.json (IBGE, feito por ferramentas/enderecos.py). Nomes: predios/nomes.json (ferramentas/nomes.py).
// Privacidade: a busca é feita aqui no aparelho. O endereço digitado nunca sai dele, e "minha casa" fica só no localStorage.
function montaPiloto(G){
const{$,el,est,LUGARES,PRE,nota,VOO}=G,{sin,cos,abs,min,max,hypot,sqrt}=Math,V=VOO.V,CASA='role-goiania-casa',cl=(x,a,b)=>min(b,max(a,x)),W=a=>Math.atan2(sin(a),cos(a));
const bt=(t,s,f)=>{const b=el('button','',t);b.type='button';if(s)b.append(el('span','',s));b.onclick=f;return b};
let casa=null,deCasa=false,tipo='end',NO_=null,RUA=null,pausado=null,indo=false;try{casa=JSON.parse(localStorage.getItem(CASA))}catch(e){}
const DET=new Map(),pega=(m,u)=>{if(!m.has(u))m.set(u,fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{m.delete(u);throw e}));return m.get(u)};
const nomes=async()=>NO_??=(await pega(DET,'predios/nomes.json?v=2')).map(([t,x,z,p])=>{const i=t.indexOf('|');return{id:'s'+x+'_'+z,n:t.slice(i+1),c:t.slice(0,i)||'*',x,z,p,k:pal(t.slice(i+1))}});

// ---------- busca: sem acento, com abreviações, e "SP16", "SP-16" e "SP 16" valem igual
const AB={av:'avenida',ave:'avenida',r:'rua',al:'alameda',tv:'travessa',trav:'travessa',pc:'praca',pca:'praca',rod:'rodovia',st:'setor',set:'setor',jd:'jardim',jdim:'jardim',res:'residencial',resid:'residencial',cond:'condominio',cj:'conjunto',conj:'conjunto',pq:'parque',prq:'parque',vl:'vila',ch:'chacaras',sta:'santa',sto:'santo',dr:'doutor',prof:'professor',pres:'presidente',gov:'governador',dep:'deputado',eng:'engenheiro'},VAZIO=new Set(['rua','avenida','alameda','travessa','praca','rodovia','via','viela','setor','bairro','jardim','residencial','vila','parque','conjunto','de','da','do','das','dos','e']);
// "vinte e nove" e "29", "quinta avenida" e "5ª avenida" também valem igual
const EXT={um:1,dois:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,treze:13,quatorze:14,catorze:14,quinze:15,dezesseis:16,dezessete:17,dezoito:18,dezenove:19,vinte:20,trinta:30,quarenta:40,cinquenta:50,sessenta:60,setenta:70,oitenta:80,noventa:90,cem:100,cento:100,duzentos:200,trezentos:300,quatrocentos:400,primeira:1,segunda:2,terceira:3,quarta:4,quinta:5,sexta:6,setima:7,oitava:8,nona:9,decima:10};
const pal=t=>{const w=(G.semAc(t).match(/[a-z]+|\d+/g)||[]),o=[];for(let i=0;i<w.length;i++){const v=w[i];if(/^\d/.test(v)){o.push(v.replace(/^0+(?=\d)/,''));if(w[i+1]=='a'&&/^av/.test(w[i+2]||''))i++}else if(EXT[v]){let n=EXT[v];while(n%10==0&&w[i+1]=='e'&&EXT[w[i+2]]<(n>=100?100:10)){n+=EXT[w[i+2]];i+=2}o.push(''+n)}else o.push(v)}return o},busc=t=>pal(t).map((w,i)=>w=='r'&&i?w:AB[w]||w);
const GEN=new Set(['escola','colegio','centro','instituto','fundacao','loja','unidade']),quase=(a,b)=>{if(a.length>7&&b.length>7&&a.slice(0,7)==b.slice(0,7)&&abs(a.length-b.length)<4)return true;if(a.length<5||abs(a.length-b.length)>1)return false;if(a.length==b.length){const k=[...a].findIndex((c,i)=>c!=b[i]);if(k>=0&&a[k]==b[k+1]&&a[k+1]==b[k]&&a.slice(k+2)==b.slice(k+2))return true}let i=0,j=0,e=0;while(i<a.length&&j<b.length)if(a[i]==b[j])i++,j++;else{if(++e>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else i++,j++}return e+(a.length-i)+(b.length-j)<2};
// nota de 0 (não bate) a 1 (igual). ult: a última palavra pode estar pela metade
function bate(q,k,ult,tudo){if(!q.length)return 0;let s=0,t=0;const us=new Set();for(let i=0;i<q.length;i++){const w=q[i],p=!tudo&&VAZIO.has(w)||w.length<2||/^d[aeo]s?$/.test(w)?.25:tudo&&GEN.has(w)&&q.length>1?.6:1;t+=p;let m=0,o=-1;k.forEach((v,j)=>{if(us.has(j))return;const n=v==w?1:/^\d/.test(w)||/^\d/.test(v)?0:ult&&i==q.length-1&&v.startsWith(w)?.9:quase(w,v)?.62:0;if(n>m){m=n;o=j}});if(o>=0)us.add(o);else if(p==1)return 0;else if(p==.6)t+=1;s+=m*p}let r=0;k.forEach((v,j)=>{if(!us.has(j))r+=VAZIO.has(v)||tudo&&GEN.has(v)?.1:.5});return s/(t+r)}
const ruas=async()=>{if(RUA)return RUA;const D=await pega(DET,'enderecos/ruas.json?v=1');return RUA=D.map(([n,c,R],i)=>({i,n,c,k:pal(n),R:R.map(([r,x,z,cep],j)=>({n:r,x,z,cep:String(cep),id:i+'_'+j,k:pal(r)}))}))};
const melhorB=(B,t,ult)=>{const q=busc(t);return B.map(b=>[bate(q,b.k,ult),b]).filter(v=>v[0]>.2).sort((a,b)=>b[0]-a[0]||b[1].R.length-a[1].R.length)};
const limpa=v=>G.semAc(v).toUpperCase().replace(/QUADRA|QD|LOTE|LT|[^0-9A-Z]/g,'').replace(/^0+(?=\d)/,''),num=v=>parseInt((v.match(/\d+/)||[''])[0]);
// casa exata, ou o mais perto disso que o cadastro tiver
function noLote(r,txt,Q,L,N){const o={x:r.x,z:r.z,g:0,d:'Achei a rua, mas não a casa. O pouso é no meio da rua.'};if(!Q&&!L&&!N)o.d='Meio da rua';let T=txt.split('|').map(q=>{const i=q.indexOf('~');return{q:q.slice(0,i),c:q.slice(i+1).split(';').map(v=>{const[a,x,z]=v.split(','),[l,n='']=a.split('n');return{l,n,x:r.x+ +x,z:r.z+ +z}})}});const poe=(c,g,d)=>{o.x=c.x;o.z=c.z;o.g=g;o.d=d;return o},meio=l=>l[l.length>>1];
 if(N){const c=T.flatMap(q=>q.c).filter(c=>c.n);const e=c.find(c=>c.n==N);if(e&&(!Q||T.some(q=>q.q==Q&&q.c.includes(e))||!T.some(q=>q.q==Q)))return poe(e,4,'Casa encontrada');if(!Q&&c.length){const m=num(N),p=c.reduce((a,b)=>abs(num(b.n)-m)<abs(num(a.n)-m)?b:a);if(abs(num(p.n)-m)<60)return poe(p,2,'Número mais perto: '+p.n)}}
 if(Q){const q=T.find(q=>q.q==Q);if(!q)return o;if(L){const e=q.c.find(c=>c.l==L);if(e)return poe(e,4,'Casa encontrada');const m=num(L),c=q.c.filter(c=>c.l&&!isNaN(num(c.l)));if(c.length&&!isNaN(m)){const p=c.reduce((a,b)=>abs(num(b.l)-m)<abs(num(a.l)-m)?b:a);return poe(p,3,'Quadra certa. Lote mais perto: '+p.l)}}return poe(meio(q.c),L?2.5:3,L?'Achei a quadra, mas não o lote':'Quadra encontrada')}
 if(L&&T.length==1){const e=T[0].c.find(c=>c.l==L);if(e)return poe(e,4,'Casa encontrada')}return o}
async function achaEndereco({b='',r='',q='',l='',n='',cep=''}){const B=await ruas();q=limpa(q);l=limpa(l);n=limpa(n);cep=cep.replace(/\D/g,'');let C=[],fora='';
 const Bs=b.trim()?melhorB(B,b):[],qr=busc(r);if(cep.length==8)for(const x of B)for(const y of x.R)if(y.cep==cep)C.push([2,x,y]);
 if(!C.length){if(b.trim()&&!Bs.length)return{erro:'Não achei esse bairro. Confira o nome.'};const corte=Bs.length?Bs[0][0]*.7:0,L_=Bs.length?Bs.filter(v=>v[0]>=corte).slice(0,8):B.map(x=>[.5,x]);
  if(r.trim()){const ve=L=>{for(const[s,x]of L)for(const y of x.R){const m=bate(qr,y.k);if(m>.45)C.push([m*1.2+s,x,y])}};ve(L_);
   // bairro trocado: procura a mesma rua nos bairros mais perto dele
   if(!C.length&&Bs.length){const c=Bs[0][1].R,cx=c.reduce((a,y)=>a+y.x,0)/c.length,cz=c.reduce((a,y)=>a+y.z,0)/c.length;ve(B.map(x=>[.3,x]));C=C.filter(v=>v[0]>1.1).map(v=>[v[0]-hypot(v[2].x-cx,v[2].z-cz)/2e3,...v.slice(1)]).filter(v=>v[0]>.2);if(C.length)fora=Bs[0][1].n}
   if(!C.length)return{erro:Bs.length?`Não achei essa rua no bairro ${Bs[0][1].n}.`:'Não achei essa rua.'}}
  else if(Bs.length&&q)for(const y of Bs[0][1].R)C.push([1,Bs[0][1],y]);else return{erro:Bs.length?'Agora escreva a rua, ou a quadra e o lote.':'Escreva o bairro e a rua.'}}
 C.sort((a,b)=>b[0]-a[0]);const top=C[0][0];if(r.trim())C=C.filter(c=>c[0]>top*.72).slice(0,14);
 const S=await Promise.all([...new Set(C.map(c=>c[1].i%64))].map(async k=>[k,await pega(DET,`enderecos/${k}.json?v=1`)])),D=new Map(S);let O=C.map(([s,x,y])=>{const o=noLote(y,D.get(x.i%64)[y.id],q,l,n);return{...o,s:s+o.g*.35,n:y.n,b:x.n+(x.c?', '+x.c:''),y}});
 if(!r.trim()&&!cep)O=O.filter(o=>o.g>=3);if(!O.length)return{erro:'Não achei essa quadra no bairro. Escreva também a rua.'};O.sort((a,b)=>b.s-a.s);return{fora,L:O.filter(o=>o.s>O[0].s-.75).slice(0,6)}}
async function achaLugar(t){const q=busc(t);if(!q.length)return[];const N=await nomes(),o=[est.x,est.z];return[...LUGARES.map(l=>({id:l.id,n:l.n,c:l.c,x:l.x,z:l.z,l,k:l._k??=pal(l.n),p:3})),...N].map(l=>[bate(q,l.k,true,true),l]).filter(v=>v[0]>.3).sort((a,b)=>(b[0]+(b[1].p||0)*.08)-(a[0]+(a[1].p||0)*.08)-(hypot(b[1].x-o[0],b[1].z-o[1])-hypot(a[1].x-o[0],a[1].z-o[1]))/6e4).slice(0,15).map(v=>v[1])}

// ---------- caminho: linha reta com desvios para passar pelos lugares mais conhecidos
// só lugar importante da cidade: os do jogo, parque grande e universidade. Comércio comum e escola comum não entram (na busca, entram)
const UNI=/^(puc goias|ufg|ifg|universidade federal de goias|instituto federal goiano|hospital e maternidade dona iris|hospital materno infantil)$/;
let MON=null;function famosos(N){if(MON)return MON;const L=LUGARES.map(l=>({id:l.id,n:l.n,c:l.c,x:l.x,z:l.z,l,v:3})),perto=(x,z,r)=>L.some(o=>hypot(o.x-x,o.z-z)<r);
 for(const a of G.PARQ||[]){if(!/^(parque|bosque|lago|jardim bot|horto|praca santos dumont)/.test(G.semAc(a.n)))continue;let A=0,x=0,z=0;a.p.forEach((p,i)=>{const q=a.p[(i+1)%a.p.length];A+=p[0]*q[1]-q[0]*p[1];x+=p[0];z+=p[1]});A=abs(A)/2;x/=a.p.length;z/=a.p.length;if(A>(/^praca/.test(G.semAc(a.n))?12e3:3e4)&&!perto(x,z,420))L.push({id:'q'+Math.round(x)+'_'+Math.round(z),n:a.n,c:'Parques',x,z,v:2.4})}
 for(const o of N)if(UNI.test(G.semAc(o.n))&&!perto(o.x,o.z,500))L.push({...o,v:2});return MON=L}
function caminho(x0,z0,d,N){const X=d.x-x0,Z=d.z-z0,D=hypot(X,Z);if(D<450)return[];const ux=X/D,uz=Z/D,LA=min(800,150+D*.14),C=[];
 const poe=(o,v)=>{const a=(o.x-x0)*ux+(o.z-z0)*uz,b=-(o.x-x0)*uz+(o.z-z0)*ux;if(a<min(260,D*.2)||a>D-220||abs(b)>LA||hypot(o.x-d.x,o.z-d.z)<160)return;C.push({...o,a,b,v:v-abs(b)/LA*.9})};
 for(const o of famosos(N))poe(o,o.v);
 C.sort((a,b)=>b.v-a.v);const E=[],gap=max(330,D/16);for(const c of C){if(E.length>11)break;if(!E.some(e=>abs(e.a-c.a)<gap))E.push(c)}
 // passa um pouco ao lado, para o lugar aparecer na tela
 return E.sort((a,b)=>a.a-b.a).map(c=>{const b=c.b-Math.sign(c.b||1)*min(abs(c.b),60);return{...c,px:x0+ux*c.a-uz*b,pz:z0+uz*c.a+ux*b}})}

// ---------- pelas ruas: a rota do jogo, de esquina em esquina, sem ligar para a mão (é voo)
const PA=6;function trechos(x0,z0,x1,z1){const proj=(x,z)=>{const g=G.arPerto(x,z);return{e:g.e,s:g.s0+cl((x-g.ax)*g.dx+(z-g.az)*g.dz,0,g.l)}},A=proj(x0,z0),B=proj(x1,z1);if(A.e==B.e)return[[A.e,A.s,B.s]];
 const c=G.rotaLivre(A.e.a,B.e.a);if(!c)return null;const o=c.map(([e,k])=>k>0?[e,0,e.T]:[e,e.T,0]);if(o.length&&o[0][0]==A.e)o[0][1]=A.s;else o.unshift([A.e,A.s,0]);const u=o[o.length-1];if(o.length>1&&u[0]==B.e)u[2]=B.s;else o.push([B.e,0,B.s]);return o}
const mede=T=>T.reduce((a,[,s,f])=>a+abs(f-s),0);
function pontos(T){const P=[];let sobra=0;for(const[e,s,f]of T){const k=f>s?1:-1,L=abs(f-s);let u=sobra;for(;u<L;u+=PA){const q=G.naRua(e,s+k*u);P.push({x:q.x,z:q.z,n:e.n})}sobra=u-L}const[e,,f]=T[T.length-1],q=G.naRua(e,f);P.push({x:q.x,z:q.z,n:e.n});return P}
function pelasRuas(x0,z0,d,N,ditos){let T=trechos(x0,z0,d.x,d.z);if(!T)return null;let L=mede(T);const D0=L;
 // desvia um pouco para passar na porta dos mais conhecidos, se a volta for pequena
 if(D0>900){let via=[];const liga=v=>{const U=[];let x=x0,z=z0;for(const p of[...v,d]){const t=trechos(x,z,p.x,p.z);if(!t)return null;U.push(...t.filter(t=>abs(t[2]-t[1])>1));[x,z]=[p.x,p.z]}return U.some((t,i)=>i&&t[0]==U[i-1][0]&&(t[2]-t[1])*(U[i-1][2]-U[i-1][1])<0)?null:U};
  // passa por uma esquina ao lado do lugar, sem meia-volta
  const esq=c=>{const V=new Map();for(const[a,b]of[[0,0],[110,0],[-110,0],[0,110],[0,-110]]){const e=G.arPerto(c.x+a,c.z+b).e;for(const p of[e.p[0],e.p[e.p.length-1]]){const h=hypot(p[0]-c.x,p[1]-c.z);if(h<(c.c=='Parques'?330:210))V.set(p+'',{x:p[0],z:p[1],a:c.a,h})}}return[...V.values()].sort((a,b)=>a.h-b.h).slice(0,4)};
  const t0=performance.now();for(const c of caminho(x0,z0,d,N).filter(c=>!ditos.has(c.id)).sort((a,b)=>b.v-a.v).slice(0,8)){if(performance.now()-t0>900)break;let m=null,ml=D0*1.3+200;for(const p of esq(c)){const U=liga([...via,p].sort((a,b)=>a.a-b.a));if(U){const l=mede(U);if(l<ml){ml=l;m=[p,U]}}}if(m){via.push(m[0]);via.sort((a,b)=>a.a-b.a);T=m[1];L=ml}}}
 const P=pontos(T),n=P.length;
 // velocidade em cada ponto: devagar na esquina, freando antes dela
 const A=cl(L/cl(L/32,40,230),24,62),at=(i,j)=>Math.atan2(-(P[j].x-P[i].x),-(P[j].z-P[i].z));for(let i=0;i<n;i++){const a=max(0,i-3),b=min(n-1,i+3),t=b-i<1||i-a<1?0:abs(W(at(i,b)-at(a,i)));P[i].v=max(12,A*(1-min(1,t/1.1))+12*min(1,t/1.1));if(t<.12)P[i].v=A}for(let i=n-2;i>=0;i--)P[i].v=min(P[i].v,sqrt(P[i+1].v**2+2*9*PA));
 // quem fica na beira da rota
 const C=[],gr=new Map();P.forEach((p,i)=>{const k=Math.round(p.x/200)+'_'+Math.round(p.z/200);(gr.get(k)||gr.set(k,[]).get(k)).push(i)});
 const poe=(o,v,R)=>{if(ditos.has(o.id)||hypot(o.x-d.x,o.z-d.z)<160||hypot(o.x-x0,o.z-z0)<90)return;let m=R,at=-1;const a=Math.round(o.x/200),b=Math.round(o.z/200);for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)for(const q of gr.get(a+i+'_'+(b+j))||[]){const h=hypot(P[q].x-o.x,P[q].z-o.z);if(h<m){m=h;at=q}}if(at>=0&&at*PA<L-90)C.push({...o,k:at,v:v-m/R*.7})};
 for(const o of famosos(N))poe(o,o.v,o.c=='Parques'?330:230);
 C.sort((a,b)=>b.v-a.v);const E=[],gap=max(210,L/22)/PA;for(const c of C){if(E.length>19)break;if(!E.some(e=>abs(e.k-c.k)<gap))E.push(c)}
 return{P,k:0,vr:A,pts:E.sort((a,b)=>a.k-b.k),D:L}}
let porRua=true;try{porRua=localStorage.getItem('role-goiania-auto')!='direto'}catch(e){}
function traca(d,N,ditos){const r=porRua&&pelasRuas(est.x,est.z,d,N,ditos);return r?{d,N,ditos,i:0,...r}:{d,N,ditos,i:0,pts:caminho(est.x,est.z,d,N).filter(p=>!ditos.has(p.id)),D:hypot(d.x-est.x,d.z-est.z)}}
async function voa(d){if(indo)return;indo=true;try{$('aMsg').textContent='Preparando o voo…';let N=[];try{N=await nomes()}catch(e){}const sai=deCasa&&casa&&d.id!='casa';G.fecha();nota(523);nota(784,.12);if(!G.voa())await G.decola(VOO.ar().q||'L');
 if(sai)await G.levaPara(casa.x,casa.z,Math.atan2(-(d.x-casa.x),-(d.z-casa.z)));else if(V.pe)VOO.sobe();const A=traca(d,N,new Set());comeca(A);
 diz(`Vamos voando até ${d.fn||d.n}!`+(A.pts.length?' No caminho eu mostro os lugares conhecidos.':''),5200,true)}finally{indo=false;$('aMsg').textContent=''}}
function comeca(A){V.pe&&VOO.sobe();A.v=cl(A.D/cl(A.D/46,45,150),36,82);A.mao=0;A.tt=0;A.alt=70;V.dest=A.d;V.auto=A;pausado=null;VOO.rumo();botao()}
function para(msg){if(!V.auto)return;pausado=V.auto;V.auto=null;botao();if(msg)diz(msg,3800)}
// segue o meio da rua: mira um ponto um pouco à frente na rota
function guiaRua(A,tur){const P=A.P,n=P.length;if(V.t0>0&&V.y>14)V.t0=0;let m=1e9,k=A.k;for(let i=A.k;i<min(n,A.k+14);i++){const d=hypot(P[i].x-est.x,P[i].z-est.z);if(d<m){m=d;k=i}}A.k=k;
 const a=P[min(n-1,k+2+Math.round(est.v*.4/PA))],er=W(Math.atan2(-(a.x-est.x),-(a.z-est.z))-est.a);let v=P[k].v;if(tur)v=min(v*1.6,sqrt(v*v+1200)*(v<A.vr*.9?.6:1));if(abs(er)>.7)v=min(v,11);if(m>25)v=min(v,26);v=min(v,9+(n-k)*PA*.3);
 const p=A.pts[A.i];if(p&&(p.k-k)*PA<max(60,est.v*2.6)&&V.t0<0){p.dito=true;A.ditos.add(p.id);anuncia(p,A);A.i++}
 if(n-k<4){V.auto=null;VOO.desce();botao();return null}
 return{rua:1,jx:-cl(er*2.2,-1,1),jy:cl((ALT-V.y)/12,-1,1),v}}
// direção: chamado a cada quadro pelo voo.js
function guia(dt,jx,jy,par,tur){const A=V.auto;if(abs(jx)+abs(jy)>.35){if((A.mao+=dt)>.35){para('Agora é você que está voando! Para voltar, toque em Voo automático.');return null}}else A.mao=0;if(par)return{jx:0,jy:0,v:A.v};if(A.P)return guiaRua(A,tur);
 const p=A.pts[A.i],tx=p?p.px:A.d.x,tz=p?p.pz:A.d.z,d=hypot(tx-est.x,tz-est.z),er=W(Math.atan2(-(tx-est.x),-(tz-est.z))-est.a);let v=A.v;
 if(p){const q=hypot(p.x-est.x,p.z-est.z);if(!p.dito&&q<(A.v>60?430:340)&&V.t0<0){p.dito=true;A.ditos.add(p.id);anuncia(p,A)}if(p.dito)v=min(v,40);if(d<70||d<260&&abs(er)>1.5)A.i++}
 else{if(d<520)v=min(v,20+d*.06);if(d<85||d<200&&abs(er)>1.4){V.auto=null;VOO.desce();botao();return null}}
 if(abs(er)>.9)v=min(v,34);
 // sobe antes de chegar perto de prédio alto
 if((A.tt-=dt)<0){A.tt=.35;let h=0;const ux=-sin(est.a),uz=-cos(est.a);for(const r of PRE.torres){const X=r.x-est.x,Z=r.z-est.z,a=X*ux+Z*uz;if(a>-40&&a<380&&abs(X*uz-Z*ux)<45)h=max(h,r.n*3.3)}A.alt=max(!p&&d<300?52:70,h+24)}
 return{jx:-cl(er*1.7,-1,1),jy:cl((A.alt-V.y)/14,-1,1),v:tur?max(90,v):v}}
const ALT=24;
function anuncia(p,A){const a=W(Math.atan2(-(p.x-est.x),-(p.z-est.z))-est.a),on=a>.16?'Olha à esquerda':a<-.16?'Olha à direita':'Olha ali na frente',pr=A.pts[A.i+1],folga=hypot((pr?pr.x:A.d.x)-p.x,(pr?pr.z:A.d.z)-p.z);let t=`${on}: ${p.n}!`;if(p.l&&folga>600){const f=p.l.fala[min(1,p.l.fala.length-1)][1];if(f.length<150)t+=' '+f}nota(1047,0,.12,.06);diz(t,min(7500,2600+t.length*50))}
function chegou(l){nota(523);nota(659,.12);nota(784,.24);nota(1047,.36,.4);diz(l.id=='casa'?'Chegamos! Sua casa fica bem aqui.':`Chegamos! Aqui é ${l.fn||l.n}.`,7000,true);botao()}
// balão na tela e voz do próprio aparelho (nada é enviado). O botão Som desliga
function diz(t,ms,ja){VOO.fala([V.quem,t],ms);if(G.mudo||typeof speechSynthesis=='undefined')return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices().filter(v=>/^pt/i.test(v.lang)).sort((a,b)=>/BR/i.test(b.lang)-/BR/i.test(a.lang))[0];u.lang='pt-BR';if(v)u.voice=v;u.rate=1.05;u.pitch=V.quem=='R'?.7:V.quem=='L'?1.3:1.15;speechSynthesis.speak(u)}catch(e){}}

// ---------- tela
const aperta=(b,v)=>b.setAttribute('aria-pressed',v);
const botao=()=>VOO.botao();
function tela(){$('aDe').hidden=$('aIrCasa').hidden=$('aEsq').hidden=!casa;if(!casa)deCasa=false;aperta($('aAqui'),!deCasa);aperta($('aCasa'),deCasa);aperta($('aRua'),porRua);aperta($('aReto'),!porRua);$('aIrCasa').hidden=!casa||deCasa;for(const b of $('aTipo').children)if(b.dataset.t!='casa')aperta(b,b.dataset.t==tipo);$('aEnd').hidden=tipo!='end';$('aLug').hidden=tipo!='lug';$('aSegue').hidden=!pausado||!G.voa();if(pausado)$('aSegue').textContent='Continuar até '+pausado.d.n;$('aNota').textContent=(G.turma?'Seus amigos da turma veem por onde você voa. ':'')+'Endereços: IBGE, Censo 2022.'}
function abriu(){$('aMsg').textContent='';$('aRes').replaceChildren();if(!$('eM').dataset.m)$('eM').checked=!casa;tela();ruas().catch(()=>{});nomes().catch(()=>{})}
const falhou=()=>{$('aMsg').textContent='Não consegui baixar os endereços. Confira a internet e tente de novo.'};
const mostra=L=>{$('aRes').replaceChildren(...L.map(b=>{const i=el('li');i.append(b);return i}));if(L.length)$('aRes').firstChild.scrollIntoView({block:'nearest'})};
$('aEnd').onsubmit=async e=>{e.preventDefault();document.activeElement?.blur();$('sB').replaceChildren();$('sR').replaceChildren();mostra([]);$('aMsg').textContent='Procurando…';const q=limpa($('eQ').value),l=limpa($('eL').value),n=limpa($('eN').value);let r;try{r=await achaEndereco({b:$('eB').value,r:$('eR').value,q,l,n,cep:$('eC').value})}catch(e){return falhou()}if(r.erro){$('aMsg').textContent=r.erro;return}$('aMsg').textContent=r.fora?`Essa rua não está no bairro ${r.fora}. Achei perto dali:`:r.L.length>1?'Achei mais de um. Qual é?':'Achei! Toque para voar até lá.';
 mostra(r.L.map(o=>bt(o.n+(q?', Qd '+q:'')+(l?', Lt '+l:'')+(n?', nº '+n:''),`${o.b} · ${o.d}`,()=>{const g=$('eM').checked;if(g){casa={x:o.x,z:o.z};try{localStorage.setItem(CASA,JSON.stringify(casa))}catch(e){}}voa(g?CASA_():{id:'auto',gen:true,n:o.n,c:'Casa',x:o.x,z:o.z})})))};
const CASA_=()=>({id:'casa',gen:true,n:'Minha casa',fn:'a sua casa',c:'Casa',x:casa.x,z:casa.z});
let tS=0;const km=l=>{const o=deCasa&&casa||est,d=hypot(l.x-o.x,l.z-o.z);return d<950?max(10,Math.round(d/10)*10)+' m':(d/1000).toFixed(1).replace('.',',')+' km'},NC={P:'Posto',D:'Padaria',R:'Para comer',H:'Saúde',C:'Clínica',E:'Escola',M:'Mercado',F:'Farmácia','*':'Loja',I:'Igreja',G:'Órgão público',Q:'Parque ou esporte',S:'Shopping',T:'Hotel',A:'Lazer e cultura'};
$('eP').oninput=()=>{clearTimeout(tS);tS=setTimeout(async()=>{const t=$('eP').value;if(t.trim().length<2){mostra([]);$('aMsg').textContent='';return}let L;try{L=await achaLugar(t)}catch(e){return falhou()}if(t!=$('eP').value)return;$('aMsg').textContent=L.length?'':'Nenhum lugar com esse nome.';$('aRes').replaceChildren(...L.map(l=>{const i=el('li');i.append(bt(l.n,`${NC[l.c]||l.c} · ${km(l)}`,()=>voa(l.l||{id:l.id,gen:true,n:l.n,c:l.c,x:l.x,z:l.z})));return i}))},160)};$('aLug').onsubmit=e=>{e.preventDefault();document.activeElement?.blur()};
// sugestões enquanto digita o bairro e a rua
const sug=(id,L,f)=>$(id).replaceChildren(...L.map(([t,v])=>bt(t,'',()=>{f(v);$(id).replaceChildren()})));
$('eB').oninput=async()=>{const t=$('eB').value;if(t.trim().length<2)return sug('sB',[]);try{const B=await ruas();if(t!=$('eB').value)return;sug('sB',melhorB(B,t,true).slice(0,5).map(([,b])=>[b.n+(b.c?', '+b.c:''),b.n]),v=>{$('eB').value=v;$('eR').focus()})}catch(e){falhou()}};
$('eR').oninput=async()=>{const t=$('eR').value;if(!t.trim()||!$('eB').value.trim())return sug('sR',[]);try{const B=await ruas();if(t!=$('eR').value)return;const m=melhorB(B,$('eB').value),q=busc(t);if(!m.length)return;const top=m.filter(v=>v[0]>=m[0][0]*.99).slice(0,2).flatMap(v=>v[1].R).map(r=>[bate(q,r.k,true),r]).filter(v=>v[0]>.25).sort((a,b)=>b[0]-a[0]);sug('sR',[...new Set(top.map(v=>v[1].n))].slice(0,5).map(n=>[n,n]),v=>{$('eR').value=v;$('eQ').focus()})}catch(e){}};
for(const b of $('aTipo').children)b.onclick=()=>{if(b.dataset.t=='casa')return voa(CASA_());tipo=b.dataset.t;mostra([]);$('aMsg').textContent='';tela();if(tipo=='lug'&&matchMedia('(pointer:fine)').matches)$('eP').focus()};
const jeito=v=>()=>{porRua=v;try{localStorage.setItem('role-goiania-auto',v?'ruas':'direto')}catch(e){}tela()};$('aRua').onclick=jeito(true);$('aReto').onclick=jeito(false);$('aAqui').onclick=()=>{deCasa=false;tela()};$('aCasa').onclick=()=>{deCasa=true;if(tipo=='end'&&!$('eR').value)tipo='lug';tela()};$('eM').onchange=()=>$('eM').dataset.m=1;
$('aEsq').onclick=()=>{casa=null;try{localStorage.removeItem(CASA)}catch(e){}for(const i of['eB','eR','eQ','eL','eN','eC'])$(i).value='';mostra([]);tela();$('aMsg').textContent='Pronto, esqueci sua casa.'};
$('aSegue').onclick=()=>{const A=pausado;G.fecha();if(!A)return;V.pe&&VOO.sobe();comeca(traca(A.d,A.N,A.ditos));diz('Deixa comigo!',2500)};
$('aFecha').onclick=G.fecha;$('vAu').onclick=G.abre;VOO.toca2($('vAuto'),()=>{$('vAuto').blur();if(V.auto)para('Voo automático parado. Agora é com você!');else G.abre()});
return{abriu,guia,chegou,para,voa,botao,teste:{pelasRuas,jeito:v=>jeito(v)(),achaEndereco,achaLugar,caminho,nomes,ruas,get casa(){return casa},get pausado(){return pausado}}}}
