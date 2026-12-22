// v128 — isolamento histórico, consistência de notas, meses, cache e regressões.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,BASE,OUTPUT,sha}=require('./gerar-fichas-v128.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===BASE?raw:(process.env.AGENDA_V128_BASE?fs.readFileSync(process.env.AGENDA_V128_BASE,'utf8'):show('04dd880','plantas.json'));
assert.equal(sha(old),BASE,'Base histórica incorreta');assert.equal(m.base,'04dd880');assert.equal(m.cache,'agenda-v128');
const expected=make(old);assert.equal(sha(expected),OUTPUT);
const published=(got===BASE||got===OUTPUT)?expected:show('a829e80','plantas.json');
assert.equal(sha(published),OUTPUT,'OUTPUT publicado da v128 inesperado');assert.equal(published,expected,'OUTPUT v128 difere do gerado');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'Ficheiro v128 não aplicado');
let sw;
if(got===BASE||got===OUTPUT)sw=fs.readFileSync('sw.js','utf8');
else sw=show('a829e80','sw.js');
assert(sw&&/const C=["']agenda-v128["']/.test(sw),'Cache v128 incorreta');
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.equal(m.alteracoes.length,9);assert(m.candidatos.length>=9);
const changed=new Set();
for(const a of m.alteracoes){const k=a.id+'.'+a.categoria+'.'+a.mes;assert(!changed.has(k));changed.add(k);assert.equal(before.get(a.id).notas[a.categoria][a.mes],a.antes);}
for(const p of next.plantas){const q=before.get(p.id);assert(q);const n=structuredClone(p),o=structuredClone(q);
 for(const a of m.alteracoes.filter(a=>a.id===p.id)){if(a.depois===null)delete o.notas[a.categoria][a.mes];else o.notas[a.categoria][a.mes]=a.depois;}
 assert.deepEqual(n,o,'Alteração inesperada '+p.id);
}
for(let month=1;month<=12;month++){
 for(const type of ['estacas','sementeira','alporquia','enxertia','divisao']){const count=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+' '+month);}
 for(const type of ['plantacao','colheita']){const count=db=>db.plantas.filter(p=>p[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+' '+month);}
 const count=db=>db.plantas.filter(p=>p.poda?.some(t=>t.meses.includes(month))).length;assert.equal(count(next),count(prev),'podas '+month);
}
for(const id of ['laranjeira','limoeiro','tangerineira']){const p=next.plantas.find(p=>p.id===id);assert(!('5' in p.notas.alp)&&!('6' in p.notas.alp));assert(p.propagacao.alporquia.nota.includes('mergulhia')||p.propagacao.alporquia.nota.includes('Mergulhia'));}
assert.equal(sha(require('node:child_process').execFileSync('git',['show','a829e80:tratamentos.json'],{encoding:'utf8',maxBuffer:10000000})),'e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2');
console.log('Teste v128 OK',OUTPUT,'notas corrigidas',changed.size);
