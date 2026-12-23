const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {generate,hash,m,target}=require('./gerar-fichas-v168.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const current=fs.readFileSync('plantas.json','utf8');
const base=hash(current)===m.base_sha256?current:(process.env.AGENDA_V168_BASE?fs.readFileSync(process.env.AGENDA_V168_BASE,'utf8'):show('2e4878c','plantas.json'));
const output=generate(base),old=JSON.parse(base),next=JSON.parse(output);
if(process.argv.includes('--aplicar')){assert.equal(hash(current),m.base_sha256,'--aplicar exige a BASE v167');fs.writeFileSync('plantas.json',output);}
if(process.argv.includes('--verificar')){const seen=fs.readFileSync('plantas.json','utf8');const historical=hash(seen)===m.output_sha256?seen:show('d58ef81','plantas.json');assert.equal(hash(historical),m.output_sha256,'OUTPUT histórico plantas v168 diferente');}
const before=new Map(old.plantas.map(p=>[p.id,p])),after=new Map(next.plantas.map(p=>[p.id,p]));
const allowed=p=>p==='rega'||p==='floracao'||p==='propagacao.enxertia.nota'||p==='propagacao.estacas.nota'||p==='propagacao.sementeira.nota'||p==='sementeira.nota'||/^notas\.(enx|estacas|sem|plantar)\.\d+$/.test(p);
const nums=s=>[...String(s).matchAll(/\d+(?:[.,–/-]\d+)*/g)].map(x=>x[0]).sort();
for(const q of m.alteracoes){assert(allowed(q.campo),'Campo não autorizado: '+q.campo);const a=before.get(q.id),b=after.get(q.id);assert(a&&b);const [d,k]=target(a,q.campo),[e,j]=target(b,q.campo);assert.equal(d[k],q.antes);assert.equal(e[j],q.depois);assert.deepEqual(nums(q.antes),nums(q.depois),'Números alterados '+q.id+'/'+q.campo);e[j]=q.antes;}
assert.deepEqual(next,old,'Alterações além dos textos declarados');
// Reprodução das linhas do ecrã para propagação e plantação conforme lista(k,m), incluindo avisos fixos.
const N={estacas:'estacas',enx:'enxertia',sem:'sementeira',alp:'alporquia'};
const KEY={estacas:'estacas',enx:'enxertia',sem:'sementeira',alp:'alporquia'};
function join(...v){return [...new Set(v.filter(Boolean).map(s=>s.trim()))].join(' ')}
function screen(p,k,month){const e=p.propagacao?.[N[k]];if(!e||!e.meses?.includes(month)||e.dificuldade===4||p.invasora)return null;
 const note=p.notas?.[k]?.[String(month)]||'', general=e.nota||'';let variable='';
 if(k==='sem'&&e.fiel_variedade===false){const methods=(p.metodo_recomendado||[]).filter(Boolean);variable=join('A sementeira não mantém a variedade.',methods.length?'Para conservar a variedade, use '+methods.join(' ou ')+'.':'',p.nota_variedade||'');}
 else if(k==='sem'&&p.nota_variedade)variable=p.nota_variedade;
 else if(p.metodo_recomendado?.includes(KEY[k]))variable='Método recomendado para manter a variedade.'+(p.nota_variedade?' '+p.nota_variedade:'');
 return join(note,general,variable);
}
const bad=/\b(?:o variedade|os variedades|do mistura|um variedade|semi-lenhos)\b/i;
const dup=/\b([\p{L}]{3,})\s+\1\b/giu;
function scan(s,loc){assert(!bad.test(s),'Troca cega '+loc);assert(!/\.\./.test(s),'Pontuação '+loc);assert(!dup.test(s),'Palavras repetidas '+loc);dup.lastIndex=0;}
for(const p of JSON.parse(output).plantas){
 for(const k of ['enx','estacas','sem'])for(let month=1;month<=12;month++){const text=screen(p,k,month);if(!text)continue;scan(text,p.id+'/'+k+'/'+month);
  const inside=[...text.matchAll(/\(([^()]*)\)/g)].map(x=>x[1].trim().toLowerCase());
  assert.equal(new Set(inside).size,inside.length,'Explicação entre parênteses repetida: '+p.id+'/'+k+'/'+month);
  const sentences=text.split(/(?<=[.!?])\s+/).map(s=>s.trim().toLowerCase()).filter(s=>s.length>8);
  assert.equal(new Set(sentences).size,sentences.length,'Frase repetida: '+p.id+'/'+k+'/'+month);
 }
 for(const s of [p.rega,p.floracao,p.propagacao?.enxertia?.nota,p.propagacao?.estacas?.nota].filter(x=>typeof x==='string'))scan(s,p.id);
}
assert.equal(JSON.parse(output).plantas.length,161);
assert.equal(hash(fs.readFileSync('tratamentos.json','utf8')),'585a81aeff7d9aa4a8a05c0ee204ef303ab2881b783616e5dbe5cb257478bfb0');
assert.equal(hash(fs.readFileSync('calendario.json','utf8')),'d63886805448c0d804a872d436e5a532c505620a21338e5466c5adf78f77518e');
assert((fs.readFileSync('sw.js','utf8').includes('agenda-v168')?fs.readFileSync('sw.js','utf8'):show('d58ef81','sw.js')).includes('agenda-v168'));
console.log('Teste v168 OK: '+m.alteracoes.length+' textos, composição mensal, números, estados e calendário intactos.');
