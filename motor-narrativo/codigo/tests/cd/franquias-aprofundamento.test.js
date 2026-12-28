// Programa CC · fase E (aprofundamento das franquias novas). Gerado por tools/canone/gerar-testes-cd.mjs — não editar à mão.
// Franquia ainda sem dados (ou abaixo do nível) fica como todo; o teste roda assim que a franquia chega ao nível.
import { describe, it } from 'vitest';
import { aprofundadoPronto, verificarAprofundado } from '../ca/verificar-franquia.js';
describe('CD-E', () => {
  (aprofundadoPronto("to-love-ru", 30) ? it : it.todo)("CD-E01 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("to-love-ru", 30), 120000);
  (aprofundadoPronto("black-lagoon", 30) ? it : it.todo)("CD-E02 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("black-lagoon", 30), 120000);
  (aprofundadoPronto("black-cat", 30) ? it : it.todo)("CD-E03 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("black-cat", 30), 120000);
  (aprofundadoPronto("dance-in-the-vampire-bund", 25) ? it : it.todo)("CD-E04 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("dance-in-the-vampire-bund", 25), 120000);
  (aprofundadoPronto("ghost-in-the-shell", 30) ? it : it.todo)("CD-E05 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("ghost-in-the-shell", 30), 120000);
  (aprofundadoPronto("konosuba", 30) ? it : it.todo)("CD-E06 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("konosuba", 30), 120000);
  (aprofundadoPronto("noblesse", 25) ? it : it.todo)("CD-E07 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("noblesse", 25), 120000);
  (aprofundadoPronto("danmachi", 40) ? it : it.todo)("CD-E08 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("danmachi", 40), 120000);
  (aprofundadoPronto("tokyo-ghoul", 40) ? it : it.todo)("CD-E09 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("tokyo-ghoul", 40), 120000);
  (aprofundadoPronto("frieren", 30) ? it : it.todo)("CD-E10 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("frieren", 30), 120000);
  (aprofundadoPronto("fairy-tail", 50) ? it : it.todo)("CD-E11 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("fairy-tail", 50), 120000);
  (aprofundadoPronto("freezing", 10) ? it : it.todo)("CD-E12 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("freezing", 10), 120000);
  (aprofundadoPronto("solo-leveling", 30) ? it : it.todo)("CD-E13 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("solo-leveling", 30), 120000);
  (aprofundadoPronto("one-punch-man", 50) ? it : it.todo)("CD-E14 cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas", () => verificarAprofundado("one-punch-man", 50), 120000);
});
