// v137 — historical isolation; compare all actually visible list text, preserve all nontext data.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {make,m,sha}=require('./gerar-fichas-v137.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const old=got===m.base_sha256?raw:(process.env.AGENDA_V137_BASE?fs.readFileSync(process.env.AGENDA_V137_BASE,'utf8'):show('6102d1c','plantas.json'));
assert.equal(sha(old),m.base_sha256);assert.equal(m.base,'6102d1c');assert.equal(m.cache,'agenda-v137');
const expected=make(old);assert.equal(sha(expected),m.output_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_sha256);fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_sha256);
let cache;if(got===m.base_sha256||got===m.output_sha256)cache=fs.readFileSync('sw.js','utf8');
else{const commits=cp.execFileSync('git',['log','--all','--format=%H','--','sw.js'],{encoding:'utf8',maxBuffer:10000000}).trim().split('\n');cache=commits.map(c=>show(c,'sw.js')).find(t=>/const C=["']agenda-v137["']/.test(t));}
assert(cache&&/const C=["']agenda-v137["']/.test(cache));
const prev=JSON.parse(old),next=JSON.parse(expected),before=new Map(prev.plantas.map(p=>[p.id,p]));
assert.deepEqual(m.meses_alterados,[]);assert.deepEqual(m.estados_alterados,[]);
for(const p of next.plantas){const q=before.get(p.id);assert(q);const a=structuredClone(p),b=structuredClone(q);
 for(const change of m.alteracoes.filter(x=>x.id===p.id)){
  const keys=change.campo.split('.');let v1=q,v2=p;for(const key of keys){v1=v1[key];v2=v2[key];}
  assert.equal(v1,change.anterior);assert.equal(v2,change.nova);
  let normalized=b;for(const key of keys.slice(0,-1))normalized=normalized[key];normalized[keys.at(-1)]=v2;
 }
 assert.deepEqual(a,b,'Alteração inesperada: '+p.id);
}
for(let month=1;month<=12;month++)for(const type of ['estacas','sementeira','alporquia','enxertia','divisao','plantacao','colheita','poda']){
 const count=db=>db.plantas.filter(p=>p[type]?.meses?.includes(month)||p.propagacao?.[type]?.meses?.includes(month)).length;
 assert.equal(count(next),count(prev),type+' '+month);
}
// Check automatic fidelity and rootstock guidance retained after deleting repeated note prose.
const byId=id=>next.plantas.find(p=>p.id===id);
for(const id of ['macieira','pereira','cerejeira','ameixeira','pessegueiro','nectarina','damasqueiro','amendoeira']){
 const p=byId(id),n=p.propagacao.sementeira.nota;
 assert.equal(p.propagacao.sementeira.fiel_variedade,false);
 assert(n.includes('estratificação no inverno')&&n.includes('Na primavera, use sementes já estratificadas'));
 assert(n.includes('2–4 °C')&&n.includes('sanidade e compatibilidade'));
 assert(!/na primavera[,;: ]+estratif(?:iqu|ica)/i.test(n));
 assert(!n.includes('Sementes não conservam a variedade'));
}
for(const id of ['videira','uva_mesa']){
 const p=byId(id);assert(p.nota_variedade.includes('filoxera'));
 assert(p.propagacao.enxertia.nota.includes('compatib')||p.propagacao.enxertia.nota.includes('afinidade'));
 assert(p.propagacao.enxertia.nota.includes('101-14'));
}
assert(byId('videira').propagacao.enxertia.nota.includes('Loureiro'));
for(const id of ['laranjeira','limoeiro','tangerineira']){
 const p=byId(id);assert(p.nota_variedade.includes('nucelares'));
 assert(p.nota_variedade.includes('origem sexual'));
 assert(p.nota_variedade.includes('material são'));
 assert(p.nota_variedade.includes('porta-enxerto adequado'));
}
for(const id of ['laranjeira','macieira','pereira']){
 const n=byId(id).propagacao.alporquia.nota;
 assert(!n.includes('Texas A&M'));assert(n.includes('alporquia aérea'));
}
const NAME={enxertia:'enxertia',estacas:'estacas',alporquia:'alporquia',divisao:'o método indicado em Divisão e mergulhia'};
const junta=(...s)=>[...new Set(s.filter(Boolean).map(x=>x.trim()))].join(' ');
function display(p,k,month){const type={sem:'sementeira',enx:'enxertia',estacas:'estacas'}[k],e=p.propagacao[type];
 let variation='';if(k==='sem'&&e.fiel_variedade===false){const methods=(p.metodo_recomendado||[]).map(x=>NAME[x]).filter(Boolean);
 variation=junta('A sementeira não mantém a variedade.',methods.length?'Para conservar a variedade, use '+methods.join(' ou ')+'.':'',p.nota_variedade);
 }else if(k==='sem'&&p.nota_variedade)variation=p.nota_variedade;
 else if((p.metodo_recomendado||[]).includes(type)) variation='Método recomendado para manter a variedade.'+(p.nota_variedade?' '+p.nota_variedade:'');
 return junta(p.notas?.[k]?.[String(month)],e.nota,variation);
}
// Semantic before/after is explicitly calculated from all three rendered segments, not notes alone.
for(const a of m.alteracoes.filter(x=>x.campo!=='propagacao.alporquia.nota')){
 for(const type of ['sem','enx','estacas']){const field={sem:'sementeira',enx:'enxertia',estacas:'estacas'}[type];
  const x=byId(a.id),y=before.get(a.id),meth=x.propagacao?.[field];if(!meth?.meses?.length)continue;
  for(const mon of meth.meses){const after=display(x,type,mon),beforeText=display(y,type,mon);
   if(!after&&!beforeText)continue;
   if(a.campo.includes(field)||(a.campo==='nota_variedade'&&(type==='sem'||(x.metodo_recomendado||[]).includes(field))))assert.notEqual(after,beforeText,'Mudança invisível: '+a.id);
  }
 }
}
assert.equal(sha(fs.readFileSync('tratamentos.json','utf8')),m.treat_sha256);
console.log('Teste v137 OK:',m.alteracoes.length,'alterações; 0 meses/estados',m.output_sha256);
