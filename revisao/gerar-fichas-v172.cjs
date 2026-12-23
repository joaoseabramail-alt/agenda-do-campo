const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./alteracoes-v172.json'),hash=s=>crypto.createHash('sha256').update(s).digest('hex');
function generate(base){assert.equal(hash(base),m.base_sha256,'BASE plantas diferente');const d=JSON.parse(base),by=new Map(d.plantas.map(p=>[p.id,p]));for(const q of m.alteracoes){let o=by.get(q.id),keys=q.campo.split('.');for(const k of keys.slice(0,-1)){o=o[k];assert(o);}let key=keys.at(-1);assert.deepEqual(o[key],q.antes,'BASE divergente '+q.id+'/'+q.campo);o[key]=structuredClone(q.depois);}const result=JSON.stringify(d,null,1)+'\n';assert.equal(hash(result),m.output_sha256);return result;}
if(require.main===module){let f=path.join(__dirname,'..','plantas.json');fs.writeFileSync(f,generate(fs.readFileSync(f,'utf8')));}
module.exports={generate,hash,m};
