const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {generate,hash,m}=require('./gerar-fichas-v162.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const current=fs.readFileSync('plantas.json','utf8');const base=hash(current)===m.base_sha256?current:(process.env.AGENDA_V162_BASE?fs.readFileSync(process.env.AGENDA_V162_BASE,'utf8'):show('c225c01','plantas.json'));
const output=generate(base);const expected=JSON.parse(output),previous=JSON.parse(base);
if(process.argv.includes('--aplicar')){assert.equal(hash(current),m.base_sha256,'--aplicar exige a BASE');fs.writeFileSync('plantas.json',output);}
const published=hash(current)===m.output_sha256?current:show('70e7eae','plantas.json');if(process.argv.includes('--verificar')&&hash(current)===m.output_sha256)assert.equal(hash(current),m.output_sha256,'OUTPUT plantas diferente');assert.equal(hash(published),m.output_sha256,'OUTPUT v162 histórico diferente');
const old=previous.plantas,newdata=expected.plantas;assert.equal(old.length,newdata.length);const scope=new Set(m.alteracoes.map(x=>x.id+':'+x.campo));let count=0;
for(let i=0;i<old.length;i++){let a=structuredClone(old[i]),b=structuredClone(newdata[i]);assert.equal(a.id,b.id);for(const field of ['toxicidade','legal']){if(scope.has(a.id+':'+field)){let entry=m.alteracoes.find(x=>x.id===a.id&&x.campo===field);assert.equal(b[field],entry.depois);if(field==='toxicidade')assert(b[field].length<=200);if(entry.revisao_depois){delete a.revisao[field];delete b.revisao[field];}delete a[field];delete b[field];count++;}}assert.deepEqual(a,b,'Alteração indevida '+old[i].id);}
assert.equal(count,m.alteracoes.length);const n=s=>Array.from(s.matchAll(/\d+(?:[.,–/-]\d+)*/g),x=>x[0]);
for(const q of m.alteracoes){if(q.campo==='legal')assert.deepEqual(n(q.antes).sort(),n(q.depois).sort(),'Número legal perdido '+q.id);assert(!/\.\./.test(q.depois));}
for(let i=0;i<old.length;i++)for(const method of ['sementeira','estacas','alporquia','enxertia','divisao'])for(let month=1;month<=12;month++)assert.equal(old[i].propagacao?.[method]?.meses?.includes(month),newdata[i].propagacao?.[method]?.meses?.includes(month));
assert.equal(hash(fs.readFileSync('tratamentos.json','utf8')),m.tratamentos_sha256);assert.equal(hash(fs.readFileSync('calendario.json','utf8')),m.calendario_sha256);const sw=hash(current)===m.output_sha256?fs.readFileSync('sw.js','utf8'):show('70e7eae','sw.js');assert(/agenda-v162/.test(sw));
console.log('Teste v162 OK: avisos legais/toxicidade, meses e campos fora do âmbito preservados.');
