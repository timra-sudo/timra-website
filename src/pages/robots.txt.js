import { getAstroSettings } from '../lib/config.mjs';
import { robots } from '../lib/seo.mjs';

export function GET() {
  return new Response(robots(getAstroSettings()), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
