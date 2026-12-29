const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v193.json');
const args=process.argv.slice(2),apply=args.includes('--aplicar'),verify=args.includes('--verificar'),manifestOnly=args.includes('--manifest-only');
assert(!(apply&&verify),'--aplicar e --verificar são exclusivos');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const read=f=>fs.readFileSync(f,'utf8');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:24_000_000});
assert.equal(m.versao,'v193');assert.equal(m.base_commit,'1027531');assert.equal(m.cache,'agenda-v193');assert.equal(m.data_consulta,'2026-12-29');
assert.equal(m.fichas.length,18);assert.equal(new Set(m.fichas.map(f=>f.id)).size,18);assert.match(m.base_sha256,/^[a-f0-9]{64}$/);
let count={P:0,C:0};
for(const f of m.fichas){
 assert(['P','C'].includes(f.resultado));count[f.resultado]++;
 assert(f.id&&f.nome&&f.nome_cientifico);assert.equal(typeof f.frase_literal,'string');assert.equal(typeof f.nota_tecnica,'string');
 if(f.resultado==='P'){
  assert(f.fonte?.url&&f.frase_literal!=='não lido');assert(f.floracao_depois&&f.floracao_depois.length<=260);
  assert.deepEqual(f.fonte.sustenta,['texto']);assert.equal(f.fonte.consultado,'2026-12-29');
 }else{assert.equal(f.floracao_antes,f.floracao_depois);assert.equal(f.fonte,null);}
 if(f.fonte_complementar){assert.deepEqual(f.fonte_complementar.sustenta,['texto']);assert(f.fonte_complementar.url!==f.fonte.url)}
}
assert.deepEqual(count,{P:15,C:3});
assert.deepEqual(m.invariantes,{meses_alterados:0,listas_meses_redimensionadas:0,null_para_texto:0,textos_visiveis_alterados:15});
if(manifestOnly){console.log('Manifesto v193 OK',count);process.exit(0)}
if(verify)assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 após --aplicar');
const current=read('plantas.json'),currentSha=sha(current);
const base=currentSha===m.base_sha256?current:(process.env.AGENDA_V193_BASE?read(process.env.AGENDA_V193_BASE):show(m.base_commit,'plantas.json'));
assert.equal(sha(base),m.base_sha256,'SHA de plantas.json de 1027531 divergente');
const original=JSON.parse(base),result=JSON.parse(base);assert.equal(result.plantas.length,161);
const rows=new Map(result.plantas.map(p=>[p.id,p]));
for(const f of m.fichas){
 const p=rows.get(f.id);assert(p,'ID ausente: '+f.id);
 assert.equal(p.nome,f.nome,'Nome divergente: '+f.id);assert.equal(p.nome_cientifico,f.nome_cientifico,'Identificação divergente: '+f.id);
 assert.equal(p.floracao,f.floracao_antes,'Antes divergente: '+f.id);
 const rev=p.revisao?.floracao;assert(rev&&rev.estado==='provisorio','Estado divergente: '+f.id);
 if(f.resultado==='C')continue;
 p.floracao=f.floracao_depois;
 const r=structuredClone(rev);r.estado='parcial';r.data_revisao='2026-12-29';
 r.alcance={verificado:['texto'],por_rever:['meses','identificacao']};
 const prior=rev.fontes||[];
 const refs=[f.fonte,...(f.fonte_complementar?[f.fonte_complementar]:[])];
 r.fontes=[...structuredClone(prior),...refs.filter(z=>!prior.some(q=>q.url===z.url)).map(z=>structuredClone(z))];
 r.nota=f.nota_tecnica;
 p.revisao.floracao=r;
}
for(let i=0;i<original.plantas.length;i++){
 const x=original.plantas[i],y=result.plantas[i],f=m.fichas.find(z=>z.id===x.id);
 if(!f||f.resultado==='C')assert.deepEqual(x,y,'Ficha C ou alheia alterada: '+x.id);
 else {let a=structuredClone(x),b=structuredClone(y);delete a.floracao;delete b.floracao;delete a.revisao.floracao;delete b.revisao.floracao;assert.deepEqual(a,b,'Outro campo alterado: '+x.id)}
}
const after=JSON.stringify(result,null,1)+'\n',output=sha(after);
if(m.output_sha256!==null)assert.equal(output,m.output_sha256,'SHA de saída divergente');
if(apply){assert.equal(currentSha,m.base_sha256,'--aplicar exige o plantas.json original de 1027531');fs.writeFileSync('plantas.json',after);console.log('plantas.json SHA-256:',output)}
else if(verify){assert.equal(currentSha,output,'Estado atual não coincide com o resultado v193');console.log('v193 verificada:',output)}
else console.log('v193 sem opções OK: histórico validado; SHA calculado',output,'sem modificar ficheiros');
