(() => {
  'use strict';

  const stage = document.getElementById('stage');
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  const hint = document.getElementById('hint');
  const toastEl = document.getElementById('toast');
  const btnPaste = document.getElementById('btn-paste');
  const btnFront = document.getElementById('btn-front');
  const btnBack = document.getElementById('btn-back');
  const btnDelete = document.getElementById('btn-delete');
  const btnExport = document.getElementById('btn-export');

  const MIN_SIZE = 24;
  const MAX_VIEW_FRACTION = 0.6; // imagem nova ocupa no máximo 60% da área visível

  /** @type {{id:number, blob:Blob, bmp:ImageBitmap, x:number, y:number, w:number, h:number}[]} */
  const items = []; // ordem = camadas, o último fica na frente
  let selected = null;
  let nextId = 1;
  let viewW = 0, viewH = 0, dpr = 1;
  let needsDraw = true;
  let drag = null;

  // ---------- Desenho (loop com suporte a DPI) ----------
  function resize() {
    dpr = window.devicePixelRatio || 1;
    viewW = stage.clientWidth;
    viewH = stage.clientHeight;
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
    needsDraw = true;
  }

  function handlePoints(it) {
    return {
      nw: [it.x, it.y],
      ne: [it.x + it.w, it.y],
      sw: [it.x, it.y + it.h],
      se: [it.x + it.w, it.y + it.h]
    };
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);
    for (const it of items) ctx.drawImage(it.bmp, it.x, it.y, it.w, it.h);
    if (selected) {
      ctx.save();
      ctx.strokeStyle = '#2f6fed';
      ctx.lineWidth = 2;
      ctx.strokeRect(selected.x, selected.y, selected.w, selected.h);
      ctx.fillStyle = '#fff';
      for (const [px, py] of Object.values(handlePoints(selected))) {
        ctx.beginPath();
        ctx.rect(px - 5, py - 5, 10, 10);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function loop() {
    if (needsDraw) {
      needsDraw = false;
      draw();
    }
    requestAnimationFrame(loop);
  }

  function refreshUI() {
    hint.hidden = items.length > 0;
    const has = !!selected;
    btnFront.disabled = !has;
    btnBack.disabled = !has;
    btnDelete.disabled = !has;
    btnExport.disabled = items.length === 0;
    needsDraw = true;
  }

  // ---------- Avisos ----------
  let toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  // ---------- Inserir imagem ----------
  async function addBlob(blob, center) {
    if (!blob || !/^image\//.test(blob.type)) {
      toast('Isso não parece ser uma imagem.');
      return;
    }
    let bmp;
    try {
      bmp = await createImageBitmap(blob);
    } catch (e) {
      toast('Não foi possível ler essa imagem.');
      return;
    }
    const scale = Math.min(1, (viewW * MAX_VIEW_FRACTION) / bmp.width, (viewH * MAX_VIEW_FRACTION) / bmp.height);
    const w = Math.max(MIN_SIZE, Math.round(bmp.width * scale));
    const h = Math.max(MIN_SIZE, Math.round(bmp.height * scale));
    const jitter = (items.length % 6) * 18; // evita empilhar exatamente no mesmo lugar
    const cx = center ? center.x : viewW / 2 + jitter;
    const cy = center ? center.y : viewH / 2 + jitter;
    const it = { id: nextId++, blob, bmp, x: Math.round(cx - w / 2), y: Math.round(cy - h / 2), w, h };
    items.push(it);
    selected = it;
    refreshUI();
    scheduleSave();
  }

  // Ctrl+V
  document.addEventListener('paste', (e) => {
    const list = e.clipboardData ? Array.from(e.clipboardData.items) : [];
    const entry = list.find((i) => i.kind === 'file' && i.type.startsWith('image/'));
    if (!entry) {
      toast('Não há imagem na área de transferência.');
      return;
    }
    e.preventDefault();
    addBlob(entry.getAsFile());
  });

  // Botão Colar (alternativa quando não há teclado)
  btnPaste.addEventListener('click', async () => {
    if (!navigator.clipboard || !navigator.clipboard.read) {
      toast('Seu navegador não permite colar por botão. Use Ctrl+V.');
      return;
    }
    try {
      const clipItems = await navigator.clipboard.read();
      for (const ci of clipItems) {
        const type = ci.types.find((t) => t.startsWith('image/'));
        if (type) {
          addBlob(await ci.getType(type));
          return;
        }
      }
      toast('Não há imagem na área de transferência.');
    } catch (e) {
      toast('Permissão negada. Use Ctrl+V.');
    }
  });

  // Arrastar arquivo de imagem para o canvas
  stage.addEventListener('dragover', (e) => e.preventDefault());
  stage.addEventListener('drop', (e) => {
    e.preventDefault();
    const r = canvas.getBoundingClientRect();
    const pt = { x: e.clientX - r.left, y: e.clientY - r.top };
    for (const f of e.dataTransfer.files) addBlob(f, pt);
  });

  // ---------- Seleção, arrastar e redimensionar ----------
  function pos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function hitItem(p) {
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      if (p.x >= it.x && p.x <= it.x + it.w && p.y >= it.y && p.y <= it.y + it.h) return it;
    }
    return null;
  }

  function hitHandle(p, e) {
    if (!selected) return null;
    const r = e.pointerType === 'touch' ? 18 : 10;
    for (const [k, [hx, hy]] of Object.entries(handlePoints(selected))) {
      if (Math.abs(p.x - hx) <= r && Math.abs(p.y - hy) <= r) return k;
    }
    return null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    const p = pos(e);
    const corner = hitHandle(p, e);
    if (corner) {
      const it = selected;
      const sx = corner.includes('e') ? 1 : -1;
      const sy = corner.includes('s') ? 1 : -1;
      drag = {
        mode: 'resize', it, sx, sy,
        ax: sx > 0 ? it.x : it.x + it.w,
        ay: sy > 0 ? it.y : it.y + it.h,
        ratio: it.w / it.h
      };
    } else {
      const it = hitItem(p);
      selected = it;
      if (it) {
        items.splice(items.indexOf(it), 1);
        items.push(it); // traz para frente ao selecionar
        drag = { mode: 'move', it, dx: p.x - it.x, dy: p.y - it.y };
      }
      refreshUI();
    }
    if (drag) canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    const p = pos(e);
    if (!drag) {
      const over = hitHandle(p, e);
      canvas.style.cursor = over ? (over === 'nw' || over === 'se' ? 'nwse-resize' : 'nesw-resize')
        : (hitItem(p) ? 'move' : 'default');
      return;
    }
    const it = drag.it;
    if (drag.mode === 'move') {
      it.x = Math.round(p.x - drag.dx);
      it.y = Math.round(p.y - drag.dy);
    } else {
      const w = Math.max(MIN_SIZE, Math.abs(p.x - drag.ax));
      const h = w / drag.ratio;
      it.w = Math.round(w);
      it.h = Math.round(h);
      it.x = Math.round(drag.sx > 0 ? drag.ax : drag.ax - it.w);
      it.y = Math.round(drag.sy > 0 ? drag.ay : drag.ay - it.h);
    }
    needsDraw = true;
  });

  function endDrag() {
    if (drag) {
      drag = null;
      scheduleSave();
    }
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  // ---------- Camadas e exclusão ----------
  function bringFront() {
    if (!selected) return;
    items.splice(items.indexOf(selected), 1);
    items.push(selected);
    refreshUI();
    scheduleSave();
  }
  function sendBack() {
    if (!selected) return;
    items.splice(items.indexOf(selected), 1);
    items.unshift(selected);
    refreshUI();
    scheduleSave();
  }
  function removeSelected() {
    if (!selected) return;
    items.splice(items.indexOf(selected), 1);
    selected.bmp.close && selected.bmp.close();
    selected = null;
    refreshUI();
    scheduleSave();
  }
  btnFront.addEventListener('click', bringFront);
  btnBack.addEventListener('click', sendBack);
  btnDelete.addEventListener('click', removeSelected);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      removeSelected();
    } else if ((e.ctrlKey || e.metaKey) && e.key === ']') {
      e.preventDefault();
      bringFront();
    } else if ((e.ctrlKey || e.metaKey) && e.key === '[') {
      e.preventDefault();
      sendBack();
    } else if (e.key === 'Escape') {
      selected = null;
      refreshUI();
    }
  });

  // ---------- Exportar PNG ----------
  btnExport.addEventListener('click', () => {
    if (!items.length) return;
    const minX = Math.min(...items.map((i) => i.x));
    const minY = Math.min(...items.map((i) => i.y));
    const maxX = Math.max(...items.map((i) => i.x + i.w));
    const maxY = Math.max(...items.map((i) => i.y + i.h));
    const scale = Math.max(1, dpr);
    const off = document.createElement('canvas');
    off.width = Math.ceil((maxX - minX) * scale);
    off.height = Math.ceil((maxY - minY) * scale);
    const c = off.getContext('2d');
    c.scale(scale, scale);
    for (const it of items) c.drawImage(it.bmp, it.x - minX, it.y - minY, it.w, it.h);
    off.toBlob((blob) => {
      if (!blob) {
        toast('Não foi possível exportar.');
        return;
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'canvas.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, 'image/png');
  });

  // ---------- Persistência (IndexedDB) ----------
  let dbPromise = null;
  function openDb() {
    if (!dbPromise) {
      dbPromise = new Promise((resolve, reject) => {
        if (!window.indexedDB) return reject(new Error('sem indexedDB'));
        const req = indexedDB.open('canvas-imagens', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('items', { keyPath: 'id' });
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    return dbPromise;
  }

  let saveTimer = 0;
  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 400);
  }
  async function save() {
    try {
      const db = await openDb();
      const tx = db.transaction('items', 'readwrite');
      const store = tx.objectStore('items');
      store.clear();
      items.forEach((it, z) => store.put({ id: it.id, z, blob: it.blob, x: it.x, y: it.y, w: it.w, h: it.h }));
    } catch (e) { /* salvar é opcional */ }
  }
  async function load() {
    try {
      const db = await openDb();
      const rows = await new Promise((resolve, reject) => {
        const req = db.transaction('items').objectStore('items').getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      rows.sort((a, b) => a.z - b.z);
      for (const r of rows) {
        const bmp = await createImageBitmap(r.blob);
        items.push({ id: r.id, blob: r.blob, bmp, x: r.x, y: r.y, w: r.w, h: r.h });
        nextId = Math.max(nextId, r.id + 1);
      }
    } catch (e) { /* começa vazio */ }
    refreshUI();
  }

  // ---------- Início ----------
  window.addEventListener('resize', resize);
  resize();
  refreshUI();
  load();
  requestAnimationFrame(loop);
})();
