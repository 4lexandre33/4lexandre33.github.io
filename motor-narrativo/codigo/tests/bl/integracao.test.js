import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as M from '../../engine/src/index.js';
import { relatorioBlocos } from '../../tools/blocos/relatorio-blocos.mjs';

const RAIZ = new URL('../../', import.meta.url).pathname;
const FICHA_SITE = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', inicio: '', destino: 'sucesso', tom: 'aventura', cenas: 5, semente: '1', arcos: 1, sequencias: 3, marcas: true };
const BLOCO_NOVO = { id: 'tentativa-ponte', funcao: 'tentativa', papeis: { A: { foco: true } }, texto: 'A ponte era o único caminho, e {A} sabia disso desde o começo. Atravessou devagar, sentindo as tábuas gemerem sob os pés, sem olhar para baixo. O vento empurrava de um lado e de outro, como se quisesse decidir por {A.ele} se valia a pena seguir. No meio do caminho, parou. Lembrou do que estava em jogo, {aposta}, e respirou fundo. Do outro lado, {L.o} esperava em silêncio, sem prometer nada. {A} voltou a andar, um passo de cada vez, com as mãos firmes nas cordas e o coração batendo alto demais para pensar em qualquer outra coisa.' };
describe('programa BL · fase D', () => {
  it('BL-D01 escreverComBlocos sai do pacote do motor e escreve a partir da ficha do site sem tocar no escritor anterior', () => {
    expect(typeof M.escreverComBlocos).toBe('function'); expect(M.BIBLIOTECA_BLOCOS.length).toBeGreaterThan(80);
    const r = M.escreverComBlocos(FICHA_SITE); expect(r.erros).toEqual([]); expect(r.blocos.length).toBeGreaterThan(20); expect(r.texto).toMatch(/Yuki/);
    expect(createHash('sha1').update(M.escrever(FICHA_SITE).texto).digest('hex').slice(0, 12)).toBe('3a3849aaf92b'); // mesmo hash da v5.97.0, antes do motor de blocos
    expect(M.escreverComBlocos({ personagens: [] }).erro).toMatch(/personagem/);
  });
  it('BL-D02 o site tem o botão de escrever com blocos, mostra os blocos com função e palavras e o teste do site continua idêntico', () => {
    const t = readFileSync(RAIZ + 'site/index.template.html', 'utf8');
    expect(t).toMatch(/id="blGo"/); expect(t).toMatch(/M\.escreverComBlocos\(fichaDaTela\(\)\)/); expect(t).toMatch(/b\.nomeFuncao/); expect(t).toMatch(/b\.palavras/); expect(t).toMatch(/b\.faixa\.min/);
    expect(t.indexOf('id="blocos"')).toBeLessThan(t.indexOf('id="obra"'));
    if (existsSync(RAIZ + 'site/index.html')) expect(readFileSync(RAIZ + 'site/index.html', 'utf8')).toMatch(/escreverComBlocos/);
  });
  it('BL-D03 as instruções saem dos dados do esquema e o importador aceita bloco válido e recusa bloco fora das regras, com o motivo', () => {
    const ins = M.instrucoesParaClaude();
    for (const f of Object.keys(M.FUNCOES_BLOCO)) expect(ins).toContain(f);
    for (const k of [...Object.keys(M.CONDICOES_BLOCO), ...Object.keys(M.EFEITOS_BLOCO)]) expect(ins).toContain(k);
    expect(ins).toContain(`entre ${M.FAIXA_BLOCOS.min} e ${M.FAIXA_BLOCOS.max} palavras`); expect(ins).toContain(M.FORMATO_TROCA_BLOCOS);
    const r = M.importarBlocos(JSON.stringify({ formato: M.FORMATO_TROCA_BLOCOS, blocos: [BLOCO_NOVO, { ...BLOCO_NOVO, id: 'curto', texto: '{A} foi.' }, { ...BLOCO_NOVO, id: 'sem-funcao', funcao: 'voar' }, { ...BLOCO_NOVO, id: 'tentativa-cuidado' }, { ...BLOCO_NOVO, id: 'var', texto: BLOCO_NOVO.texto + ' {sorte}' }] }));
    expect(r.aceitos.map((b) => b.id)).toEqual(['tentativa-ponte']);
    const mot = Object.fromEntries(r.recusados.map((x) => [x.id, x.motivos.join(' | ')]));
    expect(mot.curto).toMatch(/fora da faixa/); expect(mot['sem-funcao']).toMatch(/função desconhecida/); expect(mot['tentativa-cuidado']).toMatch(/já existe/); expect(mot.var).toMatch(/variável desconhecida/);
    expect(r.biblioteca.length).toBe(M.BIBLIOTECA_BLOCOS.length + 1);
    expect(M.escreverComBlocos(FICHA_SITE, { biblioteca: r.biblioteca }).erros).toEqual([]);
    expect(M.importarBlocos('isto não é json').recusados[0].motivos[0]).toMatch(/JSON inválido/);
  });
  it('BL-D04 o relatório lista cada função com os blocos, as faixas de palavras medidas e as conexões, gerado pelos dados', () => {
    const r = relatorioBlocos();
    for (const [k, f] of Object.entries(M.FUNCOES_BLOCO)) expect(r.texto).toContain(`## ${f.nome} (\`${k}\`)`);
    for (const b of M.BIBLIOTECA_BLOCOS) { const m = M.medirBloco(b); expect(r.texto).toContain(`| ${b.id} | ${m.faixa.min}–${m.faixa.max} | ${m.min}–${m.max} |`); }
    expect(readFileSync(RAIZ + 'docs/desenvolvimento/BIBLIOTECA_BLOCOS.md', 'utf8')).toBe(r.texto + '\n');
  });
});
