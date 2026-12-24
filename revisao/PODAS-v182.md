# Agenda do Campo — v182-r2 | Revisão das podas provisórias

**Palavra de controlo: `v182-r2`**
Base `0ed6871` · cache `agenda-v182` · r2 substitui a v182 inicial, ainda não publicada.

**Âmbito do patch:** exclusivamente `revisao/alteracoes-v182.json`, `revisao/testar-fichas-v182.cjs`, `revisao/PODAS-v182.md`. Não contém `plantas.json`, tratamentos, calendário ou `sw.js`. Não altera testes anteriores.

## Antes/depois — Loendro (*Nerium oleander*)

**Antes (base 0ed6871):**
```json
[
  {
    "meses": [
      9,
      10
    ],
    "tipo": "Depois da floração; use luvas, a seiva é tóxica"
  }
]
```

**Depois (duas entradas):**
```json
[
  {
    "meses": [
      4,
      5
    ],
    "tipo": "Após passar o risco de geada, retirar ramos secos ou danificados pelo frio; use luvas, a seiva é tóxica"
  },
  {
    "meses": [
      9,
      10
    ],
    "tipo": "Depois da floração; use luvas, a seiva é tóxica"
  }
]
```

**Notas mensais:** setembro e outubro mantidos *byte a byte* na redação existente:
```json
{
  "9": "Após a floração, retire ramos secos pela base e encurte os longos até um ramo lateral. Use luvas: seiva tóxica. Não queime restos nem toque no rosto.",
  "10": "Após a floração, retire ramos secos pela base e encurte os longos até um ramo lateral. Use luvas: seiva tóxica. Não queime restos nem toque no rosto."
}
```

Abril e maio acrescentados (sem alterar setembro/outubro):
```json
{
  "4": "Depois do risco de geada, retire ramos mortos ou danificados pelo frio. Use luvas: seiva tóxica. Não queime restos nem toque no rosto.",
  "5": "Depois do risco de geada, retire ramos mortos ou danificados pelo frio. Use luvas: seiva tóxica. Não queime restos nem toque no rosto."
}
```

**Fontes e fundamento dos períodos:**
- **RHS, *Nerium oleander* e grupo 9:** poda ligeira na primavera, em meados ou no fim da estação. É o fundamento para a janela **abril–maio**, sempre depois do risco de geada. Fonte direta: https://www.rhs.org.uk/plants/98456/nerium-oleander-l/details/ ; grupo 9: https://www.rhs.org.uk/pruning/rhs-pruning-groups
- **NC State Extension, *Nerium oleander*:** “Prune back frost-damaged and dead branches once winter passes. Regular light pruning after flowering improves its shape.” A primeira frase sustenta **abril–maio** para madeira danificada pelo frio, *após* o inverno; a segunda sustenta a manutenção de **setembro–outubro** quando a floração termina nessa altura. https://plants.ces.ncsu.edu/plants/nerium-oleander/
- **Condição da NC State:** não podar depois do início do outono para não eliminar os botões florais seguintes. Por isso **outubro permanece um mês condicional no calendário existente**, não é uma recomendação de corte tardio. Preservam-se as precauções de luvas, seiva tóxica, não queimar restos e não tocar no rosto.

**Estado da revisão:** `parcial`; `alcance.verificado` contém técnica, `alcance.por_rever` conserva meses para validação fenológica em Sardoura. A nota deixa expresso que setembro–outubro **não foi substituído**.

## Antes/depois — Olaia (*Cercis siliquastrum*)

**Antes (base 0ed6871):**
```json
[
  {
    "meses": [
      5,
      6
    ],
    "tipo": "Depois da floração, poda leve de forma"
  }
]
```

**Depois:**
```json
[
  {
    "meses": [
      2,
      3
    ],
    "tipo": "No fim do inverno, apenas limpeza de ramos secos, cruzados ou danificados"
  }
]
```

A r2 conserva **fevereiro–março**, altera apenas as notas dos meses 2 e 3:
```json
{
  "2": "No fim do inverno, retire só ramos secos, cruzados ou danificados pela base ou até um ramo lateral. Pode já haver botões de flor: corte apenas o necessário. Evite podar com geada e não faça cortes grandes.",
  "3": "No fim do inverno ou início da primavera, retire só ramos secos, cruzados ou danificados pela base ou até um ramo lateral. Pode já haver botões de flor: corte apenas o necessário. Evite podar com geada."
}
```

**Fontes e fundamento:**
- RHS *Cercis siliquastrum*: “flowers opening before or with the leaves”; justifica que em fim de inverno/início de primavera possa haver botões de flor e se deva cortar apenas o necessário. https://www.rhs.org.uk/plants/24283/cercis-siliquastrum/details
- RHS grupo 1: poda mínima, apenas remoção de madeira danificada/crossing shoots; a janela **fevereiro–março** continua condicional ao fim das geadas. https://www.rhs.org.uk/pruning/rhs-pruning-groups
- Texto corrigido para **“Evite podar com geada”** em ambos os meses, sem a ambiguidade anterior.

## Outras cinco espécies — conservadas sem alterações relativamente à v182 inicial

| Espécie | Resultado |
|---|---|
| Nespereira | Meses 6 e 7; fonte UC ANR; revisão parcial |
| Limpa-garrafas | Meses 7 e 8; poda após floração; revisão parcial |
| Madeira-amarela | Meses 7 e 8; poda de verão; revisão parcial |
| Osmanto | Mês 5; mantém provisório por diferenças entre espécies |
| Lantana | Sem poda; mantém provisório e a restrição de espécie invasora |

## Contagem de podas por mês

Contagem por planta e por mês, com deduplicação mesmo que exista mais de uma entrada de poda.

| Mês | Base | v182-r2 | Variação |
|---|---:|---:|---:|
| 1 | 37 | 37 | +0 |
| 2 | 49 | 50 | +1 |
| 3 | 39 | 40 | +1 |
| 4 | 41 | 42 | +1 |
| 5 | 30 | 30 | +0 |
| 6 | 27 | 26 | -1 |
| 7 | 34 | 34 | +0 |
| 8 | 32 | 32 | +0 |
| 9 | 9 | 9 | +0 |
| 10 | 2 | 2 | +0 |
| 11 | 7 | 7 | +0 |
| 12 | 30 | 30 | +0 |

**Nota:** o loendro só acrescenta os meses 4 e 5, sem retirar 9 e 10. A olaia muda 5 e 6 para 2 e 3, tal como na v182 inicial.

## Aplicação

```bash
git apply --check agenda-v182-compact-r2.patch
git apply agenda-v182-compact-r2.patch
node revisao/testar-fichas-v182.cjs --aplicar
# Copiar o SHA-256 impresso para output_sha256 no manifesto
node revisao/testar-fichas-v182.cjs --verificar
```

`output_sha256` mantém-se `null` até à aplicação; os meses e as notas são aplicados à cópia íntegra de `plantas.json` em `0ed6871`. Mudar `sw.js` manualmente para `agenda-v182`.
