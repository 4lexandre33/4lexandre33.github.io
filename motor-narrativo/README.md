# Mesa do narrador · Motor narrativo (v0.8.0)

- **Site:** abra `index.html` (publicado em https://4lexandre33.github.io/motor-narrativo/).
- **Userscript (Tampermonkey):** `motor-narrativo.user.js`, para Spirit Fanfics e AO3.
- **Código completo:** pasta `codigo/` (motor, userscript, site, testes, gabarito). Veja `codigo/README.md`.

Fora do Claude, o site guarda os capítulos neste navegador; as funções com o Claude
("Revisar frases incertas", "Reescrever como", "Continuar daqui") só funcionam na versão aberta dentro do Claude.

**Biblioteca grande:** `lexico.txt` (337.028 verbetes com classe, sentido, gênero, lugar no catálogo do mundo e subtipo do subtipo das funções do narrador),
`afixos.txt` (regras de flexão: 10.774.724 formas reconhecidas) e `relacoes.txt` (relações de sentido de 35 mil palavras).
Fontes: VERO (LGPLv3/MPL), dicionário de Portugal da UMinho (GPL/LGPL/MPL) e OpenWordNet-PT (CC BY-SA 4.0); detalhes em `codigo/lexico/LEIA-ME.md`.
