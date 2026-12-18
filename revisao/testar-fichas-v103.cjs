// v103: avisos visíveis + validação parcial de problemas fitossanitários. Base 412c935.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path'),cp=require('node:child_process');
process.chdir(path.join(__dirname,'..'));
const PBASE='e17cbce8ce66c04fe2646e2760c108cfdd1b30adf1fcd043252a033f4f72e627';
const TBASE='2cc04e6ab173bbbe558220be62e419345c84de22cb6b2deb5243720542a3b818';
const POUT='8c4a45d87047b34fe31743a422052d7d6f4f4d3555f54c16c0986d888c26a51b';
const TOUT='0191912b922f54d91e99307ef4bbb247b69e71019a3ad07ef7244bbdd7788f0d';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const manifest=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v103.json','utf8'));
assert.equal(manifest.avisos.length,11);assert.equal(manifest.vigilancia.length,4);
function generateP(s){const db=JSON.parse(s),byId=new Map(db.plantas.map(p=>[p.id,p]));
 for(const a of manifest.avisos){const p=byId.get(a.id);assert(p,'Espécie não encontrada '+a.id);assert.equal(p.toxicidade,null,a.id);
  assert(['parcial','provisorio'].includes(p.revisao.toxicidade.estado),a.id);
  p.toxicidade=a.texto;
  p.revisao.toxicidade={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['texto'],por_rever:['identificacao']},fontes:[a.fonte],nota:'Aviso visível validado apenas para o risco, o órgão e a via de exposição explicitamente indicados. Não equivale a uma avaliação integral de toxicidade da espécie; nem um alimento normalmente comestível é declarado perigoso na íntegra.',adaptacao_local:{estado:'provisoria',nota:'O aviso refere um risco toxicológico geral, não um calendário fenológico de Sardoura.'}};
 }return JSON.stringify(db,null,1)+'\n';}
function generateT(s){const db=JSON.parse(s),byGroup=new Map(db.tratamentos.map(t=>[t.grupo,t]));
 for(const v of manifest.vigilancia){const t=byGroup.get(v.grupo);assert(t,'Grupo não encontrado '+v.grupo);assert.equal(t.revisao.problemas.estado,'provisorio');
 t.revisao.problemas={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['identificacao'],por_rever:['texto']},fontes:[v.fonte],nota:'A fonte confirma a relevância dos problemas identificados na nota, mas não cobre necessariamente todos os inimigos listados. Não foi confirmada a presença nas parcelas nem a necessidade de tratamento.',adaptacao_local:{estado:'provisoria',nota:'Para decisões em Sardoura, confirmar sintomas no terreno e consultar avisos fitossanitários regionais atuais. Os meses de vigiar continuam provisórios.'}};
 }return JSON.stringify(db,null,1)+'\n';}
function check(file,base,out,fn){const tree=fs.readFileSync(file,'utf8');const text=[base,out].includes(hash(tree))?tree:cp.execFileSync('git',['show','e2cba83:'+file],{encoding:'utf8',maxBuffer:10000000});const digest=hash(text);
 assert([base,out].includes(digest),file+' versão inesperada '+digest);
 if(digest===out){console.log(file,'v103 já aplicada; SHA',out);return;}
 const generated=fn(text);assert.equal(hash(generated),out,file+' hash inesperado');
 const before=JSON.parse(text),after=JSON.parse(generated),a=before.plantas||before.tratamentos,b=after.plantas||after.tratamentos;
 assert.equal(a.length,b.length);
 for(let i=0;i<a.length;i++)for(const key of Object.keys(a[i])){
  if(file==='plantas.json'&&['toxicidade','revisao'].includes(key))continue;
  if(file==='tratamentos.json'&&key==='revisao')continue;
  assert.deepEqual(a[i][key],b[i][key],file+' campo operativo modificado '+i+'/'+key);
 }
 if(process.argv.includes('--aplicar')){fs.writeFileSync(file,generated);console.log(file,'v103 aplicada');}
 else console.log(file,'v103 validada em memória');
}
check('plantas.json',PBASE,POUT,generateP);
check('tratamentos.json',TBASE,TOUT,generateT);
console.log('Teste v103 OK');
