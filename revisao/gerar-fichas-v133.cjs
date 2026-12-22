// v133 — 11 notas de propagação e três correções de calendário com fonte.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const m=require('./fontes-fichas-v133.json');const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==m.base_sha256)throw Error('Base inesperada '+sha(raw));
 const db=JSON.parse(raw);
 for(const a of m.notas){const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Espécie não encontrada '+a.id);const t=p.propagacao[a.metodo];if(t.nota!==a.nota_anterior)throw Error('Nota anterior inesperada '+a.id);if(JSON.stringify(t.meses)!==JSON.stringify(a.meses_anteriores))throw Error('Meses anteriores inesperados '+a.id);t.nota=a.nota_nova;if(a.meses_novos)t.meses=a.meses_novos;}
 const out=JSON.stringify(db,null,1)+'\n';if(sha(out)!==m.output_sha256)throw Error('SHA inesperado '+sha(out));return out;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={make,m,sha};
