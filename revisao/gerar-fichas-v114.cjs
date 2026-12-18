// v114 — auditoria rigorosa das 80 entradas de alporquia.
const fs=require('node:fs');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v114.json','utf8'));
function make(raw){
 const d=JSON.parse(raw),by=new Map(d.plantas.map(p=>[p.id,p]));
 for(const a of m.alteracoes){
  const p=by.get(a.id);if(!p)throw Error('Espécie não encontrada '+a.id);
  const r=p.revisao['propagacao.alporquia'];if(!r)throw Error('Sem revisão '+a.id);
  const nota=a.note;
  if(a.id==='lilas'){
   if(r.estado!=='parcial')throw Error('Estado histórico do lilás inesperado');
   p.propagacao.alporquia.meses=[4,5,6,9,10,11];
   p.propagacao.alporquia.nota='Alporquia aérea: primavera ou outono, em ramo saudável; envolver o local com musgo húmido e verificar raízes antes de separar. Os meses são indicativos.';
   r.alcance={verificado:['tecnica'],por_rever:['meses','dificuldade']};
   r.fontes=[{titulo:'RHS — Air layering of plants',url:m.fontes.air,seccao:'Suitable for; When to air layer',consultado:m.data_revisao,sustenta:['tecnica']},{titulo:'RHS — How to grow lilac',url:m.fontes.lilac,seccao:'Propagation',consultado:m.data_revisao,sustenta:['tecnica']}];
   r.nota=nota;
  } else {
   if(r.estado!=='provisorio')throw Error('Estado histórico inesperado '+a.id);
   r.nota=nota;
   r.fontes=[];
   r.alcance={verificado:[],por_rever:['tecnica','meses','dificuldade']};
  }
  r.data_revisao=m.data_revisao;
  r.adaptacao_local={estado:'provisoria',nota:'Sardoura: não separar antes de desenvolver raízes; adaptar à fenologia do ramo e evitar secagem do material. Épocas e taxas de sucesso locais não validadas.'};
 }
 return JSON.stringify(d,null,1)+'\n';
}
module.exports={make,m};
