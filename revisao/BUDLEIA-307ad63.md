# Budleia: revisão dos cinco campos de cultivo

Revisão e consulta: **16/12/2026**. Base: `307ad63af06c58f6ba24a6ec09bccd2bdafade9d`; cache `agenda-v82` → `agenda-v83`.

A revisão abrange apenas `exposicao`, `solo`, `rega`, `adubacao` e `resistencia_geada` de `budleia` (**Buddleja davidii**). Os cinco campos recebem fontes e registos novos; a revisão de poda de 20/11 fica intacta. A identidade do exemplar/cultivar não foi verificada. As restantes fichas e os calendários não mudam.

## Resultado

| Campo | Decisão |
|---|---|
| Exposição | Concordância com a preferência por sol; explicita-se que também tolera meia-sombra. |
| Solo | Substitui-se a expressão absoluta «qualquer solo» por adaptação a vários solos, condicionada à drenagem. |
| Rega | Corrige-se a limitação ao primeiro verão; a instalação pode demorar mais. A tolerância à seca refere-se à planta estabelecida no solo. |
| Adubação | Retira-se a garantia para solo pobre e a afirmação não sustentada sobre ramos moles/menos flor; distinguem-se solo fértil e vaso. |
| Geada | Retira-se a garantia sobre as geadas da região. A resistência geral da espécie não exclui danos, sobretudo nas folhas novas, nem perdas por solo encharcado. |

Os cinco registos são `confirmado` **apenas para o aspeto `texto`**. A adaptação local fica separadamente `provisoria`: não foram medidos solo, exposição, água disponível ou mínimos térmicos da propriedade. Esta classificação não certifica um programa de rega/adubação, todos os campos da ficha ou os meses das operações.

## Fontes e alcance

- [RHS — Buddleja davidii](https://www.rhs.org.uk/plants/2448/buddleja-davidii/details): Position, Growing Conditions e Cultivation sustentam exposição e solo. Hardiness atribui H6, uma referência britânica, sem garantir um limite térmico para o exemplar de Sardoura.
- [RHS — How to grow buddlejas](https://www.rhs.org.uk/plants/buddleja/growing-guide): Ongoing Care / Watering e Feeding; Problems. Distingue instalação, cultivo em vaso e danos de inverno. Retêm-se as indicações aplicáveis a B. davidii; não se generalizam as proteções das espécies mais sensíveis do género. Não se fixa uma duração obrigatória de instalação, uma dose ou frequência de rega/adubo.
- [Purdue Arboretum — Buddleia davidii](https://www.arboretum.purdue.edu/explorer/plants/100/): Soil Notes e Additional Information sustentam adaptação do solo, exclusão de encharcamento e tolerância à seca depois de estabelecida.
- [NC State Extension — Buddleja davidii](https://plants.ces.ncsu.edu/plants/buddleja-davidii/): Description sustenta preferência por pleno sol. As classificações de invasora norte-americanas da página não são usadas para rever o estatuto português.

As secções, URLs, data de consulta e `sustenta` ficam também em cada registo de `plantas.json`. Não se usam recomendações estrangeiras para afirmar que as condições locais foram validadas. Não se revê nesta ronda o aviso legal, a toxicidade, a propagação ou a poda.

## Validação

`testar-budleia-307ad63.cjs` compara os dados por id, ignora espécies acrescentadas depois da base e usa as funções do **index.html atual**, que é a fonte da app. Não depende de app.html/build.sh nem compara index.html ou sw.js com a base. Confere a apresentação dos cinco campos e do aviso legal e as 108 combinações de botão/mês: **nenhuma variação nas listas ou contagens**.

Verificador sem erros e 32/32 testes (31 anteriores mais o novo). Mantêm-se os três avisos anteriores de texto, relativos a amendoeira/pessegueiro e feijão/milho. A aplicação do patch é conferida numa cópia limpa da base.

Fica para o Claude confirmar no Chromium a ficha, a atualização real v82 → v83 e o funcionamento offline antes de publicar. Não foi feito esse ensaio de browser nesta entrega.
