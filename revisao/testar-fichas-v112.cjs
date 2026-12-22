// v112 — coerência jurídica e teste obrigatório da cache de atualização offline.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='3c1d0dd0f30cbf292a8b2f9a69786042fe14ab8c2dc88381435f2099632967b3',OUTPUT='5c87d4c86a334c22bd537dbfaad4bbe9e14c95e7064f1afad8c0e02601aaf197',TREAT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2',COMMIT='d61b1db';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const {make,m}=require('./gerar-fichas-v112.cjs');
assert.equal(m.base,'568d8e1');assert.equal(m.cache,'agenda-v112');assert.equal(m.alteracoes.length,6);
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const sw=[BASE,OUTPUT].includes(got)?fs.readFileSync('sw.js','utf8'):cp.execFileSync('git',['show',COMMIT+':sw.js'],{encoding:'utf8',maxBuffer:10000000});
assert.match(sw,/const C=["']agenda-v112["']/,'Cache incorreta: telemóveis não atualizariam os dados');
const hist=[BASE,OUTPUT].includes(got)?raw:cp.execFileSync('git',['show',COMMIT+':plantas.json'],{encoding:'utf8',maxBuffer:10000000});
assert([BASE,OUTPUT].includes(sha(hist)),'Base histórica inesperada');
const expected=sha(hist)===BASE?make(hist):hist;
assert.equal(sha(expected),OUTPUT,'SHA não corresponde ao manifesto');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar duas vezes');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'Ficheiro de dados v112 não aplicado');
assert.equal(sha(require('node:child_process').execFileSync('git',['show','d61b1db:tratamentos.json'],{encoding:'utf8',maxBuffer:10000000})),TREAT,'Tratamentos não devem ser alterados');
const before=JSON.parse(sha(hist)===BASE?hist:expected),after=JSON.parse(expected),oldBy=new Map(before.plantas.map(x=>[x.id,x]));
const ids=new Set(m.alteracoes.map(a=>a.id));
for(const p of after.plantas){
 const prev=oldBy.get(p.id);assert(prev,p.id);
 const a={...p},b={...prev};delete a.revisao;delete b.revisao;
 assert.deepEqual(a,b,'Alteração de conteúdo operacional não autorizada: '+p.id);
 if(p.invasora===true){
  assert.equal(p.id,'lantana','Outra espécie marcada invasora requer auditoria manual');
  assert.deepEqual(p.plantacao.meses,[]);
  for(const z of Object.values(p.propagacao||{}))assert.deepEqual(z.meses,[],'Invasora com método ativo');
 }
 if(!ids.has(p.id))assert.deepEqual(p.revisao,prev.revisao,'Revisão inesperada: '+p.id);
}
for(const a of m.alteracoes){const p=after.plantas.find(x=>x.id===a.id);assert.equal(p.revisao.legal.estado,'parcial');assert.equal(p.revisao.legal.fontes[0].url,m.fontes[a.fonte]);}
console.log('Teste v112 OK',OUTPUT);
