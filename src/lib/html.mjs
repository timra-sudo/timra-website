import { bookingUrl, packageBookingUrls } from './booking.mjs';
import { markets } from './catalog.mjs';

const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (value) => String(value).replace(/[&<>"']/g, (char) => escapes[char]);
export const paragraphs = (items) => items.map((item) => `<p>${esc(item)}</p>`).join('');
export const formatList = (items, tag = 'ul') =>
  `<${tag}>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</${tag}>`;
export const icon = (value = '↗') => value === '↗'
  ? '<span class="icon arrow-icon" aria-hidden="true"></span>'
  : `<span class="icon" aria-hidden="true">${esc(value)}</span>`;
export const link = (href, label, className = 'text-link', glyph = '↗', newTab = false) =>
  `<a class="${className}" href="${esc(href)}"${newTab ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}${icon(glyph)}</a>`;

export const bookingLink = (label, className, packageId) =>
  link(packageId === undefined ? bookingUrl : packageBookingUrls[packageId], label, className, '↗', true);

const countries = ['South Africa', 'United Kingdom', 'United States'];
const country = (name) => ({ '@type': 'Country', name });
const socialCards = {
  '/': ['home', 'Timra AI automation for marketing agencies'],
  '/services/creative-automation/': ['creative', 'Timra content production automation with an editing workflow preview'],
};

const navItems = [
  ['/services/', 'Workflows'], ['/pricing/', 'Pricing'], ['/custom/', 'Custom AI'], ['/learn/', 'Guides'], ['/about/', 'About'],
];

export function chromeStart(page) {
  const links = navItems.map(([url, label]) =>
    `<a href="${url}"${page.path.startsWith(url) ? ' aria-current="true"' : ''}>${label}</a>`).join('');
  const bookCall = bookingLink('Build My AI Team', 'button outline');
  return `
    <a class="skip" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="/" aria-label="Timra home"><img src="/assets/timra-lockup.webp" width="134" height="32" alt="Timra"></a>
        <nav aria-label="Main navigation">${links}</nav>
        ${bookCall}
        <details class="mobile-menu">
          <summary class="button outline"><span aria-hidden="true">&#9776;</span>Menu</summary>
          <nav aria-label="Main navigation">${links}${bookCall}</nav>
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
  const [card, alt] = page.social ?? socialCards[page.path] ?? socialCards['/'];
  const image = { path: '/assets/timra-social-' + card + '.webp', alt, width: 1200, height: 630 };
  const imageId = absolute(image.path) + '#image';
  const title = esc(page.title) + ' | Timra';
  const pageRef = { '@id': canonical + '#page' };
  const org = absolute('/#timra');
  const site = absolute('/#website');
  const graph = [
    {
      '@type': 'Organization', '@id': org, name: 'Timra', url: absolute('/'),
      logo: { '@type': 'ImageObject', url: absolute('/assets/timra-logo.png') },
      description: 'Timra builds customised, connected AI systems and content production workflows for marketing agencies.',
      areaServed: countries.map(country),
      ...(settings.email ? { email: settings.email } : {}),
    },
    { '@type': 'WebSite', '@id': site, url: absolute('/'), name: 'Timra', publisher: { '@id': org }, inLanguage: 'en' },
    {
      '@type': 'WebPage', ...pageRef, url: canonical, name: page.heading, description: page.description,
      isPartOf: { '@id': site }, about: { '@id': org }, inLanguage: 'en',
      primaryImageOfPage: { '@id': imageId },
    },
    {
      '@type': 'ImageObject', '@id': imageId, contentUrl: absolute(image.path),
      width: image.width, height: image.height, caption: image.alt,
    },
  ];
  const webPage = graph[2];
  if (page.path === '/about/') {
    webPage.mainEntity = { '@id': canonical + '#henk-oelofse' };
    graph[0].founder = webPage.mainEntity;
    graph.push({
      '@type': 'Person', ...webPage.mainEntity, name: 'Henk Oelofse', url: canonical,
      jobTitle: 'Founder and paid social video editor', worksFor: { '@id': org },
      image: absolute('/assets/henk-oelofse-480.webp'),
      sameAs: ['https://www.linkedin.com/in/henk-oelofse-734858163/'],
    });
  }
  if (page.crumbs) {
    webPage.breadcrumb = { '@id': canonical + '#breadcrumbs' };
    graph.push({
      '@type': 'BreadcrumbList', ...webPage.breadcrumb, itemListElement: [['Home', '/'], ...page.crumbs, [page.crumbLabel ?? page.heading, page.path]]
        .map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: absolute(path) })),
    });
  }
  if (page.service) {
    webPage.mainEntity = { '@id': canonical + '#service' };
    graph.push({
      '@type': 'Service', ...webPage.mainEntity, name: page.heading, serviceType: page.heading,
      description: page.description, url: canonical, provider: { '@id': org },
      areaServed: (page.country ? [page.country] : countries).map(country),
    });
  }
  if (page.product) {
    const { price, currency, availability, sku, image: cover } = page.product;
    webPage.mainEntity = { '@id': canonical + '#product' };
    graph.push({
      '@type': 'Product', ...webPage.mainEntity, name: page.heading, description: page.description,
      image: absolute(cover), sku, brand: { '@id': org }, mainEntityOfPage: pageRef,
      offers: {
        '@type': 'Offer', '@id': canonical + '#offer', url: canonical,
        price, priceCurrency: currency, availability, seller: { '@id': org },
      },
    });
  }
  if (page.article) {
    webPage.mainEntity = { '@id': canonical + '#article' };
    graph.push({
      '@type': 'BlogPosting', ...webPage.mainEntity, headline: page.heading, description: page.description,
      url: canonical, mainEntityOfPage: pageRef, author: { '@id': org }, publisher: { '@id': org },
      inLanguage: 'en',
      datePublished: page.article.date, ...(page.article.updated ? { dateModified: page.article.updated } : {}),
    });
  }
  return `
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#111315">
    <title>${title}</title>
    <meta name="description" content="${esc(page.description)}">
    <meta name="robots" content="${is404 || !settings.indexable || page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
    ${is404 || !settings.hasOfficialOrigin ? '' : `<link rel="canonical" href="${esc(canonical)}">`}
    ${page.path === '/' && settings.verification ? `<meta name="google-site-verification" content="${esc(settings.verification)}">` : ''}
    <meta property="og:site_name" content="Timra">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${esc(page.description)}">
    <meta property="og:type" content="${page.article ? 'article' : 'website'}">
    ${page.article ? `<meta name="author" content="Timra">
      <meta property="article:published_time" content="${esc(page.article.date)}">
      ${page.article.updated ? `<meta property="article:modified_time" content="${esc(page.article.updated)}">` : ''}` : ''}
    ${settings.hasOfficialOrigin && !is404 && !page.noindex ? `
      <meta property="og:url" content="${esc(canonical)}">
      <meta property="og:image" content="${esc(absolute(image.path))}">
      <meta property="og:image:type" content="image/webp">
      <meta property="og:image:width" content="${image.width}">
      <meta property="og:image:height" content="${image.height}">
      <meta property="og:image:alt" content="${esc(image.alt)}">
      <meta name="twitter:card" content="summary_large_image">
      <meta name="twitter:title" content="${title}">
      <meta name="twitter:description" content="${esc(page.description)}">
      <meta name="twitter:image" content="${esc(absolute(image.path))}">
      <meta name="twitter:image:alt" content="${esc(image.alt)}">` : ''}
    <link rel="icon" href="/assets/timra-favicon.png" type="image/png">
    <link rel="stylesheet" href="/site.css">
    ${page.path === '/services/' ? '<link rel="stylesheet" href="/assets/services-studio.css?v=connected-team-1">' : page.path === '/services/paid-social-ads-automation/' ? '<link rel="stylesheet" href="/assets/service-catalog.css">' : ''}
    ${page.path === '/' ? '<link rel="stylesheet" href="/assets/campaign-proof.css">' : ''}
    ${['/', '/results/'].includes(page.path) ? '<link rel="stylesheet" href="/assets/production-results.css">' : ''}
    ${page.motionStyles ? '<link rel="stylesheet" href="/home-animation.css">' : ''}
    ${['/', '/pricing/'].includes(page.path) ? '<link rel="stylesheet" href="/assets/system-difference.css?v=connected-team-2">' : ''}
    <link rel="preload" href="/fonts/space-grotesk.woff" as="font" type="font/woff" crossorigin>
    ${settings.hasOfficialOrigin && !is404 && !page.noindex ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>` : ''}
  `;
}

export function breadcrumbs(page) {
  if (!page.crumbs) return '';
  return `<nav class="crumbs mono" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${page.crumbs
    .map(([label, url]) => `<li><a href="${url}">${esc(label)}</a></li>`).join('')}<li aria-current="page">${esc(page.crumbLabel ?? page.heading)}</li></ol></nav>`;
}

export function intro(page, label = '') {
  return `<header class="interior-hero"><div class="container">${breadcrumbs(page)}
    ${label ? `<p class="eyebrow"><i></i>${esc(label)}</p>` : ''}
    <h1>${esc(page.heading)}</h1><p class="lede">${esc(page.intro ?? page.description)}</p>
    ${page.heroLink ?? ''}</div></header>`;
}

export function endCta(heading = 'What would you like to automate?', href = bookingUrl, label = 'Discuss My Workflow') {
  return `<section class="wrap-cta"><div class="container"><div class="end-cta">
    <h2>${esc(heading)}</h2>
    ${href === bookingUrl ? bookingLink(label, 'button primary') : link(href, label, 'button primary')}
  </div></div></section>`;
}
