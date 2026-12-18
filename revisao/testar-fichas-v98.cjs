// v98: registos conservadores e reversíveis; --aplicar modifica apenas plantas.json.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const FILE='plantas.json',DATE='2026-12-18';
const current=fs.readFileSync(FILE,'utf8');
// Ao testar uma ronda antiga numa versão posterior, comparar a fotografia publicada da v98.
const snapshot=current=>{const h=crypto.createHash('sha256').update(current).digest('hex');
 if(['6f14149c2a64a7571b5db4cb7d08613e0670cff7946825b8495acede25ff8311','917de5907534f8650d079ac9b8ed6cdf77aec01e6ba056912ae40b34d9da18db'].includes(h))return current;
 return require('node:child_process').execFileSync('git',['show','c53970a:'+FILE],{encoding:'utf8',maxBuffer:8000000});
};
const original=snapshot(current),db=JSON.parse(original),plantas=db.plantas;
const get=id=>{const p=plantas.find(p=>p.id===id);assert(p,id);return p};
const H=s=>crypto.createHash('sha256').update(s).digest('hex');
// O hash de entrada é fixado sobre a versão publicada; a segunda execução não deve voltar a escrever.
const HASH_BASE='6f14149c2a64a7571b5db4cb7d08613e0670cff7946825b8495acede25ff8311';
const HASH_OUT='917de5907534f8650d079ac9b8ed6cdf77aec01e6ba056912ae40b34d9da18db';
assert([HASH_BASE,HASH_OUT].includes(H(original)),'A versão de plantas.json não coincide com a base 166fa24 nem com o resultado v98.');
const already=H(original)===HASH_OUT;
if(already){
 const c=Object.fromEntries(['adubacao','floracao','autoctone','colheita'].map(k=>[k,db.plantas.filter(p=>p.revisao?.[k]?.data_revisao==='2026-12-18').length]));
 assert.equal(db.plantas.length,161);
 assert(c.adubacao>0&&c.floracao>0&&c.autoctone>0&&c.colheita>0);
 for(const id of ['aveleira','diospireiro'])assert.equal(db.plantas.find(p=>p.id===id).revisao.resistencia_geada.data_revisao,DATE);
 console.log('v98 instalada',c,'SHA-256',H(original));process.exit(0);
}
const source=(title,url,sec,consulted=DATE,aspect='texto')=>({titulo:title,url,seccao:sec,consultado:consulted,sustenta:[aspect]});
const RHS_FRUIT=source('RHS — Fruit trees: feeding and mulching','https://www.rhs.org.uk/fruit/fruit-trees/feeding-and-mulching','Nutrition and soil management');
const RHS_TREE=source('RHS — How to grow trees','https://www.rhs.org.uk/plants/types/trees/growing-guide','Feeding and mulching');
const RHS_HARVEST=source('RHS — Fruit: harvesting','https://www.rhs.org.uk/fruit/fruit-trees/harvesting','Ripeness and harvesting');
const RHS_CALENDAR=source('RHS — Fruit gardening calendar','https://www.rhs.org.uk/education-learning/school-gardening/resources/food-growing/fruit-gardening-calendar','Seasonal overview');
const FLORA=source('Sociedade Portuguesa de Botânica — Flora-On','https://flora-on.pt/sobre.html','Cobertura: espécies autóctones e naturalizadas');
const GEADA_H=source('Utah State University Extension — Hazelnuts in the Home Orchard','https://extension.usu.edu/yardandgarden/research/hazelnuts-in-the-home-orchard','Frost damage to flowers');
const GEADA_D=source('Missouri Botanical Garden — Diospyros kaki','https://plantfinder.mobot.org/PlantFinderDetails.aspx?taxonid=279920','Late spring flowering');
const RHS_D=source('RHS — Diospyros kaki','https://www.rhs.org.uk/plants/5919/diospyros-kaki-f/details','Cultivation and late spring frost');
const fields=['adubacao','floracao','autoctone','colheita'];
const totals=Object.fromEntries(fields.map(k=>[k,0]));
function put(p,k,estado,ver,por,refs,nota){
 assert(!p.revisao?.[k],p.id+' '+k+' já revisto');
 const r={estado,data_revisao:DATE,alcance:{verificado:ver,por_rever:por},fontes:refs};
 if(nota)r.nota=nota;
 if(k==='floracao'||k==='colheita')r.adaptacao_local={estado:'provisoria',nota:'Não há observações fenológicas datadas nesta parcela de Sardoura; a época pode variar com o ano e a cultivar.'};
 (p.revisao??={})[k]=r;totals[k]++;
}
const fruits=new Set(['fruteira','pequeno fruto','vinha']);
const woody=new Set(['florestal','ornamental']);
const fertNote='A fonte é uma orientação para o grupo, não uma prescrição de dose para esta espécie. Mantêm-se por validar a necessidade, a dose e a análise de solo da parcela.';
const phenNote='Referência de época/classe botânica sem comprovação da data ou da duração da floração em Sardoura; o texto herdado não foi alterado.';
const harvestNote='Os critérios de maturação são genéricos; os meses já registados não foram validados para cultivar, altitude e microclima de Sardoura.';
const nativeNote='Estatuto herdado mantido, mas ainda não demonstrado ao nível taxonómico indicado na ficha. Flora-On distingue espécies autóctones de naturalizadas; consultar a ficha taxonómica antes de usar este campo para decidir plantações ou enquadramento legal.';
const fertilizable=plantas.filter(p=>p.adubacao!==null&&!p.revisao?.adubacao&&(fruits.has(p.categoria)||woody.has(p.categoria)||p.categoria==='aromática'));
// Para árvores e fruteiras, regista-se apenas a orientação comum. Evita-se validar doses ou análises não existentes.
for(const p of fertilizable){
 const s=fruits.has(p.categoria)?RHS_FRUIT:RHS_TREE;
 put(p,'adubacao','parcial',['tecnica'],['texto'],[{...s,sustenta:['tecnica']}],fertNote);
}
// Floração: aproveita referências ESPECÍFICAS previamente consultadas, se existentes, sem mudar a sua data.
// A indicação sazonal existente continua a exigir comprovação fenológica local.
for(const p of plantas){
 if(!p.floracao||p.revisao?.floracao)continue;
 const specific=Object.values(p.revisao||{}).flatMap(r=>r?.fontes||[]).filter(s=>
  /rhs.org.uk\/plants\/\d+\/|plants.ces.ncsu.edu\/plants\/|rhs.org.uk\/(fruit|nuts)\//.test(s.url||''));
 if(!specific.length)continue;
 const ref=specific[0];
 const s={titulo:ref.titulo,url:ref.url,seccao:'Plant profile / descrição e época de floração — requer consulta específica',consultado:ref.consultado,sustenta:['texto']};
 // A fonte é apontador documental já registado, não nova leitura das datas de floração.
 put(p,'floracao','provisorio',['identificacao'],['texto'],[{...s,sustenta:['identificacao']}],phenNote+' A referência específica provém da v97; não se presume que tenha validado este campo.');
}
// Colheita: só espécies frutíferas com meses preenchidos; nunca preencher arrays vazios nem meses inventados.
for(const p of plantas){
 if(!fruits.has(p.categoria)||!Array.isArray(p.colheita)||!p.colheita.length||p.revisao?.colheita)continue;
 put(p,'colheita','parcial',['tecnica'],['meses'],[{...RHS_HARVEST,sustenta:['tecnica']}],harvestNote);
}
// Campo autóctone: circunscrever a espécies nominalmente identificadas e com booleano existente.
// Não se atribuem novos valores; não se validam espécies agregadas, híbridos, cultivares ou origens de viveiro.
for(const p of plantas){
 if(typeof p.autoctone!=='boolean'||p.revisao?.autoctone)continue;
 if(!['florestal','fruteira','aromática'].includes(p.categoria))continue;
 if(/spp\.|\/|\(|×|var\./.test(p.nome_cientifico))continue;
 put(p,'autoctone','provisorio',[],['estatuto','identificacao'],[],nativeNote);
}
const fixed={
 aveleira:'Resiste bem ao frio em repouso, mas a tolerância dos amentilhos e das flores femininas varia com a cultivar, a fase da floração e a intensidade da geada. Evite locais onde se acumula ar frio: danos nas flores podem reduzir a colheita.',
 diospireiro:'A floração tardia, após o abrolhamento, reduz a exposição das flores a geadas de início da primavera, mas não elimina o risco: rebentos jovens e árvores recém-plantadas podem sofrer com geadas tardias. Plante em local abrigado dos ventos frios.'
};
for(const [id,value] of Object.entries(fixed)){
 const p=get(id),r=p.revisao.resistencia_geada;
 assert(r&&r.data_revisao==='2026-12-17',id+' geada v97');
 p.resistencia_geada=value;
 r.data_revisao=DATE;
 r.estado='parcial';
 r.alcance={verificado:['texto'],por_rever:['meses']};
 r.fontes=id==='aveleira'?[GEADA_H]:[GEADA_D,RHS_D];
 r.nota='Nuance fenológica reposta na v98. A tolerância de cada cultivar e as datas efetivas das geadas em Sardoura não foram validadas.';
 r.adaptacao_local={estado:'provisoria',nota:'O risco de geada depende da posição na encosta, exposição e fase de desenvolvimento.'};
}
const changed=Object.values(totals).reduce((a,b)=>a+b,0);
const out=JSON.stringify(db,null,1)+'\n';
// Mantém-se a indentação JSON original (um espaço); escrita apenas com --aplicar.
if(!already && process.argv.includes('--aplicar')){fs.writeFileSync(FILE,out);console.log('Aplicado v98');}
if(already){
 assert.equal(H(original),HASH_OUT);
 for(const [id,msg] of Object.entries(fixed))assert.equal(get(id).resistencia_geada,msg);
}
console.log('v98',totals,'novos registos',changed,'hash',H(already?original:out));
if(process.argv.includes('--verificar')){
 assert.equal(plantas.length,161);
 assert.equal(get('aveleira').revisao.resistencia_geada.estado,'parcial');
 assert.equal(get('diospireiro').revisao.resistencia_geada.estado,'parcial');
 assert.equal(H(already?original:out),HASH_OUT);
}
