// Programa MN · fase C (universo e premissa externos)
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';
const pacoteDe = (u) => Object.fromEntries(readdirSync(`universos/${u}`).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), JSON.parse(readFileSync(`universos/${u}/${f}`, 'utf8'))]));

describe('MN-C', () => {
  it('MN-C01 Ambos os pacotes atuais convertem com lista explícita de campos sem equivalente', () => {
    const esquema = JSON.parse(readFileSync('docs/desenvolvimento/mn/esquema-pacote-v2.json', 'utf8')); expect(esquema.properties.manifesto.properties.formato.const).toBe(2);
    for (const u of ['jujutsu', 'ilhas-de-sal']) {
      const v1 = pacoteDe(u); const { pacote: p, semEquivalente, lacunas } = M.converterPacoteV1(v1);
      expect(M.validarPacoteV2(p), u).toEqual([]); expect(p.manifesto).toMatchObject({ formato: 2, convertidoDe: 1, id: v1.manifesto.id });
      // a lista dos campos sem equivalente no núcleo, cada um com o motivo e o destino
      expect(semEquivalente.map((x) => x.caminho).sort(), u).toEqual(['cronologia.plano', 'eventos-canonicos[].cena', 'poderes.tecnicas', 'vocabulario.termos']);
      for (const x of semEquivalente) expect(x.motivo.length).toBeGreaterThan(20);
      // nada se perde: o que saiu do núcleo está no adaptador do piloto, igual
      expect(p.adaptadores.piloto.plano).toEqual(v1.cronologia.plano); expect(p.adaptadores.piloto.termos).toEqual(v1.vocabulario.termos); expect(p.adaptadores.piloto.tecnicasPorPapel).toEqual(v1.poderes.tecnicas);
      for (const k of ['personagens', 'lugares', 'entidades', 'faccoes', 'regras', 'acoes']) expect(p[k], k).toEqual(v1[k]);
      expect(p.misterios).toEqual([v1.cronologia.misterio]); expect(p.marcos.map((m) => [m.id, m.janela.cap, m.cenaDoPlano])).toEqual(v1['eventos-canonicos'].map((e) => [e.id, e.cap, e.cena]));
      // lacunas: o que o formato 2 pede e o 1 não traz (marcos sem tipo, participantes e resultado; fontes)
      expect(lacunas.filter((l) => l.caminho.startsWith('marcos[')).length).toBe(v1['eventos-canonicos'].length); expect(lacunas.some((l) => l.caminho === 'fontes')).toBe(true);
    }
    // um universo livre também converte (sem plano do piloto)
    const g = M.converterPacoteV1(pacoteMaresDeVidro(M)); expect(M.validarPacoteV2(g.pacote)).toEqual([]); expect(g.pacote.adaptadores.piloto).toBeUndefined();
    // inválidos: formato errado, campo desconhecido listado, marco sem política, personagem repetido
    expect(() => M.converterPacoteV1({ manifesto: { formato: 2 } })).toThrow(/formato 2/);
    expect(M.converterPacoteV1({ ...pacoteMaresDeVidro(M), coisaNova: 1 }).semEquivalente).toEqual([expect.objectContaining({ caminho: 'coisaNova', motivo: 'campo desconhecido do formato 1' })]);
    const p = M.converterPacoteV1(pacoteDe('jujutsu')).pacote; p.marcos[0].politica = 'talvez'; p.personagens.push({ ...p.personagens[0] });
    expect(M.validarPacoteV2(p).map((e) => e.caminho)).toEqual(expect.arrayContaining(['marcos[0].politica', `personagens[${p.personagens.length - 1}].id`]));
  });
});

describe('MN-C02', () => {
  it('MN-C02 Erro aponta caminho JSON, dois fatos conflitantes e fonte de cada um', () => {
    const base = () => { const p = M.converterPacoteV1(pacoteDe('jujutsu')).pacote; p.fontes = [{ id: 'f-manga', obra: 'mangá', edicao: 'vol. 1', referencia: 'cap. 1' }, { id: 'f-anime', obra: 'anime', edicao: 'temporada 1', referencia: 'ep. 2' }]; return p; };
    const p0 = base(); expect(M.validarPacoteProfundo(p0)).toEqual([]); // os pilotos convertidos são válidos
    const G = p0.personagens[0].id;
    // conflito: duas afirmações de fato sobre o mesmo sujeito e predicado, valores diferentes, períodos que se sobrepõem
    const p = base(); p.afirmacoes = [{ sujeito: G, predicado: 'idade', valor: 15, fonte: 'f-manga' }, { sujeito: G, predicado: 'idade', valor: 16, fonte: 'f-anime' }];
    const [c] = M.validarPacoteProfundo(p); expect(c.caminho).toBe('$.afirmacoes[1]');
    expect(c.conflito).toEqual([{ caminho: '$.afirmacoes[0]', valor: 15, fonte: 'f-manga' }, { caminho: '$.afirmacoes[1]', valor: 16, fonte: 'f-anime' }]); expect(c.mensagem).toMatch(/15 \(fonte f-manga\) × 16 \(fonte f-anime\)/);
    // sem conflito: períodos diferentes, ou crença (não fato)
    p.afirmacoes[0].validade = { de: 1, ate: 10 }; p.afirmacoes[1].validade = { de: 11 }; expect(M.validarPacoteProfundo(p)).toEqual([]);
    p.afirmacoes[1].validade = { de: 5 }; p.afirmacoes[1].modalidade = 'crido'; expect(M.validarPacoteProfundo(p)).toEqual([]);
    // referências, intervalos, ciclos, fonte ausente e chave perigosa: cada um com o seu caminho
    const q = base(); q.faccoes[0].membros.push('fantasma'); q.marcos[0].participantes = ['nao-existe']; q.marcos[1].janela.ate = 0;
    q.marcos[1].dependencias = [q.marcos[2].id]; q.marcos[2].dependencias = [q.marcos[1].id]; q.afirmacoes = [{ sujeito: G, predicado: 'x', valor: 1 }];
    q.regras.__proto__polu = 1; Object.defineProperty(q.regras, '__proto__', { value: { mal: 1 }, enumerable: true });
    const cams = M.validarPacoteProfundo(q).map((x) => [x.caminho, x.mensagem]);
    const tem = (re) => expect(cams.some(([c, m]) => re.test(c + ' ' + m)), String(re)).toBe(true);
    tem(new RegExp(`faccoes\\[0\\]\\.membros\\[\\d+\\] referência a ID inexistente: fantasma`)); tem(/marcos\[0\]\.participantes\[0\] referência a ID inexistente: nao-existe/); tem(/marcos\[1\]\.janela\.ate janela termina/);
    tem(/ciclo entre marcos/); tem(/afirmacoes\[0\]\.fonte afirmação sem fonte/); tem(/regras\.__proto__ chave proibida/);
  });
});

describe('MN-C03', () => {
  it('MN-C03 Alteração permitida afeta um ramo e mantém original reproduzível', async () => {
    const pacote = M.converterPacoteV1(pacoteDe('jujutsu')).pacote; pacote.manifesto.obraDeOrigem = 'Jujutsu Kaisen'; pacote.manifesto.edicao = 'mangá'; pacote.manifesto.pontoDeCorte = 'cap. 1';
    const imp0 = M.impressaoDoCanone(pacote); const C = M.criarCamadasDeCanone(pacote);
    expect(C.versao).toMatchObject({ obra: 'Jujutsu Kaisen', edicao: 'mangá', pontoDeCorte: 'cap. 1' }); expect(Object.isFrozen(C.canone.marcos[0])).toBe(true);
    const [m0, m1] = C.canone.marcos;
    // alteração no ramo "alt": o marco 1 muda de descrição; o marco 0 sai (é alterável ou autorizado)
    C.alterar('alt', { op: 'substituir', alvo: 'marco:' + m1.id, valor: { descricao: 'outro desfecho' }, motivo: 'escolha do autor', autorizada: m1.politica === 'obrigatorio' });
    C.alterar('alt', { op: 'remover', alvo: 'marco:' + m0.id, autorizada: true });
    const alt = C.efetivo('alt'); const pri = C.efetivo('principal');
    expect(alt.marcos.find((m) => m.id === m1.id).descricao).toBe('outro desfecho'); expect(alt.marcos.some((m) => m.id === m0.id)).toBe(false);
    expect(pri.marcos).toEqual(pacote.marcos); expect(C.efetivo('outro-ramo').marcos).toEqual(pacote.marcos); // só o ramo alterado muda
    expect(C.camadaDe('alt', m1.id).camada).toBe('alteracao'); expect(C.camadaDe('alt', m0.id).camada).toBe('removido'); expect(C.camadaDe('principal', m1.id).camada).toBe('canone');
    // original reproduzível: impressão do cânone igual antes e depois, e o pacote recebido intacto
    expect(M.impressaoDoCanone(pacote)).toBe(imp0); expect(C.impressao).toBe(imp0); expect(M.impressaoDoCanone(pri)).toBe(imp0);
    expect(M.impressaoDoCanone(alt)).not.toBe(imp0); expect(M.validarPacoteV2(alt)).toEqual([]);
    // marco obrigatório sem autorização é recusado; alvo inexistente também
    const obrig = C.canone.marcos.find((m) => m.politica === 'obrigatorio');
    if (obrig) expect(() => C.alterar('b', { op: 'remover', alvo: 'marco:' + obrig.id })).toThrow(/obrigatório no cânone/);
    expect(() => C.alterar('b', { op: 'remover', alvo: 'marco:nao-existe' })).toThrow(/não existe no cânone/);
    // a história realizada vem do diário do ramo, não do pacote
    const { mkdtempSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-c03-')), 'o.sqlite')); await A.diario.criarObra('o'); await A.diario.anexar('o', 'principal', [{ id: 'ev_1', seq: 1, instante: { cap: 1 } }]);
    expect((await C.realizada(A.diario, 'o', 'principal')).map((e) => e.id)).toEqual(['ev_1']); await A.fechar();
  });
});
