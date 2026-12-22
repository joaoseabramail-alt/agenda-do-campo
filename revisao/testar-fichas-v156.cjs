// v156: apenas textos autorizados, números e meses intactos, frases sem duplicações.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-fichas-v156.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const base=got===m.base_plant_sha256?raw:(process.env.AGENDA_V156_BASE?fs.readFileSync(process.env.AGENDA_V156_BASE,'utf8'):show('d4934c5','plantas.json'));
assert.equal(sha(base),m.base_plant_sha256);assert.equal(m.base,'d4934c5');assert.equal(m.cache,'agenda-v156');
const expected=make(base);assert.equal(sha(expected),m.output_plant_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256,'Já aplicada');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256);
const localSw=fs.readFileSync('sw.js','utf8');
const sw=(got===m.base_plant_sha256||got===m.output_plant_sha256)&&/const C=["']agenda-v156["']/.test(localSw)?localSw:show(process.env.AGENDA_V156_PUBLISHED||'1a3cfa4','sw.js');
if(got===m.base_plant_sha256||got===m.output_plant_sha256)assert(/const C=["']agenda-v156["']/.test(sw),'Cache v156 incorreta');
const old=JSON.parse(base),next=JSON.parse(expected),before=new Map(old.plantas.map(p=>[p.id,p]));
const key=c=>c.id+'|'+c.caminho.join('.');assert.equal(new Set(m.alteracoes.map(key)).size,m.alteracoes.length);
const numbers=s=>(s.match(/\d+/g)||[]).sort();
const allowed=new Set(['propagacao.sementeira.nota','propagacao.estacas.nota','nota_variedade']);
for(const c of m.alteracoes){assert(allowed.has(c.caminho.join('.')),'Caminho não autorizado: '+key(c));assert.deepEqual(numbers(c.antes),numbers(c.depois),'Números perdidos em '+key(c));assert(!/\.\./.test(c.depois),'Duplo ponto '+key(c));if(c.caminho.join('.')==='propagacao.sementeira.nota')assert(!/protocolo|fornecedor|lote/i.test(c.depois),'Linguagem interna '+key(c));}
for(const p of next.plantas){const q=before.get(p.id);assert(q);const c=structuredClone(p);for(const ch of m.alteracoes.filter(x=>x.id===p.id)){let o=c;for(const k of ch.caminho.slice(0,-1))o=o[k];assert.deepEqual(o[ch.caminho.at(-1)],ch.depois);o[ch.caminho.at(-1)]=ch.antes;}assert.deepEqual(c,q,'Fora do âmbito: '+p.id);}
function monthly(db,key,mo){return db.plantas.reduce((n,p)=>{let item=key==='poda'?p.poda:key==='plantacao'?p.plantacao:key==='colheita'?p.colheita:p.propagacao?.[key];return n+(Array.isArray(item)?item.some(x=>x.meses?.includes(mo)):(item?.meses||[]).includes(mo));},0);}
for(const k of ['sementeira','estacas','enxertia','alporquia','divisao','poda','plantacao','colheita'])for(let mo=1;mo<=12;mo++)assert.equal(monthly(old,k,mo),monthly(next,k,mo),k+'/'+mo);
for(const p of next.plantas){const q=before.get(p.id);for(const k of ['poda','plantacao','colheita','divisao','revisao','categoria','nome','toxicidade','nota_sardoura'])assert.deepEqual(p[k],q[k],k+'/'+p.id);}
const byId=id=>next.plantas.find(x=>x.id===id);
assert(/outono[\s\S]*frio[\s\S]*inverno[\s\S]*antes de semear/.test(byId('aveleira').propagacao.sementeira.nota),'Ordem do frio da aveleira');
for(const id of ['tramazeira','sorveira'])assert(/novo ciclo de frio/.test(byId(id).propagacao.sementeira.nota),'Novo ciclo de frio '+id);
assert(/tempo de germinação varia/.test(byId('cladrastis').propagacao.sementeira.nota));
assert(/outono/.test(byId('tilia').propagacao.sementeira.nota));
assert(!/sementeira|conservar a variedade/.test(byId('goji').nota_variedade),'Goji repete frase automática');
assert.equal(sha(sha(fs.readFileSync('tratamentos.json','utf8'))===m.treat_sha256?fs.readFileSync('tratamentos.json','utf8'):show('1a3cfa4','tratamentos.json')),m.treat_sha256);
console.log('Teste v156 OK:',m.alteracoes.length,'textos; meses, números, estados e restantes campos conservados');
