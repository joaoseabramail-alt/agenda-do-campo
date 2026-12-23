const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {generate,hash,m,target}=require('./gerar-fichas-v165.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const current=fs.readFileSync('plantas.json','utf8');
const base=hash(current)===m.base_sha256?current:(process.env.AGENDA_V165_BASE?fs.readFileSync(process.env.AGENDA_V165_BASE,'utf8'):show('9a876fc','plantas.json'));
const output=generate(base),old=JSON.parse(base),next=JSON.parse(output);
if(process.argv.includes('--aplicar')){assert.equal(hash(current),m.base_sha256,'--aplicar exige a BASE');fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar')){const seen=hash(fs.readFileSync('plantas.json','utf8'));const historical=seen===m.output_sha256?fs.readFileSync('plantas.json','utf8'):show('5a532f3','plantas.json');assert.equal(hash(historical),m.output_sha256,'OUTPUT histórico v165 diferente');}
const om=new Map(old.plantas.map(p=>[p.id,p])),nm=new Map(next.plantas.map(p=>[p.id,p]));
const nums=s=>[...String(s).matchAll(/\d+(?:[.,–/-]\d+)*/g)].map(x=>x[0]).sort();
const allow=new Set(['poda','notas','propagacao','divisao','adubacao','rega','solo','floracao','resistencia_geada','toxicidade','nota_variedade','nota_sardoura','sementeira']);
for(const q of m.alteracoes){const o=om.get(q.id),n=nm.get(q.id);assert(o&&n&&allow.has(q.campo.split('.')[0]));const [a,k]=target(o,q.campo),[b,k2]=target(n,q.campo);assert.equal(a[k],q.antes);assert.equal(b[k2],q.depois);assert.deepEqual(nums(q.antes),nums(q.depois),'Números diferentes: '+q.id+' '+q.campo);assert(!/\.\./.test(q.depois),'Pontuação dupla: '+q.id+' '+q.campo);b[k2]=q.antes;}
assert.deepEqual(next,old,'Alteração fora dos campos autorizados');
const final=JSON.parse(output);let nPoda=0;
for(const p of final.plantas){for(const x of p.poda||[]){nPoda++;assert(!x.tipo.endsWith('.'),p.id);}for(const x of p.divisao||[])assert(!x.metodo.endsWith('.'),p.id);}
assert.equal(final.plantas.length,161);assert.equal(hash(fs.readFileSync('tratamentos.json','utf8')),'585a81aeff7d9aa4a8a05c0ee204ef303ab2881b783616e5dbe5cb257478bfb0');
assert.equal(hash(fs.readFileSync('calendario.json','utf8')),'d63886805448c0d804a872d436e5a532c505620a21338e5466c5adf78f77518e');
const historicalSw=hash(fs.readFileSync('plantas.json','utf8'))===m.output_sha256?fs.readFileSync('sw.js','utf8'):show('5a532f3','sw.js');assert(historicalSw.includes('agenda-v165'),'Cache histórica v165 diferente');
assert(final.plantas.find(p=>p.id==='figueira').notas.plantar['1'].includes('gomos prevista'));
assert(final.plantas.find(p=>p.id==='salgueiro_cinzento').poda[0].tipo.includes('os gomos'));
assert(!final.plantas.find(p=>p.id==='morangueiro').poda[0].tipo.includes(': cortar folhas velhas'));
assert(!/\bponderar desponta\b|\bevitar desponta de rotina\b/.test(final.plantas.find(p=>p.id==='tomate').notas.podas['8']));
const vals=new Set(final.plantas.map(p=>p.adubacao).filter(Boolean));assert.equal(vals.size,41,'Textos não vazios de adubação distintos deveriam continuar 41');
const group=final.plantas.filter(p=>p.adubacao?.startsWith('Espalhe uma camada de folhas, casca ou composto'));assert.equal(group.length,57,'Texto comum de 57 plantas divergente');
console.log('Teste v165 OK: '+m.alteracoes.length+' campos, '+nPoda+' métodos de poda, 41 textos de adubação distintos, 57 ocorrências comuns; números, meses e estados preservados.');
