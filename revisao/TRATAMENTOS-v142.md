# Tratamentos v142 — monitorização sem ocultação de problemas

**Base:** e24ddb4 · **Cache:** agenda-v142 · **Data de consulta:** 2026-12-22

## Critério

A função `lista` oculta os nomes automáticos dos problemas quando existe uma intervenção `monitorizacao` no mês. O teste v142 verifica o texto composto por todas as intervenções do mês e, só quando não há monitorização, pela lista automática de problemas. Preserva as 131 intervenções da v141.

A presença de um problema na lista significa **vigiar**, não diagnosticar nem tratar. Não há produtos ou doses. A fonte pode confirmar o tipo de sintoma sem confirmar a época no concelho de Castelo de Paiva.

## Intervenções acrescentadas

| Grupo | Meses | Instrução | Evidência |
|---|---|---|---|
| Pinheiro-manso e pinheiro-bravo | 3, 4 | Processionária: de janeiro a abril podem descer lagartas dos pinheiros para o solo. Têm pelos urticantes: não toque; afaste crianças e animais. Peça ajuda especializada para intervir. | parcial; dgs |
| Pinheiro-manso e pinheiro-bravo | 5, 11 | Processionária: observe ninhos e lagartas à distância; os pelos são urticantes. Não toque nem tente remover; afaste crianças e animais e recorra a assistência especializada. A descida não é indicada para estes meses. | parcial; dgs |
| Citrinos | 3 | Mineira: nas folhas novas, procure galerias sinuosas. Afídeos: veja colónias nos rebentos tenros e auxiliares. Evite podas severas que provoquem muita rebentação. | parcial; mineira, afideos |
| Citrinos | 4, 5 | Mineira: veja galerias nas folhas novas. Cochonilha: procure escamas nas folhas e ramos, melada e auxiliares; elimine focos pequenos quando possível. | parcial; mineira, cochonilha |
| Citrinos | 6 | Cochonilha: observe folhas e ramos, especialmente o verso das folhas; procure escamas, melada e auxiliares. Evite intervir por rotina. | parcial; cochonilha |
| Citrinos | 7, 8, 9 | Afídeos: procure colónias nos rebentos novos e verifique auxiliares. Cochonilha: observe escamas nas folhas e ramos; remova focos pequenos se possível. | parcial; afideos, cochonilha |
| Citrinos | 10, 11 | Mineira: procure galerias em folhas novas, se houver rebentação. Afídeos: observe rebentos tenros. Cochonilha: procure escamas e melada; preserve os auxiliares. | parcial; mineira, afideos, cochonilha |
| Castanheiro | 4, 5, 6 | Tinta: observe declínio, amarelecimento e sinais suspeitos no colo, sobretudo em solos húmidos. Cancro: procure lesões e ramos secos; limpe as ferramentas antes de passar a árvores sãs. | parcial; cast_tinta, cast_cancro |
| Ameixeira e damasqueiro | 7, 8 | Moniliose: vigie flores murchas e frutos castanhos ou mumificados; retire frutos afetados. Afídeos: veja colónias e folhas enroladas nos rebentos, se existirem. | parcial; moniliose |
| Ameixeira e damasqueiro | 5, 6 | Moniliose: procure flores e rebentos murchos e, quando houver fruto, manchas de podridão castanha e frutos mumificados. Retire o material afetado. | parcial; moniliose |
| Nogueira | 7, 8, 9 | Bacteriose: procure pequenas manchas angulosas castanhas nas folhas e lesões nos frutos. Antracnose: veja manchas que se alargam após chuva; retire folhas e frutos afetados. | parcial; noz |
| Feijoa | 4, 5, 6, 7, 8, 9, 10 | Cochonilha: veja escamas em folhas e ramos, sobretudo no verso. Manchas foliares: observe forma e evolução; podem ter várias causas. Limpe focos ligeiros e peça diagnóstico se agravarem. | provisorio; feijoa, feijoa_mancha, feijoa_revisao |
| Fava, ervilha e feijão | 3, 4, 5 | Ferrugem: na fava e ervilha, procure pústulas castanhas nas folhas; no feijão, o agente é diferente. Observe após períodos húmidos e retire folhas muito afetadas sem espalhar restos. | parcial; fava, feijao |
| Sobreiro | 4, 5, 6, 7, 8, 9 | Phytophthora: vigie folhas a amarelecer ou secar, copa rala e declínio do sobreiro; os sinais não confirmam a causa. Evite encharcar e limpe terra de botas e ferramentas antes de mudar de parcela. | parcial; sobreiro, biosseg |
| Amieiro | 3, 4, 5, 6, 7, 8, 9, 10 | Phytophthora: observe escorrências escuras no tronco, copa rala e ramos secos, sobretudo junto à água. Não transporte lama; limpe terra de botas e ferramentas antes de passar a outro local. | parcial; amieiro, biosseg |

## Reservas documentais

- **Processionária:** a DGS situa as procissões de descida entre janeiro e abril, de acordo com região e clima. Maio e novembro são apenas meses de vigilância/evitação de contacto neste calendário; não afirmar descida nesses meses.
- **Feijoa:** cochonilhas são documentadas especificamente para esta espécie. «Manchas foliares» descreve um sintoma, não um diagnóstico de agente; a nota fica **provisória**. A informação vem de fontes estrangeiras, não de um aviso fitossanitário de Sardoura.
- **Fava/ervilha/feijão:** ferrugem da fava (*Uromyces viciae-fabae*) difere da ferrugem de *Phaseolus* (*U. appendiculatus*); a observação não comprova infeção em cada cultura.
- **Sobreiro/amieiro:** *P. cinnamomi* e *P. alni* não são o mesmo agente; a recomendação transversal de limpeza de botas e ferramentas é uma medida geral de biossegurança florestal.
- **Castanheiro:** sintomas de tinta/cancro não constituem diagnóstico definitivo; deve obter-se avaliação técnica quando necessário.

## Contagens

- Intervenções totais: **131 → 146** (+15).
- Meses-grupo com monitorização: **323 → 348**.
- Contagens mensais anteriores: `[20, 31, 47, 62, 77, 79, 67, 60, 54, 40, 28, 20]`.
- Contagens mensais novas: `[20, 31, 51, 69, 85, 85, 73, 66, 59, 43, 30, 20]`.
- Variações mensais: `[0, 0, 4, 7, 8, 6, 6, 6, 5, 3, 2, 0]`.
- Meses-grupo sem qualquer intervenção visível: **76 → 53**.
- Contagens de tratamentos indicadas pelo Chromium na v141: `[22,34,56,74,88,89,81,74,67,52,32,22]`.
- Projeção para Chromium v142, somando as intervenções acrescentadas: `[22, 34, 60, 81, 96, 95, 87, 80, 72, 55, 34, 22]` (por confirmar no navegador).
- `vigiar`, restantes intervenções, `plantas.json` e `index.html`: inalterados.

## Fontes abertas nesta ronda

- **UC IPM — Aphids, Citrus** — Damage; Management: afídeos nos rebentos jovens, auxiliares e acompanhamento. https://ipm.ucanr.edu/agriculture/citrus/aphids/
- **Forest Research — Phytophthora disease of alder (Phytophthora alni)** — Susceptible species; Symptoms; Spread: Phytophthora em Alnus glutinosa. https://www.forestresearch.gov.uk/tools-and-resources/pests-and-diseases/database/phytophthora-disease-of-alder-phytophthora-alni
- **Forest Research — Phytophthora manual — 3. Biosecurity measures** — Best practice: limpar terra e restos vegetais de botas, ferramentas e equipamentos. https://www.forestresearch.gov.uk/tools-and-resources/pests-and-diseases/database/ramorum-disease-phytophthora-ramorum/phytophthora-manual-3-biosecurity-measures
- **INIAV — Cancro do Castanheiro: Cryphonectria parasitica** — Sinais e sintomas; Disseminação; Controlo: cancro em tronco e ramos, higiene das ferramentas. https://www.iniav.pt/images/publicacoes/2021/Cancro_do_Castanheiro__folheto_tecnico.pdf
- **Florestas.pt — Pragas e doenças na floresta portuguesa: o que são e como atuam os seus agentes?** — Doenças das árvores: doença da tinta de castanheiros e carvalhos. https://florestas.pt/conhecer/pragas-e-doencas-na-floresta-portuguesa-o-que-sao-e-como-atuam-os-seus-agentes/
- **RHS — Soft scale** — Symptoms; Management: escamas em folhas e caules, melada e predadores. https://www.rhs.org.uk/biodiversity/soft-scale
- **DGS — A processionária ou lagarta do pinheiro** — p. 1: pelos urticantes e procissões de janeiro a abril; p. 3: risco para animais. https://www.dgs.pt/ficheiros-dos-microsites/norte/processionaria-latgarta-do-pinheiro-pdf.aspx
- **RHS — Broad bean rust** — Quick facts; Symptoms; Biology: ferrugem de fava e de algumas leguminosas. https://www.rhs.org.uk/disease/broad-bean-rust
- **RHS — Runner and French bean rust** — Biology: Uromyces appendiculatus em Phaseolus, distinto da ferrugem da fava. https://www.rhs.org.uk/disease/runner-and-french-bean-rust
- **Tharfield Nursery — Feijoa** — Pests and diseases: scale insects e outras pragas de feijoa. https://tharfield.co.nz/crop.php?fruitid=19_Feijoa
- **Tui Garden — What causes the spots on my feijoa trees?** — Resposta técnica: manchas foliares podem ter mais do que uma causa; observar cochonilhas. https://tuigarden.co.nz/garden-questions/what-causes-the-spots-on-my-feijoa-trees/
- **Agronomy — Multifunctional Role of Acca sellowiana from Farm Management to Postharvest Life: A Review** — Secção sobre pragas: cochonilhas e outras pragas documentadas para a feijoa. https://www.mdpi.com/2073-4395/12/8/1802
- **UC IPM — Citrus Leafminer** — Identification and Monitoring: galerias nas folhas tenras; árvores jovens e novas rebentações. https://ipm.ucanr.edu/agriculture/citrus/citrus-leafminer/
- **RHS — Brown rot** — Symptoms; Non chemical control: mumificação e remoção de frutos. https://www.rhs.org.uk/disease/brown-rot
- **RHS — Walnut leaf blotch** — Symptoms; Other symptoms on walnut leaves; Non-chemical control: antracnose e bacteriose. https://www.rhs.org.uk/disease/walnut-leaf-blotch
- **Florestas.pt — Quais as principais pragas e doenças do sobreiro?** — Doenças do sobreiro: Phytophthora cinnamomi, deterioração de raízes e declínio. https://florestas.pt/saiba-mais/quais-as-principais-pragas-e-doencas-do-sobreiro/
