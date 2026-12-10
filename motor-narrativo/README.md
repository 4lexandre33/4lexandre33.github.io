# Mesa do narrador · Motor narrativo (v0.7.0)

- **Site:** abra `index.html` (publicado em https://4lexandre33.github.io/motor-narrativo/).
- **Userscript (Tampermonkey):** `motor-narrativo.user.js`, para Spirit Fanfics e AO3.
- **Código completo:** pasta `codigo/` (motor, userscript, site, testes, gabarito). Veja `codigo/README.md`.

Fora do Claude, o site guarda os capítulos neste navegador; as funções com o Claude
("Revisar frases incertas", "Reescrever como", "Continuar daqui") só funcionam na versão aberta dentro do Claude.

**Biblioteca grande:** `lexico.txt` (324.670 verbetes com classe, sentido e lugar no catálogo do mundo),
`afixos.txt` (regras de flexão: 10.497.781 formas reconhecidas) e `relacoes.txt` (relações de sentido de 35 mil palavras).
Fontes: VERO (LGPLv3/MPL) e OpenWordNet-PT (CC BY-SA 4.0); detalhes em `codigo/lexico/LEIA-ME.md`.
