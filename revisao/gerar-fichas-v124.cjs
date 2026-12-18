// v124 — aplicação determinística de notas de sementeira e simplificação de castanheiro.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const m=require('./fontes-fichas-v124.json');
const BASE='4e6488c941fa541bcdf26968e8b77fb947462b9733ff1aeeed9aeccdd29f1b47',OUTPUT='c3c0037c87d6cb2155c0a063ed44015663d5892d31cb3eefc67b52b8f6d55261';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==BASE)throw Error('Base errada '+sha(raw));
 const db=JSON.parse(raw);
 const cast=db.plantas.find(x=>x.id==='castanheiro');cast.propagacao.enxertia.nota=m.castanheiro.nota;
 for(const a of m.alteracoes){const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Espécie ausente: '+a.id);
 p.propagacao.sementeira.nota=a.nota;
 p.revisao['propagacao.sementeira']={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['texto','tecnica'],por_rever:['meses','dificuldade']},fontes:[{titulo:a.titulo,url:a.url,seccao:a.seccao,consultado:'2026-12-18',sustenta:['texto','tecnica']}],nota:a.id==='choupo'?'Fonte específica para Populus nigra, não para o conjunto Populus spp. Critério de sementes aplica-se apenas se a espécie for confirmada; meses e dificuldade permanecem por rever.':'Fonte específica para a espécie, mas meses e dificuldade não validados em Sardoura.',adaptacao_local:{estado:'provisoria',nota:'Confirmar maturação do lote e condições de germinação nas parcelas de Sardoura.'}};
 }
 const result=JSON.stringify(db,null,1)+'\n';if(sha(result)!==OUTPUT)throw Error('Hash gerado diferente '+sha(result));return result;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={make,m,BASE,OUTPUT,sha};
