const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {generate,hash,m}=require('./gerar-fichas-v172.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const live=fs.readFileSync('plantas.json','utf8');const base=hash(live)===m.base_sha256?live:(process.env.AGENDA_V172_BASE?fs.readFileSync(process.env.AGENDA_V172_BASE,'utf8'):show('56bf106','plantas.json'));
const output=generate(base),old=JSON.parse(base),result=JSON.parse(output);
if(process.argv.includes('--aplicar')){assert.equal(hash(live),m.base_sha256,'--aplicar exige BASE v171');fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar'))assert.equal(hash(fs.readFileSync('plantas.json','utf8')),m.output_sha256);
const A=structuredClone(result),by=new Map(A.plantas.map(p=>[p.id,p]));for(const q of m.alteracoes){assert(['toxicidade','revisao.toxicidade'].includes(q.campo));const p=by.get(q.id);if(q.campo==='toxicidade')p.toxicidade=structuredClone(q.antes);else p.revisao.toxicidade=structuredClone(q.antes);}assert.deepEqual(A,old,'Alteração não autorizada');
const tokens=['luvas','cães','gatos','crianças','cavalos','não queime','alergia','identificada'];
for(const q of m.alteracoes.filter(q=>q.campo==='toxicidade')){
 const reason=m.motivos[q.id]||'';const next=q.depois||'';assert(!next||next.length<=260,'Limite aviso: '+q.id);assert(!next.includes('..'));
 for(const token of tokens){const previous=q.antes||'';if(previous.toLocaleLowerCase('pt-PT').includes(token)&&!next.toString().toLocaleLowerCase('pt-PT').includes(token)){
 assert(reason.includes('EXCEÇÃO AUTORIZADA '+token),'Perda de proteção '+token+' na '+q.id);
 }}
 const p=result.plantas.find(x=>x.id===q.id);if(next)assert(p.revisao.toxicidade.fontes.some(f=>f.sustenta&&f.sustenta.includes('texto')),'Sem fonte '+q.id);
}
assert.equal(result.plantas.find(p=>p.id==='rabanete').toxicidade,null);
assert.equal(result.plantas.find(p=>p.id==='rabanete').revisao.toxicidade.estado,'provisorio');
for(const file of ['tratamentos.json','calendario.json'])assert.equal(hash(fs.readFileSync(file,'utf8')),file==='tratamentos.json'?'585a81aeff7d9aa4a8a05c0ee204ef303ab2881b783616e5dbe5cb257478bfb0':'d63886805448c0d804a872d436e5a532c505620a21338e5466c5adf78f77518e');
const sw=fs.readFileSync('sw.js','utf8');assert((sw.includes('agenda-v172')?sw:show('e0b39ea','sw.js')).includes('agenda-v172'));console.log('Teste v172 OK; campos:',m.alteracoes.length);
