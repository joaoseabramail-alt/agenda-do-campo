// v125: validação documental, preservação operacional, cache e regressão histórica.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,BASE,OUTPUT,sha}=require('./gerar-fichas-v125.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const base=got===BASE?raw:(process.env.AGENDA_V125_BASE?fs.readFileSync(process.env.AGENDA_V125_BASE,'utf8'):show('a3db728','plantas.json'));
assert.equal(sha(base),BASE,'Base histórica incorreta');assert.equal(m.base,'a3db728');assert.equal(m.cache,'agenda-v125');
const expected=make(base);assert.equal(sha(expected),OUTPUT);
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'v125 não aplicada');
let cache;if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');else if(process.env.AGENDA_V125_OUTPUT_COMMIT)cache=show(process.env.AGENDA_V125_OUTPUT_COMMIT,'sw.js');else {const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v125["']/.test(s));}
assert(cache&&/const C=["']agenda-v125["']/.test(cache),'Cache v125 ausente');
const old=JSON.parse(base),next=JSON.parse(expected),before=new Map(old.plantas.map(p=>[p.id,p]));
const touched=new Set(m.alteracoes.map(a=>a.id));assert.equal(touched.size,7);
for(const p of next.plantas){const q=before.get(p.id);assert(q);if(!touched.has(p.id)){assert.deepEqual(p,q);continue;}
 const a=structuredClone(p),b=structuredClone(q);a.propagacao.sementeira.nota=b.propagacao.sementeira.nota;a.revisao['propagacao.sementeira']=b.revisao['propagacao.sementeira'];assert.deepEqual(a,b,'Alteração indevida '+p.id);
 const rev=p.revisao['propagacao.sementeira'];if(m.promocoes.includes(p.id))assert.equal(rev.estado,'parcial');else assert.equal(rev.estado,q.revisao['propagacao.sementeira'].estado);
}
const g=next.plantas.find(p=>p.id==='choupo');assert(!/No choupo-negro/.test(g.propagacao.sementeira.nota),'Instrução específica na ficha genérica');assert(/Choupo-negro/.test(g.propagacao.sementeira.nota));
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao']){const count=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(old),type+' '+month);}
for(const type of ['plantacao','colheita'])assert.deepEqual(next.plantas.map(p=>p[type]),old.plantas.map(p=>p[type]));
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),'e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2');
console.log('Teste v125 OK',OUTPUT);
