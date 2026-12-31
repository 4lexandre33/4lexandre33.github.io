# Análise das variáveis dos blocos (VA-A01)

Gerado por `tools/procedural/relatorios-va.mjs`. O ponto de partida foi medido na v5.101.0 (cópia publicada), em `fontes/va-ponto-de-partida.json`.

## Ponto de partida (v5.101.0)

- Ficha vazia: recusada ("a ficha precisa de pelo menos um personagem").
- Ficha só com um personagem: lugares vila e estrada, objeto "amuleto", entidades: nenhuma.
- Entidades: só as declaradas na ficha, nas opções ou no universo.
- Valores: aposta, motivo e perigo fixos por tom (uma frase por tom em valoresDe), objetivo pelo dono do objeto, decisão pelo deliberador.
- Lacunas e tarefas: ficha vazia → VA-B03 e VA-E01; entidades só declaradas → VA-B04; valores fixos por tom → VA-C01 e VA-C02; objeto padrão fixo → VA-C03; palavras de época → VA-B05 a VA-B07 e VA-C04.
- Palavras de época nos 1539 textos genéricos: 19 (relógio, calçada, letreiro, fotografia, vidro, vela, mensagem, garrafa, cavalo).

## Cada variável, antes e agora

| variável | tipo | antes | agora | regra | tarefa |
|---|---|---|---|---|---|
| A, P | pessoa | ficha (protagonista) | ficha; sem elenco, a aplicação gera protagonista com nome da ambientação | o protagonista; P = quem é apresentado | VA-B02, VA-B03 |
| B | pessoa | ficha (antagonista) | ficha ou gerado | antagonista vivo, apresentado e presente | VA-B03 |
| C | pessoa | ficha (aliado/mentor) | ficha ou gerado | aliado ou mentor vivo, presente, não longe | VA-B03 |
| O | pessoa | ficha | ficha ou gerado | outra pessoa presente, a menos usada | VA-B03 |
| L, L2 | lugar | ficha (ou vila, estrada) | ficha; sem elenco, rota gerada pelo papel (habitado → passagem/selvagem → sagrado/habitado) | lugar atual e o próximo da rota | VA-B03 |
| X | objeto | ficha (ou amuleto) | ficha ou objeto central da ambientação, registrado também como entidade | o objeto central; com quem está decide o objetivo | VA-C03 |
| V K Q G R N T E Y M | entidade | só as declaradas | declaradas, do cânone, ou geradas coerentes com lugares e ambientação | letra por tipo, presença, situação (EN) | VA-B04 |
| objetivo | valor | pelo dono do objeto | igual (estado) | proteger, tomar de volta, encontrar | VA-C03 |
| aposta, motivo, perigo | valor | uma frase fixa por tom | variantes pela semente entre as que o estado permite (quem vive, quem está, lugar, objeto, criatura, organização, entidade, pacto) | valoresCoerentes + conferirValores | VA-C01, VA-C02 |
| decisao | valor | deliberador | deliberador | escolha da sequela | VA-C01 |
| segredo, emocao | valor | estado | estado | antagonista vivo; emoção do protagonista | VA-C01 |
| origem, universo | valor | opção fanfic ou padrão | igual | viajante entre mundos | VA-A02 |
| mundo, regiao, poder, org, marco, noticia, era, ameaca | valor | cânone (UC) | cânone (UC) | universo coerente | VA-A02 |
| {~categoria} | léxico | não existia (palavra fixa no movimento) | substantivo pela ambientação; adjetivo, advérbio e locução pelo tom; pela semente do bloco | a forma padrão é a palavra antiga | VA-B05, VA-B06, VA-B07 |

## Procedência (VA-A02)

Cada bloco traz `procedencia`: para cada letra (pessoa, lugar, objeto, entidade), `ficha`, `cânone` ou `gerado`; para cada valor (`valor:aposta`…), `estado`, `cânone`, `ficha` ou `padrão`.
