// v110 — documentação parcial de métodos e restrições; não alterar calendários.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='cb4ff3a1f6f542549fc92d2a2001fd5ed2ae7e845c0cd3f868b019ec7fbcf1f1',OUTPUT='27970728cf917ce9ba8e6b5e02157be5e72eec30ece7910de28bb8ea9f11ca96';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v110.json','utf8'));assert.equal(m.base,'876306d');assert.equal(m.alteracoes.length,23);
function make(raw){const db=JSON.parse(raw),by=new Map(db.plantas.map(p=>[p.id,p]));for(const a of m.alteracoes){const p=by.get(a.id);assert(p,`Espécie ${a.id}`);const old=p.revisao[a.campo];assert.equal(old.estado,'provisorio',`${a.id}.${a.campo}`);const f=m.fontes[a.fonte];assert(f);const legal=a.fonte==='icnf';const v=a.campo==='legal'||a.campo==='poda'?['texto']:['tecnica'];const pr=a.campo==='legal'?['tecnica']:a.campo==='poda'?['tecnica','meses']:a.campo.startsWith('propagacao.')?['meses','dificuldade']:['meses','texto'];p.revisao[a.campo]={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:v,por_rever:pr},fontes:[{titulo:legal?'ICNF — RUBUS, catálogo de serviços':'Royal Horticultural Society — '+a.fonte.replaceAll('_',' '),url:f.url,seccao:legal?'Autorizações de poda, corte e arranque':'Propagação/plantação: técnica e condições gerais',consultado:'2026-12-18',sustenta:a.campo==='legal'||a.campo==='poda'?['texto']:['tecnica']}],nota:a.nota,adaptacao_local:{estado:'provisoria',nota:legal?'Antes de intervir em Sardoura, consultar o ICNF/RUBUS e obter autorização quando aplicável.':'Ajustar ao táxon, cultivar, fenologia, humidade do solo e condições de Sardoura; parâmetros operacionais herdados não confirmados.'}};}return JSON.stringify(db,null,1)+'\n';}
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const hist=[BASE,OUTPUT].includes(got)?raw:cp.execFileSync('git',['show','149f774:plantas.json'],{encoding:'utf8',maxBuffer:10000000});
assert([BASE,OUTPUT].includes(sha(hist)),'Instantâneo histórico inesperado');
const expected=sha(hist)===BASE?make(hist):hist;assert.equal(sha(expected),OUTPUT,'SHA-256 esperado');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Já aplicada');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert([OUTPUT].includes(got)||sha(hist)===OUTPUT,'A aplicação v110 ainda não foi efetuada');
const p=JSON.parse(expected).plantas;for(const x of p)for(const [k,v] of Object.entries(x.revisao||{}))if(v.estado==='suspenso'&&k.startsWith('propagacao.')){assert.equal(x.propagacao[k.split('.')[1]]?.meses?.length,0,`Método suspenso com calendário: ${x.id}.${k}`);}
console.log('Teste v110 OK',OUTPUT);
