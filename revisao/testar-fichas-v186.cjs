'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v186.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:24_000_000});
const apply=process.argv.includes('--aplicar'),verify=process.argv.includes('--verificar'),manifestOnly=process.argv.includes('--manifest-only');
assert(!(apply&&verify),'Escolha apenas --aplicar ou --verificar');
assert.equal(m.versao,'v186-r2');assert.equal(m.base_commit,'23e1585');assert.equal(m.cache,'agenda-v186');
assert.equal(m.base_sha256,'f691ed2cb8f66d59b54463207b9d84c11a884f71b5190c6251f453938c8257d0');
assert.equal(m.alteracoes.length,8);assert.equal(new Set(m.alteracoes.map(a=>a.nome)).size,8);
assert.equal(m.output_sha256===null||/^[a-f0-9]{64}$/.test(m.output_sha256),true,'SHA de saída malformado');
for(const a of m.alteracoes){
 assert(['propagacao.sementeira','sementeira','recolha_sementes'].includes(a.campo));
 assert(['parcial','provisorio'].includes(a.revisao.estado));
 const {verificado,por_rever}=a.revisao;
 assert.equal(new Set(verificado).size,verificado.length);assert.equal(new Set(por_rever).size,por_rever.length);
 for(const field of a.fonte.sustenta)assert(verificado.includes(field),'Fonte sustenta aspeto não verificado: '+a.nome+'/'+field);
 for(const field of verificado)assert(a.fonte.sustenta.includes(field),'Sem fonte para aspeto verificado: '+a.nome+'/'+field);
 assert(!verificado.some(x=>por_rever.includes(x)),'Alcance contraditório: '+a.nome);
 assert.equal(a.fonte.consultado,'2026-12-29');assert(a.fonte.url.startsWith('https://'));
}
assert.deepEqual(m.sem_alteracao,['Árvore-de-ferro','Osmanto','Pitósporo-de-folha-fina (kohuhu)','Loureiro']);
assert.deepEqual(m.contagens_sementeira_informadas_antes,[2,6,69,70,28,6,1,0,4,46,47,4]);
assert.deepEqual(m.contagens_sementeira_informadas_depois,[2,6,69,70,28,6,1,0,4,44,45,4]);
assert(m.alteracoes.every(x=>x.nome!=='Loureiro'),'Loureiro não pode constar das alterações');
if(manifestOnly){console.log('Manifesto v186-r2 OK: 8 alterações, fontes/alcance e contagens declaradas');process.exit(0)}
// Sem argumentos: execução sempre sobre o commit histórico para resistir a futuras versões.
const raw=show('23e1585','plantas.json');assert.equal(sha(raw),m.base_sha256,'SHA da base 23e1585 divergente');
const original=JSON.parse(raw),next=JSON.parse(raw);assert.equal(original.plantas.length,161);
const getField=(p,c)=>c==='propagacao.sementeira'?p.propagacao.sementeira:p[c];
const oldField=(p,c)=>c==='recolha_sementes'?{meses:p.recolha_sementes}:getField(p,c);
const find=(list,n)=>{const x=list.find(p=>p.nome===n);assert(x,'Planta não encontrada: '+n);return x};
for(const a of m.alteracoes){
 const before=find(original.plantas,a.nome),p=find(next.plantas,a.nome),old=oldField(before,a.campo);
 assert.deepEqual(old,a.antes,`Base integral divergente ${a.nome}/${a.campo}`);
 const t=getField(p,a.campo);
 if(a.campo==='recolha_sementes')p.recolha_sementes=structuredClone(a.depois.meses);
 else for(const [key,val] of Object.entries(a.depois))t[key]=structuredClone(val);
 const key=a.campo==='propagacao.sementeira'?'propagacao.sementeira':a.campo;
 const r=p.revisao[key];assert(r,`Revisão em falta: ${a.nome}`);assert.equal(r.estado,'provisorio',`Estado de origem inesperado: ${a.nome}`);
 r.estado=a.revisao.estado;r.data_revisao='2026-12-29';
 r.alcance={verificado:structuredClone(a.revisao.verificado),por_rever:structuredClone(a.revisao.por_rever)};
 assert(!r.fontes.some(f=>f.url===a.fonte.url),'URL já registado: '+a.nome);
 r.fontes.push(structuredClone(a.fonte));r.nota=a.revisao.nota;
}
for(let i=0;i<original.plantas.length;i++){
 const a=original.plantas[i],b=next.plantas[i],change=m.alteracoes.find(z=>z.nome===a.nome);
 if(!change)assert.deepEqual(a,b,'Alteração não autorizada: '+a.nome);
 else{
  const a2=structuredClone(a),b2=structuredClone(b),key=change.campo;
  if(key==='propagacao.sementeira'){delete a2.propagacao.sementeira;delete b2.propagacao.sementeira;}
  else{delete a2[key];delete b2[key];}
  delete a2.revisao[key];delete b2.revisao[key];
  assert.deepEqual(a2,b2,'Alteração fora do campo autorizado: '+a.nome);
 }
}
for(const n of m.sem_alteracao)assert.deepEqual(find(original.plantas,n),find(next.plantas,n));
const fm=n=>getField(find(next.plantas,n),'propagacao.sementeira');
assert.deepEqual(fm('Fotínia').meses,[]);assert.deepEqual(fm('Alfeneiro-do-japão').meses,[]);
assert.equal(fm('Alfeneiro-do-japão').nota,find(original.plantas,'Alfeneiro-do-japão').propagacao.sementeira.nota,'Nota anti-dispersão perdida');
assert.deepEqual(find(next.plantas,'Pereira-brava').propagacao.sementeira.meses,[]);
assert.deepEqual(find(next.plantas,'Nabo e nabiças').sementeira.meses,[7,8,9,10,11]);
assert.deepEqual(find(next.plantas,'Pinheiro-bravo').recolha_sementes,[1,2,3,4,5]);
assert.deepEqual(find(original.plantas,'Loureiro'),find(next.plantas,'Loureiro'),'Loureiro deve ficar integralmente inalterado');
assert.equal(fm('Fotínia').nota,'Multiplique por estacas semilenhosas no verão.');
assert.equal(fm('Polígala').nota,'Semeie na primavera, a 15–18 °C.');
assert(fm('Pereira-brava').nota.endsWith('Raramente produz sementes viáveis.'));
// Confirma deltas da contagem comunicada pelo revisor; não a equipara à soma bruta do JSON.
let delta=Array(12).fill(0);
for(const a of m.alteracoes){if(a.campo==='recolha_sementes')continue;
 const x=find(original.plantas,a.nome),y=find(next.plantas,a.nome);
 const xs=new Set(getField(x,a.campo).meses),ys=new Set(getField(y,a.campo).meses);
 for(let k=1;k<=12;k++)delta[k-1]+=Number(ys.has(k))-Number(xs.has(k));
}
assert.deepEqual(m.contagens_sementeira_informadas_antes.map((n,i)=>n+delta[i]),m.contagens_sementeira_informadas_depois,'Contagens do revisor não reconciliadas');
for(const [f,h] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]])assert.equal(sha(show('23e1585',f)),h,`SHA histórico ${f}`);
const output=JSON.stringify(next,null,1)+'\n';const outHash=sha(output);
if(m.output_sha256!==null)assert.equal(outHash,m.output_sha256,'Hash de resultado diverge');
if(apply){
 const live=fs.readFileSync('plantas.json','utf8');assert.equal(sha(live),m.base_sha256,'--aplicar exige plantas.json original de 23e1585');
 fs.writeFileSync('plantas.json',output,'utf8');
}else if(verify){
 assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 antes de --verificar');
 assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.output_sha256,'Ficheiro atual não corresponde ao resultado v186');
 assert(fs.readFileSync('sw.js','utf8').includes('agenda-v186'),'Cache deve ser agenda-v186');
}
console.log(`Teste v186-r2 OK: 8 alterações históricas; SHA-256 plantas.json: ${outHash}`);
