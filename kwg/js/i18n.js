import { SITE } from './content.js?v=p1215f';

const KEY = 'kwg-lang';
let current = 'en';

export function getInitialLang() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch { /* storage blocked — fall through */ }
  return (navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

export const getLang = () => current;
export const t = (key) => SITE.strings[current][key] ?? SITE.strings.en[key] ?? key;

/** Apply a language: html lang/dir, every [data-i18n] text and [data-i18n-<attr>] attribute. */
export function setLang(lang) {
  current = lang === 'ar' ? 'ar' : 'en';
  const html = document.documentElement;
  html.lang = current;
  html.dir = current === 'ar' ? 'rtl' : 'ltr';
  document.title = t(document.body.dataset.titleKey || 'meta.title');
  document.querySelectorAll('[data-i18n]').forEach((el) => { const v = t(el.dataset.i18n); if (v !== el.dataset.i18n) el.textContent = v; });
  for (const attr of ['aria-label', 'placeholder', 'title']) {
    document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => el.setAttribute(attr, t(el.getAttribute(`data-i18n-${attr}`))));
  }
  try { localStorage.setItem(KEY, current); } catch { /* ignore */ }
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: current } }));
}

/** Wire the language toggle button(s) and apply the starting language. */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Switch language with a soft fade and blur instead of a hard jump. */
function switchLang(next, button) {
  if (calm()) { setLang(next); return; }
  const icon = button?.querySelector('svg');
  if (icon) { icon.classList.remove('is-flipping'); void icon.getBoundingClientRect(); icon.classList.add('is-flipping'); }
  if (document.startViewTransition) { document.startViewTransition(() => setLang(next)); return; }
  const html = document.documentElement;
  html.classList.add('lang-fade');
  setTimeout(() => { setLang(next); requestAnimationFrame(() => html.classList.remove('lang-fade')); }, 230);
}

export function initLang() {
  document.querySelectorAll('#lang-toggle').forEach((b) => b.addEventListener('click', () => switchLang(current === 'ar' ? 'en' : 'ar', b)));
  setLang(getInitialLang());
}
