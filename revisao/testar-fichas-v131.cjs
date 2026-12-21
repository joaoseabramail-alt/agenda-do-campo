// v131 — isolamento histórico, notas removidas, alternativas e calendários invariantes.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,BASE,OUTPUT,sha}=require('./gerar-fichas-v131.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===BASE?raw:(process.env.AGENDA_V131_BASE?fs.readFileSync(process.env.AGENDA_V131_BASE,'utf8'):show('50078ea','plantas.json'));
assert.equal(sha(old),BASE,'Base histórica incorreta');assert.equal(m.base,'50078ea');assert.equal(m.cache,'agenda-v131');
const expected=make(old);assert.equal(sha(expected),OUTPUT);
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'v131 não aplicada');
let cache;if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');
else if(process.env.AGENDA_V131_OUTPUT_COMMIT){cache=show(process.env.AGENDA_V131_OUTPUT_COMMIT,'sw.js');assert.equal(sha(show(process.env.AGENDA_V131_OUTPUT_COMMIT,'plantas.json')),OUTPUT,'OUTPUT publicado v131 incorreto');}
else{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v131["']/.test(s));}
assert(cache&&/const C=["']agenda-v131["']/.test(cache),'Cache v131 incorreta');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.equal(m.notas_removidas.length,16);assert.equal(m.alternativas.length,6);assert.deepEqual(m.meses_alterados,[]);assert.deepEqual(m.estados_alterados,[]);
const changed=new Set([...m.notas_removidas.map(x=>x.id),...m.alternativas.map(x=>x.id)]);
for(const p of next.plantas){const q=before.get(p.id);assert(q,'ID novo '+p.id);if(!changed.has(p.id)){assert.deepEqual(p,q,'Alteração inesperada '+p.id);continue;}const a=structuredClone(p),b=structuredClone(q);for(const n of m.notas_removidas.filter(x=>x.id===p.id))delete b.notas.alp[String(n.mes)];const al=m.alternativas.find(x=>x.id===p.id);if(al)b.propagacao.alporquia.nota=a.propagacao.alporquia.nota;assert.deepEqual(a,b,'Alteração extra '+p.id);}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao','plantacao','colheita','poda']){const count=db=>db.plantas.filter(p=>p[type]?.meses?.includes(month)||p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+' '+month);}
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.treat_sha256);
console.log('Teste v131 OK',OUTPUT,'16 notas; seis alternativas; zero meses ou estados alterados');
