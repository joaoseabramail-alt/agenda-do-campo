const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./alteracoes-v165.json');const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
function target(o,path){const a=path.split('.');let d=o;for(const k of a.slice(0,-1)){d=d[k];assert(d!==undefined,'Caminho '+path);}return [d,a.at(-1)];}
function generate(raw){assert.equal(hash(raw),m.base_sha256,'BASE plantas diferente');const d=JSON.parse(raw),map=new Map(d.plantas.map(p=>[p.id,p]));for(const q of m.alteracoes){const p=map.get(q.id);assert(p,'Espécie não encontrada '+q.id);const [holder,k]=target(p,q.campo);assert.deepEqual(holder[k],q.antes,'Valor original inesperado '+q.id+' '+q.campo);holder[k]=q.depois;}const output=JSON.stringify(d,null,1)+'\n';assert.equal(hash(output),m.output_sha256);return output;}
if(require.main===module){const f=path.join(__dirname,'..','plantas.json');fs.writeFileSync(f,generate(fs.readFileSync(f,'utf8')));}
module.exports={generate,hash,m,target};
