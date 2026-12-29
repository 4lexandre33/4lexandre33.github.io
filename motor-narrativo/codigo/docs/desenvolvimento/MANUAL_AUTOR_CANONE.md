# Manual do autor: a base canônica

Este manual explica como usar a base canônica de 97 franquias (40 do programa CA, 52 do programa CB, que trouxe quadrinhos, livros, filmes, tokusatsu e jogos, mais as regras do mundo de todas, e 5 do programa CC, de jogos de luta e mangás de artes marciais) para escrever histórias de transmigração, reencarnação e crossover. O exemplo completo, que roda, está em `exemplos/canone/manual-autor.mjs`:

```
node exemplos/canone/manual-autor.mjs
```

As seções 8 a 12 têm o próprio exemplo, numa franquia do CB (Kamen Rider Decade): `node exemplos/canone/manual-autor-cb.mjs`.

Os testes `tests/ca/encerramento.test.js › CA-H04` e `tests/cb/encerramento.test.js › CB-H04` rodam esses exemplos a cada suíte, então os trechos abaixo não ficam desatualizados sem aviso.

## 1. Franquia

Cada franquia mora em `canone/franquias/<id>/`, um JSON por módulo: `franquia`, `cosmologia`, `arcos`, `eventos`, `personagens`, `lugares`, `organizacoes`, `sistemas`, `especies`, `itens`, `glossario`, `gatilhos` e `entradas`.

```js
import { carregarFranquia, listarFranquias } from './tools/canone/lib-canone.mjs';
const F = carregarFranquia('yu-yu-hakusho');
```

Toda afirmação traz `fontes` (ids de `F.franquia.fontes`, cada uma com título e endereço). Se uma fonte não confirma algo, o fato não entra, ou entra como `incerto`.

## 2. Continuidade

`F.franquia.continuidades` lista as versões da obra:

- **principal**: vale quando não se passa `cont`;
- **secundária**: uma adaptação que herda a principal e acrescenta eventos próprios (os eventos com `cont: '<id>'`);
- **divergente**: herda a principal só até o evento `divergeEm`; dali em diante valem apenas os eventos próprios. É o caso do anime de Akame ga Kill!, do anime de Sekirei e da série da Netflix de Yu Yu Hakusho;
- **não canônica**: filmes e extras.

`M.eventosDaContinuidade(F, cont)` devolve a linha do tempo já montada.

## 3. Ponto de corte

O ponto de corte é um evento: a história começa logo depois dele. `M.estadoNoPonto(F, { apos, cont })` diz, para cada personagem, se está vivo, onde está, suas afiliações e poderes naquele momento. Os eventos seguintes viram marcos: o que o viajante "sabe do futuro" e o que a história pode cumprir ou desviar.

## 4. Modo de entrada

`M.MODOS_ENTRADA` tem `transmigracao`, `reencarnacao`, `insercao`, `troca-de-corpo`, `invocacao` e `regressao`. Na transmigração e na troca de corpo, `corpo` é o id do personagem ocupado. `F.entradas` sugere entradas próprias da franquia (por exemplo, "ser Zhou Mingrui na noite do ritual", em Lord of the Mysteries).

```js
const pacote = M.compilarPacote(F, { apos: 'ev-yusuke-morre', cont: 'manga', modo: 'transmigracao', corpo: 'kuwabara', viajante: { nome: 'Ren', genero: 'm' } });
const obra = M.escreverObra({ pacote, semente: 'minha-semente', capitulos: 1, palavras: 300, marcosCanonicos: true, gatilhosCatalogo: { extras: M.listaDoCanone(F, 'gatilhos') } });
```

## 5. Crossover

`M.planejarViagem(mundos, { familias, viajante })` leva um viajante por vários mundos, um depois do outro. Cada mundo é `{ F, apos, cont? }`. Os poderes passam pela regra de compatibilidade entre famílias (`canone/crossover/familias.json`): convertidos, enfraquecidos ou selados, sempre com o motivo. A memória e o inventário seguem de um mundo para o outro (`viagem.aoTerminarMundo(i, …)`). Para dois mundos ao mesmo tempo, use `M.compilarCrossover`.

## 6. Escrever ou corrigir uma franquia

O lote `canone/lotes/<id>.py` é a fonte de verdade:

```
python3 canone/lotes/<id>.py /tmp/lote.json && node tools/canone/ingerir-lote.mjs /tmp/lote.json --substituir
node tools/canone/cobertura.mjs
node tools/canone/consistencia.mjs
```

- Quem morre (`muda: [(id, 'vivo', False)]`) não participa de eventos seguintes da mesma linha do tempo. A volta à vida é `(id, 'vivo', True)` no próprio evento; quem aparece como espírito vai em `comoEspirito`; um evento numa viagem ao passado leva `noPassado=True`.
- A causa de um evento tem ordem menor que a dele.
- Os gatilhos precisam existir no catálogo (`canone/gatilhos/`), ou ser próprios da franquia (`@id`).
- O texto é escrito com palavras próprias. Em obras adultas, só fatos de enredo. Com personagens menores de idade, nada romântico nem sexualizado.

## 7. Verificações

- `tools/canone/cobertura.mjs`: níveis A, B e C por franquia (`docs/desenvolvimento/COBERTURA_CANONE.md`).
- `tools/canone/consistencia.mjs`: ninguém age depois de morto em nenhuma continuidade, idades possíveis, genealogia sem ciclo e afiliações sem repetição.
- `tools/canone/amostra-auditoria.mjs`: sorteia a amostra que um revisor separado confere contra as fontes (`canone/auditoria/`).
- `tools/canone/relatorio-final-ca.mjs`: relatório final gerado dos dados (`docs/desenvolvimento/RELATORIO_FINAL_CA.md`).
- `tools/canone/relatorio-final-cb.mjs`: relatório final do CB, com os níveis A, B, C e R das 92 franquias (`docs/desenvolvimento/RELATORIO_FINAL_CB.md`).
- `tools/canone/amostra-auditoria-cb.mjs`: amostra do CB (evento, personagem e regra do mundo das franquias novas; regra do mundo das antigas).

## 8. Regras do mundo

Toda franquia responde às 12 perguntas fixas de `M.PERGUNTAS_REGRAS` (há sobrenatural? de onde vem o poder? como se adquire? custo, limites, quem pode, herança, tecnologia, morte, tempo e dimensões, divindades, espécies). As respostas moram em `canone/regras/<id>.json`, cada uma com fonte; o lote as lê sozinho. Quando a fonte não trata de um ponto, a resposta diz isso ("a fonte não descreve…") em vez de inventar. A resposta de `fonte-do-poder` aponta o sistema de poder da franquia. O nível R da cobertura exige as 12.

```js
const regras = Object.fromEntries(F.regras.regras.map((r) => [r.id, r.resposta]));
```

## 9. Grupos de franquias

Séries que dividem um universo (Kamen Rider, Marvel, DC) formam um grupo em `canone/grupos/<id>.json`: `membros` e `pontes`. Uma ponte liga um evento de uma franquia a outra franquia (ou a um evento dela) com descrição e fonte, como os nove mundos visitados por Decade ou o encontro dos Riders Showa. O validador é `validarGrupo` (`tools/canone/lib-grupos.mjs`). Cada membro continua sendo uma franquia completa, com relógio próprio.

## 10. Quadrinhos, filmes e animações

Em quadrinhos, cada Terra do multiverso é uma continuidade (a Terra principal é a `principal`; Ultimate, Terra-2 e Ponto de Ignição são secundárias ou divergentes) e cada relançamento editorial é uma era da principal. Filmes, animações e mangás de Marvel e DC são franquias à parte do mesmo grupo (`marvel-filmes`, `marvel-animacao`, `marvel-manga`; o mesmo para DC), porque têm elenco e linha do tempo próprios. Os catálogos `canone/catalogos-cb/marvel-dc-eras.json` e `filmes-marvel-dc.json` dão as eras com ano, os grandes eventos, as Terras e a ordem dos filmes (fases e sagas do MCU).

## 11. Livros e outras mídias

O tipo de cada obra vem de `TIPOS_OBRA` (`engine/src/canone-base.js`): além de mangá, anime e novel, há livro, peça, filme, série, live-action, animação, tokusatsu, jogo e quadrinho, e o validador recusa um tipo desconhecido. Harry Potter tem os livros como continuidade principal; os filmes são uma continuidade secundária marcada como sem divergência registrada, e Animais Fantásticos e A Criança Amaldiçoada são continuidades secundárias com eventos próprios, antes e depois dos livros. O mangá de uma obra que tem mangá é sempre uma continuidade: com eventos próprios quando diverge, ou marcado como sem divergência, com a fonte (`canone/catalogos-cb/mangas.json` lista as 92).

## 12. Tokusatsu

Cada série de Kamen Rider é uma franquia (38 ao todo), escrita com os ajudantes de `canone/lotes/_kr.py`, que já trazem os termos comuns (Rider, cinto, transformação) e o grupo. O catálogo `canone/catalogos-cb/kamen-rider-riders.json` dá, por série, os Riders principais (usuário e nome de Rider) e os dispositivos. Na transmigração, o viajante pode ocupar o corpo do protagonista logo depois do evento em que ele se transforma pela primeira vez:

```js
const pacote = M.compilarPacote(F, { apos: 'ev-decade', modo: 'transmigracao', corpo: 'tsukasa', viajante: { nome: 'Ren', genero: 'm' } });
```

Para levar o viajante a outro mundo, use a matriz do CB (`canone/crossover/familias-cb.json` com `M.planejarViagem`); `compatibilidade-cb.json` traz, para cada par, a regra e o motivo com as regras do mundo de origem (de onde vem o poder) e de destino (há sobrenatural?). A demonstração `tools/canone/demo-cb.mjs` leva um bruxo de Harry Potter à Matrix e a Kamen Rider W.

## 13. Jogos de luta e mangás de artes marciais

Street Fighter, The King of Fighters, Darkstalkers, Kenichi e Baki entraram no programa CC. Em jogos de luta, a ordem da história quase nunca é a de lançamento: em Street Fighter, Alpha (1995) vem antes de II (1991), e IV e V vêm antes de III. Os eventos da franquia seguem a ordem da história, e o catálogo de jogos (`canone/catalogos-cc/<id>.json`) guarda as duas ordens: `ordemHistoria` e `ano`. O validador `validarCatalogoJogos` (`tools/canone/lib-jogos.mjs`) confere que cada jogo tem fonte e ordem única, que os eventos do enredo são da continuidade principal e que nenhum final de personagem não canônico (`naoCanonico: true`) está na continuidade principal. Jogos sem história, como KOF '98 e 2002, entram no catálogo sem enredo.

Em mangás de artes marciais, as regras do mundo costumam dizer que não há sobrenatural (Kenichi e Baki): a família de poder é `sem-poder`, e uma técnica que chega de outro mundo enfraquece. Quando há energia de luta, como o ki de Street Fighter, a família é `energia-interna` e converte com outros mundos de ki. A matriz do CC está em `canone/crossover/compatibilidade-cc.json`, e a demonstração `tools/canone/demo-cc.mjs` leva um lutador de Street Fighter a Darkstalkers e a Baki. O exemplo `node exemplos/canone/manual-autor-cc.mjs` valida o catálogo, entra no corpo de Ryu e faz a viagem até Baki.
- `tools/canone/relatorio-final-cc.mjs` e `tools/canone/amostra-auditoria-cc.mjs`: relatório e amostra de auditoria do programa CC.

## 14. Listas de títulos: triagem, revisão e franquias novas

O programa CD partiu de uma lista de 38 animes. O primeiro passo é a triagem: `canone/catalogos-cd/lista-38.json` guarda os títulos como o pedido os escreveu, cada um com o id na base (Boku no Hero Academia é `my-hero-academia`), e `tools/canone/triagem-cd.mjs` gera `docs/desenvolvimento/TRIAGEM_CD.md` com o que já existia, o que é novo e o nível de cada um. Nada desse relatório é escrito à mão.

Franquias que já estavam na base passam por revisão (`tests/cd/revisao.test.js`): toda obra conhecida precisa estar numa continuidade, e uma continuidade que não é a principal precisa ter eventos próprios ou uma nota `semDivergenciaRegistrada` com fonte; são três ou mais fontes e o nível R. Uma obra nova (um filme, um jogo, uma série com atores) entra no manifesto do lote com o `cont` certo, e o lote é ingerido de novo.

Franquias novas seguem o roteiro de sempre, com três cuidados que apareceram aqui:

- Obras com conteúdo adulto ou ecchi (To Love-Ru, Freezing, Dance in the Vampire Bund) entram só com fatos de enredo. Nada sexualizado vai para o lote.
- Quando a fonte nomeia poucos personagens, procure outra antes de baixar o mínimo de elenco. Freezing começou com 14 personagens da página da obra; com a lista de personagens da Wikipedia chegou a 62. Não se inventam nomes para completar a conta.
- Quando a fonte não cobre o fim da obra, o lote para onde a fonte para. Noblesse ganhou as temporadas finais e o epílogo pelas páginas de personagens da wiki Fandom e por uma sinopse do epílogo; a batalha final contra Titan segue sem fonte acessível, e o relatório registra isso.
- Toda franquia fica com três ou mais fontes, e a terceira precisa sustentar alguma coisa no lote. Listas de capítulos e de episódios costumam render eventos e notas de continuidade (em Frieren, a lista de capítulos mostrou a viagem ao passado e corrigiu a regra de tempo).
- Quando duas fontes discordam, o evento leva `incerto` e o texto diz o que cada uma afirma (em One-Punch Man, quem derrota Orochi).

O catálogo de mídias (`canone/catalogos-cd/midias.json`) lista as obras dos 38 títulos com a continuidade de cada uma. O catálogo de sistemas (`canone/catalogos-cd/sistemas.json`) liga cada sistema de poder das franquias novas à regra `fonte-do-poder`. Os dois são gerados por `tools/canone/gerar-catalogos-cd.mjs`.

O exemplo `exemplos/canone/manual-autor-cd.mjs` roda em Frieren: lê a triagem, confere o catálogo de mídias, entra no corpo de Fern no dia em que Heiter pede ajuda a Frieren, gera um capítulo curto e leva a viajante a Black Lagoon pela matriz do CD (`canone/crossover/familias-cd.json`), onde a magia enfraquece porque não há sobrenatural.

- `tools/canone/relatorio-final-cd.mjs` e `tools/canone/amostra-auditoria-cd.mjs`: relatório e amostra de auditoria do programa CD.

## 15. Obras ecchi, exclusões e franquias de mídia curta

O programa CE partiu de uma segunda lista, de 46 entradas, quase toda de obras ecchi. A triagem (`tools/canone/triagem-ce.mjs`, lista em `canone/catalogos-ce/lista-46.json`) aceita títulos sem id: são as entradas deixadas fora, e o motivo vem de `EXCLUIDAS` em `tools/canone/gerar-fonte-grafo-ce.mjs`. Títulos diferentes que caem no mesmo id são a mesma franquia (AIKa e AIKa R-16, Samurai Girls e Samurai After, as duas entradas de Manyuu Hikenchou); Nekomonogatari: Kuro entra em Monogatari e Shinmai Maou no Testament Burst Specials em Shinmai Maou no Testament.

Quando uma entrada fica fora:

- não há enredo registrável sem conteúdo sexual (curtas de fetiche, promoções sem história);
- o sistema de poder da obra é ele mesmo sexual e envolve personagens menores de idade, e as regras do mundo não podem ser escritas sem isso;
- a protagonista é criança e a obra a sexualiza.

O motivo fica escrito, aparece na triagem, no catálogo de mídias e no relatório final, e nenhum dado da obra entra na base.

Nas obras que ficam, valem quatro cuidados:

- Só fatos de enredo. Descrição física sai do lote, inclusive o que a própria fonte destaca. Uma premissa que gira em torno do corpo (Manyuu Hikenchou, Keijo) é descrita só pela regra social ou esportiva.
- Personagens menores de idade (Nanoha, Oriha em Triage X, a Aika de R-16) não ganham descrição física nem aparecem em situação sexual, nem por alusão.
- Contratos e poderes que a obra liga a sexo (Shinmai Maou no Testament) entram pelo efeito no enredo: o contrato liga mestre e servo, deixa um achar o outro e pune a deslealdade.
- Quando a obra original é adulta e existe uma versão para todas as idades (o jogo e o anime de Princess Lover!), a continuidade principal é a versão para todas as idades. A adulta só aparece como obra listada, sem nenhum evento tirado dela.

Franquias de mídia curta (Bikini Warriors, 1+2=Paradise, Hantsu × Trash) nomeiam poucos personagens. O elenco mínimo da fonte do grafo desce até o que as fontes nomeiam, e o teste gerado por `tools/canone/gerar-testes-ce.mjs` passa a usar esse número. Episódios que só se conhecem pelo título levam `incerto`.

O exemplo `exemplos/canone/manual-autor-ce.mjs` roda em Mahou Shoujo Lyrical Nanoha: lê a triagem e a lista de exclusões, confere o catálogo de mídias, entra no corpo da recruta Teana quando Hayate forma a Riot Force 6, gera um capítulo curto e leva a viajante a Love Hina pela matriz do CE (`canone/crossover/familias-ce.json`), onde a magia enfraquece porque não há sobrenatural.

- `tools/canone/relatorio-final-ce.mjs` e `tools/canone/amostra-auditoria-ce.mjs`: relatório e amostra de auditoria do programa CE.
