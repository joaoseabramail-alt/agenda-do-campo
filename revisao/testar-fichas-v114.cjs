// v114: regeneração, cache histórica e variações mensais de alporquia.
const fs=require('node:fs'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='69546612a98988dc3ed7f25e8594c8d562159e45c0c56bd2f18001b60f30a142',OUTPUT='c1a9dafe408a517c8517b56e8ce313d86668365a080f92943090838683100639',COMMIT='b4c2e07';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const {make,m}=require('./gerar-fichas-v114.cjs');
assert.equal(m.base,COMMIT);assert.equal(m.cache,'agenda-v114');assert.equal(m.alteracoes.length,6);assert.equal(m.auditoria_80.length,80);
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const show=f=>cp.execFileSync('git',['show',COMMIT+':'+f],{encoding:'utf8',maxBuffer:10000000});
const historic=got===BASE?raw:(process.env.AGENDA_V114_BASE?fs.readFileSync(process.env.AGENDA_V114_BASE,'utf8'):show('plantas.json'));
assert.equal(sha(historic),BASE,'Base histórica incorreta');
const generated=make(historic);assert.equal(sha(generated),OUTPUT,'Geração não determinística');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar duas vezes');fs.writeFileSync('plantas.json',generated);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'Ficheiro de dados v114 não aplicado');
const historicalSW=()=>{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');for(const rev of revs){const content=cp.execFileSync('git',['show',rev+':sw.js'],{encoding:'utf8',maxBuffer:10000000});if(/const C=["']agenda-v114["']/.test(content))return content;}throw Error('Cache histórica v114 não encontrada');};
const sw=[BASE,OUTPUT].includes(got)?fs.readFileSync('sw.js','utf8'):historicalSW();
assert.match(sw,/const C=["']agenda-v114["']/,'Cache v114 incorreta');
const old=JSON.parse(historic),next=JSON.parse(generated);
const orig=new Map(old.plantas.map(p=>[p.id,p]));
const touched=new Set(m.alteracoes.map(a=>a.id));
for(const p of next.plantas){let previous=orig.get(p.id);assert(previous);if(!touched.has(p.id))assert.deepEqual(p,previous,'Alteração não autorizada: '+p.id);}
for(const a of m.alteracoes){let prev=orig.get(a.id),n=next.plantas.find(x=>x.id===a.id);let x=structuredClone(n),y=structuredClone(prev);delete x.revisao;delete y.revisao;if(a.id!=='lilas')assert.deepEqual(x,y,'Operação alterada em '+a.id);}
for(let month=1;month<=12;month++){const count=d=>d.plantas.filter(p=>p.propagacao?.alporquia?.meses?.includes(month)).length;const delta=count(next)-count(old);assert.equal(delta,[9,10,11].includes(month)?1:0,'Variação inesperada no mês '+month);}
for(const p of next.plantas){const oldp=orig.get(p.id);for(const method of ['estacas','sementeira','enxertia'])assert.deepEqual(p.propagacao?.[method],oldp.propagacao?.[method],p.id+' '+method);assert.deepEqual(p.plantacao,oldp.plantacao,p.id+' plantação');}
console.log('Teste v114 OK',OUTPUT);
