# Tratamentos e animais — v174

**Base:** `fd24c8e` · **cache:** `agenda-v174` · **data documental:** 23/12/2026

## Limites e critérios

- Apenas `tratamentos.json` é alterado entre os três ficheiros de dados. A cache, os testes e este relatório acompanham o patch.
- 164 intervenções preservadas; 27 textos mudam (26 cláusulas legais SIFITO, das quais duas também ganham cuidado com cobre, e uma monitorização de amendoeira).
- Nunca são fixados dias de reentrada ou prazos universais de pastoreio: são condições dependentes do rótulo e do produto autorizado.
- Nenhum produto comercial, dose ou substância ativa nova. Não há alterações a meses, tipos, problemas, estados ou listas de espécies.

## A — Cobre e ovelhas

A Merck descreve acumulação de cobre no fígado e possibilidade de crise súbita em ruminantes, com sensibilidade especial das ovelhas. A FiBL descreve o transporte de cobre aplicado à videira para a vegetação de pastoreio e o risco de ingestão. **Nenhuma destas fontes fornece um período fixo de exclusão válido para todas as pulverizações**.

- [Merck — Copper Toxicosis in Animals](https://www.merckvetmanual.com/toxicology/copper-toxicosis/copper-toxicosis-in-animals), secções *Clinical Findings of Copper Toxicosis* e *Treatment and Control*. Síntese: o cobre pode acumular-se no fígado antes de se manifestarem sinais graves.
- [FiBL — Sheep in vineyards](https://www.fibl.org/en/themes/projectdatabase/projectitem/project/1323), secção *Abstract*. Síntese: parte do cobre aplicado pode atingir vegetação pastada e ser ingerido por ovelhas.

Aviso incluído nas duas intervenções da nogueira: **«Se usar cobre, não deixe ovelhas pastar na área tratada até cumprir as condições do rótulo.»**

## B — Cláusula SIFITO (aplicada)

Fonte oficial aberta: [DGAV, Manual de Rotulagem de Produtos Fitofarmacêuticos, rev. 2](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf), página 14, indicação de intervalo de segurança e reentrada para acesso de pessoas **ou animais** à cultura tratada. A [DGAV, Código de Boas Práticas de Higiene dos Alimentos para Animais](https://www.dgav.pt/wp-content/uploads/2023/03/CodigoBoasPraticasHigieneAlimentosAnimais-Julho-2011-final.pdf), página 7, secção *Pastoreio*, manda respeitar um repouso suficiente depois de aplicações antes de pastorear.

**Antes** (frase final existente):

> Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois** (mesma frase, com condição adicional):

> Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**26 intervenções fitofarmacêuticas ativas alteradas.** A 27.ª, suspensa na figueira, permanece intacta. A frase longa original sobre autorização SIFITO, cultura, problema e tipo de utilizador não foi encurtada.

## C — Restos vegetais

A auditoria de todas as intervenções encontrou uma monitorização da **amendoeira** que manda retirar expressamente **ramos** infetados. A referência [Merck — Cyanide Poisoning in Animals](https://www.merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals), secção *Etiology and Pathogenesis*, inclui Prunus spp. e o risco de tecidos danificados/murchos. Foi acrescentado: **«Não deixe os ramos cortados ao alcance dos animais de pastoreio.»**

As restantes notas de *Prunus* nesta base mandam sobretudo retirar **frutos** doentes, não ramos destinados a pastagens; não acrescentei avisos genéricos sem a condição pedida. Kiwi retira ramos doentes por PSA, mas não consta do conjunto de plantas com aviso específico de ingestão de restos por gado.

## D — Iscos, armadilhas e barreiras

- **0 intervenções com iscos** identificados pelo texto (rodenticidas ou moluscicidas). A nota de lesmas apenas manda recolher à mão e ponderar tratamento autorizado; não recomenda iscos.
- **12 intervenções com armadilhas** de monitorização, sobretudo feromonas, placas ou armadilhas de observação. Não há fundamento para lhes acrescentar um alerta sobre envenenamento de cães por iscos que não são recomendados.
- **0 ocorrências literais de barreiras** em `tratamentos.json` nesta base. Não se alterou este ponto.

## E — Abelhas: propostas sem aplicação

- **0 intervenções mencionam literalmente «abelhas»** entre as 164.
- **6 das 26 intervenções fitofarmacêuticas ativas** mencionam expressamente flores, floração ou botões florais: ameixeira/damasqueiro (moniliose), amendoeira (moniliose), videira (oídio), nogueira (bacteriose, 2 intervenções) e couves/brócolos (lagartas).
- Proposta, não aplicada: nestas seis e noutras intervenções que possam coincidir com floração na parcela (ex.: roseira e citrinos), confirmar no rótulo restrições sobre abelhas, polinizadores, flores de culturas e infestantes. Não se deve presumir risco equivalente para todos os produtos nem afirmar uma janela local de floração a partir de meses genéricos.
- Fonte: [DGAV — Código de Conduta na Aplicação de Produtos Fitofarmacêuticos](https://www.dgav.pt/wp-content/uploads/2021/09/Codigo-de-Conduta-Aplicacao-de-Produtos-Fitofarmaceuticos_23_09_2021.pdf), secção de proteção de abelhas e outros polinizadores (condições do rótulo e informação aos apicultores).

## F — Antes e depois integral das 27 intervenções

Os metadados novos de fonte são visíveis no manifesto `alteracoes-v174.json`, com título, URL, secção e `sustenta:["texto"]`.

### 1. Macieira e pereira — intervenção 0

**Antes:**

> Cochonilhas e afídeos: procure-os nos ramos durante o repouso e quando os gomos começarem a inchar. Avalie ataques anteriores e o risco atual; só pondere tratar se houver infestação. Não trate só por ser inverno. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Cochonilhas e afídeos: procure-os nos ramos durante o repouso e quando os gomos começarem a inchar. Avalie ataques anteriores e o risco atual; só pondere tratar se houver infestação. Não trate só por ser inverno. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 2. Macieira e pereira — intervenção 1

**Antes:**

> Pedrado: vigie gomos a abrir, folhas, frutos e previsão de chuva, sobretudo nas variedades sensíveis. A prevenção deve começar antes da infeção, conforme o aviso agrícola e a fase de cada espécie. Recolha folhas e frutos afetados para reduzir a doença no ano seguinte. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Pedrado: vigie gomos a abrir, folhas, frutos e previsão de chuva, sobretudo nas variedades sensíveis. A prevenção deve começar antes da infeção, conforme o aviso agrícola e a fase de cada espécie. Recolha folhas e frutos afetados para reduzir a doença no ano seguinte. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 3. Pessegueiro e nectarina — intervenção 0

**Antes:**

> Lepra: vigie os primeiros sinais de inchamento e abertura dos gomos, antes de surgirem folhas. A prevenção precede os sintomas; siga a fase da árvore, os ataques anteriores e o aviso agrícola. Junto a paredes, proteja da chuva se possível; retire folhas deformadas antes de produzirem esporos. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Lepra: vigie os primeiros sinais de inchamento e abertura dos gomos, antes de surgirem folhas. A prevenção precede os sintomas; siga a fase da árvore, os ataques anteriores e o aviso agrícola. Junto a paredes, proteja da chuva se possível; retire folhas deformadas antes de produzirem esporos. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 4. Pessegueiro e nectarina — intervenção 2

**Antes:**

> Lepra: reveja o histórico de folhas deformadas e os avisos à queda da folha. Confirme se o rótulo abrange o pessegueiro ou a nectarina e esta fase. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Lepra: reveja o histórico de folhas deformadas e os avisos à queda da folha. Confirme se o rótulo abrange o pessegueiro ou a nectarina e esta fase. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 5. Ameixeira e damasqueiro — intervenção 0

**Antes:**

> Moniliose: vigie desde os botões florais até à queda das pétalas, sobretudo com chuva. No damasqueiro, o risco pode começar antes da flor abrir. Se necessário, previna a infeção segundo a fase da árvore, a variedade e o aviso agrícola. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Moniliose: vigie desde os botões florais até à queda das pétalas, sobretudo com chuva. No damasqueiro, o risco pode começar antes da flor abrir. Se necessário, previna a infeção segundo a fase da árvore, a variedade e o aviso agrícola. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 6. Cerejeira — intervenção 2

**Antes:**

> Cancro bacteriano: procure zonas deprimidas de casca morta. À queda da folha, avalie o risco segundo os avisos. Confirme o diagnóstico. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Cancro bacteriano: procure zonas deprimidas de casca morta. À queda da folha, avalie o risco segundo os avisos. Confirme o diagnóstico. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 7. Amendoeira — intervenção 0

**Antes:**

> Moniliose: vigie a floração com tempo húmido, sobretudo em variedades sensíveis ou se já houve ataques. Pondere prevenção no início da floração segundo o aviso agrícola. O crivado é outra doença: avalie-a e decida separadamente. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Moniliose: vigie a floração com tempo húmido, sobretudo em variedades sensíveis ou se já houve ataques. Pondere prevenção no início da floração segundo o aviso agrícola. O crivado é outra doença: avalie-a e decida separadamente. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 8. Amendoeira — intervenção 1

**Antes:**

> Crivado: considere o histórico de pequenas manchas que deixam furos nas folhas. À queda da folha, siga os avisos para a amendoeira. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Crivado: considere o histórico de pequenas manchas que deixam furos nas folhas. À queda da folha, siga os avisos para a amendoeira. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 9. Amendoeira — intervenção 2

**Antes:**

> Da floração ao verão, procure flores e rebentos secos (moniliose) e manchas nas folhas que deixam furos (crivado), sobretudo após chuva. Retire frutos mumificados e ramos infetados em tempo seco.

**Depois:**

> Da floração ao verão, procure flores e rebentos secos (moniliose) e manchas nas folhas que deixam furos (crivado), sobretudo após chuva. Retire frutos mumificados e ramos infetados em tempo seco. Não deixe os ramos cortados ao alcance dos animais de pastoreio.

**Fonte(s) nova(s):** [Merck Veterinary Manual — Cyanide Poisoning in Animals](https://www.merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals) — Etiology and Pathogenesis: Prunus spp. e tecidos danificados ou murchos

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 10. Oliveira — intervenção 2

**Antes:**

> Com as chuvas de outono, avalie separadamente o olho-de-pavão nas folhas e a gafa nos frutos. Uma autorização para uma doença pode não abranger a outra. Atenção à proximidade da colheita. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Com as chuvas de outono, avalie separadamente o olho-de-pavão nas folhas e a gafa nos frutos. Uma autorização para uma doença pode não abranger a outra. Atenção à proximidade da colheita. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 11. Videira e uva de mesa — intervenção 0

**Antes:**

> Míldio: vigie os rebentos a abrir, a chuva e as folhas molhadas por orvalho ou nevoeiro. Avalie também o risco desta parcela. Se houver risco, previna a infeção antes de aparecerem manchas, conforme a fase da vinha e os avisos de Entre Douro e Minho. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Míldio: vigie os rebentos a abrir, a chuva e as folhas molhadas por orvalho ou nevoeiro. Avalie também o risco desta parcela. Se houver risco, previna a infeção antes de aparecerem manchas, conforme a fase da vinha e os avisos de Entre Douro e Minho. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 12. Videira e uva de mesa — intervenção 1

**Antes:**

> Oídio: procure pó branco nas folhas, rebentos e cachos, da pré-floração até os bagos começarem a mudar de cor (pintor). Pode surgir sem chuva. Areje a copa, evite excesso de vigor e não retire folhas em excesso. Siga os avisos para prevenir antes de aparecer pó nos cachos. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Oídio: procure pó branco nas folhas, rebentos e cachos, da pré-floração até os bagos começarem a mudar de cor (pintor). Pode surgir sem chuva. Areje a copa, evite excesso de vigor e não retire folhas em excesso. Siga os avisos para prevenir antes de aparecer pó nos cachos. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 13. Citrinos — intervenção 3

**Antes:**

> Aguado: vigie após chuva no outono, inverno e primavera. Melhore a drenagem e evite água junto do tronco. Se necessário, previna antes da infeção conforme o aviso; qualquer repetição depende do tempo e do rótulo. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Aguado: vigie após chuva no outono, inverno e primavera. Melhore a drenagem e evite água junto do tronco. Se necessário, previna antes da infeção conforme o aviso; qualquer repetição depende do tempo e do rótulo. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 14. Nogueira — intervenção 0

**Antes:**

> Bacteriose: vigie gomos e flores desde que começam a abrir, sobretudo com chuva e ataques anteriores. Siga o aviso agrícola. Se ponderar cobre, não o aplique com flores femininas abertas; confirme a autorização para esta doença. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Bacteriose: vigie gomos e flores desde que começam a abrir, sobretudo com chuva e ataques anteriores. Siga o aviso agrícola. Se ponderar cobre, não o aplique com flores femininas abertas; confirme a autorização para esta doença. Se usar cobre, não deixe ovelhas pastar na área tratada até cumprir as condições do rótulo. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada; [FiBL — Sheep in vineyards: toxicity risk evaluation of vineyard copper treatment on sheep](https://www.fibl.org/en/themes/projectdatabase/projectitem/project/1323) — Abstract: tratamentos cúpricos, deposição na pastagem e possível ingestão por ovelhas; [Merck Veterinary Manual — Copper Toxicosis in Animals](https://www.merckvetmanual.com/toxicology/copper-toxicosis/copper-toxicosis-in-animals) — Clinical Findings of Copper Toxicosis; Treatment and Control: acumulação no fígado e vulnerabilidade das ovelhas

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 15. Nogueira — intervenção 1

**Antes:**

> Bacteriose e antracnose: confirme qual a doença; a autorização para uma não serve para a outra. Vigie chuva e folhas novas, siga o aviso agrícola e, se ponderar cobre contra bacteriose, espere pelo fim da floração feminina. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Bacteriose e antracnose: confirme qual a doença; a autorização para uma não serve para a outra. Vigie chuva e folhas novas, siga o aviso agrícola e, se ponderar cobre contra bacteriose, espere pelo fim da floração feminina. Se usar cobre, não deixe ovelhas pastar na área tratada até cumprir as condições do rótulo. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada; [FiBL — Sheep in vineyards: toxicity risk evaluation of vineyard copper treatment on sheep](https://www.fibl.org/en/themes/projectdatabase/projectitem/project/1323) — Abstract: tratamentos cúpricos, deposição na pastagem e possível ingestão por ovelhas; [Merck Veterinary Manual — Copper Toxicosis in Animals](https://www.merckvetmanual.com/toxicology/copper-toxicosis/copper-toxicosis-in-animals) — Clinical Findings of Copper Toxicosis; Treatment and Control: acumulação no fígado e vulnerabilidade das ovelhas

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 16. Kiwi — intervenção 1

**Antes:**

> PSA: vigie os cortes da poda de inverno. Se houver risco, avalie prevenção após podar segundo o aviso agrícola. Tratar não cura ramos infetados: limpe as ferramentas e retire material doente. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> PSA: vigie os cortes da poda de inverno. Se houver risco, avalie prevenção após podar segundo o aviso agrícola. Tratar não cura ramos infetados: limpe as ferramentas e retire material doente. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 17. Kiwi — intervenção 2

**Antes:**

> PSA: após a colheita e com a queda das folhas, vigie pequenas feridas que facilitam a infeção. Avalie prevenção segundo o aviso agrícola. Esta fase é diferente da proteção dos cortes da poda. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> PSA: após a colheita e com a queda das folhas, vigie pequenas feridas que facilitam a infeção. Avalie prevenção segundo o aviso agrícola. Esta fase é diferente da proteção dos cortes da poda. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 18. Tomate — intervenção 0

**Antes:**

> Míldio: vigie após chuva, nevoeiro, orvalho ou rega que molhe as folhas. Regue ao solo, siga a previsão e o aviso agrícola. Se necessário, previna antes de a doença destruir folhas e frutos. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Míldio: vigie após chuva, nevoeiro, orvalho ou rega que molhe as folhas. Regue ao solo, siga a previsão e o aviso agrícola. Se necessário, previna antes de a doença destruir folhas e frutos. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 19. Batata — intervenção 1

**Antes:**

> Míldio: vigie a rama após chuva, nevoeiro, orvalho ou rega por aspersão. Acompanhe a previsão e os avisos agrícolas. Se necessário, previna antes de surgirem ataques generalizados. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Míldio: vigie a rama após chuva, nevoeiro, orvalho ou rega por aspersão. Acompanhe a previsão e os avisos agrícolas. Se necessário, previna antes de surgirem ataques generalizados. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 20. Abóbora e curgete — intervenção 0

**Antes:**

> Oídio: procure manchas brancas pulverulentas nas duas faces das folhas. Identifique a curgete ou o tipo exato de abóbora. A autorização não se estende automaticamente a todas as abóboras. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Oídio: procure manchas brancas pulverulentas nas duas faces das folhas. Identifique a curgete ou o tipo exato de abóbora. A autorização não se estende automaticamente a todas as abóboras. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 21. Melancia, melão e pepino — intervenção 0

**Antes:**

> Oídio: examine as duas faces das folhas à procura de manchas brancas pulverulentas. Verifique a cultura exata, pois melancia, meloeiro e pepino podem ter usos diferentes. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Oídio: examine as duas faces das folhas à procura de manchas brancas pulverulentas. Verifique a cultura exata, pois melancia, meloeiro e pepino podem ter usos diferentes. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 22. Couves e brócolos — intervenção 0

**Antes:**

> Lagartas: procure ovos e larvas sob as folhas. Retire pequenos focos à mão e proteja os insetos úteis. Só pondere tratar se o ataque justificar, quando as larvas estiverem na fase indicada no rótulo; o momento depende da praga e do seu desenvolvimento. Confirme a couve: autorização para couve-flor não abrange todas. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Lagartas: procure ovos e larvas sob as folhas. Retire pequenos focos à mão e proteja os insetos úteis. Só pondere tratar se o ataque justificar, quando as larvas estiverem na fase indicada no rótulo; o momento depende da praga e do seu desenvolvimento. Confirme a couve: autorização para couve-flor não abrange todas. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 23. Alface, acelga e espinafre — intervenção 0

**Antes:**

> Lesmas e caracóis: procure folhas roídas e rastos, sobretudo com humidade e após plantar. Retire-os à mão e reduza abrigos e restos. Só pondere tratar se o ataque persistir; confirme a autorização para cada cultura. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Lesmas e caracóis: procure folhas roídas e rastos, sobretudo com humidade e após plantar. Retire-os à mão e reduza abrigos e restos. Só pondere tratar se o ataque persistir; confirme a autorização para cada cultura. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 24. Buxo — intervenção 1

**Antes:**

> Traça-do-buxo (Cydalima perspectalis): procure lagartas vivas, teias e folhas roídas no interior. Retire focos pequenos; não trate só por ver borboletas ou danos antigos. Se necessário, siga no rótulo a fase das lagartas mais vulnerável. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Traça-do-buxo (Cydalima perspectalis): procure lagartas vivas, teias e folhas roídas no interior. Retire focos pequenos; não trate só por ver borboletas ou danos antigos. Se necessário, siga no rótulo a fase das lagartas mais vulnerável. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 25. Roseira — intervenção 1

**Antes:**

> Oídio: procure pó branco em folhas, pontas e botões, sobretudo nas roseiras mais sensíveis. Areje a planta, evite adubo azotado em excesso e retire rebentos muito afetados. Pode surgir sem chuva; confirme o ataque antes de ponderar fungicida. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Oídio: procure pó branco em folhas, pontas e botões, sobretudo nas roseiras mais sensíveis. Areje a planta, evite adubo azotado em excesso e retire rebentos muito afetados. Pode surgir sem chuva; confirme o ataque antes de ponderar fungicida. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 26. Pinheiro-manso e pinheiro-bravo — intervenção 2

**Antes:**

> Processionária: confirme com um técnico se há lagartas nos primeiros estádios e se é necessário intervir. Não toque nas lagartas. Distinga pinheiro-manso e pinheiro-bravo. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Processionária: confirme com um técnico se há lagartas nos primeiros estádios e se é necessário intervir. Não toque nas lagartas. Distinga pinheiro-manso e pinheiro-bravo. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

### 27. Extremosa — intervenção 0

**Antes:**

> Oídio: procure pó branco nas folhas, pontas e botões. Sombra e pouco ar favorecem a doença. Avalie os danos antes de ponderar tratar. Confirme a autorização para ornamentais ao ar livre: uma autorização só para estufa não serve. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época e o intervalo de segurança.

**Depois:**

> Oídio: procure pó branco nas folhas, pontas e botões. Sombra e pouco ar favorecem a doença. Avalie os danos antes de ponderar tratar. Confirme a autorização para ornamentais ao ar livre: uma autorização só para estufa não serve. Se for preciso tratar, use só um produto autorizado no SIFITO para esta cultura e este problema, e permitido ao seu tipo de utilizador. Cumpra o rótulo, incluindo a época, o intervalo de segurança e, quando aplicável, o prazo para os animais entrarem na área tratada.

**Fonte(s) nova(s):** [DGAV — Manual de Rotulagem de Produtos Fitofarmacêuticos (rev. 2, julho de 2019)](https://www.dgav.pt/wp-content/uploads/2021/05/REQ-ROTULAGEM_DGAV_rev-2-julho-2019.pdf) — p. 14, intervalos de segurança e reentrada: acesso de pessoas ou animais à cultura tratada

**Condições conservadas:** autorização SIFITO, cultura, problema, tipo de utilizador, decisão fitossanitária, meses, sanidade, advertências próprias, números e referências legais que existiam no texto.

## G — Contagens

| Indicador | v173 | v174 |
|---|---:|---:|
| Intervenções | 164 | 164 |
| Cláusulas SIFITO | 26 | 26 |
| Grupos | 58 | 58 |
| Parcial | 1241 | 1241 |
| Confirmado | 585 | 585 |
| Provisório | 546 | 546 |
| Suspenso | 42 | 42 |
| Meses por categoria | Inalterados | Inalterados |

## H — Limitações da validação local

O teste v174 verifica preservação estrutural, fontes documentais de cada alteração, 26 cláusulas SIFITO, duas advertências de cobre, a instrução de restos da amendoeira, números e palavras de segurança. A bateria histórica completa e a visualização offline Chromium só podem ser confirmadas no clone com commits históricos.
