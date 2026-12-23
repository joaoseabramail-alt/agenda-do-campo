// Base 3414ddd. --aplicar gera tratamentos.json uma vez. Sem argumentos só testa.
const fs=require('node:fs'),cp=require('node:child_process'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const read=f=>fs.readFileSync(f,'utf8'),file='tratamentos.json';
const git=(f,r='3414ddd')=>cp.execFileSync('git',['show',r+':'+f],{encoding:'utf8'});
const date='2026-12-16',refs=new Map();
for(const line of `a1 UC IPM, romã|Cotton aphid, danos|https://ipm.ucanr.edu/agriculture/pomegranate/cotton-aphid/
ba1 RHS, mirtilos|Soil and watering|https://www.rhs.org.uk/fruit/blueberries/grow-your-own
ea2 UMN, morangueiro|Mulch and gray mold|https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-strawberries-in-the-home-garden
c0 RHS, Botrytis|Control|https://www.rhs.org.uk/disease/grey-mould
d2 RHS, afídeos|Symptoms|https://www.rhs.org.uk/biodiversity/aphids
e3 RHS, aranhiço|Symptoms|https://www.rhs.org.uk/biodiversity/glasshouse-red-spider-mite
f0 RHS, ferrugem do alho-francês|Control|https://www.rhs.org.uk/disease/leek-rust
g3 RHS, mosca da cenoura|Control|https://www.rhs.org.uk/biodiversity/carrot-fly
h0 Entre Douro e Minho, circular 03/2026|Traça-do-buxo|https://agrodigital.ccdr-n.pt/sia/Portals/0/Avisos/Circulares/EntreDouro/CIRC_03_13MAR_2026_compressed.pdf
de0 RHS, traça-do-buxo|Symptoms|https://www.rhs.org.uk/biodiversity/box-tree-caterpillar
i1 RHS, mancha-negra|Control|https://www.rhs.org.uk/disease/rose-black-spot
eb0 Maryland, cochonilhas|Monitoring for scale insects|https://extension.umd.edu/resource/monitoring-scale-insects
dd0 UC IPM, deficiência de ferro|Diagnosis|https://ipm.ucanr.edu/home-and-landscape/iron-deficiency/
l0 RHS, psila do loureiro|Symptoms and control|https://www.rhs.org.uk/biodiversity/bay-sucker
ah0 RHS, oídios|Symptoms|https://www.rhs.org.uk/disease/powdery-mildews
n1 ICNF, processionária|Ciclo e meios biotécnicos|https://www.icnf.pt/api/file/doc/cc616f3bfbc9eaa1
ch1 ICNF, perguntas frequentes NMP|Sintomas e zonas|https://fogos.icnf.pt/manifesto/docsreferencia/FAQs_Dec-LEI_123_2015_dez2024_.pdf
law DL 95/2011 consolidado|Arts. 6 a 11 e anexos|https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2011-57189341
bf0 ICNF, declínio do montado|Prevenção da fitóftora|https://www.icnf.pt/api/file/doc/85b9a60e3bfd8db1
ai0 UMN, hortênsia|Iron chlorosis|https://apps.extension.umn.edu/garden/diagnose/plant/deciduous/hydrangea/leavesdiscolored.html
be0 UF IFAS, Aphis nerii|Description|https://ask.ifas.ufl.edu/publication/IN520/pdf
db0 RHS, Nerium oleander|Potentially harmful|https://www.rhs.org.uk/plants/98456/nerium-oleander-l/details
bb1 MAPA, Parques y jardines|Cacyreus marshalli, pp. 95-96|https://www.famcp.es/wp-content/uploads/Guia-de-Gestion-Integrada-de-Parques-y-Jardines.pdf
s2 DGAV, fogo bacteriano|Sintomas e suspeita|https://www.dgav.pt/destaques/noticias/fogo-bacteriano-o-que-e-como-se-propaga-e-o-que-pode-fazer-para-trava-lo/
cc0 DGAV, medidas de controlo do fogo bacteriano|Hospedeiros|https://www.dgav.pt/wp-content/uploads/2025/08/Medidas-para-o-controlo-do-fogo-bacteriano.pdf
bg5 Entre Douro e Minho, circular 01/2026|Pedrado da nespereira|https://agricultura.ccdr-n.pt/component/phocadownload/category/73-avisos-agricolas?download=861%3Acirc-01-2026-compressed
u2 UMN, crióceros|Asparagus beetles, identificação|https://extension.umn.edu/garden-and-home/yard-and-garden/yard-and-garden-insects/asparagus-beetles
v0 Cornell, broca do milho|European corn borer, danos|https://cals.cornell.edu/field-crops/corn/insects-of-corn/european-corn-borer
w0 RHS, aveleira|Nut weevils|https://www.rhs.org.uk/nuts/cobnuts-filberts
bi0 UF IFAS, doenças do diospireiro|Anthracnose|https://ufdcimages.uflib.ufl.edu/IR/00/00/52/73/00001/PG02200.pdf
da0 UMN, manchas foliares em árvores|Watering|https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/yard-and-garden-problems/leaf-spot-diseases-of-trees-and-shrubs
y0 RHS, manchas do medronheiro|Symptoms|https://www.rhs.org.uk/disease/arbutus-leaf-spots
bd0 UC IPM, pistacheiro|Botryosphaeria, symptoms and management|https://ipm.ucanr.edu/agriculture/pistachio/botryosphaeria-panicle-and-shoot-blight/
aa1 Maryland, pragas do solo na batata-doce|Wireworms|https://extension.umd.edu/resource/soil-pests-problem-sweet-potatoes
ab3 Utah State, cercosporiose|Symptoms and management|https://extension.usu.edu/planthealth/ipm/notes_ag/veg-cercospora-leaf-spot
ac0 RHS, lesmas e caracóis|Symptoms|https://www.rhs.org.uk/biodiversity/slugs-and-snails
ad5 UMN, álticas|Damage and row covers|https://extension.umn.edu/garden-and-home/yard-and-garden/yard-and-garden-insects/flea-beetles
ae0 UC IPM, cancro do cipreste|Symptoms and management|https://ipm.ucanr.edu/home-and-landscape/cypress-canker/
ca0 WVU, Seiridium|Management|https://extension.wvu.edu/files/d/1e136417-9d2b-4371-ab44-05c66de8490d/seiridium-canker.pdf
dc1 Maryland, ciprestes|Seiridium, poda em seco|https://marylandgrows.umd.edu/2017/06/05/brown-tips-on-leland-cypress/
af1 UMN, grafiose|Symptoms and management|https://extension.umn.edu/garden-and-home/yard-and-garden/lawns-and-landscapes-in-minnesota/dutch-elm-disease`.split('\n')){
 const [name,seccao,url]=line.split('|'),i=name.indexOf(' ');
 refs.set(name.slice(0,i),{titulo:name.slice(i+1),seccao,url,consultado:date,sustenta:['texto']});
}
const rows=`12 a1|Na primavera, procure colónias de afídeos nos rebentos em crescimento.
14 ba1,dd0|Se as folhas amarelecerem, verifique a drenagem e meça o pH antes de adubar ou acidificar. O mirtilo prefere pH 4,5 a 5,5. Se a água for calcária, prefira água da chuva.
15 ea2|Podridão cinzenta: use palha limpa entre as plantas, favoreça o arejamento e retire os frutos afetados sem os misturar com os sãos.
16 c0|Perante podridão cinzenta, retire com cuidado os frutos afetados e favoreça o arejamento.
19 d2,e3|Procure afídeos nos rebentos e no verso das folhas novas. Se houver pontilhado claro, procure ácaros e teias finas na página inferior.
23 f0|Para limitar a ferrugem, evite plantas demasiado juntas. O excesso de humidade entre as folhas favorece a doença.
25 d2|Procure colónias de afídeos nas pontas dos rebentos e no verso das folhas novas.
26 g3|Mosca da cenoura: cubra toda a cultura com rede anti-insetos desde a sementeira. Faça rotação para evitar que as moscas emerjam do solo dentro da rede.
27 h0,de0|Traça-do-buxo: observe também o interior da copa. Procure lagartas, folhas roídas e teias entre os ramos.
28 i1|Mancha-negra: recolha as folhas doentes caídas. Repita a limpeza no outono.
29 eb0|Procure cochonilhas nos ramos e folhas. Verifique se estão vivas. Algumas espécies deixam melada e fumagina.
29.1 dd0|Folhas novas amarelas com nervuras verdes podem indicar falta de ferro disponível. Verifique o pH e a drenagem antes de corrigir o solo ou aplicar ferro.
30 l0|Psila: margens enroladas, espessas e amareladas são sinais típicos. Se o loureiro mantém o vigor, tolere os danos. Evite cortar rebentos por rotina.
31 ah0|Oídio: procure um revestimento branco pulverulento nas folhas, sobretudo nos rebentos novos.
32.1 n1|Processionária: acompanhe o voo com armadilhas de feromona. O voo pode prolongar-se de junho a setembro, conforme o local.
32.3 ch1,law|Nemátodo: vigie o ano inteiro a secura e o amarelecimento anormais. Os sintomas não confirmam a causa. Em Portugal continental, é obrigatório abater as coníferas hospedeiras em declínio e eliminar os sobrantes, mesmo sem notificação. Na zona tampão, comunique de imediato ao ICNF. Na zona tampão e nos locais de intervenção, o saneamento é urgente todo o ano. Confirme com o ICNF a zona, os prazos e as condições de transporte e armazenamento. Cumpra a comunicação prévia por MADC para abate, desramação e circulação, salvo exceções legais. DL 95/2011, arts. 6.º a 11.º e anexos.
33 bf0|Para reduzir o risco de fitóftora, evite encharcamento, lavouras que firam raízes e transporte de terra infetada nas máquinas. Comece pelas zonas sem sintomas.
36 ai0,dd0|Se as folhas amarelecerem entre nervuras verdes, verifique o pH e a drenagem antes de aplicar ferro. A cor, por si só, não confirma a causa.
38 be0,db0|Procure colónias de afídeos amarelos nos rebentos do loendro. A planta é tóxica. Use luvas ao manuseá-la.
40 bb1|Borboleta-do-gerânio: procure perfurações nos botões e caules. Em pequenos jardins, corte e elimine as inflorescências e os caules atacados.
41 s2|Fogo bacteriano: vigie flores que escurecem e rebentos murchos com a ponta em gancho. Comunique imediatamente qualquer suspeita à unidade regional da DGAV. Não desloque material suspeito.
42 bg5,cc0,s2|Pedrado: observe manchas acastanhadas nos frutos. Fogo bacteriano: vigie flores que escurecem e rebentos murchos com a ponta em gancho. Comunique imediatamente qualquer suspeita de fogo bacteriano à unidade regional da DGAV. Não desloque material suspeito.
43 u2
44 v0
45 eb0
46 w0|Gorgulho: abra algumas avelãs suspeitas. Procure larvas no interior ou pequenos orifícios de saída na casca.
47 bi0|Observe manchas nas folhas e lesões deprimidas nos frutos. Podem ser sinais de antracnose. Peça confirmação se os danos aumentarem.
47.1 da0
48 y0|Procure manchas arroxeadas ou em anel nas folhas. Vigie a queda precoce de folhas e a secagem de raminhos.
49 bd0|Após chuva ou rega que molhe a copa, observe se há rebentos, folhas e cachos a ficar castanhos e a secar. Peça confirmação da causa.
49.1 bd0
50 aa1|Antes de plantar, verifique se há alfinetes do solo, sobretudo em talhões com danos anteriores. Na colheita, procure pequenos orifícios circulares nas raízes.
50.1 aa1|Se o ataque anterior foi intenso, evite repetir a batata-doce nesse talhão nos anos seguintes. As larvas podem persistir vários anos.
51 ab3|Com calor e humidade, procure nas folhas mais velhas pequenas manchas circulares castanhas claras com margem castanha ou arroxeada.
51.1 ab3|Para limitar a cercosporiose, evite molhar a folhagem por períodos prolongados e faça rotação com culturas não hospedeiras.
52 ac0|Nas plantas jovens, procure furos irregulares e rastos de muco. Observe à noite, quando as lesmas e os caracóis se alimentam.
53 ac0|Nas plantas jovens, procure furos irregulares e rastos de muco. Observe à noite, quando as lesmas e os caracóis se alimentam.
55 ad5
55.1 ad5
56 ae0|Cancro do cipreste: procure ramos isolados a amarelecer ou secar e lesões com resina na casca. Peça confirmação antes de intervir.
56.1 ae0,ca0,dc1
57 af1|Grafiose: vigie folhas que amarelecem, murcham e depois secam em um ou mais ramos da periferia da copa.
57.1 af1|Se suspeitar de grafiose, peça avaliação técnica imediata. O saneamento pode exigir a remoção de ramos ou da árvore. Não transporte a madeira afetada como lenha. A casca pode alojar insetos vetores. A doença também passa entre raízes ligadas.`.split('\n');
const original=git(file),before=JSON.parse(original),expected=JSON.parse(original);
const pending=d=>d.tratamentos.flatMap((g,i)=>g.intervencoes.map((x,j)=>({x,key:j?i+'.'+j:String(i)}))).filter(r=>!r.x.revisao);
const spring=pending(expected).filter(({x})=>x.meses.some(m=>m>=3&&m<=6));
assert.equal(spring.length,43);
assert.deepEqual(rows.map(l=>l.split(' ')[0]),spring.map(r=>r.key));
for(const [i,{x,key}] of spring.entries()){
 const [head,text]=rows[i].split('|');
 assert(['monitorizacao','cultural'].includes(x.tipo));
 if(text)x.texto=text;
 if(key==='27')x.meses.unshift(3);
 if(key==='32.1')x.meses=[6,7,8,9];
 const fontes=head.split(' ')[1].split(',').map(k=>{assert(refs.has(k),k);return refs.get(k)});
 x.revisao={estado:'parcial',data_revisao:date,alcance:{verificado:['texto'],por_rever:['meses']},fontes,
 adaptacao_local:{estado:'provisoria',nota:'Calendário indicativo, sem validação na parcela em Sardoura.'}};
}
assert.equal(pending(expected).length,19);
const out=JSON.stringify(expected,null,1)+'\n';
if(process.argv.includes('--aplicar')){
 const current=read(file);
 assert(current===original||current===out,'tratamentos.json diverge da base. Não foi alterado.');
 if(current!==out)fs.writeFileSync(file,out);
}
const accepted=process.env.AGENDA_RONDA_B||cp.execFileSync('git',['log','-1','--format=%H','-S','Traça-do-buxo: observe também','--',file],{encoding:'utf8'}).trim();
assert(accepted);
const data=f=>JSON.parse(git(f,accepted));
const after=data(file),plants=JSON.parse(git('plantas.json')).plantas,ids=new Set(plants.map(p=>p.id));
assert.deepEqual(data('plantas.json').plantas.filter(p=>ids.has(p.id)),plants);
for(const g of after.tratamentos)g.especies=g.especies.filter(id=>ids.has(id));
assert.deepEqual(after,expected);
const tasks=JSON.parse(git('calendario.json'));
assert.deepEqual(tasks,JSON.parse(git('calendario.json')));
const src=read('index.html').split('<script>')[1].split('/* ---------- Estado e desenho ---------- */')[0];
function app(t){
 const ctx=vm.createContext({dados:{plantas:plants,tratamentos:t.tratamentos,tarefas:tasks.tarefas}});
 vm.runInContext(src+'\nDB=dados;globalThis.api={lista,contar,keys:Object.keys(CAT)};',ctx);
 return ctx.api;
}
const a=app(after),b=app(before),plain=x=>JSON.parse(JSON.stringify(x));
let pairs=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 const delta=k==='trat'&&m>=7&&m<=9?1:0;
 assert.equal(a.contar(k,m)-b.contar(k,m),delta,k+'/'+m);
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
console.log('Primavera B: 43 intervenções, 19 pendentes, 108 combinações verificadas.');
