# V112 — coerência legal e operações do calendário (18/12/2026)

Base `568d8e1`; cache `agenda-v112`.

- Auditoria aos 161 registos: `invasora: true` só para **Lantana camara**, cujos quatro calendários já estavam vazios na v111. Não foi identificada outra contradição inequívoca que justificasse suspender operações.
- Seis registos `legal` passam de provisório a parcial, com texto normativo: oliveira (regime de arranque/corte raso), tomilho (táxon protegido), azereiro (subespécie protegida), narciso (táxones protegidos), pitósporo-japonês vs. árvore-do-incenso, suculentas com espécies listadas no anexo II ou III.
- `legal_botoes` não é prova de proibição generalizada e não justifica apagar calendários por si só. Não se alteram meses, métodos, tarefas, avisos visíveis, `tratamentos.json` ou `calendario.json`.
- Não se promove nenhum registo a confirmado: os textos legais estão documentados, mas autorização, origem, taxonomia e exceções locais continuam por verificar.

## Regressões

O teste v112 exige explicitamente `agenda-v112` em `sw.js`, conserva todos os campos operacionais e verifica que a lantana não ganha meses. O teste v111 é ancorado ao instantâneo `568d8e1` com `maxBuffer:10000000`.

Executar a bateria histórica completa e Chromium offline num clone com histórico antes de publicar.
