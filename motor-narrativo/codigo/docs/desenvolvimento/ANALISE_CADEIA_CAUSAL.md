# Análise da cadeia causal narrativa (CA-A01)

Pedido do dono (2026-12-26): "os gatilhos geram motivos que geram objetivos que geram ações; após as ações, conflitos e em seguida desfechos, que podem gerar resultados e também consequências — verifique, adicione, ajuste, remova".

A proposta original:

```
gatilho → motivo → objetivo → ação → conflito → desfecho → resultado + consequência
```

A ideia central está certa: cada acontecimento de uma história tem uma razão que vem de antes e deixa algo para depois. Conferida contra a teoria narrativa e contra o que o motor já faz, a cadeia precisa de cinco ajustes.

## O que fica

| Etapa | Por que fica | Onde o motor já faz |
|---|---|---|
| Gatilho | Todo movimento começa com algo que acontece, ou que deixa de acontecer | `fontes.js` (cada fonte motivacional guarda o gatilho que a acendeu), `obstaculos.js` (`GATILHOS`) |
| Motivo | O gatilho só move alguém porque toca algo que a pessoa já quer, teme ou valoriza | `motivos.js` (16 desejos de Reiss, camadas de Maslow), `fontes.js` (19 fontes com intensidade e decaimento) |
| Objetivo | O motivo vira uma condição concreta sobre o mundo ("ter a chave", "Sasuke de volta à vila") | `objetivos.js` (ciclo de vida de Bremond, quer × precisa) |
| Ação | A tentativa visível | núcleo (`nucleo.js`, `acoes.js`) |
| Conflito | Sem resistência não há história | `obstaculos.js` (classes e graus de oposição) |
| Desfecho | Toda tentativa termina de um jeito | `objetivos.js` (`RESULTADOS`: sim / não / sim, mas / não, e pior — Swain) |
| Consequência | O desfecho mexe no mundo além do imediato | `causal.js` (cascata com profundidade, prazo e dimensões) |

## O que entra

1. **Disposição (antes do motivo).** O mesmo gatilho não move todo mundo igual. A morte de um mestre leva um personagem à vingança e outro ao luto paralisado. O que decide é o que a pessoa já carrega: necessidades, valores, ferida, traços e o papel que ocupa. Sem essa etapa, gatilho → motivo vira uma tabela fixa e todos reagem igual. No motor, a disposição está em `perfis` (desejos, padrões, ferida, mentira) e em `motivos.js`.
2. **Percepção e crença (logo depois do gatilho).** Um gatilho só age sobre quem soube dele, e do jeito que entendeu, inclusive errado. Mal-entendido, segredo e revelação vivem aqui. No motor, isso está em `epistemico.js`, `memoria.js` e `teoria-mente.js`, e no tipo de ligação `explicativa` de `causal.js`.
3. **Avaliação e emoção (entre percepção e motivo).** O personagem avalia o que percebeu contra a própria disposição: é perda, ameaça, ofensa, chance? Daí nasce a emoção (modelo OCC), e a emoção dá a força e a urgência do motivo. No motor: `emocao-avaliada.js`, `emocoes.js`, `vida-emocional.js`.
4. **Plano e escolha do meio (entre objetivo e ação).** Um objetivo pode ser buscado de vários jeitos: pedir, roubar, enganar, lutar. A escolha depende do custo, do risco, das regras do universo (o que o sistema de poder permite) e dos deveres do personagem. É aqui que o universo entra na cadeia. No motor: `deliberador.js`, `cadeia-causal.js`, `htn-niveis.js`, `planejador.js`.
5. **Reação e revisão (depois do desfecho, fechando o laço).** Depois do desfecho, o personagem sente, pesa as opções e decide: mantém o objetivo, troca o meio, adia, desiste ou muda de objetivo. É a metade "sequel" do par cena/sequência de Swain, e é o que dá ritmo à história. No motor: `objetivos.js` (manter, adiar, mudar o meio, desistir; `TRANSFORMACOES`), `replanejamento.js`.

## O que muda

1. **O conflito não vem só depois da ação.** Muitas vezes o obstáculo já é conhecido antes, e muda o plano: o personagem sabe que o guarda está na porta e escolhe a janela. Na cadeia, o conflito é uma etapa que pode aparecer em dois lugares: **antecipado** (entre objetivo e plano) ou **encontrado** (durante a ação). Ele também tem tipos (interno, pessoal, social, com o mundo) e graus (de vigiar de longe a atacar sem aviso).
2. **Resultado e consequência são coisas diferentes, e acontecem em tempos diferentes.** O resultado é a mudança imediata no estado do mundo (a porta abriu, ele perdeu o braço). A consequência é o que essa mudança provoca depois, em outras pessoas e em outras dimensões: física, emocional, relacional, social, política, informacional. Às vezes leva capítulos para aparecer. No motor, o resultado é o efeito do evento no núcleo; a consequência é a cascata de `causal.js`.
3. **A cadeia é um laço, não uma linha.** Toda consequência é um gatilho em potencial, para o próprio personagem ou para outro. É assim que uma decisão no capítulo 3 empurra o capítulo 40. A cadeia termina numa consequência só quando nada mais muda.
4. **Motivo e objetivo têm níveis.** "Proteger quem gosta" é um motivo de vida; "tirar a irmã da cidade antes do ataque" é um objetivo de cena. O motor já usa a hierarquia SER → PROJETO → PROGRAMA → SEQUÊNCIA → AÇÃO (`motivos.js`, Powers / Carver & Scheier). A cadeia de um evento aponta para o nível do objetivo que ele serve.

## O que sai

Nada da proposta sai. Uma ressalva: "o gatilho gera o motivo" não deve ser lido como causa direta e única. O gatilho **acende** um motivo que já existia na disposição. Um motivo criado do nada pelo gatilho seria incoerente com o personagem, e o validador da cadeia recusa isso: todo motivo tem raiz na disposição (valor, identidade, necessidade, instinto ou pressão externa — as raízes de `porques.js`).

## A cadeia ajustada

```
gatilho
  → percepção / crença          (quem soube, e como entendeu)
  → avaliação / emoção          (contra a disposição: necessidades, valores, ferida, traços, papel)
  → motivo                      (fonte motivacional acesa, com força)
  → objetivo                    (condição concreta no mundo, com nível: ser, projeto, programa, sequência)
  → [conflito antecipado]       (obstáculo conhecido antes)
  → plano / escolha do meio     (custo, risco, regras do universo, deveres)
  → ação                        (tentativa)
  → [conflito encontrado]       (oposição ou obstáculo durante a ação)
  → desfecho                    (sim / não / sim, mas / não, e pior)
  → resultado                   (mudança imediata no estado)
  → consequências               (cascata, com prazo e dimensão, em quem for atingido)
  → reação / revisão            (sentir, pesar, decidir: manter, trocar o meio, adiar, desistir, mudar)
  ↺ cada consequência pode ser o gatilho de uma nova cadeia, para este ou para outro personagem
```

São 12 etapas. Etapas entre colchetes são opcionais. A ordem é parcial: percepção sempre antes de avaliação, objetivo sempre antes de ação, desfecho sempre antes de resultado. O conflito pode estar antes do plano, durante a ação, ou nos dois.

## Gatilhos em níveis

Pedido do dono: "gatilhos abstratos, versáteis, que acontecem independentemente da história e do universo, descendo até os concretos de cada universo ou situação — talvez 5 níveis".

Cinco níveis de catálogo e uma instância bastam para separar bem o universal do específico:

| Nível | Nome | O que é | Exemplo (de cima para baixo) |
|---|---|---|---|
| G0 | Primitivo | O tipo de mudança que mexe com qualquer ser vivo (perda, ameaça, ofensa, chance, revelação, encontro…) | perda |
| G1 | Situação arquetípica | Uma situação humana que existe em qualquer história | morte de quem cuidava de você |
| G2 | Gênero ou tropo | Como o gênero costuma apresentar a situação | o mestre se sacrifica para salvar o discípulo (shōnen) |
| G3 | Sistema do universo | A situação nos termos de um sistema de poder ou de regras de um mundo | um portador morre e o poder passa adiante |
| G4 | Canônico | O acontecimento específico da obra | a morte de Jiraiya na luta contra Pain |
| G5 | Instância | O gatilho concreto dentro da obra gerada: quem, onde, quando, com que causa | capítulo 37: o mentor do viajante cai diante da vila |

Um gatilho pode ter mais de um pai: "a vila é invadida enquanto o herói está fora" é perda e ameaça ao mesmo tempo. Todo gatilho de G1 a G4 chega a pelo menos um G0, e o pai está sempre num nível acima.

Isso faz o crossover funcionar. Para levar um gatilho de uma franquia para outra, o motor sobe até o nível mais baixo que ainda faz sentido no destino e desce de novo pelas regras do destino. "A morte de Jiraiya" sobe a "o mentor morre protegendo os outros" (G2) e desce, em One Piece, como algo com a forma de Marineford, ou em Demon Slayer, como algo com a forma do trem Infinito.

Cada gatilho de catálogo leva o que costuma vir depois dele: as avaliações e emoções típicas, os motivos que acende, os objetivos que costuma gerar, os conflitos, os desfechos possíveis e as consequências. Com isso, o catálogo alimenta todas as etapas da cadeia, e não só a primeira.

## Fontes de teoria

- Ortony, Clore & Collins (1988), modelo OCC de avaliação e emoção.
- Reiss (2004), 16 desejos básicos; Maslow, camadas de necessidade.
- Powers (1973) e Carver & Scheier (1998), hierarquia de objetivos.
- Bremond (1973), lógica dos possíveis narrativos: virtual → atualizado → acabado.
- Swain (1965), cena e sequência; desfechos sim / não / sim, mas / não, e pior.
- McKee (1997) e Truby (2007), quer × precisa, ferida e conflito em camadas.
- Lehnert (1981), unidades de enredo; modelo BDI (crença, desejo, intenção) para agentes.
- Trabasso & van den Broek (1985), redes causais em narrativas: o que torna um evento "importante" é estar numa cadeia causal longa.
