// v115 — regeneração determinística dos textos e registos de alporquia.
const fs=require('node:fs');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v115.json','utf8'));
function make(raw){
 const d=JSON.parse(raw),by=new Map(d.plantas.map(p=>[p.id,p]));
 for(const a of m.alteracoes){
  const p=by.get(a.id);if(!p||!p.propagacao?.alporquia||!p.revisao?.['propagacao.alporquia'])throw Error('Campo ausente '+a.id);
  const f=p.propagacao.alporquia, r=p.revisao['propagacao.alporquia'];
  if(!['provisorio','parcial'].includes(r.estado))throw Error('Estado inesperado '+a.id);
  f.nota=a.nota;
  r.estado=a.estado;r.data_revisao=m.data_revisao;
  r.alcance={verificado:a.estado==='parcial'?['tecnica']:['identificacao'],por_rever:['meses','dificuldade',...(a.estado==='provisorio'?['tecnica']:[])]};
  r.fontes=[{titulo:a.fonte==='tam_grape'?'Texas A&M — Propagating Grapevines':'RHS — Propagação e técnicas',url:m.fontes[a.fonte],seccao:'Propagação / layering',consultado:m.data_revisao,sustenta:a.estado==='parcial'?['tecnica']:['identificacao']}];
  r.nota=a.prova+' Os meses exatos e a dificuldade para Sardoura não foram validados.';
  r.adaptacao_local={estado:'provisoria',nota:'Ajustar ao desenvolvimento do ramo, humidade e época local; verificar enraizamento antes da separação. Não tomar o calendário como garantia.'};
 }
 return JSON.stringify(d,null,1)+'\n';
}
module.exports={make,m};
