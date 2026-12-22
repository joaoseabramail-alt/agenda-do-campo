// v139 — correção auditada de 12 monitorizações, sem mudar vigiar ou meses.
const crypto=require('node:crypto'),m=require('./fontes-tratamentos-v139.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){const d=JSON.parse(raw);for(const r of m.intervencoes){const g=d.tratamentos[r.indice];if(!g||g.grupo!==r.grupo)throw Error('Grupo inesperado '+r.grupo);if(JSON.stringify(g.intervencoes[r.posicao])!==JSON.stringify(r.anterior))throw Error('Base inesperada '+r.grupo);g.intervencoes[r.posicao]=r.nova;}return JSON.stringify(d,null,1)+'\n';}
module.exports={sha,make,m};
