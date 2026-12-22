// v152 — texto, sujeito do gomo, meses, fontes, ausência de duplicação.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {sha,make,m}=require('./gerar-fichas-v152.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const orig=got===m.base_plant_sha256?raw:(process.env.AGENDA_V152_BASE?fs.readFileSync(process.env.AGENDA_V152_BASE,'utf8'):show('0e54391','plantas.json'));
assert.equal(sha(orig),m.base_plant_sha256);assert.equal(m.base,'0e54391');assert.equal(m.cache,'agenda-v152');const out=make(orig);
if(got!==m.base_plant_sha256&&got!==m.output_plant_sha256)assert.equal(sha(show('502c2c8','plantas.json')),m.output_plant_sha256,'OUTPUT publicado v152 incorreto');
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256);fs.writeFileSync('plantas.json',out);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256);
let sw=fs.readFileSync('sw.js','utf8');if(!/const C=[\"']agenda-v152[\"']/.test(sw))sw=show('502c2c8','sw.js');
assert(/const C=["']agenda-v152["']/.test(sw),'Cache v152 não encontrada');
const before=JSON.parse(orig),after=JSON.parse(out),index=new Map(before.plantas.map(p=>[p.id,p]));
for(const p of after.plantas){const q=index.get(p.id);assert(q);const c=structuredClone(p);for(const ch of m.alteracoes.filter(c=>c.id===p.id)){let o=c;for(const k of ch.caminho.slice(0,-1))o=o[k];assert.deepEqual(o[ch.caminho.at(-1)],ch.depois);o[ch.caminho.at(-1)]=ch.antes;}assert.deepEqual(c,q,'Alteração inesperada '+p.id);}
const pick=id=>after.plantas.find(p=>p.id===id);
for(const id of ['videira','uva_mesa']){const p=pick(id),s=p.notas.enx['3'];assert(/ramo em repouso/.test(s));assert(/gomos do porta-enxerto estiverem inchados/.test(s));assert(/antes de abrirem/.test(s));assert(!/ramo com gomos inchados/.test(s));assert(/2–3 gomos/.test(p.notas.enx['4']));}
assert(/preferência em abril/.test(pick('amoreira').propagacao.enxertia.nota));assert(/fenda se o porta-enxerto for mais grosso/.test(pick('castanheiro').notas.enx['4']));assert(/Em campo/.test(pick('aveleira').propagacao.enxertia.nota));
for(const id of ['laranjeira','limoeiro','tangerineira'])assert(/diferentes da planta-mãe/.test(pick(id).nota_variedade));
for(const id of ['hortensia_carvalho','lilas','azalea','bordo_japones','liquidambar','limpa_garrafas','quaresmeira','jasmim'])assert(pick(id).propagacao.estacas.nota&&pick(id).revisao['propagacao.estacas'].fontes.length);
assert(!/novembro/i.test(pick('buxo').propagacao.estacas.nota));assert(/Novembro não foi confirmado/.test(pick('buxo').revisao['propagacao.estacas'].nota));
for(const p of after.plantas)for(const type of ['estacas','enxertia']){const t=p.propagacao?.[type];if(!t?.meses)continue;for(const mo of t.meses){const short=type==='estacas'?'estacas':'enx';const combined=[p.notas?.[short]?.[String(mo)]||'',t.nota||'',p.metodo_recomendado?.includes(type)?'Método recomendado para manter a variedade.':'',p.metodo_recomendado?.includes(type)?p.nota_variedade||'':''].filter(Boolean).join(' ');assert(!/\.\./.test(combined),p.id+' '+type+' '+mo);}}
assert.equal(sha(sha(fs.readFileSync('tratamentos.json','utf8'))===(m.base_treat_sha256||m.treat_sha256)?fs.readFileSync('tratamentos.json','utf8'):show('502c2c8','tratamentos.json')),m.treat_sha256);console.log('Teste v152 OK');
