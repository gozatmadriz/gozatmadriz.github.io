// Tras `astro build` con BASE_PATH (p. ej. /gozatmadriz): antepone esa ruta a los
// enlaces internos absolutos de los HTML generados. Sin BASE_PATH no hace nada.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
if (!base) process.exit(0);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (p.endsWith('.html')) yield p;
  }
}
let n = 0;
for await (const file of walk('dist')) {
  const html = await readFile(file, 'utf8');
  const out = html.replace(/(href|src|action)="\/(?!\/)/g, (m, attr, off) =>
    html.startsWith(base + '/', off + attr.length + 2) ? m : `${attr}="${base}/`);
  if (out !== html) { await writeFile(file, out); n++; }
}
console.log(`rebase: ${n} páginas ajustadas a ${base}/`);
