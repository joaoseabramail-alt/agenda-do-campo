// v94. --aplicar gera plantas.json. Sem argumentos só testa.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const file='plantas.json',date='2026-12-17',prop='propagacao.sementeira';
const git=(f,r='ca6cea0')=>require('node:child_process').execFileSync('git',['show',r+':'+f],{encoding:'utf8'});
const read=f=>fs.readFileSync(f,'utf8'),raw=git(file),base=JSON.parse(raw),next=JSON.parse(raw);
const get=(d,id)=>d.plantas.find(p=>p.id===id);
const rhs=(name,dir='vegetables')=>['RHS — '+name,dir==='fruit'?'Planting':'Sowing / Planting','https://www.rhs.org.uk/'+dir+'/'+name+'/grow-your-own'];
const cm=(n,s)=>['Guimarães — '+s,'Sementeira','https://www.cm-guimaraes.pt/uploads/document/file/'+n+'/'+s+'.pdf'];
const nuts=s=>['RHS — '+s,'Planting time / Cultivation','https://www.rhs.org.uk/nuts/'+s];
const bare=['Jardins — Como plantar com raiz nua','Época e solo','https://revistajardins.pt/jardinagem/tarefas-de-jardinagem/como-plantar-com-raiz-nua/'];
const fruit=s=>rhs(s,'fruit');
const rep=cm(6574,'COUVE_REPOLHO');
function months(a,b){
 const ms=[a];
 while(a!==b)ms.push(a=a%12+1);
 return ms;
}
const nursery='Proteja as primeiras sementeiras do frio.';
const cab='Escolha uma variedade própria da época. Faça sementeiras escalonadas.';
const move='Use mudas de um alfobre anterior. Adie se o terreno estiver encharcado.';
// Os dois pares delimitam sementeira e plantação, inclusive.
const veg=[
 ['acelga',[3,7],[4,8],[rhs('chard')],'Semeie em alvéolos.','Transplante com pelo menos 5 cm e raízes bem formadas.'],
 ['alface',[2,10],[3,11],[rhs('lettuce')],nursery+' No verão escolha variedades resistentes ao calor. Em outubro semeie variedades de inverno sob proteção.','Proteja as mudas do frio. No fim do outono transplante apenas sob proteção.'],
 ['alho',null,[10,2],[rhs('garlic')],null,'Use dentes sãos em solo bem drenado. No fim do inverno escolha alho de plantação de primavera.'],
 ['alho_frances',[2,5],[4,8],[rhs('leeks'),cm(6556,'ALHO_PORRO')],nursery,'Transplante quando as mudas tiverem 15 a 20 cm.'],
 ['batata',null,[3,4],[rhs('potatoes')],null,'Use batata-semente certificada. Espere que a terra aqueça e drene. Faça a amontoa para proteger os rebentos de geadas tardias.'],
 ['beterraba',[3,7],[4,8],[rhs('beetroot')],'Semeie em alvéolos para transplantar com torrão.','Passe o torrão inteiro para a terra sem separar as plântulas.'],
 ['brocolos',[2,7],[3,9],[rhs('broccoli')],nursery+' Semeie por etapas.',move],
 ['cebola',[9,3],[3,4],[cm(6564,'CEBOLA'),rhs('onions')],'Para passar o inverno, escolha uma variedade de outono.','Use terra bem drenada. Os bolbilhos dispensam a passagem pelo alfobre.'],
 ['cenoura',[2,9],null,[rhs('carrots')],'Semeie pouco de cada vez em terra solta e sem pedras. Proteja as sementeiras precoces.'],
 ['chicoria',[4,5],[5,6],[rhs('chicory')],'Para chicória de folha sem forçagem, semeie ao abrigo.','Espere por tempo ameno. O frio pode antecipar a subida à flor.'],
 ['couve_coracao',[3,8],[4,10],[rhs('cabbages'),rep],cab,move],
 ['couve_flor',[3,5],[4,8],[rhs('cauliflower'),cm(6571,'COUVE_FLOR')],cab,'Transplante com três a cinco folhas verdadeiras.'],
 ['couve_galega',[2,9],[3,10],[cm(6573,'COUVE_GALEGA'),rhs('kale')],nursery,move],
 ['couve_lombarda',[3,6],[4,8],[rhs('cabbages'),rep],cab,move],
 ['couve_tronchuda',[2,8],[3,9],[cm(6576,'COUVE_TRONCHUDA'),rhs('cabbages')],nursery,move],
 ['endivia',[3,8],[5,9],[rhs('endive')],'Semeie ao abrigo do frio para reduzir a subida precoce à flor.','Transplante quando as noites já forem amenas.'],
 ['ervilha',[10,11,3,4],null,[cm(6577,'ERVILHA'),rhs('peas')],'No outono use variedades de inverno e evite solos encharcados.'],
 ['espargo',[2,3],[3,3],[rhs('asparagus')],'Para formar plantas, semeie em vasos ao abrigo.','As coroas em repouso são uma alternativa à sementeira. Não colha no ano de instalação.'],
 ['espinafre',[2,3,4,8,9,10,11],null,[rhs('spinach'),cm(6575,'ESPINAFRE')],'Evite calor ou frio intensos. No fim do verão espere que refresque.'],
 ['fava',[10,2],null,[cm(6580,'FAVA'),rhs('broad-beans')],'Para o outono escolha variedades resistentes ao frio. Evite terra encharcada.'],
 ['rabanete',[2,11],null,[rhs('radishes'),['Guimarães — Rabanete','Sementeira','https://www.cm-guimaraes.pt/cmguimaraes/uploads/writer_file/document/443/RABANETE.pdf']],'Use variedades de todo o ano. Semeie pequenas quantidades de cada vez e proteja as primeiras do frio.']
];
const winter=[11,2];
const trees=[
 ['ameixeira',fruit('plums')],['macieira',fruit('apples')],['pereira',fruit('pears')],
 ['cerejeira',fruit('cherries')],['damasqueiro',fruit('apricots')],['marmeleiro',fruit('quince')],
 ['pessegueiro',fruit('peaches')],['nectarina',fruit('nectarines')],
 ['framboeseira',fruit('raspberries')],['groselheira',fruit('redcurrants')],
 ['amoreira',fruit('mulberries')],['nogueira',nuts('walnuts'),winter,'Escolha terreno profundo e bem drenado. Reserve espaço para a copa adulta.'],
 ['aveleira',nuts('cobnuts-filberts'),winter,'Escolha variedades compatíveis com floração coincidente para assegurar a polinização cruzada.'],
 ['castanheiro',['INIAV — Castanheiro','Instalação do souto','https://www.iniav.pt/images/Noticias/manual_de_fruticultura_castanheiro.pdf'],winter,'Privilegie solo profundo, solto e bem drenado. Evite zonas onde a água estagne.'],
 ['romazeira',['University of Nevada — Pomegranate','Planting times','https://extension.unr.edu/publication.aspx?PubID=3660'],[2,3],'Prefira o fim do repouso, antes da rebentação, sem geada nem solo encharcado.'],
 ['figueira',['Manual da Figueira','Plantação','https://fenix.isa.ulisboa.pt/downloadFile/844497944593242/Manual%20da_Figueira.pdf'],[11,1],'Procure terminar a plantação cerca de um mês antes do abrolhamento previsto na parcela.'],
 ['amendoeira',['CNCFS — Amendoeira','4.4 Execução da plantação','https://cncfs.pt/sites/default/files/documentos/2024-04/amendoeiraproducao.pdf'],[2,3],'Com risco de geadas de inverno, prefira o fim do inverno. Plante de raiz nua apenas antes da rebentação, sem geada nem encharcamento.'],
 ['pistacheiro',['AJAP — Pistácio','Plantação, p. 31','https://culturasemergentes.ajap.pt/wp-content/uploads/2019/01/Manual_Culturas_Emergentes_Pistacio_Digital-min.pdf#page=31'],[2,3],'Plante em repouso, sem geada nem encharcamento.','de raiz nua'],
 ['kiwi',['AJAP — Kiwi','Plantação','https://culturasemergentes.ajap.pt/assets/2019/01/Manual_Culturas_Emergentes_Kiwi_Digital-min.pdf'],[3,5],'Escolha um local abrigado e bem drenado. Espere que o solo aqueça e passe o risco de geada sobre os rebentos.','em torrão']
];
function mark(p,k,refs){
 const ver=['tecnica','texto'];
 p.revisao??={};
 assert(!p.revisao[k]);
 p.revisao[k]={estado:'parcial',data_revisao:date,alcance:{verificado:ver,por_rever:['meses']},
 fontes:refs.map(([titulo,seccao,url])=>({titulo,seccao,url,consultado:date,sustenta:ver})),
 adaptacao_local:{estado:'provisoria',nota:'Janela indicativa para Sardoura. Ajuste à variedade, à drenagem da parcela e ao risco de geada.'}};
}
const range=x=>!x?[]:x.length===2?months(...x):x;
for(const [id,s,t,refs,sn,tn] of veg){
 const p=get(next,id),ms=range(s),mp=range(t);
 if(s){
  Object.assign(p.sementeira,{meses:ms,nota:sn});
  mark(p,'sementeira',refs);
 }
 if(t){
  p.plantacao.meses=mp;
  if(id==='cebola')p.plantacao.o_que='bolbilhos ou mudas de alfobre';
  mark(p,'plantacao',refs);
 }
 const notes=(p.notas??={}).plantar={};
 for(const m of new Set([...ms,...mp]))notes[m]=[ms.includes(m)&&sn,mp.includes(m)&&tn].filter(Boolean).join(' ');
}
for(const [id,src,period=winter,note,what] of trees){
 const p=get(next,id);
 p.plantacao.meses=range(period);
 if(what)p.plantacao.o_que=what;
 if(note)(p.notas??={}).plantar=Object.fromEntries(p.plantacao.meses.map(m=>[m,note]));
 mark(p,'plantacao',id==='kiwi'?[src,fruit('kiwi')]:[src,bare]);
}
const ids=[...veg,...trees].map(r=>r[0]);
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
const data=f=>JSON.parse(process.env.AGENDA_V94?git(f,process.env.AGENDA_V94):(f===file||f==='tratamentos.json')?git(f,'83e88ca'):read(f));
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
assert.deepEqual(gaps(base),[19,75,121,130]);
assert.deepEqual(gaps(after),[0,75,86,106]);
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
 const l=a.lista(k,m),old=b.lista(k,m);
 if(k==='plantar'){
  let delta=0;
  for(const id of ids){
   const active=p=>!!(p.sementeira?.meses.includes(m)||p.plantacao?.meses.includes(m));
   const p=get(after,id),hit=l.filter(x=>x.p?.id===id||x.grupo&&x.nota.slice(0,-1).split(', ').includes(p.nome));
   delta+=Number(active(p))-Number(active(get(base,id)));
   assert.equal(hit.length,Number(active(p)),id+'/'+m);
   const note=p.notas?.plantar?.[m];
   if(note)assert(hit[0].nota.includes(note));
   if(active(p)&&p.categoria==='hortícola'){
    assert(note);
    const line=hit[0].nota.split('.')[0];
    assert.equal(/^Semear/.test(line),!!p.sementeira?.meses.includes(m));
    assert.equal(/plantar/i.test(line),!!p.plantacao?.meses.includes(m));
   }
  }
  assert.equal(a.contar(k,m),b.contar(k,m)+delta);
  counts.push(a.contar(k,m));
 }else{
  assert.equal(clean(l),clean(old));
  assert.equal(a.contar(k,m),b.contar(k,m));
 }
 n++;
}
assert.equal(n,108);
assert.deepEqual(counts,[70,86,80,49,41,29,18,17,14,54,113,69]);
console.log('108 combinações. Plantar',counts.join(','));
