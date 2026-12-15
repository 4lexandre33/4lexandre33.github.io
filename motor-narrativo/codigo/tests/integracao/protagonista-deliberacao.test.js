// v4.23 · BUG-023 — o protagonista decide pelo mesmo deliberador dos agentes (traços, necessidades, GOAP, dilemas)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const P0 = () => ({ G: { id: 'G', nome: 'Gojo', tracos: [] }, X: { id: 'X', nome: 'Xis', tracos: [] } });
describe('BUG-023: decisões do protagonista pelo deliberador dos agentes', () => {
  it('o arco escolhido segue a urgência, mas os traços do protagonista desempatam', () => {
    const AG = M.criarAgentes({ P: P0(), semente: 't' });
    const cand = [['luta', 5.0], ['investigacao', 4.9], ['conversa', 3]];
    AG.A.G.tracos.curiosidade = 0.95; AG.A.G.tracos.agressividade = 0.1; expect(AG.decidirArco('G', 9, cand)).toBe('investigacao');
    AG.A.G.tracos.curiosidade = 0.1; AG.A.G.tracos.agressividade = 0.95; expect(AG.decidirArco('G', 10, cand)).toBe('luta');
    expect(AG.decidirArco('G', 11, [['dano', 12], ['conversa', 3]])).toBe('dano'); // urgência alta não vira por traço
  });
  it('necessidade física alta (ferido, exausto) afasta o arco violento', () => {
    const AG = M.criarAgentes({ P: P0(), semente: 't' }); AG.A.G.necessidades.fisica = 1;
    expect(AG.decidirArco('G', 9, [['luta', 5], ['aliado', 4.8]])).toBe('aliado');
  });
  it('dois arcos opostos quase empatados viram dilema registrado; a decisão tem plano GOAP', () => {
    const AG = M.criarAgentes({ P: P0(), semente: 't' }); for (const k of Object.keys(AG.A.G.tracos)) AG.A.G.tracos[k] = 0.5;
    AG.decidirArco('G', 9, [['luta', 5], ['conversa', 4.95]]);
    const ex = AG.exportar(); expect(ex.dilemasDoProtagonista).toBe(1); expect(ex.dilemas.at(-1)).toMatchObject({ agente: 'G', protagonista: true, escolha: 'luta', sacrificio: 'conversa' });
    expect(ex.ultimasDecisoesDoProtagonista.at(-1).plano).toEqual(['treinar']); expect(AG.A.G.intencao.objetivo).toBe('arco:luta');
  });
  it('numa obra, cada capítulo depois do piloto e cada cena passam pelo deliberador; a retomada é idêntica', () => {
    const op = { capitulos: 22, semente: 'g23', palavras: 900, leve: true };
    let ck = null; const hs = []; const it = M.gerarObra({ ...op, checkpointACada: 15, aoCheckpoint: (x) => { if (x.meta.capitulo === 15) ck = JSON.parse(JSON.stringify(x)); } });
    let r; while (!(r = it.next()).done) hs.push(M.hashTexto(r.value.texto)); const a = r.value.agentes;
    expect(a.decisoesDoProtagonista - a.decisoesDeCena).toBeGreaterThan(5); // arcos expect(a.decisoesDeCena).toBeGreaterThan(20);
    const hr = []; for (const c of M.gerarObra({ ...op, retomar: ck })) hr.push(M.hashTexto(c.texto)); expect(hr).toEqual(hs.slice(15));
  }, 600000);
});
