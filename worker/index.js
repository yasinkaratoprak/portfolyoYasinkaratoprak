/**
 * yasinkaratoprak.com — Worker in front of the static Astro build.
 *
 * Everything except /api/* is served straight from ./dist (see wrangler.jsonc).
 * POST /api/contact verifies Cloudflare Turnstile and forwards the message to
 * the inbox through the Email Routing send_email binding.
 * email() receives mail for contact@ (Email Routing rule -> this Worker) and
 * forwards it to the inbox.
 *
 * In both paths, if delivery to CONTACT_TO fails, the message goes to
 * CONTACT_FALLBACK instead. The sender never sees either address.
 *
 * Secrets (set with `wrangler secret put`, never committed):
 *   TURNSTILE_SECRET  Turnstile widget secret key
 *   CONTACT_TO        verified Email Routing destination address (primary)
 *   CONTACT_FALLBACK  verified Email Routing destination address (backup)
 */

const FROM = { email: 'contact-form@yasinkaratoprak.com', name: 'yasinkaratoprak.com' };
const ALLOWED_ORIGINS = new Set(['https://yasinkaratoprak.com', 'https://www.yasinkaratoprak.com']);
const ALLOWED_HOSTNAMES = new Set(['yasinkaratoprak.com', 'www.yasinkaratoprak.com']);
const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 };
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return handleContact(request, env);
    }
    if (url.pathname.startsWith('/api/')) return new Response('Not Found', { status: 404 });
    return env.ASSETS.fetch(request);
  },

  async email(message, env) {
    try {
      await message.forward(env.CONTACT_TO);
    } catch (err) {
      console.error('forward to primary failed', err?.message);
      if (!env.CONTACT_FALLBACK) throw err;
      // If this also fails the error propagates and delivery fails visibly
      // (the sender's server gets an error) instead of the mail vanishing.
      await message.forward(env.CONTACT_FALLBACK);
      console.log('forwarded to fallback');
    }
  },
};

async function handleContact(request, env) {
  const wantsJson = (request.headers.get('Accept') || '').includes('application/json');
  let lang = 'en';

  const reply = (status, code) => {
    if (wantsJson) {
      return Response.json({ ok: status === 200, code }, { status, headers: { 'Cache-Control': 'no-store' } });
    }
    // No-JS fallback: back to the form with a status flag.
    const home = lang === 'tr' ? '/tr/' : '/';
    const qs = status === 200 ? 'sent=1' : `error=${encodeURIComponent(code)}`;
    return new Response(null, { status: 303, headers: { Location: `${home}?${qs}#contact`, 'Cache-Control': 'no-store' } });
  };

  const origin = request.headers.get('Origin');
  if (origin && !ALLOWED_ORIGINS.has(origin)) return reply(403, 'origin');

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(400, 'invalid');
  }
  const field = (k) => String(form.get(k) ?? '').trim();
  lang = field('lang') === 'tr' ? 'tr' : 'en';

  // Honeypot: bots fill every field. Pretend success so they learn nothing.
  if (field('_honey')) return reply(200, 'sent');

  const name = oneLine(field('name'));
  const email = field('email');
  const subject = oneLine(field('subject'));
  const message = field('message');

  if (!name || !email || !subject || !message) return reply(400, 'missing');
  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    subject.length > LIMITS.subject ||
    message.length > LIMITS.message ||
    !EMAIL_RE.test(email)
  ) {
    return reply(400, 'invalid');
  }

  const ip = request.headers.get('CF-Connecting-IP') || '';
  const token = field('cf-turnstile-response');
  if (!token || !(await verifyTurnstile(token, ip, env.TURNSTILE_SECRET))) return reply(403, 'captcha');

  const country = request.cf?.country || '?';
  const text = [
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Subject: ${subject}`,
    `Page:    ${lang === 'tr' ? '/tr/' : '/'} · Country: ${country}`,
    '',
    message,
  ].join('\n');
  const html = `<table style="font:14px/1.5 -apple-system,Segoe UI,sans-serif;border-collapse:collapse">
<tr><td style="color:#666;padding:2px 12px 2px 0">Name</td><td>${esc(name)}</td></tr>
<tr><td style="color:#666;padding:2px 12px 2px 0">Email</td><td><a href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
<tr><td style="color:#666;padding:2px 12px 2px 0">Subject</td><td>${esc(subject)}</td></tr>
<tr><td style="color:#666;padding:2px 12px 2px 0">Page</td><td>${lang === 'tr' ? '/tr/' : '/'} · ${esc(country)}</td></tr>
</table>
<hr style="border:0;border-top:1px solid #ddd;margin:16px 0">
<div style="font:14px/1.6 -apple-system,Segoe UI,sans-serif;white-space:pre-wrap">${esc(message)}</div>`;

  const mail = { from: FROM, replyTo: { email, name }, subject: `[Contact] ${subject}`, text, html };
  try {
    await env.EMAIL.send({ ...mail, to: env.CONTACT_TO });
  } catch (err) {
    console.error('contact send to primary failed', err?.code, err?.message);
    if (!env.CONTACT_FALLBACK) return reply(502, 'send');
    try {
      await env.EMAIL.send({ ...mail, to: env.CONTACT_FALLBACK });
      console.log('contact sent to fallback');
    } catch (err2) {
      console.error('contact send to fallback failed', err2?.code, err2?.message);
      return reply(502, 'send');
    }
  }
  return reply(200, 'sent');
}

async function verifyTurnstile(token, ip, secret) {
  if (!secret) return false;
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const out = await res.json();
    return out.success === true && ALLOWED_HOSTNAMES.has(out.hostname);
  } catch {
    return false;
  }
}

const oneLine = (s) => s.replace(/[\r\n\t]+/g, ' ').trim();

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
