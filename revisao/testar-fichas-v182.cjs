const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v182.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:20_000_000});
const aplicar=process.argv.includes('--aplicar'),verificar=process.argv.includes('--verificar'),manifestOnly=process.argv.includes('--manifest-only');
assert.equal(m.versao,'v182-r2');assert.equal(m.base_commit,'0ed6871');assert.equal(m.cache,'agenda-v182');
assert.equal(m.alteracoes.length,5);assert.equal(new Set(m.alteracoes.map(a=>a.nome)).size,5);
assert.match(m.base_sha256,/^[a-f0-9]{64}$/);
for(const a of m.alteracoes){
 assert.equal(a.revisao_antes.estado,'provisorio');assert.equal(a.revisao_depois.estado,'parcial');
 const rev=a.revisao_depois,ver=rev.alcance.verificado,por=rev.alcance.por_rever;
 assert(ver.includes('tecnica')&&por.includes('meses')&&!por.includes('tecnica'));
 assert(Array.isArray(rev.fontes)&&rev.fontes.length>0);
 const urls=rev.fontes.map(f=>f.url);assert.equal(new Set(urls).size,urls.length,'URL duplicado: '+a.nome);
 for(const field of ver)assert(rev.fontes.some(f=>f.sustenta.includes(field)),'Sem fonte que sustente '+field+': '+a.nome);
 for(const p of a.poda_depois){assert(p.meses.every(n=>Number.isInteger(n)&&n>=1&&n<=12));assert(p.tipo&&!p.tipo.endsWith('.'),'Ponto final na poda: '+a.nome);}
 if(a.nome==='Loendro'){
  const s=a.poda_depois.map(v=>v.tipo).join(' ');assert(s.includes('luvas')&&s.includes('seiva')&&s.includes('tóxica'));
  assert.deepEqual(a.poda_depois.map(v=>v.meses),[[4,5],[9,10]],'Loendro deve manter duas operações');
  assert.deepEqual(a.notas_podas_depois['9'],a.notas_podas_antes['9']);
  assert.deepEqual(a.notas_podas_depois['10'],a.notas_podas_antes['10']);
  assert(a.revisao_depois.fontes.some(f=>f.url==='https://plants.ces.ncsu.edu/plants/nerium-oleander/'));
  for(const s of Object.values(a.notas_podas_depois))assert(s.includes('luvas')&&s.includes('seiva tóxica')&&s.includes('Não queime'));
 }
 if(a.nome==='Olaia')for(const s of Object.values(a.notas_podas_depois))assert(s.includes('Evite podar com geada')&&s.includes('botões de flor'));
 if(a.notas_podas_depois)assert.deepEqual(Object.keys(a.notas_podas_depois).map(Number).sort((a,b)=>a-b),a.poda_depois.flatMap(x=>x.meses).sort((a,b)=>a-b));
}
assert.deepEqual(m.inalteradas,['Osmanto','Lantana']);
assert.deepEqual(m.contagem_mensal_antes,[37,49,39,41,30,27,34,32,9,2,7,30]);
assert.deepEqual(m.contagem_mensal_depois,[37,50,40,42,30,26,34,32,9,2,7,30]);
if(manifestOnly){console.log('Manifesto v182-r2 OK: 5 revisões parciais; loendro tem duas janelas; Osmanto e Lantana intactos');process.exit(0)}
// output_sha256 null só é permitido ao aplicar; nunca no modo --verificar.
if(!aplicar)assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 após --aplicar');
else assert(m.output_sha256===null||/^[a-f0-9]{64}$/.test(m.output_sha256));
const local=fs.readFileSync('plantas.json','utf8'),localSha=sha(local);
const base=localSha===m.base_sha256?local:(process.env.AGENDA_V182_BASE?fs.readFileSync(process.env.AGENDA_V182_BASE,'utf8'):show('0ed6871','plantas.json'));
assert.equal(sha(base),m.base_sha256,'BASE deve ser plantas.json integral de 0ed6871');
const antes=JSON.parse(base),depois=JSON.parse(base);assert.equal(antes.plantas.length,161);
function contagem(plants){const arr=Array(12).fill(0);for(const p of plants){for(const month of new Set((p.poda||[]).flatMap(v=>v.meses||[])))arr[month-1]++;}return arr;}
assert.deepEqual(contagem(antes.plantas),m.contagem_mensal_antes,'Contagem mensal da base difere');
for(const a of m.alteracoes){
 const p=depois.plantas.find(x=>x.nome===a.nome);assert(p,'Planta desconhecida: '+a.nome);
 assert.equal(p.nome_cientifico,a.nome_cientifico,'Identificação divergente: '+a.nome);
 assert.deepEqual(p.poda,a.poda_antes,'Poda de base divergente: '+a.nome);
 assert.deepEqual(p.revisao.poda,a.revisao_antes,'Revisão de base divergente: '+a.nome);
 if(a.notas_podas_antes)assert.deepEqual(p.notas?.podas,a.notas_podas_antes,'Notas de base divergentes: '+a.nome);
 p.poda=structuredClone(a.poda_depois);p.revisao.poda=structuredClone(a.revisao_depois);
 if(a.notas_podas_depois)p.notas.podas=structuredClone(a.notas_podas_depois);
}
assert.deepEqual(contagem(depois.plantas),m.contagem_mensal_depois,'Contagens de podas alteradas');
function omit(p){let x=structuredClone(p);delete x.poda;delete x.revisao.poda;if(x.notas)delete x.notas.podas;return x;}
let changed=0;
for(let i=0;i<antes.plantas.length;i++){
 let x=antes.plantas[i],y=depois.plantas[i],a=m.alteracoes.find(z=>z.nome===x.nome);
 assert.deepEqual(omit(x),omit(y),'Campo alheio alterado: '+x.nome);
 if(a){changed++;assert.deepEqual(y.poda,a.poda_depois);assert.deepEqual(y.revisao.poda,a.revisao_depois);
 if(a.nome==='Olaia')for(const s of Object.values(a.notas_podas_depois))assert(s.includes('Evite podar com geada')&&s.includes('botões de flor'));
 if(a.notas_podas_depois)assert.deepEqual(y.notas.podas,a.notas_podas_depois);else assert.deepEqual(y.notas?.podas,x.notas?.podas);
 }else assert.deepEqual(x,y,'Ficha não autorizada: '+x.nome);
}
assert.equal(changed,5);
for(const n of m.inalteradas)assert.deepEqual(antes.plantas.find(x=>x.nome===n),depois.plantas.find(x=>x.nome===n));
for(const [file,expected] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]]){
 const raw=fs.readFileSync(file,'utf8');const historic=sha(raw)===expected?raw:show('0ed6871',file);
 assert.equal(sha(historic),expected,'Histórico '+file);
}
const result=JSON.stringify(depois,null,1)+'\n',output=sha(result);
if(m.output_sha256!==null)assert.equal(output,m.output_sha256,'SHA de plantas.json v182-r2 divergente');
if(aplicar){assert.equal(localSha,m.base_sha256,'--aplicar exige plantas.json de 0ed6871');fs.writeFileSync('plantas.json',result)}
if(verificar)assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.output_sha256);
console.log(`Teste v182-r2 OK: ${changed} fichas; plantas.json SHA-256 ${output}`);
console.log('tratamentos.json SHA-256 '+m.tratamentos_sha256);
console.log('calendario.json SHA-256 '+m.calendario_sha256);
if(aplicar&&m.output_sha256===null)console.log('Preencher output_sha256 no manifesto com '+output+' e voltar a executar --verificar');
