const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {generate,hash,m,target}=require('./gerar-fichas-v167.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const current=fs.readFileSync('plantas.json','utf8');
const base=hash(current)===m.base_sha256?current:(process.env.AGENDA_V167_BASE?fs.readFileSync(process.env.AGENDA_V167_BASE,'utf8'):show('42ba1db','plantas.json'));
const output=generate(base),old=JSON.parse(base),next=JSON.parse(output);
if(process.argv.includes('--aplicar')){assert.equal(hash(current),m.base_sha256,'--aplicar exige a BASE v166');fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar')){const historical=hash(current)===m.output_sha256?current:show('2e4878c','plantas.json');assert.equal(hash(historical),m.output_sha256,'OUTPUT histórico plantas diferente');}
const before=new Map(old.plantas.map(p=>[p.id,p])),after=new Map(next.plantas.map(p=>[p.id,p]));
const nums=s=>[...String(s).matchAll(/\d+(?:[.,–/-]\d+)*/g)].map(x=>x[0]).sort();
const allowed=p=>p==='propagacao.enxertia.nota'||p==='propagacao.estacas.nota'||p==='propagacao.sementeira.nota'||/^notas\.(enx|estacas|plantar)\.\d+$/.test(p)||/^poda\.\d+\.tipo$/.test(p)||['rega','solo','floracao','resistencia_geada'].includes(p);
for(const q of m.alteracoes){assert(allowed(q.campo),'Campo não autorizado: '+q.campo);const a=before.get(q.id),b=after.get(q.id);assert(a&&b);const [d,k]=target(a,q.campo),[e,j]=target(b,q.campo);assert.equal(d[k],q.antes);assert.equal(e[j],q.depois);assert.deepEqual(nums(q.antes),nums(q.depois),'Números alterados '+q.id+'/'+q.campo);e[j]=q.antes;}
assert.deepEqual(next,old,'Alterações além dos textos declarados');
const clean=JSON.parse(output),bad=/\b(?:o variedade|os variedades|do mistura|um variedade|semi-lenhos)\b/i;
const dup=/\b([\p{L}]{3,})\s+\1\b/giu;
const walk=(v,loc)=>{if(Array.isArray(v)){v.forEach((x,i)=>walk(x,loc+'.'+i));return;}if(v&&typeof v==='object'){for(const [k,x] of Object.entries(v))if(!['revisao','revisoes_anteriores'].includes(k))walk(x,loc+'.'+k);return;}if(typeof v==='string'){assert(!bad.test(v),'Concordância ou grafia '+loc);assert(!/\.\./.test(v),'Duplo ponto '+loc);assert(!dup.test(v),'Palavras repetidas '+loc);dup.lastIndex=0;}};
for(const p of clean.plantas)walk(p,p.id);
assert.equal(clean.plantas.length,161);
for(const p of clean.plantas){for(const tech of ['estacas','enxertia']){const n=p.propagacao?.[tech]?.nota;if(typeof n==='string'&&n)assert(n.length<=240,'Nota geral longa '+p.id+'/'+tech);}}
assert.equal(hash(fs.readFileSync('tratamentos.json','utf8')),'585a81aeff7d9aa4a8a05c0ee204ef303ab2881b783616e5dbe5cb257478bfb0');
assert.equal(hash(fs.readFileSync('calendario.json','utf8')),'d63886805448c0d804a872d436e5a532c505620a21338e5466c5adf78f77518e');
const sw=fs.readFileSync('sw.js','utf8');assert((sw.includes('agenda-v167')?sw:show('2e4878c','sw.js')).includes('agenda-v167'));
console.log('Teste v167 OK: '+m.alteracoes.length+' campos, 161 plantas, números, estados, calendários e dados externos intactos.');
