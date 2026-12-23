const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {sha,make,m}=require('./gerar-fichas-v160.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const rp=fs.readFileSync('plantas.json','utf8');const base=sha(rp)===m.base_sha256?rp:(process.env.AGENDA_V160_BASE?fs.readFileSync(process.env.AGENDA_V160_BASE,'utf8'):show('556476b','plantas.json'));
const out=make(base);
if(process.argv.includes('--aplicar')){assert.equal(sha(rp),m.base_sha256);fs.writeFileSync('plantas.json',out);}
if(process.argv.includes('--verificar'))assert.equal(sha(rp),m.output_sha256);
const sw=fs.readFileSync('sw.js','utf8');const historicSw=/const C=["']agenda-v160["']/.test(sw)?sw:show('80ac098','sw.js');
assert(/const C=["']agenda-v160["']/.test(historicSw),'Cache histórica v160');
if(sha(rp)!==m.output_sha256)assert.equal(sha(show('80ac098','plantas.json')),m.output_sha256,'OUTPUT plantas v160');
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.treat_sha256);
const a=JSON.parse(base),b=JSON.parse(out),ids=new Set(m.alteracoes.map(x=>x.id));let count=0;
for(let i=0;i<a.plantas.length;i++){const x=structuredClone(a.plantas[i]),y=structuredClone(b.plantas[i]);assert.equal(x.id,y.id);if(x.propagacao?.alporquia?.meses?.length)count++;
 if(ids.has(x.id)){assert.equal(y.propagacao.alporquia.nota,m.alteracoes.find(z=>z.id===x.id).depois);assert(y.propagacao.alporquia.nota.length<=260);assert(!/\.\.|\b(\w{3,})\s+\1\b/iu.test(y.propagacao.alporquia.nota));delete x.propagacao.alporquia.nota;delete y.propagacao.alporquia.nota;}
 assert.deepEqual(y,x,'Mudança fora da nota de alporquia: '+x.id);}
assert.equal(count,80);
for(const id of m.favoraveis){const t=b.plantas.find(x=>x.id===id).propagacao.alporquia.nota;assert(/corte|anel de casca|ferida/iu.test(t),'Sem corte: '+id);assert(/musgo húmido/iu.test(t),'Sem musgo: '+id);assert(/plástico/iu.test(t),'Sem proteção: '+id);assert(/raíz|raízes/iu.test(t),'Sem enraizamento: '+id);}
const text=id=>b.plantas.find(x=>x.id===id).propagacao.alporquia.nota;
for(const [id,words] of Object.entries({cerejeira_brava:['enxertia','borbulhia','tenras','difícil'],azevinho:['semilenhosas','lenhosas','calor de fundo'],tomilho:['basais'],mirtilo:['fim da primavera','início do verão'],buxo:['substrato drenante'],tilia:['sementeira'],loendro:['Use luvas','tóxica']}))for(const w of words)assert(text(id).includes(w),id+': falta '+w);
for(const cat of ['estacas','sementeira','enxertia','alporquia','divisao'])for(let month=1;month<=12;month++)assert.equal(a.plantas.filter(p=>p.propagacao?.[cat]?.meses?.includes(month)).length,b.plantas.filter(p=>p.propagacao?.[cat]?.meses?.includes(month)).length,cat+'/'+month);
console.log('Teste v160 OK: 80 entradas, '+ids.size+' notas alteradas; dados restantes e contagens intactos');
