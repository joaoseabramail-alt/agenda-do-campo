const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v184.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:20_000_000});
const aplicar=process.argv.includes('--aplicar'),verificar=process.argv.includes('--verificar'),manifestOnly=process.argv.includes('--manifest-only');
assert(!(aplicar&&verificar),'Escolha apenas um modo');
assert.equal(m.versao,'v184');assert.equal(m.base_commit,'44b16c4');assert.equal(m.cache,'agenda-v184');assert.equal(m.consulta,'2026-12-29');
assert.equal(m.alteracoes.length,14);assert.deepEqual(m.provisorias,['Hamamélis','Osmanto']);
assert.match(m.base_sha256,/^[a-f0-9]{64}$/);assert.equal(m.base_sha256,'14eded147e7f63101142bb31d3ef9f38bb605c8dbb18cef3bdf2c0750d83c442');
assert.equal(new Set(m.alteracoes.map(a=>a.nome)).size,14);
assert.equal(m.espargo.antes.endsWith('Não divida a mesma coroa mais de uma vez em três anos'),true);
assert.equal(m.espargo.depois,m.espargo.antes.replace('. Não divida a mesma coroa mais de uma vez em três anos',''));
const mensal=(plantas)=>{let counts=Array(12).fill(0);for(const p of plantas){const e=p.propagacao?.estacas;if(e)for(const n of new Set(e.meses||[])){assert(Number.isInteger(n)&&n>=1&&n<=12);counts[n-1]++;}}return counts;};
function conferirManifesto(){
 let nullToText=[];
 for(const a of m.alteracoes){
  assert.equal(typeof a.nome,'string');assert.equal(typeof a.nome_cientifico,'string');
  assert(a.fonte&&a.fonte.url.startsWith('https://www.rhs.org.uk/plants/'));
  assert.equal(a.fonte.consultado,'2026-12-29');
  assert.deepEqual(a.fonte.sustenta,['tecnica']);
  assert(a.alcance.verificado.includes('tecnica')&&a.alcance.por_rever.includes('dificuldade'));
  assert(a.alcance.por_rever.includes('meses')&&a.alcance.por_rever.includes('texto'));
  for(const s of a.fonte.sustenta)assert(a.alcance.verificado.includes(s),'Fonte sustenta aspecto em por_rever: '+a.nome+' '+s);
  assert(Array.isArray(a.meses_antes)&&Array.isArray(a.meses_depois)&&a.meses_antes.length>0&&a.meses_depois.length>0);
  if(a.nota_antes===null){assert.equal(typeof a.nota_depois,'string');nullToText.push(a.nome);}
  else assert.equal(typeof a.nota_antes,'string');
  if(a.nota_depois!==null)assert(a.nota_depois.length>0&&a.nota_depois.length<=260);
 }
 assert.deepEqual(nullToText,['Feijoa','Loureiro']);
 const counts=[...m.contagens_antes];for(const a of m.alteracoes){for(const i of new Set(a.meses_antes))counts[i-1]--;for(const i of new Set(a.meses_depois))counts[i-1]++;}
 assert.deepEqual(counts,m.contagens_depois,'Deltas mensais de estacas');
 assert.deepEqual(m.contagens_antes,[21,25,6,5,32,58,65,54,31,7,11,21]);
}
conferirManifesto();
if(manifestOnly){console.log('Teste v184 --manifest-only OK: 14 fontes, 2 null→texto, Espargo e contagens');process.exit(0)}
// Executar sem opções é um teste histórico: usa sempre a BASE publicada e não exige a versão corrente no ficheiro de trabalho.
const raw=fs.readFileSync('plantas.json','utf8'),localSha=sha(raw);
const base=localSha===m.base_sha256?raw:(process.env.AGENDA_V184_BASE?fs.readFileSync(process.env.AGENDA_V184_BASE,'utf8'):show('44b16c4','plantas.json'));
assert.equal(sha(base),m.base_sha256,'BASE deve ser plantas.json integral do commit 44b16c4');
const before=JSON.parse(base),after=JSON.parse(base);assert.equal(before.plantas.length,161);
assert.deepEqual(mensal(before.plantas),m.contagens_antes,'Contagens BASE divergentes');
for(const a of m.alteracoes){
 const p=after.plantas.find(x=>x.nome===a.nome);assert(p,'Planta não encontrada: '+a.nome);
 assert.equal(p.nome_cientifico,a.nome_cientifico);
 assert.deepEqual(p.propagacao.estacas.meses,a.meses_antes,'Meses BASE diferentes: '+a.nome);
 assert.equal(p.propagacao.estacas.nota,a.nota_antes,'Nota BASE diferente: '+a.nome);
 const rev=p.revisao['propagacao.estacas'];assert.equal(rev.estado,'provisorio');
 const fonteExistente=rev.fontes.find(f=>f.url===a.fonte.url);
 if(fonteExistente)assert.equal(a.nome,'Jasmim','Fonte já existente inesperada: '+a.nome);
 p.propagacao.estacas.meses=[...a.meses_depois];p.propagacao.estacas.nota=a.nota_depois;
 rev.estado='parcial';rev.data_revisao=m.consulta;
 rev.alcance=structuredClone(a.alcance);
 if(fonteExistente){fonteExistente.consultado=m.consulta;fonteExistente.seccao=a.fonte.seccao;fonteExistente.sustenta=['tecnica'];}
 else rev.fontes.push(structuredClone(a.fonte));
 rev.nota='Fonte direta da espécie confirma o tipo de estaca; meses concretos, dificuldade e restantes detalhes do texto carecem de validação local. '+a.justificacao+'.';
 for(const f of rev.fontes)for(const x of f.sustenta)assert(rev.alcance.verificado.includes(x),'Fonte com sustentação indevida: '+a.nome+'/'+x);
}
const espargo=after.plantas.find(x=>x.nome==='Espargo');assert(espargo);
assert.equal(espargo.divisao.length,1);assert.equal(espargo.divisao[0].metodo,m.espargo.antes);
espargo.divisao[0].metodo=m.espargo.depois;
assert.deepEqual(mensal(after.plantas),m.contagens_depois);
for(let i=0;i<before.plantas.length;i++){
 const x=before.plantas[i],y=after.plantas[i];const a=m.alteracoes.find(z=>z.nome===x.nome);
 if(a){
  const xx=structuredClone(x),yy=structuredClone(y);
  delete xx.propagacao.estacas;delete yy.propagacao.estacas;
  delete xx.revisao['propagacao.estacas'];delete yy.revisao['propagacao.estacas'];
  assert.deepEqual(xx,yy,'Dados alheios modificados: '+a.nome);
  assert.deepEqual(y.propagacao.estacas.meses,a.meses_depois);
 }else if(x.nome==='Espargo'){
  const yy=structuredClone(y);yy.divisao[0].metodo=m.espargo.antes;
  assert.deepEqual(x,yy,'Espargo alterado para além da frase');
 }else assert.deepEqual(x,y,'Ficha alheia modificada: '+x.nome);
}
for(const name of m.provisorias){
 assert.deepEqual(after.plantas.find(x=>x.nome===name),before.plantas.find(x=>x.nome===name),'Ficha provisória alterada: '+name);
}
for(const [f,h] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]]){
 const localFile=fs.readFileSync(f,'utf8');const historic=sha(localFile)===h?localFile:show('44b16c4',f);
 assert.equal(sha(historic),h,'Ficheiro histórico: '+f);
}
const result=JSON.stringify(after,null,1)+'\n',output=sha(result);
if(m.output_sha256!==null)assert.equal(output,m.output_sha256,'SHA de plantas v184 divergente');
if(aplicar){assert.equal(localSha,m.base_sha256,'--aplicar exige plantas.json da base 44b16c4');fs.writeFileSync('plantas.json',result)}
if(verificar){assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 antes de --verificar');assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.output_sha256,'plantas.json não corresponde à v184 aplicada');}
console.log('Teste v184 OK: 14 revisões, 2 notas null→texto, Espargo e contagem mensal; SHA plantas.json: '+output);
