# Motor narrativo

Marca, frase a frase, as 8 funções do narrador e mostra como cada uma **se mantém, muda ou alterna** ao longo do texto:

| Função | O que o motor procura |
|---|---|
| **Representar** | ação no perfeito, fala de personagem, verbo de fala |
| **Expor** | mais-que-perfeito, "desde", "porque", regras ("funcionava"), generalização |
| **Enunciar** | narrador falando com o leitor ou da própria narração ("confesso", "esta história") |
| **Descrever** | verbos de estado + palavras sensoriais + posição no espaço |
| **Interiorizar** | entra numa mente; diz **quem** e o **modo** (1 psiconarração · 2 indireto livre · 3 pensamento citado) |
| **Estruturar** | quebra de cena, título, "três dias depois", analepse, prolepse |
| **Focalizar** | por quais olhos: verbo de percepção com sujeito, cabeçalho "POV Megumi" / "~ Gojo ~"; o foco é herdado até a próxima marca |
| **Avaliar** | juízo do narrador ("ridículo", "felizmente", "como sempre"); no indireto livre o juízo é da personagem e é atenuado |

## Começar

- Instalação limpa: `npm ci`; exemplo sem rede: `node exemplos/exemplo-offline.mjs`.
- Para quem escreve: [docs/MANUAL_AUTOR.md](docs/MANUAL_AUTOR.md). Para quem desenvolve: [docs/MANUAL_DESENVOLVEDOR.md](docs/MANUAL_DESENVOLVEDOR.md).
- Estado do programa: [docs/desenvolvimento/MATRIZ_FINAL.md](docs/desenvolvimento/MATRIZ_FINAL.md) e [matriz de regressões](docs/desenvolvimento/MATRIZ_REGRESSOES.md).

## Como usar o userscript

1. Instale o **Tampermonkey** no navegador.
2. Abra `dist/motor-narrativo.user.js` no Tampermonkey (Painel › Utilitários › Importar arquivo, ou crie um script novo e cole o conteúdo).
3. Entre num capítulo do **AO3** ou do **Spirit Fanfics**. Aparece o botão **◐ Analisar narração** no canto inferior direito.

No painel:
- **Grifo:** função dominante, foco (quem vê, com ⟶ onde muda e ↻ onde alterna), mente (quem pensa, com o modo 1/2/3) ou uma função só.
- **Partitura:** uma coluna por frase, 8 faixas de função + Foco + Mente. Clique para ir até a frase.
- **Dica:** passe o mouse numa frase para ver as etiquetas.
- **Correção:** clique numa frase, ajuste as funções, o foco e o modo, e salve. As correções ficam guardadas por página.
- **Exportar anotação (JSON):** gera um arquivo no formato de gabarito. Coloque em `corpus/gabarito/` e ele passa a contar na avaliação.
- **⚙ Configurações:** lista de personagens (`Gojo|Satoru` junta apelidos), funções ligadas, sensibilidade, seletor CSS próprio e a revisão opcional com IA.

No **campo de escrita** (postar capítulo), o script não mexe no seu texto: mostra a análise numa pré-visualização dentro do painel.

Para testar sem Tampermonkey: abra `demo/demo-ao3.html` no navegador e rode no console
`localStorage.setItem('gm:config', JSON.stringify({seletor:'.userstuff'}))`, recarregue e clique no botão.

## Usar o motor no seu código

```js
import { analisar } from './dist/motor-narrativo.esm.js';
const r = analisar(texto, { personagens: ['Gojo|Satoru', 'Megumi'] });
r.frases[5].funcoes.focalizar.quem   // 'Megumi'
r.frases[5].transicoes.focalizar     // 'muda' | 'mantem' | 'alterna'
r.estatisticas.mudancasDeFoco
```

`dist/motor-narrativo.iife.js` expõe o mesmo como `window.MotorNarrativo` (serve para `@require` ou para o webapp).
Cada função é um detector registrado (`criarRegistro().registrar(nome, fn)`), então dá para trocar um sem mexer nos outros.

## Novidades da v0.9 · O interior de qualquer ser e 54 milhões de palavras

- **Interiorizar** agora cobre tudo o que acontece por dentro de quem vive a história, seja pessoa, criatura, espírito ou máquina: pensamento (raciocínio, dedução, crença, compreensão), memória (lembrança, esquecimento, reconhecimento, saudade), emoção (16), sensação interna (dor, fome, cansaço, náusea, arrepio, coração), desejo (vontade, intenção, necessidade), decisão (escolha, resolução, renúncia, aceitação), dúvida (incerteza, suspeita, pergunta a si mesmo, confusão) e dois subtipos novos: **imaginação e sonho** (sonho, fantasia, pesadelo) e **intuição** (pressentimento, instinto).
- O motor acende Interiorizar por qualquer verbo de vida interior conjugado e por estados do corpo e da emoção ("A fera estava faminta"), e diz **quem**: "O lobo pressentiu a armadilha" → Interiorizar › Intuição, quem: lobo. Frases dirigidas ao leitor ("você vai entender") ficam de fora. O acerto do gabarito ficou igual (91% e 93%).
- **54.225.151 palavras distintas** (`tools/contar-formas.py`): as 10,7 milhões de formas das regras de flexão, mais os verbos com **pronome colado** — ênclise ("deu-lho", "fazê-lo", "amamo-nos", "dão-no", "entregou-se-lhe") e mesóclise ("dir-te-ia", "amá-lo-ei") —, mais diminutivos, aumentativos e superlativos produtivos ("dragãozinho", "tristíssima"). O motor reconhece cada uma com verbo, tempo, pessoa, pronome e função do pronome (objeto direto, indireto, reflexivo). Em 20 mil formas com pronome sorteadas, reconheceu 99,86%; em 5 mil de grau, 100%.

## Novidades da v0.8 · Português de Portugal, gênero e subtipos dos subtipos

- **10.774.724 palavras distintas**: ao VERO juntou-se o dicionário de Portugal da Universidade do Minho (16.744 verbetes novos, grafias de antes do Acordo de 1990 como "facto" e "abjecção", 1.290 regras de flexão a mais). 337.028 verbetes no total.
- **Gênero** de 17.490 substantivos: a troca de palavra acerta o artigo ("a espada" → "o florete").
- **Terceiro nível da taxonomia** (`engine/src/taxonomia3.js`): 70 subtipos de subtipos, como Interiorizar › Emoção › Medo, Focalizar › Percepção › Audição, Representar › Movimento › Queda, Representar › Fala relatada › Sussurro, Descrever › Sensorial › Cheiro, Avaliar › Juízo › Belo. 1.942 verbetes ligados pelos hiperônimos do WordNet e por sementes em português, valendo para todas as flexões.
- Cada função ativa traz `subsubtipo`; cada frase, a lista `narrativa`; cada cena, um **perfil** (emoções, sentidos, ação, juízo e atmosfera: tensa, violenta, melancólica, afetuosa, calma, sombria).
- **Algoritmo:** um estado emocional dito pelo narrador ("estava apavorada", "tremia de medo") acende Interiorizar pelo léxico, mesmo sem a palavra na biblioteca curada. O acerto do gabarito ficou igual (91% e 93%).
- **Sugestões novas:** cena em que tudo entra pelos olhos (com exemplos de som, cheiro, textura e temperatura); qualquer emoção nomeada vira gestos daquela emoção; quatro frases seguidas do mesmo tamanho pedem variação de ritmo.
- No site: palavras da frase com o subtipo do subtipo; detalhe da frase com o terceiro nível; consulta com o caminho na taxonomia e as outras palavras do grupo; cena com a atmosfera.

## Novidades da v0.7 · 10 milhões de formas e relações de sentido

- **10.497.781 palavras distintas** reconhecidas: as regras de flexão do VERO (`lexico/afixos.txt`) aplicadas aos 324.670 verbetes. Cada forma volta com a forma de dicionário, a classe e os traços (tempo e pessoa do verbo, número, gênero, grau, prefixo). Numa amostra de 20 mil formas sorteadas, o motor reconheceu 99,99%.
- **Relações de sentido** (`lexico/relacoes.txt`): 35.104 palavras e 209 mil ligações (sinônimos, antônimos, mais gerais, mais específicos, partes, todo, grupo, membros, causa, parecidos).
- **Flexionar como:** troca uma palavra mantendo a flexão ("andou" + cambalear → "cambaleou", "disse" + murmurar → "murmurou", "espadas" + lâmina → "lâminas"); conjugação completa dos verbos regulares e dos irregulares mais comuns.
- **Sugestões novas para quem escreve:** verbo genérico → verbos mais específicos já conjugados; "muito + adjetivo" → adjetivo mais forte, no gênero certo; verbo + advérbio de modo → verbo que já carrega o modo; repetição → sinônimos com a mesma flexão. Um clique troca no texto.
- **Tempo verbal da narração:** avisa quando a cena narrada no passado escorrega para o presente (ou o contrário), sem contar falas, pensamentos e regras do mundo.
- **Causa pelo sentido nos acontecimentos:** "matou" e, logo depois, "morreu" ficam ligados como causa e consequência.
- **Anatomia da frase** com forma de dicionário e traços de cada palavra; particípio depois de nome conta como adjetivo.
- No site: consulta mostra relações (clicáveis) e a tabela de conjugação; "Palavras da frase" sugere trocas para cada palavra.

## Novidades da v0.6 · Biblioteca grande

- **324.670 palavras distintas** (`lexico/lexico.txt`), cada uma com classe gramatical: 17.158 verbos, 202.470 substantivos, 58.642 adjetivos, 27.199 que podem ser os dois, 2.104 advérbios e 17.136 nomes próprios. Com as flexões, cerca de 1,9 milhão de formas reconhecidas.
- **Sentido:** 81.814 palavras com categoria de sentido do WordNet (pessoa, animal, planta, artefato, lugar, movimento, percepção, cognição, emoção...), 51.351 delas deduzidas pela terminação.
- **Catálogo do mundo:** 11.818 substantivos já ligados a uma categoria e subtipo (arma, veículo, mobília, edificação, cômodo, ave, réptil, criatura fantástica, lugar com água, cidade, região...), pelos hiperônimos do WordNet.
- **Analisador de flexões** (`analisarPalavra`): acha a forma de dicionário de verbos conjugados ("fiquei" → ficar), plurais ("dragões" → dragão), femininos, diminutivos e pronomes colados ("esgueirou-se").
- O léxico alimenta a anatomia da frase, o mundo da história ("o ferreiro", "a taverna", "um machado"), os acontecimentos (verbos fora das listas, pelo sentido) e dá pistas fracas às funções do narrador. A biblioteca curada continua mandando; o acerto no gabarito não mudou (91% e 93%).
- Fontes: VERO (LGPLv3/MPL) e OpenWordNet-PT (CC BY-SA 4.0). Detalhes em `lexico/LEIA-ME.md`.
- No site: painel "Biblioteca de palavras" com consulta. O userscript baixa a biblioteca uma vez por `@resource`.

## Novidades da v0.5 · Acontecimentos

`resultado.eventos` (em `engine/src/eventos.js`) lista cada acontecimento do texto com:

- **o quê:** 9 tipos e 33 subtipos (conflito, movimento, comunicação, virada interior, vida e morte, relação, posse, poder, o mundo muda), mais os acontecimentos nomeados por substantivo ("a batalha", "o funeral");
- **quem:** agente (com nome, sem nome, "eu" do narrador, "todos") e alvo; instrumento ("com a lanterna");
- **onde e quando:** lugar da frase ou da cena, marca de tempo ("naquela noite", "três dias depois");
- **ordem:** agora, antes (volta no tempo) ou depois (antecipação), segundo Genette;
- **modo:** aconteceu, negado, tentado, possível, planejado, iminente (Bremond); hábito ou uma vez só;
- **relatado:** quando o acontecimento é contado dentro de uma fala;
- **causa e consequência:** "porque", "por isso", "fez com que";
- **peso:** núcleo (muda o rumo) ou catálise (preenche a cena), segundo Barthes e Chatman.

Também traz o resumo por cena (lugar, quando, quem age, núcleos), a linha do tempo da história, onde cada personagem está no fim, e duas sugestões novas: "Nada muda nesta cena" e acontecimento forte sem reação. No site: painel Acontecimentos com três vistas (ordem do texto, ordem da história, por cena) e modo de grifo próprio.

## Novidades da v0.4

- **Mundo da história** (`analisar(texto, { mundo: true })` → `resultado.mundo`): catálogo com 11 categorias e 67 subtipos (personagem, criatura, lugar, objeto, natureza, corpo, grupo, poder, acontecimento, tempo, ideia), 1.164 palavras em `engine/src/catalogo.js`. Cada entidade tem menções, frases, adjetivos ligados e primeira aparição; personagens sem nome ("o velho") e criaturas com nome entram no elenco.
- **Relações:** conversam, aparecem juntos, possui, está em.
- **Classes de palavras e papel semântico** (`anatomia()` em `engine/src/classes.js`): verbo, substantivo, adjetivo, advérbio e palavras fechadas, cada papel ligado à função do narrador (`MAPA_SEMANTICO`).
- **Lacunas de teoria cobertas:** fala direta livre (`representar.fala_livre`) e retorno/frequência repetitiva (`estruturar.repeticao`); 58 subtipos no total.
- **Biblioteca pessoal:** `termosExtras` acrescenta palavras de quem escreve; `alternativas()` dá sinônimos do mesmo subtipo.
- **Gabarito com subtipos** e métrica "Subtipo da dominante" no avaliador.
- No site: painel "Mundo da história", "Palavras da frase" com troca de termos e "Ensinar", dica perto do cursor.

## Novidades da v0.3

- **56 subtipos** nas 8 funções (`engine/src/biblioteca.js`, objeto `TAXONOMIA`); cada função ativa traz `subtipo`.
- **Biblioteca de palavras:** 1.655 termos, 568 locuções, 6.753 formas verbais (`conjugar.js` + `casar.js`).
- **Personagens:** `identificarPersonagens()` acha nomes sem lista, separa lugares, junta apelidos, estima gênero; `resultado.elenco` traz a ficha de cada um. Pronomes "ele/ela" são resolvidos pelo gênero.
- **Regime de focalização por cena** em `resultado.cenas` (zero, interna fixa, interna variável, externa).
- **Sugestões por regra** em `resultado.sugestoes`, algumas com reescrita pronta (`troca`).
- No site: painel de sugestões com "Aplicar", elenco, subtipo no detalhe e na dica, e "Reescrever como" / "Continuar daqui" com o Claude.

## Site Mesa do narrador (v0.2)

Editor com grifos sob o texto, partitura, avisos ao vivo (foco trocando no meio da cena, exposição ou descrição em sequência, cena sem ninguém pensando, narrador opinando muito, frase longa), navegação por trocas de foco e frases incertas, desfazer correções, comparação entre capítulos, exportação em JSON/Markdown/texto, calibragem pelas correções (limiar por função), sugestão de personagens, dica ao passar o mouse, modo foco e revisão com Claude. A análise roda num Web Worker para não travar a digitação.

## Desenvolvimento

```
npm install
npm test                 # 76 testes (motor + userscript com jsdom)
npm run build:site       # gera site/index.html com o motor embutido
npm run testar:site      # teste de ponta a ponta no Chrome (precisa de puppeteer-core)
npm run build            # gera dist/
npm run avaliar          # compara com corpus/gabarito
node tools/avaliar.mjs corpus/teste-cego --erros
node tools/avaliar.mjs --sem-personagens   # sem lista de nomes
```

## Resultados atuais

| Conjunto | F1 médio | Dominante | Subtipo | Focalizador | Transição de foco | Modo |
|---|---|---|---|---|---|---|
| Semente (40 frases, usada nos ajustes) | 91% | 93% | 89% | 100% | 98% | 92% |
| Teste cego (12 frases, não usada nos ajustes) | 93% | 100% | 92% | 100% | 100% | 100% |

**Leia com cautela.** O gabarito é pequeno e foi escrito e anotado pela mesma pessoa que ajustou o motor, então os números de verdade só aparecem com fics reais (tarefas T2 e T31). Na v0.2, expor e descrever passaram a exigir dois sinais (ou um forte) e a precisão de expor foi a 100% nos dois conjuntos; **descrever** ainda marca demais (50–67%). Textos curtos sem a lista de personagens perdem o focalizador; o site sugere nomes para adicionar.

## Estrutura

```
engine/src/        motor (sem dependências)
  schema.js        T1  formato de saída e de gabarito
  segmentar.js     T5  frases, diálogo com travessão, abreviações
  preprocessar.js  T6  tempos verbais, personagens
  registro.js      T7  registro de detectores
  detectores/      T8–T15 os 8 detectores
  index.js         T16–T19 contexto, transições, API, IA opcional
  lexico.js        listas de palavras (amplie aqui)
userscript/src/    T23–T30 adaptadores, mapa frase↔página, painel, partitura, config, exportar
corpus/gabarito/   T2/T3 semente anotada à mão
corpus/teste-cego/ trecho anotado antes de rodar o motor
tools/avaliar.mjs  T21 avaliação
relatorios/        resultados (antes e depois dos ajustes, T22)
dist/              arquivos prontos
site/              o site "Mesa do narrador" (npm run build:site gera site/index.html)
```

## O que falta (depende de você)

- **T2 · Corpus real:** 20 trechos (10 Spirit, 10 AO3), com permissão dos autores, ou fics suas.
- **T24 · Spirit Fanfics:** os seletores do capítulo são prováveis, não confirmados; se não achar o texto, a heurística entra, e dá para informar o seletor certo em ⚙.
- **T31–T33:** rodar nas 20 fics, corrigir no painel, exportar para `corpus/gabarito/` e rodar `npm run avaliar`. O relatório diz se vale seguir para o webapp.
- **Revisão com IA (T19):** desligada por padrão. Envia só as frases incertas à API da Anthropic, com a sua chave. Use em textos seus ou com permissão.

## v1.0 · Norma C: as 5 camadas da narrativa

O motor agora reconhece, liga e deixa manipular as 5 camadas (`engine/src/camadas.js`, tabelas em `camadas-dados.js`):

| Camada | Pergunta | O que o motor marca |
|---|---|---|
| C1 Dinâmica | Que transformação abstrata acontece? | N1–N11 (EST, PER, DIR, OPO, REV, SEL, RES, CON, OFU, BIF, DIS), escolhidas por um Viterbi de sequência sobre um léxico de 407 verbos de operação e sinais de contexto (conectores, aspecto, negação, tentativa, propósito) |
| C2 Função | Que papel dramático cumpre? | 11 famílias e 75 papéis (gatilho, intrusão, obstáculo, pista, escolha, sucesso, punição…), com o papel ajustado pelo contexto (1ª perturbação = gatilho; depois, escalação) |
| C3 Elementos | Quem ou o que participa de W? | O.E1–E7, O.S1–S4, O.R1–R10, O.G1–G7 e as 10 famílias de cobertura; veto de vazamento (acontecimentos e tempo ficam fora) |
| C4 Situação | O que de fato acontece ou é verdade? | EST, EVE, ACA, PRO, REL, com âncoras (quem, onde, quando), σ1 → σ2 e os 4 testes |
| C5 Discurso | Como chega ao leitor? | D1–D8 com subtipos (D3.4a–d, D4.1–D4.10, D5.1–D5.7 atos de fala, D6.1–D6.6), modo e enunciador da fala, foco (grau e estabilidade), tempo, ritmo e distância |

Também calcula as questões abertas e fechadas (Q), as trajetórias (T), quem sabe o quê (K), a curva de tensão com exposição, complicação, clímax e desfecho, os arcos de cada personagem, pistas e promessas com pagamento, o grafo da história (frase ↔ situação ↔ elemento ↔ papel ↔ operação) e avisos de coerência (lacuna, morto que age, resolução sem questão, pista sem pagamento…).

Manipular: `sugerirInsercao(r, i, 'N4.obstaculo')`, `inserirDepois`, `removerFrase`, `impactoDeRemover(r, i)` e `transformarSituacao(sit)` (a mesma situação em D1, D4, D5, D3, D8).

Mudança em relação às funções do motor: na Norma C, **Enunciar (D5) é o ato de fala**. A voz do narrador que o motor chamava de enunciar (intrusão, metanarrativa) aparece na camada 5 como **D6.5 Comentar**. As 8 funções do motor continuam com os mesmos nomes e o mesmo gabarito.

Validação (`node tools/avaliar-camadas.mjs [arquivo] --erros`): 93/93 nos exemplos canônicos da Norma C (`corpus/camadas/norma-c.json`); no teste cego (`corpus/camadas/teste-cego.json`, frases novas) 87% na primeira passada e 98% depois dos ajustes gerais.

## v1.1 · Camadas 1 a 4 aperfeiçoadas

Verificação com um teste cego novo (`corpus/camadas/teste-cego-2.json`, 38 frases escritas para achar lacunas), com o léxico carregado: **51% antes → 100% depois** (C1 48% → 100%, C2 35% → 100%, C3 67% → 100%, C4 83% → 100%). Sem regressão: 93/93 nos exemplos da Norma C, 46/46 no teste cego 1, gabarito das funções igual (93%).

- **C1** · operação herdada por sinônimos, verbos ligados e hiperônimos do léxico (WordNet); nomes de ação ("a fuga de Kenji deixou…" = consequência; "a traição mudou tudo" = ruptura); confissão e ameaça na fala; subjuntivo não conta como ação feita; virada de cada cena (+/−) e avisos de ritmo (cena sem virada, resolução fácil, início lento, falta de gatilho).
- **C2** · papéis pelo contexto: intrusão, oportunidade, crise, impasse, acordo, recompensa, delimitação, mentira; o primeiro PER da cena fica marcado como gatilho sem perder o papel específico; actantes de Greimas (sujeito, objeto, oponentes, adjuvantes, destinador, destinatário); elementos de Tchekhov.
- **C3** · elementos fora do catálogo pelo léxico (noun.person, artifact, substance, location, group, communication) e por uma lista de cenário; nomes próprios novos; aposto vira identidade (O.R1); relações no plural.
- **C4** · σ com particípio irregular e concordância ("a porta": fechada → aberta); estado oposto como σ antes; uma situação por oração; verbos estativos como estado; presença na cena; ordem da fábula; os 4 testes calculados de verdade.

## v1.2 · Verificação pesada e primeiras correções

Ferramentas: `node tools/estresse.mjs [--lexico] [--erros]` (63 paráfrases em 40 variações de escrita, perturbações automáticas e gabarito por frase de um texto real de fanfic, `corpus/camadas/texto-real.json`).

| Conjunto | Antes | Depois |
|---|---|---|
| Paráfrases (com léxico) | 67% | 98% |
| Texto real, frase a frase (com léxico) | 79% | 100% |
| Oração subordinada antes da principal | 82% | 100% |
| Nomes próprios falsos no texto real | 8 | 0 |
| **Teste cego 4** (35 frases novas, medido uma vez, sem ajuste) | — | **60%** |

As linhas de cima foram usadas para corrigir o motor; a última não, e mostra o acerto em frases realmente novas.

Correções: herança só por sinônimos do mesmo campo semântico; maiúscula de início de frase não vira nome; infinitivo solto não é ação; oração subordinada pesa menos; voz do narrador e pergunta na fala não viram operação; ~20 expressões fixas (veio à tona, abriu mão, deu errado, desde aquele dia, o tempo apagou…); concessiva e estado que bloqueia como oposição; sujeito oculto; a Camada 4 usa o mesmo agente que a Camada 1.

## v1.3 · Escritor determinístico e leitor por protótipos

**Escrever a história** (`engine/src/escritor.js`, painel no site): você define personagens (protagonista, antagonista, aliado, mentor), lugares, objeto de valor, início, destino (sucesso, fracasso, acordo, sacrifício, revelação, resgate), tom, número de cenas e semente.

1. **Planejador** — monta 60 enredos com a gramática EST → PER → DIR → (blocos de OPO, REV, OFU, BIF/SEL…) → decisão → confronto → desfecho → consequência, e pontua cada um pela curva de tensão (clímax perto de 75%), variedade e questões fechadas.
2. **Simulador** — cada beat tem pré-condição e efeito no mundo (quem tem o objeto, quem está ferido, o que se sabe, dilemas, questões abertas); enredos incoerentes são descartados.
3. **Realizador** — moldes por papel com concordância de gênero e contrações, descrição de lugar pelo tom, reação interior pela carga da cena, transições entre cenas sem repetir.
4. **Leitor** — o próprio motor lê cada frase escrita; se a operação lida não é a planejada, troca o molde. Nos testes: 100% confirmadas.

Mesma ficha + mesma semente = mesmo texto.

**Biblioteca combinatória**: 59.932.655.565 frases geráveis e ~8,8 × 10²⁷ parágrafos, calculados pelo número (`fraseNumero(N)`), sem ocupar disco. Palavras reais continuam 54.225.151 formas: o português não tem 1 bilhão de palavras distintas; os bilhões estão nas combinações.

**Leitor por protótipos** (`engine/src/sentido.js`): vetor de sentido (radicais, negação, conectores, campo semântico) comparado por cosseno com ~1.500 frases rotuladas (moldes do escritor + um protótipo por verbo em três tempos). No teste cego 4 (frases novas): 63% sozinho, contra 60% das regras. Combinado com as regras só onde elas não têm certeza, não melhorou o cego 4 e custou uma frase no texto real — por isso está **desligado nas decisões** e aparece como "segunda leitura" no detalhe da frase. Ele ganha força com um banco maior de frases reais rotuladas.

## v1.4 · Combinações com sentido e história longa em níveis

**Nem toda combinação faz sentido** — agora o motor sabe disso e registra.

- **Traços** de cada lugar (coberto, aberto, habitado, queima, desaba) e objeto (joia, arma, escrito, mágico, guardável) e **exigências** por molde (`EXIGE`): "o teto de {L} desabou" pede lugar coberto; "em {L}, todos se conheciam" pede lugar habitado; "{M} revelou o segredo de {O}" pede objeto mágico.
- **Regras gerais**: papéis diferentes têm nomes diferentes; o próximo lugar não é o atual; quem não está no elenco não aparece (sem mentor, nada de "{M}").
- **Concordância de lugar**: "a ponte", "a capital", "toda a geleira / todo o castelo", "nunca mais foi a mesma / o mesmo".
- **Catálogo** (`catalogoDeCombinacoes()`, `tools/catalogo.mjs`, `corpus/catalogo-combinacoes.json`): 165 moldes, cada um com frases brutas, frases com sentido, taxa e motivos de recusa. Total: 1.706.892.046.872 brutas → **1.702.475.117.626 com sentido (99,74%)**. `fraseNumero(N)` agora só percorre as válidas.
- **Verificação de alto nível**: 990 frases sorteadas do catálogo (6 por molde) lidas de volta pelo motor — **100% com a operação certa**, 0 problemas de forma (sobra de molde, contração esquecida, espaço duplo).
- O planejador só põe um beat onde existe frase que faz sentido ali; o realizador recusa moldes sem sentido e registra a recusa.

**História longa** (`escreverLonga(ficha, leitor)`, campo "Arcos" no site):

- **Arco** — história completa com objetivo, objeto, antagonista e lugares próprios; o desfecho de um arco liga ao próximo (pendência, mesmo objeto se fracassou).
- **Ato** — I: mundo comum → gatilho → compromisso; II: sequências de complicação, com uma revelação no ponto médio; III: decisão → clímax → desfecho.
- **Sequência** — uma questão aberta e fechada (busca → pista → descoberta; mentira → descoberta; encruzilhada → escolha; obstáculo → nova rota; confronto → fuga…).
- **Cena** — tempo e lugar contínuos; abre com transição de tempo e/ou descrição do lugar; ação ou reação.
- **Beat** — uma operação da Camada 1 + as frases de apoio (descrição, interior).
- Cada frase sai registrada com `{arco, ato, seq, cena, beat}`. 12 arcos × 8 sequências: ~830 frases em ~1,5 s, leitor confirma 99% dos beats, 74% das frases diferentes entre si.

**Leitor de estrutura** (`detectarEstrutura(resultado)`, aba "Estrutura" no site): faixas por nível, clique para ir à frase, cada cena com tipo, virada e motivo da fronteira (quebra, título, salto de tempo, mudança de lugar, troca de elenco, enredo: questão fechada → novo problema).

**Números honestos** (`tools/estrutura.mjs`, `tools/estrutura-mao.mjs`):

| Teste | arco | ato | sequência | cena | beat |
|---|---|---|---|---|---|
| Ida e volta, 16 histórias do próprio escritor, com marcadores | 100 | 99 | 100 | 100 | 99 |
| Idem, sem marcadores | 100 | 98 | 97 | 100 | 99 |
| Idem, sem marcadores e sem frases de transição de tempo | 100 | 95 | 90 | 58 | 100 |
| **Duas histórias escritas à mão** (fora dos moldes) | 100 | 43 | 53 | 71 | — |

(F1 %, fronteira exata.) A ida e volta mede o leitor contra o escritor que foi feito junto com ele: é alto porque os dois falam a mesma língua. O teste escrito à mão é o que vale para texto real — na primeira rodada deu arco 67 · ato 40 · sequência 53 · cena 48; depois das melhorias gerais (locuções de tempo do português, cortes por enredo) ficou no que está acima, e por ter sido visto uma vez já não é cego. Sem nenhuma pista de tempo ou lugar, dividir cenas é ambíguo até para pessoas — por isso os 58%.

**Leitura de frases (Camada 1)** melhorou de quebra: expressões de enredo frequentes (partir rumo a, jurou que traria, fazer as pazes, ninguém saía, outro caminho, a situação piorou…), reações do corpo e atmosfera não contam mais como operação, palavras de função no começo da frase ("Pouco", "De", "Algumas") não viram nomes. Teste cego 4: **60% → 66%** (sem ajuste nele). Os demais conjuntos seguem em 100% / 100% / 96%, paráfrases 100%, texto real 100%, 8 funções do narrador 93%.

## v1.5 · Continuidade: o mundo como entidades com componentes (ECS)

**O que faltava:** o leitor via cada frase sozinha — não guardava onde cada um está, com quem está o objeto, quem está ferido, quem sabe o quê. O escritor longo começava cada arco do zero.

**Modelo** (`engine/src/continuidade.js`, aba "Mundo" no site):
- **Entidade** = tudo o que existe (personagem, criatura, lugar, objeto, grupo).
- **Componentes**: identidade e traços (*permanentes*); local, vida, o que carrega, com quem está, estado, o que sabe, relações (*duradouros*: mudam só por acontecimento e persistem); emoção (*transitória*).
- **Sistemas**: movimento → local; roubar/recuperar/entregar/perder → dono; ferir/matar/curar → vida; descobrir/revelar → conhecimento; atacar/aproximar/romper → relação.
- **Registro de mudanças**: cada uma com frase, antes → depois e causa. O estado em qualquer frase é a soma das mudanças até ela (`estadoNaFrase`).
- **Avisos de continuidade**: morto que age; usa o que não tem; em dois lugares na mesma cena; objeto destruído que volta; aliado que ataca sem motivo.
- **Persistência**: `exportarMundo` guarda só o que dura; no site, um capítulo pode **continuar o mundo** de outro (salvo junto com o capítulo, no navegador ou na conta).

**Escritor com memória**: o que muda num arco persiste nos seguintes (objeto conquistado, ferida → marca, inimigo derrotado que volta, inimigo que venceu e ainda tem o objeto, aliado por acordo), com frases de continuidade conferidas pelo leitor; a protagonista só usa o objeto se estiver com ele.

**Mais combinações com sentido**: +22 lugares, +13 objetos, traços aquático e natural, 14 moldes novos → 179 moldes, **2.509.263.223.353 frases com sentido** (99,68% das brutas); 1.074 frases sorteadas lidas 100% certas.

**Números** (`tools/continuidade.mjs`): 12 histórias longas, 501 mudanças lidas — 1 dica falsa; textos reais: 0 avisos falsos; dono final de cada objeto igual ao do escritor em 73%. Camadas sem regressão (C1 cego 4: 66%; demais 100/100/96; 8 funções 93%); 118 testes.

**Análise das camadas — o que ainda falta**: C1 sujeito-verbo-objeto por dependência e tempo por oração; C2 gabarito maior; C3 correferência (ele/ela, "o velho" = Kenji) — é o que mais limita a continuidade; C4 estatuto de verdade (crença, mentira, sonho); testemunho (quem estava presente também sabe); bíblia única da obra, editável.

## v1.6 · Obra longa pelo algoritmo (piloto: Gojo reencarnado)

O motor agora escreve capítulos longos sozinho, sem IA na escrita. A IA externa (se usada) só ajuda a preencher o banco do universo; quem escreve é o algoritmo.

- **Correferência** (`correferencia.js`): apelidos declarados (`personagens: ['Gojo|Satoru|o albino']`) e nomes de agente deduzidos do texto ("Sora roubou… a ladra fugiu" → a ladra = Sora) ligam a mesma entidade no mundo ECS. Apelido de várias palavras não vira palavra solta.
- **Banco do universo** (`universos.js`): lugares com sentidos (som, cheiro, luz, tato), elenco com vozes e apelidos e técnicas com custo de energia. Tudo foi escrito para esta obra, sem copiar a obra original. `validarUniverso()` confere o banco.
- **Diretor + agentes** (`obra.js`): o plano do piloto tem 10 capítulos. Depois do capítulo 10, o diretor monta arcos de 5 capítulos (treino → investigação → luta → conversa → política). Até 100 capítulos.
  - Pontos fixos do autor: `fixos: [{capitulo, titulo, cenas, contra}]`. Restrições: `protegidos: ['G']`.
  - Cada personagem tem energia, ferimentos, saber e relações numéricas (afeto, confiança, medo, respeito, rivalidade).
  - Ferido numa luta → a próxima cena vira cura. A energia gasta muda a luta (o Infinito cai, a luta vira corpo a corpo).
- **Escrever como texto (microplanejamento)**:
  - Referências: nome, pronome, epíteto ou sujeito nulo, este só depois de conectivo.
  - Agregação de ações sem repetir a mesma ação. Contrações (em o → no, de a → da).
  - Falas combinatórias: molde do ato × proposição do tema da cena, com alternância sem atribuição.
  - Pensamentos em várias formas. A mesma frase não volta antes de 12 capítulos, e o mesmo gesto não se repete no capítulo.
- **Releitura**: cada capítulo é relido pelo próprio leitor (`analisar` com os apelidos da obra) e conferido pelo mundo ECS. O leitor ficou mais rigoroso:
  - fala não é fato ("— Já matei feiticeiros" não mata ninguém);
  - objeto indefinido é objeto novo;
  - lugar pensado não é lugar onde se está;
  - interjeições no início da fala não viram personagem.
- **Site**: nova seção "Obra longa", com capítulos, palavras, semente e "Gojo não se fere". Ela permite navegar pelos capítulos, reler e conferir, levar ao editor e baixar a obra em .md.
- **Ferramenta**: `node tools/piloto.mjs 10 gojo saida/` gera os capítulos e mede palavras, frases distintas, repetição de 4-gramas e avisos de continuidade.

Números medidos (semente `gojo`):

| Medida | Resultado |
|---|---|
| 10 capítulos | 50.680 palavras em ~0,2 s; todos com 5.000+ palavras; nenhuma frase repetida no capítulo |
| Releitura com o leitor | 0 avisos de continuidade (50 capítulos conferidos em 5 sementes, com e sem a biblioteca grande) |
| 100 capítulos | 505 mil palavras em ~2 s |
| Repetição de sequências de 4 palavras | ~31% |

A repetição de sequências de 4 palavras ainda é bem maior que em prosa humana. O texto é coerente e consistente, mas ainda soa mecânico. Para soar menos mecânico, o próximo passo é aumentar o banco (mais moldes, falas e ações por universo) e levar o planejamento de diálogo a objetivos por cena.

## v1.7 · Prosa composicional, qualidade medida contra prosa humana e narratologia

**Como a qualidade é medida.** A régua vem de prosa humana: 23 trechos de 5.000 palavras de romances brasileiros em domínio público (*O Guarani* e *Memórias Póstumas de Brás Cubas*), passados por `tools/faixa-humana.mjs`. São 9 medidas:
- repetição de trechos de 3 e 4 palavras;
- variedade de vocabulário (MATTR);
- tamanho médio das frases e a variação desse tamanho;
- frases que começam igual;
- eco de palavras entre frases vizinhas;
- densidade de nomes próprios;
- peso das 10 palavras mais usadas.

Cada medida vale 100 dentro da faixa humana e cai à medida que se afasta. Erros de forma (contração faltando, palavra colada repetida, pontuação) descontam à parte. Os livros não ficam no motor; só os números. A nota mede a forma; enredo e emoção pedem leitura.

| | v1.6 | v1.7 |
|---|---|---|
| Nota média (0–100) | 8,8 | ~82 |
| Trechos de 4 palavras repetidos no capítulo | 31% | ~1% (humano: 0,2–0,9%) |
| Frases de diálogo | — | ~15% (humano: 16–44% das linhas) |

**O que mudou na escrita (`prosa.js`).** A frase deixou de ser pronta e passou a ser montada por gramática:
- léxico com classes: pegável, abre e fecha, dá para sentar e outras, mais o material de cada objeto;
- verbos com moldura e restrição de seleção (cada verbo só aceita nomes que fazem sentido);
- adjetivos com concordância, conjugação e contrações;
- orações subordinadas, gerúndio e frases compostas de 2 a 3 orações;
- ambiente como sujeito, sons, cheiros e luzes compostos;
- objetos da cena com dono (quem pegou, quem largou);
- falas com assunto que dura algumas réplicas, prefixos por ato de fala, vocativo e voz por personagem.

**Orçamento de repetição.** A frase é recusada se:
- repetir trechos de 4 palavras já usados no capítulo;
- começar igual a uma frase recente;
- ecoar mais de uma palavra das duas frases anteriores;
- fugir do tamanho sorteado pela distribuição humana (24% curtas, 18% médias, 26% longas, 32% muito longas). As falas ficam livres dessa régua de tamanho.

**Narratologia aplicada.**
- **Propp:** os arcos depois do capítulo 10 são jogadas de funções (dano → reparação, ardil, aliado, passagem entre reinos). Há uma jogada de dano a cada três arcos.
- **Barthes e Labov:** cada cena tem um núcleo que muda o mundo e fica no registro. Uma avaliação pode vir antes do núcleo e uma coda no fim.
- **Genette:** há sumários iterativos entre cenas e analepses (lembranças da outra vida).
- **Zwaan:** as mudanças de tempo e lugar são marcadas no texto.
- **Greimas, Bremond e Todorov:** estão documentados no painel "Base teórica" do site.

**Comparações antes de aplicar** (2 sementes × 30 capítulos):

| Mudança | Resultado | Decisão |
|---|---|---|
| Núcleos, avaliação, coda e sumários | nota +0,8 em 3 sementes | aplicada |
| Barrar trechos de capítulos anteriores | nota caiu de 81 para 58 e as falas sumiram | rejeitada |
| Falas fora da régua de tamanho | diálogo subiu de 10% para 14%, nota igual | aplicada |
| Jogadas de Propp no diretor | nota igual, funções e tensão variadas | aplicada |
| Correções de concordância e sentido | nota +1,5 | aplicada |

**Teste grande.** `node tools/obra-grande.mjs 120 gojo pasta/` gera 120 capítulos com 5.000+ palavras cada e a análise completa (forma, narratologia e releitura).

**Limites medidos (honestos).** A repetição *entre* capítulos cresce numa obra longa: cerca de 30% no começo e mais de 60% depois do capítulo 100, enquanto em prosa humana fica em 1 a 3%. A causa é o tamanho do banco, não o filtro: barrar a repetição derrubou a qualidade. O caminho para obras de 100 ou mais capítulos é um banco de 5 a 10 vezes maior por universo. O leitor do motor ainda erra um pouco em frases compostas: cerca de 0,05 aviso falso a cada 1.000 palavras.

**Site.** A seção "Obra longa" agora:
- gera capítulo a capítulo, até 1.000 capítulos, mostrando o progresso;
- mostra a nota de cada capítulo, com as medidas e a faixa humana;
- analisa a obra inteira.

Seções novas: "Qualidade do texto" (mede qualquer texto do editor) e "Base teórica".

## v1.8 · Sentido: objetivos, estados, conflito, promessas

**O problema medido na obra de 120 capítulos (v1.7).**
- A mesma pista era achada de novo: 101 achados, só 8 pistas diferentes.
- A decisão de "fundar algo seu" se repetia 44 vezes.
- O assassino recuava para as sombras em 8 capítulos, sem desfecho.
- O motor feria quem já estava ferido.
- As relações só subiam.
- Só 0,6% das falas citavam um fato da história.

**Modelo de objetivos (`objetivos.js`).** Cada objetivo tem:
- dono e escala (curto = cena, médio = arco, longo = obra);
- tipo: objetivo, necessidade, promessa ou ameaça;
- objeto escrito como condição sobre o mundo;
- impossibilidade, pré-condição, prazo, prioridade, valor, pai, aliados e oponentes;
- histórico de tentativas, cada uma com desfecho sim / não / sim, mas / não, e pior.

Depois de cada evento, o motor reavalia todos os objetivos abertos:

| Estado | Quando |
|---|---|
| concluído | a condição ficou verdadeira |
| impossível | não pode mais ficar verdadeira |
| suspenso → em andamento | falta uma pré-condição; volta quando ela aparece |
| frustrado | prazo vencido |
| abandonado | falhas × custo maiores que o valor (só nos curtos e em alguns médios) |
| alterado | informação nova muda o objeto; nasce outro objetivo ligado a ele |
| cumprido por outro | outro personagem realizou |

**Enredo (`enredo.js`, piloto Jujutsu).**
- **Quer** (longo): construir um lugar onde ninguém seja peça de ninguém.
- **Precisa** (necessidade): aprender a confiar em alguém de novo; medida pela confiança nos aliados.
- **Antagonistas com objetivos próprios:** Toji quer cumprir o contrato, Kiyoshi quer controlar o herdeiro, Geto quer recrutá-lo e, depois do rompimento, provar que estava certo.
- **Objetivos médios em cadeia:** dominar Infinito → Azul → Vermelho; sobreviver ao assassino; descobrir o mandante → expor o mandante (objetivo alterado); conquistar aliados; ensinar Megumi; entender a fenda → atravessar → preparar os aliados; ondas de maldições com escalada.
- **Cenas com propósito:** cada cena tem objetivo + obstáculo + desfecho, avaliação antes do núcleo e sequela depois (reação → dilema → decisão).
- **Pistas em cadeia:** 5 pistas, nunca repetidas; a última revela o mandante.
- **Promessas por personagem:** com prazo, cumpridas ou quebradas; quebrar uma promessa custa confiança.
- **Relações:** sobem e descem por evento.
- **Diretor:** escolhe o próximo arco pelo objetivo mais urgente, com penalidade para arcos repetidos.
- **Ritmo:** escala com o tamanho da obra (40 capítulos = 1; 120 = 3).
- **Escolha do autor:** destino de Toji (`decisoes.toji`: derrota, trégua ou conversão).
- **Falas e pensamentos:** tratam dos fatos e objetivos vivos (contrato, última pista, Infinito, proposta de Geto, promessa). O mesmo assunto dura a troca inteira; antagonistas só falam do que é deles.

**Leitor de intenções (`intencoes.js`, para qualquer texto).**
- Liga marcas de intenção (querer, precisar, decidir, prometer, jurar, planejar, tentar…) a marcas de desfecho (conseguiu, falhou, desistiu, adiou, mudou de ideia, já não havia como…) pelo objeto e pelo dono.
- Separa intenções abertas, resolvidas e "sem desfecho explícito".
- O leitor não afirma que uma intenção foi esquecida: em *O Guarani*, quase todas as intenções se resolvem sem marca explícita.

**Medidas de sentido (`medidasDeSentido`).**
- M1: frases ligadas a um objetivo.
- M2: objetivos fechados, abertos e esquecidos.
- M3: núcleos com texto repetido.
- M4: cenas com conflito e distribuição dos desfechos.
- M5: ligações de causa.
- M6: a necessidade interna ao longo da obra.
- Promessas feitas, cumpridas e quebradas.

`node tools/obra-sentido.mjs 120 gojo pasta/` gera a obra e o diagnóstico completo.

**Site.**
- Painel "Objetivos" na Obra longa: por personagem, quer / precisa / prometeu / ameaça, com estado, capítulos e linha do tempo.
- Medidas de sentido na análise da obra.
- "Destino de Toji" como escolha do autor.
- "Objetivos no texto" na seção de qualidade, para qualquer texto do editor.

## v1.9 · Coração: emoções, motivos, obstáculos, gatilhos e continuidade

**O problema medido na obra gerada (v1.8, 20 capítulos, medido pelo texto).**
- Só 20,6% dos acontecimentos tinham alguma reação emocional nas 6 frases seguintes.
- 29,7% das viradas de humor do protagonista não tinham causa.
- A emoção combinava com o desfecho em 65% das vezes.
- Só 14,5% dos pensamentos tinham gatilho.
- A função que deveria "sentir" só descrevia o ambiente, e o sentimento de "Não era medo, era…" era sorteado.

**Afeto (`afeto.js`).** Por personagem, em três tempos (ALMA, Gebhard):
- **Emoção:** dura a cena e decai.
- **Humor:** valência, ativação e domínio; muda devagar e volta ao temperamento.
- **Temperamento:** fixo, vem do perfil.

Todo evento passa por uma avaliação, à maneira de Scherer: é novo, importa para algum objetivo (e em que nível da hierarquia), quem causou, dá para lidar, é justo. Daí sai uma emoção das famílias de Ortony, Clore e Collins:
- por evento: alegria, tristeza, esperança, medo, alívio, decepção, frustração;
- por agente: orgulho, vergonha, culpa, admiração, desaprovação, gratidão, raiva;
- pelos outros: alegria pelo outro, pena, inveja;
- por objeto: carinho, aversão;
- além de surpresa e teimosia.

Cada personagem regula do seu jeito (Gross). Gojo esconde atrás de piada, Yaga reinterpreta, Shoko se distrai. Emoção com alvo muda a relação: raiva baixa a confiança, gratidão sobe o afeto. A reação aparece de cinco jeitos: nomeada, mostrada por gesto, pelo corpo, pela vontade de agir, ou disfarçada.

**Motivos (`motivos.js`).**
- **Hierarquia de objetivos (Powers; Carver e Scheier):** SER → projeto → arco → cena → ação. Cada objetivo do enredo é ligado a quem o personagem quer ser; para Gojo: ser livre, proteger quem ele gosta, ser forte. Quanto mais alto o nível ameaçado, mais forte a emoção.
- **16 desejos básicos (Reiss),** em camadas no estilo de Maslow. Cada personagem tem um perfil de intensidade, padrões morais e gostos (OCC).
- **Necessidade:** ferida → crença falsa → necessidade (Truby, Weiland). A força da crença vai de 0 a 10 e aparece nas escolhas: aceitar ou recusar ajuda. Quando a necessidade se cumpre, vem a autorrevelação. Antagonistas e coadjuvantes também têm ferida e crença falsa.
- **Dilema:** dois objetivos que servem a "seres" diferentes disputam a mesma escolha.

**Obstáculos, oposição e gatilhos (`obstaculos.js`).**
- **Obstáculos passivos:** físicos, recursos, regras, internos, informação, acaso.
- **Oposição ativa:** antagonista, rival, oposição por cuidado, instituição.
- **Ficha de cada obstáculo:** força, como se vence (contornar, superar, aceitar), custo e o que revela do personagem.
- **Oponentes que aprendem:** a cada derrota sobem de grau (vigiar → atrasar → … → atacar sem aviso) e mudam de tática.
- **Gatilho de cada cena:** ameaça, consequência, chegada, informação nova, prazo, decisão ou lembrança. A lembrança da outra vida passa a ser acordada por um objeto do lugar.

**Pensamento.** Tem causa e tipo: ruminar, "e se eu tivesse…", planejar, avaliar, duvidar, culpar-se, ameaça ou reforço ao SER, ler o outro (pela ferida dele). O tema dos pensamentos soltos vem da emoção viva ou do objetivo da cena, e nenhum pensamento com causa se repete na obra.

**Coerência e continuidade.**
- **Humor:** frase comum não pode contradizer o humor do protagonista (nada de "riu" logo depois de uma derrota). Só frases de emoção, com causa, mudam o humor.
- **Corpo:** o ferimento continua doendo até a cura.
- **Conhecimento:** ninguém fala de um fato que não viu nem ouviu. O protagonista sabe o que viveu, os antagonistas sabem o que é deles e os outros aprendem estando na cena ou ouvindo alguém contar.

**Leitor (`emocoes.js`, para qualquer texto).**
- Emoções nomeadas, mostradas (gesto, corpo, voz) e deduzidas de desfechos, com quem sente, intensidade, negação ("não sentia alegria"), fingimento ("fingiu não se importar") e causa.
- Curva por personagem e avisos de virada de humor sem causa.
- Também marca motivos (16 desejos), gatilhos, oposição ativa, obstáculos passivos e frases de necessidade.

No site: painel "Coração" na Obra longa e "Emoções no texto" na seção de qualidade.

**Medidas (`medidasAfetivas`) e resultados (20 capítulos, medido pelo texto, mesma régua para as duas versões).**

| Medida | v1.8 | v1.9 | Meta |
|---|---|---|---|
| Reação emocional após acontecimento (Q1) | 20,6% | 89,8% | ≥ 80% |
| Viradas de humor sem causa (Q2) | 29,7% | 11,9% | ≤ 10% |
| Emoção compatível com o desfecho (Q3) | 65%* | 100% | ≥ 90% |
| Pensamentos com gatilho (Q6) | 14,5% | 91,2% | ≥ 70% |
| Pensamentos repetidos | 22 | 8 | 0 |
| Nota da prosa, A/B 30 caps. (gojo · p) | 82,55 · 83,68 | 83,11 · 83,54 | não cair |

**Obra de 120 capítulos (semente gojo), v1.8 → v1.9.**
- **Nota da prosa:** 82,78 → 82,81 (mínima 75,2 → 76,0).
- **Capítulos abaixo de 80:** 18 → 21. Entre as rodadas desta versão, esse número variou de 16 a 23 conforme o sorteio. Na semente p foram 28 → 20.
- **Coração:** reação após acontecimento 88%; viradas de humor sem causa 5,7%; congruência 100%; objetivos ligados ao SER 100%; pensamentos com gatilho 90%, nenhum repetido.
- **Obstáculos:** 807 no total, 213 com vontade (oposição ativa) e 594 passivos.
- **Gatilhos:** 746, dos quais 86 internos.
- **Conhecimento:** 329 falas barradas porque o personagem não sabia do fato.
- **Releitura de continuidade:** 0,073 → 0,089 avisos por mil palavras. Os avisos vêm de objetos passando de mão em mão e de lugares citados nas descrições, que são do texto antigo. Na faixa nova, duas frases que o leitor tomava por morte foram corrigidas: "o assunto morreu ali" e "a garra morreu no meio do caminho".
- **Defeito da v1.8 corrigido:** o afeto dos aliados por Gojo só descia, nunca subia.

\* Na v1.8 o desfecho não ficava gravado e foi lido por expressões do texto. Na v1.9 ele vem do próprio gerador.

**Limites.**
- **Leitor:** é heurístico. Em *O Guarani*, numa amostra de 10 ocorrências lidas à mão, acertou 5 ou 6 em quem sente e no quê. Erra quando a emoção é dirigida a alguém (dá a emoção a quem recebe), em perguntas e em negação distante. A grafia antiga também escapa ao léxico.
- **Viradas de humor:** ainda ficam um pouco acima da meta.
- **Falas:** ficaram em 15,6% do texto, logo abaixo da faixa humana (16–44%), porque as frases de emoção tomam parte do espaço.
- **Tramas paralelas:** ainda não existem.
- **Perfis:** são do piloto (Jujutsu); outros universos usam o temperamento padrão.

## v2.0 · Gerador de histórias de alto nível: catálogos, saga e obras de 1.000 capítulos

**O que mudou.** Na v1.9, o enredo era o piloto escrito à mão. Ele tinha uns 60 capítulos de objetivos. Na v2.0, a obra continua sozinha a partir de catálogos e se organiza em livros.

**Catálogos por esquema** (`engine/src/catalogos/`). Cada catálogo é um conjunto de esquemas genéricos escritos para o motor, como `recuperar {posse} {de:parente}`. Esses esquemas são preenchidos com um vocabulário curado, que tem gênero, número e subconjuntos de plausibilidade. O item *i* de um catálogo é calculado na hora, não guardado. Assim, cabem milhões de itens sem ocupar memória, e cada um tem um id estável. O sorteio é uniforme por esquema, para que os esquemas com mais combinações não dominem. As marcas `~sg|pl~` e `^m|f^` cuidam da concordância, e as contrações ("pela", "do", "na") são feitas depois do preenchimento.

| Catálogo | Itens concretos | Esquemas genéricos |
|---|---|---|
| Motivos (16 desejos de Reiss × camadas de Maslow × orientação × prazo) | 912.080 | 76 |
| Conflitos (as 36 situações de Polti, resumidas com palavras próprias) | 1.535.499 | 36 |
| Obstáculos (passivos e ativos, com força e modo de vencer) | 96.245 | 39 |
| Dilemas | 49.727 | 12 |
| Segredos · compromissos · gatilhos | 10.044 · 8.459 · 7.600 | 8 · 6 · 10 |
| Expressões emocionais | 5.420 | 19 |
| Feridas, cada uma com sua crença falsa | 1.346 | 8 |
| Planos concretos (método → passos → operação → cena) | ≈ 11,2 milhões | 33 |
| **Total** | **≈ 13,85 milhões** | |

**A saga** (`engine/src/saga.js`). Ela começa quando os objetivos do piloto acabam, ou no capítulo 60. A opção `sagaDesde` antecipa o início.

- Cada livro tem 12 a 50 capítulos e uma pergunta dramática. O conflito vem de Polti.
- Cada livro tem um antagonista gerado, com nome, ferida, crença falsa e um motivo oposto ao do protagonista. Também tem um aliado, que leva uma trama paralela.
- **R1:** um dilema entre dois motivos escolhe o arco. O peso vem dos desejos, da crença falsa e do humor. O leitor pode forçar a escolha com `decisoes.saga`. O motivo perdido fica registrado como abandonado e cobra uma emoção.
- **R2:** o oponente executa o plano dele fora de cena, um passo por vez.
- **R3:** a trama paralela do aliado anda sozinha.
- **R4:** os valores entram na avaliação (justiça e lealdade).
- **R5:** com a crença falsa forte, o protagonista recusa ajuda e vai sozinho. Se falhar, aprende.
- **R6:** os outros também têm arco.

Os capítulos da saga têm o mesmo fôlego do piloto: 8–9 cenas, com a cena central do passo do plano.

**Memória.** Os objetivos de cena agora fecham no fim da cena, e o conjunto de frases usadas é podado a cada 10 capítulos. No modo `leve`, que o site liga acima de 300 capítulos, cada capítulo pronto guarda só o texto.

**Site.**
- Painel **Saga**: livros, decisões, o oponente fora de cena, arcos dos outros, elenco gerado e um botão para baixar cada livro.
- Seção **Catálogos**: contagem, sorteio, filtro por desejo e por palavra.
- Botão **Parar**, com estimativa de tempo restante.
- A última obra fica guardada no navegador (IndexedDB).

**Medidas (v1.9 → v2.0).**

| | v1.9 | v2.0 |
|---|---|---|
| 30 capítulos, semente gojo: nota média | 83,73 | 84,20 |
| 30 capítulos, semente p: nota média | 83,35 | 84,82 |
| 120 capítulos, semente p: nota média | 82,73 | 83,84 |
| 120 capítulos, semente p, caps. 61–120: nota / capítulos abaixo de 80 | 82,51 / 13 | 83,91 / 2 |
| 300 capítulos: núcleos repetidos no último trecho | 97,8% | 9,2% |
| 300 capítulos: memória / segundos por capítulo | 348 MB / 1,43 s | 250 MB / 1,25 s |

**Obra de 1.000 capítulos (Node, `tools/escala.mjs 1000 100`, modo leve).**
- Tamanho e tempo: 5,16 milhões de palavras em 23,5 minutos (1,2 a 1,7 s por capítulo). 940 desses capítulos são da saga.
- Emoções: 7,7 por capítulo, estáveis do começo ao fim.
- Núcleos repetidos por bloco de 100 capítulos:

| Capítulos | 1–100 | 101–200 | 201–300 | 401–500 | 601–700 | 801–900 | 901–1.000 |
|---|---|---|---|---|---|---|---|
| Núcleos repetidos | 35,8% | 4,1% | 9,2% | 21,1% | 24,6% | 27,6% | 33,2% |

**Limites honestos.**
- *Repetição da prosa:* a fração de 4-gramas novos ainda cai, de 48% no capítulo 100 para 17,9% no capítulo 1.000. A meta era 37%. As frases de ligação e de cenário vêm de bancos pequenos, e o léxico grande não entrou na prosa porque o sentido automático erra demais.
- *Memória:* a medida chegou a 650 MB no fim, mas esse número inclui o conjunto de 4-gramas guardado pela própria ferramenta de medida. O consumo do motor sozinho não foi isolado.
- *Expressões emocionais:* são 5.420, abaixo da meta de 20 mil.
- *Não feito:* universo separado do motor (só existe o piloto Jujutsu); memória hierárquica; plantar e colher a centenas de capítulos de distância; personagens que envelhecem ou morrem; Web Worker; exportar em .epub; retomar uma obra parada.

## v2.1 · O mundo como banco de dados, funções do narrador e as seis formas de arco

**Por que.** Uma sonda nova mede a continuidade dentro de cada cena. A releitura antiga não pegava esses erros, porque lia o texto sem consultar o mundo do gerador. Na v2.0, a mesma coisa mudava de atributo dentro da cena (uma lamparina "enferrujada" virava "polida") e de número (de "uma lamparina" para "as lamparinas"). Algumas frases pressupunham o que não existia: chá que esfriava sem chá na cena, alguém dormindo no banco de trás durante uma caminhada.

**O modelo** (`engine/src/mundo.js`), em camadas que servem para qualquer história:
- **Do abstrato ao concreto:** ontologia universal (ser, coisa, substância, lugar, informação, evento…) → tipos com herança (coisa → portátil → escrito) → instâncias → situação atual (lugar, quem está, hora, clima, inventário).
- **Inventário:** cada lugar recebe um inventário na primeira visita e o mantém. Cada coisa citada vira uma instância com número fixo na cena, atributos que não podem se contradizer, estado (aceso, aberto, quebrado, sumido), zona e dono. As luzes seguem a hora até alguém acender ou apagar.
- **O que cada coisa proporciona:** sentar, abrir, acender, esconder, ler… herdado pelo tipo, com pré-condições e efeitos. O site responde "o que dá para fazer aqui".
- **Requisitos das frases:** uma frase que pressupõe algo só sai se a situação tiver aquilo (chá, chuva, lago, veículo, sol).
- **Eventos com pré-condições:** o modelo sabe quais estão disponíveis na situação atual e quais um evento libera. Exemplo de cadeia: achar algo escondido → investigar a origem; a luz falha → acender de novo; algo some → volta. Há também relógios (festival, mudança de estação). Tudo fica numa linha do tempo de causa e efeito.
- **Ficha mental:** o que cada um **tem, deve, precisa, quer, sabe e lembra**. A memória guarda episódios com lugar, companhia, emoção e importância. Uma lembrança é disparada pelo lugar ou por quem está presente ("Foi ali mesmo, semanas antes, que ele tentou…").
- **Funções do narrador:** cada frase sai marcada com a função (representar, enunciar, descrever, interiorizar, expor, estruturar, focalizar, avaliar) e com a fonte no modelo. Pesos mudam a mistura das funções. A exposição acontece uma vez e só quando a cena pede (quem entra pela primeira vez, lugar novo, técnica).
- **Consultas:** `consultarMundo(obra.mundo, 'onde está a lanterna?')`, além de "o que tem em…", "o que dá para fazer em…" e "o que Gojo lembra?".

**As seis formas de arco** (`engine/src/arcos.js`). Matthew Jockers (Nebraska) e o Laboratório de História Computacional de Vermont (Reagan e colegas) mediram o sentimento ao longo de milhares de romances. Chegaram a seis formas: ascensão, declínio, Ícaro, Édipo, Cinderela e homem no buraco. O motor usa essas formas nos dois sentidos:
- **Para gerar:** `arco: 'icaro'` faz a sorte-alvo de cada capítulo puxar os desfechos, e as emoções acompanham.
- **Para ler:** `arcoEmocional(texto)` mede o sentimento por janela, suaviza com transformada de cosseno (como o Syuzhet) e compara a curva com as seis formas.

O site mostra a forma pedida, a curva dos desfechos e a curva lida no texto. Também lê o arco de qualquer texto colado na análise.

**Medidas (v2.0 → v2.1).**

| Medida | v2.0 | v2.1 |
|---|---|---|
| Sonda de cena (20 capítulos): atributos que se contradizem, por cena | 0,593 | 0 |
| Sonda de cena: coisas contáveis que trocam singular ↔ plural, por cena | 3,24 | 0,19 |
| 30 capítulos, semente gojo: nota média / capítulos abaixo de 80 | 84,20 / 5 | 85,51 / 1 |
| 30 capítulos, semente p: nota média / capítulos abaixo de 80 | 84,82 / 1 | 85,37 / 0 |
| 120 capítulos, semente p: nota média / capítulos abaixo de 80 | 83,84 / 8 | 84,42 / 8 |

- **Arcos, 6 formas × 2 sementes, 24 capítulos:** a curva dos desfechos segue a forma pedida em 12 de 12 casos. A leitura do texto acerta 11 de 12; Ícaro foi lido como ascensão, com correlação 0,66.
- **Pesos das funções do narrador:** "mais interior" leva interiorizar de 14,7% para 18,5%. "Mais ação" leva representar de 53% para 63%.
- **Um teste antes/depois evitou uma piora:** a primeira versão do inventário derrubou a nota de 84,8 para 81,2 (semente p). As causas foram o número sempre fixo, um atributo único por coisa e as luzes apagadas de dia. Corrigi com número fixo só dentro da cena, atributos compatíveis em vez de um só, e luz do dia sobre as coisas fixas. Também dei mais variedade às frases que mais se repetiam.

**Limites honestos.**
- **Sonda:** "coisas citadas uma vez" continua em cerca de 65%. Restringir o inventário baixava esse número, mas derrubava a nota em 2 a 3 pontos (a mesma janela citada 30 vezes), por isso ficou sem restrição.
- **Coletivos:** corvos, folhas e pétalas podem variar de número sem contradição, então não entram na regra.
- **Arco lido no texto:** é heurístico (palavras de sentimento) e fica instável em obras curtas; abaixo de uns 12 capítulos pode errar.
- **Universo:** ainda é o piloto Jujutsu. O modelo é genérico, mas o pacote de outro universo não foi feito.
- **Eventos:** são 16 esquemas, abaixo da meta de 1.000. Cada um se multiplica pelas coisas e lugares que cabem no papel.
- **O leitor não reconstrói o mundo do texto colado:** a releitura cruzada (V3) não foi feita.

## v2.2 · Seres e coisas: atributos, comportamentos, herança e polimorfismo

**O que muda.** Cada coisa da história, viva ou não, pertence a uma classe (`engine/src/seres.js`), e as classes formam uma árvore. A mesma árvore serve para qualquer gênero.

```
entidade
├─ inanimado ─ coisa ─ recipiente · escrito · vestimenta · arma · frágil · assento · passagem · comida
│              └─ luz ─ luz.chama · luz.eletrica          (fenômeno: chuva, vento, fogo)
└─ animado ─ vivo ─ planta · animal ─ ave ─ corvo · mamífero ─ gato · peixe · anfíbio · inseto · dragão
           │      └─ pessoa
           └─ não-vivo ─ fantasma · robô
```

- **Herança:** atributos, comportamentos e bloqueios passam da classe-mãe para a filha. `remove` tira o que a filha não faz; uma planta é viva, mas não se move, não come e não dorme.
- **Polimorfismo:** um mesmo comportamento vira o verbo de cada classe. Em "mover", a ave voa, o peixe nada, o gato passa sem barulho e o fantasma atravessa a parede. Em "emitir som", o corvo grasna, o gato mia e o dragão ruge. A chuva apaga a chama, mas não a luz elétrica.
- **Atributos que sobem e descem, com limites e histórico:**
  - integridade, umidade, temperatura e energia em todas as entidades;
  - saúde e sono nos seres vivos;
  - cera nas chamas, frescor na comida, fio nas armas, bateria nos robôs, fogo nos dragões.

  Eventos e comportamentos mudam esses valores. A chuva molha o que está ao ar livre, a coisa seca com o tempo, a chama acesa gasta cera e a queda quebra. Correr gasta energia.
- **Condições que desabilitam comportamentos:**
  - ferido não corre, não pula e não escala;
  - sem energia não luta;
  - morto não faz nada;
  - dormindo não fala nem se move;
  - luz apagada, quebrada ou sem cera não ilumina;
  - chama molhada não acende;
  - recipiente quebrado não guarda;
  - escrito molhado não se lê;
  - robô molhado entra em curto.
- **O atributo decide o adjetivo:** o que molhou deixa de poder ser "seco" até secar, e o que está inteiro não é "rachado". Ao escolher um adjetivo pela primeira vez, o atributo passa a valer o que ele diz.
- **Na geração:** o gerador só usa comportamentos possíveis naquele momento, para coisas e para personagens.
- **Na leitura:** `verificarComportamentos(texto)` avisa quando uma coisa inanimada recebe verbo de ser vivo ("personificação ou erro?"), quando uma luz apagada volta a brilhar sem ninguém acender e quando uma coisa quebrada continua funcionando.
- **Outros universos:** um universo novo estende a árvore com `estenderClasses({ sereia: { pai: 'pessoa', … } })`.

**Medidas.**

| | sem as regras | v2.2 |
|---|---|---|
| Luz apagada brilhando, piscando ou tremendo (20 capítulos) | 209 | 5 |
| Personagem fazendo o que não pode (ferido correndo, por exemplo) | 3 | 0 |

| Nota da prosa | v2.1 | v2.2 |
|---|---|---|
| 30 capítulos, semente gojo | 85,51 | 84,81 |
| 30 capítulos, semente p | 85,37 | 85,16 |
| 120 capítulos, semente p | 84,42 (8 abaixo de 80) | 84,67 (5 abaixo de 80) |

- Mudanças de atributo por obra de 20 capítulos: cerca de 340.
- O leitor não acusou nada no texto gerado, nem por excesso nem por falta.

**Limites honestos.**
- As 5 luzes restantes vêm de frases fixas que o verificador não lê sujeito por sujeito.
- O leitor reconhece só os nomes do vocabulário do motor. Personificação pode ser escolha do autor, por isso o leitor só avisa e não chama de erro.
- Fantasma, robô e dragão existem nos dados e nos testes, mas não aparecem no piloto, que só tem o universo Jujutsu.
- Fome e sono das pessoas existem como atributos, mas o enredo ainda não os move.

## v5.102.0 · Variáveis automáticas

A aplicação preenche a ficha (elenco, lugares, objeto, entidades e valores) de forma determinística e coerente, e os blocos usam variáveis léxicas (substantivos, adjetivos, advérbios e locuções) pelo contexto. Manual em docs/desenvolvimento/MANUAL_VARIAVEIS.md e relatório em docs/desenvolvimento/RELATORIO_FINAL_VA.md.

## v5.101.0 · Entidades narrativas

13 tipos de entidade com estado e presença, 60 funções novas em 7 famílias, entrada por texto no site e na linha de comando, entidades do cânone no universo. Manual em docs/desenvolvimento/MANUAL_ENTIDADES.md e relatório em docs/desenvolvimento/RELATORIO_FINAL_EN.md.

## v5.100.0 · Universo coerente

O motor procedural escreve dentro de um universo do cânone (atlas, rotas, presença, marcos, regras e verificador de coerência). Manual em docs/desenvolvimento/MANUAL_UNIVERSO.md e relatório em docs/desenvolvimento/RELATORIO_FINAL_UC.md.

## v5.99.0 · Motor procedural

226 funções, mais de 1.000 blocos por função por combinação de camadas, grafo de relações, fios, memória e temperatura. Manual em docs/desenvolvimento/MANUAL_PROCEDURAL.md e relatório em docs/desenvolvimento/RELATORIO_FINAL_BP.md.

## v5.98.0 · Motor de blocos

Novo escritor em engine/src/blocos/: 96 blocos com função, faixa de palavras, condições, efeitos, ramificações e vínculos, encadeados por causa e consequência. Manual em docs/desenvolvimento/MANUAL_AUTOR_BLOCOS.md e relatório em docs/desenvolvimento/RELATORIO_FINAL_BL.md.

## v5.97.0 · Programa CE: a lista de 46 títulos

36 franquias novas entraram na base, que chega a 147. A triagem está em docs/desenvolvimento/TRIAGEM_CE.md e o relatório em docs/desenvolvimento/RELATORIO_FINAL_CE.md.

## v5.96.0 · Terceira fonte nas franquias novas

As 14 franquias novas da lista de 38 têm agora três ou mais fontes. Freezing chegou a 62 personagens, Noblesse ganhou o fim da história, e o anime de Black Cat e o de To Love-Ru de 2008 passaram a ser continuidades divergentes.

## v5.95.0 · Programa CD: a lista de 38 animes

To Love-Ru, Black Lagoon, Black Cat, Dance in the Vampire Bund, Ghost in the Shell, KonoSuba, Noblesse, DanMachi, Tokyo Ghoul, Frieren, Fairy Tail, Freezing, Solo Leveling e One-Punch Man entraram na base, que chega a 111 franquias. As 24 outras da lista foram revisadas. A triagem está em docs/desenvolvimento/TRIAGEM_CD.md, os catálogos em canone/catalogos-cd/ e o relatório em docs/desenvolvimento/RELATORIO_FINAL_CD.md.

## v5.94.0 · Programa CC: jogos de luta e artes marciais

Street Fighter, The King of Fighters, Darkstalkers, Kenichi e Baki entraram na base, que chega a 97 franquias. Os catálogos novos estão em canone/catalogos-cc/, e o relatório em docs/desenvolvimento/RELATORIO_FINAL_CC.md.

## v5.93.0 · Programa CB concluído

Catálogos novos em canone/catalogos-cb/: linha do tempo da Library of Ohara, mangás, Terras e filmes de Marvel e DC, Riders, Harry Potter, Mushoku Tensei, Guilty Gear, Matrix, Blade & Soul e Cowboy Bebop. A matriz de crossover cobre as 92 franquias, com o motivo tirado das regras do mundo. O relatório final está em docs/desenvolvimento/RELATORIO_FINAL_CB.md.

## v5.92.0 · Programa CB: Kamen Rider completo

São 92 franquias na base, agora com as 37 séries de TV de Kamen Rider e Tojima. Cada série é uma franquia, e o grupo kamen-rider guarda os encontros oficiais entre elas, como os mundos de Decade e os Ride Watches de Zi-O.

## v5.91.0 · Programa CB: Marvel, DC, Harry Potter e mais

Agora há 54 franquias na base. Marvel e DC entram separadas em quadrinhos, filmes, animação e mangá, e cada série, filme ou linha paralela é uma continuidade. Blade & Soul, Mushoku Tensei, Guilty Gear e Harry Potter também chegaram ao nível aprofundado.

## v5.90.0 · Programa CB: regras do mundo, Cowboy Bebop e Matrix

Grafo novo, com 166 tarefas, para as franquias pedidas em 27/12. As regras do mundo de todas as franquias estão em canone/regras/, e Cowboy Bebop e Matrix já estão na base.

## v5.89.0 · Programa CA concluído

As 40 franquias da base canônica estão no nível aprofundado. Há um verificador de consistência, uma auditoria por revisores separados, o relatório final (docs/desenvolvimento/RELATORIO_FINAL_CA.md) e o manual do autor (docs/desenvolvimento/MANUAL_AUTOR_CANONE.md).

## v5.88.0 · Programa CA: 38 franquias no nível aprofundado

Pokémon, Digimon, Yu-Gi-Oh!, Negima, Hell's Paradise e Sekirei entraram no nível aprofundado. Os catálogos de Digimon e Yu-Gi-Oh! ganharam nível e atributo de todas as espécies e os baralhos de protagonistas e rivais.

## v5.87.0 · Programa CA: 32 franquias no nível aprofundado

Code Geass, Yu Yu Hakusho, Overlord, Magi e The Seven Deadly Sins entraram no nível aprofundado, com eventos tirados das listas de personagens e, quando existem, dos filmes e das séries derivadas.

## v5.86.0 · Programa CA: 27 franquias no nível aprofundado

Dez franquias novas no nível aprofundado: Dragon Ball, Naruto, Bleach, My Hero Academia, One Piece, Zatch Bell!, Berserk, Black Clover, JoJo e InuYasha. Os eventos vêm dos resumos de episódios, das listas de personagens e dos artigos de cada parte, com fonte em cada registro.

## v5.85.0 · Programa CA: 17 franquias no nível aprofundado

- Hunter x Hunter e Samurai X no nível B.

## v5.84.0 · Programa CA: 15 franquias no nível aprofundado

- Jujutsu Kaisen no nível B; glossário de todas as franquias com forma em português, original e fonte.

## v5.83.0 · Programa CA: 14 franquias no nível aprofundado

- Demon Slayer e Fullmetal Alchemist no nível B.

## v5.82.0 · Programa CA: 12 franquias no nível aprofundado

- Basilisk, Highschool of the Dead e Cardcaptor Sakura juntam-se às nove da v5.81.

## v5.81.0 · Programa CA: nove franquias no nível aprofundado

- Astra Lost in Space, Chobits, Evangelion, Mirai Nikki, Spy x Family, Sakamoto Days, Rosario + Vampire, Toriko e Akame ga Kill! no nível B da cobertura (`docs/desenvolvimento/COBERTURA_CANONE.md`).
- Continuidade secundária fiel: `semDivergenciaRegistrada: { fonte }` na continuidade.

## v5.80.0 · Programa CA: marcos canônicos, viagem e catálogos

- `escreverObra({ gatilhosCatalogo, marcosCanonicos })`: diário de gatilhos com nível e marcos do cânone virando cenas.
- `planejarViagem`: viajante por vários mundos com memória, inventário e poderes convertidos (`tools/canone/demo-viajante.mjs`).
- Catálogos em `canone/catalogos/` (Pokémon, poderes, Lord of the Mysteries; Digimon e Yu-Gi-Oh! parciais).

## v5.79.0 · Programa CA: as 40 franquias no núcleo

- Mais 22 franquias no nível A da cobertura (`docs/desenvolvimento/COBERTURA_CANONE.md`), de Hunter x Hunter a Fullmetal Alchemist, com Prison School e Lord of the Mysteries.
- Crossover: matriz de compatibilidade dos poderes (`canone/crossover/compatibilidade.json`) e `compilarCrossover` para vários mundos com relógios próprios.
- Índice das cosmologias: `docs/desenvolvimento/INDICE_COSMOLOGIAS.md`.

## v5.78.0 · Programa CA: base canônica de animes

- Cadeia causal narrativa de 12 etapas (`docs/desenvolvimento/ANALISE_CADEIA_CAUSAL.md`, `engine/src/cadeia-narrativa.js`).
- Gatilhos em níveis, do abstrato ao concreto (`engine/src/gatilhos.js`, `canone/gatilhos/`): 18 primitivos, 155 situações arquetípicas, 130 tropos de gênero.
- Base canônica por franquia (`canone/franquias/`), com continuidades, eras, estado do mundo em qualquer ponto e compilação em pacote jogável para transmigração, reencarnação, inserção, troca de corpo, invocação e regressão.
- 18 franquias no núcleo; cobertura em `docs/desenvolvimento/COBERTURA_CANONE.md`.

## v5.77.0 · Programa MN encerrado

- 1.000 capítulos do piloto com pelo menos 5 mil palavras cada (≈6 milhões de palavras), retomáveis depois de quedas, com auditoria causal por arco: `docs/desenvolvimento/execucoes/j06/`.
- Escalas maiores (10 mil palavras por capítulo, 10 mil capítulos, 50 mil e 100 mil) medidas em parte e projetadas: `docs/desenvolvimento/ESCALA_PARCIAL.md`. Não homologadas.
- Matriz final: `docs/desenvolvimento/MATRIZ_FINAL.md`. Manuais: `docs/MANUAL_AUTOR.md`, `docs/MANUAL_DESENVOLVEDOR.md`.
- Modos antigos removidos (`preenchimentoAntigo`, `energiaAntiga`, `coisasAntigas`): pedidos antigos são ignorados com aviso.

## v5.76.0 · Programa MN: 100 mil passos de estado

- Programa MN em 135 de 149 tarefas e 23 de 28 requisitos.
- 100 mil passos de estado (agentes, emoções, leitor, agenda, causas) em ~7 s, com informações remotas consultáveis (docs/desenvolvimento/CEM_MIL_ESTADO.json).
- As 14 tarefas restantes dependem da leitura cega com leitores reais (docs/desenvolvimento/leitura-cega/).

## v5.75.0 · Programa MN: custo estável em obras longas

- Programa MN em 134 de 149 tarefas e 23 de 28 requisitos.
- Em 2.000 capítulos, o capítulo tardio custa em mediana 1,12 a 1,17 vez o inicial (limite 1,2), com texto idêntico.
- Medição em processos separados: tools/mn/medir-l07.mjs.

## v5.74.0 · Programa MN: comandos escritos de revisão; custo de obras longas

- Programa MN em 133 de 149 tarefas e 22 de 28 requisitos.
- Comandos de revisão com gramática restrita: o comando ambíguo só gera prévia e a mudança de fato espera aprovação.
- Sete varreduras viraram índices, com texto idêntico; capítulos tardios cerca de 4% mais rápidos.
- Texto gerado igual ao da v5.73.

## v5.73.0 · Programa MN: validação integral, ensaio de 100 capítulos, leitura cega preparada

- Programa MN em 132 de 149 tarefas e 22 de 28 requisitos.
- Validação integral de 30 capítulos por cenário e semente (docs/desenvolvimento/VALIDACAO_J03.md).
- Ensaio de 100 capítulos com queda, retomada noutro processo, arquivo frio e ramo sem efeito no original.
- Material da leitura cega em docs/desenvolvimento/leitura-cega/ (precisa de leitores reais).
- Texto gerado igual ao da v5.72.

## v5.72.0 · Programa MN: dramaturgia ligada à geração

- Programa MN em 130 de 149 tarefas e 22 de 28 requisitos.
- Opção `dramaturgia`: escalada, viradas, clímax e sequela no plano dos capítulos; clímax no último ato em obras de 30 capítulos.
- A/B com o mesmo avaliador dentro do ruído; ablação de cada peça (docs/desenvolvimento/AB_G09.md).
- Texto do piloto igual ao da v5.71 sem a opção.

## v5.71.0 · Programa MN: perfis longos, alinhamento semântico, matriz de cenários

- Programa MN em 129 de 149 tarefas e 21 de 28 requisitos.
- Perfis de 5 mil e 10 mil palavras com piso que bloqueia publicação e expansão só com função causal ou afetiva.
- Alinhamento semântico pós-edição (número, objeto, locutor, morte, segredo, ambiguidade).
- Matriz de cenários; Ilhas de Sal sem termos do piloto nos metadados e chaves da saída.
- Texto gerado igual ao da v5.70 (sem piso).

## v5.70.0 · Programa MN: pós-edição com fatos protegidos

- Programa MN em 126 de 149 tarefas e 18 de 28 requisitos.
- Comparação de fatos entre original e edição; edição superficial entra direto, alteração de fato pede aprovação e vai para ramo novo.
- Histórico de versões, restauração e exportação por volume.
- Texto gerado igual ao da v5.69.

## v5.69.0 · Programa MN: piso de palavras e equivalência texto × eventos

- Programa MN em 123 de 149 tarefas e 17 de 28 requisitos.
- Opção piso: capítulo abaixo do piso não é entregue (diagnóstico, sem commit); o genérico estende só com material novo.
- Verificação de que cada evento importante continua contado no texto, salvo elipse com motivo.
- Texto gerado igual ao da v5.68 (sem piso).

## v5.68.0 · Programa MN: cenas que crescem por desenvolvimento

- Programa MN em 121 de 149 tarefas e 16 de 28 requisitos.
- Mundos livres: orçamento de palavras por função da cena; a cena curta cresce por decisão, reação e consequência (A/B: ~64% → ~90% do alvo, menos repetição, mesmos adereços).
- Pilotos: texto igual ao da v5.67.

## v5.67.0 · Programa MN: técnicas opcionais medidas

- Programa MN em 120 de 149 tarefas e 16 de 28 requisitos.
- Sete técnicas opcionais comparadas por benefício e custo em CPU, com decisão para cada uma (docs/desenvolvimento/TECNICAS_OPCIONAIS.md).
- Texto gerado igual ao da v5.66.

## v5.66.0 · Programa MN: vertical de 12 capítulos

- Programa MN em 119 de 149 tarefas e 16 de 28 requisitos.
- 12 capítulos em dois mundos livres e nos pilotos, com queda no meio e retomada idêntica, consulta de fato antigo e confronto do texto com o registro.
- Texto gerado igual ao da v5.65.

## v5.65.0 · Programa MN: caso Lara

- Programa MN em 118 de 149 tarefas e 16 de 28 requisitos.
- Caso Lara: transmigração em 12 capítulos e carta no capítulo 900, conferidos no diário depois de reiniciar.
- Corrigido: testemunhar uma mentira não ensina mais a verdade escondida.
- Texto gerado igual ao da v5.64.

## v5.64.0 · Programa MN: prévia de impacto e projeção de custo

- Programa MN em 117 de 149 tarefas e 15 de 28 requisitos.
- Prévia do que acontece ao desfazer ou substituir um acontecimento (dependentes, efeitos, incertezas), sem mudar nada até confirmar.
- Projeção de tempo e disco por perfil até 100.000 capítulos; runner que pausa por margem de disco com cursor salvo.
- Texto gerado igual ao da v5.63.

## v5.63.0 · Programa MN: diagnóstico e inspetor

- Programa MN em 115 de 149 tarefas e 14 de 28 requisitos.
- Painel e CLI de diagnóstico (disco, último commit, estimativa, gargalo, retomada segura).
- Painel e CLI de inspetor (origem, motivação, desfecho, efeitos e pendências), com visão do autor e de personagem.
- Texto gerado igual ao da v5.62.

## v5.62.0 · Programa MN: interesse por janelas, custo por capítulo

- Programa MN em 113 de 149 tarefas e 14 de 28 requisitos.
- Interesse medido por janelas e gênero, com estagnação detectada sem forçar luta.
- Custo por capítulo: de ~4,7× para ~1,2× entre o começo e os capítulos 1.000–2.000 (meta de 1,2 ainda não garantida).
- Texto gerado igual ao da v5.61.

## v5.61.0 · Programa MN: direção, emergência, escala de personagens, intercâmbio

- Programa MN em 112 de 149 tarefas e 14 de 28 requisitos.
- Direção que corrige platôs sem catástrofe arbitrária; emergência sem roteiro; lote editorial sem fornecedor; 20 mil personagens com erro material zero; pacote de obra entre navegador e desktop.
- Texto gerado igual ao da v5.60.

## v5.60.0 · Programa MN: encerramento, repetição, experiência, cadeias longas

- Programa MN em 107 de 149 tarefas e 12 de 28 requisitos.
- Auditoria de encerramento; repetição de situação; escolha com experiência e medo; ramo divergente com sobrevivência; cadeia de nove elos com reinício; medição de escala.
- Texto gerado igual ao da v5.59.

## v5.59.0 · Programa MN: poder, ausências, facções e um milhão de eventos

- Programa MN em 101 de 149 tarefas e 11 de 28 requisitos.
- Progressão de poder com limites; subtramas e reencontros coerentes; facções com segredos por nível e líder que muda decisões; função das cenas.
- Limite seguro para conteúdo íntimo adulto; prova com 1 milhão de eventos e 100 mil capítulos.
- Texto gerado igual ao da v5.58.

## v5.58.0 · Programa MN: futuros, transferências, viagens, retornos

- Programa MN em 95 de 149 tarefas e 11 de 28 requisitos.
- Falha dramática ou adiamento justificado para objetivo impossível; preparação e pagamento; retornos editados com recusas claras.
- Futuros alternativos isolados; transferência de posse como evento único; viagem entre mundos com relógios; fila fora de cena.
- Texto gerado igual ao da v5.57.

## v5.57.0 · Programa MN: sementes separadas, planos hierárquicos, editorial

- Programa MN em 88 de 149 tarefas e 11 de 28 requisitos.
- Sementes de decisão, prosa e ensaio (opcoes.sementes); trocar a prosa muda só a forma de dizer.
- Perfil editorial e pacote editorial por cena; benchmark por etapa; níveis de detalhe; plano hierárquico com reparo.
- Texto gerado igual ao da v5.56.

## v5.56.0 · Programa MN: quem sabe o quê, planos e linguagem

- Programa MN em 82 de 149 tarefas e 10 de 28 requisitos.
- Consulta ao passado de quem sabia, acreditava, testemunhou, contou ou ocultou; atos de fala (mentira, pergunta, silêncio, promessa) com efeito correto.
- Reencarnação, troca e retorno de corpo; planos com ameaça às pré-condições e planos concorrentes.
- Pares mínimos de modalidade, voz por interlocutor, projeções incrementais do diário.
- Texto gerado igual ao da v5.55.

## v5.55.0 · Programa MN: opções unificadas, volumes, cânone e importação

- Programa MN em 74 de 149 tarefas e 10 de 28 requisitos.
- Site, Worker, modo com modelo e CLI com o mesmo caminho de opções (e o modo com modelo agora aplica pacote, limites e cânone); cota de armazenamento com diagnóstico.
- Volumes selados e ampliação do horizonte; lotes em Worker com pausa e cancelamento.
- Divergência propagada, conversão de poderes entre universos, assistente de importação com pré-simulação, formato 2 lido direto pelo motor, retcon em ramo novo.
- Texto gerado igual ao da v5.54.

## v5.54.0 · Programa MN: fechando requisitos

- Programa MN em 66 de 149 tarefas e 7 de 28 requisitos.
- Previsões do transmigrado que erram e se corrigem; instrumentação por subsistema explicada pelo estado; obrigações futuras duráveis; gabarito independente; backup e restauração em processo limpo; orçamento de memória.
- Geração em lotes num Worker com pausa e cancelamento (implementada, aguardando MN-B10 para ser marcada).
- Texto gerado igual ao da v5.53.

## v5.53.0 · Programa MN: linguagem, gênero e cânone por contrato

- Programa MN em 60 de 149 tarefas e 3 de 28 requisitos.
- Modelos de JSON com esquemas, exemplos e instrução copiável para pedir dados a uma IA externa (docs/modelos-json/).
- Curvas dramáticas por gênero com recuperação; linguagem com vínculo de cada frase, oração em PT-BR, referência sem ambiguidade, respostas pelo que se sabe e flashback sem voltar o tempo do mundo.
- Marcos canônicos confirmados só por contrato de evento e resultado; transmigração sem duplicar nada; suspense pelo que só o leitor sabe.
- Texto gerado igual ao da v5.52; o relatório de cânone ficou mais estrito.

## v5.52.0 · Programa MN: agentes que decidem pelo que sabem

- Programa MN em 50 de 149 tarefas e 3 de 28 requisitos.
- Ficha formal do personagem, deliberação por crenças, desejos e intenções com custo, emoção avaliada para cada personagem que soube, vida emocional com gatilhos e mascaramento, confiança com reconciliação gradual.
- Diário causal com vínculos tipados e consultas paginadas por evento ou pessoa; decisões gravadas com o retrato da época.
- Eventos compilados em proposições com polaridade, modalidade, tempo e foco.
- Texto gerado igual ao da v5.51 (as novidades ainda não entram na prosa).

## v5.51.0 · Programa MN: universo livre retoma como o piloto

- Enredo genérico com checkpoint, retomada (com manifesto), parada a pedido, eventos por capítulo e lote durável.
- `validarPacoteProfundo`, `criarCamadasDeCanone`, `criarFinalAutoral`.
- `epistemicaEstrita`: testemunhas inferidas, aprendizado por testemunho, `contar` só para quem sabe.

## v5.50.0 · Programa MN: tempo, conservação, memória em níveis e formato 2

- `criarValidadorTemporal`, `conferirConservacao`, operador `usar_tecnica` com custo, `criarAgendaDiferida`.
- `opcoes.transacaoCena`: exceção no meio de uma cena restaura o estado e os sorteios.
- Índices do diário no SQLite (termos, agenda, texto com sinônimos) e do arquivo frio; `criarMemoriaNiveis`.
- Formato 2 do pacote de universo (`converterPacoteV1`, `validarPacoteV2`).

## v5.49.0 · Programa MN: lotes que sobrevivem à queda

- `gerarLoteDuravel(opcoes, { A, dir, obra, tamanho, gerarObra })`: texto, eventos, checkpoint e manifesto numa transação do SQLite; retoma do último lote confirmado.
- Diário de eventos por obra e ramo (`armazenamentoSqlite(...).diario`), com herança até a divergência e recusa de referência órfã.
- Concorrência: revisão esperada conferida dentro da transação; reenvio idêntico não duplica.
- `AUTORIDADE_CAMPOS`, `conferirPosse`, `origemDe`, `estatutoEpistemico`; operadores `relatar`, `supor`, `pretender`, `prever` e `negar` no núcleo.

## v5.48.0 · Programa MN: linha de base e nada perdido em silêncio

- Paginar a RAM sem destino é recusado (`arquivar`, `armazenamento` ou `efemero: true`); falha de gravação rejeita `persistir()` e o lote, com coleção e chave.
- Retomada confere o manifesto da obra (semente, alvo, universo, pacote); outra configuração exige `opcoes.ramo` novo.
- `armazenamentoSqlite(caminho)` (Node ≥ 22.5), `validarDominio` para os contratos de domínio, `contarPalavrasCorpo` com a regra escrita.
- `node tools/gerar.mjs --saida <pasta>`: gera obras pela linha de comando, sem rede.

## v5.47 · Grafo concluído: ablação, arquivos divididos, tipos formais e relatório final (especificação mestra v6, incremento 147)

- O grafo de tarefas da especificação mestra está completo: 417/417 tarefas e 206/206 requisitos, com evidência de teste para cada um. O relatório final (`docs/desenvolvimento/RELATORIO_FINAL.md`) traz cada número com o comando que o reproduz.

- Desligar cada um de 12 subsistemas muda exatamente a medida que ele deveria mudar. Por exemplo: sem núcleo, os eventos caem de 223 para 43; sem revisão, as edições vão a zero.
- Nenhum arquivo do motor passa mais de 60 KB. O gerador da obra, que era uma função de 273 KB, agora é um arquivo de 7 KB que chama 11 módulos, cada um com um contrato do que lê e escreve. A divisão foi feita por uma ferramenta de reescrita automática, e o texto das obras continua idêntico, byte a byte.
- Os 21 tipos formais da especificação estão documentados e são conferidos contra objetos reais do motor.

## v5.46 · 100.000 capítulos, corpus linguístico, revisão transacional e diversidade (especificação mestra v6, incremento 146)

- O estado do mundo atravessa 100.000 capítulos em 9 segundos. Com texto, a obra foi até 2.000 capítulos, com amostras completas. Achado: com texto, o custo por capítulo ainda cresce, e isso está registrado para investigar.
- Novos verificadores de concordância, regência, crase e colocação acertam 24 de 26 casos que não foram usados para ajustá-los.
- Um parágrafo fora de ordem pode ser reordenado sem quebrar causa e efeito, e um editor rejeita cenas sem conflito ou sem função e pede outro plano.
- Os acontecimentos só são confirmados depois que o texto revisado passa na validação.
- A diversidade voltou a ficar acima da v4.7. O texto das obras não mudou.

## v5.45 · Benchmarks de agência e literário, fidelidade da pós-edição, voz por interlocutor (especificação mestra v6, incremento 145)

- O benchmark de agência mede ações sem motivo, incoerências, acordos sem desfecho e objetivos esquecidos. Hoje dá zero ações sem motivo, um acordo aberto e de 1 a 3 objetivos esquecidos em 12 capítulos.
- No benchmark literário contra Machado, 9 de 12 medidas ficam dentro da faixa humana. Ficam fora: trigramas repetidos, poucas falas e narração colada demais nas falas.
- Um texto revisado por outra IA é conferido contra as anotações, e cada contradição sai com a frase.
- O mesmo personagem fala diferente com o superior e com o amigo, com raiva ou com medo, sem repetir bordão. O texto das obras não mudou.

## v5.44 · Exportação anotada e livro em outro gênero só com JSON (especificação mestra v6, incremento 144)

- Com `anotar: true`, cada frase vem com o que aconteceu, a intenção, a cadeia de motivos, a função do narrador e quem sabe. Esse é o material para uma IA pós-editar o texto sem contradizer a história, e o texto não muda.
- Um livro de mistério com premissa de vingança, montado só com arquivos JSON, sai inteiro (12 capítulos) e vem com o relatório dos motivos de cada virada. O relatório mostra também o que ainda falta: o clímax.

## v5.43 · Calibração com Machado de Assis e voz de cada personagem (especificação mestra v6, incremento 143)

- O avaliador foi calibrado também contra prosa humana: 40 trechos dos romances de Machado. Com os pesos revistos, ele separa melhor o texto humano do texto do motor (AUC de 0,59 para 0,68, fora da amostra).
- A dimensão de diálogo perde peso, porque o que ela mede não distingue humano de motor. O que distingue é que Machado põe mais falas e cola menos narração nelas.
- Cada personagem tem um perfil de fala medido (formalidade, vocabulário, extensão). Hoje as vozes saem parecidas; com o ajuste pela ficha, ficam distintas. Isso ainda não muda o texto das obras.

## v5.42 · Árvore sintática, sentidos, Kneser-Ney, PCFG e perfis de estilo (especificação mestra v6, incremento 142)

- A concordância e a regência saem da árvore da frase, e não de buscas no texto. Exemplos: "Shoko e Gojo ficaram cansados", "a gente ficou cansada", "obedeceu às ordens".
- Palavras com mais de um sentido (banco, manga, pena, vela) recebem o sentido certo pelo contexto, com identificador.
- O novo modelo de n-gramas (Kneser-Ney modificado, ordem 4) tem perplexidade 12% menor que o atual, e a nova gramática ponderada escolhe a estrutura da frase sem soltar palavras.
- Os perfis de estilo (aventura, contemplativo, mistério, romance) têm parâmetros medidos e funcionam como preferência, não como cota. O texto das obras não mudou.

## v5.41 · Viradas, investimento do leitor, subtramas, parâmetros congelados e 10 viagens (especificação mestra v6, incremento 141)

- As viradas da história (incidente, não retorno, ponto médio, reversão, reconhecimento, crise e clímax) são reconhecidas pelo que acontece, não pelo número do capítulo. O clímax precisa sair de uma escolha do protagonista, com o que foi preparado antes.
- Mede quanto o leitor se importa com o protagonista, se uma surpresa foi preparada por pistas e quão previsível está a história. As subtramas precisam comentar a principal e convergir no clímax.
- Uma versão congelada do aprendizado reproduz a obra antiga byte a byte.
- Um viajante pode atravessar 10 mundos sem perder identidade, inventário, ferimentos ou promessas. O texto das obras não mudou.

## v5.40 · Escalada, cena e sequela, arco interno, oposição e Centering (especificação mestra v6, incremento 140)

- A escalada de um arco segue a fase: mais acertos no começo, mais fracassos e perdas perto da crise, e obstáculo e aposta sempre crescendo até ela.
- Cena e sequela se alternam, e a decisão tomada na sequela vira o objetivo da cena seguinte.
- Qualquer personagem com traço ou meta ganha um arco interno: o que quer, a crença falsa, a verdade e uma crise que testa a crença.
- Antagonistas e rivais têm planos que andam fora de cena e reagem ao que o protagonista faz.
- A escolha entre nome, pronome e sujeito oculto pode ser decidida pela teoria do Centering, que evita pronome ambíguo e epíteto repetido. O texto das obras não mudou.

## v5.39 · Aprendizado por escopo, cânone com dependências, escala e conflito (especificação mestra v6, incremento 139)

- O que um usuário ensina vale só para ele. Obra e estilo podem subir para o global quando há evidência, mas usuário e personagem não sobem.
- Os eventos canônicos podem depender uns dos outros. Adiar um empurra os seguintes. Remover deixa os seguintes pedindo nova causa ou os derruba, conforme a fidelidade escolhida.
- No modo semântico (só o estado, sem texto), 100.000 capítulos levam cerca de 8 s, e o estado fica estável em torno de 27 KB.
- Os conflitos (entre personagens, internos e contra o mundo) são lidos dos objetivos, e toda tentativa precisa de uma aposta dita antes dela. O texto das obras não mudou.

## v5.38 · Silêncio com significado e moldes medidos (especificação mestra v6, incremento 138)

- O silêncio de um personagem tem significado: recusa, ressentimento, cumplicidade ou consentimento, conforme a situação. Ele muda a conversa (a pergunta continua aberta, a relação esfria ou aproxima).
- A obra mede quanto das ações sai da gramática (hoje 58% a 68%) e confere que nenhuma frase de molde inventa um fato. O texto das obras não mudou.

## v5.37 · Conversão entre universos e subtexto (especificação mestra v6, incremento 137)

- Na travessia entre universos, cada item passa por uma regra: o destino pode converter (o isqueiro vira pederneira) ou bloquear (o amuleto amaldiçoado). Um item que depende de tecnologia ausente não funciona.
- A fala separa o que é dito do que se quer: o personagem é evasivo quando quer esconder e acha que o outro não sabe, e irônico quando os dois sabem. O texto das obras não mudou.

## v5.36 · Aprendizado por bandit, avaliação em paralelo e bagagem do viajante (especificação mestra v6, incremento 136)

- Um bandit bayesiano aprende qual estratégia funciona melhor e passa a usá-la mais, com a exploração limitada.
- A avaliação de candidatos pode rodar em vários workers, com resultado idêntico ao de um só.
- O que um viajante traz de outro universo (itens que funcionam, objetivos) muda as decisões no destino: com a lanterna trazida, ele entra na gruta. O texto das obras não mudou.

## v5.35 · Técnicas novas, premissa em texto livre e versões das bases (especificação mestra v6, incremento 135)

- Uma técnica nova, descrita com custo, limites e regras, entra no universo, no grafo de entidades e na memória do personagem.
- Uma premissa em texto livre é lida dentro do que o motor entende, e o resto é listado sem inventar ("Tem um dragão de cristal…" → não entendido).
- As bases de texto passam por um pipeline com versão por hash, e o que é gerado delas é reconstruído e conferido. O texto das obras não mudou.

## v5.34 · Voz passiva e narrador não confiável (especificação mestra v6, incremento 134)

- A gramática ganhou a voz passiva ("os selos eram quebrados por Toji") e a elipse do verbo ("Gojo pegou a espada, e Shoko, o arco").
- O narrador pode ser não confiável: o que ele afirma de falso fica registrado como crença dele, e a distância narrativa decide se o texto deixa isso explícito ou se o leitor precisa perceber sozinho. O texto das obras não mudou.

## v5.33 · Pareto, premissa importada e reparo de conversa (especificação mestra v6, incremento 133)

- Entre versões igualmente corretas de uma frase, o motor descarta as que perdem em tudo para outra (fronteira de Pareto) antes de escolher.
- Uma premissa escrita em JSON é validada campo a campo e gera uma obra em qualquer universo.
- Quando uma resposta não serve à pergunta ("Onde você estava?" / "Foi o Geto"), quem perguntou pede esclarecimento.
- Dez blocos do grafo foram fechados (requisitos em 161/206). O texto das obras não mudou.

## v5.32 · Sentido pelo contexto e bibliotecas de situações (especificação mestra v6, incremento 132)

- O motor escolhe o sentido de uma palavra pelo contexto ("vela" perto de "pavio" é a de acender, e "espada" perto de "baralho" é o naipe) e mede quantos dos conceitos que usa têm relações na base: 90% numa obra de teste.
- Bibliotecas de situações, conflitos e dilemas com pré-condições e efeitos. Um dilema "lealdade ou verdade" só aparece quando alguém guarda um segredo e o protagonista confia nas duas pessoas. O texto das obras não mudou.

## v5.31 · Frases pela gramática e valência dos verbos (especificação mestra v6, incremento 131)

- As ações do mundo (caminhar, procurar, entregar…) podem ser ditas pela gramática, e não só por um modelo fixo. A gramática lê o modelo como estrutura e gera a frase em qualquer tempo e com sujeito composto ("Gojo e Geto procuravam a espada pela vila"), com a contração certa da preposição.
- Os 600 verbos mais usados têm valência e regência medidas nas bases de texto (gostar de, pensar em, olhar para, dar algo a alguém). O texto das obras não mudou.

## v5.30 · Operadores criativos e composição de universo (especificação mestra v6, incremento 130)

- 15 operadores criativos (inversão, analogia, escalada, complicação, transferência estrutural e os outros da seção 105) geram situações novas a partir de uma situação, sempre válidas pelas regras do mundo.
- As pastas `generos/`, `premissas/`, `sistemas/` e `estilos/` guardam camadas que se combinam com qualquer universo: `comporObra({ universo: "jujutsu", genero: "misterio", premissa: "vinganca", sistema: "magia-de-sangue", estilo: "intimista" })`. O texto das obras sem composição não mudou.

## v5.29 · Ponto de vista e plano de revelação (especificação mestra v6, incremento 129)

- O narrador pode ser onisciente, em terceira pessoa limitada ou em primeira pessoa. Nos limitados, uma frase que revela algo que o personagem do ponto de vista não sabe é barrada. Na primeira pessoa, também o que ele não viu, a não ser que alguém tenha contado.
- Todo segredo pode ter um plano de revelação (a partir de um capítulo, ou quando algo acontecer). Uma frase que revela o segredo antes da hora é recusada. O mistério continua só se revelando depois das pistas. O texto das obras não mudou.

## v5.28 · Restrições antes de estilo e os 26 atos de fala (especificação mestra v6, incremento 128)

- Na escolha entre versões de uma frase ou de um capítulo, o que tem menos contradições graves vence sempre, e a nota de estilo só desempata. A revisão aceita tirar uma contradição mesmo que a nota caia.
- Os 26 atos de fala (perguntar, prometer, ameaçar, revelar, ensinar…) têm intenção, conteúdo, destinatário, interpretações e efeitos. A promessa cria um compromisso, a ameaça cria medo, a mentira cria uma crença falsa. O texto das obras não mudou.

## v5.27 · Orçamentos por subsistema (especificação mestra v6, incremento 127)

- Os agentes fora de cena, a cascata de consequências e a revisão podem ter um orçamento de tempo por capítulo (`orcamentos`). O subsistema que estoura termina o capítulo normalmente e faz menos no seguinte. Depois de 3 capítulos dentro do orçamento, volta ao normal. Tudo fica registrado em `observabilidade.orcamentos`. Sem orçamento, a obra sai igual.

## v5.26 · Testes de dramaturgia e auditoria das fórmulas (especificação mestra v6, incremento 126)

- Uma bateria de três obras confere os casos da seção 130: apresentação, escalada, clímax, resolução, descanso, mistérios, preparação e pagamento, arcos paralelos, adormecidos e retomados, alternância de intensidade, saturação e tema. Ela confere também que as curvas não se repetem de obra para obra.
- As fórmulas do motor (probabilidade, pesos, emoção, tensão, utilidade e as outras da seção 121) estão documentadas em `docs/desenvolvimento/AUDITORIA_MATEMATICA.md` e testadas com valores extremos. A auditoria achou e corrigiu um laço infinito e nove fórmulas que deixavam passar NaN. O texto das obras não mudou.

## v5.25 · Salvo corrompido é recusado com motivo (especificação mestra v6, incremento 125)

- Um salvo cortado ao baixar, de uma versão mais nova, com um capítulo mexido ou com o checkpoint corrompido é recusado com o motivo, sem quebrar a página. Um checkpoint de outra versão do motor só gera um aviso: a retomada refaz os capítulos e confere cada um.

## v5.24 · Toda mudança de atributo tem uma causa (especificação mestra v6, incremento 124)

- Quando um personagem muda (fica mais prudente, ganha um hábito, se especializa, fica marcado por um fracasso ou o supera), o motor registra o que mudou, de quanto para quanto e qual acontecimento causou a mudança. Uma mudança pedida sem acontecimento é recusada. O texto das obras não mudou.

## v5.23 · Ficha de agente em JSON (especificação mestra v6, incremento 123)

- Todo agente (personagem, criatura, narrador ou grupo) pode ser descrito por uma ficha em JSON. Basta o nome: o resto vem de um arquétipo (herói, vilão, mentor, predador…) ou do neutro, e o agente registra de onde veio cada coisa. Fichas com campos errados são recusadas com o motivo. O texto das obras não mudou.

## v5.22 · Motivos do grupo e membro contra o grupo (especificação mestra v6, incremento 122)

- Cada grupo tem missão, interesse e ideologia (os valores que preza). Quem perde uma votação cumpre a decisão, a não ser que o motivo dele (o quanto a decisão lhe custa e o quanto fere o que ele preza) seja mais forte que o que o prende ao grupo (lealdade, dever, medo do líder). Nesse caso ele forma uma facção dentro do grupo, com a decisão como causa. O texto não muda.

## v5.21 · Grupos que decidem (especificação mestra v6, incremento 121)

- As facções do universo (clã, escola, seita) agora são grupos que decidem a cada capítulo pela própria regra (líder, voto ou conselho). Cada membro vota comparando a proposta com deixar as coisas como estão. Cada decisão fica registrada com votos e causa. A decisão aceita vira um objetivo do líder, que age por dever para com o grupo. **O texto muda**: o A/B melhorou a naturalidade nos dois conjuntos de sementes, sem piorar nada.

## v5.20 · Nenhuma ação forçada sem motivo (especificação mestra v6, incremento 120)

- O autor pode pedir acontecimentos (`opcoes.pedidos`), mas cada um só acontece se quem faz tem motivo: uma fonte deliberada forte, um objetivo ou o papel na trama. Sem motivo, uma cena de preparação dá o motivo antes, ou o pedido espera e é abandonado no prazo. Nunca é forçado. A mentira que a trama pede passa pelo mesmo crivo. A contagem de ações forçadas é medida e fica em zero. O texto padrão não muda.

## v5.19 · As funções do narrador explicadas e pedidas pelo diretor (especificação mestra v6, incremento 119)

- No fim de cada capítulo, o diretor explica por que o capítulo ficou com a distribuição que tem: cada uma das 8 funções do narrador, com sua parte e o objetivo do leitor a que serviu. Ele também decide, com motivo, o que o próximo capítulo pede, pelo estado do leitor (confuso, sem tensão, distante, com repetição). O peso que o autor dá a uma função não é mais sorteado: vira uma cota cumprida, igual a cada vez. Cortar funções a pedido do diretor ficou como experimento (`diretorNasFuncoes`), porque piorou o texto. O texto padrão não muda.

## v5.18 · O narrador como diretor dramático (especificação mestra v6, incremento 118)

- O narrador tem nove objetivos sobre a experiência do leitor, em ordem de prioridade (clareza, tensão, curiosidade, empatia, surpresa justa, pagamento de promessas, tema, ritmo e voz), e duas restrições que nunca quebra (coerência do mundo e dos personagens). O estado do leitor muda a urgência de cada objetivo: o leitor confuso pede clareza, a tensão parada pede tensão. Cada decisão passa pelo deliberador e registra o objetivo que decidiu e o que foi sacrificado. A opção incoerente nunca vence, e se todas são incoerentes, nenhuma é escolhida. O texto não muda.

## v5.17 · Persuasão e coerção (especificação mestra v6, incremento 117)

- Um personagem pode tentar convencer, comprar, ameaçar ou chantagear outro. A chance depende dos traços de quem é convencido, da relação com quem tenta e do que ele acredita: a ameaça precisa ser crível, e a chantagem só funciona se o outro acreditar que o segredo é sabido. Quando dá certo, o alvo passa a querer o que foi pedido, e quem foi coagido age com a coerção como motivo, registrada em cada ação. A coerção deixa medo e ressentimento, mesmo quando falha. O texto não muda.

## v5.16 · Teoria da mente na fala, como experimento (especificação mestra v6, incremento 116)

- Com o experimento `teoriaNaFala`, o que cada personagem conta numa cena sai do que ele ACHA que o outro sabe: não repete o que acha que o outro já sabe, cala o próprio segredo, e só mente se acha que a mentira não será pega. Contar vira um evento que os dois lembram. O A/B piorou a emoção (−0,42), então o padrão continua escolhendo pela verdade. O modo `registro` consulta e registra sem mudar o texto, com 14 % a mais de memória.

## v5.15 · O que cada um acha que os outros querem (especificação mestra v6, incremento 115)

- Crenças do tipo "A acredita que B quer X porque Y", até a 3ª ordem ("A acredita que B acredita que C quer…"; a 4ª é recusada). Quem vê alguém agir lê o motivo pela relação que tem com ele: quem desconfia vê interesse, quem gosta vê bondade ou lealdade. Quem ouve contar fica com a versão de quem contou. Quando o motivo real é conhecido, a leitura errada vira um mal-entendido registrado, com a frase, e pode virar acontecimento (a suspeita injusta tira confiança). O texto não muda.

## v5.14 · Quebra e traição com consequência (especificação mestra v6, incremento 114)

- Quebrar um acordo tira confiança de quem foi lesado, deixa dívida do que foi recebido e não pago, e baixa a reputação de quem quebrou para cada terceiro que fica sabendo. Se a outra parte já tinha cumprido, ou havia garantia ou testemunha, é traição e pesa mais. Quem só fica sabendo depois, porque alguém contou, ajusta quando fica sabendo. Cada consequência é um evento com a quebra como causa. O texto não muda.

## v5.13 · Negociação com propostas e concessões (especificação mestra v6, incremento 113)

- Dois personagens negociam o preço de um acordo: cada um abre pelo que acha que o outro aceita, as contrapropostas e concessões ficam registradas em sequência no acordo, e quem é impaciente cede mais. Se o que um exige e o que o outro aceita não se cruzam, não há acordo, e o acordo fica recusado com o motivo. O texto não muda.

## v5.12 · Acordos pesados por valor esperado e reavaliados (especificação mestra v6, incremento 112)

- Cada parte pesa o acordo pelo que recebe × confiança × chance de a outra cumprir, menos o que custa. Ajuda por troca só se compensa, a não ser que benevolência, lealdade ou dever bastem. A chance de cumprir sai do que a outra parte fez nos acordos anteriores. A cada acontecimento relevante (outra quebra, relação que muda, ferimento, prestação feita), o acordo é reavaliado e o registro diz se ainda vale a pena. O texto não muda.

## v5.11 · Acordos no núcleo (especificação mestra v6, incremento 111)

- O acordo é uma entidade do núcleo, com partes, prestações e contrapartidas, prazo, garantias, testemunhas e estado (proposto, aceito, em curso, cumprido, quebrado, renegociado, vencido). Cada mudança vem de um evento: propor, aceitar, aderir, dar garantia, cumprir, quebrar, renegociar e vencer. O acordo vigente fica na memória de cada parte como pendência, que volta em toda consulta até o acordo terminar. O texto não muda: a geração passa a usar acordos nas próximas tarefas.

## v5.10 · Planos com metas concorrentes, métodos alternativos e replanejamento registrado (especificação mestra v6, incremento 110)

- Todo replanejamento dos agentes fica registrado com o gatilho (ação fracassou, plano impossível, objetivo mudou, plano concluído), os planos de antes e de depois, e o motivo. Com o experimento `planosDeMetas`:
  - a meta urgente suspende o plano em curso, que é retomado depois;
  - o objetivo sem plano direto é decomposto por partes;
  - a falha de um passo dispara replanejamento.
- O A/B foi neutro em dois conjuntos de sementes. O texto não muda.

## v5.9 · Restrições duras antes de preferências (especificação mestra v6, incremento 109)

- O valor que um personagem preza no máximo (9 ou 10), ou um dever declarado no perfil, vira dever absoluto. Um objetivo que o contraria com força total nunca é escolhido por pontos, só se não houver outro, e cada objetivo barrado fica registrado com o dever e o que ficou no lugar. O empate entre os critérios vira um dilema registrado, com o sacrificado e o desempate. O texto não muda.

## v5.8 · Psicologia multicamadas na decisão dos agentes (especificação mestra v6, incremento 108)

- A psicologia (traços, valores do perfil e vieses tirados dos traços: otimismo, aversão à perda, status quo, confirmação, ancoragem) avalia cada escolha de objetivo dos agentes, e o conflito interno avalia cada dilema: a motivação forte vence a hesitação, e os valores sacrificados ficam registrados. Com os experimentos `psicologia` (peso) e `conflitoNaGeracao`, isso decide; o A/B foi neutro em dois conjuntos de sementes, então o padrão continua o de antes. O texto não muda.

## v5.7 · Deliberador único (especificação mestra v6, incremento 107)

- Personagem, criatura, agente coletivo e narrador decidem pelo mesmo caminho: as fontes que movem, as opções, os critérios e a escolha, com o que mais pesou e o que foi sacrificado. A opção que fere um dever absoluto nunca vence por pontos, e o empate vira dilema. A escolha do arco, a cena do protagonista e a resposta no diálogo passam por ele, e cada decisão fica registrada com explicação. O peso dos critérios na escolha ficou como experimento (`deliberadorCriterios`), porque o A/B foi neutro. O texto não muda.

## v5.6 · Registro de atributos em famílias, com efeito provado (especificação mestra v6, incremento 106)

- Os atributos de um personagem estão agora listados em dados: 73 dimensões em dez famílias (traços, valores, desejos, necessidades, medos, hábitos, competências, crenças centrais, papéis e estilos). Cada uma diz o que muda (decisão, fala, percepção ou emoção) e por onde. Uma ablação roda o motor com o neutro e com os extremos e recusa a dimensão que não muda nada. O pacote do universo pode acrescentar dimensões próprias do gênero (`atributos.json`), com a mesma prova. O texto não muda.

## v5.5 · Transformações de objetivo com acontecimento e motivo (especificação mestra v6, incremento 105)

- `transformarObjetivo` aplica as oito transformações da seção 146: substituir, generalizar, especializar, adiar (com volta na hora marcada), delegar (cumprido por outro quando o outro consegue), abandonar, frustrar e concluir. Cada uma exige o acontecimento e o motivo e fica registrada, e o objetivo permanente só muda com acontecimento transformador. O texto não muda.

## v5.4 · Reavaliação contínua com compromisso e custo de abandono (especificação mestra v6, incremento 104)

- Todo acontecimento relevante para um agente marca uma reavaliação: uma relação que mudou de verdade, um objetivo dele que terminou, um ferimento, algo transformador. A intenção atual é comparada com a melhor alternativa pelos critérios, e o agente só troca se o ganho passar do compromisso, que vem da disciplina. O custo do que já investiu, pesado pela paciência e pela adaptabilidade, é medido e registrado; no experimento `custoDeAbandono`, ele entra na decisão (A/B neutro). Cada reavaliação fica registrada com a decisão por extenso. O texto não muda.

## v5.3 · Objetivos com durabilidade e mutabilidade (especificação mestra v6, incremento 103)

- Todo objetivo tem durabilidade (momentâneo, temporário, duradouro, permanente) e mutabilidade (imutável, revisável, condicional). O objetivo permanente só muda com um acontecimento transformador com causa (`transformar`); sem isso, desistir, trocar ou mudar de forma é recusado. O condicional expira quando acaba a condição que o sustentava (estado novo `expirado`). O texto não muda.

## v5.2 · Situações compostas do estado da obra (especificação mestra v6, incremento 102)

- A cada capítulo, a conversa genérica do plano vira a cena de uma situação composta, decidida no plano, antes de qualquer evento. Ela junta um agente com o objetivo que ele persegue, os recursos, as restrições (vivo, lugar possível, protagonista ferido), o conflito com o protagonista, o que o protagonista sabe e as consequências possíveis. O tipo da cena sai do objetivo, e a escolha favorece o conflito forte e evita repetir o mesmo outro. No A/B com 24 capítulos, emocional +0,47 (t +2,0), sem queda significativa; a naturalidade fica em observação.

## v5.1 · Consultas por quê e para quê; política do narrador para o motivo (especificação mestra v6, incremento 101)

- `porQue(agente, ação)` dá a cadeia de motivos em níveis, e `paraQue(agente, nó)` dá o que um objetivo, identidade ou raiz motiva. O grafo causal responde o porquê de dentro do agente nas perguntas de um acontecimento. O narrador tem uma política para o motivo: revela na primeira vez, deixa a repetição em subtexto e limita a proporção. Por padrão ela só mede; o subtexto no texto é o experimento `subtextoDeMotivo`, que não foi aprovado no A/B.

## v5.0 · Perfis motivacionais do universo ou gerados da ficha; SER a AÇÃO em qualquer universo (especificação mestra v6, incremento 100)

- Os perfis motivacionais (desejos, padrões, SER, ferida, crença falsa, arco) saíram do código: os do piloto estão em `universos/jujutsu/perfis.json`. Um universo que não os traz ganha perfis gerados das fichas (traços, metas, papel). Assim, toda cadeia de porquês vai de AÇÃO a PROJETO, SER e raiz em qualquer universo. As Ilhas de Sal deixam de herdar os perfis do Jujutsu. Mudança incompatível: `PERFIS` agora é exportado por `index.js`, e não mais por `motivos.js`.

## v4.99 · Cadeias de porquês até a raiz (especificação mestra v6, incremento 99)

- Cada ação e cada intenção dos agentes ganha a cadeia de motivos até uma raiz (valor, identidade, necessidade básica, instinto ou pressão externa), verificada sem ciclos. Exemplo: "descansar ← recuperar as forças ← necessidade básica: o corpo pede descanso". A invariante (zero sem cadeia) é conferida a cada ação e sai em `agentes.cadeiasDeMotivos`. O texto não muda.

## v4.98 · Impulso, hábito e compulsão como fontes explícitas (especificação mestra v6, incremento 98)

- O impulso acende pelo que acabou de acontecer ("reagiu na hora"). O hábito vira compulsão quando continua contra o próprio valor ("não consegue parar de beber"). A ação repetida que virou hábito tem o hábito como fonte explícita. Cada ação contra um traço forte passa pelo crítico psicológico com a fonte como contexto: impulso e compulsão explicam, e a ação sem fonte que explique fica registrada como fora do personagem. O texto não muda.

## v4.97 · Fontes motivacionais (especificação mestra v6, incremento 97)

- O novo `fontes.js` traz as 19 fontes da seção 144 (necessidade, desejo, dever, missão, benevolência, reciprocidade, lealdade, honra, justiça, medo, impulso, hábito, coerção, curiosidade, ideologia, emoção, norma, interesse e prazer). Cada uma tem gatilhos lidos do estado do agente, intensidade pelos traços, decaimento e o que a satisfaz. Toda escolha e toda ação dos agentes ficam com a fonte e o gatilho ("tem medo de Yaga", "quer subir"). Um universo pode trazer fontes próprias em `fontes.json`. O texto não muda.

## v4.96 · Critérios de avaliação separados das fontes (especificação mestra v6, incremento 96)

- O novo `criterios.js` traz os 12 critérios da seção 144: custo-benefício, sucesso, risco, urgência, viabilidade, identidade, moral, reputação, oportunidade, custo de oportunidade, reversibilidade e confiança. Cada um dá nota e explicação, com peso pelos traços do agente, e um universo pode acrescentar os seus em `criterios.json`. Toda escolha de objetivo dos agentes fica registrada com as notas, o porquê e se divergiu do que os critérios preferiam. O texto não muda. Decidir pelos critérios é o experimento `utilidadePorCriterios`, reprovado no A/B por ora.

## v4.95 · Dramatização: intenção → fala → reação → mudança (especificação mestra v6, incremento 95)

- O ato de fala que fere a relação (acusar, ameaçar) deixa de ser aplicado calado. Ele vira cena: a fala de quem diz, a resposta de quem ouve, a reação no gesto, a mudança de relação com a causa citando a fala e a consequência no resto do dia. A contagem fica em `continuidade.dramatizacao`. Os atos de afeto ficam no experimento `dramatizarTodos`. No A/B, com 8 capítulos, multi +0,08 (t +2,2), e com 24 capítulos, neutro.

## v4.94 · Mostrar, contar ou resumir pela importância (especificação mestra v6, incremento 94)

- Cada cena recebe uma importância (pelo tipo e por ser a central do capítulo) e um modo: mostrar, contar ou resumir. O modo é registrado na quebra de cena e em `continuidade.duracao`. A redistribuição do espaço pelo modo (mais palavras para a importante, menos para a trivial) fica no experimento `duracaoPorImportancia`: no A/B, as notas pioraram. O texto padrão não muda.

## v4.93 · Plausibilidade pragmática das ações (especificação mestra v6, incremento 93)

- Ações estranhas no contexto são recusadas antes de entrar: tocar o que a mão não alcança ("tateando os telhados"), uma intenção interrompida por algo que não interrompe ("ia soprar a poeira, mas os telhados pingaram") e um hábito voluntário de uma ação trivial ("pisava no tapete sem que ninguém mandasse"). As recusas ficam em `continuidade.pragmatica`. A/B sem diferença significativa.

## v4.93 · Plausibilidade pragmática das ações (especificação mestra v6, incremento 93)

- Ações estranhas no contexto são recusadas antes de entrar no texto: tocar o que a mão não alcança ("tateando os telhados"), uma intenção interrompida por algo que não interrompe ("ia soprar a poeira, mas os telhados pingaram") e um hábito voluntário de uma ação trivial ("pisava no tapete sem que ninguém mandasse"). As recusas ficam em `continuidade.pragmatica`. Junto: lugares com inventário grande também esfriam, e a explicação da falsa pista tenta a outra forma quando a primeira repete um trecho. A/B sem diferença significativa.

## v4.92 · Intensidade retórica com pré-condição (especificação mestra v6, incremento 92)

- "Pela primeira vez em dias/semanas/…" agora também é conferido: a oração afirmada não pode ter sido narrada (nem afirmada como primeira vez) dentro da janela que a expressão declara, em dias da história. Sem sustentação, a expressão sai e a frase fica. As outras pré-condições da seção 77 ("então tudo mudou" pede transformação e as demais) seguem como na v4.61. A/B neutro.

## v4.91 · Progressão temática e informação conhecida/nova (especificação mestra v6, incremento 91)

- O discurso guarda os referentes já apresentados no capítulo: "um mensageiro sem brasão" volta como "o mensageiro sem brasão". A primeira frase de cada cena diz quando ou onde (se não diz, ganha "Mais tarde,"). A abertura das frases é classificada em conhecido, moldura e novo (`discurso.inicios`). A/B neutro.

## v4.90 · Relações retóricas decidem os conectivos (especificação mestra v6, incremento 90)

- Cada relação tem as suas formas (`CONECTIVO_DA_RELACAO`): causa → "porque" na junção de duas orações, contraste → "mas", concessão → "mesmo assim", consequência → "por isso". "Mas" sem relação conhecida e sem contraste no texto é erro e sai. Gerar o conectivo na abertura da frase pela relação fica no experimento `conectivoDaRelacao`: no A/B, a naturalidade caiu nas obras de 8 capítulos.

## v4.89 · Eventos transformadores e evolução gradual (especificação mestra v6, incremento 89)

- As relações mudam devagar: no máximo 1,5 por dimensão por capítulo pelo caminho comum, e quem divide cenas se aproxima aos poucos (convivência). A traição (mentira desmascarada, ferimento vindo de quem se confiava) muda de uma vez e deixa cicatriz: por 8 capítulos, a confiança volta só a 30%. Em `agentes.evolucao`. O texto gerado não muda.

## v4.88 · Percepção da relação diferente da realidade (especificação mestra v6, incremento 88)

- Cada personagem tem uma estimativa do que o outro sente por ele, separada do que o outro sente de fato. Ela só se move pelo que dá para ver (o que foi dito ou feito diante dele aparece, raiva e gratidão escapam em parte, o que é pensado sozinho não aparece), pela mentira, que engana, e pela revelação, que corrige. Em `agentes.percepcao`: as maiores divergências, os enganos e as correções. O texto gerado não muda.

## v4.87 · Relações em 19 dimensões, com causa (especificação mestra v6, incremento 87)

- As relações dos agentes ganham a **reputação** (a fama de B aos olhos de A), a 19ª dimensão da seção 51. Atos públicos (vencer ou falhar diante de testemunhas, cumprir promessa, ser desmascarado) mudam a fama real e a reputação em quem viu, e o boato leva a opinião adiante por quem confia. Em `agentes.reputacoes`: fama real, média percebida e divergência. Toda mudança de relação tem causa (`mudancasSemCausa`), e as duas que o enredo escrevia direto agora passam pelo registro. O texto gerado não muda.

## v4.86 · Janela narrativa e alternativas de resolução (especificação mestra v6, incremento 86)

- Cada tipo de preparação tem as próprias alternativas de resolução (`ALTERNATIVAS_PREP`): pode ser prorrogada uma vez, e, se a janela passar sem pagamento, fecha por um estado próprio (despedida, quebrada, arquivada…), que o texto diz. Toda saída fica registrada (`narrativa.preparacoes.resolucoes`). No fim do livro, o que ficou aberto é registrado com o motivo, e os dois fios mais relevantes são nomeados na última cena. A/B: com 8 capítulos, nova +0,010 (t 2,8); com 24, neutro.

## v4.85 · Preparações na memória persistente (especificação mestra v6, incremento 85)

- O plantio de cada preparação (técnica, pista, personagem, promessa, mentira) vira um episódio pendente na memória do narrador, que vai para o frio quando sai da janela. O pagamento procura o plantio na memória pelo conteúdo e acha mesmo mil capítulos depois (`obra.preparacoesNaMemoria`). O texto padrão não muda. O eco narrado do pagamento fica no experimento `ecoPreparacoes`: no A/B, a nota emocional subiu, mas as globais caíram.

## v4.84 · Paralelismos e contrastes entre arcos (especificação mestra v6, incremento 84)

- `obra.paralelos`: os arcos que rimam (eco: o mesmo dono e a mesma forma; espelho: donos diferentes) e os que contrastam (o mesmo começo, desfechos opostos), pela forma de cada arco (as fases por que passou e o desfecho). A detecção não muda o texto. A reflexão do protagonista sobre o paralelo fica no experimento `reflexaoParalelos`: no A/B, não melhorou nenhuma nota.

## v4.83 · O tema pesa nas escolhas (especificação mestra v6, incremento 83)

- `obra.temas`: o tema principal (eixo de valor, do manifesto ou do perfil do protagonista; no piloto, solidão → confiança) e os secundários. Quando o tema fica dois capítulos sem cena, o planejador ganha um método que troca uma cena de enchimento por uma cena alinhada, e o pensamento interior dá peso ao assunto do tema. Os motivos recorrentes, que seguem a crença do protagonista, ficam no experimento `motivoTema`. A/B: nova +0,19 (t 2,1) e antiga +0,15 (t 2,4), sem queda significativa.

## v4.82 · Mistério justo: revelação só com as pistas, falsa pista explicada (especificação mestra v6, incremento 82)

- O diretor recusa revelar um mistério antes de todas as pistas verdadeiras serem narradas; cada falsa pista guarda a explicação verdadeira (o que o inocente estava fazendo), e a revelação a conta. A/B: multi +0,020 (t 2,24), coesão e emocional sobem. O grafo de tarefas completo sai em `docs/desenvolvimento/GRAFO_TAREFAS.md`.

## v4.81 · Perguntas narrativas persistentes (especificação mestra v6, incremento 81)

- `obra.perguntasNarrativas`: as perguntas de cada arco, mistério e pendência, com os campos da seção 67 (expectativa e hipóteses do modelo do leitor, evidências, dependências, condições de resolução, impacto). A pergunta parada é escalada (cena pedida; o antagonista parado ganha uma conversa) e o subarco sem saída é encerrado. A/B: nenhuma nota muda de forma significativa.

## v4.80 · O absurdo é vetado (especificação mestra v6, incremento 80)

- O resultado de uma tentativa que surpreenderia muito o leitor sem ter sustentação no mundo nem preparação na história é trocado pelo mais plausível (2,2 por obra de 24 capítulos), e a surpresa do diretor passa a valer bits × plausibilidade graduada. A/B: nenhuma nota muda de forma significativa.

## v4.79 · Suspense, curiosidade e surpresa pelo modelo do leitor (especificação mestra v6, incremento 79)

- `obra.leitorInformacional`: o leitor prevê cada resultado pela fase do arco e pelo que já viu; surpresa = −log₂ P (com plausibilidade causal), suspense = entropia do sucesso do que está em jogo, curiosidade = entropia das explicações e das perguntas de conhecimento. As três dimensões do diretor vêm daí; texto inalterado.

## v4.78 · Descompressão depois do clímax e memória de saturação (especificação mestra v6, incremento 78)

- Depois de um clímax, o capítulo seguinte abre pela sequela (reação: cena interior ou de pausa) e pede tensão baixa; tensão, ação e emoção acumulam saturação, que alivia o pedido. A/B (24 capítulos, 48 obras): abertura pós-clímax com metade da tensão (t −6,2), texto sem diferença significativa.

## v4.77 · Ritmo controlado pelo erro (especificação mestra v6, incremento 77)

- O diretor escolhe o tipo de capítulo pelo erro entre a meta de tensão do arco seguido e a tensão medida pelos acontecimentos, com suavização, histerese, passo limitado e descanso, aprendendo quanta tensão cada tipo de capítulo produz na obra. A/B (24 capítulos, 48 obras): tensão mais perto do alvo (t −3,7), relevância +0,37, demais notas sem queda.

## v4.76 · Metas do diretor por gênero, arco e cena (especificação mestra v6, incremento 76)

- `obra.dimensoes` traz, em cada cena, capítulo, arco e na obra, o alvo de cada dimensão, o erro (alvo − observado) e recomendações (aumentar tensão, desacelerar, desenvolver emoções…). O alvo soma o gênero (`generoNarrativo`, opção ou manifesto), a fase e o tipo do arco seguido, e o tipo da cena. Só compara; texto inalterado.

## v4.75 · Diretor com 28 dimensões medidas (especificação mestra v6, incremento 75)

- `obra.dimensoes`: tensão, pressão, risco, suspense, surpresa, emoção, progressão, impacto, continuidade e as demais da seção 64, por cena, capítulo, arco e obra, calculadas de eventos e discurso (`FONTES_DIMENSAO`). A tensão nova acompanha o drama dos capítulos (+0,30; a antiga, por categoria, −0,11). Só mede; texto inalterado.

## v4.74 · Arcos que pausam e voltam com as suas perguntas (especificação mestra v6, incremento 74)

- Cada pergunta do leitor pertence a um arco. O arco que adormece guarda fase, perguntas e estado, e volta com eles; pendência de arco aberto é adiada (com frase própria) em vez de desistida, e o desfecho do arco a responde. Desistências contraditas: 101 → 1 em 16 obras de 24 capítulos.

## v4.73 · Ciclo de vida dos arcos por condições (especificação mestra v6, incremento 73)

- Onze fases por arco (estabelecimento a novo equilíbrio), cada transição por uma condição narrativa (`TRANSICOES`), com reversões, crises múltiplas, resoluções parciais e interrupções. O diretor recebe a fase do arco que a história está seguindo; usá-la na tensão-alvo é experimento (`experimento.pesoFase`) até a P07-C-01, porque o A/B mostrou troca de notas. Texto inalterado.

## v4.72 · Dados de outros universos sem termos do piloto (especificação mestra v6, incremento 72)

- BUG-037 corrigido: objetivos, arcos, memória, fichas, crenças, mistérios, registro e consultas de uma obra de outro universo saem com os termos dele (`adaptarDados` em `pacotes.js`, cópia na fronteira). Texto dos capítulos inalterado.

## v4.71 · Arcos simultâneos com identidade e estado (especificação mestra v6, incremento 71)

- Registro de arcos (`engine/src/arcos-narrativos.js`): cada objetivo médio ou longo vira um arco com id, tipo (pessoal, relacional, investigativo, político, ação, progressão, ameaça), escala (subarco, arco, volume), estado, fase e histórico com causa. Em 40 capítulos, até 8 arcos e 7 tipos ao mesmo tempo. Vai no checkpoint. Saída: `obra.arcosNarrativos`. Texto inalterado.

## v4.70 · Geração retomável em lotes (especificação mestra v6, incremento 70)

- `gerarLote(opcoes, { salvo, tamanho, armazenamento, frio })`: cada lote é uma sessão independente que devolve o salvo do próximo. 10 lotes de 1.000 em processos separados = obra contínua (`tools/escala-lotes.mjs`). A restauração do checkpoint internaliza strings curtas (sessão retomada mais rápida).

## v4.69 · 10.000 capítulos com heap estável (especificação mestra v6, incremento 69)

- Entradas do índice invertido dos blocos frios da memória episódica vão para o próprio bloco, com um filtro Bloom de termos na RAM. Recuperação idêntica. 10.000 capítulos: heap de 41 MB para 81 MB, 4,46 MB a cada 1.000 capítulos (critério: 5), 63 minutos, texto igual ao da v4.68.

## v4.68 · 10.000 capítulos (especificação mestra v6, incremento 68)

- `tools/escala-incremental.mjs`: 10.000 capítulos em modo leve, com armazenamento e frio em disco. Heap de 41 MB para 89 MB; crescimento de 5,28 MB a cada 1.000 capítulos depois do aquecimento (critério: 5; ainda aberto). Escritas pendentes, acessores compartilhados, curva emocional compactada e cache Bloom limitado: o crescimento caiu de 16,8 para 5,3 MB a cada 1.000.

## v4.67 · Exportação do texto de obra paginada (especificação mestra v6, incremento 67)

- `exportarTextoCompleto(obraOuSalvo, { armazenamento, formato: 'txt'|'md' })` (gerador assíncrono) e `exportarTextoPara(fonte, escrever)`: todos os capítulos em ordem, lendo do armazenamento uma página por vez e conferindo cada hash. `obra.hashes` passa a ser exposto.

## v4.66 · Salvo de obra paginada (especificação mestra v6, incremento 66)

- `salvarObraPaginada(checkpoint, opcoes, { recentes })`: o salvo leva os hashes, os textos recentes e o checkpoint; os textos antigos ficam no armazenamento. `controle.persistido` sinaliza o fim das escritas ao parar. Com 300 capítulos, retoma do 301 em menos de 1 s, igual ao contínuo.

## v4.65 · Ação pela gramática composicional (especificação mestra v6, incremento 65)

- `prosa.agir` monta 17 construções por `sintaxe.js` (SN/PRON com traços, SV com regência, coordenação com elipse, subordinação, reduzida de gerúndio, perífrase). A construção fica em `f.sintaxe`. Texto idêntico ao da v4.64.

## v4.64 · Validação humana dos avaliadores (especificação mestra v6, incremento 64)

- `PROTOCOLO_HUMANO`, `montarPacote`, `analisarAvaliacoes`, `estadoValidacao`; `VALIDACAO_CALIBRACAO.humana`; página `docs/avaliacao-humana/avaliar.html`; ferramentas em `tools/avaliacao-humana/`. Hoje: "sem avaliações humanas".

## v4.63 · Ritmo por arco (especificação mestra v6, incremento 63)

- `alvoTensao` por arco (`arcoDoCapitulo`), controlador com realimentação e histerese (`narrativa.controleRitmo`), métodos de plano "respiro (ritmo)" e "pressão (ritmo)"; opções `ritmoAntigo`, `forcaRitmo`.

## v4.62 · Memória de saturação (especificação mestra v6, incremento 62)

- Janela móvel de sentenças já usadas (`janelaSaturacao`, `limiteSaturacao`, `semSaturacao`); `continuidade.saturacao`. Correção: objetos instanciados pela cena não somem com frase recusada.

## v4.61 · Retórica fundamentada (especificação mestra v6, incremento 61)

- `RETORICA_PRECONDICOES`, `expressoesDe(texto)`, `fundamentar(texto, contexto)`; `continuidade.retorica`; opção `retoricaLivre`.

## v4.60 · Descrição com finalidade (especificação mestra v6, incremento 60)

- Toda frase de descrição traz `finalidade`; `G.descrever(amb, ctx, foco)` aceita `{ so: 'luz' | 'som' | 'objeto', n }`. Opções: `descricaoLivre`, `emocaoComOracao`, `importanciaRoteiro`, `percepcaoComFoco`.

## v4.59 · Inventário do viajante na geração (especificação mestra v6, incremento 59)

- `frasesDeChegada` cita os pertences; a obra registra a posse na chegada e decide gestos com eles (`fonte: 'pertence do viajante'`).

## v4.58 · Revisão que reconcilia eventos (especificação mestra v6, incremento 58)

- `revisarCapitulo(cap, { eventoDe })` devolve `reconciliados` e `eventosPerdidos`; a obra soma em `critica.revisao.reconciliados`.

## v4.57 · Todos os sorteadores no checkpoint (especificação mestra v6, incremento 57)

- `SUBSISTEMAS_DECISAO` exportado; teste de retomada em 10 pontos sorteados.

## v4.56 · Decisão separada da prosa por padrão (especificação mestra v6, incremento 56)

- A história é decidida por cena, antes da prosa; `experimento.decisaoJunta` volta ao modo anterior. Opções do modo: `chanceSumario`, `roteiroMais`, `rodadasLuta`, `limiteFrase`, `verbosSoProsa`, `semAssuntoSabido`.

## v4.55 · Hash da história (especificação mestra v6, incremento 55)

- `historiaCanonica(N, { de, ate })` e `hashHistoria(N, op)`: a história em ordem canônica (a ordem só vale entre acontecimentos que mexem na mesma coisa). No modo `decisaoSeparada`, outra `sementeLinguagem` dá o mesmo hash. Opções novas do modo: `roteiroMais`, `rodadasLuta`, `limiteFrase`, `verbosSoProsa`.

## v4.54 · Mundo, falas e enredo fora da prosa (especificação mestra v6, incremento 54)

- No modo `decisaoSeparada`: o texto não muda o estado do mundo; incidentes, escolhas, consequências, apostas, interferências e lutas decididos pela cena; `MW.definirDecisao(ativo, objetos)`. P15-C-04 e P15-C-05 concluídas.

## v4.53 · Pauta da conversa (especificação mestra v6, incremento 53, em andamento)

- No modo `decisaoSeparada`: pauta de conversa por cena, sorteios do enredo/saga/afeto por chamada. A tarefa P15-C-04 segue em implementação.

## v4.52 · Estrutura da cena fora da prosa (especificação mestra v6, incremento 52)

- No modo `decisaoSeparada`: lugar, companhia e tempo de cada cena decididos por cena; marcos de transação também devolvem a ação ao roteiro.

## v4.51 · Roteiro de ações por cena (especificação mestra v6, incremento 51)

- `experimento.decisaoSeparada`: geradores por subsistema, roteiro de ações do mundo por cena (`capitulo.roteiro`); `experimento.sementeLinguagem` troca só a semente da prosa. Desligado por padrão.

## v4.50 · Conversação proposicional (especificação mestra v6, incremento 50)

- `DLG.estadoConversa()`; falas de resposta com `responde`; `tipoDePergunta`, `responderPergunta`, `respostaCompativel`.

## v4.49 · Fábula × discurso (especificação mestra v6, incremento 49)

- `fabulaDe(N)`, `hashFabula`, `planoDeDiscurso(fabula, { ordem, duracao, frequencia, iterar, focalizador, distancia })`, `realizarDiscurso(plano, N)`.

## v4.48 · Cobertura nas dimensões (especificação mestra v6, incremento 48)

- `pontuarCapitulo(...)` devolve `estados` por dimensão e `cobertura` do total; dimensão sem dados tem `nota: null` e não entra no total.

## v4.47 · Críticos estruturados (especificação mestra v6, incremento 47)

- Ocorrências com `codigo`, `severidade`, `entidade`, `evento`, `trecho`, `confianca` e `cobertura`; `criticarCapitulo(...).cobertura` e `.resultado` por crítico.
- `contradicoesDeEstado(texto)`: estados opostos da mesma entidade, com escopo de oração, negação, modalidade e tempo.

## v4.46 · Núcleo sem os nomes do piloto (especificação mestra v6, incremento 46)

- `engine/src/piloto.js`: `UNIVERSO_PADRAO`, `PROTAGONISTA_PILOTO`, `FAMILIA_PILOTO`, `TERMOS_DO_PROTAGONISTA`, `NOMES_PILOTO`, `PLANO_PILOTO` (alias `PILOTO_JUJUTSU`).
- Exemplo de consultas da observabilidade: `objetivosAtivosDoProtagonista`, `ondeEstavaOProtagonistaNoCap1`.

## v4.45 · Universo sem o piloto (especificação mestra v6, incremento 45)

- `"enredo": "generico"` no manifesto do pacote: elenco livre (basta uma protagonista), poderes e vocabulário opcionais; a obra sai por funções de cena (`engine/src/enredo-generico.js`).
- `VARIANTES_BEAT` e `realizarCena(c, N, { escolher })` para variar a forma de dizer cada beat.
- Limites: prosa simples; sem checkpoint e retomada no enredo genérico.

## v4.44 · O acontecimento antes da frase (especificação mestra v6, incremento 44)

- A inversão do fluxo é o padrão: cada ação da frase é planejada e validada no núcleo antes do texto e confirmada com a frase. `experimento.fluxoAntigo` volta ao fluxo da v4.43.
- Marcos de transação: `nucleo.marco()`/`voltarAoMarco(m)`, `mundo.marcoCandidato()`/`voltarAoMarcoCandidato(k)`.
- O texto das obras muda (A/B neutro a levemente melhor; ver PROGRESSO).

## v4.43 · Cenas com contrato (especificação mestra v6, incremento 43)

- `criarContrato`, `validarContrato`, `contratoDoPlano`, `ehContemplativa`; `FUNCOES_CENA` (15), `FUNCAO_DO_TIPO`, `CAMPOS_CONTRATO`.
- `planejarBeats`, `realizarCena` (cada beat é um evento do núcleo ou um movimento de discurso, e uma frase); `BEATS_CENA`.

## v4.42 · O mundo fora de cena (especificação mestra v6, incremento 42)

- `criarForaDeCena(N, { protagonista })` → `agendar`, `cancelar`, `proximos`, `avancar`, `registro`.
- Populações: `criarPopulacao`, `pressionar`, `populacao`, `individualizar`, `reagregar`, `coerencia`.
- Reativação: `sair`, `reativar` (eventos, mudanças, viradas e frases).

## v4.41 · Teoria da mente e emoções (especificação mestra v6, incremento 41)

- `criarTeoriaDaMente(N, { profundidade })` → `cre`, `escolherFala`, `malEntendidos`; `mentiraDescoberta`; ação `contar`.
- `criarEmocional({ autocontrole, tolerancia, personalidade })` → `sentir`, `ler`; `avaliarOCC`.

## v4.40 · Replanejamento e IPOCL (especificação mestra v6, incremento 40)

- `criarExecutorDePlano({ nucleo, replanejar })` → `executar(plano, { antes })`, `observar`, `registro`; `GATILHOS_REPLANEJAMENTO`.
- `realizarIntencaoAutoral(N, desejo, { motivoDe, passosDeMotivacao })`, `quadrosDeIntencao`, `acoesSemIntencao`, `VOLUNTARIAS`.
- As ações que a prosa faz acontecer levam a intenção da cena (`experimento.semIntencaoNaProsa` desliga).

## v4.39 · Planejamento hierárquico (especificação mestra v6, incremento 39)

- `criarPlanejadorHTN({ capitulos, horizonte, metodos, mundo })` → `capitulo(n)`, `avancar()`, `falhar(id, motivo)`, `detalhados()`, `registro`, `custo`; `validarPlanoHTN`, `NIVEIS_HTN`, `metodosHTN`.

## v4.38 · Frames semânticos (especificação mestra v6, incremento 38)

- `BIBLIOTECA_FRAMES`, `resolverFrame`, `validarFrame`, `instanciarFrame`, `realizarFrame`, `frameDoVerbo`, `expandirVerbos`, `novaBiblioteca`, `listarFrames`, `TIPOS_DE_PAPEL`, `EFEITOS_SEMANTICOS`.

## v4.37 · Psicologia multicamadas (especificação mestra v6, incremento 37)

- `criarPsique(perfil)` → `ler`, `estimular`, `sentir`, `traco`, `estado`, `registro`; `decidirPsique`, `estiloDeFala`, `estrategiaPsique`, `conflitoInterno`, `criticoPsicologico`, `psiqueDoAgente`; `CAMADAS_PSIQUE`, `TRACOS_PSIQUE`, `VIESES_COGNITIVOS`.

## v4.36 · Agentes coletivos (especificação mestra v6, incremento 36)

- Ações `fundar_organizacao`, `admitir_membro`, `nomear_conselheiro`, `deixar_organizacao`, `contribuir`, `gastar_recurso`, `conquistar_territorio`, `perder_territorio`, `reputacao_organizacao`, `formar_faccao`, `aderir_faccao`, `derrubar_lider`; `decidirColetivo`, `organizacao`, `apoioDaFaccao`.

## v4.35 · Memória longínqua (especificação mestra v6, incremento 35)

- `tests/longa-duracao/memoria-longinqua.test.js`: o cenário da seção 129 em 100.010 capítulos.
- Índice do frio com compactação em níveis e segmentos em páginas ordenadas (lê o formato antigo).

## v4.34 · Progressão (especificação mestra v6, incremento 34)

- Ações `praticar_habilidade`, `ensinar_habilidade`, `pagar`, `receber_renda`, `mudar_posto`, `ganhar_influencia`; `nucleo.habilidade(pers, hab, cap)`, `nucleo.progressaoDe(pers, atributo)`; `NIVEIS_HABILIDADE`, `FAMILIAS_HABILIDADE`.

## v4.33 · Memória do leitor (especificação mestra v6, incremento 33)

- `criarMemoriaDoLeitor({ meiaVida, limiar })` → `narrar`, `usar`, `planejarLembretes`, `retencao`; `unidadesDaFrase`, `analisarLeitor(obra)`.

## v4.32 · Consequências em cascata (especificação mestra v6, incremento 32)

- Regras de cascata com `dimensao`, `prioridade`, `cancelavel` e efeito com `emitir` (eventos concretos); `cascata.exportar()` traz `porDimensao` e `canceladas`; `DIMENSOES_CONSEQUENCIA`.

## v4.31 · Recuperação híbrida (especificação mestra v6, incremento 31)

- `criarRecuperacaoHibrida({ memoria, nucleo, grafo })` → `buscar(dono, { texto, entidade, predicado, papeis, cap })`; `expandirConsulta`, `calibrarPesos`, `mrrRecuperacao`; `nucleo.acharEntidade`, `MEM.intencoesAbertas`.

## v4.30 · Consolidação em níveis (especificação mestra v6, incremento 30)

- `obra.resumir(n)`, `obra.consolidar()`; `resumirEventos`, `resumirCapitulo`, `consolidar`, `consolidarObra`; `MEM.descartarConsolidados(n)`.

## v4.29 · Rastreio e inspetor (especificação mestra v6, incremento 29)

- `rastrear(obra, cap, i)`: sintaxe, evento, intenção, cena, arco e a decisão mais próxima; `obra.rastroDoCapitulo(n)`.
- `obra.inspecionar(n)` e `observabilidade.inspetor` (12 últimos): mundo no fim do capítulo, agentes e candidatos recusados; painel no site.

## v4.28 · Grafo causal completo (especificação mestra v6, incremento 28)

- `obra.perguntar(id)` / `grafo.perguntas(id, { cascata })`: as sete perguntas de um acontecimento; `grafo.ligacoes(id)`, `grafo.antecedentes(id)`, `cascata.futurasDe(id)`, `TIPOS_LIGACAO`.
- Ligações novas: dependência, evidência e intenção.

## v4.27 · Índices persistentes e checkpoint seguro (especificação mestra v6, incremento 27)

- Núcleo: `historicoDaEntidade`, `eventosEntre`, `efeitosDe`, `buscarEvento` (atravessam a janela pelo frio), `pendencias()`, ação `guardar_segredo`.
- `verificarCheckpoint`, `lerCheckpoint`; o hash do checkpoint cobre formato, versão e meta; a restauração é tudo-ou-nada; o checkpoint de outra versão é migrado refazendo e conferindo (`obra.retomada`).

## v4.26 · Inversão do fluxo como experimento (especificação mestra v6, incremento 26)

- `experimento.eventoAntes`: o evento da frase é decidido e confirmado antes do texto; `capitulo.elipticos`, `capitulo.coberturaPorCena`.
- `contradizEvento`, `mencionaEvento`, `coberturaDeEventos` (engine/src/correspondencia.js).

## v4.25 · Evento antes da frase; estatuto no crítico (especificação mestra v6, incremento 25)

- Evento `iniciar_cena` antes da primeira frase; `frase.ev` e `frase.evOrigem` ('propria' | 'cena').
- `estatutoDe(frase, proposição, est)` e `MARCAS_ESTATUTO`; o crítico de continuidade aceita `est.estatutoDe` (motor de inferência).

## v4.24 · Espaço e tempo no núcleo (especificação mestra v6, incremento 24)

- Eventos `definir_lugar`, `conectar_lugares`, `definir_porta`, `avancar_tempo`, `efeito_temporario`, `definir_prazo`/`cumprir_prazo`/`prazo_vencido`, `gastar_energia`.
- `N.dentroDe`, `N.rota`, `N.perceptores`, `N.relogio`, `N.prazo`; `criarCalendario`, `criarTempoDoDiscurso`; `executarAcao(..., { consumir: true, meio })`.

## v4.23 · O protagonista decide; BDI e A* (especificação mestra v6, incremento 23)

- `AG.decidirArco`/`AG.deliberarCena`: o arco e a cena do protagonista passam pelo deliberador dos agentes (`experimento.diretorDecide` volta ao diretor sozinho; `experimento.pesoDeliberacao`).
- `agentes.bdi`, `ultimosCiclosBDI`, `trocasDeIntencao` (com razão) na exportação.
- `planejarAEstrela(estado, meta, { candidatos, custo, limiteNos, memo })` e `criarExecutorDeMetas`.

## v4.22 · Epistemologia (especificação mestra v6, incremento 22)

- `N.saberDe(quem, fato)` → { fonte, evidencia, confianca, data, metodo }; `N.crencaDe` → { tipo: crença | suspeita | hipótese | rumor | mentira, confiança, revisões }; eventos `rumor` e `evidencia_contraria`; `validarSaber`.
- Crítico `EPIST-SABER-NAO-ADQUIRIDO`; experimentos `procedural` e `prospectiva` (medidos, não adotados).

## v4.21 · Memória em 15 camadas (especificação mestra v6, incremento 21)

- `CAMADAS_MEMORIA`, `validarCamadas`, `conferirCamadas`: contrato de cada camada; `MEM.camadas()` devolve as 15.
- `MEM.focar/emFoco` (trabalho), `MEM.pretender/intencoesPara/cumprirIntencao` (prospectiva), `MEM.dominio` + `custoDoOperador` (procedural), `MEM.esquecer` (esquecimento psicológico).

## v4.20 · Inventários e blocos de memória no frio (especificação mestra v6, incremento 20)

- Lugar não visitado há 6 capítulos manda para o frio as coisas que ninguém mais referencia; ao voltar, o inventário é refeito na mesma ordem (`experimento.inventarioQuente` desliga).
- Blocos antigos de episódios do protagonista ficam no frio e só são lidos quando um termo ou a cota do bloco podem colocá-los entre os escolhidos (`experimento.blocosQuentes` desliga).

## v4.19 · Checkpoint com tabela de textos e capítulos no frio (especificação mestra v6, incremento 19)

- Textos repetidos gravados uma vez no checkpoint; listas de ocorrência do índice da memória em formato compacto.
- Capítulos já compactados vão inteiros para o armazenamento frio e voltam no resumo final.

## v4.18 · Crescimento abaixo de 3 KB por capítulo (especificação mestra v6, incremento 18)

- Checkpoint mais compacto (identidade só para objetos compartilhados; listas de objetos em tabela) e índice do frio paginado com filtro de Bloom.
- Contagem de uso de moldes por gerações de 50 capítulos (`experimento.usoMoldeEterno` volta à contagem da obra inteira).
- Registros que só a exportação lê deixam a memória; a obra até o capítulo 100 e os resumos são idênticos.

## v4.17 · Invariantes testadas por propriedades (especificação mestra v6, incremento 17)

- As 18 invariantes da seção 127 são conferidas em sequências aleatórias de ações (`tests/propriedades/invariantes.test.js`), com fuzzing de todos os operadores.
- Corrigido: coisa pega acompanha o lugar do dono; pegar tira a coisa do recipiente; nada pode ser guardado dentro de si mesmo.

## v4.16 · Busca da memória com escala fixa (especificação mestra v6, incremento 16)

- A similaridade de cada lembrança usa uma escala da própria consulta, não a melhor nota entre as lembranças (`experimento.normalizacaoMaximo` volta à regra antiga).

## v4.15 · Memória dos personagens fora da RAM (especificação mestra v6, incremento 15)

- As memórias de personagens que a história não consulta há algum tempo ficam no armazenamento frio e voltam na primeira consulta.

## v4.14 · Metade da memória por capítulo (especificação mestra v6, incremento 14)

- Obras longas guardam cerca de metade do estado por capítulo em relação à v4.11; o texto sai igual.

## v4.13 · Motor de inferência (especificação mestra v6, incremento 13)

- `criarInferencia({ regras })`: `afirmar`, `inferir` (para frente), `provar` (para trás, com a prova), `retirar` (derruba o que dependia), `justificativa`. `fatosDoNucleo(obra.nucleoAPI)` traz o estado da obra.
- `docs/desenvolvimento/INVENTARIO_BASES.md`: as bases de conhecimento com origem, licença e uso.

## v4.12 · Menos memória por capítulo (especificação mestra v6, incremento 12)

- Em obras longas (com `limites.historicoEmMemoria`), o estado cresce 29% menos por capítulo; a obra sai igual.

## v4.11 · Leis do universo, tempo fora de cena e retomada entre sessões (especificação mestra v6, incremento 11)

- `universos/<id>/acoes.json` aceita `leis`: proibir uma ação (ninguém ressuscita) ou exigir condições para ela; o núcleo recusa o que a lei proíbe.
- Quem volta à cena recebe o tempo que passou longe (comeu, dormiu, o ferimento sarou com os dias).
- Parar uma obra e continuar em outro processo (Node) ou depois de recarregar a página (site) dá o mesmo texto; um arquivo de estado trocado ou cortado é recusado.

## v4.10 · Uma fonte só para o que cada um sabe, as coisas e a energia (especificação mestra v6, incremento 10)

- O que o personagem sabe, se uma luz está acesa ou uma caixa aberta e quanta energia resta agora vêm do núcleo; antes havia cópias que podiam discordar.
- Cada universo declara seu sistema de poder em `acoes.json` (recurso, custo, limite e o que acontece quando falha); o combate usa esse sistema.
- Regras novas no núcleo, prontas para a trama usar: fome, sono, ferimento que cura com os dias, compra e venda com dinheiro que se conserva.

## v4.9 · Grafo de tarefas completo e mundo pela linguagem de ações (especificação mestra v6, incremento 9)

- `docs/desenvolvimento/GRAFO_TAREFAS.html`: o plano inteiro (352 tarefas) numa página, com filtros, tarefas prontas, caminho crítico e o detalhe de cada uma.
- Acender, abrir, pegar e largar na prosa agora passam pela linguagem de ações; o texto sai igual.
- `universos/<id>/acoes.json`: um universo pode declarar operadores especializados e frases próprias para os genéricos (`realizarAcao('ativar', nomes, { pacote })`).

## v4.8 · Posse no núcleo e linguagem universal de ações (especificação mestra v6, incremento 8)

- Quem carrega o quê agora também vem do núcleo. Foi corrigido um defeito em que, depois de uma frase descartada, um objeto podia assumir a identidade de outro.
- Foco narrativo: nomes terminados em acento ("Tomé") são reconhecidos, e o pensamento indireto não tira mais a maiúscula de nome próprio.
- `instalarAcoes(nucleo)`, `executarAcao(nucleo, 'entregar', { agente, objeto, destinatario })`, `realizarAcao('viajar', { agente: 'Ana', destino: 'Lisboa' })` e `planejarAcoes(estado, meta, { candidatos })`: 59 operadores declarativos (movimento, manipulação, percepção, comunicação, cognição, aprendizado, produção, economia, sociedade, poder, investigação, emoção, relações, organização, conhecimento). A geração das obras ainda não usa essa linguagem; isso fica para a próxima etapa.

## v4.7 · Uma fonte de verdade para o corpo e as relações (especificação mestra v6, incremento 7)

- Quem está ferido, quem morreu e como cada um se sente pelo outro agora vem de um lugar só, o núcleo; antes, a trama e o núcleo podiam discordar (um personagem morto na história ainda "vivo" para as regras).
- Contratos semânticos: `validarHistorico(obra.nucleoAPI)` confere todos os eventos, entidades e proposições da obra.
- `auditarFontes: true` mede, a cada capítulo, onde a obra ainda guarda o mesmo fato em dois lugares.

## v4.6 · Armazenamento frio (especificação mestra v6, incremento 6)

- `criarFrio(await baseFrioArquivo(caminho))` (Node) ou `baseOPFS(handle)` (Worker do navegador), passado em `opcoes.frio`: o conteúdo de lembranças antigas sai da RAM e volta por leitura direta quando é preciso. Funciona com checkpoint.
- No site, o modo em segundo plano usa um arquivo temporário do navegador (OPFS) para isso.

## v4.5 · Memória consultada por índice (especificação mestra v6, incremento 5)

- A memória de cada personagem tem índice: a consulta olha só o que pode entrar entre os melhores; o resultado é o mesmo, mais rápido (até 4,6 vezes entre 120 mil episódios) e com menos memória.
- Com a janela de memória, mais coisas antigas saem da RAM (agentes, emoções, perguntas da história); a obra sai igual.

## v4.4 · Obras longas com menos memória (especificação mestra v6, incremento 4)

- `limites.historicoEmMemoria: N` (com `armazenamento` ou `arquivarHistorico`): o que é de capítulos antigos sai da memória e vai para o armazenamento; a obra sai igual. O estado cresce cerca de 70% menos por capítulo.
- No site, obras com mais de 300 capítulos já usam isso, guardando o passado no IndexedDB.

## v4.3 · Parar e continuar sem refazer (especificação mestra v6, incremento 3)

- Ao parar uma obra no site, o estado inteiro do motor fica salvo no navegador; "Retomar" continua do capítulo seguinte, sem reescrever os anteriores, e o texto sai igual ao que sairia sem parar.
- Em código: `gerarObra({ ..., checkpointACada: N, aoCheckpoint })` e `gerarObra({ ..., retomar: checkpoint })`; `salvarObra(obra, opcoes, { checkpoint })` e `retomarObra(salvo, gerarObra)`.
- Opcional: `limites.historicoEmMemoria` tira da memória o histórico de capítulos antigos (vai para o armazenamento).
- O texto das obras é idêntico ao da v4.2.

## v4.2 · Transações completas e armazenamento (especificação mestra v6, incremento 2)

- Uma frase candidata recusada não deixa marca em nada: nem no contexto da prosa, nem no que os personagens sabem ou sentem, nem nas conversas.
- Objetos têm identidade própria; dá para guardar coisas dentro de outras, emprestar, devolver e destruir, e o que foi destruído não volta.
- Quem está presente não lê pensamento: só sabe o que dava para perceber.
- A obra pode gravar capítulos e salvamentos em arquivos (Node) ou no IndexedDB (navegador).

## v4.1 · Correções do núcleo (especificação mestra v6, incremento 1)

- O núcleo semântico virou autoridade: um acontecimento impossível (morto que anda, cura de quem não está ferido) não entra na história; operador desconhecido dá erro claro; exceções do universo (um morto-vivo que anda) são declaradas e ficam registradas.
- Numa mesma jogada, cada ação enxerga o efeito da anterior; o que um personagem carrega vai com ele; desmentir para um não muda a crença do outro; o histórico não pode ser alterado por fora.
- Promessas e prazos não somem da memória com o tempo; recuperar entre 150 mil lembranças não trava; obras paginadas salvam e retomam; sem teto de 1.000 capítulos.
- O grafo de tarefas da especificação v6 está em `docs/desenvolvimento/`.

## v4.0 · Motor universal (Fase 8 da especificação v4)

- **Universos em pacote.** O conteúdo de cada universo mora em `universos/<id>/` (dez arquivos JSON). O motor confere o pacote e diz exatamente o que falta. Dá para carregar um pacote seu no site.
- **Um segundo universo, original:** Ilhas de Sal. O piloto continua saindo igual, palavra por palavra.
- **Multiverso.** O protagonista atravessa para outro universo levando quem é, o que sabe, o que sente e os poderes. Cada poder passa pelas regras do mundo novo: funciona, enfraquece, muda ou não funciona, e o texto conta isso.
- **Cânone.** Os eventos canônicos do pacote são conferidos; dá para pedir mais ou menos fidelidade.
- **Aprende com você.** Marque frases com 👍 ou 👎 e corrija trechos. Com evidência suficiente, o motor deixa de usar a construção de que você não gosta e aplica as suas correções. A nota interna dele não ensina nada sozinha.
- **Ideias.** Combinações novas de quem, o quê, onde e com que obstáculo, sempre dentro das regras do mundo.
- **Obras longas e transparentes.** Limites configuráveis, capítulos antigos fora da memória, salvamento periódico, geração em segundo plano, tempo por fase, por que cada frase candidata foi recusada e o rastreio de qualquer frase até o acontecimento e a causa.

## v3.5 · Crítica e autorrevisão (Fase 7 da especificação v4)

- **24 críticos.** Cada problema encontrado diz o que é, onde está, por que importa, como corrigir e quanto pesa.
- **Erros que não se negociam.** Personagem morto agindo, tempo voltando, segredo revelado antes da hora, erro de gênero e número: a nota não passa de 60. Na geração, os dois primeiros são barrados.
- **Nota em 9 dimensões,** cada uma com os motivos. Texto mais longo não dilui erro, e palavra rebuscada não ganha ponto.
- **Revisão em passagens.** Antes de fechar o capítulo, o motor corrige a gramática, corta repetições, troca pronome ambíguo pelo nome e dá resposta a pergunta esquecida. Cada edição é conferida e desfeita se piorar.
- **Calibração.** A nota foi testada contra textos estragados de propósito (embaralhado, com erro de concordância, duplicado, inchado, rebuscado) e nunca prefere o estragado. O avaliador antigo preferia o texto embaralhado e o rebuscado.
- **Resultado:** erros de gramática por mil palavras de 0,345 para 0,007, perguntas respondidas de 93% para 99%, nota de 87,3 para 87,9.
- No site, o painel "Crítica e revisão" mostra as dimensões com os motivos e critica um trecho seu.

## v3.4 · Linguagem (Fase 6 da especificação v4)

- **Conversa com estado.** As falas saem de um gerenciador de conversa com 22 atos de fala. Uma pergunta é respondida, recusada, desviada ou interrompida (92% respondidas, antes 76%). Acusação, ordem, consolo e ameaça têm resposta e consequência.
- **Voz própria.** Cada personagem tem formalidade, forma de tratar cada interlocutor, jeito de argumentar, reação sob pressão e expressões recorrentes com intervalo. Quem esconde o que sente se trai num gesto.
- **Conectivos com motivo.** Um conectivo só entra quando a relação entre as frases existe. Frases com o mesmo sujeito se juntam com elipse ("Gojo pegou a xícara e olhou para a janela").
- **Referências.** Sujeito oculto quando o assunto continua, nome no lugar de pronome ambíguo, apelido sem excesso.
- **Repetição de sentido.** Repetir o mesmo sentido em frases próximas é barrado, mesmo com outras palavras.
- **Gramática e morfologia.** Morfologia completa do português do Brasil (com conjugador no site) e uma gramática com traços que monta parte das ações.
- **Ponto de vista.** Só entra o que o focalizador pode saber, e o pensamento dele aparece em três formas.
- **Resultado:** nota média de 83,4 para 87,3 e nenhum capítulo abaixo de 80 (antes 15 de 80).
- **Opcional:** um modelo de linguagem de trigramas (contagens de corpora do português), treinável com um texto seu. É experimental: nas medições, baixou a nota.

## v3.3 · Inteligência narrativa (Fase 5 da especificação v4)

- **Ritmo.** Um diretor mede o ritmo de cada capítulo (14 dimensões) e puxa o arco seguinte para a curva da obra, sem repetir o mesmo padrão.
- **Ordem das cenas.** Fora do roteiro escrito, a ordem sai de um plano hierárquico com busca em feixe: ameaça antes da luta, cura depois dela, decisão no fim, clímax no meio. Ela é refeita se algo muda no meio do capítulo.
- **Contrato de cena.** Cada cena diz o que pretende transformar, e o motor confere se transformou.
- **Nada fica esquecido.** Promessas, pistas, personagens apresentados, prenúncios e segredos têm prazo. Quando vão vencer, viram cena; se não der, viram uma lembrança no texto.
- **Mistérios.** Um mistério só se revela depois das pistas, e as suspeitas erradas do protagonista também aparecem.
- **Causas e consequências.**
  - O grafo causal separa causa, motivação, condição, consequência e explicação de simples correlação e coincidência.
  - As consequências se propagam em cascata, com limite (exemplo: o poder foi visto → alguém passa a investigar → o oponente se adapta).
- **Onde ver:**
  - painel **Inteligência narrativa** no site, com a pergunta "por quê?";
  - na API: `obra.narrativa` e `obra.narrativaAPI`;
  - `criarNarrativa`, `buscarOrdem`, `criarGrafoCausal`, `criarCascata`.

## v3.2 · Agentes (Fase 4 da especificação v4)

- **Cada personagem tem vida própria.** Tem personalidade (18 traços), necessidades (8 tipos), objetivos e um plano achado por busca (GOAP com A*). Entre um capítulo e outro, o mundo anda fora de cena.
- **O que vira texto:**
  - a interferência que um opositor de fato executou;
  - o que um aliado andou fazendo enquanto o protagonista não via;
  - um dilema que a simulação criou.
- **A personalidade pesa:** no custo de cada ação, na escolha do objetivo, em quanto o personagem insiste antes de desistir, em como ele reage a uma pergunta e no tamanho das mudanças de relação.
- **Teoria da mente** em 2 níveis: quem crê que alguém sabe ou não sabe algo, e quem suspeita de um engano.
- **Relações** em 18 dimensões, direcionais e com a causa de cada mudança.
- **Aprendizado:** hábitos, traumas e sua superação, especialização, transmissão de conhecimento e desistência.
- **Onde ver:**
  - painel **Agentes** no site, com "planejar agora";
  - na API: `obra.agentes` e `obra.agentesAPI`;
  - `criarAgentes`, `planejarGOAP`, `personalidadeDe`, `ACOES_AGENTE`.

## v3.1 · Memória (Fase 3 da especificação v4)

- **Memória por personagem.** Cada personagem guarda os episódios que viveu, e quem estava junto guarda uma cópia. A memória tem camadas: trabalho, curto prazo, episódica, semântica, procedural, emocional, relacional, prospectiva, narrativa, discursiva e permanente.
- **Lembrança por relevância.** A lembrança de uma cena é buscada pelo assunto (BM25), pela importância, pela emoção, pelo contexto (lugar e companhia), pela recência e pelo que ficou pendente.
- **Esquecer não apaga.** Episódios antigos e pouco importantes são arquivados, e o personagem pode esquecê-los. O mundo continua guardando o fato.
- **Resumo por capítulo.** Cada capítulo ganha um resumo estruturado e pesquisável, ligado aos IDs dos eventos.
- **O que cada um sabe.** Para cada fato aparecem a fonte, o método, a confiança e se é crença falsa ou já refutada.
- **Salvar e retomar.** No site, a obra parada ou terminada fica salva no navegador (IndexedDB). Dá para retomar de onde parou, exportar e importar JSON. A retomada é determinística e confere o hash de cada capítulo.
- **API:**
  - `obra.memoria` e `obra.memoriaAPI` (`recuperar`, `lembrancaPara`, `buscarResumos`, `conhecimento`, `camadas`);
  - `salvarObra`, `validarSalvo`, `retomarObra(salvo, gerarObra)`.

## v3.0 · Núcleo semântico (Fase 2 da especificação v4)

`engine/src/nucleo.js`, ligado ao gerador.

**Entidades e eventos**
- Personagens, lugares, objetos (cada um no seu lugar) e objetivos têm **ID estável**, separado do nome.
- Cada acontecimento vira um **evento declarativo**: tipo, agente, papéis, lugar, instante, pré-condições, efeitos, causas, testemunhas e intenção.
- O **histórico só cresce** e é imutável. O estado (quem tem o quê, onde cada um está, quem sabe ou acredita no quê, relações, objetivos) é **reconstruído** a partir dele até qualquer ponto, com snapshots periódicos.
- Os eventos de uma frase candidata só valem se a frase for aceita.

**Regras**
- Cada ação tem pré-condições e efeitos declarados. Morto não age; cura sem ferida não acontece. Nesses casos a frase é rejeitada.
- Pegar um objeto que está com outro vira aviso registrado.

**Inferência**
- Testemunhas passam a saber do que viram.
- Refutar uma mentira derruba a crença que dependia dela.
- Quem morre deixa de possuir.
- Quem sai de um lugar deixa ali o que tinha pegado.

**Grafo e consultas**
- O grafo de conhecimento guarda relações com origem, início, fim, confiança e quem conhece.
- Consultas aceitas: "quem tem a xícara?", "quem sabe do Infinito?", "onde estava Gojo no capítulo 2?", "objetivos de Gojo", "histórico de Shoko", "por que …" (a cadeia de causas).
- Estão no painel **Núcleo semântico** do site e em `consultarNucleo(obra.nucleoAPI, pergunta)`.

**Medidas**
- O texto gerado é idêntico com e sem núcleo, e a nota não muda.
- Custo de tempo: cerca de +3%.

**Limites**
- O texto ainda não nasce do evento. O evento registra o que a frase narra; inverter isso é a Fase 6.
- Faltam a hierarquia espacial com distâncias e a separação entre a ordem narrada e a ordem cronológica.
- Cerca de 2,5 avisos de posse por capítulo continuam sem prevenção.

## v2.6 · Estabilização do núcleo (Fase 1 da especificação v4)

Especificação em `docs/ESPECIFICACAO_MOTOR_NARRATIVO_V4.md`. Auditoria, arquitetura, roadmap e limites ficam em `docs/`.

**Correções confirmadas no código**
- **Obras independentes:** obras geradas ao mesmo tempo não interferem mais. O estado de posse e de mundo saiu do módulo `prosa.js` e passou para cada instância.
- **Transação da frase:** o que uma frase candidata mexe no mundo vai para um diário. Frase aceita confirma o diário; frase rejeitada o desfaz.
- **Modo leve:** gera o mesmo texto e as mesmas estatísticas do modo normal.
- **Sem enchimento:** os laços que aceitavam qualquer frase para bater a meta de palavras saíram. Capítulo curto ganha uma cena com objetivo.
- **Gramática na origem:**
  - "a mansão … vazia";
  - "o reflexo … mais fraco";
  - "prometeu a Yaga …" no lugar de "(a Yaga)";
  - "tortos de tanto uso" no lugar de "tortos de tantos usos".
- **Diálogo:** uma pergunta recebe resposta, recusa ou desvio. Uma fala que só repete a anterior é rejeitada.
- **Críticos** (`criticos.js`): verificam concordância, diálogo e descrição. Cada ocorrência vem estruturada, com código, severidade, evidência, motivo e correção. Eles rejeitam a frase no gerador e descontam na nota.
- **Nota mais honesta:** um erro grave impõe teto à nota. O texto ruim da auditoria caiu de 70,8 para 10,8.

**Antes × depois** (4 sementes × 10 capítulos, mesmo avaliador novo nas duas versões)

| Medida | v2.5 | v2.6 |
|---|---|---|
| Nota | 63,27 | 83,39 |
| Capítulos abaixo de 80 | 40 de 40 | 6 de 40 |
| Erro de concordância, por mil palavras | 0,063 | 0 |
| Elemento repetido na frase, por mil palavras | 1,09 | 0,005 |
| Eco no diálogo, por mil palavras | 0,32 | 0 |
| Pergunta sem resposta, por mil palavras | 0,63 | 0,35 |

Pelo avaliador antigo, a nota foi de 86,25 para 87,56. Os 168 testes passam.

**Não feito nesta versão:** as fases 2 a 8 da especificação, a separação do Jujutsu do núcleo e a divisão de `obra.js`. Ver `docs/ROADMAP.md`.

## v2.5 · Léxico combinatório; objetivos, oposição e ponto de vista

**Com quem cada palavra se combina** (`lexico/combinacoes.txt`, `engine/src/combinacoes.js`)

Para cada palavra, o motor guarda com quais outras ela se combina. As combinações são separadas por:
- relação: sujeito, objeto, objeto indireto, preposição (por, com, em, de, para…), qualidade (adjetivo), advérbio, verbo de ligação + adjetivo, auxiliar + gerúndio, coordenação;
- forma, ou seja, a conjugação: infinitivo, gerúndio, particípio, presente, perfeito, imperfeito, subjuntivo…;
- classe da palavra (andar verbo × o andar substantivo);
- sentido do parceiro (pessoa, lugar, animal, objeto, tempo…).

Cada combinação traz frequência e peso (logDice, que mede o quanto ela é típica e não só frequente). Traz também:
- **papel temático**, como agente, paciente, trajeto, destino, origem, lugar, companhia, instrumento, meio, tempo, modo;
- **intenção implícita**: andar com alguém indica vínculo; andar atrás, busca ou perseguição; andar triste, um estado prolongado;
- **efeito no mundo**: verbo de movimento + destino muda a posição; dar a alguém muda o dono.

A ramificação por forma mostra o que muda com a conjugação. No gerúndio, por exemplo, "andar" aparece com auxiliar 35% das vezes, contra 6% no geral. Palavras nunca vistas herdam as combinações típicas do seu sentido ou da sua classe.

**Fontes.** Só contagens; nenhum texto é copiado.
- Treebanks Universal Dependencies do português do Brasil: GSD, Porttinari, PetroGold, PUD, DANTEStocks e Bosque (só as frases da Folha). São 77 mil frases e 1,57 milhão de palavras, com relações anotadas à mão. Licenças CC BY-SA 4.0 e CC BY 4.0.
- Obra completa de Machado de Assis (domínio público, corpus `machado` do NLTK): 2,34 milhões de palavras, lidas em janela, com classe e tempo vindos do léxico do motor.
- O CINTIL (licença NC-ND, português de Portugal) ficou de fora.

Resultado: 18.205 palavras com combinações observadas, 269.702 pares e 135 classes de sentido para herança. Para refazer: `node tools/construir-combinacoes.mjs <pasta UD> <pasta machado>`.

**API:**
- `combinacoesDe(palavra)`;
- `explicarCombinacao('andar com', 'irmã')`, que responde companhia e vínculo;
- `sugerirCombinacao(palavra, relação, {sentido})`;
- `plausibilidade(texto)`;
- `papelTematico`.

No site, a consulta da Biblioteca de palavras mostra as combinações. O arquivo é baixado na primeira consulta.

**Objetivos, oposição e POV** (`engine/src/metas.js`)
- **Peso do objetivo:** valor × durabilidade (cena 1, arco 2, livro 3) + urgência do prazo + aposta.
- **Aposta:** o que se perde se falhar, dita antes da tentativa. Só aparece nas cenas que pesam: a cena central, uma oposição ativa ou um objetivo de peso alto.
- **Prazo:** quando está perto, vira pressão no texto.
- **Obstáculos:** são contados como passivos (sem vontade) ou como oposição ativa, com dono.
- **Papéis de oposição:** vilão, tenente, mercenário, capanga, rival, aliado ambíguo. Cada um tem objetivo próprio e interfere indiretamente: manda gente vigiar, corta apoio no conselho, espalha boato, deixa armadilha. A interferência fica registrada e torna a próxima cena mais difícil.
- **Ponto de vista:** cada frase tem POV (o protagonista, ou o personagem da cena paralela).
- **No site:** painel "Objetivos, oposição e ponto de vista".
- **Para A/B:** o experimento `{ semMetas: true }` desliga essas mudanças.

**Limites honestos**
- Não dá para registrar "todas as combinações possíveis" de todas as palavras. O banco tem o que os corpora mostram (por volta de 18 mil palavras observadas), e as outras herdam pelo sentido ou pela classe.
- O sentido do parceiro vem do WordNet e é grosso.
- A plausibilidade é conservadora: ela quase não acusa combinações estranhas, para não acusar as boas. Na história gerada, aparecem 8 suspeitas em 4.051 pares, e algumas são falsas ("seguia sem pressa").
- Por isso o gerador não usa o banco como filtro.
- A janela usada no Machado erra às vezes (sujeito invertido lido como objeto). A ortografia do século XIX aparece em algumas formas ("idéia").

## v2.4 · A rede narrativa: a camada 1 dentro do gerador

Até a v2.3, o gerador marcava cada frase com a **função do narrador** (representar, interiorizar, expor…), mas as **operações da camada 1** (estabelecimento, perturbação, direcionamento, oposição, revelação, seleção, resolução, consequência…) só eram reconhecidas depois, pelo leitor. As camadas funcionavam, mas não partilhavam uma estrutura comum.

**O átomo comum.** Cada frase passa a carregar a operação que realiza (`f.op`, como `N6.escolha` ou `N8.custo`) além da função do narrador. O cenário (`descricao`) fica sem operação: é satélite.

**A pergunta é o fio** (`engine/src/rede.js`). Toda cena com objetivo abre uma pergunta. A ordem é:
1. a perturbação abre a pergunta;
2. o direcionamento a persegue;
3. a oposição tensiona;
4. a **seleção** mostra as duas vias e diz qual foi descartada;
5. a resolução fecha a pergunta;
6. a **consequência** deixa algo para trás:
   - recompensa: sobe o respeito de quem estava junto;
   - custo: gasta energia;
   - pendência: vira uma pergunta com prazo.

Depois, a pendência volta. Ou se resolve numa cena do mesmo tipo que dá certo, ou é abandonada no prazo (dissolução). Quando a escolha deu errado, a via descartada pode aparecer como arrependimento.

**Luta e revelação.** Na luta, o texto diz quando a vantagem muda de lado. Uma revelação (uma fala que revela ou uma mentira descoberta) deixa reação em quem soube.

**Saída e site.** A saída ganha o bloco `rede`, com:
- operações por tipo;
- a matriz operação × função do narrador;
- as perguntas (abertas, fechadas, pendentes, resolvidas, abandonadas) e o estado de cada capítulo;
- seleções e consequências.

O site ganha o painel **Rede narrativa**. O experimento `{ semRede: true }` desliga tudo isso para A/B.

| Medida (leitor de camadas, 8 capítulos) | semente p: antes → depois | semente gojo: antes → depois |
|---|---|---|
| Cenas com seleção | 35% → 58% | 36% → 60% |
| Cenas com consequência | 35% → 47% | 31% → 42% |
| Seleção entre as operações | 2,3% → 4,0% | 2,2% → 4,2% |
| Pagamentos cumpridos | 51% → 59% | 53% → 50% |
| Cenas sem virada | 39 → 33 | 30 → 41 |
| Acordo plano × leitura (operação planejada = lida) | — → 34% | 27% → 35% |

Notas da prosa:
- 30 capítulos: gojo 85,12 → 85,85 (de 3 capítulos abaixo de 80 para 0); p 85,60 → 85,76 (0 abaixo de 80).
- 120 capítulos (semente p): 84,64 → 84,99 (de 5 capítulos abaixo de 80 para 3).

**Limites honestos**
- O leitor ainda não reconhece a maioria das resoluções do gerador como resolução: o acordo entre plano e leitura fica em ~35%.
- Na semente gojo, as cenas sem virada subiram e as perturbações resolvidas na mesma cena caíram. O efeito é misto e precisa de mais trabalho.
- Ainda não feitos:
  - peso das funções do narrador pela fase do arco (F6);
  - ritmo de frase curta no auge da luta (L4);
  - plano de informação e jogo limpo de pistas (I1, I3, I4);
  - subtexto (H3).

## v2.3 · Continuidade, coerência e exceções para toda regra

**O que o diagnóstico mediu antes** (20 capítulos, semente p):
- em 17% das transições a hora voltava sem o texto avisar ("Bem cedo" depois da noite);
- 12 falas eram de personagens que não estavam na cena;
- o conhecimento só barrava falas;
- coisas plantadas nunca voltavam;
- todos os bloqueios eram absolutos, sem exceção.

**O que mudou.**
- **Relógio da história** (`engine/src/tempo.js`):
  - guarda dia, momento do dia e estação;
  - a transição de cena é escolhida pelo relógio, e o tempo só volta se a frase disser que o dia virou;
  - viajar para longe gasta tempo, e os resumos ("Durante aquela semana") avançam os dias;
  - o ferimento cura em cinco dias.
- **Presença:**
  - quem fala ou age precisa estar na cena, e quando falta a chegada é narrada antes (reparo em vez de bloqueio);
  - a própria cena traz quem ela implica: o treino traz o mestre, a luta traz o inimigo.
- **Testemunhas e "como soube":** quem estava presente viu; quem ouviu, ouviu de alguém; tudo com dia registrado.
- **Consequências marcadas:** uma mágoa grande volta dias depois como cobrança.
- **Mentiras:** alguém mente com confiança e a verdade aparece capítulos depois. Com o narrador onisciente, o leitor sabe na hora (ironia dramática); com o limitado, descobre junto com o personagem.
- **Focalização:** o narrador limitado não conta a ferida de um estranho nem o que só o narrador saberia.
- **Preparação e pagamento:** o que é plantado volta para ser usado (a arma de Tchekhov) e melhora a chance do próximo desfecho. Há limite de acaso por capítulo, prenúncio antes de confronto e perguntas "por que X?" e "quando foi X?" ao mundo.
- **Exceções** (`seres.js`):
  - toda regra padrão aceita exceção, e a mais específica vence: indivíduo, depois condição passageira, depois gênero;
  - a subclasse também é exceção: o pinguim é ave e não voa;
  - regra estrita (morto não age) só cede a exceção estrita, como no terror;
  - cada exceção se justifica no texto antes de valer ("os Seis Olhos não precisavam de luz"), tem custo (a adrenalina deixa o ferido correr uma vez e tira 15 de saúde) e gasta orçamento (3 a cada 10 capítulos);
  - imunidades (o fogo não queima o dragão) e efeitos com duração que se acumulam até um teto (veneno: −2 por cena).
- **Gêneros:** realista, fantasia, fábula, terror e ficção científica afrouxam regras diferentes, tanto na geração quanto no leitor. O leitor também aceita personificação como estilo e não avisa quando a exceção está explicada no próprio texto (magia, encanto, sonho).
- **Palavras fora de época:** num universo medieval, celular e carro são barrados.

**Medidas.**

| Medida | antes | v2.3 |
|---|---|---|
| Transição com a hora voltando sem aviso (20 caps, semente p) | 14 | 1 |
| Transição com a hora voltando sem aviso (semente gojo) | — | 0 |
| Fala de quem não estava na cena (semente p) | 14 | 3 |
| Fala de quem não estava na cena (semente gojo) | — | 0 |
| Nota, 30 caps, semente gojo | 84,81 | 85,12 |
| Nota, 30 caps, semente p | 85,16 | 85,60 |
| Nota, 120 caps, semente p | 84,67 | 84,64 (5 abaixo de 80) |

Em 20 capítulos houve cerca de 30 chegadas narradas, 20 a 40 transições corrigidas pelo relógio, cerca de 20 coisas plantadas que voltaram, cobranças, mentiras descobertas e curas pelo tempo. 157 testes passam.

**Limites honestos.**
- Só cerca de 21% do que é plantado volta: o limiar de "plantado" ainda é largo.
- A história anda rápido no relógio, uns 200 dias em 20 capítulos, porque é o que as próprias frases dizem.
- O apelido ainda não depende de quem fala, e os pronomes não seguem a classe.
- A releitura cruzada entre o mundo do texto e o mundo do gerador é parcial: só o leitor de comportamentos.
- O piloto quase não usa exceções (o ferido raramente luta). Elas estão testadas e aparecem com os Seis Olhos no escuro.
