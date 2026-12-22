// v149 — regressão: pontos duplicados, sentido, meses e isolamento histórico.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-fichas-v149.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const base=got===m.base_plant_sha256?raw:(process.env.AGENDA_V149_BASE?fs.readFileSync(process.env.AGENDA_V149_BASE,'utf8'):show('465d916','plantas.json'));
assert.equal(sha(base),m.base_plant_sha256);assert.equal(m.base,'465d916');assert.equal(m.cache,'agenda-v149');
const result=make(base);assert.equal(sha(result),m.output_plant_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256,'v149 já aplicada');fs.writeFileSync('plantas.json',result);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256,'v149 não aplicada');
const cache=(got===m.base_plant_sha256||got===m.output_plant_sha256)?fs.readFileSync('sw.js','utf8'):(process.env.AGENDA_V149_SW?fs.readFileSync(process.env.AGENDA_V149_SW,'utf8'):show('9af4948','sw.js'));
if(got!==m.base_plant_sha256&&got!==m.output_plant_sha256)assert.equal(sha(show('9af4948','plantas.json')),m.output_plant_sha256,'OUTPUT v149 divergente');
assert(/const C=["']agenda-v149["']/.test(cache),'Cache incorreta');
assert.equal(sha(sha(fs.readFileSync('tratamentos.json','utf8'))===(m.base_treat_sha256||m.treat_sha256)?fs.readFileSync('tratamentos.json','utf8'):show('9af4948','tratamentos.json')),m.treat_sha256,'tratamentos.json mudou');
const prev=JSON.parse(base),next=JSON.parse(result),old=new Map(prev.plantas.map(p=>[p.id,p]));
const authorized=new Map(m.alteracoes.map(a=>[a.id,a]));
for(const p of next.plantas){const q=old.get(p.id);assert(q);const c=authorized.get(p.id);
 if(!c){assert.deepEqual(p,q,'Alteração não autorizada '+p.id);continue;}
 assert.deepEqual(p.poda,c.poda_depois);assert.deepEqual(p.notas?.podas||null,c.notas_podas_depois||null);
 const a=structuredClone(p);a.poda=q.poda;
 if(c.notas_podas_antes!==null){a.notas.podas=q.notas.podas;}
 a.revisao.poda=q.revisao.poda;
 assert.deepEqual(a,q,'Campo alheio à poda modificado '+p.id);
 for(const [k,v] of Object.entries(p.revisao))assert.equal(v.estado,q.revisao[k].estado,'Estado alterado '+p.id+'/'+k);
}
assert.deepEqual(next.plantas.map(p=>p.id),prev.plantas.map(p=>p.id));
for(const p of next.plantas)for(const e of p.poda||[]){assert(!e.tipo.endsWith('.'),'Ponto terminal '+p.id);assert(!e.tipo.includes('..'),'Dois pontos '+p.id);for(const month of e.meses){const visible=p.notas?.podas?.[String(month)]||e.tipo+'.';assert(!visible.includes('..'),'Duplo ponto visível '+p.id+'/'+month);}}
const count=(db,month)=>db.plantas.filter(p=>(p.poda||[]).some(e=>e.meses.includes(month))).length;
for(let month=1;month<=12;month++){const d=count(next,month)-count(prev,month);assert.equal(d,month===6?-1:month===7?-1:month===9?1:0,'Variação da poda '+month);}
for(const p of next.plantas){const q=old.get(p.id);for(const type of ['plantacao','colheita','propagacao'])assert.deepEqual(p[type],q[type]);}
const text=id=>next.plantas.find(p=>p.id===id).poda.map(x=>x.tipo).join(' ');
for(const id of ['amendoeira','figueira'])assert(!/retire (só |apenas )?ramos necessários/.test(text(id)),'Sentido errado '+id);
assert(/apenas se necessário/.test(text('amoreira')));
assert(/mortos/.test(text('mirtilo')));
assert(/um par de folhas/.test(text('crisantemo')));
assert(/não é sempre mais longa/.test(text('uva_mesa')));
assert(/ramos curtos com fruto/.test(text('groselheira')));
for(const id of ['pinheiro_bravo','pinheiro_manso']){assert(/Manifesto de Abate, Desramação e Circulação/.test(text(id)));assert(/antes/.test(text(id)));}
const byId=id=>next.plantas.find(p=>p.id===id);
assert.deepEqual(byId('vidoeiro').poda[0].meses,[8,9]);assert.deepEqual(byId('magnolia_grandiflora').poda[0].meses,[4,5,8]);
assert(!byId('magnolia_grandiflora').notas.podas['6']);assert(!byId('vidoeiro').notas.podas['7']);
assert(/fim do inverno/.test(byId('bordo_japones').notas.podas['7']));
console.log('Teste v149 OK: pontuação, 55 fichas, 2 calendários, sentido e integridade de dados.');
