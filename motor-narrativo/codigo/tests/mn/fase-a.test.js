// Programa MN · fase A (linha de base e integração)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';

describe('MN-A', () => {
  it('MN-A05 Validadores rejeitam argumento inexistente, tempo inválido e perspectiva ausente', () => {
    for (const op of [{ semente: 'a05', capitulos: 3, palavras: 600 }, { semente: 'a05', capitulos: 3, palavras: 600, pacote: pacoteMaresDeVidro(M) }]) {
      const o = M.escreverObra(op); const N = o.nucleoAPI;
      const ctx = { existe: (id) => !!N.entidadePorId(id), existeEvento: (id) => !!N.eventoPorId(id), capAtual: 3 }; const idDe = (x) => N.acharEntidade(x) || x;
      // objetos reais passam: todo evento registrado, todo capítulo (com suas cenas) e o salvo
      let n = 0; for (const c of o.capitulos) { for (const id of new Set(c.frases.flatMap((f) => f.ev || []))) { const r = M.validarDominio('Evento', M.eventoDoNucleo(N.eventoPorId(id)), ctx); expect(r.erros, id).toEqual([]); n++; }
        expect(M.validarDominio('Capitulo', M.capituloDoMotor(c, idDe), ctx).erros, `cap ${c.numero}`).toEqual([]); }
      expect(n).toBeGreaterThan(10);
      if (!o.generico) expect(M.validarDominio('Salvo', M.salvarObra(o, op), ctx).erros).toEqual([]);
      // argumento inexistente
      const ev = M.eventoDoNucleo(N.eventoPorId(o.capitulos[0].frases.find((f) => f.ev?.length).ev[0]));
      expect(M.validarDominio('Evento', { ...ev, participantes: [...ev.participantes, { id: 'ent_99999', papel: 'alvo' }] }, ctx).erros.map((e) => e.mensagem)).toContain('entidade inexistente: ent_99999');
      expect(M.validarDominio('Evento', { ...ev, causas: ['ev_999999'] }, ctx).erros[0].mensagem).toMatch(/evento inexistente/);
      // tempo inválido: capítulo zero, capítulo depois do atual, validade invertida
      expect(M.validarDominio('Evento', { ...ev, instante: { cap: 0 } }, ctx).erros[0].caminho).toBe('instante.cap');
      expect(M.validarDominio('Evento', { ...ev, instante: { cap: 9 } }, ctx).erros[0].mensagem).toMatch(/depois do atual/);
      const fato = { sujeito: ev.participantes[0].id, predicado: 'vivo', polaridade: true, modalidade: 'realizado', fonte: 'narrador', validade: { de: 2 } };
      expect(M.validarDominio('Fato', fato, ctx).ok).toBe(true);
      expect(M.validarDominio('Fato', { ...fato, validade: { de: 3, ate: 1 } }, ctx).erros[0].caminho).toBe('validade.ate');
      // perspectiva ausente: cena sem personagem focal, fato sem fonte, focal fora da cena
      const cena = M.capituloDoMotor(o.capitulos[0], idDe).cenas[0];
      expect(M.validarDominio('Cena', { ...cena, foco: undefined }, ctx).erros[0].mensagem).toMatch(/perspectiva ausente/);
      expect(M.validarDominio('Fato', { ...fato, fonte: '' }, ctx).erros[0].mensagem).toMatch(/perspectiva ausente/);
      expect(M.validarDominio('Cena', { ...cena, presentes: ['ent_outro'] }, { existe: () => true }).erros[0].mensagem).toMatch(/não está presente/);
    }
    // os sete contratos existem e o desconhecido é recusado
    expect(M.DOMINIOS).toEqual(['Evento', 'Estado', 'Cena', 'Plano', 'Fato', 'Capitulo', 'Salvo']);
    expect(M.validarDominio('Plano', { nivel: 'arco', agente: 'x', objetivo: 'fugir', passos: [] }, { existe: () => false }).erros[0].mensagem).toMatch(/inexistente/);
    expect(M.validarDominio('Estado', { instante: { cap: 1 }, entidades: 3, eventos: 0 }).ok).toBe(true);
    expect(M.validarDominio('Outro', {}).ok).toBe(false);
  }, 240000);
});

describe('MN-A03', () => {
  it('MN-A03 Para cada requisito separar unidade, integração, efeito medido e pendência', async () => {
    const { execFileSync } = await import('node:child_process');
    const tot = JSON.parse(execFileSync(process.execPath, ['tools/mn/reconciliar-legado.mjs'], { encoding: 'utf8' }));
    const J = JSON.parse(readFileSync('docs/desenvolvimento/mn/RECONCILIACAO_LEGADO.json', 'utf8'));
    expect(J.requisitos).toHaveLength(206); expect(tot.requisitos).toBe(206);
    for (const r of J.requisitos) { for (const k of ['unidade', 'integracao', 'efeitoNaGeracao', 'pendencias']) expect(r[k], `${r.requisito}.${k}`).toBeDefined(); expect(r.efeitoNaGeracao || r.pendencias.length > 0, r.requisito).toBe(true); }
    // honestidade: o legado concluído não vira "sem pendência" por padrão; a contagem bate com as linhas
    expect(J.totais.semPendencia).toBe(J.requisitos.filter((r) => !r.pendencias.length).length); expect(J.totais.semPendencia).toBeLessThan(206);
    // o cabeçalho do progresso não descreve mais o grafo antigo (146 tarefas, 194 requisitos)
    const cab = readFileSync('docs/desenvolvimento/PROGRESSO.md', 'utf8').slice(0, 1500); expect(cab).not.toMatch(/146 tarefas|194 requisitos/); expect(cab).toMatch(/programa MN/);
  }, 60000);
});

describe('MN-A01', () => {
  it('MN-A01 Reproduzir os casos do kit e registrar divergências por capítulo', async () => {
    const B = JSON.parse(readFileSync('docs/desenvolvimento/mn/LINHA_DE_BASE.json', 'utf8'));
    const { AUDITORIA, rodarCaso } = await import('../../tools/mn/linha-de-base.mjs');
    // os seis ensaios da auditoria estão registrados, com medida e hash por capítulo e divergências listadas
    expect(Object.keys(B.casos).sort()).toEqual(Object.keys(AUDITORIA).sort());
    for (const [id, c] of Object.entries(B.casos)) { expect(c.por).toHaveLength(AUDITORIA[id][2]); for (const x of c.por) { expect(x.hash).toMatch(/^[0-9a-f]{8}$/); expect(x.palavras).toBeGreaterThan(0); } expect(Array.isArray(c.divergencias)).toBe(true); }
    // retomada: piloto reproduz os dois capítulos finais; genérico recusa (MN-D08 pendente)
    for (const id of ['jujutsu-5000', 'ilhas-de-sal-5000', 'jujutsu-10000', 'ilhas-de-sal-10000']) expect(B.casos[id].retomada).toMatchObject({ estado: 'executada', iguais: 2 });
    for (const id of ['mares-5000', 'mares-10000']) { const r = B.casos[id].retomada; expect(r.estado === 'recusada' || (r.estado === 'executada' && r.iguais === 2), id).toBe(true); } /* v5.47: recusada; desde a v5.50 (MN-D08), executada */
    // reprodução ao vivo do caso barato: os mesmos hashes por capítulo da linha de base
    const r = rodarCaso('mares-5000'); expect(r.por.map((x) => x.hash)).toEqual(B.casos['mares-5000'].por.map((x) => x.hash)); expect(r.repeticao).toBe(86.9); expect(r.retomada).toMatchObject({ estado: 'executada', iguais: 2 });
  }, 120000);
});

describe('MN-A02', () => {
  it('MN-A02 Instalação limpa com lockfile, Vitest, build e testes do site registrados', async () => {
    const J = JSON.parse(readFileSync('docs/desenvolvimento/mn/INSTALACAO_LIMPA.json', 'utf8'));
    expect(J.ok).toBe(true); expect(J.passos.map((p) => p.nome)).toEqual(['instalar exatamente o lockfile', 'testes de unidade e do programa MN', 'build da biblioteca', 'build do site', 'teste do site']);
    for (const p of J.passos) expect(p.codigo, p.nome).toBe(0);
    expect(J.passos[0].comando).toMatch(/npm ci/); expect(J.versoesInstaladas.vitest).toMatch(/^\d+\.\d+\.\d+$/);
    // toda dependência importada por ferramentas e testes está declarada no package.json (a que faltou foi puppeteer-core)
    const { readdirSync } = await import('node:fs'); const { builtinModules } = await import('node:module');
    const pkg = JSON.parse(readFileSync('package.json', 'utf8')); const decl = new Set(Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }));
    const arqs = (d) => readdirSync(d, { withFileTypes: true }).flatMap((x) => (x.isDirectory() ? (x.name === 'refatoracao' ? [] : arqs(`${d}/${x.name}`)) : /\.m?js$/.test(x.name) ? [`${d}/${x.name}`] : []));
    const faltam = new Set(); for (const f of [...arqs('tools'), ...arqs('tests'), ...arqs('engine/src')]) for (const m of readFileSync(f, 'utf8').matchAll(/(?:^|\n)\s*import\s[^'"\n]*?from\s+['"]([^'"./][^'"]*)['"]|import\(\s*['"]([^'"./][^'"]*)['"]\s*\)/g)) { const n = (m[1] || m[2]); const raiz = n.startsWith('@') ? n.split('/').slice(0, 2).join('/') : n.split('/')[0]; if (!n.includes('$') && !n.startsWith('node:') && !builtinModules.includes(raiz) && !decl.has(raiz)) faltam.add(`${raiz} (${f})`); }
    expect([...faltam]).toEqual([]);
    expect(pkg.engines.node).toBe('>=22');
  });
});

describe('MN-A06', () => {
  it('MN-A06 Refatoração sem mudança de texto ou projeção nas sementes de controle', async () => {
    const { readdirSync } = await import('node:fs'); const { execFileSync } = await import('node:child_process');
    // as cinco responsabilidades existem e cada parte da obra declara a sua
    const SRC = 'engine/src/'; const partes = readdirSync(SRC).filter((f) => /^obra-(preparo|capitulo|fecho|funcoes|capitulo-funcoes|persistencia|configuracao)/.test(f));
    const camadas = {}; for (const f of partes) { const m = readFileSync(SRC + f, 'utf8').match(/export const CAMADA = '(\w+)'/); expect(m, f).toBeTruthy(); (camadas[m[1]] ||= []).push(f); }
    expect(Object.keys(camadas).sort()).toEqual(['configuracao', 'execucao', 'persistencia', 'planejamento', 'realizacao']);
    // a persistência e a configuração saíram de onde estavam: só os módulos próprios as definem
    for (const f of [...partes, 'obra.js']) { const t = readFileSync(SRC + f, 'utf8'); const def = /__ob\.(gravarArm|aguardarEscritas|checkpoint|manifestoObra|arquivarPagina) = /.test(t); expect(def, f).toBe(f === 'obra-persistencia.js'); }
    expect(readFileSync(SRC + 'obra.js', 'utf8')).not.toMatch(/capitulosEmMemoria > 0/); expect(readFileSync(SRC + 'obra-configuracao.js', 'utf8')).toMatch(/capitulosEmMemoria > 0/);
    // texto, estado exportado do núcleo e eventos idênticos aos de antes da extração (sementes de controle p1 e p2)
    expect(execFileSync(process.execPath, ['tools/mn/projecao-controle.mjs', new URL('../../engine/src/index.js', import.meta.url).href], { encoding: 'utf8' }).trim()).toBe('1602acf4257e8226');
  }, 240000);
});
