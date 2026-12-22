// v123 — teste de reprodução, coerência das fontes, cache e imutabilidade de meses.
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const {make,m,BASE,OUTPUT,sha}=require('./gerar-fichas-v123.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const file='plantas.json',raw=fs.readFileSync(file,'utf8'),got=sha(raw);
const base=got===BASE?raw:(process.env.AGENDA_V123_BASE?fs.readFileSync(process.env.AGENDA_V123_BASE,'utf8'):show('c7faf33',file));
if(got!==BASE&&got!==OUTPUT)assert.equal(sha(show('cedfdbd',file)),OUTPUT,'OUTPUT publicado v123 incorreto');
assert.equal(sha(base),BASE);assert.equal(m.base,'c7faf33');assert.equal(m.cache,'agenda-v123');
const out=make(base);assert.equal(sha(out),OUTPUT);
if(process.argv.includes('--aplicar')){assert.equal(got,BASE);fs.writeFileSync(file,out);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT);
let cache;if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');else cache=show('cedfdbd','sw.js');
assert(cache&&/const C=["']agenda-v123["']/.test(cache),'Cache v123 incorreta');
const before=JSON.parse(base),after=JSON.parse(out),index=new Map(before.plantas.map(p=>[p.id,p]));
const changes=new Set(m.alteracoes.map(a=>a.id));assert.equal(changes.size,5);
for(const p of after.plantas){const q=index.get(p.id);assert(q);if(!changes.has(p.id)){assert.deepEqual(p,q);continue;}const a=m.alteracoes.find(v=>v.id===p.id);const left=structuredClone(p),right=structuredClone(q);const part=a.campo.split('.')[1];left.propagacao[part].nota=right.propagacao[part].nota;left.revisao[a.campo]=right.revisao[a.campo];assert.deepEqual(left,right,'Alteração indevida '+p.id);assert.deepEqual(p.propagacao[part].meses,q.propagacao[part].meses);assert.equal(p.propagacao[part].dificuldade,q.propagacao[part].dificuldade);if(a.tipo==='promover')assert.equal(p.revisao[a.campo].estado,'parcial');}
for(let mes=1;mes<=12;mes++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao']){const count=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(mes)).length;assert.equal(count(after),count(before),type+':'+mes);}
for(const type of ['plantacao','colheita'])assert.deepEqual(after.plantas.map(p=>p[type]),before.plantas.map(p=>p[type]));
assert.equal(sha(require('node:child_process').execFileSync('git',['show','cedfdbd:tratamentos.json'],{encoding:'utf8',maxBuffer:10000000})),'e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2');
console.log('Teste v123 OK',OUTPUT);
