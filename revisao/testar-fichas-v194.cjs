'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v194.json');
const args=process.argv.slice(2),apply=args.includes('--aplicar'),verify=args.includes('--verificar'),manifestOnly=args.includes('--manifest-only');
assert(!(apply&&verify),'--aplicar e --verificar não podem ser combinados');
for(const a of args)assert(['--aplicar','--verificar','--manifest-only'].includes(a),'Opção desconhecida: '+a);
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const read=f=>fs.readFileSync(f,'utf8');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:24_000_000});
assert.equal(m.versao,'v194');assert.equal(m.base_commit,'2fab30d');assert.equal(m.cache,'agenda-v194');assert.equal(m.data_consulta,'2026-12-29');
assert.match(m.base_sha256,/^[a-f0-9]{64}$/);assert.equal(m.fichas.length,16);
assert.equal(new Set(m.fichas.map(f=>f.id+'|'+f.campo)).size,16);
const counts={legal:0,nota_sardoura:0,parcial:0,provisorio:0};
for(const f of m.fichas){
 assert(['legal','nota_sardoura'].includes(f.campo));counts[f.campo]++;
 assert(['parcial','provisorio'].includes(f.estado_depois));counts[f.estado_depois]++;
 assert.equal(typeof f.antes,'string');assert.equal(typeof f.depois,'string');
 assert(f.id&&f.nome&&f.nota_tecnica);
 if(f.campo==='legal'&&f.id!=='budleia')assert.equal(f.antes,f.depois,'Textos legais têm de ficar intactos');
 else {assert(f.depois.length<=260,'Texto demasiado extenso: '+f.nome);assert(f.depois.length>0)}
 if(f.estado_depois==='parcial')assert(f.fontes.length>0,'Sem fonte direta: '+f.nome);
 else assert.equal(f.fontes.length,0,'Provisória sem fonte verificada: '+f.nome);
 const urls=new Set();
 for(const source of f.fontes){
  assert(source.url?.startsWith('https://'));assert(!urls.has(source.url),'URL repetido: '+f.nome);urls.add(source.url);
  assert(source.titulo&&source.frase_literal&&source.frase_literal!=='não lido');
  assert.equal(source.consultado,'2026-12-29');assert.deepEqual(source.sustenta,['texto']);
  assert(Array.isArray(source.frases_adicionais));
 }
}
assert.deepEqual(counts,{legal:5,nota_sardoura:11,parcial:16,provisorio:0});
assert(m.fontes_contexto.length>=6);
for(const c of m.fontes_contexto){assert(c.url?.startsWith('https://'));assert(c.frase_literal&&c.artigo);assert.equal(c.consultado,'2026-12-29');assert.deepEqual(c.sustenta,[])}
if(manifestOnly){console.log('Manifesto v194 OK:',counts);process.exit(0)}
if(verify)assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 após --aplicar');
const current=read('plantas.json'),currentSha=hash(current);
const base=currentSha===m.base_sha256?current:(process.env.AGENDA_V194_BASE?read(process.env.AGENDA_V194_BASE):show(m.base_commit,'plantas.json'));
assert.equal(hash(base),m.base_sha256,'SHA da base 2fab30d divergente');
let original=JSON.parse(base),result=JSON.parse(base);assert.equal(result.plantas.length,161);
const rows=new Map(result.plantas.map(x=>[x.id,x]));
for(const f of m.fichas){
 const p=rows.get(f.id);assert(p,'ID não encontrado '+f.id);
 assert.equal(p.nome,f.nome,'Nome divergente '+f.id);
 assert.equal(p[f.campo],f.antes,'Base divergente '+f.nome+'/'+f.campo);
 assert.equal(p.revisao[f.campo].estado,'provisorio','Revisão inesperada '+f.nome+'/'+f.campo);
 assert.deepEqual(p.revisao[f.campo].fontes,[],'Fontes anteriores inesperadas '+f.nome+'/'+f.campo);
 if(f.estado_depois==='provisorio')continue;
 p[f.campo]=f.depois;
 const r=structuredClone(p.revisao[f.campo]);r.estado='parcial';r.data_revisao='2026-12-29';
 r.alcance={verificado:['texto'],por_rever:['tecnica']};
 r.fontes=f.fontes.map(s=>({titulo:s.titulo,url:s.url,seccao:s.seccao,consultado:s.consultado,sustenta:s.sustenta}));
 r.nota=f.nota_tecnica;
 p.revisao[f.campo]=r;
}
assert.deepEqual(Object.keys(original),Object.keys(result),'Chaves de topo alteradas');
for(let i=0;i<original.plantas.length;i++){
 const o=original.plantas[i],n=result.plantas[i];assert.equal(o.id,n.id);
 const selected=m.fichas.filter(f=>f.id===o.id&&f.estado_depois==='parcial');
 if(!selected.length)assert.deepEqual(o,n,'Ficha fora do âmbito alterada: '+o.id);
 else{
  const a=structuredClone(o),b=structuredClone(n);
  for(const f of selected){delete a[f.campo];delete b[f.campo];delete a.revisao[f.campo];delete b.revisao[f.campo]}
  assert.deepEqual(a,b,'Alteração indevida em '+o.id);
 }
}
const after=JSON.stringify(result,null,1)+'\n',output=hash(after);
if(m.output_sha256!==null)assert.equal(output,m.output_sha256,'SHA do resultado diferente do manifesto');
if(apply){assert.equal(currentSha,m.base_sha256,'--aplicar requer plantas.json da base 2fab30d');fs.writeFileSync('plantas.json',after);console.log('plantas.json SHA-256:',output)}
else if(verify){assert.equal(currentSha,output,'Estado atual não coincide com o resultado da v194');console.log('v194 verificada:',output)}
else console.log('v194 sem opções OK: histórico validado; SHA calculado',output,'sem modificar ficheiros');
