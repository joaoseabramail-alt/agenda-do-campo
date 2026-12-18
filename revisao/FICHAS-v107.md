# Fichas v107 — 18/12/2026

Base `a0073e5`; cache `agenda-v107`.

## Alterações de conteúdo

- Notas mensais de maio a agosto do tomateiro harmonizadas com a ficha: a desponta e a remoção de ladrões dependem do crescimento indeterminado e da condução a uma haste. Nos determinados, não remover ladrões por rotina.
- Revisadas as outras notas mensais de poda: não foi encontrada outra contradição explícita equivalente; os diferentes regimes de framboeseira já estão condicionados por tipo.
- 48 campos `rega` e 28 campos `adubacao` passaram de `provisorio` para `parcial`, limitados aos princípios de estabelecimento hídrico, composto decomposto e alimentação de vasos. Este estatuto **não confirma** volumes, doses, calendário ou necessidades da espécie. Consultar o manifesto.
- Sem alterações a meses, tarefas, tratamentos, `tratamentos.json` ou `calendario.json`.
- O teste v106 consulta `a0073e5:plantas.json` ou `a0073e5:tratamentos.json` com `maxBuffer:10000000` quando a árvore já é posterior.

## Verificação

`node revisao/testar-fichas-v107.cjs --aplicar` ; `node revisao/testar-fichas-v107.cjs --verificar` ; `node verificar.js --revisao` ; bateria histórica no clone completo e Chromium offline após publicação.
