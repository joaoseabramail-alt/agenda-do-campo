// v124: dados, fontes, isolamento histórico, cache e contagens mensais.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,BASE,OUTPUT,sha}=require('./gerar-fichas-v124.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const base=got===BASE?raw:(process.env.AGENDA_V124_BASE?fs.readFileSync(process.env.AGENDA_V124_BASE,'utf8'):show('cedfdbd','plantas.json'));
assert.equal(sha(base),BASE);assert.equal(m.base,'cedfdbd');assert.equal(m.cache,'agenda-v124');
const expected=make(base);assert.equal(sha(expected),OUTPUT);
if(process.argv.includes('--aplicar')){assert.equal(got,BASE);fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT);
// Em rondas futuras, localizar o sw.js publicado por histórico; nunca exigir o cache atual.
let cache;
if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');
else if(process.env.AGENDA_V124_OUTPUT_COMMIT)cache=show(process.env.AGENDA_V124_OUTPUT_COMMIT,'sw.js');
else {const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=revs.map(c=>show(c,'sw.js')).find(s=>/const C=["']agenda-v124["']/.test(s));}
assert(cache&&/const C=["']agenda-v124["']/.test(cache),'Cache v124 ausente');
const old=JSON.parse(base),next=JSON.parse(expected),before=new Map(old.plantas.map(p=>[p.id,p]));
assert.equal(m.alteracoes.length,3);assert.equal(m.alteracoes.filter(a=>a.id==='choupo').length,1);
const changed=new Set(['castanheiro',...m.alteracoes.map(a=>a.id)]);
for(const p of next.plantas){const q=before.get(p.id);assert(q);if(!changed.has(p.id)){assert.deepEqual(p,q);continue;}
 const left=structuredClone(p),right=structuredClone(q);
 if(p.id==='castanheiro')left.propagacao.enxertia.nota=right.propagacao.enxertia.nota;
 else {left.propagacao.sementeira.nota=right.propagacao.sementeira.nota;left.revisao['propagacao.sementeira']=right.revisao['propagacao.sementeira'];assert.equal(p.revisao['propagacao.sementeira'].estado,'parcial');}
 assert.deepEqual(left,right,'Campos inesperados '+p.id);
}
assert(m.castanheiro.nota.length<250,'Nota do castanheiro demasiado longa');
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao']){
 const count=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(old),type+' '+month);
}
for(const type of ['plantacao','colheita'])assert.deepEqual(next.plantas.map(p=>p[type]),old.plantas.map(p=>p[type]));
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),'e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2');
console.log('Teste v124 OK',OUTPUT);
