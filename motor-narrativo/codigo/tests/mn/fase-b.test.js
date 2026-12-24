// Programa MN · fase B (persistência recuperável)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { readdirSync, readFileSync } from 'node:fs';
const pacoteDe = (u) => Object.fromEntries(readdirSync(`universos/${u}`).filter((f) => f.endsWith('.json')).map((f) => [f.slice(0, -5), JSON.parse(readFileSync(`universos/${u}/${f}`, 'utf8'))]));

const falhaEm = (colecao, chave) => { const A = M.armazenamentoMemoria(); const put = A.put.bind(A); return { ...A, get: A.get.bind(A), put: async (c, k, v) => { if (c === colecao && k === chave) throw new Error('disco recusou (teste)'); return put(c, k, v); } }; };

describe('MN-B', () => {
  it('MN-B01 Com janela 1 e sem destino, conservar texto ou recusar antes do capítulo 1', () => {
    // sem destino: recusa antes de gerar qualquer capítulo, com mensagem que diz o que fazer
    const it0 = M.gerarObra({ semente: 'mn-b01', capitulos: 3, palavras: 600, limites: { capitulosEmMemoria: 1 } });
    expect(() => it0.next()).toThrow(/capitulosEmMemoria=1.*arquivar.*armazenamento.*efemero/s);
    // com destino: o texto que sai da RAM chega inteiro ao destino, com o mesmo hash da obra
    const arquivados = []; const o = M.escreverObra({ semente: 'mn-b01', capitulos: 3, palavras: 600, limites: { capitulosEmMemoria: 1 }, arquivar: (c) => arquivados.push(c) });
    expect(arquivados.map((c) => c.numero)).toEqual([1, 2]);
    for (const c of arquivados) { expect(c.texto.length).toBeGreaterThan(500); expect(M.hashTexto(c.texto)).toBe(o.observabilidade.hashes[c.numero - 1]); }
    // efêmero explícito: quem chama guarda o texto de cada capítulo recebido
    const recebidos = []; for (const c of M.gerarObra({ semente: 'mn-b01', capitulos: 3, palavras: 600, efemero: true, limites: { capitulosEmMemoria: 1 } })) recebidos.push(c.texto);
    expect(recebidos.map(M.hashTexto)).toEqual(o.observabilidade.hashes);
  }, 240000);
  it('MN-B02 Falha no put impede avanço do manifesto e identifica coleção e chave', async () => {
    const op = { semente: 'mn-b02', capitulos: 4, palavras: 600, limites: { capitulosEmMemoria: 1 } };
    // falha na escrita do capítulo 1: o lote não devolve salvo para o próximo e o erro nomeia coleção e chave
    const e = await M.gerarLote(op, { tamanho: 2, armazenamento: falhaEm('capitulos', '000000001'), ceder: false }).then(() => null, (x) => x);
    expect(e).toBeInstanceOf(Error); expect(e.message).toMatch(/capitulos\/000000001/); expect(e.falhas[0]).toMatchObject({ colecao: 'capitulos', chave: '000000001' });
    // sem falha, o mesmo lote avança até o capítulo 2
    const ok = await M.gerarLote(op, { tamanho: 2, armazenamento: M.armazenamentoMemoria(), ceder: false });
    expect(ok.ate).toBe(2); expect(ok.salvo.capitulosGerados).toBe(2);
    // a obra inteira: persistir() rejeita quando uma escrita falhou
    const o = M.escreverObra({ ...op, capitulos: 3, armazenamento: falhaEm('capitulos', '000000002') });
    await expect(o.persistir()).rejects.toThrow(/capitulos\/000000002/);
  }, 240000);
});

describe('MN-B03', () => {
  it('MN-B03 Troca de semente, alvo ou pacote exige nova ramificação ou recusa legível', () => {
    const op = { semente: 'mn-b03', capitulos: 4, palavras: 600 }; let ck;
    const a = M.escreverObra({ ...op, checkpointACada: 2, aoCheckpoint: (c) => { ck = JSON.parse(JSON.stringify(c)); } });
    expect(ck.meta.manifesto).toMatchObject({ ramo: 'principal', semente: 'mn-b03', palavras: 600, universo: 'jujutsu' });
    // mesma configuração: retoma e reproduz
    expect(M.escreverObra({ ...op, retomar: ck }).observabilidade.hashes.slice(2)).toEqual(a.observabilidade.hashes.slice(2));
    // outra semente, outro alvo, outro universo, outro pacote: recusa que diz o campo, o antigo e o pedido
    const recusa = (o) => { try { M.escreverObra({ ...op, ...o, retomar: ck }); return null; } catch (e) { return e; } };
    for (const [o, campo, rx] of [[{ semente: 'x' }, 'semente', /semente "mn-b03" no checkpoint, "x" pedido/], [{ palavras: 900 }, 'palavras', /alvo de palavras 600/], [{ universo: 'ilhas-de-sal' }, 'universo', /universo "jujutsu"/], [{ pacote: pacoteDe('jujutsu') }, 'pacote', /pacote null no checkpoint/]]) {
      const e = recusa(o); expect(e, campo).toBeInstanceOf(Error); expect(e.motivo).toBe('manifesto'); expect(e.campos).toContain(campo); expect(e.message).toMatch(rx); expect(e.message).toMatch(/ramo novo/);
    }
    // declarar um ramo novo aceita a mudança e registra de onde ramificou
    const b = M.escreverObra({ ...op, semente: 'x', ramo: 'alternativo', retomar: ck });
    expect(b.observabilidade.ramificadoDe).toMatchObject({ ramo: 'principal', capitulo: 2, campos: ['semente'] });
  }, 240000);
});
