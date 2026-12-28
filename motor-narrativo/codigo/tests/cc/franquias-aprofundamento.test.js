// Programa CC · fase E (aprofundamento das franquias novas). Gerado por tools/canone/gerar-testes-cc.mjs — não editar à mão.
// Franquia ainda sem dados (ou abaixo do nível) fica como todo; o teste roda assim que a franquia chega ao nível.
import { describe, it } from 'vitest';
import { aprofundadoPronto, verificarAprofundado } from '../ca/verificar-franquia.js';
describe('CC-E', () => {
  (aprofundadoPronto("street-fighter", 40) ? it : it.todo)("CC-E01 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("street-fighter", 40), 120000);
  (aprofundadoPronto("king-of-fighters", 50) ? it : it.todo)("CC-E02 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("king-of-fighters", 50), 120000);
  (aprofundadoPronto("darkstalkers", 20) ? it : it.todo)("CC-E03 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("darkstalkers", 20), 120000);
  (aprofundadoPronto("kenichi", 50) ? it : it.todo)("CC-E04 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("kenichi", 50), 120000);
  (aprofundadoPronto("baki", 50) ? it : it.todo)("CC-E05 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("baki", 50), 120000);
});
