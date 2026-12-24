# Revisão de toxicidade — v176 corrigida

Base `d8b0bd1`; cache `agenda-v176`. Das 58 fichas: 7 avisos novos; 5 revisões parciais sem aviso; 46 mantidas `null` e provisórias. Nenhum aviso antigo, mês, produto ou tratamento alterado.

## Avisos novos
- **Amoreira**: Em Morus alba, frutos verdes e látex dos ramos ou folhas podem causar mal-estar de estômago e alucinações em pessoas. Não coma frutos verdes nem ingira a seiva. Se houver sintomas, procure ajuda médica. Fonte: https://plants.ces.ncsu.edu/plants/morus-alba/, https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/mulberry-tree
- **Lavanda**: Em Lavandula angustifolia, a ingestão da planta pode causar náuseas e vómitos em cães e gatos; é também tóxica para cavalos. Evite o acesso e contacte o veterinário se houver ingestão. Fonte: https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/lavender
- **Buganvília**: Os caules de Bougainvillea spp. têm espinhos que podem causar feridas em pessoas e animais. Ao podar, use luvas e evite o contacto; mantenha os animais afastados dos ramos cortados. Fonte: https://plants.ces.ncsu.edu/plants/bougainvillea/
- **Alface**: Em Lactuca sativa, a seiva pode irritar a pele de algumas pessoas durante o corte. Evite contacto prolongado e lave a pele após manusear. O aviso não diz respeito ao consumo normal da alface. Fonte: https://plants.ces.ncsu.edu/plants/lactuca-sativa/
- **Endívia**: Em Cichorium endivia, a seiva pode irritar a pele de algumas pessoas ao cortar a planta. Evite o contacto e lave a pele após manusear. O aviso não se refere ao consumo normal das folhas. Fonte: https://plants.ces.ncsu.edu/plants/cichorium-endivia/
- **Espinafre**: Folhas, caules e flores de Spinacia oleracea contêm oxalatos. Em pessoas, grandes quantidades por muito tempo podem prejudicar a absorção de cálcio e ferro. Evite consumo excessivo; procure orientação médica se houver sintomas. Fonte: https://plants.ces.ncsu.edu/plants/spinacia-oleracea/
- **Pimento**: Nas variedades picantes de Capsicum annuum, o fruto com capsaicina pode provocar ardor na boca, olhos ou pele e perturbação digestiva. Evite contacto com olhos; lave a pele e procure assistência se houver sintomas intensos. Fonte: https://plants.ces.ncsu.edu/plants/capsicum-annuum-longum-group/

## Fichas `null` com fonte e revisão parcial
- **Tomilho**: A ASPCA classifica Thymus vulgaris como não tóxico para cães, gatos e cavalos. A ficha é Thymus spp.; outras espécies continuam por avaliar. Fonte: https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/thyme
- **Fúcsia**: A ASPCA classifica Fuchsia spp. como não tóxica para cães, gatos e cavalos (a fonte escreve Fuschsia); não abrange outras espécies animais. Fonte: https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/ladies-ear-drops
- **Jasmim**: A ASPCA classifica Jasminum spp. como não tóxico para cães, gatos e cavalos, abrangendo o género da ficha. Não confundir com plantas apelidadas de falso-jasmim. Fonte: https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/jasmine
- **Lilás**: Extension Horses não considera Syringa vulgaris tóxica para gado, mas recomenda não dar aparas aos cavalos e evitar-lhes o acesso aos arbustos. Não confundir com Melia azedarach. Fonte: https://horses.extension.org/are-lilac-bushes-toxic-to-horses/
- **Roseira**: A ASPCA classifica Rosa spp. como não tóxica para cães, gatos e cavalos. Os espinhos podem provocar ferimentos físicos, distintos de toxicidade química. Fonte: https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/rose

## Sem fonte direta suficiente — `null`, provisório

Aveleira, Castanheiro, Diospireiro, Feijoa, Medronheiro, Oliveira, Pistacheiro, Romãzeira, Framboeseira, Groselheira, Kiwi, Mirtilo, Amieiro, Árvore-de-ferro, Bordo-japonês, Choupo, Corniso-japonês, Freixo, Liquidâmbar, Magnólia-de-flor-grande, Olaia, Pinheiro-manso, Plátano, Salgueiro-cinzento, Stewartia, Tília, Vidoeiro, Budleia, Forsítia, Hamamélis, Osmanto, Quaresmeira, Tamargueira, Chicória, Ervilha, Melancia, Jacarandá, Magnólia-pepino, Madeira-amarela, Choupo-negro, Choupo-branco, Choupo-tremedor, Sorveira, Ulmeiro, Pereira-brava, Pinheiro-bravo.

As fontes da NC State sobre Parrotia persica, Acer palmatum, Punica granatum, Fraxinus angustifolia subsp. oxycarpa e Cladrastis kentukea não especificam risco toxicológico; por isso não foi feita inferência. Merck refere aborto por agulhas de Pinus ponderosa em bovinos, não documentado para P. pinea nem P. pinaster. ASPCA Thyme refere apenas Thymus vulgaris.

## Testes

O teste autónomo lê a base e verifica os 12 registos; usa os dados históricos de d8b0bd1 quando tratamentos.json ou calendario.json avançarem; não altera testar-revisao.cjs.
