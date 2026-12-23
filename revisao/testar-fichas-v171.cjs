const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {generate,hash,m}=require('./gerar-fichas-v171.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const live=fs.readFileSync('plantas.json','utf8');const base=hash(live)===m.base_sha256?live:(process.env.AGENDA_V171_BASE?fs.readFileSync(process.env.AGENDA_V171_BASE,'utf8'):show('24bec5f','plantas.json'));
const output=generate(base),old=JSON.parse(base),result=JSON.parse(output);
if(process.argv.includes('--aplicar')){assert.equal(hash(live),m.base_sha256,'--aplicar exige BASE v170');fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar')){const seen=fs.readFileSync('plantas.json','utf8');const historical=hash(seen)===m.output_sha256?seen:show('56bf106','plantas.json');assert.equal(hash(historical),m.output_sha256,'OUTPUT histórico plantas v171 diferente');}
const A=structuredClone(result),by=new Map(A.plantas.map(p=>[p.id,p]));for(const q of m.alteracoes){assert(['toxicidade','revisao.toxicidade'].includes(q.campo));const p=by.get(q.id);if(q.campo==='toxicidade')p.toxicidade=structuredClone(q.antes);else p.revisao.toxicidade=structuredClone(q.antes);}assert.deepEqual(A,old,'Alteração não autorizada');
for(const q of m.alteracoes.filter(q=>q.campo==='toxicidade')){assert(typeof q.depois==='string'&&q.depois.length<=220,q.id);assert(!q.depois.includes('..'));const p=result.plantas.find(x=>x.id===q.id);assert(p.revisao.toxicidade.fontes.some(f=>f.sustenta.includes('texto')));}

const cnt=x=>x.plantas.map(p=>p.revisao.toxicidade.estado).reduce((a,s)=>(a[s]=(a[s]||0)+1,a),{});console.log('Revisões toxicidade',cnt(result));
assert.equal(hash(fs.readFileSync('tratamentos.json','utf8')),'585a81aeff7d9aa4a8a05c0ee204ef303ab2881b783616e5dbe5cb257478bfb0');
assert.equal(hash(fs.readFileSync('calendario.json','utf8')),'d63886805448c0d804a872d436e5a532c505620a21338e5466c5adf78f77518e');{const sw=fs.readFileSync('sw.js','utf8');assert((sw.includes('agenda-v171')?sw:show('56bf106','sw.js')).includes('agenda-v171'));}console.log('Teste v171 OK',m.ids.length,'espécies com avisos revistos.');
