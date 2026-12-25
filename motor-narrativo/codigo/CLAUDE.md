# Motor narrativo — orientações para quem desenvolve

- Especificação completa: `docs/ESPECIFICACAO_MOTOR_NARRATIVO_V4.md`. Estado e decisões: `docs/PROGRESSO.md`, `docs/ROADMAP.md`, `docs/AUDITORIA_TECNICA.md`, `docs/LIMITACOES_CONHECIDAS.md`, `docs/ARQUITETURA_ATUAL.md`.
- Testes: `npx vitest run`. Site: `npm run build:site` e depois `npm run testar:site` (o erro ERR_TUNNEL no sandbox é esperado).
- Toda mudança passa por A/B antes × depois com as mesmas sementes. O critério é melhorar sem piorar. Use o mesmo avaliador nos dois lados.
- Nada de estado mutável no nível do módulo: o estado de uma obra vive dentro de `gerarObra`/`criarProsa`/`criarMundo`.
- Frase candidata: o que ela mexe no mundo passa por `registrarDesfazer`. Ao ser aceita, confirma; ao ser rejeitada, desfaz.
- O texto dos bancos e catálogos é escrito com palavras próprias. Dados de corpora entram só como contagens.
- Conteúdo de universo mora em `universos/<id>/*.json`; depois de editar, rode `npm run pacotes` (gera `engine/src/dados/pacotes.js`). O piloto deve continuar saindo igual (compare os hashes de `observabilidade.hashes`).
- Antes de criar um arquivo novo em `engine/src`, confira que o nome não existe (`ls engine/src/<nome>.js`): na v5.51 um módulo do legado foi sobrescrito por engano e restaurado da cópia publicada. Comentário `//` só no fim de linha; no meio, use `/* */`.
- **Programa MN em execução** (desde 2026-12-24; fonte em `docs/desenvolvimento/fontes/`, importador `tools/desenvolvimento/definicao-mn.mjs`). As tarefas `MN-*` têm o aceite do prompt; tarefas novas ou vínculos entram em `definicao-mn.mjs` e o grafo é regenerado com `construir-grafo.mjs`. O legado (especificação mestra v6) está concluído.
- **Especificação mestra v6 (concluída).** Antes de trabalhar: leia `docs/desenvolvimento/PROGRESSO.md`, rode `node tools/desenvolvimento/listar-tarefas-prontas.mjs` e `node tools/desenvolvimento/validar-grafo.mjs`. Ao terminar uma tarefa: teste, depois `node tools/desenvolvimento/atualizar-tarefa.mjs <id> <estado> "<arquivo de teste> › <nome do teste>"`, e regenere relatórios (`gerar-relatorios.mjs`, `gerar-grafo-visual.mjs`, `gerar-pagina-grafo.mjs`, `calcular-progresso.mjs`). Subtarefas novas entram em `tools/desenvolvimento/decomposicao.mjs` e o grafo é regenerado com `construir-grafo.mjs` (preserva estados e evidências). Defeito ainda aberto fica como `it.fails` em `tests/adversariais/`.


- Módulo só de Node exportado por engine/src/index.js: nada de `import 'node:...'` estático nem `import.meta` no topo do arquivo (o pacote do navegador quebra no carregamento). Use `const nodeMod = (m) => import('node:' + m)` e calcule `import.meta.url` dentro da função. Sempre rodar `npm run build && npm run build:site && node tools/testar-site.mjs` (3 IDÊNTICA) antes de copiar para o Pages — na v5.54 um commit foi ao Pages com o site quebrado por isso e foi corrigido no commit seguinte.
