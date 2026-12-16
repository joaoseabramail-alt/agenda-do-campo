// node revisao/testar-chaenomeles-4b34c40.cjs
// Ignora espécies posteriores à base. Usa a interface atual, sem comparar index.html nem sw.js.
// Depois de publicada, AGENDA_RONDA_CHAENOMELES permite fixar os dados no commit aceite.
const fs=require('fs'),path=require('path'),cp=require('child_process'),vm=require('vm'),assert=require('assert/strict');
const root=path.join(__dirname,'..'),base='4b34c40',id='marmeleiro_japao';
const disk=f=>fs.readFileSync(path.join(root,f),'utf8');
const at=(r,f)=>cp.execFileSync('git',['show',`${r}:${f}`],{cwd:root,encoding:'utf8'});
const now=f=>process.env.AGENDA_RONDA_CHAENOMELES?at(process.env.AGENDA_RONDA_CHAENOMELES,f):at('3414ddd',f);
const B=JSON.parse(at(base,'plantas.json')),A=JSON.parse(now('plantas.json'));
const before=new Map(B.plantas.map(p=>[p.id,p])),selected=A.plantas.filter(p=>before.has(p.id));
assert.equal(selected.length,before.size,'ids da base removidos ou repetidos');
const after=new Map(selected.map(p=>[p.id,p]));assert.equal(after.size,before.size);
const p=after.get(id),b=before.get(id),scope=['propagacao','nota_variedade','divisao','poda','plantacao','floracao','toxicidade','invasora','revisao'];
for(const [pid,old] of before){assert(after.has(pid),pid);if(pid!==id)assert.deepEqual(after.get(pid),old,'fora do âmbito: '+pid)}
const omit=(o,keys)=>Object.fromEntries(Object.entries(o).filter(([k])=>!keys.includes(k)));
assert.deepEqual(omit(p,scope),omit(b,scope),'campo fora do âmbito');
assert.deepEqual(omit(A,['plantas']),omit(B,['plantas']));
for(const f of ['tratamentos.json','calendario.json','revisao/XYLELLA-correspondencias-cf11ab8.json'])assert.deepEqual(JSON.parse(now(f)),JSON.parse(at(base,f)),f+' fora do âmbito');
assert.deepEqual(p.poda.map(x=>x.meses),[[4,5,6],[7]]);
assert.deepEqual(p.divisao.map(x=>x.meses),[[3,4],[9,10,11]]);
assert.deepEqual(p.propagacao.estacas.meses,[7,8]);
assert.deepEqual(p.propagacao.sementeira.meses,[10,11]);
assert.equal(p.propagacao.sementeira.fiel_variedade,false);
assert.deepEqual(p.colheita,[9,10]);assert.deepEqual(p.plantacao.meses,b.plantacao.meses);
assert.equal(p.invasora,false);assert.equal(p.revisao.invasora.estado,'confirmado');
assert.match(p.nota_variedade,/não enxertadas/);assert.match(p.divisao[0].metodo,/raízes próprias/);
assert.match(p.divisao[1].metodo,/só separe depois/);
assert.match(p.poda[0].tipo,/de terminar a floração/i);assert.match(p.poda[0].tipo,/reduzir a colheita/);
assert.match(p.poda[1].tipo,/Só nas plantas conduzidas em muro/);assert(!/5 folhas|cinco folhas/.test(p.poda[1].tipo));
assert.match(p.toxicidade,/crus são duros/);assert.match(p.toxicidade,/Retire as sementes antes/);
assert.match(p.toxicidade,/contêm toxinas/);assert.match(p.toxicidade,/espinhos/);
for(const r of Object.values(p.revisao)){
 assert.equal(r.data_revisao,'2026-12-16');assert(r.fontes.length);
 for(const f of r.fontes){assert.match(f.url,/^https:\/\//);assert.equal(f.consultado,r===p.revisao.invasora?'2026-12-16':'2026-12-10');assert(f.seccao&&f.sustenta.length)}
}
const script=disk('index.html').split('<script>')[1];
const logic=script.split('/* ---------- Estado e desenho ---------- */')[0];
const ficha=script.split('/* ---------- Ficha da planta (ao tocar no nome) ---------- */')[1].split('const fotoCache')[0];
const app=P=>{const ctx=vm.createContext({dados:{plantas:P,tratamentos:JSON.parse(now('tratamentos.json')).tratamentos,tarefas:JSON.parse(now('calendario.json')).tarefas}});
 vm.runInContext('const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;"}[c]));\n'+logic+ficha+'\nDB=dados;globalThis.app={lista,contar,avisos,fichaHTML,keys:Object.keys(CAT)};',ctx);return ctx.app};
const AA=app(selected),BB=app(B.plantas),plain=x=>JSON.parse(JSON.stringify(x));
const strip=list=>plain(list).flatMap(({p:plant,...r})=>{if(plant?.id===id)return [];
 if(r.grupo){r.nota=r.nota.replace(/\.$/,'').split(/,\s*/).filter(n=>n!==p.nome).join(', ');if(!r.nota)return []}return [r]});
const zero=()=>Array(12).fill(0),deltas=Object.fromEntries(AA.keys.map(k=>[k,zero()]));
deltas.podas[5]=1;for(const [m,d] of [[2,-1],[4,1],[9,1],[10,1],[11,1]])deltas.div[m-1]=d;
const present=(api,k,m)=>plain(api.lista(k,m)).some(r=>r.p?.id===id||r.grupo&&r.nota.replace(/\.$/,'').split(/,\s*/).includes(p.nome));
const calendars={podas:[4,5,6,7],plantar:[11,12,1,2,3],sem:[10,11],estacas:[7,8],div:[3,4,9,10,11],col:[9,10],enx:[],alp:[],trat:[]};
let pairs=0;
for(const k of AA.keys)for(let m=1;m<=12;m++){
 assert.equal(AA.contar(k,m)-BB.contar(k,m),deltas[k][m-1],`contador ${k}/${m}`);
 assert.deepEqual(strip(AA.lista(k,m)),strip(BB.lista(k,m)),`outras linhas ${k}/${m}`);
 assert.equal(present(AA,k,m),calendars[k].includes(m),`presença ${k}/${m}`);pairs++;
}
for(const k of AA.keys){assert(AA.avisos(p,k).includes(p.toxicidade));assert(!AA.avisos(p,k).some(t=>/xylella/i.test(t)))}
const html=AA.fichaHTML(p);assert(!/undefined|NaN/.test(html));assert(html.includes(p.toxicidade));
assert.match(html,/Não mantém a variedade/);assert.match(html,/Julho é orientativo/);
assert(!AA.fichaHTML(p,[p.toxicidade]).includes(p.toxicidade),'aviso duplicado ao abrir ficha numa lista');
assert.match(AA.lista('div',3).find(r=>r.p?.id===id).nota,/primavera/);
assert.match(AA.lista('div',10).find(r=>r.p?.id===id).nota,/outono/);
for(const [k,notes] of Object.entries(p.notas||{}))for(const m of Object.keys(notes))assert(present(AA,k,+m),`nota escondida: ${k}/${m}`);
console.log(`Chaenomeles: âmbito por id, avisos, ficha e ${pairs} combinações conferidos.`);
console.log('Variações jan–dez: '+JSON.stringify(Object.fromEntries(Object.entries(deltas).filter(([,v])=>v.some(Boolean)))));
