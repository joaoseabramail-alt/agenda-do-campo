const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const BASE='21f53c88cc392344eeb6b95e99a5cce46bed5d109de825a3606c8c169c04002a',OUTPUT='cb4ff3a1f6f542549fc92d2a2001fd5ed2ae7e845c0cd3f868b019ec7fbcf1f1';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const manifest=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v109.json','utf8'));
assert.equal(manifest.base,'5ac4431');assert.equal(manifest.alteracoes.length,253);
function generate(raw){const db=JSON.parse(raw),by=new Map(db.plantas.map(x=>[x.id,x]));
for(const a of manifest.alteracoes){const x=by.get(a.id);assert(x,`Desconhecido: ${a.id}`);assert(!Object.hasOwn(x.revisao,a.campo),`Já revisto: ${a.id}.${a.campo}`);
const f=a.fonte?manifest.fontes[a.fonte]:null;
let note='';if(a.classe==='nao_disponivel_no_calendario')note='O método está desativado nesta Agenda (dificuldade 4 e sem meses). Não equivale a impossibilidade botânica nem a proibição; rever antes de o recomendar.';
else if(a.classe==='tecnica_de_grupo_documentada')note='A fonte documenta a técnica para o táxon ou grupo indicado, não valida dificuldade, meses exatos nem taxa de sucesso. A aplicação local permanece por confirmar.';
else if(a.campo.startsWith('propagacao.'))note='Método com parâmetros herdados sem validação documental individual de época e dificuldade. Não tomar os meses ou grau de facilidade como garantia.';
else if(a.campo==='legal')note='Aviso legal existente ainda sem reconfirmação em fonte normativa atual. Antes de intervir, consultar a legislação aplicável e as entidades competentes.';
else if(a.campo==='nota_sardoura')note='Conselho local herdado e ainda sem observações documentadas na parcela; confirmar exposição, geada, solo ou risco antes de agir.';
else note='Campo presente sem registo documental suficiente; não considerar validado ou não aplicável por ausência de fonte.';
x.revisao[a.campo]={estado:a.estado,data_revisao:'2026-12-18',alcance:f?{verificado:['tecnica'],por_rever:['meses','dificuldade']}:{verificado:[],por_rever:['texto']},fontes:f?[f]:[],nota:note,adaptacao_local:{estado:'provisoria',nota:'Sardoura: confirmação local pendente; não generalizar os parâmetros herdados.'}};
}
return JSON.stringify(db,null,1)+'\n';}
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const baseline=got===OUTPUT?null:got===BASE?raw:cp.execFileSync('git',['show','876306d:plantas.json'],{encoding:'utf8',maxBuffer:10000000});
if(baseline!==null)assert([BASE,OUTPUT].includes(sha(baseline)),'Instantâneo histórico inesperado');const expected=baseline===null?raw:sha(baseline)===BASE?generate(baseline):baseline;
assert.equal(sha(expected),OUTPUT,'SHA-256 inesperado');
if(process.argv.includes('--aplicar')){assert.equal(got,BASE,'Não aplicar sobre versão posterior');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,OUTPUT,'A v109 ainda não foi aplicada');
console.log('Teste v109 OK',OUTPUT);
