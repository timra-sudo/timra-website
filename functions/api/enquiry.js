import { enquiryOptions } from '../../src/lib/enquiry-options.mjs';

const fieldLimits = {
  projectType: 20,
  software: 160,
  platform: 100,
  assistantType: 100,
  editors: 10,
  brands: 10,
  name: 100,
  email: 254,
  business: 150,
  businessWebsite: 250,
  monthlyOutput: 100,
  task: 1200,
  industry: 100,
  budget: 80,
  context: 800,
};
const required = ['name', 'email', 'business', 'task'];
const maxBodyBytes = 16000;

function reply(status, accepted = false) {
  return Response.json({ accepted }, { status, headers: { 'Cache-Control': 'no-store' } });
}

async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  let bytes = 0;
  let text = '';
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
  } catch {
    return null;
  }
}

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') return reply(405);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply(403);
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') return reply(415);

  const raw = await readBody(request);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.website !== '') return reply(422);
  const brief = {};
  for (const [key, max] of Object.entries(fieldLimits)) {
    const value = raw[key] ?? '';
    if (typeof value !== 'string' || value.length > max) return reply(422);
    brief[key] = value.trim();
  }
  if (brief.projectType && brief.projectType !== 'agency' && !Object.hasOwn(enquiryOptions, brief.projectType)) return reply(422);
  if (brief.projectType === 'assistant-starter' && (!brief.platform || !brief.assistantType)) return reply(422);
  if (required.some((key) => !brief[key]) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(brief.email)) return reply(422);

  let destination;
  try {
    destination = new URL(env.ENQUIRY_WEBHOOK_URL);
  } catch {
    return reply(503);
  }
  if (destination.protocol !== 'https:' || destination.username || destination.password || !env.ENQUIRY_WEBHOOK_TOKEN) return reply(503);

  try {
    const response = await fetch(destination.href, {
      method: 'POST',
      redirect: 'error',
      headers: { 'Authorization': 'Bearer ' + env.ENQUIRY_WEBHOOK_TOKEN, 'Content-Type': 'application/json' },
      body: JSON.stringify(brief),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok && (await response.json()).accepted === true) return reply(200, true);
  } catch {
    return reply(502);
  }
  return reply(502);
}
