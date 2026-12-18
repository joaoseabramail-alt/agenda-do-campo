# V102 — Validação de registos provisórios com fontes específicas

Base: `35f5b70`. Cache: `agenda-v102`. Data: 18/12/2026.

Foram selecionados registos de toxicidade (incluindo valores `null`) e poda em que uma fonte RHS identifica um perigo circunscrito ou uma técnica de poda descrita na ficha. O manifesto `fontes-fichas-v102.json` identifica individualmente o campo, a secção, o endereço e a afirmação suportada. Todos ficam `parcial`: **nenhum `null` foi convertido em não tóxico**, e nenhum calendário herdado foi certificado para Sardoura. Não foi alterado `tratamentos.json`; a vigilância fitossanitária mantém-se provisória e é prioridade na próxima ronda.

O gerador modifica apenas `revisao` das espécies selecionadas. O teste verifica imutabilidade do conteúdo operacional, número de alterações, estado anterior e hash. A bateria histórica deve ser repetida no clone com histórico. O teste da v101 consulta `35f5b70` quando a árvore já avançou.

Aplicação do compacto: `git apply agenda-v102-compact.patch && node revisao/testar-fichas-v102.cjs --aplicar && node revisao/testar-fichas-v102.cjs --verificar && node verificar.js --revisao`.
