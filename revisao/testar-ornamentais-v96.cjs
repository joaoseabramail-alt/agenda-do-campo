// Base 4bf2fcc. Sem --aplicar, apenas testa.
const fs=require('node:fs'),vm=require('node:vm'),ok=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const file='plantas.json',key='propagacao.sementeira',date='2026-12-17';
const git=(f,r='4bf2fcc')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8',maxBuffer:4000000});
const read=f=>fs.readFileSync(f,'utf8'),raw=git(file),base=JSON.parse(raw),next=JSON.parse(raw);
const get=(d,id)=>d.plantas.find(p=>p.id===id),s=p=>p.propagacao?.sementeira;
const gaps=d=>d.plantas.filter(p=>!p.invasora&&!p.revisao?.[key]&&s(p)?.meses.some(m=>m<=4)).map(p=>p.id);
const ids=gaps(base),seen=[],rhs=x=>'www.rhs.org.uk/plants/'+x,nc=x=>'plants.ces.ncsu.edu/plants/'+x+'/';
ok.equal(ids.length,33);
let n=0;
function record(p,k,estado,nota,sec,...urls){
 const seed=k===key,verificado=seed&&estado==='parcial'?['tecnica','texto']:['texto'];
 ok(!p.revisao[k]);
 p.revisao[k]={estado,data_revisao:date,alcance:{verificado,por_rever:seed?['meses','dificuldade']:[]},
  fontes:urls.map(u=>({titulo:u.split('/')[0]+' — '+p.nome_cientifico,url:'https://'+u,seccao:sec,consultado:date,sustenta:verificado})),
  ...(k==='toxicidade'?{}:{adaptacao_local:{estado:'provisoria',nota:'Sem validação na parcela. Ajuste ao abrigo e às geadas de Sardoura.'}}),nota};
 n++;
}
function sow(id,months,msg,url,sec='Propagation'){
 const p=get(next,id),e=s(p);
 ok(ids.includes(id)&&!seen.includes(id));seen.push(id);
 if(months)e.meses=months;
 e.nota=msg;
 if(p.notas?.sem)delete p.notas.sem;
 const active=e.meses.length>0;
 record(p,key,active?'parcial':'suspenso',active?'Técnica de referência. Os meses e a dificuldade dependem do lote e das condições de cultivo.':msg,sec,url);
}
const spring=[3,4],stop=[],sh='sheffields.com/',iowa='yardandgarden.extension.iastate.edu/';
for(const [id,path,days] of [
 ['bordo_japones','seeds-for-sale/Acer/palmatum///6064/Small-Seeded-Japanese-Maple/Small-Seeded-Japanese-Maple',90],
 ['cerejeira_japao','seeds-for-sale/Prunus/serrulata/1149/'+Array(2).fill('East-Asian-Cherry%2C-Hill-Cherry%2C-Japanese-Flowering-Cherry%2C-Oriental-Cherry').join('/'),90],
 ['liquidambar','seeds-for-sale/Liquidambar/styraciflua/Southern/2179/Redgum%2C-Sapgum%2C-Sweetgum/Redgum%2C-Sapgum%2C-Sweetgum',30],
 ['magnolia_grandiflora','seeds/Magnolia/grandiflora',60],
 ['magnolia_acuminata','inventory/view/3013',120],
 ['platano','seeds/Platanus/acerifolia/',90],
 ['cipreste_macrocarpa','seeds/Hesperocyparis/macrocarpa',30],
 ['lilas','seeds-for-sale/Syringa/vulgaris/1432/Common-Lilac%2C-Lilac/Common-Lilac%2C-Lilac','30–90'],
 ['olaia','seeds/Cercis/siliquastrum','30–60'],
 ['cladrastis','seeds/Cladrastis/kentukea',90]
]){
 const pre=['olaia','cladrastis'].includes(id)?'Para amolecer a casca, comece com água morna e deixe de molho 24 horas. ':'';
 sow(id,spring,pre+'Semeie após estratificação em frio húmido. Prepare com antecedência ('+days+' dias no protocolo do fornecedor, a ajustar ao lote).',sh+path,'Growing Info');
}
sow('carvalho_pantanos',null,'Semeie as bolotas no outono ou após 30–45 dias de frio húmido.',iowa+'faq/how-do-i-germinate-acorns','Pin oak');
sow('ginkgo',spring,'Com luvas, retire a polpa e lave as sementes. Uma opção é refrigerá-las 30–60 dias antes de semear em recipientes.','depts.washington.edu/hortlib/pal/page/29/','How can I grow a ginkgo tree from seed?');
sow('extremosa',null,'Um período curto de frio pode favorecer a germinação, mas nem todos os lotes precisam dele.',sh+'seeds/Lagerstroemia/','Growing Info');
sow('hibisco',null,'Deixe de molho em água 24 horas. O protocolo consultado dispensa estratificação.',sh+'seeds/Hibiscus/syriacus','Growing Info');
sow('pitosporo',null,'Um protocolo de viveiro usa duas semanas de estratificação quente e duas de frio antes da sementeira.',sh+'seed_genus_species_lot/pittosporum/','Growing Info');
sow('azalea',null,'Distribua as sementes à superfície, sem as cobrir. Precisam de luz para germinar.','www.rhodogroup-rhs.org/plants/cultivation/rhododendron');
sow('budleia',null,'Semeie à superfície de substrato húmido e drenado. Evite a dispersão espontânea.','www.chilternseeds.co.uk/item_222A_buddleja_davidii_mixed_cultivars_seeds','Germination Instructions');
sow('buganvilia',stop,'Sem calendário seguro para o conjunto de espécies. Prefira estacas.',nc('bougainvillea'),'Stem cuttings');
sow('forsitia',stop,'Sem época confirmada para este híbrido. Para conservar a cultivar, use estacas.',rhs('515209/forsythia-%C3%97-intermedia-john-mitchell/details'));
sow('jasmim',stop,'Sem época de sementeira confirmada. Prefira estacas ou mergulhia.',rhs('9454/jasminum-officinale/details'));
sow('tamargueira',stop,'Falta identificar a espécie. Em T. tetrandra semeia-se na maturação da semente, sem fixar um mês para todo o género.',rhs('58409/tamarix-tetrandra/details'));
sow('crisantemo',null,'Use uma linha vendida para sementeira. Para repetir uma planta escolhida, prefira divisão ou estacas.','aggie-horticulture.tamu.edu/ornamental/a-reference-guide-to-plant-care-handling-and-merchandising/selected-foliage-flowering-plants/flowering-plants/chrysanthemum/','Methods of propagation');
sow('fucsia',null,'Semeie à superfície em ambiente protegido, a cerca de 21–24 °C.','s3.amazonaws.com/assets.cce.cornell.edu/attachments/22632/Fuchsia.pdf?1493878161=#page=2','Seed');
sow('glicinia',[11,12],'Após a queda das folhas, deixe amadurecer as vagens. Semeie a semente fresca a 2 cm de profundidade. Pode demorar até 20 anos a florir.',rhs('wisteria/growing-guide'),'Propagating');
for(const id of ['hortensia','hortensia_carvalho'])sow(id,null,'Semeie à superfície em tabuleiro protegido. Mantenha a humidade. Em geral dispensa frio prévio.','plantsciences.tennessee.edu/wp-content/uploads/sites/25/2021/11/Hydrangea-Production_Cultivar-Selection-and-General-Practices-to-Consider-When-Propagating-and-Growing-Hydrangea-PB1840-A.pdf#page=6','Seed');
sow('limpa_garrafas',null,'Semeie à superfície, com uma camada muito ligeira de gravilha.','treeproject.org.au/seedlings/crimson-bottlebrush/','Sowing');
const ole=rhs('98456/nerium-oleander-l/details');
sow('loendro',null,'Semeie na primavera, ao abrigo do frio.',ole);
sow('quaresmeira',null,'Semeie à superfície, com luz e calor (22–25 °C). Mantenha húmido sem encharcar.','www.sunshine-seeds.de/Tibouchina-urvilleana-57210p.html?language=en','Sowing Instruction');
sow('roseira',null,'Muitas roseiras precisam de estratificação. Confirme a preparação para a espécie antes de semear.',iowa+'how-to/how-propagate-roses','Seeds');
sow('sardinheira',[2,3],'Para séries de semente, semeie no interior. A floração pode demorar 13–15 semanas.',iowa+'faq/when-should-i-sow-geranium-seeds-indoors','Answer');
sow('jacaranda',null,'Semeie em abrigo aquecido a 20–24 °C. Não exponha as plântulas à geada.',rhs('jacaranda/growing-guide'),'Propagation');
sow('melia',null,'Semeie os caroços com luvas. O protocolo consultado dispensa tratamento prévio. Um caroço pode dar várias plântulas.','apps.worldagroforestry.org/usefultrees/pdflib/Melia_azedarach_ERI.pdf#page=1','Seed');
function field(id,k,msg,...urls){
 const p=get(next,id),tox=k==='toxicidade';
 ok(p[k]&&seen.includes(id));
 p[k]=msg;
 record(p,k,'confirmado','Confirmação limitada ao texto do campo.',tox?'Toxicidade e precauções':'Cultivo — '+k,...urls);
}
const warn=(id,...args)=>field(id,'toxicidade',...args);
warn('ginkgo','A polpa que reveste a semente pode irritar a pele e causar mal-estar por ingestão. Use luvas.',nc('ginkgo-biloba'));
warn('azalea','Várias partes, incluindo folhas e flores, são tóxicas por ingestão.',nc('rhododendron/common-name/azalea'));
warn('glicinia','Não ingira nenhuma parte da planta. Atenção especial às sementes e vagens.','www.poison.org/articles/virginia-creeper-and-wisteria-toxicity-192');
warn('loendro','Toda a planta é muito tóxica por ingestão, mesmo seca. Use luvas. Não queime os ramos, pois o fumo é nocivo.',ole,nc('nerium-oleander'));
warn('melia','Frutos e casca são tóxicos por ingestão. Mantenha-os fora do alcance de crianças e animais.','ucanr.edu/site/plant-safely-drought-tolerant-landscapes/melia-azedarach',nc('melia-azedarach'));
function grow(id,url,light,soil,water,cold){
 for(const [k,v] of Object.entries({exposicao:light,solo:soil,rega:water,resistencia_geada:cold})){
  const [msg,src]=Array.isArray(v)?v:[v,url];
  const extra=[];
  if(k==='rega'&&['jacaranda','loendro'].includes(id))extra.push('www.rhs.org.uk/garden-jobs/garden-watering-methods');
  if(id==='hortensia'&&k==='solo')extra.push(url);
  field(id,k,msg,src,...extra);
 }
}
for(const [id,path] of [['hortensia','40792/hydrangea-macrophylla-h/details'],['hortensia_carvalho','8949/hydrangea-quercifolia/details/']]){
 warn(id,'Não ingerir. Pode causar alergia cutânea. Use luvas. A ingestão é nociva para cães e gatos.',rhs(path));
 grow(id,rhs('hydrangea/shrubby/growing-guide'),'Meia-sombra. Aceita sol se a terra não secar.',[id==='hortensia'?'Solo fresco e drenado. O pH pode afetar a cor em certas cultivares.':'Solo fresco e bem drenado.',rhs(path)],'Mantenha a humidade no primeiro ano. Regue também as plantas adultas em tempo quente e seco.','Evite baixas onde se acumula ar frio. A geada tardia pode queimar os novos rebentos.');
}
grow('azalea',rhs('rhododendron/growing-guide'),'Luz filtrada, em local abrigado.','Solo ácido, fresco e bem drenado.','Prefira água da chuva, sobretudo se a água da torneira for calcária. Não deixe secar.','A geada pode danificar as flores. Confirme a rusticidade da cultivar.');
grow('glicinia',rhs('wisteria/growing-guide'),'Sol pleno para favorecer a floração.','Solo fértil e bem drenado.','Regue durante a instalação e em períodos secos, sobretudo em solos arenosos.','A geada de primavera pode danificar as flores e provocar a queda dos botões.');
grow('buganvilia',rhs('bougainvillea/growing-guide'),'Sol pleno no exterior. Sob vidro, proteja do sol direto.',['Solo bem drenado.','extension.illinois.edu/flowers/bougainvillea'],'Regue bem durante o crescimento. Reduza após a floração e regue apenas ocasionalmente no inverno.','Não tolera geada. Em vaso, recolha antes do frio.');
grow('loendro',ole,'Sol pleno, ao abrigo.','Solo fresco e bem drenado.',['Regue em tempo seco durante a instalação. Depois de instalado, tolera seca e beneficia de regas profundas ocasionais.','hgic.clemson.edu/factsheet/oleander/'],'Escolha um local sem geadas. Proteja os vasos no inverno.');
grow('jacaranda',rhs('jacaranda/growing-guide'),'Sol pleno no exterior. Muita luz sob abrigo.',['Solo leve e bem drenado. Evite encharcamento.',nc('jacaranda-mimosifolia')],'No solo, regue em tempo seco durante a instalação. Em vaso, deixe secar entre regas. No inverno só regue com o substrato seco.','Sensível à geada. Abrigue os vasos no inverno.');
ok.equal(n,68);
ok.deepEqual(seen.sort(),ids.sort());
ok.deepEqual(gaps(next),[]);
const out=raw.replace(/^  \{\n[\s\S]*?^  \}/gm,t=>{
 const {id}=JSON.parse(t);
 return ids.includes(id)?JSON.stringify(get(next,id),null,1).replace(/^/gm,'  '):t;
});
ok.deepEqual(JSON.parse(out),next);
if(process.argv.includes('--aplicar')){
 const current=read(file);
 ok(current===raw||current===out,'Dados divergentes. Escrita recusada.');
 if(current!==out)fs.writeFileSync(file,out);
}
const data=f=>JSON.parse(process.env.AGENDA_V96?git(f,process.env.AGENDA_V96):(f===file||f==='tratamentos.json')?git(f,'99b2462'):read(f));
const after=data(file),known=new Set(base.plantas.map(p=>p.id));
after.plantas=after.plantas.filter(p=>known.has(p.id));
ok.deepEqual(after,next);
const t=data('tratamentos.json'),c=JSON.parse(git('calendario.json'));
for(const g of t.tratamentos)g.especies=g.especies.filter(id=>known.has(id));
ok.deepEqual(t,JSON.parse(git('tratamentos.json')));
ok.deepEqual(c,JSON.parse(git('calendario.json')));
const logic=read('index.html').split('<script>')[1].split('/* ---------- Estado e desenho ---------- */')[0];
function app(d){
 const ctx=vm.createContext({dados:{plantas:d.plantas,tratamentos:t.tratamentos,tarefas:c.tarefas}});
 vm.runInContext(logic+'\nDB=dados;globalThis.api={lista,contar,keys:Object.keys(CAT)};',ctx);
 return ctx.api;
}
const a=app(after),b=app(base),counts=[];
const clean=l=>JSON.stringify(l.map(({p,...x})=>({...x,id:p?.id})));
let tests=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 const l=a.lista(k,m),old=b.lista(k,m);
 if(k!=='sem'){
  ok.equal(clean(l),clean(old));
  ok.equal(a.contar(k,m),b.contar(k,m));
 }else{
  let delta=0;
  for(const id of ids){
   const e=s(get(after,id)),on=e.meses.includes(m),hits=l.filter(x=>x.p?.id===id);
   delta+=Number(on)-Number(s(get(base,id)).meses.includes(m));
   ok.equal(hits.length,Number(on),id+'/'+m);
   if(on)ok.equal(hits[0].nota.split(e.nota).length,2);
  }
  ok.equal(a.contar(k,m),b.contar(k,m)+delta);
  counts.push(a.contar(k,m));
 }
 tests++;
}
ok.equal(tests,108);
ok.deepEqual(counts,[2,6,69,70,28,6,1,0,4,46,47,4]);
console.log(n,counts);
