# FICHAS — v126 (18/12/2026)

Base `5058a14`; cache `agenda-v126`.

## Varredura automática de notas mensais (v107–v125)

Foram recolhidos os identificadores dos manifestos `fontes-fichas-v107.json` a `fontes-fichas-v125.json` e analisadas notas mensais contra notas gerais, com procura por padrões de estratificação, tipo de estaca, humidade e enraizamento. O filtro lexical é uma triagem de candidatos, não uma prova de contradição.

**Ocorrências corrigidas:**

| Ficha | Categoria / mês | Problema | Correção |
|---|---|---|---|
| Aucuba | Sementeira / outubro | Exigia estratificação quente/fria contrariando a orientação RHS | Retirada nota mensal; permanece nota geral |
| Aucuba | Sementeira / novembro | Idem | Retirada nota mensal |
| Laranjeira | Estacas / julho e agosto | Repetição de estaca semilenhosa e indicação hormonal não sustentada | Retiradas duas notas mensais; permanece nota geral |
| Limoeiro | Estacas / julho e agosto | Idem | Retiradas duas notas mensais |
| Tangerineira | Estacas / julho e agosto | Idem | Retiradas duas notas mensais |

**Limites:** as notas que não partilham palavras sinalizadas podem conter conflitos semânticos; recomenda-se auditoria manual adicional. Não se alteraram as dificuldades nem os meses. Nenhuma operação ficou sem o texto geral aplicável.

## Sementeira documentada

- **Magnolia stellata** — RHS: recolha na abertura dos frutos e sementeira em vasos; os descendentes podem diferir da cultivar.
- **Stewartia pseudocamellia** — RHS: sementeira exterior no outono; período de dormência pode exigir ciclo quente-frio, sem impor um protocolo universal.
- **Buxus sempervirens** — PFAF: estratificação não obrigatória, podendo uniformizar a germinação.

Estas três fichas passam de provisório a parcial apenas no âmbito de `texto` e `tecnica`; ficam por rever `meses` e `dificuldade`.

## Invariantes

- 161 espécies; 1125 parciais, 585 confirmados, 605 provisórios, 38 suspensos; 0 sem registo.
- Todos os calendários mensais inalterados (diferença zero em todos os 12 meses e categorias).
- `tratamentos.json` inalterado; `sw.js` atualizado para `agenda-v126`.
- Corrigida leitura do `sw.js` histórico de `testar-fichas-v125.cjs` para o commit publicado `5058a14`.
