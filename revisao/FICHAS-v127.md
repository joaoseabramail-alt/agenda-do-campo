# Fichas — v127 (18-12-2026)

Base `37a86da`, cache `agenda-v127`. Auditoria de coerência de `notas.podas` e `notas.plantar` nas 161 fichas. Não foram alterados meses, métodos, estados de revisão nem tratamentos.

## Método
- Cruzamento automático de notas mensais com instruções gerais de poda e épocas referidas no próprio texto, seguido de análise dos casos selecionados.
- Remoção de duplicações literais apenas onde `index.html` faz `nm(...) || texto geral`, preservando assim exatamente a orientação visível da tarefa.
- Correção de referências a épocas incompatíveis com o mês da tarefa na ervilha, alface, cebola, fava, espinafre e alho.
- Fonte RHS sobre ervilha, alface, cebola e espinafre; textos sem validação específica adicional não foram promovidos de estado.
- Esta varredura não garante que não existam outras contradições semânticas.

## Candidatos detetados automaticamente (51)

| Ficha | Categoria | Mês | Sinal | Decisão |
|---|---|---:|---|---|
| amendoeira | podas | 1 | nota longa (>250 caracteres), texto igual à orientação geral | Corrigido |
| amendoeira | podas | 12 | nota longa (>250 caracteres), texto igual à orientação geral | Corrigido |
| laranjeira | podas | 3 | texto igual à orientação geral | Corrigido |
| laranjeira | podas | 4 | texto igual à orientação geral | Corrigido |
| limoeiro | podas | 3 | texto igual à orientação geral | Corrigido |
| limoeiro | podas | 4 | texto igual à orientação geral | Corrigido |
| tangerineira | podas | 3 | texto igual à orientação geral | Corrigido |
| tangerineira | podas | 4 | texto igual à orientação geral | Corrigido |
| diospireiro | podas | 2 | texto igual à orientação geral | Corrigido |
| macieira | podas | 1 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| macieira | podas | 2 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| macieira | podas | 11 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |
| macieira | podas | 12 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| nogueira | podas | 8 | texto igual à orientação geral | Corrigido |
| oliveira | podas | 2 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |
| oliveira | podas | 3 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |
| oliveira | podas | 4 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |
| pereira | podas | 1 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| pereira | podas | 2 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| pereira | podas | 11 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |
| pereira | podas | 12 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| framboeseira | podas | 8 | texto igual à orientação geral | Corrigido |
| framboeseira | podas | 9 | texto igual à orientação geral | Corrigido |
| kiwi | podas | 1 | nota longa (>250 caracteres), texto igual à orientação geral | Corrigido |
| kiwi | podas | 2 | nota longa (>250 caracteres), texto igual à orientação geral | Corrigido |
| kiwi | podas | 12 | nota longa (>250 caracteres), texto igual à orientação geral | Corrigido |
| mirtilo | podas | 2 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| uva_mesa | podas | 1 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| uva_mesa | podas | 2 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| uva_mesa | podas | 5 | texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| uva_mesa | podas | 6 | texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| videira | podas | 1 | texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| videira | podas | 2 | texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| videira | podas | 3 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |
| videira | podas | 12 | texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| lavanda | podas | 3 | texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| fotinia | podas | 4 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| glicinia | podas | 7 | texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| glicinia | podas | 8 | texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| roseira | podas | 2 | nota longa (>250 caracteres), texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| roseira | podas | 11 | texto igual à orientação geral | Mantido: revisão semântica não demonstrou erro inequívoco |
| abobora | plantar | 5 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |
| curgete | plantar | 5 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |
| ervilha | plantar | 3 | referência sazonal ao outono fora do outono | Corrigido |
| ervilha | plantar | 4 | referência sazonal ao outono fora do outono | Corrigido |
| espinafre | plantar | 2 | referência sazonal ao verão fora do verão | Corrigido |
| espinafre | plantar | 3 | referência sazonal ao verão fora do verão | Corrigido |
| espinafre | plantar | 4 | referência sazonal ao verão fora do verão | Corrigido |
| melancia | plantar | 5 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |
| melao | plantar | 5 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |
| pepino | plantar | 5 | nota longa (>250 caracteres) | Mantido: revisão semântica não demonstrou erro inequívoco |

## Alterações efetivas (41)

- Notas mensais de poda iguais à orientação geral eliminadas sem perda de texto na lista.
- Sementeiras e plantações com alertas sazonais reescritos para a operação do mês, sem alterar a presença da espécie nas listas.
- A referência ao milho na plantação do feijão continua por rever noutra ronda; não foi alterada nesta versão.

## Fontes
- RHS, Peas: https://www.rhs.org.uk/vegetables/peas/grow-your-own
- RHS, Lettuces: https://www.rhs.org.uk/vegetables/lettuce/grow-your-own
- RHS, Onions: https://www.rhs.org.uk/vegetables/onions/grow-your-own
- RHS, Spinach: https://www.rhs.org.uk/vegetables/spinach/grow-your-own
- RHS, Raspberries: https://www.rhs.org.uk/fruit/raspberries/grow-your-own
- RHS, Citrus: https://www.rhs.org.uk/fruit/citrus/grow-your-own

## Contagens

- Revisão: **1125 parciais, 585 confirmados, 605 provisórios, 38 suspensos, 0 sem registo**.
- Listas mensais de poda, plantação, propagação e colheita: **variação 0 em todos os meses**.
- `tratamentos.json`: inalterado.
