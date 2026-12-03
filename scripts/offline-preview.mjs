import { cp, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { join, dirname } from 'node:path';
import { routes, notFound } from '../src/lib/pages.mjs';
import { getSettings } from '../src/lib/config.mjs';
import { robots, sitemap } from '../src/lib/seo.mjs';
import { chromeStart, chromeEnd, htmlHead } from '../src/lib/html.mjs';
import { GET as guideCover } from '../src/pages/assets/timra-ai-video-editing-guide.webp.js';
import { getStaticPaths, GET as exampleImage } from '../src/pages/assets/[example].webp.js';

if (existsSync('.env')) loadEnvFile('.env');
const settings = getSettings(process.env);
const output = '.preview';
await mkdir(output, { recursive: true });
await cp('public', output, { recursive: true });
await writeFile(join(output, 'assets', 'timra-ai-video-editing-guide.webp'), Buffer.from(await guideCover().arrayBuffer()));
for (const { params, props } of getStaticPaths()) {
  const image = exampleImage({ props });
  await writeFile(join(output, 'assets', params.example + '.webp'), Buffer.from(await image.arrayBuffer()));
}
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
