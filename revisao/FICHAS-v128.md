# Fichas v128 — auditoria de coerência nas notas mensais de propagação

- Base: `04dd880`. Cache: `agenda-v128`. Data: 2026-12-21.
- 161 espécies pesquisadas, quatro categorias (`sem`, `estacas`, `alp`, `enx`).
- 14 candidatos registados (inclui verificações semânticas manuais). 9 notas corrigidas: seis de citrinos e três de bordo-japonês.
- Nenhuma alteração de meses ou de estados documentais. `tratamentos.json` inalterado.

## Método

Comparação automática das notas mensais com a nota geral para cada método, procurando: repetição integral, afirmação de calendário favorável para alporquia aérea quando a fonte apresentada apenas documenta mergulhia, e estações deslocadas. A pesquisa é heurística, não uma prova de ausência de todas as contradições. Os candidatos foram examinados individualmente; em particular, notas que distinguem material herbáceo/semilenhoso e técnicas de enxertia conforme a estação foram preservadas.

Na lista mensal, `index.html` concatena `notas.<categoria>.<mês>` com `propagacao.<metodo>.nota`. Retirar a nota redundante preserva a nota geral. Nos citrinos, a RHS suporta mergulhia, não estabelece meses para alporquia aérea; a remoção evita afirmar que maio ou junho são épocas validadas para esta técnica, sem desativar operações ou esconder a incerteza.

## Candidatos e decisões

| Espécie | Categoria | Mês | Sinal | Decisão |
|---|---|---:|---|---|
| laranjeira | alp | 5 | época assertiva sem validação da técnica | corrigido |
| laranjeira | alp | 6 | época assertiva sem validação da técnica | corrigido |
| limoeiro | alp | 5 | época assertiva sem validação da técnica | corrigido |
| limoeiro | alp | 6 | época assertiva sem validação da técnica | corrigido |
| tangerineira | alp | 5 | época assertiva sem validação da técnica | corrigido |
| tangerineira | alp | 6 | época assertiva sem validação da técnica | corrigido |
| bordo_japones | alp | 4 | orientação de separação repetida | corrigido |
| bordo_japones | alp | 5 | orientação de separação repetida | corrigido |
| bordo_japones | alp | 6 | orientação de separação repetida | corrigido |
| mirtilo | estacas | 6 | verificação semântica manual | mantido: Tipo de material distinto da orientação de julho; mantém-se. |
| mirtilo | estacas | 7 | verificação semântica manual | mantido: Tipo de material distinto do de junho; mantém-se. |
| castanheiro | enx | 4 | verificação semântica manual | mantido: Método próprio de abril; não é mera repetição da nota sobre compatibilidade. |
| figueira | alp | 3 | verificação semântica manual | mantido: Condição fenológica não contradiz a orientação geral. |
| aveleira | enx | 4 | verificação semântica manual | mantido: Precisão fenológica e térmica, não contradição. |

## Verificações

- `testar-fichas-v128.cjs` verifica nove alterações autorizadas, ausência de diferenças nas contagens de todas as categorias e cache `agenda-v128`.
- `testar-fichas-v127.cjs` foi corrigido para consultar `04dd880:sw.js` na árvore posterior, com `maxBuffer`.
- Não foram adicionadas fontes novas; a limitação citada para os citrinos já está documentada em `fontes-fichas-v115.json`.
