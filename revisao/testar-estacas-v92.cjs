// v92. --aplicar gera plantas.json. Sem argumentos só testa.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const file='plantas.json',key='propagacao.estacas',date='2026-12-16';
const git=(f,r='10671fe')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8'});
const read=f=>fs.readFileSync(f,'utf8'),raw=git(file),base=JSON.parse(raw),next=JSON.parse(raw);
const pending=d=>d.plantas.filter(p=>p.propagacao?.estacas?.meses.some(m=>m<=4)&&!p.revisao?.[key]).map(p=>p.id);
const rhs=(name,path,sec='Propagation')=>['RHS — '+name,sec,'https://www.rhs.org.uk/'+path];
const herbs=s=>rhs('Herbs: Propagating','propagation/propagating-herbs',s);
const guide=(s,n)=>['ISA Press — Guia de propagação de árvores e arbustos ribeirinhos',s,'https://repositorio.ulisboa.pt/bitstreams/997d7139-ac96-429c-abb9-d6792c5d7598/download#page='+n];
const manual=s=>['Faria e Almeida — Materiais florestais de reprodução de espécies lenhosas ribeirinhas','Quadro 6, '+s,'https://www.isa.ulisboa.pt/sites/default/files/documents/page/2025/manualdeboaspraticasmfrripicolas.pdf#page=30'];
const winter=[12,1,2],summer=[6,7,8],wood='Durante o repouso, use estacas lenhosas de ramos sãos.';
const soft='Use pontas tenras de rebentos sãos sem flor.',semi='Use estacas semilenhosas com a base já firme.';
const black=guide('Populus nigra, propagação vegetativa',104),white=guide('Populus alba, propagação vegetativa',100);
const roots=guide('Estacaria, segmentos de raiz',163);
const rows=[
 ['alecrim',[herbs('Rosemary')],[[4,5],'Na primavera, destaque um rebento lateral com um pequeno talão de madeira mais velha.'],[[8,9],semi]],
 ['lavanda',[rhs('Lavender','plants/lavender/growing-guide/')],[[6,7],'Escolha rebentos jovens sem flor. Use a ponta herbácea ou a parte já semilenhosa.']],
 ['manjericao',[['SDSU — Basil: From Seed to Pesto','Planting','https://extension.sdstate.edu/basil-seed-pesto']],[[5,6,7,8,9],'Enraíze em água ou substrato um ramo são de 10 a 15 cm sem flor. No exterior, espere pelo calor e pelo fim das geadas.']],
 ['salva',[herbs('Sage')],[[6,7],'No início do verão, use estacas herbáceas ou rebentos laterais com talão.']],
 ['tomilho',[herbs('Thyme')],[[5,6,7,8],'No tomilho-comum, use estacas herbáceas de 5 a 7 cm. Confirme a espécie.']],
 ['choupo',[black,white,roots],[[2],'Identifique a espécie antes de cortar. No negro e no branco usam-se ramos lenhosos. No tremedor prefira segmentos de raiz. Consulte a ficha específica.']],
 ['platano',[rhs('Platanus × hispanica','plants/96764/platanus-%C3%97-hispanica/details')],[winter,wood]],
 ['salgueiro_cinzento',[manual('Salix atrocinerea')],[winter,'Use estacas lenhosas de 15 a 30 cm da base ou da parte intermédia do ramo.']],
 ['crisantemo',[rhs('Chrysanthemum','plants/chrysanthemum/growing-guide','By cuttings')],[[3,4,5],'Use os rebentos tenros e vigorosos que nascem junto à base da planta.']],
 ['fucsia',[rhs('Tender fuchsias','plants/fuchsia/tender/growing-guide'),rhs('Hardy fuchsias','plants/fuchsia/hardy/growing-guide')],[[4,5,6,7,8,9],'Use estacas herbáceas enquanto houver rebentos tenros. Proteja do frio as variedades sensíveis.']],
 ['glicinia',[rhs('Wisteria','plants/wisteria/growing-guide')],[winter,wood],[[5,6,7],'Use estacas herbáceas de rebentos do ano ainda tenros.']],
 ['loendro',[manual('Nerium oleander')],[winter,'Use estacas lenhosas de 15 a 20 cm da base ou da parte intermédia do ramo.'],[summer,'Use estacas semilenhosas da extremidade do ramo.']],
 ['roseira',[rhs('Roses','plants/roses/growing-guide/')],[[10,11,12,1,2],'Desde meados do outono, use estacas lenhosas quando o ramo estiver em repouso.'],[[3,4,5],'Na primavera, use pontas herbáceas de rebentos do ano.']],
 ['sardinheira',[rhs('Pelargonium','plants/pelargonium/growing-guide')],[[4,5,6,7,8,9],soft+' Mantenha ao abrigo das geadas.']],
 ['tamargueira',[manual('Tamarix africana'),rhs('Tamarix tetrandra','plants/58409/tamarix-tetrandra/details')],[winter,'Em Tamarix africana e T. tetrandra, use estacas lenhosas no inverno. Para outras espécies, confirme a época.']],
 ['tomate',[['Clemson — Desuckering and Rooting Tomatoes','Rooting tomatoes','https://hgic.clemson.edu/desuckering-and-rooting-tomatoes/']],[[5,6,7],'Enraíze em vaso rebentos laterais jovens (ladrões) de plantas sãs. Mantenha em local luminoso sem sol direto.']],
 ['cladrastis',[rhs('Cladrastis kentukea','plants/3898/cladrastis-kentukea/details')],[winter,'Durante o repouso de inverno, use estacas de raiz.']],
 ['choupo_negro',[black],[[2],'Use estacas lenhosas de 20 a 30 cm.']],
 ['choupo_branco',[white],[[2,3],'Use estacas lenhosas da base do ramo com 10 a 15 cm. A pega varia com o clone. No início da primavera também pode usar segmentos de raiz de 5 a 10 cm.']],
 ['choupo_tremedor',[roots,['TCV — Aspen','Root cuttings','https://treegrowing.tcv.org.uk/grow/tree-recipes/aspen']],[[2,3],'No fim do inverno ou início da primavera, use estacas de raiz. Plante logo após a recolha. Evite retirar raízes da mesma árvore todos os anos.']],
 ['ulmeiro',[guide('Ulmus minor, propagação vegetativa',134)],[[3],'No início da primavera, use segmentos de raiz de 5 a 8 cm.'],[[6,7],'Use estacas semilenhosas de 10 a 15 cm. Mantenha humidade do ar elevada para as folhas não secarem.']]
];
const ids=rows.map(r=>r[0]);
assert.deepEqual(ids,pending(base));
for(const [id,refs,...ops] of rows){
 const p=next.plantas.find(x=>x.id===id),e=p.propagacao.estacas;
 e.meses=ops.flatMap(x=>x[0]);
 assert.equal(new Set(e.meses).size,e.meses.length);
 if(p.notas)delete p.notas.estacas;
 e.nota=ops.length===1?ops[0][1]:null;
 if(!e.nota)(p.notas??={}).estacas=Object.fromEntries(ops.flatMap(([ms,t])=>ms.map(m=>[m,t])));
 if(p.notas&&!Object.keys(p.notas).length)delete p.notas;
 const exact=['loendro','choupo_negro'].includes(id),ver=['tecnica','texto'];
 if(exact)ver.push('meses');
 (p.revisao??={})[key]={estado:'parcial',data_revisao:date,alcance:{verificado:ver,por_rever:exact?['dificuldade']:['meses','dificuldade']},
 fontes:refs.map(([titulo,seccao,url])=>({titulo,seccao,url,consultado:date,sustenta:ver})),
 adaptacao_local:{estado:'provisoria',nota:'Sem validação em Sardoura. Ajuste ao desenvolvimento da planta e ao risco de geada.'}};
}
const out=raw.replace(/^  \{\n[\s\S]*?^  \}/gm,s=>{
 const {id}=JSON.parse(s);
 return ids.includes(id)?JSON.stringify(next.plantas.find(p=>p.id===id),null,1).replace(/^/gm,'  '):s;
});
assert.deepEqual(JSON.parse(out),next);
if(process.argv.includes('--aplicar')){
 const current=read(file);
 assert(current===raw||current===out,'Dados divergentes. Escrita recusada.');
 if(current!==out)fs.writeFileSync(file,out);
}
const data=f=>JSON.parse(process.env.AGENDA_V92?git(f,process.env.AGENDA_V92):(f===file||f==='tratamentos.json')?git(f,'b83712a'):read(f));
const after=data(file),known=new Set(base.plantas.map(p=>p.id));
after.plantas=after.plantas.filter(p=>known.has(p.id));
assert.deepEqual(after,next);
assert.deepEqual(pending(after),[]);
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
const counts=[];
let n=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 const l=a.lista(k,m);
 if(k!=='estacas'){
  assert.equal(clean(l),clean(b.lista(k,m)));
  assert.equal(a.contar(k,m),b.contar(k,m));
 }else{
  let delta=0;
  for(const [id,,...ops] of rows){
   const note=ops.find(([ms])=>ms.includes(m))?.[1],hits=l.filter(x=>x.p?.id===id);
   delta+=Number(!!note)-Number(base.plantas.find(p=>p.id===id).propagacao.estacas.meses.includes(m));
   assert.equal(hits.length,Number(!!note),id+'/'+m);
   if(note)assert(hits[0].nota.includes(note));
  }
  assert.equal(a.contar(k,m),b.contar(k,m)+delta);
  counts.push(a.contar(k,m));
 }
 n++;
}
assert.equal(n,108);
assert.deepEqual(counts,[19,23,6,5,32,64,70,57,30,10,11,19]);
console.log('21 fichas, 108 combinações. Estaquia',counts.join(','));
