/**
 * The site is written in English. In Bangla, tr() looks the English text up in ./bn;
 * a text without a translation stays English. The language is fixed while a page is
 * open, so texts can be translated anywhere, also outside components.
 */
export type Language = 'en' | 'bn';

const KEY = 'portfolio-lang';
const BANGLA_FONTS =
  'https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@700;800&family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@300;400;500&display=swap';

const readLanguage = (): Language => {
  const asked = new URLSearchParams(window.location.search).get('lang');
  if (asked === 'bn' || asked === 'en') return asked;
  try {
    return localStorage.getItem(KEY) === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
};

export let language: Language = 'en';
let texts: Record<string, string> = {};

/** Has to finish before the app is imported. English visitors do not download the Bangla texts. */
export const loadLanguage = async () => {
  if (readLanguage() !== 'bn') return;
  try {
    texts = (await import('./bn')).default;
  } catch {
    return; // the site still works in English
  }
  language = 'bn';
  document.documentElement.lang = 'bn';
  document.title = tr(document.title);

  const fonts = document.createElement('link');
  fonts.rel = 'stylesheet';
  fonts.href = BANGLA_FONTS;
  document.head.append(fonts);
};

/** tr('Showing {n} projects', { n: 3 }) */
export const tr = (text: string, values: Record<string, string | number> = {}) =>
  (texts[text] ?? text).replace(/\{(\w+)\}/g, (whole, name) => {
    const value = values[name] ?? whole;
    return typeof value === 'number' ? value.toLocaleString(language) : value;
  });

/** Opens the same page in the other language; the address then carries it, so it can be shared. */
export const switchLanguage = (next: Language) => {
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // private window: the address is enough
  }
  const url = new URL(window.location.href);
  if (next === 'bn') url.searchParams.set('lang', 'bn');
  else url.searchParams.delete('lang');
  window.location.assign(url);
};

/**
 * The pieces of a text that may move on their own. Bangla letters join into one shape,
 * so there a piece is a whole word.
 */
export const pieces = (text: string) => (language === 'bn' ? text.split(/( )/) : [...text]);

/** The letters of a word with their vowel signs, for words that are written downwards. */
export const letters = (word: string) =>
  language === 'bn' && Intl.Segmenter
    ? [...new Intl.Segmenter('bn', { granularity: 'grapheme' }).segment(word)].map((part) => part.segment)
    : [...word];
