// v127 — harmonização de notas mensais de poda e plantação, sem alterar calendários.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const m=require('./fontes-fichas-v127.json');
const BASE='6a9dd89f451ee5532c419c6d8b5c43e0b045ef41a029092b03b7ca71378211a3',OUTPUT='75b6ce4743b10163779bf69554b0b514eea9daf569ff004bf2ae9c1acce0beda';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){
 if(sha(raw)!==BASE)throw Error('Base inesperada '+sha(raw));
 const db=JSON.parse(raw);
 for(const a of m.alteracoes){
  const p=db.plantas.find(x=>x.id===a.id);if(!p)throw Error('Ficha em falta '+a.id);
  const n=p.notas?.[a.categoria];if(!n||n[a.mes]!==a.antes)throw Error('Nota anterior inesperada '+a.id+' '+a.categoria+' '+a.mes);
  if(a.depois===null)delete n[a.mes];else n[a.mes]=a.depois;
 }
 const text=JSON.stringify(db,null,1)+'\n';if(sha(text)!==OUTPUT)throw Error('Saída inesperada '+sha(text));return text;
}
if(require.main===module){const f=path.join(__dirname,'..','plantas.json');fs.writeFileSync(f,make(fs.readFileSync(f,'utf8')));}
module.exports={make,m,BASE,OUTPUT,sha};
