# Estatuto autóctone e fenologia — v99 (base c53970a)

**Data da revisão:** 18-12-2026. **Âmbito:** 40 alterações aos registos da v98: 24 `autoctone` de `provisorio` para `confirmado`, 15 `floracao` de `provisorio` para `parcial` e uma `colheita` de `provisorio` para `parcial`. Mantidos intactos os valores booleanos, textos, meses de colheita, operações e calendários. A cache passa a `agenda-v99`.

## Método

- **Autóctone:** consulta por táxon na Flora-On para Portugal continental (Sociedade Portuguesa de Botânica). Os 24 resultados selecionados identificam explicitamente a origem autóctone; cada registo contém o seu URL de pesquisa específico e o táxon consultado. `confirmado` aplica-se exclusivamente ao **estatuto da espécie em Portugal continental**, não à ocorrência espontânea em Sardoura, à proveniência de uma árvore comprada, nem à qualidade genética para reflorestação. No caso de *Ficus carica*, «autóctone (apófito)» é a formulação da Flora-On; para *Prunus lusitanica* e *Fraxinus angustifolia* ficou registada a reserva infraespecífica. *Sorbus torminalis* é nativa mas a distribuição documentada é restrita sobretudo ao nordeste português.
- **Floração:** 15 perfis/guias RHS por espécie ou grupo de cultivo com informação explícita sobre floração. O `texto` geral passa a ter uma fonte individual e o registo fica `parcial` porque **não** valida os meses exatos, cultivares ou datas efetivas de Sardoura. Nem todos os detalhes de cada texto herdeiro são cobertos pelas fontes; onde necessário, verificar as afirmações adicionais numa ronda própria.
- **Colheita:** *Citrus australasica* passa de `provisorio` para `parcial` com a ficha RHS que indica maturação no final do outono. Os meses [10, 11, 12] da base **não** se tornam confirmados; a transferência dos dados do Reino Unido para Sardoura exige observações locais.
- **Casos deliberadamente não promovidos:** *Pinus pinea* aparece na Flora-On como «possivelmente autóctone»; *Populus alba* é considerado nativo apenas no quadrante sudeste (com presença introduzida no restante território); *Castanea sativa* tem debate histórico sobre a origem. Não transformar estes estatutos em certezas binárias sem análise específica. Também ficam para revisão outros táxones de origem incerta ou com períodos fenológicos sem fonte explícita suficientemente específica.

## Fontes principais e manifesto

O ficheiro `revisao/fontes-fichas-v99.json` contém **uma entrada por registo alterado**, com URL e o âmbito. Fontes:

- Flora-On, Sociedade Portuguesa de Botânica: https://flora-on.pt/
- Royal Horticultural Society, fichas por espécie e guias de cultivo: https://www.rhs.org.uk/
- Exemplo autóctone: *Corylus avellana*: https://flora-on.pt/?q=Corylus+avellana
- Exemplo com ressalva geográfica (não promovido): *Populus alba*: https://flora-on.pt/?q=Populus+alba
- Exemplo fenologia: *Prunus lusitanica*: https://www.rhs.org.uk/plants/14003/prunus-lusitanica/details
- Colheita de *Citrus australasica*: https://www.rhs.org.uk/plants/243579/citrus-australasica-f/details

## Aplicação e validação

O patch compacto **não inclui** `plantas.json`. Em clone exatamente no commit `c53970a`:

```sh
git apply agenda-v99-compact.patch
node revisao/testar-fichas-v99.cjs --aplicar
node revisao/testar-fichas-v99.cjs --verificar
node verificar.js --revisao
```

O script v99 fixa os SHA-256 de entrada/saída, é idempotente e verifica que não mudou nenhum campo operacional nem qualquer revisão alheia ao manifesto. O teste v98 foi ajustado para consultar `git show c53970a:plantas.json` ao ser executado sobre versões posteriores, seguindo o procedimento dos testes anteriores. A correção v97 já está incluída na base `c53970a` e por isso não é repetida como alteração no patch.

Num ZIP sem histórico Git, a bateria completa de testes históricos pode falhar por ausência das revisões anteriores. Validar os 48 testes num clone com todo o histórico antes de publicar. A rotina v99 funciona sem Git se for executada sobre o `plantas.json` exato de `c53970a`.
