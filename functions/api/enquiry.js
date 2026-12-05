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
  discoveryCall: 3,
};
const required = ['name', 'email', 'task'];
const maxBodyBytes = 16000;

function reply(request, status, accepted = false) {
  const headers = { 'Cache-Control': 'no-store' };
  if (request.headers.get('Accept')?.includes('text/html')) {
    const title = accepted ? 'Enquiry sent' : 'Enquiry could not be sent';
    const message = accepted
      ? 'Timra will reply by email.'
      : 'Go back to check your fields and try again.';
    return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | Timra</title><link rel="stylesheet" href="/site.css"><main class="section"><div class="container"><h1>${title}</h1><p>${message}</p><a href="/contact/#enquiry">Return to Timra contact</a></div></main></html>`, {
      status, headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' },
    });
  }
  return Response.json({ accepted }, { status, headers });
}

async function readBody(request, isJson) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  let bytes = 0;
  let text = '';
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        text += decoder.decode();
        return isJson ? JSON.parse(text) : Object.fromEntries(new URLSearchParams(text));
      }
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
  const respond = (status, accepted) => reply(request, status, accepted);
  if (request.method !== 'POST') return respond(405);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return respond(403);
  const type = request.headers.get('Content-Type')?.split(';')[0].trim();
  const isJson = type === 'application/json';
  if (!isJson && type !== 'application/x-www-form-urlencoded') return respond(415);

  const raw = await readBody(request, isJson);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.website !== '') return respond(422);
  const brief = {};
  for (const [key, max] of Object.entries(fieldLimits)) {
    const value = raw[key] ?? '';
    if (typeof value !== 'string' || value.length > max) return respond(422);
    brief[key] = value.trim();
  }
  if (brief.projectType && brief.projectType !== 'agency' && !Object.hasOwn(enquiryOptions, brief.projectType)) return respond(422);
  if (brief.discoveryCall && brief.discoveryCall !== 'yes') return respond(422);
  if (required.some((key) => !brief[key]) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(brief.email)) return respond(422);

  const delivery = emailDelivery(env, brief);
  if (!delivery) return respond(503);

  try {
    const response = await fetch(delivery.url, {
      method: 'POST',
      redirect: 'error',
      headers: { Authorization: 'Bearer ' + delivery.token, 'Content-Type': 'application/json' },
      body: JSON.stringify(delivery.body),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok && delivery.accepted(await response.json())) return respond(200, true);
  } catch {
    return respond(502);
  }
  return respond(502);
}

function emailDelivery(env, brief) {
  if (env.CF_EMAIL_SEND_TOKEN) {
    const account = env.CF_EMAIL_ACCOUNT_ID;
    const from = env.ENQUIRY_EMAIL_FROM;
    const to = env.ENQUIRY_EMAIL_TO;
    if (!/^[a-f0-9]{32}$/i.test(account ?? '') || !from || !to) return null;
    return {
      url: 'https://api.cloudflare.com/client/v4/accounts/' + account + '/email/sending/send',
      token: env.CF_EMAIL_SEND_TOKEN,
      body: {
        from,
        to: [to],
        subject: 'New Timra website enquiry',
        text: [
          'Name: ' + brief.name,
          'Work email: ' + brief.email,
          ...(brief.business ? ['Business: ' + brief.business] : []),
          ...(brief.projectType ? ['Package: ' + (enquiryOptions[brief.projectType] ?? brief.projectType)] : []),
          ...(brief.discoveryCall ? ['Requests a 20-minute discovery call'] : []),
          '',
          brief.task,
        ].join('\n'),
      },
      accepted: response => response?.success === true &&
        [response.result?.delivered, response.result?.queued].some(
          recipients => Array.isArray(recipients) && recipients.some(
            recipient => typeof recipient === 'string' && recipient.toLowerCase() === to.toLowerCase(),
          ),
        ),
    };
  }

  let destination;
  try {
    destination = new URL(env.ENQUIRY_WEBHOOK_URL);
  } catch {
    return null;
  }
  if (destination.protocol !== 'https:' || destination.username || destination.password || !env.ENQUIRY_WEBHOOK_TOKEN) return null;
  return {
    url: destination.href,
    token: env.ENQUIRY_WEBHOOK_TOKEN,
    body: brief,
    accepted: response => response?.accepted === true,
  };
}
