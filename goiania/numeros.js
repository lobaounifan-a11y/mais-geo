// Números do jogo: visitas, quem está jogando agora e contas Google. Os totais ficam no Abacus, o mesmo serviço gratuito do contador do site.
// Vai só "mais um": nenhum nome, e-mail, apelido ou código sai daqui. Só soma no site de verdade; em teste no computador, só lê.
// Jogando agora: cada aba aberta soma 1 em "pulso" a cada 30 s. Quanto o pulso subiu em 30 s é quantas abas estão abertas.
const NUM={site:/(^|\.)maisgeo\.com\.br$/.test(location.hostname),base:'https://abacus.jasoncameron.dev/',pasta:'role-em-goiania-maisgeo/',PULSO:30000,
 dia:(d=new Date)=>'dia-'+new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(d),
 // null = o serviço não respondeu; 0 = ainda ninguém
 async pede(modo,c){try{const r=await fetch(NUM.base+modo+'/'+NUM.pasta+c,{cache:'no-store'});if(r.status==404)return 0;if(!r.ok)return null;const v=(await r.json()).value;return Number.isFinite(v)?v:null}catch(e){return null}},
 le:c=>NUM.pede('get',c),soma:c=>NUM.pede(NUM.site?'hit':'get',c),
 // quantas abas abertas, pela subida do pulso entre duas leituras
 abas:(a,b)=>Math.max(0,Math.round((b.v-a.v)*NUM.PULSO/(b.t-a.t)))};
