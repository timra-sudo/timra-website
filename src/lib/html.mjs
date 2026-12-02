import { markets } from './catalog.mjs';

const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (value) => String(value).replace(/[&<>"']/g, (char) => escapes[char]);
export const paragraphs = (items) => items.map((item) => `<p>${esc(item)}</p>`).join('');
export const formatList = (items, tag = 'ul') =>
  `<${tag}>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</${tag}>`;
export const icon = (value = '↗') => value === '↗'
  ? '<span class="icon arrow-icon" aria-hidden="true"></span>'
  : `<span class="icon" aria-hidden="true">${esc(value)}</span>`;
export const link = (href, label, className = 'text-link', glyph = '↗') =>
  `<a class="${className}" href="${esc(href)}">${esc(label)}${icon(glyph)}</a>`;

const navItems = [
  ['/#how-it-works', 'Creative Automation'], ['/#content-system', 'Our Work'], ['/pricing/', 'Pricing'], ['/custom/', 'Custom AI'], ['/learn/', 'Guides'],
];

export function chromeStart(page) {
  const links = navItems.map(([url, label]) =>
    `<a href="${url}"${page.path.startsWith(url) ? ' aria-current="true"' : ''}>${label}</a>`).join('');
  const enquiry = link('/contact/#enquiry', 'Build My Creative System', 'button outline');
  return `
    <a class="skip" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="/" aria-label="Timra home"><img src="/assets/timra-lockup.webp" width="134" height="32" alt="Timra"></a>
        <nav aria-label="Main navigation">${links}</nav>
        ${enquiry}
        <details class="mobile-menu">
          <summary class="button outline"><span aria-hidden="true">&#9776;</span>Menu</summary>
          <nav aria-label="Main navigation">${links}${enquiry}</nav>
        </details>
      </div>
    </header>
    <script src="/assets/site-menu.js" defer></script>
    <main id="main">`;
}

export function chromeEnd() {
  return `</main>
    <footer class="site-footer">
      <div class="container">
        <div class="footer-main">
          <div><a class="brand" href="/" aria-label="Timra home"><img src="/assets/timra-lockup.webp" width="134" height="32" alt="Timra"></a>
          <p>Creative production automation for marketing agencies.</p></div>
          <nav aria-label="Footer navigation">
            <a href="/about/">About</a><a href="/services/">AI services</a><a href="/method/">Our method</a><a href="/insights/">Insights</a><a href="/contact/">Contact</a>
          </nav>
          <nav aria-label="Markets">${markets.map((market) => `<a href="/markets/${market.slug}/">${market.label ?? market.name}</a>`).join('')}</nav>
        </div>
        <div class="footer-bottom"><small>© ${new Date().getUTCFullYear()} Timra</small><div><a href="/privacy/">Privacy</a><a href="/disclosure/">Editorial disclosure</a></div></div>
      </div>
    </footer>`;
}

export function htmlHead(page, settings) {
  const absolute = (path) => new URL(path, settings.origin).href;
  const canonical = absolute(page.path);
  const is404 = page.path === '/404/';
  const image = '/assets/timra-social.jpg';
  const org = absolute('/#timra');
  const site = absolute('/#website');
  const graph = [
    {
      '@type': 'Organization', '@id': org, name: 'Timra', url: absolute('/'),
      logo: absolute('/assets/timra-logo.png'), description: 'Custom AI agent development, intelligent business tools and workflow automation for service teams.',
    },
    { '@type': 'WebSite', '@id': site, url: absolute('/'), name: 'Timra', publisher: { '@id': org }, inLanguage: 'en' },
    { '@type': 'WebPage', '@id': canonical + '#page', url: canonical, name: page.heading, description: page.description, isPartOf: { '@id': site }, inLanguage: 'en' },
  ];
  if (page.crumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...page.crumbs, [page.crumbLabel ?? page.heading, page.path]]
        .map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: absolute(path) })),
    });
  }
  if (page.service) {
    graph.push({
      '@type': 'Service', name: page.heading, description: page.description, url: canonical, provider: { '@id': org },
      areaServed: (page.country ? [page.country] : ['South Africa', 'United Kingdom', 'United States'])
        .map((name) => ({ '@type': 'Country', name })),
    });
  }
  if (page.article) {
    graph.push({
      '@type': 'BlogPosting', headline: page.heading, description: page.description, url: canonical,
      mainEntityOfPage: { '@id': canonical + '#page' }, author: { '@id': org }, publisher: { '@id': org },
      datePublished: page.article.date, ...(page.article.updated ? { dateModified: page.article.updated } : {}),
    });
  }
  return `
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#111315">
    <title>${esc(page.title)} | Timra</title>
    <meta name="description" content="${esc(page.description)}">
    <meta name="robots" content="${is404 || !settings.indexable || page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
    ${is404 || !settings.hasOfficialOrigin ? '' : `<link rel="canonical" href="${esc(canonical)}">`}
    ${page.path === '/' && settings.verification ? `<meta name="google-site-verification" content="${esc(settings.verification)}">` : ''}
    <meta property="og:site_name" content="Timra">
    <meta property="og:title" content="${esc(page.title)} | Timra">
    <meta property="og:description" content="${esc(page.description)}">
    <meta property="og:type" content="${page.article ? 'article' : 'website'}">
    ${settings.hasOfficialOrigin && !is404 ? `<meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${esc(absolute(image))}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Timra, AI workflow testing and automation"><meta name="twitter:card" content="summary_large_image">` : ''}
    <link rel="icon" href="/assets/timra-favicon.png" type="image/png">
    <link rel="stylesheet" href="/site.css">
    <link rel="preload" href="/fonts/space-grotesk.woff" as="font" type="font/woff" crossorigin>
    ${settings.hasOfficialOrigin && !is404 ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>` : ''}
  `;
}

export function breadcrumbs(page) {
  if (!page.crumbs?.length) return '';
  return `<nav class="crumbs mono" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${page.crumbs
    .map(([label, url]) => `<li><a href="${url}">${esc(label)}</a></li>`).join('')}<li aria-current="page">${esc(page.crumbLabel ?? page.heading)}</li></ol></nav>`;
}

export function intro(page, label = '') {
  return `<header class="interior-hero"><div class="container">${breadcrumbs(page)}
    ${label ? `<p class="eyebrow"><i></i>${esc(label)}</p>` : ''}
    <h1>${esc(page.heading)}</h1><p class="lede">${esc(page.intro ?? page.description)}</p>
    ${page.heroLink ?? ''}</div></header>`;
}

export function endCta(heading = 'What would you like to automate?', href = '/contact/#custom-enquiry', label = 'Discuss your workflow') {
  return `<section class="wrap-cta"><div class="container"><div class="end-cta">
    <h2>${esc(heading)}</h2>
    ${link(href, label, 'button primary')}
  </div></div></section>`;
}
