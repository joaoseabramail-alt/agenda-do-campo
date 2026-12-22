// v120 — regression test, immutable base, monthly counts and service worker cache.
const fs=require('node:fs'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='a85ca5bb6fad36276ad50353253b13d8ba66557f189c9e4cbede6f3b5cb2826e',OUTPUT='7af1e5cd652f4cb99c148020bc09d76233aaeb5d553e180568a05863cfab2ff1',TREAT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2',COMMIT='df42f76';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const {make,m}=require('./gerar-fichas-v120.cjs');
const data=fs.readFileSync('plantas.json','utf8'),got=sha(data);
const old=got===BASE?data:(process.env.AGENDA_V120_BASE?fs.readFileSync(process.env.AGENDA_V120_BASE,'utf8'):show(COMMIT,'plantas.json'));
assert.equal(sha(old),BASE,'Base histórica incorreta');assert.equal(m.base,COMMIT);assert.equal(m.cache,'agenda-v120');
const expected=make(old);assert.equal(sha(expected),OUTPUT,'SHA de saída incorreto');if(![BASE,OUTPUT].includes(got))assert.equal(sha(show('8cb7bf6','plantas.json')),OUTPUT,'OUTPUT publicado da v120 incorreto');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'v120 não aplicada');
let cache;if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');else cache=show('8cb7bf6','sw.js');
assert(cache&&/const C=["']agenda-v120["']/.test(cache),'Cache v120 incorreta');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
const changed=new Set([...m.sementeira.map(a=>a.id),...m.enxertia.map(a=>a.id),'mirtilo']);
for(const p of next.plantas){const q=before.get(p.id);assert(q);if(!changed.has(p.id)){assert.deepEqual(p,q);continue;}const a=structuredClone(p);const b=structuredClone(q);if(p.id==='mirtilo'){a.notas.estacas=b.notas.estacas;a.propagacao.estacas.nota=b.propagacao.estacas.nota;}if(m.sementeira.some(z=>z.id===p.id))a.propagacao.sementeira.nota=b.propagacao.sementeira.nota;if(m.enxertia.some(z=>z.id===p.id))a.propagacao.enxertia.nota=b.propagacao.enxertia.nota;assert.deepEqual(a,b,'Alteração inesperada '+p.id);}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao']){const count=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+' '+month);}
assert.deepEqual(next.plantas.map(p=>p.colheita),prev.plantas.map(p=>p.colheita));assert.deepEqual(next.plantas.map(p=>p.plantacao),prev.plantas.map(p=>p.plantacao));assert.equal(sha(require('node:child_process').execFileSync('git',['show','8cb7bf6:tratamentos.json'],{encoding:'utf8',maxBuffer:10000000})),TREAT);
assert.equal(next.plantas.find(p=>p.id==='mirtilo').notas.estacas['6'],m.mirtilo.notas['6']);
assert.equal(next.plantas.find(p=>p.id==='mirtilo').notas.estacas['7'],m.mirtilo.notas['7']);
console.log('Teste v120 OK',OUTPUT);
