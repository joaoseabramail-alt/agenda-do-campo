const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict');
const m=require('./alteracoes-v173.json');const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
function generate(base){assert.equal(hash(base),m.base_sha256,'BASE v172 incorreta');const d=JSON.parse(base),by=new Map(d.plantas.map(x=>[x.id,x]));for(const a of m.alteracoes){let x=by.get(a.id);assert(x,a.id);const keys=a.campo.split('.');for(const k of keys.slice(0,-1)){x=x[k];assert(x,a.campo);}const k=keys.at(-1);assert.deepEqual(x[k],a.antes,`${a.id}: ${a.campo}`);x[k]=structuredClone(a.depois);}const out=JSON.stringify(d,null,1)+'\n';assert.equal(hash(out),m.output_sha256);return out;}
if(require.main===module){const f=path.join(__dirname,'..','plantas.json');fs.writeFileSync(f,generate(fs.readFileSync(f,'utf8')));}
module.exports={generate,hash,m};
