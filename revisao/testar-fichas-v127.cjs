// v127 — regressão: notas, calendários, cache e dados históricos isolados.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,BASE,OUTPUT,sha}=require('./gerar-fichas-v127.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===BASE?raw:(process.env.AGENDA_V127_BASE?fs.readFileSync(process.env.AGENDA_V127_BASE,'utf8'):show('37a86da','plantas.json'));
assert.equal(sha(old),BASE,'Base histórica incorreta');assert.equal(m.base,'37a86da');assert.equal(m.cache,'agenda-v127');
const expected=make(old);assert.equal(sha(expected),OUTPUT);
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'Ficheiro v127 não aplicado');
let sw;if(got===BASE||got===OUTPUT)sw=fs.readFileSync('sw.js','utf8');else if(process.env.AGENDA_V127_OUTPUT_COMMIT)sw=show(process.env.AGENDA_V127_OUTPUT_COMMIT,'sw.js');else if(got!==BASE&&got!==OUTPUT)sw=show('04dd880','sw.js');else{
 const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');
 sw=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v127["']/.test(s));
}
assert(sw&&/const C=["']agenda-v127["']/.test(sw),'Cache v127 incorreta');
const before=JSON.parse(old),next=JSON.parse(expected),prev=new Map(before.plantas.map(p=>[p.id,p]));
const changed=new Map();for(const a of m.alteracoes){const k=a.id+'.'+a.categoria+'.'+a.mes;assert(!changed.has(k));changed.set(k,a);}
for(const p of next.plantas){const q=prev.get(p.id);assert(q);const n=structuredClone(p);const o=structuredClone(q);
 for(const a of m.alteracoes.filter(a=>a.id===p.id)){assert.equal(o.notas[a.categoria][a.mes],a.antes);if(a.depois===null)delete o.notas[a.categoria][a.mes];else o.notas[a.categoria][a.mes]=a.depois;}
 assert.deepEqual(n,o,'Alteração inesperada '+p.id);
}
for(let mes=1;mes<=12;mes++){
 for(const type of ['estacas','sementeira','alporquia','enxertia','divisao']){const n=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(mes)).length;assert.equal(n(next),n(before),type+' '+mes);}
 for(const type of ['plantacao','colheita']){const n=db=>db.plantas.filter(p=>p[type]?.meses?.includes(mes)).length;assert.equal(n(next),n(before),type+' '+mes);}
 const n=db=>db.plantas.filter(p=>p.poda?.some(t=>t.meses.includes(mes))).length;assert.equal(n(next),n(before),'podas '+mes);
}
assert.equal(sha(require('node:child_process').execFileSync('git',['show','04dd880:tratamentos.json'],{encoding:'utf8',maxBuffer:10000000})),'e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2');
console.log('Teste v127 OK',OUTPUT,'notas',m.alteracoes.length);
