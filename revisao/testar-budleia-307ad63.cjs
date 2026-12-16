// node revisao/testar-budleia-307ad63.cjs
// Filtra pelos ids da base e usa o index.html atual; não compara index.html nem sw.js com a base.
// AGENDA_RONDA_BUDLEIA permite fixar os dados no commit aceite depois da publicação.
const fs=require('fs'),path=require('path'),cp=require('child_process'),vm=require('vm'),assert=require('assert/strict');
const root=path.join(__dirname,'..'),base='307ad63af06c58f6ba24a6ec09bccd2bdafade9d',id='budleia';
const disk=f=>fs.readFileSync(path.join(root,f),'utf8');
const at=(r,f)=>cp.execFileSync('git',['show',`${r}:${f}`],{cwd:root,encoding:'utf8'});
const now=f=>process.env.AGENDA_RONDA_BUDLEIA?at(process.env.AGENDA_RONDA_BUDLEIA,f):disk(f);
const B=JSON.parse(at(base,'plantas.json')),A=JSON.parse(now('plantas.json'));
const before=new Map(B.plantas.map(p=>[p.id,p])),selected=A.plantas.filter(p=>before.has(p.id));
assert.equal(selected.length,before.size,'ids da base removidos ou repetidos');
const after=new Map(selected.map(p=>[p.id,p]));assert.equal(after.size,before.size);
const fields=['exposicao','solo','rega','adubacao','resistencia_geada'],p=after.get(id),b=before.get(id);
const omit=(o,keys)=>Object.fromEntries(Object.entries(o).filter(([k])=>!keys.includes(k)));
for(const [pid,old] of before)if(pid!==id)assert.deepEqual(after.get(pid),old,'fora do âmbito: '+pid);
assert.deepEqual(omit(p,[...fields,'revisao']),omit(b,[...fields,'revisao']));
assert.deepEqual(omit(p.revisao,fields),b.revisao,'revisões anteriores alteradas');
assert.deepEqual(Object.keys(p.revisao).sort(),[...Object.keys(b.revisao),...fields].sort());
assert.deepEqual(omit(A,['plantas']),omit(B,['plantas']));
for(const f of ['tratamentos.json','calendario.json','revisao/XYLELLA-correspondencias-cf11ab8.json'])assert.deepEqual(JSON.parse(now(f)),JSON.parse(at(base,f)),f);
for(const k of fields){
 assert.equal(typeof p[k],'string');assert(p[k].length);const r=p.revisao[k];
 assert.equal(r.estado,'confirmado');assert.equal(r.data_revisao,'2026-12-16');
 assert.deepEqual(r.alcance,{verificado:['texto'],por_rever:[]});assert.equal(r.adaptacao_local.estado,'provisoria');
 assert(r.adaptacao_local.nota&&r.fontes.length);
 for(const f of r.fontes){assert.match(f.url,/^https:\/\//);assert.equal(f.consultado,'2026-12-16');assert(f.titulo&&f.seccao);assert.deepEqual(f.sustenta,['texto'])}
}
assert.match(p.exposicao,/meia-sombra/);assert.match(p.rega,/mais do que um verão/);
assert.match(p.adubacao,/Em solo fértil/);assert.match(p.adubacao,/Em vaso/);
assert(!/ramos moles|menos flor/.test(p.adubacao));assert(!/geadas da região/.test(p.resistencia_geada));
const script=disk('index.html').split('<script>')[1],logic=script.split('/* ---------- Estado e desenho ---------- */')[0];
const ficha=script.split('/* ---------- Ficha da planta (ao tocar no nome) ---------- */')[1].split('const fotoCache')[0];
const app=P=>{const ctx=vm.createContext({dados:{plantas:P,tratamentos:JSON.parse(now('tratamentos.json')).tratamentos,tarefas:JSON.parse(now('calendario.json')).tarefas}});
 vm.runInContext('const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;"}[c]));\n'+logic+ficha+'\nDB=dados;globalThis.app={lista,contar,fichaHTML,keys:Object.keys(CAT)};',ctx);return ctx.app};
const AA=app(selected),BB=app(B.plantas),plain=x=>JSON.parse(JSON.stringify(x));
const rows=l=>plain(l).map(({p,...r})=>r);let pairs=0;
for(const k of AA.keys)for(let m=1;m<=12;m++){
 assert.equal(AA.contar(k,m),BB.contar(k,m),`contagem ${k}/${m}`);
 assert.deepEqual(rows(AA.lista(k,m)),rows(BB.lista(k,m)),`lista ${k}/${m}`);pairs++;
}
const labels={exposicao:'Exposição',solo:'Solo',rega:'Rega',adubacao:'Adubação',resistencia_geada:'Geada'},html=AA.fichaHTML(p);
assert(!/undefined|NaN/.test(html));
for(const k of fields)assert(html.includes(`<dt>${labels[k]}</dt><dd>${p[k]}</dd>`),'campo ausente da ficha: '+k);
assert(html.includes(p.legal),'aviso legal ausente');
assert(!AA.fichaHTML(p,[p.legal]).includes(p.legal),'aviso legal duplicado');
console.log(`Budleia: cinco campos com fontes, âmbito por id, ficha e ${pairs} combinações sem variações.`);
