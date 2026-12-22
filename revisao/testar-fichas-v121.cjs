// v121 — deterministic output, historical isolation, cache and monthly count invariance.
const fs=require('node:fs'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='7af1e5cd652f4cb99c148020bc09d76233aaeb5d553e180568a05863cfab2ff1',OUTPUT='15e623c37555a1243ec60b8a9673364e8b2b217990e3b5d02837e19c94ed3760',TREAT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2',COMMIT='8cb7bf6';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const {make,m}=require('./gerar-fichas-v121.cjs');
const data=fs.readFileSync('plantas.json','utf8'),got=sha(data);
const old=got===BASE?data:(process.env.AGENDA_V121_BASE?fs.readFileSync(process.env.AGENDA_V121_BASE,'utf8'):show(COMMIT,'plantas.json'));
assert.equal(sha(old),BASE,'Base histórica incorreta');if(got!==BASE&&got!==OUTPUT)assert.equal(sha(show('6dc34ce','plantas.json')),OUTPUT,'Output v121 publicado incorreto');assert.equal(m.base,COMMIT);assert.equal(m.cache,'agenda-v121');
const expected=make(old);assert.equal(sha(expected),OUTPUT,'SHA de saída incorreto');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'v121 não aplicada');
let cache;if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');else cache=show('6dc34ce','sw.js');
assert(cache&&/const C=["']agenda-v121["']/.test(cache),'Cache v121 incorreta');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
const changed=new Set([...m.enxertias.map(a=>a.id),'mirtilo']);
for(const p of next.plantas){const q=before.get(p.id);assert(q);if(!changed.has(p.id)){assert.deepEqual(p,q);continue;}const a=structuredClone(p),b=structuredClone(q);if(p.id==='mirtilo')a.notas.estacas=b.notas.estacas;else a.propagacao.enxertia.nota=b.propagacao.enxertia.nota;assert.deepEqual(a,b,'Alteração inesperada '+p.id);}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao']){const count=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+' '+month);}
for(const type of ['colheita','plantacao'])assert.deepEqual(next.plantas.map(p=>p[type]),prev.plantas.map(p=>p[type]));
assert.equal(sha(require('node:child_process').execFileSync('git',['show','6dc34ce:tratamentos.json'],{encoding:'utf8',maxBuffer:10000000})),TREAT);
for(const [month,note] of Object.entries(m.mirtilo.notas))assert.equal(next.plantas.find(p=>p.id==='mirtilo').notas.estacas[month],note);
console.log('Teste v121 OK',OUTPUT);
