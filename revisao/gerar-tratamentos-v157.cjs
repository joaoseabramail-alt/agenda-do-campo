// v157 — somente campos texto, sem alterar calendários nem fontes.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./alteracoes-tratamentos-v157.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 assert.equal(sha(raw),m.base_treat_sha256,'BASE de tratamentos v156 inesperada');
 const d=JSON.parse(raw);
 for(const c of m.alteracoes){const g=d.tratamentos.find(x=>x.grupo===c.grupo);assert(g,'Grupo não encontrado '+c.grupo);const i=g.intervencoes[c.indice];assert(i);assert.equal(i.texto,c.antes,c.grupo+' '+c.indice);assert.equal(i.tipo,c.tipo);assert.deepEqual(i.meses,c.meses);i.texto=c.depois;}
 const out=JSON.stringify(d,null,1)+'\n';assert.equal(sha(out),m.output_treat_sha256);return out;
}
if(require.main===module){const file=path.join(__dirname,'..','tratamentos.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={sha,make,m};
