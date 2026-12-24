const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v179.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:10000000});
assert.equal(m.base_commit,'a7bbe99');assert.equal(m.cache,'agenda-v179');assert.equal(m.alteracoes.length,20);
assert.equal(m.base_sha256,'8c757340346a28ed6aa3016a2af4f2ec4fb668fb32a57fcfdbc67522fec7a3d9');
assert.match(m.output_sha256,/^[a-f0-9]{64}$/);
const names=new Set();let sourceAdditions=0;
for(const a of m.alteracoes){
 assert(!names.has(a.nome),'Repetição: '+a.nome);names.add(a.nome);
 assert.equal(typeof a.antes,'string');assert.equal(typeof a.depois,'string');assert(a.antes!==a.depois);
 assert(a.depois.length>0&&a.depois.length<=260,'Texto inválido: '+a.nome);
 for(const t of ['cabras','ovelhas','bovinos','cavalos','luvas','caroço','cianeto','folhas murchas','crianças','bolbos','cebolas','pele','sol']){
  if(a.antes.includes(t))assert(a.depois.includes(t),'Proteção perdida: '+a.nome+'/'+t);
 }
 assert(/cães/.test(a.depois)&&/gatos/.test(a.depois)&&/cavalos/.test(a.depois),'Falta destinatário: '+a.nome);
 if(a.fonte_nova){sourceAdditions++;assert(a.fonte_nova.url.startsWith('https://www.aspca.org/'));assert(a.fonte_nova.sustenta.includes('texto'));}
}
assert.equal(sourceAdditions,18);assert.deepEqual(m.inalterada,['Figueira']);
if(process.argv.includes('--manifest-only')){console.log('Teste v179 OK: manifesto real, 20 avisos, 18 fontes novas, limites e segurança');process.exit(0)}
const raw=fs.readFileSync('plantas.json','utf8'),rawHash=sha(raw);
const base=rawHash===m.base_sha256?raw:(process.env.AGENDA_V179_BASE?fs.readFileSync(process.env.AGENDA_V179_BASE,'utf8'):show('a7bbe99','plantas.json'));
assert.equal(sha(base),m.base_sha256,'BASE deve ser plantas.json integral do commit a7bbe99');
const old=JSON.parse(base),next=JSON.parse(base);assert.equal(old.plantas.length,161);
for(const a of m.alteracoes){
 const p=next.plantas.find(x=>x.nome===a.nome);assert(p,'Planta não encontrada: '+a.nome);
 assert.equal(p.toxicidade,a.antes,'Aviso da base divergente: '+a.nome);
 p.toxicidade=a.depois;
 if(a.fonte_nova){
  assert(!p.revisao.toxicidade.fontes.some(f=>f.url===a.fonte_nova.url),'Fonte ASPCA duplicada: '+a.nome);
  p.revisao.toxicidade.fontes.push(a.fonte_nova);
 }else assert(p.revisao.toxicidade.fontes.some(f=>f.url.endsWith('/'+(a.nome==='Sardinheira'?'geranium':'leek'))),'Fonte anterior em falta: '+a.nome);
 p.revisao.toxicidade.data_revisao='2026-12-24';
}
const result=JSON.stringify(next,null,1)+'\n';assert.equal(sha(result),m.output_sha256,'SHA de plantas.json v179 divergente');
const removeFields=p=>{let q=structuredClone(p);delete q.toxicidade;delete q.revisao.toxicidade;return q};
let changed=0;
for(let i=0;i<old.plantas.length;i++){
 const x=old.plantas[i],y=next.plantas[i];assert.deepEqual(removeFields(x),removeFields(y),'Campo estranho: '+x.nome);
 if(names.has(x.nome)){
  changed++;let a=m.alteracoes.find(z=>z.nome===x.nome);
  assert.equal(y.toxicidade,a.depois);assert.equal(y.revisao.toxicidade.estado,x.revisao.toxicidade.estado);
  assert(y.revisao.toxicidade.alcance.verificado.includes('texto'));
  assert.deepEqual(y.revisao.toxicidade.fontes.slice(0,x.revisao.toxicidade.fontes.length),x.revisao.toxicidade.fontes,'Fonte anterior alterada: '+x.nome);
  assert.equal(y.revisao.toxicidade.fontes.length,x.revisao.toxicidade.fontes.length+(a.fonte_nova?1:0));
 }else assert.deepEqual(x,y,'Ficha não autorizada: '+x.nome);
}
assert.equal(changed,20);assert.deepEqual(old.plantas.find(x=>x.nome==='Figueira'),next.plantas.find(x=>x.nome==='Figueira'));
for(const [file,expected] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]]){
 const current=fs.readFileSync(file,'utf8');const historic=sha(current)===expected?current:show('a7bbe99',file);
 assert.equal(sha(historic),expected,'Ficheiro inalterado: '+file);
}
if(process.argv.includes('--aplicar')){assert.equal(rawHash,m.base_sha256,'--aplicar só sobre base a7bbe99');fs.writeFileSync('plantas.json',result)}
if(process.argv.includes('--verificar')){
 assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.output_sha256);
 assert(fs.readFileSync('sw.js','utf8').includes('agenda-v179'));
}
console.log('Teste v179 OK: 20 alterações, 18 fontes novas, Figueira e outros campos preservados');
