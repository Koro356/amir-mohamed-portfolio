import { SITE } from './content.js?v=p1215f';
import { t } from './i18n.js';
import { SERVICE_ART } from './service-art.js?v=p1215d';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let activeFilter = 'all';

function renderFilters() {
  const box = document.getElementById('work-filters');
  if (!box) return;
  // Only offer filters for kinds of work that exist; with one kind, filters are pointless.
  const used = ['branding', 'social', 'web'].filter((f) => SITE.projects.some((p) => p.category === f));
  box.hidden = used.length < 2;
  if (!used.includes(activeFilter)) activeFilter = 'all';
  box.innerHTML = used.length < 2 ? '' : ['all', ...used].map((f) =>
    `<button type="button" data-filter="${f}" aria-pressed="${f === activeFilter}">${esc(t('filter.' + f))}</button>`).join('');
}

function applyFilter() {
  document.querySelectorAll('#work-grid .project-card').forEach((card) => {
    card.hidden = activeFilter !== 'all' && card.dataset.category !== activeFilter;
  });
  document.querySelectorAll('#work-filters button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === activeFilter)));
}

function renderWork(lang) {
  const grid = document.getElementById('work-grid');
  if (!grid) return;
  grid.innerHTML = SITE.projects.map((p) => {
    const c = p[lang];
    return `<a class="project-card reveal" data-category="${p.category}" href="project.html?id=${encodeURIComponent(p.id)}">
      <div class="project-media"><img src="${esc(p.art)}" alt="${esc(c.title)}" loading="lazy" width="800" height="600"></div>
      <div class="project-meta">
        ${p.concept === false ? '' : `<span class="concept-badge">${esc(t('work.concept'))}</span>`}
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.client)}</p>
        <span class="project-link">${esc(t('work.view'))} <span aria-hidden="true" class="arrow">→</span></span>
      </div>
    </a>`;
  }).join('');
  applyFilter();
}

// Falls back to built-in words if a cached copy of content.js does not have the key yet.
const say = (key, lang, en, ar) => { const v = t(key); return v === key ? (lang === 'ar' ? ar : en) : v; };

function renderServices(lang) {
  const list = document.getElementById('services-list');
  if (!list) return;
  // Each card shows a drawing first; a tap or click turns it over to show the words and the quote link.
  list.innerHTML = SITE.services.map((s, i) => `<li class="service reveal" style="--i:${i}" data-service="${esc(s.id)}">
      <div class="service-flip">
        <div class="service-face service-front">
          <span class="svc-art">${SERVICE_ART[s.id] || ''}</span>
          <h3><button class="service-toggle" type="button" aria-expanded="false" aria-controls="svc-${esc(s.id)}">${esc(s[lang].title)}</button></h3>
          <span class="service-more" aria-hidden="true"><span class="service-more-icon">↻</span> ${esc(say('services.more', lang, 'See what’s included', 'اعرف التفاصيل'))}</span>
        </div>
        <div class="service-face service-back" id="svc-${esc(s.id)}" tabindex="-1" inert>
          <p class="service-back-title">${esc(s[lang].title)}</p>
          <p class="service-desc">${esc(s[lang].desc)}</p>
          <a class="service-quote" href="#contact" data-need="${esc(s.id)}">${esc(t('services.quote'))}</a>
          <button class="service-close" type="button">${esc(say('services.back', lang, 'Back to the picture', 'رجوع للصورة'))}</button>
        </div>
      </div>
    </li>`).join('');
}

function flipService(card, open) {
  const front = card.querySelector('.service-front');
  const back = card.querySelector('.service-back');
  card.classList.toggle('is-flipped', open);
  card.querySelector('.service-toggle').setAttribute('aria-expanded', String(open));
  front.inert = open;
  back.inert = !open;
  (open ? back : card.querySelector('.service-toggle')).focus({ preventScroll: true });
}

function initServices() {
  const list = document.getElementById('services-list');
  if (!list) return;
  list.addEventListener('click', (e) => {
    const card = e.target.closest('.service');
    if (!card || e.target.closest('.service-quote')) return;
    flipService(card, !card.classList.contains('is-flipped'));
  });
  list.addEventListener('keydown', (e) => {
    const card = e.target.closest('.service.is-flipped');
    if (card && e.key === 'Escape') flipService(card, false);
  });
}

function renderTikTok() {
  const list = document.getElementById('tiktok-list');
  if (!list) return;
  document.getElementById('tiktok').hidden = SITE.tiktoks.length === 0;
  if (!SITE.tiktoks.length) return;
  const follow = document.getElementById('tiktok-follow');
  if (follow) follow.href = SITE.contact.tiktok;
  // Build once: TikTok's script swaps these blockquotes for iframes, so rebuilding would destroy loaded videos.
  if (list.children.length) {
    list.querySelectorAll('.tiktok-fallback').forEach((a) => { a.textContent = `▶ ${t('tiktok.fallback')}`; });
    return;
  }
  list.innerHTML = SITE.tiktoks.map((url) => {
    const id = (url.match(/video\/(\d+)/) || [])[1] || '';
    return `<li class="tiktok-item">
      <blockquote class="tiktok-embed" cite="${esc(url)}" data-video-id="${id}">
        <section><a class="tiktok-fallback" href="${esc(url)}" target="_blank" rel="noopener noreferrer">▶ ${esc(t('tiktok.fallback'))}</a></section>
      </blockquote>
    </li>`;
  }).join('');
}

let tiktokScriptRequested = false;
function lazyLoadTikTokScript() {
  const section = document.getElementById('tiktok');
  if (!section || !SITE.tiktoks.length || tiktokScriptRequested || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    tiktokScriptRequested = true;
    const s = document.createElement('script');
    s.src = 'https://www.tiktok.com/embed.js';
    s.async = true;
    document.body.appendChild(s);
  }, { rootMargin: '400px' });
  io.observe(section);
}

export function socialLinks() {
  const c = SITE.contact;
  return [
    ['whatsapp', `https://wa.me/${String(c.whatsapp).replace(/\D/g, '')}`],
    ['instagram', c.instagram],
    ['tiktok', c.tiktok],
    ['email', `mailto:${c.email}`],
  ].filter(([name]) => c[name]).map(([name, href]) => `<a data-social="${name}" href="${esc(href)}"${name === 'email' ? '' : ' target="_blank" rel="noopener noreferrer"'}>${ICONS[name]}<span>${esc(t('social.' + name))}</span></a>`).join('');
}

function renderSocials() {
  document.querySelectorAll('.socials').forEach((el) => { el.innerHTML = socialLinks(); });
}

function renderTestimonials(lang) {
  const sec = document.getElementById('testimonials');
  if (!sec) return;
  sec.hidden = SITE.testimonials.length === 0;
  const list = sec.querySelector('.testimonial-list');
  if (list) list.innerHTML = SITE.testimonials.map((q) => `<li><blockquote><p>“${esc(q[lang])}”</p><footer>— ${esc(q.name)}</footer></blockquote></li>`).join('');
}

export function renderAll(lang) {
  renderFilters();
  renderWork(lang);
  renderServices(lang);
  renderTikTok();
  renderSocials();
  renderTestimonials(lang);
}

export function initRender() {
  initServices();
  document.getElementById('work-filters')?.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-filter]');
    if (!b) return;
    activeFilter = b.dataset.filter;
    applyFilter();
  });
  document.addEventListener('langchange', (e) => renderAll(e.detail.lang));
  lazyLoadTikTokScript();
}

export const ICONS = {
  whatsapp: '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z"/></svg>',
  instagram: '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM21.9 7.1a5.8 5.8 0 0 0-1.6-4.1A5.8 5.8 0 0 0 16.2 1.4C14.6 1.3 9.4 1.3 7.8 1.4A5.8 5.8 0 0 0 3.7 3 5.8 5.8 0 0 0 2.1 7.1c-.1 1.6-.1 6.8 0 8.4a5.8 5.8 0 0 0 1.6 4.1 5.8 5.8 0 0 0 4.1 1.6c1.6.1 6.8.1 8.4 0a5.8 5.8 0 0 0 4.1-1.6 5.8 5.8 0 0 0 1.6-4.1c.1-1.6.1-6.8 0-8.4Zm-2.1 10.2a3.3 3.3 0 0 1-1.9 1.9c-1.3.5-4.4.4-5.9.4s-4.6.1-5.9-.4a3.3 3.3 0 0 1-1.9-1.9c-.5-1.3-.4-4.4-.4-5.9s-.1-4.6.4-5.9a3.3 3.3 0 0 1 1.9-1.9c1.3-.5 4.4-.4 5.9-.4s4.6-.1 5.9.4a3.3 3.3 0 0 1 1.9 1.9c.5 1.3.4 4.4.4 5.9s.1 4.6-.4 5.9Z"/></svg>',
  email: '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v.5l8 5 8-5V6H4Zm16 2.9-7.5 4.7a1 1 0 0 1-1 0L4 8.9V18h16V8.9Z"/></svg>',
  tiktok: '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.2a6.3 6.3 0 1 0 5.4 6.2V8.6a8 8 0 0 0 4.7 1.5V6.8a4.7 4.7 0 0 1-4.7-4.8Z"/></svg>',
};
