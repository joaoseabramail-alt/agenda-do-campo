// v113 — teste reprodutível, isolamento histórico, cache e contagens mensais.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='5c87d4c86a334c22bd537dbfaad4bbe9e14c95e7064f1afad8c0e02601aaf197',OUTPUT='69546612a98988dc3ed7f25e8594c8d562159e45c0c56bd2f18001b60f30a142',TREAT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2',COMMIT='d61b1db';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const {make,m}=require('./gerar-fichas-v113.cjs');
assert.equal(m.base,COMMIT);assert.equal(m.cache,'agenda-v113');assert.equal(m.alteracoes.length,11);

const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const sw= [BASE,OUTPUT].includes(got)?fs.readFileSync('sw.js','utf8'):(process.env.AGENDA_V113_BASE?('const C=\"agenda-v113\";'):cp.execFileSync('git',['show','b4c2e07:sw.js'],{encoding:'utf8',maxBuffer:10000000}));
assert.match(sw,/const C=[\"']agenda-v113[\"']/,'Cache incorreta');
const hist=[BASE,OUTPUT].includes(got)?raw:(process.env.AGENDA_V113_BASE?fs.readFileSync(process.env.AGENDA_V113_BASE,'utf8'):cp.execFileSync('git',['show',COMMIT+':plantas.json'],{encoding:'utf8',maxBuffer:10000000}));
assert([BASE,OUTPUT].includes(sha(hist)),'Base histórica inesperada');
const expected=sha(hist)===BASE?make(hist):hist;
assert.equal(sha(expected),OUTPUT,'SHA esperado não corresponde');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar duas vezes');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'Ficheiro de dados v113 não aplicado');
assert.equal(sha(require('node:child_process').execFileSync('git',['show','b4c2e07:tratamentos.json'],{encoding:'utf8',maxBuffer:10000000})),TREAT,'Tratamentos não devem mudar');
const old=JSON.parse(sha(hist)===BASE?hist:(process.env.AGENDA_V113_BASE?fs.readFileSync(process.env.AGENDA_V113_BASE,'utf8'):cp.execFileSync('git',['show',COMMIT+':plantas.json'],{encoding:'utf8',maxBuffer:10000000})));
const next=JSON.parse(expected),before=new Map(old.plantas.map(p=>[p.id,p]));
const keys=new Set(m.alteracoes.map(a=>a.id+'.'+a.campo));
let changed=0;
for(const p of next.plantas){const prev=before.get(p.id);assert(prev,p.id);let a=structuredClone(p),b=structuredClone(prev);delete a.revisao;delete b.revisao;
 if(JSON.stringify(a)!==JSON.stringify(b))assert(m.alteracoes.some(v=>v.id===p.id),'Operação não autorizada '+p.id);
 for(const [k,v] of Object.entries(p.revisao||{}))if(!keys.has(p.id+'.'+k))assert.deepEqual(v,prev.revisao?.[k],'Revisão inesperada '+p.id+'.'+k);
}
for(const a of m.alteracoes){const p=next.plantas.find(x=>x.id===a.id);assert.equal(p.revisao[a.campo].estado,'parcial');changed++;}
assert.equal(changed,11);
function active(db,month){return db.plantas.reduce((n,p)=>n+(Object.values(p.propagacao||{}).some(z=>z?.meses?.includes(month))?1:0),0);}
// Método específico em vez de contagem agregada, para detetar alterações de mês com precisão.
function estacas(db,month){return db.plantas.filter(p=>p.propagacao?.estacas?.meses?.includes(month)).length;}
for(let month=1;month<=12;month++){const delta=estacas(next,month)-estacas(old,month);assert.equal(delta,month===7||month===11?-1:0,'Variação inesperada de estacaria no mês '+month);}
assert.deepEqual(next.plantas.map(p=>p.plantacao?.meses||null),old.plantas.map(p=>p.plantacao?.meses||null),'Calendário de plantação alterado');
console.log('Teste v113 OK',OUTPUT);
