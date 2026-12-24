# TOXICIDADE E TRATAMENTOS — v180

Base: `ee186bf`. Cache: `agenda-v180`. Não altera `calendario.json`, meses, outros avisos, outras intervenções, nem testes históricos.

## A — Lesmas e caracóis

**Alface, acelga e espinafre, intervenção 0.** Antes: conserva integralmente o texto atual começado por «Lesmas e caracóis: procure folhas roídas e rastos», incluindo medidas não químicas, SIFITO, intervalos de segurança, entrada de animais e polinizadores. Depois: acrescenta no final:

> Atenção: iscos para lesmas e caracóis podem intoxicar cães, gatos e outros animais, sobretudo se contiverem metaldeído. Impeça o acesso; se houver ingestão, contacte de imediato o veterinário.

Fonte direta: [Merck Veterinary Manual, Metaldehyde Poisoning in Animals](https://www.merckvetmanual.com/toxicology/metaldehyde-poisoning/metaldehyde-poisoning-in-animals). A fonte refere intoxicações em várias espécies e predominância em cães/gatos. O aviso **não recomenda iscos nem afirma autorização de qualquer produto**. Outras ocorrências de lesmas são exclusivamente monitorização, sem indicação de tratamento.

## B — Dois avisos sobre cavalos

**Azevinho**

Antes:
> Não coma as bagas. A ingestão pode causar vómitos e diarreia em pessoas, cães, gatos e cavalos. Afaste bagas e folhas dos animais.

Depois:
> Não coma as bagas. Em pessoas, cães e gatos, podem causar vómitos e diarreia; em cavalos, diarreia e abatimento, mas não vómitos. Afaste bagas e folhas dos animais.

Fontes: [ASPCA, English Holly](https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/english-holly); [Merck Veterinary Manual, Overview of Colic in Horses](https://www.merckvetmanual.com/digestive-system/colic-in-horses/overview-of-colic-in-horses). A ASPCA indica vómitos/diarreia/depressão sem distinguir adequadamente espécies; a Merck confirma que cavalos não vomitam. Conservar todas as partes vegetais e espécies protegidas.

**Sardinheira**

Antes:
> Folhas e outras partes de Pelargonium podem causar vómitos ou irritação em cães, gatos e cavalos. Impeça que os animais as mastiguem.

Depois:
> Folhas e outras partes de Pelargonium podem causar vómitos ou irritação em cães e gatos; em cavalos, perda de apetite, abatimento ou irritação. Impeça que os animais as mastiguem.

Fontes: [ASPCA, Geranium](https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/geranium) (vómitos, inapetência, depressão, dermatite; cães, gatos, cavalos); [Merck, fisiologia equina](https://www.merckvetmanual.com/digestive-system/colic-in-horses/overview-of-colic-in-horses). Não atribui vómitos a cavalos.

## C — Estrume, composto e chorume

Auditoria de `plantas.json` e `calendario.json`: não identifiquei instrução que autorize **estrume fresco ou chorume** em culturas alimentares consumidas cruas. Cenoura já diz «Evite estrume fresco»; alface, acelga, espinafre e outras hortícolas indicam «composto bem curtido». A tarefa geral «Fruteiras · cuidados na plantação» diz para não encostar estrume fresco às raízes. «Composto» sem indicação de curtimenta aparece como cobertura em algumas fruteiras, não como autorização de estrume cru.

Fonte oficial de contexto: [FDA — FSMA Produce Safety Rule](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-produce-safety) e [USDA — Soil Building: Manures & Composts](https://www.ams.usda.gov/grades-standards/soil-building-manures-composts). Referências sobre intervalos de 120/90 dias são normas dos EUA e **não** foram transpostas como obrigação legal portuguesa. **Nenhuma alteração neste tema.**

## Execução

1. `git apply --check agenda-v180-compact.patch && git apply agenda-v180-compact.patch` sobre `ee186bf`.
2. `node revisao/testar-fichas-v180.cjs --manifest-only` verifica o manifesto.
3. `node revisao/testar-fichas-v180.cjs --aplicar` gera `plantas.json` e `tratamentos.json` e imprime os SHA-256 reais.
4. Preencha `output_sha256` no manifesto com `{"plantas.json":"...","tratamentos.json":"..."}` e execute `node revisao/testar-fichas-v180.cjs --verificar`, seguidos dos testes globais.

O manifesto contém `output_sha256: null` até à geração na árvore completa. O script **recusa `null` em modo `--verificar`**, e só permite produzir dados com `--aplicar`.
