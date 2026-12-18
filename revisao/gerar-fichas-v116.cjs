// v116 — aplica exclusivamente alterações fundamentadas no manifesto.
const fs=require('node:fs');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v116.json','utf8'));
function make(raw){
 const d=JSON.parse(raw),by=new Map(d.plantas.map(p=>[p.id,p]));
 for(const a of m.alteracoes){
  const p=by.get(a.id),r=p?.revisao?.[a.campo];
  if(!p||!r||r.estado!=='provisorio')throw Error('Registo inesperado '+a.id+'.'+a.campo);
  if(a.nota_visivel){const v=p.propagacao?.sementeira;if(!v)throw Error('Método ausente '+a.id);v.nota=a.nota_visivel;}
  r.estado='parcial';r.data_revisao=m.data_revisao;
  r.alcance={verificado:[a.campo==='colheita'?'texto':'tecnica'],por_rever:a.campo==='colheita'?['meses']:['meses','dificuldade']};
  r.fontes=[{titulo:a.fonte.startsWith('rhs_')?'Royal Horticultural Society':a.fonte==='clemson_loquat'?'Clemson University Extension':a.fonte==='camellia_soc'?'American Camellia Society':a.fonte==='sober'?'iForest — revisão científica':'Tree Council',url:m.fontes[a.fonte],seccao:'Propagação / colheita',consultado:m.data_revisao,sustenta:[a.campo==='colheita'?'texto':'tecnica']}];
  r.nota=a.prova+' Os meses indicados na Agenda e a aplicação local não estão confirmados por esta fonte.';
  r.adaptacao_local={estado:'provisoria',nota:'Em Sardoura confirmar maturação, condições meteorológicas, cultivar e estado das plantas antes de executar a operação.'};
 }
 return JSON.stringify(d,null,1)+'\n';
}
module.exports={make,m};
