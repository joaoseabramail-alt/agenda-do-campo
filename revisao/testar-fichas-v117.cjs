// v117 — notas de colheita visíveis, estabilidade dos calendários e cache histórica.
const fs=require('node:fs'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='71ac87ce17cc1bef75fb354a68d9dc36412971128b6932d590c22ca3382acff8',OUTPUT='6f32015646b99a1364ce39800b381199ea335019f5891642891040783e190187',TREAT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2',COMMIT='7cb222b';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const {make,m}=require('./gerar-fichas-v117.cjs');
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===BASE?raw:(process.env.AGENDA_V117_BASE?fs.readFileSync(process.env.AGENDA_V117_BASE,'utf8'):show(COMMIT,'plantas.json'));
assert.equal(sha(old),BASE,'Base histórica incorreta');assert.equal(m.base,COMMIT);assert.equal(m.cache,'agenda-v117');assert.equal(m.alteracoes.length,11);
const expected=make(old);assert.equal(sha(expected),OUTPUT,'SHA de saída incorreto');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'v117 não aplicada');
let cache;if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');else{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v117["']/.test(s));}
assert(cache&&/const C=["']agenda-v117["']/.test(cache),'Cache v117 não encontrada');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
const ids=new Set(m.alteracoes.map(a=>a.id));for(const p of next.plantas){const q=before.get(p.id);assert(q);if(!ids.has(p.id)){assert.deepEqual(p,q);continue;}
 const a=m.alteracoes.find(a=>a.id===p.id);assert.deepEqual(p.colheita,q.colheita);assert.deepEqual(p.notas.colheita,Object.fromEntries(q.colheita.map(month=>[String(month),a.nota_visivel])));const x=structuredClone(p),y=structuredClone(q);delete x.notas.colheita;if(!Object.keys(x.notas).length)delete x.notas;
 if(a.promover)y.revisao.colheita=x.revisao.colheita;assert.deepEqual(x,y,'Outros campos alterados '+p.id);assert.equal(p.revisao.colheita.estado,'parcial');}
for(let month=1;month<=12;month++){const count=(db)=>db.plantas.filter(p=>p.colheita?.includes(month)).length;assert.equal(count(next),count(prev),'Colheita mês '+month);for(const field of ['plantacao'])assert.deepEqual(next.plantas.map(p=>p[field]),prev.plantas.map(p=>p[field]));for(const method of ['alporquia','estacas','enxertia','sementeira'])assert.deepEqual(next.plantas.map(p=>p.propagacao?.[method]?.meses),prev.plantas.map(p=>p.propagacao?.[method]?.meses));}
const html=fs.readFileSync('index.html','utf8');assert.match(html,/const nota=nm\(p,"colheita",m\)/);assert.match(html,/if\(nota\) it\(p.nome,nota,\{p\}\)/);assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),TREAT);
console.log('Teste v117 OK',OUTPUT);
