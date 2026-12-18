# Fichas v105 — 18/12/2026

Base: `cf66d94`; cache: `agenda-v105`.

## Âmbito

- 9 avisos curtos e visíveis de toxicidade (5 Prunus, macieira, pereira, folhado e fotínia).
- 3 recomendações culturais acrescentadas às intervenções existentes, sem criar novas tarefas ou alterar meses: pedrado de macieira/pereira, lepra de pessegueiro/nectarina e arejamento da videira.
- 9 registos de toxicidade passam de provisório a parcial. Os três textos de intervenção já tinham estado parcial; receberam fontes adicionais.
- As fontes estão em `fontes-fichas-v105.json`. Estas referências fundamentam apenas os trechos acrescentados, não a indicação para qualquer tratamento fitofarmacêutico.
- Nenhuma prescrição de dose, produto ou calendário foi acrescentada. A fenologia e a incidência local em Sardoura continuam por confirmar.
- O teste v104 passa a ler os dados de `cf66d94` por `git show`, com `maxBuffer:10000000`, quando a árvore de trabalho já contém uma versão posterior.

## Testes

`node revisao/testar-fichas-v105.cjs --aplicar` gera dados a partir da v104; `--verificar` confere os hashes e a integridade. A bateria histórica completa e a validação Chromium exigem o clone com histórico e navegador.
