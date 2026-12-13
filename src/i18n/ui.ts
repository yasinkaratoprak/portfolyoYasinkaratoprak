import type { Lang } from './types';

const en = {
  'meta.title': 'Yasin Karatoprak — Computer Engineering & Offensive Security',
  'meta.description':
    'Computer Engineering student focused on offensive security: web application security, penetration testing, security research, and security tool development.',
  'meta.locale': 'en_US',

  'nav.label': 'Main',
  'nav.menu': 'Menu',
  'nav.about': 'About',
  'nav.projects': 'Projects',
  'nav.talks': 'Talks',
  'nav.credentials': 'Credentials',
  'nav.contact': 'Contact',
  'nav.switch': 'Türkçe',
  'nav.switchLabel': 'Bu sayfayı Türkçe görüntüle',
  'skip': 'Skip to content',

  'hero.label': 'Computer Engineering / Offensive Security',
  'hero.statement': 'Exploring how systems work, break, and can be made more secure.',
  'hero.intro':
    'I’m a Computer Engineering student at Yaşar University and have been working on computer security since high school. My focus is web application security and penetration testing, with a growing interest in network and AI security. I build open-source security tools and write about what I learn.',
  'hero.cta': 'Explore my work',

  'work.label': 'Selected work',
  'work.title': 'Tools and projects',
  'work.intro': 'Open-source tools I build and maintain.',


  'creds.label': 'Credentials',
  'creds.title': 'Certifications',
  'creds.issued': 'Issued',
  'creds.verify': 'Verify credential',

  'talks.label': 'Talks & workshops',
  'talks.title': 'Talks and workshops',

  'about.label': 'About',
  'about.title': 'Background',
  'about.p1':
    'I’m a Computer Engineering student at Yaşar University. I started with computer security in high school, and it has been the common thread in what I’ve learned and built since.',
  'about.p2':
    'My work centers on offensive security — web application security, penetration testing, and security research — and I also follow network and AI security closely. I hold the eJPT and keep building deeper expertise through labs, research, and practice.',
  'about.p3':
    'I also write software. I enjoy building tools that make security testing more precise, publish them as open source, and write about what I learn along the way.',
  'about.uni': 'University',
  'about.uniValue': 'Yaşar University — Computer Engineering',
  'about.focus': 'Focus',
  'about.focusValue': 'Web application security · Penetration testing',
  'about.interests': 'Also interested in',
  'about.interestsValue': 'Network security · AI security',
  'about.creds': 'Certification',

  'contact.label': 'Contact',
  'contact.title': 'Get in touch',
  'contact.intro':
    'Questions, collaboration ideas, or anything security-related — send a message and I’ll get back to you.',
  'contact.elsewhere': 'Elsewhere',
  'form.name': 'Name',
  'form.namePh': 'Your name',
  'form.email': 'Email',
  'form.emailPh': 'you@example.com',
  'form.subject': 'Subject',
  'form.subjectPh': 'What is this about?',
  'form.message': 'Message',
  'form.messagePh': 'Write your message…',
  'form.send': 'Send message',
  'form.sent': 'Your message has been sent. Thanks — I’ll get back to you soon.',
  'form.sending': 'Sending…',
  'form.errCaptcha': 'Verification didn’t complete. Please wait a moment and try again.',
  'form.errInvalid': 'Please check the fields and try again.',
  'form.errSend': 'Something went wrong and the message wasn’t sent. Please try again, or email me directly.',
  'form.note': 'Protected by Cloudflare Turnstile. Your address is only used to reply.',
  'form.direct': 'Prefer email?',

  'footer.top': 'Back to top',
  'footer.social': 'Social',

  'notFound.title': 'Page not found',
  'notFound.text': 'The page you are looking for doesn’t exist or has been moved.',
  'notFound.home': 'Back to home',

};

export type UIKey = keyof typeof en;

const tr: Record<UIKey, string> = {
  'meta.title': 'Yasin Karatoprak — Bilgisayar Mühendisliği & Ofansif Güvenlik',
  'meta.description':
    'Ofansif güvenliğe odaklanan Bilgisayar Mühendisliği öğrencisi: web uygulama güvenliği, sızma testi, güvenlik araştırması ve güvenlik aracı geliştirme.',
  'meta.locale': 'tr_TR',

  'nav.label': 'Ana menü',
  'nav.menu': 'Menü',
  'nav.about': 'Hakkımda',
  'nav.projects': 'Projeler',
  'nav.talks': 'Sunumlar',
  'nav.credentials': 'Sertifikalar',
  'nav.contact': 'İletişim',
  'nav.switch': 'English',
  'nav.switchLabel': 'View this page in English',
  'skip': 'İçeriğe geç',

  'hero.label': 'Bilgisayar Mühendisliği / Ofansif Güvenlik',
  'hero.statement': 'Sistemlerin nasıl çalıştığını, nasıl kırıldığını ve nasıl daha güvenli hâle getirilebileceğini keşfediyorum.',
  'hero.intro':
    'Yaşar Üniversitesi’nde Bilgisayar Mühendisliği öğrencisiyim ve lise yıllarımdan beri bilgisayar güvenliğiyle uğraşıyorum. Odağım web uygulama güvenliği ve sızma testi; ağ ve yapay zeka güvenliğine de giderek daha çok ilgi duyuyorum. Açık kaynak güvenlik araçları geliştiriyor, öğrendiklerimi yazıya döküyorum.',
  'hero.cta': 'Çalışmalarıma göz at',

  'work.label': 'Seçili işler',
  'work.title': 'Araçlar ve projeler',
  'work.intro': 'Geliştirdiğim ve sürdürdüğüm açık kaynak araçlar.',


  'creds.label': 'Sertifikalar',
  'creds.title': 'Sertifikalar',
  'creds.issued': 'Veriliş',
  'creds.verify': 'Sertifikayı doğrula',

  'talks.label': 'Sunumlar & atölyeler',
  'talks.title': 'Sunumlar ve atölyeler',

  'about.label': 'Hakkımda',
  'about.title': 'Özgeçmiş',
  'about.p1':
    'Yaşar Üniversitesi’nde Bilgisayar Mühendisliği öğrencisiyim. Bilgisayar güvenliğine lise yıllarımda başladım; o günden beri öğrendiğim ve geliştirdiğim her şeyin ortak noktası bu oldu.',
  'about.p2':
    'Çalışmalarımın merkezinde ofansif güvenlik var — web uygulama güvenliği, sızma testi ve güvenlik araştırması — ağ ve yapay zeka güvenliğini de yakından takip ediyorum. eJPT sertifikam var; lablar, araştırma ve pratikle uzmanlığımı derinleştirmeye devam ediyorum.',
  'about.p3':
    'Aynı zamanda yazılım geliştiriyorum. Güvenlik testlerini daha isabetli hâle getiren araçlar yazmayı seviyorum; bunları açık kaynak olarak yayımlıyor ve öğrendiklerimi yazıya döküyorum.',
  'about.uni': 'Üniversite',
  'about.uniValue': 'Yaşar Üniversitesi — Bilgisayar Mühendisliği',
  'about.focus': 'Odak',
  'about.focusValue': 'Web uygulama güvenliği · Sızma testi',
  'about.interests': 'İlgi alanları',
  'about.interestsValue': 'Ağ güvenliği · Yapay zeka güvenliği',
  'about.creds': 'Sertifika',

  'contact.label': 'İletişim',
  'contact.title': 'İletişime geçin',
  'contact.intro':
    'Sorularınız, iş birliği fikirleriniz veya güvenlikle ilgili her konu için mesaj gönderebilirsiniz; en kısa sürede dönüş yaparım.',
  'contact.elsewhere': 'Diğer kanallar',
  'form.name': 'İsim',
  'form.namePh': 'Adınız Soyadınız',
  'form.email': 'E-posta',
  'form.emailPh': 'siz@ornek.com',
  'form.subject': 'Konu',
  'form.subjectPh': 'Konu nedir?',
  'form.message': 'Mesaj',
  'form.messagePh': 'Mesajınızı yazın…',
  'form.send': 'Mesaj gönder',
  'form.sent': 'Mesajınız gönderildi. En kısa sürede dönüş yapacağım.',
  'form.sending': 'Gönderiliyor…',
  'form.errCaptcha': 'Doğrulama tamamlanamadı. Lütfen biraz bekleyip tekrar deneyin.',
  'form.errInvalid': 'Lütfen alanları kontrol edip tekrar deneyin.',
  'form.errSend': 'Bir sorun oluştu ve mesaj gönderilemedi. Lütfen tekrar deneyin ya da doğrudan e-posta gönderin.',
  'form.note': 'Cloudflare Turnstile ile korunur. Adresiniz yalnızca yanıt vermek için kullanılır.',
  'form.direct': 'E-posta mı tercih edersiniz?',

  'footer.top': 'Başa dön',
  'footer.social': 'Sosyal',

  'notFound.title': 'Sayfa bulunamadı',
  'notFound.text': 'Aradığınız sayfa bulunamadı veya taşınmış olabilir.',
  'notFound.home': 'Ana sayfaya dön',

};

const dict: Record<Lang, Record<UIKey, string>> = { en, tr };

export const useTranslations = (lang: Lang) => (key: UIKey) => dict[lang][key];


/** "2026-10-22" → "Oct 2026" / "Eki 2026"; "2026-10" → same. */
export function formatDate(value: string | Date, lang: Lang, withDay = false): string {
  const d = typeof value === 'string' ? new Date(value.length === 7 ? `${value}-01` : value) : value;
  return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    ...(withDay ? { day: 'numeric' } : {}),
    timeZone: 'UTC',
  }).format(d);
}
