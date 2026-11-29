import { defineConfig } from 'astro/config';
import { loadEnvFile } from 'node:process';
import { existsSync } from 'node:fs';
import { getSettings } from './src/lib/config.mjs';

if (existsSync('.env')) loadEnvFile('.env');
const settings = getSettings(process.env);

export default defineConfig({
  site: settings.origin,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: { format: 'directory' },
  vite: { define: { __TIMRA_SETTINGS__: JSON.stringify(settings) } },
});
