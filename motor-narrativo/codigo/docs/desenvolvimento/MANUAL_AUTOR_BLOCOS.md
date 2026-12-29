# Manual do autor de blocos

Gerado por `tools/blocos/gerar-manual-blocos.mjs` a partir de `engine/src/blocos/esquema.js`. Não edite à mão.

## O que é

O motor de blocos é um segundo escritor dentro do Motor narrativo. Em vez de montar frase por frase, ele encadeia blocos: parágrafos escritos pelo Claude, cada um com uma função na história e com variáveis que mudam com a situação. Um bloco só entra quando as condições dele valem no estado do mundo, e os efeitos dele mudam esse estado, que decide os blocos seguintes. É assim que causa e consequência passam de um bloco ao outro.

Cada bloco tem uma faixa de palavras (padrão de 70 a 150), contadas depois de preencher as variáveis, com a mesma regra de contagem do motor (`contagem.js`). A biblioteca tem hoje 96 blocos.

## Como uma história é montada

1. A ficha (a mesma do "Escrever a história" do site) vira o estado inicial: personagens com papel e gênero, relações de confiança, lugares, o objeto, o destino e o tom.
2. A escalada de desfechos vem do motor anterior (`dramaturgia.planejarEscalada`): uma tentativa por cena, com sim, sim mas, não ou não e pior, e o clímax decidido pelo destino da ficha.
3. O roteiro segue cena e sequela: abertura e apresentações, objetivo; em cada tentativa, tentativa, obstáculo ou confronto, desfecho; depois reação, dilema e decisão. Entre as tentativas entram transição ou crise; depois do clímax, resolução e fecho. `dramaturgia.criarCenaESequela` confere a ordem.
4. A decisão de cada sequela sai do deliberador do motor anterior (`deliberador.deliberar`), com as opções que o estado permite (insistir, pedir ajuda, negociar, recuar, arriscar).
5. Para cada função, o motor vincula os papéis, confere as condições, preenche o texto, mede as palavras e escolhe por semente entre os blocos que servem, sem repetir enquanto houver outro. Depois aplica os efeitos e olha as ramificações do bloco escolhido.

## Funções

| função | nome | família | cena e sequela | narrador | pode vir depois |
|---|---|---|---|---|---|
| `abertura` | abertura | moldura | — | descrever | apresentacao |
| `apresentacao` | apresentação de personagem | moldura | — | expor | apresentacao, objetivo |
| `objetivo` | objetivo | cena | cena · objetivo | interiorizar | tentativa |
| `tentativa` | tentativa | cena | cena · conflito | representar | obstaculo, confronto |
| `obstaculo` | obstáculo | cena | cena · conflito | representar | sim, simMas, nao, naoEPior |
| `confronto` | confronto | cena | cena · conflito | enunciar | sim, simMas, nao, naoEPior |
| `sim` | desfecho: sim | desfecho | cena · desfecho | representar | reacao, revelacao, resolucao |
| `simMas` | desfecho: sim, mas | desfecho | cena · desfecho | representar | reacao, revelacao, traicao |
| `nao` | desfecho: não | desfecho | cena · desfecho | representar | reacao, revelacao, traicao |
| `naoEPior` | desfecho: não, e pior | desfecho | cena · desfecho | representar | reacao, perda, traicao, resolucao |
| `reacao` | reação | sequela | sequela · reacao | interiorizar | dilema |
| `dilema` | dilema | sequela | sequela · dilema | interiorizar | decisao |
| `decisao` | decisão | sequela | sequela · decisao | interiorizar | transicao, acordo, reconciliacao, crise, tentativa |
| `transicao` | transição | moldura | — | estruturar | tentativa, crise, climax |
| `revelacao` | revelação | virada | — | expor | reacao |
| `acordo` | acordo | virada | — | enunciar | transicao, tentativa, crise |
| `traicao` | traição | virada | — | representar | reacao |
| `perda` | perda | virada | — | representar | reacao, resolucao |
| `reconciliacao` | reconciliação | virada | — | enunciar | transicao, tentativa, crise |
| `crise` | crise | virada | — | interiorizar | tentativa, climax |
| `climax` | clímax | virada | cena · conflito | representar | sim, naoEPior |
| `resolucao` | resolução | virada | — | avaliar | fecho |
| `fecho` | fecho | moldura | — | avaliar | (fim) |

## Condições

- `vivo`: papel
- `morto`: papel
- `ferido`: papel
- `naoFerido`: papel
- `rel`: [papel, papel, "<"|"<="|">"|">="|"==", número]
- `fato`: fato com papéis, ex. "acordo(A,B)"
- `semFato`: fato com papéis
- `sabe`: [papel, fato]
- `naoSabe`: [papel, fato]
- `fase`: lista de fases
- `tensao`: [comparador, número]
- `desfecho`: lista de desfechos planejados
- `destino`: lista de destinos
- `papelFicha`: [papel, lista de papéis da ficha]
- `tem`: [papel, "X"]
- `naoTem`: [papel, "X"]
- `tom`: lista de tons
- `decisao`: lista de decisões
- `primeira`: true: só na primeira tentativa
- `variosLugares`: true: a ficha tem mais de um lugar
- `depoisDe`: função que já entrou no texto

## Efeitos

- `rel`: [papel, papel, delta]
- `fato`: fato com papéis
- `tirarFato`: fato com papéis
- `saber`: [papel, fato]
- `ferir`: papel
- `curar`: papel
- `emocao`: [papel, emoção]
- `tensao`: delta
- `mover`: [papel, "L"|"L2"]
- `dar`: ["X", papel]
- `perder`: ["X", papel]
- `matar`: papel
- `segredo`: texto do segredo (com papéis)

## Escrever um bloco

Os blocos moram em `engine/src/blocos/biblioteca-*.js`, um arquivo por família. Depois de editar: `node tools/blocos/relatorio-blocos.mjs` (confere a faixa com os quatro elencos de medida) e `npx vitest run tests/bl`.

Para pedir blocos novos ao Claude, use `instrucoesParaClaude()` e passe a resposta por `importarBlocos()`: o importador recusa, com o motivo, bloco fora do contrato ou da faixa. O texto do pedido sai assim:

```
Escreva 2 blocos novos para cada uma destas funções do motor de blocos: tentativa (tentativa), reacao (reação).

O que é um bloco: um parágrafo de prosa em português do Brasil, no passado e em terceira pessoa, com uma função na história. O texto é um molde: as variáveis entre chaves mudam com a situação.
Tamanho: cada bloco precisa ter entre 70 e 150 palavras depois de preenchido, com nomes curtos ou longos. Mire em 95 a 120 palavras escritas.
Escreva com palavras próprias: nada copiado de livros, letras de música ou outros textos. Nada de conteúdo sexual nem violência gráfica.

Papéis: A, B e C são personagens (A costuma ser o protagonista, com "foco": true); L é o lugar atual, L2 o próximo lugar, X o objeto da história.
Variáveis de personagem: {A} (nome), {A.ele}, {A.Ele}, {A.dele}, {A.o}, {A.nele}, {A.com}; {A:masculino|feminino} para concordar com o gênero; {A&B:os dois|as duas} para o plural de dois personagens.
Variáveis de lugar e objeto: {L} (nome sem artigo), {L.o}, {L.um}, {L.no}, {L.do}, {L.ao}, {L.pelo}, {L.para}; o mesmo para X e L2; {L:o|a} concorda com o gênero do lugar.
Valores da situação: {objetivo}, {aposta}, {motivo}, {emocao}, {decisao}, {segredo}, {perigo}. {^x} põe maiúscula. O pronome objeto {A.o} só antes do verbo ("já {A.o} conhecia"), nunca depois.

Restrições de papel: "foco": true (o protagonista), "papelFicha": ["protagonista", "antagonista", "aliado", "mentor"], "morto": true, "naoE": "A".
Condições (cada uma um objeto com uma chave): vivo (papel); morto (papel); ferido (papel); naoFerido (papel); rel ([papel, papel, "<"|"<="|">"|">="|"==", número]); fato (fato com papéis, ex. "acordo(A,B)"); semFato (fato com papéis); sabe ([papel, fato]); naoSabe ([papel, fato]); fase (lista de fases); tensao ([comparador, número]); desfecho (lista de desfechos planejados); destino (lista de destinos); papelFicha ([papel, lista de papéis da ficha]); tem ([papel, "X"]); naoTem ([papel, "X"]); tom (lista de tons); decisao (lista de decisões); primeira (true: só na primeira tentativa); variosLugares (true: a ficha tem mais de um lugar); depoisDe (função que já entrou no texto).
Efeitos (a consequência do bloco): rel ([papel, papel, delta]); fato (fato com papéis); tirarFato (fato com papéis); saber ([papel, fato]); ferir (papel); curar (papel); emocao ([papel, emoção]); tensao (delta); mover ([papel, "L"|"L2"]); dar (["X", papel]); perder (["X", papel]); matar (papel); segredo (texto do segredo (com papéis)).
Emoções: medo, raiva, alivio, culpa, esperanca, tristeza, determinacao, vergonha, desconfianca. Decisões: insistir, ajuda, negociar, recuar, arriscar.
Ramificações: [{ "funcao": "...", "quando": [condições], "peso": 0 a 1 }]. Conexões: lista de funções que podem vir depois (sem ela, valem as da função). Vínculos: { "B": "anterior.B" } para manter o mesmo personagem do bloco anterior.

Responda só com JSON neste formato: { "formato": "motor-blocos/1", "blocos": [ { "id": "funcao-nome-curto", "funcao": "tentativa", "papeis": { "A": { "foco": true } }, "condicoes": [], "efeitos": [], "texto": "..." } ] }
```

## Comandos

- `node tools/blocos/escrever.mjs [ficha.json] [--semente N] [--rastro]`: escreve uma história.
- `node tools/blocos/relatorio-blocos.mjs`: gera `docs/desenvolvimento/BIBLIOTECA_BLOCOS.md`.
- `node tools/blocos/comparar-escritores.mjs`: gera `docs/desenvolvimento/COMPARACAO_BLOCOS.md`.
- No site, a seção "Motor de blocos" usa a ficha de "Escrever a história".
