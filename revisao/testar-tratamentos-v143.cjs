// v143 — 58 grupos, cobertura visível por problema e imutabilidade histórica.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,make,m}=require('./gerar-tratamentos-v143.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('tratamentos.json','utf8'),got=sha(raw);
const base=got===m.base_treat_sha256?raw:(process.env.AGENDA_V143_BASE?fs.readFileSync(process.env.AGENDA_V143_BASE,'utf8'):show('1866b00','tratamentos.json'));
assert.equal(sha(base),m.base_treat_sha256,'BASE da v143 incorreta');assert.equal(m.base,'1866b00');assert.equal(m.cache,'agenda-v143');
const expected=make(base);assert.equal(sha(expected),m.output_treat_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_treat_sha256,'A v143 já foi aplicada');fs.writeFileSync('tratamentos.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_treat_sha256,'O ficheiro atual não corresponde à v143');
if(got!==m.base_treat_sha256&&got!==m.output_treat_sha256)assert.equal(sha(show('5989d30','tratamentos.json')),m.output_treat_sha256,'OUTPUT v143 publicado diferente');
const before=JSON.parse(base),after=JSON.parse(expected);assert.equal(after.tratamentos.length,58);
const count=db=>db.tratamentos.reduce((n,g)=>n+g.intervencoes.length,0);assert.equal(count(before),146);assert.equal(count(after),166);
const p=m.correcao_pinheiro;
for(let idx=0;idx<58;idx++){
 const a=before.tratamentos[idx],b=after.tratamentos[idx];
 for(const field of ['grupo','especies','problemas','vigiar'])assert.deepEqual(a[field],b[field],field+' '+a.grupo);
 const orig=structuredClone(a.intervencoes);
 if(idx===p.indice){assert.equal(orig[p.posicao].texto,p.anterior);orig[p.posicao].texto=p.novo;}
 assert.deepEqual(b.intervencoes.slice(0,a.intervencoes.length),orig,'Intervenção anterior modificada '+a.grupo);
 const add=m.alteracoes.filter(c=>c.indice===idx).map(c=>c.intervencao);
 assert.deepEqual(b.intervencoes.slice(a.intervencoes.length),add,'Adições inesperadas '+a.grupo);
 for(const n of add){assert.equal(n.tipo,'monitorizacao');assert(n.meses.every(x=>a.vigiar.includes(x)));assert(n.texto.length<=220,'Texto >220 em '+a.grupo);assert(n.revisao.fontes.length>0);for(const f of n.revisao.fontes)assert(f.titulo&&f.url.startsWith('https://')&&f.seccao&&f.consultado==='2026-12-22');}
}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const aliases={
 'Carvalhos':[['oidio'],['processionaria']], 'Buxo':[['traca','lagartas']],
 'Roseira':[['oidio'],['ferrugem'],['mancha-negra','mancha negra']],
 'Camélia e azálea':[['cochonilha','cochonilhas'],['clorose']],
 'Loureiro':[['psila'],['cochonilha','cochonilhas']],
 'Plátano':[['antracnose'],['tigre-do-platano','tigre do platano']],
 'Hortênsia':[['clorose'],['oidio']],
 'Extremosa':[['oidio'],['afideos','pulgoes']],
 'Loendro':[['afideos','pulgoes'],['cochonilha','cochonilhas']],
 'Quaresmeira':[['acaros'],['cochonilha','cochonilhas']],
 'Sardinheira':[['borboleta-do-geranio','borboleta do geranio']]
};
// Para os restantes grupos, os nomes originais são divididos em alvos com aliases conhecidos.
const extra={
 'Macieira e pereira':[['pedrado'],['bichado'],['fogo bacteriano']],
 'Pessegueiro e nectarina':[['lepra'],['moniliose']],
 'Ameixeira e damasqueiro':[['moniliose'],['afideos','pulgoes']],
 'Cerejeira':[['mosca da cereja','mosca-da-cereja'],['cancro bacteriano']],
 'Amendoeira':[['moniliose'],['crivado']],
 'Oliveira':[['mosca da azeitona','mosca-da-azeitona'],['olho-de-pavao']],
 'Videira e uva de mesa':[['mildio'],['oidio'],['podridao cinzenta','botrytis']],
 'Citrinos':[['mineira'],['cochonilha'],['afideos']],
 'Castanheiro':[['tinta'],['cancro'],['vespa-das-galhas','galhas']],
 'Nogueira':[['bacteriose'],['antracnose']],
 'Figueira':[['cochonilha'],['podridao','azedamento']],
 'Feijoa':[['cochonilha'],['manchas foliares']],
 'Romãzeira':[['afideos'],['podridao']],
 'Kiwi':[['psa','cancro bacteriano']],
 'Mirtilo':[['clorose'],['podridao radicular']],
 'Morangueiro':[['botrytis','podridao cinzenta'],['oidio']],
 'Framboeseira e groselheira':[['botrytis'],['ferrugem']],
 'Tomate':[['mildio'],['tuta','traca-do-tomateiro'],['mosca-branca']],
 'Batata':[['mildio'],['escaravelho']],
 'Pimento e beringela':[['afideos'],['acaros'],['mosca-branca']],
 'Abóbora e curgete':[['oidio'],['mildio']],
 'Melancia, melão e pepino':[['oidio'],['mildio'],['acaros']],
 'Couves e brócolos':[['lagartas'],['pulgoes','afideos'],['lesmas']],
 'Alho, cebola e alho-francês':[['ferrugem'],['mildio']],
 'Alface, acelga e espinafre':[['lesmas'],['mildio']],
 'Fava, ervilha e feijão':[['afideos'],['ferrugem']],
 'Cenoura':[['mosca da cenoura','mosca-da-cenoura']],
 'Pinheiro-manso e pinheiro-bravo':[['processionaria'],['nematodo']],
 'Sobreiro':[['phytophthora','fitoftora'],['declinio']],
 'Amieiro':[['phytophthora','fitoftora']],
};
const total={};let remaining=[];
for(const g of after.tratamentos){
 const targets=aliases[g.grupo]||extra[g.grupo]||g.problemas.split(/,|;| e (?=[a-záàâãéêíóôõú])/i).map(s=>[s.trim()]);
 for(const month of g.vigiar){const active=g.intervencoes.filter(i=>i.meses.includes(month));const monitored=active.some(i=>i.tipo==='monitorizacao');const visible=active.map(i=>i.texto).join(' ')+(monitored?'':' '+g.problemas);
 const absent=targets.filter(opts=>!opts.some(t=>norm(visible).includes(norm(t)))).map(opts=>opts[0]);
 if(absent.length)remaining.push({grupo:g.grupo,mes:month,ausentes:absent});
 }
 total[g.grupo]=targets.length;
}
for(const g of Object.keys(aliases))assert(!remaining.some(x=>x.grupo===g),`Grupo abrangido com problema oculto: ${g} ${JSON.stringify(remaining.filter(x=>x.grupo===g))}`);
assert.equal(sha((()=>{const cur=fs.readFileSync('plantas.json','utf8');return sha(cur)===m.plant_sha256?cur:show('4f921c8','plantas.json');})()),m.plant_sha256);
const sw=got===m.base_treat_sha256||got===m.output_treat_sha256?fs.readFileSync('sw.js','utf8'):show('5989d30','sw.js');
assert(/const C=["']agenda-v143["']/.test(sw),'Cache v143 incorreta');
console.log('Teste v143 OK — 20 novas intervenções; 11 grupos corrigidos; 146 anteriores preservadas salvo 1 texto do pinheiro.');
console.log('Auditoria global de 58 grupos: '+remaining.length+' meses-grupo com possíveis lacunas (inclui candidatos lexicais):');
for(const row of remaining)console.log('  '+row.grupo+' / mês '+row.mes+': '+row.ausentes.join(', '));
if(process.env.AGENDA_V143_AUDIT_OUT)fs.writeFileSync(process.env.AGENDA_V143_AUDIT_OUT,JSON.stringify(remaining,null,2)+'\n');
