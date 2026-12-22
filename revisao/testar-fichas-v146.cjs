// v146 — complete harvesting coverage, legacy wording only, safety and historic cache.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-fichas-v146.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const current=fs.readFileSync('plantas.json','utf8'),got=sha(current);
const base=got===m.base_plant_sha256?current:(process.env.AGENDA_V146_BASE?fs.readFileSync(process.env.AGENDA_V146_BASE,'utf8'):show('a456a7b','plantas.json'));
const expected=make(base);
assert.equal(m.base,'a456a7b');assert.equal(m.cache,'agenda-v146');
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.base_treat_sha256,'tratamentos.json alterado');
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256,'v146 não aplicada');
let cache;
if(got===m.base_plant_sha256||got===m.output_plant_sha256)cache=fs.readFileSync('sw.js','utf8');
else {const commits=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');const match=commits.find(rev=>/const C=["']agenda-v146["']/.test(show(rev,'sw.js')));assert(match,'Commit histórico v146 não encontrado');cache=show(match,'sw.js');assert.equal(sha(show(match,'plantas.json')),m.output_plant_sha256,'OUTPUT v146 histórico');}
assert(/const C=["']agenda-v146["']/.test(cache),'Cache errada');
const old=JSON.parse(base),now=JSON.parse(expected),before=new Map(old.plantas.map(p=>[p.id,p]));
assert.equal(m.novas.length,19);assert.equal(m.antigas.length,33);
const newer=new Set(m.novas.map(c=>c.id)),older=new Set(m.antigas.map(c=>c.id));assert.equal(newer.size,19);assert.equal(older.size,33);
const sourced=new Set(m.fontes_corrigidas.map(c=>c.id));let additions=0;
for(const p of now.plantas){const q=before.get(p.id);assert(q,'ID perdido '+p.id);
 assert.deepEqual(p.colheita,q.colheita,'Meses mudados '+p.id);
 assert.equal(p.revisao.colheita?.estado,q.revisao.colheita?.estado,'Estado alterado '+p.id);
 const normalized=structuredClone(p);
 if(newer.has(p.id)){
  const c=m.novas.find(x=>x.id===p.id);assert.deepEqual(p.notas.colheita,Object.fromEntries(c.meses.map(mon=>[String(mon),c.texto])));
  assert(c.texto.length<=170,'Texto demasiado comprido '+p.id);additions+=c.meses.length;
  if(q.notas) {delete normalized.notas.colheita; if(q.notas.colheita)normalized.notas.colheita=q.notas.colheita;}
  else delete normalized.notas;
  normalized.revisao.colheita=q.revisao.colheita;
 } else if(older.has(p.id)){
  const c=m.antigas.find(x=>x.id===p.id);assert.deepEqual(q.notas.colheita,c.antes);
  assert.deepEqual(p.notas.colheita,c.depois);
  normalized.notas.colheita=q.notas.colheita;
 }
 if(sourced.has(p.id))normalized.revisao.colheita=q.revisao.colheita;
 assert.deepEqual(normalized,q,'Alteração além do previsto '+p.id);
}
assert.equal(additions,48,'Número das notas novas');
const harvested=now.plantas.filter(p=>p.colheita?.length);
assert.equal(harvested.length,72,'Esperadas 72 culturas');
for(const p of harvested)for(const month of p.colheita)assert(p.notas?.colheita?.[String(month)]?.trim(),'Falta nota '+p.id+'/'+month);
for(const id of ['damasqueiro','nectarina','ameixeira_jardim'])assert(/caroço|sementes/.test(now.plantas.find(p=>p.id===id).notas.colheita[String(now.plantas.find(p=>p.id===id).colheita[0])]),'Aviso de caroço '+id);
for(const id of ['goji','marmeleiro_japao'])assert(/varfarina|semente/.test(now.plantas.find(p=>p.id===id).notas.colheita[String(now.plantas.find(p=>p.id===id).colheita[0])]),'Aviso de segurança '+id);
const potato=now.plantas.find(p=>p.id==='batata'),zucchini=now.plantas.find(p=>p.id==='curgete');
assert(potato.revisao.colheita.fontes.some(s=>s.url.includes('bfr.bund.de')&&s.sustenta.includes('texto')));
assert(zucchini.revisao.colheita.fontes.some(s=>s.url.includes('bfr.bund.de')&&s.sustenta.includes('texto')));
assert(!JSON.stringify(now.plantas.find(p=>p.id==='diospireiro')).includes('dev.extension.umd.edu'));
console.log('Teste v146 OK: 72 culturas cobertas, 19 culturas novas, '+additions+' notas, 33 revisões editoriais, fontes de segurança verificadas, sem alteração de meses/estados.');
