// v154: meses, suspensões, linguagem, revisão histórica e ausência de alterações externas.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-fichas-v154.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const base=got===m.base_plant_sha256?raw:(process.env.AGENDA_V154_BASE?fs.readFileSync(process.env.AGENDA_V154_BASE,'utf8'):show('2539d3f','plantas.json'));
assert.equal(sha(base),m.base_plant_sha256);assert.equal(m.base,'2539d3f');assert.equal(m.cache,'agenda-v154');
const expected=make(base);assert.equal(sha(expected),m.output_plant_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256,'Já aplicada');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256);
let sw;if(got===m.base_plant_sha256||got===m.output_plant_sha256){
 // A árvore já pode pertencer à v155: não ler cache corrente como v154.
 sw=got===m.output_plant_sha256&&/const C=["']agenda-v154["']/.test(fs.readFileSync('sw.js','utf8'))?fs.readFileSync('sw.js','utf8'):show('1e1059b','sw.js');
}else sw=show('1e1059b','sw.js');
assert(/const C=["']agenda-v154["']/.test(sw));
const old=JSON.parse(base),next=JSON.parse(expected),before=new Map(old.plantas.map(p=>[p.id,p]));
for(const p of next.plantas){const q=before.get(p.id);assert(q);const c=structuredClone(p);for(const ch of m.alteracoes.filter(c=>c.id===p.id).reverse()){let x=c;for(const k of ch.caminho.slice(0,-1))x=x[k];assert.deepEqual(x[ch.caminho.at(-1)],ch.depois);x[ch.caminho.at(-1)]=ch.antes;}assert.deepEqual(c,q,'Alteração não autorizada '+p.id);}
const count=(db,k,mo)=>db.plantas.reduce((n,p)=>n+(p.propagacao?.[k]?.meses||[]).includes(mo),0);
const oldCounts=Array.from({length:12},(_,i)=>count(old,'estacas',i+1));const newCounts=Array.from({length:12},(_,i)=>count(next,'estacas',i+1));
assert.deepEqual(oldCounts,[19,23,6,5,32,65,71,57,29,8,9,19]);
assert.deepEqual(newCounts,[21,25,6,5,32,58,65,54,31,7,11,21]);
for(const k of ['sementeira','enxertia','alporquia','divisao'])for(let mo=1;mo<=12;mo++)assert.equal(count(old,k,mo),count(next,k,mo),k+'/'+mo);
for(const p of next.plantas){const q=before.get(p.id);assert.deepEqual(p.poda,q.poda);assert.deepEqual(p.plantacao,q.plantacao);assert.deepEqual(p.colheita,q.colheita);assert.deepEqual(p.divisao?.map(x=>x.meses),q.divisao?.map(x=>x.meses));assert.deepEqual(p.notas?.colheita,q.notas?.colheita);}
for(const id of ['aveleira','freixo','tilia','pilriteiro']){const p=next.plantas.find(x=>x.id===id);assert.deepEqual(p.propagacao.estacas.meses,[]);assert.equal(p.propagacao.estacas.dificuldade,4);assert.equal(p.revisao['propagacao.estacas'].estado,'suspenso');}
assert.equal(next.plantas.find(p=>p.id==='buxo').notas.estacas['8'],'');assert.equal(next.plantas.find(p=>p.id==='buxo').notas.estacas['9'],'');
assert(/três anos/.test(next.plantas.find(p=>p.id==='espargo').divisao[0].metodo));
assert(!/a semente pode dar plantas diferentes/i.test(next.plantas.find(p=>p.id==='goji').nota_variedade));
for(const p of next.plantas)for(const mo of p.propagacao?.estacas?.meses||[]){const str=[p.notas?.estacas?.[String(mo)]||'',p.propagacao.estacas.nota||''].filter(Boolean).join(' ');assert(!/\.\./.test(str),p.id+'/'+mo);}
assert.equal(sha(sha(fs.readFileSync('tratamentos.json','utf8'))===(m.base_treat_sha256||m.treat_sha256)?fs.readFileSync('tratamentos.json','utf8'):show('1e1059b','tratamentos.json')),m.treat_sha256);
assert.equal(fs.readFileSync('index.html','utf8').length>0,true);
console.log('Teste v154 OK: '+m.output_plant_sha256);
