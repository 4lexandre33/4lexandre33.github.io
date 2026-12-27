// Programa CA · fase C (base canônica: formato, ingestão, cobertura, consultas)
import { describe, it, expect } from 'vitest';
import { readFileSync, mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';
import { ingerir, carregarFranquia, gravarFranquia, validar, slug, listarFranquias } from '../../tools/canone/lib-canone.mjs';
const LOTE = () => JSON.parse(readFileSync(new URL('./fixtures/lote-exemplo.json', import.meta.url)));
const novo = () => { const F = { franquia: null, cosmologia: { eras: [], planos: [], leis: [] } }; ingerir(F, LOTE()); return F; };
const muda = (fn) => { const F = novo(); fn(F); return validar(F).erros.join(' | '); };
describe('CA-C', () => {
  it('CA-C01 franquia de exemplo válida; referência quebrada, afirmação sem fonte ou continuidade desconhecida recusadas', () => {
    const F = novo(); expect(validar(F)).toMatchObject({ ok: true, erros: [] });
    expect(muda((F) => { F.eventos.eventos[1].participantes.push('ninguem'); })).toMatch(/personagem inexistente ninguem/);
    expect(muda((F) => { delete F.personagens.personagens[0].fontes; })).toMatch(/personagens\/kai: sem fonte/);
    expect(muda((F) => { F.personagens.personagens[0].fontes = ['fx']; })).toMatch(/fonte desconhecida fx/);
    expect(muda((F) => { F.eventos.eventos[2].cont = 'filme'; })).toMatch(/continuidade desconhecida filme/);
    expect(muda((F) => { F.eventos.eventos[3].causas = ['ev-paz']; })).toMatch(/a causa ev-paz não vem antes/);
    expect(muda((F) => { F.eventos.eventos.find((e) => e.id === 'ev-paz').participantes.push('velha-ina'); })).toMatch(/velha-ina participa depois de morrer/);
    expect(muda((F) => { F.gatilhos.gatilhos[0].pais = ['nao-existe']; })).toMatch(/inválido|pai inexistente/);
    expect(muda((F) => { F.entradas.entradas[0].modos = ['teleporte']; })).toMatch(/modo desconhecido teleporte/);
    expect(muda((F) => { F.franquia.continuidades[0].canonicidade = 'oficial'; })).toMatch(/canonicidade desconhecida|nenhuma continuidade principal/);
    expect(M.validarFranquia({}).ok).toBe(false);
  });
  it('CA-C02 ingestão de um conjunto real gera fichas válidas com fonte; repetir não duplica', () => {
    const F = novo(); const n = F.personagens.personagens.length; expect(ingerir(F, LOTE())).toEqual({ novos: 0, atualizados: 0 }); expect(F.personagens.personagens.length).toBe(n);
    /* um lote novo: registro sem id ganha slug do nome, sem fonte ganha a fonte padrão, campo novo entra sem apagar o resto */
    const r = ingerir(F, { personagens: [{ nome: 'Tâmara do Recife', papel: 'aliada', afiliacoes: [{ org: 'vila' }] }, { id: 'kai', tracos: ['teimoso'] }] }, { fontesPadrao: ['f1'] });
    expect(r).toEqual({ novos: 1, atualizados: 1 }); const t = F.personagens.personagens.find((p) => p.id === 'tamara-do-recife'); expect(t.fontes).toEqual(['f1']);
    const k = F.personagens.personagens.find((p) => p.id === 'kai'); expect(k.tracos).toEqual(['teimoso']); expect(k.poderes.length).toBe(1);
    expect(validar(F).ok).toBe(true); expect(slug('Ōtsutsuki Kaguya’s “Dōjutsu”')).toBe('otsutsuki-kaguyas-dojutsu');
    /* gravar e carregar de volta dão o mesmo */
    const dir = mkdtempSync(join(tmpdir(), 'canone-')) + '/'; gravarFranquia(F, dir); expect(existsSync(dir + 'mar-de-vidro/eventos.json')).toBe(true);
    expect(listarFranquias(dir)).toEqual(['mar-de-vidro']); const G = carregarFranquia('mar-de-vidro', dir); expect(G.eventos).toEqual(F.eventos); expect(validar(G).ok).toBe(true);
    /* conjunto real: as espécies de Pokémon ingeridas do banco aberto da PokeAPI (tools/canone/ingerir-pokeapi.mjs) */
    const P = carregarFranquia('pokemon'); expect(validar(P).erros).toEqual([]); const esp = P.especies.especies.filter((e) => e.id.startsWith('pokemon-')); /* as espécies da PokeAPI; 'humano' vem do lote */ expect(esp.length).toBe(P.franquia.referencias.catalogos.especies);
    expect(esp.length).toBeGreaterThanOrEqual(1025); expect(esp.every((e) => e.fontes.includes('pokeapi') && e.numero > 0 && e.tipos.length)).toBe(true);
    expect(esp.find((e) => e.id === 'pokemon-pikachu')).toMatchObject({ numero: 25, geracao: 1, regiaoDeEstreia: 'Kanto', evoluiDe: 'pokemon-pichu' });
    expect(ingerir(P, { especies: esp.slice(0, 50) })).toEqual({ novos: 0, atualizados: 0 }); expect(P.especies.especies.filter((e) => e.id.startsWith('pokemon-')).length).toBe(esp.length);
  });
  it('CA-C03 COBERTURA_CANONE.md gerado pelos dados, com lacunas listadas', () => {
    const r = M.coberturaFranquia(novo(), { personagensMinimos: 5 }); expect(r.A.ok).toBe(true); expect(r.B.ok).toBe(false);
    expect(r.B.criterios.find((x) => x.criterio === 'glossário')).toMatchObject({ valor: 1, alvo: 30, ok: false });
    const r2 = M.coberturaFranquia(novo(), { personagensMinimos: 50 }); expect(r2.A.criterios.find((x) => x.criterio === 'personagens')).toMatchObject({ valor: 6, alvo: 50, ok: false });
    const md = readFileSync(new URL('../../docs/desenvolvimento/COBERTURA_CANONE.md', import.meta.url), 'utf8'); expect(md).toMatch(/Gerado por `tools\/canone\/cobertura.mjs`/); expect(md).toMatch(/## Lacunas/); expect(md).toMatch(/## Ainda sem dados/);
    const J = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/COBERTURA_CANONE.json', import.meta.url))); expect(J.franquias.length + J.semDados.length).toBeGreaterThanOrEqual(40);
  });
  it('CA-C03 continuidade secundária fiel conta no nível B só com fonte; divergente nunca', () => {
    const crit = (F) => M.coberturaFranquia(F, { personagensMinimos: 5 }).B.criterios.find((x) => x.criterio.startsWith('continuidades secundárias'));
    const fiel = (fonte) => { const F = novo(); const c = F.franquia.continuidades[1]; c.canonicidade = 'secundaria'; delete c.divergeDe; delete c.divergeEm; c.semDivergenciaRegistrada = fonte ? { fonte } : { nota: 'sem fonte' }; F.eventos.eventos = F.eventos.eventos.filter((e) => e.cont !== c.id); return F; };
    expect(crit(fiel(novo().franquia.fontes[0].id))).toMatchObject({ ok: true }); expect(validar(fiel(novo().franquia.fontes[0].id)).erros).toEqual([]);
    expect(crit(fiel(null))).toMatchObject({ ok: false }); expect(validar(fiel(null)).erros.join(' | ')).toMatch(/sem divergência registrada/);
    expect(muda((F) => { F.franquia.continuidades[1].semDivergenciaRegistrada = { fonte: F.franquia.fontes[0].id }; })).toMatch(/sem divergência registrada só vale para continuidade secundária/);
  });
  it('CA-C05 perguntas sobre dois pontos diferentes dão respostas diferentes e certas', () => {
    const F = novo(); const a = M.estadoNoPonto(F, { apos: 'ev-chegada' }); const b = M.estadoNoPonto(F, { apos: 'ev-rei-cai' });
    expect(a.personagens.kai.poderes).toEqual([]); expect(b.personagens.kai.poderes).toEqual(['maré azul']);
    expect(a.personagens.kai.afiliacoes).toEqual(['vila']); expect(b.personagens.kai.afiliacoes).toEqual(['vila', 'guarda']);
    expect(a.personagens['velha-ina'].vivo).toBe(true); expect(b.personagens['velha-ina'].vivo).toBe(false); expect(b.personagens['rei-cinza'].vivo).toBe(false);
    expect(M.estadoNoPonto(F, { apos: 'ev-rui-deserta' }).personagens.rui.afiliacoes).toEqual(['cinzentos']); expect(b.personagens.rui.afiliacoes).toEqual([]);
    /* continuidade divergente: no anime Rui morre no duelo e o resto da principal depois do ponto de divergência não vale */
    const ev = M.eventosDaContinuidade(F, 'anime').map((e) => e.id); expect(ev).toContain('ev-anime-rui-morre'); expect(ev).not.toContain('ev-rei-cai'); expect(ev).toContain('ev-ina-morre');
    expect(M.estadoNoPonto(F, { apos: 'ev-anime-rui-morre', cont: 'anime' }).personagens.rui.vivo).toBe(false);
    expect(() => M.estadoNoPonto(F, { apos: 'ev-rei-cai', cont: 'anime' })).toThrow(/não está na continuidade/);
    expect(a.personagens.kai.existe).toBe(true); expect(M.estadoNoPonto(F, { apos: 'ev-quebra-do-deus' }).personagens.kai.existe).toBe(false);
  });
  it('CA-C07 toda franquia pode ordenar a cosmologia antes da obra e depois dela', () => {
    const L = M.linhaDasEras(novo()); expect(L.map((e) => e.ancora)).toEqual(['antes-da-obra', 'obra', 'depois-da-obra']);
    expect(L[0].eventos).toEqual(['ev-quebra-do-deus']); expect(L[2].eventos).toEqual(['ev-paz']);
    expect(muda((F) => { F.cosmologia.eras[0].ancora = 'antigamente'; })).toMatch(/âncora fora/);
    expect(muda((F) => { delete F.eventos.eventos[0].era; })).toMatch(/sem era/);
    const semAntes = novo(); semAntes.cosmologia.eras = semAntes.cosmologia.eras.filter((e) => e.ancora !== 'antes-da-obra'); semAntes.eventos.eventos = semAntes.eventos.eventos.filter((e) => e.era !== 'era-mitica');
    expect(validar(semAntes).avisos).toContain('cosmologia sem era anterior à obra');
  });
  it('CA-C04 pacote compilado passa no validador de pacotes e gera um capítulo', () => {
    const F = carregarFranquia('jujutsu-kaisen'); const p = M.compilarPacote(F, { apos: 'ev-gojo-adia-execucao' });
    expect(M.validarPacote(p)).toEqual([]); expect(p.manifesto.canone).toMatchObject({ franquia: 'jujutsu-kaisen', apos: 'ev-gojo-adia-execucao', era: 'era-obra', arco: 'arco-sukuna' });
    const nomes = p.personagens.map((x) => x.nome); expect(nomes).toContain('Yuji Itadori'); expect(nomes).not.toContain('Suguru Geto'); /* Geto morreu em 2017 */
    expect(p.manifesto.canone.marcos.length).toBeGreaterThan(0); expect(p.manifesto.canone.marcos[0].ordemNoCanone).toBeGreaterThan(11);
    /* depois de Shibuya, Nanami está morto e fica fora do elenco; elenco pedido com um morto é recusado */
    const q = M.compilarPacote(F, { apos: 'ev-kenjaku-revelado', maxElenco: 12 }); expect(q.personagens.map((x) => x.id)).not.toContain('kento-nanami');
    expect(() => M.compilarPacote(F, { apos: 'ev-kenjaku-revelado', elenco: ['yuji-itadori', 'kento-nanami'] })).toThrow(/não estão vivos.*kento-nanami/);
    expect(() => M.compilarPacote(F, {})).toThrow(/ponto de corte/);
    const o = M.escreverObra({ pacote: p, semente: 'ca-c04', capitulos: 1, palavras: 900 }); expect(o.capitulos).toHaveLength(1); expect(o.capitulos[0].texto).toMatch(/Yuji|Megumi|Nobara|Gojo/);
  }, 300000);
  it('CA-C06 cada modo muda o pacote compilado como o esquema diz', () => {
    const F = carregarFranquia('jujutsu-kaisen'); const base = { apos: 'ev-missao-riko' };
    const t = M.compilarPacote(F, { ...base, modo: 'transmigracao', corpo: 'satoru-gojo', viajante: { nome: 'Kiyoshi', genero: 'm' } });
    expect(M.validarPacote(t)).toEqual([]); expect(t.manifesto.canone.entrada).toMatchObject({ modo: 'transmigracao', corpo: 'satoru-gojo', alma: 'Kiyoshi' });
    expect(t.personagens.filter((x) => x.papel === 'protagonista').map((x) => x.id)).toEqual(['satoru-gojo']); expect(t.manifesto.canone.entrada.sabeDoFuturo).toContain('ev-toji-mata-riko');
    const tr = M.compilarPacote(F, { ...base, modo: 'troca-de-corpo', corpo: 'satoru-gojo', viajante: { nome: 'Kiyoshi', vem: 'Brasil, 2024' } }); expect(tr.manifesto.canone.entrada.almaDoCorpoVaiPara).toBe('Brasil, 2024');
    const r = M.compilarPacote(F, { apos: 'ev-sukuna-heian', modo: 'reencarnacao', viajante: { nome: 'Aya', genero: 'f' } }); expect(M.validarPacote(r)).toEqual([]);
    expect(r.personagens[0]).toMatchObject({ id: 'viajante', nome: 'Aya', papel: 'protagonista', idade: 0 }); expect(r.manifesto.canone.entrada.nasceCrianca).toBe(true);
    const ins = M.compilarPacote(F, { apos: 'ev-gojo-adia-execucao', modo: 'insercao', viajante: { nome: 'Ren', semConhecimento: true } }); expect(ins.manifesto.canone.entrada.sabeDoFuturo).toEqual([]); expect(ins.personagens.filter((x) => x.papel === 'protagonista').map((x) => x.id)).toEqual(['viajante']);
    const inv = M.compilarPacote(F, { apos: 'ev-gojo-adia-execucao', modo: 'invocacao', viajante: { nome: 'Ren', invocadoPor: 'satoru-gojo' } }); expect(inv.manifesto.canone.entrada.invocadoPor).toBe('satoru-gojo');
    const reg = M.compilarPacote(F, { apos: 'ev-plano-de-shibuya', modo: 'regressao', viajante: { nome: 'Ren' } }); expect(reg.personagens[0].metas[0]).toMatch(/impedir/); expect(reg.manifesto.canone.entrada.lembraAte).toBeTruthy();
    expect(() => M.compilarPacote(F, { ...base, modo: 'transmigracao' })).toThrow(/precisa de um corpo/);
    expect(() => M.compilarPacote(F, { ...base, modo: 'teleporte' })).toThrow(/modo de entrada desconhecido/);
    expect(() => M.compilarPacote(F, { apos: 'ev-gojo-morre', modo: 'transmigracao', corpo: 'satoru-gojo' })).toThrow(/não está vivo/);
  });
});
