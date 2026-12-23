// v5.25 · P16-D-01: corrupção e recuperação de salvos e do armazenamento frio.
// Arquivo truncado, hash errado e versão errada: cada um vira recusa com motivo (nunca uma exceção solta nem estado meio
// escrito), e o salvo íntegro continua retomando idêntico depois da recusa.
import { describe, it, expect } from 'vitest';
import { mkdtempSync, rmSync, truncateSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as M from '../../engine/src/index.js';
import { criarFrio, baseMemoria, baseArquivo } from '../../engine/src/frio.js';
import { lerCheckpoint } from '../../engine/src/serializacao.js';

const op = { capitulos: 4, semente: 'r1', palavras: 600, universo: 'jujutsu' };

function gerarComCheckpoint() {
  let ck = null; const ctl = { checkpoint: false, parar: false };
  const it = M.gerarObra({ ...op, controle: ctl, aoCheckpoint: (c) => { ck = c; } });
  const caps = [it.next().value, it.next().value];
  ctl.checkpoint = ctl.parar = true; it.next();
  const resto = []; const it2 = M.gerarObra(op); let r; while (!(r = it2.next()).done) resto.push(M.hashTexto(r.value.texto));
  return { ck, caps, todos: resto };
}

describe('corrupção e recuperação de salvos e frio', () => {
  it('corrupção e recuperação de salvos e frio', async () => {
    const { ck, caps, todos } = gerarComCheckpoint();
    expect(ck).toBeTruthy();
    const salvo = { tipo: 'motor-narrativo/obra', versaoSalvo: 1, opcoes: op, capitulosPlanejados: 4, capitulosGerados: 2, hashes: caps.map((c) => M.hashTexto(c.texto)), capitulos: caps.map((c) => ({ titulo: c.titulo, texto: c.texto })), checkpoint: JSON.parse(JSON.stringify(ck)) };
    const texto = JSON.stringify(salvo);

    // ── arquivo truncado: o texto do salvo cortado no meio é recusado com motivo, sem lançar
    for (const corte of [10, Math.floor(texto.length / 2), texto.length - 1]) {
      const r = M.lerSalvo(texto.slice(0, corte));
      expect(r.ok).toBe(false); expect(r.motivo).toBe('truncado'); expect(r.erros[0]).toMatch(/truncado ou não é JSON/);
    }
    expect(M.lerSalvo('')).toMatchObject({ ok: false, motivo: 'vazio' });
    expect(lerCheckpoint(JSON.stringify(ck).slice(0, 200), ck.versao)).toMatchObject({ ok: false, motivo: 'corrompido' });

    // ── hash errado: capítulo alterado, hash malformado e checkpoint mexido
    const alterado = JSON.parse(texto); alterado.capitulos[1].texto += ' (mexido)';
    expect(M.lerSalvo(JSON.stringify(alterado))).toMatchObject({ ok: false, motivo: 'hash', erros: ['capítulo 2 alterado ou corrompido'] });
    const malformado = JSON.parse(texto); malformado.hashes[0] = 'zz';
    expect(M.lerSalvo(JSON.stringify(malformado)).erros).toContain('hash malformado: zz');
    const mexido = JSON.parse(texto); mexido.checkpoint.dados = { ...mexido.checkpoint.dados, x: 1 };
    expect(M.lerSalvo(JSON.stringify(mexido))).toMatchObject({ ok: false, motivo: 'checkpoint', erros: ['checkpoint corrompido (hash não confere)'] });
    expect(() => [...M.retomarObra(mexido, M.gerarObra)]).toThrow(/checkpoint recusado: checkpoint corrompido/);

    // ── versão errada: salvo de um motor mais novo, checkpoint de outra versão do motor
    const novo = JSON.parse(texto); novo.versaoSalvo = 99;
    expect(M.lerSalvo(JSON.stringify(novo))).toMatchObject({ ok: false, motivo: 'versao' });
    // checkpoint de outra versão do motor: não é corrupção; vira aviso, e a retomada refaz os capítulos conferindo o hash
    const outro = JSON.parse(texto); outro.checkpoint.versao = '0.0.1';
    const ro = M.lerSalvo(JSON.stringify(outro)); expect(ro.ok).toBe(true); expect(ro.avisos[0]).toMatch(/checkpoint de outra versão do motor \(0\.0\.1.*refaz os capítulos/);
    expect([...M.retomarObra(ro.salvo, M.gerarObra)].map((c) => M.hashTexto(c.texto))).toEqual(todos.slice(2));
    expect(M.lerSalvo(JSON.stringify({ tipo: 'outra coisa' }))).toMatchObject({ ok: false, motivo: 'formato' });

    // ── recuperação: depois de todas as recusas, o salvo íntegro retoma e continua idêntico à geração direta
    const ok = M.lerSalvo(texto); expect(ok).toMatchObject({ ok: true, avisos: [] }); expect(ok.salvo.capitulosGerados).toBe(2);
    const hs = [...M.retomarObra(ok.salvo, M.gerarObra)].map((c) => M.hashTexto(c.texto));
    expect([...salvo.hashes, ...hs]).toEqual(todos);

    // ── frio: arquivo truncado e conteúdo trocado são recusados na restauração, e o estado em memória fica como estava
    const dir = mkdtempSync(join(tmpdir(), 'corrupcao-')); try {
      const arq = join(dir, 'f.bin'); const F = criarFrio(await baseArquivo(arq));
      F.gravar('ep', 1, { oque: 'treinou no pátio' }); F.gravar('ep', 2, { oque: 'perdeu a luta' });
      const e = F._estado(); const instante = e.ler(); const indice = new Map(e.pinos.indice);
      F.gravar('ep', 3, { oque: 'depois do instante' });
      truncateSync(arq, instante.tamanho - 5); // o arquivo perdeu o fim
      const F2 = criarFrio(await baseArquivo(arq)); const e2 = F2._estado(); for (const [k, v] of indice) e2.pinos.indice.set(k, v);
      expect(() => e2.escrever(instante)).toThrow(/frio: o arquivo tem \d+ bytes, o checkpoint espera \d+/);
      // conteúdo trocado com o mesmo tamanho: o hash do conteúdo não confere
      const b = readFileSync(arq); writeFileSync(arq, Buffer.concat([b, Buffer.alloc(5, 32)])); const F3 = criarFrio(await baseArquivo(arq));
      expect(() => F3._estado().escrever(instante)).toThrow(/frio: o arquivo não é o mesmo do checkpoint/);
      expect(statSync(arq).size).toBe(instante.tamanho);
      // o frio em memória recupera do instante: lê o que havia, esquece o que veio depois
      const Fm = criarFrio(baseMemoria()); Fm.gravar('ep', 1, { oque: 'a' }); const em = Fm._estado(); const ins = em.ler(); const idx = new Map(em.pinos.indice);
      Fm.gravar('ep', 2, { oque: 'b' }); em.pinos.indice.clear(); for (const [k, v] of idx) em.pinos.indice.set(k, v); em.escrever(ins);
      expect(Fm.ler('ep', 1)).toEqual({ oque: 'a' }); expect(Fm.tem('ep', 2)).toBe(false);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  }, 300000);
});
