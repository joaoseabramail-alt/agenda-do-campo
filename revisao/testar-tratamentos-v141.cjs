// v141 — ordem das intervenções antigas, cobertura dos problemas, fontes e isolamento histórico.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));const {sha,make,m}=require('./gerar-tratamentos-v141.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('tratamentos.json','utf8'),got=sha(raw);
const historical=got===m.base_treat_sha256?raw:(process.env.AGENDA_V141_BASE?fs.readFileSync(process.env.AGENDA_V141_BASE,'utf8'):show('426d3d9','tratamentos.json'));
assert.equal(sha(historical),m.base_treat_sha256,'BASE v141 incorreta');assert.equal(m.base,'426d3d9');assert.equal(m.cache,'agenda-v141');
const expected=make(historical);assert.equal(sha(expected),m.output_treat_sha256);
if(process.argv.includes('--aplicar')){assert.equal(got,m.base_treat_sha256);fs.writeFileSync('tratamentos.json',expected);}
if(process.argv.includes('--verificar'))assert.equal(got,m.output_treat_sha256);
if(got!==m.base_treat_sha256&&got!==m.output_treat_sha256)assert.equal(sha(show('e24ddb4','tratamentos.json')),m.output_treat_sha256,'OUTPUT publicado v141 diferente');
const old=JSON.parse(historical),fresh=JSON.parse(expected);assert.equal(old.tratamentos.length,fresh.tratamentos.length);
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const aliases={
'Macieira e pereira':['pedrado','bichado','fogo bacteriano'],'Pessegueiro e nectarina':['lepra','moniliose'],'Cerejeira':['mosca-da-cereja','cancro bacteriano'],'Oliveira':['mosca-da-azeitona','olho-de-pavão'],'Tomate':['míldio','tuta','mosca-branca'],'Melancia, melão e pepino':['oídio','míldio','ácaros'],'Morangueiro':['botrytis','oídio'],'Figueira':['cochonilhas','podridão'],'Kiwi':['psa'],'Framboeseira e groselheira':['botrytis','ferrugem'],'Romãzeira':['afídeos','podridão'],'Pimento e beringela':['afídeos','ácaros','mosca-branca'],'Couves e brócolos':['lagartas','pulgões|afídeos das couves','lesmas']};
const merged=new Set(['Melancia, melão e pepino','Morangueiro','Figueira']);
for(let idx=0;idx<old.tratamentos.length;idx++){
 const a=old.tratamentos[idx],b=fresh.tratamentos[idx],change=m.alteracoes.find(x=>x.indice===idx);
 for(const field of ['grupo','especies','problemas','vigiar'])assert.deepEqual(a[field],b[field],field+' '+a.grupo);
 if(!change){assert.deepEqual(a,b,'Alteração não autorizada '+a.grupo);continue;}
 assert(aliases[a.grupo]);
 if(merged.has(a.grupo)){
  assert.deepEqual(b.intervencoes,a.intervencoes.slice(0,-1).map((v,i)=>i===change.merged_position?change.merged:v));
  assert.equal(b.intervencoes.length,a.intervencoes.length-1,'Fusão deve reduzir o número de intervenções');
  assert(change.merged.revisao.fontes.length>=2,'Fontes das duas intervenções preservadas');
 }else assert.deepEqual(b.intervencoes.slice(0,a.intervencoes.length-1),a.intervencoes.slice(0,-1),'Intervenções antigas alteradas fora das três fusões');
 for(const month of a.vigiar){const vis=b.intervencoes.filter(i=>i.tipo==='monitorizacao'&&i.meses.includes(month)).map(i=>i.texto).join(' ');const n=norm(vis);for(const alias of aliases[a.grupo])assert(alias.split('|').some(a=>n.includes(norm(a))),`Omitido ${alias} ${a.grupo} ${month}`);
  if(a.grupo==='Morangueiro')assert(!/tempo seco e humido/i.test(vis));
  if(a.grupo==='Kiwi')assert(!/antes de cortes, pe[çc]a orienta/i.test(vis));
  if(a.grupo==='Macieira e pereira')assert(!/n[aã]o corte nem mova/i.test(vis));
 }
}
// Imutabilidade das 115 intervenções da v139: só as três fusões permitidas podem alterá-las.
const raw139=process.env.AGENDA_V141_ANTERIOR?fs.readFileSync(process.env.AGENDA_V141_ANTERIOR,'utf8'):show('6668493','tratamentos.json');
assert.equal(sha(raw139),'50cb42d0ecf6d82efefef89ef626a02fa7791ed6f8793b6ccd9399d48f928c0b');
const hist139=JSON.parse(raw139);assert.equal(hist139.tratamentos.reduce((a,g)=>a+g.intervencoes.length,0),115);
for(let idx=0;idx<hist139.tratamentos.length;idx++){
 const old139=hist139.tratamentos[idx],now=fresh.tratamentos[idx];assert.equal(old139.grupo,now.grupo);
 for(let j=0;j<old139.intervencoes.length;j++){
  if(merged.has(old139.grupo)&&j===old139.intervencoes.length-1){assert.equal(now.intervencoes[j].tipo,'monitorizacao');assert.equal(now.intervencoes[j].meses.join(','),old139.intervencoes[j].meses.join(','));continue;}
  assert.deepEqual(now.intervencoes[j],old139.intervencoes[j],`Intervenção da v139 alterada: ${old139.grupo} ${j}`);
 }
}
assert.equal(m.alteracoes.length,13);
assert.equal(sha((()=>{const cur=fs.readFileSync('plantas.json','utf8');return sha(cur)===m.plant_sha256?cur:show('4f921c8','plantas.json');})()),m.plant_sha256);
let sw;const currentSw=fs.readFileSync('sw.js','utf8');if(/const C=["']agenda-v141["']/.test(currentSw))sw=currentSw;else sw=show('e24ddb4','sw.js');
assert(sw&&/const C=["']agenda-v141["']/.test(sw));
console.log('Teste v141 OK: cobertura mensal completa, 13 grupos, três fusões e intervenção histórica preservada.');
