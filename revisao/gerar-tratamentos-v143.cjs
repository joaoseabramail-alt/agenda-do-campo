// v143: correção de segurança e monitorizações complementares por mês.
const crypto=require('node:crypto'),m=require('./fontes-tratamentos-v143.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function make(raw){const d=JSON.parse(raw);const p=m.correcao_pinheiro;const a=d.tratamentos[p.indice].intervencoes[p.posicao];if(a.texto!==p.anterior)throw Error('Texto do pinheiro inesperado');a.texto=p.novo;for(const c of m.alteracoes){const g=d.tratamentos[c.indice];if(!g||g.grupo!==c.grupo)throw Error('Grupo incorreto '+c.grupo);const n=c.intervencao;if(n.tipo!=='monitorizacao'||!n.meses.every(month=>g.vigiar.includes(month)))throw Error('Fora do vigiar '+c.grupo);g.intervencoes.push(n);}return JSON.stringify(d,null,1)+'\n';}
module.exports={sha,make,m};
