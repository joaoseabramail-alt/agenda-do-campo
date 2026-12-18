// v112 — correção dos metadados legais com distinção taxonómica; dados de cultivo inalterados.
const fs=require('node:fs');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v112.json','utf8'));
function make(raw){
 const d=JSON.parse(raw),by=new Map(d.plantas.map(p=>[p.id,p]));
 for(const a of m.alteracoes){
  const p=by.get(a.id);if(!p)throw Error('Espécie não encontrada '+a.id);
  if(p.revisao?.[a.campo]?.estado!=='provisorio')throw Error('Base inesperada '+a.id+'.'+a.campo);
  p.revisao[a.campo]={estado:'parcial',data_revisao:m.data_revisao,
   alcance:{verificado:['texto'],por_rever:['tecnica']},
   fontes:[{titulo:'Diário da República — legislação consolidada',url:m.fontes[a.fonte],seccao:'Âmbito taxonómico e condições jurídicas da operação',consultado:m.data_revisao,sustenta:['texto']}],
   nota:a.nota,adaptacao_local:{estado:'provisoria',nota:'Confirmar taxonomia, proveniência e eventual autorização aplicável ao caso concreto antes de intervir; não pressupor proibição geral a partir de uma ficha de grupo.'}};
 }
 return JSON.stringify(d,null,1)+'\n';
}
module.exports={make,m};
