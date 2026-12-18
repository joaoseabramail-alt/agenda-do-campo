# v121 — Compatibilidade de enxertia e notas do mirtilo

Base: `8cb7bf6`. Cache: `agenda-v121`.

- Cinco fichas de enxertia: castanheiro, nogueira, oliveira, videira e uva de mesa. Notas visíveis referem escolha do porta-enxerto, compatibilidade e condicionantes fenológicas. Fontes individualizadas em `fontes-fichas-v121.json`.
- Mirtilo: notas de junho e julho reduzidas à seleção do material vegetal; humidade e drenagem já constam da nota geral.
- Não foram alterados meses, dificuldade nem estados da revisão. Não se extrapolam práticas de viveiro para datas fixas em Sardoura.
- Variação mensal, janeiro–dezembro: **zero** para estacaria, sementeira, alporquia, enxertia, divisão, plantação e colheita.
- `testar-fichas-v120.cjs` fixa o OUTPUT e a cache em `8cb7bf6` e utiliza `maxBuffer:10000000`.

## Verificação

`node revisao/testar-fichas-v121.cjs --verificar` e `node verificar.js --revisao`. A execução integral de testes com referências históricas requer o clone Git.
