# Bloqueios e impedimentos

- **Escala de 100 mil capítulos (P16-I):** depende de P02-B/C/D (histórico, índices e checkpoints persistentes). Hoje o histórico semântico fica todo em RAM (~1,1 MB por capítulo); o maior teste integral feito foi de 200 capítulos (versão 4.0) e 120 capítulos de obra completa.
- **Avaliação humana (BUG-034, P11-F, P16-H):** não há avaliadores humanos neste ambiente; a calibração continua por estragos sintéticos, com validação fora da amostra. O requisito fica pendente.
- **Recursos externos (KB-B/C):** a rede do ambiente só permite registros de pacotes e GitHub; FrameNet Brasil, ConceptNet e Wikidata não podem ser baixados daqui. OpenWordNet-PT e VERO já estão no repositório.
