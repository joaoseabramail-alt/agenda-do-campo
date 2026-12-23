// v90. Sem argumentos testa. --aplicar gera plantas.json a partir de 81ba721.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const file='plantas.json',key='propagacao.enxertia',date='2026-12-16';
const read=f=>fs.readFileSync(f,'utf8');
const git=(f,r='81ba721')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8'});
const raw=git(file),base=JSON.parse(raw),next=JSON.parse(raw);
const get=(d,id)=>d.plantas.find(p=>p.id===id);
const pending=d=>d.plantas.filter(p=>p.propagacao?.enxertia?.meses.some(m=>m<=4)&&p.revisao?.[key]?.alcance?.por_rever?.includes('meses'));
const refs=[
 ['Promesse de Fleurs, Parrotia persica','Cleft grafting','https://www.promessedefleurs.ie/gardening-tips/familysheet/emparrotia-persica-em-persian-ironwood-planting-pruning-and-care/'],
 ['Baltet, L’Art de greffer','Greffage','https://fr.wikisource.org/wiki/L%E2%80%99Art_de_greffer/Texte_entier'],
 ['IPPS 38 (1988)','Q. robur Fastigiata, pp. 530–531','https://ipps.org/wp-content/uploads/2025/05/I.P.P.S._Vol_38_1988.pdf#page=541'],
 ['IPPS 32 (1982)','Propagation of Pin Oak, Methods and materials','https://ipps.org/wp-content/uploads/2025/05/I.P.P.S._Vol_32_1982.pdf#page=49'],
 ['MITECO, Semillas de especies forestales','Quercus pyrenaica, propagación vegetativa','https://www.miteco.gob.es/content/dam/miteco/es/parques-nacionales-oapn/publicaciones/Semillas%20-%20Fichas%20de%20especies%20Q-R_tcm30-100341.pdf#page=105'],
 ['EFSA, Prunus avium from United Kingdom','3.3.3, Grafting e Chip-budding','https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2024.8836'],
 ['RHS, Chip budding','Timing','https://www.rhs.org.uk/propagation/chip-budding'],
 ['IPPS 12 (1962)','Grafting Reference Table, Fraxinus','https://ipps.org/wp-content/uploads/2025/05/I.P.P.S._Vol_12_1962.pdf#page=122'],
 ['IPPS 45 (1995)','Grafting and Budding Production of Magnolia grandiflora Cultivars','https://ipps.org/proceedings/volume-45/'],
 ['Azzena et al. (1994), Nursery grafting of cork oak','Resumo, Sardenha','https://calendar.eurekamag.com/research/002/662/002662943.php'],
 ['IPPS 48 (1998)','Field Propagation of Cercis and Hamamelis, Hamamelis','https://ipps.org/wp-content/uploads/2025/05/I.P.P.S._Vol_48_1998.pdf#page=371'],
 ['Mark Howard, Hibiscus grafting','Hibiscus syriacus, dormant season','https://device.report/m/de773da824c2aab0cac0fccfbc87d9c8f34ccbbbbd4cd672f1537bdda257b1bd.pdf#page=124'],
 ['Miley Citrus, Sorbus aucuparia','Grafting, clima marítimo fresco','https://mileycitrus.com/database/sorbus-aucuparia']
];
// D = meses documentados para o caso indicado. P = provisórios. S = suspensos.
// -1 e -2 remetem para a primeira e segunda fontes da ficha na base.
const rows=[
 ['arvore_ferro','D',[2],0,'Só em viveiro especializado, fenda sobre hamamélis. Para o jardim, prefira mergulhia ou separação de rebentos.','Fevereiro segundo um viveiro. A união pode ter menor longevidade.'],
 ['azevinho','D',[3,4],1,'Para conservar uma cultivar, garfo à inglesa sob vidro sobre azevinho de semente. Use material de viveiro.','Houx. Referência histórica de cultivo protegido.'],
 ['bordo_japones','D',[2,3],-1,'Garfo lateral sobre bordo-japonês de semente com gomos a inchar. Em março, apenas no início.','Alabama, zona 8b. Seleção da janela de fim de janeiro a início de março.'],
 ['carvalho_alvarinho','D',[3],2,'Prefira bolotas. Março refere-se apenas à enxertia de Fastigiata sobre segmentos de raiz de carvalho-alvarinho em bancada protegida.','Ensaio de 7 de março de 1988, sem generalização à arborização.'],
 ['carvalho_pantanos','S',[],3,'Prefira bolotas. Para conservar uma seleção por enxertia, consulte um viveiro.','Ensaio de Canberra na primavera e verão austrais. Sem suporte para fevereiro e março em Portugal.'],
 ['carvalho_negral','S',[],4,'Prefira bolotas. Há registo de enxertia em estufa com êxito moderado.','O MITECO não indica meses para a enxertia em estufa.'],
 ['cerejeira_brava','D',[3,4,8],5,'Para conservar uma seleção em viveiro, escolha material compatível.', 'Práticas britânicas descritas pela EFSA. O garfo lateral de fim de inverno não fixa fevereiro.',{3:'À inglesa com lingueta, em abrigo, com garfo dormente.',4:'Só no início do mês, à inglesa com lingueta em abrigo.',8:'Borbulha em lasca.'}],
 ['cerejeira_japao','P',[3,7,8],6,'Cultivares como Kanzan. Meses indicativos.', 'A RHS documenta as técnicas e a estação, sem meses específicos para Kanzan.',{3:'Garfo antes da rebentação.',7:'Borbulha em lasca a partir de meados do verão.',8:'Borbulha em lasca.'}],
 ['cornus_kousa','D',[7,8],-1,'Para cultivares e híbridos, borbulha em escudo, de preferência sobre Cornus kousa. Trabalho de viveiro.','O viveiro documenta julho e agosto. Sem suporte para o garfo de inverno.'],
 ['freixo','P',[2,3],7,'Só para conservar uma seleção. Garfo lateral em viveiro no fim do inverno ou início da primavera. Meses indicativos.','Referência ao género Fraxinus, sem calendário próprio para F. angustifolia.'],
 ['liquidambar','S',[],-1,'Para conservar um clone, a enxertia sobre plantas de semente é uma opção de viveiro.','O artigo sobre Liquidambar não indica meses. O calendário de outro artigo no mesmo volume não serve para esta espécie.'],
 ['magnolia_grandiflora','D',[3],8,'Garfo lateral em viveiro sobre magnólia da mesma espécie criada de semente.','Março na Carolina do Sul. A técnica vem de Trees and Shrubs Online.'],
 ...['magnolia_stellata','magnolia_acuminata'].map(id=>[id,'P',[8],-1,'Para conservar cultivares, garfo lateral de verão em viveiro. Agosto é indicativo.','Agosto na Grã-Bretanha para magnólias caducas em geral. Não confirma a espécie nem os meses de inverno.']),
 ['olaia','D',[8],1,'Para conservar uma cultivar, borbulha em escudo sobre olaia de semente. Para a espécie, prefira semente.','Gainier. Calendário histórico para escudo em agosto.'],
 ['pilriteiro','P',[3],1,'Prefira semente. Para seleções, fenda ou inglesa ainda em repouso. Março é indicativo.','Aubépine. Referência histórica geral. A RHS refere o inverno para a espécie.'],
 ['platano','P',[3,4],1,'Prefira estacas lenhosas. Para clones difíceis, consulte um viveiro sobre enxertia de incrustação. Meses indicativos.','Platane. A referência histórica ao género não confirma os meses do híbrido.'],
 ['sobreiro','D',[4],9,'Prefira bolotas. Abril refere-se apenas a um ensaio em viveiro com porta-enxertos de três anos e garfos colhidos no próprio dia. Não se aplica a árvores adultas.','Ensaio na Sardenha, de 1 a 26 de abril. Sem indicação para fevereiro e março.'],
 ['tilia','P',[4,8],1,'Em viveiro, borbulha em escudo. Meses indicativos para tílias.', 'Tilleul. Fonte histórica para o género, sem validação específica para Tilia platyphyllos.',{4:'Olho ativo se a casca descolar.',8:'Olho dormente se a casca descolar.'}],
 ['castanheiro_india','D',[3,7,8],1,'Só para conservar cultivares em viveiro.','Marronnier. Fenda em março e escudo em julho segundo Baltet. A tabela IPPS indica T em agosto.',{3:'Garfo de fenda.',7:'Borbulha em escudo.',8:'Borbulha em T.'}],
 ['buganvilia','P',[3,4,5],-1,'Em variedades difíceis de enraizar, um viveiro pode usar aproximação, mantendo as duas plantas enraizadas até à união. Meses por confirmar.','A UC documenta a técnica. A indicação geral de primavera não estabelece meses para o género.'],
 ['camelia','D',[2,3],-1,'Fenda em camélia de vaso com espessura de um lápis. Mantenha a união húmida e à sombra. Em março, só no início.','Sul da Califórnia, fevereiro ou início de março consoante o tempo.'],
 ['glicinia','D',[4,5],1,'Para conservar cultivares de glicínia-da-china, enxertia de fenda sobre raiz em viveiro. Em casa, prefira mergulhia.','Glycine. Abril e maio referem-se à fenda sobre raiz. Não se avalia aqui a bancada aquecida de inverno.'],
 ['hamamelis','P',[1,2,3],10,'Para cultivares, garfo lateral sobre Hamamelis virginiana. Elimine rebentos do porta-enxerto. Meses indicativos.','Tennessee. Bancada no inverno e campo no início da primavera, sem meses exatos.',{1:'Em bancada de viveiro.',2:'Em bancada de viveiro.',3:'No início da primavera em porta-enxerto já estabelecido.'}],
 ['hibisco','D',[1,2],11,'Para cultivares de Hibiscus syriacus em repouso, enxertia de viveiro sobre plantas de semente com um ano. À inglesa se os diâmetros forem semelhantes.','Calendário de viveiro de Mark Howard. Não se generaliza a hibiscos tropicais.'],
 ['osmanto','P',[3],-1,'Em Osmanthus fragrans prefira estacas. Fenda ou inglesa no início da primavera, com março apenas indicativo.','UGA indica a estação para O. fragrans, não o mês nem todas as espécies.'],
 ['tramazeira','D',[2,3],12,'Para conservar uma cultivar, enxerte em repouso sobre tramazeira de semente. Em março, apenas se ainda não rebentou.','Janela de janeiro a março para clima marítimo fresco, restringida ao repouso invernal indicado pela RHS.'],
 ['lima_dedo','P',[4,5],-2,'Abril e maio são uma referência geral. Confirme a época e o porta-enxerto em viveiro e use material de origem sanitária conhecida.','A fonte chama a estes meses uma regra prática. O boletim australiano não fixa datas para Portugal.']
];
const ids=rows.map(x=>x[0]);
assert.deepEqual([...ids].sort(),pending(base).map(p=>p.id).sort());
for(const [id,status,meses,i,nota,why,notes] of rows){
 const p=get(next,id),r=p.revisao[key],doc=status==='D',stop=status==='S';
 Object.assign(p.propagacao.enxertia,{meses,nota});
 if(notes)(p.notas??={}).enx=notes;else if(p.notas)delete p.notas.enx;
 const ver=['texto',...(id==='liquidambar'?[]:['tecnica']),...(doc?['meses']:[])];
 function add(j,sustenta){
  if(j<0){
   const f=r.fontes[-1-j];
   f.consultado=date;
   f.sustenta=[...new Set([...f.sustenta,...sustenta])];
  }else{
   const [titulo,sec,url]=refs[j];
   const seccao=j===1?sec+' / '+why.split('.')[0]:sec;
   r.fontes.push({titulo,seccao,url,consultado:date,sustenta});
  }
 }
 add(i,[8,12].includes(i)?['texto','meses']:ver);
 if(id==='castanheiro_india')r.fontes.push({titulo:refs[7][0],url:refs[7][2],seccao:'Grafting Reference Table, Aesculus',consultado:date,sustenta:ver});
 r.estado=stop?'suspenso':'parcial';
 r.data_revisao=date;
 r.alcance={verificado:ver,por_rever:['tecnica','meses','dificuldade'].filter(x=>!ver.includes(x))};
 r.adaptacao_local={estado:'provisoria',nota:'Sem validação em Sardoura. '+(stop?'Sem calendário ativo.':'Referência de viveiro sujeita ao clima e ao estado vegetativo.')};
 r.nota=why;
}
const out=raw.replace(/^  \{\n[\s\S]*?^  \}/gm,s=>{
 const {id}=JSON.parse(s);
 if(!ids.includes(id))return s;
 const block=JSON.stringify(get(next,id),null,1).replace(/^/gm,'  ');
 const re=/    "plantar": \{[\s\S]*?^    \},/m;
 return id==='castanheiro_india'?block.replace(re,s.match(re)[0]):block;
});
assert.deepEqual(JSON.parse(out),next);
if(process.argv.includes('--aplicar')){
 const current=read(file);
 assert(current===raw||current===out,'Dados divergentes. Escrita recusada.');
 if(current!==out)fs.writeFileSync(file,out);
}
const data=f=>JSON.parse(process.env.AGENDA_V90?git(f,process.env.AGENDA_V90):(f===file||f==='tratamentos.json')?git(f,'21550e5'):read(f));
const after=data(file),known=new Set(base.plantas.map(p=>p.id));
after.plantas=after.plantas.filter(p=>known.has(p.id));
assert.deepEqual(after,next);
assert.deepEqual(['D','P','S'].map(s=>rows.filter(x=>x[1]===s).length),[14,11,3]);
assert.equal(pending(after).length,9);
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
const a=app(after),b=app(base),counts=[4,18,33,27,15,6,8,29,11,0,0,0];
const clean=l=>JSON.stringify(l.map(({p,...x})=>({...x,id:p?.id})));
let n=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 const l=a.lista(k,m),prior=b.lista(k,m);
 if(k!=='enx'){assert.equal(a.contar(k,m),b.contar(k,m));assert.equal(clean(l),clean(prior));}
 else{
  assert.equal(a.contar(k,m),counts[m-1]);
  if(m===12)assert(l.length&&l.every(x=>x.tarefa));
  const rest=x=>!ids.includes(x.p?.id);
  assert.equal(clean(l.filter(rest)),clean(prior.filter(rest)));
  for(const [id,,ms] of rows){
   const p=get(after,id),hits=l.filter(x=>x.p?.id===id),note=p.notas?.enx?.[m];
   assert.equal(hits.length,Number(ms.includes(m)),id+'/'+m);
   if(note)assert(hits[0].nota.includes(note));
   if(hits.length&&p.propagacao.enxertia.nota)assert(hits[0].nota.includes(p.propagacao.enxertia.nota));
  }
 }
 n++;
}
assert.equal(n,108);
console.log('28 fichas, 108 combinações. Enxertia',counts.join(','));
