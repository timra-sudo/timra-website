import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { loadEnvFile } from 'node:process';
import { gzipSync } from 'node:zlib';
import { routes, notFound } from '../src/lib/pages.mjs';
import { articles, services } from '../src/lib/catalog.mjs';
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
const assets = new Set();
const desc = /<meta\s+name="description"\s+content="([^"]+)"/i;
const hrefs = /\b(?:href|src)="(\/[^"/][^"]*|\/|#[^"]+)"/gi;

assert.equal(new Set(routes.map((page) => page.path)).size, routes.length, 'Duplicate routes');
for (const article of articles) {
  assert.match(article.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.match(article.date, /^\d{4}-\d{2}-\d{2}$/);
  assert(!Number.isNaN(Date.parse(article.date)), article.date);
  assert(article.sections.length > 0, article.title);
  assert(services.some(({ slug }) => slug === article.service), article.service);
}
for (const page of [...routes, notFound]) {
  const html = await read(routeFile(page.path));
  htmlByPath.set(page.path, html);
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<html lang="en"/i);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/gi)].length, 1, page.path);
  assert.match(html, /<main id="main">/i, page.path);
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
  if (expectedCanonical) {
    const schema = JSON.parse(data);
    const types = schema['@graph'].map((entity) => entity['@type']);
    assert(types.includes('WebPage') && types.includes('Organization'), page.path);
    assert.equal(types.includes('Service'), Boolean(page.service));
    assert.equal(types.includes('BlogPosting'), Boolean(page.article));
    assert.equal(types.includes('BreadcrumbList'), Boolean(page.crumbs?.length));
  } else {
    assert(!data, page.path);
  }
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
for (const path of [...assets, '/assets/owner-desk-920.webp', '/assets/timra-social.jpg', '/assets/timra-logo.png']) {
  const data = await stat(join(output, path));
  assert(data.isFile(), 'Missing internal destination ' + path);
}
for (const [path, limit] of [['/site.css', 7000], ['/assets/enquiry-brief.js', 3000]]) {
  assert(gzipSync(await read(path)).length < limit, path + ' exceeds gzip budget');
}
const robots = await read('/robots.txt');
const sitemap = await read('/sitemap.xml');
assert(robots.includes('User-agent: OAI-SearchBot'));
assert.equal(robots.includes('Sitemap:'), settings.indexable);
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]).sort();
const expectedUrls = settings.indexable ? routes.filter((page) => !page.noindex).map((page) => settings.origin + page.path).sort() : [];
assert.deepEqual(urls, expectedUrls);
console.log('PASS ' + routes.length + ' route, metadata, structured-data, link, indexability and resource checks; ' + urls.length + ' indexable sitemap entries.');
