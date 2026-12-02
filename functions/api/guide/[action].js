const orderPage = '/learn/ai-video-editing-blueprint/';
const downloadPage = orderPage + 'download/';
const guideFile = 'Timra_AI_Video_Editing_Guide_Personalized.pdf';
const price = '15.00';
const currency = 'USD';
const sku = 'timra-editing-guide';
const paypalStatus = new Set(['APPROVED', 'COMPLETED']);
const orderPattern = /^[A-Z0-9]{10,32}$/;
const encoder = new TextEncoder();
const sessionName = '__Host-timra-guide';

function redirect(location, headers = {}) {
  return new Response(null, { status: 303, headers: { Location: location, 'Cache-Control': 'no-store', ...headers } });
}

function message(body, status) {
  return new Response(body, { status, headers: {
    'Cache-Control': 'no-store',
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  } });
}

function unavailable() {
  return message('Checkout is temporarily unavailable. Please return to the guide and try again later.', 503);
}

function settings(env) {
  if (!env.PAYPAL_CLIENT_ID || !env.PAYPAL_CLIENT_SECRET || !env.GUIDE_SESSION_SECRET || !env.GUIDE_FILES) return null;
  if (!['live', 'sandbox'].includes(env.PAYPAL_MODE)) return null;

  return {
    env,
    api: env.PAYPAL_MODE === 'sandbox' ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com',
    approvalHost: env.PAYPAL_MODE === 'sandbox' ? 'www.sandbox.paypal.com' : 'www.paypal.com',
  };
}

async function sessionKey(secret) {
  return crypto.subtle.importKey('raw', encoder.encode(secret), {name: 'HMAC', hash: 'SHA-256'}, false, ['sign','verify']);
}

function encodeHex(buffer) {
  return [...new Uint8Array(buffer)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

async function signedSession(config, orderId, kind, seconds) {
  const expires = Math.floor(Date.now() / 1000) + seconds;
  const payload = [kind, orderId, expires].join('.');
  const key = await sessionKey(config.env.GUIDE_SESSION_SECRET);
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return `${sessionName}=${payload}.${encodeHex(signature)}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${seconds}`;
}

async function readSession(config, request) {
  const cookie = request.headers.get('Cookie')?.split(';').map(item => item.trim())
    .find(item => item.startsWith(sessionName + '='));
  const parts = cookie?.slice(sessionName.length + 1).split('.');
  if (parts?.length !== 4) return null;

  const [kind, orderId, expires, signature] = parts;
  if (!['order','paid'].includes(kind) || !orderPattern.test(orderId) ||
      !/^\d{10}$/.test(expires) || Number(expires) <= Date.now() / 1000 ||
      !/^[a-f0-9]{64}$/.test(signature)) return null;

  const expected = new Uint8Array(signature.match(/../g).map(byte => parseInt(byte, 16)));
  const key = await sessionKey(config.env.GUIDE_SESSION_SECRET);
  const valid = await crypto.subtle.verify('HMAC', key, expected, encoder.encode(parts.slice(0, 3).join('.')));
  return valid ? {kind, orderId} : null;
}

async function accessToken(config) {
  const credentials = btoa(config.env.PAYPAL_CLIENT_ID + ':' + config.env.PAYPAL_CLIENT_SECRET);
  const response = await fetch(config.api + '/v1/oauth2/token', {
    method: 'POST',
    headers: { Authorization: 'Basic ' + credentials, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials',
  });
  if (!response.ok) throw new Error('PayPal authentication failed');
  return (await response.json()).access_token;
}

async function orderRequest(config, token, path = '', {method = 'GET', body, requestId} = {}) {
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (requestId) headers['PayPal-Request-Id'] = requestId;
  const response = await fetch(config.api + '/v2/checkout/orders' + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return {ok: response.ok, order: await response.json()};
}

function guideUnit(order) {
  if (order.intent !== 'CAPTURE' || order.purchase_units?.length !== 1) return null;
  const unit = order.purchase_units[0];
  if (unit.reference_id !== sku || unit.amount?.currency_code !== currency || unit.amount?.value !== price) return null;
  return unit;
}

function isPaid(order) {
  const captures = guideUnit(order)?.payments?.captures;
  return order.status === 'COMPLETED' && captures?.length === 1 &&
    captures[0].status === 'COMPLETED' && captures[0].amount?.currency_code === currency &&
    captures[0].amount?.value === price;
}

async function storedGuide(config) {
  const encoded = await config.env.GUIDE_FILES.get(guideFile);
  return typeof encoded === 'string' && encoded.startsWith('JVBERi0') ? encoded : null;
}

async function start(config, request, url) {
  if (request.headers.get('Origin') !== url.origin) return message('Open checkout from the Timra guide page.', 403);
  let method = null;
  if (request.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded')) {
    method = (await request.formData()).get('method');
  }
  if (method !== null && method !== 'paypal' && method !== 'card') return message('Choose a payment option on the guide page.', 400);
  const landingPage = { paypal: 'LOGIN', card: 'GUEST_CHECKOUT' };
  if (!await storedGuide(config)) return unavailable();
  const token = await accessToken(config);
  const {ok, order} = await orderRequest(config, token, '', {
    method: 'POST',
    requestId: crypto.randomUUID(),
    body: {
      intent: 'CAPTURE',
      purchase_units: [{
        reference_id: sku,
        description: 'Timra AI Video Editing Guide (digital PDF)',
        amount: { currency_code: currency, value: price, breakdown: { item_total: { currency_code: currency, value: price } } },
        items: [{
          name: 'Timra AI Video Editing Guide',
          sku,
          category: 'DIGITAL_GOODS',
          quantity: '1',
          unit_amount: { currency_code: currency, value: price },
          image_url: 'https://pics.paypal.com/00/p/ZTIyMTU1MTQtZWMzNi00MTc3LWFjZmMtMzNkYzczZjMzNzFi/image_12.PNG',
          url: url.origin + orderPage,
        }],
      }],
      payment_source: { paypal: { experience_context: {
        brand_name: 'Timra',
        landing_page: landingPage[method] ?? 'NO_PREFERENCE',
        shipping_preference: 'NO_SHIPPING',
        user_action: 'PAY_NOW',
        return_url: url.origin + '/api/guide/return',
        cancel_url: url.origin + orderPage,
      } } },
    },
  });
  if (!ok || !orderPattern.test(order.id ?? '')) return unavailable();
  const approval = order.links?.find(link => link.rel === 'payer-action' || link.rel === 'approve')?.href;
  if (!approval) return unavailable();

  const destination = new URL(approval);
  if (destination.protocol !== 'https:' || destination.host !== config.approvalHost || destination.username || destination.password) return unavailable();

  return redirect(destination.href, { 'Set-Cookie': await signedSession(config, order.id, 'order', 3600) });
}

async function finish(config, request, url) {
  const session = await readSession(config, request);
  if (!session || session.orderId !== url.searchParams.get('token')) return redirect(downloadPage);

  const token = await accessToken(config);
  const path = '/' + session.orderId;
  const lookup = await orderRequest(config, token, path);
  if (!lookup.ok || !guideUnit(lookup.order) || !paypalStatus.has(lookup.order.status)) return redirect(downloadPage);
  let order = lookup.order;

  if (order.status === 'APPROVED') {
    const capture = await orderRequest(config, token, path + '/capture', {
      method: 'POST',
      body: {},
      requestId: 'timra-' + session.orderId,
    });
    if (!capture.ok || !isPaid(capture.order)) {
      const refreshed = await orderRequest(config, token, path);
      order = refreshed.order;
    } else {
      order = capture.order;
    }
  }

  if (!isPaid(order)) return redirect(downloadPage);
  return redirect(downloadPage, { 'Set-Cookie': await signedSession(config, session.orderId, 'paid', 86400) });
}

async function file(config, request) {
  const session = await readSession(config, request);
  if (session?.kind !== 'paid') return message('Download unavailable. Finish checkout and return in the same browser.', 403);

  const token = await accessToken(config);
  const lookup = await orderRequest(config, token, '/' + session.orderId);
  if (!lookup.ok || !isPaid(lookup.order)) return message('This payment could not be verified.', 403);

  const encoded = await storedGuide(config);
  if (!encoded) return unavailable();

  const pdf = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
  return new Response(pdf, { headers: {
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'attachment; filename="Timra-AI-Video-Editing-Guide.pdf"',
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
  } });
}

export async function onRequest({request, env, params}) {
  const config = settings(env);
  if (!config) return unavailable();

  const url = new URL(request.url);
  try {
    if (params.action === 'start' && request.method === 'POST') return await start(config, request, url);
    if (params.action === 'return' && request.method === 'GET') return await finish(config, request, url);
    if (params.action === 'file' && request.method === 'GET') return await file(config, request);
    return message('Not found.', 404);
  } catch {
    return unavailable();
  }
}
