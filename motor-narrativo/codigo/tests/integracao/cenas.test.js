// v4.43 · P06-F: cenas funcionais — contrato (seção 60), funções de cena, beats como unidade que gera texto
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const nucleo = () => { const N = M.criarNucleo({ personagens: { L: { nome: 'Lia' }, R: { nome: 'Rui' } } }); N.definirInstante({ cap: 3, cena: 1 }); N.emitir('definir_lugar', { lugar: 'o cais' }); return N; };
const base = (extra = {}) => M.criarContrato({
  id: 'cap3-cena1', arco: 'a herança', subarco: 'o testamento', objetivoNarrativo: 'Lia descobre quem mentiu', participantes: ['L', 'R'], focalizador: 'L',
  estadoInicial: { lugar: 'o cais' }, conflitos: ['uma dívida antiga entre as famílias'], questoesAtivas: ['quem escondeu o testamento'], informacoesPermitidas: ['o testamento estava com o tio'],
  transformacoesPretendidas: ['conhecimento'], consequenciasPossiveis: ['uma briga na partilha'], condicoesEncerramento: ['Lia sabe onde estava o testamento'], ...extra,
});

describe('P06-F', () => {
  it('contrato de cena completo (seção 60)', () => {
    // todos os campos da seção 60, mais a função
    expect(Object.keys(M.CAMPOS_CONTRATO)).toEqual(['id', 'arco', 'subarco', 'objetivoNarrativo', 'participantes', 'focalizador', 'estadoInicial', 'conflitos', 'questoesAtivas', 'informacoesPermitidas', 'transformacoesPretendidas', 'consequenciasPossiveis', 'condicoesEncerramento']);
    const c = base({ funcao: 'investigar' }); for (const k of Object.keys(M.CAMPOS_CONTRATO)) expect(c).toHaveProperty(k); expect(M.validarContrato(c)).toEqual([]);
    // o validador recusa cena sem função, com função inventada, campo errado, focalizador de fora, sem encerramento
    expect(M.validarContrato(base())).toContain('cena sem função'); expect(M.validarContrato(base({ funcao: 'enrolar' }))).toContain('função desconhecida: enrolar');
    const sem = base({ funcao: 'investigar' }); delete sem.conflitos; expect(M.validarContrato(sem)).toEqual(['falta conflitos']);
    expect(M.validarContrato(base({ funcao: 'investigar', participantes: 'Lia' }))).toContain('participantes deveria ser array');
    expect(M.validarContrato(base({ funcao: 'investigar', focalizador: 'X' }))).toEqual(['focalizador fora dos participantes']);
    expect(M.validarContrato(base({ funcao: 'investigar', condicoesEncerramento: [] }))).toEqual(['cena sem condição de encerramento']);
    expect(M.validarContrato(base({ funcao: 'revelar', informacoesPermitidas: [] }))).toEqual(['a função revelar exige uma informação permitida']);
    expect(M.validarContrato(base({ funcao: 'confrontar', participantes: ['L'] }))).toEqual(['a função confrontar exige outro participante']);
    // cena que não realiza não deixa nada no núcleo
    const N = nucleo(); const n0 = N.totalEventos(); const r = M.realizarCena(base(), N); expect(r.ok).toBe(false); expect(r.erros).toContain('cena sem função'); expect(N.totalEventos()).toBe(n0);
    // todo tipo de cena do plano tem função, e o contrato que sai do plano de uma obra real é válido
    for (const tipo of Object.keys(M.TENSAO_CENA)) expect(M.FUNCOES_CENA[M.FUNCAO_DO_TIPO[tipo]], tipo).toBeTruthy();
    const o = M.escreverObra({ capitulos: 2, semente: 'auditoria', palavras: 800 });
    o.capitulos.forEach((cap, ci) => cap.plano.forEach((tipo, i) => {
      const k = M.contratoDoPlano(tipo, { cap: ci + 1, indice: i, arco: cap.arco ?? '', participantes: ['G', 'A'], informacoes: ['o selo é falso'], lugar: 'a vila' });
      expect(M.validarContrato(k), `${tipo}`).toEqual([]);
    }));
  }, 120000);

  it('funções de cena (estabelecer, complicar, revelar, descansar…)', () => {
    const funcoes = Object.keys(M.FUNCOES_CENA);
    expect(funcoes).toEqual(['estabelecer', 'apresentar', 'desenvolver', 'complicar', 'investigar', 'descobrir', 'revelar', 'confrontar', 'transformar', 'preparar', 'resolver', 'contextualizar', 'recuperar', 'descansar', 'reorientar']);
    // a função escolhe beats diferentes: nenhuma sequência se repete entre as quinze
    const seqs = funcoes.map((f) => M.planejarBeats(base({ funcao: f })).map((b) => b.beat).join(' '));
    expect(new Set(seqs).size).toBe(15);
    expect(M.planejarBeats(base({ funcao: 'revelar' })).map((b) => b.beat)).toContain('revelar'); expect(M.planejarBeats(base({ funcao: 'complicar' })).map((b) => b.beat)).toContain('interferir');
    expect(M.planejarBeats(base({ funcao: 'descansar' })).every((b) => b.modo === 'discurso')).toBe(true);
    // cena contemplativa: válida sem transformação física (nem pretendida, nem produzida), com função literária
    const calma = base({ funcao: 'descansar', transformacoesPretendidas: [], informacoesPermitidas: [] });
    expect(M.validarContrato(calma)).toEqual([]); expect(M.ehContemplativa(calma)).toBe(true);
    const N = nucleo(); const lugar0 = N.retrato(['L']).personagens[0]; const r = M.realizarCena(calma, N);
    expect(r.ok).toBe(true); expect(r.eventos).toEqual([]); expect(N.retrato(['L']).personagens[0]).toEqual(lugar0); expect(r.encerrada).toBe(true);
    // a mesma cena sem transformação, com função que precisa de uma, não vale
    expect(M.validarContrato({ ...calma, funcao: 'complicar' })).toEqual(['a função complicar exige uma transformação pretendida']);
    // as funções mudam o mundo de jeitos diferentes: revelar faz Lia saber; confrontar não, mas abre uma decisão
    const N2 = nucleo(); M.realizarCena(base({ funcao: 'revelar', transformacoesPretendidas: ['conhecimento', 'relacao'] }), N2); expect(N2.sabe('L', 'o testamento estava com o tio')).toBe(true);
    const N3 = nucleo(); const rc = M.realizarCena(base({ funcao: 'confrontar', transformacoesPretendidas: ['relacao'] }), N3);
    expect(N3.sabe('L', 'o testamento estava com o tio')).toBe(false); expect(rc.acoes).toEqual(expect.arrayContaining(['pressao', 'mudar_relacao', 'escolher'])); expect(rc.encerrada).toBe(true);
  });

  it('beats como unidade que gera texto', () => {
    for (const f of Object.keys(M.FUNCOES_CENA)) {
      const N = nucleo(); const c = base({ funcao: f, transformacoesPretendidas: M.FUNCOES_CENA[f].transforma }); const r = M.realizarCena(c, N);
      expect(r.ok, f).toBe(true); expect(r.beats.length).toBe(M.FUNCOES_CENA[f].beats.length);
      for (const b of r.beats) {
        // cada beat realiza ao menos um evento (que está no núcleo, no instante da cena) ou um movimento de discurso — e uma frase
        expect(!!b.evento || !!b.movimento, `${f}/${b.beat}`).toBe(true); expect(b.texto).toMatch(/^[\p{Lu}].*[.?:!]$/u);
        if (b.evento) { const ev = N.buscarEvento(b.evento); expect(ev.instante).toMatchObject({ cap: 3, cena: 1 }); expect(ev.intencao).toBe(c.objetivoNarrativo); }
      }
      expect(r.texto).toBe(r.beats.map((b) => b.texto).join(' '));
    }
    // o texto sai dos beats: a cena de revelação conta exatamente o que é permitido
    const N = nucleo(); const r = M.realizarCena(base({ funcao: 'revelar', transformacoesPretendidas: ['conhecimento'] }), N);
    expect(r.texto).toBe('Quem escondeu o testamento? Rui contou a Lia que o testamento estava com o tio. Lia ainda pensava nisso: quem escondeu o testamento.');
    // o beat cujo evento o núcleo recusa (ou que não tem com quem acontecer) vira movimento de discurso, nunca um beat vazio
    const N4 = nucleo(); N4.emitir('morrer', { paciente: N4.pers('L') }); const r4 = M.realizarCena(base({ funcao: 'transformar', transformacoesPretendidas: ['objetivo'] }), N4);
    const dec = r4.beats.find((b) => b.substitui === 'decidir'); expect(dec).toMatchObject({ beat: 'interiorizar', modo: 'discurso', motivo: 'o núcleo recusou' }); expect(dec.texto.length).toBeGreaterThan(5);
    const so = M.planejarBeats(base({ funcao: 'apresentar', participantes: ['L'] })); expect(so.find((b) => b.substitui === 'aproximar')).toMatchObject({ beat: 'interiorizar', motivo: 'faltam papéis' });
  });
});
