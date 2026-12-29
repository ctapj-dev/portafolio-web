# Registro de cambios

Cambios publicados en el sitio, del más reciente al más antiguo. Fechas en DD/MM/AAAA.

## 29/12/2026

- **Limpieza:** revisión del repositorio completo; no quedan archivos del sitio anterior. Se quitaron dos textos sin uso de `profile.ts`.
- **Documentación:** README ampliado y este registro.
- **Panel de ClaveCero** ([#4](https://github.com/ctapj-dev/portafolio-web/pull/4)): captura del panel operacional con datos de ejemplo.
- **Perfil y certificaciones** ([#3](https://github.com/ctapj-dev/portafolio-web/pull/3)): especialización en Darktrace, credenciales agrupadas por dominio, desplegable «Ver 3 más» y acceso desde el menú. Se precisa la retención anual de ClaveCero y el carácter personal del generador de tickets.
- **Credenciales verificables** ([#2](https://github.com/ctapj-dev/portafolio-web/pull/2)): 11 certificaciones con fecha y enlace, separación entre JumpServer Community y la ingeniería propia de ClaveCero, y tipografías Inter y JetBrains Mono.
- **Rediseño** ([#1](https://github.com/ctapj-dev/portafolio-web/pull/1)): sitio nuevo en Astro, contenido centralizado en `src/data/profile.ts` y publicación automática en GitHub Pages.

## 06/12/2026

- Primera versión en HTML, CSS y JavaScript.

## Archivos retirados en el rediseño

El rediseño del 29/12/2026 reemplazó por completo la versión del 06/12/2026. Estos archivos ya no forman parte del proyecto y se pueden borrar de cualquier copia antigua:

| Archivo anterior | Reemplazo |
| --- | --- |
| `index.html` | `src/pages/index.astro` |
| `css/estilos.css` | `src/styles/global.css` |
| `js/datos_proyecto.js` | `src/data/profile.ts` |
| `js/app.js` (buscador y filtros) | Sin reemplazo: el sitio no usa JavaScript |
| `proyectos/clavecero.html` | `src/pages/proyectos/[slug].astro`, con el texto en `profile.ts` |
| `proyectos/plantilla_proyecto.html` | Sin reemplazo: basta agregar un objeto a `proyectos` |

También se retiraron las tarjetas «Automatización de Reportes SIEM» y «Políticas DNS y Zero Trust», que eran esqueletos sin contenido. Todo sigue disponible en el historial, en el commit [`3202db0`](https://github.com/ctapj-dev/portafolio-web/tree/3202db0).
