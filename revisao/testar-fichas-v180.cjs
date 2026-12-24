const fs=require('node:fs');
const path=require('node:path');
const cp=require('node:child_process');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v180.json');
const sha=s=>crypto.createHash('sha256').update(s,'utf8').digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:20000000});
const opts=new Set(process.argv.slice(2));
const applying=opts.has('--aplicar'),verifying=opts.has('--verificar'),manifestOnly=opts.has('--manifest-only');
assert(!(applying&&verifying),'Escolher --aplicar ou --verificar');
assert.equal(m.base_commit,'ee186bf');assert.equal(m.cache,'agenda-v180');
assert.equal(m.alteracoes_plantas.length,2);assert.equal(m.alteracoes_tratamentos.length,1);
assert.equal(m.alteracoes_tratamentos[0].grupo,'Alface, acelga e espinafre');
assert.equal(m.alteracoes_tratamentos[0].indice,0);
for(const f of ['plantas.json','tratamentos.json','calendario.json'])assert.match(m.base_sha256[f],/^[a-f0-9]{64}$/);
const expected=m.output_sha256;
if(expected!==null){
 assert.equal(typeof expected,'object');
 for(const f of ['plantas.json','tratamentos.json'])assert.match(expected[f],/^[a-f0-9]{64}$/);
}else assert(applying||manifestOnly,'output_sha256 null só é permitido durante --aplicar (ou verificação estrutural --manifest-only)');
for(const a of m.alteracoes_plantas){
 assert(a.antes!==a.depois);assert(a.depois.length>0&&a.depois.length<=260);
 assert(a.fonte_nova.url.startsWith('https://www.merckvetmanual.com/'));
 assert(a.fonte_nova.sustenta.includes('texto'));
 assert(a.depois.includes('cavalos'));
 assert(a.depois.includes('gatos'));
}
const tc=m.alteracoes_tratamentos[0];
assert(tc.acrescentar_ao_fim.includes('metaldeído'));
assert(tc.acrescentar_ao_fim.includes('cães'));
assert(tc.acrescentar_ao_fim.includes('gatos'));
assert(tc.fonte_nova.url.startsWith('https://www.merckvetmanual.com/'));
if(manifestOnly){console.log('Teste v180 OK (manifesto real): 2 avisos, 1 intervenção, URLs, estrutura e limites');process.exit(0)}
const read=f=>fs.readFileSync(f,'utf8');
const local={};for(const f of ['plantas.json','tratamentos.json','calendario.json'])local[f]=read(f);
const base={};
for(const f of Object.keys(local)){
 const raw=local[f];base[f]=sha(raw)===m.base_sha256[f]?raw:show(m.base_commit,f);
 assert.equal(sha(base[f]),m.base_sha256[f],'BASE integral divergente: '+f);
}
const oldPlants=JSON.parse(base['plantas.json']),plants=JSON.parse(base['plantas.json']);
const oldTreat=JSON.parse(base['tratamentos.json']),treat=JSON.parse(base['tratamentos.json']);
assert.equal(plants.plantas.length,161);assert.equal(treat.tratamentos.length,58);
for(const a of m.alteracoes_plantas){
 const p=plants.plantas.find(x=>x.nome===a.nome);assert(p,'Planta não encontrada: '+a.nome);
 assert.equal(p.toxicidade,a.antes,'Aviso original alterado: '+a.nome);
 p.toxicidade=a.depois;
 const rev=p.revisao.toxicidade;
 assert(rev.fontes.some(f=>f.url.includes('aspca.org')||f.url.includes('ncsu.edu')));
 assert(!rev.fontes.some(f=>f.url===a.fonte_nova.url),'Fonte duplicada: '+a.nome);
 rev.fontes.push(a.fonte_nova);rev.data_revisao='2026-12-24';
}
const group=treat.tratamentos.find(g=>g.grupo===tc.grupo);assert(group);
const intervention=group.intervencoes[tc.indice];assert.equal(intervention.tipo,tc.tipo);
assert(intervention.texto.startsWith(tc.trecho_original),'Texto anterior de lesmas divergente');
assert(!intervention.texto.includes(tc.acrescentar_ao_fim),'Cláusula já presente');
intervention.texto+=tc.acrescentar_ao_fim;
const rv=intervention.revisao;assert(!rv.fontes.some(f=>f.url===tc.fonte_nova.url));
rv.fontes.push(tc.fonte_nova);rv.data_revisao='2026-12-24';
const result={'plantas.json':JSON.stringify(plants,null,1)+'\n','tratamentos.json':JSON.stringify(treat,null,1)+'\n'};
const hashes=Object.fromEntries(Object.entries(result).map(([f,v])=>[f,sha(v)]));
// Auditoria de alterações: os únicos campos modificados são o texto, as fontes e a data da revisão dos 3 alvos.
const originalPlants=JSON.parse(base['plantas.json']);const alteredNames=new Set(m.alteracoes_plantas.map(a=>a.nome));
for(let i=0;i<plants.plantas.length;i++){
 const a=originalPlants.plantas[i],b=plants.plantas[i];
 if(!alteredNames.has(a.nome)){assert.deepEqual(a,b,'Alteração não autorizada: '+a.nome);continue}
 const ac=structuredClone(a),bc=structuredClone(b);
 delete ac.toxicidade;delete bc.toxicidade;
 const ra=ac.revisao.toxicidade,rb=bc.revisao.toxicidade;
 assert.deepEqual(rb.fontes.slice(0,ra.fontes.length),ra.fontes,'Fonte anterior perdida: '+a.nome);
 rb.fontes=ra.fontes;rb.data_revisao=ra.data_revisao;
 assert.deepEqual(ac,bc,'Campo alheio alterado: '+a.nome);
}
for(let gi=0;gi<oldTreat.tratamentos.length;gi++){
 const ga=oldTreat.tratamentos[gi],gb=treat.tratamentos[gi];assert.equal(ga.grupo,gb.grupo);
 for(let ii=0;ii<ga.intervencoes.length;ii++){
  const a=ga.intervencoes[ii],b=gb.intervencoes[ii];
  if(ga.grupo!==tc.grupo||ii!==tc.indice){assert.deepEqual(a,b,'Intervenção alheia alterada: '+ga.grupo+'/'+ii);continue}
  const ac=structuredClone(a),bc=structuredClone(b);bc.texto=ac.texto;
  const ar=ac.revisao,br=bc.revisao;
  assert.deepEqual(br.fontes.slice(0,ar.fontes.length),ar.fontes);
  br.fontes=ar.fontes;br.data_revisao=ar.data_revisao;
  assert.deepEqual(ac,bc,'Intervenção alterada fora de texto/fontes/data');
 }
}
assert.equal(sha(local['calendario.json']),m.base_sha256['calendario.json'],'calendario.json alterado na árvore de trabalho');
if(verifying){
 assert(expected!==null,'Não é possível verificar hashes enquanto output_sha256 for null');
 for(const f of Object.keys(result))assert.equal(sha(local[f]),expected[f],'Saída local divergente: '+f);
 assert(read('sw.js').includes('agenda-v180'),'Cache v180 em falta');
}
if(!applying&& !verifying){
 assert(expected!==null,'Para gerar os ficheiros com SHA nulo, use --aplicar');
 for(const f of Object.keys(result))assert.equal(sha(result[f]),expected[f],'SHA declarado não corresponde ao cálculo: '+f);
}
if(applying){
 for(const f of Object.keys(result))assert.equal(sha(local[f]),m.base_sha256[f],'--aplicar exige árvore base '+m.base_commit+' para '+f);
 if(expected!==null)for(const f of Object.keys(result))assert.equal(hashes[f],expected[f],'SHA esperado divergente: '+f);
 for(const f of Object.keys(result))fs.writeFileSync(f,result[f],'utf8');
}
for(const [f,h] of Object.entries(hashes))console.log('SHA-256 '+f+': '+h);
console.log('Teste v180 OK: dois avisos, um tratamento, dados restantes e meses preservados');
