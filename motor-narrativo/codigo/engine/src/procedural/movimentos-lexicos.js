/**
 * Motor procedural — VA-B07: movimentos com variáveis léxicas. Só entram quando a história tem contexto léxico (a aplicação
 * preencheu a ficha ou a ficha pediu uma ambientação); sem ele as reservas são as de antes e o texto não muda.
 * Cada frase serve a qualquer história: o adjetivo, o advérbio, a locução e o substantivo vêm do tom e da ambientação.
 * Módulo só de dados.
 */
export const DETALHE_LEXICO = Object.freeze([
  '{A} parecia {~estadoDeAnimo/A} naquele dia, e quem {A.o} conhecia notava.',
  '{A} {~acalmar} antes de dar o próximo passo.',
  '{A} {~hesitar}, mas acabou seguindo em frente.',
  '{A} atravessou o lugar {~modoDeMover}, atent{A:o|a} a cada som.',
  '{A} falou {~modoDeFalar}, e ninguém {A.o} interrompeu.',
  '{~derepente}, {A} {~entender} o que estava acontecendo.',
  'Alguém passou {~modoDeMover} lá fora, e {A} só ergueu os olhos depois.',
  'Ao longe se ouvia {~somDeFundo.um}, e {A} se deixou distrair por um momento.',
  '{A} sentiu {~cheiro.o} no ar e lembrou, sem querer, de outros tempos.',
  '{A} ajeitou {~roupa.o} e tentou parecer mais segur{A:o|a} do que estava.',
]);
/** Pontes pelo sentido da tensão (sobe, desce, estável), como as de movimentos.js. */
export const PONTE_LEXICO = Object.freeze({
  sobe: ['{~derepente}, o lugar inteiro pareceu outro.', 'Quem passava por ali {~fugir} ao perceber o clima.', 'Ninguém {~entender} de imediato, e isso custou caro.'],
  desce: ['{A} {~acalmar} e olhou para o que vinha pela frente.', 'Aos poucos, {L.o} voltou a ficar {~climaDoLugar/L}.'],
  estavel: ['{L.o} estava {~climaDoLugar/L}, como se esperasse alguma coisa.', '{A} {~acalmar} e seguiu com o dia.'],
});
