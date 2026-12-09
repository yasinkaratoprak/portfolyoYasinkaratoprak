/**
 * yasinkaratoprak.com — Worker in front of the static Astro build.
 *
 * Everything except /api/* is served straight from ./dist (see wrangler.jsonc).
 * POST /api/contact verifies Cloudflare Turnstile and forwards the message to
 * the inbox through the Email Routing send_email binding.
 * email() receives mail for contact@ (Email Routing rule -> this Worker) and
 * forwards it to the inbox. If a plain forward is rejected (typically Gmail
 * enforcing the sender domain's DMARC p=reject after forwarding broke its
 * DKIM signature), the message is re-sent from our own domain instead —
 * same subject, body and attachments, Reply-To set to the original sender.
 *
 * In both paths, if delivery to CONTACT_TO fails, the message goes to
 * CONTACT_FALLBACK instead. The sender never sees either address.
 *
 * Secrets (set with `wrangler secret put`, never committed):
 *   TURNSTILE_SECRET  Turnstile widget secret key
 *   CONTACT_TO        verified Email Routing destination address (primary)
 *   CONTACT_FALLBACK  verified Email Routing destination address (backup)
 */

import PostalMime from 'postal-mime';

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
    // Buffer first: the raw stream can be read only once, and the re-send
    // path below needs it after a failed forward.
    const raw = await new Response(message.raw).arrayBuffer();
    const errors = [];

    try {
      await message.forward(env.CONTACT_TO);
      return;
    } catch (err) {
      errors.push(`forward primary: ${err?.message}`);
    }

    let wrapped;
    try {
      wrapped = await rewrap(raw, message.from);
    } catch (err) {
      errors.push(`parse: ${err?.message}`);
    }

    const targets = [env.CONTACT_TO, env.CONTACT_FALLBACK].filter(Boolean);
    if (wrapped) {
      for (const to of targets) {
        try {
          await env.EMAIL.send({ ...wrapped, to });
          console.log('re-sent from own domain', JSON.stringify({ fallback: to !== env.CONTACT_TO, errors }));
          return;
        } catch (err) {
          errors.push(`resend ${to === env.CONTACT_TO ? 'primary' : 'fallback'}: ${err?.code} ${err?.message}`);
        }
      }
    }

    if (env.CONTACT_FALLBACK) {
      try {
        await message.forward(env.CONTACT_FALLBACK);
        console.log('forwarded to fallback', JSON.stringify({ errors }));
        return;
      } catch (err) {
        errors.push(`forward fallback: ${err?.message}`);
      }
    }

    // Nothing worked: fail so the sending server retries / bounces instead of
    // the mail silently disappearing.
    console.error('contact@ delivery failed', JSON.stringify(errors));
    throw new Error('delivery failed');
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

const MAX_ATTACHMENTS = 32;

/** Turn an inbound message into an EMAIL.send() payload sent from our own domain. */
async function rewrap(raw, envelopeFrom) {
  const mail = await PostalMime.parse(raw);
  const sender = mail.replyTo?.[0]?.address ? mail.replyTo[0] : mail.from?.address ? mail.from : { address: envelopeFrom, name: '' };
  const senderName = (mail.from?.name || sender.name || '').trim();
  const senderAddr = (mail.from?.address || sender.address || envelopeFrom).trim();
  const label = senderName ? `${senderName} <${senderAddr}>` : senderAddr;

  const files = (mail.attachments || []).slice(0, MAX_ATTACHMENTS).map((a, i) => {
    const out = {
      content: a.content,
      filename: a.filename || `attachment-${i + 1}`,
      type: a.mimeType || 'application/octet-stream',
      disposition: a.disposition === 'inline' && a.contentId ? 'inline' : 'attachment',
    };
    if (out.disposition === 'inline') out.contentId = a.contentId.replace(/^<|>$/g, '');
    return out;
  });
  const dropped = (mail.attachments?.length || 0) - files.length;

  const note = `Sent to contact@yasinkaratoprak.com by ${label}` + (dropped > 0 ? ` · ${dropped} attachment(s) not included` : '');
  const text = `${note}\n${'-'.repeat(40)}\n\n${mail.text || '(This message has no plain-text part; see the HTML version.)'}`;
  const banner = `<div style="font:12px/1.4 -apple-system,Segoe UI,sans-serif;color:#666;border-bottom:1px solid #ddd;padding:0 0 8px;margin:0 0 16px">${esc(note)}</div>`;
  const html = banner + (mail.html || `<div style="white-space:pre-wrap;font:14px/1.6 -apple-system,Segoe UI,sans-serif">${esc(mail.text || '')}</div>`);

  return {
    from: { email: 'contact@yasinkaratoprak.com', name: oneLine(`${senderName || senderAddr} via contact@`).slice(0, 100) },
    replyTo: { email: senderAddr, name: oneLine(senderName || senderAddr).slice(0, 100) },
    subject: oneLine(mail.subject || '(no subject)').slice(0, 900),
    text,
    html,
    ...(files.length ? { attachments: files } : {}),
  };
}
