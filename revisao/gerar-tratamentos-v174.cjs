// Gerador determinístico de tratamentos v174; não altera outros ficheiros.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./alteracoes-v174.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const make=raw=>{
 assert.equal(sha(raw),m.base_sha256,'A base não corresponde à v173 publicada');
 const d=JSON.parse(raw);assert.equal(d.tratamentos.length,58);
 for(const a of m.alteracoes){
  const g=d.tratamentos.find(x=>x.grupo===a.grupo);assert(g,'Grupo desconhecido '+a.grupo);
  const iv=g.intervencoes[a.indice];assert(iv,'Intervenção desconhecida');
  assert.equal(iv.texto,a.antes,'Base de texto diferente: '+a.grupo+'/'+a.indice);
  assert.deepEqual(iv.revisao,a.revisao_antes,'Base documental diferente: '+a.grupo+'/'+a.indice);
  iv.texto=a.depois;iv.revisao=structuredClone(a.revisao_depois);
 }
 const result=JSON.stringify(d,null,1)+'\n';assert.equal(sha(result),m.output_sha256);
 return result;
};
if(require.main===module){const dir=path.join(__dirname,'..'),file=path.join(dir,'tratamentos.json');const raw=fs.readFileSync(file,'utf8');fs.writeFileSync(file,make(raw));console.log('Tratamentos v174 gerados');}
module.exports={sha,make,m};
