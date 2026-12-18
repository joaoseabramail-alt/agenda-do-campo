// v105: avisos visíveis + medidas culturais delimitadas; base cf66d94.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path'),cp=require('node:child_process');
process.chdir(path.join(__dirname,'..'));
const PBASE='c486757afc77a406fc0481a447246bb16fbd6c177547123e3d801a03120e771c',TBASE='b0befeed27bf89fd4b772847b5b78ae58d4a283ae8b048f1305358b8b3192c29',POUT='1cfc8f6b0c3ca36c94d5b03681f95115f36ab4bc62f2f1f459693bf843a0092d',TOUT='dbf5365f759048d2c120fac9771a40af94f813d3cf73ed842c6aa0f09a78ba83';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v105.json','utf8'));
assert.equal(m.avisos.length,9);assert.equal(m.intervencoes.length,3);
function genP(raw){const p=JSON.parse(raw),by=new Map(p.plantas.map(x=>[x.id,x]));
 for(const a of m.avisos){const x=by.get(a.id);assert(x&&x.toxicidade===null&&x.revisao.toxicidade.estado==='provisorio');x.toxicidade=a.texto;
 x.revisao.toxicidade={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['texto'],por_rever:['identificacao']},fontes:[a.fonte],nota:'Fonte delimita o risco descrito. Não constitui análise integral da toxicidade da espécie, nem comprova risco para todos os animais.',adaptacao_local:{estado:'provisoria',nota:'Confirmar a identificação da planta e a exposição real em Sardoura.'}};}
 return JSON.stringify(p,null,1)+'\n';}
function genT(raw){const p=JSON.parse(raw),by=new Map(p.tratamentos.map(x=>[x.grupo,x]));
 for(const a of m.intervencoes){const x=by.get(a.grupo).intervencoes[a.indice];assert(x&&x.tipo==='fitofarmaco'&&!x.texto.includes(a.acrescento));x.texto+=a.acrescento;
 x.revisao.fontes.push(a.fonte);x.revisao.data_revisao='2026-12-18';x.revisao.nota=(x.revisao.nota||'').concat(' Adição v105: apenas medida cultural documentada; não altera a decisão de tratar nem os meses.').trim();}
 return JSON.stringify(p,null,1)+'\n';}
function check(file,before,out,fn){const tree=fs.readFileSync(file,'utf8');const raw=[before,out].includes(hash(tree))?tree:cp.execFileSync('git',['show','bcb48cf:'+file],{encoding:'utf8',maxBuffer:10000000});const h=hash(raw);assert([before,out].includes(h),file+' hash inesperado '+h);
 if(h===out){console.log(file,'v105 já aplicada');return;}const next=fn(raw);assert.equal(hash(next),out,file+' resultado imprevisto');
 const a=JSON.parse(raw),b=JSON.parse(next);if(file==='plantas.json'){
 assert.equal(a.plantas.length,b.plantas.length);a.plantas.forEach((v,i)=>{for(const k of Object.keys(v))if(!['toxicidade','revisao'].includes(k))assert.deepEqual(v[k],b.plantas[i][k]);});
 }else{assert.equal(a.tratamentos.length,b.tratamentos.length);a.tratamentos.forEach((v,i)=>{for(const k of Object.keys(v))if(k!=='intervencoes')assert.deepEqual(v[k],b.tratamentos[i][k]);assert.equal(v.intervencoes.length,b.tratamentos[i].intervencoes.length);v.intervencoes.forEach((it,j)=>{if(m.intervencoes.some(z=>z.grupo===v.grupo&&z.indice===j))return;assert.deepEqual(it,b.tratamentos[i].intervencoes[j]);});});}
 if(process.argv.includes('--aplicar')){fs.writeFileSync(file,next);console.log(file,'v105 aplicada');}else console.log(file,'v105 validada em memória');}
check('plantas.json',PBASE,POUT,genP);check('tratamentos.json',TBASE,TOUT,genT);console.log('Teste v105 OK');
