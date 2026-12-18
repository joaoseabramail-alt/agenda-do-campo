// v106: verificações delimitadas de poda e problemas fitossanitários; base bcb48cf.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path'),cp=require('node:child_process');
process.chdir(path.join(__dirname,'..'));
const PBASE='1cfc8f6b0c3ca36c94d5b03681f95115f36ab4bc62f2f1f459693bf843a0092d',POUT='c2e62a84c0cdac707f2b5c435bbeec8b15de53af41b2a5867c6035df83c1d586',TBASE='dbf5365f759048d2c120fac9771a40af94f813d3cf73ed842c6aa0f09a78ba83',TOUT='e1ab65bd29a836efb38308c93088f4ca623ec7d389eef9fad677efe478009ec2';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v106.json','utf8'));
assert.equal(m.problemas.length,16);assert.equal(m.podas.length,5);assert.equal(m.textos_poda.length,1);
function genP(raw){const p=JSON.parse(raw),by=new Map(p.plantas.map(x=>[x.id,x]));
 for(const a of m.podas){const x=by.get(a.id);assert(x&&x.revisao.poda.estado==='provisorio'&&x.revisao.poda.fontes.length===0);
 const r=x.revisao.poda;Object.assign(r,{estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['tecnica'],por_rever:['meses']},fontes:[a.fonte],nota:a.limite,adaptacao_local:{estado:'provisoria',nota:'Confirmar cultivar, condução, fenologia e estado da planta em Sardoura antes de podar.'}});}
 for(const a of m.textos_poda){const x=by.get(a.id);assert(x);const matches=x.poda.filter(z=>z.tipo===a.antigo);assert.equal(matches.length,1);matches[0].tipo=a.novo;}
 return JSON.stringify(p,null,1)+'\n';}
function genT(raw){const p=JSON.parse(raw),by=new Map(p.tratamentos.map(x=>[x.grupo,x]));
 for(const a of m.problemas){const x=by.get(a.grupo);assert(x&&x.revisao.problemas.estado==='provisorio'&&x.revisao.problemas.fontes.length===0);const r=x.revisao.problemas;
 Object.assign(r,{estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['identificacao'],por_rever:['texto']},fontes:a.verificacoes.map(z=>z.fonte),nota:'Validação limitada: '+a.verificacoes.map(z=>z.aspeto).join('; ')+'. Não foram auditados todos os inimigos listados nem confirmadas a incidência ou a necessidade de tratamento.',adaptacao_local:{estado:'provisoria',nota:'Diagnosticar sintomas reais na parcela e consultar avisos da Estação de Entre Douro e Minho antes de qualquer medida.'}});}
 return JSON.stringify(p,null,1)+'\n';}
function check(file,before,out,fn){const tree=fs.readFileSync(file,'utf8');const raw=[before,out].includes(hash(tree))?tree:cp.execFileSync('git',['show','a0073e5:'+file],{encoding:'utf8',maxBuffer:10000000});const digest=hash(raw);assert([before,out].includes(digest),file+' versão inesperada '+digest);
 if(digest===out){console.log(file,'v106 já aplicada');return;}
 const next=fn(raw);assert.equal(hash(next),out,'SHA divergente em '+file);
 const a=JSON.parse(raw),b=JSON.parse(next);
 if(file==='plantas.json'){assert.equal(a.plantas.length,b.plantas.length);a.plantas.forEach((v,i)=>{for(const k of Object.keys(v))if(!['revisao','poda'].includes(k))assert.deepEqual(v[k],b.plantas[i][k]);if(!m.podas.some(z=>z.id===v.id)&&!m.textos_poda.some(z=>z.id===v.id))assert.deepEqual(v,b.plantas[i]);});}
 else {assert.equal(a.tratamentos.length,b.tratamentos.length);a.tratamentos.forEach((v,i)=>{for(const k of Object.keys(v))if(k!=='revisao')assert.deepEqual(v[k],b.tratamentos[i][k]);if(!m.problemas.some(z=>z.grupo===v.grupo))assert.deepEqual(v,b.tratamentos[i]);});}
 if(process.argv.includes('--aplicar')){fs.writeFileSync(file,next);console.log(file,'v106 aplicada');}else console.log(file,'v106 validada em memória');}
check('plantas.json',PBASE,POUT,genP);check('tratamentos.json',TBASE,TOUT,genT);console.log('Teste v106 OK');
