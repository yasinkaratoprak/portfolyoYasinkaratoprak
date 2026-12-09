/**
 * The only client-side JavaScript on the site (progressive enhancement —
 * everything works without it):
 *  1. marks the nav link of the section in view
 *  2. closes the mobile menu after a link is chosen, on Escape, or on outside click
 *  3. sends the contact form in place (falls back to a normal POST + redirect)
 */

// 1. Active section ------------------------------------------------------------
const navs = [...document.querySelectorAll<HTMLElement>('[data-section-nav]')];
const ids = [
  ...new Set(
    navs.flatMap((nav) =>
      [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].map((a) => a.hash.slice(1)),
    ),
  ),
];
const sections = ids.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => !!s);

function markActive() {
  const line = window.innerHeight * 0.35;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let current: string | null = null;
  if (atBottom && sections.length) current = sections.reduce((a, b) => (a.offsetTop > b.offsetTop ? a : b)).id;
  else for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
  for (const nav of navs)
    for (const a of nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      if (a.hash.slice(1) === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
}

if (sections.length) {
  let ticking = false;
  addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        markActive();
        ticking = false;
      });
    },
    { passive: true },
  );
  addEventListener('resize', markActive, { passive: true });
  markActive();
}

// 2. Mobile menu ---------------------------------------------------------------
const menu = document.querySelector<HTMLDetailsElement>('[data-mobile-menu]');
if (menu) {
  const close = (focusSummary = false) => {
    if (!menu.open) return;
    menu.open = false;
    if (focusSummary) menu.querySelector('summary')?.focus();
  };
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close(true);
  });
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target as Node)) close();
  });
}

// 3. Contact form -------------------------------------------------------------
const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
const formStatus = document.getElementById('form-status');

type TurnstileApi = { reset: (el?: string | HTMLElement) => void };
const turnstileApi = () => (window as unknown as { turnstile?: TurnstileApi }).turnstile;

function showStatus(text: string, state: 'ok' | 'error' | 'busy') {
  if (!formStatus) return;
  formStatus.textContent = text;
  formStatus.dataset.state = state;
  formStatus.hidden = false;
}

if (form && formStatus) {
  const msg = form.dataset;
  const codeMessage = (code: string | null) =>
    code === 'captcha' ? msg.msgCaptcha : code === 'invalid' || code === 'missing' ? msg.msgInvalid : msg.msgError;

  // Result of the no-JS fallback redirect (?sent=1 / ?error=code).
  const params = new URLSearchParams(location.search);
  if (params.has('sent') || params.has('error')) {
    if (params.has('sent')) showStatus(msg.msgSent ?? '', 'ok');
    else showStatus(codeMessage(params.get('error')) ?? '', 'error');
    history.replaceState(null, '', location.pathname + '#contact');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (!String(data.get('cf-turnstile-response') ?? '')) {
      showStatus(msg.msgCaptcha ?? '', 'error');
      return;
    }
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (button) button.disabled = true;
    showStatus(msg.msgSending ?? '', 'busy');
    try {
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string };
      if (res.ok && out.ok) {
        form.reset();
        showStatus(msg.msgSent ?? '', 'ok');
        // site-analytics hedefi (script henüz yüklenmediyse kuyruğa al)
        const w = window as unknown as { vtrack?: (n: string) => void; __vq?: string[] };
        if (w.vtrack) w.vtrack('İletişim formu gönderildi'); else (w.__vq ||= []).push('İletişim formu gönderildi');
      } else {
        showStatus(codeMessage(out.code ?? null) ?? '', 'error');
      }
    } catch {
      showStatus(msg.msgError ?? '', 'error');
    } finally {
      if (button) button.disabled = false;
      turnstileApi()?.reset();
    }
  });
}
