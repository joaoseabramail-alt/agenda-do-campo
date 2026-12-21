// v130 — isolamento histórico, alterações explícitas e invariância das contagens.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,BASE,OUTPUT,sha}=require('./gerar-fichas-v130.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===BASE?raw:(process.env.AGENDA_V130_BASE?fs.readFileSync(process.env.AGENDA_V130_BASE,'utf8'):show('8f1248f','plantas.json'));
assert.equal(sha(old),BASE);assert.equal(m.base,'8f1248f');assert.equal(m.cache,'agenda-v130');
const expected=make(old);assert.equal(sha(expected),OUTPUT);
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'v130 não aplicada');
let cache;
if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');
else if(process.env.AGENDA_V130_OUTPUT_COMMIT)cache=show(process.env.AGENDA_V130_OUTPUT_COMMIT,'sw.js');
else{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v130["']/.test(s));}
assert(cache&&/const C=["']agenda-v130["']/.test(cache),'Cache v130 incorreta');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.equal(m.auditoria_59.length,59);assert.equal(new Set(m.auditoria_59.map(a=>a.id)).size,59);
assert.equal(m.alteracoes.length,8);assert.equal(m.meses_alterados.length,0);
const changes=new Set(m.alteracoes.map(a=>a.id).concat('oliveira'));
for(const p of next.plantas){const q=before.get(p.id);assert(q,'Espécie desconhecida');
 if(!changes.has(p.id)){assert.deepEqual(p,q,'Alteração inesperada '+p.id);continue;}
 const a=structuredClone(p),b=structuredClone(q);
 if(p.id==='oliveira'){delete b.notas.alp['5'];}else{b.propagacao.alporquia.nota=a.propagacao.alporquia.nota;
 assert.equal(a.revisao['propagacao.alporquia'].estado,q.revisao['propagacao.alporquia'].estado,'Promoção não autorizada '+p.id);}
 assert.deepEqual(a,b,'Alteração extra '+p.id);
}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao','plantacao','colheita','poda']){
 const count=db=>db.plantas.filter(p=>p[type]?.meses?.includes(month)||p.propagacao?.[type]?.meses?.includes(month)).length;
 assert.equal(count(next),count(prev),type+' '+month);
}
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),'e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2');
console.log('Teste v130 OK',OUTPUT,'59 auditadas, oito avisos, oliveira corrigida, zero meses alterados');
