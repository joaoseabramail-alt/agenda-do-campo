// v140: auditoria do texto realmente visível, históricos e imutabilidade.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-tratamentos-v140.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const data=fs.readFileSync('tratamentos.json','utf8'),got=sha(data);
const original=got===m.base_treat_sha256?data:(process.env.AGENDA_V140_BASE?fs.readFileSync(process.env.AGENDA_V140_BASE,'utf8'):show('6668493','tratamentos.json'));
assert.equal(sha(original),m.base_treat_sha256,'BASE v140 incorreta');assert.equal(m.base,'6668493');assert.equal(m.cache,'agenda-v140');
const expected=make(original);assert.equal(sha(expected),m.output_treat_sha256,'SHA de saída');
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_treat_sha256);fs.writeFileSync('tratamentos.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_treat_sha256);
const prev=JSON.parse(original),next=JSON.parse(expected);assert.equal(prev.tratamentos.length,next.tratamentos.length);
assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.plant_sha256);assert(!/agenda-v139/.test(fs.readFileSync('sw.js','utf8')));
let sw;if(got===m.base_treat_sha256||got===m.output_treat_sha256)sw=fs.readFileSync('sw.js','utf8');else{const versions=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');sw=versions.map(c=>show(c,'sw.js')).find(x=>/const C=['"]agenda-v140['"]/.test(x));}assert(sw&&/const C=['"]agenda-v140['"]/.test(sw));
for(let idx=0;idx<prev.tratamentos.length;idx++){
 const a=prev.tratamentos[idx],b=next.tratamentos[idx],update=m.grupos.find(r=>r.indice===idx);
 for(const field of ['grupo','especies','problemas','vigiar'])assert.deepEqual(a[field],b[field],field+' '+a.grupo);
 assert.deepEqual(b.intervencoes.slice(0,a.intervencoes.length),a.intervencoes,'Alteração de intervenção antiga em '+a.grupo);
 if(!update){assert.equal(b.intervencoes.length,a.intervencoes.length);continue;}
 assert.equal(b.intervencoes.length,a.intervencoes.length+1);assert.deepEqual(b.intervencoes.at(-1),update.nova);
 assert(b.intervencoes.at(-1).texto.length<=300);
 const words=m.tokens[a.grupo];assert(words&&words.length);
 for(const month of a.vigiar){
  // index.html: quando há monitorizacao, mostra os textos dessas monitorizações e suprime t.problemas.
  const rendered=b.intervencoes.filter(i=>i.tipo==='monitorizacao'&&i.meses.includes(month)).map(i=>i.texto).join(' ')
   .normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s-]/g,'');
  for(const word of words){const norm=word.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s-]/g,'');assert(rendered.includes(norm),'Omitido '+word+' em '+a.grupo+' mês '+month);}
 }
}
assert.equal(m.grupos.length,13);console.log('Teste v140 OK: todos os problemas nomeados em cada mês de vigiar dos 13 grupos; 13 intervenções acrescentadas; anteriores e calendários preservados.');
