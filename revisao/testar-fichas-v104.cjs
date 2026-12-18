// v104: riscos visíveis e validações estritamente delimitadas. Base e2cba83.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path'),cp=require('node:child_process');
process.chdir(path.join(__dirname,'..'));
const PBASE='8c4a45d87047b34fe31743a422052d7d6f4f4d3555f54c16c0986d888c26a51b',TBASE='0191912b922f54d91e99307ef4bbb247b69e71019a3ad07ef7244bbdd7788f0d',POUT='c486757afc77a406fc0481a447246bb16fbd6c177547123e3d801a03120e771c',TOUT='b0befeed27bf89fd4b772847b5b78ae58d4a283ae8b048f1305358b8b3192c29';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v104.json','utf8'));
assert.equal(m.avisos.length,1);assert.equal(m.poda.length,4);assert.equal(m.vigilancia.length,7);
function genP(raw){const p=JSON.parse(raw),by=new Map(p.plantas.map(x=>[x.id,x]));
 for(const a of m.avisos){const x=by.get(a.id);assert(x&&x.toxicidade===null&&x.revisao.toxicidade.estado==='provisorio');x.toxicidade=a.texto;
 x.revisao.toxicidade={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['texto'],por_rever:['identificacao']},fontes:[a.fonte],nota:'Aviso limitado às bagas e ao consumo de rebentos próprios para alimentação; não abrange avaliação toxicológica integral.',adaptacao_local:{estado:'provisoria',nota:'Confirmar a identificação da espécie e a presença de bagas antes de atuar.'}};}
 for(const a of m.poda){const x=by.get(a.id);assert(x&&x.revisao.poda.estado==='provisorio'&&x.poda.length);x.revisao.poda={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:a.fonte.sustenta,por_rever:a.fonte.sustenta.includes('meses')?['identificacao']:['meses']},fontes:[a.fonte],nota:a.nota,adaptacao_local:{estado:'provisoria',nota:'Confirmar fase de desenvolvimento e tempo seco em Sardoura; não são datas prescritas para o local.'}};}
 return JSON.stringify(p,null,1)+'\n';}
function genT(raw){const p=JSON.parse(raw),by=new Map(p.tratamentos.map(x=>[x.grupo,x]));
 for(const a of m.vigilancia){const x=by.get(a.grupo);assert(x&&x.revisao.problemas.estado==='provisorio');x.revisao.problemas={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['identificacao'],por_rever:['texto']},fontes:[a.fonte],nota:'Fonte sustenta apenas: '+a.verificado+'. Não confirma os restantes problemas do campo, incidência local, meses ou decisão de tratar.',adaptacao_local:{estado:'provisoria',nota:'Verificar sintomas na parcela e os avisos atuais da CCDR Norte; nenhuma aplicação é prescrita.'}};}
 return JSON.stringify(p,null,1)+'\n';}
function verify(file,before,out,fn){const tree=fs.readFileSync(file,'utf8');const raw=[before,out].includes(hash(tree))?tree:cp.execFileSync('git',['show','cf66d94:'+file],{encoding:'utf8',maxBuffer:10000000});const digest=hash(raw);assert([before,out].includes(digest),file+' hash inesperado '+digest);if(digest===out){console.log(file,'v104 já aplicada');return;}
 const next=fn(raw);assert.equal(hash(next),out,file+' resultado imprevisto');
 const old=JSON.parse(raw),now=JSON.parse(next),a=old.plantas||old.tratamentos,b=now.plantas||now.tratamentos;
 assert.equal(a.length,b.length);for(let i=0;i<a.length;i++){for(const key of Object.keys(a[i])){if(file==='plantas.json'&&['toxicidade','revisao'].includes(key))continue;if(file==='tratamentos.json'&&key==='revisao')continue;assert.deepEqual(a[i][key],b[i][key],file+' campo operativo modificado '+i+'/'+key);}}
 if(process.argv.includes('--aplicar')){fs.writeFileSync(file,next);console.log(file,'v104 aplicada');}else console.log(file,'v104 validada em memória');}
verify('plantas.json',PBASE,POUT,genP);verify('tratamentos.json',TBASE,TOUT,genT);
console.log('Teste v104 OK');
