// v107: consistency monthly tomato notes and limited validation of irrigation/feeding principles.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const PBASE='c2e62a84c0cdac707f2b5c435bbeec8b15de53af41b2a5867c6035df83c1d586',POUT='8e40f1b2d3e1bd1f52ecd1b19aed38ee187bc817b4334a824cba86b68301996e';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const m=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v107.json','utf8'));
assert(m.rega.length>=40&&m.adubacao.length>=25);
function gen(raw){const p=JSON.parse(raw),by=new Map(p.plantas.map(x=>[x.id,x]));
const t=by.get('tomate');assert.deepEqual(t.notas.podas,m.notas_tomate.antes);t.notas.podas=m.notas_tomate.depois;
for(const campo of ['rega','adubacao']) for(const a of m[campo]){const x=by.get(a.id);assert(x&&x.revisao[campo].estado==='provisorio');
x.revisao[campo]={estado:'parcial',data_revisao:'2026-12-18',alcance:{verificado:['tecnica'],por_rever:['texto']},fontes:[m.fontes[a.fonte]],nota:campo==='rega'?'RHS sustenta o princípio geral de regar durante o estabelecimento e ajustar à secura, mas não a necessidade hídrica específica deste táxon, volume, intervalo ou microclima.':'RHS sustenta apenas o princípio de composto decomposto/fertilização condicionada ou a alimentação de plantas em vaso. Não valida dose, fórmula, necessidade específica, nem o estado do solo em Sardoura.',adaptacao_local:{estado:'provisoria',nota:campo==='rega'?'Verificar humidade no perfil radicular, chuva e idade da planta antes de regar; evitar rotinas fixas.':'Decidir fertilização após observar cultura e fertilidade; uma análise do solo é necessária antes de recomendar dose.'}};
}
return JSON.stringify(p,null,1)+'\n';}
const raw=fs.readFileSync('plantas.json','utf8'),h=hash(raw);
const base=[PBASE,POUT].includes(h)?raw:cp.execFileSync('git',['show','a0073e5:plantas.json'],{encoding:'utf8',maxBuffer:10000000});
assert([PBASE,POUT].includes(hash(base)),'Dados base inesperados');
if(hash(base)===POUT){console.log('plantas.json v107 já aplicada');}
else{const next=gen(base);assert.equal(hash(next),POUT,'SHA divergente em plantas.json');
const before=JSON.parse(base),after=JSON.parse(next);assert.equal(before.plantas.length,after.plantas.length);
before.plantas.forEach((v,i)=>{const a=after.plantas[i];assert.equal(v.id,a.id);for(const k of Object.keys(v))if(!['notas','revisao'].includes(k))assert.deepEqual(v[k],a[k]);if(v.id!=='tomate')assert.deepEqual(v.notas,a.notas);});
if(process.argv.includes('--aplicar')){assert.equal(h,PBASE,'Não aplicar sobre versão posterior');fs.writeFileSync('plantas.json',next);console.log('plantas.json v107 aplicada');}else console.log('plantas.json v107 validada em memória');}
console.log('Teste v107 OK');
