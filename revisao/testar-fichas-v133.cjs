// v133 — isolamento histórico, 11 notas, alterações mensais justificadas, integridade total.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,sha}=require('./gerar-fichas-v133.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===m.base_sha256?raw:(process.env.AGENDA_V133_BASE?fs.readFileSync(process.env.AGENDA_V133_BASE,'utf8'):show('1dede9c','plantas.json'));
assert.equal(sha(old),m.base_sha256,'Base histórica incorreta');assert.equal(m.base,'1dede9c');assert.equal(m.cache,'agenda-v133');
const expected=make(old);assert.equal(sha(expected),m.output_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_sha256,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_sha256,'v133 não aplicada');
let cache;if(got===m.base_sha256||got===m.output_sha256)cache=fs.readFileSync('sw.js','utf8');
else if(process.env.AGENDA_V133_OUTPUT_COMMIT){cache=show(process.env.AGENDA_V133_OUTPUT_COMMIT,'sw.js');assert.equal(sha(show(process.env.AGENDA_V133_OUTPUT_COMMIT,'plantas.json')),m.output_sha256);}
else{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v133["']/.test(s));}
assert(cache&&/const C=["']agenda-v133["']/.test(cache),'Cache v133 incorreta');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.equal(m.notas.length,11);assert.equal(m.meses_alterados.length,3);assert.deepEqual(m.estados_alterados,[]);
const changed=new Set(m.notas.map(x=>x.id));assert.equal(changed.size,10);
for(const p of next.plantas){const q=before.get(p.id);assert(q,'ID novo '+p.id);if(!changed.has(p.id)){assert.deepEqual(p,q,'Alteração inesperada '+p.id);continue;}const a=structuredClone(p),b=structuredClone(q);for(const n of m.notas.filter(x=>x.id===p.id)){b.propagacao[n.metodo].nota=a.propagacao[n.metodo].nota;if(n.meses_novos)b.propagacao[n.metodo].meses=a.propagacao[n.metodo].meses;}assert.deepEqual(a,b,'Alteração extra '+p.id);}
for(const n of m.notas){const p=next.plantas.find(x=>x.id===n.id);assert.equal(p.propagacao[n.metodo].nota,n.nota_nova);assert(n.nota_nova.length<=200,n.id+' >200');}
const count=(db,kind,mes)=>db.plantas.filter(p=>p[kind]?.meses?.includes(mes)||p.propagacao?.[kind]?.meses?.includes(mes)).length;
const deltas=[];for(let mes=1;mes<=12;mes++)for(const kind of ['estacas','sementeira','alporquia','enxertia','divisao','plantacao','colheita','poda']){const d=count(next,kind,mes)-count(prev,kind,mes);if(d)deltas.push({kind,mes,delta:d});}
assert.deepEqual(deltas,[{kind:'estacas',mes:6,delta:1},{kind:'estacas',mes:7,delta:2},{kind:'estacas',mes:9,delta:-1},{kind:'estacas',mes:10,delta:-2},{kind:'estacas',mes:11,delta:-1}]);
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.treat_sha256);
console.log('Teste v133 OK',m.output_sha256,'11 notas; três calendários fundamentados');
