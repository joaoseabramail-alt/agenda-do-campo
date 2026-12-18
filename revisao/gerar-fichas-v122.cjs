// v122 — revisão de combinações de porta-enxertos e sementes; execução determinística.
const fs=require('node:fs');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v122.json','utf8'));
function make(raw){const d=JSON.parse(raw),by=new Map(d.plantas.map(p=>[p.id,p]));
 for(const a of m.alteracoes){const p=by.get(a.id),[g,k]=a.campo.split('.'),q=p?.[g]?.[k],v=p?.revisao?.[a.campo];
  if(!q||!v)throw Error('Campo inexistente '+a.id+'.'+a.campo);
  q.nota=a.nota;
  if(a.promover){if(v.estado!=='provisorio')throw Error('Promoção inesperada '+a.id);
   v.estado='parcial';v.data_revisao='2026-12-18';v.alcance={verificado:['tecnica','texto'],por_rever:['meses','dificuldade']};
   v.fontes=a.fonts;v.nota='Método e aspetos descritos documentados; meses e dificuldade não validados individualmente.';
   v.adaptacao_local={estado:'provisoria',nota:'Ajustar a maturação, as condições e o sucesso à observação em Sardoura.'};
  }else{v.data_revisao='2026-12-18';v.fontes=[...(v.fontes||[]),...a.fonts];
   v.nota=(v.nota?v.nota+' ':'')+'v122: Fonte(s) confirmam apenas as combinações e limites expressamente referidos no texto novo, não todas as variedades nem a adaptação local.';
  }
 }
 return JSON.stringify(d,null,1)+'\n';}
module.exports={make,m};
