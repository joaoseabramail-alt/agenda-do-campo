// Validação permanente dos textos expostos na app; inclui o controlo de regressão de tipos.
// node revisao/validar-textos-visiveis-v173.cjs [ficheiro-alvo.json] [ficheiro-publicado.json]
const fs=require('fs'),path=require('path'),cp=require('child_process');
const root=path.join(__dirname,'..'),file=process.argv[2]||path.join(root,'plantas.json');
const published=process.argv[3]||process.env.AGENDA_V173_PUBLICADA;
const data=JSON.parse(fs.readFileSync(file,'utf8'));
const old=JSON.parse(published?fs.readFileSync(published,'utf8'):cp.execFileSync('git',['show','56bf106:plantas.json'],{cwd:root,encoding:'utf8',maxBuffer:10000000}));
const oldBy=new Map(old.plantas.map(x=>[x.id,x]));const err=[];let total=0;
const kind=x=>x===null?'null':Array.isArray(x)?'array':typeof x;
function text(v,p,nullable=false,max=Infinity){if(nullable&&v===null)return;if(typeof v!=='string'||(!nullable&&!v.trim())){err.push(`${p}: era esperado texto${nullable?' ou null':''}; encontrado ${kind(v)}`);return;}total++;if(v.length>max)err.push(`${p}: excede ${max} caracteres (${v.length})`);if(/\brepost(?:o|a|os|as)?\b|,merck\b|manifesto\s+(?:de\s+alterações|interno)|\bchave da fonte\b/i.test(v))err.push(`${p}: nota interna no texto`);if(/\.\.(?!\.)/.test(v)&&!/\bspp\.\./.test(v))err.push(`${p}: dupla pontuação`);}
// Meses revistos com fonte direta: só estes valores exatos podem diferir da v171 em número de meses
const MESES_REVISTOS={
'azereiro.propagacao.estacas.meses':[6,7],// v184
'sanguinho.propagacao.estacas.meses':[6,7],// v184
'jasmim.propagacao.estacas.meses':[6,7,8],// v184
'louro_cerejo.propagacao.estacas.meses':[8,9,10,11,12,1,2],// v185
'fotinia.propagacao.sementeira.meses':[],// v186: híbrido, só estacas documentadas
'fotinia.propagacao.sementeira.dificuldade':null,// v186
'alfeneiro_japao.propagacao.sementeira.meses':[],// v186: a app deixa de sugerir semear
'pinheiro_bravo.recolha_sementes':[1,2,3,4,5],// v186: tabela do ICNF
};
function types(a,b,p){if(p in MESES_REVISTOS&&JSON.stringify(b)===JSON.stringify(MESES_REVISTOS[p]))return;if(p.includes('.revisao'))return;if(p==='rabanete.toxicidade'&&kind(a)==='string'&&b===null)return;// Reversão autorizada na v172
if(/^[^.]+\.toxicidade$/.test(p)&&a===null&&typeof b==='string')return;// Aviso novo onde não havia nenhum (v176); perder um aviso continua a ser erro
if(/^[^.]+\.propagacao\.[a-z]+\.nota$/.test(p)&&a===null&&typeof b==='string'&&b.trim())return;// Nota de propagação nova onde não havia nenhuma (v184); perder uma nota continua a ser erro
// v182, com fonte direta: a poda da olaia passou de maio-junho para fevereiro-março; as notas novas têm de existir
if(/^olaia\.notas\.podas\.[56]$/.test(p)&&b===undefined){const n=data.plantas.find(x=>x.id==='olaia').notas.podas;if(typeof n['2']==='string'&&typeof n['3']==='string')return;}
// v182: o loendro ganhou uma poda em abril-maio; a poda anterior tem de continuar igual
if(p==='loendro.poda'&&a.length===1){if(!Array.isArray(b)||![1,2].includes(b.length)||JSON.stringify(b[b.length-1])!==JSON.stringify(a[0]))err.push(p+': a poda depois da floração desapareceu ou mudou');return;}
if(kind(a)!==kind(b)){err.push(`${p}: mudou de ${kind(a)} para ${kind(b)}`);return;}
if(typeof a==='string'&&a.trim()&&!b.trim()){err.push(p+': o texto ficou vazio');return;}
if(a&&typeof a==='object'){if(Array.isArray(a)){if(a.length!==b.length)err.push(`${p}: tamanho alterado`);else a.forEach((v,i)=>types(v,b[i],`${p}[${i}]`));}else for(const k of Object.keys(a))if(k!=='revisao'&&k!=='revisoes_anteriores')types(a[k],b[k],`${p}.${k}`);}}
for(const x of data.plantas){const prev=oldBy.get(x.id);if(prev)for(const k of Object.keys(prev))if(!['revisao','revisoes_anteriores'].includes(k))types(prev[k],x[k],`${x.id}.${k}`);
text(x.toxicidade,`${x.id}.toxicidade`,true,260);
for(const k of ['legal','adubacao','rega','solo','floracao','resistencia_geada','nota_variedade','nota_sardoura'])if(k in x)text(x[k],`${x.id}.${k}`,true);
for(const [k,notes] of Object.entries(x.notas||{}))for(const [month,s] of Object.entries(notes||{}))text(s,`${x.id}.notas.${k}.${month}`,true);
for(const [i,z] of (x.poda||[]).entries())text(z.tipo,`${x.id}.poda.${i}.tipo`);
for(const [i,z] of (x.divisao||[]).entries())text(z.metodo,`${x.id}.divisao.${i}.metodo`);
for(const [k,z] of Object.entries(x.propagacao||{}))if(z&&'nota'in z)text(z.nota,`${x.id}.propagacao.${k}.nota`,true);
if(x.plantacao&&'o_que'in x.plantacao)text(x.plantacao.o_que,`${x.id}.plantacao.o_que`,true);
if(x.sementeira&&'nota'in x.sementeira)text(x.sementeira.nota,`${x.id}.sementeira.nota`);
for(const [key,r] of Object.entries(x.revisao||{}))if(r&&Array.isArray(r.fontes)){const seen=new Set();for(const f of r.fontes){const k=f.url||f.ficheiro;if(seen.has(k))err.push(`${x.id}.revisao.${key}: fonte duplicada ${k}`);seen.add(k);}}
}
const treatments=JSON.parse(fs.readFileSync(path.join(root,'tratamentos.json'),'utf8'));
for(const [i,g] of treatments.tratamentos.entries())for(const [j,z] of g.intervencoes.entries())text(z.texto,`tratamentos.${i}.intervencoes.${j}.texto`);
const calendar=JSON.parse(fs.readFileSync(path.join(root,'calendario.json'),'utf8'));
for(const [i,z] of calendar.tarefas.entries()){text(z.nome,`calendario.${i}.nome`);text(z.texto,`calendario.${i}.texto`);}
if(err.length){console.error(`FALHA: ${err.length} problemas em ${total} textos:\n${err.slice(0,100).join('\n')}`);process.exit(1);}
console.log(`Validação OK: ${total} textos; tipos coerentes com a v171 publicada (exceção fundamentada: rabanete).`);
