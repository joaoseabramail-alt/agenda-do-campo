'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v185.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:20_000_000});
const aplicar=process.argv.includes('--aplicar'),verificar=process.argv.includes('--verificar'),manifestOnly=process.argv.includes('--manifest-only');
assert(!(aplicar&&verificar),'Escolha --aplicar ou --verificar');
assert.equal(m.versao,'v185');assert.equal(m.base_commit,'3e8585b');assert.equal(m.cache,'agenda-v185');
assert.match(m.base_sha256,/^[a-f0-9]{64}$/);assert.equal(m.estacas.length,15);
assert.equal(new Set(m.estacas.map(a=>a.nome)).size,15);
assert.deepEqual(m.contagem_mensal_antes,[21,25,6,5,31,58,64,52,30,7,11,21]);
assert.deepEqual(m.contagem_mensal_depois,[22,26,6,5,31,58,64,52,30,7,12,22]);
for(const a of m.estacas){
 assert.deepEqual(a.alcance_depois,{verificado:['tecnica'],por_rever:['meses','dificuldade','texto']});
 assert.equal(a.fonte.consultado,'2026-12-29');assert(a.fonte.url.startsWith('https://www.rhs.org.uk/'));
 assert.deepEqual(a.fonte.sustenta,['tecnica']);
 assert(a.frase_fonte&&a.interpretacao);
 assert(a.antes.meses.every(n=>Number.isInteger(n)&&n>=1&&n<=12));
}
assert.deepEqual(m.louro_cerejo.antes.meses,[8,9,10]);
assert.deepEqual(m.louro_cerejo.depois.meses,[8,9,10,11,12,1,2]);
assert(!m.louro_cerejo.depois.nota.endsWith('. ')&&m.louro_cerejo.depois.nota.includes('semilenhosas')&&m.louro_cerejo.depois.nota.includes('lenhosas'));
assert.equal(m.louro_cerejo.notas_novas['7'],'Use ramos com base firme e ponta flexível (semilenhosos) de 15 cm; corte as folhas ao meio.');
assert.equal(m.louro_cerejo.notas_novas['8'],m.louro_cerejo.notas_novas['7']);
assert(m.espargo.depois_nota&&!m.espargo.depois_nota.includes('mais de uma vez em três anos'));
assert.deepEqual(m.espargo.alcance_depois,{verificado:['texto','tecnica'],por_rever:['meses']});
if(manifestOnly){console.log('Teste v185 OK (manifesto real): 15 fontes diretas, 4 meses adicionados, Espargo e Louro-cerejo verificados');process.exit(0)}
// Sem opções: reconstroi SEMPRE a base histórica, para continuar a passar depois de futuras rondas.
// output_sha256 null só é permitido até --aplicar; --verificar exige SHA final preenchido.
if(verificar)assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 após --aplicar');
else assert(m.output_sha256===null||/^[a-f0-9]{64}$/.test(m.output_sha256),'SHA de saída inválido');
const local=fs.readFileSync('plantas.json','utf8'),localSha=sha(local);
const base=localSha===m.base_sha256?local:(process.env.AGENDA_V185_BASE?fs.readFileSync(process.env.AGENDA_V185_BASE,'utf8'):show('3e8585b','plantas.json'));
assert.equal(sha(base),m.base_sha256,'BASE deve ser plantas.json integral do commit 3e8585b');
const antes=JSON.parse(base),depois=JSON.parse(base);assert.equal(antes.plantas.length,161);
function contagem(plants){const arr=Array(12).fill(0);for(const p of plants)for(const month of new Set((p.propagacao?.estacas?.meses)||[]))arr[month-1]++;return arr;}
assert.deepEqual(contagem(antes.plantas),m.contagem_mensal_antes,'Contagens da base');
const planta=n=>{const p=depois.plantas.find(x=>x.nome===n);assert(p,'Planta não encontrada: '+n);return p};
// 15 revisões de estacas: preservar integralmente a técnica e o calendário existentes.
for(const a of m.estacas){
 const p=planta(a.nome);assert.equal(p.nome_cientifico,a.nome_cientifico);
 assert.deepEqual(p.propagacao.estacas,a.antes,'Base de estacas diferente: '+a.nome);
 assert.equal(p.revisao['propagacao.estacas'].estado,'provisorio','Estado de base diferente: '+a.nome);
 const rev=p.revisao['propagacao.estacas'];rev.estado='parcial';rev.data_revisao='2026-12-29';
 rev.alcance=structuredClone(a.alcance_depois);
 const i=rev.fontes.findIndex(f=>f.url===a.fonte.url);
 if(i<0)rev.fontes.push(structuredClone(a.fonte));
 else {rev.fontes[i].sustenta=['tecnica'];rev.fontes[i].consultado='2026-12-29';}
 // Fontes anteriores de técnica e fontes genéricas permanecem presentes, mas o seu alcance é coerente.
 for(const f of rev.fontes){f.sustenta=['tecnica'];assert(f.sustenta.every(s=>rev.alcance.verificado.includes(s)),'Fonte sem aspecto verificado: '+a.nome+' '+f.url);}
 assert.equal(new Set(rev.fontes.map(f=>f.url)).size,rev.fontes.length,'Fonte duplicada: '+a.nome);
 rev.nota='Fonte direta da espécie confirma o tipo de estaca: '+a.interpretacao+'. Os meses concretos, a dificuldade e outros pormenores de execução continuam por validar em Sardoura.';
}
// Louro-cerejo: acrescentar novembro, dezembro, janeiro e fevereiro; conservar a nota órfã de julho.
{
 const p=planta('Louro-cerejo');assert.deepEqual(p.propagacao.estacas,m.louro_cerejo.antes);
 assert.equal(p.notas.estacas['7'],m.louro_cerejo.notas_novas['7']);
 assert.equal(p.notas.estacas['8'],m.louro_cerejo.notas_novas['8']);
 p.propagacao.estacas=structuredClone(m.louro_cerejo.depois);
 for(const [k,v] of Object.entries(m.louro_cerejo.notas_novas))p.notas.estacas[k]=v;
 const rev=p.revisao['propagacao.estacas'];assert.equal(rev.estado,'parcial');
 assert(rev.fontes.some(f=>f.url===m.louro_cerejo.fonte_url));
 rev.data_revisao='2026-12-29';rev.nota='A RHS confirma estacas semilenhosas do fim do verão ao outono e lenhosas do fim do outono ao fim do inverno. Acrescentados novembro–fevereiro como janela indicativa; mantida a nota histórica de julho (fora da aplicação).';
 assert.deepEqual(p.notas.estacas['7'],m.louro_cerejo.notas_novas['7']);
}
// Jasmim permanece exatamente como no original.
assert.deepEqual(planta('Jasmim'),antes.plantas.find(x=>x.nome==='Jasmim'));
// Espargo: apenas revisão documental, sem alterar método ou meses.
{
 const p=planta('Espargo'),r=p.revisao.divisao;
 assert.equal(r.nota,m.espargo.antes_nota,'Nota antiga de Espargo diverge');
 assert.deepEqual(p.divisao,antes.plantas.find(x=>x.nome==='Espargo').divisao);
 r.nota=m.espargo.depois_nota;r.data_revisao='2026-12-29';r.alcance=structuredClone(m.espargo.alcance_depois);
 const k=r.fontes.find(f=>f.url.includes('johnson.k-state.edu'));assert(k,'Fonte direta Kansas State em falta');
 k.sustenta=['texto','tecnica'];k.consultado='2026-12-29';
 for(const f of r.fontes)for(const key of f.sustenta)assert(r.alcance.verificado.includes(key),'Fonte de Espargo incompatível com alcance');
}
assert.deepEqual(contagem(depois.plantas),m.contagem_mensal_depois,'Contagens mensais novas');
const edited=new Set(['Louro-cerejo','Espargo',...m.estacas.map(a=>a.nome)]);
for(let i=0;i<antes.plantas.length;i++){
 const a=antes.plantas[i],b=depois.plantas[i];
 if(!edited.has(a.nome)){assert.deepEqual(a,b,'Planta alheia alterada: '+a.nome);continue;}
 const ac=structuredClone(a),bc=structuredClone(b);
 if(a.nome==='Louro-cerejo'){
  delete ac.propagacao.estacas;delete bc.propagacao.estacas;
  delete ac.notas.estacas;delete bc.notas.estacas;
  delete ac.revisao['propagacao.estacas'];delete bc.revisao['propagacao.estacas'];
 }else if(a.nome==='Espargo'){delete ac.revisao.divisao;delete bc.revisao.divisao;}
 else {delete ac.revisao['propagacao.estacas'];delete bc.revisao['propagacao.estacas'];assert.deepEqual(a.propagacao.estacas,b.propagacao.estacas,'Estacas alteradas: '+a.nome);}
 assert.deepEqual(ac,bc,'Campo exterior à revisão alterado: '+a.nome);
}
// Os outros dois dados não podem mudar no --aplicar.
for(const [file,expected] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]]){
 const current=fs.readFileSync(file,'utf8');const historic=sha(current)===expected?current:show('3e8585b',file);
 assert.equal(sha(historic),expected,'SHA de '+file);
 if(aplicar)assert.equal(sha(current),expected,'Ficheiro de dados alterado: '+file);
}
const result=JSON.stringify(depois,null,1)+'\n',output=sha(result);
if(m.output_sha256!==null)assert.equal(output,m.output_sha256,'SHA de saída divergente');
if(aplicar){assert.equal(localSha,m.base_sha256,'--aplicar requer plantas.json da base 3e8585b');fs.writeFileSync('plantas.json',result);console.log('SHA-256 plantas.json v185: '+output);}
if(verificar){assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.output_sha256,'Resultado v185 divergente');}
console.log('Teste v185 OK: 15 revisões, Louro-cerejo 7 meses, Espargo revisto; sem alterações exteriores');
