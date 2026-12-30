# Manual do motor procedural

Gerado por `tools/procedural/relatorios-bp.mjs manual`. Não edite à mão.

## Como a história é montada

1. **Arco**: abertura, apresentações (todos os personagens), chamado ou incidente, objetivo; depois as viradas (primeira virada, ponto médio, falsa vitória ou falsa derrota, tudo perdido, crise, segunda virada, clímax, resolução) sobre a escalada de desfechos do motor anterior. Com viajante entre mundos, entram chegada ou reencarnação e o reconhecimento do cânone.
2. **Sequência**: cada tentativa tem ação, conflito e desfecho; reação, dilema e decisão (pelo deliberador). A ordem é conferida pelo verificador de cena e sequela.
3. **Interlúdio**: entre as sequências, funções escolhidas pelo grafo (224 funções; afinidade entre famílias, 111 correlações, gosto do tom), pelos fios abertos e pela memória.
4. **Bloco**: núcleo da função + 3 ou 4 camadas de apoio, escolhidas pela memória. O ambiente entra no começo de cena; o fecho, no fim de uma parte.
5. **Fios**: preparações abrem fios; os obrigatórios são pagos antes do clímax, pelo personagem que os abriu.

## Fios

| fio | pagam | obrigatório |
|---|---|---|
| pista | deducao | sim |
| pistaFalsa | reviravolta, esclarecimento, deducao | não |
| pressagio | revelacao, reviravolta, horrorRevelado, descoberta | não |
| segredo | revelacao, confissaoDeCulpa, identidadeRevelada, confiancaQuebrada | sim |
| malentendido | esclarecimento | sim |
| divida | protecao, resgate, sacrificioPorOutro | não |
| romance | confissao | sim |
| resposta | compromisso, rejeicao | sim |
| ameaca | climax | não |
| promessa | licao, motivoRenovado, climax | não |
| futuro | eventoAlterado, conserto, cenaCanonica | sim |
| canone | pontoDeDivergencia | sim |
| captura | resgate, fuga | sim |
| ausencia | reencontro | não |
| tema | licao, escolhaMoral | não |
| treino | prova, competicao, duelo, luta | não |
| rivalidade | duelo, competicao, alianca | não |
| chamado | objetivo, recusa | não |
| perda | recuperarObjeto | não |
| pacto | cobrancaDoPacto | não |
| recompensa | perseguicaoDaOrganizacao, negociacaoComOrganizacao | não |

## Memória e modos

- `escreverProcedural(ficha, { temperatura })`: temperatura 0 é determinístico (sempre o maior peso); 1 é o sorteio ponderado normal; acima de 1, mais aleatório.
- `opcoes.memoria`: a memória entre histórias da história anterior (`resultado.memoria`, em JSON). Movimentos já usados ficam menos prováveis.
- `opcoes.fanfic`: `true` ou `{ origem, universo }` liga as funções de viajante entre mundos.
- `opcoes.movimentos`: movimentos extras, no formato que `importarMovimentos` devolve.

## Pedir movimentos novos ao Claude

```
Escreva 2 movimentos novos da camada "nucleo" (função do narrador: representar) para cada chave: luta, conversa.
Um movimento é uma ou duas frases em português do Brasil, no passado, em terceira pessoa, com palavras próprias. O núcleo tem de 25 a 45 palavras; as outras camadas, de 8 a 22.
Papéis: A é o foco; no núcleo, use só os papéis da função (luta: A, B; conversa: A, O); P é a pessoa descrita na família 3. Lugar {L}, próximo lugar {L2}, objeto {X}.
Variáveis de pessoa: {A}, {A.ele}, {A.Ele}, {A.dele}, {A.o}, {A.nele}, {A.com}, {A:masculino|feminino}, {A&O:os dois|as duas}. De lugar e objeto: {L.o}, {L.um}, {L.no}, {L.do}, {L.ao}, {L.pelo}, {L.para}, {L:o|a}. Valores: {objetivo}, {aposta}, {motivo}, {perigo}, {emocao}, {decisao}, {segredo}, {origem}, {universo}.
O pronome objeto {A.o} só antes do verbo. Nada de conteúdo sexual nem violência gráfica. Cada movimento termina em ponto, exclamação ou interrogação.
Responda só com JSON: { "formato": "movimentos-procedurais/1", "movimentos": [ { "camada": "nucleo", "chave": "luta", "texto": "..." } ] }
```

Passe a resposta por `importarMovimentos()`: movimento fora das regras volta recusado, com o motivo.

## Comandos

- `node tools/procedural/escrever.mjs [ficha.json] [--semente N] [--tom misterio] [--temperatura 0] [--fanfic] [--memoria mem.json] [--rastro]`
- `node tools/procedural/relatorios-bp.mjs`: regenera os documentos do programa.
- No site, a seção "Motor procedural" usa a ficha de "Escrever a história".
