const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {hash,generate,m}=require('./gerar-fichas-v169.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const live=fs.readFileSync('plantas.json','utf8');const base=hash(live)===m.base_sha256?live:(process.env.AGENDA_V169_BASE?fs.readFileSync(process.env.AGENDA_V169_BASE,'utf8'):show('d58ef81','plantas.json'));
const output=generate(base);const old=JSON.parse(base),next=JSON.parse(output),oldMap=new Map(old.plantas.map(x=>[x.id,x]));
if(process.argv.includes('--aplicar')){assert.equal(hash(live),m.base_sha256,'--aplicar exige BASE v168');fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar'))assert.equal(hash(fs.readFileSync('plantas.json','utf8')),m.output_sha256,'OUTPUT plantas diferente');
assert.equal(next.plantas.length,161);const counts={parcial:0,confirmado:0,provisorio:0,suspenso:0};
const digits=s=>[...String(s).matchAll(/\d+(?:[.,–/-]\d+)*/g)].map(x=>x[0]).sort();
const changesById=new Map();for(const q of m.alteracoes_texto){assert(/^(?:notas\.(?:plantar|sem)\.\d+|propagacao\.enxertia\.nota|nota_variedade)$/.test(q.campo),'campo textual não autorizado');const a=changesById.get(q.id)||[];a.push(q);changesById.set(q.id,a);assert.deepEqual(digits(q.antes),digits(q.depois),'Números perdidos em '+q.id+'/'+q.campo);}
const newId=new Set(m.novos_avisos.map(x=>x.id));assert.equal(newId.size,m.novos_avisos.length);
for(const p of next.plantas){let orig=structuredClone(oldMap.get(p.id));assert(orig);let actual=structuredClone(p);if(newId.has(p.id)){assert.equal(orig.toxicidade,null);assert.equal(orig.revisao.toxicidade.estado,'provisorio');assert.equal(p.revisao.toxicidade.estado,'parcial');assert(p.toxicidade&&p.toxicidade.length<=220);const rev=p.revisao.toxicidade;assert(rev.fontes.length&&rev.fontes.every(f=>f.titulo&&f.url&&f.seccao&&f.sustenta.includes('texto')));actual.toxicidade=null;actual.revisao.toxicidade=orig.revisao.toxicidade;}else{assert.equal(p.toxicidade,orig.toxicidade);assert.deepEqual(p.revisao.toxicidade,orig.revisao.toxicidade);}for(const q of changesById.get(p.id)||[]){let h=actual;for(const k of q.campo.split('.').slice(0,-1))h=h[k];const k=q.campo.split('.').at(-1);assert.equal(h[k],q.depois);h[k]=q.antes;}
assert.deepEqual(actual,orig,'Mudanças fora de toxicidade / texto aprovado: '+p.id);const s=p.toxicidade;if(typeof s==='string'){assert(!s.includes('..'));assert(!/\b(?:não é tóxica|o variedade|do mistura)\b/i.test(s));}counts[p.revisao.toxicidade.estado]++;}
assert.equal(counts.parcial,36+m.novos_avisos.length);assert.equal(counts.provisorio,101-m.novos_avisos.length);assert.equal(counts.confirmado,24);assert.equal(counts.suspenso,0);
assert.equal(hash(fs.readFileSync('tratamentos.json','utf8')),'585a81aeff7d9aa4a8a05c0ee204ef303ab2881b783616e5dbe5cb257478bfb0');
assert.equal(hash(fs.readFileSync('calendario.json','utf8')),'d63886805448c0d804a872d436e5a532c505620a21338e5466c5adf78f77518e');assert(fs.readFileSync('sw.js','utf8').includes('agenda-v169'));
// Comparação estrutural integral após restaurar os únicos campos autorizados comprova a igualdade de todos os calendários.
console.log('Teste v169 OK: '+m.novos_avisos.length+' avisos novos, '+m.alteracoes_texto.length+' textos, meses e restantes dados intactos.');
