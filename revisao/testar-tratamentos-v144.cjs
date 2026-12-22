// v144 — direitos dos avisos específicos, texto comum SIFITO, ausência de perdas de problemas.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-tratamentos-v144.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('tratamentos.json','utf8'),got=sha(raw);
const base=got===m.base_treat_sha256?raw:(process.env.AGENDA_V144_BASE?fs.readFileSync(process.env.AGENDA_V144_BASE,'utf8'):show('5989d30','tratamentos.json'));
assert.equal(sha(base),m.base_treat_sha256,'BASE da v144 errada');assert.equal(m.base,'5989d30');assert.equal(m.cache,'agenda-v144');
const expected=make(base);assert.equal(sha(expected),m.output_treat_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_treat_sha256,'Já aplicada');fs.writeFileSync('tratamentos.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_treat_sha256,'Saída não aplicada');
const before=JSON.parse(base),after=JSON.parse(expected);assert.equal(before.tratamentos.length,58);assert.equal(after.tratamentos.length,58);
const compare=structuredClone(before);
for(const c of m.alteracoes){const a=compare.tratamentos[c.indice].intervencoes[c.intervencao];assert.equal(a.texto,c.antes);a.texto=c.depois;}
for(const x of m.removidas){const a=compare.tratamentos[x.indice].intervencoes[x.intervencao];assert.deepEqual(a,x.obj);compare.tratamentos[x.indice].intervencoes.splice(x.intervencao,1);}
assert.deepEqual(after,compare,'Alterações além dos textos previstos e das duas notas redundantes');
const origCount=before.tratamentos.reduce((x,g)=>x+g.intervencoes.length,0);
const newCount=after.tratamentos.reduce((x,g)=>x+g.intervencoes.length,0);
assert.equal(origCount,166);assert.equal(newCount,164);
const fit=after.tratamentos.flatMap(g=>g.intervencoes.filter(i=>i.tipo==='fitofarmaco'));
assert.equal(fit.length,27);
const suspended=fit.filter(i=>i.meses.length===0);assert.equal(suspended.length,1);assert(/suspens/i.test(suspended[0].texto));
for(const a of fit.filter(i=>i.meses.length)){
 assert.equal(a.texto.split(m.standard).length-1,1,'Cláusula legal não uniforme');
 assert.equal((a.texto.match(/SIFITO/g)||[]).length,1,'SIFITO duplicado');
 for(const token of ['SIFITO','cultura','problema','tipo de utilizador','rótulo','época','intervalo de segurança'])assert(a.texto.includes(token),token);
}
const select=(n)=>after.tratamentos.find(g=>g.grupo===n).intervencoes;
const fittext=(name)=>select(name).filter(x=>x.tipo==='fitofarmaco').map(x=>x.texto).join(' ');
for(const [name,needle] of [
 ['Buxo','fase larvar'],['Extremosa','ao ar livre'],['Nogueira','Bacteriose e antracnose'],
 ['Pessegueiro e nectarina','pessegueiro ou a nectarina'],['Amendoeira','crivado é uma doença distinta'],
 ['Nogueira','floração feminina'],['Couves e brócolos','espécie de couve']
])assert(fittext(name).toLowerCase().includes(needle.toLowerCase()),'Aviso perdido: '+name+' '+needle);
// Monitorizações/culturais descrevem os problemas; não podem desaparecer da lista ao remover a nota duplicada.
function norm(x){return x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
for(const [grupo,meses] of [['Camélia e azálea',[3,4,5,6,7,8,9,10]],['Hortênsia',[4,5,6,7,8,9,10]],['Quaresmeira',[4,5,6,7,8,9,10]],['Mirtilo',[3,4,5,6,7,8,9,10]]]){
 const g=after.tratamentos.find(x=>x.grupo===grupo);
 for(const mes of meses){const on=g.intervencoes.filter(i=>i.meses.includes(mes)),visible=on.map(i=>i.texto).join(' ')+(on.some(i=>i.tipo==='monitorizacao')?'':' '+g.problemas);
  for(const word of grupo==='Hortênsia'?['clorose','oidio']:grupo==='Camélia e azálea'?['cochonilha','clorose']:grupo==='Quaresmeira'?['acaros','cochonilha']:['clorose','podridao radicular'])assert(norm(visible).includes(norm(word)),grupo+' '+mes+' '+word);
 }
}
// Global: no loss of problem words relative to baseline in each month, even with text revisions.
for(let idx=0;idx<58;idx++){
 const a=before.tratamentos[idx],b=after.tratamentos[idx];assert.deepEqual(b.vigiar,a.vigiar);assert.deepEqual(b.problemas,a.problemas);
 for(const month of a.vigiar){
  const render=g=>{const active=g.intervencoes.filter(i=>i.meses.includes(month));return active.map(i=>i.texto).join(' ')+(active.some(i=>i.tipo==='monitorizacao')?'':' '+g.problemas);};
  const pre=norm(render(a)),post=norm(render(b));
  for(const term of (a.problemas||'').split(/[,;]/).map(x=>x.trim()).filter(Boolean))if(pre.includes(norm(term)))assert(post.includes(norm(term)),'Perda de problema '+b.grupo+' '+month+' '+term);
 }
}
assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.plant_sha256);
const sw=got===m.base_treat_sha256||got===m.output_treat_sha256?fs.readFileSync('sw.js','utf8'):(()=>{const revs=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');return revs.map(r=>show(r,'sw.js')).find(x=>/const C=["']agenda-v144["']/.test(x))})();
assert(sw&&/const C=["']agenda-v144["']/.test(sw),'Cache v144 incorreta');
console.log('Teste v144 OK: 26 cláusulas legais; 2 duplicações removidas; 58 grupos sem perdas de problemas existentes.');
