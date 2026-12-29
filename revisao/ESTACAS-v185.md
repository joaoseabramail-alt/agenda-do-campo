# Agenda do Campo — v185 / 29-12-2026

**Base:** `3e8585b` · **cache pretendida:** `agenda-v185` (a alterar pelo publicador).
**Entrega:** somente `revisao/alteracoes-v185.json`, `revisao/testar-fichas-v185.cjs`, `revisao/ESTACAS-v185.md`. Sem dados, sem `sw.js`, sem testes anteriores.

## 1. Louro-cerejo — duas técnicas e meses mensais

**Antes:** `propagacao.estacas.meses = [8,9,10]`.

> No fim do verão e outono, use ramos semilenhosos: base firme e ponta flexível. Mantenha o substrato húmido.

**Depois:** `propagacao.estacas.meses = [8,9,10,11,12,1,2]`.

> No fim do verão e no início do outono, use estacas semilenhosas (base firme e ponta flexível). Do fim do outono ao fim do inverno, use estacas lenhosas (ramos maduros). Mantenha o substrato húmido.

Fonte direta: [RHS — Prunus laurocerasus](https://www.rhs.org.uk/plants/13977/prunus-laurocerasus/details). Frase de suporte: “semi-ripe cuttings from late summer to autumn or hardwood cuttings from late autumn to late winter”.

### Notas mensais em `notas.estacas`

| Mês | Depois |
|---|---|
| 1 (nova) | Estacas lenhosas: corte ramos do ano já maduros, sem rebentação tenra; evite períodos de geada forte. |
| 2 (nova) | Estacas lenhosas: corte ramos do ano já maduros, sem rebentação tenra; evite períodos de geada forte. |
| 7 (órfã, preservada) | Use ramos com base firme e ponta flexível (semilenhosos) de 15 cm; corte as folhas ao meio. |
| 8 (texto de base preservado) | Use ramos com base firme e ponta flexível (semilenhosos) de 15 cm; corte as folhas ao meio. |
| 9 (nova) | Estacas semilenhosas: escolha ramos do ano com base firme e ponta flexível; use substrato húmido e bem drenado. |
| 10 (nova) | Estacas semilenhosas: escolha ramos do ano com base firme e ponta flexível; use substrato húmido e bem drenado. |
| 11 (nova) | Estacas lenhosas: corte ramos do ano já maduros, sem rebentação tenra; evite períodos de geada forte. |
| 12 (nova) | Estacas lenhosas: corte ramos do ano já maduros, sem rebentação tenra; evite períodos de geada forte. |

**Alerta ao validador:** o tamanho da lista de meses do louro-cerejo passa de 3 para 7, acrescentando os meses 11, 12, 1 e 2. A chave órfã `notas.estacas.7` não foi removida. As notas existentes de julho e agosto permanecem literalmente iguais. Nenhuma lista de intervenções muda de tamanho.

## 2. Jasmim — inalterado

Fonte direta [RHS — Jasminum officinale](https://www.rhs.org.uk/plants/9454/jasminum-officinale/details): “Propagate by layering, hardwood cuttings or semi-hardwood cuttings”. Não fixa a época específica de estacas lenhosas nessa espécie. O guia genérico [RHS — Hardwood cuttings](https://www.rhs.org.uk/propagation/hardwood-cuttings) indica colheita de meados de outono ao fim do inverno, mas não permite, sozinho, confirmar uma janela de espécie para Sardoura. Mantidos meses `[6,7,8]` e texto semilenhoso da v184.

## 3. Espargo — corrigida nota interna, técnica validada

**Método e meses de divisão ficam intocados:** `[2,3]`, com repouso, coroa adulta, raízes e gomos, replantação imediata e sem colheita no ano de instalação.

**Nota interna anterior:**

> Fonte direta confirma divisão de coroas dormentes, mas não confirma a regra de intervalo mínimo de três anos. Método e meses visíveis conservados sem alteração; revisão parcial só quanto ao texto documentado, técnica integral e meses por rever.

**Nota interna nova:**

> Fontes diretas confirmam levantar e dividir coroas dormentes em partes com raízes e gomos, replantar e deixar estabelecer antes de colher. A regra de três anos foi retirada na v184. Fevereiro–março é janela local indicativa; confirmar repouso e solo trabalhável.

Alteração de `revisao.divisao.alcance`: `verificado=["texto"]` e `por_rever=["meses","tecnica"]` → `verificado=["texto","tecnica"]`, `por_rever=["meses"]`. Fonte da Kansas State Extension descreve divisão de coroas dormentes por metades/quartos, e a RHS descreve implantação e espera até começar a colher. Fonte Kansas passa a sustentar `texto` e `tecnica`, ambos verificados.

Fontes: [Kansas State Extension — Transplanting Perennial Vegetables](https://www.johnson.k-state.edu/programs/lawn-garden/agent-articles-fact-sheets-and-more/agent-articles/vegetables/Transplanting%20Perennial%20Vegetables.html), frase: “asparagus can be transplanted anytime during the dormant season”; [RHS — Asparagus](https://www.rhs.org.uk/vegetables/asparagus/grow-your-own), frase: “let new plants get established for a few years before you cut your first spears”.

## 4. Quinze estacas provisórias — antes/depois e frases das fontes

Em **todos os 15 registos**, o texto de estacas, a dificuldade e os meses **não mudam**. Apenas `revisao["propagacao.estacas"]` passa de `provisorio` para `parcial`, com `alcance.verificado=["tecnica"]` e `alcance.por_rever=["meses","dificuldade","texto"]`. As fontes antigas são retidas, sem duplicação de URLs; os seus `sustenta` são harmonizados com o alcance efetivamente verificado.

### Medronheiro — Arbutus unedo

**Antes:** `provisorio`; meses `[8, 9]`, dificuldade `3`; nota de estacas:

> No fim do verão, corte rebentos do ano com a base firme (semilenhosos). Mantenha humidade sem encharcar; o enraizamento pode ser irregular.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Arbutus unedo](https://www.rhs.org.uk/plants/1473/arbutus-unedo/details). Frase de suporte: “Propagate by seed and by semi-ripe cuttings in late summer”. Interpretação limitada: estacas semilenhosas no fim do verão.

### Nespereira — Eriobotrya japonica

**Antes:** `provisorio`; meses `[6, 7, 8]`, dificuldade `3`; nota de estacas:

> No verão, corte rebentos do ano com base firme e ponta flexível (semilenhosos); proteja-os da perda de água. Para variedades de fruto, prefira enxertia.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Eriobotrya japonica](https://www.rhs.org.uk/plants/6735/eriobotrya-japonica-f/details). Frase de suporte: “take semi-hardwood cuttings in summer”. Interpretação limitada: estacas semilenhosas no verão.

### Amieiro — Alnus glutinosa

**Antes:** `provisorio`; meses `[11, 12, 1, 2]`, dificuldade `3`; nota de estacas:

> Com a árvore sem folhas e em repouso, corte ramos maduros do ano, sãos, e mantenha as estacas em solo drenante, protegidas de geadas fortes.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Alnus glutinosa](https://www.rhs.org.uk/plants/897/alnus-glutinosa/details). Frase de suporte: “Propagate by seed or hardwood cuttings”. Interpretação limitada: estacas lenhosas.

### Árvore-de-ferro — Parrotia persica

**Antes:** `provisorio`; meses `[6, 7, 8]`, dificuldade `3`; nota de estacas:

> No início do verão, corte pontas tenras; mais tarde, rebentos com base firme e ponta flexível. Ponha em mistura para vaso que escoe bem e evite que murchem.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Parrotia persica](https://www.rhs.org.uk/plants/12341/parrotia-persica/details). Frase de suporte: “Propagate by semi-hardwood or softwood cuttings”. Interpretação limitada: estacas tenras ou semilenhosas.

### Extremosa — Lagerstroemia indica

**Antes:** `provisorio`; meses `[5, 6, 7, 8]`, dificuldade `1`; nota de estacas:

> Use pontas tenras no fim da primavera; no verão, ramos do ano com base firme. Proteja do sol forte e da desidratação.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Lagerstroemia indica](https://www.rhs.org.uk/plants/100448/lagerstroemia-indica/details). Frase de suporte: “softwood cuttings in late spring, or semi-ripe cuttings with bottom heat in summer”. Interpretação limitada: pontas tenras no fim da primavera ou semilenhosas com calor de fundo no verão.

### Liquidâmbar — Liquidambar styraciflua

**Antes:** `provisorio`; meses `[5, 6, 7]`, dificuldade `3`; nota de estacas:

> Corte rebentos do ano com base firme e ponta flexível (semilenhosos). Ponha em mistura leve e húmida; com hormona, conte 6–12 semanas.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Liquidambar styraciflua](https://www.rhs.org.uk/plants/10334/liquidambar-styraciflua/details). Frase de suporte: “Propagate by seed or semi-hardwood cuttings”. Interpretação limitada: estacas semilenhosas.

### Olaia — Cercis siliquastrum

**Antes:** `provisorio`; meses `[7, 8, 9]`, dificuldade `3`; nota de estacas:

> No verão, escolha ramos do ano com base firme e ponta flexível (semilenhosos). Mantenha as estacas em vaso protegidas da perda de água.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Cercis siliquastrum](https://www.rhs.org.uk/plants/24283/cercis-siliquastrum/details). Frase de suporte: “Propagate by seed and semi-hardwood cuttings”. Interpretação limitada: estacas semilenhosas.

### Stewartia — Stewartia pseudocamellia

**Antes:** `provisorio`; meses `[6, 7, 8]`, dificuldade `3`; nota de estacas:

> Corte pontas tenras no início do verão ou ramos com base firme mais tarde. Mantenha a humidade sem encharcar.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Stewartia pseudocamellia](https://www.rhs.org.uk/plants/17794/stewartia-pseudocamellia/details). Frase de suporte: “softwood cuttings in early summer or semi-hardwood cuttings in mid to late summer”. Interpretação limitada: pontas tenras no início do verão e estacas semilenhosas mais tarde.

### Vidoeiro — Betula pubescens

**Antes:** `provisorio`; meses `[5, 6]`, dificuldade `3`; nota de estacas:

> Na primavera ou início do verão, corte pontas tenras e flexíveis da rebentação. Proteja-as da secura.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Betula pubescens](https://www.rhs.org.uk/plants/2269/betula-pubescens/details). Frase de suporte: “Propagate by seed, softwood cuttings or grafting”. Interpretação limitada: estacas tenras.

### Hibisco — Hibiscus syriacus

**Antes:** `provisorio`; meses `[5, 6, 7, 8]`, dificuldade `1`; nota de estacas:

> No fim da primavera, use pontas tenras e flexíveis; no verão, ramos com base firme. Enraíze em vaso protegido, sem deixar murchar.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Hibiscus syriacus](https://www.rhs.org.uk/plants/40530/hibiscus-syriacus/details). Frase de suporte: “Propagate by semi-hardwood cuttings”. Interpretação limitada: estacas semilenhosas; o guia RHS de hibiscos rústicos também documenta pontas tenras.

### Limpa-garrafas — Callistemon citrinus

**Antes:** `provisorio`; meses `[6, 7, 8, 9]`, dificuldade `2`; nota de estacas:

> Corte rebentos do ano com base firme e ponta flexível (semilenhosos). Use mistura que escoe bem e mantenha humidade; com hormona, conte 4–8 semanas.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Callistemon citrinus](https://www.rhs.org.uk/plants/2687/callistemon-citrinus/details). Frase de suporte: “Propagate by seed or from semi-hardwood cuttings”. Interpretação limitada: estacas semilenhosas.

### Lúcia-lima — Aloysia citrodora

**Antes:** `provisorio`; meses `[5, 6, 7, 8]`, dificuldade `1`; nota de estacas:

> Na primavera/início do verão, corte rebentos tenros sem flor. Ponha logo em mistura para vaso que escoe bem e mantenha húmida, sem encharcar.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Aloysia citrodora](https://www.rhs.org.uk/plants/990/aloysia-triphylla/details). Frase de suporte: “Propagate by softwood cuttings”. Interpretação limitada: estacas tenras; nome Aloysia triphylla é sinónimo.

### Quaresmeira — Tibouchina urvilleana

**Antes:** `provisorio`; meses `[5, 6, 7, 8, 9]`, dificuldade `1`; nota de estacas:

> No fim da primavera, use pontas tenras; no verão, ramos com base firme (semilenhosos). Enraíze em vaso aquecido por baixo (calor de fundo), 4–8 semanas; abrigue no primeiro inverno.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Tibouchina urvilleana](https://www.rhs.org.uk/plants/18220/tibouchina-urvilleana/details). Frase de suporte: “softwood cuttings in late spring and semi-hardwood cuttings in summer, both with bottom heat”. Interpretação limitada: estacas tenras no fim da primavera e semilenhosas no verão com calor de fundo.

### Tramazeira — Sorbus aucuparia

**Antes:** `provisorio`; meses `[5, 6]`, dificuldade `3`; nota de estacas:

> Estacas herbáceas de rebentos jovens ainda tenros, sob humidade elevada e em abrigo. Maio–junho é indicativo; ajuste ao crescimento local. Enraizamento exigente, sem garantia de sucesso.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Sorbus aucuparia](https://www.rhs.org.uk/plants/17539/sorbus-aucuparia/details). Frase de suporte: “Propagate by seed, softwood cuttings or grafting”. Interpretação limitada: estacas tenras.

### Sorveira — Sorbus torminalis

**Antes:** `provisorio`; meses `[5, 6]`, dificuldade `3`; nota de estacas:

> Estacas herbáceas de rebentos jovens ainda tenros, sob humidade elevada e em abrigo. Maio–junho é indicativo; ajuste ao crescimento local. Enraizamento exigente, sem garantia de sucesso.

**Depois:** `parcial` com a técnica documentada; meses, dificuldade e nota visível **iguais**. A janela local e os pormenores de execução não são declarados confirmados.

**Fonte direta:** [RHS — Sorbus torminalis](https://www.rhs.org.uk/plants/17606/sorbus-torminalis/details). Frase de suporte: “Propagate by seed, softwood cuttings or grafting”. Interpretação limitada: estacas tenras.

## 5. Contagens de estacas por mês

| Mês | Antes | Depois | Variação |
|---|---:|---:|---:|
| Janeiro | 21 | 22 | +1 |
| Fevereiro | 25 | 26 | +1 |
| Março | 6 | 6 | +0 |
| Abril | 5 | 5 | +0 |
| Maio | 31 | 31 | +0 |
| Junho | 58 | 58 | +0 |
| Julho | 64 | 64 | +0 |
| Agosto | 52 | 52 | +0 |
| Setembro | 30 | 30 | +0 |
| Outubro | 7 | 7 | +0 |
| Novembro | 11 | 12 | +1 |
| Dezembro | 21 | 22 | +1 |

**Total de meses acrescentados:** quatro, exclusivamente no louro-cerejo. Nenhuma alteração em `notas.estacas` das 15 outras plantas. Não são criadas novas espécies ou intervenções.

## 6. Execução e segurança do teste

O teste usa o JSON histórico de `3e8585b` através de `git show`, exceto se o ficheiro local já tiver exatamente o hash da base. Assim, **sem opções** reconstrói e valida essa base, mesmo depois de alterações em versões futuras. `--aplicar` exige a base integral; `--verificar` exige o `output_sha256` já preenchido.

```bash
git apply --check agenda-v185-compact.patch
git apply agenda-v185-compact.patch
node revisao/testar-fichas-v185.cjs --aplicar
# Copiar o SHA impresso para output_sha256 em alteracoes-v185.json
node revisao/testar-fichas-v185.cjs --verificar
```

O SHA de saída permanece intencionalmente `null` neste patch; será calculado pelo executante no repositório real. A versão da cache em `sw.js` fica a cargo do publicador. Não alterar testes históricos.

## 7. Casos que o validador estrutural deve aceitar

- **Uma lista de meses aumenta:** louro-cerejo, `[8,9,10] → [8,9,10,11,12,1,2]`.
- **Novas notas mensais:** `1,2,9,10,11,12` do louro-cerejo. Julho (órfã) e agosto não mudam.
- **Nenhuma nota nula passa a texto.**
- **Nenhuma nota existente é removida.**
- **Nenhuma lista de entradas é encurtada ou ampliada.**
- **Revisão do Espargo:** apenas o campo `revisao.divisao`, sem alterar a lista `divisao` nem o método visível.

---

Fontes consultadas em **2026-12-29**. As frases de fonte são excertos curtos; a recomendação mensal precisa de observação da maturação real dos ramos no clima de Castelo de Paiva.
