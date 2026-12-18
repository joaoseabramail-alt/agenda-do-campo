// v102 — promoção parcial apenas para evidência delimitada. Base 35f5b70.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');process.chdir(path.join(__dirname,'..'));
const BASE='da72b5eaa0b6168f1d164787f407274cbb21ba98adca3d69bda337820686e15a',OUT='e17cbce8ce66c04fe2646e2760c108cfdd1b30adf1fcd043252a033f4f72e627',FILE='plantas.json';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const manifest=JSON.parse(fs.readFileSync('revisao/fontes-fichas-v102.json','utf8'));
const read=()=>{const atual=fs.readFileSync(FILE,'utf8');if([BASE,OUT].includes(hash(atual)))return atual;return execFileSync('git',['show','412c935:'+FILE],{encoding:'utf8',maxBuffer:12000000});};
function gerar(s){const db=JSON.parse(s);const ids=new Map(db.plantas.map(p=>[p.id,p]));const touched=new Set();
  for(const entry of manifest.registos){const {id,campo,fonte,verificado,alcance,por_rever}=entry;
    assert(!touched.has(id+'/'+campo),'duplicado '+id+'/'+campo);touched.add(id+'/'+campo);
    const p=ids.get(id);assert(p,'planta em falta '+id);assert(Object.hasOwn(p,campo),'campo em falta '+id+'/'+campo);
    assert.equal(p.revisao[campo].estado,'provisorio',id+'/'+campo);
    assert.equal(p.revisao[campo].fontes.length,0,id+'/'+campo);
    assert(fonte.url.startsWith('https://www.rhs.org.uk/'),id+'/'+campo);
    p.revisao[campo]={estado:'parcial',data_revisao:'2026-12-18',
      alcance:{verificado:[campo==='toxicidade'?'identificacao':'tecnica'],por_rever:[campo==='toxicidade'?'texto':'meses']},fontes:[fonte],
      nota:verificado+' Por verificar: '+por_rever+'. Validação apenas do risco ou técnica específica indicada pela fonte; o conteúdo operativo e a época da ficha não foram revalidados.',
      adaptacao_local:{estado:'provisoria',nota:'Não há observação datada em Sardoura que valide a janela ou decisão prática. Confirmar no terreno.'}};
  }
  assert.equal(touched.size,manifest.registos.length);return JSON.stringify(db,null,1)+'\n';
}
const s=read(),h=hash(s);
assert([BASE,OUT].includes(h),'plantas.json não corresponde à base nem à v102: '+h);
if(h===BASE){const result=gerar(s);if(OUT!=='e17cbce8ce66c04fe2646e2760c108cfdd1b30adf1fcd043252a033f4f72e627')assert.equal(hash(result),OUT);
  const a=JSON.parse(s),b=JSON.parse(result);assert.equal(a.plantas.length,b.plantas.length);
  for(let i=0;i<a.plantas.length;i++){for(const key of Object.keys(a.plantas[i]))if(key!=='revisao')assert.deepEqual(a.plantas[i][key],b.plantas[i][key],'campo operacional '+i+'/'+key);}
  if(process.argv.includes('--aplicar')){fs.writeFileSync(FILE,result);console.log('v102 aplicada');}
  else console.log('v102 gerada e verificada em memória');
}else {
  const db=JSON.parse(s),byId=new Map(db.plantas.map(p=>[p.id,p]));
  for(const {id,campo,fonte,alcance} of manifest.registos){const x=byId.get(id)?.revisao[campo];assert.equal(x?.estado,'parcial');assert.deepEqual(x.fontes,[fonte]);assert.deepEqual(x.alcance.verificado,[campo==='toxicidade'?'identificacao':'tecnica']);}
  console.log('v102 verificada: conteúdo de dados e '+manifest.registos.length+' promoções SHA '+OUT);
}
