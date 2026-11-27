import type { Localized } from '../i18n/types';

export interface Certification {
  /** Short name, e.g. "eJPT". */
  name: string;
  /** Full official title. */
  title: string;
  issuer: string;
  /** ISO date (YYYY-MM or YYYY-MM-DD). Leave undefined until known. */
  issued?: string;
  verifyUrl?: string;
  /** Official badge, path inside /public. */
  badge?: { src: string; width: number; height: number };
  /**
   * Only "earned" entries are rendered. Keep planned ones (BSCP, OSCP, …)
   * here as "planned" so they appear the moment you flip the status.
   */
  status: 'earned' | 'planned';
  note?: Localized;
}

export const certifications: Certification[] = [
  {
    name: 'eJPT',
    title: 'eLearnSecurity Junior Penetration Tester (v2)',
    issuer: 'INE Security',
    issued: '2026-11',
    verifyUrl: 'https://certs.ine.com/576ed399-4b61-49e6-8e04-3493c91d7d82',
    badge: { src: '/badges/ejpt.webp', width: 118, height: 144 },
    status: 'earned',
  },
];
