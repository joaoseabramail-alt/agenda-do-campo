// v150 — validação transversal dos textos compostos, condições, meses, estados, legal/toxicidade e hashes.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-fichas-v150.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const orig=got===m.base_plant_sha256?raw:(process.env.AGENDA_V150_BASE?fs.readFileSync(process.env.AGENDA_V150_BASE,'utf8'):show('9af4948','plantas.json'));
assert.equal(sha(orig),m.base_plant_sha256);assert.equal(m.base,'9af4948');assert.equal(m.cache,'agenda-v150');
const out=make(orig);assert.equal(sha(out),m.output_plant_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256);fs.writeFileSync('plantas.json',out);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256);
const sw=(got===m.base_plant_sha256||got===m.output_plant_sha256)?fs.readFileSync('sw.js','utf8'):(process.env.AGENDA_V150_SW?fs.readFileSync(process.env.AGENDA_V150_SW,'utf8'):show('9af4948','sw.js'));
// On a future version, the v150 cache is found in the v150 publication commit or its historical log.
if(got===m.base_plant_sha256||got===m.output_plant_sha256)assert(/const C=["']agenda-v150["']/.test(sw),'Cache v150 incorreta');
else{const commits=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');assert(commits.some(c=>{try{return /const C=["']agenda-v150["']/.test(show(c,'sw.js'));}catch{return false;}}),'Cache histórica v150 não encontrada');}
const a=JSON.parse(orig),b=JSON.parse(out),old=new Map(a.plantas.map(p=>[p.id,p]));
const approved=new Map(m.alteracoes.map(c=>[c.id+'/'+c.caminho.join('.'),c]));
assert.equal(b.plantas.length,a.plantas.length);
for(const p of b.plantas){const q=old.get(p.id);assert(q);const clone=structuredClone(p);
 for(const c of m.alteracoes.filter(c=>c.id===p.id)){let o=clone;for(const k of c.caminho.slice(0,-1))o=o[k];const k=c.caminho.at(-1);assert.equal(o[k],c.depois);o[k]=c.antes;
  const nums=s=>[...s.matchAll(/\d+(?:[.,]\d+)?/g)].map(x=>x[0]);
  if(!c.id.startsWith('choupo_')||!c.caminho.includes('nota_sardoura'))assert.deepEqual(nums(c.antes),nums(c.depois),'Números perdidos '+p.id);
  else assert.deepEqual(nums(c.antes).filter(n=>n!=='20'),nums(c.depois),'Números de risco '+p.id);
 }
 assert.deepEqual(clone,q,'Alteração não autorizada '+p.id);
 for(const [k,v] of Object.entries(p.revisao||{}))assert.deepEqual(v,q.revisao[k],'Revisão alterada '+p.id+'/'+k);
 assert.deepEqual(p.poda,q.poda);assert.deepEqual(p.colheita,q.colheita);
 assert.equal(p.toxicidade,q.toxicidade);assert.equal(p.legal,q.legal);
 for(const c of m.alteracoes.filter(c=>c.id===p.id))assert(!/\.\./.test(c.depois),'Pontos duplicados '+p.id);
}
for(const id of ['abobora','curgete','melancia','melao','pepino']){const t=b.plantas.find(p=>p.id===id).notas.plantar['5'];assert(t.includes('Se ainda não semeou')&&t.includes('Se já tem mudas')&&/geadas/.test(t));}
for(const id of ['ameixeira','amendoeira','cerejeira','damasqueiro','macieira','nectarina','pereira','pessegueiro']){const t=b.plantas.find(p=>p.id===id).propagacao.sementeira.nota;assert(/inverno/.test(t)&&/primavera/.test(t)&&/2–4 °C/.test(t));assert(!/na primavera,? (faça|comece|inicie).*frio/i.test(t));}
for(const id of ['choupo_negro','choupo_branco','choupo_tremedor']){const t=b.plantas.find(p=>p.id===id).nota_sardoura;assert(!/20 m/.test(t));for(const word of ['casas','muros','poços','canalizações','solo'])assert(t.includes(word));}
assert(/não em Sardoura/.test(b.plantas.find(p=>p.id==='choupo_branco').nota_sardoura));
assert(/rebentos de raiz/.test(b.plantas.find(p=>p.id==='choupo_branco').nota_sardoura));
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.treat_sha256);
console.log('Teste v150 OK: '+m.alteracoes.length+' campos de texto, números, sentido, calendários e estados preservados.');
