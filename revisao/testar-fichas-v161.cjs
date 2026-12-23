const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {sha,makePlants,makeCalendar,m}=require('./gerar-fichas-v161.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const rp=fs.readFileSync('plantas.json','utf8'),rc=fs.readFileSync('calendario.json','utf8'),rt=fs.readFileSync('tratamentos.json','utf8');
const bp=sha(rp)===m.base_plant_sha256?rp:(process.env.AGENDA_V161_BASE_PLANT?fs.readFileSync(process.env.AGENDA_V161_BASE_PLANT,'utf8'):show('80ac098','plantas.json'));
const bc=sha(rc)===m.base_calendar_sha256?rc:(process.env.AGENDA_V161_BASE_CALENDAR?fs.readFileSync(process.env.AGENDA_V161_BASE_CALENDAR,'utf8'):show('80ac098','calendario.json'));
const ep=makePlants(bp),ec=makeCalendar(bc);const op=(sha(rp)===m.output_plant_sha256)?rp:show('c225c01','plantas.json');const oc=(sha(rc)===m.output_calendar_sha256)?rc:show('c225c01','calendario.json');assert.equal(sha(op),m.output_plant_sha256);assert.equal(sha(oc),m.output_calendar_sha256);
if(process.argv.includes('--aplicar')){assert.equal(sha(rp),m.base_plant_sha256);assert.equal(sha(rc),m.base_calendar_sha256);fs.writeFileSync('plantas.json',ep);fs.writeFileSync('calendario.json',ec);}
if(process.argv.includes('--verificar')){assert.equal(sha(rp),m.output_plant_sha256);assert.equal(sha(rc),m.output_calendar_sha256);}
const ht=sha(rt)===m.treat_sha256?rt:show('c225c01','tratamentos.json');assert.equal(sha(ht),m.treat_sha256);const hs=(sha(rp)===m.output_plant_sha256&&sha(rc)===m.output_calendar_sha256)?fs.readFileSync('sw.js','utf8'):show('c225c01','sw.js');assert(/const C=["']agenda-v161["']/.test(hs));
const a=JSON.parse(bp),b=JSON.parse(ep),old=JSON.parse(bc),next=JSON.parse(ec);
assert.equal(a.plantas.length,b.plantas.length);const changed=new Set(m.alporquia.map(x=>x.id));let count=0;
for(let i=0;i<a.plantas.length;i++){const x=structuredClone(a.plantas[i]),y=structuredClone(b.plantas[i]);assert.equal(x.id,y.id);
if(x.propagacao?.alporquia?.meses?.length)count++;
if(changed.has(x.id)){const q=m.alporquia.find(z=>z.id===x.id);assert.equal(y.propagacao.alporquia.nota,q.depois);assert(y.propagacao.alporquia.nota.length<=260);assert(!/\.\./.test(y.propagacao.alporquia.nota));delete x.propagacao.alporquia.nota;delete y.propagacao.alporquia.nota;}
assert.deepEqual(y,x,'Alteração indevida em plantas: '+x.id);}
assert.equal(count,80);assert.equal(old.tarefas.length,22);assert.equal(next.tarefas.length,22);
for(let i=0;i<22;i++){let x=structuredClone(old.tarefas[i]),y=structuredClone(next.tarefas[i]);const q=m.tarefas.find(z=>z.indice===i);if(q){assert.equal(y.nome,q.nome_depois);assert.equal(y.texto,q.texto_depois);delete x.nome;delete y.nome;delete x.texto;delete y.texto;}assert.deepEqual(y,x,'Tarefa fora do âmbito '+i);if(i!==21)assert(next.tarefas[i].texto.length<=220,'Texto >220 em '+i);assert(!/\.\.|\b([\p{L}]{3,})\s+\1\b/iu.test(next.tarefas[i].texto),'Pontuação/duplicado '+i);}
assert.deepEqual(next.versao,old.versao);for(const k of Object.keys(old))if(k!=='tarefas')assert.deepEqual(next[k],old[k]);
for(const method of ['alporquia','estacas','sementeira','enxertia','divisao'])for(let month=1;month<=12;month++)assert.equal(a.plantas.filter(p=>p.propagacao?.[method]?.meses?.includes(month)).length,b.plantas.filter(p=>p.propagacao?.[method]?.meses?.includes(month)).length,method+' '+month);
for(let month=1;month<=12;month++)for(const cat of new Set(old.tarefas.map(x=>x.categoria))){const f=d=>d.tarefas.filter(x=>x.categoria===cat&&x.meses.includes(month)).length;assert.equal(f(old),f(next),'Contagem de tarefa '+cat+'/'+month);}
for(const id of ['lilas','camelia','azalea','aveleira','loendro']){const t=b.plantas.find(x=>x.id===id).propagacao.alporquia.nota;assert(/até um ano/.test(t),'Até um ano ausente: '+id);assert(/corte/.test(t),'Corte ausente: '+id);}
for(const id of ['laranjeira','limoeiro','tangerineira','macieira','pereira']){const t=b.plantas.find(x=>x.id===id).propagacao.alporquia.nota;assert(/3,8 cm/.test(t)&&/toda a casca/.test(t),'Anel ausente: '+id);}
assert(/Use luvas/.test(b.plantas.find(x=>x.id==='loendro').propagacao.alporquia.nota));
console.log('Teste v161 OK: 22 alporquias, 22 tarefas, todos os meses e metadados preservados');
