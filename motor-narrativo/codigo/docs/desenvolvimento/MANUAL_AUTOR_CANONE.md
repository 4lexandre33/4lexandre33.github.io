# Manual do autor: a base canônica

Este manual explica como usar a base canônica de 40 franquias (programa CA) para escrever histórias de transmigração, reencarnação e crossover. O exemplo completo, que roda, está em `exemplos/canone/manual-autor.mjs`:

```
node exemplos/canone/manual-autor.mjs
```

O teste `tests/ca/encerramento.test.js › CA-H04` roda esse exemplo a cada suíte, então os trechos abaixo não ficam desatualizados sem aviso.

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
