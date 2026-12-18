// v126 — base imutável, atualização offline, notas mensais e calendários preservados.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,BASE,OUTPUT,sha}=require('./gerar-fichas-v126.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const data=fs.readFileSync('plantas.json','utf8'),got=sha(data);
const base=got===BASE?data:(process.env.AGENDA_V126_BASE?fs.readFileSync(process.env.AGENDA_V126_BASE,'utf8'):show('5058a14','plantas.json'));
assert.equal(sha(base),BASE);assert.equal(m.base,'5058a14');assert.equal(m.cache,'agenda-v126');
const expected=make(base);assert.equal(sha(expected),OUTPUT);
if(process.argv.includes('--aplicar')){assert.equal(got,BASE);fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT);
let sw;if(got===BASE||got===OUTPUT)sw=fs.readFileSync('sw.js','utf8');else if(process.env.AGENDA_V126_OUTPUT_COMMIT)sw=show(process.env.AGENDA_V126_OUTPUT_COMMIT,'sw.js');else{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');sw=revs.map(r=>show(r,'sw.js')).find(s=>/const C=["']agenda-v126["']/.test(s));}
assert(sw&&/const C=["']agenda-v126["']/.test(sw),'Cache v126 ausente');
const old=JSON.parse(base),next=JSON.parse(expected),before=new Map(old.plantas.map(p=>[p.id,p]));
const changed=new Set([...m.alteracoes.map(a=>a.id),...m.remocoes_notas_mensais.map(a=>a.id)]);
for(const p of next.plantas){const q=before.get(p.id);assert(q);if(!changed.has(p.id)){assert.deepEqual(p,q);continue;}
 const x=structuredClone(p),y=structuredClone(q);
 if(m.alteracoes.some(a=>a.id===p.id)){x.propagacao.sementeira.nota=y.propagacao.sementeira.nota;x.revisao['propagacao.sementeira']=y.revisao['propagacao.sementeira'];}
 for(const a of m.remocoes_notas_mensais.filter(a=>a.id===p.id))y.notas[a.categoria]&&delete y.notas[a.categoria][a.mes];
 assert.deepEqual(x,y,'Alteração inesperada '+p.id);
}
for(const a of m.alteracoes){const p=next.plantas.find(x=>x.id===a.id);assert.equal(p.revisao['propagacao.sementeira'].estado,'parcial');}
for(const a of m.remocoes_notas_mensais){const p=next.plantas.find(x=>x.id===a.id);assert(!(a.mes in p.notas[a.categoria]));}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao']){const count=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(old),type+' '+month);}
for(const type of ['plantacao','colheita'])assert.deepEqual(next.plantas.map(p=>p[type]),old.plantas.map(p=>p[type]));
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),'e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2');
console.log('Teste v126 OK',OUTPUT);
