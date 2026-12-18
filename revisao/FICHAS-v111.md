# V111 — auditoria por risco operacional (18/12/2026)

Base `149f774`; cache `agenda-v111`.

**Prioridade de segurança:** a *Lantana camara* está listada como invasora no Anexo II do DL 92/2019. Os meses ativos de plantação, estacas, sementeira e alporquia foram removidos; os três métodos ficam sem calendário e com dificuldade 4, explicitamente por interdição legal e não por impossibilidade técnica de propagação. A ficha mantém o aviso legal e os registos de legal/invasora foram documentados com o texto consolidado do Diário da República.

**Recolha de sementes:** 16 campos passam a parciais com o guia RHS de recolha e, para bolotas, guia específico. Só se verifica o princípio de recolher semente madura e sã; **os meses herdados não são validados**.

**Geadas:** quatro registos passam a parciais no princípio de observar a previsão meteorológica e a suscetibilidade de tecidos; não há limiares térmicos locais confirmados. O limoeiro-caviar tem validação parcial de condições de plantação por risco de frio, mantendo meses provisórios.

**Limites:** nenhuma ausência de toxicidade é interpretada como segurança; os outros provisórios ficam por validar. Não se alteram tratamentos fitossanitários nem se recomenda uso de produtos químicos.

## Regressões a verificar

- Todos os campos existentes continuam com registo.
- Os quatro calendários da lantana deixam de produzir tarefas de plantação e propagação; as restantes contagens mensais podem mudar apenas por esta retirada deliberada.
- Atualizar o teste v110 para fixar o instantâneo `149f774:plantas.json` com `maxBuffer`.
- Verificar 60 testes no clone com histórico e 108 combinações de mês/lista em Chromium.
