# Agenda do Campo — v163: segunda auditoria de segurança e revisão das podas

Base: `70e7eae`. Nenhum mês, estado ou dificuldade alterado. `tratamentos.json`, `calendario.json`, `index.html` inalterados.

## Comparação com a lista RHS: taxonomia e decisões

Fonte aberta: [RHS — Potentially harmful garden plants](https://www.rhs.org.uk/prevention-protection/potentially-harmful-garden-plants), secção **Plants potentially harmful to people**.

- **Tomate (*Solanum lycopersicum*)**: aviso novo sustentado pela [ASPCA — Tomato Plant](https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/tomato-plant), secções *Toxicity / Toxic Principles / Clinical Signs*: «ripe fruit is non-toxic». A entrada genérica RHS de *Solanum* ornamental não foi extrapolada.
- **Amendoeira (*Prunus dulcis*)**: aviso novo específico das amêndoas amargas, com [EFSA — Cyanogenic glycosides in food](https://www.efsa.europa.eu/sites/default/files/consultation/consultation/181127-ag.pdf), secções *Occurrence* e *Acute toxicity*: «bitter almonds». A fonte é um documento científico de consulta, não legislação.
- A RHS lista espécies/géneros como **Ginkgo biloba, Chrysanthemum, Hydrangea, Aesculus, Thuja, Ficus carica, Prunus lusitanica, Frangula, Ligustrum, Rhododendron**; as fichas correspondentes já tinham aviso e não foram duplicadas.
- A RHS menciona **Citrus — lemon, lime, bergamot orange**: não se atribuiu o risco de fototoxicidade à laranjeira nem à tangerineira.
- **Beringela (*Solanum melongena*)**: nenhuma das fontes abertas sustenta suficientemente um alerta específico de folhas para a ficha; sem fonte.
- **Nogueira (*Juglans regia*)**: a [ASPCA — Black Walnut](https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/black-walnut) é para *Juglans nigra*; não extrapolar a *J. regia*. Sem fonte específica para casca verde.

## Antes, depois e condições conservadas

### tomate — `toxicidade`

**Antes:** None

**Depois:** Não deixe cães, gatos ou cavalos comerem folhas, caules ou frutos verdes do tomateiro: contêm solanina. O fruto maduro não apresenta este risco.

**Condições conservadas:** Partes verdes e solanina, distinção do fruto maduro; ASPCA, Tomato Plant, Toxicity/Clinical Signs

### amendoeira — `toxicidade`

**Antes:** None

**Depois:** Não coma amêndoas amargas nem as use cruas: podem libertar cianeto ao serem mastigadas. Use apenas amêndoas doces de origem alimentar identificada.

**Condições conservadas:** Risco específico das amêndoas amargas; EFSA, cyanogenic glycosides / acute toxicity

### teixo — `toxicidade`

**Antes:** Folhas, ramos e sementes são muito tóxicos por ingestão, mesmo secos. A polpa vermelha envolve uma semente tóxica: não coma. Use luvas e afaste os restos de crianças, animais e pastagens.

**Depois:** Folhas, ramos e sementes são muito tóxicos por ingestão, mesmo secos. A polpa vermelha envolve uma semente tóxica: não coma. Use luvas; afaste a planta e os restos de crianças, animais e pastagens.

**Condições conservadas:** Folhas, ramos, sementes e restos secos; polpa e semente; luvas, crianças, animais e pastagens

### oliveira — `legal`

**Antes:** Peça autorização antes de arrancar ou cortar rente oliveiras em Portugal continental, salvo o caso de oliveiras isoladas previsto no Decreto-Lei n.º 120/86. Confirme o regime com a CCDR.

**Depois:** Peça autorização antes de arrancar ou fazer corte raso (corte junto à base) de oliveiras em Portugal continental, salvo o caso de oliveiras isoladas previsto no Decreto-Lei n.º 120/86. Confirme o regime com a CCDR.

**Condições conservadas:** Autorização; oliveiras isoladas; DL 120/86; CCDR; termo legal «corte raso»

### amendoeira — `poda[0].tipo`

**Antes:** Em repouso e com tempo seco, retire madeira doente e apenas os ramos dispensáveis à formação e manutenção, segundo a idade da árvore; desinfete ferramentas. Se houver doença do chumbo, prefira o verão. Em fevereiro confirme que ainda está em repouso

**Depois:** Em repouso e com tempo seco, retire ramos doentes ou dispensáveis à forma da árvore; desinfete ferramentas. Se houver doença do chumbo, prefira o verão. Em fevereiro confirme que ainda está em repouso

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### feijoa — `poda[0].tipo`

**Antes:** Não necessita de poda anual por rotina. Se necessário, faça desbaste ligeiro para manter a estrutura; a limpeza de ramos danificados pelo inverno deve esperar pela primavera, depois do frio. Evite cortar a planta como uma sebe se pretende colher fruto

**Depois:** Não pode por rotina. Se necessário, retire alguns ramos para manter a forma; depois do inverno espere pela primavera para limpar danos do frio. Evite aparar como sebe se quer frutos

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### figueira — `poda[0].tipo`

**Antes:** Depois das geadas fortes, retire ramos mortos ou mal colocados e renove gradualmente apenas o necessário. Nas variedades com figos lampos, preserve as pontas dos ramos do ano anterior; ajuste a poda aos figos lampos ou vindimos pretendidos

**Depois:** Depois das geadas fortes, retire ramos mortos ou mal colocados; renove aos poucos. Se dá figos lampos, preserve pontas do ano anterior. Ajuste aos figos lampos ou vindimos pretendidos

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### macieira — `poda[0].tipo`

**Antes:** Em árvores adultas de copa livre e em repouso, depois da queda das folhas e antes de abrir gomos, retire ramos mortos ou cruzados e abra a copa. Preserve madeira de frutificação e pontas produtivas; não encurte todos os rebentos nem faça poda forte

**Depois:** Na árvore adulta de copa livre, pode em repouso, após cair a folha e antes de abrir gomos. Retire ramos mortos ou cruzados; preserve madeira e pontas produtivas. Evite encurtar tudo ou podar forte

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### pereira — `poda[0].tipo`

**Antes:** Em árvores adultas de copa livre e em repouso, depois da queda das folhas e antes de abrir gomos, retire ramos mortos ou cruzados e abra a copa. Preserve madeira de frutificação e pontas produtivas; não encurte todos os rebentos nem faça poda forte

**Depois:** Na árvore adulta de copa livre, pode em repouso, após cair a folha e antes de abrir gomos. Retire ramos mortos ou cruzados; preserve madeira e pontas produtivas. Evite encurtar tudo ou podar forte

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### pistacheiro — `poda[0].tipo`

**Antes:** Na árvore jovem em repouso, escolha ramos principais bem distribuídos. Na adulta, retire ramos partidos ou sobrepostos para entrar luz. Não encurte todos os ramos produtivos; ao cortar pontas, conserve gomos de folha acima dos de flor

**Depois:** Na árvore jovem em repouso, escolha ramos principais espaçados. Na adulta, retire ramos partidos ou sobrepostos. Preserve ramos produtivos e, nas pontas, gomos de folha acima dos de flor

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### kiwi — `poda[0].tipo`

**Antes:** Nas fêmeas adultas, em repouso e antes da subida da seiva, substitua ramos que deram fruto por ramos sãos de um ano bem distribuídos. Nos machos, faça a poda principal após a floração. Pode em tempo seco, deixe plantas com PSA para o fim, retire lenha doente e desinfete ferramentas

**Depois:** Na fêmea em repouso, antes de subir a seiva, substitua ramos que deram fruto por ramos sãos de um ano. No macho, pode após a floração. Em tempo seco, deixe plantas com PSA para o fim; retire lenha doente e desinfete ferramentas

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### mirtilo — `poda[0].tipo`

**Antes:** Nos dois primeiros anos, retire só ramos danificados ou cruzados. No adulto, antes de os gomos abrirem, retire ramos mortos, fracos e rasteiros; renove alguns dos mais velhos pela base e preserve ramos fortes de várias idades com gomos florais

**Depois:** Nos dois primeiros anos, retire só ramos danificados ou cruzados. No adulto, antes de abrir gomos, retire ramos mortos, fracos e rasteiros; renove alguns velhos pela base. Preserve ramos fortes de várias idades com gomos de flor

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### uva_mesa — `poda[0].tipo`

**Antes:** Em repouso, depois da queda da folha e antes de abrir gomos, pode com tempo seco e sem geada forte. Ajuste poda curta ou longa à variedade, vigor e fertilidade dos gomos; não é sempre mais longa que na vinha de vinho. Evite cortes grandes; deixe cepas doentes para o fim e desinfete ferramentas

**Depois:** Em repouso, após cair a folha e antes de abrir gomos, pode sem geada forte e em tempo seco. Ajuste cortes curtos ou longos à variedade, vigor e gomos férteis; não são sempre mais longos que na vinha. Evite cortes grandes; deixe videiras doentes para o fim e desinfete

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### pinheiro_manso — `poda[0].tipo`

**Antes:** Só se necessário, retire ramos baixos sem ferir o anel inchado na base de cada ramo. Faça antes o Manifesto de Abate, Desramação e Circulação de Madeira de Coníferas exigido pelo ICNF; cumpra as regras do nemátodo e dos sobrantes

**Depois:** Só se necessário, retire ramos baixos sem ferir o anel inchado da base. Obtenha antes o Manifesto de Abate, Desramação e Circulação de Madeira de Coníferas (ICNF); cumpra as regras do nemátodo e dos restos

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### fotinia — `poda[0].tipo`

**Antes:** Apare só se necessário para dar forma ou adensar a Photinia × fraseri, na primavera ou verão. Nas sebes, desponte rebentos jovens; prefira tesoura para não cortar as folhas a meio. Evite cortes tardios que provoquem rebentação antes das geadas de outono

**Depois:** Apare Photinia × fraseri só se necessário, na primavera ou verão, para dar forma. Na sebe, corte pontas jovens com tesoura sem cortar folhas a meio. Evite cortes tardios antes das geadas de outono

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### hortensia_carvalho — `poda[0].tipo`

**Antes:** A Hydrangea quercifolia geralmente precisa de pouca poda. Se for necessário reduzir ou dar forma, faça-o logo depois da floração, preservando a madeira para os gomos do ano seguinte. Se essa oportunidade já passou, adie a redução em vez de cortar no fim do verão por calendário

**Depois:** A Hydrangea quercifolia precisa de pouca poda. Se necessário, reduza logo após a floração, preservando ramos com futuros gomos de flor. Se passou essa época, adie em vez de cortar no fim do verão

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### lucia_lima — `poda[0].tipo`

**Antes:** Quando os gomos vivos começarem a abrir depois do frio forte, retire as pontas secas até madeira viva e encurte conforme o vigor, acima de rebentos sãos. Não corte por calendário se a planta ainda não mostrar onde vai rebentar

**Depois:** Depois do frio forte, quando os gomos começarem a abrir, corte pontas secas até madeira viva e encurte acima de rebentos sãos. Espere se ainda não consegue distinguir os ramos vivos

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### pitosporo — `poda[0].tipo`

**Antes:** No Pittosporum tobira isolado, mantenha o porte natural e corte apenas pontas danificadas pelo inverno ou rebentos que saiam do contorno, quando retomar o crescimento. Não trate esta manutenção como uma tosquia de sebe ou uma poda forte obrigatória

**Depois:** No Pittosporum tobira isolado, mantenha a forma natural. Quando recomeçar a crescer, retire pontas danificadas no inverno ou ramos fora do contorno. Não faça tosquia de sebe nem poda forte por rotina

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### roseira — `poda[0].tipo`

**Antes:** Primeiro identifique o tipo. Nas arbustivas que voltam a florir, retire ramos mortos ou cruzados no fim do inverno. Nas trepadeiras, conserve os ramos principais. Não aplique esta poda às de floração única nem corte um número fixo de gomos

**Depois:** Identifique o tipo. Nas arbustivas que voltam a florir, retire ramos mortos ou cruzados no fim do inverno; nas trepadeiras, conserve os principais. Não aplique às de floração única nem conte um número fixo de gomos

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### tamargueira — `poda[1].tipo`

**Antes:** Só nas tamargueiras de floração de primavera, se for necessário, ajuste ligeiramente a forma logo depois da floração, preservando ramos novos para o ano seguinte. Não é uma poda forte anual nem uma segunda poda para as plantas de floração de verão

**Depois:** Nas tamargueiras de floração primaveril, apare ligeiramente se necessário logo após a flor, preservando ramos novos para o ano seguinte. Não faça poda forte anual nem repita nas que florescem no verão

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### tomate — `poda[0].tipo`

**Antes:** Em tomate de crescimento indeterminado conduzido a uma haste, retirar os ladrões; em variedades determinadas/arbustivas não os retirar sistematicamente. Folhas inferiores: retirar apenas quando necessário para sanidade e arejamento

**Depois:** No tomate de crescimento indeterminado conduzido a uma haste, retire rebentos entre folha e caule. Nos determinados/arbustivos não os tire por rotina; remova folhas inferiores só se necessário para arejar e evitar doenças

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### pinheiro_bravo — `poda[0].tipo`

**Antes:** Só se necessário, retire ramos baixos sem ferir o anel inchado na base de cada ramo. Faça antes o Manifesto de Abate, Desramação e Circulação de Madeira de Coníferas exigido pelo ICNF; cumpra as regras do nemátodo e dos sobrantes

**Depois:** Só se necessário, retire ramos baixos sem ferir o anel inchado da base. Obtenha antes o Manifesto de Abate, Desramação e Circulação de Madeira de Coníferas (ICNF); cumpra as regras do nemátodo e dos restos

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### marmeleiro_japao — `poda[0].tipo`

**Antes:** Depois de terminar a floração, pode ligeiramente só se necessário, retirando ramos velhos, cruzados ou mal colocados. Evite a poda de rotina no inverno, que retira gomos de flor. Se quiser colher frutos, conserve os ramos com frutos em formação: a poda depois da floração pode reduzir a colheita desse ano

**Depois:** Após a floração, pode ligeiramente só se necessário: retire ramos velhos, cruzados ou mal colocados. Evite o inverno, que retira botões de flor; preserve ramos com frutos se quiser colhê-los

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### marmeleiro_japao — `poda[1].tipo`

**Antes:** Só nas plantas conduzidas em muro ou espaldeira, faça no verão um ajuste ligeiro dos laterais novos demasiado compridos ou salientes, mantendo a estrutura. Julho é orientativo; evite cortar ramos com frutos se quiser colhê-los

**Depois:** Só nas plantas em muro ou espaldeira, apare no verão ramos laterais novos demasiado longos, mantendo a estrutura. Julho é orientativo; se pretende frutos, não corte os ramos que os têm

**Condições conservadas:** Manutenção das indicações de época, tipo de planta, cortes, exclusões, sanidade e proteção legal; números e palavras de obrigação conferidos contra original

### macieira — `notas.podas.1`

**Antes:** Em árvores adultas de copa livre e em repouso, depois da queda das folhas e antes de abrir gomos, retire ramos mortos ou cruzados e abra a copa. Preserve madeira de frutificação e pontas produtivas; não encurte todos os rebentos nem faça poda forte.

**Depois:** Na árvore adulta de copa livre, pode em repouso, após cair a folha e antes de abrir gomos. Retire ramos mortos ou cruzados; preserve madeira e pontas produtivas. Evite encurtar tudo ou podar forte.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

### macieira — `notas.podas.2`

**Antes:** Em árvores adultas de copa livre e em repouso, depois da queda das folhas e antes de abrir gomos, retire ramos mortos ou cruzados e abra a copa. Preserve madeira de frutificação e pontas produtivas; não encurte todos os rebentos nem faça poda forte.

**Depois:** Na árvore adulta de copa livre, pode em repouso, após cair a folha e antes de abrir gomos. Retire ramos mortos ou cruzados; preserve madeira e pontas produtivas. Evite encurtar tudo ou podar forte.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

### macieira — `notas.podas.12`

**Antes:** Em árvores adultas de copa livre e em repouso, depois da queda das folhas e antes de abrir gomos, retire ramos mortos ou cruzados e abra a copa. Preserve madeira de frutificação e pontas produtivas; não encurte todos os rebentos nem faça poda forte.

**Depois:** Na árvore adulta de copa livre, pode em repouso, após cair a folha e antes de abrir gomos. Retire ramos mortos ou cruzados; preserve madeira e pontas produtivas. Evite encurtar tudo ou podar forte.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

### pereira — `notas.podas.1`

**Antes:** Em árvores adultas de copa livre e em repouso, depois da queda das folhas e antes de abrir gomos, retire ramos mortos ou cruzados e abra a copa. Preserve madeira de frutificação e pontas produtivas; não encurte todos os rebentos nem faça poda forte.

**Depois:** Na árvore adulta de copa livre, pode em repouso, após cair a folha e antes de abrir gomos. Retire ramos mortos ou cruzados; preserve madeira e pontas produtivas. Evite encurtar tudo ou podar forte.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

### pereira — `notas.podas.2`

**Antes:** Em árvores adultas de copa livre e em repouso, depois da queda das folhas e antes de abrir gomos, retire ramos mortos ou cruzados e abra a copa. Preserve madeira de frutificação e pontas produtivas; não encurte todos os rebentos nem faça poda forte.

**Depois:** Na árvore adulta de copa livre, pode em repouso, após cair a folha e antes de abrir gomos. Retire ramos mortos ou cruzados; preserve madeira e pontas produtivas. Evite encurtar tudo ou podar forte.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

### pereira — `notas.podas.12`

**Antes:** Em árvores adultas de copa livre e em repouso, depois da queda das folhas e antes de abrir gomos, retire ramos mortos ou cruzados e abra a copa. Preserve madeira de frutificação e pontas produtivas; não encurte todos os rebentos nem faça poda forte.

**Depois:** Na árvore adulta de copa livre, pode em repouso, após cair a folha e antes de abrir gomos. Retire ramos mortos ou cruzados; preserve madeira e pontas produtivas. Evite encurtar tudo ou podar forte.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

### mirtilo — `notas.podas.2`

**Antes:** Nos dois primeiros anos, retire só ramos danificados ou cruzados. No adulto, antes de os gomos abrirem, retire ramos mortos, fracos e rasteiros; renove alguns dos mais velhos pela base e preserve ramos fortes de várias idades com gomos florais.

**Depois:** Nos dois primeiros anos, retire só ramos danificados ou cruzados. No adulto, antes de abrir gomos, retire ramos mortos, fracos e rasteiros; renove alguns velhos pela base. Preserve ramos fortes de várias idades com gomos de flor.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

### uva_mesa — `notas.podas.1`

**Antes:** Em repouso, depois da queda da folha e antes de abrir gomos, pode com tempo seco e sem geada forte. Ajuste poda curta ou longa à variedade, vigor e fertilidade dos gomos; não é sempre mais longa que na vinha de vinho. Evite cortes grandes; deixe cepas doentes para o fim e desinfete ferramentas.

**Depois:** Em repouso, após cair a folha e antes de abrir gomos, pode sem geada forte e em tempo seco. Ajuste cortes curtos ou longos à variedade, vigor e gomos férteis; não são sempre mais longos que na vinha. Evite cortes grandes; deixe videiras doentes para o fim e desinfete.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

### uva_mesa — `notas.podas.2`

**Antes:** Em repouso, depois da queda da folha e antes de abrir gomos, pode com tempo seco e sem geada forte. Ajuste poda curta ou longa à variedade, vigor e fertilidade dos gomos; não é sempre mais longa que na vinha de vinho. Evite cortes grandes; deixe cepas doentes para o fim e desinfete ferramentas.

**Depois:** Em repouso, após cair a folha e antes de abrir gomos, pode sem geada forte e em tempo seco. Ajuste cortes curtos ou longos à variedade, vigor e gomos férteis; não são sempre mais longos que na vinha. Evite cortes grandes; deixe videiras doentes para o fim e desinfete.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

### fotinia — `notas.podas.4`

**Antes:** Apare só se necessário para dar forma ou adensar a Photinia × fraseri, na primavera ou verão. Nas sebes, desponte rebentos jovens; prefira tesoura para não cortar as folhas a meio. Evite cortes tardios que provoquem rebentação antes das geadas de outono.

**Depois:** Apare Photinia × fraseri só se necessário, na primavera ou verão, para dar forma. Na sebe, corte pontas jovens com tesoura sem cortar folhas a meio. Evite cortes tardios antes das geadas de outono.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

### roseira — `notas.podas.2`

**Antes:** Primeiro identifique o tipo. Nas arbustivas que voltam a florir, retire ramos mortos ou cruzados no fim do inverno. Nas trepadeiras, conserve os ramos principais. Não aplique esta poda às de floração única nem corte um número fixo de gomos.

**Depois:** Identifique o tipo. Nas arbustivas que voltam a florir, retire ramos mortos ou cruzados no fim do inverno; nas trepadeiras, conserve os principais. Não aplique às de floração única nem conte um número fixo de gomos.

**Condições conservadas:** Mesmas condições de poda que o campo de método correspondente; pontuação automática não alterada

## Reserva sobre comprimento

O objetivo de cerca de 200 caracteres foi preferencial. As notas com obrigações legais, identificação de doença ou distinção entre tipos de poda mantêm-se mais longas quando necessário.

## Limitações da auditoria

A lista RHS não é exaustiva e descreve sobretudo riscos humanos; não autoriza concluir que as 103 espécies inicialmente sem aviso sejam inofensivas. Para listas de géneros sem espécie confirmada, não se criaram avisos.
