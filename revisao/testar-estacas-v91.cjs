// v91. --aplicar gera plantas.json. Sem argumentos só testa.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const file='plantas.json',key='propagacao.estacas',date='2026-12-16';
const read=f=>fs.readFileSync(f,'utf8');
const git=(f,r='21550e5')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8'});
const raw=git(file),base=JSON.parse(raw),next=JSON.parse(raw);
const get=(d,id)=>d.plantas.find(p=>p.id===id);
const refs=[
['UC ANR — Propagation of Temperate-Zone Fruit Plants','Hardwood cuttings e Summary of methods','https://ucanr.edu/sites/default/files/2026-03/Propagation%20of%20Temperate-Zone%20Fruit%20Plants_21103.pdf'],
['A. A. Mohammed (2022) — Rooting hardwood cuttings of plum','Abstract, Prunus domestica no Iraque','https://www.isca.me/AGRI_FORESTRY/Archive/v10/i1/1.ISCA-RJAFS-2021-013.php'],
['RHS — Mulberries','Take cuttings','https://www.rhs.org.uk/fruit/mulberries/grow-your-own'],
['RHS — Redcurrants','Taking cuttings','https://www.rhs.org.uk/fruit/redcurrants/grow-your-own'],
['OSU — Growing kiwifruit in your home garden','Propagation','https://extension.oregonstate.edu/catalog/em-9322-growing-kiwifruit-your-home-garden'],
['DGAV — Videira','Certificação dos materiais de propagação','https://www.dgav.pt/plantas/conteudo/sementes-plantas-e-variedades/materiais-de-propagacao/videira/'],
['RHS — Forsythia','Cuttings e layering','https://www.rhs.org.uk/plants/forsythia/growing-guide'],
['RHS — Hydrangea macrophylla','Propagation','https://www.rhs.org.uk/plants/40792/hydrangea-macrophylla-h/details'],
['UConn — Hydrangea','Ground layering','https://homegarden.cahnr.uconn.edu/FactSheets/hydrangea/'],
['RHS — Layering plants','Simple layering','https://www.rhs.org.uk/propagation/layering'],
['RHS — Cobnuts and filberts','Propagation','https://www.rhs.org.uk/nuts/cobnuts-filberts'],
['OSU — Growing hazelnuts in the Pacific Northwest','Simple layering','https://extension.oregonstate.edu/catalog/em-9075-growing-hazelnuts-pacific-northwest-plant-propagation']
];
const winter=[11,12,1,2],semi='Use estacas semilenhosas com folhas, com a base já firme. Mantenha elevada a humidade do ar em ambiente protegido.';
const wood='Use estacas lenhosas de ramos sãos durante o repouso, após a queda das folhas e antes da rebentação.';
const vine='Escolha sarmentos sãos durante o repouso. '+get(base,'videira').propagacao.estacas.nota;
const rows=[
 ['ameixeira',[12],[1],'Apenas para experimentar com estacas lenhosas em repouso. A pega é incerta. Prefira a enxertia.'],
 ['amoreira',winter,[2],wood],
 ['figueira',winter,[0],wood],
 ['marmeleiro',winter,[0],wood],
 ['oliveira',[7,8],[0],semi,2],
 ['romazeira',winter,[0],wood],
 ['framboeseira',[2,3],[0],'Antes da rebentação, retire segmentos de raiz de uma planta sã e plante-os na horizontal. Para separar rebentos já formados, consulte Divisão e mergulhia.'],
 ['groselheira',winter,[3],'Na groselheira vermelha, escolha ramos lenhosos de plantas jovens e sãs durante o repouso.'],
 ['kiwi',[1,7,8],[4,0],{1:'Use estacas lenhosas da poda de inverno, ainda em repouso.',7:semi,8:semi}],
 ...['videira','uva_mesa'].map(id=>[id,[12,1,2],[0,5],vine]),
 ['forsitia',[12,1,2,5,6],[6],{12:wood,1:wood,2:wood,5:'Use rebentos tenros sem flor.',6:'Use rebentos tenros sem flor.'}],
 ['hortensia',[2,6,7],[7],{2:wood,6:'Use estacas herbáceas no início do verão.',7:'Só enquanto os rebentos se mantiverem tenros.'}]
];
const layer='Mergulhia simples. Prenda e cubra com terra parte de um ramo baixo e flexível, deixando a ponta de fora. Separe só depois de enraizar';
const div=[
 ['aveleira',[10,11],{meses:winter,metodo:'Em plantas de pé-franco, separe apenas rebentos da base já enraizados'},{meses:[3,4],metodo:'Ao abrir das folhas, use um ramo do ano anterior que dobre sem partir. '+layer}],
 ['forsitia',[6,9],{meses:[3,4,10,11],metodo:layer}],
 ['hortensia',[8,9],{meses:[3,4],metodo:layer}]
];
function mark(p,k,src){
 p.revisao??={};
 assert(!p.revisao[k]);
 const ver=['tecnica','texto'];
 p.revisao[k]={estado:'parcial',data_revisao:date,alcance:{verificado:ver,por_rever:k===key?['meses','dificuldade']:['meses']},
 fontes:src.map(i=>{
  const [titulo,sec,url]=refs[i];
  const seccao=i?sec:({oliveira:'Semi-hardwood cuttings, fig. 37',kiwi:'Semi-hardwood cuttings',framboeseira:'Root cuttings, red raspberry'})[p.id]||sec;
  return {titulo,seccao,url,consultado:date,sustenta:i===5?['texto']:ver};
 }),adaptacao_local:{estado:'provisoria',nota:'Meses indicativos para Sardoura, sem validação local. Ajustar ao estado vegetativo.'}};
}
for(const [id,meses,src,note,dif] of rows){
 const p=get(next,id),e=p.propagacao.estacas;
 e.meses=meses;
 if(dif)e.dificuldade=dif;
 if(p.notas)delete p.notas.estacas;
 e.nota=typeof note==='string'?note:null;
 if(!e.nota)(p.notas??={}).estacas=note;
 if(p.notas&&!Object.keys(p.notas).length)delete p.notas;
 mark(p,key,src);
}
for(const [id,src,...ops] of div){
 const p=get(next,id);
 p.divisao=ops;
 mark(p,'divisao',src);
}
const ids=[...new Set([...rows,...div].map(x=>x[0]))];
const out=raw.replace(/^  \{\n[\s\S]*?^  \}/gm,s=>{
 const {id}=JSON.parse(s);
 if(!ids.includes(id))return s;
 const block=JSON.stringify(get(next,id),null,1).replace(/^/gm,'  ');
 const re=/    "podas": \{[\s\S]*?^    \},/m;
 return id==='oliveira'?block.replace(re,s.match(re)[0]):block;
});
assert.deepEqual(JSON.parse(out),next);
if(process.argv.includes('--aplicar')){
 const current=read(file);
 assert(current===raw||current===out,'Dados divergentes. Escrita recusada.');
 if(current!==out)fs.writeFileSync(file,out);
}
const data=f=>JSON.parse(process.env.AGENDA_V91?git(f,process.env.AGENDA_V91):(f===file||f==='tratamentos.json')?git(f,'10671fe'):read(f));
const after=data(file),known=new Set(base.plantas.map(p=>p.id));
after.plantas=after.plantas.filter(p=>known.has(p.id));
assert.deepEqual(after,next);
const pending=d=>d.plantas.filter(p=>p.propagacao?.estacas?.meses.some(m=>m<=4)&&!p.revisao?.[key]).length;
assert.equal(pending(base),34);
assert.equal(pending(after),21);
assert(!after.plantas.some(p=>!p.revisao?.divisao&&p.divisao?.some(d=>/mergulh/i.test(d.metodo)&&d.meses.some(m=>m<=4))));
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
const counts={estacas:[],div:[]};
let n=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 const l=a.lista(k,m),prior=b.lista(k,m);
 if(!counts[k]){assert.equal(a.contar(k,m),b.contar(k,m));assert.equal(clean(l),clean(prior));}
 else{
  const items=k==='div'?div:rows;
  let delta=0;
  for(const [id] of items){
   const p=get(after,id),e=p.propagacao.estacas;
   const active=q=>k==='div'?q.divisao.filter(d=>d.meses.includes(m)): [q.propagacao.estacas].filter(d=>d.meses.includes(m));
   const hits=l.filter(x=>x.p?.id===id),ops=active(p);
   delta+=ops.length-active(get(base,id)).length;
   assert(ops.length<=1);
   assert.equal(hits.length,ops.length,id+'/'+m);
   if(k==='estacas'&&p.notas?.estacas?.[m])assert(hits.length);
   if(hits.length){
    const note=k==='div'?ops[0].metodo:e.nota||p.notas.estacas[m];
    assert(note&&hits[0].nota.includes(note));
   }
  }
  assert.equal(a.contar(k,m),b.contar(k,m)+delta);
  counts[k].push(a.contar(k,m));
 }
 n++;
}
assert.equal(n,108);
assert.deepEqual(counts,{estacas:[23,23,5,10,35,66,71,60,34,11,15,23],div:[7,9,8,6,1,6,6,5,3,3,10,7]});
console.log('14 fichas, 16 operações, 108 combinações',JSON.stringify(counts));
