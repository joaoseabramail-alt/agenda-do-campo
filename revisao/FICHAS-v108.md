# Fichas v108 — 18/12/2026

Base `ccf5c55`; cache `agenda-v108`.

## Revisão de água e nutrientes

- 25 registos documentados: 18 de rega, 7 de adubação. Todos `provisorio` → `parcial`, limitados aos aspetos efetivamente descritos pelas fontes. Não se alteram os meses, doses ou tratamentos.
- Quatro textos operacionais foram clarificados nas fichas: bordo-japonês, buxo, batata-doce e feijão. Os restantes campos de conteúdo permanecem iguais.
- Uma fonte de grupo só sustenta o princípio transversal, não a necessidade específica de cada espécie. O manifesto identifica campo, planta, fonte e reservas.
- Não se alteraram `tratamentos.json` nem `calendario.json`. Sem registos adicionados onde a recomendação é não aplicável ou ainda não está sustentada.
- `testar-fichas-v107.cjs` lê agora o instantâneo Git de `ccf5c55` com `maxBuffer:10000000` quando a árvore já é posterior.

## Verificação

`node revisao/testar-fichas-v108.cjs --aplicar`, `node revisao/testar-fichas-v108.cjs --verificar`, `node verificar.js --revisao`. Executar a bateria histórica no clone com histórico e Chromium offline após a aplicação.
