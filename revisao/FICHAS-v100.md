# Fontes de floração e adubação — v100 (base 877de15)

**Data:** 18-12-2026. **Âmbito:** 85 registos de floração passam de `provisorio` para `parcial`; 20 registos de adubação já `parcial` recebem documentação adicional de culturas específicas. Total: 105 registos revistos, dos quais **apenas 85 são promoções de estado**. Cache `agenda-v100`.

## Critérios e limites

- Fontes por táxon ou cultura em `revisao/fontes-fichas-v100.json`. As fontes botânicas (sobretudo RHS; algumas NCSU Extension) documentam a fenologia geral, sem certificação dos meses de Sardoura. Um perfil de cultivar não demonstra por si só o comportamento de todas as variedades.
- Nos registos de `floracao`, `alcance.verificado=['texto']` aplica-se **somente ao núcleo descritivo geral**. As especificidades não comprovadas da redação herdada continuam a exigir nova leitura; os textos e os calendários de produção foram preservados por compatibilidade. Não usar os textos como previsão local.
- Em `adubacao`, as fontes de cultura complementam a fonte geral, com `verificado=['tecnica']` e `por_rever=['texto']`. Não se confirmam doses, quantidades, necessidade de adubo nem análise de solo de uma parcela.
- O estatuto `parcial` não é `confirmado`. Não transformar o número de registos revistos numa alegação de certificação de 100 recomendações agronómicas.
- Excluídos do lote alguns registos com fontes genéricas ou taxonomia/época potencialmente ambíguas (p.ex. nespereira, pistacheiro, bordo-japonês, osmanto e outras). Rever com fontes próprias numa ronda futura.

## Aplicação

```sh
git apply agenda-v100-compact.patch
node revisao/testar-fichas-v100.cjs --aplicar
node revisao/testar-fichas-v100.cjs --verificar
node verificar.js --revisao
```

O patch compacto não inclui `plantas.json`; o script é idempotente sobre o ficheiro de `877de15`, e compara os SHA-256 antes de escrever. O teste v99 passa a consultar `git show 877de15:plantas.json` em versões posteriores. Executar bateria de testes no clone com histórico.
