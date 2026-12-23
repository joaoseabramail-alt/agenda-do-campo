const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {generate,hash,m}=require('./gerar-fichas-v163.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const current=fs.readFileSync('plantas.json','utf8');const base=hash(current)===m.base_sha256?current:(process.env.AGENDA_V163_BASE?fs.readFileSync(process.env.AGENDA_V163_BASE,'utf8'):show('70e7eae','plantas.json'));
const output=generate(base);const expected=JSON.parse(output),previous=JSON.parse(base);
if(process.argv.includes('--aplicar')){assert.equal(hash(current),m.base_sha256,'--aplicar exige a BASE');fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar'))assert.equal(hash(current),m.output_sha256,'OUTPUT plantas diferente');
const old=previous.plantas,newdata=expected.plantas;assert.equal(old.length,newdata.length);const scope=new Set(m.alteracoes.map(x=>x.id+':'+x.campo));const modified=new Set();
const numberPattern=/\d+(?:[.,–/-]\d+)*/g;
for(let i=0;i<old.length;i++){const a=structuredClone(old[i]),b=structuredClone(newdata[i]);assert.equal(a.id,b.id);for(const q of m.alteracoes.filter(q=>q.id===a.id)){const parts=q.campo.replaceAll('[','.').replaceAll(']','').split('.');let aa=a,bb=b;for(const key of parts.slice(0,-1)){aa=aa[key];bb=bb[key];}const last=parts.at(-1);assert.deepEqual(bb[last],q.depois);assert.deepEqual(aa[last],q.antes);if(q.campo.startsWith('poda[')){assert(!bb[last].endsWith('.'));}if(q.campo==='legal'||q.campo.startsWith('poda[')||q.campo.startsWith('notas.podas.')){const aNum=Array.from(q.antes.matchAll(numberPattern),x=>x[0]).sort(),bNum=Array.from(q.depois.matchAll(numberPattern),x=>x[0]).sort();assert.deepEqual(aNum,bNum,'Número perdido '+q.id+':'+q.campo);}assert(!/\.\./.test(q.depois));if(q.revisao_depois){delete a.revisao[q.campo];delete b.revisao[q.campo];}delete aa[last];delete bb[last];modified.add(q.id+':'+q.campo);}assert.deepEqual(a,b,'Alteração indevida '+old[i].id);}
assert.equal(modified.size,m.alteracoes.length);
for(let i=0;i<old.length;i++)assert.deepEqual((old[i].poda||[]).map(p=>p.meses),(newdata[i].poda||[]).map(p=>p.meses));
assert.equal(hash(fs.readFileSync('tratamentos.json','utf8')),m.tratamentos_sha256);assert.equal(hash(fs.readFileSync('calendario.json','utf8')),m.calendario_sha256);assert(/agenda-v163/.test(fs.readFileSync('sw.js','utf8')));
console.log('Teste v163 OK: só toxicidade, oliveira legal e podas; números e calendário preservados.');
