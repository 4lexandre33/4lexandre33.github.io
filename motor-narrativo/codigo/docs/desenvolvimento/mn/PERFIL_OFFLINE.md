# Perfil offline em CPU (MN-L01)

O motor gera, valida e recupera obras só com CPU, RAM e disco. Durante a geração não usa rede, GPU, WebGPU, CUDA, conta, credencial, API, telemetria nem pesos de modelos externos.

## Entradas de execução

| Entrada | Como chamar | Destino do texto |
|---|---|---|
| CLI | `node tools/gerar.mjs --saida <pasta> [--universo … \| --pacote arquivo.json] [--capitulos N] [--palavras N] [--semente s] [--limites JSON]` | um arquivo por capítulo e `manifesto.json` na pasta |
| API síncrona | `escreverObra(opcoes)` e `gerarObra(opcoes)` em `engine/src/index.js` | o chamador; com `limites.capitulosEmMemoria` exige `arquivar`, `armazenamento` ou `efemero: true` (MN-B01) |
| API em lotes | `gerarLote(opcoes, { tamanho, armazenamento, … })` | o armazenamento; falha de escrita rejeita o lote (MN-B02) |
| Site | `site/index.html` (gerado por `npm run build:site`) | navegador (IndexedDB/OPFS); unificação de opções pendente em MN-B10 e MN-L02 |
| Userscript | `dist/motor-narrativo.user.js` | análise de texto nas páginas do Spirit e do AO3; não gera obras |

## Como é conferido

`tests/mn/fase-l.test.js › MN-L01` roda a CLI num processo com `--import tools/mn/sem-rede.mjs`, que faz lançar erro qualquer chamada de `net`, `tls`, `http`, `https`, `dns`, `fetch`, `WebSocket` ou subprocesso, e oculta `navigator.gpu`. O ambiente do processo não leva variáveis além de `PATH`. O teste também varre `engine/src` em busca de APIs de rede e de arquivos de pesos (`.onnx`, `.gguf`, `.safetensors`, `.pt`).

O modelo estatístico de linguagem opcional (`opcoes.modeloLinguagem`) é local e pode faltar: a execução completa e testada não depende dele.
