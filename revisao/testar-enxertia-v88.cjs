// v88, parte 1. Com --aplicar gera plantas.json. Sem argumentos só testa.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const file='plantas.json',key='propagacao.enxertia',date='2026-12-16';
const read=f=>fs.readFileSync(f,'utf8');
const git=(f,r='c6760a6')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8'});
const data=f=>JSON.parse(process.env.AGENDA_V88?git(f,process.env.AGENDA_V88):(f===file||f==='tratamentos.json')?git(f,'53ad152'):read(f));
const raw=git(file),base=JSON.parse(raw),next=JSON.parse(raw);
const get=(d,id)=>d.plantas.find(p=>p.id===id);
const pending=d=>d.plantas.filter(p=>p.propagacao?.enxertia?.meses.some(m=>m<=4)&&p.revisao?.[key]?.alcance?.por_rever?.includes('meses'));
assert.equal(pending(base).length,51);
const biz=get(base,'kiwi').revisao[key].fontes[0];
const uga=get(base,'ameixeira').revisao[key].fontes[0];
const sab={titulo:'Catarina de Sousa, A cultura do castanheiro (Sertã, 2014)',url:'https://www.cm-sabugal.pt/wp-content/uploads/castanheiros-variedades.pdf',seccao:'Fenda lateral, Gomo ou Borbulha, Coroa'};
const gal={titulo:'Xunta de Galicia, Guía de cultivo do castiñeiro',url:'https://mediorural.xunta.gal/sites/default/files/publicacions/2019-10/Guia_productor_castana_PDF_INTERACTIVO_1.pdf',seccao:'Táboa 7, criterios para a elección do método de enxertado'};
const cit={titulo:'El injerto de cítricos en campo I',url:'https://www.mapa.gob.es/app/MaterialVegetal/docs/injerto%20de%20citricos%20en%20campo%20I.pdf',seccao:'Época de injerto de plantones, ojo velando y ojo durmiendo'};
const plan=new Map();
function revise(id,ms,notes,refs,why){
 const p=get(next,id),e=p.propagacao.enxertia,r=p.revisao[key];
 assert(pending(base).some(x=>x.id===id));
 plan.set(id,ms);
 e.meses=ms;
 if(notes)p.notas.enx=notes;
 for(const f of refs){
  const found=r.fontes.find(s=>s.url===f.url);
  const x=found||{...f};
  if(!found)r.fontes.push(x);
  if(f.url===biz.url)x.seccao='Quadro da p. 4, linha da espécie e condições da p. 5';
  if(f.url===uga.url)x.seccao='Whip Grafting, T-Budding e Summary of T-Budding and Grafting';
  x.consultado=date;
  x.sustenta=['tecnica','texto','meses'];
 }
 r.data_revisao=date;
 r.alcance={verificado:['tecnica','texto','meses'],por_rever:['dificuldade']};
 r.adaptacao_local={estado:'provisoria',nota:'Meses de referência fora de Sardoura. Ajuste ao estado da planta e ao tempo local.'};
 r.nota=why;
 return e;
}
const old=id=>get(base,id).revisao[key].fontes[0];
const bud='Borbulha em T de olho dormente, se a casca descolar facilmente. O gomo deverá rebentar na primavera seguinte.';
const spring='À inglesa, com garfo dormente e porta-enxerto de diâmetro semelhante, ou de fenda se o porta-enxerto for mais grosso.';
revise('castanheiro',[3,4,5,6,8,9],{
 3:'Fenda lateral com garfo ainda dormente.',
 4:spring+' Para mudar a variedade de uma árvore adulta, pode usar coroa se a casca descolar.',
 5:'Em árvores adultas, coroa se a casca descolar. Para flauta, escolha ramos de diâmetro semelhante.',
 6:'Em Castanea sativa, borbulha em T de gomo ativo, se a casca descolar.',
 8:bud,9:bud
},[sab,gal,biz],'Sousa sustenta março, coroa em abril e maio e borbulha ativa em junho. Galiza sustenta a flauta em maio. Bizkaia sustenta o escudo em agosto e setembro.').nota='Na enxertia de garfo da primavera, use garfos conservados no frio, menos adiantados que o porta-enxerto.';
revise('kiwi',[3,4,5,8,9],{
 3:'Garfo lateral com o porta-enxerto mais adiantado que o garfo.',
 4:'Garfo lateral com o porta-enxerto mais adiantado que o garfo, ou borbulha em lasca.',
 5:'Coroa se a casca descolar, ou borbulha em lasca.',
 8:bud,9:bud+' Em alternativa, borbulha em lasca.'
},[biz],'Bizkaia, KIWI. Sem indicação para fevereiro. Agosto e setembro correspondem ao escudo. A coluna da placa está vazia.');
const whip='À inglesa em porta-enxerto jovem ainda dormente, com garfo também em repouso.';
const late='No fim do mês. '+bud;
for(const id of ['ameixeira','pessegueiro','nectarina'])
 revise(id,[2,3,8],{2:whip,3:'Só no início do mês, antes da rebentação. '+whip,8:late},[uga],'UGA, viveiro na Geórgia. Janela conservadora para garfo à inglesa e olho dormente.'+(id==='ameixeira'?' A fonte agrupa as ameixeiras sem distinguir espécies.':''));
revise('macieira',[2,3,4,8,9],{2:whip,3:spring,4:'Se o porta-enxerto já estiver ativo e a casca descolar, pode fazer coroa com garfo dormente.',8:late,9:'No início do mês. '+bud},[uga,biz],'Fevereiro refere-se ao viveiro em repouso na UGA. Bizkaia, MANZANO, sustenta março, coroa em abril e escudo em agosto e setembro.');
revise('cerejeira',[3,4,8],{
 3:'No fim do mês, se o porta-enxerto já estiver ativo, use garfos do ano anterior colhidos em repouso e conservados no frio.',
 4:spring,8:bud
},[old('cerejeira'),biz],'Oregon indica fim de março. Bizkaia, CEREZO, inclui abril e escudo em agosto. Fevereiro só indicava recolha, não execução.');
const nut='Garfo à inglesa só depois de o porta-enxerto ter folhas. Adie se houver muito fluxo de seiva ou chuva forte próxima.';
revise('nogueira',[4,5,6,8,9],{
 4:nut,5:nut,6:'Em viveiro vigoroso, borbulha de junho com gomos do ano já formados. Exige acompanhamento intensivo.',
 8:'No fim do mês, borbulha de placa ou em T, se a casca descolar.',
 9:'Até meados do mês, borbulha de placa ou em T, se a casca descolar.'
},[old('nogueira'),biz],'Bizkaia inclui a inglesa em abril e maio. UC Davis condiciona o garfo à presença de folhas e distingue junho intensivo da borbulha de fim de verão.');
for(const id of ['laranjeira','limoeiro','tangerineira'])
 revise(id,[4,5,6,8,9],{
  4:'Só em locais já quentes. Se a casca resistir, espere por maio ou junho.',
  8:'Só no fim do mês, com nova circulação de seiva, para olho dormente.',
  9:'Para olho dormente, enquanto houver calor para a união pegar. Proteja da geada.'
 },[cit],'Calendário ibérico de citrinos jovens. Abril nas zonas quentes, maio ou junho nas tardias. Segunda janela no fim de agosto e em setembro. Julho não fica como rotina.');
revise('amoreira',[3,4],null,[old('amoreira')],'Ensaio com Morus nigra sobre M. alba de semente. Ensaios desde meados de março até maio, melhores resultados em abril. Sem extrapolar à combinação inversa.').nota='Para amoreira-negra sobre amoreira-branca de semente, enxertia à inglesa a partir de meados de março, de preferência em abril.';
revise('lilas',[2],null,[old('lilas')],'Oregon State, Grafting. Fevereiro só para enxertia de mesa em ambiente protegido. A técnica de agosto não integra esta recomendação.');
assert.equal(plan.size,13);
const out=raw.replace(/^  \{\n[\s\S]*?^  \}/gm,s=>{
 const {id}=JSON.parse(s);
 return plan.has(id)?JSON.stringify(get(next,id),null,1).replace(/^/gm,'  '):s;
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
assert.equal(pending(after).length,38);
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
const a=app(after),b=app(base),counts=[4,37,46,23,16,6,8,26,11,0,0,1];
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
console.log('13 fichas, 38 pendentes, 108 combinações. Enxertia',counts.join(','));
