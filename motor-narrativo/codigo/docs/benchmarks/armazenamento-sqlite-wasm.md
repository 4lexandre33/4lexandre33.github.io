# Avaliação: SQLite WASM como base persistente (P02-B-02) — v4.10

Medido em 2026-12-14. Mesmo conjunto nas três bases: 5.000 registros JSON de ≈ 850 bytes (o tamanho típico de um
episódio de memória ou página de histórico) e 500 leituras por chave em ordem embaralhada.

| Base | Onde roda | Escrita de 5.000 | 500 leituras | Leitura síncrona | Tamanho | Observação |
|---|---|---|---|---|---|---|
| IndexedDB | Chrome (headless), aba | 407 ms (uma transação) | 99 ms | não (promessas) | — | só assíncrono: não serve para o que a geração lê no meio de uma frase |
| SQLite WASM (sql.js 1.x) | Chrome (headless), aba | 319 ms (transação) + 45 ms para carregar o WASM | 15 ms | sim | 5,1 MB exportados | o banco inteiro vive na memória do WASM; persistir = exportar o arquivo inteiro a cada gravação; +750 KB de download (JS + WASM) |
| Frio só de acréscimo (`frio.js`, arquivo) | Node | 46 ms | 3 ms | sim | 4,2 MB | o mesmo formato roda no navegador sobre OPFS (Worker) |

Comandos: página de teste com `sql.js` e IndexedDB aberta pelo Chrome do `testar-site` (puppeteer) e
`criarFrio(await baseArquivo(...))` no Node, os dois com o gerador de registros acima.

## Decisão

Não adotar SQLite WASM agora. O que o motor precisa da base persistente é (1) leitura síncrona durante a geração e
(2) consumo de RAM que não cresce com a obra. O sql.js dá (1), mas guarda o banco inteiro na memória do WASM, o que
anula (2) — exatamente o problema do BUG-031. A versão oficial do SQLite com OPFS ("opfs-sahpool") resolveria (2), mas
exige Worker com cabeçalhos COOP/COEP que o GitHub Pages não envia, além do download de ≈ 1 MB. O frio só de acréscimo
já dá (1) e (2) com escrita 7× e leitura 5× mais rápidas que o sql.js, sem dependência. IndexedDB continua como lugar das
páginas arquivadas e dos salvos (acesso assíncrono, fora do caminho da geração).

Reavaliar se surgir necessidade de consultas (filtros, junções) sobre o que está fora da RAM — aí um banco com SQL
passa a pagar o custo.
