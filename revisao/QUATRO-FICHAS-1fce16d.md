# Quatro fichas: revisão de 10/12/2026

Base: `1fce16daa4487091286ada8764cb5ba0f829ef51`; cache `agenda-v78` → `agenda-v79`. Patch para aplicar e testar antes de publicar; sem envio ao GitHub.

Só mudam as quatro fichas indicadas, a tabela/levantamento Xylella e os testes descritos abaixo. A interface de `a788525` mantém-se: fases da lua, Open-Meteo e instalação não foram reescritos. Não mudam tratamentos, tarefas ou identificadores.

## Decisões agronómicas

| Ficha | Correções principais | Alcance/limitação |
|---|---|---|
| `ameixeira_jardim` | Dormência profunda: retira-se a promessa de que basta um inverno. Dificuldade de sementeira passa a 3, como avaliação editorial. Estacas herbáceas em junho–julho somam-se às lenhosas de novembro–janeiro. Borbulha em lasca substitui a indicação em T. Poda ligeira no verão seco. Aviso distingue polpa madura de sementes, folhas e ramos; não triturar caroços. | O ensaio de lenhosas é de porta-enxertos em ambiente controlado, não prova igual sucesso em todas as cultivares ornamentais. Fonte de dormência não fornece uma dificuldade numérica. Meses e dificuldade continuam por rever localmente. |
| `leucadendron` | Estacas semi-lenhosas passam para julho–setembro. Sai o corte obrigatório de um terço: aparar depois da floração mantendo folhas. Cultivar híbrida masculina, também denominada ‘Bell’s Sunrise’; conservar vegetativamente. Sai a exigência absoluta de solo ácido e a proibição de qualquer fósforo; reforça-se a drenagem e a prudência na adubação. | O produtor descreve esta cultivar; a fonte de estaquia refere-se a um progenitor. A indicação de baixo fósforo é geral, sem dose validada para a cultivar. `toxicidade:null` fica provisória, sem significar segurança demonstrada. |
| `alfeneiro_japao` | Estacas lenhosas de dezembro–fevereiro acrescentadas às semi-lenhosas de julho–setembro, com notas distintas. Retirada a garantia de germinação fácil e substituída a dificuldade de sementeira por null. Poda de correção passa para junho–agosto; retirar flores antes dos frutos conforme a fenologia. Aviso legal deixa de pedir uma confirmação que esta ronda já fez. | Não confundir L. lucidum com L. japonicum pelo nome comum. A dificuldade das estacas e o protocolo de sementeira não ficam certificados. Não se transpõe a classificação ecológica norte-americana para a lista legal portuguesa. |
| `goji` | Poda principal passa de janeiro–fevereiro para fevereiro–março, ligeira e conservando estrutura produtiva. Mantêm-se as duas técnicas de estaquia, agora distinguidas por mês. Nota de cultivar e sementeira em abrigo com calor. Frutos apenas bem maduros; aviso de interação refere especificamente varfarina e inclui chá/sumo. | RHS e USU descrevem de forma diferente a idade da madeira produtiva; sai a frase categórica herdada, sem resolver essa divergência por decreto. O aviso médico apoia-se num relato de interação provável, não num ensaio de dose segura nem numa conclusão sobre todos os anticoagulantes. |

As fontes têm URL, secção, data de consulta e `sustenta` nos registos de `plantas.json`. Os calendários locais não são dados como confirmados por fontes britânicas, americanas ou sul-africanas. Mantêm-se provisórios os meses de plantação herdados, a dificuldade quando não demonstrada e os restantes pontos explicitados em `por_rever`. A identidade da planta física ou do lote de viveiro não foi certificada.

## Estatuto legal: conferência concluída

No [anexo II do DL 92/2019, texto consolidado](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2019-124568069), **não constam Ligustrum lucidum nem Lycium barbarum**. Regista-se `invasora:false` nas duas fichas com esse alcance restrito. A ausência da lista não prova inocuidade ecológica nem autoriza a introdução na natureza; o artigo 13.º é distinto. Não usar os anexos do revogado DL 565/99 como se fossem esta lista.

O alfeneiro conserva o aviso de contenção, agora com a conclusão legal correta. No goji, os rebentos continuam a exigir controlo. Esta conferência não é um levantamento de todas as normas europeias, regionais, fitossanitárias ou de proteção de exemplares individuais.

## Xylella e manutenção do teste anterior

`ameixeira_jardim` corresponde a **Prunus cerasifera, entrada 64**, na [lista DGAV da AMP de 06/05/2026](https://www.dgav.pt/wp-content/uploads/2026/04/Xf_Listaespeciesinfetadas_ZD-AMP_26_2.pdf). A tabela passa de 26 para 27 fichas relacionadas: 21 correspondências de espécie, uma variedade, três fichas por género e duas sobreposições parciais. Não se acrescenta aviso Xylella na app.

A atualização do levantamento distingue a tabela revista em 10/12 da conclusão geográfica consultada em 26/11; não apresenta os mapas como revalidados nesta ronda. A página DGAV consultada continua a apontar para a listagem de maio.

O teste das sete fichas lia o mapa atual mas exigia exatamente 26 entradas. Passa a filtrar esse mapa pelos ids da sua base histórica antes das mesmas verificações. Nenhuma afirmação histórica foi eliminada.

## Contagens e verificação

Variações em relação à base; as outras sete categorias não mudam:

| Mês | Podas | Estaquia |
|---|---:|---:|
| Janeiro | −1 | +1 |
| Fevereiro | 0 | +1 |
| Março | 0 | 0 |
| Abril | −1 | 0 |
| Maio | 0 | 0 |
| Junho | +1 | +1 |
| Julho | 0 | +2 |
| Agosto | 0 | 0 |
| Setembro | 0 | 0 |
| Outubro | 0 | −1 |
| Novembro | 0 | 0 |
| Dezembro | 0 | +1 |

- Verificador sem erros; sem notas mensais escondidas. Mantêm-se os três avisos de texto anteriores, de amendoeira/pessegueiro e feijão/milho.
- 30 testes anteriores mais `testar-quatro-fichas-1fce16d.cjs`: 31/31. O novo executa as funções reais de listas, contagens, avisos e fichas nas 108 combinações, compara o âmbito por id e ignora fichas acrescentadas depois da base. Não compara index.html nem sw.js com versões anteriores.
- Aplicação do patch validada em cópia limpa da base; os ficheiros resultantes foram comparados com os preparados nesta ronda.
- Sem ensaio Chromium nesta entrega. Falta ao Claude testar apresentação, atualização real v78 → v79 e offline, incluindo as funcionalidades recentes de a788525.

Fontes complementares e limitações: a ficha de San Marcos é arquivo de um produtor que encerrou, não uma oferta comercial atual. O registo internacional da cultivar não foi descarregado; o sinónimo foi conferido na descrição detalhada do produtor. SANBI sobre baixo fósforo só foi acessível no excerto indexado; o acesso direto foi bloqueado. Não se afirma que esse texto valide a nutrição específica de ‘Wilson’s Wonder’.
