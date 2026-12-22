// v148 — regressão: somente textos da poda, sem alterações de meses, estados, dados ou avisos.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-fichas-v148.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const base=got===m.base_plant_sha256?raw:(process.env.AGENDA_V148_BASE?fs.readFileSync(process.env.AGENDA_V148_BASE,'utf8'):show('f4a67df','plantas.json'));
assert.equal(m.base,'f4a67df');assert.equal(sha(base),m.base_plant_sha256);
const output=make(base);assert.equal(sha(output),m.output_plant_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256);fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256);
const liveSW=fs.readFileSync('sw.js','utf8');
const cache=/const C=["']agenda-v148["']/.test(liveSW)?liveSW:(process.env.AGENDA_V148_SW?fs.readFileSync(process.env.AGENDA_V148_SW,'utf8'):show('465d916','sw.js'));
if(got!==m.base_plant_sha256&&got!==m.output_plant_sha256)assert.equal(sha(show('465d916','plantas.json')),m.output_plant_sha256,'OUTPUT v148 do commit 465d916 diverge');
assert(/const C=["']agenda-v148["']/.test(cache));
const prev=JSON.parse(base),next=JSON.parse(output),mold=new Map(prev.plantas.map(p=>[p.id,p]));
const edited=new Set(m.alteracoes.map(a=>a.id));assert.equal(edited.size,52);
for(const p of next.plantas){const q=mold.get(p.id);assert(q,'ID perdido '+p.id);
 if(!edited.has(p.id)){assert.deepEqual(p,q);continue;}
 assert.deepEqual(p.poda.map(x=>x.meses),q.poda.map(x=>x.meses),'Meses da poda: '+p.id);
 assert.deepEqual(p.revisao,q.revisao,'Revisão/estado/fonte alterados: '+p.id);
 const a=structuredClone(p),bb=structuredClone(q);for(let i=0;i<a.poda.length;i++)a.poda[i].tipo=bb.poda[i].tipo;
 if(a.notas?.podas)a.notas.podas=bb.notas.podas;
 assert.deepEqual(a,bb,'Campo além do texto de poda alterado: '+p.id);
}
assert.deepEqual(next.plantas.map(p=>p.id),prev.plantas.map(p=>p.id));
for(const id of ['azinheira','pinheiro_bravo','pinheiro_manso']){const txt=next.plantas.find(p=>p.id===id).poda.map(t=>t.tipo).join(' ');assert(/ICNF/.test(txt));}
for(const id of ['pinheiro_bravo','pinheiro_manso'])assert(/Manifesto de Abate, Desramação e Circulação/.test(next.plantas.find(p=>p.id===id).poda[0].tipo));
for(const id of ['laranjeira','limoeiro','tangerineira'])assert(/retire ramos secos, cruzados/.test(next.plantas.find(p=>p.id===id).poda[0].tipo));
for(const id of ['magnolia_grandiflora','crisantemo'])assert(next.plantas.find(p=>p.id===id).notas.podas['5']);
assert(/até julho/.test(next.plantas.find(p=>p.id==='crisantemo').notas.podas['5']));
assert(!/terminou a floração/.test(next.plantas.find(p=>p.id==='magnolia_grandiflora').notas.podas['4']));
assert.deepEqual(next.plantas.map(p=>[p.colheita,p.plantacao,p.propagacao]),prev.plantas.map(p=>[p.colheita,p.plantacao,p.propagacao]));
assert.equal(sha(sha(fs.readFileSync('tratamentos.json','utf8'))===(m.base_treat_sha256||m.treat_sha256)?fs.readFileSync('tratamentos.json','utf8'):show('465d916','tratamentos.json')),m.treat_sha256);
console.log('Teste v148 OK: 52 fichas, apenas textos de poda, cache e dados preservados.');
