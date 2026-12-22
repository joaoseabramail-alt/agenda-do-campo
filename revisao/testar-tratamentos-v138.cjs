// v138: isolamento histórico e invariantes de vigilância e intervenções preexistentes.
const fs=require('node:fs'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const {make,sha,m}=require('./gerar-tratamentos-v138.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const data=fs.readFileSync('tratamentos.json','utf8'),got=sha(data);
const base=got===m.base_treat_sha256?data:(process.env.AGENDA_V138_BASE?fs.readFileSync(process.env.AGENDA_V138_BASE,'utf8'):show('4f921c8','tratamentos.json'));
assert.equal(sha(base),m.base_treat_sha256);
const output=make(base);assert.equal(sha(output),m.output_treat_sha256);
const published=got===m.output_treat_sha256?output:show('094bc76','tratamentos.json');
assert.equal(sha(published),m.output_treat_sha256,'OUTPUT v138 publicado incorreto');
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_treat_sha256,'Não aplicar segunda vez');fs.writeFileSync('tratamentos.json',output);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_treat_sha256);
const prev=JSON.parse(base),next=JSON.parse(output);
assert.equal(prev.tratamentos.length,next.tratamentos.length);
let added=0;
for(let i=0;i<prev.tratamentos.length;i++){
 const a=prev.tratamentos[i],b=next.tratamentos[i];const old=structuredClone(a),nw=structuredClone(b);
 delete old.intervencoes;delete nw.intervencoes;assert.deepEqual(nw,old,'Vigiar/problemas/especies alterados '+i);
 assert.deepEqual(b.intervencoes.slice(0,a.intervencoes.length),a.intervencoes,'Intervenções antigas alteradas '+i);
 const extra=b.intervencoes.slice(a.intervencoes.length);assert.equal(extra.length,m.novas_intervencoes.some(x=>x.indice===i)?1:0);
 for(const row of extra){added++;assert.equal(row.tipo,'monitorizacao');assert(row.texto.length<=300);assert(!/\b(?:dose|aplicar fungicida|substância ativa)\b/i.test(row.texto));
 assert(row.meses.every(n=>a.vigiar.includes(n)));
 const monthsCovered=new Set(a.intervencoes.filter(iv=>iv.tipo==='monitorizacao').flatMap(iv=>iv.meses));assert(row.meses.every(n=>!monthsCovered.has(n)));
 assert.equal(row.revisao.estado,'parcial');assert(row.revisao.fontes.length>=1);
 }
}
assert.equal(added,12);
assert.equal(sha((()=>{const cur=fs.readFileSync('plantas.json','utf8');return sha(cur)===m.plant_sha256?cur:show('4f921c8','plantas.json');})()),m.plant_sha256);
let cache;if(got===m.base_treat_sha256||got===m.output_treat_sha256)cache=fs.readFileSync('sw.js','utf8');else cache=show('094bc76','sw.js');
assert(cache&&/const C=["']agenda-v138["']/.test(cache));
console.log('Teste v138 OK — 12 monitorizações, vigiar e intervenções anteriores inalterados.');
