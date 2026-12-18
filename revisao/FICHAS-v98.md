# Cuidados e fenologia • v98 (base 166fa24)

- **292 registos novos, sem alteração de calendários:** 119 em adubação, 102 em floração, 40 em autóctone e 31 em colheita, em 161 fichas. Não se alteram meses, operações, adubação, estatutos nem os textos de floração/colheita. Os registos não são validações plenas da ficha.
- **Adubação:** 119 revisões parciais. A RHS sustenta a prática genérica de alimentação/cobertura do solo em árvores e fruteiras, **não** as doses, carências ou a necessidade de fertilizar uma parcela. Cada campo conserva a reserva expressa em `nota` e `alcance.por_rever`.
- **Floração:** 102 registos provisórios com um apontador taxonómico para a fonte específica já presente na ficha anterior. **Essas fontes não foram relidas nesta ronda para certificar os períodos de floração**. Mantêm-se por rever os textos e a fenologia local; a referência preserva a data original de consulta. Não se converte a fenologia do estrangeiro em meses para Sardoura.
- **Caráter autóctone:** 40 registos provisórios de valores booleanos já existentes, sem mudar os valores. A classificação por espécie ainda carece de confirmação taxonómica em Flora-On ou equivalente; um portal geral **não** valida uma classificação individual. Por isso, esses registos não declaram fontes individuais nem aspetos verificados. Não usar os valores provisórios como parecer para floresta, RAN ou licenciamento.
- **Colheita:** 31 revisões parciais em fruteiras e vinha com meses já preenchidos. Referência RHS valida apenas critérios gerais de maturação e colheita, **não** os meses de cada cultivar em Sardoura.
- **Geada:** no texto da aveleira foi reposta a variação da sensibilidade das flores por cultivar e fase; no diospireiro reposta a vantagem relativa da floração tardia, sem a confundir com imunidade dos rebentos a geadas. Ambos passam a revisão parcial com fontes específicas e adaptação local provisória.

## Fontes principais

- Utah State University Extension, *Hazelnuts in the Home Orchard*: https://extension.usu.edu/yardandgarden/research/hazelnuts-in-the-home-orchard
- Missouri Botanical Garden, *Diospyros kaki*: https://plantfinder.mobot.org/PlantFinderDetails.aspx?taxonid=279920
- RHS, *Diospyros kaki*: https://www.rhs.org.uk/plants/5919/diospyros-kaki-f/details
- RHS, *Fruit trees: feeding and mulching*: https://www.rhs.org.uk/fruit/fruit-trees/feeding-and-mulching
- RHS, *How to grow trees*: https://www.rhs.org.uk/plants/types/trees/growing-guide
- RHS, *Fruit: harvesting*: https://www.rhs.org.uk/fruit/fruit-trees/harvesting
- Flora-On, Sociedade Portuguesa de Botânica (referencial a consultar por espécie): https://flora-on.pt/

## Aplicação e cautelas

O patch compacto instala `revisao/testar-fichas-v98.cjs`, este documento e altera a cache em `sw.js`. Em cima da base exata `166fa24`, executar `node revisao/testar-fichas-v98.cjs --aplicar` para gerar `plantas.json`. Sem `--aplicar`, o script calcula a saída mas não escreve; se o resultado já estiver instalado, verifica o SHA-256 e contagens. É recusada a aplicação sobre um ficheiro não correspondente à base ou à saída esperada. Depois executar `node revisao/testar-fichas-v98.cjs --verificar` e `node verificar.js --revisao`.

As 292 entradas contam cobertura documental **provisória ou parcial**, não 292 recomendações certificadas. As verificações de origem geográfica, floração e períodos de colheita são prioridades para uma revisão de fontes individuais posterior. A v98 não faz recomendações novas de adubo nem muda a legislação ou a gestão fitossanitária.
