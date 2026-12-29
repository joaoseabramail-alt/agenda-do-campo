const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v191.json');
const args=process.argv.slice(2),apply=args.includes('--aplicar'),verify=args.includes('--verificar'),manifestOnly=args.includes('--manifest-only');
assert(!(apply&&verify),'--aplicar e --verificar são exclusivos');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const read=f=>fs.readFileSync(f,'utf8');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:24_000_000});
assert.equal(m.versao,'v191');assert.equal(m.base_commit,'a57a112');assert.equal(m.cache,'agenda-v191');assert.equal(m.data_consulta,'2026-12-29');
assert.match(m.base_sha256,/^[a-f0-9]{64}$/);assert.equal(m.fichas.length,26);
assert.equal(new Set(m.fichas.map(f=>f.id)).size,26);
const counts={CONFIRMADA:0,CORRIGIDA:0,C:0};
for(const f of m.fichas){
 assert(Object.hasOwn(counts,f.resultado),'Resultado inválido: '+f.id);counts[f.resultado]++;
 assert(f.id&&f.nome&&f.nome_cientifico&&f.floracao_antes);
 assert(typeof f.frase_literal==='string'&&f.frase_literal.length>0);
 if(f.resultado==='C'){
  assert.equal(f.url,null);assert.equal(f.revisao_depois,null);
  assert.equal(f.floracao_antes,f.floracao_depois);
 }else{
  assert(f.url?.startsWith('https://'));assert.notEqual(f.frase_literal,'não lido');
  assert.equal(f.revisao_depois.estado,'parcial');
  assert(f.revisao_depois.alcance.verificado.includes(f.id==='carvalho_cerquinho'?'meses':'texto'));
  assert(f.revisao_depois.alcance.por_rever.length>0);
  assert(f.revisao_depois.fontes.some(s=>s.url===f.url));
  assert.equal(new Set(f.revisao_depois.fontes.map(s=>s.url)).size,f.revisao_depois.fontes.length);
  for(const s of f.revisao_depois.fontes){assert.equal(s.consultado,'2026-12-29');for(const k of s.sustenta)assert(f.revisao_depois.alcance.verificado.includes(k),'Fonte sustenta aspeto não verificado: '+f.id+'/'+k)}
  if(f.resultado==='CONFIRMADA')assert.equal(f.floracao_depois,f.floracao_antes);
  else assert.notEqual(f.floracao_depois,f.floracao_antes);
 }
}
assert.deepEqual(counts,{CONFIRMADA:24,CORRIGIDA:1,C:1});
for(const id of ['loureiro','pistacheiro','manjericao'])assert(m.fichas.some(f=>f.id===id&&f.floracao_depois===f.floracao_antes));
if(manifestOnly){console.log('Manifesto v191 OK',counts);process.exit(0)}
if(verify)assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 após --aplicar');
const current=read('plantas.json'),currentSha=sha(current);
const base=currentSha===m.base_sha256?current:(process.env.AGENDA_V191_BASE?read(process.env.AGENDA_V191_BASE):show(m.base_commit,'plantas.json'));
assert.equal(sha(base),m.base_sha256,'SHA base plantas.json@a57a112 divergente');
const before=JSON.parse(base),after=JSON.parse(base);assert.equal(before.plantas.length,161);
const names=new Map(after.plantas.map(p=>[p.id,p]));
for(const f of m.fichas){
 const p=names.get(f.id);assert(p,'ID ausente: '+f.id);
 assert.equal(p.nome,f.nome,'Nome divergente: '+f.id);
 assert.equal(p.nome_cientifico,f.nome_cientifico,'Identificação divergente: '+f.id);
 assert.equal(p.floracao,f.floracao_antes,'Antes divergente em '+f.id+'/floracao');
 assert.equal(p.revisao.floracao.estado,'provisorio','Antes estado divergente '+f.id);
 if(f.resultado==='C')continue;
 const old=p.revisao.floracao;
 const rev=structuredClone(old);
 rev.estado='parcial';rev.data_revisao='2026-12-29';
 rev.alcance={verificado:[...new Set([...(old.alcance?.verificado||[]),...f.revisao_depois.alcance.verificado])],por_rever:f.revisao_depois.alcance.por_rever};
 assert(!rev.alcance.verificado.some(x=>rev.alcance.por_rever.includes(x)));
 // Conservar metadados originais, inclusive consultado e sustenta, sem reescrever páginas não reabertas.
 const originalSources=structuredClone(old.fontes||[]);
 rev.fontes=[...originalSources,...f.revisao_depois.fontes.filter(s=>!originalSources.some(o=>o.url===s.url))];
 const urls=rev.fontes.map(s=>s.url).filter(Boolean);assert.equal(new Set(urls).size,urls.length,'URL duplicado '+f.id);
 for(const source of rev.fontes)for(const k of source.sustenta||[])assert(rev.alcance.verificado.includes(k),'Fonte sustenta aspeto por rever: '+f.id+'/'+k);
 rev.nota=f.revisao_depois.nota;
 if(old.adaptacao_local)rev.adaptacao_local=old.adaptacao_local;
 p.floracao=f.floracao_depois;p.revisao.floracao=rev;
}
for(let i=0;i<before.plantas.length;i++){
 const x=before.plantas[i],y=after.plantas[i],f=m.fichas.find(z=>z.id===x.id);
 if(!f||f.resultado==='C')assert.deepEqual(x,y,'Ficha alheia ou C alterada: '+x.id);
 else{
  const a=structuredClone(x),b=structuredClone(y);
  delete a.floracao;delete b.floracao;delete a.revisao.floracao;delete b.revisao.floracao;
  assert.deepEqual(a,b,'Alteração indevida noutro campo: '+x.id);
  assert.equal(y.floracao,f.floracao_depois);
 }
}
const result=JSON.stringify(after,null,1)+'\n',output=sha(result);
if(m.output_sha256!==null)assert.equal(output,m.output_sha256,'SHA saída inesperado');
if(apply){assert.equal(currentSha,m.base_sha256,'--aplicar exige plantas.json integral da base a57a112');fs.writeFileSync('plantas.json',result);console.log('plantas.json SHA-256:',output)}
else if(verify){assert.equal(currentSha,output,'Estado atual não coincide com resultado v191');console.log('v191 verificada',output)}
else console.log('v191 sem opções OK: histórico validado, SHA calculado',output,'sem modificar ficheiros');
