const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v181.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:20_000_000});
const aplicar=process.argv.includes('--aplicar'),verificar=process.argv.includes('--verificar'),manifestOnly=process.argv.includes('--manifest-only');
assert.equal(m.base_commit,'eff0147');assert.equal(m.cache,'agenda-v181');
assert.equal(m.alteracoes.length,5);assert.equal(new Set(m.alteracoes.map(a=>a.nome)).size,5);
assert.match(m.base_sha256,/^[a-f0-9]{64}$/);
for(const a of m.alteracoes){
 assert.equal(typeof a.antes,'string');assert.equal(typeof a.depois,'string');
 assert(a.antes!==a.depois && a.depois.length<=260 && a.depois.length>0,'Texto inválido: '+a.nome);
 assert(Array.isArray(a.fontes_novas)&&a.fontes_novas.length>0);
 const urls=a.fontes_novas.map(f=>f.url);assert.equal(new Set(urls).size,urls.length);
 for(const f of a.fontes_novas){assert(f.url.startsWith('https://'));assert(f.sustenta.includes('texto'));}
 for(const token of ['crianças','caroço','cães','restos de vindima','folhas','caules','frutos','luz'])if(a.antes.includes(token))assert(a.depois.includes(token),`Segurança perdida: ${a.nome}/${token}`);
}
// Auditoria de estrutura do manifesto; não simula nem publica dados.
if(manifestOnly){console.log('Manifesto v181 OK: 5 avisos, fontes, limites e segurança; SHA de saída por calcular');process.exit(0)}
// O SHA-256 desconhecido só é permitido na operação --aplicar.
if(!aplicar)assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 após --aplicar');
else assert(m.output_sha256===null||/^[a-f0-9]{64}$/.test(m.output_sha256));
const local=fs.readFileSync('plantas.json','utf8'),localSha=sha(local);
const base=localSha===m.base_sha256?local:(process.env.AGENDA_V181_BASE?fs.readFileSync(process.env.AGENDA_V181_BASE,'utf8'):show('eff0147','plantas.json'));
assert.equal(sha(base),m.base_sha256,'BASE deve ser plantas.json integral de eff0147');
const before=JSON.parse(base),after=JSON.parse(base);assert.equal(before.plantas.length,161);
for(const a of m.alteracoes){
 const p=after.plantas.find(x=>x.nome===a.nome);assert(p,'Planta desconhecida: '+a.nome);
 assert.equal(p.toxicidade,a.antes,'Toxicidade da base diferente: '+a.nome);
 assert(p.revisao&&p.revisao.toxicidade,'Revisão em falta: '+a.nome);
 p.toxicidade=a.depois;
 const rev=p.revisao.toxicidade;
 for(const f of a.fontes_novas){
  assert(!rev.fontes.some(x=>x.url===f.url),'Fonte já registada: '+a.nome+' '+f.url);
  rev.fontes.push(f);
 }
 rev.data_revisao='2026-12-24';
}
const result=JSON.stringify(after,null,1)+'\n',output=sha(result);
if(m.output_sha256!==null)assert.equal(output,m.output_sha256,'SHA da saída v181');
const omit=p=>{const x=structuredClone(p);delete x.toxicidade;delete x.revisao.toxicidade;return x};
let changed=0;
for(let i=0;i<before.plantas.length;i++){
 const x=before.plantas[i],y=after.plantas[i],a=m.alteracoes.find(z=>z.nome===x.nome);
 assert.deepEqual(omit(x),omit(y),'Outro campo alterado: '+x.nome);
 if(a){changed++;assert.equal(y.toxicidade,a.depois);assert.deepEqual(y.revisao.toxicidade.fontes.slice(0,x.revisao.toxicidade.fontes.length),x.revisao.toxicidade.fontes);
  assert.equal(y.revisao.toxicidade.fontes.length,x.revisao.toxicidade.fontes.length+a.fontes_novas.length);
  assert.equal(y.revisao.toxicidade.estado,x.revisao.toxicidade.estado);
 }else assert.deepEqual(y,x,'Planta não autorizada alterada: '+x.nome);
}
assert.equal(changed,5);
for(const n of m.inalteradas)assert.deepEqual(before.plantas.find(x=>x.nome===n),after.plantas.find(x=>x.nome===n));
for(const [file,expected] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]]){
 const current=fs.readFileSync(file,'utf8');const historic=sha(current)===expected?current:show('eff0147',file);
 assert.equal(sha(historic),expected,'Histórico '+file);
}
if(aplicar){assert.equal(localSha,m.base_sha256,'--aplicar requer plantas.json da v180');fs.writeFileSync('plantas.json',result);}
if(verificar)assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.output_sha256);
console.log(`Teste v181 OK: ${changed} avisos; plantas.json SHA-256 ${output}`);
console.log('tratamentos.json SHA-256 '+m.tratamentos_sha256);
console.log('calendario.json SHA-256 '+m.calendario_sha256);
if(aplicar&&m.output_sha256===null)console.log('Preencher output_sha256 no manifesto com '+output+' e voltar a executar --verificar');
