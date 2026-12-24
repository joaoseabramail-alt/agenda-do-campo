const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-tratamentos-v175.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('tratamentos.json','utf8'),current=sha(raw);
const base=current===m.base_sha256?raw:(process.env.AGENDA_V175_BASE?fs.readFileSync(process.env.AGENDA_V175_BASE,'utf8'):show('431d6e6','tratamentos.json'));
assert.equal(sha(base),m.base_sha256,'BASE deve ser a v174 publicada em 431d6e6');
const output=make(base);assert.equal(sha(output),m.output_sha256);
if(process.argv.includes('--aplicar')){assert.equal(current,m.base_sha256,'--aplicar exige tratamentos.json v174');fs.writeFileSync('tratamentos.json',output);}
if(process.argv.includes('--verificar'))assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.output_sha256);
const old=JSON.parse(base),next=JSON.parse(output);
assert.equal(old.tratamentos.length,58);assert.equal(next.tratamentos.length,58);
const changes=new Map(m.alteracoes.map(a=>[`${a.grupo}#${a.indice}`,a]));assert.equal(changes.size,26);
let count=0,active=0,suspended=0,changed=0;
const counts=()=>Array.from({length:12},()=>0),aCounts=counts(),bCounts=counts();
const safety=['luvas','abelhas','crianças','animais','rótulo','SIFITO','intervalo de segurança','ovelhas','ICNF','MADC','obrigatório','proibido'];
for(let gi=0;gi<58;gi++){
 const a=old.tratamentos[gi],b=next.tratamentos[gi];assert.equal(a.grupo,b.grupo);assert.equal(a.intervencoes.length,b.intervencoes.length);
 for(const field of Object.keys(a))if(field!=='intervencoes')assert.deepEqual(a[field],b[field],`${a.grupo}/${field}`);
 for(let ii=0;ii<a.intervencoes.length;ii++){
  const x=a.intervencoes[ii],y=b.intervencoes[ii],key=`${a.grupo}#${ii}`,z=changes.get(key);count++;
  for(const mon of x.meses)aCounts[mon-1]++;for(const mon of y.meses)bCounts[mon-1]++;
  assert.equal(typeof y.texto,'string',key);assert(y.texto.trim(),key);
  for(const field of Object.keys(x))if(!['texto','revisao'].includes(field))assert.deepEqual(x[field],y[field],`${key}/${field}`);
  if(z){changed++;assert.equal(x.texto,z.antes);assert.equal(y.texto,z.depois);assert.deepEqual(x.revisao,z.revisao_antes);assert.deepEqual(y.revisao,z.revisao_depois);
   for(const w of safety)if(x.texto.toLowerCase().includes(w.toLowerCase()))assert(y.texto.toLowerCase().includes(w.toLowerCase()),`${key}: perdeu segurança ${w}`);
   assert.deepEqual((x.texto.match(/\d+/g)||[]).sort(),(y.texto.match(/\d+/g)||[]).sort(),`${key}: números alterados`);
   assert.equal(y.texto,x.texto+m.clausula_polinizadores,`${key}: texto de base modificado`);
   assert(y.revisao.fontes.some(s=>s.url===m.fontes_novas[0].url&&s.sustenta.includes('texto')));
   assert(y.revisao.fontes.some(s=>s.url===m.fontes_novas[1].url&&s.sustenta.includes('texto')));
  }else{assert.equal(x.texto,y.texto,`${key}: texto não autorizado`);assert.deepEqual(x.revisao,y.revisao,`${key}: fonte não autorizada`);}
  assert(!/\.\.|\b([\p{L}]{3,})\s+\1\b/iu.test(y.texto),`Repetição: ${key}`);
  if(y.tipo==='fitofarmaco'&&y.meses.length){active++;assert(y.texto.includes(m.clausula_polinizadores),`Falta aviso polinizadores em ${key}`);}
  if(y.tipo==='fitofarmaco'&&!y.meses.length){suspended++;assert.equal(x.texto,y.texto);}
 }
}
assert.deepEqual(aCounts,bCounts);assert.equal(count,164);assert.equal(changed,26);assert.equal(active,26);assert.equal(suspended,1);
// Em testes históricos, consultar sempre os QUATRO ficheiros do commit próprio.
for(const [file,expected] of [['plantas.json',m.plant_sha256],['calendario.json',m.cal_sha256]]){
 const local=fs.readFileSync(file,'utf8');const historical=sha(local)===expected?local:show('431d6e6',file);
 assert.equal(sha(historical),expected,'SHA histórico '+file);
}
const sw=fs.readFileSync('sw.js','utf8');
if(process.argv.includes('--verificar'))assert(sw.includes('agenda-v175'),'Cache agenda-v175');
console.log(`Teste v175 OK: ${count} intervenções, ${changed} textos, ${active} cláusulas, meses e segurança preservados`);
