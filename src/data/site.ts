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
  /** FormSubmit random endpoint — keeps the real address out of the page. */
  contactFormAction: 'https://formsubmit.co/82017c304a7e369e3c162073ba7c5587',
  blogUrl: 'https://blog.yasinkaratoprak.com',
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
  { label: 'Blog', href: 'https://blog.yasinkaratoprak.com', handle: 'blog.yasinkaratoprak.com', icon: 'blog' },
];
