const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os'),assert=require('assert/strict');
const root=path.join(__dirname,'..');process.chdir(root);const {generate,hash,m}=require('./gerar-fichas-v173.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',`${commit}:${file}`],{encoding:'utf8',maxBuffer:10000000});
const live=fs.readFileSync('plantas.json','utf8'),base=hash(live)===m.base_sha256?live:(process.env.AGENDA_V173_BASE?fs.readFileSync(process.env.AGENDA_V173_BASE,'utf8'):show('e0b39ea','plantas.json'));
const out=generate(base),old=JSON.parse(base),p=JSON.parse(out);
if(process.argv.includes('--aplicar')){assert.equal(hash(live),m.base_sha256,'--aplicar exige v172 como base');fs.writeFileSync('plantas.json',out);}
if(process.argv.includes('--verificar'))assert.equal(hash(fs.readFileSync('plantas.json','utf8')),m.output_sha256);
const undo=structuredClone(p),by=new Map(undo.plantas.map(x=>[x.id,x]));for(const a of m.alteracoes){let z=by.get(a.id),ks=a.campo.split('.');for(const k of ks.slice(0,-1))z=z[k];z[ks.at(-1)]=structuredClone(a.antes);}assert.deepEqual(undo,old,'Alterações não autorizadas');
assert.equal(m.registos_tipo_corrigidos.length,17);for(const id of m.registos_tipo_corrigidos){const b=old.plantas.find(x=>x.id===id),a=p.plantas.find(x=>x.id===id);assert(Array.isArray(b.toxicidade));assert.equal(a.toxicidade,b.toxicidade[0]);}
const v=path.join(root,'revisao/validar-textos-visiveis-v173.cjs'),pub=process.env.AGENDA_V173_PUBLICADA;
const outFile=path.join(os.tmpdir(),`agenda-v173-${process.pid}.json`),badFile=path.join(os.tmpdir(),`agenda-v172-${process.pid}.json`);
try{fs.writeFileSync(outFile,out);fs.writeFileSync(badFile,base);for(const [file,shouldPass] of [[badFile,false],[outFile,true]]){const r=cp.spawnSync(process.execPath,[v,file,...(pub?[pub]:[])],{encoding:'utf8'});assert.equal(r.status===0,shouldPass,`Validação ${file}: ${r.stdout} ${r.stderr}`);if(!shouldPass)assert(r.stderr.includes('toxicidade'),'A regressão de 17 tipos deve ser identificada');}console.log('Prova: v172 REPROVADA; v173 APROVADA.');}finally{fs.rmSync(outFile,{force:true});fs.rmSync(badFile,{force:true});}
const historicalSw=show('fd24c8e','sw.js');
assert(historicalSw.includes('agenda-v173'));
if(hash(live)!==m.output_sha256)assert.equal(hash(show('fd24c8e','plantas.json')),m.output_sha256,'OUTPUT histórico da v173');
console.log(`Teste v173 OK; ${m.alteracoes.length} alterações, 17 avisos convertidos para texto.`);
