/**
 * Motor narrativo — v1.6 · Bancos por universo (dados).
 *
 * Cada universo traz o que a obra precisa para escrever sem IA: lugares (com traços e sentidos), elenco com voz,
 * técnicas com custo, termos e moldes de cena. Tudo escrito com palavras próprias (nada copiado da obra original):
 * nomes e termos de poder são referências, as frases são originais.
 *
 * O primeiro universo é o do piloto: o mundo jujutsu, onde a alma de alguém de outra vida acorda no corpo de
 * Satoru Gojo aos 5 anos. Outros universos entram com o mesmo formato (validarUniverso confere).
 */
export const UNIVERSOS = {
  jujutsu: {
    nome: 'Mundo Jujutsu',
    energia: 'energia amaldiçoada',
    inimigoGenerico: ['a maldição', 'o espírito amaldiçoado', 'a criatura'],
    lugares: [
      { nome: 'mansão do clã Gojo', amb: ['casa'], curto: 'a mansão', tracos: ['coberto', 'habitado'], som: ['o rangido do assoalho antigo', 'passos apressados de serventes', 'o vento nos biombos de papel'], cheiro: ['incenso queimado', 'madeira encerada', 'chá verde'], luz: ['a luz pálida das lanternas', 'o sol filtrado pelo papel das portas'], tato: ['o tatame frio sob os pés', 'o ar parado dos corredores'] },
      { nome: 'jardim de pedras', amb: ['jardim'], curto: 'o jardim', tracos: ['aberto', 'natural'], som: ['a água correndo no bambu', 'o canto de cigarras'], cheiro: ['terra molhada', 'musgo'], luz: ['o reflexo do lago', 'a sombra das cerejeiras'], tato: ['o cascalho sob as sandálias', 'a brisa fria da manhã'] },
      { nome: 'templo abandonado', amb: ['ruina'], curto: 'o templo', tracos: ['coberto', 'desaba'], som: ['o gotejar de uma goteira', 'um sino rachado balançando'], cheiro: ['mofo', 'cinzas velhas'], luz: ['frestas de luz entre as tábuas', 'a escuridão do altar'], tato: ['a poeira grossa nos degraus', 'o frio que vinha do chão'] },
      { nome: 'floresta de bambu', amb: ['mato'], curto: 'a floresta', tracos: ['aberto', 'natural'], som: ['o bambu estalando com o vento', 'o silêncio de pássaros que fugiram'], cheiro: ['folhas úmidas', 'resina'], luz: ['faixas de luz verde', 'a névoa entre os troncos'], tato: ['o chão macio de folhas', 'o ar úmido'] },
      { nome: 'colégio jujutsu', amb: ['escola'], curto: 'o colégio', tracos: ['coberto', 'habitado'], som: ['o eco de golpes no ginásio', 'conversas abafadas nos corredores'], cheiro: ['poeira de livros', 'suor de treino'], luz: ['a luz branca das janelas altas', 'lâmpadas antigas'], tato: ['o piso liso do ginásio', 'o corrimão gasto'] },
      { nome: 'cidade baixa', amb: ['rua'], curto: 'a cidade baixa', tracos: ['aberto', 'habitado'], som: ['buzinas distantes', 'o zumbido dos letreiros'], cheiro: ['asfalto molhado', 'comida de rua'], luz: ['letreiros coloridos', 'faróis cortando a chuva'], tato: ['a chuva fina no rosto', 'o vapor quente dos bueiros'] },
      { nome: 'túnel abandonado', amb: ['ruina'], curto: 'o túnel', tracos: ['coberto', 'desaba'], som: ['ecos que voltavam errados', 'água pingando em trilhos'], cheiro: ['ferrugem', 'ar parado'], luz: ['a lanterna tremendo', 'escuridão absoluta adiante'], tato: ['as paredes frias e úmidas', 'o chão irregular'] },
      { nome: 'campo de treino', amb: ['campo'], curto: 'o campo de treino', tracos: ['aberto'], som: ['o estalo de madeira contra madeira', 'respiração ofegante'], cheiro: ['grama cortada', 'poeira'], luz: ['o sol do meio-dia', 'sombras curtas'], tato: ['a terra batida', 'o calor subindo do chão'] },
    ],
    elenco: [
      { id: 'G', nome: 'Gojo', genero: 'm', papel: 'protagonista', excecoes: [{ id: 'seis-olhos', permite: ['perceber', 'ler'], contra: ['escuro'], porque: 'os Seis Olhos não precisavam de luz' }], apelidos: ['Satoru', 'o garoto de cabelos brancos', 'o herdeiro dos Gojo'], tracos: ['debochado', 'curioso', 'protetor'], metas: ['ficar mais forte', 'esconder quem ele é', 'proteger quem gosta', 'fundar algo seu'], voz: 'debochado', protegido: true },
      { id: 'M', nome: 'Yaga', genero: 'm', papel: 'mentor', apelidos: ['o professor', 'o diretor do colégio'], tracos: ['severo', 'justo'], metas: ['formar feiticeiros'], voz: 'severo', protegido: true },
      { id: 'B', nome: 'Shoko', genero: 'f', papel: 'aliado', apelidos: ['a curandeira'], tracos: ['calma', 'irônica'], metas: ['curar quem chega ferido'], voz: 'seco', protegido: true },
      { id: 'B2', nome: 'Megumi', genero: 'm', papel: 'aliado', apelidos: ['o menino das sombras'], tracos: ['sério', 'leal'], metas: ['proteger a irmã'], voz: 'seco', protegido: true },
      { id: 'A', nome: 'Geto', genero: 'm', papel: 'antagonista', apelidos: ['o monge'], tracos: ['calmo', 'manipulador'], metas: ['mudar o mundo dos feiticeiros', 'atrair Gojo para o seu lado'], voz: 'calmo', protegido: true },
      { id: 'A2', nome: 'Toji', genero: 'm', papel: 'antagonista', apelidos: ['o assassino sem energia'], tracos: ['frio', 'pragmático'], metas: ['cumprir o contrato'], voz: 'frio', protegido: true },
      { id: 'X', nome: 'Kiyoshi', genero: 'm', papel: 'figurante', apelidos: ['o velho ancião'], tracos: ['desconfiado', 'ambicioso'], metas: ['controlar o herdeiro'], voz: 'formal' },
    ],
    tecnicas: {
      G: [
        { nome: 'o Infinito', tipo: 'defesa', custo: 8, efeito: 'tudo que se aproximava ficava mais lento, até parar a um palmo dele' },
        { nome: 'o Azul', tipo: 'ataque', custo: 14, efeito: 'o espaço se dobrava e puxava tudo para um ponto' },
        { nome: 'o Vermelho', tipo: 'ataque', custo: 18, efeito: 'uma força de repulsão arremessava o que estivesse na frente' },
        { nome: 'os Seis Olhos', tipo: 'percepcao', custo: 4, efeito: 'cada fio de energia ao redor ficava visível, como um mapa vivo' },
      ],
      A: [
        { nome: 'uma maldição invocada', tipo: 'ataque', custo: 10, efeito: 'uma criatura saiu da sombra dele e avançou' },
        { nome: 'um enxame de maldições menores', tipo: 'ataque', custo: 14, efeito: 'dezenas de formas escuras encheram o ar' },
      ],
      A2: [
        { nome: 'uma lâmina amaldiçoada', tipo: 'ataque', custo: 0, efeito: 'o golpe veio rápido demais para os olhos comuns' },
        { nome: 'um ataque pelas costas', tipo: 'ataque', custo: 0, efeito: 'ele surgiu atrás, sem deixar rastro de energia' },
      ],
      inimigo: [
        { nome: 'garras escuras', tipo: 'ataque', custo: 0, efeito: 'garras rasgaram o ar onde ele estava um segundo antes' },
        { nome: 'um grito amaldiçoado', tipo: 'ataque', custo: 0, efeito: 'um som estridente fez o chão vibrar' },
      ],
    },
  },
};

/** Confere se um universo tem o mínimo para a obra (para quando a IA externa ou você preencher outros). */
export function validarUniverso(u) {
  const erros = [];
  if (!u || typeof u !== 'object') return ['universo vazio'];
  if (!u.nome) erros.push('falta nome');
  if (!Array.isArray(u.lugares) || u.lugares.length < 3) erros.push('pelo menos 3 lugares');
  for (const l of u.lugares || []) for (const k of ['som', 'cheiro', 'luz', 'tato']) if (!l[k]?.length) erros.push(`lugar "${l.nome}" sem ${k}`);
  if (!u.elenco?.some((p) => p.papel === 'protagonista')) erros.push('falta protagonista');
  for (const p of u.elenco || []) if (!p.nome || !p.genero) erros.push(`personagem sem nome ou gênero`);
  return erros;
}
