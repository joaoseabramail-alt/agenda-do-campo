// v122: reprodução, isolamento da cache, alterações permitidas e contagens mensais.
const fs=require('node:fs'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='15e623c37555a1243ec60b8a9673364e8b2b217990e3b5d02837e19c94ed3760',OUTPUT='e50e709e101c7fd9247bf432cdd34d12a011a6db8b3540326697a64599b9d414',COMMIT='6dc34ce',TREAT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const {make,m}=require('./gerar-fichas-v122.cjs');const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const original=got===BASE?raw:(process.env.AGENDA_V122_BASE?fs.readFileSync(process.env.AGENDA_V122_BASE,'utf8'):show(COMMIT,'plantas.json'));
assert.equal(sha(original),BASE,'Base incorreta');assert.equal(m.base,COMMIT);assert.equal(m.cache,'agenda-v122');
const expected=make(original);assert.equal(sha(expected),OUTPUT,'Output inválido');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Aplicação duplicada');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'Ficheiro não aplicado');
let cache;if(got===BASE||got===OUTPUT)cache=fs.readFileSync('sw.js','utf8');else{
 const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');
 cache=revs.map(r=>show(r,'sw.js')).find(x=>/const C=["']agenda-v122["']/.test(x));
}
assert(cache&&/const C=["']agenda-v122["']/.test(cache),'Cache v122 incorreta');
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),TREAT);
const before=JSON.parse(original),after=JSON.parse(expected),known=new Map(before.plantas.map(p=>[p.id,p]));
const ids=new Set(m.alteracoes.map(a=>a.id));
for(const p of after.plantas){let old=known.get(p.id);assert(old,p.id);if(!ids.has(p.id)){assert.deepEqual(p,old,p.id);continue;}
 const a=m.alteracoes.find(x=>x.id===p.id);let x=structuredClone(p),y=structuredClone(old);x.propagacao[a.campo.split('.')[1]].nota=y.propagacao[a.campo.split('.')[1]].nota;
 if(a.promover)x.revisao[a.campo]=y.revisao[a.campo];else x.revisao[a.campo]=y.revisao[a.campo];
 assert.deepEqual(x,y,'Mudança imprevista '+p.id);
 assert.equal(p.revisao[a.campo].estado,a.promover?'parcial':old.revisao[a.campo].estado);}
for(let mes=1;mes<=12;mes++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao']){
 const num=db=>db.plantas.filter(p=>p.propagacao?.[type]?.meses?.includes(mes)).length;
 assert.equal(num(after),num(before),type+':'+mes);
}
for(const type of ['plantacao','colheita'])assert.deepEqual(after.plantas.map(x=>x[type]),before.plantas.map(x=>x[type]));
console.log('Teste v122 OK',OUTPUT);
