const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');process.chdir(root);
const m=require('./alteracoes-toxicidade-v176.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const raw=fs.readFileSync('plantas.json','utf8'),current=sha(raw);
const base=current===m.base_plantas_sha256?raw:(process.env.AGENDA_V176_BASE?fs.readFileSync(process.env.AGENDA_V176_BASE,'utf8'):show('d8b0bd1','plantas.json'));
assert.equal(sha(base),m.base_plantas_sha256,'BASE deve ser plantas.json de d8b0bd1');
const b=JSON.parse(base);assert.equal(b.plantas.length,161);
const names=new Set(m.alteracoes.map(a=>a.nome));assert.equal(names.size,12,'Alterações duplicadas');
const eligible=b.plantas.filter(p=>p.toxicidade===null&&p.revisao?.toxicidade?.nota?.startsWith('Campo sem avaliação documentada'));
assert.equal(eligible.length,58,'Base não tem exatamente 58 fichas por rever');
const original=structuredClone(b);
for(const a of m.alteracoes){
 const p=b.plantas.find(x=>x.nome===a.nome);assert(p,'Planta não encontrada: '+a.nome);
 assert.equal(p.nome_cientifico,a.nome_cientifico,'Identificação alterada');
 assert.equal(p.toxicidade,null,'Toxicidade da base diferente');
 assert.equal(p.revisao.toxicidade.estado,'provisorio','Revisão de base diferente');
 p.toxicidade=a.toxicidade_depois;
 p.revisao.toxicidade=structuredClone(a.revisao_depois);
}
const out=JSON.stringify(b,null,1)+'\n';assert.equal(sha(out),m.output_plantas_sha256,'SHA do resultado diferente');
const after=JSON.parse(out);let changed=0,risks=0,safe=0,provisional=0;
for(let i=0;i<original.plantas.length;i++){
 const x=original.plantas[i],y=after.plantas[i],hit=names.has(x.nome);
 const strip=z=>{let v=structuredClone(z);delete v.toxicidade;delete v.revisao.toxicidade;return v};
 assert.deepEqual(strip(x),strip(y),'Campo alheio alterado: '+x.nome);
 if(hit){changed++;
  const a=m.alteracoes.find(z=>z.nome===x.nome);
  assert.deepEqual(y.revisao.toxicidade,a.revisao_depois);
  assert(y.revisao.toxicidade.alcance.verificado.includes('texto'));
  assert(y.revisao.toxicidade.alcance.por_rever.length>0, 'parcial sem alcance.por_rever');
  assert(y.revisao.toxicidade.alcance.verificado.includes('texto'));
  assert(y.revisao.toxicidade.alcance.por_rever.length>0, 'parcial sem alcance.por_rever');
  assert(y.revisao.toxicidade.alcance.verificado.includes('texto'));
  assert(y.revisao.toxicidade.alcance.por_rever.length>0, 'parcial sem alcance.por_rever');
  assert.equal(y.toxicidade,a.toxicidade_depois);
  assert.equal(y.revisao.toxicidade.estado,'parcial');
  assert(y.revisao.toxicidade.fontes.length>0&&y.revisao.toxicidade.fontes.every(f=>f.url.startsWith('https://')));
  if(a.grupo==='risco'){risks++;assert.equal(typeof y.toxicidade,'string');assert(y.toxicidade.length>0&&y.toxicidade.length<=260);}
  else{safe++;assert.equal(y.toxicidade,null);}
 }else{assert.deepEqual(x,y,'Ficha não autorizada alterada: '+x.nome);}
 if(x.toxicidade===null&&x.revisao?.toxicidade?.nota?.startsWith('Campo sem avaliação documentada')&&!hit){
  provisional++;assert.equal(y.toxicidade,null);assert.equal(y.revisao.toxicidade.estado,'provisorio');
 }
}
assert.deepEqual([changed,risks,safe,provisional],[12,7,5,46]);
for(const [f,h] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]]){
 const local=fs.readFileSync(f,'utf8');const historical=sha(local)===h?local:show('d8b0bd1',f);
 assert.equal(sha(historical),h,'Ficheiro histórico da BASE v175: '+f);
 assert.equal(sha(show('9132eb1',f)),h,'OUTPUT publicado v176: '+f);
}
assert.equal(sha(show('9132eb1','plantas.json')),m.output_plantas_sha256,'OUTPUT plantas v176 publicado');
assert(show('9132eb1','sw.js').includes('agenda-v176'),'SW do commit v176 publicado');
if(process.argv.includes('--aplicar')){assert.equal(current,m.base_plantas_sha256,'--aplicar exige plantas.json v175');fs.writeFileSync('plantas.json',out);}
if(process.argv.includes('--verificar')){assert.equal(sha(show('9132eb1','plantas.json')),m.output_plantas_sha256);assert(show('9132eb1','sw.js').includes('agenda-v176'));}
console.log(`Teste v176 OK: 161 fichas, 58 examinadas, ${risks} avisos, ${safe} não tóxicas, ${provisional} provisórias`);
