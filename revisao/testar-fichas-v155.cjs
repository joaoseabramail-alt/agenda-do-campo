// v155: histórico isolado, alterações autorizadas, números e pontuação.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-fichas-v155.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),got=sha(raw);
const base=got===m.base_plant_sha256?raw:(process.env.AGENDA_V155_BASE?fs.readFileSync(process.env.AGENDA_V155_BASE,'utf8'):show('1e1059b','plantas.json'));
assert.equal(sha(base),m.base_plant_sha256);assert.equal(m.base,'1e1059b');assert.equal(m.cache,'agenda-v155');
const expected=make(base);assert.equal(sha(expected),m.output_plant_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_plant_sha256,'Já aplicada');fs.writeFileSync('plantas.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_plant_sha256);
const localSw=fs.readFileSync('sw.js','utf8');
const sw=(got===m.base_plant_sha256||got===m.output_plant_sha256)&&/const C=["']agenda-v155["']/.test(localSw)?localSw:show('d4934c5','sw.js');
assert.equal(sha(show('d4934c5','plantas.json')),m.output_plant_sha256,'OUTPUT publicado v155 divergente');
assert(/const C=["']agenda-v155["']/.test(sw),'Cache v155 incorreta');
const old=JSON.parse(base),next=JSON.parse(expected),before=new Map(old.plantas.map(p=>[p.id,p]));
const numbers=s=>(s.match(/\d+/g)||[]).sort();
const key=c=>c.id+'|'+c.caminho.join('.');assert.equal(new Set(m.alteracoes.map(key)).size,m.alteracoes.length);
for(const c of m.alteracoes){assert.deepEqual(numbers(c.antes),numbers(c.depois),'Números perdidos em '+key(c));assert(c.caminho.join('.')==='nota_variedade'||c.caminho.join('.')==='divisao.0.metodo'||c.caminho.join('.')==='propagacao.sementeira.nota');}
for(const p of next.plantas){const q=before.get(p.id);assert(q);const c=structuredClone(p);for(const ch of m.alteracoes.filter(x=>x.id===p.id).reverse()){let o=c;for(const k of ch.caminho.slice(0,-1))o=o[k];assert.deepEqual(o[ch.caminho.at(-1)],ch.depois);o[ch.caminho.at(-1)]=ch.antes;}assert.deepEqual(c,q,'Fora do âmbito: '+p.id);}
const count=(db,k,mo)=>db.plantas.reduce((n,p)=>n+(p.propagacao?.[k]?.meses||[]).includes(mo),0);
for(const k of ['sementeira','estacas','enxertia','alporquia','divisao'])for(let mo=1;mo<=12;mo++)assert.equal(count(old,k,mo),count(next,k,mo),k+'/'+mo);
for(const p of next.plantas){const q=before.get(p.id);for(const k of ['plantacao','poda','colheita','revisao','categoria','nome','toxicidade','nota_sardoura'])assert.deepEqual(p[k],q[k],k+'/'+p.id);}
for(const id of ['ameixeira','amendoeira','cerejeira','damasqueiro','macieira','nectarina','pereira','pessegueiro']){
 const s=next.plantas.find(x=>x.id===id).propagacao.sementeira.nota;
 assert(/inverno[\s\S]*dias[\s\S]*Depois semeie/.test(s),id+' : frio antes de semear');assert(/porta-enxertos/.test(s));
}
assert(/ano de instalação\. Não divida/.test(next.plantas.find(x=>x.id==='espargo').divisao[0].metodo));
assert(/sementeira pode dar plantas diferentes/.test(next.plantas.find(x=>x.id==='goji').nota_variedade));
assert(/conservar a variedade, use estacas/.test(next.plantas.find(x=>x.id==='goji').nota_variedade));
// Alerta textual: minúscula + espaço + maiúscula sem pontuação, salvo nomes e siglas.
const suspect=/([a-zà-ÿ])\s+([A-ZÁÂÃÉÊÍÓÔÕÚÇ][a-zà-ÿ]{2,})/g;
const allowed=new Set(['Sardoura','Choupo','Fraxinus','Tilia','Chaenomeles','Populus','RHS','INIAV']);
for(const ch of m.alteracoes){const s=ch.depois;if(typeof s!=='string')continue;assert(!/\.\./.test(s),'Duplo ponto '+key(ch));let mm;while((mm=suspect.exec(s))){if(!allowed.has(mm[2]))throw Error('Possível falta de separador em '+key(ch)+': '+mm[0]);}suspect.lastIndex=0;}
assert.equal(sha(sha(fs.readFileSync('tratamentos.json','utf8'))===(m.base_treat_sha256||m.treat_sha256)?fs.readFileSync('tratamentos.json','utf8'):show('d4934c5','tratamentos.json')),m.treat_sha256);
console.log('Teste v155 OK',m.output_plant_sha256);
