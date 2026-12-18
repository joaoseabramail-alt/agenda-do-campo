// v126: harmonização de notas mensais e sementeira documentada de ornamentais lenhosas.
const crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path');
const m=require('./fontes-fichas-v126.json');
const BASE='040fb13bae32366d363c5ee6f3d5689d7533300261c23698700a8116cd27e667',OUTPUT='6a9dd89f451ee5532c419c6d8b5c43e0b045ef41a029092b03b7ca71378211a3';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==BASE)throw Error('Base inesperada '+sha(raw));
 const db=JSON.parse(raw);for(const a of m.alteracoes){const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Ficha ausente '+a.id);
 p.propagacao.sementeira.nota=a.nota;
 p.revisao['propagacao.sementeira']={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['texto','tecnica'],por_rever:['meses','dificuldade']},fontes:[{titulo:a.titulo,url:a.url,seccao:a.seccao,consultado:'2026-12-18',sustenta:['texto','tecnica']}],nota:'Fonte específica sustenta a técnica e cuidados descritos; não valida a dificuldade e os meses locais.',adaptacao_local:{estado:'provisoria',nota:'Confirmar a maturação e a necessidade de pré-tratamento no lote de sementes de Sardoura.'}};
 }
 for(const a of m.remocoes_notas_mensais){const p=db.plantas.find(x=>x.id===a.id);if(p.notas[a.categoria][a.mes]!==a.texto_anterior)throw Error('Nota anterior inesperada: '+a.id+' '+a.mes);delete p.notas[a.categoria][a.mes];}
 const result=JSON.stringify(db,null,1)+'\n';if(sha(result)!==OUTPUT)throw Error('Saída divergente '+sha(result));return result;
}
if(require.main===module){const f=path.join(__dirname,'..','plantas.json');fs.writeFileSync(f,make(fs.readFileSync(f,'utf8')));}
module.exports={make,m,BASE,OUTPUT,sha};
