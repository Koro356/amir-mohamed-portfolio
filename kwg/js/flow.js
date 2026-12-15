// Makes the parts of the page work together: a reading bar, a header that settles as you scroll,
// the menu showing where you are, service cards that fill in the contact form, buttons that lean
// toward the pointer, a soft light that follows the pointer over cards, and a form that shows when it's ready.
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const NEED = { brand: 'brand', social: 'social', web: 'web', print: 'print' };

function blinkEyes() {
  const eyes = document.querySelector('.koro-eyes');
  if (!eyes) return;
  eyes.classList.remove('is-blinking');
  void eyes.offsetWidth;
  eyes.classList.add('is-blinking');
  setTimeout(() => eyes.classList.remove('is-blinking'), 400);
}

/* Reading bar and header state, both driven from one scroll listener. */
function initScroll() {
  const bar = document.createElement('div');
  bar.className = 'read-bar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');
  let raf = 0;
  const update = () => {
    raf = 0;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    header?.classList.toggle('is-scrolled', y > 24);
    if (hero) hero.style.setProperty('--scroll', Math.min(y, innerHeight).toFixed(0));
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', update);
  update();
}

/* The menu link for the section on screen stays underlined. */
function initScrollSpy() {
  const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  const visible = new Map();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => visible.set(en.target.id, en.intersectionRatio));
    let best = null, ratio = 0;
    visible.forEach((r, id) => { if (r > ratio) { ratio = r; best = id; } });
    links.forEach((a) => {
      const on = best && a.getAttribute('href') === `#${best}`;
      a.classList.toggle('is-current', !!on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }, { threshold: [0, .2, .4, .6, .8], rootMargin: '-20% 0px -45% 0px' });
  sections.forEach((s) => io.observe(s));
}

/* Section titles get a line that draws under them when they come on screen. */
function initHeadings() {
  const heads = document.querySelectorAll('.section-head h2, .about-text h2, .contact-intro h2');
  heads.forEach((h) => h.classList.add('draw-line'));
  if (!('IntersectionObserver' in window)) { heads.forEach((h) => h.classList.add('is-drawn')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-drawn'); io.unobserve(en.target); }
  }), { threshold: .6 });
  heads.forEach((h) => io.observe(h));
}

/* "Ask for a quote" on a service card picks that service in the form, then takes you there. */
function initQuoteLinks() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-need]');
    if (!link) return;
    const select = document.getElementById('f-need');
    const name = document.getElementById('f-name');
    if (!select) return;
    e.preventDefault();
    const value = NEED[link.dataset.need] || 'other';
    if ([...select.options].some((o) => o.value === value)) select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    document.getElementById('contact')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#contact');
    const field = select.closest('.field') || select;
    field.classList.remove('is-picked');
    void field.offsetWidth;
    field.classList.add('is-picked');
    setTimeout(() => name?.focus({ preventScroll: true }), 650);
    blinkEyes();
  });
  // A card turning over makes the eyes blink.
  document.getElementById('services-list')?.addEventListener('click', (e) => {
    if (e.target.closest('.service') && !e.target.closest('a')) blinkEyes();
  });
}

/* Buttons lean a little toward the pointer (mouse only). */
function initMagnetic() {
  if (!fine) return;
  document.addEventListener('pointermove', (e) => {
    const btn = e.target.closest('.btn, .service-quote, #lang-toggle');
    document.querySelectorAll('.is-magnet').forEach((b) => { if (b !== btn) { b.classList.remove('is-magnet'); b.style.removeProperty('--mgx'); b.style.removeProperty('--mgy'); } });
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    btn.classList.add('is-magnet');
    btn.style.setProperty('--mgx', `${((e.clientX - r.left) / r.width - .5) * 10}px`);
    btn.style.setProperty('--mgy', `${((e.clientY - r.top) / r.height - .5) * 8}px`);
  }, { passive: true });
}

/* A soft light follows the pointer over cards and the form. */
function initSpotlight() {
  if (!fine) return;
  const SEL = '.project-card, .service-front, .contact-form';
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest(SEL);
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--gx', `${e.clientX - r.left}px`);
    card.style.setProperty('--gy', `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* The send button lights up once the form has what it needs. */
function initFormReady() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const btn = form.querySelector('button[type="submit"]');
  const f = form.elements;
  const check = () => {
    const ok = f.name.value.trim() && (f.email.value.trim() || f.whatsapp.value.trim()) && f.message.value.trim()
      && (!f.email.value.trim() || f.email.checkValidity());
    btn.classList.toggle('is-ready', !!ok);
    form.querySelectorAll('.field').forEach((fld) => {
      const input = fld.querySelector('input, textarea');
      if (input) fld.classList.toggle('is-filled', !!input.value.trim() && input.checkValidity());
    });
  };
  form.addEventListener('input', check);
  check();
}

export function initFlow({ reducedMotion }) {
  initScroll();
  initScrollSpy();
  initHeadings();
  initQuoteLinks();
  initFormReady();
  if (!reducedMotion) { initMagnetic(); initSpotlight(); }
}
