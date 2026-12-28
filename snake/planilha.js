/* Lê e escreve planilhas sem biblioteca: .xlsx, .csv e texto colado. Devolve sempre uma lista de linhas, cada linha uma lista de células. */
const Planilha=(()=>{
const inflar=async b=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
/* .xlsx é um zip com XML dentro */
const zip=async buf=>{const d=new DataView(buf),u=new Uint8Array(buf),t=new TextDecoder();let f=buf.byteLength-22;while(f>=0&&d.getUint32(f,true)!=0x06054b50)f--;if(f<0)throw Error('zip');
 const m={};let p=d.getUint32(f+16,true);for(let n=d.getUint16(f+10,true);n--;){const met=d.getUint16(p+10,true),tam=d.getUint32(p+20,true),a=d.getUint16(p+28,true),b=d.getUint16(p+30,true),c=d.getUint16(p+32,true),l=d.getUint32(p+42,true),nome=t.decode(u.subarray(p+46,p+46+a));
  m[nome]=async()=>{const i=l+30+d.getUint16(l+26,true)+d.getUint16(l+28,true),r=u.subarray(i,i+tam);return t.decode(met?await inflar(r):r)};p+=46+a+b+c}return m};
const xml=s=>new DOMParser().parseFromString(s,'application/xml'),tags=(n,t)=>[...n.getElementsByTagNameNS('*',t)];
const texto=n=>tags(n,'t').filter(t=>t.parentNode.localName!='rPh').map(t=>t.textContent).join('');
const xlsx=async buf=>{const z=await zip(buf),ss=z['xl/sharedStrings.xml']?tags(xml(await z['xl/sharedStrings.xml']()),'si').map(texto):[];
 let alvo='xl/worksheets/sheet1.xml';try{const w=xml(await z['xl/workbook.xml']()),id=tags(w,'sheet')[0].getAttribute('r:id'),r=tags(xml(await z['xl/_rels/workbook.xml.rels']()),'Relationship').find(r=>r.getAttribute('Id')==id).getAttribute('Target');alvo=r[0]=='/'?r.slice(1):'xl/'+r}catch{}
 return tags(xml(await z[alvo]()),'row').map(r=>{const o=[];tags(r,'c').forEach((c,i)=>{const ref=(c.getAttribute('r')||'').replace(/\d/g,'');let k=ref?[...ref].reduce((s,l)=>s*26+l.charCodeAt(0)-64,0)-1:i;if(k>40)return;const t=c.getAttribute('t'),v=tags(c,'v')[0]?.textContent??'';
  o[k]=t=='s'?ss[+v]??'':t=='inlineStr'?texto(c):t=='b'?(+v?'Verdadeiro':'Falso'):t||!v?v:String(+(+v).toPrecision(12)).replace('.',',')});return Array.from(o,v=>(v??'').trim())})};
/* texto separado por tabulação, ponto e vírgula, barra ou vírgula */
const separa=(s,sep)=>{const L=[];let l=[],c='',q=false;for(let i=0;i<s.length;i++){const k=s[i];if(q){if(k=='"'){if(s[i+1]=='"'){c+='"';i++}else q=false}else c+=k}else if(k=='"'&&!c.trim())q=true,c='';else if(k==sep){l.push(c);c=''}else if(k=='\n'){l.push(c);L.push(l);l=[];c=''}else if(k!='\r')c+=k}l.push(c);L.push(l);return L.map(l=>l.map(v=>v.trim()))};
const csv=s=>{s=s.replace(/^\ufeff/,'').replace(/^sep=(.)\r?\n/i,'');const a=s.split('\n').slice(0,20).join('\n').replace(/"[^"]*"/g,''),n=c=>a.split(c).length;return separa(s,['\t',';','|',','].sort((x,y)=>n(y)-n(x))[0])};
/* lista livre: cada linha pode usar um separador */
const lista=s=>/"[^"]*\n[^"]*"/.test(s)&&s.includes('\t')?separa(s,'\t'):s.split(/\r?\n/).filter(l=>l.trim()).map(l=>{const k=['\t',';','|'].find(k=>l.includes(k));const c=k?l.split(k):l.split(/\s+=\s+|\s+[–—-]\s+|=/).length>1?l.split(/\s+=\s+|\s+[–—-]\s+|=/).slice(0,2):l.split(',').length==2?l.split(','):[l];return c.map((v,i)=>i?v.trim():v.trim().replace(/^\d{1,3}\s*[.)]\s+/,''))});
/* põe as colunas na ordem do jogo; entende o cabeçalho em qualquer ordem */
const COL=['Pergunta','Resposta certa','Errada 1','Errada 2','Errada 3','Explicação'],lp=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const arruma=L=>{L=L.filter(l=>l.some(v=>v));const h=L.findIndex((l,i)=>i<6&&l.length>1&&l.some(v=>/^(perguntas?|questao|questoes|enunciado|termo)\b/.test(lp(v)))&&l.some(v=>/(certa|resposta|correta|gabarito|definicao)/.test(lp(v))&&v.length<30));let ord=[0,1,2,3,4,5];
 if(h>=0){const c=L[h].map(lp),er=c.map((v,i)=>/errad|incorret|distrator/.test(v)?i:-1).filter(i=>i>=0);ord=[c.findIndex(v=>/pergunta|quest|enunciado|termo/.test(v)),c.findIndex((v,i)=>!er.includes(i)&&/certa|corret|resposta|gabarito|definicao/.test(v)),er[0]??-1,er[1]??-1,er[2]??-1,c.findIndex(v=>/explica|coment|justific/.test(v))];L=L.slice(h+1)}
 return L.map(l=>ord.map(i=>i<0?'':l[i]||''))};
const ler=async f=>{const n=f.name.toLowerCase();if(n.endsWith('.xls')||n.endsWith('.ods')||n.endsWith('.numbers'))throw Error('formato');if(f.size>5e6)throw Error('grande');const b=await f.arrayBuffer();if(new Uint8Array(b)[0]==0x50&&new Uint8Array(b)[1]==0x4b)return arruma(await xlsx(b));
 let s;try{s=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{s=new TextDecoder('windows-1252').decode(b)}return arruma(csv(s))};
const emCsv=L=>'\ufeff'+[COL,...L].map(l=>l.map(v=>/[";\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v).join(';')).join('\r\n');
return{COL,ler,lista:s=>arruma(lista(s)),emCsv}})();
