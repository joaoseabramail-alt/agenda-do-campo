// v147 — deterministic text-only patch, safety, dates, months, status, history and cache.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-fichas-v147.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const current=fs.readFileSync('plantas.json','utf8'),got=sha(current);
const base=got===m.base_plant_sha256?current:(process.env.AGENDA_V147_BASE?fs.readFileSync(process.env.AGENDA_V147_BASE,'utf8'):show('b88eeb8','plantas.json'));
assert.equal(m.base,'b88eeb8');assert.equal(m.cache,'agenda-v147');
const expected=make(base);
if(got!==m.base_plant_sha256&&got!==m.output_plant_sha256)assert.equal(sha(show('f4a67df','plantas.json')),m.output_plant_sha256,'OUTPUT publicado v147 divergente');
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256,'Não aplicar segunda vez');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256,'v147 não aplicada');
let cache;
if(got===m.base_plant_sha256||got===m.output_plant_sha256)cache=fs.readFileSync('sw.js','utf8');
else{cache=show('f4a67df','sw.js');}
assert(cache&&/const C=["']agenda-v147["']/.test(cache),'Cache v147 incorreta');
assert.equal(sha(sha(fs.readFileSync('tratamentos.json','utf8'))===(m.base_treat_sha256||m.treat_sha256)?fs.readFileSync('tratamentos.json','utf8'):show('f4a67df','tratamentos.json')),m.treat_sha256,'Tratamentos alterados');
const prev=JSON.parse(base),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.equal(m.alteracoes.length,28);let months=0;
const affected=new Set(m.alteracoes.map(a=>a.id));assert.equal(affected.size,28);
for(const p of next.plantas){const q=before.get(p.id);assert(q,'ID perdido '+p.id);
 assert.deepEqual(p.poda,q.poda,'Calendário/textos estruturados poda mudados '+p.id);
 assert.deepEqual(p.colheita,q.colheita,'Colheita mudou '+p.id);
 for(const [name,r] of Object.entries(p.revisao))assert.equal(r.estado,q.revisao[name]?.estado,'Estado alterado '+p.id+' '+name);
 const normalized=structuredClone(p);
 if(affected.has(p.id)){
  const c=m.alteracoes.find(a=>a.id===p.id);
  const permitted=new Set((p.poda||[]).flatMap(x=>x.meses));
  for(const mon of c.meses){assert(permitted.has(mon),'Mês poda inválido '+p.id);const s=p.notas.podas[String(mon)];assert.equal(s,c.depois[String(mon)]);assert(s.length<=180,'Texto extenso '+p.id+'/'+mon);months++;}
  if(q.notas?.podas)normalized.notas.podas=q.notas.podas;
  else{delete normalized.notas.podas;if(!q.notas)delete normalized.notas;}
  normalized.revisao.poda=q.revisao.poda;
 }
 if(p.id==='goji'){assert.deepEqual(p.notas.colheita,m.goji_depois);for(const v of Object.values(p.notas.colheita))assert(v.includes('se toma varfarina, fale primeiro com o médico ou farmacêutico'));normalized.notas.colheita=q.notas.colheita;}
 assert.deepEqual(normalized,q,'Alteração além do previsto '+p.id);
}
assert.equal(months,68,'Número de notas de poda');
for(const id of ['buxo','azereiro','folhado','louro_cerejo'])assert(/ninhos ocupados/.test(next.plantas.find(p=>p.id===id).notas.podas[Object.keys(m.alteracoes.find(a=>a.id===id).depois)[0]]),'Aviso de ninhos: '+id);
for(const mon of [5,6,7])assert(/indeterminado/.test(next.plantas.find(p=>p.id==='tomate').notas.podas[String(mon)])&&/determinado/.test(next.plantas.find(p=>p.id==='tomate').notas.podas[String(mon)]),'Tomate '+mon);
for(const mon of [5,6,7])assert(/depois de começar a floração/.test(next.plantas.find(p=>p.id==='videira').notas.podas[String(mon)]),'Videira '+mon);
for(const id of ['cerejeira','cerejeira_brava','cerejeira_japao','damasqueiro'])assert(/cancro/.test(next.plantas.find(p=>p.id===id).notas.podas[Object.keys(m.alteracoes.find(a=>a.id===id).depois)[0]]),'Cancro '+id);
for(const mon of [9,10])assert(/luvas/.test(next.plantas.find(p=>p.id==='loendro').notas.podas[String(mon)])&&/tóxic/.test(next.plantas.find(p=>p.id==='loendro').notas.podas[String(mon)]),'Loendro '+mon);
for(const type of ['plantacao','colheita','poda'])for(let month=1;month<=12;month++){const count=db=>db.plantas.filter(p=>type==='poda'?(p.poda||[]).some(e=>e.meses.includes(month)):(type==='plantacao'?(p.plantacao?.meses||[]):(p.colheita||[])).includes(month)).length;assert.equal(count(next),count(prev),type+'/'+month);}
for(const type of ['sementeira','estacas','alporquia','enxertia','divisao'])for(let month=1;month<=12;month++){const count=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+'/'+month);}
console.log('Teste v147 OK: 28 espécies, 68 textos mensais, segurança goji, meses/estados intactos, cache agenda-v147.');
