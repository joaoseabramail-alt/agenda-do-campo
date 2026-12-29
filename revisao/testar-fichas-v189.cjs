const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v189.json');
const args=process.argv.slice(2),apply=args.includes('--aplicar'),verify=args.includes('--verificar'),manifestOnly=args.includes('--manifest-only');
assert(!(apply&&verify),'--aplicar e --verificar são exclusivos');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const read=f=>fs.readFileSync(f,'utf8');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:24_000_000});
assert.equal(m.versao,'v189');assert.equal(m.base_commit,'11d63d6');assert.equal(m.cache,'agenda-v189');
assert.equal(m.data_consulta,'2026-12-29');assert.equal(m.fichas.length,23);
assert.equal(new Set(m.fichas.map(f=>f.id)).size,23);
assert.match(m.base_sha256,/^[a-f0-9]{64}$/);
const counts={A:0,B:0,C:0};
for(const f of m.fichas){
 assert(['A','B','C'].includes(f.resultado));counts[f.resultado]++;
 assert.equal(f.toxicidade_antes,null);assert(f.nome&&f.id&&f.nome_cientifico);
 assert.equal(typeof f.frase_literal,'string');assert(f.nota_tecnica);
 if(f.resultado==='A'){
  assert(f.toxicidade_depois?.length>0&&f.toxicidade_depois.length<=260);
  assert(f.fonte?.url&&f.frase_literal!=='não lido');
 }else assert.equal(f.toxicidade_depois,null);
 if(f.resultado==='B')assert(f.fonte?.url&&f.frase_literal!=='não lido');
 if(f.resultado==='C')assert(!f.fonte);
 if(f.fonte){assert.deepEqual(f.fonte.sustenta,['texto']);assert.equal(f.fonte.consultado,'2026-12-29')}
 if(f.fonte_contacto){assert.equal(f.id,'romazeira');assert(f.fonte_contacto.url.startsWith('https://www.inem.pt/'))}
}
assert.deepEqual(counts,{A:2,B:3,C:18});
if(manifestOnly){console.log('Manifesto v189 OK',counts);process.exit(0)}
if(verify)assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 após --aplicar');
// Default mode uses historical base, not current plants.json (which may be from v190+).
let current=read('plantas.json'),currentSha=sha(current);
let base=currentSha===m.base_sha256?current:(process.env.AGENDA_V189_BASE?read(process.env.AGENDA_V189_BASE):show(m.base_commit,'plantas.json'));
assert.equal(sha(base),m.base_sha256,'SHA do plantas.json de 11d63d6 divergente');
let original=JSON.parse(base),result=JSON.parse(base);
assert.equal(result.plantas.length,161);
const rows=new Map(result.plantas.map(p=>[p.id,p]));
for(const f of m.fichas){
 let p=rows.get(f.id);assert(p,'ID ausente: '+f.id);
 assert.equal(p.nome,f.nome,'Nome divergente: '+f.id);
 assert.equal(p.nome_cientifico,f.nome_cientifico,'Identificação divergente: '+f.id);
 assert.equal(p.toxicidade,null,'Toxicidade da base diferente: '+f.id);
 let rev=p.revisao?.toxicidade;
 assert(rev,'Revisão de base ausente: '+f.id);
 assert.equal(rev.estado,'provisorio','Estado da base diferente: '+f.id);
 assert.deepEqual(rev.fontes,[],'Fontes anteriores inesperadas: '+f.id);
 if(f.resultado==='C')continue;
 p.toxicidade=f.toxicidade_depois;
 let r=structuredClone(rev);
 r.estado='parcial';r.data_revisao='2026-12-29';
 r.alcance={verificado:['texto'],por_rever:['identificacao']};
 r.fontes=[structuredClone(f.fonte)];
 r.nota=f.nota_tecnica;
 p.revisao.toxicidade=r;
}
assert.deepEqual(original.plantas.filter(p=>!m.fichas.some(f=>f.id===p.id)),result.plantas.filter(p=>!m.fichas.some(f=>f.id===p.id)),'Alteração fora da lista');
for(let i=0;i<original.plantas.length;i++){
 let x=original.plantas[i],y=result.plantas[i],f=m.fichas.find(z=>z.id===x.id);
 if(!f||f.resultado==='C')assert.deepEqual(x,y,'Ficha C ou alheia alterada: '+x.id);
 else{let a=structuredClone(x),b=structuredClone(y);delete a.toxicidade;delete b.toxicidade;delete a.revisao.toxicidade;delete b.revisao.toxicidade;assert.deepEqual(a,b,'Outro campo alterado: '+x.id)}
}
const after=JSON.stringify(result,null,1)+'\n',output=sha(after);
if(m.output_sha256!==null)assert.equal(output,m.output_sha256,'SHA de saída divergente');
if(apply){assert.equal(currentSha,m.base_sha256,'--aplicar exige o plantas.json integral original de 11d63d6');fs.writeFileSync('plantas.json',after);console.log('plantas.json SHA-256:',output)}
else if(verify){assert.equal(currentSha,output,'Estado atual não coincide com o resultado v189');console.log('v189 verificada:',output)}
else console.log('v189 sem opções OK: histórico validado; SHA calculado',output,'sem modificar ficheiros');
