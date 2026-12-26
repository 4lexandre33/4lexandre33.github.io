# Manual do desenvolvedor · Motor narrativo

Para quem vai **mudar o motor**. Leia antes o `CLAUDE.md` da raiz: estão lá as regras que valem sempre.

## Instalação limpa

1. `npm ci`
2. `node exemplos/exemplo-offline.mjs`

O exemplo roda sem rede. A prova automática está em `node tools/mn/instalacao-limpa.mjs`, com o registro em `docs/desenvolvimento/INSTALACAO_LIMPA.json`.

## Mapa do código

| área | onde |
|---|---|
| obra (preparo, capítulo, fecho) | `engine/src/obra*.js`, `obra-capitulo-0*.js` |
| núcleo de eventos, diário, frio | `nucleo.js`, `armazenamento.js`, `frio*.js` |
| agentes, memória, emoções, leitor | `agentes*.js`, `memoria.js`, `emocoes-multitemporais.js`, `leitor-informacional.js` |
| linguagem (discurso, diálogo, gramática) | `discurso.js`, `dialogo.js`, `gramatica.js`, `lexico*.js` |
| programa MN (exportações) | `engine/src/index-mn.js` (o `index.js` reexporta) |
| ferramentas do programa | `tools/mn/*.mjs` |
| grafo de tarefas | `tools/desenvolvimento/` (`definicao-mn.mjs`, `construir-grafo.mjs`, `atualizar-tarefa.mjs`) |

## Regras que quebram build ou regressão se esquecidas

- **Estado mutável:** nada no nível do módulo. O estado de uma obra vive em `gerarObra`.
- **Arquivos novos em `engine/src`:** confira antes que o nome não existe. Cada arquivo tem no máximo 60 KB.
- **Comentários:** `//` só no fim da linha; no meio, `/* */`.
- **Módulo só de Node:** nada de `import 'node:…'` estático nem `import.meta` no topo.
- **Exportações:** as novas vão em `index-mn.js`. Confira duplicadas lendo `index.js` e `index-mn.js` juntos.
- **Mudança de texto gerado:** A/B "melhorar sem piorar", com o mesmo avaliador e as mesmas sementes.
- **Hashes do piloto:** só mudam com A/B documentado. Os de controle estão na matriz de regressões.

## Rotina de uma versão

1. Teste com o nome exato do aceite.
2. `node tools/mn/atualizar-contratos.mjs`.
3. Marque a tarefa: `node tools/desenvolvimento/atualizar-tarefa.mjs <id> concluida "<arquivo › teste>"`.
4. Regenere o grafo: `construir-grafo`, `calcular-progresso`, relatórios e página.
5. `npm run build && npm run build:site && node tools/testar-site.mjs`. Precisa dar 3 de 3 "IDÊNTICA".
6. Suíte completa: `npx vitest run`, cerca de 55 minutos.
7. Documentação: `docs/desenvolvimento/PROGRESSO.md`, `DECISOES_ARQUITETURAIS.md`, `README.md`, `docs/PROGRESSO.md`.

## Medições e ensaios

| tarefa | ferramenta |
|---|---|
| custo por capítulo em obras longas | `tools/mn/medir-l07.mjs` (várias execuções; vale a mediana) |
| projeção de custo | `tools/mn/projetar-custo.mjs` e `tools/mn/escala-parcial.mjs` |
| homologação integral retomável | `tools/mn/homologar-integral.mjs --supervisor` |
| 100 mil passos de estado | `tools/mn/cem-mil-estado.mjs` |
| matriz final e de regressões | `tools/mn/matriz-final.mjs`, `tools/mn/matriz-regressoes.mjs` |

## Compatibilidade

- **Salvos antigos:** continuam legíveis.
- **Formato persistido:** quando muda, sobe `VERSAO_CHECKPOINT`, migra ou recusa com mensagem clara.
- **Experimentos removidos:** estão em `EXPERIMENTOS_REMOVIDOS` (`opcoes-ambiente.js`), com o substituto. Pedidos antigos são ignorados com aviso.
