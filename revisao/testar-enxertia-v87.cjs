// node revisao/testar-enxertia-v87.cjs --aplicar | sem argumentos só testa
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const key='propagacao.enxertia',file='plantas.json',date='2026-12-16';
const read=f=>fs.readFileSync(f,'utf8');
const git=(f,r='2a87be6')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8'});
const data=f=>JSON.parse(process.env.AGENDA_V87?git(f,process.env.AGENDA_V87):(f===file||f==='tratamentos.json')?git(f,'c6760a6'):read(f));
const raw=git(file),before=JSON.parse(raw),expected=JSON.parse(raw);
const src=`Morus nigra, Propagation of Ornamental Plants 16|Resumo, enxertia manual sobre M. alba|https://www.journal-pop.org/2016_16_4_120-129.html
RHS, Prunus lusitanica|Propagation|https://www.rhs.org.uk/plants/14003/prunus-lusitanica/details
IPCB, Enraizamento de estacas de azereiro|Resumo, subsp. lusitanica|https://repositorio.ipcb.pt/server/api/core/bitstreams/8220c4a7-8a65-42d9-ba1a-beb51b178d9f/content
RHS, Fraxinus angustifolia|Propagation|https://www.rhs.org.uk/plants/7300/fraxinus-angustifolia/details
RHS, Grafting ornamental plants and fruit trees|When to graft|https://www.rhs.org.uk/fruit/fruit-trees/grafting-ornamental
RHS, Stewartia pseudocamellia|Propagation|https://www.rhs.org.uk/plants/17794/stewartia-pseudocamellia/details
Oregon State, Lilac|Grafting, February|https://agsci.oregonstate.edu/sites/agscid7/files/horticulture/osu-nursery-greenhouse-and-christmas-trees/onn080213.pdf
International Lilac Society, 1986|Propagation by grafting, pp. 19-20|https://www.internationallilacsociety.org/wp-content/uploads/2019/08/1986-Lilacs-Proceedings-Vol.-15-No.-1.pdf
RHS, Sorbus aucuparia Fifeana|Propagation|https://www.rhs.org.uk/plants/332263/sorbus-aucuparia-fifeana/details
Kaplan et al., 2015, FAO AGRIS|Resumo, porta-enxerto de semente|https://agris.fao.org/search/en/providers/122535/records/65dfb1b94c5aef494fe45a1d
UC ANR, Propagation of Temperate-Zone Fruit Plants|Top grafting e resumo final, pp. 61-62|https://ucanr.edu/sites/default/files/2026-03/Propagation%20of%20Temperate-Zone%20Fruit%20Plants_21103.pdf`.split('\n');
const rows=[
 ['amoreira',[3,4],[0],'Para amoreira-negra (Morus nigra), pode usar garfo à inglesa sobre amoreira-branca (M. alba) de semente. Março e abril são indicativos.','O ensaio em viveiro estudou a negra sobre a branca. Não generalizar à branca como garfo nem fixar uma data local.'],
 ['azereiro',[],[1,2],'Prefira a estaquia com material de viveiro.','Estacas documentadas. Sem suporte suficiente para calendarizar a enxertia de Prunus lusitanica.'],
 ['freixo',[2,3],[3,4],'Para conservar uma seleção de Fraxinus angustifolia, confirme a compatibilidade em viveiro. O fim do inverno é apenas uma referência geral, antes da rebentação.','A RHS admite enxertia na espécie. A época é extrapolada de ornamentais.'],
 ['stewartia',[],[5],'Considere estacas de verão.','A RHS documenta estacas e semente. Não confirmei enxertia de Stewartia pseudocamellia como garfo em fevereiro ou março.'],
 ['lilas',[2],[6,7],'Em viveiro, faça enxertia de mesa à inglesa simples com garfo vegetativo e porta-enxerto compatível, ambos em repouso. Proteja a união durante a cicatrização.','Fevereiro refere-se à enxertia de mesa em ambiente protegido.'],
 ['tramazeira',[2,3],[8,9],'Para conservar uma cultivar, pode usar uma tramazeira de semente como porta-enxerto. Enxerte no inverno, antes da rebentação. Em março, só se ainda estiver em repouso.','A época refere-se a uma cultivar e o porta-enxerto a um ensaio. Confirmar a combinação.'],
 ['damasqueiro',[2,3,8],[10],'Garfo no repouso ou borbulha em T no verão, conforme o ramo e o estado da casca.','A fonte inclui damasqueiro na reenxertia. Agosto é indicativo, sem data fixa.'],
 ['oliveira',[3,4,5],[10],'Na primavera, só faça a enxertia de coroa quando a casca do porta-enxerto se separar facilmente da madeira. Introduza o garfo entre ambas.','A fonte inclui oliveira na reenxertia de ramos. O estado da casca determina a ocasião.']
];
const ids=rows.map(r=>r[0]),get=(d,id)=>d.plantas.find(p=>p.id===id);
assert.deepEqual(before.plantas.filter(p=>p.propagacao?.enxertia&&!p.revisao?.[key]).map(p=>p.id).sort(),ids.slice(0,6).sort());
for(const [id,meses,refs,nota,motivo] of rows){
 const p=get(expected,id),stop=!meses.length;
 Object.assign(p.propagacao.enxertia,{meses,nota});
 if(id==='damasqueiro'){
  const garfo='Antes da rebentação, use garfo dormente. Em ramos de maior diâmetro, pode usar fenda.';
  p.notas.enx={2:garfo,3:garfo,8:'Para borbulha em T, escolha um gomo vegetativo maduro. Avance apenas se a casca descolar facilmente.'};
 }
 if(id==='oliveira')delete p.notas.enx;
 const fontes=refs.map(i=>{
  const [titulo,seccao,url]=src[i].split('|');
  return {titulo,seccao,url,consultado:date,sustenta:stop||i===4?['texto']:['texto','tecnica']};
 });
 p.revisao??={};
 p.revisao[key]={estado:stop?'suspenso':'parcial',data_revisao:date,
  alcance:{verificado:stop?['texto']:['texto','tecnica'],por_rever:stop?['tecnica','meses','dificuldade']:['meses','dificuldade']},
  fontes,adaptacao_local:{estado:'provisoria',nota:'Sem validação em Sardoura.'},nota:motivo};
}
const out=raw.replace(/^  \{\n[\s\S]*?^  \}/gm,block=>{
 const {id}=JSON.parse(block);
 if(!ids.includes(id))return block;
 const p=get(expected,id),s=JSON.stringify(p,null,1).replace(/^/gm,'  ');
 return id==='oliveira'?s.replace(/    "podas": \{[\s\S]*?^    \},/m,block.match(/    "podas": \{[\s\S]*?^    \},/m)[0]):s;
});
assert.deepEqual(JSON.parse(out),expected);
if(process.argv.includes('--aplicar')){
 const current=read(file);
 assert(current===raw||current===out,'Base divergente. Escrita recusada.');
 if(current!==out)fs.writeFileSync(file,out);
}
const after=data(file),known=new Set(before.plantas.map(p=>p.id));
after.plantas=after.plantas.filter(p=>known.has(p.id));
assert.deepEqual(after,expected);
const t=data('tratamentos.json'),c=JSON.parse(git('calendario.json'));
for(const g of t.tratamentos)g.especies=g.especies.filter(id=>known.has(id));
assert.deepEqual(t,JSON.parse(git('tratamentos.json')));
assert.deepEqual(c,JSON.parse(git('calendario.json')));
const script=read('index.html').split('<script>')[1];
const logic=script.split('/* ---------- Estado e desenho ---------- */')[0];
const ficha=script.slice(script.indexOf('const CAMPOS='),script.indexOf('const fotoCache'));
function app(d){
 const ctx=vm.createContext({dados:{plantas:d.plantas,tratamentos:t.tratamentos,tarefas:c.tarefas}});
 vm.runInContext(logic+'\n'+script.match(/^const esc=.*$/m)[0]+'\n'+ficha+'\nDB=dados;globalThis.api={lista,contar,propagacaoHTML,keys:Object.keys(CAT)};',ctx);
 return ctx.api;
}
const a=app(after),b=app(before),names=ids.map(id=>get(after,id).nome);
const clean=l=>l.map(({p,...x})=>({...x,id:p?.id}));
const rest=l=>clean(l).flatMap(x=>x.grupo?x.nota.replace(/\.$/,'').split(', ').filter(n=>!names.includes(n)).map(n=>n+x.dif):ids.includes(x.id)?[]:[JSON.stringify(x)]).sort();
let pairs=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 const delta=k==='enx'?([0,-3,-3,1][m-1]||0):0;
 assert.equal(a.contar(k,m)-b.contar(k,m),delta,k+'/'+m);
 const list=a.lista(k,m),prior=b.lista(k,m);
 if(k!=='enx')assert.equal(JSON.stringify(clean(list)),JSON.stringify(clean(prior)));
 else{
  assert.equal(JSON.stringify(rest(list)),JSON.stringify(rest(prior)));
  for(const [id,ms,,note] of rows){
   const p=get(after,id),hits=list.filter(x=>x.p?.id===id);
   assert.equal(hits.length,Number(ms.includes(m)),id+'/'+m);
   if(hits.length)assert(hits[0].nota.includes(note));
   if(p.notas?.enx?.[m])assert(hits[0].nota.includes(p.notas.enx[m]));
   const html=a.propagacaoHTML(p);
   assert(html.includes(note));
   if(!ms.length)assert(html.includes('Época em revisão.'));
  }
 }
 pairs++;
}
assert.equal(pairs,108);
console.log('Enxertia antes/depois',...[b,a].map(api=>Array.from({length:12},(_,i)=>api.contar('enx',i+1))));
