# Agenda do Campo — v178: revisão dos avisos de toxicidade

Base `5c8c001`. Cache `agenda-v178`. Revisão de oito fichas: quatro avisos completados e quatro conservados por falta de fonte que identifique uma parte adicional específica.

## Antes e depois (alterados)

### Crisântemo
**Antes:** O contacto com crisantemos pode provocar alergia na pele. Use luvas se notar irritação.

**Depois:** O contacto com crisantemos pode provocar alergia na pele. Use luvas se notar irritação. Não deixe cães, gatos ou cavalos comer a planta; se ocorrer, contacte o veterinário.

Fontes: RHS, *Potentially harmful garden plants*, https://www.rhs.org.uk/prevention-protection/potentially-harmful-garden-plants ; ASPCA, *Chrysanthemum*, https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/chrysanthemum . A ASPCA refere o género *Chrysanthemum*, não um ensaio da cultivar específica.

### Ginkgo
**Antes:** A polpa que reveste a semente pode irritar a pele e causar mal-estar por ingestão. Use luvas.

**Depois:** A polpa que reveste a semente pode irritar a pele e causar mal-estar por ingestão. Use luvas. Em pessoas, não ingira a polpa e mantenha-a longe das crianças.

Fonte: NC State Extension, *Ginkgo biloba*, https://plants.ces.ncsu.edu/plants/ginkgo-biloba/ .

### Loendro
**Antes:** Toda a planta é muito tóxica por ingestão, mesmo seca. Use luvas, não queime os ramos e não deixe folhas ou restos de poda ao alcance dos animais.

**Depois:** Toda a planta é muito tóxica por ingestão, mesmo seca. Use luvas, não queime os ramos e não deixe folhas ou restos de poda ao alcance dos animais. Impeça a ingestão por pessoas e animais.

Fontes já citadas: NC State Extension, *Nerium oleander*, https://plants.ces.ncsu.edu/plants/nerium-oleander/ ; RHS e Merck (ver `revisao.toxicidade`).

### Glicínia
**Antes:** Não ingira nenhuma parte da planta. Atenção especial às sementes e vagens.

**Depois:** Não ingira nenhuma parte da planta. Atenção especial às sementes e vagens. Impeça a ingestão por pessoas e animais; se ocorrer, procure ajuda médica ou veterinária.

Fontes: Poison Control, https://www.poison.org/articles/virginia-creeper-and-wisteria-toxicity-192 ; ASPCA, https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/wisteria . A ASPCA cobre *Wisteria spp.* e cães, gatos e cavalos.

## Avisos mantidos sem alteração
- **Alecrim:** RHS confirma alergia por contacto, sem identificar uma parte vegetal específica.
- **Salsa:** ASPCA confirma fotossensibilização após ingestão de grandes quantidades por cães, gatos e cavalos; não especifica o órgão vegetal perigoso. Não inferir que a folha na culinária é perigosa.
- **Lúcia-lima:** ASPCA confirma toxicidade veterinária da espécie sob nome sinónimo, mas não permite identificar um órgão específico nem generalizar doses.
- **Tuia-gigante:** RHS classifica *Thuja plicata* como nociva por ingestão e alergénica cutânea, sem atribuir a toxicidade a um órgão definido.

## DGAV — comunicação aos apicultores
O Código de Conduta na Aplicação de Produtos Fitofarmacêuticos, p. 75, indica que apicultores próximos de áreas onde se aplicam produtos **perigosos para abelhas** devem ser avisados com antecedência, por carta ou outro meio conveniente e aceite pelas partes. Fonte: https://www.dgav.pt/wp-content/uploads/2021/09/Codigo-de-Conduta-Aplicacao-de-Produtos-Fitofarmaceuticos_23_09_2021.pdf . O calendário só possui uma tarefa geral de tratamento, **Desinfetar ferramentas**, que não trata da aplicação de fitofármacos. Não foi acrescentado aviso a essa tarefa por falta de encaixe. Também não se alteraram as 26 intervenções individuais.

## Auditoria: avisos que omitem animais cobertos pelas fontes
- **Sardinheira (*Pelargonium spp.*):** o texto visível limita-se a cães e gatos, mas a fonte **já citada na ficha**, ASPCA *Geranium*, abrange também cavalos: https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/geranium . O aviso fica intacto nesta ronda.
- **Laranjeira (*Citrus × sinensis*):** o texto refere cães e gatos. A ASPCA *Orange* inclui cavalos (https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/orange), **mas esta página não constava das fontes citadas na ficha**: é uma fonte adicional identificada nesta auditoria, não um caso confirmado de omissão relativamente à documentação já ligada à ficha.
- **Tangerineira:** a fonte já citada é o guia ASPCA de alimentos para animais, não uma ficha inequívoca de *Citrus reticulata* com abrangência de cavalos; não há fundamento para lhe estender a classificação de laranja-doce sem verificação taxonómica.

Não foi identificada uma outra omissão inequívoca de cavalos, ovelhas, cabras ou bovinos **entre os avisos que se limitam a cães e gatos e as fontes já citadas**; isso não significa que as espécies sejam seguras para outros animais.

## Restrições mantidas
Nada foi mudado em meses, produtos, doses, estados de tratamentos, calendário ou campos de toxicidade fora dos quatro avisos. `plantas.json` conserva 161 fichas. Não foram alterados os outros avisos, nem `testar-revisao.cjs`.
