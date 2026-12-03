import { routes } from './pages.mjs';
import { esc } from './html.mjs';

export function robots(settings) {
  const sitemap = settings.indexable ? `\nSitemap: ${settings.origin}/sitemap.xml\n` : '';
  const search = ['*', 'OAI-SearchBot', 'PerplexityBot'];
  const training = ['GPTBot', 'Google-Extended', 'ClaudeBot', 'CCBot'];
  const publicRules = search.map((agent) => `User-agent: ${agent}\nAllow: /\nDisallow: /api/\n`);
  const trainingRules = training.map((agent) => `User-agent: ${agent}\nDisallow: /\n`);
  return [...publicRules, ...trainingRules].join('\n') + sitemap;
}

export function sitemap(settings) {
  const items = settings.indexable ? routes.filter((page) => !page.noindex).map((page) => {
    const lastmod = page.article?.updated ?? page.article?.date;
    return `  <url><loc>${esc(new URL(page.path, settings.origin).href)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
  }) : [];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join('\n')}\n</urlset>\n`;
}
