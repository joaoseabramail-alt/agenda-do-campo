// v145 — full month coverage, existing advice/varieties preserved, no other mutations.
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const {sha,makePlants,makeTreatments,m}=require('./gerar-fichas-v145.cjs');
const show=(commit,file)=>cp.execFileSync('git',['show',commit+':'+file],{encoding:'utf8',maxBuffer:10000000});
const currentPlant=fs.readFileSync('plantas.json','utf8'),currentTreat=fs.readFileSync('tratamentos.json','utf8');
const basePlant=sha(currentPlant)===m.base_plant_sha256?currentPlant:(process.env.AGENDA_V145_BASE_PLANT?fs.readFileSync(process.env.AGENDA_V145_BASE_PLANT,'utf8'):show('4849c0c','plantas.json'));
const baseTreat=sha(currentTreat)===m.base_treat_sha256?currentTreat:(process.env.AGENDA_V145_BASE_TREAT?fs.readFileSync(process.env.AGENDA_V145_BASE_TREAT,'utf8'):show('4849c0c','tratamentos.json'));
const a=makePlants(basePlant),b=makeTreatments(baseTreat);
assert.equal(m.base,'4849c0c');assert.equal(m.cache,'agenda-v145');
if(process.argv.includes('--aplicar')){assert.equal(sha(currentPlant),m.base_plant_sha256);assert.equal(sha(currentTreat),m.base_treat_sha256);fs.writeFileSync('plantas.json',a);fs.writeFileSync('tratamentos.json',b);}
if(process.argv.includes('--verificar')){assert.equal(sha(currentPlant),m.output_plant_sha256);assert.equal(sha(currentTreat),m.output_treat_sha256);}
const old=JSON.parse(basePlant),now=JSON.parse(a),ot=JSON.parse(baseTreat),nt=JSON.parse(b);
assert.equal(m.colheitas.length,20);assert.equal(m.tratamentos.length,1);
const map=new Map(old.plantas.map(p=>[p.id,p])),ids=new Set(m.colheitas.map(c=>c.id));assert.equal(ids.size,20);
let count=0;
for(const p of now.plantas){const prev=map.get(p.id);assert(prev);if(!ids.has(p.id)){assert.deepEqual(p,prev);continue;}
 const c=m.colheitas.find(x=>x.id===p.id);assert.deepEqual(p.colheita,c.meses);
 const normalized=structuredClone(p);normalized.notas.colheita=prev.notas?.colheita;normalized.revisao.colheita=prev.revisao.colheita;
 if(!Object.prototype.hasOwnProperty.call(prev.notas,'colheita'))delete normalized.notas.colheita;
 assert.deepEqual(normalized,prev,'Mutação adicional '+p.id);
 for(const month of c.meses){assert.equal(p.notas.colheita[String(month)],c.texto);assert(c.texto.length<=170);count++;}
 assert.equal(p.revisao.colheita.estado,prev.revisao.colheita.estado);assert.deepEqual(p.revisao.colheita.alcance.por_rever.includes('meses'),true);
}
assert.equal(count,77);
const expected=structuredClone(ot);for(const x of m.tratamentos)expected.tratamentos[x.i].intervencoes[x.j].texto=x.depois;
assert.deepEqual(nt,expected,'Alteração não autorizada em tratamentos');
for(const p of now.plantas){const q=map.get(p.id);assert.deepEqual(p.colheita,q.colheita);for(const k of ['plantar','plantacao','poda'])assert.deepEqual(p[k],q[k]);}
// index.html remains unchanged by the patch; tested by source equality during build.
if(sha(currentPlant)!==m.base_plant_sha256&&sha(currentPlant)!==m.output_plant_sha256){assert.equal(sha(show('a456a7b','plantas.json')),m.output_plant_sha256,'OUTPUT v145 publicado incorreto');assert.equal(sha(show('a456a7b','tratamentos.json')),m.output_treat_sha256,'Tratamentos v145 publicados incorretos');}
const sw=sha(currentPlant)===m.base_plant_sha256||sha(currentPlant)===m.output_plant_sha256?fs.readFileSync('sw.js','utf8'):show('a456a7b','sw.js');
assert(/const C=["']agenda-v145["']/.test(sw),'Cache v145 incorreta');
console.log('Teste v145 OK: 20 culturas, '+count+' notas mensais, 1 texto em quaresmeira, 0 meses/estados alterados.');
