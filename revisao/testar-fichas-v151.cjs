// v151 — regressão dos textos, sequência temporal, segurança e campos não autorizados.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {sha,make,m}=require('./gerar-fichas-v151.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const orig=got===m.base_plant_sha256?raw:(process.env.AGENDA_V151_BASE?fs.readFileSync(process.env.AGENDA_V151_BASE,'utf8'):show('b57c142','plantas.json'));
assert.equal(sha(orig),m.base_plant_sha256);assert.equal(m.base,'b57c142');assert.equal(m.cache,'agenda-v151');const out=make(orig);if(got!==m.base_plant_sha256)assert.equal(sha(show('0e54391','plantas.json')),m.output_plant_sha256,'OUTPUT histórico v151 incorreto');
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256);fs.writeFileSync('plantas.json',out);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256);
let sw;if(got===m.base_plant_sha256)sw=fs.readFileSync('sw.js','utf8');else sw=show('0e54391','sw.js');
assert(/const C=["']agenda-v151["']/.test(sw),'Cache v151 não encontrada');
const a=JSON.parse(orig),b=JSON.parse(out),index=new Map(a.plantas.map(p=>[p.id,p]));
for(const p of b.plantas){const q=index.get(p.id);assert(q);const c=structuredClone(p);for(const ch of m.alteracoes.filter(c=>c.id===p.id)){let o=c;for(const k of ch.caminho.slice(0,-1))o=o[k];assert.equal(o[ch.caminho.at(-1)],ch.depois);o[ch.caminho.at(-1)]=ch.antes;}assert.deepEqual(c,q,'Alteração fora do âmbito em '+p.id);}
const pick=id=>b.plantas.find(p=>p.id===id);
for(const id of ['ameixeira','amendoeira','cerejeira','damasqueiro','macieira','nectarina','pereira','pessegueiro']){const s=pick(id).propagacao.sementeira.nota;assert(s.startsWith('Serve para obter porta-enxertos.'));assert(/inverno/.test(s)&&/primavera/.test(s));assert(!/na primavera.{0,30}(?:estratifique|comece o frio|inicie o frio)/i.test(s));}
for(const id of ['abobora','curgete','melancia','melao','pepino'])assert(/aos poucos/.test(pick(id).notas.plantar['5']));
for(const id of ['tramazeira','sorveira'])assert(/novo ciclo de frio/.test(pick(id).propagacao.sementeira.nota));
assert(/^Recolha/.test(pick('choupo_branco').propagacao.sementeira.nota));
for(const id of ['videira','uva_mesa']){const p=pick(id),s=p.notas.enx['5'];assert(/2–3 gomos/.test(s));assert(!/casca descolar ao rachar, o garfo não pega/.test(s));assert(/seiva/.test(s));assert(/101-14/.test(p.propagacao.enxertia.nota));assert(/1103 P/.test(p.propagacao.enxertia.nota));assert(/110 R/.test(p.propagacao.enxertia.nota));assert(/filoxera/.test(p.nota_variedade));}
assert(/Judia\/Longal/.test(pick('castanheiro').propagacao.enxertia.nota));assert(/Maruxa\/90044/.test(pick('castanheiro').propagacao.enxertia.nota));assert(/linha negra/.test(pick('nogueira').propagacao.enxertia.nota));assert(/intermédio/.test(pick('pereira').propagacao.enxertia.nota));
for(const p of b.plantas){const en=p.propagacao?.enxertia;if(!en||!en.meses)continue;for(const month of en.meses){const n=p.notas?.enx?.[String(month)]||'',s=[n,en.nota||'',p.metodo_recomendado?.includes('enxertia')?'Método recomendado para manter a variedade.':'',p.metodo_recomendado?.includes('enxertia')?p.nota_variedade||'':''].filter(Boolean).join(' ');assert(!/\.\./.test(s),p.id+' '+month);}}
assert.equal(sha(sha(fs.readFileSync('tratamentos.json','utf8'))===(m.base_treat_sha256||m.treat_sha256)?fs.readFileSync('tratamentos.json','utf8'):show('0e54391','tratamentos.json')),m.treat_sha256);console.log('Teste v151 OK: alterações só textuais, estados/meses intactos e condições críticas preservadas.');
