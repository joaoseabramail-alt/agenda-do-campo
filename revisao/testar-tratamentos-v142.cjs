// v142 — audita cobertura completa por problema, fontes e imutabilidade histórica.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-tratamentos-v142.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const current=fs.readFileSync('tratamentos.json','utf8'),got=sha(current);
const historical=got===m.base_treat_sha256?current:(process.env.AGENDA_V142_BASE?fs.readFileSync(process.env.AGENDA_V142_BASE,'utf8'):show('e24ddb4','tratamentos.json'));
assert.equal(sha(historical),m.base_treat_sha256,'Base v142 inválida');assert.equal(m.base,'e24ddb4');assert.equal(m.cache,'agenda-v142');
const result=make(historical);assert.equal(sha(result),m.output_treat_sha256,'SHA v142 de saída incorreto');
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_treat_sha256,'Não aplicar duas vezes');fs.writeFileSync('tratamentos.json',result);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_treat_sha256);
const before=JSON.parse(historical),after=JSON.parse(result);
assert.equal(before.tratamentos.length,after.tratamentos.length,'Grupos alterados');
assert.equal(before.tratamentos.reduce((a,g)=>a+g.intervencoes.length,0),131,'Base não tem 131 intervenções');
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const problems={
 'Pinheiro-manso e pinheiro-bravo':[['processionaria'],['nematodo']],
 'Citrinos':[['mineira'],['cochonilha','cochonilhas'],['afideos']],
 'Castanheiro':[['tinta'],['cancro'],['vespa-das-galhas','vespa das galhas','galhas']],
 'Ameixeira e damasqueiro':[['moniliose'],['afideos']],
 'Nogueira':[['bacteriose'],['antracnose']],
 'Feijoa':[['cochonilha','cochonilhas'],['manchas foliares']],
 'Fava, ervilha e feijão':[['afideos'],['ferrugem']],
 'Sobreiro':[['phytophthora','fitoftora','fitoftora'],['declinio']],
 'Amieiro':[['phytophthora','fitoftora','fitoftora']]
};
for(let idx=0;idx<before.tratamentos.length;idx++){
 const a=before.tratamentos[idx],b=after.tratamentos[idx];
 for(const field of ['grupo','especies','problemas','vigiar'])assert.deepEqual(a[field],b[field],field+' '+a.grupo);
 assert.deepEqual(b.intervencoes.slice(0,a.intervencoes.length),a.intervencoes,'Modificação de intervenção anterior em '+a.grupo);
 const added=m.alteracoes.filter(c=>c.indice===idx).map(c=>c.intervencao);
 assert.deepEqual(b.intervencoes.slice(a.intervencoes.length),added,'Adições inesperadas em '+a.grupo);
 for(const row of added){assert.equal(row.tipo,'monitorizacao');assert(row.meses.every(x=>a.vigiar.includes(x)));assert(row.texto.length<=250,'Texto superior a 250 caracteres');assert(!/\b(?:dose|pulveriza[cç][aã]o|fungicida|inseticida)\b/i.test(row.texto),'Produto ou dose');assert(row.revisao.fontes.length>0);for(const f of row.revisao.fontes)assert(f.titulo&&f.url.startsWith('https://')&&f.seccao&&f.consultado==='2026-12-22');}
 if(problems[a.grupo])for(const month of a.vigiar){
  const active=b.intervencoes.filter(i=>i.meses.includes(month));const hasMonitor=active.some(i=>i.tipo==='monitorizacao');const visible=active.map(i=>i.texto).join(' ')+(hasMonitor?'':' '+b.problemas);
  for(const options of problems[a.grupo])assert(options.some(p=>norm(visible).includes(norm(p))),`Problema oculto: ${a.grupo} mês ${month}, ${options.join('/')}`);
 }
}
assert.equal(m.alteracoes.length,15);assert.equal(after.tratamentos.reduce((a,g)=>a+g.intervencoes.length,0),146);
assert.equal(sha((()=>{const cur=fs.readFileSync('plantas.json','utf8');return sha(cur)===m.plant_sha256?cur:show('4f921c8','plantas.json');})()),m.plant_sha256,'plantas.json alterado');
// A BASE continua e24ddb4; a versão publicada é 1866b00.
const pub=got===m.base_treat_sha256||got===m.output_treat_sha256?fs.readFileSync('sw.js','utf8'):show('1866b00','sw.js');
assert(/const C=["']agenda-v142["']/.test(pub),'Cache publicada v142 inválida');
if(got!==m.base_treat_sha256&&got!==m.output_treat_sha256)assert.equal(sha(show('1866b00','tratamentos.json')),m.output_treat_sha256,'OUTPUT publicado v142 incorreto');
console.log('Teste v142 OK: 15 novas intervenções, cobertura integral de 9 grupos e 131 intervenções antigas preservadas.');
