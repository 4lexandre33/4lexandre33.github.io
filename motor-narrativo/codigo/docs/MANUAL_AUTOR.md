# Manual do autor · Motor narrativo

Este manual é para quem quer **escrever com o motor**: gerar capítulos, revisar e guardar obras. Para mexer no código, veja o [manual do desenvolvedor](MANUAL_DESENVOLVEDOR.md).

## Onde usar

- **Mesa do narrador** (site, uma página só): abra `site/index.html` no navegador ou a cópia publicada. Tudo roda no navegador, sem servidor.
- **Userscript** (Spirit/AO3): instale `user.js` no Tampermonkey.
- **Linha de comando, sem rede:** `node tools/gerar.mjs --saida pasta --universo jujutsu --capitulos 3 --palavras 1200`. A saída tem um arquivo por capítulo e um `manifesto.json`.
- **Exemplo mínimo:** `node exemplos/exemplo-offline.mjs`.

## Universos e pacotes

Os universos prontos são `jujutsu` (o piloto) e `ilhas-de-sal`. Para um mundo seu, monte um pacote (`--pacote arquivo.json`). O formato está em `docs/modelos-json/`.

Mundos inéditos usam o planejador genérico. Nele, **o material de enredo acaba depressa**: no ensaio de 30 capítulos, acabou no capítulo 4 ou 5. Para não publicar repetição, use um piso de palavras (abaixo).

## Opções principais

| opção | o que faz |
|---|---|
| `capitulos`, `palavras`, `semente` | tamanho da obra, alvo por capítulo e semente (a mesma semente dá a mesma obra) |
| `perfil: '5mil'` ou `'10mil'` | capítulo longo, com piso igual ao alvo. O capítulo que fica abaixo do piso não é publicado e vem com o motivo. No piloto, o perfil de 10 mil não chega a 10 mil palavras em todo capítulo. |
| `piso` | mínimo de palavras de corpo por capítulo |
| `dramaturgia: true` | guarda o confronto para o fim, mantém o obstáculo, põe um dilema na crise e faz a reação vir depois de cada cena forte. É opcional: a estrutura melhora, mas a prosa não melhorou de forma mensurável. |
| `genero`, `narrador`, `distanciaNarrativa` | gênero, narrador limitado ou onisciente, distância do narrador |
| `preferencias: 'calibradas'` | aplica as preferências por gênero e estilo confirmadas em histórias separadas. Hoje a tabela está vazia, porque nada se confirmou. |
| `limites: { capitulosEmMemoria: 2 }` | guarda o texto antigo fora da memória (obras longas) |

## Revisar

- **Comandos escritos**, com gramática fixa e trechos entre aspas:
  - `trocar "X" por "Y" na cena C`
  - `remover "X" da cena C`
  - `inserir "Y" depois de "X"`
  - `restaurar a versão N da cena C`
- **Comando ambíguo:** o trecho aparece em mais de um lugar, não existe ou vira um "ele" solto. Nesse caso o motor só mostra a prévia e não muda nada.
- **Mudança de fato:** trocar quem fala, um número, um objeto, uma morte ou um segredo fica pendente até você aprovar. Aprovada, vai para um ramo novo, e o original fica intacto.

## Obras longas e retomada

- Gere em **lotes duráveis**: cada lote é gravado inteiro (capítulos, eventos, ponteiro final).
- Se o processo cair, rode de novo: o motor continua do último lote confirmado, sem pular nem repetir.
- Para muitas centenas de capítulos, use `node tools/mn/homologar-integral.mjs --supervisor --lotesPorProcesso 5 --dir pasta --capitulos N --perfil 5mil`.
- Há volumes selados, exportação e arquivo frio para consultar o passado distante.

## Leitura com pessoas

O material para uma leitura às cegas com leitores reais está em `docs/desenvolvimento/leitura-cega/`:
- a página `avaliar.html`;
- o protocolo;
- a análise.

Não mande `chave.json` para quem lê.

## Limites conhecidos

Veja `docs/desenvolvimento/MATRIZ_FINAL.md`, seção "Riscos e falhas remanescentes", e `docs/LIMITACOES_CONHECIDAS.md`.
