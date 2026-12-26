// Programa MN · MN-S02 (interfaces, documentação, testes e compatibilidade)
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { instalacaoLimpa } from '../../tools/mn/instalacao-limpa.mjs';
import { montarMatrizRegressoes } from '../../tools/mn/matriz-regressoes.mjs';

const R = (p) => new URL('../../' + p, import.meta.url);
describe('MN-S02', () => {
  it('MN-S02 Instalação limpa, exemplo offline, manual do autor e do desenvolvedor e matriz de regressões', () => {
    /* instalação limpa: o registro do npm ci real e, ao vivo, a cópia limpa rodando o exemplo sem rede */
    const reg = JSON.parse(readFileSync(R('docs/desenvolvimento/INSTALACAO_LIMPA.json'))); expect(reg.ok).toBe(true); expect(reg.passos.map((p) => p.passo)).toEqual(['copiar', 'npm ci', 'exemplo offline sem rede']);
    const vivo = instalacaoLimpa({ instalar: false }); expect(vivo.ok).toBe(true); expect(vivo.passos.at(-1).saida).toMatch(/ok · 3 capítulos/);
    /* manuais: do autor e do desenvolvedor, com o que cada um precisa */
    const autor = readFileSync(R('docs/MANUAL_AUTOR.md'), 'utf8'); const dev = readFileSync(R('docs/MANUAL_DESENVOLVEDOR.md'), 'utf8');
    for (const t of ['exemplo-offline', 'perfil', 'dramaturgia', 'trocar', 'lotes duráveis', 'leitura-cega']) expect(autor).toContain(t);
    for (const t of ['npm ci', 'index-mn.js', 'A/B', 'atualizar-tarefa', 'EXPERIMENTOS_REMOVIDOS', 'medir-l07']) expect(dev).toContain(t);
    /* matriz de regressões: cada área de teste, os controles do piloto */
    const m = montarMatrizRegressoes(); expect(m.areas.map((a) => a.area)).toEqual(expect.arrayContaining(['mn', 'integracao', 'persistencia', 'adversariais'])); expect(m.controles.map((c) => c.valor)).toEqual(['7e9a7f316c27', '6e65cb8ef11e', '1602acf4257e8226', 'efd1c12b796ba3e8']);
    expect(existsSync(R('docs/desenvolvimento/MATRIZ_REGRESSOES.md'))).toBe(true);
    /* interfaces: o README aponta para os manuais e o exemplo */
    const readme = readFileSync(R('README.md'), 'utf8'); expect(readme).toContain('MANUAL_AUTOR.md'); expect(readme).toContain('exemplos/exemplo-offline.mjs');
  }, 300000);
});
