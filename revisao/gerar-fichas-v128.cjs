// v128 — harmonização de notas mensais de propagação; os calendários são imutáveis.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const m=require('./fontes-fichas-v128.json');
const BASE='75b6ce4743b10163779bf69554b0b514eea9daf569ff004bf2ae9c1acce0beda',OUTPUT='f19118b1bc9a46978c2546485ea17fad588e715c29948fa3bf2b06f7fd4054c1';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==BASE)throw Error('Base inesperada '+sha(raw));
 const db=JSON.parse(raw);
 for(const a of m.alteracoes){
  const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Espécie desconhecida '+a.id);
  const n=p.notas?.[a.categoria];if(!n||n[a.mes]!==a.antes)throw Error('Nota inesperada '+a.id+' '+a.categoria+' '+a.mes);
  if(a.depois===null)delete n[a.mes];else n[a.mes]=a.depois;
 }
 const out=JSON.stringify(db,null,1)+'\n';if(sha(out)!==OUTPUT)throw Error('Saída inesperada '+sha(out));return out;
}
if(require.main===module){const f=path.join(__dirname,'..','plantas.json');fs.writeFileSync(f,make(fs.readFileSync(f,'utf8')));}
module.exports={make,m,BASE,OUTPUT,sha};
