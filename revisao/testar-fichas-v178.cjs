const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');process.chdir(root);
const m=require('./alteracoes-v178.json'),sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:10000000});
assert.equal(m.base_commit,'5c8c001');assert.equal(m.cache,'agenda-v178');assert.equal(m.alteracoes.length,4);
const nomes=new Set();
for(const a of m.alteracoes){
 assert(!nomes.has(a.nome),'Duplicação');nomes.add(a.nome);
 assert.equal(typeof a.antes,'string');assert.equal(typeof a.depois,'string');
 assert(a.depois.startsWith(a.antes),'Texto de segurança original perdido: '+a.nome);
 assert(a.depois.length<=260,'Aviso excede 260 caracteres: '+a.nome);
 if(a.fonte_nova){assert(/^https:\/\//.test(a.fonte_nova.url));assert(a.fonte_nova.sustenta.includes('texto'));}
}
if(process.argv.includes('--manifest-only')){console.log('Teste v178 OK: manifesto real, 4 avisos e fontes válidas');process.exit(0)}
const local=fs.readFileSync('plantas.json','utf8'),localSha=sha(local);
const base=localSha===m.base_sha256?local:(process.env.AGENDA_V178_BASE?fs.readFileSync(process.env.AGENDA_V178_BASE,'utf8'):show('5c8c001','plantas.json'));
assert.equal(sha(base),m.base_sha256,'BASE deve ser plantas.json de 5c8c001');
const a=JSON.parse(base),b=JSON.parse(base);assert.equal(a.plantas.length,161);
for(const alter of m.alteracoes){
 const p=b.plantas.find(x=>x.nome===alter.nome);assert(p,'Planta não encontrada: '+alter.nome);
 assert.equal(p.toxicidade,alter.antes,'Aviso de base divergente: '+alter.nome);
 p.toxicidade=alter.depois;
 if(alter.fonte_nova){
  assert(['parcial','confirmado'].includes(p.revisao.toxicidade.estado));
  p.revisao.toxicidade.fontes.push(alter.fonte_nova);
  p.revisao.toxicidade.data_revisao='2026-12-24';
 }
}
const result=JSON.stringify(b,null,1)+'\n';assert.equal(sha(result),m.output_sha256,'SHA do resultado v178');
const strip=p=>{let x=structuredClone(p);delete x.toxicidade;delete x.revisao.toxicidade;return x};
let changed=0;
for(let i=0;i<a.plantas.length;i++){
 const x=a.plantas[i],y=b.plantas[i],alter=m.alteracoes.find(z=>z.nome===x.nome);
 assert.deepEqual(strip(x),strip(y),'Campo alheio alterado: '+x.nome);
 if(alter){changed++;assert.equal(y.toxicidade,alter.depois);
   for(const w of alter.antes.split(/\W+/u).filter(w=>w.length>=6))assert(y.toxicidade.includes(w),'Palavra anterior perdida: '+w);
   assert(y.revisao.toxicidade.fontes.length>=x.revisao.toxicidade.fontes.length);
 }else assert.deepEqual(x,y,'Ficha não autorizada: '+x.nome);
}
assert.equal(changed,4);
for(const [file,expected] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]]){
 const current=fs.readFileSync(file,'utf8');const historical=sha(current)===expected?current:show('5c8c001',file);
 assert.equal(sha(historical),expected,'Histórico '+file);
}
const sw=fs.readFileSync('sw.js','utf8');
if(process.argv.includes('--aplicar')){assert.equal(localSha,m.base_sha256,'--aplicar requer v177 em plantas.json');fs.writeFileSync('plantas.json',result)}
if(process.argv.includes('--verificar')){
 assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.output_sha256);
 assert(sw.includes('agenda-v178'),'Cache v178');
}
console.log(`Teste v178 OK: ${changed} avisos, dados restantes e hashes históricos verificados`);
