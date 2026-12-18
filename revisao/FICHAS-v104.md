# Fichas v104 — 18/12/2026

Base: `e2cba83`. Cache: `agenda-v104`.

- 1 aviso de toxicidade passa a ser visível (espargo; bagas).
- 4 revisões parciais de poda (bordo-japonês, crisantemo, magnólia-estrelada, magnólia-de-flor-grande).
- 7 revisões parciais da identificação de problemas fitossanitários (oliveira, castanheiro, kiwi, tomate, batata, buxo e nespereira).
- As fontes estão discriminadas em `fontes-fichas-v104.json`; nenhum registo valida diagnóstico local, risco temporal, dose ou necessidade de aplicação fitossanitária.
- Não foram alterados meses, tarefas, intervenções nem listas operacionais em `tratamentos.json`. Apenas o aviso visível de espargo foi modificado entre os campos operacionais de `plantas.json`.
- `testar-fichas-v103.cjs` lê de `e2cba83` os dois ficheiros de dados quando a árvore de trabalho já contém uma versão posterior.

## Verificação

`node revisao/testar-fichas-v104.cjs --aplicar` gera ambos os JSON a partir da v103. `--verificar` confere os SHA-256. Executar a bateria histórica no clone com histórico e validar o modo offline em Chromium antes de publicar.
