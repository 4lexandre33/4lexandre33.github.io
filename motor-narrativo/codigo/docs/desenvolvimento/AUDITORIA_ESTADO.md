# Auditoria das fontes de verdade (seção 32) — v4.10

Classificação de cada estrutura que guarda estado de uma obra. **Autoritativo**: a verdade; ninguém mais pode contradizê-lo. **Projeção**: derivada do histórico, reconstruível. **Vista**: lê a fonte autoritativa na hora (não guarda cópia). **Índice/cache**: acelera consultas, reconstruível. **Duplicado**: a mesma informação mantida por conta própria em outro lugar (risco de contradição). **Derivado**: outra grandeza, calculada a partir dos acontecimentos (não é o mesmo fato). **Temporário**: vale dentro de um capítulo ou candidato.

Medição: `gerarObra({ ..., auditarFontes: true })` confere, ao fim de cada capítulo, cada fato que ainda vive em mais de um lugar contra o núcleo (`observabilidade.fontes`).

| Estrutura | O que guarda | Classe (v4.10) | Divergência medida (40 caps, 2 obras) |
|---|---|---|---|
| NUC histórico (`log`, eventos confirmados) | acontecimentos | **autoritativo** | — |
| NUC projeção `E` (posse, local, físico, saber, crença, relação, objetivos) | estado do mundo | projeção do histórico (reconstruível: `reconstruir`) | — |
| NUC relações temporais, índices por capítulo/entidade/id | consultas de história | índice | — |
| `P[id].ferido`, `P[id].vivo` | estado físico | **vista** do núcleo (era duplicado) | antes: 33 e 46 fins de capítulo divergentes em 59; agora 0 por construção |
| `P[a].rel[b]` (afeto, confiança, medo, respeito, rivalidade) | relação na trama | **vista** do núcleo (era duplicado) | antes: 566 de 1.995 valores (28%); agora 0 |
| Mundo: dono de cada instância | quem carrega | **vista** do núcleo (`posseDe`; era duplicado). O campo antigo `i.dono` só com `experimento.posseAntiga` | v4.7: 5–13%; causa: identidade de entidade reusada após descarte. v4.8: 0 nas duas formas |
| Mundo: local da cena (`MW.sit.lugar`) × local de G no núcleo | onde a cena acontece | duplicado sincronizado (mover emitido na troca de cena) | 0 |
| Mundo: aceso/aberto das instâncias | estado das coisas | **vista** do núcleo para as coisas que ele conhece; cópia local só para as outras | 0 em 735 conferências (2 obras de 40 caps) |
| `P[id].energia` | fôlego | **vista** do núcleo (estado inicial e cada mudança são acontecimentos; técnica = operador do sistema de poder) | 0 por construção |
| `P[id].saber` (ficha) | conhecimento | **vista** do núcleo (era cópia que nunca chegava ao núcleo: 100% divergente) | 0 |
| K3 `saberes` (quem sabe cada fato) | conhecimento | índice conferido com o núcleo | 0 em 3.147 conferências |
| Agentes `tom` (o que um acha que o outro sabe) | teoria da mente | **derivado** — é crença sobre crença, não o mesmo fato | — |
| Agentes `AG.R` (relações com temperamento) | sentimento do agente | **derivado** dos mesmos acontecimentos (multiplicador de temperamento) — não é o mesmo fato que `P.rel` | — |
| Enredo `E.mundo` (controle, pistas, flags) | progresso da trama | autoritativo da trama (não há fato do núcleo equivalente) | — |
| Enredo `E.O` (objetivos) | metas | autoritativo; o núcleo recebe as transições como eventos (`objetivo`) | — |
| Memória `MEM` (episódios, índice, agregados) | lembranças | derivado (gravado a partir das cenas); agregados de conhecimento derivados do histórico | — |
| Afeto `AF` | emoções | derivado (avaliação dos acontecimentos) | — |
| Narrativa `NI` (planos, contratos, preparações, mistérios) | estrutura narrativa | autoritativo do discurso (não é fato do mundo) | — |
| Grafo causal `GC` | causas | projeção do histórico (incremental) | — |
| Prosa (contexto, tópico, falas) | discurso corrente | temporário (por capítulo/candidato) | — |

## O que mudou na v4.7

- `ferido` e `vivo` passaram a ser lidos do núcleo e escritos como acontecimentos (`ferir`, `curar`, `morrer`), que passam pelas restrições obrigatórias. Exemplo de contradição que existia: Toji derrotado estava morto para a trama e vivo para o núcleo — a restrição "morto não age" do núcleo não o protegia.
- As relações da trama passaram a ser escritas só como `mudar_relacao` com o valor novo; antes, várias mudanças (cenas resolvidas, promessas frustradas, a saga) não chegavam ao núcleo.
- O mundo passou a obedecer ao veto do núcleo nos efeitos de verbo (pegar, largar, acender…): o que o núcleo recusa, o mundo não aplica.

## O que mudou na v4.8

- Identidade: o núcleo confere entidade → instância além de instância → entidade e limpa os dois mapas no descarte. Era a causa da divergência de posse.
- Posse: o mundo lê o dono no núcleo (`posseDeInstancia`); escrever o dono é emitir o acontecimento. A auditoria em modo padrão conta escritas no campo antigo (0).

## O que mudou na v4.10

- Conhecimento (ficha), estado das coisas e energia passaram a ser vistas do núcleo; K3 conferido. Todas as linhas da tabela têm medida ou classe (derivado, autoritativo de outro domínio).

## Objetivos (v4.10)

- Objetivo = entidade `obj_<id>` no núcleo; a saga guarda ids. Encerrado e compactado vai para o frio (fica na RAM só o que a geração consulta) e volta inteiro no resumo. 40 caps com janela 6: obra idêntica.

## O que falta

- A inversão do fluxo (o evento antes da frase, P03-G) continua pendente.
