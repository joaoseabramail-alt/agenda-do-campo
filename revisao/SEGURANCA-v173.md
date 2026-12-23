# Agenda do Campo — v173: integridade de tipos e fontes

**BASE:** `e0b39ea` (v172 local, ainda não publicada). **Cache:** `agenda-v173`.

## 1. Prova do problema e da correção

A comparação utiliza como referência publicada `56bf106` (v171). O teste de tipos reprova a v172 porque 17 campos `toxicidade` passaram indevidamente de `string` para `array`. Depois da correção todos os 17 são `string` e conservam exatamente o primeiro elemento da lista anterior.

Exceção histórica explícita: `rabanete.toxicidade` foi alterado de texto para `null` na v172, por falta de fonte específica para *Raphanus sativus*, e conserva essa reversão autorizada.

Execução local do teste `revisao/testar-fichas-v173.cjs`:

```text
Prova: v172 REPROVADA; v173 APROVADA.
Teste v173 OK; 71 alterações, 17 avisos convertidos para texto.
Validação de 2808 textos visíveis OK.
```

## 2. Os 17 campos de toxicidade (antes e depois)

### Amendoeira — `amendoeira`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não coma amêndoas amargas nem as use cruas: podem libertar cianeto. Afaste de cabras, ovelhas, bovinos e cavalos ramos cortados e folhas murchas.

**Elementos indevidamente mostrados:** ['Reposta prudência quanto às amêndoas amargas cruas; não afirmada segurança de preparação doméstica.', 'merck']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não coma amêndoas amargas nem as use cruas: podem libertar cianeto. Afaste de cabras, ovelhas, bovinos e cavalos ramos cortados e folhas murchas.

### Damasqueiro — `damasqueiro`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não coma o interior do caroço do damasco: pode libertar cianeto; a polpa madura é comestível. Afaste ramos cortados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

**Elementos indevidamente mostrados:** ['Reposto motivo cianeto; mantida diferença polpa/caroço e animais.', 'merck']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não coma o interior do caroço do damasco: pode libertar cianeto; a polpa madura é comestível. Afaste ramos cortados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

### Nectarina — `nectarina`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não coma o interior do caroço: pode libertar cianeto. Retire o caroço antes de triturar o fruto. Afaste ramos cortados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

**Elementos indevidamente mostrados:** ['Reposto cianeto; mantida remoção antes de triturar.', 'merck']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não coma o interior do caroço: pode libertar cianeto. Retire o caroço antes de triturar o fruto. Afaste ramos cortados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

### Pessegueiro — `pessegueiro`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não coma o interior do caroço: pode libertar cianeto. Retire o caroço antes de triturar o fruto. Afaste ramos cortados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

**Elementos indevidamente mostrados:** ['Reposto cianeto; mantida remoção antes de triturar.', 'merck']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não coma o interior do caroço: pode libertar cianeto. Retire o caroço antes de triturar o fruto. Afaste ramos cortados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

### Azereiro — `azereiro`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não coma folhas nem sementes, nem use as folhas na cozinha: podem libertar cianeto. Afaste ramos podados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

**Elementos indevidamente mostrados:** ['Reposto cianeto; mantida proibição culinária e proteção do gado.', 'merck']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não coma folhas nem sementes, nem use as folhas na cozinha: podem libertar cianeto. Afaste ramos podados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

### Buxo — `buxo`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não ingira a planta: é tóxica para cães, gatos e cavalos; a seiva pode irritar a pele. Use luvas e afaste os restos de poda dos animais de pastoreio.

**Elementos indevidamente mostrados:** ['Fonte específica NC State substitui referência genérica CSU para sustentar toxicidade; preservadas luvas e seiva.', 'box']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não ingira a planta: é tóxica para cães, gatos e cavalos; a seiva pode irritar a pele. Use luvas e afaste os restos de poda dos animais de pastoreio.

### Hortênsia — `hortensia`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não ingira folhas nem flores: são tóxicas para cães, gatos e cavalos. A planta pode causar alergia na pele; use luvas. Afaste os restos de poda de animais.

**Elementos indevidamente mostrados:** ['Repostos cães, gatos, alergia cutânea e proteção dos restos; fonte veterinária ao nível do género/específica de outra hortênsia.', 'hydmac']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não ingira folhas nem flores: são tóxicas para cães, gatos e cavalos. A planta pode causar alergia na pele; use luvas. Afaste os restos de poda de animais.

### Hortênsia-folha-de-carvalho — `hortensia_carvalho`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não ingira folhas nem flores: são tóxicas para cães, gatos e cavalos. A planta pode causar alergia na pele; use luvas. Afaste os restos de poda de animais.

**Elementos indevidamente mostrados:** ['Repostos cães, gatos e risco cutâneo pré-existente; NC State confirma risco por ingestão para a espécie.', 'hydqu']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não ingira folhas nem flores: são tóxicas para cães, gatos e cavalos. A planta pode causar alergia na pele; use luvas. Afaste os restos de poda de animais.

### Loendro — `loendro`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Toda a planta é muito tóxica por ingestão, mesmo seca. Use luvas, não queime os ramos e não deixe folhas ou restos de poda ao alcance dos animais.

**Elementos indevidamente mostrados:** ['Reposto por ingestão; preservados luvas, não queime, animais e material seco.', None]

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Toda a planta é muito tóxica por ingestão, mesmo seca. Use luvas, não queime os ramos e não deixe folhas ou restos de poda ao alcance dos animais.

### Louro-cerejo — `louro_cerejo`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não coma folhas nem sementes nem as use na cozinha: podem libertar cianeto. Afaste ramos cortados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

**Elementos indevidamente mostrados:** ['Reposto cianeto; mantida proibição culinária e restos de poda.', 'merck']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não coma folhas nem sementes nem as use na cozinha: podem libertar cianeto. Afaste ramos cortados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

### Alho — `alho`

**Antes:** `array` com três elementos, o primeiro dos quais:

> O alho pode irritar a pele e é tóxico para cães e gatos. Grandes quantidades podem provocar anemia em animais de criação, sobretudo bovinos e porcos; evite dá-lo ao gado.

**Elementos indevidamente mostrados:** ['Reposto tóxico para cães/gatos; privilegiada suscetibilidade bovina e suína, sem chamar seguras a outras espécies.', 'allium']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> O alho pode irritar a pele e é tóxico para cães e gatos. Grandes quantidades podem provocar anemia em animais de criação, sobretudo bovinos e porcos; evite dá-lo ao gado.

### Alho-francês — `alho_frances`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não dê alho-francês a cães ou gatos, cru ou cozinhado. Evite fornecê-lo em grandes quantidades ao gado, sobretudo bovinos e porcos: pode causar anemia.

**Elementos indevidamente mostrados:** ['Mantidos cães/gatos, ingestão crua/cozinhada, anemia e consumo excessivo.', 'allium']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não dê alho-francês a cães ou gatos, cru ou cozinhado. Evite fornecê-lo em grandes quantidades ao gado, sobretudo bovinos e porcos: pode causar anemia.

### Cebola — `cebola`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Não dê cebola crua nem cozinhada a cães ou gatos. Grandes quantidades podem provocar anemia no gado, sobretudo bovinos e porcos; evite fornecê-la.

**Elementos indevidamente mostrados:** ['Mantidas cebola crua/cozinhada e anemia; explicitada maior suscetibilidade dos bovinos e porcos.', 'allium']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Não dê cebola crua nem cozinhada a cães ou gatos. Grandes quantidades podem provocar anemia no gado, sobretudo bovinos e porcos; evite fornecê-la.

### Teixo — `teixo`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Use luvas. Folhas, ramos e sementes são muito tóxicos por ingestão, mesmo secos. Não coma a semente dentro da polpa vermelha. Afaste a planta e os restos de crianças, animais e pastagens.

**Elementos indevidamente mostrados:** ['Repostos luvas e risco por ingestão; permanecem partes, animais, crianças, pastagens e frutos.', 'merck']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Use luvas. Folhas, ramos e sementes são muito tóxicos por ingestão, mesmo secos. Não coma a semente dentro da polpa vermelha. Afaste a planta e os restos de crianças, animais e pastagens.

### Ameixeira-de-jardim (mirabolano) — `ameixeira_jardim`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Confirme a espécie. A polpa madura é comestível; retire os caroços antes de fazer sumo. Não mastigue as sementes: podem libertar cianeto. Afaste ramos cortados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

**Elementos indevidamente mostrados:** ['Repostas identificação, sementes e remoção dos caroços antes do sumo.', 'merck']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Confirme a espécie. A polpa madura é comestível; retire os caroços antes de fazer sumo. Não mastigue as sementes: podem libertar cianeto. Afaste ramos cortados e folhas murchas de cabras, ovelhas, bovinos e cavalos.

### Alfeneiro-do-japão — `alfeneiro_japao`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Folhas e frutos são tóxicos por ingestão. Afaste-os de crianças e animais, incluindo cavalos. Não deixe restos de poda em pastagens.

**Elementos indevidamente mostrados:** ['Reposta expressão tóxicos, crianças, animais em geral e cavalos confirmados em Ligustrum spp.', 'lig']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Folhas e frutos são tóxicos por ingestão. Afaste-os de crianças e animais, incluindo cavalos. Não deixe restos de poda em pastagens.

### Marmeleiro-do-japão — `marmeleiro_japao`

**Antes:** `array` com três elementos, o primeiro dos quais:

> Use frutos maduros de planta identificada, cozinhados; crus são duros, ácidos e adstringentes. Retire as sementes: podem libertar cianeto. Use luvas nos ramos com espinhos e afaste os restos do gado.

**Elementos indevidamente mostrados:** ['Reposto Chaenomeles spp. na tabela de cianeto, sem retirar identificação, cozedura, sementes ou espinhos.', 'merck']

**Depois:** `string` (texto abaixo, sem qualquer alteração de palavras):

> Use frutos maduros de planta identificada, cozinhados; crus são duros, ácidos e adstringentes. Retire as sementes: podem libertar cianeto. Use luvas nos ramos com espinhos e afaste os restos do gado.

## 3. Alterações de fontes e de revisão

- **Teixo:** removida a referência incorreta à página Merck sobre cianeto; mantidas as fontes específicas sobre *Taxus*.
- **Buxo:** removida a fonte genérica Colorado State e fundidas as duas entradas da ficha específica *Buxus sempervirens* da NC State.
- **Hortênsia (*H. macrophylla*):** fundidas referências repetidas da RHS; acrescentada a ASPCA para identificar a classificação veterinária em *H. arborescens* (outro membro do mesmo género), sem a apresentar como ensaio da espécie da ficha.
- **Hortênsia-folha-de-carvalho (*H. quercifolia*):** conservada a NC State para a espécie; acrescentada a ASPCA explicitamente identificada como fonte de outra espécie do género para cães, gatos e cavalos.
- **Todas as 161 fichas:** entradas com o mesmo URL na mesma revisão foram fundidas, preservando as secções e a cobertura documental; não são agregadas fontes entre plantas distintas.
- **Notas de revisão:** removidas expressões de processo editorial (`Reposto`, `Reposta`, etc.) e a pontuação defeituosa `spp..`, substituídas por notas de alcance taxonómico.

### Fontes fundidas

| Planta | Campo | Endereço e secções conservadas |
|---|---|---|
| ameixeira | colheita | https://www.rhs.org.uk/fruit/fruit-trees/harvesting — Ripeness and harvesting  /  How to do it / Ripeness |
| amendoeira | toxicidade | https://www.merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals — Plants in Etiology of Cyanide Poisoning; Prunus spp.; wilting, freezing, crushing  /  Plants in Etiology of Cyanide Poisoning — table; Plant cyanogenesis in response to environmental stressors |
| cerejeira | colheita | https://www.rhs.org.uk/fruit/fruit-trees/harvesting — Ripeness and harvesting  /  How to do it / Ripeness |
| damasqueiro | poda | https://www.rhs.org.uk/fruit/apricots/grow-your-own — Pruning and Training |
| damasqueiro | toxicidade | https://www.merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals — Plants in Etiology of Cyanide Poisoning; Prunus spp.; wilting, freezing, crushing  /  Plants in Etiology of Cyanide Poisoning — table; Plant cyanogenesis in response to environmental stressors |
| macieira | colheita | https://www.rhs.org.uk/fruit/fruit-trees/harvesting — Ripeness and harvesting  /  How to do it / Ripeness |
| nectarina | toxicidade | https://www.merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals — Plants in Etiology of Cyanide Poisoning; Prunus spp.; wilting, freezing, crushing  /  Plants in Etiology of Cyanide Poisoning — table; Plant cyanogenesis in response to environmental stressors |
| pereira | colheita | https://www.rhs.org.uk/fruit/fruit-trees/harvesting — Ripeness and harvesting  /  How to do it / Ripeness |
| pessegueiro | colheita | https://www.rhs.org.uk/fruit/fruit-trees/harvesting — Ripeness and harvesting  /  How to do it / Ripeness |
| pessegueiro | toxicidade | https://www.merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals — Plants in Etiology of Cyanide Poisoning; Prunus spp.; wilting, freezing, crushing  /  Plants in Etiology of Cyanide Poisoning — table; Plant cyanogenesis in response to environmental stressors |
| morangueiro | poda | https://www.rhs.org.uk/fruit/strawberries/grow-your-own — After harvest: leaf removal for summer-fruiting cultivars; not perpetual ones  /  After harvesting |
| manjericao | poda | https://www.rhs.org.uk/herbs/basil/grow-your-own — How to grow basil — care  /  Harvesting; Pinching out |
| tomilho | poda | https://www.rhs.org.uk/herbs/thyme/grow-your-own — How to grow thyme — care  /  Pruning and Training |
| azereiro | toxicidade | https://www.merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals — Plants in Etiology of Cyanide Poisoning; Prunus spp.; wilting, freezing, crushing  /  Plants in Etiology of Cyanide Poisoning — table; Plant cyanogenesis in response to environmental stressors |
| magnolia_grandiflora | poda | https://www.rhs.org.uk/plants/magnolia/growing-guide — Evergreen magnolias: poda ligeira; livres na primavera; conduzidas em parede no verão  /  Pruning and Training |
| magnolia_grandiflora | poda | https://www.rhs.org.uk/plants/magnolia/growing-guide — Evergreen magnolias: poda ligeira; livres na primavera; conduzidas em parede no verão  /  Pruning and Training  /  Pruning and Training — Evergreen magnolias |
| magnolia_stellata | poda | https://www.rhs.org.uk/plants/types/trees/trees-shrubs-light-pruning — Grupo 1: magnólias caducas; poda leve e risco de sangramento  /  When to lightly prune |
| vidoeiro | poda | https://www.rhs.org.uk/plants/types/trees/trees-shrubs-light-pruning — Light pruning — Betula  /  When to lightly prune |
| vidoeiro | poda | https://www.rhs.org.uk/plants/types/trees/trees-shrubs-light-pruning — Light pruning — Betula  /  When to lightly prune  /  When to lightly prune — plants that bleed; Betula |
| buxo | toxicidade | https://plants.ces.ncsu.edu/plants/buxus-sempervirens/ — Toxicidade  /  Poison / Toxicity; Problem for Dogs, Cats and Horses |
| crisantemo | poda | https://www.rhs.org.uk/plants/chrysanthemum/growing-guide — Ongoing Care — Pinching out em início a meados do verão  /  Pinching out (stopping) |
| forsitia | poda | https://www.rhs.org.uk/plants/forsythia/growing-guide — How to grow forsythia — pruning  /  Pruning |
| hortensia | toxicidade | https://www.rhs.org.uk/plants/40792/hydrangea-macrophylla-h/details — Toxicidade e precauções  /  Toxicity / Potentially harmful |
| jasmim | poda | https://www.rhs.org.uk/plants/jasmine/growing-guide — How to grow jasmine — pruning  /  Pruning and Training |
| louro_cerejo | toxicidade | https://www.merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals — Plants in Etiology of Cyanide Poisoning; Prunus spp.; wilting, freezing, crushing  /  Plants in Etiology of Cyanide Poisoning — table; Plant cyanogenesis in response to environmental stressors |
| batata | colheita | https://www.rhs.org.uk/vegetables/potatoes/grow-your-own — Harvesting  /  Harvesting / Storing |
| tomate | poda | https://www.rhs.org.uk/vegetables/tomatoes/grow-your-own — Remove side shoots on cordon tomatoes, but retain on bush varieties  /  Cordons: removing side-shoots |
| ameixeira_jardim | toxicidade | https://www.merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals — Plants in Etiology of Cyanide Poisoning; Prunus spp.; wilting, freezing, crushing  /  Plants in Etiology of Cyanide Poisoning — table; Plant cyanogenesis in response to environmental stressors |
| goji | colheita | https://www.rhs.org.uk/fruit/goji-berries/grow-your-own — Harvesting; Propagation  /  Harvesting |
| marmeleiro_japao | colheita | https://www.rhs.org.uk/plants/3461/chaenomeles-japonica/details — Descrição e Potentially harmful  /  Botanical details / Potentially harmful |

## 4. Proteções permanentes

O novo `revisao/validar-textos-visiveis-v173.cjs` controla os tipos de `toxicidade` (`null` ou texto), notas mensais e gerais, poda, divisão, plantação, sementeira, rega, adubação, solo, floração, textos de intervenção e tarefas. Compara os tipos com a versão publicada `56bf106`, com a única exceção do rabanete.

Também rejeita avisos de toxicidade com mais de 260 caracteres, fontes duplicadas por URL na mesma revisão, `Reposto`/`Reposta`, chaves de fonte expostas, `,merck` e expressões de manifesto interno. A palavra **manifesto** quando designa o MADC legalmente obrigatório não é proibida: seria uma regressão de segurança.

O validador é chamado pelo teste v173 e permanentemente por `revisao/testar-revisao.cjs`. Para versões futuras deve manter-se fixada a comparação histórica à referência `56bf106` e documentar qualquer mudança de tipo intencional.

## 5. Integridade e contagens

- `plantas.json`: 161 fichas; 17 avisos convertidos de lista para texto, sem mudar uma palavra desses avisos.
- `tratamentos.json`: inalterado; 164 intervenções.
- `calendario.json`: inalterado; 22 tarefas.
- Meses, dificuldades e calendário de todas as categorias: inalterados.
- Revisões documentais por estado: 1241 parciais, 585 confirmadas, 546 provisórias, 42 suspensas, zero sem registo.
- Cache `agenda-v173`.

## 6. Limites

Os testes locais não substituem a bateria histórica do clone nem a inspeção offline em Chromium a 375 px. A prova de regressão foi feita com o JSON da v172 recebido, e a referência publicada da v171 disponibilizada no ambiente.
