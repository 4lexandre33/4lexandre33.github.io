# Manual: escrever com o universo do cânone

Gerado por `tools/procedural/relatorios-uc.mjs`.

## No site

Seção "Motor procedural": escolha o universo do cânone (One Piece, Naruto e Boruto, Jujutsu Kaisen, Bleach), a entrada, o arco de destino, o nome, o gênero e o poder. O resultado mostra a rota, o antagonista, os marcos mudados e a auditoria de coerência.

## Linha de comando

```
node tools/procedural/escrever.mjs --franquia one-piece --entrada irmao-de-dadan --alvo saga-alabasta --nome Kaito --poder 'a Mera Mera no Mi' --origem 'o Brasil de 2026' --auditar --rastro
```

Qualquer franquia de `canone/franquias` serve. Sem rotas na base, a ordem dos acontecimentos do cânone faz o papel de caminho.

## API

```js
const U = prepararUniverso(F, { entrada, alvo, protagonista: { nome, genero }, poder, origem, cenas });
const r = escreverProcedural({ semente, cenas, tom, destino }, { universo: U });
auditarCoerencia(U, r).violacoes; /* [] quando tudo é coerente */
```

## Como a coerência é garantida

1. **Começo**: a entrada aponta o ponto de corte; o estado no ponto diz quem existe e está vivo e a era.
2. **Rota**: o itinerário vai do lugar inicial ao lugar do antagonista do arco pelas ligações de navegação (liga), mantendo as passagens obrigatórias. Uma transição avança um passo; no fim da rota não há transição.
3. **Presença**: cada personagem está no lugar do acontecimento do cânone mais próximo do corte. Só age quem está no lugar atual (ou na região que o contém), quem viaja com o protagonista ou quem virou aliado. Ao chegar a um lugar, quem está ali é apresentado.
4. **Distância**: o antagonista que está longe entra por boato ou notícia; o clímax só acontece no lugar dele.
5. **Marcos**: a lembrança da obra fala do próximo marco válido; o ponto de divergência invalida o marco e tudo o que depende dele pelas causas.
6. **Regras**: com poder na ficha e uma regra que proíbe nadar, nenhum bloco mostra o protagonista nadando ou mergulhando.
7. **Verificador**: cada bloco é conferido antes de entrar (lugar, personagem, regra, marco); o recusado é trocado, e o motivo fica no rastro. O que entra por valor (objetivo, ameaça, notícia) é menção, não presença.

## Valores do universo

`{mundo}` · `{regiao}` · `{poder}` · `{org}` · `{marco}` · `{noticia}` · `{era}` · `{ameaca}`

## Núcleos do universo (57 em 26 funções)

- reencarnacao: 3
- chegada: 2
- reconhecimentoDoCanone: 3
- conhecimentoDoFuturo: 2
- pontoDeDivergencia: 3
- eventoAlterado: 2
- usoDePoder: 3
- poderDeOutroMundo: 2
- sistemaDePoder: 2
- regraDoMundo: 2
- treino: 2
- viagem: 2
- transicao: 2
- travessia: 2
- noticia: 3
- boato: 2
- hierarquia: 2
- lore: 2
- rota: 2
- encontroComCanonico: 2
- cenaCanonica: 2
- choqueDeRegras: 2
- lugar: 2
- estabelecimento: 2
- objetivo: 2
- apresentacaoDoAntagonista: 2
