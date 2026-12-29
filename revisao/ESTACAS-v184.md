# Estacas v184 — 29/12/2026

Base `44b16c4`; cache `agenda-v184`. 14 revisões parciais, Hamamélis e Osmanto mantêm-se provisórios.

## Risco de regressão na validação v173

**Atenção:** duas notas passam de `null` a texto: Feijoa e Loureiro. Espargo perde apenas a frase não comprovada dos três anos. Não são removidas chaves de notas, nem alterado o tamanho das listas de estacas. O validador histórico pode necessitar de exceções exatas para estas alterações; não foi alterado.

## Antes/depois, fonte direta e alcance

### Feijoa — *Acca sellowiana*
- Meses: `[6, 7, 8]` → `[6, 7, 8]`.
- Nota antes: null.
- Nota depois: "No verão, escolha ramos semilenhosos: base já firme e ponta ainda flexível. Mantenha-os em substrato húmido.".
- Fonte direta: [RHS — Acca sellowiana](https://www.rhs.org.uk/plants/26630/acca-sellowiana/details).
- Frase de suporte (secção Propagation): “Propagate by semi-ripe cuttings in summer”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. verão confirmado; meses exatos e dificuldade por verificar.

### Loureiro — *Laurus nobilis*
- Meses: `[8, 9, 10]` → `[8, 9, 10]`.
- Nota antes: null.
- Nota depois: "Use estacas semilenhosas: ramos com base firme e ponta flexível. Mantenha o substrato húmido até enraizarem.".
- Fonte direta: [RHS — Laurus nobilis](https://www.rhs.org.uk/plants/9876/laurus-nobilis/details).
- Frase de suporte (secção Propagation): “Propagate by seed, layering or semi-hardwood cuttings”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. tipo confirmado; fonte não fixa agosto–outubro.

### Azereiro — *Prunus lusitanica*
- Meses: `[6, 7, 8]` → `[6, 7]`.
- Nota antes: "Use rebentos tenros no início do verão ou com base firme (semilenhosos) e talão (lasca de madeira velha) em julho/agosto. Setembro/outubro exigem condições controladas.".
- Nota depois: "Use rebentos tenros do crescimento novo (estacas herbáceas) no início do verão, em substrato leve e húmido.".
- Fonte direta: [RHS — Prunus lusitanica](https://www.rhs.org.uk/plants/14003/prunus-lusitanica/details).
- Frase de suporte (secção Propagation): “Propagate by softwood cuttings in early summer”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. agosto retirado; espécie indica estacas tenras no início do verão.

### Cerejeira-brava — *Prunus avium (silvestre)*
- Meses: `[6, 7]` → `[6, 7]`.
- Nota antes: "No início do verão, experimente pontas tenras em vaso aquecido por baixo (calor de fundo). A pega é difícil; em julho os rebentos podem estar demasiado firmes.".
- Nota depois: "No início do verão, experimente pontas tenras em vaso aquecido por baixo (calor de fundo). A pega é difícil; em julho os rebentos podem estar demasiado firmes.".
- Fonte direta: [RHS — Prunus avium](https://www.rhs.org.uk/plants/13950/prunus-avium/details).
- Frase de suporte (secção Propagation): “softwood cuttings in early summer with bottom heat can be successful”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. junho–julho indicativo; dificuldade e final de julho por verificar.

### Ginkgo — *Ginkgo biloba*
- Meses: `[6, 7, 8]` → `[6, 7, 8]`.
- Nota antes: "Corte rebentos do ano com base firme e ponta flexível (semilenhosos). De junho a agosto, escolha pelo estado do ramo.".
- Nota depois: "Corte rebentos do ano com base firme e ponta flexível (semilenhosos). De junho a agosto, escolha pelo estado do ramo.".
- Fonte direta: [RHS — Ginkgo biloba](https://www.rhs.org.uk/plants/7990/ginkgo-biloba/details).
- Frase de suporte (secção Propagation): “Propagate by seed or semi-hardwood cuttings”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. espécie confirma semilenhosas; meses exatos não especificados.

### Sanguinho-de-água — *Frangula alnus*
- Meses: `[6, 7, 8]` → `[6, 7]`.
- Nota antes: "Corte rebentos parcialmente firmes no início do verão. Em julho e agosto, confirme a maturação do ramo; a pega pode ser menos previsível.".
- Nota depois: "Use estacas semilenhosas (base firme, ponta flexível) no início do verão; mantenha o substrato húmido.".
- Fonte direta: [RHS — Frangula alnus](https://www.rhs.org.uk/plants/158867/frangula-alnus/details).
- Frase de suporte (secção Propagation): “Propagate by seed or semi-ripe cuttings in early summer”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. agosto retirado: fonte diz início do verão.

### Hamamélis — *Hamamelis spp.*
- Meses: `[6, 7]` → `[6, 7]`.
- Nota antes: null.
- Nota depois: null.
- **Provisório sem alteração.** género sem espécie determinada; cultivar RHS primavera não se extrapola. A fonte de espécie ou cultivar não prova o registo genérico.

### Louro-cerejo — *Prunus laurocerasus*
- Meses: `[7, 8, 9, 10]` → `[8, 9, 10]`.
- Nota antes: "Faça estacas semilenhosas (base firme) no fim do verão/outono; no fim do outono e inverno, use ramos maduros e duros. Julho pode ser cedo.".
- Nota depois: "No fim do verão e outono, use ramos semilenhosos: base firme e ponta flexível. Mantenha o substrato húmido.".
- Fonte direta: [RHS — Prunus laurocerasus](https://www.rhs.org.uk/plants/13977/prunus-laurocerasus/details).
- Frase de suporte (secção Propagation): “semi-ripe cuttings from late summer to autumn or hardwood cuttings from late autumn to late winter”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. julho retirado; trecho sobre inverno eliminado porque fora da janela.

### Jasmim — *Jasminum officinale*
- Meses: `[5, 6, 7, 8, 9]` → `[6, 7, 8]`.
- Nota antes: "Use ramos maduros e duros no repouso ou, no verão, rebentos com base firme e ponta flexível (semilenhosos). Ponha em mistura leve e húmida.".
- Nota depois: "No verão, use estacas semilenhosas: ramos com base firme e ponta ainda flexível. Coloque em substrato leve e húmido.".
- Fonte direta: [RHS — Jasminum officinale](https://www.rhs.org.uk/plants/9454/jasminum-officinale/details).
- Frase de suporte (secção Propagation): “Propagate by layering, hardwood cuttings or semi-hardwood cuttings”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. maio/setembro retirados; ramo lenhoso de repouso removido da tarefa de verão.

### Osmanto — *Osmanthus spp.*
- Meses: `[7, 8, 9]` → `[7, 8, 9]`.
- Nota antes: null.
- Nota depois: null.
- **Provisório sem alteração.** espécies com comportamentos diferentes: O. fragrans e O. heterophyllus não bastam para validar Osmanthus spp.. A fonte de espécie ou cultivar não prova o registo genérico.

### Pitósporo — *Pittosporum tobira*
- Meses: `[7, 8, 9]` → `[7, 8, 9]`.
- Nota antes: "Corte ramos do ano de julho a setembro, conforme a maturação do rebento, não apenas pelo mês.".
- Nota depois: "Corte ramos do ano de julho a setembro, conforme a maturação do rebento, não apenas pelo mês.".
- Fonte direta: [RHS — Pittosporum tobira](https://www.rhs.org.uk/plants/13205/pittosporum-tobira/details).
- Frase de suporte (secção Propagation): “Propagate by seed or semi-hardwood cuttings”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. tipo confirmado, meses ainda não validados na fonte.

### Jacarandá — *Jacaranda mimosifolia*
- Meses: `[6, 7]` → `[6, 7]`.
- Nota antes: "No início do verão, corte rebentos jovens com base firme e ponha em mistura própria para enraizar estacas.".
- Nota depois: "No início do verão, corte rebentos jovens com base firme e ponha em mistura própria para enraizar estacas.".
- Fonte direta: [RHS — Jacaranda mimosifolia](https://www.rhs.org.uk/plants/9429/jacaranda-mimosifolia/details).
- Frase de suporte (secção Propagation): “Propagate from seed or by semi-ripe cuttings”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. semilenhosas confirmadas, meses exatos por verificar.

### Mélia (amargoseira) — *Melia azedarach*
- Meses: `[6, 7, 8]` → `[6, 7, 8]`.
- Nota antes: "No verão, faça estacas de pontas tenras (herbáceas), em abrigo com vaso aquecido por baixo (calor de fundo).".
- Nota depois: "No verão, faça estacas de pontas tenras (herbáceas), em abrigo com vaso aquecido por baixo (calor de fundo).".
- Fonte direta: [RHS — Melia azedarach](https://www.rhs.org.uk/plants/57957/melia-azedarach/details).
- Frase de suporte (secção Propagation): “root softwood cuttings with bottom heat in summer”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. verão confirmado; meses exatos e dificuldade por verificar.

### Cipreste-de-Monterey — *Cupressus macrocarpa*
- Meses: `[8, 9]` → `[8, 9]`.
- Nota antes: "Para variedades como «Goldcrest», use rebentos vigorosos com base firme (semilenhosos) ou maduros e duros (lenhosos), no fim do verão.".
- Nota depois: "Para variedades como «Goldcrest», use rebentos vigorosos com base firme (semilenhosos) ou maduros e duros (lenhosos), no fim do verão.".
- Fonte direta: [RHS — Cupressus macrocarpa](https://www.rhs.org.uk/plants/5074/cupressus-macrocarpa/details).
- Frase de suporte (secção Propagation): “Propagate by seed or semi-hardwood cuttings”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. RHS confirma semilenhosas; lenhosas e meses exatos não validados.

### Teixo — *Taxus baccata*
- Meses: `[9, 10, 11]` → `[9, 10, 11]`.
- Nota antes: "Use ramos com base firme e ponta flexível (estacas semilenhosas), ou maduros e duros (lenhosas), com hormona em abrigo húmido. Enraízam devagar, ao longo de vários meses.".
- Nota depois: "Use ramos com base firme e ponta flexível (estacas semilenhosas), ou maduros e duros (lenhosas), com hormona em abrigo húmido. Enraízam devagar, ao longo de vários meses.".
- Fonte direta: [RHS — Taxus baccata](https://www.rhs.org.uk/plants/18001/taxus-baccata/details).
- Frase de suporte (secção Propagation): “Propagate by seed or semi-hardwood cuttings”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. lenhosas não confirmadas pela fonte; apenas semilenhosas consideradas verificadas.

### Lima-dedo (caviar-cítrico) — *Citrus australasica*
- Meses: `[6, 7, 8]` → `[6, 7, 8]`.
- Nota antes: "Use estacas semilenhosas (base firme, ponta flexível) com hormona, em abrigo quente e húmido.".
- Nota depois: "Use estacas semilenhosas (base firme, ponta flexível) com hormona, em abrigo quente e húmido.".
- Fonte direta: [RHS — Citrus australasica](https://www.rhs.org.uk/plants/243579/citrus-australasica-f/details).
- Frase de suporte (secção Propagation): “Propagate by semi-ripe cuttings in summer”.
- **Estado:** parcial; `tecnica` verificada; `meses`, `dificuldade` e `texto` integral por rever. verão e tipo confirmados; hormona e dificuldade permanecem por verificar.

## Espargo — remoção pontual

- Antes: Com a planta em repouso, levante uma coroa adulta; divida-a em partes com raízes e gomos vivos. Replante logo, sem colher rebentos no ano de instalação. Não divida a mesma coroa mais de uma vez em três anos
- Depois: Com a planta em repouso, levante uma coroa adulta; divida-a em partes com raízes e gomos vivos. Replante logo, sem colher rebentos no ano de instalação
- A regra de intervalo mínimo de três anos não foi encontrada em fonte direta da espécie e não pode continuar afirmada como facto. A revisão continua parcial e não muda meses.

## Contagens de estacas, janeiro–dezembro

| Mês | Antes | Depois |
|---|---:|---:|
| 1 | 21 | 21 |
| 2 | 25 | 25 |
| 3 | 6 | 6 |
| 4 | 5 | 5 |
| 5 | 32 | 31 |
| 6 | 58 | 58 |
| 7 | 65 | 64 |
| 8 | 54 | 52 |
| 9 | 31 | 30 |
| 10 | 7 | 7 |
| 11 | 11 | 11 |
| 12 | 21 | 21 |

## Aplicação

```bash
git apply --check agenda-v184-compact.patch
git apply agenda-v184-compact.patch
node revisao/testar-fichas-v184.cjs --aplicar
```

Preencher `output_sha256` no manifesto com o SHA impresso e executar `node revisao/testar-fichas-v184.cjs --verificar`. Alterar cache separadamente.
