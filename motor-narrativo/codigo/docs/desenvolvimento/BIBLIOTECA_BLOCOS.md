# Biblioteca de blocos

Gerado por `tools/blocos/relatorio-blocos.mjs` a partir de `engine/src/blocos/biblioteca-*.js`. Não edite à mão.

Blocos: 96. Funções: 23. Validador: sem erro. Faixa medida com os quatro elencos de medida: de 91 a 142 palavras; 96 de 96 blocos dentro da própria faixa.

Os elencos de medida têm nomes curtos (Ana, Rui) e longos (Bartolomeu Aurélio da Silva), os dois gêneros e todos os papéis da ficha. A medida ignora as condições e preenche só as restrições dos papéis.

## abertura (`abertura`)

Família: moldura. Cena e sequela: fora. Função do narrador: descrever. Pode vir depois: apresentacao.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| abertura-aventura | 70–150 | 116–124 | — | tom | — | — | apresentacao |
| abertura-drama | 70–150 | 118–126 | — | tom | — | — | apresentacao |
| abertura-terror | 70–150 | 111–119 | — | tom | — | — | apresentacao |
| abertura-romance | 70–150 | 115–123 | — | tom | — | — | apresentacao |

## apresentação de personagem (`apresentacao`)

Família: moldura. Cena e sequela: fora. Função do narrador: expor. Pode vir depois: apresentacao, objetivo.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| apresentacao-protagonista-quieto | 70–150 | 105–108 | A (foco) | — | — | — | apresentacao, objetivo |
| apresentacao-protagonista-inquieto | 70–150 | 108–117 | A (foco) | — | — | — | apresentacao, objetivo |
| apresentacao-antagonista | 70–150 | 102–111 | A (antagonista) | — | — | — | apresentacao, objetivo |
| apresentacao-aliado | 70–150 | 99–101 | A (aliado) | — | — | — | apresentacao, objetivo |
| apresentacao-mentor | 70–150 | 105–107 | A (mentor) | — | — | — | apresentacao, objetivo |

## objetivo (`objetivo`)

Família: cena. Cena e sequela: cena · objetivo. Função do narrador: interiorizar. Pode vir depois: tentativa.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| objetivo-noite | 70–150 | 113–132 | A (foco) | — | emocao | — | tentativa |
| objetivo-descoberta | 70–150 | 106–128 | A (foco), B (antagonista) | tem | emocao, rel | — | tentativa |
| objetivo-conversa | 70–150 | 110–142 | A (foco), B (aliado/mentor) | — | rel | — | tentativa |

## tentativa (`tentativa`)

Família: cena. Cena e sequela: cena · conflito. Função do narrador: representar. Pode vir depois: obstaculo, confronto.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| tentativa-cuidado | 70–150 | 101–110 | A (foco) | — | — | — | obstaculo, confronto |
| tentativa-impulso | 70–150 | 98–107 | A (foco) | — | — | — | obstaculo, confronto |
| tentativa-dupla | 70–150 | 98–116 | A (foco), B (aliado/mentor) | rel | — | — | obstaculo, confronto |
| tentativa-de-novo | 70–150 | 107–116 | A (foco) | decisao | — | — | obstaculo, confronto |
| tentativa-disfarce | 70–150 | 97–103 | A (foco) | — | — | — | obstaculo, confronto |
| tentativa-madrugada | 70–150 | 95–104 | A (foco) | — | — | — | obstaculo, confronto |

## obstáculo (`obstaculo`)

Família: cena. Cena e sequela: cena · conflito. Função do narrador: representar. Pode vir depois: sim, simMas, nao, naoEPior.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| obstaculo-perigo | 70–150 | 103–112 | A (foco) | — | tensao | — | sim, simMas, nao, naoEPior |
| obstaculo-caminho | 70–150 | 101–107 | A (foco) | — | tensao | — | sim, simMas, nao, naoEPior |
| obstaculo-vigiado | 70–150 | 97–112 | A (foco), B (antagonista) | semFato | tensao, segredo, fato | confronto (0.2) | sim, simMas, nao, naoEPior |
| obstaculo-tempo | 70–150 | 97–103 | A (foco) | — | tensao | — | sim, simMas, nao, naoEPior |
| obstaculo-tom | 70–150 | 101–113 | A (foco) | — | tensao | — | sim, simMas, nao, naoEPior |

## confronto (`confronto`)

Família: cena. Cena e sequela: cena · conflito. Função do narrador: enunciar. Pode vir depois: sim, simMas, nao, naoEPior.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| confronto-espera | 70–150 | 103–116 | A (foco), B (antagonista) | — | tensao | — | sim, simMas, nao, naoEPior |
| confronto-devolve | 70–150 | 100–123 | A (foco), B (antagonista) | tem | tensao, rel | — | sim, simMas, nao, naoEPior |
| confronto-palavras | 70–150 | 102–120 | A (foco), B (antagonista) | — | rel, emocao | — | sim, simMas, nao, naoEPior |
| confronto-sem-saida | 70–150 | 99–115 | A (foco), B (antagonista) | fase | tensao, emocao | — | sim, simMas, nao, naoEPior |

## desfecho: sim (`sim`)

Família: desfecho. Cena e sequela: cena · desfecho. Função do narrador: representar. Pode vir depois: reacao, revelacao, resolucao.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| sim-deu-certo | 70–150 | 99–108 | A (foco) | fase | emocao, tensao | revelacao (0.5) | reacao, revelacao, resolucao |
| sim-de-pe | 70–150 | 101–107 | A (foco) | fase | emocao, tensao | revelacao (0.5) | reacao, revelacao, resolucao |
| sim-final-nas-maos | 70–150 | 103–119 | A (foco) | fase | dar, emocao, tensao | perda (1) | reacao, revelacao, resolucao |
| sim-final-queda | 70–150 | 103–116 | A (foco), B (antagonista) | fase | dar, ferir, emocao, tensao | perda (1) | reacao, revelacao, resolucao |
| sim-passo | 70–150 | 97–100 | A (foco) | fase | emocao, tensao | — | reacao, revelacao, resolucao |

## desfecho: sim, mas (`simMas`)

Família: desfecho. Cena e sequela: cena · desfecho. Função do narrador: representar. Pode vir depois: reacao, revelacao, traicao.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| simmas-rastro | 70–150 | 105–114 | A (foco) | fase | emocao, tensao | revelacao (0.5) | reacao, revelacao, traicao |
| simmas-ferido | 70–150 | 98–113 | A (foco), B (aliado/mentor) | fase, rel, naoFerido | ferir, emocao, tensao | — | reacao, revelacao, traicao |
| simmas-facil-demais | 70–150 | 99–112 | A (foco), B (aliado) | fase, semFato, semFato | rel, fato, emocao, tensao | traicao (0.4) | reacao, revelacao, traicao |

## desfecho: não (`nao`)

Família: desfecho. Cena e sequela: cena · desfecho. Função do narrador: representar. Pode vir depois: reacao, revelacao, traicao.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| nao-maos-vazias | 70–150 | 103–109 | A (foco) | fase | emocao, tensao | traicao (0.45) | reacao, revelacao, traicao |
| nao-humilhado | 70–150 | 92–107 | A (foco), B (antagonista) | fase | rel, emocao, tensao | — | reacao, revelacao, traicao |
| nao-pista-errada | 70–150 | 98–104 | A (foco) | fase | emocao, tensao | revelacao (0.5) | reacao, revelacao, traicao |
| nao-quase | 70–150 | 97–103 | A (foco) | fase | emocao, tensao | — | reacao, revelacao, traicao |

## desfecho: não, e pior (`naoEPior`)

Família: desfecho. Cena e sequela: cena · desfecho. Função do narrador: representar. Pode vir depois: reacao, perda, traicao, resolucao.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| naoepior-ferido | 70–150 | 100–106 | A (foco) | fase | ferir, emocao, tensao | perda (0.35), traicao (0.45) | reacao, perda, traicao, resolucao |
| naoepior-tomado | 70–150 | 95–112 | A (foco), B (antagonista) | fase | dar, emocao, tensao | perda (0.35) | reacao, perda, traicao, resolucao |
| naoepior-fuga | 70–150 | 100–109 | A (foco) | fase, tom | emocao, tensao | perda (0.35) | reacao, perda, traicao, resolucao |
| naoepior-final | 70–150 | 102–116 | A (foco) | fase | emocao, ferir | — | reacao, perda, traicao, resolucao |

## reação (`reacao`)

Família: sequela. Cena e sequela: sequela · reacao. Função do narrador: interiorizar. Pode vir depois: dilema.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| reacao-depois | 70–150 | 98–104 | A (foco) | desfecho | — | — | dilema |
| reacao-chao | 70–150 | 104–110 | A (foco) | desfecho | — | — | dilema |
| reacao-companhia | 70–150 | 104–125 | A (foco), B (aliado/mentor) | rel | rel | — | dilema |
| reacao-ferida | 70–150 | 97–103 | A (foco) | ferido | — | — | dilema |
| reacao-silencio | 70–150 | 96–99 | A (foco) | — | — | — | dilema |
| reacao-raiva | 70–150 | 104–110 | A (foco) | desfecho | — | — | dilema |

## dilema (`dilema`)

Família: sequela. Cena e sequela: sequela · dilema. Função do narrador: interiorizar. Pode vir depois: decisao.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| dilema-preco | 70–150 | 103–109 | A (foco) | — | — | — | decisao |
| dilema-vozes | 70–150 | 114–129 | A (foco) | — | — | — | decisao |
| dilema-inimigo | 70–150 | 105–116 | A (foco), B (antagonista) | — | — | — | decisao |
| dilema-tempo | 70–150 | 101–107 | A (foco) | — | — | — | decisao |
| dilema-lealdade | 70–150 | 96–115 | A (foco), B (aliado/mentor) | rel | — | — | decisao |

## decisão (`decisao`)

Família: sequela. Cena e sequela: sequela · decisao. Função do narrador: interiorizar. Pode vir depois: transicao, acordo, reconciliacao, crise, tentativa.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| decisao-insistir | 70–150 | 101–107 | A (foco) | decisao | emocao | reconciliacao (0.6) | transicao, acordo, reconciliacao, crise, tentativa |
| decisao-ajuda | 70–150 | 101–114 | A (foco), B (aliado/mentor) | decisao, rel | rel, fato | — | transicao, acordo, reconciliacao, crise, tentativa |
| decisao-negociar | 70–150 | 104–114 | A (foco), B (antagonista) | decisao | fato | acordo (0.85) | transicao, acordo, reconciliacao, crise, tentativa |
| decisao-recuar | 70–150 | 99–105 | A (foco) | decisao | curar, tensao | reconciliacao (0.6) | transicao, acordo, reconciliacao, crise, tentativa |
| decisao-arriscar | 70–150 | 105–114 | A (foco) | decisao | emocao, tensao | — | transicao, acordo, reconciliacao, crise, tentativa |
| decisao-insistir-plano | 70–150 | 98–107 | A (foco) | decisao | emocao | — | transicao, acordo, reconciliacao, crise, tentativa |
| decisao-ajuda-carta | 70–150 | 96–108 | A (foco), B (aliado/mentor) | decisao, rel | rel, fato | — | transicao, acordo, reconciliacao, crise, tentativa |
| decisao-negociar-sinal | 70–150 | 98–108 | A (foco), B (antagonista) | decisao | fato | acordo (0.85) | transicao, acordo, reconciliacao, crise, tentativa |
| decisao-recuar-descanso | 70–150 | 101–104 | A (foco) | decisao | curar, tensao | — | transicao, acordo, reconciliacao, crise, tentativa |
| decisao-arriscar-tudo | 70–150 | 100–106 | A (foco) | decisao | emocao, tensao | — | transicao, acordo, reconciliacao, crise, tentativa |

## transição (`transicao`)

Família: moldura. Cena e sequela: fora. Função do narrador: estruturar. Pode vir depois: tentativa, crise, climax.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| transicao-estrada | 70–150 | 109–134 | A (foco) | variosLugares | mover | — | tentativa, crise, climax |
| transicao-partida | 70–150 | 112–131 | A (foco) | variosLugares | mover | — | tentativa, crise, climax |
| transicao-dias | 70–150 | 110–125 | A (foco) | — | curar | — | tentativa, crise, climax |
| transicao-companhia | 70–150 | 104–124 | A (foco), B (aliado/mentor) | variosLugares, rel | mover, rel, rel | — | tentativa, crise, climax |
| transicao-preparo | 70–150 | 100–109 | A (foco) | — | — | — | tentativa, crise, climax |

## revelação (`revelacao`)

Família: virada. Cena e sequela: fora. Função do narrador: expor. Pode vir depois: reacao.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| revelacao-informante | 70–150 | 106–112 | A (foco), B (antagonista) | fato, naoSabe | saber, emocao, tensao | — | reacao |
| revelacao-confissao | 70–150 | 97–109 | A (foco), B (aliado/mentor) | semFato, rel | fato, saber, rel | — | reacao |

## acordo (`acordo`)

Família: virada. Cena e sequela: fora. Função do narrador: enunciar. Pode vir depois: transicao, tentativa, crise.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| acordo-neutro | 70–150 | 101–106 | A (foco), B (antagonista) | semFato | fato, rel, rel, tensao | — | transicao, tentativa, crise |
| acordo-trato | 70–150 | 101–109 | A (foco), B (antagonista) | semFato, fato | fato, rel, rel, tensao | — | transicao, tentativa, crise |

## traição (`traicao`)

Família: virada. Cena e sequela: fora. Função do narrador: representar. Pode vir depois: reacao.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| traicao-noite | 70–150 | 103–125 | A (foco), B (aliado) | fase, fato, semFato, tem | rel, fato, tirarFato, dar, emocao, tensao | — | reacao |
| traicao-armadilha | 70–150 | 104–112 | A (foco), B (aliado) | fase, fato, semFato | rel, fato, tirarFato, emocao, tensao | — | reacao |

## perda (`perda`)

Família: virada. Cena e sequela: fora. Função do narrador: representar. Pode vir depois: reacao, resolucao.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| perda-escudo | 70–150 | 96–109 | A (foco), B (aliado/mentor) | fase, rel | matar, fato, emocao, tensao | — | reacao, resolucao |
| perda-sacrificio | 70–150 | 109–128 | A (foco), B (aliado/mentor) | fase, destino | matar, fato, emocao | — | reacao, resolucao |
| perda-preco | 70–150 | 103–109 | A (foco) | fase, destino | ferir, fato | — | reacao, resolucao |

## reconciliação (`reconciliacao`)

Família: virada. Cena e sequela: fora. Função do narrador: enunciar. Pode vir depois: transicao, tentativa, crise.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| reconciliacao-chuva | 70–150 | 91–109 | A (foco), B (aliado) | fato, semFato, tensao | rel, fato, emocao | — | transicao, tentativa, crise |
| reconciliacao-falta | 70–150 | 98–110 | A (foco), B (aliado/mentor) | rel, semFato, semFato | rel, fato, tirarFato | — | transicao, tentativa, crise |

## crise (`crise`)

Família: virada. Cena e sequela: fora. Função do narrador: interiorizar. Pode vir depois: tentativa, climax.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| crise-fundo | 70–150 | 103–109 | A (foco) | — | emocao, tensao | — | tentativa, climax |
| crise-crenca | 70–150 | 104–113 | A (foco) | — | emocao, tensao | — | tentativa, climax |
| crise-recado | 70–150 | 100–113 | A (foco), B (antagonista) | semFato | emocao, tensao, rel | — | tentativa, climax |

## clímax (`climax`)

Família: virada. Cena e sequela: cena · conflito. Função do narrador: representar. Pode vir depois: sim, naoEPior.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| climax-duelo | 70–150 | 111–138 | A (foco), B (antagonista) | — | tensao | — | sim, naoEPior |
| climax-porta | 70–150 | 113–134 | A (foco) | — | tensao | — | sim, naoEPior |
| climax-juntos | 70–150 | 101–121 | A (foco), B (aliado/mentor) | rel | tensao, rel | — | sim, naoEPior |

## resolução (`resolucao`)

Família: virada. Cena e sequela: fora. Função do narrador: avaliar. Pode vir depois: fecho.

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| resolucao-sucesso | 70–150 | 110–127 | A (foco) | destino, tem | — | — | fecho |
| resolucao-partida-inimigo | 70–150 | 102–115 | A (foco), B (antagonista) | destino | — | — | fecho |
| resolucao-fracasso | 70–150 | 110–124 | A (foco) | destino | — | — | fecho |
| resolucao-paz-estranha | 70–150 | 107–122 | A (foco), B (antagonista) | destino | — | — | fecho |
| resolucao-meio-termo | 70–150 | 98–112 | A (foco) | destino | — | — | fecho |
| resolucao-enterro | 70–150 | 108–130 | A (foco), B (morto) | destino, fato | — | — | fecho |
| resolucao-marca | 70–150 | 104–121 | A (foco) | destino, fato | — | — | fecho |

## fecho (`fecho`)

Família: moldura. Cena e sequela: fora. Função do narrador: avaliar. Pode vir depois: (fim).

| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |
|---|---|---|---|---|---|---|---|
| fecho-versoes | 70–150 | 101–107 | A (foco) | — | — | — |  |
| fecho-noite | 70–150 | 108–117 | A (foco) | — | — | — |  |
| fecho-manha | 70–150 | 103–116 | A (foco), B (aliado/mentor) | rel | — | — |  |

