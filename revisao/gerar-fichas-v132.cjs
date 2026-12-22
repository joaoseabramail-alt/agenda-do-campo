// v132 — 20 notas gerais de alporquia, sem alterar calendários nem estados.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const m=require('./fontes-fichas-v132.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==m.base_sha256)throw Error('Base inesperada '+sha(raw));
 const db=JSON.parse(raw);
 for(const a of m.notas){const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Espécie não encontrada '+a.id);if(p.propagacao.alporquia.nota!==a.nota_anterior)throw Error('Nota anterior inesperada '+a.id);p.propagacao.alporquia.nota=a.nota_nova;}
 const out=JSON.stringify(db,null,1)+'\n';if(sha(out)!==m.output_sha256)throw Error('SHA inesperado '+sha(out));return out;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={make,m,sha};
