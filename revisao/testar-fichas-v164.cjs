const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {generate,hash,m,target}=require('./gerar-fichas-v164.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const current=fs.readFileSync('plantas.json','utf8');const base=hash(current)===m.base_sha256?current:(process.env.AGENDA_V164_BASE?fs.readFileSync(process.env.AGENDA_V164_BASE,'utf8'):show('867ea8c','plantas.json'));
const output=generate(base),old=JSON.parse(base),next=JSON.parse(output); const publicado=hash(current)===m.output_sha256?current:show('9a876fc','plantas.json');assert.equal(hash(publicado),m.output_sha256,'OUTPUT v164 publicado diferente');
if(process.argv.includes('--aplicar')){assert.equal(hash(current),m.base_sha256,'--aplicar exige a BASE');fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar'))assert.equal(hash(publicado),m.output_sha256,'OUTPUT v164 publicado diferente');
// Revogar alterações autorizadas e comparar a árvore inteira.
const om=new Map(old.plantas.map(p=>[p.id,p])),nm=new Map(next.plantas.map(p=>[p.id,p]));
const nums=s=>[...String(s).matchAll(/\d+(?:[.,–/-]\d+)*/g)].map(x=>x[0]).sort();
const allowed=new Set(['poda','notas','resistencia_geada','rega','floracao']);
for(const q of m.alteracoes){const o=om.get(q.id),n=nm.get(q.id);assert(o&&n&&allowed.has(q.campo.split('.')[0]));const [a,k]=target(o,q.campo),[b,k2]=target(n,q.campo);assert.deepEqual(a[k],q.antes);assert.deepEqual(b[k2],q.depois);assert.deepEqual(nums(q.antes),nums(q.depois),'Números diferentes '+q.id+' '+q.campo);assert(!/\.\./.test(q.depois),'Pontos duplicados '+q.id+' '+q.campo);b[k2]=q.antes;}
assert.deepEqual(next,old,'Algum campo não autorizado foi modificado');
const outputData=JSON.parse(output);let nPoda=0;for(const p of outputData.plantas){for(const {tipo} of p.poda||[]){nPoda++;assert(!tipo.endsWith('.'),p.id);assert(!/\b(?:não\s+pode|pode\s+(?:em|no|na|apenas|ligeiramente|por|sem|após)\b)/i.test(tipo),'Ambiguidade tipo '+p.id+': '+tipo);}for(const t of Object.values(p.notas?.podas||{}))assert(!/\b(?:não\s+pode|pode\s+(?:em|no|na|apenas|ligeiramente|por|sem|após)\b)/i.test(t),'Ambiguidade nota '+p.id+': '+t);}
assert.equal(hash(fs.readFileSync('tratamentos.json','utf8')),'585a81aeff7d9aa4a8a05c0ee204ef303ab2881b783616e5dbe5cb257478bfb0');
assert.equal(hash(fs.readFileSync('calendario.json','utf8')),'d63886805448c0d804a872d436e5a532c505620a21338e5466c5adf78f77518e');
const sw=fs.readFileSync('sw.js','utf8');const historico=sw.includes('agenda-v164')?sw:show('9a876fc','sw.js');assert(historico.includes('agenda-v164'));
// BASE 867ea8c; OUTPUT da ronda e sw.js publicados em 9a876fc.
for(const id of ['macieira','pereira'])assert(outputData.plantas.find(p=>p.id===id).poda[0].tipo.includes('abra a copa'));
assert(outputData.plantas.find(p=>p.id==='azinheira').poda[0].tipo.includes('autorização prévia do ICNF'));
for(const id of ['pinheiro_bravo','pinheiro_manso'])assert(outputData.plantas.find(p=>p.id===id).poda[0].tipo.includes('anel inchado na base de cada ramo'));
assert(outputData.plantas.find(p=>p.id==='kiwi').poda[0].tipo.includes('bem distribuídos'));
assert(outputData.plantas.find(p=>p.id==='uva_mesa').poda[0].tipo.includes('desinfete as ferramentas'));
console.log('Teste v164 OK — '+m.alteracoes.length+' campos, '+nPoda+' métodos de poda, números, estados e calendários preservados.');
