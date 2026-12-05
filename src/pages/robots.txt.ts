import type { APIRoute } from 'astro';
import { site } from '../data/site';

// Anteprima chiusa ai motori di ricerca finche lancio e false.
export const GET: APIRoute = ({ site: base }) => {
  const testo = site.lancio
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', base).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(testo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
