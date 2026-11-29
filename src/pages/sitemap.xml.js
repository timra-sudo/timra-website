import { getAstroSettings } from '../lib/config.mjs';
import { sitemap } from '../lib/seo.mjs';

export function GET() {
  return new Response(sitemap(getAstroSettings()), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
