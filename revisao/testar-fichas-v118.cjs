// v118 — integridade das 22 colheitas, contagens mensais e cache histórica.
const fs=require('node:fs'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='6f32015646b99a1364ce39800b381199ea335019f5891642891040783e190187',OUTPUT='63715eb2286060483ab6179a9f4698316971ce65c392a8e83359f0a10b6c5a7d',TREAT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2',BASECOMMIT='81398d3';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const {make,m}=require('./gerar-fichas-v118.cjs');
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===BASE?raw:(process.env.AGENDA_V118_BASE?fs.readFileSync(process.env.AGENDA_V118_BASE,'utf8'):show(BASECOMMIT,'plantas.json'));
assert.equal(sha(old),BASE,'Base histórica incorreta');assert.equal(m.base,BASECOMMIT);assert.equal(m.cache,'agenda-v118');assert.equal(m.alteracoes.length,22);
const expected=make(old);assert.equal(sha(expected),OUTPUT,'SHA de saída incorreto');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'v118 não aplicada');
// Na ronda seguinte, a cache e os dados OUTPUT vêm do commit publicado, nunca do commit BASE.
let cache;if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');else{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v118["']/.test(s));}
assert(cache&&/const C=["']agenda-v118["']/.test(cache),'Cache v118 não encontrada');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
const byId=new Map(m.alteracoes.map(a=>[a.id,a]));const byProp=new Map(m.propagacao.map(a=>[a.id,a]));
for(const p of next.plantas){const q=before.get(p.id);assert(q);const a=byId.get(p.id),prop=byProp.get(p.id);if(!a&&!prop){assert.deepEqual(p,q);continue;}assert.deepEqual(p.colheita,q.colheita);if(prop&&!a){const x=structuredClone(p),y=structuredClone(q);assert.equal(x.propagacao.estacas.nota,prop.nota_visivel);y.propagacao.estacas.nota=prop.nota_visivel;y.revisao['propagacao.estacas']=x.revisao['propagacao.estacas'];assert.deepEqual(x,y);continue;}
 assert.deepEqual(p.notas.colheita,Object.fromEntries(q.colheita.map(month=>[String(month),a.nota_visivel])));
 assert.equal(q.revisao.colheita.estado,'provisorio');assert.equal(p.revisao.colheita.estado,'parcial');
 const x=structuredClone(p),y=structuredClone(q);delete x.notas.colheita;if(!Object.keys(x.notas).length)delete x.notas;y.revisao.colheita=x.revisao.colheita;assert.deepEqual(x,y,'Outros campos alterados '+p.id);
}
for(let month=1;month<=12;month++){const count=db=>db.plantas.filter(p=>p.colheita?.includes(month)).length;assert.equal(count(next),count(prev),'Colheita mês '+month);for(const field of ['plantacao','poda'])assert.deepEqual(next.plantas.map(p=>p[field]),prev.plantas.map(p=>p[field]));}
assert.equal(m.propagacao.length,3);for(const p of next.plantas){const q=before.get(p.id);if(!byProp.has(p.id))assert.deepEqual(p.propagacao,q.propagacao);}assert.match(fs.readFileSync('index.html','utf8'),/const nota=nm\(p,"colheita",m\)/);
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),TREAT);
console.log('Teste v118 OK',OUTPUT);
