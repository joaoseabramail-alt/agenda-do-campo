// node revisao/testar-quatro-fichas-1fce16d.cjs
// Dados filtrados pelos ids da base; interface atual. Não compara index.html nem sw.js com a base.
const fs=require('fs'),path=require('path'),cp=require('child_process'),vm=require('vm'),assert=require('assert/strict');
const root=path.join(__dirname,'..'),base='1fce16daa4487091286ada8764cb5ba0f829ef51';
const disk=f=>fs.readFileSync(path.join(root,f),'utf8');
const at=(r,f)=>cp.execFileSync('git',['show',`${r}:${f}`],{cwd:root,encoding:'utf8'});
// Ronda publicada: os dados ficam fixados no commit aceite (fd436c8), como nos outros testes; AGENDA_RONDA_QUATRO permite outro commit.
const ronda=process.env.AGENDA_RONDA_QUATRO||'fd436c8';
const now=f=>at(ronda,f);
const B=JSON.parse(at(base,'plantas.json')).plantas,A=JSON.parse(now('plantas.json')).plantas;
const before=new Map(B.map(p=>[p.id,p])),after=new Map(A.map(p=>[p.id,p]));
const ids=['ameixeira_jardim','leucadendron','alfeneiro_japao','goji'];
const scope={ameixeira_jardim:['propagacao','nota_variedade','poda','toxicidade','floracao','notas','revisao'],leucadendron:['propagacao','nota_variedade','poda','adubacao','solo','floracao','revisao'],alfeneiro_japao:['propagacao','nota_variedade','poda','legal','invasora','notas','revisao'],goji:['propagacao','nota_variedade','poda','toxicidade','invasora','notas','revisao']};
for(const [id,b] of before){const a=after.get(id);assert(a,`id removido: ${id}`);
 if(!ids.includes(id)){assert.deepEqual(a,b,`fora do âmbito: ${id}`);continue}
 const x=structuredClone(a),y=structuredClone(b);for(const k of scope[id]){delete x[k];delete y[k]}assert.deepEqual(x,y,`campo fora do âmbito: ${id}`);
 for(const r of Object.values(a.revisao)){assert.equal(r.data_revisao,'2026-12-10');if(['parcial','confirmado'].includes(r.estado)){assert(r.fontes.length);for(const f of r.fontes){assert.match(f.url,/^https:\/\//);assert.equal(f.consultado,'2026-12-10');assert(f.seccao&&f.sustenta.length)}}}
}
for(const [file,key] of [['tratamentos.json','tratamentos'],['calendario.json','tarefas']])assert.deepEqual(JSON.parse(now(file)),JSON.parse(at(base,file)),file+' fora do âmbito');
const methods={sem:'sementeira',estacas:'estacas',enx:'enxertia',alp:'alporquia'};
const active=(p,k,m)=>k==='podas'?(p.poda||[]).some(e=>e.meses.includes(m)):k==='plantar'?p.plantacao?.meses.includes(m):k==='col'?p.colheita?.includes(m):k==='div'?(p.divisao||[]).some(e=>e.meses.includes(m)):p.propagacao?.[methods[k]]?.dificuldade!==4&&p.propagacao?.[methods[k]]?.meses.includes(m);
const expected={ameixeira_jardim:[11,12,1,6,7],leucadendron:[7,8,9],alfeneiro_japao:[7,8,9,12,1,2],goji:[12,1,2,6,7]};
for(const id of ids){const p=after.get(id);assert.deepEqual(p.propagacao.estacas.meses,expected[id]);for(const [k,notes] of Object.entries(p.notas||{}))for(const m of Object.keys(notes))assert(active(p,k,+m),`nota escondida: ${id}/${k}/${m}`)}
assert.equal(after.get('ameixeira_jardim').propagacao.sementeira.dificuldade,3);
assert.match(after.get('ameixeira_jardim').propagacao.sementeira.nota,/um inverno pode não bastar/i);
assert.match(after.get('ameixeira_jardim').propagacao.enxertia.nota,/lasca/);
assert.equal(after.get('alfeneiro_japao').propagacao.sementeira.dificuldade,null);
for(const id of ['alfeneiro_japao','goji']){assert.equal(after.get(id).invasora,false);assert.equal(after.get(id).revisao.invasora.estado,'confirmado')}
assert.match(after.get('alfeneiro_japao').legal,/não consta do anexo II/);
assert.deepEqual(after.get('goji').poda[0].meses,[2,3]);
// Executa as funções reais da interface atual, incluindo as alterações a788525.
const script=disk('index.html').split('<script>')[1],logic=script.split('/* ---------- Estado e desenho ---------- */')[0];
const ficha=script.split('/* ---------- Ficha da planta (ao tocar no nome) ---------- */')[1].split('const fotoCache')[0];
const app=P=>{const ctx=vm.createContext({dados:{plantas:P,tratamentos:JSON.parse(now('tratamentos.json')).tratamentos,tarefas:JSON.parse(now('calendario.json')).tarefas}});
 vm.runInContext('const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;"}[c]));\n'+logic+ficha+'\nDB=dados;globalThis.app={lista,contar,avisos,fichaHTML,keys:Object.keys(CAT)};',ctx);return ctx.app};
const AA=app(B.map(p=>after.get(p.id))),BB=app(B),plain=x=>JSON.parse(JSON.stringify(x));
const names=new Set(ids.map(id=>after.get(id).nome));
const strip=list=>plain(list).flatMap(({p,...r})=>{if(p&&ids.includes(p.id))return [];if(r.grupo){r.nota=r.nota.replace(/\.$/,'').split(/,\s*/).filter(n=>!names.has(n)).join(', ');if(!r.nota)return []}return [r]});
const deltas={};let pairs=0;
for(const k of AA.keys){deltas[k]=[];for(let m=1;m<=12;m++){
 const delta=ids.reduce((n,id)=>n+Number(!!active(after.get(id),k,m))-Number(!!active(before.get(id),k,m)),0);
 assert.equal(AA.contar(k,m)-BB.contar(k,m),delta,`contagem ${k}/${m}`);assert.deepEqual(strip(AA.lista(k,m)),strip(BB.lista(k,m)),`outras linhas ${k}/${m}`);deltas[k].push(delta);pairs++;
}}
for(const id of ids){assert(!/undefined|NaN/.test(AA.fichaHTML(after.get(id))),id);for(const k of AA.keys)assert.equal(AA.avisos(after.get(id),k).some(t=>/xylella/i.test(t)),false,id+'/'+k)}
assert.match(AA.fichaHTML(after.get('goji')),/varfarina/);assert.match(AA.fichaHTML(after.get('leucadendron')),/Bell’s Sunrise/);
assert.match(AA.fichaHTML(after.get('ameixeira_jardim')),/triture os caroços/);
for(const [id,b] of before)if(!ids.includes(id))assert.equal(after.get(id).legal,b.legal,`aviso alterado fora do âmbito: ${id}`);
const oldMap=JSON.parse(at(base,'revisao/XYLELLA-correspondencias-cf11ab8.json')).correspondencias;
const map=JSON.parse(now('revisao/XYLELLA-correspondencias-cf11ab8.json')).correspondencias.filter(x=>before.has(x.id));
assert.equal(map.length,27);assert.equal(new Set(map.map(x=>x.id)).size,27);
assert.deepEqual(map.filter(x=>x.id!=='ameixeira_jardim'),oldMap);
assert.deepEqual(map.find(x=>x.id==='ameixeira_jardim'),{id:'ameixeira_jardim',taxon_base:'Prunus cerasifera',taxon_lista:'Prunus cerasifera',correspondencia:'espécie',entrada:64});
console.log(`Quatro fichas: âmbito por id, avisos, notas mensais, fichas e ${pairs} combinações conferidos.`);
console.log('Variações jan–dez: '+JSON.stringify(Object.fromEntries(Object.entries(deltas).filter(([,v])=>v.some(Boolean)))));
