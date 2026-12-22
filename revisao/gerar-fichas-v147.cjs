// v147 — only monthly pruning notes, their source metadata, and the goji harvest safety wording.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./fontes-fichas-v147.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 assert.equal(sha(raw),m.base_plant_sha256,'BASE plantas.json inesperada');
 const db=JSON.parse(raw),map=new Map(db.plantas.map(p=>[p.id,p]));
 for(const c of m.alteracoes){
  const p=map.get(c.id);assert(p,'ID não encontrado '+c.id);
  assert.deepEqual(p.notas?.podas||{},c.notas_anteriores,'Notas iniciais alteradas '+c.id);
  assert.deepEqual(p.revisao.poda,c.revisao_anterior,'Revisão de origem alterada '+c.id);
  p.notas=p.notas||{};
  p.notas.podas=p.notas.podas||{};
  for(const [month,note] of Object.entries(c.depois))p.notas.podas[month]=note;
  p.revisao.poda=c.revisao_nova;
 }
 const goji=map.get('goji');assert(goji,'Goji inexistente');
 assert.deepEqual(goji.notas.colheita,m.goji_antes);
 goji.notas.colheita=m.goji_depois;
 const out=JSON.stringify(db,null,1)+'\n';
 assert.equal(sha(out),m.output_plant_sha256,'SHA saída inesperada');return out;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={sha,make,m};
