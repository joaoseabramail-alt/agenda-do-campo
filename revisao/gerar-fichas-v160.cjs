const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./alteracoes-v160.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){assert.equal(sha(raw),m.base_sha256,'BASE plantas diferente');const d=JSON.parse(raw);const map=new Map(d.plantas.map(p=>[p.id,p]));for(const c of m.alteracoes){const a=map.get(c.id).propagacao.alporquia;assert.equal(a.nota||'',c.antes_v159,c.id);a.nota=c.depois;}const output=JSON.stringify(d,null,1)+'\n';assert.equal(sha(output),m.output_sha256);return output;}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={sha,make,m};
