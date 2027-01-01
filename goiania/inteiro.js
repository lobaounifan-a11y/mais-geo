// O navegador grava o MP4 em pedaços de uns 3 segundos, e o WhatsApp e alguns celulares leem só o primeiro. Aqui os pedaços viram um MP4 comum,
// sem mexer na imagem nem no som: só o índice do arquivo é refeito. Devolve o próprio vídeo se ele já é comum ou se algo não bater.
async function videoInteiro(b){try{return await juntaMp4(b)||b}catch(e){console.warn('vídeo em pedaços',e);return b}}
async function juntaMp4(b){if(!/mp4/.test(b.type))return null;
 const le=async(i,n)=>new DataView(await b.slice(i,i+n).arrayBuffer()),nome=(d,i)=>String.fromCharCode(d.getUint8(i),d.getUint8(i+1),d.getUint8(i+2),d.getUint8(i+3)),u64=(d,i)=>d.getUint32(i)*4294967296+d.getUint32(i+4);
 const filhas=(d,i,f)=>{const o=[];while(i+8<=f){let n=d.getUint32(i),h=8;if(n==1){n=u64(d,i+8);h=16}else if(!n)n=f-i;if(n<h||i+n>f)break;o.push({t:nome(d,i+4),i,n,c:i+h,f:i+n});i+=n}return o};
 // ---------- leitura
 let moov=null;const moofs=[],dados=[];for(let i=0;i+8<=b.size;){const d=await le(i,16);let n=d.getUint32(0),h=8;if(n==1){n=u64(d,8);h=16}else if(!n)n=b.size-i;if(n<h)break;const t=nome(d,4),f=Math.min(b.size,i+n);if(t=='moov')moov=await le(i,n);else if(t=='moof')moofs.push([i,await le(i,n)]);else if(t=='mdat')dados.push({i:i+h,f});i+=n}
 if(!moov||!moofs.length)return null;
 const acha=(d,c,...p)=>{for(const t of p){c=filhas(d,c.c+(c.t=='meta'?4:0),c.f).find(x=>x.t==t);if(!c)return null}return c},raiz={t:'moov',c:8,f:moov.byteLength},bytes=c=>new Uint8Array(moov.buffer.slice(c.i,c.f));
 const TR=new Map();for(const k of filhas(moov,8,moov.byteLength).filter(x=>x.t=='trak')){const th=acha(moov,k,'tkhd'),mh=acha(moov,k,'mdia','mdhd'),v=moov.getUint8(th.c),id=moov.getUint32(th.c+(v?20:12));TR.set(id,{id,k,th,mh,ts:moov.getUint32(mh.c+(moov.getUint8(mh.c)?20:12)),som:nome(moov,acha(moov,k,'mdia','hdlr').c+8)=='soun',A:[],bl:[],pad:[0,0,0]})}
 const mvex=acha(moov,raiz,'mvex');if(mvex)for(const x of filhas(moov,mvex.c,mvex.f))if(x.t=='trex'){const t=TR.get(moov.getUint32(x.c+4));if(t)t.pad=[12,16,20].map(o=>moov.getUint32(x.c+o))}
 for(const[ini,d]of moofs)for(const tf of filhas(d,8,d.byteLength).filter(x=>x.t=='traf')){const P=filhas(d,tf.c,tf.f),h=P.find(x=>x.t=='tfhd'),fl=d.getUint32(h.c)&0xffffff,T=TR.get(d.getUint32(h.c+4));if(!T)return null;let q=h.c+8,base=ini,[pd,pt,pf]=T.pad;
  if(fl&1){base=u64(d,q);q+=8}if(fl&2)q+=4;if(fl&8){pd=d.getUint32(q);q+=4}if(fl&16){pt=d.getUint32(q);q+=4}if(fl&32)pf=d.getUint32(q);
  const td=P.find(x=>x.t=='tfdt');let dts=td?d.getUint8(td.c)?u64(d,td.c+4):d.getUint32(td.c+4):null;let pos=base;
  for(const r of P.filter(x=>x.t=='trun')){const f=d.getUint32(r.c)&0xffffff,n=d.getUint32(r.c+4);let o=r.c+8,f1=null;if(f&1){pos=base+d.getInt32(o);o+=4}if(f&4){f1=d.getUint32(o);o+=4}if(!n)continue;T.bl.push({i:pos,n});
   for(let j=0;j<n;j++){let du=pd,ta=pt,fg=j||f1==null?pf:f1,ct=0;if(f&256){du=d.getUint32(o);o+=4}if(f&512){ta=d.getUint32(o);o+=4}if(f&1024){fg=d.getUint32(o);o+=4}if(f&2048){ct=d.getInt32(o);o+=4}
    const u=T.A[T.A.length-1];if(dts==null)dts=u?u.t+u.d:0;T.A.push({t:dts,d:du,n:ta,k:!(fg&65536),c:ct});dts+=du;pos+=ta}}}
 const L=[...TR.values()].filter(t=>t.A.length);if(!L.some(t=>!t.som))return null;
 for(const t of L)t.A.forEach((a,i)=>{const p=t.A[i+1];if(p)a.d=Math.max(0,p.t-a.t)});
 // um pedaço cortado no fim (gravação interrompida) sai fora
 const fim=dados.length?dados[dados.length-1].f:0;for(const t of L){const u=t.bl[t.bl.length-1];let p=u.i,n=0;for(const a of t.A.slice(-u.n)){if(p+a.n>fim)break;p+=a.n;n++}if(n<u.n){t.A.length-=u.n-n;u.n=n;if(!n)t.bl.pop()}if(!t.A.length)return null}
 // ---------- escrita
 const junta=l=>{const o=new Uint8Array(l.reduce((s,x)=>s+x.length,0));let i=0;for(const x of l){o.set(x,i);i+=x.length}return o},n32=(...v)=>{const o=new Uint8Array(v.length*4),d=new DataView(o.buffer);v.forEach((x,i)=>d.setUint32(i*4,x>>>0));return o},txt=s=>Uint8Array.from(s,c=>c.charCodeAt(0)),cx=(t,...l)=>{const c=junta(l);return junta([n32(c.length+8),txt(t),c])};
 const com=(c,o0,o1,v)=>{const u=bytes(c),d=new DataView(u.buffer);if(u[8]){d.setUint32(8+o1,Math.floor(v/4294967296));d.setUint32(12+o1,v>>>0)}else d.setUint32(8+o0,v);return u}; // troca a duração
 const mv=acha(moov,raiz,'mvhd'),MS=moov.getUint32(mv.c+(moov.getUint8(mv.c)?20:12)),z0=Math.min(...L.map(t=>t.A[0].t/t.ts));
 for(const t of L){const a=t.A[t.A.length-1];t.dur=a.t+a.d-t.A[0].t;t.atr=Math.round((t.A[0].t/t.ts-z0)*MS);t.dm=Math.round(t.dur/t.ts*MS)}
 const tam=dados.reduce((s,x)=>s+x.f-x.i,0),grande=tam>4294900000,onde=p=>{let s=0;for(const x of dados){if(p>=x.i&&p<=x.f)return s+p-x.i;s+=x.f-x.i}throw Error('fora')};
 const corre=(A,f)=>{const o=[];for(const a of A){const v=f(a);if(o.length&&o[o.length-1]===v)o[o.length-2]++;else o.push(1,v)}return o};
 const monta=ini=>{const K=L.map(t=>{const mi=acha(moov,t.k,'mdia','minf'),F=filhas(moov,mi.c,mi.f),sd=acha(moov,t.k,'mdia','minf','stbl','stsd'),R=corre(t.A,a=>a.d),I=[];t.A.forEach((a,i)=>a.k&&I.push(i+1));const sc=[];t.bl.forEach((x,i)=>{if(!i||t.bl[i-1].n!=x.n)sc.push(i+1,x.n,1)});
   const neg=t.A.some(a=>a.c<0),st=[bytes(sd),cx('stts',n32(0,R.length/2,...R))];if(t.A.some(a=>a.c)){const Q=corre(t.A,a=>a.c);st.push(cx('ctts',n32(neg?1<<24:0,Q.length/2,...Q)))}if(!t.som&&I.length<t.A.length)st.push(cx('stss',n32(0,I.length,...I)));
   st.push(cx('stsc',n32(0,sc.length/3,...sc)));const sz=new Uint8Array(12+t.A.length*4),zd=new DataView(sz.buffer);zd.setUint32(8,t.A.length);t.A.forEach((a,i)=>zd.setUint32(12+i*4,a.n));st.push(cx('stsz',sz),cx('stco',n32(0,t.bl.length,...t.bl.map(x=>ini+onde(x.i)))));
   const ed=t.atr>0?[cx('edts',cx('elst',n32(0,2,t.atr,0xffffffff,65536,t.dm,0,65536)))]:[];
   return cx('trak',com(t.th,20,28,t.dm+Math.max(0,t.atr)),...ed,cx('mdia',com(t.mh,16,24,t.dur),bytes(acha(moov,t.k,'mdia','hdlr')),cx('minf',...F.filter(x=>x.t!='stbl').map(bytes),cx('stbl',...st))))});
  return cx('moov',com(mv,16,24,Math.max(...L.map(t=>t.dm+Math.max(0,t.atr)))),...K)};
 if(grande)return null;const ft=cx('ftyp',txt('isom'),n32(512),txt('isomiso2avc1mp41')),m0=monta(0),ini=ft.length+m0.length+8;
 return new Blob([ft,monta(ini),n32(tam+8),txt('mdat'),...dados.map(x=>b.slice(x.i,x.f))],{type:'video/mp4'})}
