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
