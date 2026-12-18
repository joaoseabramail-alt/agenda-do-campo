// v115 — comparação de dados, compatibilidade e cache histórica.
const fs=require('node:fs'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='c1a9dafe408a517c8517b56e8ce313d86668365a080f92943090838683100639',OUTPUT='ef2b0e62d05e8da8eac507cea2b08588f4dd913200cb52af9bc980d2c68209f5',COMMIT='e7ad2e9';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const {make,m}=require('./gerar-fichas-v115.cjs');
const show=f=>cp.execFileSync('git',['show',COMMIT+':'+f],{encoding:'utf8',maxBuffer:10000000});
const after=f=>cp.execFileSync('git',['show','8a7f45e:'+f],{encoding:'utf8',maxBuffer:10000000});
assert.equal(m.base,COMMIT);assert.equal(m.cache,'agenda-v115');assert.equal(m.alteracoes.length,11);
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===BASE?raw:(process.env.AGENDA_V115_BASE?fs.readFileSync(process.env.AGENDA_V115_BASE,'utf8'):show('plantas.json'));
assert.equal(sha(old),BASE,'Base histórica incorreta');
const expected=make(old);assert.equal(sha(expected),OUTPUT,'Geração não determinística');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar duas vezes');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'Dados v115 não aplicados');
const historicalSW=()=>{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');for(const rev of revs){const data=cp.execFileSync('git',['show',rev+':sw.js'],{encoding:'utf8',maxBuffer:10000000});if(/const C=["']agenda-v115["']/.test(data))return data;}throw Error('Cache v115 histórica não encontrada');};
if(![BASE,OUTPUT].includes(got))assert.equal(sha(after('plantas.json')),OUTPUT,'Output v115 histórico inesperado');
const sw=got===BASE||got===OUTPUT?fs.readFileSync('sw.js','utf8'):after('sw.js');
assert.match(sw,/const C=["']agenda-v115["']/,'Cache incorreta');
const prev=JSON.parse(old),next=JSON.parse(expected),oldBy=new Map(prev.plantas.map(p=>[p.id,p]));
const altered=new Set(m.alteracoes.map(a=>a.id));
for(const p of next.plantas){const q=oldBy.get(p.id);assert(q,p.id);if(!altered.has(p.id))assert.deepEqual(p,q,'Alteração inesperada: '+p.id);
else{const a=m.alteracoes.find(a=>a.id===p.id);assert.equal(p.propagacao.alporquia.nota,a.nota);assert.equal(p.revisao['propagacao.alporquia'].estado,a.estado);let x=structuredClone(p),y=structuredClone(q);delete x.revisao;delete y.revisao;x.propagacao.alporquia.nota=y.propagacao.alporquia.nota;assert.deepEqual(x,y,'Outros campos operacionais alterados: '+p.id);}}
for(let month=1;month<=12;month++){const count=d=>d.plantas.filter(p=>p.propagacao?.alporquia?.meses?.includes(month)).length;assert.equal(count(next),count(prev),'Alporquia: contagem alterada em '+month);}
for(const p of next.plantas){const q=oldBy.get(p.id);for(const method of ['estacas','sementeira','enxertia'])assert.deepEqual(p.propagacao?.[method],q.propagacao?.[method]);assert.deepEqual(p.plantacao,q.plantacao);}
console.log('Teste v115 OK',OUTPUT);
