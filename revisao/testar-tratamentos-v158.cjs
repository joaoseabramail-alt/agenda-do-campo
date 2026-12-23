// v158: teste estrito de texto, números, cláusulas legais e dados estruturais.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-tratamentos-v158.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('tratamentos.json','utf8'),got=sha(raw);
const base=got===m.base_treat_sha256?raw:(process.env.AGENDA_V158_BASE?fs.readFileSync(process.env.AGENDA_V158_BASE,'utf8'):show('d1729f3','tratamentos.json'));
assert.equal(sha(base),m.base_treat_sha256);
const expected=make(base);assert.equal(sha(expected),m.output_treat_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_treat_sha256);fs.writeFileSync('tratamentos.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_treat_sha256);
assert.equal(sha(show('40a84e4','plantas.json')),m.plant_sha256);
const historical=got===m.output_treat_sha256 || got===m.base_treat_sha256 ? fs.readFileSync('sw.js','utf8') : show('40a84e4','sw.js');
assert(/const C=["']agenda-v158["']/.test(historical));
if(got!==m.output_treat_sha256)assert.equal(sha(show('40a84e4','tratamentos.json')),m.output_treat_sha256,'OUTPUT publicado v158 incorreto');
const a=JSON.parse(base),b=JSON.parse(expected),LEGAL='Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.';
const nums=s=>(s.match(/\d+/g)||[]).sort();
const changed=new Set(m.alteracoes.map(x=>x.grupo+'|'+x.indice));assert.equal(changed.size,m.alteracoes.length);
assert.equal(a.tratamentos.length,58);assert.equal(b.tratamentos.length,58);
let count=0;
for(let gi=0;gi<a.tratamentos.length;gi++){
 const old=a.tratamentos[gi],now=b.tratamentos[gi];assert.equal(old.grupo,now.grupo);
 assert.equal(old.intervencoes.length,now.intervencoes.length);
 assert.deepEqual(Object.fromEntries(Object.entries(old).filter(([k])=>k!=='intervencoes')),Object.fromEntries(Object.entries(now).filter(([k])=>k!=='intervencoes')));
 for(let ii=0;ii<old.intervencoes.length;ii++){
  const x=old.intervencoes[ii],y=now.intervencoes[ii],key=old.grupo+'|'+ii;count++;
  assert.deepEqual(Object.fromEntries(Object.entries(x).filter(([k])=>k!=='texto')),Object.fromEntries(Object.entries(y).filter(([k])=>k!=='texto')),'Mudança estruturada '+key);
  assert.deepEqual(nums(x.texto),nums(y.texto),'Número alterado '+key);
  assert.equal(x.texto.includes(LEGAL),y.texto.includes(LEGAL),'SIFITO '+key);
  for(const term of ['obrigatório','obrigatória','proibido','proibida','não autorizado','não autorizada'])if(x.texto.toLowerCase().includes(term))assert(y.texto.toLowerCase().includes(term),'Obrigação perdida '+term+' '+key);
  assert(!/\.\.|\b(\w{3,})\s+\1\b/i.test(y.texto),'Palavra ou pontuação duplicada '+key);
  if(!changed.has(key))assert.equal(x.texto,y.texto,'Texto não autorizado '+key);
 }
}
assert.equal(count,164);
assert.equal(b.tratamentos.flatMap(g=>g.intervencoes).filter(x=>x.texto.includes(LEGAL)).length,26);
const get=(g,i)=>b.tratamentos.find(x=>x.grupo===g).intervencoes[i].texto;
const nem=get('Pinheiro-manso e pinheiro-bravo',3);
for(const v of ['é obrigatório abater','eliminar os restos','É obrigatória a comunicação prévia','MADC','DL 95/2011','ICNF','exceções','zona tampão'])assert(nem.includes(v),'Nemátodo '+v);
for(const [g,i,t] of [['Ameixeira e damasqueiro',0,'até à queda das pétalas'],['Pessegueiro e nectarina',0,'primeiros sinais de inchamento e abertura'],['Pessegueiro e nectarina',0,'ataques anteriores'],['Roseira',1,'sensíveis'],['Amendoeira',0,'variedades sensíveis'],['Videira e uva de mesa',0,'risco desta parcela'],['Couves e brócolos',0,'depende da praga'],['Macieira e pereira',1,'variedades sensíveis'],['Diospireiro',1,'menos tempo']])assert(get(g,i).includes(t),'Condição perdida '+g+' '+t);
console.log('Teste v158 OK: '+m.alteracoes.length+' textos, 164 intervenções, 26 cláusulas legais');
