// v125 — protocolos por táxon; preserva calendários e dificuldade.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const m=require('./fontes-fichas-v125.json');
const BASE='c3c0037c87d6cb2155c0a063ed44015663d5892d31cb3eefc67b52b8f6d55261',OUTPUT='040fb13bae32366d363c5ee6f3d5689d7533300261c23698700a8116cd27e667';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==BASE)throw Error('Base inesperada '+sha(raw));
 const db=JSON.parse(raw);
 for(const a of m.alteracoes){const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Ficha ausente: '+a.id);
 p.propagacao.sementeira.nota=a.nota;
 if(m.promocoes.includes(a.id))p.revisao['propagacao.sementeira']={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['texto','tecnica'],por_rever:['meses','dificuldade']},fontes:[{titulo:a.titulo,url:a.fonte,seccao:a.seccao,consultado:'2026-12-18',sustenta:['texto','tecnica']}],nota:'A fonte sustenta técnica e limitações indicadas, não os meses nem a dificuldade em Sardoura.',adaptacao_local:{estado:'provisoria',nota:'Confirmar maturação do lote e resposta local à quebra de dormência.'}};
 else if(a.id==='hamamelis')p.revisao['propagacao.sementeira'].nota='A ficha abrange Hamamelis spp.; a fonte é de H. rotundifolia e não valida todas as espécies. Continua provisório.';
 else {const r=p.revisao['propagacao.sementeira'];r.data_revisao='2026-12-18';r.fontes.push({titulo:a.titulo,url:a.fonte,seccao:a.seccao,consultado:'2026-12-18',sustenta:['texto','tecnica']});r.nota=a.id==='choupo'?'Fonte de Populus alba e de Salicaceae apenas para o princípio geral de humidade e viabilidade; os calendários da ficha Populus spp. continuam por verificar.':'Protocolo específico documentado; meses e dificuldade não certificados para Sardoura.';r.adaptacao_local={estado:'provisoria',nota:'Observar abertura das cápsulas e a humidade no local; sem confirmação de meses exatos.'};}
 }
 const res=JSON.stringify(db,null,1)+'\n';if(sha(res)!==OUTPUT)throw Error('Output divergente '+sha(res));return res;
}
if(require.main===module) {const f=path.join(__dirname,'..','plantas.json');fs.writeFileSync(f,make(fs.readFileSync(f,'utf8')));}
module.exports={make,m,BASE,OUTPUT,sha};
