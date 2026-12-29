# Portafolio web de Carlos Tapia

Vitrina técnica personal donde documento mis proyectos, laboratorios y automatizaciones de ciberseguridad.

**Sitio:** https://ctapj-dev.github.io/portafolio-web/

## Qué contiene

- **Portada:** presentación, proyectos, perfil y 11 certificaciones con enlace a su credencial, agrupadas por dominio.
- **[ClaveCero](https://ctapj-dev.github.io/portafolio-web/proyectos/clavecero/)** (en desarrollo): automatización en Python sobre JumpServer Community, con Azure y Cloudflare Tunnel. El caso separa lo que trae JumpServer de la ingeniería propia.
- **[Generador de tickets SOC para Darktrace](https://ctapj-dev.github.io/portafolio-web/proyectos/generador-tickets-soc/):** herramienta personal hecha con Gemini y Google Apps Script.

El historial de versiones está en [`CHANGELOG.md`](CHANGELOG.md).

## Editar el contenido

Todo el texto, las certificaciones, los proyectos y los enlaces están en [`src/data/profile.ts`](src/data/profile.ts).

- **Certificación:** agregarla a `perfil.certificaciones` con nombre oficial, fechas en DD/MM/AAAA y enlace público. Con `plegada: true` queda dentro de «Ver N más».
- **LinkedIn:** la URL está en `enlaces.linkedin`. Si se deja vacía, el enlace no aparece.
- **Proyecto nuevo:** agregar un objeto a `proyectos`. La portada, su página y el sitemap se generan solos.
- **Captura de un proyecto:** guardarla en `public/` y completar `imagen`. Usar solo datos de ejemplo.
- **Aporte propio de un proyecto:** completar `capas` para separar lo que trae la herramienta base del desarrollo propio.
- **Repositorio de un proyecto:** el enlace se muestra al cambiar `repositorio.publico` a `true`.
- **Dominio propio:** cambiar `sitio.origen` y dejar `sitio.base` en `'/'`.

La imagen para redes sociales, `public/og.png`, es un archivo fijo y contiene el nombre y el área de trabajo.

No se publican credenciales, direcciones IP reales, dominios internos ni nombres de clientes.

## Cómo está hecho

- [Astro](https://astro.build) genera HTML estático. El sitio no envía JavaScript al navegador.
- Inter para textos y títulos, y JetBrains Mono para datos técnicos. Ambas se sirven desde el propio sitio; no hay recursos de terceros, analítica ni cookies.
- Una política de seguridad de contenido (CSP) bloquea scripts, formularios y recursos externos.
- Los diagramas son HTML y CSS, y se adaptan al ancho de la pantalla.

```text
src/data/profile.ts     contenido y configuración
src/layouts/            estructura común, metadatos, Open Graph y CSP
src/components/         diagramas, credenciales y comparación de capas
src/pages/              portada, casos, 404 y sitemap
src/styles/global.css   colores, tipografía y diseño adaptable
src/lib/ruta.ts         rutas internas con la subruta de GitHub Pages
public/                 ícono, imagen para redes y capturas
scripts/verificar.mjs   revisión del sitio generado
```

## Desarrollo

Requiere Node.js 22.23.4 o superior.

```bash
npm ci
npm run dev
npm run build && npm run verify
```

`verify` falla si hay enlaces internos rotos, rutas fuera de la subruta de GitHub Pages, metadatos faltantes o un correo electrónico publicado.

## Copia local

`main` en GitHub es la versión de referencia. Para dejar una copia local igual:

```bash
git switch main
git pull --ff-only
npm ci
```

`git status` debe indicar que no hay cambios y que la rama está al día con `origin/main`. `node_modules/` y `dist/` se generan en cada equipo y no se guardan en Git.

## Despliegue

[`publicar.yml`](.github/workflows/publicar.yml) construye y verifica cada Pull Request, y publica en GitHub Pages con cada cambio en `main`. Las acciones están fijadas por SHA.

GitHub Pages debe tener **GitHub Actions** como origen en la configuración del repositorio. Con GitHub Free, el repositorio debe ser público.
