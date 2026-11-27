/**
 * The only client-side JavaScript on the site (progressive enhancement —
 * everything works without it):
 *  1. marks the nav link of the section in view
 *  2. closes the mobile menu after a link is chosen, on Escape, or on outside click
 *  3. shows the "message sent" notice after the FormSubmit redirect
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

// 3. Contact form notice -------------------------------------------------------
if (new URLSearchParams(location.search).has('sent')) {
  const status = document.getElementById('form-status');
  if (status) status.hidden = false;
  history.replaceState(null, '', location.pathname + '#contact');
}
