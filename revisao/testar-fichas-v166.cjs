const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {generate,hash,m,target}=require('./gerar-fichas-v166.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const current=fs.readFileSync('plantas.json','utf8');
const base=hash(current)===m.base_sha256?current:(process.env.AGENDA_V166_BASE?fs.readFileSync(process.env.AGENDA_V166_BASE,'utf8'):show('5a532f3','plantas.json'));
const output=generate(base),old=JSON.parse(base),next=JSON.parse(output);
if(process.argv.includes('--aplicar')){assert.equal(hash(current),m.base_sha256,'--aplicar exige a BASE');fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar')){const historical=hash(current)===m.output_sha256?current:show('42ba1db','plantas.json');assert.equal(hash(historical),m.output_sha256,'OUTPUT histórico plantas diferente');}
const before=new Map(old.plantas.map(p=>[p.id,p])),after=new Map(next.plantas.map(p=>[p.id,p]));
const nums=s=>[...String(s).matchAll(/\d+(?:[.,–/-]\d+)*/g)].map(x=>x[0]).sort();
const permitted=new Set(['solo','rega','floracao','adubacao','notas','nota_variedade','propagacao']);
for(const q of m.alteracoes){assert(permitted.has(q.campo.split('.')[0]),'Campo não autorizado: '+q.campo);const p=before.get(q.id),t=after.get(q.id);assert(p&&t);const [a,k]=target(p,q.campo),[b,k2]=target(t,q.campo);assert.equal(a[k],q.antes);assert.equal(b[k2],q.depois);assert.deepEqual(nums(q.antes),nums(q.depois),'Número alterado: '+q.id+' '+q.campo);assert(!/\.\./.test(q.depois),'Pontos duplicados: '+q.id+' '+q.campo);b[k2]=q.antes;}
assert.deepEqual(next,old,'Alteração além dos campos textuais permitidos');
const bad=/\b(?:o terra|do terra|ao terra|no terra|terra ou mistura para vaso|não variedade|muitos variedades)\b/i;
const dup=/\b([\p{L}]+)\s+\1\b/iu;
for(const p of JSON.parse(output).plantas){const walk=(v,loc='')=>{if(Array.isArray(v)){v.forEach((x,i)=>walk(x,loc+'.'+i));return;}if(v&&typeof v==='object'){for(const [k,x] of Object.entries(v)){if(k!=='revisao')walk(x,loc+'.'+k);}return;}if(typeof v==='string'){assert(!bad.test(v),p.id+' '+loc);assert(!/\.\./.test(v),p.id+' '+loc);}};walk(p);}
const map=new Map(JSON.parse(output).plantas.map(p=>[p.id,p]));assert(map.get('lantana').floracao.includes('não a cultive nem propague'));
assert(map.get('roseira').adubacao.includes('durante o crescimento'));
assert(map.get('lima_dedo').adubacao.includes('doses nem a frequência'));
assert.equal(JSON.parse(output).plantas.length,161);
assert.equal(hash(fs.readFileSync('tratamentos.json','utf8')),'585a81aeff7d9aa4a8a05c0ee204ef303ab2881b783616e5dbe5cb257478bfb0');
assert.equal(hash(fs.readFileSync('calendario.json','utf8')),'d63886805448c0d804a872d436e5a532c505620a21338e5466c5adf78f77518e');
const sw=fs.readFileSync('sw.js','utf8');assert((sw.includes('agenda-v166')?sw:show('42ba1db','sw.js')).includes('agenda-v166'));
console.log('Teste v166 OK: '+m.alteracoes.length+' campos, 161 plantas, números, estados, calendários e ficheiros externos conservados.');
