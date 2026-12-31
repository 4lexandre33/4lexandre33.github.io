# Inventário das bases de conhecimento (KB-A)

Gerado por `tools/desenvolvimento/inventario-bases.mjs` em 2026-12-31. Total: 25.1 MB.

| Arquivo | Tamanho | Linhas | Origem | Licença | Função | Usada no motor por |
|---|---|---|---|---|---|---|
| `lexico/afixos.txt` | 588 KB | 27274 | VERO + dicionário de Portugal (UMinho) | LGPLv3/MPL e GPL/LGPL/MPL | regras de flexão e derivação (reconhecer e gerar formas) | engine/src/lexico-grande.js |
| `lexico/combinacoes.txt` | 14.1 MB | 102901 | UD Portuguese (GSD, Porttinari, PetroGold, PUD, Bosque-Folha) + Machado de Assis (NLTK) — só contagens | CC BY-SA 4.0 / CC BY 4.0; domínio público | combinações sintáticas observadas (verbo-objeto, nome-adjetivo…) | engine/src/combinacoes.js, engine/src/valencia.js, engine/src/dados/colocacoes.js, engine/src/dados/valencias-2.js, engine/src/dados/valencias.js |
| `lexico/formas.txt` | 0 KB | 1 | gerado por tools/contar-formas.py | derivado das bases acima | total de formas reconhecidas (número) | **não usada pelo motor** |
| `lexico/lexico.txt` | 3.7 MB | 332694 | VERO (Hunspell pt-BR) + dicionário de Portugal (UMinho) + OpenWordNet-PT | CC BY-SA 4.0 (combinação; verbetes também LGPLv3/MPL) | classe gramatical, sentido, lugar no catálogo do mundo, gênero | engine/src/lexico-grande.js |
| `lexico/ngramas.txt` | 4.3 MB | 265201 | UD Portuguese + Machado de Assis — só contagens | CC BY-SA 4.0 / CC BY 4.0; domínio público | modelo de trigramas com Kneser-Ney (naturalidade, modelo opcional do site) | engine/src/ngramas-kn.js, engine/src/semantica.js |
| `lexico/relacoes.txt` | 2.1 MB | 70314 | OpenWordNet-PT + antônimos do WordNet de Princeton | CC BY-SA 4.0 / WordNet License | sinônimos, antônimos, hiperônimos, partes, causa (recuperação e desambiguação) | engine/src/kb-conceitos.js, engine/src/lexico-grande.js, engine/src/recuperacao-hibrida.js |
| `engine/src/dados/atributos.js` | 9 KB | 74 | escrito para o motor (P18-I-01; cada dimensão provada por ablação em engine/src/atributos.js) | próprio | registro de atributos do agente em dez famílias, com efeito causal declarado | engine/src/agentes-fabrica-funcoes-02.js, engine/src/atributos.js, engine/src/autoridade.js, engine/src/entidades.js, engine/src/ficha.js, engine/src/index.js, engine/src/mundo.js, engine/src/obra-base.js, engine/src/obra-fecho-01.js, engine/src/obra.js, engine/src/pacotes.js, engine/src/prosa.js, engine/src/seres.js, engine/src/dados/gatilhos-g2.js |
| `engine/src/dados/calibracao-humana.js` | 1 KB | 3 | gerado por tools/calibrar-humano.mjs a partir de docs/desenvolvimento/validacao/prosa-humana.json (trechos de Machado de Assis) e de capítulos do motor | próprio (números); trechos em domínio público | pesos de naturalidade e diálogo revistos com prosa humana (não usados por padrão) | engine/src/benchmark-literario.js, engine/src/index.js |
| `engine/src/dados/calibracao.js` | 2 KB | 7 | gerado por tools/calibrar.mjs (estragos sintéticos) | próprio | pesos calibrados do avaliador | engine/src/benchmark-literario.js, engine/src/index.js, engine/src/obra-base.js, engine/src/obra.js, engine/src/dados/calibracao-humana.js |
| `engine/src/dados/camadas-composicao.js` | 2 KB | 2 | gerado de generos/, premissas/, sistemas/ e estilos/ por tools/construir-pacotes.mjs | próprio (escrito para o motor) | camadas da composição declarativa (gênero, premissa, sistema, estilo) | engine/src/composicao-dados.js |
| `engine/src/dados/colocacoes.js` | 33 KB | 5 | gerado de lexico/combinacoes.txt por tools/construir-colocacoes.mjs | derivado (só contagens) | colocações verbo→objeto com logDice; sentido típico de objetos | engine/src/estaticos.js, engine/src/obra-fecho-01.js, engine/src/obra-preparo-02.js, engine/src/semantica.js |
| `engine/src/dados/gatilhos-g0g1.js` | 43 KB | 3 | gerado de canone/gatilhos/g0.json e g1.json por tools/canone/construir-gatilhos.mjs (CA-B02, CA-B03) | próprio (escrito para o motor; teorias citadas em ANALISE_CADEIA_CAUSAL.md) | gatilhos primitivos (G0) e situações arquetípicas (G1) | engine/src/gatilhos.js |
| `engine/src/dados/gatilhos-g2.js` | 34 KB | 2 | gerado de canone/gatilhos/g2.json por tools/canone/construir-gatilhos.mjs (CA-B04) | próprio (escrito para o motor) | gatilhos de gênero e tropo (G2) | engine/src/gatilhos.js |
| `engine/src/dados/pacotes.js` | 31 KB | 2 | gerado de universos/<id>/*.json por tools/construir-pacotes.mjs | próprio (frases originais) | universos (elenco, lugares, poderes, regras, ações) | engine/src/canone-crossover.js, engine/src/composicao-dados.js, engine/src/composicao.js, engine/src/conceitos-novos.js, engine/src/index.js, engine/src/lote-editorial.js, engine/src/multiverso.js, engine/src/obra-base.js, engine/src/obra.js, engine/src/pacote-editorial.js, engine/src/perfis-piloto.js, engine/src/seres.js, engine/src/universos.js, engine/src/dados/camadas-composicao.js |
| `engine/src/dados/preferencias-calibradas.js` | 0 KB | 2 | gerado por tools/mn/calibrar-preferencias.mjs (MN-K01: comparação cega com leitores; hoje vazia, resultado nulo) | próprio | preferências calibradas por gênero e narrador (vazia: nada adotado) | engine/src/obra-preparo-01.js, engine/src/preferencias-calibradas.js |
| `engine/src/dados/universo-bleach.js` | 33 KB | 2 | gerado de canone/franquias/bleach por tools/procedural/gerar-universos-site.mjs (UC-B04) | próprio (fatos de enredo com fonte, escritos com palavras próprias) | pacote compacto do cânone para escrever com universo no site | engine/src/dados/universos-procedurais.js |
| `engine/src/dados/universo-jujutsu-kaisen.js` | 42 KB | 2 | gerado de canone/franquias/jujutsu-kaisen por tools/procedural/gerar-universos-site.mjs (UC-B04) | próprio (fatos de enredo com fonte, escritos com palavras próprias) | pacote compacto do cânone para escrever com universo no site | engine/src/dados/universos-procedurais.js |
| `engine/src/dados/universo-naruto.js` | 43 KB | 2 | gerado de canone/franquias/naruto por tools/procedural/gerar-universos-site.mjs (UC-B04) | próprio (fatos de enredo com fonte, escritos com palavras próprias) | pacote compacto do cânone para escrever com universo no site | engine/src/dados/universos-procedurais.js |
| `engine/src/dados/universo-one-piece.js` | 47 KB | 2 | gerado de canone/franquias/one-piece por tools/procedural/gerar-universos-site.mjs (UC-B04) | próprio (fatos de enredo com fonte, escritos com palavras próprias) | pacote compacto do cânone para escrever com universo no site | engine/src/dados/universos-procedurais.js |
| `engine/src/dados/universos-procedurais.js` | 1 KB | 6 | gerado por tools/procedural/gerar-universos-site.mjs (UC-B04) | próprio | índice das franquias que o site oferece para escrever com universo | engine/src/index-mn.js |
| `engine/src/dados/valencias-2.js` | 41 KB | 2 | gerado de lexico/combinacoes.txt por tools/construir-valencias.mjs (só contagens de dependências) | CC BY-SA 4.0 (contagens das UD) e domínio público (Machado de Assis) | (segunda metade) valência e regência dos 600 verbos mais usados (KB-B-01) | engine/src/dados/valencias.js |
| `engine/src/dados/valencias.js` | 41 KB | 3 | gerado de lexico/combinacoes.txt por tools/construir-valencias.mjs (só contagens de dependências) | CC BY-SA 4.0 (contagens das UD) e domínio público (Machado de Assis) | valência e regência dos 600 verbos mais usados (KB-B-01) | engine/src/valencia.js, engine/src/dados/valencias-2.js |
| `engine/src/dados/validacao-humana.js` | 0 KB | 2 | gerado por tools/avaliacao-humana/analisar.mjs (respostas de avaliadores humanos; hoje nenhuma) | próprio | estado da validação humana do avaliador | engine/src/benchmark-agencia.js, engine/src/index.js, engine/src/pontuacao.js |
| `universos/ilhas-de-sal/` | 19 KB | — | escrito para o motor | próprio | pacote de universo (11 arquivos: acoes, cronologia, entidades, eventos-canonicos, faccoes, lugares, manifesto, personagens, poderes, regras, vocabulario) | engine/src/dados/pacotes.js |
| `universos/jujutsu/` | 23 KB | — | escrito para o motor | próprio | pacote de universo (12 arquivos: acoes, cronologia, entidades, eventos-canonicos, faccoes, lugares, manifesto, perfis, personagens, poderes, regras, vocabulario) | engine/src/dados/pacotes.js |

## Cobertura declarada nos cabeçalhos

- `lexico/afixos.txt`: afixos-motor-narrativo 2
- `lexico/combinacoes.txt`: combinacoes-motor-narrativo 1 · ud_frases 77491 · ud_palavras 1571170 · machado_palavras 2339856 · lemas 18205 · pares 269702 · sentidos 135
- `lexico/lexico.txt`: lexico-motor-narrativo 2 · formas 10731948 · formas_total 54225151
- `lexico/ngramas.txt`: ngramas-motor-narrativo 1 · frases 274859 · palavras 4449362
- `lexico/relacoes.txt`: relacoes-motor-narrativo 1 · palavras 35206
- `universos/ilhas-de-sal/`: arquivos 11
- `universos/jujutsu/`: arquivos 12

## Pendências

- nenhuma: toda base tem origem, licença e uso no motor
