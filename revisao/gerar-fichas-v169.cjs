const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path'),assert=require('node:assert/strict');
const m=require('./alteracoes-v169.json');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
function generate(base){assert.equal(hash(base),m.base_sha256,'BASE plantas diferente');const d=JSON.parse(base),map=new Map(d.plantas.map(p=>[p.id,p]));for(const q of m.novos_avisos){const p=map.get(q.id);assert(p&&p.toxicidade===null);p.toxicidade=q.texto;p.revisao.toxicidade=structuredClone(q.revisao);}for(const q of m.alteracoes_texto){let o=map.get(q.id);assert(o);const a=q.campo.split('.');for(const k of a.slice(0,-1)){o=o[k];assert(o);}const key=a.at(-1);assert.equal(o[key],q.antes);o[key]=q.depois;}const result=JSON.stringify(d,null,1)+'\n';assert.equal(hash(result),m.output_sha256);return result;}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,generate(fs.readFileSync(file,'utf8')));}
module.exports={hash,generate,m};
