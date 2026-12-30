# Análise: entidades narrativas no motor procedural (programa EN)

Gerado por `tools/procedural/relatorios-en.mjs`. Pedido de 2026-12-30: ver se o motor tem entrada de personagens, lugares, objetos, criaturas, grupos, entidades e organizações, e se faltam funções de outras coisas.

## Ponto de partida (v5.100.0)

- Ficha do motor procedural: personagens, lugares, objeto (um só).
- Funções: 226 em 15 famílias; papéis nas funções: A, B, O, P, C (só pessoas). Funções que falam de coisas (clima, sistemaDePoder, hierarquia, tecnologia, criatura, objetoImportante, celebracao, ritual, mercado) não tinham variável para a coisa: só o foco.
- Variáveis: A, P, B, C, O, L, L2, X. Efeitos do estado: rel, fato, tirarFato, saber, ferir, curar, matar, emocao, tensao, mover, dar, perder, segredo. Estado das coisas: só objeto.com (quem tem o único objeto).
- Cânone: 147 franquias com 828 organizações, 1617 espécies, 3 itens e 4448 termos de glossário. No universo: organização só como palavra ({org}); espécies, itens, termos do glossário e poderes dos personagens não entravam na história.
- Verificador: lugares e personagens; nenhuma coisa.

## Tipos de entidade e o que existia de cada um

| tipo | variável | antes | presença | situações |
|---|---|---|---|---|
| personagem | A, B, C, O, P | ficha, cânone, estado, funções | lugar | vivo, ferido, morto |
| lugar | {L} | ficha, cânone, rota (UC) | mapa | — |
| objeto | {X} | um só na ficha; quem tem (objeto.com) | dono-ou-lugar | inteiro, quebrado, perdido |
| veículo | {V} | nada | dono-ou-lugar | inteiro, avariado, afundado |
| criatura | {K} | nada | dono-ou-lugar | selvagem, hostil, domada, longe, morta |
| espécie | {Q} | nada | toda-parte | — |
| grupo | {G} | nada | lider-ou-lugar | unido, dividido, desfeito |
| organização | {R} | só a palavra {org} no universo | toda-parte | ativa, enfraquecida |
| entidade sobrenatural | {N} | nada | lugar-ou-toda-parte | adormecida, manifesta, selada |
| técnica ou poder | {T} | nada | dono | desconhecida, conhecida, dominada, anulada |
| evento | {E} | nada | lugar-ou-toda-parte | anunciado, acontecendo, passado |
| título ou cargo | {Y} | nada | toda-parte | vago, ocupado |
| recurso | {M} | nada | toda-parte | — |

## Lacunas e tarefas

| lacuna | tarefa |
|---|---|
| tipos de coisa sem lugar na ficha | EN-A02, EN-B01, EN-B02 |
| coisas sem estado (dono, situação, membros) | EN-B03 |
| coisas aparecendo longe de onde estão | EN-B04, EN-E03 |
| organizações, espécies, poderes e termos do cânone fora da história | EN-C01, EN-C02 |
| letras de variável só para pessoas | EN-C03 |
| nenhuma função com objeto, veículo, criatura, grupo, entidade, técnica, evento, título ou recurso como papel | EN-D01 a EN-D08 |
| famílias novas sem relação com as outras | EN-E01 |
| planejador sem entidades | EN-E02 |

## Termos do glossário classificados (EN-C01)

4448 termos: conceito 2720, tecnica 332, objeto 241, grupo 187, lugar 178, titulo 157, organizacao 153, criatura 149, evento 114, veiculo 79, entidade 78, especie 60. Acerto contra 77 termos rotulados à mão: 84.4%.
