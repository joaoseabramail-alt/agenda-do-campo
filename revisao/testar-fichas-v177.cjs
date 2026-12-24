const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v177.json'),sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const local=fs.readFileSync('plantas.json','utf8'),localHash=sha(local);
const base=localHash===m.base_sha256?local:(process.env.AGENDA_V177_BASE?fs.readFileSync(process.env.AGENDA_V177_BASE,'utf8'):show('9132eb1','plantas.json'));
assert.equal(sha(base),m.base_sha256,'BASE deve ser a v176 publicada em 9132eb1');
const original=JSON.parse(base),d=JSON.parse(base);
assert.equal(d.plantas.length,161);
const changed=new Set();
for(const a of m.changes){
 assert(!changed.has(a.nome));changed.add(a.nome);
 const p=d.plantas.find(x=>x.nome===a.nome);assert(p,'Planta desconhecida: '+a.nome);
 assert.equal(p.toxicidade,a.antes,'Aviso de base divergente: '+a.nome);
 if(a.revisao_antes!==null)assert.deepEqual(p.revisao.toxicidade,a.revisao_antes,'Revisão de base divergente: '+a.nome);
 p.toxicidade=a.depois;
 if(a.revisao_depois!==null)p.revisao.toxicidade=a.revisao_depois;
}
const out=JSON.stringify(d,null,1)+'\n';assert.equal(sha(out),m.output_sha256,'Hash de plantas.json v177');
const strip=p=>{const x=structuredClone(p);delete x.toxicidade;delete x.revisao.toxicidade;return x};
let edits=0,allOld=0,allNew=0;
for(let i=0;i<original.plantas.length;i++){
 const x=original.plantas[i],y=d.plantas[i];assert.deepEqual(strip(x),strip(y),'Campo não autorizado: '+x.nome);
 if(changed.has(x.nome)){
  edits++;assert.equal(typeof y.toxicidade,'string');assert(y.toxicidade.length>0&&y.toxicidade.length<=260);
  if(x.toxicidade)for(const term of ['cães','gatos','folhas','cascas','luvas','seiva','sol'])if(x.toxicidade.includes(term)&&x.nome!=='Figueira')assert(y.toxicidade.includes(term),'Segurança perdida: '+term);
  assert.equal(y.revisao.toxicidade.estado,'parcial');assert(y.revisao.toxicidade.alcance.por_rever.length>0);
 }else assert.deepEqual(x,y,'Ficha alheia alterada: '+x.nome);
 if(x.toxicidade!==null)allOld++;if(y.toxicidade!==null)allNew++;
}
assert.equal(edits,3);assert.equal(allNew,allOld+1);
for(const [file,expected] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]]){const atual=fs.readFileSync(file,'utf8');assert.equal(sha(sha(atual)===expected?atual:show('9132eb1',file)),expected,'Ficheiro imutável: '+file);}
const sw=fs.readFileSync('sw.js','utf8');
if(process.argv.includes('--verificar')){
 const historicalSw=sw.includes('agenda-v177')?sw:show('5c8c001','sw.js');
 assert(historicalSw.includes('agenda-v177'),'Cache histórica v177');
 const localPlant=fs.readFileSync('plantas.json','utf8');
 assert.equal(sha(sha(localPlant)===m.output_sha256?localPlant:show('5c8c001','plantas.json')),m.output_sha256,'OUTPUT plantas v177');
}
if(process.argv.includes('--aplicar')){assert.equal(localHash,m.base_sha256,'--aplicar requer v176 em plantas.json');fs.writeFileSync('plantas.json',out);}
console.log(`Teste v177 OK: ${edits} avisos, ${allOld} avisos de origem, ${allNew} finais; outros dados imutáveis`);
