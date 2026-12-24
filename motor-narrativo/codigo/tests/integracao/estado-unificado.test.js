// v4.10 · P03-C — estado autoritativo unificado: o que vive em mais de um lugar é vista do núcleo
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { readFileSync } from 'node:fs';
import { gerarObra } from '../../engine/src/obra.js';
import { hashTexto } from '../../engine/src/memoria.js';

const obra = (o = {}) => M.escreverObra({ capitulos: 8, semente: 'unif', palavras: 1000, leve: true, auditarFontes: true, ...o });

describe('estado unificado (P03-C)', () => {
  it('conhecimento dos personagens conferido contra o núcleo', () => {
    const r = obra(); const F = r.observabilidade.fontes; const N = r.nucleoAPI;
    expect(F.saber.verificados).toBeGreaterThan(50); expect(F.saber.divergentes).toBe(0); // quem sabe cada fato (K3) = núcleo
    expect(F.fichas.verificados).toBeGreaterThan(0); expect(F.fichas.divergentes).toBe(0);
    // a ficha é vista: o que ela diz saber é o que o núcleo registrou, e saber.add vira acontecimento 'saber'
    const fatosG = N.fatosDe('G'); expect(fatosG.length).toBeGreaterThan(0);
    expect(N.eventos.filter((e) => e.tipo === 'saber' && e.intencao === 'ficha').length).toBeGreaterThan(0);
    // modo antigo (cópia na ficha) continua disponível só para comparação: a ficha não chega ao núcleo
    const antigo = obra({ experimento: { saberAntigo: true } }).observabilidade.fontes.fichas; expect(antigo.divergentes).toBeGreaterThan(0);
  }, 120000);
  it('estado das coisas (aceso, aberto, atributos) como vista do núcleo', () => {
    const r = obra({ capitulos: 12, semente: 'luz' }); const N = r.nucleoAPI;
    expect(r.observabilidade.fontes.coisas.verificados).toBeGreaterThan(8); expect(r.observabilidade.fontes.coisas.divergentes).toBe(0); // v4.44: a quantidade depende da história (fluxo invertido: 38; antigo: 56; v4.56, decisão separada, em que só o roteiro da cena mexe nas coisas: 11); o que importa é não divergir
    // o mundo muda coisas que o núcleo conhece por acontecimento (virada do capítulo, luz que falha)
    // (v4.56: com a decisão separada, só o roteiro mexe nas coisas e numa obra curta pode não haver luz conhecida que mude; o
    // mecanismo é conferido no modo anterior, em que a prosa mexe em muitas coisas)
    const rj = obra({ capitulos: 12, semente: 'luz', experimento: { decisaoJunta: true } });
    expect(rj.nucleoAPI.eventos.some((e) => e.tipo === 'mudar_estado' && ['aceso', 'aberto'].includes(e.papeis.atributo))).toBe(true); expect(rj.observabilidade.fontes.coisas.divergentes).toBe(0);
    // unidade: a leitura vem do núcleo quando ele conhece a coisa
    const nuc = M.criarNucleo({ personagens: { A: { nome: 'Ana' } } }); const lamp = {};
    nuc.emitir('acender', { agente: 'A', objeto: { lugar: 'sala', nome: 'lampião', instancia: lamp } });
    expect(nuc.estadoDeInstancia(lamp, 'aceso')).toBe(true); expect(nuc.estadoDeInstancia({}, 'aceso')).toBe(undefined);
    nuc.emitir('mudar_estado', { objeto: nuc.entidadeDeInstancia(lamp), atributo: 'aceso', valor: null }); expect(nuc.estadoDeInstancia(lamp, 'aceso')).toBe(null);
  }, 120000);
  it('energia dos personagens no núcleo', () => {
    const r = obra({ capitulos: 6, semente: 'en1', leve: false, palavras: 1200 }); const N = r.nucleoAPI;
    const ev = N.eventos.filter((e) => e.tipo === 'mudar_estado' && e.papeis.atributo === 'energia');
    expect(ev.length).toBeGreaterThan(0);
    expect(r.personagens?.G?.energia ?? N.estadoDe('G', 'energia')).toBe(N.estadoDe('G', 'energia'));
    // checkpoint: energia, saber e coisas vivem no núcleo — retomar dá o mesmo texto
    const op = { capitulos: 8, semente: 'ckun', palavras: 1200, efemero: true, limites: { capitulosEmMemoria: 3 } }; /* MN-B01: o teste guarda o texto de cada capítulo recebido */ const K = 4; let ck = null; const hs = [];
    for (const cap of gerarObra({ ...op, checkpointACada: K, aoCheckpoint: (c) => { if (c.meta.capitulo === K) ck = JSON.parse(JSON.stringify(c)); } })) hs.push(hashTexto(cap.texto));
    const hr = []; for (const cap of gerarObra({ ...op, retomar: ck })) hr.push(hashTexto(cap.texto));
    expect(hr).toEqual(hs.slice(K));
  }, 240000);
});

describe('estado unificado (P03-C) — objetivos e mapa de fontes', () => {
  it('objetivos do enredo como entidades do núcleo com identidade estável', () => {
    const corre = (o) => { const it = gerarObra(o); const hs = []; let r; while (!(r = it.next()).done) hs.push(hashTexto(r.value.texto)); return { hs, fim: r.value }; };
    const op = { capitulos: 40, semente: 'ofr', palavras: 900, leve: true };
    const a = corre(op), b = corre({ ...op, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {} });
    expect(b.hs).toEqual(a.hs); // encerrados fora da RAM: a obra não muda
    const N = b.fim.objetivos.lista.length; expect(N).toBe(a.fim.objetivos.lista.length);
    // o resumo continua com o objetivo inteiro (lido do frio); só o texto das tentativas antigas sai (já era assim)
    const sem = (l) => l.map(({ tentativas, ...g }) => g); expect(sem(b.fim.objetivos.lista)).toEqual(sem(a.fim.objetivos.lista));
    expect(b.fim.observabilidade.frio.registros).toBeGreaterThan(0);
    // identidade: cada objetivo é entidade do núcleo pelo id (obj_<id>), e a saga guarda ids
    const ids = new Set(b.fim.objetivos.lista.map((g) => g.id)); expect(ids.size).toBe(N);
    const saga = readFileSync(new URL('../../engine/src/saga.js', import.meta.url), 'utf8'); expect(saga).not.toMatch(/\.g = E\.criar/); expect(saga).toMatch(/gId = E\.criar/);
  }, 240000);
  it('mapa de fontes atualizado e sem duplicado não medido', () => {
    const doc = readFileSync(new URL('../../docs/desenvolvimento/AUDITORIA_ESTADO.md', import.meta.url), 'utf8');
    expect(doc).not.toMatch(/não medido/);
    const t = readFileSync(new URL('../adversariais/defeitos-v4-arquiteturais.test.js', import.meta.url), 'utf8');
    for (const k of ['fisico', 'posse', 'local', 'relacao', 'saber', 'fichas', 'coisas']) expect(t).toContain(`'${k}'`);
  });
});
