// v139 — isolamento histórico, cobertura documental e preservação estrita.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {sha,make,m}=require('./gerar-tratamentos-v139.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const data=fs.readFileSync('tratamentos.json','utf8'),got=sha(data);
const base=got===m.base_treat_sha256?data:(process.env.AGENDA_V139_BASE?fs.readFileSync(process.env.AGENDA_V139_BASE,'utf8'):show('094bc76','tratamentos.json'));
assert.equal(sha(base),m.base_treat_sha256,'BASE v139 errada');assert.equal(m.base,'094bc76');assert.equal(m.cache,'agenda-v139');
const expected=make(base);assert.equal(sha(expected),m.output_treat_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_treat_sha256,'Não aplicar segunda vez');fs.writeFileSync('tratamentos.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_treat_sha256,'v139 não aplicada');
const prev=JSON.parse(base),next=JSON.parse(expected);assert.equal(next.tratamentos.length,prev.tratamentos.length);
let count=0;
for(let idx=0;idx<prev.tratamentos.length;idx++){const a=prev.tratamentos[idx],b=next.tratamentos[idx],r=m.intervencoes.find(x=>x.indice===idx);
assert.deepEqual(b.vigiar,a.vigiar);assert.equal(b.grupo,a.grupo);assert.deepEqual(b.especies,a.especies);assert.equal(b.problemas,a.problemas);assert.equal(b.intervencoes.length,a.intervencoes.length);
for(let j=0;j<a.intervencoes.length;j++){if(!r||r.posicao!==j){assert.deepEqual(b.intervencoes[j],a.intervencoes[j]);continue;}count++;let old=structuredClone(a.intervencoes[j]),nw=structuredClone(b.intervencoes[j]);assert.deepEqual(nw.meses,old.meses);assert.equal(nw.tipo,'monitorizacao');assert(nw.texto.length<300);assert(['parcial','provisorio'].includes(nw.revisao.estado));assert(nw.revisao.fontes.length>0);for(const f of nw.revisao.fontes){assert(f.url.startsWith('https://'));assert(f.titulo.length>8);assert(f.seccao.length>12);assert(!/guia técnico|Fonte complementar|Sinais, fatores de risco e medidas culturais/i.test(f.titulo+' '+f.seccao));}assert(!/NewCastRootstocks|186-circular-n-2-2023/.test(JSON.stringify(nw)));}}
assert.equal(count,12);assert.equal(sha((()=>{const cur=fs.readFileSync('plantas.json','utf8');return sha(cur)===m.plant_sha256?cur:show('4f921c8','plantas.json');})()),m.plant_sha256);assert(sha(fs.readFileSync('sw.js','utf8')));
let cache;if(got===m.base_treat_sha256||got===m.output_treat_sha256)cache=fs.readFileSync('sw.js','utf8');else cache=show('6668493','sw.js');
assert(/const C=["']agenda-v139["']/.test(cache));console.log('Teste v139 OK — 12 monitorizações auditadas; vigiar, meses e intervenções anteriores preservados.');
