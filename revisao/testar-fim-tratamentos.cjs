// Após publicar a v85, executar uma vez com --aplicar. Sem argumentos só testa.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
process.chdir(require('node:path').join(__dirname,'..'));
const read=f=>fs.readFileSync(f,'utf8'),file='tratamentos.json',date='2026-12-16';
const git=(...args)=>require('node:child_process').execFileSync('git',args,{encoding:'utf8'});
const sha=s=>require('node:crypto').createHash('sha256').update(s).digest('hex');
const base=git('log','-1','--format=%H','-S','Traça-do-buxo: observe também','--',file).trim();
assert(base,'Falta o commit da ronda B');
const old=f=>git('show',base+':'+f),raw=old(file);
assert.equal(sha(raw),'20e581a4b473a08abffe84c97030acd9a87ebf1b6685e07b1e3a41c79c445554');
const refs=new Map();
for(const row of `bor0 Entre Douro e Minho 09/2025|Bichado|https://agrodigital.ccdr-n.pt/sia/Portals/0/Avisos/Circulares/EntreDouro/Circular%2009%20junho_%202025_%20EAEDM.pdf
pe2 UC IPM|Peach leaf curl|https://ipm.ucanr.edu/agriculture/nectarine/peach-leaf-curl/
che0 RHS|Bacterial canker, symptoms|https://www.rhs.org.uk/disease/bacterial-canker
ame0 INIAV|Manual de fruticultura, crivado|https://www.iniav.pt/images/Noticias/manual_de_fruticultura_amendoeira.pdf
ol0 DGAV|Olival, 6 e 7|https://snaa.dgav.pt/images/fichas_culturas/ficha_olival.pdf
uva0 Avisos do Douro 10/2025|Vinha, intervalo de segurança|https://agricultura.ccdr-n.pt/component/phocadownload/category/73-avisos-agricolas?download=846%3Acircular-ead-10-25
gra1 Kansas State|Protecting grapes from birds|https://hnr.k-state.edu/extension/horticulture-resource-center/horticulture-newsletter/documents/2024/july2024/07152024%20Newsletter%20028.pdf
che21 CCDR Norte|Poda de castanheiros, época e ferramentas|https://agrodigital.ccdr-n.pt/Aviso/ImagensDoSiteIcones/PodaCastanheiro/Manual_Poda_de_Castanheiros.pdf
ca0 Purdue|Chestnut weevils, management|https://ag.purdue.edu/department/btny/ppdl/potw-dept-folder/2021/chestnut-weevils.html
fr1 USDA APHIS|Medfly host list, Acca sellowiana|https://direct.aphis.usda.gov/sites/default/files/medfly-host-list.pdf
fei0 Entre Douro e Minho 15/2024|Ceratitis capitata|https://agrodigital.ccdr-n.pt/sia/Portals/0/Avisos/Circulares/EntreDouro/CIRC_15_2024_EAEDM.pdf
oid2 UMN|Powdery mildew of cucurbits|https://extension.umn.edu/agriculture/specialty-crops/vegetable-farming/disease-management/powdery-mildew-of-cucurbits
pin0 ICNF|Processionária, outono e inverno|https://www.icnf.pt/api/file/doc/412f00324c90eb6c
ami0 Forest Research|Phytophthora of alder, symptoms|https://www.forestresearch.gov.uk/tools-and-resources/pests-and-diseases/database/phytophthora-disease-of-alder-phytophthora-alni/
bi1 Forest Research|Biosecurity, cleaning|https://www.forestresearch.gov.uk/climate-change/risks/pests-and-diseases/biosecurity/
pla0 UC IPM|Anthracnose, management|https://ipm.ucanr.edu/home-and-landscape/anthracnose-diseases/
qua0 UC IPM|Spider mites, identification|https://ipm.ucanr.edu/home-and-landscape/spider-mites/
med0 RHS|Arbutus leaf spots, control|https://www.rhs.org.uk/disease/arbutus-leaf-spots
nab0 UMN|Flea beetles, damage and row covers|https://extension.umn.edu/garden-and-home/yard-and-garden/yard-and-garden-insects/flea-beetles
na0 RHS|Flea beetles on brassicas, control|https://www.rhs.org.uk/biodiversity/flea-beetles-on-brassicas-and-allied-plants`.split('\n')){
 const [name,seccao,url]=row.split('|'),i=name.indexOf(' ');
 refs.set(name.slice(0,i),{titulo:name.slice(i+1),url,seccao,consultado:date,sustenta:['texto']});
}
const evidence=`1 Pessegueiro:Lepra 93 49c08a737559ef5ee52e9618c67da90e883450f75b47127f001fa6bcc9059ac0 2645 2027-01-11 Pessegueiro|Lepra
1 Nectarina:Lepra 57 889727505036c6b8591c582f3e225c08e46f79624e17eefc0ad99274c9874161 0242 2027-10-25 Nectarina|Lepra
3 Cerejeira:Cancro 29 ad070fb0aa9823b75612a04d1136db91dfb4e1ce887d522bd9b4ec03f9dd2cce 2271 2027-12-31 Cerejeira|Cancro-bacteriano
4 Amendoeira:Crivado 54 63680abc20d0907f317687ee53e1629e4057f62ba2b579fe1644b11062b2e6b0 1797 2031-05-18 Amendoeira|Crivado
5 Oliveira:Olho 149 b30ae46d2d28b1bad805071d6858b93646ede56ef82bb2e3bfb59c420635f350 0106 2027-02-10 Oliveira|Olho-de-pavão
5 Oliveira:Gafa 65 c8ae0d28dd5d89cb8ae3106627f658733c99dd09eb43f9e9e21f39253ca95298 1797 2031-05-18 Oliveira|Gafa
20 Abóbora:Oídio 404 dc358c72cf62cee9dd9f68017c3fb7ebda8aa75696e666921918cc8e73f92a0b 2242 2027-12-31 Abóbora (abóbora-almiscarada, abóbora-manteiga)|Oídio
20 Courgette:Oídio 149 7fa7636ae603163b12aafdf3dcf5be9c2c24ddfa861d7633cb26eec17f6cd341 1013 2031-04-22 Aboborinha (="courgette")|Oídio
21 Melancia:Oídio 123 c704ca816d7d0b762c85df9d6ded7c9587e35409c39ce5881d20b91f022028fd 1676 2030-08-20 Melancia|Oídio
21 Meloeiro:Oídio 165 8d84ee81e5d9bc2b787afa8978d9186036e3c96dc9bd4d307fe82fd407744147 0106 2027-02-10 Meloeiro|Oídio
21 Pepino:Oídio 188 53cea4840f92295f5fb37b0a2366c4adb569152eb2d09180775ac7acd18f7e44 1013 2031-04-22 Pepino|Oídio
32 Pinheiro:Processionária 20 456245edf3019c49284991026ec8a6d60f7be300cf917a5ca0ab4cc0b563a6b8 0172 2031-07-09 Pinheiro-bravo|Processionária-do-pinheiro
32 Pinheiro:Processionária 20 456245edf3019c49284991026ec8a6d60f7be300cf917a5ca0ab4cc0b563a6b8 0173 2031-07-09 Pinheiro-manso|Processionária-do-pinheiro`.split('\n');
const rows=`0.3 bor0|Bichado: registe as capturas e observe também os frutos. Confirme o risco pelos avisos locais, sem presumir uma geração fixa em agosto.
1.2 pe2|Lepra: reveja o histórico de folhas deformadas e os avisos à queda da folha. Confirme se o rótulo abrange o pessegueiro ou a nectarina e esta fase.
3.2 che0|Cancro bacteriano: procure zonas deprimidas de casca morta. À queda da folha, avalie o risco segundo os avisos. Confirme o diagnóstico.
4.1 ame0|Crivado: considere o histórico de pequenas manchas que deixam furos nas folhas. À queda da folha, siga os avisos para a amendoeira.
5.2 ol0|Com as chuvas de outono, avalie separadamente o olho-de-pavão nas folhas e a gafa nos frutos. Uma autorização para uma doença pode não abranger a outra. Atenção à proximidade da colheita.
6.2 uva0,gra1|Antes de colher, confirme o intervalo de segurança de cada tratamento. Na uva de mesa, pode proteger os cachos das aves com sacos de papel.
8.0 che21|Cancro: assinale ramos suspeitos e peça avaliação. Se for necessária poda sanitária, prefira tempo frio e seco, articulando com a poda de fevereiro e março. Desinfete as ferramentas após cada corte.
8.2 ca0|Durante a queda das castanhas, apanhe-as diariamente e separe as perfuradas. A apanha frequente ajuda a limitar danos de gorgulhos.
11.0 fr1,fei0|Mosca-do-Mediterrâneo: acompanhe as capturas em armadilhas à aproximação da maturação. Confirme a presença local com os avisos agrícolas.
20.0 oid2|Oídio: procure manchas brancas pulverulentas nas duas faces das folhas. Identifique a curgete ou o tipo exato de abóbora. A autorização não se estende automaticamente a todas as abóboras.
21.0 oid2|Oídio: examine as duas faces das folhas à procura de manchas brancas pulverulentas. Verifique a cultura exata, pois melancia, meloeiro e pepino podem ter usos diferentes.
32.0 pin0|Processionária: observe os ninhos brancos à distância. Afaste pessoas e animais. Os pelos são urticantes. Não manipule ninhos ou lagartas. Recorra a assistência especializada.
32.2 pin0|Processionária: confirme com um técnico se há lagartas nos primeiros estádios e se é necessário intervir. Não toque nas lagartas. Distinga pinheiro-manso e pinheiro-bravo.
34.0 ami0,bi1|Amieiro: procure escorrências escuras ou ferruginosas na base do tronco. Evite transportar lama entre locais. Limpe calçado e equipamentos. Peça diagnóstico antes de decidir o abate.
35.0 pla0|Antracnose: recolha as folhas caídas e encaminhe-as para eliminação adequada. Evite deixar folhas doentes sob a copa.
39.0 qua0|Ácaros: observe o verso das folhas com uma lupa. Se confirmar ácaros e a planta tolerar, lave a página inferior com água. Evite défice de água no solo.
48.1 med0|Manchas do medronheiro: recolha as folhas afetadas e as caídas junto à base. Vigie a secagem dos ramos.
54.0 nab0,na0|Álticas: examine as primeiras folhas. Procure pequenos furos e besouros que saltam quando perturbados.
54.1 nab0,na0|Em canteiro com rotação, proteja as plântulas com rede anti-insetos desde a emergência. Verifique se há insetos sob a rede.`.split('\n');
const before=JSON.parse(raw),expected=JSON.parse(raw);
const pending=d=>d.tratamentos.flatMap((g,i)=>g.intervencoes.flatMap((x,j)=>x.revisao?[]:[i+'.'+j]));
assert.equal(rows.length,19);
assert.deepEqual(rows.map(s=>s.split(' ')[0]),pending(before));
let uses=0,chemical=0;
for(const row of rows){
 const [head,text]=row.split('|'),[key,keys]=head.split(' '),[i,j]=key.split('.');
 const x=expected.tratamentos[i].intervencoes[j],por_rever=['meses'];
 const fontes=keys.split(',').map(k=>{assert(refs.has(k));return refs.get(k)});
 x.texto=text;
 if(key==='32.2')x.meses=[9,10];
 if(x.tipo==='fitofarmaco'){
  chemical++;
  por_rever.push('produto');
  x.texto+=' Só se houver risco, confirme no SIFITO a finalidade para a cultura e o inimigo. Respeite o rótulo, a época e o intervalo de segurança aplicável.';
  const matches=evidence.filter(s=>s.startsWith(i+' '));
  assert(matches.length);
  for(const s of matches){
   const [,query,total,hash,id,valid,...rest]=s.split(' ');
   assert.match(hash,/^[a-f0-9]{64}$/);
   assert(valid>=date);
   fontes.push({titulo:'DGAV, SIFITO',url:'https://sifito.dgav.pt/divulgacao/usos',
    seccao:rest.join(' ').replace('|',' / ')+' (aut. '+id+', filtro '+query+', '+total+' registos)',
    consultado:date,sustenta:['texto']});
   uses++;
  }
 }
 x.revisao={estado:'parcial',data_revisao:date,alcance:{verificado:['texto'],por_rever},fontes,
  adaptacao_local:{estado:'provisoria',nota:'Meses indicativos, sem validação na parcela em Sardoura.'}};
}
assert.equal(uses,13);
assert.equal(chemical,7);
assert.equal(pending(expected).length,0);
const out=JSON.stringify(expected,null,1)+'\n';
if(process.argv.includes('--aplicar')){
 const current=read(file);
 assert(current===raw||current===out,'Dados divergentes. Escrita recusada.');
 if(current!==out)fs.writeFileSync(file,out);
}
const data=f=>JSON.parse(process.env.AGENDA_RONDA_86?git('show',process.env.AGENDA_RONDA_86+':'+f):(f==='plantas.json'||f==='tratamentos.json')?git('show','2a87be6:'+f):read(f));
const after=data(file),plants=JSON.parse(old('plantas.json')).plantas,ids=new Set(plants.map(p=>p.id));
assert.deepEqual(data('plantas.json').plantas.filter(p=>ids.has(p.id)),plants);
for(const g of after.tratamentos)g.especies=g.especies.filter(id=>ids.has(id));
assert.deepEqual(after,expected);
const tasks=JSON.parse(old('calendario.json'));
assert.deepEqual(tasks,JSON.parse(old('calendario.json')));
const src=read('index.html').split('<script>')[1].split('/* ---------- Estado e desenho ---------- */')[0];
function app(t){
 const ctx=vm.createContext({dados:{plantas:plants,tratamentos:t.tratamentos,tarefas:tasks.tarefas}});
 vm.runInContext(src+'\nDB=dados;globalThis.api={lista,contar,keys:Object.keys(CAT)};',ctx);
 return ctx.api;
}
const a=app(after),b=app(before),plain=x=>JSON.parse(JSON.stringify(x));
let pairs=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 assert.equal(a.contar(k,m)-b.contar(k,m),k==='trat'&&m===9?1:0);
 const list=plain(a.lista(k,m));
 if(k!=='trat')assert.deepEqual(list,plain(b.lista(k,m)));
 else for(const g of after.tratamentos){
  const active=g.intervencoes.filter(x=>x.meses.includes(m));
  const notes=active.map(x=>x.texto);
  if(g.vigiar.includes(m)&&!active.some(x=>x.tipo==='monitorizacao'))notes.push(g.problemas+'.');
  assert.deepEqual(list.filter(x=>x.nome===g.grupo).map(x=>x.nota).sort(),notes.sort(),g.grupo+'/'+m);
 }
 pairs++;
}
assert.equal(pairs,108);
console.log('19 intervenções, 13 correspondências SIFITO e 108 combinações verificadas.');
