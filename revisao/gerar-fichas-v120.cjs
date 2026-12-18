// v120: harmonização de notas mensais e riscos da propagação de fruteiras.
const fs=require('node:fs');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v120.json','utf8'));
function make(raw){const d=JSON.parse(raw),by=new Map(d.plantas.map(p=>[p.id,p]));
 for(const a of m.sementeira){const p=by.get(a.id),e=p?.propagacao?.sementeira;if(!e||!e.nota||!p.revisao?.['propagacao.sementeira'])throw Error('Sementeira inesperada '+a.id);if(!e.nota.includes('Se a muda for destinada'))e.nota+=a.acrescento;}
 for(const a of m.enxertia){const p=by.get(a.id),e=p?.propagacao?.enxertia;if(!e||!p.revisao?.['propagacao.enxertia'])throw Error('Enxertia inesperada '+a.id);e.nota=a.nota;}
 const p=by.get('mirtilo');if(!p?.notas?.estacas||!p.propagacao?.estacas)throw Error('Mirtilo inesperado');Object.assign(p.notas.estacas,m.mirtilo.notas);p.propagacao.estacas.nota=m.mirtilo_nota_geral;
 return JSON.stringify(d,null,1)+'\n';}
module.exports={make,m};
