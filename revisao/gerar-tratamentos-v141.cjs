// v141: altera exclusivamente as monitorizações dos 13 grupos da v140; fusão v139/v140 em 3 grupos.
const crypto=require('node:crypto'),m=require('./fontes-tratamentos-v141.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const h=o=>sha(JSON.stringify(o,Object.keys(o).sort())); // apenas diagnóstico
function make(raw){const d=JSON.parse(raw);for(const r of m.alteracoes){const g=d.tratamentos[r.indice];if(!g||g.grupo!==r.grupo)throw Error('Grupo incorreto '+r.grupo);const old=g.intervencoes.pop();if(old.tipo!=='monitorizacao'||old.revisao.data_revisao!=='2026-12-22')throw Error('Intervenção v140 inesperada '+r.grupo);if(r.merged){if(g.intervencoes[r.merged_position].tipo!=='monitorizacao')throw Error('Fusão inválida');g.intervencoes[r.merged_position]=r.merged;}else{for(const n of r.append){if(n.tipo!=='monitorizacao'||!n.meses.every(month=>g.vigiar.includes(month)))throw Error('Mês fora vigiar');g.intervencoes.push(n);}}}return JSON.stringify(d,null,1)+'\n';}
module.exports={sha,make,m};
