// v100: documented scope-limited review. Source manifest is authoritative.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const FILE='plantas.json',DATE='2026-12-18';
const BASE='42526b9ce7b799015e8689f2fd2e06d91ac15dfdc3963913f4ee05b3dc242f44',OUT='5b798744c2787d0741cc5f09f4c50c3776ca73d8dad5da8dfaecd9a84dc39fa1';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const manifest=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v100.json','utf8'));
const live=fs.readFileSync(FILE,'utf8');
const current=[BASE,OUT].includes(sha(live))?live:require('node:child_process').execFileSync('git',['show','281524c:'+FILE],{encoding:'utf8',maxBuffer:8000000});
function getBase(){
 if(sha(current)===BASE)return current;
 try{return require('node:child_process').execFileSync('git',['show','877de15:'+FILE],{encoding:'utf8',maxBuffer:8000000,stdio:['ignore','pipe','pipe']});}
 catch(e){if(sha(current)===OUT)return null;throw Error('É necessário plantas.json da v99 ou histórico Git com 877de15');}
}
const base=getBase();if(base!==null)assert.equal(sha(base),BASE,'Base não corresponde a 877de15');
function make(original){
 const db=JSON.parse(original),index=new Map(db.plantas.map(p=>[p.id,p]));const changed={floracao:0,adubacao:0};
 for(const [id,s] of Object.entries(manifest.flower)){
  const p=index.get(id),r=p?.revisao?.floracao;
  assert(r&&r.estado==='provisorio'&&typeof p.floracao==='string',id+'/floracao');
  assert.equal(p.floracao,s.texto,id+'/texto-mantido');
  p.revisao.floracao={estado:'parcial',data_revisao:DATE,
    alcance:{verificado:['texto'],por_rever:['meses']},
    fontes:[{titulo:'Perfil botânico/guia de cultivo — '+s.taxon,url:s.url,
      seccao:'Fenologia geral, período ou características reprodutivas (não valida todos os pormenores por cultivar)',consultado:DATE,sustenta:['texto']}],
    nota:'Fonte dedicada ao táxon ou à cultura. Só sustenta a descrição fenológica geral; pormenores não expressos na fonte, cultivares, duração e datas locais exigem confirmação separada. A fonte não converte esta ficha em calendário validado para Sardoura.',
    adaptacao_local:{estado:'provisoria',nota:'A fenologia na parcela depende de cultivar, exposição, altitude e ano; registar observações datadas antes de usar como previsão local.'}};
  changed.floracao++;
 }
 for(const [id,url] of Object.entries(manifest.feeding)){
  const p=index.get(id),r=p?.revisao?.adubacao;
  assert(r&&r.estado==='parcial'&&typeof p.adubacao==='string',id+'/adubacao');
  const next=JSON.parse(JSON.stringify(r));next.data_revisao=DATE;
  const source={titulo:'RHS — guia da cultura / alimentação e cobertura do solo',url,
    seccao:'Growing guide; feeding and/or mulching',consultado:DATE,sustenta:['tecnica']};
  if(!next.fontes.some(f=>f.url===url))next.fontes.push(source);
  next.nota='Documentação mais específica da cultura acrescentada à fonte geral. Valida apenas a técnica genérica de gestão da fertilidade/cobertura do solo, NÃO a necessidade concreta de adubo, doses, calendário nem todos os pormenores do texto herdado. Exige análise do solo e verificação das condições de Sardoura.';
  next.alcance={verificado:['tecnica'],por_rever:['texto']};
  p.revisao.adubacao=next;changed.adubacao++;
 }
 return {out:JSON.stringify(db,null,1)+'\n',changed};
}
const result=base!==null?make(base):null;
if(result){assert.equal(sha(result.out),OUT,'SHA esperado para v100');
 if(process.argv.includes('--aplicar')){assert([BASE,OUT].includes(sha(current)),'Nunca substituir plantas.json de outra ronda');if(sha(current)===BASE)fs.writeFileSync(FILE,result.out);}
 assert([BASE,OUT].includes(sha(current)),'Estado inválido');
 console.log('v100',result.changed,'SHA-256',OUT);
}else console.log('v100 instalada',OUT);
const installed=JSON.parse(sha(current)===OUT?current:result.out);
assert.equal(installed.plantas.length,161);
for(const id of Object.keys(manifest.flower))assert.equal(installed.plantas.find(p=>p.id===id).revisao.floracao.estado,'parcial');
for(const id of Object.keys(manifest.feeding))assert(installed.plantas.find(p=>p.id===id).revisao.adubacao.fontes.some(f=>f.url===manifest.feeding[id]));
if(base!==null){const before=JSON.parse(base),after=JSON.parse(result.out);
 for(let i=0;i<161;i++){
  const a=before.plantas[i],b=after.plantas[i];assert.equal(a.id,b.id);
  for(const key of Object.keys(a))if(key!=='revisao')assert.deepEqual(a[key],b[key],a.id+'/'+key);
  for(const k of Object.keys(a.revisao||{})){
   if(k==='floracao'&&manifest.flower[a.id]||k==='adubacao'&&manifest.feeding[a.id])continue;
   assert.deepEqual(a.revisao[k],b.revisao[k],a.id+'/revisao/'+k);
  }
 }
}
console.log('Teste v100 OK; campos operacionais intactos.');
