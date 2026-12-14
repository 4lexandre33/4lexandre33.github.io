// v4.10 · P03-C — estado autoritativo unificado: o que vive em mais de um lugar é vista do núcleo
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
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
    expect(r.observabilidade.fontes.coisas.verificados).toBeGreaterThan(50);
    // o mundo muda coisas que o núcleo conhece por acontecimento (virada do capítulo, luz que falha)
    expect(N.eventos.some((e) => e.tipo === 'mudar_estado' && ['aceso', 'aberto'].includes(e.papeis.atributo))).toBe(true);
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
    const op = { capitulos: 8, semente: 'ckun', palavras: 1200, limites: { capitulosEmMemoria: 3 } }; const K = 4; let ck = null; const hs = [];
    for (const cap of gerarObra({ ...op, checkpointACada: K, aoCheckpoint: (c) => { if (c.meta.capitulo === K) ck = JSON.parse(JSON.stringify(c)); } })) hs.push(hashTexto(cap.texto));
    const hr = []; for (const cap of gerarObra({ ...op, retomar: ck })) hr.push(hashTexto(cap.texto));
    expect(hr).toEqual(hs.slice(K));
  }, 240000);
});
