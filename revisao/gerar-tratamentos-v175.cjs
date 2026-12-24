// Gerador determinístico de tratamentos v175; não modifica outros dados.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./alteracoes-v175.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const make=raw=>{
 assert.equal(sha(raw),m.base_sha256,'Base diferente da v174 publicada');
 const d=JSON.parse(raw);assert.equal(d.tratamentos.length,58);
 for(const a of m.alteracoes){
  const g=d.tratamentos.find(x=>x.grupo===a.grupo);assert(g,'Grupo desconhecido '+a.grupo);
  const iv=g.intervencoes[a.indice];assert(iv,'Intervenção desconhecida');
  assert.equal(iv.texto,a.antes,'Texto de base diferente: '+a.grupo+'/'+a.indice);
  assert.deepEqual(iv.revisao,a.revisao_antes,'Revisão de base diferente');
  iv.texto=a.depois;iv.revisao=structuredClone(a.revisao_depois);
 }
 const result=JSON.stringify(d,null,1)+'\n';assert.equal(sha(result),m.output_sha256);
 return result;
};
if(require.main===module){const file=path.join(__dirname,'..','tratamentos.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));console.log('Tratamentos v175 gerados');}
module.exports={sha,make,m};
