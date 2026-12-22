// v148 — poda: apenas textos existentes, gerador determinístico.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./fontes-fichas-v148.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 assert.equal(sha(raw),m.base_plant_sha256,'BASE plantas.json incorreta');
 const d=JSON.parse(raw),map=new Map(d.plantas.map(p=>[p.id,p]));
 for(const c of m.alteracoes){const p=map.get(c.id);assert(p,'Espécie não encontrada '+c.id);
  assert.deepEqual(p.poda.map(x=>x.tipo),c.poda_antes,'Poda de origem divergente '+c.id);
  assert.deepEqual(p.notas?.podas||{},c.notas_antes,'Notas de origem divergentes '+c.id);
  for(let i=0;i<c.poda_depois.length;i++)p.poda[i].tipo=c.poda_depois[i];
  if(Object.keys(c.notas_depois).length)p.notas.podas=c.notas_depois;
 }
 const out=JSON.stringify(d,null,1)+'\n';assert.equal(sha(out),m.output_plant_sha256,'SHA de saída divergente');return out;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={sha,make,m};
