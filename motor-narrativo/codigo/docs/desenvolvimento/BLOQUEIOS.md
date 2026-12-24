# Bloqueios e impedimentos

Situação na v5.47. Cada item tem **dono** e **próximo passo**.

## Atuais

- **Avaliação humana (BUG-034, P11-F, P16-H, P18-J-03):** não há avaliadores humanos neste ambiente. O protocolo h1 e a página estão prontos, e o benchmark de agência mostra "pendente" em vez de dar nota. — **Dono:** Alexandre. **Próximo passo:** reunir leitores e rodar a página de avaliação.
- **Rede do ambiente:** só registros de pacotes e GitHub. FrameNet Brasil, ConceptNet e Wikidata não podem ser baixados daqui; o corpus de Machado veio do GitHub (NLTK). — **Dono:** ambiente. **Próximo passo:** baixar as bases fora e trazer as contagens.
- **Processos longos:** o ambiente para processos em minutos, e 100.000 capítulos com texto levariam mais de 10 h (P16-I-01). — **Dono:** ambiente. **Próximo passo:** rodar `tools/cem-mil.mjs` numa máquina própria.

## Resolvidos

- **Escala de 100 mil capítulos (P16-I):** semântico completo até 100.000 e obra com texto até 2.000, com amostras, memória medida e impedimentos registrados em `CEM_MIL.json` (v5.46).
- **Recursos externos (KB-B/C):** OpenWordNet-PT e VERO entraram; o resto ficou como bloqueio de rede (acima).
