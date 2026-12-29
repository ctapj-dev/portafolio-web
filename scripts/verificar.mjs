// Revisa dist/ antes de publicar: rutas internas, metadatos y datos que no deben aparecer.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { sitio } from '../src/data/profile.ts';

const base = sitio.base.replace(/\/$/, '');
const errores = [];
const paginas = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));
if (paginas.length === 0) errores.push('dist/ no contiene páginas: ejecutar antes npm run build');

for (const pagina of paginas) {
  const html = readFileSync(join('dist', pagina), 'utf8');
  const fallo = (texto) => errores.push(`${pagina}: ${texto}`);

  for (const [, url] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    if (/^https:\/\//.test(url)) continue;
    const [camino, ancla] = url.split('#');
    if (camino && !camino.startsWith(`${base}/`)) {
      fallo(`ruta fuera de "${base}/": ${url}`);
      continue;
    }
    let destino = camino ? camino.slice(base.length + 1) : pagina;
    if (destino === '' || destino.endsWith('/')) destino += 'index.html';
    const archivo = join('dist', destino);
    if (!existsSync(archivo)) fallo(`enlace roto: ${url}`);
    else if (ancla && !readFileSync(archivo, 'utf8').includes(`id="${ancla}"`)) fallo(`ancla inexistente: ${url}`);
  }

  for (const requerido of ['<title>', 'name="description"', 'property="og:image"', 'Content-Security-Policy']) {
    if (!html.includes(requerido)) fallo(`falta ${requerido}`);
  }
  if (/mailto:|[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(html)) fallo('contiene un correo electrónico');
  if (/<form|\sstyle="/.test(html)) fallo('contiene un formulario o un estilo en línea');
}

if (!existsSync('dist/og.png')) errores.push('falta og.png');

if (errores.length) {
  console.error(errores.join('\n'));
  process.exit(1);
}
console.log(`${paginas.length} páginas verificadas, sin errores.`);
