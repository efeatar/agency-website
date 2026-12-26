import type { APIRoute } from 'astro';
import { languages, path, type PageKey } from '../data/site';

// Draft legal pages are noindex and stay out until they are final.
const pages: (PageKey | '')[] = ['', 'services', 'industries', 'work', 'about', 'contact'];

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const entries = !site
    ? ''
    : [`<url><loc>${url('/')}</loc></url>`]
        .concat(
          pages.flatMap((page) =>
            languages.map((lang) => {
              const alternates = languages.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(path(l, page))}"/>`).join('');
              return `<url><loc>${url(path(lang, page))}</loc>${alternates}</url>`;
            }),
          ),
        )
        .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries}</urlset>`,
    { headers: { 'content-type': 'application/xml; charset=utf-8' } },
  );
};
