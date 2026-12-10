/**
 * T24–T25 · Adaptadores de site.
 *
 * Cada adaptador diz onde está o texto numa página:
 *   - leitura: elementos com o capítulo publicado (o motor grifa direto na página)
 *   - editor:  campos de escrita (textarea ou editor rico); o motor NÃO mexe neles,
 *              só lê o texto e mostra a análise numa pré-visualização no painel
 *
 * Se um site mudar o HTML, ajuste os seletores aqui ou use "Seletor personalizado"
 * nas configurações.
 */

/** Acha o bloco com mais texto em parágrafos (para páginas sem seletor conhecido). */
export function maiorBlocoDeTexto(doc) {
  let melhor = null;
  let melhorTam = 0;
  for (const el of doc.querySelectorAll('article, main, section, div')) {
    const ps = el.querySelectorAll(':scope > p, :scope > div > p');
    if (ps.length < 3) continue;
    let tam = 0;
    for (const p of ps) tam += p.textContent.length;
    if (tam > melhorTam) {
      melhorTam = tam;
      melhor = el;
    }
  }
  return melhorTam > 400 ? melhor : null;
}

const primeiro = (doc, seletores) => {
  for (const s of seletores) {
    const el = doc.querySelectorAll(s);
    if (el.length) return [...el];
  }
  return [];
};

export const AO3 = {
  nome: 'AO3',
  corresponde: (loc) => /(^|\.)archiveofourown\.org$/.test(loc.hostname),
  ignorar: 'h3.landmark, .landmark, .notes, .end.notes',
  leitura(doc) {
    // capítulo único ou obra inteira: cada capítulo tem seu .userstuff
    return primeiro(doc, ['#chapters .userstuff.module', '#chapters .userstuff', '#workskin .userstuff']);
  },
  editor(doc) {
    return primeiro(doc, ['textarea#content', 'textarea[name="work[chapter_attributes][content]"]', 'textarea[name="chapter[content]"]']);
  },
};

export const SPIRIT = {
  nome: 'Spirit Fanfics',
  corresponde: (loc) => /(^|\.)spiritfanfics\.com$/.test(loc.hostname),
  ignorar: '.notas, .nota, .notas-autor, .comentarios, .anuncio, .ads, script, style',
  leitura(doc) {
    // Seletores prováveis; a heurística cobre o resto. Confirme na página real (T24).
    const achados = primeiro(doc, [
      '.texto-capitulo', '#texto-capitulo', '.textoCapitulo', '.capitulo-texto',
      '[itemprop="articleBody"]', 'article .texto', '.texto',
    ]);
    if (achados.length) return achados;
    const h = maiorBlocoDeTexto(doc);
    return h ? [h] : [];
  },
  editor(doc) {
    return primeiro(doc, [
      '.note-editable[contenteditable="true"]', '.ql-editor[contenteditable="true"]',
      '[contenteditable="true"]', 'textarea[name*="texto" i]', 'textarea#texto', 'textarea',
    ]).filter((el) => (el.value ?? el.textContent ?? '').length >= 0);
  },
};

export const GENERICO = {
  nome: 'Página genérica',
  corresponde: () => true,
  ignorar: 'script, style, nav, header, footer, aside, h3.landmark',
  leitura(doc) {
    const h = maiorBlocoDeTexto(doc);
    return h ? [h] : [];
  },
  editor(doc) {
    return [...doc.querySelectorAll('textarea')].filter((t) => t.value.length > 200);
  },
};

export const ADAPTADORES = [AO3, SPIRIT, GENERICO];

/** Escolhe o adaptador e devolve os alvos da página. */
export function encontrarAlvos(doc, loc, config = {}) {
  const ad = ADAPTADORES.find((a) => a.corresponde(loc)) || GENERICO;
  if (config.seletor) {
    const els = [...doc.querySelectorAll(config.seletor)];
    if (els.length) {
      const editor = els.filter(ehEditor);
      const leitura = els.filter((e) => !ehEditor(e));
      return { adaptador: { ...ad, nome: `${ad.nome} (seletor personalizado)` }, leitura, editor };
    }
  }
  const editor = ad.editor(doc);
  const leitura = ad.leitura(doc).filter((el) => !editor.some((e) => e === el || el.contains(e) || e.contains(el)));
  return { adaptador: ad, leitura, editor };
}

export function ehEditor(el) {
  return el.tagName === 'TEXTAREA' || el.isContentEditable || el.getAttribute?.('contenteditable') === 'true';
}

/** Texto de um campo de escrita, com uma quebra de linha por parágrafo. */
export function textoDoEditor(el) {
  if (el.tagName === 'TEXTAREA') {
    // AO3 aceita HTML no campo: tira as tags e mantém os parágrafos
    const v = el.value;
    if (/<\/?(p|br|div|em|strong|i|b)\b/i.test(v)) {
      return v
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|h\d|li|blockquote)>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"');
    }
    return v;
  }
  return el.innerText ?? el.textContent ?? '';
}
