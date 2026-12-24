# Agenda do Campo — toxicidade v177

Base `9132eb1`; cache `agenda-v177`. Foram relidos os 88 avisos existentes (`toxicidade != null`), bem como as fichas da cenoura, laranjeira, tangerineira, limoeiro, figueira e lima-dedo. Alterados apenas três avisos, e apenas duas `revisao.toxicidade` para documentar as novas fontes. Nenhuma nota de cultivo, intervenção, mês ou tratamento foi alterado.

## Antes / depois

### Cenoura — Daucus carota

**Antes:** `null` (ASPCA considera *Daucus carota* var. *sativa* não tóxica para cães, gatos e cavalos; não avalia todos os riscos para pessoas).

**Depois:** Na colheita ou ao manusear folhas de cenoura, a seiva de Daucus carota pode irritar a pele de pessoas expostas ao sol. Use luvas, lave a pele e evite o sol após contacto. A raiz continua comestível.

Fonte: https://plants.ces.ncsu.edu/plants/daucus-carota/ — o registo de *Daucus carota* descreve irritação da pele por seiva com luz; a advertência não diz que a raiz alimentícia seja perigosa. Fonte ASPCA conservada na revisão.

### Laranjeira — Citrus × sinensis

**Antes:** Não dê folhas, cascas ou restos de laranja a cães e gatos; podem irritar o aparelho digestivo, sobretudo em grande quantidade.

**Depois:** Não dê folhas, cascas ou restos de laranja a cães e gatos; podem irritar o aparelho digestivo, sobretudo em grande quantidade. Em pessoas, o sumo ou casca na pele seguidos de sol podem provocar reação; lave a pele e evite o sol após contacto.

Fontes: https://plants.ces.ncsu.edu/plants/citrus-x-sinensis/ (dermatite de contacto e bergapten em *Citrus × sinensis*); https://pmc.ncbi.nlm.nih.gov/articles/PMC5506369/ (relato clínico de fitofotodermatite relacionada com laranja e exposição solar). A fonte sobre *C. × aurantium* não foi extrapolada à laranjeira-doce. Aviso prévio sobre cães e gatos preservado integralmente.

### Figueira — Ficus carica

**Antes:** A seiva da figueira pode provocar reação na pele quando exposta ao sol. Use luvas e lave a pele após contacto.

**Depois:** Na poda ou colheita, a seiva da figueira na pele pode provocar reação ao sol. Use luvas, lave a pele após contacto e evite expô-la ao sol.

Fontes: RHS (referência já existente na ficha) https://www.rhs.org.uk/prevention-protection/potentially-harmful-garden-plants e DermNet https://dermnetnz.org/topics/phytophotodermatitis (identifica *Ficus carica*, risco da seiva seguido de sol e prevenção por luvas/proteção solar).

## Sem alteração

- **Tangerineira (*Citrus reticulata*):** mantido o aviso veterinário. Uma revisão de segurança refere ausência de reação fototóxica em alguns ensaios de óleos de mandarina/tangerina, não autorizando concluir que o sumo fresco tem o mesmo risco documentado para *C. × sinensis*: https://journals.sagepub.com/doi/full/10.1177/1091581819862504.
- **Lima-dedo (*Citrus australasica*):** `toxicidade = null` mantido, por falta de fonte direta para o mecanismo fotocutâneo pedido. Não extrapolar a partir de outros citrinos.
- **Limoeiro:** aviso de lavar a pele, evitar sol e proteger cães, gatos e cavalos já completo; sem modificação.

## Coerência das tarefas de cultivo

Revistas as instruções de poda, estacas, enxertia, alporquia e colheita das espécies abrangidas. **Nenhuma manda trabalhar sem luvas, nem contradiz diretamente o aviso.** Há instruções tecnicamente silenciosas sobre luvas: corte de frutos na laranjeira/tangerineira, colheita e estacas na figueira e operações de casca na enxertia de citrinos. A ausência de repetição do aviso não equivale a uma ordem para dispensar proteção. Nenhum mês alterado.

## Auditoria dos 88 avisos anteriores — lacunas de formulação, sem edição

Critério: verificar a presença compreensível de parte/exposição perigosa, destinatário do risco e ação preventiva. A segunda pessoa («não coma») já comunica um destinatário humano; não é classificada como ausência absoluta de destinatário. Os seguintes merecem explicitação futura:

| Ficha | Ponto a completar, sem alteração v177 |
|---|---|
| Alecrim | A referência a contacto é genérica; falta identificar parte vegetal ou forma de contacto mais relevante. |
| Crisântemo | Contacto genérico com a planta; não separa flores, folhas ou seiva. |
| Salsa | Não identifica a parte vegetal relacionada com a ingestão excessiva. |
| Lúcia-lima | Não identifica a parte vegetal relacionada com a ingestão excessiva. |
| Tuia-gigante | Indica nocividade por ingestão, mas não identifica o órgão vegetal dessa exposição. |
| Ginkgo | Refere mal-estar por ingestão da polpa exterior à semente, mas recomenda apenas luvas; falta a medida preventiva para ingestão. |
| Loendro | Indica toda a planta e risco geral, mas não explicita diretamente a instrução de impedir ingestão por pessoas; proteção de animais e poda já indicada. |
| Glicínia | Indica partes e ação, mas não nomeia explicitamente o grupo de risco; «não ingira» dirige-se implicitamente a pessoas. |

**Oito avisos com pontos redacionais a rever.** Não foram editados. Nos restantes avisos, a parte, os destinatários e a ação estão presentes ou são compreensíveis pelo contexto. A auditoria é textual; não revalida os fundamentos toxicológicos de cada aviso.

## Histórico e testes

- Teste v176: BASE `d8b0bd1`; OUTPUT `plantas.json`, `tratamentos.json`, `calendario.json` e `sw.js` do commit `9132eb1`.
- Teste novo v177 (`revisao/testar-fichas-v177.cjs`) com `--aplicar`, sem integração em `testar-revisao.cjs`.
- Patch válido no ensaio `git apply --check` e aplicável à árvore de contexto sintetizada; o clone completo e testes de browser continuam por validar após aplicação.
