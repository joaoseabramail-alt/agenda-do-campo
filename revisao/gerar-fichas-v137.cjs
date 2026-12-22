// v137: deterministic cleanup of duplicate visible guidance.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const m=require('./fontes-fichas-v137.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==m.base_sha256)throw Error('Base inesperada: '+sha(raw));
 const db=JSON.parse(raw);
 for(const a of m.alteracoes){
  const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Planta não encontrada: '+a.id);
  const keys=a.campo.split('.');let v=p;
  for(const key of keys.slice(0,-1)){if(!v[key])throw Error('Caminho ausente '+a.campo);v=v[key];}
  const leaf=keys.at(-1);
  if(v[leaf]!==a.anterior)throw Error('Texto alterado na base: '+a.id+' / '+a.campo);
  v[leaf]=a.nova;
 }
 const output=JSON.stringify(db,null,1)+'\n';
 if(sha(output)!==m.output_sha256)throw Error('SHA inesperado: '+sha(output));
 return output;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={make,m,sha};
