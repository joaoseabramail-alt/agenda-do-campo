# V186-r2 — Correção da sementeira

**Base imutável:** `23e1585` · Cache `agenda-v186` · Consulta das fontes: `2026-12-29`.

Este patch substitui integralmente o anterior. Contém 8 alterações, não inclui dados de plantas/tratamentos/calendário nem `sw.js`.

## Antes/depois — dados obtidos diretamente do `plantas.json` de `23e1585`

### Fotínia

Campo `propagacao.sementeira`.

**ANTES — valor integral do campo:**

```json
{
 "meses": [
  10,
  11
 ],
 "dificuldade": 2,
 "nota": "Recolha sementes maduras de frutos viáveis e semeie em outubro–novembro, sabendo que a germinação nessa época é incerta. Por ser híbrido, a planta pode não conservar as características da variedade-mãe."
}
```

**DEPOIS — alterações ao campo:**

```json
{
 "meses": [],
 "dificuldade": null,
 "nota": "Multiplique por estacas semilenhosas no verão."
}
```

**Fonte:** https://www.rhs.org.uk/plants/99292/photinia-%C3%97-fraseri/details

**Passagem da fonte:** Propagation: semi-hardwood cuttings in summer (não indica sementeira)

**Limite de evidência:** Fonte da espécie confirma apenas estacas semilenhosas de verão; sementeira desativada por ausência de protocolo direto. A ausência de registo não prova esterilidade.

### Hamamélis

Campo `propagacao.sementeira`.

**ANTES — valor integral do campo:**

```json
{
 "meses": [
  10,
  11
 ],
 "dificuldade": 3,
 "nota": "Semeie sementes maduras sem as deixar secar, em vasos protegidos. Conforme a espécie, podem precisar de muito tempo para germinar, até dois anos."
}
```

**DEPOIS — alterações ao campo:**

```json
{}
```

**Fonte:** https://www.rhs.org.uk/plants/witch-hazel/growing-guide

**Passagem da fonte:** Hamamelis species plants are raised from seed; collect ripe capsules

**Limite de evidência:** Guia RHS do género documenta sementes maduras de plantas de espécie, exemplificando Hamamelis mollis. Ficha cobre Hamamelis spp.; outubro–novembro e comportamento entre espécies não confirmados.

### Louro-cerejo

Campo `propagacao.sementeira`.

**ANTES — valor integral do campo:**

```json
{
 "meses": [
  10,
  11
 ],
 "dificuldade": 2,
 "nota": "Recolha frutos maduros, separe e limpe as sementes e semeie no outono. Sementes e folhas são tóxicas se ingeridas; manuseie-as sem as levar à boca."
}
```

**DEPOIS — alterações ao campo:**

```json
{}
```

**Fonte:** https://www.rhs.org.uk/plants/13977/prunus-laurocerasus/details

**Passagem da fonte:** Propagation: propagate by seed in autumn

**Limite de evidência:** RHS confirma sementeira no outono em Prunus laurocerasus; outubro–novembro são meses indicativos condicionados pela maturação dos frutos e clima local.

### Polígala

Campo `propagacao.sementeira`.

**ANTES — valor integral do campo:**

```json
{
 "meses": [
  3,
  4
 ],
 "nota": null,
 "dificuldade": 2
}
```

**DEPOIS — alterações ao campo:**

```json
{
 "nota": "Semeie na primavera, a 15–18 °C."
}
```

**Fonte:** https://www.rhs.org.uk/plants/331892/polygala-myrtifolia-var-grandiflora/details

**Passagem da fonte:** Propagation: sow seed at 15–18 °C in spring (variedade, não generalizar cultivares)

**Limite de evidência:** Fonte específica de variedade de Polygala myrtifolia sustenta a possibilidade de sementeira, não o calendário preciso da espécie-tipo em Sardoura.

### Alfeneiro-do-japão

Campo `propagacao.sementeira`.

**ANTES — valor integral do campo:**

```json
{
 "meses": [
  10,
  11
 ],
 "dificuldade": null,
 "nota": "Não deixe espalhar frutos nem sementes para matas e linhas de água; podem originar novas plantas.",
 "fiel_variedade": false
}
```

**DEPOIS — alterações ao campo:**

```json
{
 "meses": []
}
```

**Fonte:** https://plant-directory.ifas.ufl.edu/plant-directory/ligustrum-lucidum/

**Passagem da fonte:** Copious seeds readily dispersed by birds; invasive impact in Florida, not Portuguese legal status

**Limite de evidência:** Não sugerir sementeira de Ligustrum lucidum: UF IFAS documenta produção profusa de sementes e dispersão por aves, com impacto invasor fora da área de origem. Nota visível original de prevenção da dispersão preservada; não implica classificação legal portuguesa.

### Pereira-brava

Campo `propagacao.sementeira`.

**ANTES — valor integral do campo:**

```json
{
 "meses": [],
 "dificuldade": null,
 "nota": "Calendário suspenso nesta revisão: falta confirmar um método específico de Pyrus cordata numa fonte técnica primária. Não use automaticamente o calendário nem o porta-enxerto da pereira cultivada."
}
```

**DEPOIS — alterações ao campo:**

```json
{
 "nota": "Calendário suspenso nesta revisão: falta confirmar um método específico de Pyrus cordata numa fonte técnica primária. Não use automaticamente o calendário nem o porta-enxerto da pereira cultivada. Raramente produz sementes viáveis."
}
```

**Fonte:** https://www.rhs.org.uk/plants/80716/pyrus-cordata/details

**Passagem da fonte:** Plants self-infertile, viable seed rarely produced

**Limite de evidência:** RHS confirma autoincompatibilidade e produção rara de sementes viáveis em Pyrus cordata; calendário de sementeira permanece suspenso, sem protocolo validado.

### Nabo e nabiças

Campo `sementeira`.

**ANTES — valor integral do campo:**

```json
{
 "meses": [
  8,
  9,
  10,
  11,
  7
 ],
 "modo": "direta"
}
```

**DEPOIS — alterações ao campo:**

```json
{
 "meses": [
  7,
  8,
  9,
  10,
  11
 ]
}
```

**Fonte:** https://revistajardins.pt/plantas/horticolas/horticola-do-mes-nabo/

**Passagem da fonte:** Sementeira direta entre julho e novembro para outono/inverno (também janeiro–maio noutro ciclo)

**Limite de evidência:** Julho–novembro corroborado por fonte portuguesa para a cultura de outono/inverno; apenas ordenação dos meses, sem introduzir janela nova. A fonte também descreve outro ciclo de janeiro a maio, não acrescentado.

### Pinheiro-bravo

Campo `recolha_sementes`.

**ANTES — valor integral do campo:**

```json
{
 "meses": [
  1,
  2,
  3
 ]
}
```

**DEPOIS — alterações ao campo:**

```json
{
 "meses": [
  1,
  2,
  3,
  4,
  5
 ]
}
```

**Fonte:** https://www.icnf.pt/api/file/doc/bb4f70909e8d421d

**Passagem da fonte:** Tabela 1, p. 7 do documento (página PDF 9): Pinus pinaster; colheita janeiro–maio; árvore

**Limite de evidência:** ICNF/CENASEF, tabela 1: Pinus pinaster, recolha de janeiro a maio na árvore, em pinhas maduras e antes da abertura. Meses indicativos; verificar maturação e segurança em Sardoura.

## Loureiro — excluído do patch

Ficha REAL em `23e1585`: `propagacao.sementeira.meses = [10,11]`, nota visível já preenchida, estado `parcial`, duas fontes pré-existentes. A ficha fica **integralmente inalterada**.

## Contagens comunicadas

| Mês | Antes | Depois |
|---|---:|---:|
| 1 | 2 | 2 |
| 2 | 6 | 6 |
| 3 | 69 | 69 |
| 4 | 70 | 70 |
| 5 | 28 | 28 |
| 6 | 6 | 6 |
| 7 | 1 | 1 |
| 8 | 0 | 0 |
| 9 | 4 | 4 |
| 10 | 46 | 44 |
| 11 | 47 | 45 |
| 12 | 4 | 4 |

**Listas com tamanho diferente:** Fotínia `[10,11] → []`, Alfeneiro-do-japão `[10,11] → []`, Pinheiro-bravo `recolha_sementes [1,2,3] → [1,2,3,4,5]`. Nabo: apenas ordenação `[8,9,10,11,7] → [7,8,9,10,11]`. **Nota `null` → texto:** Polígala. Validador v173 poderá necessitar de exceções específicas.

## Testes e aplicação

```bash
git apply --check agenda-v186-r2-compact.patch
git apply agenda-v186-r2-compact.patch
node revisao/testar-fichas-v186.cjs
node revisao/testar-fichas-v186.cjs --aplicar
# Copiar o SHA impresso para output_sha256 no manifesto
node revisao/testar-fichas-v186.cjs --verificar
```

O teste sem opções reconstrói o histórico com `git show 23e1585:plantas.json`. Requer clone com esse commit disponível. `--aplicar` exige plantas.json original no diretório de trabalho.
