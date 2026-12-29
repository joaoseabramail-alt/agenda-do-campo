'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v187.json');
const aplicar=process.argv.includes('--aplicar'), verificar=process.argv.includes('--verificar'), soManifesto=process.argv.includes('--manifest-only');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const hist=(f)=>cp.execFileSync('git',['show',`${m.base_commit}:${f}`],{encoding:'utf8',maxBuffer:30_000_000});
const safe=x=>structuredClone(x);
assert.equal(m.versao,'v187');assert.equal(m.cache,'agenda-v187');assert.equal(m.base_commit,'8b0ec8e');
assert.equal(m.base_sha256,'54e5c0669453a33673bdc5cf54b2c960c8f0684e9342d9f9d46f383cade187dc');
assert.equal(m.alteracoes.length,23);assert.equal(m.conservados_provisorios.length,1);
assert.equal(new Set(m.alteracoes.map(a=>a.campo+'|'+a.nome)).size,23);
assert.deepEqual(m.conservados_provisorios.map(a=>a.campo+'|'+a.nome).sort(),['solo|Carvalho-cerquinho']);
assert(m.meses_inalterados);
for(const a of m.alteracoes){
 assert(['solo','exposicao'].includes(a.campo));assert(a.nome&&typeof a.antes==='string'&&typeof a.depois==='string');
 assert(a.url_fonte.startsWith('https://'));assert(a.frase_fonte&&a.justificacao!==undefined);
 assert.equal(a.confirmado_so_texto,true);
}
if(soManifesto){console.log('Manifesto real v187 OK: 23 alterações e 1 campo mantido provisório');process.exit(0)}
if(verificar)assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 após --aplicar');
else assert(m.output_sha256===null||/^[a-f0-9]{64}$/.test(m.output_sha256));
const current=fs.readFileSync('plantas.json','utf8'),currentSHA=sha(current);
const base=aplicar?current:(currentSHA===m.base_sha256?current:hist('plantas.json'));
assert.equal(sha(base),m.base_sha256,'BASE deve ser plantas.json integral do commit 8b0ec8e');
const old=JSON.parse(base),next=JSON.parse(base);assert.equal(old.plantas.length,161);
const beforeMap=new Map(old.plantas.map(p=>[p.nome,p]));
for(const a of m.alteracoes){
 let p=next.plantas.find(x=>x.nome===a.nome),prev=beforeMap.get(a.nome);
 assert(p&&prev,'Nome ausente: '+a.nome);
 assert.equal(prev[a.campo],a.antes,'Base divergente '+a.nome+'/'+a.campo);
 assert.equal(prev.revisao[a.campo].estado,'provisorio','Estado de base divergente '+a.nome+'/'+a.campo);
 p[a.campo]=a.depois;
 const rev=p.revisao[a.campo];rev.estado='parcial';rev.data_revisao='2026-12-29';
 rev.alcance={verificado:['texto'],por_rever:['identificacao']};
 rev.nota=(a.justificacao||'Texto conferido em fonte direta da espécie').replace(/\.?$/,'.')+' Identificação e adaptação ao local continuam por confirmar.';
 assert(Array.isArray(rev.fontes)&&rev.fontes.length>0,'Falta fonte original '+a.nome+'/'+a.campo);
 if(!rev.fontes.some(f=>f.url===a.url_fonte))rev.fontes.push({titulo:'Fonte direta — '+a.nome,url:a.url_fonte,seccao:'Condições de cultivo / '+a.campo,consultado:'2026-12-29',sustenta:['texto']});
 assert.equal(new Set(rev.fontes.map(f=>f.url||f.ficheiro)).size,rev.fontes.length,'Fontes repetidas: '+a.nome);
 for(const f of rev.fontes)for(const aspecto of f.sustenta||[])assert(rev.alcance.verificado.includes(aspecto),'Fonte sustenta aspeto não verificado: '+a.nome+'/'+aspecto);
}
for(const z of m.conservados_provisorios){const a=beforeMap.get(z.nome),b=next.plantas.find(p=>p.nome===z.nome);assert.equal(a.revisao[z.campo].estado,'provisorio');assert.deepEqual(a.revisao[z.campo],b.revisao[z.campo]);assert.equal(a[z.campo],b[z.campo]);}
for(let i=0;i<old.plantas.length;i++){
 let a=old.plantas[i],b=next.plantas[i];assert.equal(a.nome,b.nome);
 let fields=m.alteracoes.filter(c=>c.nome===a.nome).map(c=>c.campo);
 const strip=(p)=>{p=safe(p);for(let f of fields){delete p[f];delete p.revisao[f]}return p};
 assert.deepEqual(strip(a),strip(b),'Alteração colateral: '+a.nome);
 if(!fields.length)assert.deepEqual(a,b,'Ficha não autorizada: '+a.nome);
}
// Não alterar a contagem ou a ordem dos meses nem outros campos visíveis.
for(let i=0;i<old.plantas.length;i++){
 const o=old.plantas[i],n=next.plantas[i];
 const monthData=p=>JSON.stringify({propagacao:Object.fromEntries(Object.entries(p.propagacao||{}).map(([k,v])=>[k,v.meses])),sementeira:p.sementeira?.meses,poda:p.poda,plantacao:p.plantacao?.meses,divisao:p.divisao,colheita:p.colheita,recolha:p.recolha_sementes});
 assert.equal(monthData(o),monthData(n),'Meses modificados: '+o.nome);
}
for(const [f,h] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]]){
 const raw=fs.readFileSync(f,'utf8'),historic=sha(raw)===h?raw:hist(f);
 assert.equal(sha(historic),h,'SHA histórico diferente: '+f);
}
const result=JSON.stringify(next,null,1)+'\n';const outsha=sha(result);
if(m.output_sha256!==null)assert.equal(outsha,m.output_sha256,'SHA calculado diferente do manifesto');
if(aplicar){assert.equal(currentSHA,m.base_sha256,'--aplicar exige que plantas.json seja BASE exata de 8b0ec8e');fs.writeFileSync('plantas.json',result)}
if(verificar)assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.output_sha256,'SHA atual difere do resultado');
console.log('Teste v187 OK: 23 alterações, 1 revisão inalterada; nenhum mês ou outro campo alterado');
console.log('SHA-256 plantas.json: '+outsha);
