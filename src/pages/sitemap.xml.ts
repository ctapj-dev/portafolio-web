import type { APIRoute } from 'astro';
import { proyectos } from '../data/profile';
import { ruta } from '../lib/ruta';

export const GET: APIRoute = ({ site }) => {
  const urls = ['', ...proyectos.map((p) => `proyectos/${p.slug}/`)]
    .map((r) => `<url><loc>${new URL(ruta(r), site).href}</loc></url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
