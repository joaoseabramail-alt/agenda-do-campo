// v93. --aplicar gera plantas.json. Sem argumentos só testa.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const file='plantas.json',date='2026-12-17',prop='propagacao.sementeira';
const git=(f,r='b83712a')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8'});
const read=f=>fs.readFileSync(f,'utf8'),raw=git(file),base=JSON.parse(raw),next=JSON.parse(raw);
const get=(d,id)=>d.plantas.find(p=>p.id===id);
const rhs=(name,dir='vegetables')=>['RHS — '+name,'Sowing / Growing','https://www.rhs.org.uk/'+dir+'/'+name+'/grow-your-own'];
const cm=(n,name)=>['Município de Guimarães — '+name,'Sementeira e temperatura','https://www.cm-guimaraes.pt/uploads/document/file/'+n+'/'+name+'.pdf'];
const hard=['RHS — Hardening off tender plants','When and how to harden off','https://www.rhs.org.uk/prevention-protection/hardening-off-tender-plants'];
const hot='Em abrigo quente e luminoso. ',pots='Em vasos individuais, ao abrigo do frio. ';
const outside='Habitue as mudas ao exterior aos poucos. Transplante só depois de passar o risco de geada, com o solo quente.';
const rows=[
 ['tomate',[2,3,4],[cm(6555,'TOMATE'),rhs('tomatoes')],hot+'Para germinar, cerca de 18 °C.', 'Escolha mudas com cerca de quatro folhas verdadeiras.'],
 ['pimento',[3,4],[rhs('peppers'),['Guimarães — Pimento','Sementeira e transplantação','https://www.cm-guimaraes.pt/cmguimaraes/uploads/writer_file/document/419/PIMENTO.pdf']],hot+'Para germinar, 18 a 21 °C.','Espere por noites de pelo menos 12 °C.'],
 ['beringela',[3],[cm(6559,'BERINGELA'),rhs('aubergines')],hot+'Para germinar, pelo menos 21 °C.','Escolha uma leira soalheira e abrigada.'],
 ['abobora',[4,5],[rhs('pumpkins')],pots+'Use sementes de variedades adaptadas ao verão local.','Mantenha o torrão inteiro.'],
 ['curgete',[4,5],[cm(6568,'COURGETTE'),rhs('courgettes')],pots+'Semeie em abril ou no início de maio.','Mantenha o torrão inteiro.',[5,6,7]],
 ['pepino',[4,5],[rhs('cucumbers')],pots+'Para cultivo ao ar livre, comece no fim de abril.','Espere por temperaturas acima de 12 °C, mesmo à noite.'],
 ['melao',[4,5],[cm(6583,'MELAO'),rhs('melons','fruit')],hot+'Use vasos individuais a 18–21 °C.','Escolha um local abrigado com noites quentes. Preserve o torrão.'],
 ['melancia',[4,5],[cm(6582,'MELANCIA'),['University of Maryland — Growing Melons in a Home Garden','Planting','https://www.extension.umd.edu/resource/growing-melons-home-garden']],pots+'Conte cerca de três semanas até ao transplante.','Espere que a terra ultrapasse 15 °C. Preserve o torrão.'],
 ['feijao',[5,6,7],[cm(6578,'FEIJAO'),rhs('french-beans'),['UF/IFAS — Three Sisters for Florida','Trellis','https://gardeningsolutions.ifas.ufl.edu/plants/edibles/vegetables/three-sisters-for-florida/']],'Depois das geadas, com a terra já quente.'],
 ['milho',[4,5,6],[['University of Minnesota — Strategies for successful corn planting','Germination','https://extension.umn.edu/agriculture/crop-production/corn/strategies-for-successful-corn-planting'],['LG Portugal — Milho e Girassol','Momento da sementeira, p. 17','https://www.lgseeds.pt/media/MILHO-E-GIRASSOL.pdf#page=17']],'Adie se houver risco de geada. À profundidade da semente, espere por solo acima de 10 °C e a aquecer.'],
 ['manjericao',[3,4,5,6],[cm(6581,'MANJERICAO'),rhs('basil','herbs')],'Semeie em vasos ao abrigo do frio. No exterior, espere pelo fim das geadas e por noites acima de 10 °C.']
];
function mark(p,k,refs){
 const ver=['tecnica','texto'];
 p.revisao??={};
 assert(!p.revisao[k]);
 p.revisao[k]={estado:'parcial',data_revisao:date,alcance:{verificado:ver,por_rever:k===prop?['meses','dificuldade']:['meses']},
 fontes:refs.map(([titulo,seccao,url])=>({titulo,seccao,url,consultado:date,sustenta:ver})),
 adaptacao_local:{estado:'provisoria',nota:'Em Sardoura, confirme o risco de geada na parcela. Meses indicativos, sem data local validada para a última geada.'}};
}
for(const [id,ms,refs,s,t,pm=[5,6]] of rows){
 const p=get(next,id),e=p.sementeira||p.propagacao.sementeira;
 e.meses=ms;
 e.nota=s.trim();
 mark(p,p.sementeira?'sementeira':prop,refs);
 if(t){
  p.plantacao.meses=pm;
  mark(p,'plantacao',[...refs,hard]);
 }
 const notes=(p.notas??={}).plantar={};
 for(const m of new Set([...ms,...(t?pm:[])])){
  const sow=ms.includes(m),plant=t&&pm.includes(m);
  notes[m]=[sow?s.trim():'',sow&&plant?'Para transplantar, use mudas de uma sementeira anterior.':'',plant?outside+' '+t:''].filter(Boolean).join(' ');
 }
 if(id==='feijao')notes[5]+=' O feijão de trepar pode usar o milho como tutor.';
}
const ids=rows.map(r=>r[0]);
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
const data=f=>JSON.parse(process.env.AGENDA_V93?git(f,process.env.AGENDA_V93):(f===file||f==='tratamentos.json')?git(f,'ca6cea0'):read(f));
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
assert.deepEqual(gaps(base),[29,76,125,141]);
assert.deepEqual(gaps(after),[19,75,121,130]);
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
const counts=[],prev=[];
let n=0;
for(const k of a.keys)for(let m=1;m<=12;m++){
 const l=a.lista(k,m),old=b.lista(k,m);
 if(k==='plantar'){
  const other=x=>!ids.includes(x.p?.id);
  assert.equal(clean(l.filter(other)),clean(old.filter(other)));
  for(const [id,ms,,s,t,pm=[5,6]] of rows){
   const sow=ms.includes(m),plant=!!t&&pm.includes(m);
   const hits=l.filter(x=>x.p?.id===id),note=get(after,id).notas.plantar[m];
   assert.equal(hits.length,Number(sow||plant),id+'/'+m);
   assert.equal(!!note,sow||plant);
   if(!note)continue;
   const line=hits[0].nota;
   assert(line.includes(note)&&!line.includes('meados de abril'));
   assert.equal(/^Semear/.test(line),sow);
   assert.equal(/transplantar/i.test(line.split('.')[0]),plant);
   if(plant)assert(m>=5&&line.includes('risco de geada'));
   if(sow)assert(line.includes(s.trim()));
  }
  counts.push(a.contar(k,m));
  prev.push(b.contar(k,m));
 }else{
  assert.equal(clean(l),clean(old));
  assert.equal(a.contar(k,m),b.contar(k,m));
 }
 n++;
}
assert.equal(n,108);
assert.deepEqual(counts,[75,95,77,48,40,29,19,18,19,55,117,74]);
console.log('108 combinações. Plantar',prev.join(','),counts.join(','));
