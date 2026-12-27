# Roteiro do programa CA (base canônica de animes)

## Para cada franquia (fase D, núcleo)

1. Pesquisar: artigo principal da obra (enredo por arco, cenário) e lista de personagens (afiliação, poder, família, destino). Wikipedia em inglês funciona pelo WebFetch; Fandom e Bulbapedia não.
2. Escrever `canone/lotes/<id>.py` com `_base.Lote`: fontes (`src`), eras (uma antes da obra, a obra, depois), planos e leis, espécies, sistema de poder, lugares, organizações, personagens (com `genero`, `papel`, afiliações, poderes, família), arcos (a lista de referência vai em `referencias.arcos` com `fonte`), eventos (ordem, era, arco, participantes, causas, gatilhos, `muda`), gatilhos G3/G4 (pais no catálogo universal), pontos de entrada, glossário.
3. Ingerir com `--substituir`, rodar a cobertura, o teste do núcleo e marcar `Dxx`.

## Critérios do nível A (núcleo)

Validador sem erro; eras antes da obra e da obra; arcos de referência com fonte e todos cobertos; todo arco com evento; personagens ≥ mínimo da franquia (fonte do grafo); sistema; ≥ 5 lugares; ≥ 1 organização; ≥ 5 gatilhos G3/G4; ≥ 3 pontos de entrada; eventos da obra principal ≥ 2 × arcos.

## Armadilhas já vistas

- Quem morre e volta: o evento que revive precisa de `muda: vivo true`; espírito ou reanimado que participa vai em `comoEspirito`.
- Lugares que contêm outros (país, cidade) não servem de cenário no pacote compilado.
- Corrigir um lote e ingerir sem `--substituir` soma listas antigas e novas: sempre use `--substituir`.
