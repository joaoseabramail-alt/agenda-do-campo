// v140: apenas acrescenta monitorizações complementares, sem tocar nas anteriores.
const crypto=require('node:crypto'),m=require('./fontes-tratamentos-v140.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){const d=JSON.parse(raw);for(const r of m.grupos){const g=d.tratamentos[r.indice];if(!g||g.grupo!==r.grupo)throw Error('Grupo inesperado '+r.grupo);if(!r.nova.meses.every(m=>g.vigiar.includes(m)))throw Error('Mês fora de vigiar');g.intervencoes.push(r.nova);}return JSON.stringify(d,null,1)+'\n';}
module.exports={sha,make,m};
