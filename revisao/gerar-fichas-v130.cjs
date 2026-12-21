// v130 — corrigir aviso sazonal e acrescentar alternativas documentadas sem validar alporquia.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const m=require('./fontes-fichas-v130.json');
const BASE=m.base_sha256,OUTPUT=m.output_sha256;
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==BASE)throw Error('Base inesperada '+sha(raw));
 const db=JSON.parse(raw);
 for(const a of m.alteracoes){const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Espécie não encontrada '+a.id);
  if(p.propagacao.alporquia.nota!==a.nota_anterior)throw Error('Nota anterior inesperada '+a.id);
  p.propagacao.alporquia.nota=a.nota_nova;}
 const o=db.plantas.find(x=>x.id==='oliveira');if(o.notas.alp['5']!==m.correcao_oliveira.texto_removido)throw Error('Nota oliveira inesperada');
 delete o.notas.alp['5'];
 const out=JSON.stringify(db,null,1)+'\n';if(sha(out)!==OUTPUT)throw Error('Saída inesperada '+sha(out));return out;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={make,m,BASE,OUTPUT,sha};
