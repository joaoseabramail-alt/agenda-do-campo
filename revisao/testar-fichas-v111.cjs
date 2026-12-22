// v111 — segurança legal, propagação e registos parciais.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='27970728cf917ce9ba8e6b5e02157be5e72eec30ece7910de28bb8ea9f11ca96',OUTPUT='3c1d0dd0f30cbf292a8b2f9a69786042fe14ab8c2dc88381435f2099632967b3',TREAT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const {make,m}=require('./gerar-fichas-v111.cjs');
assert.equal(m.base,'149f774');assert.equal(m.alteracoes.length,28);
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const historic=got===BASE?raw:got===OUTPUT?null:cp.execFileSync('git',['show','568d8e1:plantas.json'],{encoding:'utf8',maxBuffer:10000000});
if(historic!==null)assert([BASE,OUTPUT].includes(sha(historic)),'Base incompatível');
const expected=historic===null?raw:sha(historic)===OUTPUT?historic:make(historic);
assert.equal(sha(expected),OUTPUT,'SHA não corresponde ao manifesto');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar duas vezes');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'Dados v111 ainda não aplicados');
assert.equal(sha(require('node:child_process').execFileSync('git',['show','568d8e1:tratamentos.json'],{encoding:'utf8',maxBuffer:10000000})),TREAT,'Tratamentos não devem mudar');
const db=JSON.parse(expected),l=db.plantas.find(x=>x.id==='lantana');
assert.deepEqual(l.plantacao.meses,[]);for(const k of ['estacas','sementeira','alporquia']){assert.deepEqual(l.propagacao[k].meses,[]);assert.equal(l.propagacao[k].dificuldade,4);assert.equal(l.revisao['propagacao.'+k].estado,'suspenso');}
assert.equal(l.revisao.legal.estado,'confirmado');assert.equal(l.revisao.invasora.estado,'confirmado');
for(const a of m.alteracoes)assert.equal(db.plantas.find(x=>x.id===a.id).revisao[a.campo].estado,a.operacao);
console.log('Teste v111 OK',OUTPUT);
