// v154 — alterações específicas e determinísticas sobre a base publicada v153.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=require('./fontes-fichas-v154.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 assert.equal(sha(raw),m.base_plant_sha256,'BASE v153 incorreta');
 const d=JSON.parse(raw),map=new Map(d.plantas.map(p=>[p.id,p]));
 for(const c of m.alteracoes){let o=map.get(c.id);assert(o,'ID inexistente: '+c.id);for(const k of c.caminho.slice(0,-1)){assert(o[k]!==undefined);o=o[k];}const k=c.caminho.at(-1);assert.deepEqual(o[k]===undefined?null:o[k],c.antes,c.id+' '+c.caminho.join('.'));o[k]=c.depois;}
 const out=JSON.stringify(d,null,1)+'\n';assert.equal(sha(out),m.output_plant_sha256,'OUTPUT v154 errado');return out;
}
if(require.main===module){const file=path.join(__dirname,'..','plantas.json');fs.writeFileSync(file,make(fs.readFileSync(file,'utf8')));}
module.exports={sha,make,m};
