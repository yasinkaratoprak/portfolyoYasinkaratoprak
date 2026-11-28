import type { Localized } from '../i18n/types';

export interface Project {
  name: string;
  /** Short category label shown above the name. */
  category: Localized;
  description: Localized;
  stack: string[];
  /** Main link for the card (repository or live site). */
  href: string;
}

/** Projects shown in "Selected work", in display order. */
export const projects: Project[] = [
  {
    name: 'Harpoon',
    category: { en: 'Web pentesting proxy', tr: 'Web pentest proxy’si' },
    description: {
      en: 'Local-first intercepting proxy for authorized web testing — intercepts, modifies, replays, and fuzzes HTTP/1.1, HTTP/2, and WebSocket traffic through its own CA.',
      tr: 'Yetkili web testleri için yerelde çalışan araya giren proxy — HTTP/1.1, HTTP/2 ve WebSocket trafiğini kendi CA’sıyla yakalar, değiştirir, tekrar gönderir ve fuzz’lar.',
    },
    stack: ['Java 25', 'JavaFX', 'Netty', 'SQLite'],
    href: 'https://github.com/yasinkaratoprak/harpoon',
  },
  {
    name: 'CsrfPoCEngine',
    category: { en: 'Burp Suite extension', tr: 'Burp Suite eklentisi' },
    description: {
      en: 'Turns a request from Burp’s HTTP history into a ready-to-use CSRF proof of concept — urlencoded, text/plain JSON, and multipart.',
      tr: 'Burp’ün HTTP geçmişindeki bir isteği kullanıma hazır bir CSRF PoC’sine dönüştürür — urlencoded, text/plain JSON ve multipart.',
    },
    stack: ['Java', 'Burp Suite', 'Montoya API'],
    href: 'https://github.com/yasinkaratoprak/CsrfPoCEngine',
  },
  {
    name: 'VulnShopping',
    category: { en: 'Vulnerable training lab', tr: 'Zafiyetli eğitim labı' },
    description: {
      en: 'A deliberately vulnerable PHP e-commerce app with realistic shopping flows — for AppSec workshops, vulnerability reproduction, and secure coding practice.',
      tr: 'Gerçekçi alışveriş akışlarına sahip, kasıtlı olarak zafiyetli bir PHP e-ticaret uygulaması — AppSec atölyeleri, zafiyet reprodüksiyonu ve güvenli kodlama pratiği için.',
    },
    stack: ['PHP', 'MySQL'],
    href: 'https://github.com/yasinkaratoprak/vulnShopping',
  },
  {
    name: 'limitbar',
    category: { en: 'CLI tool', tr: 'CLI aracı' },
    description: {
      en: 'Shows session and weekly AI usage limits for Codex, Claude, Antigravity, and Gemini in one terminal command, reusing the sign-ins already on the machine.',
      tr: 'Codex, Claude, Antigravity ve Gemini için oturum ve haftalık kullanım limitlerini tek bir terminal komutuyla gösterir; makinedeki mevcut oturumları kullanır.',
    },
    stack: ['Rust', 'Linux', 'macOS'],
    href: 'https://github.com/yasinkaratoprak/limitbar',
  },
  {
    name: 'Repoverse',
    category: { en: 'Web tool', tr: 'Web aracı' },
    description: {
      en: 'Generates a setup script for a fresh machine — pick your tools and get install commands for apt, pacman, yay, brew, and more.',
      tr: 'Yeni bir makine için kurulum betiği üretir — araçlarını seç, apt, pacman, yay, brew ve diğerleri için kurulum komutlarını al.',
    },
    stack: ['Linux', 'macOS', 'Windows'],
    href: 'https://repoverse.yasinkaratoprak.com/',
  },
];
