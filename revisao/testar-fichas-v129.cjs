// v129 — isolamento histórico, auditoria dos 80 métodos e cache.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,BASE,OUTPUT,sha}=require('./gerar-fichas-v129.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===BASE?raw:(process.env.AGENDA_V129_BASE?fs.readFileSync(process.env.AGENDA_V129_BASE,'utf8'):show('a829e80','plantas.json'));
assert.equal(sha(old),BASE,'Base histórica incorreta');assert.equal(m.base,'a829e80');assert.equal(m.cache,'agenda-v129');
const expected=make(old);assert.equal(sha(expected),OUTPUT);
if(got!==BASE&&got!==OUTPUT&&!process.env.AGENDA_V129_BASE)assert.equal(sha(show('8f1248f','plantas.json')),OUTPUT,'OUTPUT publicado v129 incorreto');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'v129 ainda não aplicada');
let cache;
if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');
else if(process.env.AGENDA_V129_OUTPUT_COMMIT)cache=show(process.env.AGENDA_V129_OUTPUT_COMMIT,'sw.js');
else cache=show('8f1248f','sw.js');

assert(cache&&/const C=["']agenda-v129["']/.test(cache),'Cache v129 incorreta');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.equal(m.auditoria_80.length,80);assert.equal(new Set(m.auditoria_80.map(a=>a.id)).size,80);
assert.equal(m.alteracoes.length,8);assert.equal(m.grupos.documentada_com_epoca,6);
assert.equal(m.grupos.documentada_sem_epoca,15);assert.equal(m.grupos.sem_fonte_direta,59);
assert.equal(m.inadequada.length,0);
const changed=new Set(m.alteracoes.map(a=>a.id));
for(const p of next.plantas){const q=before.get(p.id);assert(q,'Espécie desconhecida');
 if(!changed.has(p.id)){assert.deepEqual(p,q,'Alteração inesperada '+p.id);continue;}
 const a=structuredClone(p);const b=structuredClone(q);
 b.revisao['propagacao.alporquia']=a.revisao['propagacao.alporquia'];
 b.propagacao.alporquia.nota=a.propagacao.alporquia.nota;
 assert.deepEqual(a,b,'Alteração extra '+p.id);
 assert.equal(a.revisao['propagacao.alporquia'].estado,'parcial');}
const active=db=>db.plantas.filter(p=>[4,5,6].every(month=>p.propagacao?.alporquia?.meses?.includes(month)));
assert.equal(active(prev).length,80);assert.equal(active(next).length,80);
for(let month=1;month<=12;month++){
 for(const t of ['estacas','sementeira','alporquia','enxertia','divisao']){
  const c=db=>db.plantas.filter(p=>p.propagacao?.[t]?.meses?.includes(month)).length;
  assert.equal(c(next),c(prev),t+' '+month);}
 for(const t of ['plantacao','colheita']){
  const c=db=>db.plantas.filter(p=>p[t]?.meses?.includes(month)).length;
  assert.equal(c(next),c(prev),t+' '+month);}
}
assert.equal(sha(require('node:child_process').execFileSync('git',['show','8f1248f:tratamentos.json'],{encoding:'utf8',maxBuffer:10000000})),'e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2');
console.log('Teste v129 OK',OUTPUT,'80 auditadas; 8 parciais; zero meses alterados');
