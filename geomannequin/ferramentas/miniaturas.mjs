/* Gera os ATLAS de miniaturas do autocompletar (img/miniaturas/*.webp + indice.json): um quadro pequeno de verdade por opção
   (enquadramentos, ângulos, lados, lentes, tons, expressões, gestos, atitudes, interações, efeitos, objetos, corpos, espécies,
   poses e animações de animal e as pré-configurações). Uso: node ferramentas/miniaturas.mjs [tipo…] */
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "fs"; import { join, dirname } from "path"; import { fileURLToPath } from "url"; import { execFileSync } from "child_process";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), OUT = join(ROOT, "img", "miniaturas"); mkdirSync(OUT, { recursive: true });
const m = await import(join(ROOT, "mcp/lib/core.mjs")); const { toPng } = await import(join(ROOT, "mcp/lib/png.mjs"));
const w = m.createWorld(), todas = w.acTodas(), so = process.argv.slice(2), CW0 = 144, CH0 = 81, COLS = 16;
const idxF = join(OUT, "indice.json"), indice = existsSync(idxF) ? JSON.parse(readFileSync(idxF, "utf8")) : {};
/* atlas muito grandes (poses, cenas prontas): células menores e WebP mais leve, para o arquivo único caber em 16 MB */
const LEVE = { pose: [128, 72, 60], preset: [128, 72, 60] };
for (const [tipo, lista] of Object.entries(todas)) { if (so.length && !so.includes(tipo)) continue; const t0 = Date.now(), cel = [], itens = {}, [CW, CH, QL] = LEVE[tipo] || [CW0, CH0, 74];
  for (const v of lista) { let b64 = ""; try { const tx = w.acTexto({ tipo, v }); const r = tx ? w.compilarName(tx, { semCache: true, salvar: false }) : null; if (r && r.quadros[0]) b64 = (await toPng(w.renderizarQuadro(r.quadros[0], { passes: false }).svg, CW * 2)).toString("base64"); } catch (e) { }
    if (b64) { itens[v] = cel.length; cel.push(b64); } }
  /* monta a folha com o Pillow (folhas grandes demoram demais no SVG); WebP aceita até 16.383 px: muitas células → mais colunas */
  const cols = Math.max(cel.length > 3000 ? 32 : COLS, Math.ceil(cel.length / Math.floor(16383 / CH))), tmp = join(OUT, "_cel_" + tipo); mkdirSync(tmp, { recursive: true }); cel.forEach((b, i) => writeFileSync(join(tmp, i + ".png"), Buffer.from(b, "base64")));
  execFileSync("python3", ["-c", `import sys,os
from PIL import Image
d,n,c,cw,ch,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),sys.argv[6]
rows=(n+c-1)//c; im=Image.new("RGB",(c*cw,rows*ch),"white")
for i in range(n):
  t=Image.open(os.path.join(d,str(i)+".png")).convert("RGB"); r=max(cw/t.width,ch/t.height); t=t.resize((max(cw,round(t.width*r)),max(ch,round(t.height*r))),Image.LANCZOS); x0=(t.width-cw)//2; y0=(t.height-ch)//2
  im.paste(t.crop((x0,y0,x0+cw,y0+ch)),((i%c)*cw,(i//c)*ch))
im.save(out,"WEBP",quality=int(sys.argv[7]),method=6)`, tmp, String(cel.length), String(cols), String(CW), String(CH), join(OUT, tipo + ".webp"), String(QL)]); execFileSync("rm", ["-rf", tmp]);
  indice[tipo] = { arquivo: tipo + ".webp", cols, n: cel.length, w: CW, h: CH, itens }; writeFileSync(idxF, JSON.stringify(indice));
  console.log(tipo, cel.length + "/" + lista.length, ((Date.now() - t0) / 1000).toFixed(0) + "s"); }
process.exit(0);
