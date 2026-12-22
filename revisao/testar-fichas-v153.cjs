// v153 — reprodução histórica, alterações autorizadas, avisos e períodos inalterados.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-fichas-v153.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const base=got===m.base_plant_sha256?raw:(process.env.AGENDA_V153_BASE?fs.readFileSync(process.env.AGENDA_V153_BASE,'utf8'):show('502c2c8','plantas.json'));
assert.equal(sha(base),m.base_plant_sha256);assert.equal(m.base,'502c2c8');assert.equal(m.cache,'agenda-v153');
const expected=make(base);
if(got!==m.base_plant_sha256&&got!==m.output_plant_sha256)assert.equal(sha(show('2539d3f','plantas.json')),m.output_plant_sha256,'OUTPUT v153 publicado');
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256,'Já aplicada ou BASE incorreta');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256);
const sw=fs.readFileSync('sw.js','utf8');const current=/const C=["']agenda-v153["']/.test(sw);
if(!current)assert(/const C=["']agenda-v153["']/.test(show('2539d3f','sw.js')),'Cache histórica v153 incorreta');
const before=JSON.parse(base),after=JSON.parse(expected),orig=new Map(before.plantas.map(p=>[p.id,p]));
for(const p of after.plantas){const q=orig.get(p.id);assert(q);const c=structuredClone(p);for(const ch of m.alteracoes.filter(c=>c.id===p.id)){let x=c;for(const k of ch.caminho.slice(0,-1))x=x[k];const k=ch.caminho.at(-1);if(ch.existe_antes===false)delete x[k];else x[k]=ch.antes;}assert.deepEqual(c,q,'Alteração não autorizada: '+p.id);}
const pick=id=>after.plantas.find(p=>p.id===id);
for(const id of ['buxo','jasmim'])assert.equal(pick(id).notas.estacas['6'],'');
assert(/desidratação/.test(pick('goji').propagacao.estacas.nota));assert(!/conservar a variedade/.test(pick('goji').propagacao.estacas.nota));
assert(/humidade controlada/.test(pick('ameixeira_jardim').propagacao.estacas.nota));
const divs=['espargo','crisantemo','jacinto','tulipa','narciso','framboeseira','suculentas','glicinia','morangueiro','choupo_branco','choupo_tremedor','sorveira','ulmeiro'];
for(const id of divs){const p=pick(id),q=orig.get(id);assert(p.divisao[0].metodo.length<=220,id);assert(!p.divisao[0].metodo.endsWith('.'),id);assert.deepEqual(p.divisao.map(x=>x.meses),q.divisao.map(x=>x.meses));assert(p.revisao.divisao.fontes.length);}
const es=['extremosa','hibisco','lucia_lima','vidoeiro','amieiro','arvore_ferro','aveleira','cornus_kousa','freixo','nespereira','olaia','pilriteiro','stewartia','tilia','medronheiro'];
for(const id of es){const p=pick(id);assert(p.propagacao.estacas.nota&&p.propagacao.estacas.nota.length<=180,id);assert(p.revisao['propagacao.estacas'].fontes.length,id);}
assert.equal(pick('hamamelis').propagacao.estacas.nota,orig.get('hamamelis').propagacao.estacas.nota);
for(const p of after.plantas){const q=orig.get(p.id);assert.deepEqual(p.notas?.colheita,q.notas?.colheita);assert.deepEqual(p.poda,q.poda);assert.deepEqual(p.plantacao,q.plantacao);assert.deepEqual(p.colheita,q.colheita);for(const k of ['sementeira','estacas','alporquia','enxertia','divisao'])assert.deepEqual(p.propagacao?.[k]?.meses,q.propagacao?.[k]?.meses,p.id+'/'+k);assert.deepEqual(p.divisao?.map(d=>d.meses),q.divisao?.map(d=>d.meses));for(const key of Object.keys(p.revisao))assert.equal(p.revisao[key].estado,q.revisao[key].estado);}
for(const p of after.plantas){for(const d of p.divisao||[])for(const m of d.meses)assert(!/\.\./.test(d.metodo+'.'),p.id+'/'+m);for(const k of ['estacas','enxertia','sementeira','alporquia']){const t=p.propagacao?.[k];if(!t?.meses)continue;for(const month of t.meses){const short=k==='sementeira'?'sem':k==='enxertia'?'enx':k==='alporquia'?'alp':'estacas';const combined=[p.notas?.[short]?.[String(month)]||'',t.nota||'',p.metodo_recomendado?.includes(k)?'Método recomendado para manter a variedade.':'',p.metodo_recomendado?.includes(k)?p.nota_variedade||'':''].filter(Boolean).join(' ');assert(!/\.\./.test(combined),p.id+'/'+k+'/'+month);}}}
assert.equal(sha(sha(fs.readFileSync('tratamentos.json','utf8'))===(m.base_treat_sha256||m.treat_sha256)?fs.readFileSync('tratamentos.json','utf8'):show('2539d3f','tratamentos.json')),m.treat_sha256);console.log('Teste v153 OK: '+m.output_plant_sha256);
