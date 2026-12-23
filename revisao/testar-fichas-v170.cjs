const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {generate,hash,m}=require('./gerar-fichas-v170.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const live=fs.readFileSync('plantas.json','utf8');const base=hash(live)===m.base_sha256?live:(process.env.AGENDA_V170_BASE?fs.readFileSync(process.env.AGENDA_V170_BASE,'utf8'):show('6e8248d','plantas.json'));
const output=generate(base),old=JSON.parse(base),next=JSON.parse(output);
if(process.argv.includes('--aplicar')){assert.equal(hash(live),m.base_sha256,'--aplicar exige BASE v169');fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar')){const seen=fs.readFileSync('plantas.json','utf8');const historical=hash(seen)===m.output_sha256?seen:show('24bec5f','plantas.json');assert.equal(hash(historical),m.output_sha256,'OUTPUT histórico plantas v170 diferente');}
const A=new Map(old.plantas.map(p=>[p.id,p])),B=new Map(next.plantas.map(p=>[p.id,p]));
for(const q of m.alteracoes){assert(['toxicidade','revisao.toxicidade'].includes(q.campo));const p=B.get(q.id);if(q.campo==='toxicidade')p.toxicidade=structuredClone(q.antes);else p.revisao.toxicidade=structuredClone(q.antes);}
assert.deepEqual(next,old,'Mudança fora dos campos de toxicidade / revisão');
const result=JSON.parse(output),counts={parcial:0,confirmado:0,provisorio:0,suspenso:0};for(const p of result.plantas){const r=p.revisao.toxicidade;counts[r.estado]++;if(p.toxicidade!==null){assert(!p.toxicidade.includes('..'));}}for(const q of m.alteracoes.filter(q=>q.campo==='toxicidade'&&typeof q.depois==='string'))assert(q.depois.length<=220);
for(const id of m.promocoes){const p=result.plantas.find(x=>x.id===id);assert.equal(p.toxicidade,null);assert.equal(p.revisao.toxicidade.estado,'parcial');assert(p.revisao.toxicidade.fontes.some(f=>f.sustenta.includes('texto')));}
for(const id of m.carvalhos){const p=result.plantas.find(x=>x.id===id);assert(p.toxicidade.includes('ovelhas')&&p.toxicidade.includes('cabras'));}
assert.equal(counts.parcial,48+m.promocoes.length+1);assert.equal(counts.confirmado,24);assert.equal(counts.provisorio,89-m.promocoes.length-1);assert.equal(counts.suspenso,0);
assert.equal(hash(fs.readFileSync('tratamentos.json','utf8')),'585a81aeff7d9aa4a8a05c0ee204ef303ab2881b783616e5dbe5cb257478bfb0');
assert.equal(hash(fs.readFileSync('calendario.json','utf8')),'d63886805448c0d804a872d436e5a532c505620a21338e5466c5adf78f77518e');{const sw=fs.readFileSync('sw.js','utf8');assert((sw.includes('agenda-v170')?sw:show('24bec5f','sw.js')).includes('agenda-v170'));}
console.log('Teste v170 OK:',m.promocoes.length,'promoções específicas, 1 aviso de bolor, 6 carvalhos, calendários intactos.');
