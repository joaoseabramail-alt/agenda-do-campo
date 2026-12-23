// v157 — preservação estrutural, cláusula legal, dados históricos e números.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-tratamentos-v157.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('tratamentos.json','utf8'),got=sha(raw);
const base=got===m.base_treat_sha256?raw:(process.env.AGENDA_V157_BASE?fs.readFileSync(process.env.AGENDA_V157_BASE,'utf8'):show('1a3cfa4','tratamentos.json'));
assert.equal(sha(base),m.base_treat_sha256);assert.equal(m.base,'1a3cfa4');assert.equal(m.cache,'agenda-v157');
const expected=make(base);assert.equal(sha(expected),m.output_treat_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_treat_sha256,'Já aplicada');fs.writeFileSync('tratamentos.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_treat_sha256);
assert.equal(sha((()=>{const cur=fs.readFileSync('plantas.json','utf8');return sha(cur)===m.plant_sha256?cur:show('1a3cfa4','plantas.json');})()),m.plant_sha256,'plantas.json histórico diverge');
const sw=(got===m.output_treat_sha256||got===m.base_treat_sha256)?fs.readFileSync('sw.js','utf8'):show('d1729f3','sw.js');assert(/const C=["']agenda-v157["']/.test(sw),'Cache histórica v157 incorreta');
const old=JSON.parse(base),next=JSON.parse(expected);
assert.equal(old.tratamentos.length,next.tratamentos.length);
const LEGAL='Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.';
const numbers=s=>(s.match(/\d+/g)||[]).sort();
const changed=new Set(m.alteracoes.map(a=>a.grupo+'|'+a.indice));assert.equal(changed.size,m.alteracoes.length);
let count=0;
for(let gi=0;gi<old.tratamentos.length;gi++){
 const o=old.tratamentos[gi],n=next.tratamentos[gi];assert.equal(o.grupo,n.grupo);assert.deepEqual(o.especies,n.especies);assert.deepEqual(o.vigiar,n.vigiar);assert.equal(o.problemas,n.problemas);assert.equal(o.intervencoes.length,n.intervencoes.length);count+=n.intervencoes.length;
 for(let ii=0;ii<o.intervencoes.length;ii++){
  const a=o.intervencoes[ii],b=n.intervencoes[ii],key=o.grupo+'|'+ii;
  const x={...a},y={...b};delete x.texto;delete y.texto;assert.deepEqual(y,x,'Mudança fora do texto '+key);
  assert.deepEqual(numbers(b.texto),numbers(a.texto),'Número alterado '+key);
  assert.equal(a.texto.includes(LEGAL),b.texto.includes(LEGAL),'SIFITO alterado '+key);
  assert(!b.texto.includes('..'),'Pontuação dupla '+key);
  if(!changed.has(key))assert.equal(a.texto,b.texto,'Mudança não autorizada '+key);
 }
}
assert.equal(count,164);assert.equal(m.intervencoes_antes,164);assert.equal(m.intervencoes_depois,164);
assert.equal(next.tratamentos.flatMap(g=>g.intervencoes).filter(x=>x.texto.includes(LEGAL)).length,26);
const f=next.tratamentos.find(g=>g.grupo==='Figueira').intervencoes.find(x=>x.tipo==='fitofarmaco');assert(!f.texto.includes(LEGAL));
const n=next.tratamentos.find(g=>g.grupo==='Pinheiro-manso e pinheiro-bravo').intervencoes.find(x=>x.texto.startsWith('Nemátodo:')).texto;
for(const x of ['ICNF','MADC','DL 95/2011','6.º','11.º','exceções','zona tampão'])assert(n.includes(x),'Falta obrigação: '+x);
console.log('Teste v157 OK:',m.alteracoes.length,'textos; 164 intervenções; 26 cláusulas legais preservadas');
