# Manual: entidades na história procedural

Gerado por `tools/procedural/relatorios-en.mjs`.

## Como declarar

No site (seção Motor procedural) ou num arquivo para a linha de comando (`--entidades arquivo.txt`), uma por linha:

```
objeto: espada antiga @ vila
objeto: mapa rasgado (Ren)
objeto: relógio @ vila [quebrado]
navio: Corvo Negro
navio: Barca Velha [avariado]
criatura: lobo de prata @ floresta
criatura: corvo falante (Yuki)
criatura: javali furioso @ montanha [hostil]
espécie: elfos
grupo: Irmandade da Lua [líder: Ren]
grupo: Bando do Corvo [líder: Yuki]
organização: Guarda Real
entidade: Deus do Lago @ templo
entidade: Sombra Antiga
técnica: Lâmina do Vento (Yuki)
técnica: Escudo de Luz
festival: Festival das Lanternas
título: capitã da guarda
recurso: moedas de ouro
```

`tipo: nome @ lugar (dono) [líder: nome] [situação]`. O lugar precisa estar na ficha; dono e líder, entre os personagens. Pela API: `escreverProcedural(ficha, { entidades: [{ tipo, nome, lugar, dono, lider, situacao }] })`.

## Tipos

| tipo | variável | presença | situações |
|---|---|---|---|
| objeto | {X} | dono-ou-lugar | inteiro, quebrado, perdido |
| veículo | {V} | dono-ou-lugar | inteiro, avariado, afundado |
| criatura | {K} | dono-ou-lugar | selvagem, hostil, domada, longe, morta |
| espécie | {Q} | toda-parte | — |
| grupo | {G} | lider-ou-lugar | unido, dividido, desfeito |
| organização | {R} | toda-parte | ativa, enfraquecida |
| entidade sobrenatural | {N} | lugar-ou-toda-parte | adormecida, manifesta, selada |
| técnica ou poder | {T} | dono | desconhecida, conhecida, dominada, anulada |
| evento | {E} | lugar-ou-toda-parte | anunciado, acontecendo, passado |
| título ou cargo | {Y} | toda-parte | vago, ocupado |
| recurso | {M} | toda-parte | — |

Presença: um objeto com dono só está onde o dono está; uma criatura domada segue o foco; organização, espécie, título e recurso estão em toda parte; um grupo está onde o líder está (ou em toda parte, sem líder nem lugar); entidade e evento ficam no lugar deles (ou em toda parte, sem lugar).

## Como entram na história

1. Logo depois das apresentações, cada entidade que está na cena entra pela função de apresentação do seu tipo; ao chegar num lugar novo, as que estão ali entram também.
2. A cada sequência, um interlúdio de entidade escolhem entre as 60 funções novas as que cabem no estado (dono, situação, membros, pacto, recompensa).
3. Os efeitos mudam o estado: objeto perdido fica no lugar onde caiu; roubado passa para o oponente; criatura domada segue o foco; entidade selada não age; técnica anulada só volta ao evoluir.
4. Todo bloco é conferido: entidade citada tem de estar vinculada ou presente. A auditoria (auditarEntidades) relê o rastro e confere presença, apresentação, situação e dono.

## No universo do cânone

prepararUniverso traz o poder do protagonista, as técnicas do elenco, os grupos e organizações das afiliações válidas na época, as espécies do elenco e os termos do glossário classificados (objetos, veículos, criaturas, entidades e eventos sem lugar conhecido ficam distantes: só entram em funções de informação). Avisa quando o poder escolhido já é de alguém do elenco.
