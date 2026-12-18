// v108: rega e adubação — decisão observacional e limites das fontes.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='8e40f1b2d3e1bd1f52ecd1b19aed38ee187bc817b4334a824cba86b68301996e',OUTPUT='21f53c88cc392344eeb6b95e99a5cce46bed5d109de825a3606c8c169c04002a';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v108.json','utf8'));
assert.equal(m.base,'ccf5c55');assert.equal(m.alteracoes.length,25);
function generate(raw){const p=JSON.parse(raw),by=new Map(p.plantas.map(x=>[x.id,x]));
for(const a of m.alteracoes){const x=by.get(a.id);assert(x,`Desconhecido: ${a.id}`);assert.equal(x.revisao[a.campo].estado,'provisorio',`${a.id}.${a.campo}`);
const f=m.fontes[a.fonte];assert(f&&f.url.startsWith('https://www.rhs.org.uk/'));
if(a.depois!==null){assert.equal(x[a.campo],a.antes);x[a.campo]=a.depois;}
x.revisao[a.campo]={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['tecnica'],por_rever:['texto']},fontes:[f],nota:a.campo==='rega'?'A fonte sustenta apenas o princípio de gestão assinalado, para a cultura ou grupo. Não valida integralmente o texto herdado, doses, calendário ou condições locais. A decisão deve partir da humidade/estado da planta e do solo.':'A fonte sustenta o princípio cultural descrito para a cultura, mas não valida necessidades nutricionais específicas, doses, calendário nem análises do terreno.',adaptacao_local:{estado:'provisoria',nota:a.campo==='rega'?'Sardoura: observar humidade junto às raízes e a previsão de chuva; suspender rega se o solo estiver saturado.':'Sardoura: avaliar vigor e condições do solo antes de fertilizar; sem dose automática.'}};
}
return JSON.stringify(p,null,1)+'\n';}
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const baseline=[BASE,OUTPUT].includes(got)?raw:cp.execFileSync('git',['show','ccf5c55:plantas.json'],{encoding:'utf8',maxBuffer:10000000});
assert([BASE,OUTPUT].includes(sha(baseline)),'Ficheiro de base inesperado');
const expected=sha(baseline)===BASE?generate(baseline):baseline;
assert.equal(sha(expected),OUTPUT,'SHA-256 de saída não corresponde ao manifesto');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar sobre versão posterior');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'A aplicação v108 ainda não foi efetuada');
console.log('Teste v108 OK',OUTPUT);
