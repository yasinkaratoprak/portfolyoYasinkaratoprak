import type { Localized } from '../i18n/types';

export const site = {
  name: 'Yasin Karatoprak',
  logotype: 'yk.',
  url: 'https://yasinkaratoprak.com',
  role: {
    en: 'Computer Engineering student · Offensive Security',
    tr: 'Bilgisayar Mühendisliği öğrencisi · Ofansif Güvenlik',
  } satisfies Localized,
  university: { en: 'Yaşar University', tr: 'Yaşar Üniversitesi' } satisfies Localized,
  /** Handled by worker/index.js (Turnstile check + Email Routing). */
  contactFormAction: '/api/contact',
  /** Public Turnstile site key for the contact form (the secret lives in the Worker). */
  turnstileSiteKey: '0x4AAAAAAGnSssZP8ktlb8gx',
  contactEmail: 'contact@yasinkaratoprak.com',
  blogUrl: 'https://yasinkaratoprak.com/blog',
};

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'blog';
}

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/yasinkaratoprak', handle: 'yasinkaratoprak', icon: 'github' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yasin-karatoprak',
    handle: 'yasin-karatoprak',
    icon: 'linkedin',
  },
  { label: 'Blog', href: 'https://yasinkaratoprak.com/blog', handle: 'yasinkaratoprak.com/blog', icon: 'blog' },
];
