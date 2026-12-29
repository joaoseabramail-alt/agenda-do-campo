const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v192.json');
const args=process.argv.slice(2),apply=args.includes('--aplicar'),verify=args.includes('--verificar'),manifestOnly=args.includes('--manifest-only');
assert(!(apply&&verify),'--aplicar e --verificar exclusivos');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const read=f=>fs.readFileSync(f,'utf8');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:24_000_000});
assert.equal(m.versao,'v192');assert.equal(m.base_commit,'7254c76');assert.equal(m.cache,'agenda-v192');assert.equal(m.data_consulta,'2026-12-29');
assert.equal(m.fichas.length,31);assert.equal(new Set(m.fichas.map(f=>f.id)).size,31);
assert.match(m.base_sha256,/^[a-f0-9]{64}$/);
let partial=0,provisional=0;
for(const f of m.fichas){
 assert(f.id&&f.nome&&f.nome_cientifico);
 assert(f.floracao_antes===null||(typeof f.floracao_antes==='string'&&f.floracao_antes.length<=260));
 assert.equal(f.floracao_depois,f.floracao_antes,'Nenhum texto visível deve mudar: '+f.id);
 if(f.estado_depois==='parcial'){
  partial++;assert(f.fonte?.url&&f.frase_literal&&f.frase_literal!=='não lido');
  assert.deepEqual(f.fonte.sustenta,['texto']);assert.equal(f.fonte.consultado,'2026-12-29');
 }else{provisional++;assert.equal(f.estado_depois,'provisorio');assert.equal(f.fonte,null);assert(f.frase_literal==='não lido'||(f.frase_literal.length>0&&f.url_consultado))}
}
assert.equal(partial,13);assert.equal(provisional,18);
for(const id of ['batata_doce','suculentas']){let f=m.fichas.find(x=>x.id===id);assert(f&&f.floracao_antes===null&&f.estado_depois==='provisorio')}
if(manifestOnly){console.log('Manifesto v192 OK', {partial,provisional});process.exit(0)}
if(verify)assert.match(m.output_sha256,/^[0-9a-f]{64}$/,'Preencher output_sha256 após --aplicar');
const current=read('plantas.json'),currentSha=sha(current);
const base=currentSha===m.base_sha256?current:(process.env.AGENDA_V192_BASE?read(process.env.AGENDA_V192_BASE):show(m.base_commit,'plantas.json'));
assert.equal(sha(base),m.base_sha256,'SHA base divergente');
const before=JSON.parse(base),after=JSON.parse(base);assert.equal(before.plantas.length,161);
const plants=new Map(after.plantas.map(p=>[p.id,p]));
for(const f of m.fichas){
 const p=plants.get(f.id);assert(p,'Sem id '+f.id);
 assert.equal(p.nome,f.nome,'Nome divergente '+f.id);assert.equal(p.nome_cientifico,f.nome_cientifico,'Científico divergente '+f.id);
 assert.equal(p.floracao,f.floracao_antes,'Antes divergente '+f.id);
 assert.equal(p.revisao?.floracao?.estado,'provisorio','Revisão antes divergente '+f.id);
 if(f.estado_depois==='provisorio')continue;
 const r=structuredClone(p.revisao.floracao);
 r.estado='parcial';r.data_revisao='2026-12-29';
 const oldVerified=(r.alcance?.verificado||[]).filter(x=>x==='identificacao');
 r.alcance={verificado:[...oldVerified,'texto'],por_rever:['meses']};
 r.fontes=[...(r.fontes||[]).map(x=>structuredClone(x))];
 const urls=new Set(r.fontes.map(x=>x.url));if(!urls.has(f.fonte.url))r.fontes.push(structuredClone(f.fonte));
 // Historical sources must remain untouched. Their sustentation is never upgraded implicitly.
 r.nota='Documentada a afirmação visível no âmbito da fonte específica; a fenologia em Sardoura não foi validada. '+f.nota_tecnica;
 p.revisao.floracao=r;
}
for(let i=0;i<before.plantas.length;i++){
 let x=before.plantas[i],y=after.plantas[i],f=m.fichas.find(z=>z.id===x.id);
 if(!f||f.estado_depois==='provisorio')assert.deepEqual(x,y,'Ficha não autorizada: '+x.id);
 else{let a=structuredClone(x),b=structuredClone(y);delete a.revisao.floracao;delete b.revisao.floracao;assert.deepEqual(a,b,'Outro campo alterado: '+x.id)}
}
const result=JSON.stringify(after,null,1)+'\n',output=sha(result);
if(m.output_sha256!==null)assert.equal(output,m.output_sha256,'SHA esperado divergente');
if(apply){assert.equal(currentSha,m.base_sha256,'--aplicar exige JSON da base');fs.writeFileSync('plantas.json',result);console.log('plantas.json SHA-256:',output)}
else if(verify){assert.equal(currentSha,output,'Estado atual difere da saída');console.log('v192 verificada:',output)}
else console.log('v192 sem opções OK: histórico validado, SHA calculado',output);
