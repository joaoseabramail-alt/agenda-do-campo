// v146 — updates to harvesting notes, revisions and verified safety references.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./fontes-fichas-v146.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 assert.equal(sha(raw),m.base_plant_sha256,'BASE plantas.json inesperada');
 const db=JSON.parse(raw),map=new Map(db.plantas.map(p=>[p.id,p]));
 for(const c of m.novas){
  const p=map.get(c.id);assert(p,'Espécie não existe: '+c.id);assert.deepEqual(p.colheita,c.meses);
  assert(!p.notas?.colheita || Object.keys(p.notas.colheita).length===0,'Não apagar nota já existente: '+c.id);
  assert.deepEqual(p.revisao.colheita,c.revisao_anterior);
  p.notas=p.notas||{};p.notas.colheita=Object.fromEntries(c.meses.map(month=>[String(month),c.texto]));
  p.revisao.colheita=c.revisao_nova;
 }
 for(const c of m.antigas){
  const p=map.get(c.id);assert(p,'Espécie antiga não encontrada '+c.id);
  assert.deepEqual(p.colheita,c.meses);assert.deepEqual(p.notas.colheita,c.antes);
  p.notas.colheita=c.depois;
 }
 for(const item of m.fontes_corrigidas){
  const r=map.get(item.id).revisao[item.campo||'colheita'];
  if(item.adicionada){const [titulo,seccao,url]=item.adicionada;r.fontes.push({titulo,seccao,url,consultado:'2026-12-22',sustenta:['texto']});}
  else{const x=r.fontes.find(s=>s.url===item.antes);assert(x,'URL antiga em falta '+item.id);x.url=item.depois;}
 }
 const out=JSON.stringify(db,null,1)+'\n';assert.equal(sha(out),m.output_plant_sha256,'OUTPUT plantas.json inesperado');return out;
}
if(require.main===module){const dir=path.join(__dirname,'..');const file=path.join(dir,'plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={sha,make,m};
