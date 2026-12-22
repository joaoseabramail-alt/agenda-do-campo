// v136 — correções semânticas com base e saída de SHA fixos.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const m=require('./fontes-fichas-v136.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==m.base_sha256)throw Error('Base inesperada '+sha(raw));
 const db=JSON.parse(raw);
 for(const a of m.alteracoes){const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Ausente '+a.id);const t=p.propagacao[a.metodo];if(t.nota!==a.anterior)throw Error('Nota anterior inesperada '+a.id);t.nota=a.nova;}
 const output=JSON.stringify(db,null,1)+'\n';if(sha(output)!==m.output_sha256)throw Error('SHA inesperado '+sha(output));return output;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={make,m,sha};
