// v119 — propagação, cache, regressões mensais e isolamento histórico.
const fs=require('node:fs'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='63715eb2286060483ab6179a9f4698316971ce65c392a8e83359f0a10b6c5a7d',OUTPUT='a85ca5bb6fad36276ad50353253b13d8ba66557f189c9e4cbede6f3b5cb2826e',TREAT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2',BASECOMMIT='d6a4e76';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const {make,m}=require('./gerar-fichas-v119.cjs');
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===BASE?raw:(process.env.AGENDA_V119_BASE?fs.readFileSync(process.env.AGENDA_V119_BASE,'utf8'):show(BASECOMMIT,'plantas.json'));
assert.equal(sha(old),BASE,'Base histórica incorreta');assert.equal(m.base,BASECOMMIT);assert.equal(m.cache,'agenda-v119');assert.equal(m.alteracoes.length,9);
const expected=make(old);assert.equal(sha(expected),OUTPUT,'SHA de saída incorreto');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'v119 não aplicada');
let cache;if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');else{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v119["']/.test(s));}
assert(cache&&/const C=["']agenda-v119["']/.test(cache),'Cache v119 não encontrada');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
const ids=new Set(m.alteracoes.map(a=>a.id));for(const p of next.plantas){const q=before.get(p.id);assert(q);if(!ids.has(p.id)){assert.deepEqual(p,q);continue;}const oldMonths=q.propagacao.estacas.meses,newMonths=p.propagacao.estacas.meses;assert.deepEqual(newMonths,oldMonths,'Meses mudados '+p.id);assert.equal(p.revisao['propagacao.estacas'].estado,'parcial');const x=structuredClone(p);x.propagacao.estacas.nota=q.propagacao.estacas.nota;x.revisao['propagacao.estacas']=q.revisao['propagacao.estacas'];assert.deepEqual(x,q,'Alteração fora do âmbito '+p.id);}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao']){const count=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+' '+month);}
assert.deepEqual(next.plantas.map(p=>p.plantacao),prev.plantas.map(p=>p.plantacao));assert.deepEqual(next.plantas.map(p=>p.colheita),prev.plantas.map(p=>p.colheita));assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),TREAT);
console.log('Teste v119 OK',OUTPUT);
