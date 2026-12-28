import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { loadEnvFile } from 'node:process';
import { gzipSync } from 'node:zlib';
import { routes, notFound } from '../src/lib/pages.mjs';
import { articles, servicePath } from '../src/lib/catalog.mjs';
import { getSettings } from '../src/lib/config.mjs';

if (existsSync('.env')) loadEnvFile('.env');
const settings = getSettings(process.env);
const output = process.argv[2] ?? 'dist';
const read = (path) => readFile(join(output, path), 'utf8');
assert(output === 'dist' || output === '.preview', 'Choose dist or .preview');
const routeFile = (path) => path === '/404/' ? '404.html' : join(path, 'index.html');
const titles = new Set();
const descriptions = new Set();
const htmlByPath = new Map();
const navigation = new Map();
const assets = new Set();
const desc = /<meta\s+name="description"\s+content="([^"]+)"/i;
const hrefs = /\b(?:href|src)="(\/[^"/][^"]*|\/|#[^"]+)"/gi;

assert.equal(new Set(routes.map((page) => page.path)).size, routes.length, 'Duplicate routes');
for (const article of articles) {
  assert.match(article.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.match(article.date, /^\d{4}-\d{2}-\d{2}$/);
  assert(!Number.isNaN(Date.parse(article.date)), article.date);
  assert(article.sections.length > 0, article.title);
  assert(routes.some((page) => page.path === servicePath(article.service) && page.service), article.service);
}
for (const page of [...routes, notFound]) {
  const html = await read(routeFile(page.path));
  htmlByPath.set(page.path, html);
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<html lang="en"/i);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/gi)].length, 1, page.path);
  assert.match(html, /<main id="main" data-route="[^"]+">/i, page.path);
  assert.match(html, /<meta name="viewport"/i, page.path);
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
  const description = html.match(desc)?.[1];
  assert(title && !titles.has(title), 'Missing or duplicate title at ' + page.path);
  assert(description && !descriptions.has(description), 'Missing or duplicate description at ' + page.path);
  titles.add(title);
  descriptions.add(description);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
  const expectedCanonical = settings.hasOfficialOrigin && page !== notFound ? settings.origin + page.path : undefined;
  assert.equal(canonical, expectedCanonical, page.path);
  const expectedRobots = settings.indexable && !page.noindex ? 'index, follow, max-image-preview:large' : 'noindex, follow';
  assert(html.includes('name="robots" content="' + expectedRobots + '"'), page.path);
  const verificationPresent = page.path === '/' && Boolean(settings.verification);
  assert.equal(html.includes('name="google-site-verification"'), verificationPresent);
  const data = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1];
  if (expectedCanonical && !page.noindex) {
    const schema = JSON.parse(data);
    const types = schema['@graph'].map((entity) => entity['@type']);
    assert(types.includes('WebPage') && types.includes('Organization'), page.path);
    assert.equal(types.includes('Service'), Boolean(page.service));
    assert.equal(types.includes('BlogPosting'), Boolean(page.article));
    assert.equal(types.includes('BreadcrumbList'), Boolean(page.crumbs));
    assert.equal(types.includes('Product'), Boolean(page.product));
    const entities = new Map(schema['@graph'].map((entity) => [entity['@id'], entity]));
    assert.equal(entities.size, types.length, 'Duplicate schema identifiers at ' + page.path);
    for (const entity of schema['@graph']) assert(entity['@id']?.startsWith(settings.origin + '/'), page.path);
    const webPage = schema['@graph'].find((entity) => entity['@type'] === 'WebPage');
    assert.equal(entities.get(webPage.primaryImageOfPage['@id'])['@type'], 'ImageObject');
    if (webPage.mainEntity) assert(entities.has(webPage.mainEntity['@id']), page.path);
    if (page.product) {
      const product = entities.get(webPage.mainEntity['@id']);
      assert.equal(product.offers.price, page.product.price);
      assert.equal(product.offers.priceCurrency, page.product.currency);
      assert(html.includes('US$' + page.product.price + '</strong>'), 'Guide price differs from visible copy');
    }
    const socialURL = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    assert(socialURL?.startsWith(settings.origin + '/assets/'), page.path);
    assets.add(new URL(socialURL).pathname);
  } else {
    assert(!data, page.path);
  }
  assert(!/<meta name="keywords"/i.test(html), page.path);
  const head = html.split('</head>')[0];
  assert.equal(head.includes('href="/home-animation.css"'), Boolean(page.motionStyles), page.path);
  for (const [image] of html.matchAll(/<img\b[^>]*>/gi)) {
    assert.match(image, /\balt="[^"]*"/, page.path + ' has an image without alt');
    assert.match(image, /\bwidth="\d+"/, page.path + ' has an image without reserved width');
    assert.match(image, /\bheight="\d+"/, page.path + ' has an image without reserved height');
  }
  for (const [, values] of html.matchAll(/\bsrcset="([^"]+)"/gi)) {
    for (const candidate of values.split(',')) assets.add(candidate.trim().split(/\s+/)[0]);
  }
  navigation.set(page.path, Array.from(html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)/gi), ([, href]) => href));
  assert(gzipSync(html).length < 10000, 'Compressed HTML budget exceeded on ' + page.path);
}
for (const [path, html] of htmlByPath) {
  for (const [, value] of html.matchAll(hrefs)) {
    const [destination, id] = value.split('#');
    const target = destination.split('?')[0];
    if (id) assert.match(htmlByPath.get(target || path) ?? '', new RegExp('id="' + id + '"'), path + ' → ' + value);
    if (!target || htmlByPath.has(target)) continue;
    assets.add(target);
  }
}
const reachable = new Set(['/']);
for (const path of reachable) {
  for (const link of navigation.get(path)) if (navigation.has(link)) reachable.add(link);
}
for (const page of routes.filter((page) => !page.noindex)) {
  assert(reachable.has(page.path), 'Indexable page has no navigable path from home: ' + page.path);
}
for (const path of [...assets, '/assets/timra-logo.png']) {
  const data = await stat(join(output, path));
  assert(data.isFile(), 'Missing internal destination ' + path);
}
for (const [path, limit] of [['/site.css', 7000], ['/assets/enquiry-brief.js', 3000]]) {
  assert(gzipSync(await read(path)).length < limit, path + ' exceeds gzip budget');
}
const robots = await read('/robots.txt');
const sitemap = await read('/sitemap.xml');
assert.match(robots, /User-agent: OAI-SearchBot\nAllow: \/\nDisallow: \/api\//);
assert.match(robots, /User-agent: GPTBot\nDisallow: \/\n/);
assert.equal(robots.includes('Sitemap:'), settings.indexable);
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]).sort();
const expectedUrls = settings.indexable ? routes.filter((page) => !page.noindex).map((page) => settings.origin + page.path).sort() : [];
assert.deepEqual(urls, expectedUrls);
console.log('PASS ' + routes.length + ' route, metadata, structured-data, link, indexability and resource checks; ' + urls.length + ' indexable sitemap entries.');
