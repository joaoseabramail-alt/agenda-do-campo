// v89: --aplicar gera plantas.json. Sem argumentos só testa.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const file='plantas.json',key='propagacao.enxertia',date='2026-12-16';
const read=f=>fs.readFileSync(f,'utf8');
const git=(f,r='53ad152')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8'});
const data=f=>JSON.parse(process.env.AGENDA_V89?git(f,process.env.AGENDA_V89):(f===file||f==='tratamentos.json')?git(f,'81ba721'):read(f));
const raw=git(file),base=JSON.parse(raw),next=JSON.parse(raw);
const get=(d,id)=>d.plantas.find(p=>p.id===id);
const pending=d=>d.plantas.filter(p=>p.propagacao?.enxertia?.meses.some(m=>m<=4)&&p.revisao?.[key]?.alcance?.por_rever?.includes('meses'));
assert.equal(pending(base).length,38);
const src=[
 ['Das, Kishor e Ahmed, Indian J. Hort. 75 (2018)','pp. 326–331, quadros 1 e 2, viveiro protegido','https://icarcith.easio.in/DownloadAttachments/2018-walnnut-IJH24152023.pdf#page=165'],
 ['Junta de Andalucía, El Almendro','Injerto de escudete a ojo dormido','https://www.juntadeandalucia.es/export/drupaljda/1337168415El_Almendro.pdf'],
 ['Oregon State, Growing Hazelnuts in the Pacific Northwest','Considerations for Field Grafting',get(base,'aveleira').revisao[key].fontes[0].url],
 ['Progressive Horticulture, Standardization of method and time of grafting/budding in Persimmon','Resumo, chip budding','https://indianjournals.com/article/pho-42-2-011'],
 ['Simkhada e Gemma, IPPS 53 (2003)','p. 430, veneer grafting','https://ipps.org/wp-content/uploads/2025/03/53_101.pdf'],
 ['Research on Grafting Propagation of Feijoa','Métodos e resultados, março de 2024','https://www.advancedagronomyjournal.com/uploads/archives/20251003180840_ARJ-2025-1-003.1.pdf'],
 ['J. M. Berro, Los injertos de higueras y granados (1932)','Granado e Higuera, pp. 809–810','https://www.mapa.gob.es/ministerio/pags/Biblioteca/Revistas/pdf_Agri/Agri_1932_048_completa.pdf#page=57'],
 ['Charles Baltet, L’Art de greffer','Végétaux à multiplier par la greffe','https://fr.wikisource.org/wiki/L%E2%80%99Art_de_greffer/Texte_entier'],
 ['Ministerio de Agricultura, Hojas Divulgadoras 5-6/1969','Níspero, p. 7, Injerto','https://www.mapa.gob.es/ministerio/pags/biblioteca/hojas/hd_1969_05-06.pdf'],
 ['Accademia Nazionale dell’Olivo e dell’Olio, Tecniche di propagazione','2.5, Innesto e cura delle piante innestate','https://dspace.unitus.it/server/api/core/bitstreams/1cfdf360-01f8-4368-9a5a-1faef82f6829/content'],
 ['Miley Citrus, Citrus australasica','Grafting, regra indicativa para clima marítimo','https://mileycitrus.com/database/citrus-australasica']
];
const plan=new Map(),parts=['tecnica','texto','meses'];
function update(id,ms,nota,notes,refs,why){
 const p=get(next,id),r=p.revisao[key],open=id==='lima_dedo';
 plan.set(id,ms);
 Object.assign(p.propagacao.enxertia,{meses:ms,nota});
 if(notes)p.notas.enx=notes;else delete p.notas.enx;
 for(const i of refs){
  const [titulo,sec,url]=src[i],seccao=i===7?sec+' / '+({figueira:'Figuier',marmeleiro:'Cognassier',romazeira:'Grenadier'})[id]:sec;
  const f=r.fontes.find(s=>s.url===url);
  const sustenta=open?['texto']:i===2?[...parts,'dificuldade']:parts;
  const entry={titulo,seccao,url,consultado:date,sustenta};
  if(f)Object.assign(f,entry);else r.fontes.push(entry);
 }
 const done=r.alcance.verificado.includes('dificuldade');
 r.alcance={verificado:open?['tecnica','texto']:done?[...parts,'dificuldade']:parts,por_rever:open?['meses','dificuldade']:done?[]:['dificuldade']};
 r.estado=done?'confirmado':'parcial';
 r.data_revisao=date;
 r.adaptacao_local={estado:'provisoria',nota:'Sem validação em Sardoura. O estado da planta e as condições do local prevalecem sobre o mês.'};
 r.nota=why;
}
const winter='Em viveiro protegido, garfo à inglesa com lingueta em porta-enxerto jovem ainda dormente.';
const summer='Borbulha em T se a casca descolar facilmente e o gomo estiver bem formado.';
update('amendoeira',[2,3,7,8],null,{2:winter,3:winter,7:summer,8:summer},[0,1],'Das et al. estudaram fevereiro e março sob proteção. A Andaluzia documenta o escudo de julho a setembro. Mantém-se o intervalo mais curto.');
update('damasqueiro',[2,3,8],null,{2:winter,3:winter,8:summer},[0],'Ensaio de viveiro protegido com damasqueiro. Agosto está no intervalo julho–agosto. Não extrapolar o garfo para árvores adultas no campo.');
update('aveleira',[4,5],'Em campo, espere por folhas abertas no porta-enxerto e dias perto ou acima de 21 °C. Use garfos ainda dormentes. A pega é irregular.',{
 4:'Em anos quentes, estas condições podem ocorrer a partir de meados de abril.',
 5:'Em anos tardios, podem surgir só em meados de maio. Evite calor intenso que desidrate o garfo.'
},[2],'No Oregon, meados de maio pode ser o início das condições favoráveis. Não é uma data limite.');
update('diospireiro',[3,4],null,{
 3:'Borbulha em lasca no início do mês, se o porta-enxerto estiver a iniciar o crescimento.',
 4:'Enxertia lateral de garfo (veneer). O melhor resultado do ensaio foi com Fuyu sobre Diospyros kaki.'
},[3,4],'Ensaios distintos. Lasca no início de março no Himalaia e garfo lateral em abril no Japão. As combinações de cultivar e porta-enxerto influem na pega.');
update('feijoa',[3],'Ensaio de viveiro no início de março, em fenda sobre plântula de feijoa. A madeira racha facilmente e a pega é incerta.',null,[5],'A comparação de épocas na China testou o início de março. Não testou abril. A dificuldade já estava documentada pela UF/IFAS.');
update('figueira',[4],'Prefira estacas. Para reenxertar um tronco grosso, a coroa é uma opção histórica de primavera. Avance apenas se a casca descolar e o látex tiver parado de escorrer.',null,[6,7],'Berro descreve a coroa e o látex. Baltet indica abril e maio ao colo ou na raiz. Retém-se abril como referência histórica, sem validar março.');
update('marmeleiro',[4,8],null,{
 4:'Garfo de fenda ou à inglesa ao colo, apenas se o estado vegetativo ainda o permitir.',
 8:'Em plantas jovens, borbulha em escudo quando a casca descolar facilmente.'
},[7],'Referência histórica de Baltet para o marmeleiro comum. Abril para o garfo e julho–agosto para o escudo. Não se confirmou o garfo em fevereiro ou março.');
update('nespereira',[4,5],'Borbulha em escudo ou placa, em porta-enxerto compatível com a casca a descolar facilmente.',null,[8],'A janela espanhola de abril e maio refere-se ao escudo ou placa. Não se atribuem estes meses às restantes técnicas.');
update('oliveira',[3,4],'Em viveiro, coroa com um garfo sobre uma jovem oliveira de semente, só quando a casca se separar facilmente da madeira.',{
 3:'Apenas no fim do mês e se a seiva já circular.'
},[9],'Referência de viveiro de Pescia, fim de março e abril. Maio não foi confirmado para este protocolo. Não é um calendário de reenxertia de árvores adultas.');
update('romazeira',[3,4],'Prefira estacas lenhosas. Para mudar de variedade por enxertia, use a fenda apenas antes da rebentação.',{
 3:'Em porta-enxerto grosso, espere pelo início da circulação da seiva.',
 4:'Só se a planta ainda não tiver rebentado. Referência histórica para a fenda ao colo.'
},[6,7],'Berro indica fevereiro–março em Almería e Baltet abril. São referências históricas distintas, condicionadas ao estado da planta.');
update('lima_dedo',[4,5],'Abril e maio são apenas indicativos. Para manter a cultivar, use material de origem sanitária conhecida e confirme o porta-enxerto e a época em viveiro.',null,[10],'Miley Citrus identifica abril–maio como regra geral. A fonte australiana documenta enxertia, sem confirmar estes meses. Calendário por rever.');
assert.deepEqual([...plan.keys()].sort(),pending(base).filter(p=>p.categoria==='fruteira').map(p=>p.id).sort());
const out=raw.replace(/^  \{\n[\s\S]*?^  \}/gm,s=>{
 const {id}=JSON.parse(s);
 if(!plan.has(id))return s;
 const block=JSON.stringify(get(next,id),null,1).replace(/^/gm,'  ');
 const podas=/    "podas": \{[\s\S]*?^    \},/m;
 return id==='oliveira'?block.replace(podas,s.match(podas)[0]):block;
});
assert.deepEqual(JSON.parse(out),next);
if(process.argv.includes('--aplicar')){
 const current=read(file);
 assert(current===raw||current===out,'Dados divergentes. Escrita recusada.');
 if(current!==out)fs.writeFileSync(file,out);
}
const after=data(file),known=new Set(base.plantas.map(p=>p.id));
after.plantas=after.plantas.filter(p=>known.has(p.id));
assert.deepEqual(after,next);
assert.equal(pending(after).length,28);
assert.deepEqual(pending(after).filter(p=>plan.has(p.id)).map(p=>p.id),['lima_dedo']);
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
const a=app(after),b=app(base),counts=[4,36,44,23,15,6,8,26,11,0,0,1];
const clean=l=>JSON.stringify(l.map(({p,...x})=>({...x,id:p?.id})));
let n=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 const l=a.lista(k,m),prior=b.lista(k,m);
 if(k!=='enx'){assert.equal(a.contar(k,m),b.contar(k,m));assert.equal(clean(l),clean(prior));}
 else{
  assert.equal(a.contar(k,m),counts[m-1]);
  const rest=x=>!plan.has(x.p?.id);
  assert.equal(clean(l.filter(rest)),clean(prior.filter(rest)));
  for(const [id,ms] of plan){
   const p=get(after,id),hits=l.filter(x=>x.p?.id===id),note=p.notas?.enx?.[m];
   assert.equal(hits.length,Number(ms.includes(m)),id+'/'+m);
   if(note)assert(hits[0].nota.includes(note));
   if(hits.length&&p.propagacao.enxertia.nota)assert(hits[0].nota.includes(p.propagacao.enxertia.nota));
  }
 }
 n++;
}
assert.equal(n,108);
console.log('11 fichas, 28 pendentes, 108 combinações. Enxertia',counts.join(','));
