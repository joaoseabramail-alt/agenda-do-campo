const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');process.chdir(root);
const {sha,make,m}=require('./gerar-tratamentos-v174.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('tratamentos.json','utf8'),current=sha(raw);
const base=current===m.base_sha256?raw:(process.env.AGENDA_V174_BASE?fs.readFileSync(process.env.AGENDA_V174_BASE,'utf8'):show('fd24c8e','tratamentos.json'));
assert.equal(sha(base),m.base_sha256);
const out=make(base);assert.equal(sha(out),m.output_sha256);
if(process.argv.includes('--aplicar')){assert.equal(current,m.base_sha256,'--aplicar exige os dados da v173');fs.writeFileSync('tratamentos.json',out);}
if(process.argv.includes('--verificar'))assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.output_sha256);
const old=JSON.parse(base),now=JSON.parse(out),change=new Map(m.alteracoes.map(a=>[a.grupo+'#'+a.indice,a]));
assert.equal(change.size,m.alteracoes.length);assert.equal(old.tratamentos.length,58);assert.equal(now.tratamentos.length,58);
let count=0,sifito=0,cobre=0,prunus=0;
const MONTHS=Array.from({length:12},()=>0),MONTHS2=Array.from({length:12},()=>0);
const protectedWords=['luvas','abelhas','crianças','animais','rótulo','SIFITO','intervalo de segurança'];
for(let gi=0;gi<58;gi++){
 const a=old.tratamentos[gi],b=now.tratamentos[gi];assert.equal(a.grupo,b.grupo);assert.equal(a.intervencoes.length,b.intervencoes.length);
 assert.deepEqual(Object.fromEntries(Object.entries(a).filter(([k])=>k!=='intervencoes')),Object.fromEntries(Object.entries(b).filter(([k])=>k!=='intervencoes')));
 for(let ii=0;ii<a.intervencoes.length;ii++){
  const x=a.intervencoes[ii],y=b.intervencoes[ii],key=a.grupo+'#'+ii,z=change.get(key);count++;
  for(const mo of x.meses)MONTHS[mo-1]++;for(const mo of y.meses)MONTHS2[mo-1]++;
  assert.equal(typeof y.texto,'string');assert(y.texto.trim());
  assert.deepEqual(Object.fromEntries(Object.entries(x).filter(([k])=>!['texto','revisao'].includes(k))),Object.fromEntries(Object.entries(y).filter(([k])=>!['texto','revisao'].includes(k))));
  if(!z){assert.equal(x.texto,y.texto,'Texto não autorizado '+key);assert.deepEqual(x.revisao,y.revisao,'Fonte não autorizada '+key);}else{
   assert.equal(x.texto,z.antes);assert.equal(y.texto,z.depois);assert.deepEqual(x.revisao,z.revisao_antes);assert.deepEqual(y.revisao,z.revisao_depois);
   for(const term of protectedWords)if(x.texto.toLowerCase().includes(term.toLowerCase()))assert(y.texto.toLowerCase().includes(term.toLowerCase()),'Segurança perdida '+term+' '+key);
   assert.deepEqual((x.texto.match(/\d+/g)||[]).sort(),(y.texto.match(/\d+/g)||[]).sort(),'Número alterado '+key);
  }
  assert(!/\.\.|\b([\p{L}]{3,})\s+\1\b/iu.test(y.texto),'Repetição '+key);
  if(y.texto.includes(m.clausula_nova))sifito++;
  if(key.startsWith('Nogueira#')&&y.texto.includes('ovelhas pastar'))cobre++;
  if(key==='Amendoeira#2'&&y.texto.includes('animais de pastoreio'))prunus++;
 }
}
assert.deepEqual(MONTHS2,MONTHS,'Contagens mensais mudaram');assert.equal(count,164);assert.equal(sifito,26);assert.equal(cobre,2);assert.equal(prunus,1);
const expectedPlant='1a3050d893630b4f9ecc949255f3948d57067f45fd2fed1b8610fd98fb3d0ddf';
const expectedCal='d63886805448c0d804a872d436e5a532c505620a21338e5466c5adf78f77518e';
for(const [file,expected] of [['plantas.json',expectedPlant],['calendario.json',expectedCal]])assert.equal(sha(sha(fs.readFileSync(file,'utf8'))===expected?fs.readFileSync(file,'utf8'):show('431d6e6',file)),expected,'Ficheiro histórico: '+file);
const historicalSw=/const C=[\"']agenda-v174[\"']/.test(fs.readFileSync('sw.js','utf8'))?fs.readFileSync('sw.js','utf8'):show('431d6e6','sw.js');
assert(historicalSw.includes('agenda-v174'));
if(sha(raw)!==m.output_sha256)assert.equal(sha(show('431d6e6','tratamentos.json')),m.output_sha256,'OUTPUT tratamentos v174');
console.log(`Teste v174 OK: ${count} intervenções, ${change.size} textos alterados, ${sifito} cláusulas SIFITO, ${cobre} notas de cobre, ${prunus} nota de restos de poda`);
