import { defineConfig } from 'astro/config';
import { sitio } from './src/data/profile.ts';

export default defineConfig({
  site: sitio.origen,
  base: sitio.base,
  trailingSlash: 'always',
  // Hojas de estilo siempre externas: la CSP del sitio no admite estilos en línea.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
