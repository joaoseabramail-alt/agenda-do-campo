// v134 — isolamentos históricos, 40 alterações textuais, preservação de avisos/calendários.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,sha}=require('./gerar-fichas-v134.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===m.base_sha256?raw:(process.env.AGENDA_V134_BASE?fs.readFileSync(process.env.AGENDA_V134_BASE,'utf8'):show('d715914','plantas.json'));
assert.equal(sha(old),m.base_sha256);assert.equal(m.base,'d715914');assert.equal(m.cache,'agenda-v134');
const expected=make(old);assert.equal(sha(expected),m.output_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_sha256,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_sha256,'v134 não aplicada');
let cache;if(got===m.base_sha256||got===m.output_sha256)cache=fs.readFileSync('sw.js','utf8');
else if(process.env.AGENDA_V134_OUTPUT_COMMIT){cache=show(process.env.AGENDA_V134_OUTPUT_COMMIT,'sw.js');assert.equal(sha(show(process.env.AGENDA_V134_OUTPUT_COMMIT,'plantas.json')),m.output_sha256);}
else{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v134["']/.test(s));}
assert(cache&&/const C=["']agenda-v134["']/.test(cache),'Cache v134 incorreta');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.equal(m.alteracoes.length,40);assert.deepEqual(m.meses_alterados,[]);assert.deepEqual(m.estados_alterados,[]);
for(const p of next.plantas){const q=before.get(p.id);assert(q,'ID novo '+p.id);const a=structuredClone(p),b=structuredClone(q);for(const n of m.alteracoes.filter(x=>x.id===p.id)){assert.equal(q.propagacao[n.metodo].nota,n.anterior);assert.equal(p.propagacao[n.metodo].nota,n.nova);b.propagacao[n.metodo].nota=a.propagacao[n.metodo].nota;}assert.deepEqual(a,b,'Alteração extra '+p.id);}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao','plantacao','colheita','poda']){const count=db=>db.plantas.filter(p=>p[type]?.meses?.includes(month)||p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+' '+month);}
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.treat_sha256);
console.log('Teste v134 OK',m.output_sha256,'40 notas; zero meses ou estados alterados');
