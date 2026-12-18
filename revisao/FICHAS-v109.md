# V109 — inventário de campos anteriormente sem registo (18/12/2026)

Base `5ac4431`; cache `agenda-v109`.

Inventário completo dos 253 campos presentes sem metadados. **Não são 253 validações agronómicas:** 213 permanecem por verificar, 23 métodos estão apenas indisponíveis no calendário (não se afirma impossibilidade biológica), e 17 métodos recebem documentação técnica parcial RHS para o táxon ou grupo. Os parâmetros herdados de dificuldade e meses não são considerados confirmados.

Não alterar tratamentos, calendários, alertas ou recomendações operacionais. A ausência de registo não prova «não aplicável» e `null` não implica ausência de risco. Em particular, avisos legais mantêm-se provisórios até confirmação na legislação atual.

Fonte e alcance por alteração no manifesto `fontes-fichas-v109.json`. O teste v108 passa a consultar o instantâneo Git de `5ac4431`, com buffer explícito.

Validar com `node revisao/testar-fichas-v109.cjs --aplicar`, `--verificar`, `node verificar.js --revisao` e bateria histórica num clone com histórico.
