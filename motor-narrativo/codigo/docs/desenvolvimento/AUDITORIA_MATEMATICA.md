# Auditoria matemática (seção 121 da especificação mestra)

v5.26 · P15-B-01. Cada categoria da seção 121 tem pelo menos uma fórmula do motor auditada. Para cada fórmula, a tabela traz:

- a fórmula;
- as hipóteses que ela assume;
- o que acontece nos extremos: divisão por zero, NaN, ±Infinity, valores negativos inválidos, overflow e underflow, lista vazia e distribuição degenerada.

O teste `tests/propriedades/matematica.test.js › auditoria de todas as fórmulas listadas na seção 121` lê esta tabela. Ele confere que cada função existe e é exportada pelo arquivo indicado e roda os extremos de cada linha. Uma linha nova aqui sem teste de extremos faz o teste falhar.

## Tabela

| Categoria | Função | Fórmula | Hipóteses | Extremos |
|---|---|---|---|---|
| Probabilidade | `chanceDeSucesso` (`agentes.js`) | (2·prior + s) / (2 + s + f) + 0,04·min(4, prática), limitada a [0, 0,97] | prior em [0, 1]; s e f são contagens de sucessos e falhas; o prior vale como duas tentativas (Beta(2p, 2−2p)) | prior inválido → 0,5; contagens e prática negativas ou NaN → 0; nunca passa de 0,97 (sempre há risco) nem fica abaixo de 0 |
| Probabilidade | `surpresaDe` (`leitor-informacional.js`) | −log₂(p), com p limitado a [10⁻⁶, 1] | p é a probabilidade que o leitor dava ao resultado | p = 0 → teto de 19,9 bits (sem Infinity); NaN → 1 bit (desconhecido); p > 1 → 0 bits |
| Pesos | `pesosDoAgente` (`criterios.js`) | peso do critério × Π(1 + f·(traço − 0,5)·2), com piso 0,05 | traços em [0, 1]; f em [−1, 1] | traço NaN ou fora de [0, 1] → neutro ou limite; nenhum peso ≤ 0 (piso 0,05) |
| Pesos | `pesoObjetivo` (`metas.js`) | valor × durabilidade + urgência + 3·aposta + max(0, 4 − (prazo − cap)) | valor de 0 a 10; prazo e cap em capítulos | valor, urgência ou prazo não finitos → neutro (6, 0, sem prazo); objetivo ausente → 0 |
| Normalização | `normalizar` (`matematica.js`) | (x − mín) / (máx − mín) | lista de números | lista constante → zeros (sem 0/0); NaN e ±Infinity → 0 antes de normalizar |
| Normalização | `softmax` (`matematica.js`) | exp((u − máx)/T) / Σ | utilidades finitas; T > 0 | utilidades enormes não estouram (subtrai o máximo); NaN e ±Infinity → probabilidade 0; T minúscula → escolha do máximo; T ≤ 0 ou inválida → T = 1 |
| Seleção | `sortear` (`matematica.js`) | roleta pela soma das probabilidades positivas | probabilidades ≥ 0 | todas zero → −1 (nada); negativas e NaN nunca são escolhidas |
| Ranking | `topK` (`memoria.js`) | os k melhores por comparação, em uma passada | `cmp` é uma ordem total | k = 0 ou lista vazia → [] |
| Similaridade | `semelhancaForma` (`paralelos.js`) | 1 − distância de edição / maior comprimento | sequências de passos de arco | duas vazias → 1 (sem 0/0); uma vazia → 0; resultado em [0, 1] |
| Relevância | `entropia` (`leitor-informacional.js`) | −Σ p·log₂ p sobre as probabilidades normalizadas | pesos ≥ 0 | lista vazia ou soma zero → 0; negativos contam como 0; pesos enormes não estouram |
| Memória | `criarEmocional().ler` (`emocoes-multitemporais.js`) | v · 0,5^(Δcap / meia-vida) | Δcap ≥ 0; meia-vida por escala (emoção, humor, estado) | capítulo anterior ao registro → sem decaimento (Δ < 0 vira 0); Δ enorme → 0 sem underflow para NaN |
| Esquecimento | `criarEmocional().ler` (`emocoes-multitemporais.js`) | a mesma meia-vida apaga o que fica abaixo de 0,001 | lembrança emocional some com o tempo | depois de muito tempo, nada sobra; nada fica negativo |
| Decaimento | `criarEmocional().sentir` (`emocoes-multitemporais.js`) | novo = decaído + intensidade expressa | intensidade em [0, 1] (aceita até 10 de acúmulo) | intensidade NaN ou negativa → 0; enorme → 10; capítulo não finito → 0 |
| Emoção | `avaliarOCC` (`emocoes-multitemporais.js`) | intensidade = \|desejabilidade\| × fatores de expectativa e controle (OCC) | desejabilidade em [−1, 1]; expectativa e controle em [0, 1] | entradas NaN ou fora da faixa não geram emoção com intensidade inválida |
| Ritmo | `alvoTensao` (`narrativa.js`) | onda por arco (subida até 0,72, descida na resolução) + 0,12 no fim | cap ≥ 1; nCap ≥ 1 | nCap = 1 ou 0 → x = 0 (sem 0/0); cap ou nCap não finitos → neutros; resultado em [0,1, 0,95] |
| Tensão | `alvoTensao` (`narrativa.js`) com fase | 0,2 + (alto − 0,2)·tensão_da_fase^1,6 | tensão da fase em [0, 1]; peso em [0, 1] | tensão da fase NaN → curva sem fase; tensão > 1 → teto 0,95; peso NaN → 1 |
| Pressão | `medirTrecho` (`dimensoes.js`) | contagens de sinais por frase e por palavra | trecho com frases e palavras | trecho vazio (0 palavras) → todas as dimensões finitas, sem divisão por zero |
| Utilidade | `avaliarOpcao` (`criterios.js`) | Σ nota·peso / Σ peso | notas em [0, 1] | campos NaN, Infinity ou negativos → neutro 0,5 ou limite; Σ peso = 0 → 0,5 |
| Recompensa | `amostraBeta` (`aprendizado.js`) | Gamma(a) / (Gamma(a) + Gamma(b)) (Marsaglia-Tsang) | a, b > 0 | a ou b NaN, 0 ou negativos travavam o laço com NaN; agora viram 10⁻³; Infinity → 10⁹; resultado em [0, 1] |
| Penalidade | `pontuarCapitulo` (`pontuacao.js`) | 100 − penalidades, com teto pelas dimensões sem medida | capítulo com frases | capítulo vazio → nota finita em [0, 100] |
| Aprendizado | `chanceDeSucesso` (`agentes.js`) | a estimativa aprende com sucessos e falhas (média Beta) | contagens crescem com a prática | 10⁹ sucessos → 0,97 (teto), sem overflow |
| Calibração | `intensidadeBase` (`fontes.js`) | intensidade × Π(1 + w·(traço − 0,5)·2), limitada a [0, 1] | intensidade em [0, 1]; traços em [0, 1] | intensidade NaN → 0; traço enorme → limite 1; peso NaN → 0 |

## Hipóteses gerais

- Probabilidades e traços vivem em [0, 1]. Toda fórmula que recebe um valor fora disso o prende no limite, e o inválido (NaN, Infinity, não-número) vira o valor neutro da fórmula. Dentro da faixa, o resultado é o mesmo de antes da auditoria: o texto do piloto e dos universos não mudou (hashes 7e9a7f316c27, 6e65cb8ef11e, piloto cdfc5529).
- Nenhuma fórmula depende da escala absoluta das utilidades: o `softmax` subtrai o máximo e o `normalizar` usa a amplitude.
- Calibração por experimento, não por intuição: os pesos de avaliação são calibrados por busca (`calibrar` em `pontuacao.js`, `calibrarPesos` em `recuperacao-hibrida.js`). Os limiares do motor mudam só por A/B com as mesmas sementes (CLAUDE.md).

## Defeitos encontrados e corrigidos

- `amostraBeta` com parâmetro NaN entrava em laço infinito (a amostragem de Gamma nunca aceitava). Corrigido.
- `chanceDeSucesso`, `pesoObjetivo`, `pesosDoAgente`, `intensidadeBase`, `surpresaDe`, `alvoTensao` (tensão de fase negativa dava NaN em `pow`), `criarEmocional().sentir` e `ler` (capítulo NaN) propagavam NaN. Agora devolvem valores finitos e dentro da faixa.
- `avaliarOCC` com desejabilidade infinita dava intensidade infinita. Agora as entradas vão ao limite da faixa.
- `avaliarOpcao` com prazo NaN dava nota NaN. Agora prazo NaN conta como sem prazo.

## Limitações

- `topK` assume uma comparação de ordem total. Com NaN na comparação, a ordem fica indefinida.
- `pesoObjetivo` não limita o valor do objetivo, que vem dos dados do universo (0 a 10). Um valor de 10³⁰⁰ ainda dá um peso finito, mas enorme.
