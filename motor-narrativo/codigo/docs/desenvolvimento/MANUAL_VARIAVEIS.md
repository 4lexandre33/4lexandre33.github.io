# Manual: a aplicação preenche as variáveis

## Como pedir

- Site, painel do motor procedural: marque "deixar a aplicação preencher (ficha vazia)" e, se quiser, escolha a ambientação.
- Linha de comando: `node tools/procedural/escrever.mjs --auto --ambientacao fantasia --semente 4`.
- Código: `escreverProcedural({}, { ambientacao: 'moderno' })`; `r.gerado` traz a ficha que a aplicação montou.
- `auto: false` desliga; `entidades: []` desliga só as entidades; `auto: true` preenche também uma ficha parcial.

## O que a aplicação decide, e como

1. Tom: o da ficha; sem ele, um dos que combinam com a ambientação.
2. Ambientação: a pedida; sem ela, a do tom (aventura → fantasia, terror → sobrenatural, os outros → moderno).
3. Elenco: protagonista, antagonista, aliado e mentor, com nomes da ambientação e gênero sorteado; nenhum nome se repete nem é palavra comum.
4. Lugares: uma rota pelo papel de cada lugar (onde se vive, passagem, lugar selvagem, lugar sagrado).
5. Objeto central: da lista da ambientação; vira também entidade com o antagonista como dono.
6. Entidades: criatura no lugar selvagem, entidade no lugar sagrado, técnica só onde há poder e com dono, grupo com líder do elenco, evento onde se vive.
7. Valores: aposta, motivo e perigo entre variantes que o estado permite, pela semente da história.
8. Palavras: as variáveis léxicas escolhem substantivos pela ambientação e adjetivos, advérbios e locuções pelo tom, pela semente do bloco.
9. Verificação: bloco com palavra fora da época é recusado e trocado; valor que cite morto, ausente, criatura domada ou entidade selada é apontado.

Tudo pela semente: a mesma semente dá a mesma ficha e o mesmo texto; o sorteio só escolhe entre opções que já passaram pelos filtros.

## Ambientações

- **fantasia** (fantasia; época medieval; com poderes): lugares vila de …, floresta de …, templo de …, castelo de …, desfiladeiro de …, pântano de …, porto de …, ruínas de ….
- **moderno** (moderno; época atual): lugares bairro …, parque …, capela de …, centro de …, estação …, escola …, mata de ….
- **sobrenatural** (sobrenatural; época atual; com poderes): lugares cidadezinha de …, bosque de …, igreja velha de …, casarão …, cemitério de …, estrada de ….
- **ficcaoCientifica** (ficção científica; época futurista; com poderes): lugares estação …, colônia …, deserto de …, santuário de …, cinturão de …, cúpula ….

## Variáveis léxicas

`{~marcadorTempo}` (sub), `{~relogioParede}` (sub), `{~tempoCorrendo}` (sub), `{~imagemAntiga}` (sub), `{~fonteDeLuz}` (sub), `{~imagem}` (sub), `{~janela}` (sub), `{~mensagem}` (sub), `{~montaria}` (sub), `{~via}` (sub), `{~letreiro}` (sub), `{~recipiente}` (sub), `{~comida}` (sub), `{~cafe}` (sub), `{~somDeFundo}` (sub), `{~autoridade}` (sub), `{~roupa}` (sub), `{~arma}` (sub), `{~registro}` (sub), `{~cheiro}` (sub), `{~climaDoLugar}` (adj), `{~estadoDeAnimo}` (adj), `{~modoDeMover}` (adv), `{~modoDeFalar}` (adv), `{~derepente}` (adv), `{~fugir}` (loc), `{~entender}` (loc), `{~hesitar}` (loc), `{~acalmar}` (loc). Formas: `{~cat.o}` com artigo, `.um`, `.num`, `.no`, `.do`, `.ao`, `.pelo`, `.para`; `{~cat/A}` adjetivo concordando com a letra; `{~@:frio|fria}` concorda com o último substantivo léxico.
