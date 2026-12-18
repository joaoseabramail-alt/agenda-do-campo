# V103 — Avisos visíveis de toxicidade e problemas fitossanitários

Base `412c935`; cache `agenda-v103`. Data: 18/12/2026.

- **11 fichas**: avisos curtos passam a aparecer no campo operativo `toxicidade`: dez identificados na v102 e cebola. São avisos delimitados por órgão, via de exposição e risco; não avaliações gerais de inocuidade nem de segurança para todas as espécies animais. Cada registo fica **parcial** (`texto` verificado; `identificacao` por rever, abrangendo outros órgãos/situações).
- **4 grupos de tratamentos**: a secção `problemas` passa de provisória a parcial, sustentada por fontes sobre pedrado, lepra, doenças da videira e oídio em cucurbitáceas. A listagem original não muda. A fonte pode não cobrir todos os inimigos listados, pelo que o texto completo fica por rever. A presença do problema em Sardoura **não foi verificada**. Meses de `vigiar` e intervenções permanecem inalterados.
- Fontes e âmbito individual em `revisao/fontes-fichas-v103.json`. Não foi introduzida recomendação de fitofármaco nem prazo de aplicação.
- Foi ajustado `revisao/testar-fichas-v102.cjs` para ler `412c935:plantas.json` se a árvore já avançou. Os testes v98, v99, v100 e v102 não consultam `tratamentos.json`; o teste v101 já utiliza o instantâneo de `35f5b70` quando necessário.

O gerador `revisao/testar-fichas-v103.cjs` verifica os hashes de base e de saída, imutabilidade dos outros campos e fontes do manifesto. Aplicação: `git apply agenda-v103-compact.patch && node revisao/testar-fichas-v103.cjs --aplicar && node revisao/testar-fichas-v103.cjs --verificar && node verificar.js --revisao`. Repetir a bateria histórica e Chromium no clone publicado.
