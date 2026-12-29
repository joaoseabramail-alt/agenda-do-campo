const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v188.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const aplicar=process.argv.includes('--aplicar'),verificar=process.argv.includes('--verificar'),manifestOnly=process.argv.includes('--manifest-only');
assert.equal(m.versao,'v188-r2');assert.equal(m.base_commit,'eadedc4');assert.equal(m.cache,'agenda-v188');
assert.match(m.base_sha256,/^[a-f0-9]{64}$/);assert.equal(m.alteracoes.length,17);
assert.equal(new Set(m.alteracoes.map(a=>a.nome+'|'+a.campo)).size,17);
for(const a of m.alteracoes){
 assert(['resistencia_geada','rega'].includes(a.campo));assert.equal(a.estado_antes,'provisorio');
 assert(['parcial','provisorio'].includes(a.estado_depois));assert.equal(typeof a.texto_antes,'string');
 assert.equal(typeof a.texto_depois,'string');assert(a.texto_depois.length<=260);
 assert.equal(typeof a.revisao_nota_depois,'string');assert(a.revisao_nota_depois.length>0);
 if(a.fonte_adicional){assert.equal(a.fonte_adicional.sustenta.join(','),'texto');assert(/^https:\/\//.test(a.fonte_adicional.url));}
}
assert.equal(m.inalteradas.length,8);
assert.equal(new Set(m.inalteradas.map(a=>a.nome+'|'+a.campo)).size,8);
for(const a of m.inalteradas)assert(!m.alteracoes.some(x=>x.nome===a.nome&&x.campo===a.campo));
if(manifestOnly){console.log('Manifesto v188-r2 OK: 17 alterações, 8 fichas intactas, zero meses alterados');process.exit(0)}
if(verificar)assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 após --aplicar');
let base;
try{base=cp.execFileSync('git',['show',m.base_commit+':plantas.json'],{encoding:'utf8',maxBuffer:24_000_000,stdio:['ignore','pipe','pipe']});}
catch(e){if(process.env.AGENDA_V188_BASE)base=fs.readFileSync(process.env.AGENDA_V188_BASE,'utf8');else throw new Error('Falta objeto Git eadedc4:plantas.json. Para testar com base integral, defina AGENDA_V188_BASE com o caminho real; causa: '+String(e.message).slice(0,200));}
assert.equal(sha(base),m.base_sha256,'SHA base divergente: não aplicar');
const b=JSON.parse(base),d=JSON.parse(base);assert.equal(b.plantas.length,161);
const find=(obj,n)=>{let x=obj.plantas.find(y=>y.nome===n);assert(x,'Nome ausente '+n);return x};
for(const a of m.alteracoes){
 const p=find(d,a.nome);assert.equal(p[a.campo],a.texto_antes,'Base divergente '+a.nome+'/'+a.campo);
 assert(p.revisao&&p.revisao[a.campo]);assert.equal(p.revisao[a.campo].estado,'provisorio');
 p[a.campo]=a.texto_depois;
 const rev=p.revisao[a.campo];rev.estado=a.estado_depois;rev.data_revisao='2026-12-29';rev.nota=a.revisao_nota_depois;
 if(a.estado_depois==='parcial')rev.alcance={verificado:['texto'],por_rever:['identificacao']};
 // Historical source entries remain byte-for-byte identical; never rewrite consultado or sustenta.
 if(a.fonte_adicional){assert(!rev.fontes.some(f=>f.url===a.fonte_adicional.url),'URL duplicado');rev.fontes.push(structuredClone(a.fonte_adicional));}
 assert(rev.fontes.every(f=>!f.sustenta||f.sustenta.every(s=>rev.alcance.verificado.includes(s))),a.nome+' fonte fora do alcance');
 if(a.estado_depois==='parcial')assert(rev.alcance.por_rever.length>0);
}
for(const a of m.inalteradas){const p=find(d,a.nome),old=find(b,a.nome);assert.deepEqual(p,old,'Inalterada modificada: '+a.nome);assert.equal(p[a.campo],a.texto);}
const allowed=new Set(m.alteracoes.map(x=>x.nome+'|'+x.campo));
for(let i=0;i<b.plantas.length;i++){
 let old=b.plantas[i],now=d.plantas[i];assert.equal(old.nome,now.nome);
 for(const field of Object.keys(old)){
  if(field==='revisao')continue;
  if(allowed.has(old.nome+'|'+field))continue;
  assert.deepEqual(now[field],old[field],'Campo alheio: '+old.nome+'/'+field);
 }
 for(const field of Object.keys(old.revisao||{})){
  if(allowed.has(old.nome+'|'+field)){
   const a=m.alteracoes.find(x=>x.nome===old.nome&&x.campo===field),r1=old.revisao[field],r2=now.revisao[field];
   assert.deepEqual(r1.fontes, r2.fontes.slice(0,r1.fontes.length),'Fonte histórica alterada: '+old.nome+'/'+field);
   for(const k of Object.keys(r1))if(!['estado','data_revisao','nota','alcance','fontes'].includes(k))assert.deepEqual(r1[k],r2[k],'Revisão secundária alterada: '+old.nome+'/'+field+'/'+k);
   if(a.estado_depois==='parcial')assert.deepEqual(r2.alcance,{verificado:['texto'],por_rever:['identificacao']});
  }else assert.deepEqual(now.revisao[field],old.revisao[field],'Revisão alheia: '+old.nome+'/'+field);
 }
}
const result=JSON.stringify(d,null,1)+'\n',output=sha(result);
if(m.output_sha256!==null)assert.equal(output,m.output_sha256,'SHA destino divergente');
if(aplicar){
 const local=fs.readFileSync('plantas.json','utf8');assert.equal(sha(local),m.base_sha256,'--aplicar exige base original intocada');
 fs.writeFileSync('plantas.json',result);
 console.log('v188-r2 aplicada. SHA plantas.json:',output);
}else if(verificar){
 const local=fs.readFileSync('plantas.json','utf8');assert.equal(sha(local),output,'--verificar: ficheiro local difere da versão calculada');
 console.log('v188-r2 verificada:',output);
}else console.log('v188-r2 teste sem opções OK: base histórica válida; SHA projetado:',output);
