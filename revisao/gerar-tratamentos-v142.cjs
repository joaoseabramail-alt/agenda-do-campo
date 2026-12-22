// v142: adições de monitorização sem alteração das 131 intervenções de e24ddb4.
const crypto=require('node:crypto'),m=require('./fontes-tratamentos-v142.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){const d=JSON.parse(raw);for(const r of m.alteracoes){const g=d.tratamentos[r.indice];if(!g||g.grupo!==r.grupo)throw Error('Grupo incorreto '+r.grupo);const n=r.intervencao;if(n.tipo!=='monitorizacao'||!n.meses.every(month=>g.vigiar.includes(month)))throw Error('Intervenção fora vigiar');g.intervencoes.push(n);}return JSON.stringify(d,null,1)+'\n';}
module.exports={sha,make,m};
