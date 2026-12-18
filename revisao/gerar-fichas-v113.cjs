// v113 — revisão de plantação e estacaria documentada. Não executar sem a base v112.
const fs=require('node:fs');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v113.json','utf8'));
function make(raw){
 const d=JSON.parse(raw),by=new Map(d.plantas.map(p=>[p.id,p]));
 for(const a of m.alteracoes){
  const p=by.get(a.id);if(!p)throw Error('Espécie não encontrada '+a.id);
  if(p.revisao?.[a.campo]?.estado!=='provisorio')throw Error('Estado de base inesperado '+a.id+'.'+a.campo);
  if(a.tipo==='adiar')p.plantacao.o_que+= '; adiar se solo encharcado ou gelado; evitar plantação em calor ou seca intensos';
  if(a.tipo==='batata')p.plantacao.o_que='rebentos enraizados; plantar no exterior apenas depois do risco de geada';
  if(a.tipo==='aucuba'){p.propagacao.estacas.meses=[8,9,10];p.propagacao.estacas.nota='Estacas semilenhosas, preferencialmente no fim do verão; usar rebentos com base firme. A pega e a duração do enraizamento variam.';}
  if(a.tipo==='magnolia'){p.propagacao.estacas.meses=[8,9];p.propagacao.estacas.nota='Estacas semilenhosas no fim do verão/início do outono, quando a base do rebento esteja firme; abrigo húmido mas ventilado, sem garantia de pega.';}
  if(a.tipo==='buganvilia')p.propagacao.estacas.nota='No verão, colher estacas semilenhosas com talão de rebentos firmes na base, e proteger do frio durante o enraizamento.';
  p.revisao[a.campo]={estado:'parcial',data_revisao:m.data_revisao,alcance:{verificado:['tecnica'],por_rever:['meses','texto']},fontes:[{titulo:'RHS — orientação técnica para a cultura ou grupo',url:m.fontes[a.fonte],seccao:'Planting / Propagation',consultado:m.data_revisao,sustenta:['tecnica']}],nota:a.nota,adaptacao_local:{estado:'provisoria',nota:'Sardoura: observar geada, humidade do solo e fase do tecido; épocas locais, taxa de pega e condições individuais não confirmadas.'}};
 }
 return JSON.stringify(d,null,1)+'\n';
}
module.exports={make,m};
