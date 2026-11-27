export const languages = ['en', 'tr'] as const;
export type Lang = (typeof languages)[number];

/** A piece of text in every supported language. */
export type Localized = Record<Lang, string>;

/** Text that is the same in every language, or differs per language. */
export type Text = string | Localized;

export const t = (text: Text, lang: Lang): string => (typeof text === 'string' ? text : text[lang]);

/** URL of the home page for a language. */
export const homePath = (lang: Lang) => (lang === 'en' ? '/' : `/${lang}/`);
