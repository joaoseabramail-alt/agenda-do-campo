// v97. Só --aplicar escreve. Sem argumentos testa os dados e as listas.
const fs=require('node:fs'),vm=require('node:vm'),ok=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const file='plantas.json',date='2026-12-17',read=f=>fs.readFileSync(f,'utf8');
const git=(f,r='99b2462')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8',maxBuffer:8000000});
const raw=git(file),base=JSON.parse(raw),next=JSON.parse(raw),get=id=>next.plantas.find(p=>p.id===id);
const fields=['toxicidade','resistencia_geada','rega','solo','exposicao'],ids=new Set(),counts=[0,0,0,0,0];
const R='www.rhs.org.uk/',P=R+'plants/',U='ask.ifas.ufl.edu/publication/',W=R+'garden-jobs/garden-watering-methods';
const tree=P+'types/trees/planting-trees-shrubs',cold=R+'prevention-protection/preventing-winter-damage',fruit=R+'fruit/fruit-trees/frost-protection';
const nc=id=>'plants.ces.ncsu.edu/plants/'+get(id).nome_cientifico.toLowerCase().replace(' ','-')+'/';
function add(id,i,msg,why,...urls){
 const p=get(id),k=fields[i];
 ok(p[k]&&!p.revisao?.[k],id+'/'+k);
 if(msg)p[k]=msg;
 ids.add(id);counts[i]++;
 (p.revisao??={})[k]={estado:why?'provisorio':'confirmado',data_revisao:date,alcance:{verificado:['texto'],por_rever:[]},
  fontes:[...new Set(urls)].map(u=>({titulo:u.split('/')[0]+' — '+u.split('/').filter(Boolean).slice(-2).join('/'),url:'https://'+u,seccao:['Toxicidade','Hardiness / frio','Watering / rega','Soil / solo','Position / luz'][i],consultado:date,sustenta:['texto']})),
  ...(why?{nota:why}:{}),...(i===1?{adaptacao_local:{estado:'provisoria',nota:'A exposição à geada varia entre parcelas de Sardoura.'}}:{})};
}
const tox=(id,msg,...urls)=>add(id,0,msg,null,...(urls.length?urls:[nc(id)]));
for(const id of ['azereiro','louro_cerejo'])tox(id,'Folhas e sementes tóxicas por ingestão. Não use as folhas como louro na cozinha.',nc(id)+(id==='azereiro'?'common-name/portugal-laurel/':''));
tox('azevinho','Não coma as bagas. A ingestão pode causar vómitos e diarreia.',nc('azevinho')+'common-name/common-holly/');
tox('sanguinho','Não ingira a casca ou os frutos. O efeito laxante pode provocar cólicas e diarreia.','giftinformation.se/vaxtregister/brakved/','www.ema.europa.eu/en/documents/herbal-report/assessment-report-rhamnus-frangula-l-cortex-revision-1_en.pdf#page=7');
tox('aucuba','A ingestão das bagas pode causar náuseas e vómitos.');
tox('buxo','Não ingira nenhuma parte da planta. A seiva pode irritar a pele. Use luvas.');
tox('lantana','Não ingira as bagas nem outras partes da planta. Mantenha crianças e animais afastados.');
for(const id of ['jacinto','tulipa'])tox(id,'Não ingira os bolbos. Podem irritar a pele. Use luvas.',id==='jacinto'?nc(id):P+'tulip/growing-guide');
tox('narciso','Toda a planta é tóxica por ingestão, sobretudo o bolbo. Guarde os bolbos separados das cebolas.','www.poison.org/articles/daffodils');
tox('tramazeira','Não coma os frutos crus. Use-os apenas depois de cozinhados.','www.woodlandtrust.org.uk/blog/2018/08/rowan-jelly-recipe');
tox('teixo',null,nc('teixo'),'publications.mgcafe.uky.edu/sites/publications.ca.uky.edu/files/ID2.pdf#page=42');
const src={},extra={},changes={};
function map(cat,list){
 for(const item of list.split(' ')){
  const [id,path]=item.split(':');
  src[id]=R+cat+'/'+path+(cat==='plants'?'/growing-guide':'/grow-your-own');
 }
}
map('fruit','ameixeira:plums amoreira:mulberries cerejeira:cherries laranjeira:citrus limoeiro:citrus tangerineira:citrus damasqueiro:apricots figueira:figs macieira:apples marmeleiro:quince nectarina:nectarines oliveira:olives pereira:pears pessegueiro:peaches framboeseira:raspberries groselheira:redcurrants kiwi:kiwi mirtilo:blueberries morangueiro:strawberries uva_mesa:grapes videira:grapes goji:goji-berries melao:melons');
map('herbs','alecrim:rosemary coentros:coriander loureiro:bay manjericao:basil salsa:parsley salva:sage tomilho:thyme');
map('vegetables','abobora:pumpkins acelga:chard alface:lettuce alho:garlic alho_frances:leeks batata:potatoes batata_doce:sweet-potatoes beringela:aubergines beterraba:beetroot brocolos:broccoli cebola:onions cenoura:carrots chicoria:chicory couve_coracao:cabbages couve_flor:cauliflower couve_galega:kale couve_lombarda:cabbages couve_tronchuda:cabbages curgete:courgettes endivia:endive ervilha:peas espargo:asparagus espinafre:spinach fava:broad-beans feijao:french-beans milho:sweetcorn nabo:turnips pepino:cucumbers pimento:peppers pimento_padron:peppers rabanete:radishes tomate:tomatoes');
map('plants','lavanda:lavender crisantemo:chrysanthemum fucsia:fuchsia/tender hamamelis:witch-hazel roseira:roses sardinheira:pelargonium narciso:daffodils tulipa:tulip suculentas:types/cacti-succulents/houseplants');
const profiles='amieiro:897 arvore_ferro:12341 azereiro:14003 azevinho:9087 bordo_japones:225 carvalho_alvarinho:14294 carvalho_pantanos:14279 carvalho_negral:14290 cerejeira_brava:13950 cerejeira_japao:14026:prunus-serrulata-d cornus_kousa:4391 extremosa:100448 freixo:7300 ginkgo:7990 liquidambar:10334 magnolia_grandiflora:10699 magnolia_stellata:10721 olaia:24283 pilriteiro:4775 pinheiro_manso:13122 platano:96764 salgueiro_cinzento:324269 sanguinho:158867 sobreiro:14309 stewartia:17794 tilia:18239 vidoeiro:2269 castanheiro_india:585 aucuba:148757 buxo:2579 camelia:2845 folhado:18950 forsitia:94712 fotinia:99292 hibisco:40530 jasmim:9454 lilas:99011 limpa_garrafas:2687 louro_cerejo:13977 pitosporo:13205 quaresmeira:18220 jacinto:53644 melia:57957 magnolia_acuminata:10687 cipreste_macrocarpa:5074 cladrastis:3898 choupo_negro:13512 choupo_branco:13503 choupo_tremedor:13520 tramazeira:17539 sorveira:17606 teixo:18001 ulmeiro:164598 pereira_brava:80716 pinheiro_bravo:13119 pitosporo_tenuifolium:13202 tuia_gigante:18154 cipreste_comum:5079 ameixeira_jardim:94416:prunus-cerasifera-f alfeneiro_japao:10103 amendoeira:13964 diospireiro:5919:diospyros-kaki-f medronheiro:1473 romazeira:14189 poligala:20908 lima_dedo:243579:citrus-australasica-f feijoa:26630';
for(const item of profiles.split(' ')){
 const [id,num,slug]=item.split(':'),name=get(id).nome_cientifico.split(' (')[0].toLowerCase().replaceAll(' ','-').replace('×','%C3%97');
 src[id]=P+num+'/'+(slug||name)+'/details';
}
Object.assign(src,{
 aveleira:R+'nuts/cobnuts-filberts',nogueira:R+'nuts/walnuts',castanheiro:'www.iniav.pt/images/Noticias/manual_de_fruticultura_castanheiro.pdf',
 nespereira:U+'MG050',pistacheiro:'extension.usu.edu/treebrowser/catalog/pistachio',lucia_lima:'extension.illinois.edu/herbs/lemon-verbena',
 melancia:'extension.usu.edu/yardandgarden/research/watermelon-in-the-garden.pdf',
 marmeleiro_japao:P+'trials-awards/plant-trial-results/chaenomeles',leucadendron:'www.nativeson.com/product/leucadendron-wilsons-wonder',
 choupo:src.choupo_negro,tamargueira:P+'56738/tamarix-gallica/details',osmanto:P+'11988/osmanthus-heterophyllus/details',
 azinheira:'blogsaverroes.juntadeandalucia.es/iesmarquesdecomares/jardin-botanico/23-quercus-rotundifolia/',
 carvalho_cerquinho:'www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/publicaciones/Semillas%20-%20Fichas%20de%20especies%20Q-R_tcm30-100341.pdf#page=39'
});
function set(names,i,msg,url){
 for(const id of names.split(' ')){
  if(msg)(changes[id]??={})[i]=msg;
  if(url)(extra[id]??={})[i]=url;
 }
}
const citrus='laranjeira limoeiro tangerineira',freeze='ipm.ucanr.edu/home-and-landscape/freezing-and-frost-damage-to-citrus/';
set(citrus,1,null,freeze);
set('limoeiro',1,'Proteja os frutos, a rebentação e as árvores jovens. A cultivar Eureka é particularmente sensível à geada.',freeze);
set('tangerineira',1,'Em geral tolera melhor o frio que o limoeiro Eureka. Mesmo assim, proteja árvores jovens, rebentos e frutos da geada.');
set('lima_dedo',2,null,'ucanr.edu/blog/under-solano-sun/article/citrus-caviar');
set('castanheiro',4,null,P+'3191/castanea-sativa/details');
set('castanheiro',3,'Prefira solo solto, profundo (pelo menos 50 cm), bem drenado e não calcário, com pH entre 4,5 e 6,5.');
set('castanheiro',2,'Vigie a humidade no verão, sobretudo nas árvores jovens. Em seca, regue durante o crescimento da castanha, sem encharcar.');
set('aveleira',4,null,P+'hazel');
set('aveleira',1,'Resiste bem ao frio, mas temperaturas muito baixas podem reduzir a colheita.');
set('amendoeira',3,'Solo fértil e bem drenado. Evite depressões onde se acumula ar frio.');
set('diospireiro',1,'Abrigue dos ventos frios e das geadas tardias, sobretudo após o abrolhamento.');
set('diospireiro',3,'Prefere solo profundo, fértil e bem drenado.');
set('feijoa',2,'Regue na instalação. A seca prolongada pode provocar queda das folhas e dos frutos.',U+'HS1424');
set('nespereira',4,'Sol pleno em local abrigado para favorecer a produção.','gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/loquat/');
set('pistacheiro',1,null,'climas.arizona.edu/sites/default/files/migrated_media/pdfcl1-02_5.pdf#page=63');
set('pistacheiro',2,null,'ucanr.edu/sites/default/files/2018-06/Pistachio_Tasks75532.pdf#page=2');
set('romazeira',2,'Mantenha a humidade regular durante o crescimento dos frutos. A irregularidade da rega pode favorecer o rachamento perto da colheita.',U+'mg056');
set('oliveira',2,'Regue durante a instalação e acompanhe a humidade em tempo seco, sobretudo em vaso. Evite encharcar.');
set('mirtilo',3,'Solo ácido (pH 4,5–5,5), rico em matéria orgânica e bem drenado.',U+'HS1525');
set('kiwi',2,'Regue nos primeiros anos e em períodos secos. Vigie sobretudo em locais expostos a ventos que secam as folhas.');
set('goji',2,null,'extension.usu.edu/yardandgarden/research/goji-in-the-garden.pdf#page=2');
set('videira uva_mesa',1,null,'fieldreport.caes.uga.edu/publications/B1490/vineyard-frost-protection/');
set('videira uva_mesa',3,'Solo bem drenado. Evite zonas onde a água permaneça à superfície.');
set('coentros',1,'Prefira tempo fresco. Proteja as plantas jovens do frio intenso.','www.ccfruitandnuts.ucanr.edu/sites/default/files/2025-04/FactSheet_Herb_Cilantro_2021.03.22.pdf#page=1');
set('coentros',2,'Mantenha húmido até à emergência. Depois, no solo, regue em seca prolongada. Vigie os vasos com mais frequência.');
set('manjericao',1,'Sensível à geada. Só leve para o exterior depois de passar o frio e de as noites aquecerem.');
set('alho cebola',2,'Regue em tempo seco durante o crescimento. Pare quando os bolbos estiverem bem formados. Evite molhar as folhas.');
set('brocolos couve_galega',2,'Mantenha a humidade até as plantas pegarem. Depois, no solo, regue em seca prolongada.');
set('framboeseira',2,'Regue na instalação. Em seca prolongada, vigie sobretudo a humidade durante o crescimento dos frutos.');
set('tomate',2,'Mantenha a humidade regular, sem encharcar. Variações bruscas favorecem o rachamento e a podridão apical.');
set('melao',2,'Regue regularmente enquanto os frutos crescem. Reduza a rega quando começarem a amadurecer.');
set('pimento',2,'Mantenha a humidade regular, sem encharcar. A seca pode provocar queda dos botões florais.');
set('cenoura',2,'Mantenha a superfície húmida até germinar. Depois de instalada, regue em profundidade nas secas prolongadas.');
set('espargo',1,null,'extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-asparagus');
set('melancia',2,'Regue em profundidade, espaçando as regas conforme a humidade do solo. Evite encharcar.');
set('amieiro pereira_brava',4,'Sol pleno.');
set('azevinho',4,'Sol ou meia-sombra.');
set('buxo',4,'Prefira meia-sombra. Também tolera sombra.',P+'box/growing-guide');
set('camelia',2,null,P+'camellia/growing-guide');
set('tilia',1,'A tília-de-folha-grande é rústica no solo. Proteja as raízes dos exemplares em vaso durante geadas fortes.');
set('freixo',3,'Solo fresco que retenha humidade, com boa drenagem.');
set('carvalho_cerquinho',4,'Local luminoso. Em viveiro, resguarde as plântulas do sol forte no verão.');
set('carvalho_cerquinho',1,'Proteja as plantas jovens de geadas fortes até se estabelecerem.',cold);
set('azinheira',1,null,'www.viverosmuzale.com/quercus-rotundifolia/');
set('extremosa limpa_garrafas pitosporo',1,'Escolha um local quente e abrigado. Evite baixas sujeitas a geadas e proteja os vasos no inverno.');
set('melia',1,'Escolha uma posição abrigada. Proteja do gelo, sobretudo enquanto jovem.',U+'st406');
set('melia',2,null,U+'st406');
set('cipreste_macrocarpa',3,'Solo bem drenado. Abrigue de ventos frios e secos.');
set('alfeneiro_japao',3,'Prefira solo bem drenado.');
set('ulmeiro',3,'Tolera diferentes tipos de solo, desde que bem drenado.');
set('sanguinho',3,'Solo fresco, húmido mas drenado.');
set('marmeleiro_japao',3,'Solo bem drenado.');
set('poligala',2,'Regue regularmente no verão, deixando escoar o excesso de água.');
const general='Referência geral para o grupo. Confirme a espécie ou cultivar antes de aplicar.';
const woody='Orientação de instalação. Ajuste a rega à chuva, à drenagem e ao enraizamento.';
for(const [id,url] of Object.entries(src)){
 const p=get(id),cat=p.categoria,profile=profiles.includes(id+':');
 for(let i=1;i<=4;i++){
  const k=fields[i];
  if(!p[k]||p.revisao?.[k])continue;
  const refs=[url],specific=extra[id]?.[i];
  if(specific)refs.push(specific);
  let why=null;
  if(i===1){
   if(['fruteira','pequeno fruto','vinha'].includes(cat))refs.push(fruit);
   else if(cat==='hortícola')refs.push('fieldreport.caes.uga.edu/publications/B1011/growing-vegetables-organically/');
   else refs.push(cold);
  }
  if(i===2&&profile&&!specific){
   refs.push(tree,W);
   why=woody;
  }
  if(i===2&&['aveleira','goji','medronheiro','romazeira','nespereira','leucadendron','marmeleiro_japao','carvalho_cerquinho','azinheira','choupo','osmanto','tamargueira','oliveira'].includes(id))refs.push(tree);
  if(id==='fucsia')refs.push(P+'fuchsia/hardy/growing-guide');
  if(id==='choupo')refs.push(src.choupo_branco,src.choupo_tremedor);
  if(id==='tamargueira')refs.push(P+'58409/tamarix-tetrandra/details');
  if(id==='osmanto')refs.push(P+'11982/osmanthus-decorus/details');
  if(['carvalho_cerquinho','azinheira','tamargueira','osmanto','choupo','suculentas','couve_tronchuda','couve_galega','pimento_padron','leucadendron'].includes(id))why=general;
  if(i===3&&['carvalho_pantanos','carvalho_negral','sobreiro','pinheiro_bravo','choupo_branco','medronheiro'].includes(id))why='Drenagem documentada. Falta confirmar todas as preferências de solo para a proveniência local.';
  if(i===1&&['chicoria','alho','fotinia','salsa','carvalho_pantanos','pistacheiro','melia','feijoa','medronheiro','romazeira','jacinto','marmeleiro_japao','ervilha','fava'].includes(id))why='Precaução de cultivo. Não há limiar local de dano validado para esta fase.';
  add(id,i,changes[id]?.[i],why,...refs);
 }
}
ok.deepEqual(counts,[12,150,151,151,151]);
const out=raw.replace(/^  \{\n[\s\S]*?^  \}/gm,t=>{
 const {id}=JSON.parse(t);
 return ids.has(id)?JSON.stringify(get(id),null,1).replace(/^/gm,'  '):t;
});
ok.deepEqual(JSON.parse(out),next);
if(process.argv.includes('--aplicar')){
 const current=read(file);
 ok(current===raw||current===out,'Dados divergentes. Escrita recusada.');
 if(current!==out)fs.writeFileSync(file,out);
}
const data=f=>JSON.parse(process.env.AGENDA_V97?git(f,process.env.AGENDA_V97):(f===file||f==='tratamentos.json')?git(f,'166fa24'):read(f));
const after=data(file),known=new Set(base.plantas.map(p=>p.id));
after.plantas=after.plantas.filter(p=>known.has(p.id));
ok.deepEqual(after,next);
const t=data('tratamentos.json'),c=JSON.parse(git('calendario.json'));
for(const g of t.tratamentos)g.especies=g.especies.filter(id=>known.has(id));
ok.deepEqual(t,JSON.parse(git('tratamentos.json')));
ok.deepEqual(c,JSON.parse(git('calendario.json')));
const script=read('index.html').split('<script>')[1];
function app(d){
 const ctx=vm.createContext({dados:{plantas:d.plantas,tratamentos:t.tratamentos,tarefas:c.tarefas}});
 const logic=script.split('/* ---------- Estado e desenho ---------- */')[0]+script.match(/const esc=[^\n]+/)[0]+'\n'+script.slice(script.indexOf('const CAMPOS='),script.indexOf('const fotoCache='));
 vm.runInContext(logic+'\nDB=dados;globalThis.api={lista,contar,keys:Object.keys(CAT),fichaHTML,esc};',ctx);
 return ctx.api;
}
const a=app(after),b=app(base);
const clean=l=>JSON.stringify(l.map(({p,...x})=>({...x,id:p?.id})));
let tests=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 ok.equal(clean(a.lista(k,m)),clean(b.lista(k,m)));
 ok.equal(a.contar(k,m),b.contar(k,m));
 tests++;
}
ok.equal(tests,108);
for(const p of after.plantas){
 const old=base.plantas.find(q=>q.id===p.id),html=a.fichaHTML(p);
 for(const k of fields){
  if(old.revisao?.[k]||!old[k])ok.equal(p[k],old[k]);
  else ok(p.revisao[k]&&html.includes(a.esc(p[k])),p.id+'/'+k);
 }
 if(p.toxicidade)ok(!a.fichaHTML(p,[p.toxicidade]).includes(a.esc(p.toxicidade)));
}
console.log(ids.size,counts,tests);
