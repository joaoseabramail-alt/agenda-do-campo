// v145 — deterministic additions to harvesting notes; one treatment text correction.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./fontes-fichas-v145.json');
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
function makePlants(raw){
 assert.equal(sha(raw),m.base_plant_sha256,'plantas.json BASE inválida');
 const db=JSON.parse(raw);
 for(const c of m.colheitas){
  const p=db.plantas.find(x=>x.id===c.id);assert(p,'Espécie inexistente '+c.id);
  assert.deepEqual(p.colheita,c.meses);assert.deepEqual(p.notas?.colheita??null,c.notas_anteriores);
  assert.deepEqual(p.revisao.colheita,c.revisao_anterior);
  p.notas=p.notas||{};p.notas.colheita=p.notas.colheita||{};
  for(const mon of c.meses){assert(!(String(mon) in p.notas.colheita),'Nota não vazia '+c.id+' '+mon);p.notas.colheita[String(mon)]=c.texto;}
  p.revisao.colheita=c.revisao_nova;
 }
 const out=JSON.stringify(db,null,1)+'\n';assert.equal(sha(out),m.output_plant_sha256);return out;
}
function makeTreatments(raw){
 assert.equal(sha(raw),m.base_treat_sha256,'tratamentos.json BASE inválida');
 const db=JSON.parse(raw);
 for(const c of m.tratamentos){const iv=db.tratamentos[c.i].intervencoes[c.j];assert.equal(db.tratamentos[c.i].grupo,c.grupo);assert.equal(iv.texto,c.antes);iv.texto=c.depois;}
 const out=JSON.stringify(db,null,1)+'\n';assert.equal(sha(out),m.output_treat_sha256);return out;
}
if(require.main===module){const dir=path.join(__dirname,'..');fs.writeFileSync(path.join(dir,'plantas.json'),makePlants(fs.readFileSync(path.join(dir,'plantas.json'),'utf8')));fs.writeFileSync(path.join(dir,'tratamentos.json'),makeTreatments(fs.readFileSync(path.join(dir,'tratamentos.json'),'utf8')));}
module.exports={sha,makePlants,makeTreatments,m};
