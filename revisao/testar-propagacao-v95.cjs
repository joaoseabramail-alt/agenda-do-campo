// v95. --aplicar gera plantas.json. Sem argumentos só testa.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const file='plantas.json',date='2026-12-17',prop='propagacao.sementeira';
const git=(f,r='83e88ca')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8'});
const read=f=>fs.readFileSync(f,'utf8'),raw=git(file),base=JSON.parse(raw),next=JSON.parse(raw);
const get=(d,id)=>d.plantas.find(p=>p.id===id);
const rhs=(path,sec='Planting')=>['RHS — '+path.split('/').slice(-2,-1)[0],sec,'https://www.rhs.org.uk/'+path];
const herb=s=>rhs('herbs/'+s+'/grow-your-own','Sowing / Growing');
const guide=s=>rhs('plants/'+s+'/growing-guide','Growing');
const fruit=s=>rhs('fruit/'+s+'/grow-your-own','Growing');
const ajap=s=>['AJAP — '+s,'Propagação e plantação','https://culturasemergentes.ajap.pt/wp-content/uploads/2019/01/Manual_Culturas_Emergentes_'+s+'_Digital-min.pdf'];
const uc=['UC ANR — Propagation of Temperate-Zone Fruit Plants','Stratification of rootstock seeds, pp. 11–12','https://ucanr.edu/sites/default/files/2026-03/Propagation%20of%20Temperate-Zone%20Fruit%20Plants_21103.pdf'];
const berry=['USDA ARS — Seed manual','Rubus / Ribes','https://www.ars.usda.gov/ARSUserFiles/20721500/Operations%20Manual%202020/Chapter%203%20Seed%202020.pdf#page=13'];
const tree=['RHS — Planting trees and shrubs','When to plant','https://www.rhs.org.uk/plants/types/trees/planting-trees-shrubs'];
const icnf=['ICNF — Guia de boas práticas para a gestão do arvoredo urbano','Época de plantação, pp. 33–34','https://www.icnf.pt/api/file/doc/3144f15a3faec1cc#page=34'];
const frost=['RHS — Tender plants','Late frosts','https://www.rhs.org.uk/garden-jobs/when-to-plant-out-tender-plants-avoiding-late-frosts'];
const lima=['CEBAL — Lúcia-lima','Técnicas culturais, pp. 31–32','https://www.cebal.pt/images/publicacao_pam.pdf#page=36'];
const citrus='laranjeira limoeiro tangerineira',spring=[3,4,5],fall=[10,11,3,4],warm=[5,6];
const active=(p,k)=>!p.invasora&&!p.revisao?.[k]&&(k===prop?p.propagacao?.sementeira:p[k])?.meses.some(m=>m<=4);
const annual=p=>p.categoria==='aromática'&&p.folha==='anual';
const ids=[],total=[0,0];
const rest='Plante em repouso. Adie se o solo estiver gelado ou encharcado.';
const ball='Mantenha o torrão intacto. Evite plantar em terra gelada ou encharcada.';
function edit(names,k,ms,note,refs,what){
 for(const id of names.split(' ')){
  const p=get(next,id),s=k===prop,e=s?p.propagacao.sementeira:p.plantacao;
  assert(active(p,k),id);
  total[s?0:1]++;
  if(!ids.includes(id))ids.push(id);
  if(ms)e.meses=ms;
  const msg=note+({azevinho:' Só as fêmeas dão bagas.',tilia:' Reserve espaço para a árvore adulta.',medronheiro:' Prefira um local soalheiro.',nespereira:' Proteja a floração de inverno dos ventos frios.'}[id]||'');
  if(s&&note)e.nota=note;
  if(what)e.o_que=what;
  if(!s&&(note===rest||note===ball)&&!p.notas?.plantar&&!p.nota_sardoura&&!p.legal&&!p.toxicidade){
   e.o_que+=note===rest?', em repouso e sem encharcamento':', em solo drenado e sem geada';
  }else if(note&&(!s||annual(p))) (p.notas??={}).plantar=Object.fromEntries(e.meses.map(m=>[m,msg]));
  const ver=['tecnica','texto'];
  (p.revisao??={})[k]={estado:'parcial',data_revisao:date,alcance:{verificado:ver,por_rever:s?['meses','dificuldade']:['meses']},
   fontes:refs.map(([titulo,seccao,url])=>({titulo,seccao,consultado:date,sustenta:ver,...(url.startsWith('https:')?{url}:{ficheiro:url})})),
   adaptacao_local:{estado:'provisoria',nota:'Sem ensaio local. Ajuste ao lote, ao risco de geada e à drenagem em Sardoura.'},
   nota:refs.every(x=>[tree,icnf,frost].includes(x))?'Técnica geral de instalação. Falta validação específica da espécie e da época.':'A revisão técnica não certifica meses locais nem variedades.'};
 }
}
const sow=(names,ms,note,...refs)=>edit(names,prop,ms,note,refs);
const plant=(names,ms,note,refs,what)=>edit(names,'plantacao',ms,note,refs,what);
for(const [names,days] of [['macieira pereira','60–90'],['ameixeira cerejeira pessegueiro nectarina nogueira','90–120'],['damasqueiro amendoeira','30']])
 sow(names,[10,11,3,4],'Para obter pés de semente, por exemplo para porta-enxertos. No outono deixe o frio atuar naturalmente. Na primavera use sementes já estratificadas em meio húmido a 2–4 °C (referência de '+days+' dias, variável com o lote).',uc);
sow('kiwi',[3,4],'Antes da sementeira, estratifique em frio húmido cerca de três semanas.',uc,['UC Davis — Kiwifruit Propagation','Seeds','https://fruitsandnuts.ucdavis.edu/sites/g/files/dgvnsk12441/files/391-350.pdf']);
sow('marmeleiro',[3,4],'Prepare com antecedência. Uma opção é uma fase quente húmida de 2–4 semanas seguida de quatro meses de frio húmido.',['World Agroforestry — Cydonia oblonga','Propagation','https://apps.worldagroforestry.org/treedb/AFTPDFS/Cydonia_oblonga.PDF']);
sow('diospireiro',[3,4],'Para obter porta-enxertos de D. kaki, pode estratificar em frio húmido a 4 °C durante 30 dias.',['Estratificação de sementes de caquizeiros','Conclusão','https://www.scielo.br/j/rca/a/VW5LSCvPWL5DFPgw6HFW3hp/?lang=pt']);
sow('amoreira',null,'Use sementes limpas. O frio húmido prévio pode favorecer a germinação. A duração varia entre espécies e lotes.',['MITECO — Morus alba','Siembra','https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/publicaciones/Semillas%20-%20Fichas%20de%20especies%20L-O_tcm30-100339.pdf#page=51'],['Universidade de Banja Luka — Morus nigra','Germination, p. 136','https://www.sf.unibl.org/wp-content/uploads/2022/11/Knjiga-apstrakata_FINAL_sa-CIP_last.pdf#page=136']);
sow(citrus,null,'Semeie os caroços frescos em vaso, em ambiente quente e com humidade regular.',rhs('garden-inspiration/grow-your-own/grow-food-from-pips-and-peelings','Citrus pips'),['UF/IFAS — Citrus','Nucellar embryos','https://ask.ifas.ufl.edu/publication/hs1309']);
sow('feijoa',null,'Pode semear logo após separar as sementes do fruto. Não exige um inverno de frio.',['UF/IFAS — Feijoa','Propagation','https://ask.ifas.ufl.edu/publication/HS1424']);
sow('medronheiro',[10,11,3,4],'Retire a polpa. Semeie no outono para aproveitar o frio natural ou na primavera após 20–60 dias de frio húmido. A semente não garante a variedade.',ajap('Medronho'));
sow('oliveira',[3,4],'Ensaio de viveiro. A parte dura do caroço dificulta a germinação, mesmo após estratificação. Não conte com emergência uniforme.',['UC Davis — Olive seed germination','Endocarp, Manzanillo','https://crisosto.ucdavis.edu/sites/g/files/dgvnsk6166/files/inline-files/002-85-Olive-Role-of-the-Endocarp-in-Manzanillo-Olive-Seed-germination.pdf']);
sow('pistacheiro',null,'Use sementes viáveis de viveiro. Um protocolo para P. vera prevê seis semanas de frio húmido antes de passar ao calor.',["Sheffield’s — Pistacia vera",'Stratification','https://sheffields.com/seed_genus_species_lot/pistacia/vera']);
sow('romazeira',null,'Semeie sem necessidade de um período prévio de repouso.',['UC ANR — Pomegranate','Propagation','https://ucanr.edu/sites/default/files/2010-06/19305.pdf#page=10']);
sow('framboeseira',[3,4],'Só para ensaio com semente preparada. Em Rubus pode ser necessária uma fase quente húmida seguida de frio húmido. O processo pode exceder seis meses.',berry);
sow('groselheira',[3,4],'Confirme o tratamento do lote. Em Ribes usam-se, por exemplo, 8–12 semanas de frio húmido antes da sementeira.',berry);
sow('mirtilo',null,'Siga o protocolo do lote. Se não germinar em 3–4 semanas, o fornecedor consultado recomenda 2–4 semanas de frio.',['Jelitto — Vaccinium corymbosum','Sowing direction','https://www.jelitto.com/Seed/VACCINIUM%2Bcorymbosum%2BPortion%2Bs.html']);
sow('morangueiro',[3,4],'Semeie em tabuleiro. A germinação pode ser lenta e irregular.',fruit('strawberries'));
plant(citrus,[4,5],'Espere pelo fim das geadas na parcela. Regue após plantar.',[['UC IPM — Citrus','Planting','https://ipm.ucanr.edu/home-and-landscape/planting-citrus/']]);
const drain='Escolha solo bem drenado e um local abrigado. Adie se houver risco de geada.';
plant('feijoa',fall,drain,[tree,['UF/IFAS — Pineapple guava','Growing','https://ask.ifas.ufl.edu/publication/EP618']],'em torrão');
plant('nespereira',fall,drain,[tree,['UC IPM — Loquat','Planting','https://ipm.ucanr.edu/home-and-landscape/loquat/']],'em torrão');
plant('medronheiro',[10,11,3],drain,[ajap('Medronho')],'em torrão');
plant('oliveira',spring,drain,[fruit('olives')],'em torrão');
plant('morangueiro',[3,4,8,9],'Regue para favorecer o enraizamento. Deixe a coroa ao nível do solo.',[fruit('strawberries')]);
for(const [id,name] of [['alecrim','rosemary'],['salva','sage'],['tomilho','thyme'],['lavanda','lavender'],['loureiro','bay']]){
 const src=id==='lavanda'?guide(name):herb(name);
 if(id!=='loureiro')sow(id,spring,'Semeie na primavera em tabuleiro ao abrigo do frio.',src);
 plant(id,[4,5],drain,[src,tree],'em torrão');
}
sow('coentros',[3,4,5,6,7,8,9],'Semeie diretamente, por etapas. Para colher sementes, prefira a primavera ou o início do verão.',herb('coriander'));
sow('salsa',[4,5,6,7,8],'Semeie diretamente na terra ou no vaso definitivo. Mantenha a humidade durante a germinação.',herb('parsley'));
sow('lucia_lima',[2,3],'Só com semente viável. Semeie em viveiro quente (20–30 °C).',lima);
plant('lucia_lima',[4,5],'Escolha um local abrigado e espere pelo fim das geadas.',[lima],'mudas de viveiro');
const report=['Revisão das florestais','Sementeira e referências por espécie','revisao/FLORESTAIS-e729811.md'];
sow('choupo_negro choupo_branco choupo_tremedor ulmeiro pinheiro_bravo',null,null,report);
sow('sorveira tramazeira',null,null,report,['Forest Research — Raising trees and shrubs from seed','Appendix 1, Sorbus','https://cdn.forestresearch.gov.uk/2007/08/fcpg018.pdf']);
for(const [id,n] of [['amieiro','alnus-glutinosa'],['vidoeiro','betula-pubescens']])
 sow(id,[3,4],'Prepare o lote antes de semear. Como referência, inicie o frio húmido cerca de seis semanas antes. Vigie a germinação.',['Forest Research — '+n,'Pretreatment','https://www.forestresearch.gov.uk/tools-and-resources/seed-storage/'+n+'/']);
sow('pinheiro_manso',[3,4],'Use pinhões viáveis em alvéolos. Proteja a sementeira de animais.',['MITECO — Pinus pinea','Vivero','https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/publicaciones/Semillas%20-%20Fichas%20de%20especies%20P_tcm30-100340.pdf#page=131']);
const forest='amieiro carvalho_alvarinho carvalho_negral cerejeira_brava choupo freixo pilriteiro salgueiro_cinzento sanguinho vidoeiro choupo_negro choupo_branco choupo_tremedor tramazeira sorveira ulmeiro pereira_brava';
plant(forest,null,rest,[icnf,tree]);
plant('carvalho_cerquinho pinheiro_bravo',null,ball,[icnf,tree]);
plant('azereiro azevinho sobreiro azinheira teixo',null,ball,[icnf,tree],'em torrão');
plant('pinheiro_manso',[11,12,1,2,3],'Espere pelas primeiras chuvas e plante com o solo drenado.',[tree,['INIAV — Pinheiro-manso','Plantação','https://www.iniav.pt/images/publicacoes/livros-manuais/povoamentos_pinheiro_manso_caracteristicas_pinhao.pdf#page=24']],'em torrão');
plant('arvore_ferro carvalho_pantanos cerejeira_japao cornus_kousa extremosa ginkgo liquidambar olaia platano stewartia tilia hibisco tamargueira cladrastis',null,rest,[tree,icnf]);
plant('aucuba buxo folhado louro_cerejo osmanto cipreste_macrocarpa',null,ball,[tree],'em torrão');
for(const [names,path] of [['bordo_japones','acer/japanese-maples'],['magnolia_grandiflora magnolia_stellata magnolia_acuminata','magnolia'],['azalea','rhododendron'],['budleia','buddleja'],['camelia','camellia'],['forsitia','forsythia'],['fotinia','photinia'],['glicinia','wisteria'],['hortensia hortensia_carvalho','hydrangea/shrubby'],['jasmim','jasmine']])
 plant(names,fall,ball,[guide(path),tree],'em torrão');
plant('roseira',null,rest,[rhs('plants/roses/planting'),tree]);
plant('hamamelis',null,rest,[guide('witch-hazel'),tree],'em torrão');
plant('lilas',null,rest,[rhs('plants/lilac/how-to-grow-lilacs'),tree]);
const tender='Aclimate ao exterior e espere que passe o risco de geada. Em locais frios prefira vaso com abrigo no inverno.';
for(const [id,path] of [['crisantemo','chrysanthemum'],['sardinheira','pelargonium'],['fucsia','fuchsia/tender'],['buganvilia','bougainvillea'],['suculentas','types/cacti-succulents/houseplants']])
 plant(id,warm,id==='suculentas'?'Confirme a rusticidade da espécie. '+tender:tender,[guide(path),frost],'em torrão');
for(const [id,path] of [['loendro','98456/nerium-oleander-l'],['limpa_garrafas','2687/callistemon-citrinus'],['quaresmeira','18220/tibouchina-urvilleana'],['pitosporo','13205/pittosporum-tobira']])
 plant(id,warm,tender,[rhs('plants/'+path+'/details','Cultivation'),frost],'em torrão');
plant('jacaranda melia',[4,5],'Prefira maio. Antecipe apenas em local abrigado e sem risco de geada.',[icnf,frost],'em torrão');
assert.deepEqual(total,[42,86]);
const out=raw.replace(/^  \{\n[\s\S]*?^  \}/gm,s=>{
 const {id}=JSON.parse(s);
 return ids.includes(id)?JSON.stringify(get(next,id),null,1).replace(/^/gm,'  '):s;
});
assert.deepEqual(JSON.parse(out),next);
if(process.argv.includes('--aplicar')){
 const current=read(file);
 assert(current===raw||current===out,'Dados divergentes. Escrita recusada.');
 if(current!==out)fs.writeFileSync(file,out);
}
const data=f=>JSON.parse(process.env.AGENDA_V95?git(f,process.env.AGENDA_V95):(f===file||f==='tratamentos.json')?git(f,'4bf2fcc'):read(f));
const after=data(file),known=new Set(base.plantas.map(p=>p.id));
after.plantas=after.plantas.filter(p=>known.has(p.id));
assert.deepEqual(after,next);
function gaps(d){
 const fields=['sementeira',prop,'plantacao'],totals=[0,0,0],seen=new Set();
 for(const p of d.plantas)if(!p.invasora)fields.forEach((k,i)=>{
  const e=k===prop?p.propagacao?.sementeira:p[k];
  if(!p.revisao?.[k]&&e?.meses.some(m=>m<=4)){totals[i]++;seen.add(p.id)}
 });
 return [...totals,seen.size];
}
assert.deepEqual(gaps(base),[0,75,86,106]);
assert.deepEqual(gaps(after),[0,33,0,33]);
const t=data('tratamentos.json'),c=JSON.parse(git('calendario.json'));
for(const g of t.tratamentos)g.especies=g.especies.filter(id=>known.has(id));
assert.deepEqual(t,JSON.parse(git('tratamentos.json')));
assert.deepEqual(c,JSON.parse(git('calendario.json')));
const logic=read('index.html').split('<script>')[1].split('/* ---------- Estado e desenho ---------- */')[0];
function app(d){
 const ctx=vm.createContext({dados:{plantas:d.plantas,tratamentos:t.tratamentos,tarefas:c.tarefas}});
 vm.runInContext(logic+'\nDB=dados;globalThis.api={lista,contar,keys:Object.keys(CAT)};',ctx);
 return ctx.api;
}
const a=app(after),b=app(base);
const clean=l=>JSON.stringify(l.map(({p,...x})=>({...x,id:p?.id})));
const counts={plantar:[],sem:[]};
let n=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 const l=a.lista(k,m),old=b.lista(k,m);
 if(!counts[k]){
  assert.equal(clean(l),clean(old));
  assert.equal(a.contar(k,m),b.contar(k,m));
 }else{
  let delta=0;
  for(const id of new Set(ids)){
   const p=get(after,id),seed=k==='sem'||annual(p);
   if(k==='sem'&&annual(p)||!p.revisao?.[seed?prop:'plantacao']||!active(get(base,id),seed?prop:'plantacao'))continue;
   const op=q=>seed?q.propagacao.sementeira:q.plantacao;
   const on=q=>op(q).meses.includes(m);
   const hits=l.filter(x=>x.p?.id===id||!seed&&x.grupo&&x.nota.slice(0,-1).split(', ').includes(p.nome));
   delta+=Number(on(p))-Number(on(get(base,id)));
   assert.equal(hits.length,Number(on(p)),id+'/'+k+'/'+m);
   if(!hits.length)continue;
   if(hits[0].grupo){assert(hits[0].nome.includes(op(p).o_que));continue}
   const line=hits[0].nota;
   assert(line.includes(seed?op(p).nota:p.notas.plantar[m]),id+' '+k+' '+line);
   if(seed&&op(p).fiel_variedade===false)assert(line.includes('não mantém a variedade'));
  }
  assert.equal(a.contar(k,m),b.contar(k,m)+delta);
  counts[k].push(a.contar(k,m));
 }
 n++;
}
assert.equal(n,108);
assert.deepEqual(counts,{plantar:[63,77,76,66,53,38,18,18,13,47,100,61],sem:[2,9,74,76,35,6,1,0,4,46,46,3]});
console.log(new Set(ids).size,total,counts);
