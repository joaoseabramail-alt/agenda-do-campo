# Agenda do Campo — v181

Base: `eff0147` · Cache solicitada: `agenda-v181` (alteração manual de `sw.js`)

Apenas manifesto, teste e relatório no patch. Não alterar testes históricos, meses, tratamentos ou calendário.

## Antes/depois e fontes

### Macieira
**Antes:** Não mastigue nem triture sementes de maçã. Retire o caroço central ao preparar alimentos para crianças.
**Depois:** Não mastigue nem triture sementes de maçã. Retire o caroço central ao preparar alimentos para crianças. Em cães, gatos e cavalos, caules, folhas e sementes podem libertar cianeto, sobretudo quando murcham. Afaste-os dos animais.
**Fontes:** https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/apple; https://www.merckvetmanual.com/toxicology/poisonous-plants/houseplants-and-ornamentals-toxic-to-animals

### Feijão
**Antes:** Não coma feijões crus: coza-os adequadamente antes de consumir.
**Depois:** Não coma feijões crus ou mal cozidos: podem causar náuseas, vómitos e diarreia intensos. Para feijões secos, demolhe pelo menos 5 horas e ferva em água nova durante pelo menos 30 minutos. Não use panela de cozedura lenta.
**Fontes:** https://plants.ces.ncsu.edu/plants/phaseolus-vulgaris/; https://www.fda.gov/food/chemical-contaminants-pesticides/natural-toxins-food; https://www.fda.gov/food/foodborne-pathogens/bad-bug-book-second-edition

### Batata
**Antes:** Não consuma batatas verdes nem as folhas, caules ou frutos da batateira. Mantenha os tubérculos protegidos da luz.
**Depois:** Não consuma batatas verdes nem as folhas, caules ou frutos da batateira. Mantenha os tubérculos protegidos da luz. Não coma os rebentos. Afaste de animais folhas, rebentos e frutos verdes: contêm solanina e podem causar intoxicação grave.
**Fontes:** https://plants.ces.ncsu.edu/plants/solanum-tuberosum/; https://www.merckvetmanual.com/toxicology/poisonous-plants/range-plants-of-temperate-north-america

### Uva de mesa
**Antes:** Uvas e passas podem provocar lesão renal grave em cães. Não lhes dê frutos; se os ingerirem, contacte rapidamente o veterinário.
**Depois:** Uvas e passas podem provocar lesão renal grave em cães. Não lhes dê frutos; se os ingerirem, contacte rapidamente o veterinário. Em gatos e furões há apenas relatos anedóticos, sem casos publicados; por precaução, não lhes dê uvas nem passas.
**Fontes:** https://www.merckvetmanual.com/toxicology/food-hazards/grape-raisin-and-tamarind-vitis-spp-tamarindus-spp-toxicosis-in-dogs

### Videira (vinho)
**Antes:** Uvas e passas podem provocar lesão renal grave em cães. Não lhes dê frutos nem restos de vindima; contacte o veterinário se os ingerirem.
**Depois:** Uvas e passas podem provocar lesão renal grave em cães. Não lhes dê frutos nem restos de vindima; contacte o veterinário se os ingerirem. Em gatos e furões há apenas relatos anedóticos, sem casos publicados; por precaução, não lhes dê uvas nem passas.
**Fontes:** https://www.merckvetmanual.com/toxicology/food-hazards/grape-raisin-and-tamarind-vitis-spp-tamarindus-spp-toxicosis-in-dogs

## Avaliação sem alteração

- **Pereira (*Pyrus communis*):** não foi recuperada fonte toxicológica veterinária diretamente aplicável à espécie. O aviso humano das sementes permanece.
- **Marmeleiro (*Cydonia oblonga*):** a fonte RHS existente é sobre pessoas; não extrapolar a animais.
- **Nespereira (*Eriobotrya japonica*):** sem fonte direta veterinária suficiente para acrescentar animais.
- **Pilriteiro (*Crataegus monogyna*):** a ASPCA classifica *Crataegus species* como não tóxico para cães, gatos e cavalos (https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/hawthorn). Não converter isso num aviso de intoxicação; o risco de sementes para pessoas existente mantém-se.

## Notas de interpretação

- **Uvas:** a Merck descreve lesão renal comprovada em cães; para gatos e furões refere relatos anedóticos sem casos publicados. O aviso conserva esse grau de incerteza.
- **Feijão:** FDA indica demolha ≥5 horas e fervura em água nova ≥30 minutos para feijões secos, desencorajando panelas de cozedura lenta. A NC State documenta sintomas com feijões crus ou mal cozidos, sobretudo variedades encarnadas.
- **Batata:** NC State documenta solanina em rebentos, folhas, caules, frutos e tubérculos verdes. Merck refere *Solanum* spp., incluindo batata, e risco veterinário em animais.

## Aplicação

```bash
git apply --check agenda-v181-compact.patch
git apply agenda-v181-compact.patch
node revisao/testar-fichas-v181.cjs --aplicar
# Copiar o SHA impresso para output_sha256 no manifesto
node revisao/testar-fichas-v181.cjs --verificar
```

Não alterar `sw.js` pelo patch; mudar manualmente cache para `agenda-v181`.
