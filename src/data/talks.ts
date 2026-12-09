import type { Localized } from '../i18n/types';

export interface Talk {
  title: Localized;
  kind: Localized;
  organization: Localized;
  topic: Localized;
  /** ISO date (YYYY-MM or YYYY-MM-DD). Leave undefined until known. */
  date?: string;
  href?: string;
  photo?: { src: string; alt: Localized; width: number; height: number };
}

export const talks: Talk[] = [
  {
    title: { en: 'SQL Injection Workshop', tr: 'SQL Injection Atölyesi' },
    kind: { en: 'Workshop', tr: 'Atölye' },
    date: '2026-12',
    organization: { en: 'HSD', tr: 'HSD' },
    topic: {
      en: 'Hands-on SQL injection lab with three guided challenges and a final CTF',
      tr: 'Üç rehberli görev ve final CTF içeren uygulamalı SQL injection laboratuvarı',
    },
    href: 'https://yasinkaratoprak.com/blog/tr-hsd-sqli-workshop-lab-writeup/',
  },
  {
    title: { en: 'IDOR Workshop', tr: 'IDOR Atölyesi' },
    kind: { en: 'Workshop', tr: 'Atölye' },
    date: '2026-04',
    organization: { en: 'Yaşar University Cybersecurity Society', tr: 'Yaşar Üniversitesi Siber Güvenlik Topluluğu' },
    topic: {
      en: 'Detection and analysis of IDOR vulnerabilities',
      tr: 'IDOR zafiyetlerinin tespiti ve analizi',
    },
  },
];
