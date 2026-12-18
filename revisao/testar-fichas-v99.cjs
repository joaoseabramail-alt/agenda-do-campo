// v99: fontes específicas para autóctone, fenologia e colheita.
// Sobre c53970a, --aplicar gera plantas.json. Em versões seguintes lê o commit base com git show.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const FILE='plantas.json',DATE='2026-12-18';
const BASE='917de5907534f8650d079ac9b8ed6cdf77aec01e6ba056912ae40b34d9da18db';
const OUT='42526b9ce7b799015e8689f2fd2e06d91ac15dfdc3963913f4ee05b3dc242f44';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const manifest=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v99.json','utf8'));
const raw=fs.readFileSync(FILE,'utf8');
const current=[BASE,OUT].includes(sha(raw))?raw:require('node:child_process').execFileSync('git',['show','877de15:'+FILE],{encoding:'utf8',maxBuffer:8000000});
function getBase(){
 if(sha(current)===BASE)return current;
 try{return require('node:child_process').execFileSync('git',['show','c53970a:'+FILE],{encoding:'utf8',maxBuffer:8000000,stdio:['ignore','pipe','pipe']});}
 catch(e){if(sha(current)===OUT)return null;throw Error('É necessário plantas.json da v98 ou histórico git com c53970a');}
}
const base=getBase();if(base!==null)assert.equal(sha(base),BASE,'Base não corresponde a c53970a');
const source=(name,url,section,aspect)=>({titulo:name,url,seccao:section,consultado:DATE,sustenta:[aspect]});
function make(original){
 const db=JSON.parse(original),index=new Map(db.plantas.map(p=>[p.id,p]));
 const changed={autoctone:0,floracao:0,colheita:0};
 for(const [id,s] of Object.entries(manifest.native)){
  const p=index.get(id),r=p?.revisao?.autoctone;
  assert(r&&r.estado==='provisorio'&&p.autoctone===true,id+'/autoctone base');
  p.revisao.autoctone={estado:'confirmado',data_revisao:DATE,
    alcance:{verificado:['estatuto'],por_rever:[]},
    fontes:[source('Flora-On — '+s.scientific,s.url,'Estatuto de origem em Portugal continental','estatuto')],
    nota:'Estatuto ao nível da espécie na Flora-On; não prova identidade nem proveniência de exemplares cultivados.'+(s.nota?' '+s.nota:'')};changed.autoctone++;
 }
 for(const [id,s] of Object.entries(manifest.flower)){
  const p=index.get(id),r=p?.revisao?.floracao;
  assert(r&&r.estado==='provisorio'&&typeof p.floracao==='string',id+'/floracao base');
  p.revisao.floracao={estado:'parcial',data_revisao:DATE,
    alcance:{verificado:['texto'],por_rever:['meses']},
    fontes:[source('RHS — ficha ou guia da espécie',s.url,'Época geral e características da floração: '+s.scope,'texto')],
    nota:'Verificada a caracterização fenológica geral na fonte da espécie, não o calendário por cultivar, microclima ou ano em Sardoura.',
    adaptacao_local:{estado:'provisoria',nota:'A fenologia da RHS refere condições britânicas. A época real deve ser aferida por observações locais datadas.'}};
  changed.floracao++;
 }
 for(const [id,s] of Object.entries(manifest.harvest)){
  const p=index.get(id),r=p?.revisao?.colheita;
  assert(r&&r.estado==='provisorio'&&Array.isArray(p.colheita),id+'/colheita base');
  p.revisao.colheita={estado:'parcial',data_revisao:DATE,
    alcance:{verificado:['tecnica'],por_rever:['meses']},
    fontes:[source('RHS — Citrus australasica',s.url,'Maturação dos frutos e época geral: '+s.scope,'tecnica')],
    nota:'A época de maturação geral fica sustentada; os meses da ficha não foram observados nem certificados em Sardoura.',
    adaptacao_local:{estado:'provisoria',nota:'A fenologia de Citrus australasica depende fortemente da cultivar, exposição e temperaturas locais.'}};
  changed.colheita++;
 }
 return {out:JSON.stringify(db,null,1)+'\n',changed};
}
const result=base!==null?make(base):null;
if(result){assert.equal(sha(result.out),OUT,'SHA esperado para v99');
 if(process.argv.includes('--aplicar')){
  assert([BASE,OUT].includes(sha(current)),'Nunca substituir plantas.json de outra ronda');
  if(sha(current)===BASE)fs.writeFileSync(FILE,result.out);
 }
 assert(sha(current)===BASE||sha(current)===OUT,'Estado inválido');
 console.log('v99',result.changed,'SHA-256',OUT);
} else console.log('v99 instalada: SHA-256',OUT);
const installed=sha(current)===OUT?JSON.parse(current):result?JSON.parse(result.out):null;
assert(installed,'Sem dados para testar');
assert.equal(installed.plantas.length,161);
for(const id of Object.keys(manifest.native))assert.equal(installed.plantas.find(p=>p.id===id).revisao.autoctone.estado,'confirmado');
for(const id of Object.keys(manifest.flower))assert.equal(installed.plantas.find(p=>p.id===id).revisao.floracao.estado,'parcial');
for(const id of Object.keys(manifest.harvest))assert.equal(installed.plantas.find(p=>p.id===id).revisao.colheita.estado,'parcial');
if(base!==null){
 const before=JSON.parse(base);
 // Nenhum campo operacional, calendário ou estado não previsto deve mudar.
 const after=JSON.parse(result.out);
 for(let i=0;i<161;i++){
  const a=before.plantas[i],b=after.plantas[i];assert.equal(a.id,b.id);
  for(const key of Object.keys(a))if(key!=='revisao')assert.deepEqual(a[key],b[key],a.id+'/'+key);
  for(const k of Object.keys(a.revisao||{})){
   if(['autoctone','floracao','colheita'].includes(k)&&manifest[k==='autoctone'?'native':k==='floracao'?'flower':'harvest'][a.id])continue;
   assert.deepEqual(a.revisao[k],b.revisao[k],a.id+'/revisao/'+k);
  }
 }
}
console.log('Teste v99 OK; dados operacionais inalterados.');
