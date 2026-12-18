# Fichas v106 — 18/12/2026

Base `bcb48cf`; cache `agenda-v106`.

## Âmbito e limites

- 16 registos `problemas` de `tratamentos.json` passaram de provisório a parcial, com 17 correspondências doença/praga–cultura descritas no manifesto.
- 5 registos de poda de `plantas.json` passaram de provisório a parcial.
- O texto visível do tomate foi corrigido para distinguir condução indeterminada/cordão de variedades determinadas/arbustivas.
- As fontes RHS permitem confirmar apenas aspetos identificados, não todos os alvos herdados, nem a presença em Sardoura, nem os meses, nem autorização de fitofármacos.
- A leitura histórica do teste v105 passou a consultar `bcb48cf:plantas.json` e `bcb48cf:tratamentos.json` com `maxBuffer:10000000` ao detetar dados posteriores na árvore.

## Validação

Executar `node revisao/testar-fichas-v106.cjs --aplicar`, `node revisao/testar-fichas-v106.cjs --verificar`, `node verificar.js --revisao` e a bateria histórica no clone completo. Os testes Chromium/serviço offline devem ser feitos após publicação.
