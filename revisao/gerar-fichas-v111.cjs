// v111: aplicação determinística das alterações documentadas; não altera dados fora do manifesto.
const fs=require('node:fs');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v111.json','utf8'));
function make(raw){
 const db=JSON.parse(raw),by=new Map(db.plantas.map(x=>[x.id,x]));
 for(const a of m.alteracoes){
  const p=by.get(a.id);if(!p)throw Error('Espécie inexistente: '+a.id);
  if(p.revisao[a.campo]?.estado!=='provisorio')throw Error('Estado de base inesperado: '+a.id+'.'+a.campo);
  const s=m.fontes[a.fonte],estado=a.operacao;
  const src={...s,consultado:'2026-12-18',sustenta:a.verificado.length?a.verificado:['texto']};
  let r={estado,data_revisao:'2026-12-18',alcance:{verificado:['parcial','confirmado','suspenso'].includes(estado)?a.verificado:[],por_rever:estado==='confirmado'?[]:a.por_rever},fontes:[src],nota:a.nota,adaptacao_local:{estado:'provisoria',nota:'Confirmar a maturação, meteorologia e condições de Sardoura antes de qualquer operação; o princípio geral não fixa um calendário local.'}};
  if(estado==='confirmado')r.adaptacao_local={estado:'provisoria',nota:'A classificação legal é nacional; condições de exceção e origem concreta carecem de avaliação individual.'};
  p.revisao[a.campo]=r;
 }
 const l=by.get('lantana');l.plantacao.meses=[];l.plantacao.o_que='Não plantar: espécie invasora, cultivo interdito (DL 92/2019, Anexo II).';
 for(const k of ['estacas','sementeira','alporquia']){l.propagacao[k].meses=[];l.propagacao[k].dificuldade=4;l.propagacao[k].nota='Não propagar: espécie invasora (DL 92/2019, anexo II).';}
 return JSON.stringify(db,null,1)+'\n';
}
module.exports={make,m};
