// v149 — correção pontual de poda, conservação de avisos e meses fundamentados.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./fontes-fichas-v149.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 assert.equal(sha(raw),m.base_plant_sha256,'BASE de plantas.json incorreta');
 const d=JSON.parse(raw),map=new Map(d.plantas.map(p=>[p.id,p]));
 for(const c of m.alteracoes){const p=map.get(c.id);assert(p,'ID não encontrado '+c.id);
  assert.deepEqual(p.poda,c.poda_antes,'Poda de origem divergente '+c.id);
  assert.deepEqual(p.notas?.podas||null,c.notas_podas_antes||null,'Notas de origem divergentes '+c.id);
  assert.deepEqual(p.revisao?.poda||null,c.revisao_poda_antes||null,'Revisão de origem divergente '+c.id);
  p.poda=c.poda_depois;
  if(c.notas_podas_depois!==null){p.notas.podas=c.notas_podas_depois;}
  else if(c.notas_podas_antes!==null){delete p.notas.podas;}
  if(c.revisao_poda_depois!==null)p.revisao.poda=c.revisao_poda_depois;
 }
 const result=JSON.stringify(d,null,1)+'\n';assert.equal(sha(result),m.output_plant_sha256,'SHA de plantas.json divergente');return result;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={sha,make,m};
