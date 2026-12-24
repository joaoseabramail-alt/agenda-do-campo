const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const m=require('./alteracoes-v183.json');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:20_000_000});
const apply=process.argv.includes('--aplicar'),verify=process.argv.includes('--verificar'),manifestOnly=process.argv.includes('--manifest-only');
assert.equal(m.versao,'v183');assert.equal(m.base_commit,'c5c6f4f');assert.equal(m.cache,'agenda-v183');
assert.equal(m.alteracoes.length,12);assert.equal(new Set(m.alteracoes.map(a=>a.nome)).size,12);
assert.equal(m.base_sha256,'9f6498b32ff620a127600e330cc7a3800533e69cc8ae77ecd555e6e6b3d2c6de');
assert.deepEqual(m.inalteradas,['Suculentas','Sorveira','Ulmeiro']);
assert.deepEqual(m.contagem_divisao_antes,[7,9,8,6,1,6,6,5,3,3,10,7]);
assert.deepEqual(m.contagem_divisao_depois,m.contagem_divisao_antes);
for(const a of m.alteracoes){
 assert(a.nome&&a.nome_cientifico);assert.equal(typeof a.metodo_antes,'string');assert.equal(typeof a.metodo_depois,'string');
 assert(!a.metodo_depois.endsWith('.'),'Ponto final na divisão: '+a.nome);
 assert.deepEqual(a.meses_depois,a.meses_antes,'Meses não autorizados: '+a.nome);
 assert.deepEqual(a.fonte.sustenta,a.nome==='Espargo'?['texto']:['texto','tecnica'],'Âmbito da fonte: '+a.nome);assert(a.fonte.sustenta.every(x=>a.alcance_depois.verificado.includes(x)));assert(a.fonte.url.startsWith('https://'));
 assert(a.frase_sustento.length>12&&a.nota.length>15);
 assert.equal(a.metodo_depois,a.metodo_antes,'Método não autorizado: '+a.nome);
 assert.deepEqual(a.alcance_depois.verificado,a.nome==='Espargo'?['texto']:['texto','tecnica']);
 assert.deepEqual(a.alcance_depois.por_rever,a.nome==='Espargo'?['meses','tecnica']:['meses']);
}
assert(m.loendro_nota_10_antes.includes('Use luvas: seiva tóxica')&&m.loendro_nota_10_antes.includes('Não queime'));
assert(m.loendro_acrescentar_10.includes('Em outubro, só se a floração já acabou e sem cortes fortes'));
if(manifestOnly){console.log('Teste v183 OK: manifesto real, 12 revisões, 3 provisórias mantidas; loendro e 12 meses protegidos');process.exit(0)}
assert(!(apply&&verify),'Escolher só uma opção: --aplicar ou --verificar');
if(!apply)assert.match(m.output_sha256,/^[a-f0-9]{64}$/,'Preencher output_sha256 após --aplicar');
else assert(m.output_sha256===null||/^[a-f0-9]{64}$/.test(m.output_sha256));
const local=fs.readFileSync('plantas.json','utf8'),localSha=sha(local);
const base=localSha===m.base_sha256?local:(process.env.AGENDA_V183_BASE?fs.readFileSync(process.env.AGENDA_V183_BASE,'utf8'):show('c5c6f4f','plantas.json'));
assert.equal(sha(base),m.base_sha256,'BASE deve ser plantas.json integral do commit c5c6f4f');
const old=JSON.parse(base),next=JSON.parse(base);assert.equal(old.plantas.length,161);
const count=plants=>{let a=Array(12).fill(0);for(const p of plants)for(const n of new Set((p.divisao||[]).flatMap(d=>d.meses||[])))a[n-1]++;return a;};
assert.deepEqual(count(old.plantas),m.contagem_divisao_antes,'Contagens da base divergentes');
for(const a of m.alteracoes){
 const p=next.plantas.find(x=>x.nome===a.nome);assert(p,'Planta não encontrada: '+a.nome);
 assert.equal(p.nome_cientifico,a.nome_cientifico,'Identificação divergente: '+a.nome);
 assert.equal(p.revisao.divisao.estado,'provisorio','Estado inicial diferente: '+a.nome);
 assert.equal(p.divisao.length,1,'Tamanho da divisão inesperado: '+a.nome);
 assert.equal(p.divisao[0].metodo,a.metodo_antes,'Método de origem divergente: '+a.nome);
 assert.deepEqual(p.divisao[0].meses,a.meses_antes,'Meses de origem divergentes: '+a.nome);
 p.divisao[0].metodo=a.metodo_depois;
 const r=p.revisao.divisao;r.estado='parcial';r.data_revisao='2026-12-24';
 r.alcance=structuredClone(a.alcance_depois);
 const same=r.fontes.find(f=>f.url===a.fonte.url);
 if(same){for(const claim of a.alcance_depois.verificado)if(!same.sustenta.includes(claim))same.sustenta.push(claim);}
 else r.fontes.push(structuredClone(a.fonte));
 r.nota=a.nota;
 assert.equal(r.fontes.length,new Set(r.fontes.map(f=>f.url)).size,'Fonte duplicada: '+a.nome);
 assert(r.fontes.some(f=>f.url===a.fonte.url));
}
const oleander=next.plantas.find(x=>x.nome==='Loendro');
assert.equal(oleander.notas.podas['10'],m.loendro_nota_10_antes,'Nota original loendro.10 não coincide');
oleander.notas.podas['10']+=m.loendro_acrescentar_10;
assert.deepEqual(count(next.plantas),m.contagem_divisao_depois,'Contagens finais divergentes');
function strip(p){let a=structuredClone(p);delete a.divisao;delete a.revisao.divisao;if(a.nome==='Loendro')delete a.notas.podas['10'];return a;}
let changed=0;
for(let i=0;i<old.plantas.length;i++){
 const a=old.plantas[i],b=next.plantas[i],target=m.alteracoes.find(x=>x.nome===a.nome);
 assert.deepEqual(strip(a),strip(b),'Campo não autorizado: '+a.nome);
 if(target){changed++;assert.equal(b.revisao.divisao.estado,'parcial');assert.deepEqual(b.divisao[0].meses,a.divisao[0].meses);assert.equal(b.divisao.length,a.divisao.length);}
 else if(a.nome!=='Loendro')assert.deepEqual(a,b,'Ficha não autorizada: '+a.nome);
}
assert.equal(changed,12);
for(const n of m.inalteradas)assert.deepEqual(old.plantas.find(x=>x.nome===n),next.plantas.find(x=>x.nome===n),'Provisório indevidamente alterado: '+n);
for(const [file,expected] of [['tratamentos.json',m.tratamentos_sha256],['calendario.json',m.calendario_sha256]]){
 const current=fs.readFileSync(file,'utf8');const historical=sha(current)===expected?current:show('c5c6f4f',file);
 assert.equal(sha(historical),expected,'Ficheiro histórico: '+file);
}
const output=JSON.stringify(next,null,1)+'\n';const finalSha=sha(output);
if(m.output_sha256!==null)assert.equal(finalSha,m.output_sha256,'SHA de saída divergente');
if(apply){assert.equal(localSha,m.base_sha256,'--aplicar só é permitido sobre a base c5c6f4f');fs.writeFileSync('plantas.json',output);}
if(verify){assert.equal(sha(fs.readFileSync('plantas.json','utf8')),m.output_sha256,'SHA do ficheiro atual divergente');assert(fs.readFileSync('sw.js','utf8').includes('agenda-v183'),'Cache v183 não atualizada');}
console.log(`Teste v183 OK: 12 revisões parciais, 3 provisórias intactas, nota loendro.10 acrescentada, meses/entradas inalterados`);
console.log('SHA-256 plantas.json: '+finalSha);
