// v121: compatibilidade de enxertia e notas mensais de estacas do mirtilo.
const fs=require('node:fs');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v121.json','utf8'));
function make(raw){const d=JSON.parse(raw),by=new Map(d.plantas.map(p=>[p.id,p]));
 for(const a of m.enxertias){const p=by.get(a.id),e=p?.propagacao?.enxertia;if(!e||!p.revisao?.['propagacao.enxertia'])throw Error('Enxertia inesperada '+a.id);e.nota=a.nota;}
 const p=by.get('mirtilo');if(!p?.notas?.estacas||!p.propagacao?.estacas)throw Error('Mirtilo inesperado');Object.assign(p.notas.estacas,m.mirtilo.notas);
 return JSON.stringify(d,null,1)+'\n';}
module.exports={make,m};
