// v116 — teste determinístico, cache e diferenças mensais.
const fs=require('node:fs'),crypto=require('node:crypto'),cp=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='ef2b0e62d05e8da8eac507cea2b08588f4dd913200cb52af9bc980d2c68209f5',OUTPUT='71ac87ce17cc1bef75fb354a68d9dc36412971128b6932d590c22ca3382acff8',TREAT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2';
const COMMIT='8a7f45e',sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const {make,m}=require('./gerar-fichas-v116.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===BASE?raw:(process.env.AGENDA_V116_BASE?fs.readFileSync(process.env.AGENDA_V116_BASE,'utf8'):show(COMMIT,'plantas.json'));
assert.equal(sha(old),BASE);assert.equal(m.base,COMMIT);assert.equal(m.cache,'agenda-v116');assert.equal(m.alteracoes.length,13);
const expected=make(old);assert.equal(sha(expected),OUTPUT);
if(process.argv.includes('--aplicar')){assert.equal(got,BASE);fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT);
const cache=got===BASE||got===OUTPUT?fs.readFileSync('sw.js','utf8'):(()=>{const logs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');for(const rev of logs){const s=show(rev,'sw.js');if(/const C=["']agenda-v116["']/.test(s))return s;}throw Error('Cache v116 histórica não encontrada');})();
assert.match(cache,/const C=["']agenda-v116["']/);
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
const fields=new Set(m.alteracoes.map(a=>a.id+'.'+a.campo));
for(const p of next.plantas){const q=before.get(p.id);assert(q);if(!m.alteracoes.some(a=>a.id===p.id))assert.deepEqual(p,q);const x=structuredClone(p),y=structuredClone(q);delete x.revisao;delete y.revisao;
 if(m.alteracoes.some(a=>a.id===p.id&&a.nota_visivel))x.propagacao.sementeira.nota=y.propagacao.sementeira.nota;
 assert.deepEqual(x,y,'Campo operacional inesperado '+p.id);
 for(const k of Object.keys(p.revisao||{}))if(!fields.has(p.id+'.'+k))assert.deepEqual(p.revisao[k],q.revisao?.[k]);}
for(const a of m.alteracoes)assert.equal(next.plantas.find(p=>p.id===a.id).revisao[a.campo].estado,'parcial');
for(let month=1;month<=12;month++){for(const method of ['sementeira','divisao','enxertia','estacas','alporquia']){const c=d=>d.plantas.filter(p=>p.propagacao?.[method]?.meses?.includes(month)).length;assert.equal(c(next),c(prev),method+' mês '+month);}for(const f of ['colheita','plantacao']){const c=d=>d.plantas.filter(p=>(f==='colheita'?p.colheita:p.plantacao?.meses)?.includes(month)).length;assert.equal(c(next),c(prev),f+' mês '+month);}}
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),TREAT);
console.log('Teste v116 OK',OUTPUT);
