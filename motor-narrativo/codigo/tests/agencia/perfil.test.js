// v5.6 · P18-I-01 (seção 152): registro de atributos em famílias, declarado em dados; cada dimensão com efeito causal provado
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('perfil de agente extensível', () => {
  it('registro de atributos em famílias, declarado em dados', { timeout: 600000 }, () => {
    const R = M.montarRegistro();
    // de 60 a 120 dimensões iniciais, nas dez famílias
    expect(R.total).toBeGreaterThanOrEqual(60); expect(R.total).toBeLessThanOrEqual(120); expect(R.recusadas).toEqual([]);
    expect(Object.keys(R.porFamilia).sort()).toEqual([...M.FAMILIAS_ATRIBUTO].sort());
    expect(R.porFamilia).toMatchObject({ tracos: 18, valores: 12, desejos: 16, competencias: 12 });
    // cada uma com efeito causal declarado (decisão, fala, percepção ou emoção) e a ablação mostra o efeito em cada lugar declarado
    for (const d of R.dimensoes) {
      expect(d.efeitos.length, d.chave).toBeGreaterThan(0); for (const e of d.efeitos) expect(M.LUGARES_DE_EFEITO).toContain(e.em);
      expect(d.ablacao.efeito, d.chave).toBe(true); for (const em of new Set(d.efeitos.map((e) => e.em))) expect(d.ablacao.porLugar[em], `${d.chave} em ${em}`).toBe(true);
    }
    const lugares = new Set(R.dimensoes.flatMap((d) => d.efeitos.map((e) => e.em))); expect([...lugares].sort()).toEqual([...M.LUGARES_DE_EFEITO].sort());
    // exemplos do efeito: o prudente pesa mais o risco; quem é irônico fala com ironia; a prática aumenta a chance
    expect(M.SONDAS.traco({ id: 'prudencia' }, 0.95).decisao[0].risco).toBeGreaterThan(M.SONDAS.traco({ id: 'prudencia' }, 0.05).decisao[0].risco);
    expect(M.SONDAS.estilo({ id: 'ironia' }, 1).fala.ironia).toBeGreaterThan(M.SONDAS.estilo({ id: 'ironia' }, 0).fala.ironia);
    expect(M.chanceDeSucesso(0.5, { s: 0, f: 0 }, 4)).toBeGreaterThan(M.chanceDeSucesso(0.5, { s: 0, f: 0 }, 0));
    // dimensão sem efeito é recusada: as necessidades que o simulador guarda mas nada lê não entram
    const semEf = ['psicologica', 'emocional', 'existencial', 'estrategica'].map((id) => ({ id, familia: 'necessidades', faixa: [0, 1], neutro: 0, sonda: 'necessidade', efeitos: [{ em: 'decisao', via: 'nenhuma', descricao: 'nenhum' }] }));
    const R2 = M.estenderAtributos(semEf); expect(R2.total).toBe(R.total); expect(R2.recusadas.map((x) => x.chave)).toEqual(semEf.map((x) => 'necessidades.' + x.id));
    for (const x of R2.recusadas) expect(x.motivo).toMatch(/a ablação não mostrou efeito em decisao/);
    expect(Object.keys(M.SEM_EFEITO)).toEqual(semEf.map((x) => 'necessidades.' + x.id));
    // efeito declarado num lugar onde não aparece também é recusado (a ferida não muda o que o personagem diz ao recusar ajuda)
    const errada = { id: 'ferida', familia: 'crencas', tipo: 'texto', neutro: '', sonda: 'crenca', efeitos: [{ em: 'fala', via: 'x', descricao: 'x' }] };
    expect(M.montarRegistro([errada]).recusadas[0].motivo).toMatch(/não mostrou efeito em fala/);
    // declaração inválida, recusada com o motivo
    expect(M.validarDimensao({ id: 'x', familia: 'astrologia', sonda: 'traco', faixa: [0, 1], efeitos: [{ em: 'decisao', via: 'a', descricao: 'b' }] })).toContain('família desconhecida: astrologia');
    expect(M.validarDimensao({ id: 'x', familia: 'tracos', sonda: 'traco', faixa: [0, 1], efeitos: [] })).toContain('falta efeito causal declarado');
    expect(M.validarDimensao({ id: 'x', familia: 'tracos', sonda: 'magia', faixa: [1, 0], efeitos: [{ em: 'sonho', via: 'a', descricao: 'b' }] })).toEqual(['sonda desconhecida: magia', 'falta "faixa" [mínimo, máximo] (ou "valores", ou tipo texto)', 'efeito em lugar desconhecido: sonho']);
    expect(M.montarRegistro([M.ATRIBUTOS[0], M.ATRIBUTOS[0]]).recusadas[0].motivo).toBe('dimensão repetida');
    // extensível por gênero: dimensão nova só entra se tiver efeito real no motor (um traço inventado, sem uso, é recusado)
    const Rg = M.estenderAtributos([{ id: 'coragemNoMar', familia: 'tracos', faixa: [0, 1], neutro: 0.5, sonda: 'traco', efeitos: [{ em: 'decisao', via: 'criterios.pesosDoAgente', descricao: 'como o risco' }] }]);
    expect(Rg.recusadas.map((x) => x.chave)).toEqual(['tracos.coragemNoMar']);
    // o pacote do gênero traz atributos.json, validado; um valor novo do povo do mar entra (pesa na moral e acende a ideologia)
    const pac = structuredClone(M.PACOTES['ilhas-de-sal']); pac.atributos = [{ id: 'x', familia: 'astrologia' }]; expect(M.validarPacote(pac).filter((e) => e.arquivo === 'atributos.json').length).toBeGreaterThan(0);
    pac.atributos = [{ id: 'piedadeDoMar', familia: 'valores', faixa: [-10, 10], neutro: 0, sonda: 'valor', efeitos: [{ em: 'decisao', via: 'criterios.moral', descricao: 'valor do povo do mar' }] }]; expect(M.validarPacote(pac)).toEqual([]);
    expect(M.estenderAtributos(pac.atributos).total).toBe(R.total + 1);
    // na obra: o registro aparece com as dimensões do gênero (o texto não muda)
    const ra = M.escreverObra({ capitulos: 3, semente: 'r1', pacote: pac, palavras: 1000 }).continuidade.registroDeAtributos;
    expect(ra).toMatchObject({ doGenero: 1, total: R.total + 1, recusadas: [] });
    expect(M.escreverObra({ capitulos: 2, semente: 'r1', universo: 'jujutsu', palavras: 1000 }).continuidade.registroDeAtributos).toMatchObject({ total: R.total, doGenero: 0, recusadas: [] });
  });

  it('ficha de agente em JSON com esquema e arquétipos', () => {
    expect([...M.TIPOS_DE_FICHA]).toEqual(['personagem', 'criatura', 'narrador', 'coletivo']);
    // ficha mínima gera agente completo: todos os traços (do neutro), papel, voz, competências e a origem de cada campo
    const min = M.fichaParaAgente({ nome: 'Lia' });
    expect(min).toMatchObject({ tipo: 'personagem', chave: 'Lia', arquetipo: 'comum', P: { nome: 'Lia', papel: 'neutro', voz: 'seco' } });
    expect(Object.keys(min.tracos)).toHaveLength(18); expect(Object.values(min.tracos).every((x) => x === 0.5)).toBe(true); expect(Object.keys(min.competencias)).toHaveLength(12);
    expect(min.origem['tracos.risco']).toBe('neutro');
    // arquétipo dá os padrões; a ficha manda no que diz
    const v = M.fichaParaAgente({ nome: 'Kenji', arquetipo: 'vilao', tracos: { risco: 0.9 }, valores: { verdade: -8 }, crencas: { ferida: 'o pai o vendeu' }, metas: ['dominar o porto'] });
    expect(v.P).toMatchObject({ papel: 'antagonista', voz: 'formal', metas: ['dominar o porto'] }); expect(v.tracos).toMatchObject({ ambicao: 0.85, risco: 0.9, empatia: 0.15 });
    expect(v.origem).toMatchObject({ 'tracos.risco': 'ficha', 'tracos.ambicao': 'arquétipo vilao', 'tracos.paciencia': 'neutro', 'valores.verdade': 'ficha', 'valores.piedade': 'arquétipo vilao' });
    expect(v.perfil).toMatchObject({ padroes: { obediencia: -4, piedade: -6, verdade: -8 }, desejos: { poder: 9 }, ferida: 'o pai o vendeu' });
    // campo errado recusado com motivo
    expect(M.validarFicha({ nome: 'X', tracos: { coragem: 0.5, risco: 3 }, poder: 1, voz: 'grave', valores: { lealdade: 20 } }).map((e) => e.campo).sort()).toEqual(['poder', 'tracos.coragem', 'tracos.risco', 'valores.lealdade', 'voz']);
    expect(M.validarFicha({ nome: 'X', tracos: { coragem: 0.5 } })[0].motivo).toBe('traço desconhecido (o registro de atributos não tem coragem)');
    expect(M.validarFicha({})[0]).toEqual({ campo: 'nome', motivo: 'obrigatório: um texto' });
    expect(M.validarFicha({ nome: 'X', tipo: 'criatura', valores: { cuidado: 3 } })[0]).toEqual({ campo: 'valores', motivo: 'campo desconhecido para criatura (é campo de personagem)' });
    expect(M.validarFicha({ nome: 'X', arquetipo: 'predador', tipo: 'personagem' })[0].motivo).toBe('predador é um arquétipo de criatura, não de personagem');
    expect(() => M.fichaParaAgente({ nome: 'X', papel: 'rei' })).toThrow(/papel: desconhecido: rei/);
    // os quatro tipos: criatura, narrador (sem poder abrir mão da coerência) e coletivo
    const lobo = M.fichaParaAgente({ nome: 'o lobo', arquetipo: 'predador' }); expect(lobo).toMatchObject({ tipo: 'criatura', P: { papel: 'neutro', voz: null } }); expect(lobo.perfil.padroes).toEqual({}); expect(lobo.tracos.agressividade).toBe(0.85);
    const nar = M.fichaParaAgente({ nome: 'o narrador', arquetipo: 'narrador_suspense' }); expect(nar).toMatchObject({ tipo: 'narrador', restricoes: ['coerencia_mundo', 'coerencia_personagens'] }); expect(nar.prioridades[0]).toBe('tensao');
    expect(M.validarFicha({ nome: 'N', tipo: 'narrador', restricoes: ['coerencia_mundo'] })[0].motivo).toBe('as restrições de coerência não podem ser retiradas');
    const col = M.fichaParaAgente({ nome: 'a guilda', tipo: 'coletivo', membros: ['Lia', 'Kenji'], missao: 'proteger os pescadores' }); expect(col.faccao).toMatchObject({ nome: 'a guilda', regra: 'voto', lider: 'Lia', missao: 'proteger os pescadores', ideologia: { justica: 7, liberdade: 6 } });
    expect(M.validarFicha({ nome: 'g', tipo: 'coletivo', membros: [], lider: 'Z' }).map((e) => e.campo)).toEqual(['membros', 'lider']);
    // do JSON aos agentes: um elenco de fichas vira agentes que decidem pelos traços da ficha, com o diretor e o coletivo prontos
    const el = M.elencoDasFichas([{ nome: 'G', arquetipo: 'heroi' }, { nome: 'Kenji', arquetipo: 'vilao', metas: ['dominar o porto'] }, { nome: 'Lia', arquetipo: 'curandeiro' }, { nome: 'o narrador', tipo: 'narrador' }, { nome: 'a guilda', tipo: 'coletivo', membros: ['Lia', 'G'] }, { nome: 'ruim', tracos: { x: 1 } }]);
    expect(Object.keys(el.P)).toEqual(['G', 'Kenji', 'Lia']); expect(el.narrador.prioridades[0]).toBe('clareza'); expect(el.coletivos[0].nome).toBe('a guilda'); expect(el.erros).toEqual([{ ficha: 'ruim', erros: [{ campo: 'tracos.x', motivo: 'traço desconhecido (o registro de atributos não tem x)' }] }]);
    el.P.G.papel = 'protagonista'; const AG = M.criarAgentes({ P: el.P, perfis: el.perfis, semente: 's' });
    expect(AG.A.Lia.tracos.empatia).toBe(0.9); expect(AG.A.Kenji.tracos.ambicao).toBe(0.85); expect(AG.A.Kenji.objetivos.map((o) => o.descricao)).toContain('dominar o porto');
    for (let c = 1; c <= 3; c++) AG.simular(c, { relevantes: ['Lia', 'Kenji'] }); expect(AG.exportar().ultimasAcoes.length).toBeGreaterThan(0);
    expect(M.criarDiretor({ prioridades: el.narrador.prioridades }).prioridades[0]).toBe('clareza');
  });

  it('evolução de atributos unificada no registro', () => {
    // toda mudança de atributo com acontecimento causa: na geração, cada mudança aponta a ação ou o evento que a causou
    const r = M.escreverObra({ universo: 'jujutsu', capitulos: 12, semente: 'r1', palavras: 1000 });
    const ra = r.agentes.atributos;
    expect(ra.mudancas).toBeGreaterThan(5); expect(ra.semAcontecimento).toBe(0);
    expect(Object.keys(ra.porFamilia).every((f) => M.FAMILIAS_ATRIBUTO.includes(f))).toBe(true); expect(ra.porFamilia.tracos).toBeGreaterThan(0);
    for (const x of ra.ultimas) { expect(x.acontecimento.id).toBeTruthy(); expect(['acao', 'evento']).toContain(x.acontecimento.tipo); expect(x.causa).toBeTruthy(); expect(x.de).not.toEqual(x.para); }
    // o traço evoluído guarda a mesma causa no agente
    const ev = r.agentes.agentes.flatMap((a) => a.evolucao.map((e) => ({ ...e, quem: a.nome }))); expect(ev.length).toBeGreaterThan(0); expect(ev.every((e) => e.acontecimento)).toBe(true);
    const t = ra.ultimas.find((x) => x.familia === 'tracos'); expect(ev.some((e) => e.quem === t.quem && e.traco === t.chave && e.acontecimento === t.acontecimento.id)).toBe(true);
    // de fora: sem acontecimento, recusada; com acontecimento, registrada
    const el = M.elencoDasFichas([{ nome: 'G', arquetipo: 'heroi' }, { nome: 'Lia', arquetipo: 'curandeiro' }]); el.P.G.papel = 'protagonista';
    const AG = M.criarAgentes({ P: el.P, perfis: el.perfis, semente: 's' });
    expect(AG.mudarAtributo('Lia', 'tracos', 'empatia', -0.2, { causa: 'endureceu', cap: 3 })).toEqual({ recusada: true, motivo: 'sem acontecimento que cause a mudança' });
    const ok = AG.mudarAtributo('Lia', 'tracos', 'empatia', -0.2, { cap: 3, acontecimento: { tipo: 'evento', id: 'e42', descricao: 'viu o irmão morrer' } });
    expect(ok).toEqual({ de: 0.9, para: 0.7 });
    expect(AG.mudarAtributo('Lia', 'tracos', 'coragem', 0.1, { acontecimento: { id: 'e43' } }).motivo).toBe('traço desconhecido: coragem');
    expect(AG.mudarAtributo('Lia', 'necessidades', 'emocional', 0.3, { cap: 3, acontecimento: { id: 'e42' } }).recusada).toBeUndefined();
    const reg = AG.registroDeAtributos(); expect(reg.recusadas).toBe(1); expect(reg.porFamilia).toMatchObject({ tracos: 1, necessidades: 1 });
    expect(reg.ultimas[0]).toMatchObject({ quem: 'Lia', familia: 'tracos', chave: 'empatia', de: 0.9, para: 0.7, causa: 'viu o irmão morrer', acontecimento: { id: 'e42' } });
    expect(AG.exportar().agentes.find((a) => a.nome === 'Lia').evolucao.at(-1)).toMatchObject({ traco: 'empatia', acontecimento: 'e42' });
  }, 120000);
});

