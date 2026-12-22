// v136 — semantic regression, historical isolation, full calendar invariance.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,sha}=require('./gerar-fichas-v136.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===m.base_sha256?raw:(process.env.AGENDA_V136_BASE?fs.readFileSync(process.env.AGENDA_V136_BASE,'utf8'):show('01dc01a','plantas.json'));
assert.equal(sha(old),m.base_sha256);assert.equal(m.base,'01dc01a');assert.equal(m.cache,'agenda-v136');
const expected=make(old);assert.equal(sha(expected),m.output_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_sha256);fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_sha256);
let cache;if(got===m.base_sha256||got===m.output_sha256)cache=fs.readFileSync('sw.js','utf8');
else{const commits=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=commits.map(c=>show(c,'sw.js')).find(t=>/const C=["']agenda-v136["']/.test(t));}
assert(cache&&/const C=["']agenda-v136["']/.test(cache));
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.equal(m.alteracoes.length,12);assert.deepEqual(m.meses_alterados,[]);assert.deepEqual(m.estados_alterados,[]);
for(const p of next.plantas){const q=before.get(p.id);assert(q);const a=structuredClone(p),b=structuredClone(q);for(const n of m.alteracoes.filter(x=>x.id===p.id)){assert.equal(q.propagacao[n.metodo].nota,n.anterior);assert.equal(p.propagacao[n.metodo].nota,n.nova);b.propagacao[n.metodo].nota=a.propagacao[n.metodo].nota;}assert.deepEqual(a,b,'Alteração extra '+p.id);}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao','plantacao','colheita','poda']){const count=db=>db.plantas.filter(p=>p[type]?.meses?.includes(month)||p.propagacao?.[type]?.meses?.includes(month)).length;assert.equal(count(next),count(prev),type+' '+month);}
for(const p of next.plantas)for(const type of ['sementeira','enxertia']){const x=p.propagacao?.[type];if(!x)continue;for(const month of x.meses||[]){const monthly=p.notas?.[type==='sementeira'?'sem':'enx']?.[month]||'';assert(monthly.length+(x.nota||'').length<=320,'Nota longa '+p.id+' '+type+' '+month);}}
const seeds=['macieira','pereira','cerejeira','ameixeira','pessegueiro','nectarina','damasqueiro','amendoeira'];
for(const p of next.plantas){const n=p.propagacao?.sementeira?.nota||'';assert(!/na primavera[,;: ]+estratif(?:iqu|ica)/i.test(n),'Frio iniciado na primavera: '+p.id);}
for(const id of seeds){const n=next.plantas.find(p=>p.id===id).propagacao.sementeira.nota;assert(/estratificação no inverno/.test(n));assert(/na primavera, use sementes já estratificadas/i.test(n));assert(/2–4 °C/.test(n));assert(/sanidade e compatibilidade/.test(n));}
const note=(id,type)=>next.plantas.find(p=>p.id===id).propagacao[type].nota;
assert(note('videira','enxertia').includes('Loureiro'));assert(note('videira','enxertia').includes('filoxera'));
assert(note('castanheiro','enxertia').includes('compatibilidade documentada'));assert(note('castanheiro','enxertia').includes('variedades tradicionais'));assert(!note('castanheiro','enxertia').includes('boa compatibilidade'));
for(const id of ['tramazeira','sorveira']){assert(note(id,'sementeira').includes('ano posterior'));assert(note(id,'sementeira').includes('16–30 semanas'));}
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.treat_sha256);
console.log('Teste v136 OK',m.output_sha256,'12 correções; 0 meses/estados');
