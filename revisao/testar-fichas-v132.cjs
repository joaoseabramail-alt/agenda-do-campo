// v132 — isolamentos históricos, 20 notas, integridade e contagens mensais.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,sha}=require('./gerar-fichas-v132.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===m.base_sha256?raw:(process.env.AGENDA_V132_BASE?fs.readFileSync(process.env.AGENDA_V132_BASE,'utf8'):show('9964387','plantas.json'));
assert.equal(sha(old),m.base_sha256,'Base histórica incorreta');assert.equal(m.base,'9964387');assert.equal(m.cache,'agenda-v132');
const expected=make(old);assert.equal(sha(expected),m.output_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_sha256,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_sha256,'v132 não aplicada');
let cache;if(got===m.base_sha256||got===m.output_sha256)cache=fs.readFileSync('sw.js','utf8');
else if(process.env.AGENDA_V132_OUTPUT_COMMIT){cache=show(process.env.AGENDA_V132_OUTPUT_COMMIT,'sw.js');assert.equal(sha(show(process.env.AGENDA_V132_OUTPUT_COMMIT,'plantas.json')),m.output_sha256);}
else{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v132["']/.test(s));}
assert(cache&&/const C=["']agenda-v132["']/.test(cache),'Cache v132 incorreta');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.equal(m.notas.length,20);assert.deepEqual(m.meses_alterados,[]);assert.deepEqual(m.estados_alterados,[]);
const changed=new Set(m.notas.map(x=>x.id));assert.equal(changed.size,20);
for(const p of next.plantas){const q=before.get(p.id);assert(q,'ID novo '+p.id);if(!changed.has(p.id)){assert.deepEqual(p,q,'Alteração inesperada '+p.id);continue;}const a=structuredClone(p),b=structuredClone(q);b.propagacao.alporquia.nota=a.propagacao.alporquia.nota;assert.deepEqual(a,b,'Alteração extra '+p.id);}
for(const a of m.notas){const p=next.plantas.find(x=>x.id===a.id);assert.equal(p.propagacao.alporquia.nota,a.nota_nova);assert(a.nota_nova.length<=200,a.id+' >200');assert(p.propagacao.alporquia.meses.includes(5));}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao','plantacao','colheita','poda']){const count=db=>db.plantas.filter(p=>p[type]?.meses?.includes(month)||p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+' '+month);}
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.treat_sha256);
console.log('Teste v132 OK',m.output_sha256,'20 notas; zero meses ou estados alterados');
