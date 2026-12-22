// v135 — apenas notas gerais, com controlo integral de calendários e estados.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,sha}=require('./gerar-fichas-v135.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===m.base_sha256?raw:(process.env.AGENDA_V135_BASE?fs.readFileSync(process.env.AGENDA_V135_BASE,'utf8'):show('8757fe5','plantas.json'));
assert.equal(sha(old),m.base_sha256);assert.equal(m.base,'8757fe5');assert.equal(m.cache,'agenda-v135');
const expected=make(old);assert.equal(sha(expected),m.output_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_sha256);fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_sha256);
let cache;if(got===m.base_sha256||got===m.output_sha256)cache=fs.readFileSync('sw.js','utf8');
else if(process.env.AGENDA_V135_OUTPUT_COMMIT){cache=show(process.env.AGENDA_V135_OUTPUT_COMMIT,'sw.js');assert.equal(sha(show(process.env.AGENDA_V135_OUTPUT_COMMIT,'plantas.json')),m.output_sha256);}
else{const commits=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=commits.map(c=>show(c,'sw.js')).find(t=>/const C=["']agenda-v135["']/.test(t));}
assert(cache&&/const C=["']agenda-v135["']/.test(cache));
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.deepEqual(m.meses_alterados,[]);assert.deepEqual(m.estados_alterados,[]);
for(const p of next.plantas){const q=before.get(p.id);assert(q);const a=structuredClone(p),b=structuredClone(q);for(const n of m.alteracoes.filter(x=>x.id===p.id)){assert.equal(q.propagacao[n.metodo].nota,n.anterior);assert.equal(p.propagacao[n.metodo].nota,n.nova);b.propagacao[n.metodo].nota=a.propagacao[n.metodo].nota;}for(const n of m.notas_mensais.filter(x=>x.id===p.id)){assert.equal(q.notas.enx[n.mes],n.anterior);b.notas.enx[n.mes]=a.notas.enx[n.mes];}assert.deepEqual(a,b,'Alteração extra '+p.id);}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao','plantacao','colheita','poda']){const count=db=>db.plantas.filter(p=>p[type]?.meses?.includes(month)||p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+' '+month);}
for(const p of next.plantas)for(const type of ['sementeira','enxertia']){const x=p.propagacao?.[type];if(!x)continue;for(const month of x.meses||[]){const monthly=p.notas?.[type==='sementeira'?'sem':'enx']?.[month]||'';const total=monthly.length+(x.nota||'').length;assert(total<=320,'Nota longa '+p.id+' '+type+' '+month+' '+total);}}
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.treat_sha256);
console.log('Teste v135 OK',m.output_sha256,m.alteracoes.length,'notas; 0 meses/estados');
