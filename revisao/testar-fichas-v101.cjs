// v101 — auditável: triagem dos campos sem revisão; algumas fontes individuais verificadas.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const BASEP='5b798744c2787d0741cc5f09f4c50c3776ca73d8dad5da8dfaecd9a84dc39fa1',OUTP='da72b5eaa0b6168f1d164787f407274cbb21ba98adca3d69bda337820686e15a',BASET='c747e991d59354348fcb425d4d18cdafae4246fc923db7573b5c25a780567429',OUTT='2cc04e6ab173bbbe558220be62e419345c84de22cb6b2deb5243720542a3b818',DATE='2026-12-18';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const manifest=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v101.json','utf8'));
const exec=require('node:child_process').execFileSync;
function prior(file,expected,final){
 const current=fs.readFileSync(file,'utf8');
 if(sha(current)===expected)return current;
 try { const orig=exec('git',['show','281524c:'+file],{encoding:'utf8',maxBuffer:10000000,stdio:['ignore','pipe','pipe']});assert.equal(sha(orig),expected);return orig; }
 catch(e) {if(sha(current)===final)return null;throw Error('É necessário o ficheiro '+file+' de 281524c ou histórico Git: '+e.message);}
}
const NOTES={
 poda:'Poda ainda sem validação bibliográfica específica; a espécie, a forma de condução, o estado vegetativo e o tempo seco devem determinar a intervenção. Não executar só por surgir no calendário.',
 colheita:'Meses de colheita herdados, não validados por cultivar, escalonamento, estado de maturação ou observações locais; confirmar na planta antes de colher.',
 adubacao:'Adubação herdada, sem análise de solo ou confirmação de necessidades para esta cultura e parcela; não aplicar fertilizante apenas por esta recomendação.',
 floracao:'Época e descrição de floração herdadas sem fonte específica verificada nesta ronda; antecipação ou atraso dependem da cultivar, exposição e meteorologia.',
 recolha_sementes:'Datas de recolha herdadas; confirmar maturidade da semente, identidade da árvore e eventual restrição de recolha antes de intervir.',
 toxicidade:'Campo sem avaliação documentada de toxicidade. Um valor nulo NÃO significa que a planta seja inofensiva. Verificar órgão vegetal, ingestão/contacto e risco para crianças e animais antes de qualquer uso.',
 autoctone:'Estatuto de origem ainda não comprovado taxonomicamente para Portugal continental. Valor nulo NÃO significa não autóctone; a origem de um exemplar cultivado também é distinta da da espécie.'
};
function provisional(k,v){
 let nota=NOTES[k];
 if(k==='toxicidade'&&v!==null)nota='Informação de toxicidade herdada ainda sem confirmação específica; não inferir segurança por ausência de aviso.';
 if(k==='autoctone'&&v!==null)nota='Estatuto herdado sem confronto individual com uma flora de referência; não afirmar autóctone/exótico com base apenas neste campo.';
 return {estado:'provisorio',data_revisao:DATE,
  alcance:{verificado:[],por_rever:k==='autoctone'?['estatuto']:['floracao','adubacao','toxicidade'].includes(k)?['texto']:['poda','recolha_sementes'].includes(k)?['meses','tecnica']:['meses']},fontes:[],nota,
  adaptacao_local:{estado:'provisoria',nota:'Sem validação documental e observação datada na parcela de Santa Maria de Sardoura.'}};
}
function partial(k,source){const [titulo,url,seccao]=source;
 return {estado:'parcial',data_revisao:DATE,
  alcance:{verificado:[(['poda','adubacao'].includes(k)?'tecnica':'texto')],por_rever:k==='poda'?['meses','texto']:k==='adubacao'?['texto']:['meses']},
  fontes:[{titulo,url,seccao,consultado:DATE,sustenta:[(['poda','adubacao'].includes(k)?'tecnica':'texto')]}],
  nota:'A fonte sustenta apenas o princípio geral da técnica ou o critério de maturação, não os meses indicados na ficha, nem todas as instruções herdadas. Verificar cultivar, contexto e estado da planta.',
  adaptacao_local:{estado:'provisoria',nota:'Não há observações fenológicas ou análise de solo de Sardoura que validem o calendário ou a necessidade efetiva.'}};
}
function produceP(orig){const db=JSON.parse(orig),idx=new Map(db.plantas.map(p=>[p.id,p]));let count=0;
 for(const [id,keys] of Object.entries(manifest.campos_especies)){const p=idx.get(id);assert(p,id);
  for(const k of keys){assert(Object.hasOwn(p,k)&&!Object.hasOwn(p.revisao||{},k),id+'/'+k);const source=manifest.fontes_parciais[id]?.[k];
   p.revisao??={};p.revisao[k]=source?partial(k,source):provisional(k,p[k]);count++;}}
 assert.equal(count,manifest.total_campos_especies);return JSON.stringify(db,null,1)+'\n';}
function produceT(orig){const db=JSON.parse(orig);const groups=db.tratamentos;assert.equal(groups.length,manifest.grupos_tratamentos.length);
 for(let i=0;i<groups.length;i++){const t=groups[i];assert.equal(t.grupo,manifest.grupos_tratamentos[i]);t.revisao??={};
  for(const k of ['vigiar','problemas']){assert(Object.hasOwn(t,k)&&!Object.hasOwn(t.revisao,k),t.grupo+'/'+k);
   t.revisao[k]={estado:'provisorio',data_revisao:DATE,alcance:{verificado:[],por_rever:k==='vigiar'?['meses']:['texto']},fontes:[],
   nota:k==='vigiar'?'Meses de vigilância herdados sem validação do ciclo fenológico, histórico de pragas e boletins fitossanitários para a parcela. Não são um calendário de tratamentos.':'Lista de problemas herdada; não confirma a presença, a identificação ou a pressão do inimigo nesta parcela. Diagnosticar sintomas e consultar avisos agrícolas antes de decidir intervir.',
   adaptacao_local:{estado:'provisoria',nota:'Verificar no terreno em Sardoura e consultar os avisos fitossanitários regionais atuais.'}};}}
 return JSON.stringify(db,null,1)+'\n';}
function check(file,base,out,fn){const actual=fs.readFileSync(file,'utf8'),cur=[base,out].includes(sha(actual))?actual:exec('git',['show','35f5b70:'+file],{encoding:'utf8',maxBuffer:10000000}),orig=prior(file,base,out);assert([base,out].includes(sha(cur)),'instantâneo v101 inesperado: '+file);if(orig!==null){const result=fn(orig);assert.equal(sha(result),out,file+' resultado');
 if(process.argv.includes('--aplicar')&&sha(cur)===base)fs.writeFileSync(file,result);
 assert([base,out].includes(sha(cur)),file+' não é a base nem a versão v101');
 const before=JSON.parse(orig),after=JSON.parse(result);assert.equal(before.plantas?.length??before.tratamentos.length,after.plantas?.length??after.tratamentos.length);
 const a=before.plantas||before.tratamentos,b=after.plantas||after.tratamentos;
 for(let i=0;i<a.length;i++){for(const key of Object.keys(a[i]))if(key!=='revisao')assert.deepEqual(a[i][key],b[i][key],file+'/'+i+'/'+key);}
 }else assert.equal(sha(cur),out);
 console.log(file,'v101 SHA-256',out);}
check('plantas.json',BASEP,OUTP,produceP);
check('tratamentos.json',BASET,OUTT,produceT);
console.log('Teste v101 OK: campos operacionais preservados.');
