// v129 — auditoria de alporquia aérea; gerador determinístico.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const m=require('./fontes-fichas-v129.json');
const BASE=m.base_sha256,OUTPUT=m.output_sha256;
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==BASE)throw Error('Base inesperada '+sha(raw));
 const db=JSON.parse(raw);
 for(const a of m.alteracoes){
  const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Espécie não encontrada '+a.id);
  if(p.revisao?.['propagacao.alporquia']?.estado!=='provisorio')throw Error('Estado inicial inesperado '+a.id);
  if(!p.propagacao?.alporquia?.meses?.every(x=>Number.isInteger(x)))throw Error('Alporquia inválida '+a.id);
  p.revisao['propagacao.alporquia']=a.revisao;
  p.propagacao.alporquia.nota=a.nota_visivel;
 }
 const out=JSON.stringify(db,null,1)+'\n';
 if(sha(out)!==OUTPUT)throw Error('Saída inesperada '+sha(out));return out;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={make,m,BASE,OUTPUT,sha};
