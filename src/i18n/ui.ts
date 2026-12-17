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
    'I’m a Computer Engineering student at Yaşar University, focused on web application security and penetration testing. I’m currently looking for a red team / offensive security internship.',
  'hero.cta': 'Explore my work',

  'work.label': 'Selected work',
  'work.title': 'Tools and projects',
  'work.intro': 'Open-source tools I’ve built.',


  'creds.label': 'Credentials',
  'creds.title': 'Certifications',
  'creds.issued': 'Issued',
  'creds.verify': 'Verify credential',

  'talks.label': 'Talks',
  'talks.title': 'Talks',

  'about.label': 'About',
  'about.title': 'Background',
  'about.p1':
    'I started with computer security in high school, and it has been the common thread in what I’ve learned and built since. I hold the eJPT and keep practicing through labs and my own research.',
  'about.p2':
    'I enjoy building the tools I need for testing. Harpoon, a web pentesting proxy, and CsrfPoCEngine, a Burp Suite extension, both came out of that, and I publish them as open source. I also write about what I learn on my blog.',
  'about.p3':
    'I’m looking for a red team or offensive security internship where I can work on real assessments and learn from experienced testers. I have also recently started exploring AI/ML security.',
  'about.uni': 'University',
  'about.uniValue': 'Yaşar University — Computer Engineering',
  'about.focus': 'Focus',
  'about.focusValue': 'Web application security · Penetration testing',
  'about.interests': 'Also interested in',
  'about.interestsValue': 'AI/ML security',
  'about.creds': 'Certification',

  'contact.label': 'Contact',
  'contact.title': 'Get in touch',
  'contact.intro':
    'Questions, collaboration ideas, or anything security-related — send a message and I’ll get back to you. I’m currently open to red team / offensive security internships.',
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
    'Yaşar Üniversitesi’nde Bilgisayar Mühendisliği öğrencisiyim; odağım web uygulama güvenliği ve sızma testi. Şu anda red team / ofansif güvenlik alanında staj arıyorum.',
  'hero.cta': 'Çalışmalarıma göz at',

  'work.label': 'Seçili işler',
  'work.title': 'Araçlar ve projeler',
  'work.intro': 'Geliştirdiğim açık kaynak araçlar.',


  'creds.label': 'Sertifikalar',
  'creds.title': 'Sertifikalar',
  'creds.issued': 'Alınma tarihi',
  'creds.verify': 'Sertifikayı doğrula',

  'talks.label': 'Sunumlar',
  'talks.title': 'Sunumlar',

  'about.label': 'Hakkımda',
  'about.title': 'Kısaca ben',
  'about.p1':
    'Bilgisayar güvenliğine lise yıllarımda başladım; o günden beri öğrendiğim ve geliştirdiğim her şeyin ortak noktası bu oldu. eJPT sertifikam var; lablar ve kendi araştırmalarımla pratik yapmaya devam ediyorum.',
  'about.p2':
    'Test ederken ihtiyaç duyduğum araçları kendim yazmayı seviyorum. Web pentest proxy’si Harpoon ve Burp Suite eklentisi CsrfPoCEngine bu şekilde ortaya çıktı; ikisini de açık kaynak olarak yayımlıyorum. Öğrendiklerimi de blogumda yazıya döküyorum.',
  'about.p3':
    'Gerçek testlerde çalışabileceğim ve deneyimli pentester’lardan öğrenebileceğim bir red team / ofansif güvenlik stajı arıyorum. Son dönemde AI/ML güvenliğini de keşfetmeye başladım.',
  'about.uni': 'Üniversite',
  'about.uniValue': 'Yaşar Üniversitesi — Bilgisayar Mühendisliği',
  'about.focus': 'Odak',
  'about.focusValue': 'Web uygulama güvenliği · Sızma testi',
  'about.interests': 'Ayrıca ilgilendiğim',
  'about.interestsValue': 'AI/ML güvenliği',
  'about.creds': 'Sertifika',

  'contact.label': 'İletişim',
  'contact.title': 'İletişime geçin',
  'contact.intro':
    'Sorularınız, iş birliği fikirleriniz veya güvenlikle ilgili her konu için mesaj gönderebilirsiniz; en kısa sürede dönüş yaparım. Şu anda red team / ofansif güvenlik stajlarına açığım.',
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
