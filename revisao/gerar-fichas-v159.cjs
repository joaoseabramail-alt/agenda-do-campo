// v159: apenas textos de alporquia e duas correções em tratamentos.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./alteracoes-v159.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function makePlants(raw){assert.equal(sha(raw),m.base_plant_sha256);const d=JSON.parse(raw),map=new Map(d.plantas.map(x=>[x.id,x]));for(const c of m.alteracoes){const a=map.get(c.id).propagacao.alporquia;assert.equal(a.nota,c.antes,c.id);a.nota=c.depois;}const out=JSON.stringify(d,null,1)+'\n';assert.equal(sha(out),m.output_plant_sha256);return out;}
function makeTreatments(raw){assert.equal(sha(raw),m.base_treat_sha256);const d=JSON.parse(raw);for(const c of m.correcoes_tratamentos){const g=d.tratamentos.find(x=>x.grupo===c.grupo);const v=g.intervencoes[c.indice];assert.equal(v.texto,c.antes);v.texto=c.depois;}const out=JSON.stringify(d,null,1)+'\n';assert.equal(sha(out),m.output_treat_sha256);return out;}
if(require.main===module){const root=path.join(__dirname,'..');for(const [file,fn] of [['plantas.json',makePlants],['tratamentos.json',makeTreatments]]){const f=path.join(root,file);fs.writeFileSync(f,fn(fs.readFileSync(f,'utf8')));}}
module.exports={sha,makePlants,makeTreatments,m};
