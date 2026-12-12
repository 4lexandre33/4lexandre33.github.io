# Limitações conhecidas (v3.1.0)

- **O avaliador ainda é automático.** A nota nova pune os erros que os críticos sabem achar (concordância predicativa, diálogo sem resposta ou em eco, elemento repetido, acúmulo de orações). Não mede relevância de cena, coerência psicológica nem qualidade literária. Não houve avaliação humana cega.
- **Crítico de concordância:** cobre sujeito com artigo + nome (+ locução com preposição) + verbo de ligação + adjetivo biforme conhecido. Concordância em outras posições não é verificada.
- **Diálogo:** a pergunta recebe resposta, recusa ou desvio, mas a resposta ainda sai do banco de falas por ato. Ela não responde ao conteúdo da pergunta. Há 0,35 pergunta sem resposta por mil palavras, vindas de caminhos sem destinatário.
- **Transação:** cobre o que a prosa mexe no mundo (instância, número, adjetivo, atributo, estado, dono). Mudanças de enredo feitas fora da frase (relações, objetivos) não passam pelo diário.
- **Tamanho dos capítulos:** com meta baixa (1.000 palavras), as cenas mínimas passam do alvo (1.700–2.400 palavras).
- **Jujutsu ainda está no núcleo** (`enredo.js`, `obra.js`, `universos.js`…).
- **`obra.js` continua grande.**
- **Memória (v3.1):**
  - A recuperação é lexical (BM25 sobre termos), não semântica: sinônimos não se encontram.
  - A lembrança narrada aparece no máximo duas vezes por cena, e só para o protagonista.
  - A memória discursiva (o que o leitor já sabe) é registrada, mas ainda não decide o que narrar.
  - A retomada refaz a obra desde o capítulo 1, conferindo os hashes, em vez de restaurar um estado salvo. É exata, mas custa o tempo dos capítulos já feitos. Um salvo feito com outra versão do motor é recusado se o texto mudou.
  - A melhora de qualidade medida é nula: empate dentro do ruído.
- As fases 4 a 8 da especificação não foram feitas (ver `ROADMAP.md`).
