/* GeoMannequin — Manual da DSL do NAME (para a pessoa e para a IA que converte a narrativa) e os prompts prontos.
   As listas (poses, expressões, objetos, interações, pegadas, ações, efeitos) saem dos dados do app: estão sempre em dia. */
import { NM_CORES, NM_BORDA, NM_FEITICOS } from "./name-dsl.js";
import { todasPoses, EXPRESSOES } from "./poses.js";
import { INTERACOES } from "./interacoes.js";
import { ACOES } from "./pegadas.js";
import { ACOES_LUTA } from "./acoes-luta.js";
import { TIPOS_OBJETO, CATALOGO, QD_ESPECIES, TONS, ELEMENTOS } from "../engine/index.js";
import { PRECONFIG, pcArvore } from "./preconfig.js";
import { NM_GOLPE } from "./name-dsl.js";
import { AM_MONSTRO_M } from "./animais.js";
import { NR, NR_FAMILIAS, NR_TONS, NR_VERSOES, NR_ESTRUTURAS, nrTotalVariantes } from "./narrativa.js";
import { listaGolpes, GL_CLASSES, ESGRIMA } from "./pegadas.js";
import { PEGADAS_FORMAS } from "./pegadas-formas-tabela.js";
import { listaPosesAcao2 } from "./poses-acao2.js";
import { listaAnimAcao2 } from "./anim-acao2.js";
import { AV_ESPECIES } from "../engine/index.js";
import { AV_POSES } from "./animais.js";
import { AV_VERBOS } from "./aves-anim.js";
import { CR_VERBOS } from "./criaturas-anim.js";
import { listaLocaisProntos, localPronto } from "./locais-prontos.js";
import { listaVeiculos } from "./veiculos.js";
import { NR_SUB_TOTAL } from "./narrativa-sub.js";
import { CR_POSES } from "./animais.js";
import { TONS_CENA } from "./quadros.js";
import { AMA_VERBOS, AMA_POSE_ANIM, listaAnimacoesAnimal, animacaoAnimal, amaAmostrar } from "./animais-anim.js";
import { listaPosesExtras, EXPRESSOES_EXTRA } from "./poses-extra.js";
import { listaInteracoesExtras } from "./interacoes-extra.js";
import { AM_POSES } from "./animais.js";
import { PD_JUNTAS, PD_PARTES, PD_DOC, pdFaixaMov, pdCodigoPose, pdCodigoAnimacao, pdValoresPose, pdParams } from "./pose-dsl.js";
import { posesSalvas } from "./pose-codigo.js";
import { AD_ACOES, AD_ESPERAS, adTipoDe } from "./acoes-dia.js";
import { LC_NADO, LC_PULOS } from "./locomocao.js";
import { GESTOS_CONVERSA, ATITUDES, TONS_FALA, PAPEIS_CONVERSA, CURVAS, AN_PARTES, bibliotecaAnimacoes } from "./animacao.js";

const mnLista = (a, n) => { const l = [...a]; return l.slice(0, n || l.length).join(", ") + (n && l.length > n ? "… (" + l.length + " no total)" : ""); };

const EXEMPLO_NAME = `semente 12
elenco
  Kai relevante corpo masculino atletico
  Mira relevante corpo feminino
  Tomo relevante corpo crianca
  povo figurante

local "Praça do mercado" unidade m origem (0,0)
  chao retangulo -15,-10 a 15,10 classe pedra
  sala "Padaria" retangulo -14,4 a -6,9 altura 3 porta lado sul janela lado leste
  nivel "Terraço" altura 2 retangulo 6,6 a 14,10
  escada de (8,2) ate (8,6) sobe-para norte altura 2
  poco "Poço" em (0,0)
  fileira 4 banca de (-10,-8) ate (2,-8) tamanho 1.6x0.8x1 classe madeira
  arvore em (11,-6) raio 1.5 altura 5
  marca "fonte" em (0,1.5)
  regiao "feira" retangulo -12,-9.5 a 4,-4

quadro 1 local "Praça do mercado" plano geral funcao "estabelecimento"
  povo 20..28 multidao em regiao "feira" olham: 50% Kai, 20% costas, resto aleatorio poses: caminhando:2 | empe:3
  Kai em (2,2) pose empe expressao determinacao
  Mira frente-de Kai distancia 2 olha Kai expressao surpresa

quadro 2 continua plano medio alvo Kai, Mira lado 3/4-direita
  Kai expressao raiva olha Mira
  Mira expressao medo

transicao tempo "Mais tarde"
quadro 3 local "Praça do mercado" plano inteiro alvo Tomo angulo plongee funcao "revelação"
  Tomo em marca "fonte" sentado expressao tristeza
  povo 6 fila em fundo olham: resto aleatorio mantem

quadro 4 continua plano close alvo Tomo lado frente tamanho grande
  Tomo expressao choro intensidade 0.8
`;

const EXEMPLO_FILME = `filme "O Pedido" fps 24 legendas
elenco
  Kai relevante corpo masculino
  Mira relevante corpo feminino
local "Praça" unidade m
  chao retangulo -15,-15 a 15,15 classe pedra
  banco "banco" em (3,4)
  mesa "mesinha" em (-0.45,-5.5) tamanho 0.5x0.5x0.8
  caixa "presente" em (-0.4,-5.55) tamanho 0.2x0.2x0.15 sobre mesinha
cena "Praça" local "Praça" hora tarde
  plano 1 duracao 9s
    Kai em (0,-6) vira-para (0,4)
    Mira em (1.2,4) vira-para Kai
    camera fixa frente-de Kai 14m altura 1.6m olha Kai
    0s Kai pega presente
    1s Kai anda-ate Mira
    0s Mira espera impaciente
  plano 2 corte duracao 5s
    camera sobre-o-ombro Kai alvo Mira
    0s Kai oferece para Mira sobreposicao
    0.4s Mira expressao surpresa
    1.2s Mira fala "Para mim?"
    3s Kai entrega presente para Mira
  plano 3 fusao 0.5s duracao 4s
    camera pov Mira olha Kai
    0s camera aproxima 30 em 2s
    1s Kai expressao alegria
    2s Kai acena
`;
function manualName() {
  const P = todasPoses(), X = Object.keys(EXPRESSOES), O = Object.keys(TIPOS_OBJETO), I = Object.keys(INTERACOES), G = Object.keys(ACOES), A = Object.keys(ACOES_LUTA), F = Object.keys(CATALOGO);
  return `MANUAL DA DSL DO NAME — GeoMannequin
=====================================
Para que serve: uma IA (ChatGPT, Claude, Gemini…) lê a sua narrativa e escreve este texto. O GeoMannequin transforma o texto
em quadros de name (storyboard de mangá): cenário geométrico, manequins posados, câmera e uma FICHA por quadro para a IA de
imagem fazer a arte final. Não há texto dentro dos quadros: o texto vai na legenda (retângulo vermelho) e no manifesto.

1. REGRAS GERAIS
- Um bloco começa numa linha SEM recuo; as linhas do bloco têm recuo (2 espaços).
- Blocos: semente · define · elenco · animacao · local · modelo · quadro · transicao · pagina.
- Comentários: "// texto", "-- texto" ou "# texto" (com espaço depois do #). Cores "#a1b2c3" não são comentário.
- Unidade padrão: METROS. Também: 30cm, 2.5m, 12R (R = unidade do manequim, 1 R ≈ 11,4 cm). Ângulos em graus.
- Coordenadas (x,z) vistas DE CIMA: x cresce para a DIREITA (leste), z cresce para CIMA na planta (norte, "para o fundo").
- Direção ("gira"): gira 0 = virado para o NORTE (+z); gira 90 = LESTE (+x); 180 = sul; -90 (ou 270) = oeste.
  Vale para pessoas e objetos (num objeto, gira 90 deita o comprimento dele ao longo de x).
  Altura é sempre separada (altura 3, base 1). Um ponto pode ser (x,z) ou (x,altura,z) quando a altura importa (câmera).
- Faixa sorteada: 3..6 (inteiro entre 3 e 6). Porcentagem: 60%. Texto com espaços: "entre aspas".
- Palavras-chave sem acento também valem (plongee, angulo, transicao). Nomes com espaço vão entre aspas.
- Tudo o que é sorteado depende da "semente": o mesmo texto com a mesma semente dá sempre os mesmos quadros.
- Erros dizem a linha e a palavra mais parecida ("Quis dizer …?"); um erro não impede os outros quadros.

2. ELENCO (quem é quem, por COR)
elenco
  Kai relevante corpo masculino atletico      ← cada relevante ganha uma cor fixa a história toda
  Mira relevante corpo feminino cor roxo       ← cor escolhida (opcional)
  Dom relevante corpo masculino veste "capuz preto"   ← aparência (vai para a legenda de cores e o manifesto)
  Tomo relevante corpo crianca                 ← crianca | menino | menina
  povo figurante                               ← TODOS os figurantes têm a mesma cor neutra (cinza)
  guardas figurante                            ← pode haver vários grupos (um por tipo de gente); cada um tem a sua linha no quadro
Cores dos relevantes, na ordem: ${NM_CORES.map(c => c[0]).join(", ")} (até 12). Figurantes: cinza.
Corpos: masculino | feminino [magro | medio | atletico | musculoso | cheio] · crianca | menino | menina. "tamanho 0.9" muda a escala.
"apelido Kaizinho" deixa usar outro nome. Nomes podem ter acento (Téo); nomes com espaço vão entre aspas.
A legenda das cores (manifesto + cartão) diz "vermelho = Kai".

3. LOCAL (o cenário, descrito com geometria)
local "Nome" [unidade m|R] [origem (x,z)|auto] [norte -z] [herda "Outro local"] [planta "imagem" linha N largura 20]
  norte -z: inverte o eixo z (use quando o "para cima" da imagem for z negativo); o padrão é norte = +z.
  A origem: se a IA escolheu um ponto (0,0) na imagem, escreva "origem (0,0)" e use as MESMAS coordenadas para os
  personagens. "auto" (padrão) centraliza o desenho, mas os personagens continuam na mesma conta: tudo bate.
  herda "Rua": copia o outro local e acrescenta o que vier (ex.: a mesma rua à noite, com lixo e um carro).
  planta "p1" linha 2: monta a partir de uma imagem de planta colorida anexada (veja o capítulo 9).
  Um local SALVO na biblioteca é usado só com o nome: "local "Praça do mercado"" (sem linhas) ou direto no quadro.

Peças do local (uma por linha):
  chao retangulo x0,z0 a x1,z1 [classe areia|grama|pedra|piso|terra|madeira]
  chao circulo em (x,z) raio 8
  parede linha (x,z)-(x,z)-(x,z) [altura 3] [espessura 0.25] [vao porta (x,z) largura 1] [vao janela (x,z) largura 1.2]
       ("vao" pode repetir quantas vezes quiser na mesma linha)
  muro linha …   ·   cerca linha … (cerca = 1,1 m, fina, de madeira)
  sala "Cozinha" retangulo x0,z0 a x1,z1 [altura 3] [porta lado sul [em 2] [largura 1]] [janela lado norte] [telhado]
       (os lados são norte = z maior, sul = z menor, leste = x maior, oeste = x menor; "em 2" = a 2 m do canto de x menor
        nos lados norte/sul, ou do canto de z menor nos lados leste/oeste; sem "em", a porta fica no meio)
  casa "Casa do Kai" retangulo … altura 6     ·   predio "Torre" retangulo … altura 20   (bloco fechado)
  escada de (x,z) ate (x,z) sobe-para norte altura 3      (escadaria: sobe de A para B; a altura é a do topo)
  escada de (x,z) ate (x,z) sobe-para leste base 1.6 altura 3.2   (lanço que COMEÇA a 1,6 m: escada em L = dois lanços
       e um nivel "patamar" altura 1.6 entre eles; "nivel "Patamar"" no lugar de "base" também vale)
  escada em (x,z)                                          (escada de mão, objeto)
  rampa de (x,z) ate (x,z) altura 1
  nivel "Terraço" altura 2 retangulo x0,z0 a x1,z1         (plataforma, mezanino, palco; "terraco", "palco" também)
  marca "porta" em (x,z) [nivel "Terraço"]                 (ponto com nome, para usar nos quadros)
  regiao "feira" retangulo x0,z0 a x1,z1                   (área com nome: figurantes "em regiao "feira"")
  <objeto> ["nome"] em (x,z) [gira 30] [tamanho LxPxA] [raio r] [altura h] [base h] [classe madeira] [cor #8a5a2b] [nivel "Terraço"]
  <objeto> encostado-em "Cozinha" lado norte [aos 2]       (encosta na parede de dentro da sala/região)
  <objeto> centro-de "Cozinha"   ·   <objeto> entre (x,z) e (x,z)   ·   <objeto> em marca "fonte"
  fileira 6 banca de (x,z) ate (x,z) [tamanho …] [variar 0.2]   (N objetos em linha; aceita as mesmas opções de um objeto:
       altura, classe, cor, gira…)
  grade-de 3x4 coluna de (x,z) ate (x,z)                         (grade C colunas × L linhas)
  circulo-de 8 arvore em (x,z) raio 6                             (N objetos em roda, virados para o centro)
  repetir 5: arvore em (i*3, 8)                                   (i = 0, 1, 2…; contas simples valem)
LOCAIS PRONTOS (parametrizados): local preset TIPO [largura 8] [profundidade 6] [altura 3] [semente 3] [padrao espinha] [densidade 1.5] ["Nome"]
  Tipos (com as MARCAS que cada um cria, para usar em "em marca …"): ${listaLocaisProntos().map(l => { const c = localPronto(l.tipo).codigo, mk = [...c.matchAll(/marca "([^"]+)"/g)].map(x => x[1]), nv = [...c.matchAll(/nivel "([^"]+)"/g)].map(x => x[1]); return l.tipo + " (" + l.desc + (mk.length ? "; marcas: " + mk.join(", ") : "") + (nv.length ? "; níveis: " + nv.join(", ") : "") + ")"; }).join(" · ")}.
  Medidas: largura = x (leste-oeste), profundidade = z (norte-sul), centro em (0,0); a "frente" (portão do castelo, porta da sala) fica no lado SUL (z negativo). Marca num nível (muralha, topo, píer) põe a pessoa em cima dele.
  A linha vira o bloco "local" inteiro (o mesmo código que você escreveria): depois use quadro … local "Nome" (o nome padrão é o do tipo, ex.: "Taverna").
  Também dá para usar direto: quadro 1 local "taverna" (sem a linha preset). Para guardar com seu nome: salve na biblioteca (site: Locais → Salvar; MCP: salvar_local).
Objetos: ${mnLista(O)}.
  Também valem: banca/balcão/barraca (caixas com nome), pilar (= coluna), "árvore", "poço".
  "tamanho LxPxA" = largura (x) × profundidade (z) × altura, em metros. "gira 90" gira no chão (graus; o mesmo sentido das pessoas: 0 = comprimento norte-sul, 90 = leste-oeste).
  Cores: por classe (parede, madeira, vegetacao, agua, pedra, areia, piso, grama, terra, tecido, metal, telhado) ou "cor #hex".
  Dois "chao" que se cobrem: o escrito DEPOIS fica por cima (ex.: piso de pedra e, depois, um tapete de grama).
  Limites: o palco vai até ±45 m do centro; uma peça tem no máximo 51 m de lado (divida um chão maior em partes).
  O que não existe (trem, trilho, carro, poste…): use caixa/cilindro/coluna com nome e tamanho ("caixa "vagão" em … tamanho 15x3x3.5").

4. QUADRO (um momento: um painel do name)
quadro [n] ["título"] [local "Nome" | continua | novo] [plano …] [angulo … [graus]] [alvo A, B] [lado …] [lente 35]
       [formato 16:9] [tamanho grande] [funcao "…"] [legenda "…"] [hora tarde] [camera (x,y,z) olhando (x,y,z)]
       [duracao 2s] [camera-move aproxima|afasta|panoramica-esquerda|panoramica-direita|orbita|sobe|desce|treme [quanto]]   (vídeo: cap. 12)
- local "X": troca de cenário (corte): tira personagens e figurantes do quadro anterior.
- continua (padrão): mesmo local, mesmas pessoas onde estavam (inclusive em cima de nível); escreva só o que muda.
  Figurantes também ficam; escrever de novo a linha de um grupo TROCA esse grupo ("mantem" acrescenta em vez de trocar).
- novo: mesmo local, mas começa vazio.
- plano: geral (o lugar todo) | conjunto | inteiro (corpo inteiro) | americano (joelhos para cima) | medio (cintura) |
         primeiro-plano (peito) | close (rosto) | detalhe | pov.
- angulo: normal | plongee (de cima) | contra-plongee (de baixo) | zenital | nadir | holandes [graus].
- lado (de onde a câmera vê o alvo): frente | 3/4 | 3/4-direita | perfil | perfil-direito | costas.
- alvo: em quem a câmera mira (padrão: quem está no quadro).
- formato: 16:9, 4:3, 3:4, 9:16, 1:1, 2:1, 21:9, vertical, horizontal, quadrado.
- tamanho (na página): grande | largo | alto | normal | pequeno | inserto. Função de clímax/impacto/revelação → grande.
- hora: manha | dia | meio-dia | tarde | entardecer | noite | interior (muda a luz e entra na legenda; vale até trocar de local).
- funcao: a função narrativa do quadro (estabelecimento, reação, ação, clímax, transição, detalhe, revelação…).
- A câmera foge sozinha de parede entre ela e o alvo (gira para o lado livre mais perto e avisa).

Personagem (uma linha por pessoa ou por grupo "Kai, Mira"):
  Nome [em (x,z) | em marca "m" | em centro | em fundo | em Outro]
       [frente-de | atras-de | ao-lado-de | esquerda-de | direita-de | perto-de Outro [distancia 1.5]]
       [nivel "Terraço" | sobre "mesa"]  [gira 90 | vira-para Outro | vira-para camera]
       [pose nome] [sentado | deitado | ajoelhado | agachado | correndo | caminhando | em-pe]
       [acao nome] [expressao nome [intensidade 0.7]] [olha Outro | olha (x,z) | olha camera]
       [segura objeto [como pegada]] [carrega | levanta | puxa | empurra | arrasta objeto]
       [interacao tipo com Outro] [efeito tipo [em maoDir]] [molejo 0.6] [fala "…" [tom raiva]] [sai]
       [gesto … ] [atitude … ] [papel … ] [ajustes finos] [anima … ]     (conversa e animação: cap. 11 e 12)
  "frente-de Kai" = na frente de Kai (para onde ele olha), virado para ele. frente-de/atras-de/ao-lado-de/perto-de aceitam
  pessoa, marca ou objeto pelo nome ("ao-lado-de "coluna 3"").
  Posição dentro de um "nivel" (plataforma, passarela) = a pessoa fica EM CIMA dele, sozinha.
  segura/empurra/carrega <objeto>: o nome dado no local (com aspas se tiver espaço) ou um TIPO da lista (aí um objeto novo,
  do tamanho da pessoa, aparece nas mãos). "como" escolhe a pegada (lista abaixo).
  interacao <tipo> com Outro: basta posicionar o primeiro; o outro vai para o ponto certo da interação.
  Se a posição cair dentro de parede/objeto, a pessoa sai pelo lado mais perto (aviso).
Figurantes (procedurais):
  povo 20..30 [multidao | grade | circulo | fila | arco] [em regiao "feira" | em fundo | em area (x,z) (x,z) | em (x,z) | em marca "m"]
       [perto-de Kai | em-volta-de Kai] [raio 8] [espacamento 0.8]
       olham: 60% Kai, 20% costas, 10% camera, resto aleatorio
       poses: empe:3 | caminhando:1        (peso depois dos dois-pontos)
       expressoes: alegria:2 | surpresa
       [mantem]   (mantem = não apaga os figurantes do quadro anterior)
  "povo em (3,4)" sem número = 1 figurante ali. Ninguém fica sobreposto (os figurantes se afastam).
Outras linhas do quadro:
  objeto caixa em (1,2)        (objeto só deste quadro em diante)
  legenda "Kai percebe a armadilha."   ·   fala "texto" (linha SOZINHA = narração, fica no manifesto; "Kai fala "…"" = Kai falando)
  dialogo Kai, Mira [tom tenso]   (cap. 11)
  escolha 60% Kai expressao raiva | 40% Kai expressao medo | nada
  repetir 3: povo em (1+i*2, 5)
  usar conversa(Kai, Mira)     (modelo definido antes: "modelo conversa(a, b)" + linhas com a e b)

Listas:
  Poses (${P.length}): ${mnLista(P)}. (com ou sem hífen: empe = em-pe)
  Expressões (${X.length}): ${mnLista(X)}.
  Ações com efeito (acao): ${mnLista(A)}.
  Interações a dois (${I.length}): ${mnLista(I)}.
  Pegadas (segura … como …): ${mnLista(G)}.
  Efeitos (efeito …): ${mnLista(F)}.

5. TRANSIÇÃO, PÁGINA, SEMENTE, VARIÁVEIS, MODELOS
transicao tempo ["Mais tarde"] | lugar | corte | flashback   (vale para o quadro seguinte; entra na legenda e no manifesto;
          é informação para a montagem e para a IA de imagem: não muda a cena sozinha)
pagina [grade 2x2|3|4|…] [leitura ocidental|japonesa]       (os quadros seguintes vão para uma página nova; japonesa = da direita)
semente 12                                                   (sorteios reproduzíveis)
define altura 3   →  use $altura
modelo conversa(a, b)
  a em (3,3) olha b
  b frente-de a distancia 1.5 olha a

6. LEGENDA (o retângulo vermelho da ficha)
- "legenda "…"" no quadro (ou no cabeçalho) manda. Sem ela, a legenda é automática: transição, local, função, quem está
  (com a cor), pose/ação, o que segura, interação, expressão, para onde olha e os figurantes (quantos, para onde olham).
- Falas NÃO entram na legenda (elas vão no manifesto). Para a IA de imagem, escreva legendas visuais e curtas.

7. A FICHA DO QUADRO (o que a IA de imagem recebe)
- Painel principal, borda VERDE (${NM_BORDA.verde}): o quadro na câmera real (perspectiva). É a referência da imagem final.
- Retângulo VERMELHO (${NM_BORDA.vermelho}) embaixo, texto BRANCO: a legenda de contexto (legível por OCR).
- Coluna da direita, em cima, borda AZUL (${NM_BORDA.azul}): planta (vista de cima) com paredes, objetos, pessoas nas cores, setas
  de direção e o cone da câmera.
- Coluna da direita, embaixo, borda AMARELA (${NM_BORDA.amarelo}): vista isométrica do local.
- Só as bordas são coloridas; dentro de cada painel está a cena como ela é.

8. COMO CORTAR A HISTÓRIA EM QUADROS (para a IA que escreve o name)
- Um quadro = um instante. Uma ação com começo, meio e fim vira 2 ou 3 quadros (preparação, golpe, resultado).
- Abra cada cena (lugar novo) com um plano geral ou conjunto (funcao "estabelecimento").
- Diálogo: alterne planos médios/close dos dois, mantendo o mesmo lado (regra dos 180°: o app avisa se cruzar).
- Reação emocional: close com expressão forte; clímax: tamanho grande, ângulo contra-plongee ou holandes.
- Tempo passou? "transicao tempo". Mudou de lugar? "transicao lugar" + novo local. Lembrança? "transicao flashback".
- Relevantes sempre com o mesmo nome do elenco; multidões como figurantes (um grupo por tipo de gente).
- Pense em 4 a 7 quadros por página; use "pagina" para cortar.
- "tamanho" tem dois sentidos: no QUADRO é o tamanho na página (grande, pequeno…); num OBJETO é LxPxA em metros.
- O que a DSL não tem (roupa detalhada, chuva, expressão muito específica): escreva na "legenda" do quadro.

9. LER UMA IMAGEM E DESCREVER O CENÁRIO (para a IA que olha uma foto, desenho ou planta)
Objetivo: transformar a imagem num "local" com números. Passo a passo:
 a) ORIGEM: escolha um ponto fácil de achar (um canto do piso, o centro de uma praça, a porta) = (0,0). Diga qual foi.
 b) EIXOS: olhando a planta de cima, x para a direita e z para cima (fundo). Numa foto em perspectiva, x = largura do chão
    da esquerda para a direita, z = profundidade (para longe da câmera). Mantenha em todas as peças.
 c) ESCALA por referência: porta ≈ 0,9–1,0 m de largura e 2,1 m de altura; pessoa adulta ≈ 1,75 m; degrau ≈ 18 cm de
    altura e 28 cm de piso; cadeira ≈ 45 cm de assento; mesa ≈ 75 cm de altura; carro ≈ 4,5 × 1,8 m; vaga ≈ 2,5 × 5 m;
    calçada ≈ 2–3 m; pé-direito de casa ≈ 2,7–3 m; andar de prédio ≈ 3 m.
 d) PIXELS → METROS: meça em pixels algo de tamanho conhecido (ex.: a porta com 40 px = 1 m → 40 px/m). Divida as
    outras medidas por esse número. Numa planta, use a escala desenhada se houver.
 e) ALTURAS: conte andares, degraus ou compare com a pessoa. Escada: altura do topo = degraus × 0,18 m.
 f) POSIÇÃO RELATIVA: quando não der para medir, use encostado-em, centro-de, entre, fileira, a distância de uma marca.
 g) NOMEIE marcas e regiões que a história vai usar (porta, balcão, janela, "feira", "palco").
 h) Escreva primeiro o chão (retângulo do terreno), depois paredes/salas, níveis e escadas, depois os objetos grandes,
    por último os pequenos. Prefira poucas peças certas a muitas inventadas.
Exemplo 1 (foto de uma sala vista da porta): porta embaixo = (0,0); a sala tem 4 portas de largura (4 m) e 5 m de fundo.
  local "Sala da Mira" unidade m origem (0,0)
    chao retangulo -2,0 a 2,5 classe madeira
    sala "Sala" retangulo -2,0 a 2,5 altura 2.8 porta lado sul janela lado norte
    // não existe "sofa" na lista: um banco com nome e tamanho faz o papel
    banco "sofá" encostado-em "Sala" lado oeste tamanho 2x0.9x0.8
    mesa encostado-em "Sala" lado norte tamanho 1.2x0.7x0.75
    marca "janela" em (0,4.6)
Exemplo 2 (planta de uma praça com escada para um terraço): centro da praça = (0,0); 30 × 20 m pelo desenho (barra de 10 m = 120 px).
  local "Praça" unidade m origem (0,0)
    chao retangulo -15,-10 a 15,10 classe pedra
    nivel "Terraço" altura 2 retangulo 6,6 a 14,10
    escada de (8,2) ate (8,6) sobe-para norte altura 2
    poco em (0,0)
    fileira 4 banca de (-10,-8) ate (2,-8) tamanho 1.6x0.8x1
    regiao "feira" retangulo -12,-9.5 a 4,-4
Planta colorida (do próprio app): anexe a imagem e escreva  local "Quintal" planta "p1" linha 1 largura 18 .

10. BIBLIOTECA DE LOCAIS
- Todo local pode ser SALVO (nome, código, miniaturas, marcas, regiões, tags, versões). No name, basta o nome:
  quadro local "Praça do mercado" … · local "Praça à noite" herda "Praça do mercado" (+ peças novas).
- No site: aba Name → Locais (salvar, abrir no palco, duplicar, exportar/importar). Pela IA (MCP): salvar_local, listar_locais, abrir_local.

11. CONVERSA E LINGUAGEM CORPORAL (gestos, atitudes, fala)
Quem conversa gesticula, mexe a cabeça e muda o peso do corpo. Na linha do personagem:
  gesto explicar [mao direita|esquerda|ambas] [intensidade 0.8]
  atitude cabecaInclinada [intensidade 0.6]        (várias atitudes podem somar)
  fala "Você mentiu!" tom raiva                     (boca de fala no tom + um gesto sorteado, se não houver gesto)
  papel ouvinteCetico   ·   conversa com Mira papel falante   (escolhe gesto + atitude + rosto pelas tags)
  tom pergunta                                       (tom da fala/rosto)
Ajustes finos (graus; cm onde diz):
  pescoco inclina 15 abaixa 10 gira 5 · coluna inclina 8 lado 5 torce 10 · ombros caidos 0.5 · ombro direito abaixa 0.4
  perna esquerda afasta 10cm joelho 12 frente 5cm · pe direito 15cm para direita|esquerda|frente|tras · braco direito levanta 20 abre 10 cotovelo 30
No quadro: dialogo Kai, Mira [tom tenso] → quem fala (quem tem "fala" na linha dele, ou a vez, alternando) gesticula; os outros ouvem olhando para ele.
Quem manda (do mais forte para o mais fraco): gesto/atitude escritos na linha > papel > dialogo > gesto sorteado da fala. Quem já tem gesto ou papel na linha não é mexido pelo dialogo.
Unidades e sentidos: ângulos em graus; "ombros caidos 0.5" e "ombro direito abaixa 0.4" vão de 0 a 1 (fração do movimento máximo);
  "pescoco inclina" e "coluna lado": positivo = para o lado DIREITO do personagem, negativo = para o esquerdo; abaixa/inclina (coluna) positivo = para frente;
  "mao direita", "mao esquerda" ou "mao ambas" (lado do personagem). Ajustes somam à pose: escreva depois da pose.
Partes do corpo (para filtros e biblioteca): cabeca (pescoço e cabeça), tronco (coluna e pelve), ombros, bracoDireito/bracoEsquerdo, maoDireita/maoEsquerda,
  pernaDireita/pernaEsquerda, rosto, corpo (deitar, altura), lugar (posição e giro no chão).
Gestos (${Object.keys(GESTOS_CONVERSA).length}): ${Object.entries(GESTOS_CONVERSA).map(([k, g]) => k + " [" + g.tag + "]").join(", ")}.
Atitudes (${Object.keys(ATITUDES).length}): ${Object.entries(ATITUDES).map(([k, g]) => k + " [" + g.tag + "]").join(", ")}.
Tons de fala: ${Object.keys(TONS_FALA).join(", ")}.
Papéis: ${Object.keys(PAPEIS_CONVERSA).join(", ")}.

12. ANIMAÇÃO (quadros-chave) E VÍDEO
Bloco de animação (sem recuo), chaves com recuo:
  animacao "chegar" duracao 1.4s [relativa] [loop] [curva suave] [tags "Locomocao/Chegar"] [salvar]
    chave 0s pose empe
    chave 0.7s pose passo move frente 0.4
    chave 1.4s pose empe gesto acenar move frente 0.8
  Numa chave: pose, expressao [intensidade], gesto [mao …] [intensidade], atitude [intensidade], ajustes finos (cap. 11), move frente/lado (m) giro (graus),
  curva (até a próxima chave), fala ["texto"] [tom raiva] (sem texto = boca falando genérica, reutilizável).
  As chaves se ACUMULAM: cada chave parte da anterior (só a "pose" recomeça do zero). "chave 0s" sozinha (vazia) vale: é o ponto de partida.
  "move" é a posição em relação ao COMEÇO (move frente 0.4 e depois move frente 0.8 = andou 40 cm e depois mais 40 cm).
  Só o que muda entre as chaves entra na animação (ela fica parcial e reutilizável).
  "relativa" = guarda as diferenças para a primeira chave (vale a partir de qualquer pose: "pe direito 15cm para direita" funciona em pé, agachado…).
  Numa relativa, pose/gesto/expressão também viram diferenças (ex.: o quanto o braço sobe do começo ao gesto).
  Repetir um trecho (acenar 3 vezes): escreva as chaves de ida e volta, ou use "loop" na animação inteira.
  "olha Mira [so-cabeca|so-olhos|corpo]" numa chave: dali em diante a cabeça (e os olhos) seguem Mira; a cabeça chega em ~0,3 s (padrão: so-cabeca, para não brigar com "move giro").
  "segurar 0.3s" numa chave: o corpo para naquela chave por 0,3 s (pausa dramática) e o resto anda para depois.
  Cabeçalho: fps 1–60 · velocidade 2 (duas vezes mais rápida; 0.5 = câmera lenta) · em-dois / em-tres (cada desenho fica 2 ou 3 quadros) · travar-pes (o pé de apoio não escorrega).
  "salvar" = vai para a biblioteca de animações.
No quadro:  Kai anima chegar [depois acenarSim] [instante 0.5s]   (o quadro mostra o fim, ou o instante; o vídeo toca tudo)
Cabeçalho do quadro:  duracao 2s  ·  camera-move aproxima|afasta|panoramica-esquerda|panoramica-direita|orbita 30|sobe|desce|treme
  (o número opcional é o quanto: aproxima 40 = 40% mais perto; orbita 30 = 30 graus; padrão: aproxima 40, afasta 60, panorâmica 20, orbita 30, sobe/desce 15)
Vídeo (animatic): cada quadro dura "duracao" (ou o tempo da animação mais longa / da fala mais longa); as animações tocam e a câmera se move → GIF/WebM/PNG (site: Animação → Vídeo do name; MCP: video_name).
  No topo do name:  video fps 24 [em-dois|em-tres] [velocidade 1.5] [sem-vida]
  Cabeçalho do quadro: velocidade 0.5 (só aquele quadro, ex.: câmera lenta no impacto).
  Câmera no tempo (dentro do quadro):  camera 1.5s plano close alvo Kai lado 60 [elevacao 10] [lente 85] [angulo plongee]
    a câmera do quadro é a do instante 0; ela vai suave até cada chave de câmera (pode ter várias).
  No vídeo, sozinho: a boca segue a fala letra a letra (~13 letras/s; vírgula fecha 0,25 s, ponto 0,45 s); todos piscam (~a cada 3,5 s) e respiram
    ("sem-vida" desliga); objetos seguros acompanham a mão; quem atravessa outra pessoa num quadro do vídeo vira aviso ("Kai e Mira se atravessam").
Curvas: ${Object.keys(CURVAS).join(", ")}. Partes do corpo: ${Object.keys(AN_PARTES).join(", ")}.
Animações prontas (${bibliotecaAnimacoes().listar().length}): ${bibliotecaAnimacoes().listar().map(a => a.nome).join(", ")}.

13. OLHAR, VIRAR E GIRAR (quem olha para quem, girar 360° com os pés)
Olhar de verdade é em cadeia: os OLHOS fazem até ~35° para os lados (~25° para cima/baixo), a CABEÇA até ~60°, o TRONCO ajuda e, se o alvo
estiver mais atrás que isso, o CORPO vira (fica ~35° do alvo e a cabeça/olhos fecham o resto).
  Kai olha Mira                 (natural: olhos → cabeça → tronco → corpo, o que precisar)
  Kai olha Mira so-cabeca       (os pés/corpo NÃO viram — cabeça, olhos e a torção do tronco alcançam ~150° para o lado; mais que isso o quadro avisa e a legenda diz "tentando olhar")
  Kai olha Mira so-olhos        (só os olhos; bom para "olhar de canto")
  Kai olha Mira corpo           (o corpo todo vira para Mira)
  alvo: alguém do elenco, camera, um objeto ("olha Mesa"), ou (x,z) em metros.
Conferência automática: depois do quadro, cada olhar (na linha do personagem, no dialogo e nas chaves "olha" das animações) é medido; se faltar mais de 10° o aviso diz quanto falta e o que usar ("olha … corpo" ou "vira-para …").
Diálogo: "dialogo Kai, Mira [tom tenso] [de-frente|lado-a-lado|aberto|livre]"
  de-frente (padrão) = os corpos viram um para o outro · lado-a-lado = ombro a ombro (corpos para a frente, cabeças viradas) ·
  aberto = 3/4, meio virados para o norte (teatro) · livre = não mexe nos corpos. "Frente" aqui = o norte (+z, o mesmo que gira 0): monte a câmera do lado norte (lado frente de quem olha para o norte) para ver os rostos.
  Quem tem "vira-para", "gira" ou "anima" na linha não é virado. Quem só tem "atitude" ganha também papel e gesto do dialogo (para não ganhar, escreva um gesto ou um papel na linha, ou use dialogo … livre só para os corpos).
SEQUÊNCIA NO QUADRO: várias animações da MESMA pessoa no mesmo quadro (gira, vira-para … passos, anda-ate, anima) tocam UMA DEPOIS DA OUTRA, na ordem escrita
  (ex.: "Kai anda-ate Mira" e na linha seguinte "Kai gira 360 pivo" = anda e depois gira). Pessoas diferentes tocam ao mesmo tempo. "anima A depois B" também encadeia.
VIRAR:
  Kai vira-para Mira            (instantâneo: o quadro mostra já virado)
  Kai vira-para Mira passos     (anima: vira com passos de verdade, entra no vídeo)
  Kai gira 90                   (instantâneo: fica virado a 90° — número = direção no mundo)
GIRAR NO LUGAR (anima, com os pés; até 360° e além, ex.: 720 pivo):
  Kai gira 360 passos [esquerda|direita]   — pisa em 4 passos (90° cada); o pé de apoio fica PRESO no chão e o corpo gira em volta dele;
                                              o pé livre sai pelo calcanhar, gira no ar e desce reto; a coxa gira ao contrário (até ~22°) e o resto é a bola do pé
  Kai gira 360 pivo             — pirueta na ponta de um pé, a outra perna recolhida (passé), a cabeça presa num ponto e virando de uma vez (spotting)
  Kai gira 360 luta             — base baixa (joelhos dobrados), 3 passos curtos e rápidos
  Kai gira 360 salto            — impulso, giro no ar, aterrissa dobrando os joelhos
  Ordem do corpo ao virar: olhos e cabeça ANTECIPAM → ombros/tronco → pelve → pés (a cabeça chega antes).
  Sentido: esquerda = para a esquerda DO PRÓPRIO PERSONAGEM (ângulo positivo; ele termina virado para o mesmo lado que "gira 90" absoluto, +x);
  pense sempre na esquerda/direita do PERSONAGEM, não na bússola da planta (a planta é vista de cima, e de cima a esquerda dele aparece do outro lado);
  direita = para a direita dele (negativo). Sem sentido escrito: vale o sinal do número (360 = esquerda, −360 = direita). Use sempre "esquerda/direita" do personagem, não "horário".
  Prontas na biblioteca: girar45E/D, girar90E/D, girar180E/D, girar360E/D, girar360E/D_pivo, girar720E_pivo, girar360E/D_luta, girar360E/D_salto.
ANDAR ATÉ:
  Kai anda-ate Mira [correndo] [parar 1.2]   (para a ~90 cm de uma pessoa/objeto; "parar" muda a distância em metros)
  Kai anda-ate (3,2) · Kai anda-ate marca "porta" · Kai corre-ate Mira
  Vira com passos se precisar, anda com passadas do tamanho do corpo (criança dá passos menores), desvia do primeiro objeto alto no caminho e, no fim, olha para quem foi encontrar.
TEMPO E QUADROS POR SEGUNDO (fps 1–60):
  fps | uso
   6–8  | animatic rápido (rascunho, leve)
   12   | animação limitada / mangá animado (padrão do editor)
   24   | cinema (com "em-dois" = 12 desenhos por segundo, o clássico)
   30   | vídeo
   60   | vídeo fluido / câmera lenta depois
  em-dois / em-tres: repete cada desenho 2 ou 3 quadros (mesmo fps, menos desenhos, aspecto de animação tradicional).
  velocidade: 2 = duas vezes mais rápido; 0.5 = metade (câmera lenta). Vale no cabeçalho da animação, do quadro, ou no "video" do topo.
  segurar 0.3s (numa chave): pausa naquela pose. A duração listada da animação já conta a velocidade e as pausas (1,6 s a velocidade 0.8 + segurar 0.4 s = 2,4 s).
LIMITES (o que ainda NÃO faz, para ninguém prometer):
  - o pé de apoio fica preso, mas o pé livre pode arrastar alguns cm rente ao chão no começo do passo (sai pelo calcanhar); salto: só o giro no ar, sem física;
  - "anda-ate" desvia de UM objeto (o primeiro no caminho), não de pessoas, e não sobe escada sozinho;
  - "olha" numa chave segue o alvo no lugar em que ele está no fim do quadro;
  - mão que segura objeto: o objeto acompanha, mas a pegada não se reajusta ao andar;
  - esbarrão é só aviso (centro a centro < 30 cm), não desvia;
  - boca: ritmo por letra (não é fonema de verdade), em português.

14. POSES E ANIMAÇÕES POR TEXTO (juntas, atalhos, ciclo, derivar, picotar, juntar, pular, nadar…)
EDITOR (site → Texto): digite uma junta e um PONTO (ombro.) → aparecem os lados com a junta acesa na miniatura; depois do "(" aparecem os movimentos com os limites;
  pose. / anima. / expressao. / gesto. → listas com miniatura: as poses e animações escritas no próprio texto e as já salvas no catálogo (Ctrl+S salva as marcadas com "salvar"). F1 = ajuda da palavra; Alt+↑/↓ = muda o número
  sob o cursor (Shift = passo maior); Tab no começo da linha (pose, ciclo, animacao, derivar, picotar, juntar, camada) = trecho pronto; Ctrl+S = salvar no catálogo.
  Com o cursor dentro de um bloco pose/ciclo/animacao a prévia ao lado mostra a pose em 3 vistas ou a animação tocando (barra de tempo, "Ver no boneco", "No palco").
POSE:
  pose "nome" [de OUTRA-POSE] [salvar] [tags "A/B"]
    junta.lado(movimento valor, movimento valor …)      (lado: direito | esquerdo | ambos; sem lado = os dois)
  Valor sozinho = a junta fica NESSE valor; "+10" / "-10" = soma ao que já estava. Graus; mão/olhos/boca em % (fecha 80%); corpo(sobe 30cm).
  Passou do limite da articulação → fica no limite e aparece um aviso. "salvar" = Minhas poses, com miniatura (usa em qualquer quadro: Kai pose nome).
JUNTAS (movimento: faixa):
${Object.entries(PD_JUNTAS).map(([j, J]) => "  " + j + (J.lado ? ".lado" : "") + (J.apelidos ? " (= " + J.apelidos.join(", ") + ")" : "") + ": " + Object.keys(J.mov).map(m => m + " " + pdFaixaMov(j, m, "R")).join(" · ")).join("\n")}
ATALHOS (numa pose, numa chave ou depois de "soma"):
  agacha [60%] · ajoelha direito|esquerdo|os-dois · senta chao|cadeira|calcanhares|cocoras · peso direito|esquerdo [70%] · inclina frente|tras|direita|esquerda [graus]
  olha baixo|cima|direita|esquerda|frente [graus] · sobe 30cm · deita costas|brucos|lado · espelha [PARTES] · mistura POSE 50% · copia PARTES de POSE · zera [PARTES]
  PARTES: ${Object.keys(PD_PARTES).join(", ")}.
  Exemplo:
    pose "pedido" de empe salvar
      ajoelha direito
      ombro.direito(frente 70) cotovelo.direito(dobra 20)
      olha cima 15
CHAVES COM JUNTAS:  chave 0.4s ombro.direito(frente 90) cotovelo.direito(dobra 20) agacha 30%
  "move frente/lado/giro" numa chave: frente + = para onde ele olha; lado + = para a ESQUERDA dele; giro + = vira para a esquerda dele (metros e graus).
  Um atalho ou junta escrito depois de outro na mesma pose vale por cima (ex.: cabeca(gira-esquerda 30) e depois "olha frente" = a cabeça volta à frente).
CICLO A PARTIR DE UMA POSE (andar, correr, engatinhar…):
  ciclo "nome" de POSE [duracao 1s] [corre] [passagem POSE|auto] [anda 1.4m] [voo 5cm] [salvar]
    (linhas com recuo ajustam a pose antes, como num bloco pose)
  Faz A → passagem → A ESPELHADA → passagem espelhada → A, em loop. "troca pernas por pose X" leva junto a altura do corpo da pose (ajoelhado fica no chão). A passagem automática: a perna de trás passa dobrada, a de apoio estica (em pé).
  O pé da frente de A é o apoio até a passagem (pés presos). "anda" = metros por ciclo (padrão: a distância entre os pés da pose × 2).
ANIMAÇÃO A PARTIR DE OUTRA (derivar):
  animacao "nova" de OUTRA [salvar]        e, com recuo, uma operação por linha (valem em ordem):
    troca PARTES por pose POSE [fixo]      as partes partem da pose, com o movimento original por cima ("fixo" = paradas). Trocar as pernas tira os pés presos e gira no lugar.
    troca PARTES por anima OUTRA           as partes vêm de outra animação
    soma junta(…) | soma ATALHO             soma um ajuste na animação toda (soma tronco(frente 25))
    tira PARTES                             tira partes (ficam como o personagem estiver)
    chave 0.5s junta(…)                     uma chave nova só com o que for dito
    trecho 0.2s a 0.8s | trecho 25% a 75%   fica só com um pedaço (lugar e giro recomeçam dali)
    ate 90 | ate metade | ate 0.5s          nos giros: corta no ângulo exato (15, 30, 45, 60, 90, 180…) e pousa os dois pés
    reverte · espelha · repete 3 · vai-e-volta · amplitude 70% [PARTES] · estica 2s · velocidade 1.5
  Exemplos:
    animacao "girar-ajoelhado" de girar360E salvar
      troca pernas por pose ajoelhado
    animacao "giro45" de girar360D
      ate 45
JUNTAR E CAMADA (no cabeçalho):
  animacao "combo" junta A, B, C [mistura 0.2s]          uma depois da outra; o lugar e o giro continuam de onde a anterior parou
  animacao "andar-acenando" camada A [PARTES] + B [PARTES]  ao mesmo tempo: B manda nas partes dele (ou nas pedidas), A no resto
  Animação relativa + absoluta juntas: tudo vira absoluto a partir de em pé. Um ciclo em loop (andarCiclo) dentro de "camada" continua andando enquanto a outra toca.
  PARTES valem com hífen ou juntas: braco-direito = bracoDireito. Nos modelos de sintaxe, [colchetes] = opcional (não se escreve o colchete).
  Uma animação pode usar outra escrita mais abaixo no texto (é lida numa segunda volta).
MOVIMENTOS PRONTOS (no quadro, como "gira" e "anda-ate"):
  Kai pula [${Object.keys(LC_PULOS).join("|")}] [1m] [altura 40cm] [direita|esquerda]   (antecipação, voo no tempo da gravidade, aterrissagem amortecida)
  Kai mergulha [altura 0.5m] [fundo 1m]     (da borda, de cabeça)
  Kai nada [${Object.keys(LC_NADO).join("|")}] [3m]   (de costas ele se deita para trás e vai na direção da CABEÇA = para trás de onde estava virado:
    para nadar de costas rumo ao norte, vire-o para o sul antes — "gira 180 nada costas 4m"). Ele parte em pé (deitar é com ele); se terminar fora da água, aviso.
  Kai engatinha [2m] · Kai rasteja [2m] · Kai anda-agachado [2m] · Kai cai frente|tras|lado · Kai levanta-se [de costas|brucos] · Kai rola direita|esquerda [2 voltas]
  Na biblioteca: puloLugar, puloFrente, puloAlto, puloLado, puloCorrida, mergulhar, nadarCrawl…, engatinhar, rastejar, andarAgachado, cairFrente…, levantarDeBrucos, levantarDeCostas, rolarDireita, rolarEsquerda.
ÁGUA: no local, a peça "agua" (ex.: agua "piscina" em (0,0) tamanho 6x10x1.4) tem a superfície no TOPO dela. Quem "nada" dentro dela fica na linha da água;
  a legenda diz até onde a água chega (tornozelos, joelhos, cintura, peito, pescoço, submerso, nadando, boiando). Nadar fora da água vira aviso.
LIMITES: a água é só desenho (sem respingo físico nem empuxo); nado e mergulho são ciclos animados; rolar e engatinhar não desviam de nada;
  "troca pernas" numa animação com pés presos gira no lugar (os joelhos não ficam presos no chão como os pés).

15. FILME: filme → cena → plano (vídeo longo por texto)
Um FILME é uma sequência de PLANOS (shots). Cada plano tem duração, câmera e linhas com TEMPO. O fim de um plano é o começo do
seguinte (continuidade): quem andou continua onde parou; quem foi cortado no meio de uma ação começa o próximo plano do ponto do corte.
  filme "O Pedido" fps 24 [16:9] [legendas] [ouvintes fixos] [em-dois] [sem-vida]
  elenco / local …                       (como no name)
  cena "Praça" local "Praça" hora tarde
    plano 1 [corte | fusao 0.5s | escurece 0.8s | clareia 0.6s] [duracao 6s]
      Kai em (0,-6)                       linhas SEM tempo = arrumação do começo do plano (posição, pose, vira-para…)
      camera …                            câmera do plano (capítulo 16)
      0s Kai anda-ate Mira                linha com TEMPO = acontece nesse segundo do plano
      1.5s-3s Mira expressao alegria      intervalo: a mudança dura de 1,5 s a 3 s
      depois Kai oferece para Mira        começa quando a anterior (do mesmo personagem) termina
      junto Mira olha Kai                 começa junto com a linha anterior
      4s Mira fala "Obrigada!"            fala com boca no tempo (e legenda, se o filme tiver "legendas")
      marca "virada" 5s                   marca de tempo (vai para a lista de planos)
  Sem "duracao": o plano dura até a última coisa terminar + 0,6 s. Com "duracao" e uma ação mais longa: o plano corta no meio (aviso) e o
  PLANO SEGUINTE CONTINUA a ação de onde parou (Teo corre no plano 2 e segue correndo no plano 3), a não ser que nele essa pessoa receba outra
  ordem antes de terminar ou seja reposicionada ("Teo em (x,z)"). Não repita a ação no plano seguinte: ela já continua.
  Saída: "plano 9 sai escurece 1s" (o fim do plano vai para o preto; clareia = branco). Fim do filme: "filme … fim escurece 1.5s".
  Comandos instantâneos (expressao, olha, vira-para, pose) viram transições suaves de 0,45 s; "lento" (0,8 s), "rapido" (0,25), "seco" (0,15).
  Transições entre planos: corte (seco), fusao (um plano some sobre o outro), escurece (sai e entra pelo preto), clareia (pelo branco).
  Tudo que existe no name também vale numa linha de plano (gesto, atitude, segura, efeito, pula, nada, cai, levanta-se…).

  CABEÇALHO DO PLANO: plano 3 [corte|fusao 0.6s|escurece 0.8s|clareia] duracao 6s [plano close alvo Kai lado 3/4] [lento 50%] [sai escurece 1s]
    A transição é SEMPRE no cabeçalho do plano (não existe linha "transicao" dentro da cena). O enquadramento no cabeçalho é a câmera inicial
    quando o plano não tem linha "camera …"; com linha "camera", ela manda (e os avisos de composição do cabeçalho são ignorados).
  POSTURA NO TEMPO: 1s Kai senta · ajoelha · deita · agacha · levanta · levanta-se (do chão) · cai [frente|tras|lado]
16. CÂMERA DE CINEMA (no plano: a câmera do plano e mudanças no meio dele)
  BASES (onde a câmera está):
    camera plano medio alvo Kai [lado 3/4] [elevacao 10] [lente 50]   enquadramento clássico, parado (close, medio, americano, inteiro, geral, detalhe…)
    camera segue Kai [atras|frente|esquerda|direita] [distancia 3m] [altura 1.7m] [suave 0.4]   acompanha (com atraso natural)
    camera fixa frente-de Kai 12m [altura 1.6m] [olha Kai]           fixa LONGE na frente dele: vê-lo chegar
    camera fixa em (x,altura,z) olha Kai                              fixa num ponto do local (metros)
    camera pov Mira [olha Kai]                                        visão de Mira (dos olhos dela; ela some do quadro); "olha" fixa o olhar
    camera sobre-o-ombro Kai alvo Mira [lado esquerdo]                plano e contraplano de conversa
    camera presa-em Kai                                               presa no corpo (câmera de ação)
  ENQUADRAMENTO ("camera plano …"): é calculado com as pessoas no começo do plano (ou no instante da linha "Ns camera …"); quem anda pode sair
  do quadro — para acompanhar use "segue". "lado frente|3/4|perfil|costas" conta a partir de para onde o alvo está virado nesse instante.
  MUDANÇAS NO TEMPO (numa linha "camera Ns …" ou "Ns camera …"; "em 2s" = quanto dura):
    orbita 90 · eleva 20 · abaixa 15 · sobe 1m · desce 0.5m · grua 2m · aproxima 30 · afasta 40 · travelling frente|tras|esquerda|direita 2m
    panoramica 30 · inclina 10 · lente 85 · zoom 2 · tremida 0.6 · alvo Mira (troca o foco) · corte (troca de uma vez, sem movimento)
  UNIDADES: orbita/eleva/panoramica/inclina em GRAUS (eleva + = câmera mais alta olhando para baixo; inclina + = aponta mais para cima, − = mais para baixo;
    orbita e panoramica: + e − giram em sentidos opostos); sobe/desce/grua em metros (grua sobe a câmera e meio tanto o alvo); aproxima/afasta em %
    da distância; zoom = fator da lente (2 = dobra os mm); lente em mm (24 aberta, 50 normal, 85 retrato); tremida 0 a 1. Bases aceitam "lente N" (camera pov Mira lente 24).
  Exemplos:
    camera fixa frente-de Kai 12m altura 1.6m olha Kai        (Kai vem andando em direção à câmera)
    2s camera orbita 180 em 3s                                 (dá meia volta em torno do alvo durante 3 s)
    4s camera corte plano close alvo Mira                       (corte seco para o close de Mira)
    camera 3s eleva 30 em 1s                                    (sobe o ângulo: vira plongée)
  A câmera nunca entra num corpo: se fosse entrar, é puxada para fora (e avisa). Na POV, aproxima/afasta viram zoom de lente.
  Uma base em 0 s sem "em" é corte (a câmera do plano começa nela); bases depois de 0 s vão suavemente, a não ser com "corte".

17. AÇÕES, CICLOS E ESPERAS (o que se repete e o que segura)
  AÇÃO acontece uma vez e SEGURA a pose final até a próxima coisa: oferece, pede, entrega, recebe, aponta, cruza-bracos, cai-de-joelhos…
  As passageiras voltam sozinhas: acena, cumprimenta, bebe, le, atende, olha-relogio, encolhe-ombros, chora, ri, coca-cabeca, espreguica, boceja, comemora, suspira, bate-palmas.
    1s Kai oferece para Mira        (vira para Mira, olha e oferece)
    Kai acena mao-esquerda · Kai aponta (3,4) · Kai acena volta (força a voltar) · Kai aponta segura (força a segurar)
  ANDAR E CORRER (deslocam a pessoa): Kai anda [4m] [para (x,z)|Mira|marca "x"] · Kai corre [8m] [para …] · Kai anda-ate Mira · Kai corre-ate (0,10) parar 1.2
    sem "para": anda para a frente dele. Velocidade: andar ≈ 1,3 m/s, correr ≈ 2,1 m/s (10 m correndo ≈ 5 s; planos curtos cortam e o seguinte continua).
  CICLO no lugar repete até o fim do plano, até a próxima animação da pessoa ou "por 3s": Kai anima correrCiclo por 3s (corre parado: esteira), nada, engatinha…
  ESPERA é viva (respira, troca o peso, olha em volta, nunca igual) e dura o que precisar:
    0s Mira espera [${Object.keys(AD_ESPERAS).join("|")}] [por 5s]
  TRANSIÇÃO de postura: senta, levanta, levanta-se, ajoelha, deita, agacha, cai (posturas mudam o corpo inteiro; "Kai anima ajoelhar" também vale).
  OBJETOS NO TEMPO:
    0s Kai pega copo                 estica o braço e segura (o copo vem para a mão no meio do gesto; ponha o objeto a até ~0,8 m, na frente dele —
                                     o "pega" não anda até o objeto: use antes "anda-ate copo")
    2s Kai entrega copo para Mira    passa de mão: Mira recebe com as duas mãos
    4s Mira larga copo               cai no chão (com gravidade)
    1s Kai joga bola para Mira       voa em arco; se for para alguém, ele pega. "joga bola para (3,2)" = cai no ponto
    3s Kai efeito energia_mao em mao-direita     efeito aparece no tempo dele (efeitos: catálogo)
  Objetos no local: copo "copo" em (0.8,0) sobre mesa (fica em cima da mesa).

18. PRINCÍPIOS DE ANIMAÇÃO (o que o texto faz por você e o que você pode pedir)
  Já automático: ANTECIPAÇÃO (as ações vão um pouco para trás antes de ir), ASSENTAMENTO (passam um pouco e voltam), TEMPO e
  ESPAÇAMENTO (curvas suaves, saída/entrada), ARCOS (cada junta gira: mãos e pés andam em arco naturalmente), ENCAIXE entre ações
  (0,25 s de mistura), VIDA (respiração, piscar, peso), QUEM ESCUTA OLHA para quem fala.
  Você pede no fim da linha:
    exagera 140%      mais amplitude (cartoon); 70% = contido
    sobreposicao      cabeça, punhos e mãos chegam ~0,1 s depois do resto (follow-through); "solto" = 0,16 s
    lento · rapido · seco · pesado      ritmo (pesado = mais lento e assentado)
    volta · segura · por 3s             volta para a pose de antes / fica / dura isso
  SILHUETA: se uma mão ficar na frente do corpo vista desta câmera, aparece aviso com a sugestão (orbita 30 ou abrir o braço).
  LIMITE HONESTO: o manequim é rígido — não há squash & stretch (esticar/achatar o corpo). Use exagera e poses mais abertas.

19. FALAS, ROSTO E SOM
  4s Mira fala "Você veio!" [tom alegre]     boca no ritmo das letras; quem escuta vira a cabeça para quem fala (desliga: filme … ouvintes fixos)
  1s-2s Kai expressao surpresa intensidade 0.8 · 2s Kai olha Mira · 3s Kai olha camera
  "legendas" no cabeçalho do filme: a fala aparece embaixo do vídeo. O pacote leva falas.srt (tempo de cada fala) para dublar ou pôr áudio.
  Som de verdade não é gerado: o vídeo é mudo; o .srt e a lista de planos dão o tempo exato para quem fizer o áudio.

20. EXPORTAR: MP4, PACOTE PARA A IA DE VÍDEO E CÓDIGO
  Site → Texto → aba Filme: o plano onde está o cursor, animado, com a lista do que acontece. Botões: "Filme → MP4" (H.264),
  "MP4 do plano", "Pacote para IA" (.zip com filme.mp4, um MP4 por plano, roteiro-de-planos.md, planos.json, prompts.txt, falas.srt, folha).
  Navegador sem WebCodecs (ou página fora de https): baixa os quadros em PNG com o comando ffmpeg para juntar.
  MCP: filme_texto (compila e mostra os planos), plano_previa (tira de quadros de um plano), exportar_filme (MP4 ou pacote; usa o ffmpeg do computador).
  Tempo: cada quadro leva ~0,1–0,3 s; 1 minuto a 24 fps ≈ 1440 quadros. Para rascunho: fps 12 e largura 640.
  CÓDIGO: toda pose e animação (prontas e suas) vira texto desta linguagem e volta igual:
    site → Texto → aba Biblioteca → "Ver código" / "Copiar" / "Catálogo .md" (tudo num arquivo, sempre atualizado)
    MCP: catalogo_dsl, codigo_de_pose, codigo_de_animacao.   Comandos que aparecem no código gerado:
    valor PARAM N [PARAM N…]   (um parâmetro direto, quando não há junta para ele) · animacao … relativa desde-neutra mantem
    (desde-neutra = os deltas contam a partir da pose neutra; mantem = guarda também o que fica parado)
  VÁRIAS DE UMA VEZ: escreva vários blocos pose/animacao no mesmo texto e "Salvar no catálogo" (Ctrl+S) grava todos os marcados com "salvar".

21. EXEMPLO COMPLETO
${EXEMPLO_NAME}

EXEMPLO DE FILME
${EXEMPLO_FILME}

22. ANIMAIS QUADRÚPEDES E MONTARIA
  Manequim simplificado: tronco (cilindro com peito e anca), pescoço, cabeça com focinho, orelhas, rabo e 4 pernas de 3 segmentos com casco.
  Espécies: ${Object.keys(QD_ESPECIES).join(", ")} (também pônei, burro, dromedário, cabra, vaca, cão, lobo, gata…).
  ELENCO:   Trovão animal cavalo [sela] [escala 1.2] [cor #8a5a2b]        Rex animal cachorro        Duna animal camelo escala 0.9
  NO QUADRO OU PLANO (sem tempo = arruma; com tempo = acontece):
    Trovão em (0,0) gira 90 · Trovão vira-para Kai · Trovão olha Mira · Trovão escala 1.5 · Trovão sela
    Trovão pose ${Object.keys(AM_POSES).join("|")}   (ou os verbos: empina, deita, senta, come/pasta, levanta, atento)
    0s Trovão anda|trota|galopa|corre [15m] [para (x,z)|Kai]     0s Trovão galopa-ate (12,4)
    Os cascos ficam plantados: a passada sai do comprimento da perna (passo 4 tempos, trote em diagonais, galope com voo).
    Velocidades (escala 1): cavalo 0,9 / 2,7 / 5,9 m/s (passo/trote/galope) · camelo 1,1 / 3,2 / 7,1 · cachorro 0,5 / 1,5 / 3,3 · ovelha 0,4 / 1,2 / 2,8.
    Com escala, a passada cresce junto. Planeje: 15 m a galope ≈ 2,5 s.
  MONTARIA: Kai monta Trovão (senta na sela; com tempo: "1s Kai monta Trovão") · 4s Kai desmonta [direita|esquerda]
    Montado, a pessoa acompanha o balanço da sela, o giro e a andadura; os braços ficam livres para gestos (acena, aponta).
    "Kai monta Trovão" vale também sem tempo (arruma o começo do plano) e num quadro de name. O cavaleiro continua montado nos planos seguintes,
    mesmo que o cavalo seja reposicionado ("Trovão em (x,z)"), até "desmonta".
  CARGA E SEGUIR: Trovão carrega "mala" (objeto do local vai no lombo) · Rex segue Kai (anda atrás da pessoa, passo/trote/galope conforme a distância).
    "segue" só anda no FILME (quadro a quadro). Num quadro de name, que é um instante, ponha o animal onde quer ("Rex em (x,z)").
    Os animais não entram na legenda de cores das pessoas: cada espécie tem sua cor (troque com "cor #rrggbb").
  CÂMERA: os animais servem de alvo como pessoas: camera segue Trovão lado direita distancia 6m · camera plano inteiro alvo Trovão lado perfil.
  MCP: animais (espécies, poses, marchas e exemplo).

23. ESCALA, VOO E ORIENTAÇÃO (gigantes, anões, fadas; corpos e objetos em qualquer ângulo)
  ELENCO (tipo de corpo):  Golias gigante [4] · Atlas tita · Toco anao · Lumi fada · Pingo miniatura · Kai escala 0.5 · Kai tamanho 2
    O número depois do tipo É a escala (gigante 4 = 4×; sem número = 3,5×). Valem junto: relevante, cor, veste, corpo.
    gigante = 3,5×, titã = 10×, anão = 0,62× com pernas curtas e cabeça maior, fada = 0,12× pairando, miniatura = 0,2×. Faixa: 0,03× a 30×.
    Tudo acompanha a escala: passada e velocidade de andar, alcance, câmera (enquadramentos, distâncias e limites), chão e apoio.
  NO PLANO: Kai escala 3 (muda no meio da história) · Lumi paira 1.5m · Lumi voa (sobe 1 m) · 0s Lumi voa-ate Golias altura 6m · Lumi pousa
    Lumi sobre-mao Golias [esquerda] (a mão vira de palma para cima e a fada fica de pé nela) · Lumi sobre-ombro Golias · Lumi sobre-cabeca Golias
    O apoio vale naquele quadro/plano; nos seguintes ("continua") a fada fica onde estava. Se o gigante mudar de pose ou lugar, repita a linha
    (ex.: "Lumi sobre-ombro Golias" para trocar da mão para o ombro). Para ir voando até a mão: "0s Lumi voa-ate Golias altura 2m" e depois "sobre-mao".
  ORIENTAÇÃO DO CORPO: Kai inclina-corpo 30 [frente|tras] · Kai tomba-corpo 45 · Kai de-lado · Kai de-cabeca-para-baixo (gira o corpo inteiro)
  ORIENTAÇÃO DE OBJETOS (no local): caixa "c" em (2,2) inclina 30 · coluna "tronco" em (-2,2) tamanho 0.4x0.4x3 tomba 90 · deitado · de-pe
    (gira = em volta do eixo vertical; inclina = para a frente; tomba = de lado; a base é recalculada para o objeto encostar no chão).

24. PÁGINA, BALÕES E WEBTOON (mangá, comic, A4, quadrado; tira vertical)
  PÁGINA: pagina formato manga|comic|a4|quadrado|webtoon|livre [leitura japonesa|ocidental] [grade 2x3] [margem 40] [calha 14] [sangria] [dupla] [splash]
    manga = B5 (182×257), comic = 6,625×10,25", a4, quadrado. sangria = a arte vai até a borda; dupla = página dupla (spread); splash = 1 quadro na página toda.
  QUADRO (tudo no CABEÇALHO do quadro): quadro 3 … tamanho pequeno|normal|grande|largo|alto|inserto|splash · borda diagonal [12] | nenhuma | grossa
    "sem-borda" = "borda nenhuma". "tamanho" vale nas páginas; no webtoon a altura de cada quadro segue o formato da imagem.
    Diagonal = painel inclinado (ação); sem borda = quadro aberto (calma, memória). A ordem de leitura segue a leitura da página (japonesa: da direita para a esquerda).
  BALÕES (automáticos a partir das falas, com o rabicho apontando para a BOCA de quem fala e sem cobrir rostos):
    Kai fala "…" (oval) · Kai pensa "…" (nuvem com bolinhas) · Mira grita|berra "…" (estourado) · Kai sussurra|cochicha "…" (tracejado)
    Kai fala-radio|radio "…" (zigue-zague: telefone, rádio, TV) · narra "…" ou narrador "…" (caixa de narração no canto)
    Os balões ficam na ordem de leitura (o primeiro a falar mais acima e no começo da leitura) e perto de quem fala.
  WEBTOON: o espaço entre quadros é TEMPO. No CABEÇALHO do quadro: ritmo momento|acao|sujeito|aspecto|lugar|tempo|cena · respiro [1.5]
    Espaço ANTES do quadro (tira de 800 px): momento 50 px · acao 90 · sujeito 120 · aspecto 160 · lugar/tempo 420 · cena 520 · sem ritmo 110
    (420 depois de uma "transicao"). respiro N soma N × 260 px de vazio (pausa dramática; sem número = 1). Valor de ritmo errado dá erro.
    Exporta como tira de 800 px de largura em fatias de 1280 px.
  RITMO (McCloud): momento-a-momento (câmera lenta), ação-a-ação, sujeito-a-sujeito (conversa), cena-a-cena (salto), aspecto-a-aspecto (clima, mangá), non-sequitur.
  EXPORTAR: site → Texto → botões "Páginas PNG", "Páginas PDF", "Webtoon", "CBZ". MCP: paginas_hq (PNG/PDF/CBZ) e webtoon (tira e fatias).

25. DIRETOR AUTOMÁTICO E COMPOSIÇÃO
  diretor auto (linha solta no texto, vale para todos) ou "camera auto"/"diretor" no cabeçalho de um quadro ou plano. Também: cobertura auto.
    O diretor só decide o que você NÃO escreveu: plano/lado/ângulo escritos no cabeçalho ganham dele.
  EIXO DE 180°: "lado" conta a partir de para onde o ALVO está virado (frente = de frente para ele). Dois personagens frente a frente com o MESMO
    lado ficam filmados de lados opostos da linha entre eles (cruza o eixo). Na conversa use 3/4 para um e 3/4-direita para o outro (ou diretor auto).
    Escolhe plano, lado e ângulo pela FUNÇÃO e pelo conteúdo: estabelecimento/troca de local → geral; fala → sobre-o-ombro/médio alternando;
    emoção (surpresa, medo, grito) → close; clímax/ação → ângulo baixo; nunca repete o mesmo plano 3 vezes e respeita o EIXO de 180° entre os dois que conversam.
  ALTERNATIVAS: quadro 4 … alternativas 6 (ou MCP quadro_alternativas): 6 versões do mesmo quadro (médio 3/4, close contra-plongée, geral plongée, americano perfil,
    inteiro de costas, primeiro plano holandês) para escolher.
  AVISOS DE COMPOSIÇÃO (aparecem com os erros): cabeça cortada pela borda, olhar sem espaço à frente (lead room), três quadros seguidos no mesmo plano,
    câmera que cruza o eixo de 180°, mão na frente do corpo (silhueta).

26. VÍDEO AVANÇADO, PÉS NO CHÃO E AUDITOR
  CÂMERA: camera caminho (x,altura,z) (x,altura,z) (x,altura,z)… em 5s [olha Kai]   — percurso suave passando por todos os pontos (metros)
    Sem tempo na frente começa no início do plano; "2s camera caminho …" começa aos 2 s. As curvas (entra/sai/linear) valem para caminho, vertigo e os movimentos.
    0s camera vertigo aproxima|afasta 50 em 3s   — dolly zoom: a câmera anda e a lente compensa (o alvo fica do mesmo tamanho, o fundo estica)
    Curvas de tempo em qualquer movimento: … em 2s linear | entra (começa devagar) | sai (freia no fim) | suave (padrão)
  TEMPO DO PLANO: plano 2 duracao 3s lento 50% (câmera lenta: a tela dura 6 s) · acelera 200% · congela 1.5s por 1s (a imagem para 1 s nesse ponto)
    "duracao" é o tempo da AÇÃO escrita (as linhas 0s…3s); o vídeo dura duracao ÷ velocidade + congelamentos (a lista de planos mostra os dois).
  PERCURSO A PÉ: 0s Kai anda por (0,0) (3,1) (3,4) · corre por … (vira nos cantos, passadas do tamanho do corpo)
  PASSES EM VÍDEO: MCP exportar_filme passes ["contorno","openpose","profundidade"] → passes/*.mp4 no .zip (referência para ControlNet de vídeo).
  LINHA DO TEMPO (site → Texto → aba Filme): uma faixa por pessoa/animal e uma da câmera; clique numa barra para ir à linha; arraste para mudar o segundo.
  PÉS NO CHÃO: o ciclo de andar tem 4 poses por passo (contato, recepção, passagem, impulso) e o corpo avança no ritmo do pé de apoio (pé parado no chão).
    As animações prendem o pé de apoio automaticamente no filme (menos nado, rolar, cair, deitar, voo). Gestos passageiros voltam sozinhos à pose de antes.
    Para soltar o chão: "Kai paira 0.05m" (folga) ou animações de voo.
  AUDITOR: MCP auditar_animacoes (ou site → Texto → "Auditar animações") mede em cada animação quanto o corpo afunda no chão (cm), quanto o pé apoiado
    escorrega (cm/s) e se termina longe da pose de partida. Limites: afunda > 3,5 cm ou escorrega > 12 cm/s (corrida 40, transições 30) = problema.
  SOM: não há áudio; falas viram legendas e .srt e os tempos ficam na lista de planos.

27. PRÉ-CONFIGURAÇÕES DE CENA E CÂMERA (${PRECONFIG.length} prontas, em árvore)
  São situações comuns de filme, série, anime e quadrinho já resolvidas: onde cada um fica, para onde olha, a pose sugerida e a CÂMERA.
  A câmera é RELATIVA às pessoas: mudou alguém de lugar, a câmera vem junto (no filme ela acompanha a cada quadro).
  DUAS FORMAS (dentro de um quadro ou de um plano):
    cena preset ID com Kai, Mira [em (x,z)] [gira 90] [espelhado] [sem-poses] [lente 50]   — arruma as pessoas (e cadeiras/mesa) E põe a câmera
    camera preset ID com Kai, Mira [lente 50] [espelhado]                                  — SÓ a câmera (as pessoas ficam onde você pôs)
    Os nomes entram na ordem dos PAPÉIS (A, B, C…; M = o animal). Sem "com", usa quem está no quadro na ordem em que apareceu.
    No filme: "2s camera preset … em 1s" troca suave aos 2 s; "corte" troca seco. Os movimentos de câmera (aproxima, orbita…) somam por cima.
  ID = caminho na árvore, com pontos: dialogo.dois.frente.ombro-a-dir. Basta o fim se for único (ex.: "ombro-a-dir" acha o primeiro).
  ÁRVORE (grupos de primeiro nível): ${Object.entries(pcArvore().filhos).map(([k, n]) => k + " (" + (function c(x) { return x.itens.length + Object.values(x.filhos).reduce((s, f) => s + c(f), 0); })(n) + ")").join(" · ")}
  DIÁLOGO A DOIS — arranjos: frente (1,2 m) · perto (0,55 m) · distancia (5 m) · mesa · sentado-em-pe · em-l · lado · andando · banco · costas
    planos de cada arranjo: mestre-perfil, dois-3-4-a/b, ombro-a-dir/esq, ombro-b-dir/esq (SOBRE O OMBRO / over-the-shoulder, OTS),
    sujo-a/b (close sujo: "dirty single", um pedaço do ombro do outro na borda), limpo-a/b (close limpo: "clean single"), medio-a/b, pov-a/b,
    cinquenta (50/50 de perfil), aereo, baixo-a, alto-b. Lado a lado: frontal, frontal-inteiro, costas, perfil-a/b, close-a/b, ombro-a, baixo, aereo, geral, pes.
  PLANO E CONTRAPLANO: ombro-a-dir (B fala) ↔ ombro-b-esq (A responde) ficam do MESMO lado do eixo (regra dos 180°). Misturar dir com dir cruza o eixo.
  OUTROS GRUPOS: dialogo.tres.* (triangulo, linha, dois-contra-um, mesa) · grupo.* (equipe em V, roda, fila, marcha, reuniao, cercado, costas) ·
    combate.* (confronto, guardas, golpe, chute, duelo, impasse, caido, vitoria, energia, impasse-tres, um-contra-todos) · um.ENQUADRAMENTO.ANGULO
    (olhos|close|primeiro-plano|medio|americano|inteiro|conjunto|geral × frente|tres-quartos|perfil|costas|plongee|contra-plongee|holandes|zenital|nadir) ·
    emocao.* · estabelecimento.* · movimento.* (e movimento.perseguicao.*) · suspense.* · romance.* · poder.* · objeto.* (inserts) · pov.* ·
    animal.montaria.* (A monta M) · animal.companheiro.* · escala.* (gigante/pequeno/fada) · anime.* · hq.* · camera-movimento.* (com o movimento sugerido).
  EIXO (180°) E "espelhado": a câmera de um preset fica de um lado da linha entre A e B. Mantenha A e B na MESMA ordem nos quadros seguidos
    (com Kai, Mira … com Kai, Mira): os planos "-a"/"-b" já ficam do mesmo lado. Trocar a ordem (com Mira, Kai) inverte o lado e dá o aviso
    "a câmera cruzou o eixo"; "espelhado" põe a câmera do outro lado (use num quadro para corrigir, ou de propósito para virar a cena).
  JUNTO COM OUTRAS LINHAS: "cena preset" escreve, naquele ponto, as linhas "Kai em (…) gira … pose …" (e cadeiras/mesa); as linhas DEPOIS dele
    mudam por cima (Kai pose X, Mira expressao Y, falas). Num quadro "continua" o preset reposiciona quem ele cita. "camera preset" só mexe na câmera
    e vale para o quadro todo (a última linha de câmera ganha). Planos de olhos/detalhe cortam a cabeça de propósito (sem aviso).
  TRÊS PESSOAS: dialogo.tres.ARRANJO — triangulo (A na frente, B à direita de A, C diante de A) · linha (três lado a lado) · dois-contra-um
    (A e B juntos, C de frente para eles) · mesa (A e C nas cabeceiras, B no lado). O eixo principal é A–C: ombro-a-c ↔ ombro-c-a ficam do mesmo lado;
    ponha em A e C quem DISCUTE e em B quem observa/media. Para B: ombro-b-a, ombro-b-c, dois-ab, dois-bc, close-b. Cadeiras e mesa vêm com o preset (não precisa de local).
  ANIMAIS: papel M = o animal ("cena preset animal.montaria.perfil com Kai, Trovão" põe Kai montado). Para perseguição a cavalo use
    movimento.perseguicao.* com os CAVALEIROS (A = quem foge, B = quem persegue): a câmera segue os cavaleiros e, com eles, os cavalos.
  EXEMPLO: quadro 3 tamanho grande
             cena preset dialogo.dois.frente.ombro-a-dir com Kai, Mira em (2,0) gira 90
             Mira fala "Você voltou."
  VER TODAS: site → Biblioteca → Pré-configurações (árvore com miniaturas); no editor de texto digite "preset " e depois "." para descer na árvore;
    catálogo (docs/catalogo-dsl.md, seção Pré-configurações); MCP: preconfiguracoes (lista/busca com miniaturas) e aplicar_preconfiguracao.

28. ANIMAIS ANIMADOS, POSES EXTRAS, TONS E EFEITOS NO TEMPO
  ANIMAÇÕES DE ANIMAL (filme): Trovão anima NOME [por 3s | 10 m | 2 vezes]   (${listaAnimacoesAnimal().length} animações)
    ${listaAnimacoesAnimal().map(a => a.nome || a).join(", ")}
    Verbos diretos: 1s Trovão ${Object.keys(AMA_VERBOS).slice(0, 30).join(" · ")} … e ${Object.keys(AMA_POSE_ANIM).join(" · ")} (animados no filme).
    Marchas: anda (passo) · andadura · trota · meio-galope (canter) · galopa · galopa-fuga (dispara, foge) · esgueira (espreita) · anda-de-re · passo-lateral.
    Transições sem tranco: passo-para-trote, trote-para-galope, frear-galope, parar, arrancar-*; curvas: curva-esq/dir (-trote/-galope); vira-*, meia-volta, pivo-traseiro.
  O QUE CADA ANIMAÇÃO ANDA (cavalo escala 1; outras espécies e escalas: proporcional ao tamanho). "anima" ANDA de verdade: o animal termina adiante.
    ${(function () { const t = []; for (const x of listaAnimacoesAnimal()) { try { const a = animacaoAnimal(x.nome, "cavalo"), mv = (amaAmostrar(a, a.duracao - 1e-3) || {}).mover || {}, f = mv.frente || 0, l = mv.lado || 0, g = mv.giro || 0;
      t.push(x.nome + " " + a.duracao.toFixed(1).replace(".", ",") + "s" + (a.loop ? " (ciclo)" : "") + (Math.abs(f) > 0.05 ? " " + f.toFixed(1).replace(".", ",") + "m" : "") + (Math.abs(l) > 0.05 ? " lado " + l.toFixed(1).replace(".", ",") + "m" : "") + (Math.abs(g) > 1 ? " gira " + Math.round(g) + "°" : "")); } catch (e) { } } return t.join(" · ").replace(/(.{1,150})( · |$)/g, "$1$2\n    ").trim(); })()}
    Ciclo + "por 3s" ou "10 m" repete até o tempo/distância; "galopa 25m" é a marcha simples. Posição: o validador (MCP validar_name) e a aba Filme mostram onde cada um está.
  MONTAR ANIMADO (filme): 2s Kai monta Trovão (pé no estribo, sobe, senta: 1,5 s) · 6s Kai desmonta [esquerda|direita] (1,3 s).
    O cavaleiro sai de ONDE ESTÁ e vai até a sela: deixe-o em pé ~1 m ao lado esquerdo do animal (ex.: Kai em (−1,0) e Trovão em (0,0) gira 0) para ficar natural.
    "Kai monta Trovão sem-animacao" põe montado na hora. Montado, o cavaleiro inclina com a marcha e o pulo; olhar para trás: "olha Mira" (o tronco gira até ~60°).
  EXEMPLO DE PERSEGUIÇÃO (filme):
    elenco / Kai relevante / Mira relevante / Trovão animal cavalo sela / Sombra animal cavalo sela
    cena "fuga" tom quente → plano 1: Kai em (-1,0) · Trovão em (0,0) · Sombra em (0,-12) · Mira monta Sombra sem-animacao · camera preset animal.montaria.perfil com Kai, Trovão
      0s Kai monta Trovão · 1.6s Trovão anima arrancar-galope · 1.6s Sombra anima trote-para-galope
    plano 2: camera preset movimento.perseguicao.perfil com Kai, Mira · 0s Trovão anima galope por 4s · 0s Sombra anima galope por 4s

  POSES EXTRAS (já incluídas na lista do capítulo 4): ${listaPosesExtras().length} poses novas (combate, conversa, dia a dia, emoção) e ${Object.keys(EXPRESSOES_EXTRA).length} expressões novas.
    Poses: Kai pose guardaBoxe | espadaGuardaAlta | maosAoAlto | ajoelhadoRendido | discursando | maoNoQueixo | ... (lista inteira no catálogo e no autocomplete)
    Expressões novas: ${Object.keys(EXPRESSOES_EXTRA).join(", ")}
  INTERAÇÕES EXTRAS (${listaInteracoesExtras().length}): luta, armas, rendição, equipe, afeto, conversa, treino — Kai interacao NOME com Mira.
    ${listaInteracoesExtras().map(x => x.nome).join(", ")}
  TOM DA CENA (cor do quadro inteiro): no cabeçalho "quadro 2 tom sepia" ou na cena "cena \"noite\" tom noite" (vale para os planos dela).
    Tons: ${Object.keys(TONS_CENA).join(", ")}
  TRÊS "tom" DIFERENTES (cada um vale para o que vem antes dele na linha): na FALA (fala "…" tom raiva: jeito de falar), no CABEÇALHO do quadro/cena
    (tom sepia: cor da imagem inteira) e no EFEITO (efeito fogo tom quente: cor do efeito). Mãos: maoDir = mao-direita, maoEsq = mao-esquerda (os dois valem).
  EFEITOS — cores e tons: Kai efeito NOME [em mao-direita|cabeca|pes|(x,z)|(x,y,z)|objeto "copo"|tela] [elemento fogo] [cor #ff0] [tom quente]
    [nivel 3] [escala 1.5] [colorido|nanquim] [texto "BAM"] [camada frente|tras] [por 2s] [cresce|pulsa|some|pisca|surge] [para Mira]
    Elementos (paletas): ${Object.keys(ELEMENTOS).join(", ")}
    Tons do efeito: ${Object.keys(TONS).join(", ")}
    No filme, no tempo: "1.5s efeito explosao em (2,0) cresce por 1s" (efeito da cena) ou "1s Kai efeito aura_sombria pulsa por 3s".

29. FUNÇÕES NARRATIVAS E HISTÓRIA PROCEDURAL (${NR.size} funções × ${Object.keys(NR_VERSOES).length} versões × ${Object.keys(NR_TONS).length} tons = ${nrTotalVariantes()} variantes)
  Uma linha vira vários quadros (mangá/webtoon) ou planos (animação), com preset de cena e câmera, poses, emoções, efeitos, falas e tamanho do quadro:
    narrativa FAMILIA.FUNCAO[.VERSAO[.TOM]] com Kai, Mira [formato manga|webtoon|animacao] [tom epico] [versao suspense] [semente 3]
    historia ESTRUTURA com Kai, Mira [formato manga] [tom sombrio] [quadros 24] [semente 7] [variacoes 4] [funcoes gatilho.chamado,cerco.encurralado,desfecho.vitoria]
  FAMÍLIAS: ${Object.entries(NR_FAMILIAS).map(([k, v]) => k + " (" + v + ")").join(" · ")}
  FUNÇÕES: ${[...NR.keys()].join(", ")}
  VERSÕES: ${Object.entries(NR_VERSOES).map(([k, v]) => k + " = " + v).join(" · ")}
  TONS: ${Object.entries(NR_TONS).map(([k, t]) => k + (t.cena ? " (cor " + t.cena + ")" : "")).join(" · ")} — mudam as expressões, o ângulo do momento forte, a cor e o efeito de ênfase.
  ESTRUTURAS: ${Object.entries(NR_ESTRUTURAS).map(([k, e]) => k + " (" + e.nome + ", " + e.passos.length + " passos)").join(" · ")}
  Papéis: A = protagonista, B = o outro (antagonista, par, mentor), C = terceiro; a ordem dos nomes em "com" dá os papéis. Quem falta no elenco entra sozinho.
  "historia" sorteia funções, versões e tons pela semente; com "variacoes K" gera K histórias e fica com a de maior NOTA (tensão perto da curva ideal
  — sobe até ~80% e cai no fim —, variedade de planos e quadros perto do pedido). Para ver todas e escolher: MCP gerar_historia (devolve as K com nota).
  Cada função começa largando o que estava na mão ("Kai guarda") e em pé, se a primeira batida não diz a pose. Depois de gerar, o texto é seu: edite à vontade.
  "quadros N" aproxima o tamanho (troca versões: impacto encurta; suspense/lenta alongam; tira passos do meio se precisar).
  Mistura com quadros seus: os quadros gerados continuam a cena (quem e onde); escreva os seus depois com "continua". "formato" da linha já põe a página certa.
  VERIFICAÇÃO NARRATIVA → VISUAL (automática no texto com narrativa/historia — "sem-corrigir" desliga; também no MCP): compila, lê os avisos e corrige sozinho — eixo de 180° (espelhado),
  cabeça cortada (abre o plano), olhar sem espaço, três planos iguais seguidos — e diz o que corrigiu e o que restou.

30. ARMAS, INSTRUMENTOS E GOLPES (objetos de mão sólidos e poses já segurando)
  Objetos de mão: espadas (katana, espadaLonga, espadaCurta, sabre), adaga, kunai, shuriken, martelo, maca, machadoDuplo, bastaoBo, foice, tridente, nunchaku,
    chicote, besta, pistola, rifle, escudos (broquel, escudoCavaleiro, escudoTorre), varinha, cajadoMagico, orbe, tocha, lanterna, instrumentos (violao, guitarra,
    violino, arcoViolino, flauta, trompete, microfone, baqueta) e do dia a dia (celular, livro, xicara, garrafa, guardaChuva, bandeira, vassoura, carta, chave…).
  Kai segura katana (pegada padrão) · Kai segura katana como kamaeJodan [rastro [elemento fogo]] · Kai guarda (tira da mão) · Kai larga katana (deixa cair).
  GOLPES (${listaGolpes().length}, pegadas com a arma certa na mão, dedos sem atravessar e arma fora do corpo): ${listaGolpes().map(g => g.nome).join(", ")}
  Classes: ${Object.entries(GL_CLASSES).map(([k, v]) => k + " = " + v[1]).join(" · ")}
  No filme, um golpe de ataque depois da preparação desenha o RASTRO da ponta (de onde veio até onde parou): "0s Kai segura katana como kamaeJodan" ·
    "0.5s Kai segura katana como katanaCorteDescendente rapido" ("sem-rastro" desliga). Num quadro parado, peça "rastro".
  POSES DE AÇÃO (${listaPosesAcao2().length}): esquiva, defesa, pulo, flutuar, voo, fuga, perseguição, parkour, reação, poder, gigante/minúsculo, confronto —
    ${listaPosesAcao2().map(p => p.nome).join(", ")}
  ANIMAÇÕES DE AÇÃO (${listaAnimAcao2().length}, "0s Kai anima NOME"): ${listaAnimAcao2().map(a => a.nome).join(", ")}

31. AVES (bípedes com asas) E QUADRÚPEDES COM OSSOS
  Elenco: Falcao animal falcao · Roca animal aguia escala 5 sela · Avi animal avestruz sela. Espécies de ave: ${Object.keys(AV_ESPECIES).join(", ")}.
  Poses de ave: ${Object.keys(AV_POSES).join(", ")}. No filme: ${Object.keys(AV_VERBOS).join(", ")} (ex.: "0s Falcao decola" · "depois Falcao voa 6m").
  Olhar e câmera: animais servem de alvo (Kai olha Falcao · camera segue Roca lado; a distância da câmera cresce com o tamanho do animal).
  Para montar, ponha a pessoa ao lado do animal a uma distância que cresça com a escala (≈ largura do animal/2 + 1 m); "Kai monta X" anima a subida.
  Pousar: Falcao pousa-em Kai ombro|mao|cabeca|braco. Montar: Kai monta Roca — só se a sela estiver a ≥ 0,85 m do chão (ave) ou ≥ 0,55 m (quadrúpede); senão o erro diz a escala mínima.
  Esqueleto: "Trovao animal cavalo ossos" (ou "Trovao ossos" na linha) mostra os ossos (coluna, costelas, escápula, pelve, patas com boleto e casco).

32. EFEITO DE A ATÉ B (no corpo, no objeto ou na tela)
  Partes do corpo para de/para/em: maoDir, maoEsq, maos, peDir, peEsq, pes, cotoveloDir/Esq, joelhoDir/Esq, ombroDir/Esq, cabeca, olhos, peito, pelve (parte errada dá erro).
  Pontos dos objetos de mão: ponta, lamina, base, cabo (espadas), cano (armas), boca (trompete, flauta), cristal (cajado), chama (tocha), centro/topo.
  A linha pode começar pelo nome de quem dispara ("Kai efeito projetil para Mira" sai da mão direita de Kai) ou ser da cena ("efeito projetil de Kai.maoEsq para Mira").
  "arrastado/desliza … tras|frente|esquerda|direita" conta a partir de para onde a pessoa está virada. Efeito extra além do catálogo: explosao_completa.
  Âncora num PONTO DO OBJETO: efeito raio em Kai.varinha.ponta · efeito chama em Kai.tocha.chama · efeito feixe em katana.ponta para Mira.
  PROJÉTIL por um caminho: efeito projetil de Kai.maoDir para Mira [reta|arco|balistica|espiral|zigue|onda|teleguiado] [impacto [explosao]] [por 0.8s]
    No filme ele viaja no tempo e o impacto aparece na chegada; num quadro parado ele fica no meio do caminho (viagem 60) com a cauda atrás.
  FUMAÇA BRANCA NOS PÉS: Kai arrastado 2m tras · Kai desliza 3m · Kai freia (o corpo desliza, a poeira sai dos dois pés, para trás do movimento) · Kai efeito poeira_pes.
  EXPLOSÃO EM CAMADAS: efeito explosao_completa em (5,0) [colorido] — clarão, bola de fogo, anel no chão, destroços e fumaça que sobe (no filme, cada camada no seu tempo).
  Os efeitos são do quadro: no quadro seguinte somem (cabeçalho "mantem-efeitos" guarda os do anterior).

33. CRIATURAS: UM MANEQUIM POR PLANO CORPORAL (terra, água, dragões e criaturas mágicas)
  Cada plano é um esqueleto reaproveitado por várias espécies (mesmas poses e animações): ${(() => { const g = {}; for (const [k, e] of Object.entries(QD_ESPECIES)) if (e.classe === "criatura") (g[e.plano] || (g[e.plano] = [])).push(k); return Object.entries(g).map(([p, l]) => p + " (" + l.join(", ") + ")").join(" · "); })()}.
  Quadrúpedes alados (classe quadrúpede, com asas): pegaso, grifo; e unicornio. Usam as poses de quadrúpede + asas-abertas, voando, planando e os verbos voa, decola.
  Elenco: Rex animal lagarto · Smaug animal dragao · Moby animal baleia · Kraken animal kraken. Tamanho: "Rex escala 100" (de 0,01 a 100 — um lagarto ×100 é um monstro de 70 m) ou "escala 0.05".
  Todas têm OSSOS ("Rex ossos"): crânio, vértebras, costelas, cintura e ossos das patas/asas/nadadeiras.
  Poses de criatura (${Object.keys(CR_POSES).length}): ${Object.keys(CR_POSES).join(", ")}.
  Verbos no filme: ${Object.keys(CR_VERBOS).join(", ")} — com "por 3s" ou "por 5m" nos que repetem (nada, rasteja, anda, corre, voa, plana, serpenteia, boia). Ex.: "0s Smaug decola" · "2s Smaug cospe-fogo" + "2s efeito chama em Smaug.boca para Kai".
  Criaturas NÃO aceitam "para X" nos verbos (isso é dos quadrúpedes, capítulo 22): use "gira" antes, ou "Rex anda-ate (5,0)".
  Andar até um ponto: "Rex anda-ate (5,0)" — a criatura vira e usa o ciclo do seu plano (peixe nada, cobra serpenteia, lagarto rasteja, aranha anda em tripé).
  O ritmo e a passada saem do tamanho: um lagarto ×100 anda devagar com passos enormes; uma formiga dá passinhos rápidos. "nada" deixa o corpo um pouco acima do chão (o fundo); a superfície da água não muda a altura da criatura.
  Câmera "segue X" chega mais perto de criatura pequena e se afasta da grande.
  Tamanho real em escala 1 (comprimento): ${Object.entries(QD_ESPECIES).filter(([, e]) => e.classe === "criatura").map(([k, e]) => k + " " + String(+(e.L || 0).toFixed(2)).replace(".", ",") + " m").join(" · ")}.
  No ar: "Smaug altura 20" (metros acima do chão, num quadro parado; também "paira 20"). No filme, decola/voa/plana sobem sozinhos.
  Efeito NA criatura: "Smaug efeito impacto_bala colorido" (no corpo) ou "efeito chama em Smaug.boca para Kai". Pontos do animal/criatura: cabeca, boca, sela, costas, centro.
  Criaturas não têm expressão de rosto (use poses: rugindo, ameacando, boca-aberta). Alvo de tiro/feitiço/efeito pode ser animal ou objeto: "Kai atira em Smaug", "Mira feitico raio em Kraken".

34. ARMAS DE FOGO, TIROS E FEITIÇOS (uma linha vira pose + efeitos do ponto certo da arma)
  Armas: pistola, revolver, rifle, submetralhadora, metralhadora (bipé, caixa de munição), sniper (luneta, bipé), escopeta (bomba), lancaFoguetes; varinha.
  Golpes/poses: Kai segura sniper como sniperDeitado · rifleAjoelhado · rifleOmbroMirando · rifleRecarregando · metralhadoraQuadril · escopetaBombeando · smgUmaMao · bazucaNoOmbro · revolverDuelo ·
    varinhaDuelo · varinhaEstocadaFeitico · varinhaGiroAcima · varinhaEscudo · varinhaSaudacao · varinhaLuz · varinhaRecuo (lista completa: golpes de classe rifle, sniper, metralhadora, escopeta, smg, bazuca, revolver, magia).
  TIRO: [0.5s] Kai atira em Mira [com sniper] [rajada 5] [colorido] → clarão na boca do cano (aponta para onde o cano aponta, em qualquer ângulo), projétil até o alvo com impacto, cápsulas ejetadas.
    Sem "com", usa a arma de fogo que Kai já segura. Bazuca: projétil com explosão e fumaça atrás. No filme, a rajada sai em sequência a partir do tempo da linha.
  FEITIÇO: [1s] Kai feitico NOME [em Mira] [colorido] [sem-pose] — ${Object.keys(NM_FEITICOS).map(k => k + " (" + NM_FEITICOS[k].desc + ")").join(" · ")}.
    A linha põe a pose do duelo (pegando a varinha) e o efeito saindo da PONTA da varinha. "com cajadoMagico" troca a varinha.
  Efeitos novos: clarao_cano, cartuchos, impacto_bala (podem ser usados sozinhos: efeito clarao_cano em Kai.rifle.cano).

35. VEÍCULOS (carruagem, carroça, barcos, navio, balsa grande, trem e trilho)
  objeto carruagem "coche" em (0,0) gira 90 · Trovao puxa coche (o animal fica na frente do timão; o veículo vai atrás dele, no filme também)
  VÁRIOS CAVALOS: repita "X puxa coche" — 2, 4 ou 6 cavalos em parelhas na frente (até 6). O primeiro é o GUIA: anime só ele ("0s Trovao galopa 30m"); os outros andam junto, no mesmo passo.
  Kai embarca coche assento cocheiro · Mira embarca coche assento passageiro · Kai rema barco (senta no banco do remador, de costas para a proa, mãos nos remos) · Kai embarca balsa assento em-pe
  Assentos: ${listaVeiculos().map(v => v.tipo + " (" + v.assentos.join(", ") + ")").join(" · ")}. Sem assento, ocupa o primeiro livre.
  TREM E TRILHO são objetos separados, com cores diferentes: objeto trilho "Linha" em (0,0) profundidade 80 (comprimento em m) · objeto trem "Trem" em (0,-10) vagoes 3 (0 a 6) · também locomotiva e vagao soltos.
  NAVIO (galeão de 3 mastros, ~30 m) e BALSA GRANDE (travessia, 14 × 8 m, grade, cabine e rampas): pessoas ficam de pé no convés (assentos leme, proa, popa, convés, borda…).
  VEÍCULO ANDANDO NO FILME (sem animal): [T] NOME anda N m [por Ns] · re N m (de ré) · anda-ate (x,z) · vira 90 · velocidade N (m/s) · no-trilho Linha (põe o trem sobre o trilho, alinhado)
    Ex.: 0s Trem anda 60m no-trilho Linha por 8s · 0s Nau anda 40m por 12s · 2s Barco anda-ate (5,20). Quem está embarcado vai junto. Velocidade padrão: terra 6, água 3, trilho 9, ar 40 m/s.
  DESEMBARCAR: Leo desembarca Trem (ou "desce-do Trem", "sai-do coche") — fica de pé ao lado do veículo, na altura do assento.
  Medidas: trilho com gira 0 corre ao longo de z (frente = +z); trem ≈ 10,5 m de locomotiva + 9,4 m por vagão; "anda N m" acelera, anda e PARA no fim.
  Navio e barcos ficam no chão onde estão: ponha a peça "agua" embaixo (o navio tem ~30 m e mastros de ~30 m de altura; aparece ao fundo).
  Cavalos: ponha o cavalo GUIA num lugar (Trovao em (x,z)) antes de "puxa"; a carruagem se alinha atrás dele (sai do lugar escrito no local), os outros cavalos vão nas parelhas.
  O veículo pode ser criado no quadro (linha "objeto barcoRemo "barco" em (x,z) [gira g]") ou no local (lá, com ou sem a palavra "objeto"). Frente do veículo = +z com gira 0 (gira 90 = virado para leste); com "puxa", ele se alinha ao animal.
  Água: a peça "agua" do local é uma lâmina fina no chão; o barco fica apoiado nela (para afundar o casco, "base -0.2").

36. NARRATIVAS: SUBFUNÇÕES (família → função → subfunção → versão → tom)
  Cada função tem 3 subfunções (${NR_SUB_TOTAL} no total): encenações de 4 quadros com papel fixo — normalidade → estímulo → reação → consequência.
  4 quadros na versão "direta"; "suspense" e "lenta" acrescentam 2 (antes e depois do momento forte), "impacto" deixa 2. A linha "narrativa …" fica SOLTA no texto (fora de um quadro): ela gera os quadros.
  Ex.: narrativa gatilho.chamado.carta-misteriosa com Kai · narrativa relacao.despedida.adeus-na-estacao.lenta.melancolico com Kai, Mira.
  No site: aba Narrativas (tiras de quadros). No MCP: catalogo categoria subfuncoes.

37. HISTÓRIA → TEXTO (análise com lacunas)
  Cole uma história em português (site: botão História…; MCP: analisar_historia). Sai o texto pronto: elenco (nomes e papéis como "o estranho"),
  locais prontos para os lugares citados, um quadro por frase com legenda, ações traduzidas (poses, interações, atira, feitico, monta, embarca/rema, fala "…").
  O que não existe vira LACUNA registrada (lugar sem local pronto, criatura, objeto/veículo, verbo sem pose) — no site vai para a nuvem; no MCP, ferramenta lacunas.
  Revise o texto: a análise é por regras (palavras), não entende ironia nem ordem complexa de frases.

38. MONTAR EM QUALQUER ANIMAL (até peixe, cobra, aranha e dragão)
  Kai monta Rex [escala N] — se o animal for pequeno demais (altura do lombo, comprimento ou largura), ele CRESCE sozinho até caber uma pessoa e aparece o aviso
  "Rex aumentado para escala N para dar montaria". "escala N" escolhe o tamanho (erro se ainda for pequeno). Kai desmonta / apeia.
  A postura do cavaleiro muda com o animal: ereto no cavalo, deitado para a frente no dragão, nos peixes e golfinhos, pernas bem abertas no crocodilo, ajoelhado no polvo.
  Onde está o cavaleiro antes não importa: "monta" põe a pessoa na sela (o animal cresce no lugar dele; afaste os outros se for crescer muito).
  E com a VELOCIDADE: parado → passo → galope/nado/voo o corpo inclina mais e balança no ritmo do animal. Asas abrem para o lado quando há cavaleiro.
  No filme: "0s Rex rasteja por 4s" ou "0s Trovao galopa 20m" — o cavaleiro vai junto, no ritmo. MCP: catalogo categoria montaria.

39. ESGRIMA E DUELO DE VARINHA (as posições de um duelo, com espada ou varinha)
  Movimentos (${ESGRIMA.length}): ${ESGRIMA.map(e => e[0].replace(/^./, c => c.toLowerCase()) + " (" + e[2].toLowerCase() + ")").join(", ")}.
  Guardas/paradas: prima, secunda, tercia, quarta, quinta, sexta, setima, oitava · ataques: estocada, estocadaLonga, flecha, resposta, remessa, finta, batida, cortes · esquivas: passataSotto, inquartata.
  UM MOVIMENTO: Kai esgrima estocada em Mira [com varinha|espada|florete|sabre] [feitico fogo] [colorido]
    Com VARINHA (padrão) o ataque sai à distância pela ponta: ataque → feitiço (raio, ou o "feitico" dado); defesa → escudo em volta de quem defende; movimento → brilho na ponta.
    Com espada/florete/sabre é só a pose (golpes "esgrimaX"). Também: Kai segura varinha como varinhaQuarta · Kai segura espadaCurta como esgrimaFlecha.
  DUELO PRONTO: [T] Kai duelo-varinha Mira [rodadas N] [feitico fogo] [com espada] · duelo-espada
    No filme, um lance por segundo a partir de T: saudação → en garde → estocada × quarta → resposta × sexta → corte × quinta → flecha × recuo → finta → estocada longa × passata sotto →
    inquartata → remessa → batida → corte diagonal × prima → vitória × salto para trás. Num quadro parado mostra o lance "estocada × quarta". Os dois se viram um para o outro.
    QUEM ESCREVE A LINHA VENCE: "Mira duelo-varinha Kai" → Mira faz a vitória e Kai o salto para trás. "rodadas N" usa só os N primeiros lances (o duelo dura N segundos; sem rodadas: 13 s).
    A saudação já está nos lances; não precisa de pose de reverência antes. Cada feitiço aparece no seu lance e some em menos de 1 s.

40. ARTES MARCIAIS (poses e animações)
  Shaolin — bases: amMabu (cavalo), amGongbu (arco), amPubu, amXiebu, amXubu, amSaudacaoKungFu · cinco animais: amTigreGarra/Ataque/Defesa, amGarcaAsas/Bico/UmPe, amSerpenteBote/Baixa/Enrola,
    amLouvaDeusGuarda/Agarra, amMacacoAgachado/Olha/Rouba, amDragaoGarra/Sobe/Mergulha.
  Judô: amJudoKumikata, amJudoIpponSeoi, amJudoOGoshi, amJudoOSotoGari, amJudoUchiMata, amJudoTomoeNage, amJudoKesaGatame, amJudoUkemi.
  Karatê: amKarateZenkutsu, amKarateKokutsu, amKarateKibaDachi, amKarateOiZuki, amKarateGyakuZuki, amKarateAgeUke, amKarateGedanBarai, amKarateShutoUke, amKarateMaeGeri, amKarateYokoGeri, amKarateKata.
  Aikidô: amAikidoKamae, amAikidoIriminage, amAikidoKoteGaeshi, amAikidoShihoNage, amAikidoIkkyo, amAikidoSuwariwaza. Wing chun: amWingChunGuarda, amWingChunTanSau, amWingChunBongSau, amWingChunPakSau, amWingChunSocoCorrente.
  Taekwondo: amTkdGuarda, amTkdDollyoChagi, amTkdNeryoChagi, amTkdTwioYopChagi, amTkdDwiChagi. Capoeira: amCapoeiraMeiaLua, amCapoeiraArmada, amCapoeiraQueixada, amCapoeiraAu, amCapoeiraNegativa, amCapoeiraEsquivaBaixa, amCapoeiraMartelo (e guardaCapoeira = ginga).
  Jiu-jitsu: amBjjGuardaFechada, amBjjMontada, amBjjChaveDeBraco, amBjjMataLeao, amBjjTriangulo, amBjjRaspagem. Apelidos em português/japonês também valem (Kai pose \"mae geri\" · Kai pose mabu · pose garça — com espaço, entre aspas).
  Animações: kataShaolinAnim, cincoAnimaisAnim, tigreAtacaAnim, garcaBicaAnim, serpenteBoteAnim, macacoAnim, judoSeoiNageAnim, judoOSotoGariAnim, judoUkemiAnim, karateKihonAnim, karateChutesAnim,
    aikidoIriminageAnim, wingChunAnim, taekwondoAnim, taekwondoVoadorAnim, capoeiraGingaAnim, capoeiraAuAnim, jiuJitsuAnim — "0s Kai anima cincoAnimaisAnim".

41. EFEITOS DE MOVIMENTO (mangá/webtoon) e EFEITOS AUTOMÁTICOS
  IMPULSO: efeito impulso em Kai [dash 1] [lascas 30] [altura 6] [colorido elemento eletrico] — explosão BRANCA recortada no chão onde a pessoa pisou para pular, pousar ou arrancar:
    estrela branca, lascas brancas espirrando e riscos de velocidade. dash 1 estica tudo para trás (arrancada); sem dash espalha para todos os lados (pulo/pouso).
  BORRÃO: efeito borrao_movimento em Kai [copias 6] [comprimento 2] — o corpo arrastado para trás em cópias translúcidas. Também: velocidade_corpo, pos_imagem (fantasmas), rastro_membro, arco_movimento.
  PROJÉTIL ESTICADO: efeito projetil de Kai.maoDir para Mira estica 2 (a cabeça do projétil se alonga na direção do voo).
  PARÂMETROS DE QUALQUER EFEITO pelo nome, no texto: "efeito onda_choque em Kai aneis 6 raio 10" — os nomes estão no catálogo de efeitos (site: painel Efeitos; MCP: efeitos acao catalogo).
  No filme, com tempo: "1s efeito impulso em Kai dash 1" (aparece na hora). O efeito escrito SOMA aos automáticos.
  AUTOMÁTICOS: no cabeçalho do filme "filme "X" fps 12 efeitos auto" — cada animação ganha os efeitos sozinha:
    pulo/salto/mortal/chute voador → impulso branco na decolagem, impulso + poeira no pouso, linhas de velocidade · pouso/queda → impulso, poeira e onda no chão ·
    corrida/arrancada/investida/flecha → impulso esticado para trás, linhas de velocidade, borrão e poeira · golpe (soco, chute, corte, estocada…) → borrão curto e anéis de impacto.
  EFEITO PRÓPRIO (composto) por texto/MCP e salvo: MCP efeitos acao criar (camadas) + salvar_modelo; no texto use o nome do modelo como efeito. Todo efeito é testado em 8 ângulos (teste vfx-angulos).

42. LINHA DE COMANDO (gm) — as mesmas ferramentas do MCP, sem cliente
  node mcp/gm.mjs lista · node mcp/gm.mjs ajuda camera · node mcp/gm.mjs catalogo --categoria esgrima --saida pasta
  node mcp/gm.mjs texto historia.txt --png q1.png --quadro 1 · node mcp/gm.mjs texto filme.txt --mp4 filme.mp4 --fps 12
  node mcp/gm.mjs roteiro passos.json (várias ferramentas em sequência na mesma cena). Imagens, vídeos e arquivos devolvidos são salvos na pasta (--saida).
  CÂMERA PARADA NUM PONTO (filme e quadro): camera (x,altura,z) olhando (x,altura,z) · camera (8,2,2) olhando Kai — em metros; "2s camera (…) olhando …" corta para ela aos 2 s.
    É o mesmo que "camera fixa em (x,y,z) olha Kai" (capítulo 16), escrito mais curto.
  TIRAR ALGUÉM DO PLANO: "Kai sai" (no filme vale do começo do plano; "3s Kai sai" some aos 3 s).

43. FORMAS DE SEGURAR (cada objeto tem várias, testadas)
  Cada objeto que dá para segurar tem uma lista de formas que FUNCIONAM (testadas uma a uma: a mão alcança, os dedos ficam fora do objeto, nada atravessa o tronco,
  e com duas mãos elas ficam afastadas o certo para o tamanho do objeto). A 1ª é a padrão. Objetos com mais formas: ${Object.entries(PEGADAS_FORMAS).sort((a, b) => b[1].length - a[1].length).slice(0, 8).map(([k, v]) => k + " (" + v.length + ")").join(", ")}.
  Kai segura bastao (1ª forma) · Kai segura bastao como 3 (3ª forma) · Kai segura bastao uma-mao (1ª com uma mão) · Kai segura bastao duas-maos como 2 · Kai segura bastao como noOmbro (pelo nome).
  Exemplos: ${["mala", "bastao", "caixa", "rifle", "violao", "xicara"].filter(t => PEGADAS_FORMAS[t]).map(t => t + ": " + PEGADAS_FORMAS[t].slice(0, 6).map((n, i) => (i + 1) + " " + n).join(", ")).join(" · ")}.
  "segura mala" pega o objeto chamado "mala" do local se existir; senão cria uma mala nova na mão.
  "como N" fora da lista dá erro que mostra todas as formas daquele objeto, numeradas. Com duas mãos, a segunda mão escorrega ao longo do cabo (objetos compridos)
  ou vai para o lado oposto (objetos largos): as mãos nunca ficam uma em cima da outra. Lista completa: MCP catalogo categoria pegadas [funcao bastao].

44. POSES E CENAS DAS FOLHAS DE REFERÊNCIA (catálogo Referência/…)
  As folhas de manequins enviadas viraram ${listaPosesExtras().filter(p => /^rf/.test(p.nome)).length} poses (prefixo rf) e ${PRECONFIG.filter(d => /^ref\./.test(d.id)).length} cenas de 2 e 3 pessoas (prefixo ref.).
  Temas: ${[...new Set(listaPosesExtras().filter(p => /^rf/.test(p.nome)).map(p => p.tag.split("/").slice(1, 3).join("/")))].join(" · ")}.
  Pose: Kai pose rfAgachadoApontando · Kai pose rfFurtivoColadoParede · Kai pose rfRendicaoAjoelhadoMaosAoAlto (apelidos em português também valem, entre aspas: pose "mãos ao alto").
  Cena: cena preset ref.ajuda.levantar com Kai, Mira · cena preset ref.papel.vila-trono com Ana, Leo, Rui · cena preset ref.luta.soco-no-rosto com Kai, Mira
    Cenas: ${PRECONFIG.filter(d => /^ref\./.test(d.id)).map(d => d.id.slice(4)).join(", ")}.
  PAPÉIS das cenas: os nomes depois de "com" entram na ordem A, B, C — nas cenas ref.luta.* A ataca e B defende/recebe; em ref.papel.vila-trono A é a vilã no trono e B, C os servos;
    em ref.ajuda.* A ajuda e B é ajudado; em ref.abraco.* A chega e B recebe. Use "em (x,z)" depois dos nomes para pôr a cena em outro lugar.
  No site: aba Catálogo → Referências; árvore de poses → Referência. MCP: catalogo categoria referencias. Lista das folhas e do que virou: docs/referencias/catalogo.md.

45. ANIMAIS EM TAMANHO MONSTRO ("King Kong")
  No elenco: "Naga animal cobra monstro" · "Kong animal gorila monstro 30" (30 m) · na linha: "Rex monstro" · "Rex comprimento 40m" · "escala N" vai até 5000.
  Tamanho monstro padrão (comprimento): ${Object.entries(AM_MONSTRO_M).map(([k, v]) => k + " " + v + " m").join(", ")}. Vale para todos os animais: aves, peixes, insetos, dragões.
  O humano fica minúsculo do lado (ou nas costas: "Kai monta Naga"). Passos, câmera "segue" e ritmo se ajustam ao tamanho.

46. GOLPE COM IMPACTO E EFEITOS DE ARMA
  [T] Kai golpeia Mira [com ${Object.keys(NM_GOLPE).join("|")}] [colorido] — quem golpeia faz a pose de ataque, quem recebe faz a pose de impacto
    (rosto, estômago, de lado, arremessado) e o efeito certo aparece no ponto atingido. No filme o impacto chega 0,25 s depois e o efeito some em 1 s.
    Também: "Kai dispara missil em Mira" · "Kai dispara granada em Mira" · "Kai acerta Mira com chute". Alvo animal ou monstro funciona ("Mira golpeia Kong com missil"): o efeito vai nele, sem pose humana de impacto. Não precisa "segura" antes: a arma certa (espada, varinha, pistola, rifle, bazuca) vai para a mão sozinha.
  Efeitos novos: corte_ar (onda de corte que sai da espada) · choque_laminas (faíscas quando as armas se cruzam) · corte_impacto (corte no corpo) ·
    tracante (rajada de balas traçantes) · barreira_rachada (escudo rachando). Prontos de mangá também: corte_de_espada, rastro_de_espada, x_de_cortes, faiscas_de_choque, disparo_de_arma.

47. CARROS, ÔNIBUS, AVIÕES, HELICÓPTERO, BARCOS E SUBMARINO
  objeto carro "C" em (0,0) modelo sedan|hatch|suv|esportivo|caminhonete|taxi|policia (cada modelo com a sua forma e cor) · objeto onibus · aviao (tipo Boeing) · aviaoPequeno · helicoptero ·
    lancha · boteInflavel · barcoPesqueiro · submarino (com "base -5" fica submerso).
  Assentos: carro (motorista, carona, traseiro1/2, cacamba na caminhonete) · ônibus (motorista, banco1…16, corredor de pé) · avião grande (piloto, copiloto, poltrona1…24, corredor) · aviaoPequeno (piloto, passageiro) · helicóptero (piloto, copiloto, traseiro, porta) · lancha (piloto, passageiro, popa).
  "anda N m" e "voa N m" aceleram e PARAM no fim; "voa-ate (x,z)" / "anda-ate (x,z)" levam até um ponto (o veículo vira para ele).
  No filme: 0s C anda 30m · 0s Aviao decola altura 40 · 2s Aviao voa 200m · 6s Aviao pousa · 0s H decola altura 20 · 3s H voa 30m (a hélice do helicóptero gira sozinha). Velocidades: terra 6, água 3, ar 40 m/s.

48. TRILHO CURVO E TREM ARTICULADO
  objeto trilho "Linha" em (0,0) caminho (-20,-20) (0,-15) (15,0) (15,20) — o trilho passa suave por todos os pontos (metros).
  objeto trem "Trem" em (0,0) vagoes 3 no-trilho Linha posicao 12 — põe o trem sobre o trilho, a frente a 12 m do começo (o "em" é ignorado; vale no local e no quadro).
  0s Trem anda 45m no-trilho Linha por 7s — cada vagão segue a curva, as junções (sanfonas) dobram e quem está dentro vai junto no seu vagão.

49. PORTAS E PORTÕES
  objeto porta|portaPequena|portaDupla|portaVidro|portaCorrer|portaCastelo|portaoGrade|portaoFerro|portaLevadica|alcapao "P" em (x,z) [gira g] [aberta 0.5 | aberta 90 | fechada | entreaberta | para-dentro]
  "aberta" aceita fração (0 = fechada, 0.5 = meio, 1 = toda) ou graus (aberta 45 = metade). A levadiça "fechada" fica baixada no vão; ponha-a no portão do castelo.
  Portas e veículos não podem ser "alvo" do enquadramento (alvo é para pessoas e animais): para mirar neles use camera (x,y,z) olhando (x,y,z).
  No filme: 0s Portao abre [por 2s] · 3s Portao fecha · Porta entreabre · Porta escancara (rápido). A levadiça sobe e desce; o alçapão gira no chão; a de correr desliza.
  Uma porta marca a entrada e a saída do lugar: ponha-a no vão da parede (vao porta …) do local. "local X herda Y" também funciona com locais prontos (local preset castelo … "Y").
  PORTAS GIGANTES DE FANTASIA (kaiju, titãs): portaoTita (≈34 m, folhas de ferro com faixas e rebites, pilares) · portaoCidadela (duas torres com ameias e arco) ·
    portaDungeon (laje de pedra com runas que SOBE) · portaTemplo (colunas e frontão) · portaRaiz (arco de raízes, porta encantada) · portaCofre (redonda, de aço, com volante).
    Abrem igual: "objeto portaoTita "Portao" em (0,10) aberta 0.4" · no filme "0s Portao abre por 3s".

50. VEÍCULOS COM GENTE DENTRO
  Carro, ônibus, vagão, cabine da locomotiva, carruagem, avião pequeno, helicóptero, avião grande, lancha, barco pesqueiro e balsa grande são OCOS: piso, portas, colunas, teto,
    janelas abertas (dá para ver quem está dentro) e bancos. Quem embarca senta no banco, com os pés no piso, a cabeça abaixo do teto (reclina sozinho se precisar) e,
    no banco do motorista/piloto, as mãos no volante/manche. Passageiro de cabine fica com as mãos nas coxas (os braços não saem pela janela).
  No filme quem está dentro vai junto: "0s Carro anda 30m" · "2s Carro vira 90 por 1s" · "0s Heli decola altura 20" — a pessoa não sai do banco.
  Assentos com ou sem acento valem ("assento conves" = "convés").

51. SENTAR
  Kai senta-em Cadeira (ou "Kai sentado em Banco", "Kai senta Sofa") — em objeto com encosto (cadeira, poltrona, sofá) senta no fundo, com as costas no encosto;
    em objeto comprido (cama, banco longo) senta na beira do lado comprido, virado para fora; os joelhos dobram para os pés ficarem no chão.
  Kai sentado (sem objeto) = no chão, de pernas cruzadas. "pose sentado" sozinho é só a pose (sem assento).

52. MONSTROS: GENTE EM CIMA, PORTAS E EFEITOS
  Kai sobre-cabeca Kong · Kai sobre-costas Smaug · Kai sobre-pescoco Rex — põe a pessoa em cima do animal ou monstro (no topo da cabeça, das costas ou do pescoço).
  Poses prontas (Montaria/Kaiju): kaijuDePeNaCabeca, kaijuComandando, kaijuAgarradoAgachado, kaijuAbracadoAoPescoco, kaijuSentadoNoOmbro, kaijuPenduradoUmaMao, kaijuSaltandoDoMonstro, kaijuMontadoComRedeas.
  Efeitos de monstro: efeito rugido em Kong (ondas de som da boca) · efeito sopro_kaiju em Rex (raio grosso da boca, na direção para onde ele olha) · efeito pisada_gigante em Kong.
    "em ANIMAL" põe o efeito no animal (boca para rugido/sopro, pés para os de chão); dá para escolher a parte: "em Kong cabeca|sela|pes".

53. EFEITOS NOVOS E A MÃO ATIVA
  raio_cadeia (raio em zigue-zague com saltos e galhos até o alvo dado em "para"; os saltos são pontos no caminho — um alvo por efeito; para vários alvos, um efeito para cada) · pisada_gigante · rugido · sopro_kaiju · teia (rede que prende o alvo) · rasgo_dimensional (fenda no ar).
  Poderes saem da MÃO ATIVA (a que está à frente e esticada; as duas juntas = entre as palmas): "efeito feixe de Kai para Mira", "efeito cone de Kai …", "efeito projetil de Kai …"
    e os golpes de poder ("Kai golpeia Mira com fogo") já usam a mão ativa. Para forçar uma: Kai.maoDir / Kai.maoEsq / Kai.maoAtiva.

54. CASTELOS E FLORESTA (cenários grandes e leves)
  objeto castelo "C" em (0,0) [estilo conico] — muralhas com ameias, 4 torres, casa do portão com levadiça, torre de menagem (≈100 m).
  objeto casteloMagico "H" em (0,0) — castelo de escola de magia sobre penhasco: torres finas e pontudas, salão gótico, torre do relógio e de astronomia, ponte coberta.
    Tamanho: ≈137 × 170 m e 90 m de altura; o topo do penhasco fica a ≈18 m; a ponte coberta sai para +z (a frente). O castelo comum ocupa ≈100 × 100 m, portão em +z.
  Cenários grandes (castelo, casteloMagico, floresta, portaoTita) podem passar dos limites do capítulo 3 (±45 m, 51 m por peça): não geram aviso, não empurram a câmera
    nem as pessoas para fora. Câmera em coordenadas (camera (x,y,z) olhando …) nunca é mexida sozinha.
  objeto floresta "F" em (0,0) largura 200 profundidade 200 [densidade 4] [especies mista|pinheiros|folhosas|palmeiras|mortas] [nevoa 5] [clareira 8] [altura-arvore 12] [semente 3]
  Leves de propósito: o detalhe cai com a distância da câmera (longe, árvore vira cone e o castelo perde ameias e janelas), peças fora da tela não são desenhadas,
    a colisão usa só troncos/blocos, e a NÉVOA ("nevoa 5" = 5 m) esconde e NÃO desenha o que está abaixo dela (com a câmera acima); com a câmera dentro da névoa,
    só as árvores perto aparecem. Pessoas podem ficar dentro da floresta/castelo (não são empurradas para fora).

55. OFICINA: MONTAR A CENA NO PALCO (mouse e teclado)
  Barra de comando (/ ou Ctrl+K): escreva UMA linha desta linguagem e a cena da tela muda na hora, sem refazer o resto ("Kai pose correndo", "Mira senta-em Cadeira",
    "objeto carro "Fusca" em (4,0)", "Lua animal lobo em (2,1)", "efeito feixe de Kai para Mira", "camera (5,2,5) olhando (0,1,0)"). Quem não está na cena entra sozinho.
    ↑/↓ histórico · Tab completa · várias linhas separadas por ";". No MCP/linha de comando: ferramenta linha_no_palco.
  Inspetor (I): abas Posição (planta vista de cima com grade — clique põe/move, arraste move, botão direito escolhe o que pôr), Orientação (disco — clique/arraste gira;
    ←/→ 5°, Shift 45°), Pose (biblioteca com busca + vistas do esqueleto: clique numa articulação e use setas ou a RODINHA do mouse; para no limite anatômico;
    animal selecionado: partes do bicho — pescoço, cabeça, cauda, patas, asas, boca) e Objetos (catálogo por categoria; escolha e clique na planta ou no palco).
  Botão direito no palco: "Colocar aqui" com busca (pessoas, animais, monstros, objetos por categoria, veículos, portas, cenários, efeitos).
  F = modo foco (só o palco) · ? = cartão de atalhos · Ctrl+Z desfaz qualquer mudança.

56. PACOTES DE CENAS (sprite sheets) → CÉLULAS → QUADROS
  Um pacote é um .zip (ou várias imagens). Cada imagem é uma FOLHA com várias cenas em grade. A grade é achada pelas faixas de fundo (branco, ou a cor
    de fundo da folha): 1x1, 2x2, 3x3, 3x5, irregular (3+2 = 3 na primeira linha, 2 na segunda). Grade escrita como COLUNAS x LINHAS.
  Cada célula vira uma cena com nome próprio: pacote-folha-célula (ex.: acao-noturna-02-05 = pacote "Ação Noturna", folha 2, célula 5; leitura
    ocidental numera da esquerda; japonesa da direita). Grade errada (faixa branca dentro da cena)? force: grade 3x3.
  FICHA de cada célula (a IA olha a imagem e preenche; ou à mão): funcao (perseguicao, fuga, luta, confronto, esconderijo, descanso, interacao, reuniao,
    romance, emocao, comedia, investigacao, revelacao, viagem, treino, refeicao, trabalho, cotidiano, vitoria, derrota, resgate, poder, estabelecimento,
    transicao, detalhe — pode ter mais de uma), acao, pessoas, plano (geral, conjunto, inteiro, americano, medio, primeiro, close, detalhe), angulo, clima,
    lugar, interno, hora, intensidade 1–5, movimento, personagens, tags, descricao e rostos [{u,v,r}] (onde estão os rostos, 0..1, para os balões).
  BUSCA em texto livre: "perseguição 2 pessoas noite" · "luta close tenso" · "descanso sozinho" · "grupo" (3+) · "pacote acao" · "-chuva" exclui ·
    "nao classificadas" (sem ficha).
  NO TEXTO: quadro 3 celula acao-noturna-02-05            (por id)
            quadro 3 celula "perseguição 2 pessoas"       (a melhor célula da busca; o mesmo texto não repete célula)
            celulas perseguição, luta 2 pessoas, descanso  (linha solta: vira um quadro por item, na ordem)
    Opções do quadro de célula: recorte caber (mostra a célula inteira, com faixa branca) | recorte cheio (padrão: preenche e corta as sobras).
    Balões na célula: fala esquerda "Corre!" · grita direita "BOOM" · pensa centro "…" · fala (0.3,0.4) "Ei" (o ponto é a BOCA de quem fala: o rabicho aponta para lá e o balão fica perto, sem cobrir o rosto) · fala rosto1 "…" (rosto marcado na ficha;
      esquerda/direita também puxam o rosto marcado mais perto daquele lado; sem posição = o rosto do meio ou o centro) ·
      narra "Mais tarde…". Personagens do elenco não falam numa célula (ela é uma imagem pronta).
  PAINÉIS não retangulares (valem para qualquer quadro, de célula ou de manequins), no cabeçalho do quadro:
    borda triangulo [cima|baixo|esquerda|direita|sup-esq|sup-dir|inf-esq|inf-dir] · borda losango · borda trapezio [baixo] · borda circulo ·
    borda explosao · borda poligono "0,0 1,0.1 0.9,1 0,0.9" (pontos 0..1 dentro da célula da página) · borda diagonal [graus] · sem-borda · borda grossa.
    Valem nas páginas e no webtoon (no webtoon, "junto" não se aplica: cada quadro é uma faixa).
    junto com triângulo: o primeiro fica no canto dito (sup-esq, sup-dir, inf-esq, inf-dir) e o segundo no canto oposto.
    junto = este quadro DIVIDE a célula do anterior (divisória inclinada; se o anterior for "borda triangulo …", a diagonal vai de canto a canto:
      o par clássico de triângulos do mangá). Três ou mais "junto" seguidos = faixas inclinadas.
  Site: janela Pacotes (tecla P): Importar (solte o .zip, confira a grade em vermelho, Cortar e guardar) · Catálogo (miniaturas, busca, ficha,
    Classificar com IA, guardar no navegador / nuvem do artefato / Supabase, exportar JSON) · Montar páginas (ordem, painel de cada uma → Name).
  MCP: celulas_importar (zip_base64, caminho ou imagens; grade/grades; leitura) → celulas_ver (a IA vê até 12 por vez) → celulas_classificar (fichas) →
    celulas_buscar (com miniaturas) → paginas_hq / webtoon com "quadro celula …". celulas_catalogo: pacotes, listar, estatisticas, miniaturas,
    exportar, importar, apagar, vocabulario. No MCP local o catálogo fica em ~/.geomannequin/celulas (GM_CELULAS muda a pasta).

57. CENA EM LOTE: ESPALHAR, GRUPOS, APAGAR, DUPLICAR
  espalha 8 pessoas em area (0,0) (6,4) [olhando (3,2) | olhando centro | olhando aleatorio | olhando Kai | gira 90]
          [pose correndo | pose aleatoria | pose aleatoria-de Conversa | pose aleatoria-de Combate/Guarda] [distancia 1] [semente 3] [nome Guarda] [expressao alegria]
  espalha 4 animal lobo em area (-6,0) (-2,4) olhando (0,0) [monstro] · espalha 6 objeto cadeira em area (0,6) (4,8) · espalha 3 efeito fumaca em area (…) (…)
    Cada um ganha nome (Pessoa1, Guarda2, Lobo3…) e fica editável. Área pequena demais: a distância mínima diminui e há aviso.
  grupo Kai, Mira, Zed pose aleatoria-de Conversa [semente 2] · grupo Kai, Mira pose guardaBoxe · grupo Kai, Mira olha (2,3) | olha centro | olha Zed
  grupo Kai, Mira gira 45 · grupo Kai, Mira move (1,0) (desloca em metros) · grupo Kai, Mira, Zed alinha fila|grade|circulo|arco em (0,0) [espaco 1.2] [olhando (0,5)]
    (no grupo, todos já precisam estar na cena; objetos também entram: mudam de lugar e de giro.) Se a área não comporta todos, o espalha avisa quantos couberam. Categorias de pose: Combate, Conversa, Cotidiano, Movimento, Emoção, Narrativa,
    Montaria, Escala, Comédia, Referência (e subcategorias: Combate/Guarda, Movimento/Pulo…).
  Só no palco (barra de comando, MCP linha_no_palco): apaga Kai, Mesa · duplica Kai [em (3,3)] (a cópia vira Kai2).
  No Name, "espalha" e "grupo" valem dentro de um quadro (os nomes novos entram no elenco sozinhos); para figurantes sem nome use "povo".

58. MONTAR COM O MOUSE: PALCO, PLANTA (TABULEIRO), ÁREA, SETA, CÂMERA
  Palco: arrastar no vazio gira a vista · Shift/botão do meio desloca · rodinha aproxima (Alt+rodinha = zoom da lente) · clique escolhe pessoa OU objeto
    (Shift/Ctrl+clique soma) · arrastar um objeto move no chão (o grupo todo, se houver vários escolhidos) · botão direito em alguém: Orientar (seta),
    Olhar para cá, Pose…, Pose aleatória de uma categoria…, Olhar para uma pessoa, Alinhar fila/círculo/grade/arco, Virar 180°, Duplicar, Apagar ·
    botão direito no vazio: levar os escolhidos para cá, virar para cá, câmera olha para cá, colocar algo aqui.
  Planta (Inspetor → Posição): grade de tabuleiro (0,5 a 10 m) · clique escolhe · arrastar alguém move (o grupo todo) · arrastar no vazio = seleção por
    CAIXA; sem ninguém dentro marca uma ÁREA (laranja) → botão direito dentro: Gerar (o quê, quantos, olhando para onde, pose fixa/aleatória/de uma
    categoria, distância, variação) — o texto "espalha …" aparece embaixo · ícone da câmera: arraste (lugar) e o ponto (para onde olha) ·
    Alt+arrastar desloca · rodinha aproxima · setas movem os escolhidos (Shift = 5 casas) · Delete apaga · O orienta com a seta · Esc solta tudo.
  Orientar com a seta (tecla O ou menu): clique e arraste até o ponto, na planta ou no palco; pessoas, objetos, animais e a câmera.
  Cada ação de mouse escreve a linha equivalente no histórico da barra de comando (para aprender o texto fazendo).

59. APRENDER (tutorial interativo) E O QUE CADA IA PODE FAZER
  Site: botão Aprender (F1). 14 capítulos (palco, comando, inspetor, planta e grupos, área aleatória, efeitos, veículos e sentar, Name e páginas,
    pacotes de cenas, prompt de imagem, catálogo de poses e grupos, situações narrativas, filme, nuvem e MCP). "Mostrar fazendo": um cursor vai até o lugar e faz de verdade; "automático" passa sozinho; alguns passos
    pedem para você repetir. Ao sair, dá para voltar à cena de antes.
  MCP (Claude, ChatGPT, Gemini) e linha de comando (node mcp/gm.mjs <ferramenta> …): linha_no_palco (qualquer linha deste manual, incluindo espalha,
    grupo, apaga, duplica), celulas_* (pacotes), prompt_imagem / prompt_catalogo (cap. 60), catalogo_poses / grupo_pose (cap. 61), miniaturas (folha de contato de poses por categoria, animações ou células), paginas_hq, webtoon,
    gerar_name, filme, catalogo e as demais.

60. PROMPT DE IMAGEM (Google Flow e outras IAs de imagem): CENA + CÂMERA → TEXTO, GRADE, CORES, ZIP
  Site: botão Prompt (tecla G). À esquerda o texto; à direita a planta (a mesma do Inspetor), o Mapa (caixas calculadas), as Cenas, a Paleta e o prompt
    pronto (Inglês/Português, Copiar, Baixar ZIP). Sem "quadro" no texto vale a CENA DO PALCO (poses, cores, câmera de agora): mexa na planta ou no palco
    e o prompt se refaz. "Trazer a cena para o texto" copia a cena como elenco + quadro (aí ela fica independente e pode variar).
  Bloco prompt (no começo do texto; as linhas de dentro com recuo):
    prompt
      formato 16:9            (1:1, 9:16, 4:3, 3:4, 3:2, 2:3, 4:5, 21:9 ou qualquer a:b) · tamanho/proporcao = sinônimos
      grade 3x3               (folha tipo sprite sheet: colunas x linhas, até 64 células; cada quadro é uma célula, em ordem)
      idioma ambos            (en, pt ou ambos) · compacto / detalhado (grade com várias células já sai compacta)
      estilo "anime, cel shading" · situacao "perseguição no telhado" · lugar "beco molhado" · luz "neon" · hora "noite" · clima "chuva"
      negativo "texto, marca d'água" · detalhe "frase extra no fim"
      var capa = #8E1B1B      (variável: use \${capa} ou {{capa}} em qualquer lugar do texto)
      Kai = "rapaz de 20 anos, capa \${capa}"   (descrição do personagem/objeto, entra uma vez só e vale em todas as células)
      variar lado frente, 3/4, perfil, costas  (preenche a grade copiando o último quadro; campos: lado, angulo, plano, lente, pose, expressao)
  Depois, a linguagem de sempre: elenco + quadro (câmera: plano geral…detalhe, angulo normal/plongee/contra-plongee/zenital/nadir/holandes,
    lado frente/3/4/perfil/3/4-costas/costas ou graus "lado 120", lente 24mm…135mm, alvo Kai, Mira). Cor por código: "objeto carro "Fusca" em (0,-3)
    cor #F2C230"; no editor, digite # para ver a tabela de cores com amostra.
  O que o prompt diz (calculado pela projeção da câmera, não adivinhado): para cada um, em que parte do quadro está (esquerda/centro/direita,
    em cima/embaixo, x e y em %), altura no quadro, primeiro plano/meio/fundo, distância em metros, de frente/3/4/perfil/costas para a câmera,
    para onde olha, quem tapa quem, quem está à esquerda de quem; a câmera (altura em m, inclinação, distância, lente, holandês); paleta com #hex.
  Enquadramento: o prompt diz o que a câmera MOSTRA de fato (medido na imagem: corpo inteiro, joelhos para cima, cintura para cima, peito, rosto),
    mesmo que o quadro peça outro plano. Cor de personagem: no elenco, "Ana cor #2E7D32" (ou a descrição no bloco prompt com #hex).
    alvo pode ter objetos e veículos: quadro 1 conjunto alvo Bia, "Fusca" (a câmera enquadra os dois). Coordenadas: a câmera padrão fica em +z olhando para -z; olhando de trás (lado costas), esquerda e direita trocam.
  Avisos: alguém fora do quadro (ou mais da metade fora), ninguém no quadro, cores parecidas demais entre dois personagens, grade com quadros a mais/menos.
  ZIP: prompt-en.txt, prompt-pt.txt, prompt.json (posições numéricas), referencias/ (cena e mapa de cada célula, grade-cenas, grade-mapas, planta),
    paleta, miniaturas/ (poses, objetos, plano, ângulo, lado, lente usados) em PNG e SVG, o texto da cena e LEIA-ME.
  Dica de uso: mande o prompt junto com referencias/grade-cenas.png (ou celula-01-cena.png) como imagem de referência de composição.
  MCP: prompt_imagem {texto, zip?} (sem quadro usa a cena montada com linha_no_palco) e prompt_catalogo {miniaturas?, grupo?}.
  Com poses de grupo e toques (cap. 61) o prompt ganha "Group action: …" e "Physical contact: Kai and Mira — …".

61. CATÁLOGO: MAIS DE 1.000 POSES NOVAS, DUPLAS, GRUPOS (2 A 12 PESSOAS) E A BUSCA COM FILTROS
  Poses de uma pessoa (mais de 650 novas, nomes em português e descrição em inglês): Ação (invasão, assalto, infiltração, sniper,
    perseguição, telhado, fuga, esconderijo, tático, resgate, parkour), Movimento (corrida, caminhada, escalada, salto, chão), Dança (balé,
    hip hop, latina, salão e festa, contemporânea, folclore), Esporte (futebol, basquete, vôlei, tênis, natação, ginástica, radical, atletismo,
    bola e taco, luta esportiva, lazer), Casa, Trabalho, Escola, Festa, Viagem, Lazer, Emoção, Romance, Terror, Suspense, Comédia, Luta
    (briga de rua, armas brancas, defesa pessoal, artes marciais), Fantasia (magia, super-herói, anime), Gênero (faroeste, medieval, pirata,
    ficção científica, sobrevivência), Social, Infância, Velhice, Cerimônia e fé, Campo, Militar, Hospital, Animais e natureza, Rua, Tecnologia.
    Use pelo nome ("Kai pose infAgachadoAvancando") ou pelo apelido entre aspas ("Kai pose \"avançando agachado\"").
  Duplas com toque (interacao): casal (mãos dadas, abraço por trás, testa com testa, beijo na ponta dos pés, no colo, dança lenta, giro,
    tango, cabeça no ombro, briga, enxugar a lágrima, cavalinho), família, amizade, ajuda e resgate, briga, polícia e crime, esporte:
    "Kai, Mira interacao casalDancaLenta".
  POSE DE GRUPO: grupo-pose ID [com Kai, Mira, …] [em (x,z)] [gira G] [espelhado] [sem-poses] [nome Guarda]
    Cada papel ganha lugar, giro, pose, para quem olha, os toques e os objetos de apoio (mesa, cadeira, porta, tapete…). Quem você não
    nomear vira figurante (Figurante1…); o mesmo grupo em vários quadros usa os mesmos figurantes. Nomes do "com" que não estão no elenco
    entram sozinhos. Vale no Name, na barra de comando do palco e no MCP (grupo_pose). Como todo personagem do Name, quem entrou num
    quadro continua nos seguintes: para tirar, "Figurante1 sai" (ou use outro grupo-pose com os mesmos nomes). O id pode vir com o
    prefixo do catálogo (grupo:grupo.festaDanca8) ou sem; os objetos de apoio ganham nome (Mesa, Cadeira 2, Porta…).
    Ids: dupla.* (encontro, pedido de casamento, duelo, perseguição, interrogatório, tênis, xadrez, entrega…), trio.* (fofoca, dois contra um,
    família, impasse mexicano, assalto ao banco, banda, casamento…) e grupo.*N com N = 3, 4, 5, 6, 8 ou 12 (equipe tática na porta,
    invadindo a sala, infiltração em fila, patrulha em cunha, assalto ao cofre, fuga, multidão perseguindo, cerco, briga generalizada,
    batalha, gangues, trincheira, desfile e tropa, zumbis, barricada, fogueira, pista de dança, roda, coreografia, balé, aniversário,
    brinde, reunião, sala de aula, formatura, foto de turma, plateia, protesto, fila, ponto de ônibus, metrô, turistas, times, partidas,
    maratona, yoga, academia, casamento, funeral, oração, coral, orquestra, cozinha, emergência, bombeiros, obra, colheita, piquenique,
    praia, piscina, pracinha, trilha, neve, náufragos, nave, piratas, saloon, cavaleiros, heróis, magos, ninjas, detetives, coletiva…).
  CATÁLOGO (site: botão Catálogo, tecla C; botão direito em alguém → "Catálogo para…"): busca em texto livre ("luta 2 pessoas",
    "namoro", "festa 5 pessoas", "-arma" exclui; TODAS as palavras precisam aparecer; aceita raiz — cozinhar acha cozinhando —, palavras sem
    acento e algumas em inglês: kiss, dance, fight, chase) e filtros em botões, com contagem (pessoas: 6 = de 6 a 8, 12 = 12 ou mais):
    O quê (pose, dupla com toque, grupo, animação, cena+câmera) · Pessoas (1, 2, 3, 4, 5, 6–8, 12) · Gênero (ação, luta, romance, drama,
    terror, suspense, comédia, fantasia, ficção científica, faroeste, medieval, esporte, cotidiano, musical, infantil, guerra) · Na história
    (perseguição, fuga, luta, confronto, esconderijo, descanso, conversa, reunião, romance, emoção, comédia, investigação, revelação,
    viagem, treino, refeição, trabalho, cotidiano, vitória, derrota, resgate, poder) · Corpo (de pé, sentado/agachado, ajoelhado,
    deitado, no ar, de cabeça para baixo) · Intensidade (calma, média, explosiva) · Emoção · Lugar · com toque · com objeto · só as novas
    · árvore de Categorias. Clique: miniatura grande, nomes pt/en, tags e a linha de texto; Aplicar no palco (duplo clique ou Enter),
    Pôr no texto (Name), Usar no Prompt, Copiar. No palco, os nomes vêm das pessoas que já estão lá (a escolhida primeiro).
  Autocompletar: depois de "grupo-pose " aparecem os grupos com miniatura; depois de "pose " as poses (as novas incluídas).
  MCP: catalogo_poses {busca?, tipo?, pessoas?, genero?, funcao?, nivel?, intensidade?, emocao?, lugar?, categoria?, contato?, objeto?,
    novos?, miniaturas?, facetas?, arvore?, nomes?} → itens com a linha pronta; grupo_pose {id, nomes?, x?, z?, giro?, espelhado?, so_ver?}.

62. SITUAÇÕES NARRATIVAS: MAIS DE 1.000 CENAS PRONTAS (POSES, OLHARES, EXPRESSÕES, OBJETOS, TOQUES E CÂMERA)
  Uma SITUAÇÃO é uma cena de história pronta: quem está (papéis 1 a 12), onde cada um fica, para onde olha, a pose, a expressão,
    os toques (interações), os objetos (mesa, porta, parede, carro…), os efeitos (chuva, fumaça, aura…) e a CÂMERA (enquadramento e
    ângulo, que seguem as pessoas). Use no Name, na barra do palco, no Catálogo (tipo "Situações") e no MCP.
  situacao ID [com Kai, Mira, …] [em (x,z)] [gira G] [espelhado] [sem-camera] [sem-poses] [falas] [nome Guarda]
    Ex.: situacao revelacao.verdadeNaCara com Kai, Mira · situacao festa.parabens com Ana em (3,0) · situacao medo.olhandoTras com Kai falas
    Quem você não nomear vira figurante (Figurante1, Figurante2… na ordem dos papéis que faltaram; o aviso do quadro diz os nomes), e os
    mesmos figurantes seguem nos quadros seguintes ("Figurante1 sai" tira). Os figurantes entram no FIM do elenco: quem você declarou
    antes fica com as primeiras cores. No palco, se só houver o "Manequim 1" do começo, ele vira o primeiro papel.
    A câmera vira a linha "camera preset sit.ID com …"; com "sem-camera" vale a câmera escrita na linha do quadro (plano, ângulo,
    lado…) ou a automática. "falas" acrescenta a fala sugerida (138 situações têm uma; nas outras aparece um aviso)
    (ex.: "Kai fala \"Eu sei de tudo.\""; a boca de fala troca a expressão de quem fala). O id pode ser curto (verdadeNaCara) se não
    houver outro igual. Também vale como "cena preset sit.ID com Kai, Mira" (só poses e câmera, sem olhares nem expressões).
  FAMÍLIAS (34; entre parênteses, exemplos de subfamílias — a lista completa sai no Catálogo e na ferramenta situacoes): revelacao (descoberta, confissão, identidade, passado, pista) · segredo (confidência, pacto, mentira,
    esconder, chantagem, conspiração, fofoca) · espionagem (vigilância, disfarce, infiltração, troca, captura) · investigacao (cena do crime,
    interrogatório, perícia, depoimento, teoria, desfecho) · decisao (escolha, dilema, ruptura, compromisso, virada, redenção) · amizade ·
    inimizade (rivalidade, provocação, humilhação, ameaça, sabotagem, trégua) · romance (primeiro encontro, carinho, beijo, dança, pedido,
    casamento, ciúme, término) · familia (bebê, rotina, irmãos, avós, conflito, luto) · encontro (chegada, despedida, reencontro, apresentação)
    · raiva (discussão, explosão, frustração, briga) · medo (escuro, presença, encurralado, fobia, pânico, assombração) · tristeza (luto,
    saudade, solidão, choro, derrota, despedida) · alegria (vitória, conquista, sorte, superação, gratidão) · comedia (pastelão, vexame,
    gafe, flagra, travessura, azar) · festa (aniversário, balada, casamento, natal, ano novo, carnaval, festa popular) · descanso (cochilo,
    leitura, praia, acampamento, hobby, passeio) · cotidiano (manhã, cozinha, faxina, tarefas, compras, noite) · trabalho (reunião,
    pressão, negócio, saúde, oficina, restaurante, entrevista) · escola (aula, prova, recreio, formatura, disciplina) · acidente (queda,
    trânsito, ferimento, primeiros socorros, incêndio, água) · perigo (terremoto, tsunami, desabamento, enchente, tempestade, bomba, kaiju)
    · resgate · saude (emergência, espera, recuperação, consulta, nascimento) · fuga (perseguição a pé, telhados, veículo, esconder,
    captura) · crime (assalto, sequestro, refém, prisão, furto, tribunal, gangue, máfia) · conflito (golpe, defesa, agarramento, espadas,
    impasse, cerco, boxe, treino) · poder (realeza, corporação, tirania, militar, política, justiça) · sobrenatural (possessão, vampiro,
    lobisomem, zumbis, fantasma, ritual, maldição) · fantasia (dragão, magia, escolhido, portal, transformação, super-herói, espaço) ·
    esporte (futebol, basquete, vôlei, tênis, atletismo, natação, radical, vitória, torcida) · viagem (aeroporto, turismo, trilha, mar,
    selva, deserto) · guerra (trincheira, ataque, ferido, rendição, cerimônia, operação especial, paz) · sociedade (protesto, política,
    show, fila, arte de rua, vigília, celebração).
  ASSENTOS: quem está sentado ganha uma cadeira atrás de si; nas situações de sofá e de banco de praça, um SOFÁ (ou banco de praça)
    de verdade com cada um no lugar mais perto (capítulo 63); quem está deitado fica no chão. Situações dentro de carro, trem ou avião mostram só as pessoas.
  TAMANHOS: 1, 2, 3, 4, 5, 6, 8 e 12 pessoas (as de 8 e 12 partem das poses de grupo do capítulo 61 e trocam um papel por quem
    conduz a cena: o DJ, o técnico, o oficial…).
  CLASSIFICAÇÃO (Catálogo e MCP): família › subfamília · evento (descoberta, revelação, segredo, espionagem, investigação, decisão,
    convivência, conflito, encontro amoroso, encontro, discussão, ameaça, perda, conquista, trapalhada, festa, descanso, rotina, trabalho,
    escola, acidente, catástrofe, resgate, saúde, perseguição, crime, luta, poder, sobrenatural, aventura, competição, viagem, guerra,
    evento público) · relação (sozinho, dupla, grupo, amigos, casal, família, inimigos, aliados, chefe, mestre, negócio…) · emoção ·
    gênero · lugar · intensidade · pessoas · com toque · com objeto.
  NENHUMA situação repete outra: um teste confere que poses, lugares, giros, toques e objetos nunca são iguais, que todas compilam,
    que ninguém começa dentro de um objeto e que a câmera de cada uma existe.
  Autocompletar: "situacao " mostra as famílias; "situacao romance." mostra as situações com miniatura.
  Prompt de imagem: cada quadro com situação ganha "Narrative situation: …" (inglês) / "Situação narrativa: …" (português).
  MCP: situacoes {busca?, familia?, evento?, relacao?, emocao?, genero?, lugar?, pessoas?, intensidade?, facetas?, miniaturas?, nomes?}
    (sem nada: as famílias com as contagens) → itens com poses, câmera, objetos, toques, fala e a linha pronta;
    aplicar_situacao {id, nomes?, x?, z?, giro?, espelhado?, falas?, sem_camera?, so_ver?, imagem?} → a cena montada e a imagem.
    catalogo_poses também aceita tipo "situacao".

63. PERNAS CRUZADAS DE VERDADE, MÃOS NO LUGAR CERTO, OBJETOS DO DIA A DIA, INSTRUMENTOS, VEÍCULOS, EFEITOS E +1.000 POSES
  O QUE ERA O PROBLEMA: a trava "as pernas não se atravessam" só sabia ABRIR as coxas (perna cruzada virava perna aberta) e a
    cinemática do braço escolhia soluções com o braço por cima da cabeça. Os ossos e a anatomia estavam certos; o que faltava era
    a cinemática: agora um resolvedor põe a coxa APOIADA na outra (encostar pode, atravessar não) e o braço é natural (cotovelo para
    baixo e para fora), com a mão indo a MARCOS do corpo.
  PERNAS: Kai cruza perna-dir sobre perna-esq (sentado: joelho sobre joelho; em pé: o pé cruza na frente do outro)
    · Kai cruza perna-esq sobre joelho-dir (tornozelo no joelho, a "figura 4") · Kai cruza tornozelos
    · Kai cruza pernas indio|lotus|borboleta|lado|empe [dir|esq] (no chão: cada pé sob o joelho oposto, lótus, solas juntas, de lado)
    · "cruza pernas" sozinho escolhe pelo corpo (sentado na cadeira → perna sobre perna; no chão → índio; em pé → em pé).
    No chão (indio, lotus, borboleta, lado) o corpo já assenta no chão, de qualquer pose. Perna sobre perna, figura 4 e tornozelos são
    sentados: ponha a pessoa no assento antes ("Kai senta-em Sofa" e depois "Kai cruza perna-dir sobre perna-esq", na mesma linha ou
    na seguinte); sem assento, ela senta numa cadeira invisível. Em pé, "perna-X sobre perna-Y" cruza o pé na frente do outro.
    As poses de pernas cruzadas (sentadoPernasCruzadas, meditando, yogaLotus, lotusFlutuando, sereiaSentadaPedra…) já usam isto.
  MÃOS: Kai mao-dir no queixo · Kai mao-esq na cintura · Kai maos nos bolsos · Kai maos na nuca · Kai mao-dir no coracao.
    Lugares: queixo, boca, bochecha/rosto, testa, olhos, orelha/ouvido (telefone), nuca, cabeca, peito, coracao, cruzado (braços
    cruzados), abraco (abraçando a si mesmo), ombro (oposto), prece, barriga, cintura/quadril, bolso, bolso-tras, costas, lombar, coxa
    (segue a perna, sentado ou em pé), colo, cotovelo (apoiando o outro braço). Se a mão não chega (a pose não deixa), o aviso diz a
    distância. Kai cruza bracos = braços cruzados naturais. Kai naturaliza bracos = refaz os dois braços com cotovelo natural sem
    tirar as mãos do lugar.
  OBJETOS NOVOS (formas geométricas simples; "objeto TIPO "Nome" em (x,z) [gira g]"): sala e quarto (sofa, poltrona, pufe, mesaCentro,
    rack, tv, estante, abajur, luminaria, lareira, camaCasal, beliche, berco, criadoMudo, guardaRoupa, comoda, espelhoPe, rede) ·
    cozinha (geladeira, fogao, pia, balcao, armarioCozinha, microondas, mesaJantar, banquetaAlta) · banheiro e serviço (vasoSanitario,
    banheira, chuveiro, lavatorio, maquinaLavar, tabuaPassar, lixeira, vassouraPe) · escritório e escola (escrivaninha, cadeiraEscritorio,
    computador, notebook, arquivo, quadroNegro, carteiraEscolar, mesaProfessor, bebedouro, mochilaEscolar) · rua e lazer (bancoPraca,
    posteLuz, semaforo, hidrante, lixeiraRua, pontoOnibus, orelhao, caixaCorreio, cadeiraPraia, guardaSol, churrasqueira, balanco,
    escorregador, gangorra, mesaPiquenique, barraca, fogueira, cercaMadeira, placa, vasoPlanta, carrinhoBebe, carrinhoMercado).
  USAR: Kai senta-em Sofa (altura certa do assento, costas no encosto) · Kai deita-em Cama [de-lado|de-brucos] (sofá, cama, banco de
    praça, banheira, rede: ao longo do lado comprido, apoiado em cima) · Kai usa Fogao|Pia|Computador|Lousa|Churrasqueira|Lavatorio|
    TabuaPassar|Bebedouro (fica no lugar, mãos nos pontos de uso, olhando para lá).
  INSTRUMENTOS: grandes, para tocar (Kai toca Piano): piano, pianoCauda, teclado, bateria, harpa, violoncelo, contrabaixo,
    microfonePedestal, xilofone (+ amplificador). De mão (Kai segura saxofone — já na pegada de tocar): saxofone, clarinete,
    ukulele, cavaquinho, baixo, pandeiro, gaita, acordeao, trombone, além de violao, guitarra, violino, flauta, trompete, microfone.
  VEÍCULOS POR CATEGORIA: bicicleta (modelo urbana|speed|bmx|mountain; assentos ciclista, em-pe) · moto (esportiva|custom|scooter|
    trilha|policia; piloto, garupa) · caminhao (bau|carroceria|tanque|cacamba|cegonha; motorista, carona, carga) · van (perua|
    ambulancia|escolar) · trator · carroCorrida (formula|kart) · skate (skatista, de lado na prancha) · patinete · jetski (piloto,
    garupa) · quadriciclo — além de carro, ônibus, trem, locomotiva, barcos, avião e helicóptero. "Kai embarca Moto piloto": montado
    (pernas abertas no selim, pés nas pedaleiras/pedais, mãos no guidão, tronco inclinado conforme o modelo); garupa abraça o piloto.
  EFEITOS PARA TODAS AS POSES: "Kai pose X efeitos [1|2|3]" põe os efeitos sugeridos da pose (1 sutil, 2 normal, 3 forte, com linhas
    de tela). Em veículo ("Kai embarca Moto piloto efeitos") são os de velocidade (linhas no corpo, rastro, poeira, linhas de tela).
    Em situações: "situacao ID com Kai, Mira efeitos". O Catálogo e o MCP mostram efeitos_sugeridos de cada pose.
  +1.000 POSES NOVAS (cada uma difere ≥ 60° de todas as outras): anime (luta, golpes especiais, poses estilosas, dança e idol), 12
    estilos de dança (hip hop, k-pop, samba, frevo, balé, salsa, breakdance, vogue, contemporânea, forró, tango, shuffle), palco e
    música, pilotando (moto na curva, empinando, sprint de bicicleta, skate, surfe, snowboard), esportes (golfe, beisebol, esgrima,
    hóquei, tiro com arco, futebol americano, handebol, escalada), emoções, profissões, mãos no corpo × posturas, sentado de pernas
    cruzadas × mãos, deitado, comédia, terror, infância, velhice e cerimônia.
  CÂMERAS PRONTAS: cena preset veiculo.moto|bicicleta|carro|caminhao|skate|kart.lateral|frontal|baixa-traseira|drone|holandes com Kai
    · musica.piano|bateria|teclado|microfone|guitarra|violao.palco|contra|maos|lateral · objeto.sofa-deitado|sofa-pernas|cama-lendo|
    cozinha-fogao|escritorio-pc|aula-lousa|praca-banco.geral|medio|alto (o objeto e a ação vêm junto).
  CATÁLOGO: tipo "Objetos e veículos" (mais de 200, com a linha que cria e o uso: senta-em, deita-em, toca, embarca, segura).
  COMPUTADOR NA MESA: no LOCAL (local "Sala" / objeto escrivaninha "Mesa" em (0,0) / objeto computador "PC" sobre Mesa), e no quadro
    "quadro 1 local "Sala"" com "Kai usa PC" ("sobre" usa o NOME do objeto de baixo e só vale no local).
  MCP: ajustar_corpo {nome?, pose?, maos?: [{mao, lugar}], cruzar?, naturalizar?, usar?: {acao, objeto, jeito?}, efeitos?} — usar precisa do
    objeto já na cena da conversa (crie com objetos; na linha de comando gm cada chamada é uma cena nova: use um texto Name inteiro) ·
    catalogo_poses tipo "objeto" e efeitos_sugeridos · objetos (todos os tipos novos).

64. +3.000 POSES NOVAS, 111 OBJETOS E VEÍCULOS NOVOS E 78 LUGARES PRONTOS
  POSES (3.438, cada uma difere ≥ 66° de TODAS as outras, sem o corpo atravessar e dentro dos limites; "Kai pose NOME"; o Catálogo
    acha por palavra: "samurai", "flamenco", "bombeiro", "noir"…). Os nomes juntam família + base + braços + variação, ex.:
    shonenBasePunhoErguido, samuraiIaiDesembainha, ninjaTelhadoKunaiOlhaLado, kungfuGarcaGarcaBico, capoeiraGingaProtege,
    dancaFlamencoArqueadaPalmas, profBombeiroBaseMangueira, casaCozinharEmPeMexeRecua, espSurfeManobraEquilibrio, noirEncostadoChapeuBaixo.
    Variações: (nada) · OlhaLado · Tronco (torcido) · Recua (para trás, queixo erguido) · Frente (inclinado para a frente).
    Nem toda combinação existe (as parecidas demais com outra pose foram tiradas): confira o nome no Catálogo; nome errado
    dá erro com a sugestão mais parecida.
    · ANIME: shōnen, garota mágica, mecha (piloto), samurai, ninja, transformação, vilão, power-up.
    · ARTES MARCIAIS: judô, jiu-jítsu (no chão), taekwondo, kung fu dos animais (tigre, garça, louva-a-deus, cobra, dragão, macaco),
      muay thai, esgrima histórica, kendô, capoeira.
    · DANÇAS: flamenco, hula, bollywood, irlandesa, cossaco, axé, funk, valsa, jazz, sapateado, dança aérea (tecido).
    · PROFISSÕES: médico, bombeiro, policial, chef, mecânico, pedreiro, agricultor, garçom, professor, astronauta, mergulhador,
      fotógrafo, pintor, músico de rua.
    · CASA: banho, cozinhar, limpar, vestir-se, maquiagem, celular, computador, cuidar de crianças, pets.
    · ESPORTES: ginástica, surfe, escalada, natação, atletismo, lutas olímpicas, esportes de inverno, e-sports.
    · FANTASIA (magia, guerreiro) · TERROR (monstro, vítima) · CINEMA (noir, faroeste, espionagem, romance, comédia física, pôster/HQ)
    · RELAÇÃO (gestos de uma pessoa: oferecer a mão, pedir abraço, chamar, dar tchau, pedido com anel, desculpa, brinde, mão no ombro)
    · MÃOS NO CORPO × POSTURAS NOVAS (encostado na parede, sentado no chão, largado no sofá, na ponta dos pés, de lado, pé no degrau,
      na janela, deitado de lado) · PERNAS CRUZADAS NA CADEIRA, NO SOFÁ, NA BANQUETA, NO CHÃO E NO AR (meditação flutuando).
    POSE COM OBJETO: mais de 1.000 poses novas trazem o objeto que combina (chef → fogao, samurai → katana, mecânico → carro,
    fotógrafo → cavalete…). O Catálogo marca "com objeto" e o MCP devolve objeto_da_pose. As poses de espada (samurai, kendô,
    esgrima → katana/espada; ninja → kunai) já vêm segurando a arma; nas outras, ponha o objeto: "Kai segura varinha" (de mão) ou
    "objeto fogao \"Fogão\" em (1.6,0.6)" (o bloco de texto do Catálogo já traz a linha). Efeitos sugeridos: "Kai pose X efeitos 2".
  OBJETOS NOVOS (111; "objeto TIPO "Nome" em (x,z) [gira g]"):
    · casa: varal, aspirador, cestoRoupa, sapateira, cabideiro, escadaDobravel, cadeiraBalanco, cadeiraRodas, andador, camaHospital,
      bau, aquario · comércio: caixaRegistradora, balcaoLoja, prateleiraMercado, provador, manequimVitrine, mesaBar, caixaEletronico,
      catraca, guiche · saúde e escola: cadeiraDentista, maca, suporteSoro, microscopio, globo, esqueletoDidatico, bancadaLab, armarioLab
    · esporte: esteira, bikeErgometrica, supino, halteres, barraFixa, sacoPancada, tatame, cestaBasquete, golFutebol, redeVolei,
      mesaPingPong, trampolim · ferramentas: furadeira, serrote, chaveInglesa, betoneira, andaime, maquinaCostura, cavalete, tear,
      bancadaFerramentas, carrinhoFerramentas · natureza: rochas, troncoCaido, toco, bananeira, cacto, barcoEncalhado, ponteMadeira,
      cercaViva, espantalho, pinheiro, flores, cogumeloGigante · fantasia e terror: caldeirao, altar, trono, sarcofago, lapide, caixao,
      bolaCristal, estanteGrimorio, portalMagico, cristais · instrumentos: atabaque, berimbau, estanteMusica, orgao, mesaDJ, taiko, triangulo.
  VEÍCULOS NOVOS ("Kai embarca V ASSENTO"; assento errado dá erro com a lista certa; ônibus/caminhão/viatura/táxi/limusine/jipe/buggy/
    carroAntigo/carrinhoGolfe: motorista, carona e os de trás — táxi passageiroE/D, viatura presoE/D, jipe atrasE/D, limusine vip1-4;
    balao, dirigivel, tapeteVoador: piloto, passageiro; asaDelta, naveEspacial: piloto): terra — onibusDoisAndares (motorista, andarCima1-5), caminhaoBombeiro, viatura (presoE/D
    atrás), taxi, limusine (vip1-4), jipe, buggy, carroAntigo, tanqueGuerra (comandante, artilheiro), empilhadeira e retroescavadeira
    (operador), triciclo, tukTuk, carrinhoGolfe, monociclo · trilhos — bonde (condutor, em-pe, banco1-10), metro (bancoE/D1-5, em-pe),
    tremBala (janela/corredor 1-8), montanhaRussa · água — caiaque (remador), pranchaSurfe (surfista em pé; remando deitado),
    standUp (remador), gondola (gondoleiro, passageiro), iate (capitao, deque, proa, solario) · ar e fantasia — balao, asaDelta,
    paraquedas, dirigivel, naveEspacial, tapeteVoador, vassouraBruxa (bruxa).
    Na prancha (skate, surfe, stand-up) a pessoa fica solta: joelhos dobrados, braços abertos, cabeça para onde vai. A garupa (moto,
    jet ski) abraça o piloto pela cintura. O saxofone fica com o bocal na boca.
  CÂMERAS PRONTAS DOS VEÍCULOS NOVOS: cena preset veiculo.bombeiro|viatura|taxi|jipe|buggy|tuktuk|monociclo|caiaque|surfe|gondola|
    balao|asadelta|nave|tapete|vassoura.lateral|frontal|baixa-traseira|drone|holandes com Kai. A legenda mostra o nome do veículo.
  LUGARES PRONTOS (78; "local preset TIPO [largura L] [profundidade P] [nome "X"]", depois "quadro 1 local "Nome"" e "Kai em marca "M""):
    · casa: sala, quarto, cozinha, banheiro, sala-jantar, lavanderia, garagem, quintal, varanda, sotao, porao, quarto-crianca
    · cidade: calcada, rua (faixa, semáforo, ponto de ônibus), praca, beco, estacionamento, posto, feira, mercado, shopping, cinema,
      teatro, restaurante, bar, cafe, padaria, barbearia
    · trabalho e instituições: escritorio, sala-reuniao, sala-aula, biblioteca, laboratorio, hospital-quarto, centro-cirurgico,
      recepcao-hospital, delegacia, tribunal, igreja, academia, estudio-musica, palco-show, estudio-tv
    · transporte: estacao-trem, metro-plataforma, aeroporto-portao, aeroporto-pista, porto
    · natureza: praia, montanha, deserto, caverna, cachoeira, selva, campo, fazenda, acampamento, neve, floresta, lago, rio-ponte
    · fantasia, terror e sci-fi: masmorra, cemiterio, casa-assombrada, lab-cientista, nave-interior, ponte-comando, arena-luta, dojo,
      templo, ruinas, mercado-medieval, castelo, taverna
    Cada um tem chão, paredes (porta e janela), os objetos montados (os de verdade: Kai senta-em "cadeira 1", Kai usa fogao, Mira
    deita-em camaHospital…; repetidos são numerados: cadeira 1, cadeira 2…; os nomes aparecem na planta e em locais_prontos com
    tipo), MARCAS onde as pessoas ficam (Kai em marca "fogão") e a câmera sugerida "geral alto lado 3/4". Dentro de casa a sala é
    VAZADA: as paredes do lado da câmera viram rodapé (maquete em corte), de qualquer ângulo. Fora, a água fica do lado sul (z
    negativo): praia, porto e cachoeira. Sinônimos valem: hospital, metrô, aeroporto, ringue, cemitério, escola…
    Largura e profundidade escalam o desenho; os objetos mantêm o tamanho. O quadro precisa dizer o lugar: quadro 1 local "Cozinha"
    (sem isso, aviso). Um objeto seu com o mesmo nome de um do lugar: vale o seu (o mais novo).
    EXEMPLO COMPLETO:
      local preset cozinha
      elenco
        Kai
        Mira
      quadro 1 local "Cozinha" geral alto lado 3/4
        Kai em marca "fogão"
        Kai pose casaCozinharEmPeMexeRecua
        Mira senta-em "cadeira 1"
    CÂMERA PRONTA vai DENTRO do quadro: quadro 1 / (recuo) cena preset veiculo.surfe.lateral com Kai.
  CATÁLOGO: tipo "Lugares prontos" (78, com miniatura e a linha "local preset TIPO") e "Objetos e veículos" agora com miniatura
    (antes ficavam em branco) e os grupos Comércio, Saúde e escola, Natureza, Fantasia e terror. A busca pelo nome exato do objeto
    põe o objeto primeiro ("moto" → a moto).
  MCP: catalogo_poses tipo "lugar" (com camera e marcas) e objeto_da_pose nas poses · locais_prontos lista os 78 com marcas e câmera.
65. MANGÁ DE AÇÃO: 3.011 POSES, 3.000 OBJETOS, 3.000 LUGARES E 3.000 CENAS PRONTAS
  ORIGINAL: tudo é INSPIRADO no clima dos mangás de ação (piratas, torneios, vilas ninja, espadas e espíritos, feitiçaria, guildas
    de magia, ondas de energia) — nenhum personagem, emblema, técnica ou cena de obra protegida. Os nomes são genéricos.
  OBJETOS (200 bases × 15 modelos = 3.000; "objeto TIPO "Nome" em (x,z) [gira g] [tamanho LxPxA] [modelo COR-ESTADO]"):
    MODELO = cor (vermelho, azul, dourado, preto, branco) + estado (novo, quebrado = peças tortas e entulho, energizado = anéis e
    faíscas no chão). Sem modelo vale a cor normal. Vários objetos podem ter o mesmo modelo. Ex.: objeto bauTesouro "Baú" em (1,0) modelo dourado-novo.
    · piratas e mar: timaoNavio, canhaoNavio, balasCanhao, barrilPolvora, bauTesouro, mastroVela, bandeiraCaveira, ancoraPirata,
      lunetaTripe, redeCarga, pranchaPirata, canecaGigante, carneOsso, mesaBanquete, cadeiraCapitao, mapaTesouro, sinoNavio,
      lampiaoNavio, cordaEnrolada, gaiolaPrisao, figuraProa, caixoteFrutas, barrilRum, cartazRecompensa, cofreForte, fogueiraPraia,
      rochaPraia, palmeiraTorta, botijaoAgua, relogioAreia, boiaPorto
    · torneio e treino: ringueTorneio (plataforma: quem fica em cima sobe), placarTorneio, gongoTorneio, bonecoMadeira, postesTreino,
      rochaGigante, haltereGigante, cascoPeso, troncoTreino, baldesAgua, cachoeiraTreino, arquibancadaTorneio, bandeirolasTorneio,
      microfoneLocutor, cinturaoCampeao, trofeuTorneio, dojoPlaca, suporteArmas, barrisAreia, escadariaTemplo, sinoVitoria,
      lanchoneteTorneio, tatameRedondo, bandeiraLargada
    · batalha e energia: cratera, pilarQuebrado, paredeRachada, arvoreQuebrada, pedregulhos, carroAmassado, posteTorto, pilarEnergia,
      esferaEnergia, cupulaEnergia, circuloMagico, rastrosEnergia, ondaEnergia, radarBolso, camaraGravidade, tanqueCura,
      armaduraBatalha, bastaoExtensivel, capsulaViagem
    · vila ninja: portaoVila, toriiVermelho, barracaLamen, tigelaMacarrao, pergaminhoGrande, pergaminhoAberto, alvoTreino, torreVigia,
      telhadoVila (de correr em cima), lanternaPapel, lanternaPedra, bambuzal, ponteArco, estatuaRosto, kotatsu, futon, biombo,
      bancoMadeiraVila, pocoVila, cartazMissoes, caixaKunai, mascaraAnimal, arvoreTreino, toraSubstituta, fumacaBomba,
      pergaminhoInvocacao, bancoDeTreino, telhaQuebrada, estandarteVila, lagoCarpas, mesaChaBaixa, almofadaZabuton
    · espadas e espíritos: espadaLarga, portalPapel, borboletaNegra, haoriCabide, mascaraOssea, torreBranca, cidadeEspiritoPorta,
      lanternaEspirito, cristalAprisiona, tronoBranco, fileiraLanternasPedra, ossosCriatura, lapideEspirito, sinoEspirito,
      cortinaDividida, degrausInfinitos, estacaoPortal, bancoCapitao, bonecoPanoVazio, jarroCinzas, altarOferenda, pedraMeditacao,
      tochaAzul, ponteCorrente, relogioSol, vasoFlores, arcoTemplo, espadaCaixa, almofadaOracao
    · feitiçaria e maldições: talismaParede, seloCaixa, bonecoPalha, circuloRitual, barreiraNegra, carteiraQuebrada, uniformeCabide,
      espelhoMaldito, criaturaMaldicao, caveiraVelas, correntePresa, santuarioDemoniaco, bancoTreinoEscola, vagaoAbandonado,
      olhoGigante, sinalTransito, caixaMaquinaVenda, bancoParada, bastaoCranio, tumbaSelada, mesaAutopsia, vasoSakura,
      predioDestruido, faixaPolicial, telefonePublico, arquivoCasos, reliquiaEstojo, corredorEscola, velasFila, mesaLanchonete, traveVelha
    · guilda de magia: balcaoGuilda, quadroPedidos, mesaLongaGuilda, bancoTaverna, barrilCerveja, tronoMestre, estandarteGuilda,
      chavesDouradas, cristalComunicacao, livroMagia, bigornaMagica, fogueiraDragao, palcoTaverna, cartazGuilda, espadaCristal,
      bauGuilda, estatuaMago, mesaAlquimia, portaGuilda, mapaContinente, baloesFesta, asasMagicas, cadeiraTaverna, pratoFesta,
      caldeiraoGuilda, espelhoMagia, relogioTorre
    VEÍCULOS: primeiro PONHA o veículo com um nome (objeto navioPirata "Navio" em (0,-6)), depois embarque pelo NOME:
      "Kai embarca Navio timoneiro". Para voar, dê altura com base: objeto nuvemVoadora "Nuvem" em (0,0) base 3 (metros).
      Assentos: bote (remador, proa) · navioPirata (timoneiro, proa, gavea, conves1-4, popa1-2) ·
      tremMagico (banco1-3) · barcoGuilda (banco1-4) · nuvemVoadora (piloto — em pé, de lado —; sentado) · naveRedonda (piloto, passageiro). Assento errado dá erro com a lista certa.
  LUGARES (120 bases × 25 variantes = 3.000; "local preset TIPO [variante ESTADO-CLIMA] [largura L] [profundidade P] [nome "X"]"):
    VARIANTE = estado (intacto, destruido = crateras, pilares quebrados e entulho; festival = lanternas e bandeirolas; abandonado =
    mato, pedras e telhas no chão; energizado = círculos mágicos, esferas e pilares de luz) + clima ou hora (dia, noite = tochas,
    entardecer, chuva = poças e céu fechado, neve = montes de neve). Com variante, o lugar traz "hora" e "clima" e o quadro herda;
    no quadro só se muda a HORA ("quadro 1 local "X" hora noite"). Noite com chuva: variante ESTADO-chuva + "hora noite" no quadro.
    Sem variante não há hora nem clima. COM VARIANTE O NOME GANHA O SUFIXO ("Arena do torneio (destruído, entardecer)"): dê nome "X"
    para usar um nome curto no quadro.
    · Piratas e mar: conves-navio, porto-pirata, ilha-tesouro, taverna-porto, mercado-porto, estaleiro, caverna-tesouro,
      fortaleza-marinha, conves-restaurante, coliseu-ilha, ilha-gelo, floresta-gigante, cidade-canais, ilha-vulcao, base-naval,
      cais-noturno, vila-pescadores, deserto-reino, ilha-ceu, prisao-subaquatica
    · Torneio e treino: arena-torneio, deserto-rochoso, casinha-ilha, templo-celeste, sala-tempo, camara-gravidade, cidade-futura,
      campo-treino-montanha, planeta-pequeno, laboratorio-genio, cidade-arrasada, desfiladeiro, campo-rochas, quartel-inimigo,
      lago-montanha, dojo-montanha, tenda-torneio, ruinas-batalha, estrada-montanha, loja-capsulas
    · Vila ninja: portao-vila-ninja, rua-vila-ninja, telhados-vila, campo-treino-ninja, floresta-ninja, barraca-lamen, sala-lider,
      academia-ninja, ponte-abismo, vale-estatuas, esconderijo, arena-exame, vila-chuvosa, vila-areia, cemiterio-vila, hospital-vila,
      pantano-nevoa, mercado-noturno, templo-montanha, campo-guerra
    · Espadas e espíritos: bairro-espiritos, praca-portal, patio-torre-branca, corredor-palacio, salao-capitaes, deserto-branco-lua,
      sala-trono-branco, rua-cidade-moderna, telhado-escola, rio-ponte-noite, colina-prisao, subsolo-treino, ruas-antigas,
      cemiterio-espiritos, floresta-morta, cidade-falsa, lago-espiritual, ponte-abismo-espiritual, escritorio-loja, sala-conselho
    · Feitiçaria e maldições: patio-escola-feiticeiros, sala-aula-feiticeiros, dormitorio-escola, corredor-assombrado, ginasio-escola,
      estacao-metro-maldita, cruzamento-noite, beco-neon, predio-abandonado, hospital-abandonado, parque-abandonado,
      santuario-montanha, bambuzal-noite, lanchonete-esquina, cinema-velho, apartamento-pequeno, deposito-subsolo, terraco-predio,
      ponte-cidade, templo-maldicao
    · Guilda de magia: salao-guilda, bar-guilda, praca-cidade-magica, catedral, biblioteca-magica, arena-magia, montanha-nevada,
      praia-festival, floresta-magica, salao-castelo, porto-cidade-magica, estacao-trem-magico, vila-cerejeiras, ruinas-dragao,
      ilha-sagrada, mercado-festival, canal-pontes, torre-magos, caverna-cristais, termas
    Cada lugar tem as MARCAS (locais_prontos mostra; ex.: arena-torneio → "canto 1", "canto 2", "centro"; conves-navio → "timão",
    "proa", "mastro") e a câmera sugerida. Interiores são salas vazadas (capítulo 64).
    EM CIMA DE UM OBJETO: ponha a pessoa nas coordenadas dele ("Kai em (x,z)" ou "Kai em marca "M""). Em ringueTorneio,
    palcoTaverna, telhadoVila e degrausInfinitos ela sobe para o tampo; em objetos de luz e de chão (circuloMagico, circuloRitual,
    cratera, cupulaEnergia, barreiraNegra, pilarEnergia, rastrosEnergia, fumacaBomba…) ela pode ficar dentro.
  POSES (3.011; "Kai pose NOME"; cada uma difere ≥ 66° de TODAS as outras do programa, sem o corpo atravessar). O nome junta
    FAMÍLIA + BASE + BRAÇOS [+ variação OlhaLado/Tronco/Recua/Frente] [+ Esq = espelhada]. Famílias (19): ondaEnergia, aura,
    pirataAventura, espadachim, feiticeiro, ninjaVila, magoGuilda, chegada, rival, ferido, comedia, banquete, juramento, voo,
    golpeFinal, vilaoPoder, treino, reacao, posturaLuta. Bases: Arco, Aberta, LadoBaixo, Ar, Pouso, Recuo, CorridaInclinada, Empe,
    Peso, Sentado, Chao, Joelho, Ajoelhado, Deitado, Brucos, Ponta, UmPe, Flutuando, Voo.
    Exemplos que existem: ondaEnergiaArcoUmaPalma, auraAbertaPunhosTensos, pirataAventuraEmpeMaoChapeu, espadachimArcoEspadaOmbro,
    feiticeiroAbertaSeloDedos, ninjaVilaCorridaInclinadaSeloCobra, magoGuildaEmpePunhoChamas, chegadaPousoCapaMao,
    rivalEmpeCostasViradas, feridoAjoelhadoMaoBarriga, comediaEmpeChoroCachoeira, banqueteSentadoDevorando, juramentoEmpeMaoCentro,
    vooVooBracosAbertos, golpeFinalArcoSocoCarregado, vilaoPoderFlutuandoDedoBaixo, treinoChaoFlexaoUmBraco, reacaoRecuoSurpresa,
    posturaLutaArcoUmPunhoAlto. Nem toda combinação existe (as parecidas demais foram podadas): busque no Catálogo ("onda", "aura",
    "ninja", "pirata", "banquete"…); nome errado dá erro com a sugestão. As poses de espadachim e de golpe com espada já vêm
    segurando a espada (ou a katana); as de ninja, a kunai.
  CENAS PRONTAS (3.000; DENTRO do quadro: "cena preset shonen.SITUAÇÃO.ENCENAÇÃO.PLANO com Kai, Mira"):
    40 SITUAÇÕES: duelo-olhar, choque-energia, choque-espadas, golpe-final, carga-aura, despertar, onda-carrega, chegada-heroi,
      chegada-equipe, vilao-trono, vilao-ri, cercado, costas-costas, emboscada-telhado, perseguicao, salto-ataque, resgate, juramento,
      despedida-amigos, banquete, festa-guilda, treino-mestre, treino-rocha, meditacao, selo-ritual, barreira, invocacao,
      feitico-cidade, pirata-proa, abordagem, tesouro, exame-ninja, portao-vila, capitao-chega, espirito-portao, comedia-briga,
      comedia-fome, derrota-chuva, rival-reconhece, voo-ceu.
    3 ENCENAÇÕES: perto · afastados (×1,7) · diagonal (35°).
    25 PLANOS: geral, conjunto, inteiro-a, americano-a, medio-a, close-a, olhos-a, contra-heroico, contra-grupo, plongee, aereo,
      holandes-a, holandes-grupo, perfil, perfil-oposto, costas-a, ombro-a, ombro-b, close-b, medio-b, pes, medio-lado, painel-largo,
      tele, giro-90 ("-a" = no primeiro do elenco; "-b" = no segundo).
    A cena arruma o elenco (posição, giro e pose), põe os objetos (cratera, esfera, mesa de banquete, trono…) e a câmera; no trono e no
    banquete quem senta senta de verdade. QUANTAS PESSOAS: 1 — carga-aura, onda-carrega, meditacao, invocacao, espirito-portao;
    3 — chegada-heroi, vilao-trono, emboscada-telhado, despedida-amigos, festa-guilda, abordagem, exame-ninja, comedia-briga;
    4 — chegada-equipe, juramento, banquete; 5 — cercado; as outras 23, 2. Com gente de menos, o erro
    diz quantas faltam.
  EXEMPLO COMPLETO:
      local preset arena-torneio variante destruido-entardecer nome "Arena"
        objeto esferaEnergia "Esfera" em (0,2) modelo azul-energizado
      elenco
        Kai
        Mira
      quadro 1 local "Arena"
        Kai em marca "canto 1"
        Mira em marca "canto 2"
        Kai pose ondaEnergiaArcoUmaPalma
        Mira pose posturaLutaArcoUmPunhoAlto
      quadro 2 local "Arena"
        cena preset shonen.choque-energia.afastados.contra-heroico com Kai, Mira
  CATÁLOGO: "Objetos › Mangá de ação" (cada modelo é um item com miniatura: "bauTesouro dourado-quebrado"), "Lugares › Mangá de
    ação › família" (cada variante é um item), as poses pelas famílias e as cenas em Pré-configurações › Mangá de ação.
  MCP: catalogo_poses (tipo objeto, lugar, pose, preset; a linha já vem com modelo/variante) · locais_prontos (os 198 lugares, com
    variantes) · linha_no_palco com qualquer linha acima.
66. OS 122 MANEQUINS (FORMAS DE CORPO, PARTES COMBINÁVEIS E CRIATURAS)
  IDEIA: um manequim é um PLANO CORPORAL; muitos seres usam o mesmo e só mudam escala e detalhes (o de cachorro serve para
    cavalo; o humano serve para gigante). Lista completa com as espécies: Catálogo, tipo "Manequins (corpos)" (122 grupos, 334
    espécies), ou a ferramenta manequins do MCP.
  FORMAS (partem do manequim HUMANO: a pessoa continua com todas as poses, expressões, falas e animações; só muda a parte necessária):
    no elenco "Kai sereia" (ou "Kai forma sereia"); no quadro "Kai forma centauro", "Kai vira naga", "Kai sem-forma".
    · trocam a parte de baixo (as pernas somem; o anexo encosta no chão ou flutua): sereia, tritao (cauda de peixe) · naga, lamia
      (cauda de serpente) · fantasma, genio, espectro (cauda de fumaça, flutua) · centauro, taurocentauro, leaotauro (corpo de
      quadrúpede) · aracne, drider (corpo de aranha) · elementalFogo, elementalAgua, elementalPedra (base) · esfinge, manticora (só a
      cabeça humana sobre um leão) · lobisomem, fauno, minotauro, homemGato (pernas de bicho: jarrete e pata ou casco; + cauda)
    · somam partes (o humano inteiro continua): cauda (homemLagarto, kobold, draconico, demonio, reiMacaco, kitsune) · asas (anjo e
      tengu de penas; demonioAlado, gargula e morcegoHumanoide de membrana; fada de inseto) · braços extras (quatroBracos, asura,
      seisBracos) · cabeças extras (ettin, tresRostos) · ente, driade (galhos) · mecha, armaduraMotorizada (placas) · kaiju
    · só proporção: anao, goblin, hobbit, gnomo, chibi (atarracado) · elfoAlto, grey, slender (esguio) · ogro, troll, yeti,
      peGrande, gorila, golem (brutamontes) · humano, gigante, tita, elfo, orc, zumbi, androide.
    · PROPORÇÕES EXTREMAS E CORPOS NOVOS (69 a 86): pescocoLongo, rokurokubi, homemGirafa (pescoço longo) · bracosLongos, tenaga ·
      doisCotovelos, insetoide (braço de três partes) · pernasLongas, ashinaga · homemPassaro, pernasDeAve (pernas de ave, joelho
      invertido) · harpia, homemCorvo (braços-asas e pés de ave) · corcunda, bruxaVelha · rastejante, possuido (anda de quatro) ·
      bracosTentaculo, mutante · cila, bruxaDoMar (pernas de tentáculo) · semBracos, estatua · cabecaGigante, cabecaMinuscula ·
      lencol (fantasma de lençol) · banshee, ceifador (manto com capuz) · esqueleto, lich · mumia · anubis, homemPeixe,
      homemRaposa, homemLobo (cabeça de bicho) · ciclope (olho único).
    · HÍBRIDOS, FOLCLORE E O RESTO (87 a 122): sirena, alkonost (corpo de ave) · homemEscorpiao · ictiocentauro (frente de cavalo
      e cauda de peixe) · centauroAlado · lamassu, esfingeAlada · mapinguari · kappa, homemTartaruga · elementalAr, elementalGelo,
      elementalLava, elementalSombra, elementalRaio, elementalPlanta · serafim (6 asas) · xenomorfo · ciborgue · jack (abóbora),
      caveiraFogo, cabecaTV · cavaleiroSemCabeca, dullahan (a cabeça na mão) · nukekubi (a cabeça voa sozinha) · argos (muitos
      olhos) · medusa, gorgonaNaga · nekomimi, usagimimi, inumimi, kitsunemimi (orelhas e cauda de bicho) · homemLouvaDeus,
      foiceHumana · homemCaranguejo · garrasLongas, maosGigantes · oitoBracos · bracosMecanicos · saci (uma perna, gorro e
      cachimbo) · curupira (pés virados, cabelo de fogo) · pernaDePau · roboRodas, humanoRodas · genioNuvem, macacoNuvem ·
      homemInseto, rainhaFormiga (seis patas) · sumo, fisiculturista, bebe, crianca, idoso · bonecoArticulado, marionete,
      roboDesenho, astronauta, espantalho, homemInvisivel · bonecoNeve · corpoCristal, corpoMetal, corpoPedra · 12 mascotes
      (mascoteUrso, mascoteCoelho, mascotePorco, mascoteRato, mascoteRaposa, mascoteGato, mascoteCachorro, mascoteTigre, mascotePato,
      mascoteSapo, mascoteTubarao, mascoteCavalo) · horus, garuda, tot, sobek, ganesha, homemMosca, cthulhu, homemTubarao.
      Animais do folclore: "Rex animal mulaSemCabeca" e "Boi animal boitata".
  PARTES COMBINÁVEIS (qualquer forma, ou o humano, ganha ou perde partes; cada parte ocupa um LUGAR e a nova troca a velha):
    "Kai acrescenta asas membrana", "Kai acrescenta cauda raposa", "Kai acrescenta cabeca touro", "Kai acrescenta chifres carneiro",
    "Kai acrescenta bracos-extras 6", "Kai acrescenta bracos foice", "Kai acrescenta pernas uma", "Kai acrescenta baixo tentaculos",
    "Kai tira cauda" (ou "tira-parte cauda"). Junto com a forma: "Kai lobisomem" + "Kai acrescenta asas membrana" = lobisomem alado;
    "Kai sereia" + "Kai acrescenta asas penas" = sereia alada. Partes e estilos:
    asas (penas, membrana, inseto) · asas-seis · cauda (lagarto, demonio, macaco, raposa, gato, lobo, kaiju, escorpiao) ·
    cabeca (lobo, chacal, raposa, gato, touro, lagarto, corvo, morcego, peixe, urso, coelho, porco, rato, cachorro, tigre, cavalo,
      elefante, crocodilo, falcao, ibis, tubarao, sapo, mosca, polvo, pato, abobora, caveira, tv, saco, capacete, neve, xeno, boneco,
      robo) · sem-cabeca · chifres (chifres, carneiro, fauno) · orelhas (gato, lobo, raposa, coelho, urso, rato, elfo, goblin) ·
    presas · olho-unico · aureola · olhos · cabelo-serpentes · chapeu (gorro, palha, bruxa, fogo) · boca-barriga · casco · cristais ·
    tubos-costas · galhos · armadura (metal, pedra) · manto · ossos · faixas · nadadeiras · corcova · boneco (articulado, marionete,
    robo, astronauta, espantalho, invisivel, ciborgue, neve) · bracos-extras (4, 6, 8) · bracos (articulado, tentaculo, asa, toco,
    foice, pinca, canhao) · maos (garras, gigantes) · bracos-mecanicos · pernas (bicho, casco, ave, uma, curupira, pau, rodas, nuvem,
    inseto) · baixo (sereia, naga, fantasma, tentaculos, aranha, escorpiao, ave, fogo, agua, pedra, ar, gelo, lava, sombra, raio,
    planta, cavalo, boi, leao, lencol). Números depois da parte vão para a pose dela: "Kai acrescenta asas membrana abre 1 bate 40".
    Trocar de forma mantém as partes acrescentadas; "Kai sem-forma" tira tudo. "tira" só vale para partes que a pessoa tem.
    Sinônimos: rabo = cauda, asa = asas, chifre = chifres, orelha = orelhas, medusa = cabelo-serpentes, gorro = chapeu,
    serafim = asas-seis, corpo / parte-baixo = baixo. As asas da SIRENA são do corpo de ave: "Kai anexo corpo abre 1" ou
    "Kai forma-pose asas-abertas" (não "asas").
    POSTURA BASE: cada forma já vem com o corpo certo e ela vale POR CIMA de qualquer pose ou animação — zumbi com os braços à
      frente, troll e gorila curvados com braços até o joelho, goblin de joelhos dobrados, corcunda, rastejante de quatro. A cabeça
      também muda de tamanho (grey, chibi, gnomo; cabeça gigante 2,2×, minúscula 0,5×). "Kai sem-forma" desfaz tudo.
    CABEÇA DE BICHO (minotauro = touro, lobisomem = lobo, homemGato, homemLagarto e kobold = lagarto, tengu e homemCorvo = corvo,
      morcegoHumanoide, anubis = chacal, homemPeixe, homemRaposa): a cabeça humana encolhe por dentro; a boca do bicho abre com
      a boca do rosto ("Kai expressao grito" ou "Kai anexo cabeca boca 1").
    A cor continua a da pessoa (a do elenco). A escala ("Kai tamanho 3") vale para o corpo e para os anexos.
    UMA FORMA POR PESSOA (não se combinam): demonioAlado e gargula já vêm com asas E cauda; lobisomem, fauno, minotauro e
    homemGato já vêm com cauda; manticora com cauda de escorpião. Algumas espécies já têm tamanho: ettin 1,6×, ogro 1,6×,
    troll 1,8×, ciclope 2,4×, kaiju 25×, fada 0,12× ("Kai ettin tamanho 1" volta ao normal). Nas mensagens aparece o
    PLANO da espécie (bruxaVelha → corcunda, homemCorvo → harpia, anubis → cabecaAnimal). Corpos grandes andam mais devagar
    (o passo cresce com o tamanho, mas o centauro e a aracne seguem o passo humano). Unidade R: 1 R ≈ 11,4 cm (gente ≈ 15 R).
  POSTURA DA FORMA: "Kai forma-pose NOME" —
    sereia: sentada (padrão), em-pe, nadando (deitada na água, flutuando), cauda-de-lado, deitada · naga: erguida, alta, baixa,
    enrolada, bote · fantasma: flutuando, alto, rente-ao-chao, cauda-enrolada · centauro: parado, empinado, deitado, coice,
    pata-levantada · esfinge: sentada, deitada, em-pe · aracne: patas-andando, patas-paradas · alado: asas-abertas, asas-fechadas,
    asas-erguidas, batendo-asas · cauda: erguida, baixa, enrolada, de-lado · bracos4/bracos6: bracos-abertos, bracos-juntos ·
    elemental: alto, baixo · digitigrado: agachado · doisCotovelos: bracos-dobrados, bracos-esticados · bracosTentaculo: enrolados,
    soltos · cila: tentaculos-abertos, tentaculos-juntos, erguida · lencol e encapuzado: flutuando, alto · sirena: asas-abertas, asas-fechadas · serafim: asas-abertas, asas-cobrindo · nuvem e
    elemental2: alto, baixo · saci: pulando · homemEscorpiao: ferrao-erguido · ictiocentauro: nadando, deitado · harpia:
    asas-abertas, asas-erguidas, asas-fechadas (os braços-asas abrem) · pernasAve: agachado. As outras (corcunda, esqueleto,
    mumia, ciclope, cabecaAnimal…) não têm postura pronta: use a pose do corpo ("Kai pose …") e a do anexo. Altura livre acima do chão: "Kai forma-altura 4" (R).
  POSE DE UM ANEXO (números): "Kai cauda curva 40 balanca 20", "Kai asas abre 0.3 bate 30", "Kai anexo corpo dobra 0",
    "Kai bracos-extras abre 40". Valores: cauda de peixe {dobra, ondula, lado, nadadeira} · cauda de serpente {ergue, amplitude,
    enrola} · fumaça {dobra, ondula} · cauda {curva, balanca, ondula} · asas {abre 0..1, bate graus} · aranha {patas, fase} ·
    braços extras {abre} · braços da forma — doisCotovelos, bracosTentaculo, harpia, semBracos ("Kai anexo bracos dobra 70": dobra, enrola, ondula,
    fase; a ASA DA HARPIA é o braço: abre com a pose do braço ou com forma-pose asas-abertas, não com "asas") · tentáculos {abre, fase} · cabeça
    {boca 0..1}. Faixas: ergue 2–16 (altura da cintura da naga, em R), amplitude 0–6, enrola 0–1 (1 = espiral de quase
    duas voltas), abre 0–1, bate e curva em graus. Chave errada dá erro com as que valem. A pose do tronco é a pose humana de
    sempre ("Kai pose …"; nomes no Catálogo).
  ANIMAIS E CRIATURAS ("Rex animal ESPÉCIE" no elenco; "Rex pose …", "0s Rex anima …" no filme):
    · quadrúpedes novos: sauropode, rato, coelho, esquilo, hamster, capivara, toupeira, oitoPatas, feraSeisPatas,
      caoTresCabecas, quimera, hidra · aves: dodo, aveDoTerror · pinípedes: morsa, leaoMarinho · membrana: morcego, pterossauro
    · planos novos: saltador (canguru, wallaby, coelhoEmPe) · inseto voador (libelula, abelha, vespa, borboleta, mariposa,
      besouroVoador) · molusco (lesma, caracol, lesmaGigante) · verme (sanguessuga, vermeGigante, vermeTunel) · raia (raia, manta,
      linguado) · réptil marinho (plesiossauro, mosassauro, monstroDoLago) · radial (aguaViva, estrelaDoMar, ouricoDoMar, anemona) ·
      miriápode (centopeia, lacraia, embua, centopeiaGigante) · gosma (gosma, slimeRei, ameba, gelatinaViva) · orbe (olhoFlutuante,
      espiritoEsfera, fogoFatuo) · planta (plantaCarnivora, florMonstro, mandragora) · cogumelo (cogumeloAndante, cogumeloGigante2) ·
      mímico (bauMimico, casaComPernas, armarioMonstro) · enxame (enxameInsetos, bandoCorvos, nuvemEspiritos) · máquinas (andador,
      andadorPequeno, roboAranha, roboSeisPernas, tanqueRobo, roboDomestico, drone, naveDrone).
    POSES (as de criatura valem para todos: boca-aberta, agachado, esticado, achatado, flutuando, asas-abertas, asas-fechadas,
      torre-esquerda, torre-direita, mirando, flor-aberta, emergindo…).
    ANIMAÇÕES NO FILME (VERBOS, numa linha de tempo do plano: "0s Rex quica"): anda (o certo para cada plano: patas, rastejar,
      esteira, quicar), nada, voa, pula, quica, pulsa, flutua, abocanha, emerge, balanca, gira-torre / mira. Pelo NOME (com anima):
      "0s Rex anima quicar" — saltar-canguru, voar-inseto, pousado-inseto, rastejar-lento, emergir, nadar-2, pulsar, quicar,
      flutuar, voar-drone, abocanhar, balancar-planta, andar-patas, andar-esteira, girar-torre.
    MÁQUINAS: andador e andadorPequeno = mecha de pernas invertidas; roboAranha tem 4 pernas, roboSeisPernas 6; tanqueRobo e
      roboDomestico andam sobre esteira/rodas; drone e naveDrone flutuam (rotores).
    FILME (capítulo 15; cena e plano RECUADOS):
      filme "Criaturas" fps 12
      elenco
        Bolha animal gosma
        Roo animal canguru
      cena "c"
        plano 1 duracao 3s
          Bolha em (-2,0)
          Roo em (2,0)
          camera fixa
          0s Bolha quica
          0s Roo pula
  EXEMPLO:
      elenco
        Kai sereia
        Mira centauro
        Leo anjo
        Bolha animal gosma
      quadro 1 geral lado 3/4
        Kai em (0,0)
        Kai forma-pose sentada
        Mira em (3,1) gira -90
        Leo em (-2.5,1)
        Leo asas abre 1 bate 40
        Bolha em (1.5,-1.5)
  NO FILME: quando a pessoa anda, o corpo trocado anda junto — as patas do centauro e da aracne seguem o passo, a cauda balança,
    a névoa, a cauda de peixe e os tentáculos ondulam. Asas e posturas mudam por plano ("0s Leo asas abre 1 bate 60").
  LIMITAÇÕES: vários corpos do folclore e os mascotes são o corpo humano com cabeça, cauda e proporções trocadas (sem pelo nem
    fantasia de pelúcia); a cabeça extra é uma cópia da cabeça (mesma expressão); a esfinge mostra só a cabeça humana; as partes novas são
    sólidos lisos (tubos e elipsoides), mais simples que a malha do corpo humano.`;
}

/* ===================== CATÁLOGO DSL: todas as poses e animações em código (para mandar à IA de fora) ===================== */
const CAT_TIPO = { acao: "ação (acontece e segura)", ciclo: "ciclo (repete)", espera: "espera viva", transicao: "transição de postura" };
function catalogoItens() {
  const poses = [], vistas = new Set();
  for (const nome of todasPoses()) { if (vistas.has(nome)) continue; vistas.add(nome); try { poses.push({ nome, origem: "pronta", valores: pdValoresPose(nome, pdParams({}), null, 0).valores }); } catch (e) { } }
  for (const p of posesSalvas()) poses.push({ nome: p.nome, origem: "minha", valores: p.valores, tags: p.tags || [] });
  const lib = bibliotecaAnimacoes(), anims = lib.listar().map(x => { const a = lib.obter(x.nome || x); return a ? { nome: a.nome, anim: a, tipo: adTipoDe(a), origem: a.origem === "pronta" || a.versao === 0 ? "pronta" : "minha" } : null; }).filter(Boolean);
  return { poses, anims };
}
function catalogoDsl(o = {}) {
  const { poses, anims } = catalogoItens(), comCodigo = o.codigo !== false, cont = {}; anims.forEach(a => { cont[a.tipo] = (cont[a.tipo] || 0) + 1; });
  const data = o.data || new Date().toISOString().slice(0, 10), bloco = t => "```gm\n" + t.trimEnd() + "\n```", L = [];
  L.push("# Catálogo DSL do GeoMannequin", "", "Gerado em " + data + " · **" + poses.length + " poses** · **" + anims.length + " animações** (" + Object.entries(cont).map(([k, n]) => n + " " + ({ acao: "ações", ciclo: "ciclos", espera: "esperas vivas", transicao: "transições de postura" }[k] || k)).join(", ") + ") · " + Object.keys(AD_ACOES).length + " verbos do dia a dia · " + Object.keys(AD_ESPERAS).length + " estilos de espera · " + Object.keys(EXPRESSOES).length + " expressões · " + Object.keys(CATALOGO).length + " efeitos · " + Object.keys(TIPOS_OBJETO).length + " objetos.", "",
    "Como usar: cada bloco abaixo é texto da linguagem do GeoMannequin (a mesma do editor Texto e do MCP). Cole um bloco no Texto para editar; para USAR pelo nome numa cena: `Kai pose NOME` (pose) ou `0s Kai anima NOME` (animação, dentro de um plano de filme). Para criar uma variação: copie o bloco, troque o nome e mude as linhas. Ações seguram a pose final; ciclos repetem até o fim do plano (ou `por 3s`); esperas são vivas (respiram, olham em volta) e duram o que for preciso.", "",
    "Linguagem completa: peça o MANUAL (site → Texto → Manual, ou ferramenta `manual_name` do MCP). Parâmetros de câmera de cinema, planos e MP4 estão nos capítulos 15 a 20 do manual.", "");
  L.push("## Índice", "", "**Poses:** " + poses.map(p => "`" + p.nome + "`").join(", "), "");
  for (const t of ["acao", "ciclo", "espera", "transicao"]) { const g = anims.filter(a => a.tipo === t); if (g.length) L.push("**Animações — " + CAT_TIPO[t] + ":** " + g.map(a => "`" + a.nome + "`").join(", "), ""); }
  L.push("**Verbos do dia a dia (numa linha de plano: `1s Kai VERBO [para Mira]`):** " + Object.keys(AD_ACOES).map(v => "`" + v + "`").join(", "), "", "**Esperas (`0s Kai espera ESTILO`):** " + Object.keys(AD_ESPERAS).map(v => "`" + v + "`").join(", "), "",
    "**Expressões (`expressao NOME`):** " + Object.keys(EXPRESSOES).join(", "), "", "**Efeitos (`Kai efeito NOME em mao-direita`):** " + Object.keys(CATALOGO).join(", "), "", "**Objetos (no local: `copo \"copo\" em (1,0) sobre mesa`):** " + Object.keys(TIPOS_OBJETO).join(", "), "");
  L.push("## Animais quadrúpedes (capítulo 22)", "", "**Espécies (`Trovão animal cavalo [sela] [escala 1.2]`):** " + Object.keys(QD_ESPECIES).map(e => "`" + e + "`").join(", "), "", "**Poses (`Trovão pose NOME`):** " + Object.keys(AM_POSES).map(e => "`" + e + "`").join(", "), "",
    "**Marchas:** `anda` (passo), `trota` (trote), `galopa`/`corre` (galope) `[N m] [para X]` · `galopa-ate (x,z)` · `Kai monta Trovão` / `Kai desmonta` · `Trovão carrega \"mala\"` · `Rex segue Kai`", "",
    "## Tipos de corpo e escala (capítulo 23)", "", "`gigante [N]` (3,5×) · `tita` (10×) · `anao` (0,62×, pernas curtas) · `fada` (0,12×, paira) · `miniatura` (0,2×) · `escala N` (0,03–30×) · `paira 1.5m` · `voa-ate X altura 6m` · `pousa` · `sobre-mao|sobre-ombro|sobre-cabeca Outro` · `inclina-corpo 30` · `de-cabeca-para-baixo`", "");
  L.push("## Pré-configurações de cena e câmera (capítulo 27)", "", PRECONFIG.length + " situações prontas de filme, série, anime e HQ. Use `cena preset ID com Kai, Mira` (arruma e põe a câmera) ou `camera preset ID com Kai, Mira` (só a câmera). Papéis na ordem: A, B, C…; M = animal.", "",
    "Nomes técnicos seguem o vocabulário de cinema/storyboard (StudioBinder, Toon Boom, No Film School): over-the-shoulder (OTS), dirty/clean single, two-shot, 50/50, dutch angle, POV, insert, establishing shot.", "");
  { const grupos = {}; for (const d of PRECONFIG) (grupos[d.grupo] = grupos[d.grupo] || []).push(d);
    for (const [g, ds] of Object.entries(grupos)) { L.push("### " + g + " (" + ds.length + ")", "", "| id | nome | técnico | papéis | para que serve |", "|---|---|---|---|---|"); for (const d of ds) L.push("| `" + d.id + "` | " + d.nome + " | " + d.tecnico + " | " + d.papeis.join(", ") + " | " + String(d.desc || "").replace(/\|/g, "/") + " |"); L.push(""); } }
  L.push("## Poses", "");
  for (const p of poses) { L.push("### " + p.nome + (p.origem === "minha" ? " · minha" : ""), ""); if (comCodigo) L.push(bloco(pdCodigoPose(p.valores, { nome: p.nome, tags: p.tags })), ""); }
  L.push("## Animações", "");
  for (const a of anims) { const A = a.anim; L.push("### " + a.nome + " — " + (CAT_TIPO[a.tipo] || a.tipo) + ", " + A.duracao.toFixed(2).replace(".", ",") + " s" + (A.loop ? ", loop" : "") + (a.origem === "minha" ? " · minha" : ""), "");
    if (A.descricao && A.descricao !== a.nome) L.push(A.descricao, ""); L.push("No filme: `0s Kai anima " + a.nome + "`" + (a.tipo === "ciclo" ? " (repete até o fim do plano ou `por 4s`)" : ""), "");
    if (comCodigo) { try { L.push(bloco(pdCodigoAnimacao(A, { nome: a.nome })), ""); } catch (e) { L.push("(não deu para escrever o código: " + e.message + ")", ""); } } }
  L.push("## Verbos do dia a dia", "", "| verbo | o que faz | duração |", "|---|---|---|");
  for (const v of Object.keys(AD_ACOES)) { try { const a = AD_ACOES[v](); L.push("| `" + v + "` | " + (a.descricao || a.nome) + (a.volta ? " (e volta)" : " (segura)") + " | " + a.duracao.toFixed(1).replace(".", ",") + " s |"); } catch (e) { } }
  L.push("", "Com alguém ou um ponto: `2s Kai aponta Mira` (vira, olha e aponta). Mão esquerda: `Kai acena mao-esquerda`. Objetos: `Kai pega copo`, `Kai entrega copo para Mira`, `Mira larga copo`, `Kai joga bola para Mira`.", "");
  return L.join("\n") + "\n";
}

const PROMPTS_NAME = {
  "História → filme": `Você vai transformar a história abaixo num FILME curto escrito na linguagem do GeoMannequin (manequins geométricos), que vira um vídeo MP4 de referência e uma lista de planos para uma IA de vídeo.
Siga o MANUAL (capítulos 15 a 20 e 22, 23, 26: filme, cena, plano, câmera de cinema, ações, princípios, falas, exportar; animais e montaria; escala e voo; vídeo avançado) À RISCA: só palavras, verbos, poses, expressões, efeitos e objetos das listas.
1) Liste o elenco (um por linha) e monte UM local com o que a história pede (objetos que alguém vai pegar: em cima de mesa/banco com "sobre").
2) Divida a história em CENAS e cada cena em PLANOS curtos (2 a 8 s). Um plano = um ponto de vista. Varie: plano geral para situar, sobre-o-ombro na conversa, close na emoção, POV para o que alguém vê, câmera fixa à frente para ver alguém chegar, segue para acompanhar.
3) Em cada plano: linhas sem tempo arrumam (posição, vira-para); linhas com tempo contam a ação ("0s", "1.5s", "depois", "junto"). Ações (oferece, aponta, pede…) seguram a pose; ciclos (anda, corre) e esperas (espera impaciente) duram até a próxima coisa.
4) Dê vida: quem não age espera (espera empe/olhando-em-volta), olhares ("olha Mira"), expressões no tempo, falas com "fala" (o filme com "legendas").
5) Use os princípios quando ajudarem: "exagera 130%" em momentos fortes, "sobreposicao" em gestos, transições "fusao 0.5s" para passagem de tempo e "escurece 0.8s" no fim.
6) Duração: a que a história pedir (ou cerca de 1 minuto). Responda SÓ com o código, num bloco de código, começando por: filme "Título" fps 24 legendas

HISTÓRIA:
`,
  "História → página de mangá/HQ": `Você vai transformar a história abaixo em PÁGINAS de mangá (ou HQ) escritas na linguagem do GeoMannequin, que viram páginas com quadros e balões.
Siga o MANUAL (capítulos 1 a 8, 22 a 25) À RISCA: só palavras, poses, expressões, objetos e animais das listas.
1) Elenco (um por linha; animais com "animal ESPECIE"; gigantes/anões/fadas com "gigante", "anao", "fada") e UM local geométrico por lugar.
2) "pagina formato manga leitura japonesa" (ou "comic leitura ocidental"). 5 a 7 quadros por página; um quadro "tamanho grande" ou "splash" no momento forte.
3) Varie os planos (geral para situar, médio na conversa, close na emoção; "borda diagonal" na ação; "sem-borda" em memória). Ou use "diretor auto".
4) Falas: "Kai fala", "Kai pensa", "Mira grita", "Kai sussurra", "radio", e "narra" para o narrador. Frases curtas (até ~12 palavras por balão).
5) Cada quadro: posições (em, vira-para), pose/gesto/expressão. Responda SÓ com o código num bloco.

HISTÓRIA:
`,
  "História → webtoon": `Você vai transformar a história abaixo num EPISÓDIO DE WEBTOON (tira vertical) escrito na linguagem do GeoMannequin.
Siga o MANUAL (capítulos 1 a 8, 22 a 25) À RISCA.
1) Elenco e locais como no name. "pagina formato webtoon".
2) 20 a 40 quadros. O ESPAÇO entre quadros é TEMPO: no cabeçalho do quadro use "ritmo momento" (colado, câmera lenta), "ritmo acao", "ritmo sujeito"
   (conversa), "ritmo lugar"/"ritmo tempo" (salto) e "ritmo cena" (troca de cena), e "respiro 1.5" para pausas dramáticas.
3) Comece com um quadro de estabelecimento (plano geral), alterne closes na emoção, termine num gancho (close + pausa).
4) Falas com fala/pensa/grita/sussurra/narra, curtas. Responda SÓ com o código num bloco.

HISTÓRIA:
`,
  "História → name": `Você vai converter a história abaixo em um NAME (storyboard de mangá) escrito na DSL do GeoMannequin.
Siga o "Manual da DSL do NAME" (abaixo ou anexado) À RISCA: só palavras, poses, expressões e objetos das listas.
1) Leia a história e liste: personagens relevantes (elenco, um por linha) e grupos de figurantes.
2) Para cada lugar, escreva um bloco "local" geométrico em metros (chão, paredes/salas, níveis, escadas, objetos grandes, marcas e regiões que a história usa).
3) Corte a história em quadros (um instante por quadro; 4 a 7 por página; "pagina" separa páginas). Para cada quadro:
   local/continua, plano, ângulo, lado, alvo, funcao, e as linhas dos personagens (posição, pose/ação, expressão, olhar, o que seguram, interações) e figurantes (quantidade, distribuição, para onde olham em %).
4) Use "transicao tempo|lugar|flashback" quando o tempo passar, o lugar mudar ou for lembrança.
5) Escreva "legenda" só quando a legenda automática não bastar (legenda visual, curta, sem falas). Falas: "fala".
Responda SÓ com o código, num bloco de código. Comece com "semente 1".

HISTÓRIA:
`,
  "Imagem → local": `Olhe a imagem anexada (foto, desenho ou planta) e descreva o CENÁRIO como um bloco "local" da DSL do GeoMannequin (veja o capítulo 9 do manual: origem, eixos, escala por referência, pixels → metros, alturas).
- Diga em um comentário qual ponto você escolheu como (0,0), para onde vão x e z, e qual referência deu a escala.
- Use metros. Comece pelo chão, depois paredes/salas (com portas e janelas), níveis e escadas, objetos grandes, objetos pequenos.
- Nomeie com "marca" e "regiao" os lugares onde personagens vão ficar.
- Só objetos da lista do manual (use "caixa"/"banco"/"mesa" com nome e tamanho para o que não existir).
Responda SÓ com o código do local, num bloco de código.`,
  "História + local salvo → name": `Converta a história abaixo num NAME na DSL do GeoMannequin, usando o(s) local(is) JÁ SALVO(S) abaixo (não redescreva o cenário: use "quadro local "Nome"" e as marcas/regiões que ele tem; para variações use "local "Nome à noite" herda "Nome"" com as peças novas).
Siga o manual à risca. Responda só com o código.

LOCAIS SALVOS (nome, marcas, regiões):
{locais}

HISTÓRIA:
`,
  "Pose em texto → código": `Escreva a pose descrita abaixo como um bloco "pose" da DSL do GeoMannequin (capítulo 14 do manual).
- Comece de uma pose pronta parecida (pose "nome" de passo / de guardaLuta / de empe …).
- Ajuste junta por junta: ombro.direito(frente 40, abre 10) · cotovelo.esquerdo(dobra 90) · quadril.direito(frente 30) · joelho.esquerdo(dobra 25) · tronco(gira-esquerda 10) · cabeca(baixa 15) · mao.direito(fecha 80%).
- Use os atalhos quando couber: agacha 50% · ajoelha direito · peso esquerdo · inclina frente 20 · olha baixo · espelha bracos.
- Lado = do PERSONAGEM (direito dele). Valor sozinho = fica nele; +10/-10 = soma. Respeite os limites da tabela de juntas.
- Termine o cabeçalho com "salvar" se a pose for para a biblioteca.
Responda SÓ com o código, num bloco de código.

POSE:
`,
  "Movimento em texto → animação": `Converta a descrição de movimento abaixo numa ANIMAÇÃO na DSL do GeoMannequin (capítulos 12 e 13 do manual).
- Se for virar ou girar, use as palavras prontas: "gira 360 passos direita", "vira-para Mira passos", "gira 360 pivo|luta|salto". Se for ir até alguém: "anda-ate Mira [correndo]". Para olhar: "olha Mira [so-cabeca|so-olhos|corpo]".
- Se for um movimento próprio, escreva um bloco: animacao "nome" duracao Xs [relativa] [fps 24] [em-dois] [velocidade 1] tags "Categoria/Sub" salvar
  com linhas "chave Ts …" (pose, gesto, atitude, expressao, ajustes como "pe direito 15cm para direita", move frente/lado/giro, olha, segurar 0.3s, fala).
- Pense na ordem do corpo: olhos e cabeça antes, depois ombros/tronco, pelve e pés; antecipação (um pouco para o lado contrário) antes do movimento grande e um pequeno exagero no fim.
- Para ciclos (andar, correr, engatinhar): faça UMA pose e "ciclo "nome" de POSE". Para variar uma animação existente: animacao "nova" de OUTRA + troca/soma/ate/trecho/espelha (capítulo 14). Pular/nadar/mergulhar/rolar: use as palavras prontas.
- Use "relativa" quando o movimento deve valer a partir de qualquer pose (ex.: abaixar a cabeça). Tags hierárquicas (Locomocao/Virar, Conversa/Explicar, Ajuste/Pe).
Responda SÓ com o código, num bloco de código.

MOVIMENTO:
`,
  "Explicar a ficha para a IA de imagem": `Cada imagem anexada é a FICHA de um quadro de mangá (storyboard). Leia assim:
- O painel com BORDA VERDE é o quadro: desenhe a cena final exatamente com este enquadramento, esta câmera, estas poses e posições. Os manequins coloridos são personagens: a mesma cor é sempre o mesmo personagem (veja a legenda de cores); manequins cinza são figurantes.
- O RETÂNGULO VERMELHO com texto branco é o contexto do momento (o que acontece). Não desenhe esse texto.
- O painel de BORDA AZUL é a planta vista de cima (onde está cada um, para onde olha, de onde a câmera vê).
- O painel de BORDA AMARELA é uma vista isométrica do lugar (volume das construções).
Não desenhe as bordas nem os painéis azul/amarelo: eles só explicam o espaço. Mantenha o estilo pedido e a continuidade entre os quadros.`
};

export { manualName, PROMPTS_NAME, EXEMPLO_NAME, EXEMPLO_FILME, catalogoDsl, catalogoItens };
