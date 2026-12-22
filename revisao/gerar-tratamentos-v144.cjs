// v144 — alterações exclusivamente editoriais dos tratamentos.
const crypto=require('node:crypto'),m=require('./fontes-tratamentos-v144.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){const d=JSON.parse(raw);for(const c of m.alteracoes){const a=d.tratamentos[c.indice].intervencoes[c.intervencao];if(!a||a.texto!==c.antes)throw Error('BASE incorreta: '+c.grupo+'/'+c.intervencao);a.texto=c.depois;}for(const x of m.removidas){const g=d.tratamentos[x.indice],a=g.intervencoes[x.intervencao];if(!a||JSON.stringify(a)!==JSON.stringify(x.obj))throw Error('Intervenção a retirar diferente: '+x.grupo);g.intervencoes.splice(x.intervencao,1);}return JSON.stringify(d,null,1)+'\n';}
module.exports={sha,make,m};
