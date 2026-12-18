# Triagem prioritária dos campos sem registo — v101 (base 281524c)

**Data:** 18-12-2026. **Cache:** `agenda-v101`. **Âmbito:** 548 novos registos: 432 campos de espécies e 116 campos de vigilância/problemas em 58 grupos fitossanitários.

## Distinção crítica

Esta ronda **não valida cientificamente 548 recomendações**. Regista explicitamente aquilo que permanecia sem auditoria, priorizando campos que podem induzir decisões práticas. 10 campos recebem documentação delimitada, e os restantes são `provisorio` e exigem fontes específicas. Isto evita apresentar ausências de revisão como aconselhamento verificado.

O valor `null` em `toxicidade` **não significa não tóxico** e em `autoctone` **não significa exótico**. Não foram alterados os valores originais, meses, intervenções, avisos, fichas, nem a interface, além da cache.

## Critérios

- Em `poda` das prunóideas, fontes RHS sustentam a técnica da poda em tempo seco durante o período de crescimento. As datas concretas e toda a redação herdada continuam por rever.
- Em `adubacao` de tomate e curgete, fontes RHS sustentam princípios de alimentação/gestão da fertilidade, mas não doses nem necessidade local.
- Em `colheita` de cenoura, batata e curgete, a RHS sustenta critérios de colheita, não os meses de Sardoura.
- Para os restantes registos, `provisorio` e `fontes:[]` significam rigorosamente **sem verificação externa específica** nesta ronda; nunca confundir com fonte confirmada.
- Os `vigiar` e `problemas` de tratamentos são registos provisórios e não validam presença de pragas, eficácia de tratamentos ou autorizações fitofarmacêuticas.
- A atribuição sistemática de `provisorio` serve de inventário de risco e plano de revisão, não é uma validação substancial. Os próximos lotes devem ser menores e validar individualmente texto, fonte e microclima.

## Aplicação

```sh
git apply agenda-v101-compact.patch
node revisao/testar-fichas-v101.cjs --aplicar
node revisao/testar-fichas-v101.cjs --verificar
node verificar.js --revisao
```

O teste v100 passa a ler o ficheiro de `281524c` ao testar versões posteriores. O patch compacto inclui o gerador e os manifests, mas exclui `plantas.json` e `tratamentos.json` para manter o tamanho reduzido.

## Correção de regressão dos testes históricos

Os 12 testes que também verificam `tratamentos.json` passam a obter esse ficheiro do commit histórico já usado para `plantas.json` na respetiva ronda. Em `testar-fim-tratamentos.cjs`, a referência é `2a87be6`. Esta adaptação limita-se à leitura do instantâneo histórico; não altera conteúdo operativo. Os testes v98, v99 e v100 não consultam `tratamentos.json`.

A bateria completa de 50 testes deve ser executada num clone com histórico.
