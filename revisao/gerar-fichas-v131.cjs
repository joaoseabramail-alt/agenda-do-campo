// v131 — notas mensais de alporquia e alternativas documentadas.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const m=require('./fontes-fichas-v131.json');
const BASE=m.base_sha256,OUTPUT=m.output_sha256;
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==BASE)throw Error('Base inesperada '+sha(raw));
 const db=JSON.parse(raw);
 for(const a of m.notas_removidas){const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Espécie não encontrada '+a.id);if(p.notas.alp[String(a.mes)]!==a.texto_antigo)throw Error('Nota mensal inesperada '+a.id+' '+a.mes);delete p.notas.alp[String(a.mes)];}
 for(const a of m.alternativas){const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Espécie não encontrada '+a.id);if(p.propagacao.alporquia.nota!==a.nota_anterior)throw Error('Nota geral inesperada '+a.id);p.propagacao.alporquia.nota=a.nota_nova;}
 const out=JSON.stringify(db,null,1)+'\n';if(sha(out)!==OUTPUT)throw Error('Saída inesperada '+sha(out));return out;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={make,m,BASE,OUTPUT,sha};
