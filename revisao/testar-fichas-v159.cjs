const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,makePlants,makeTreatments,m}=require('./gerar-fichas-v159.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const rp=fs.readFileSync('plantas.json','utf8'),rt=fs.readFileSync('tratamentos.json','utf8');
const bp=sha(rp)===m.base_plant_sha256?rp:(process.env.AGENDA_V159_BASE_PLANT?fs.readFileSync(process.env.AGENDA_V159_BASE_PLANT,'utf8'):show('40a84e4','plantas.json'));
const bt=sha(rt)===m.base_treat_sha256?rt:(process.env.AGENDA_V159_BASE_TREAT?fs.readFileSync(process.env.AGENDA_V159_BASE_TREAT,'utf8'):show('40a84e4','tratamentos.json'));
const ep=makePlants(bp),et=makeTreatments(bt);
if(process.argv.includes('--aplicar')){assert.equal(sha(rp),m.base_plant_sha256);assert.equal(sha(rt),m.base_treat_sha256);fs.writeFileSync('plantas.json',ep);fs.writeFileSync('tratamentos.json',et);}
if(process.argv.includes('--verificar')){assert.equal(sha(rp),m.output_plant_sha256);assert.equal(sha(rt),m.output_treat_sha256);}
const sw=fs.readFileSync('sw.js','utf8');const historicalSw=/const C=["']agenda-v159["']/.test(sw)?sw:show('556476b','sw.js');
assert(/const C=["']agenda-v159["']/.test(historicalSw),'Cache publicada v159 incorreta');
if(sha(rp)!==m.output_plant_sha256)assert.equal(sha(show('556476b','plantas.json')),m.output_plant_sha256,'OUTPUT plantas v159 incorreto');
if(sha(rt)!==m.output_treat_sha256)assert.equal(sha(show('556476b','tratamentos.json')),m.output_treat_sha256,'OUTPUT tratamentos v159 incorreto');
const a=JSON.parse(bp),b=JSON.parse(ep),x=JSON.parse(bt),y=JSON.parse(et);
const changed=new Set(m.alteracoes.map(z=>z.id));assert.equal(m.classificacao.length,80);
const num=s=>(String(s||'').match(/\d+/g)||[]).sort();
const monthly=(d,k)=>Array.from({length:12},(_,i)=>d.plantas.filter(p=>p.propagacao?.[k]?.meses?.includes(i+1)).length);
for(const method of ['alporquia','estacas','sementeira','enxertia','divisao'])assert.deepEqual(monthly(a,method),monthly(b,method),'Calendário alterado '+method);
for(let i=0;i<a.plantas.length;i++){
 const o=a.plantas[i],n=b.plantas[i];assert.equal(o.id,n.id);
 const original=structuredClone(o),next=structuredClone(n);
 if(changed.has(o.id)){
  const before=original.propagacao.alporquia.nota,after=next.propagacao.alporquia.nota;
  assert.equal(after,m.alteracoes.find(z=>z.id===o.id).depois);
  assert(after.length<=180,o.id);assert(!/\.\.|\b(\w{3,})\s+\1\b/iu.test(after),o.id);
  assert.deepEqual(num(before),num(after),'Número de alporquia perdido '+o.id);
  delete original.propagacao.alporquia.nota;delete next.propagacao.alporquia.nota;
 }
 assert.deepEqual(next,original,'Campo não autorizado '+o.id);
}
for(let i=0;i<x.tratamentos.length;i++){
 const o=x.tratamentos[i],n=y.tratamentos[i];assert.equal(o.grupo,n.grupo);
 for(let j=0;j<o.intervencoes.length;j++){
  const p=structuredClone(o.intervencoes[j]),q=structuredClone(n.intervencoes[j]);
  const c=m.correcoes_tratamentos.find(z=>z.grupo===o.grupo&&z.indice===j);
  if(c){assert.equal(q.texto,c.depois);delete p.texto;delete q.texto;}
  assert.deepEqual(q,p,'Tratamentos não autorizados '+o.grupo+'/'+j);
 }
}
assert.deepEqual(y.tratamentos.map(g=>g.vigiar),x.tratamentos.map(g=>g.vigiar));
console.log('Teste v159 OK: 80 entradas auditadas, '+m.alteracoes.length+' notas, 2 tratamentos, meses e estados preservados');
