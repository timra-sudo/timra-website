import { cp, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { join, dirname } from 'node:path';
import { routes, notFound } from '../src/lib/pages.mjs';
import { getSettings } from '../src/lib/config.mjs';
import { robots, sitemap } from '../src/lib/seo.mjs';
import { chromeStart, chromeEnd, htmlHead } from '../src/lib/html.mjs';

if (existsSync('.env')) loadEnvFile('.env');
const settings = getSettings(process.env);
const output = '.preview';
await mkdir(output, { recursive: true });
await cp('public', output, { recursive: true });
for (const page of [...routes, notFound]) {
  const filename = join(output, page === notFound ? '404.html' : join(page.path, 'index.html'));
  const html = '<!doctype html><html lang="en"><head>' + htmlHead(page, settings) + '</head><body>'
    + chromeStart(page, settings) + page.render(page, settings) + chromeEnd() + '</body></html>';
  await mkdir(dirname(filename), { recursive: true });
  await writeFile(filename, html);
}
await writeFile(join(output, 'robots.txt'), robots(settings));
await writeFile(join(output, 'sitemap.xml'), sitemap(settings));
console.log('Offline preview rendered ' + routes.length + ' routes and a 404 to ' + output + '. Production uses Astro and dist/.');
