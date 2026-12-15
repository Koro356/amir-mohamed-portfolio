import { SITE } from './content.js?v=p1215f';
import { initLang, t } from './i18n.js';
import { socialLinks } from './render.js';
import { initFun } from './fun.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const id = new URLSearchParams(location.search).get('id');
const project = SITE.projects.find((p) => p.id === id);
const root = document.getElementById('project-root');

function render(lang) {
  if (!project) {
    document.title = `${t('project.notfound')} — Koro Web & Graphic`;
    root.innerHTML = `<div class="project-missing">
      <h1>${esc(t('project.notfound'))}</h1>
      <p>${esc(t('project.notfoundBody'))}</p>
      <a class="btn" href="index.html#work">${esc(t('project.back'))}</a></div>`;
    return;
  }
  const c = project[lang];
  document.title = `${c.title} — Koro Web & Graphic`;
  root.innerHTML = `<article class="project-detail">
    <a class="back-link" href="index.html#work">${esc(t('project.back'))}</a>
    ${project.concept === false ? '' : `<span class="concept-badge">${esc(t('work.concept'))}</span>`}
    <h1>${esc(c.title)}</h1>
    <p class="project-client"><strong>${esc(t('project.client'))}:</strong> ${esc(c.client)}</p>
    ${project.demo ? `<a class="btn demo-link" href="${esc(project.demo)}" target="_blank" rel="noopener">${esc(t('project.demo'))} <span aria-hidden="true" class="arrow">↗</span></a>` : ''}
    <figure class="project-hero-art"><img src="${esc(project.art)}" alt="${esc(c.title)}" width="800" height="600"></figure>
    <div class="project-story">
      <section class="project-problem"><h2>${esc(t('project.problem'))}</h2><p>${esc(c.problem)}</p></section>
      <section class="project-solution"><h2>${esc(t('project.solution'))}</h2><p>${esc(c.solution)}</p></section>
    </div>
    <aside class="project-cta">
      <h2>${esc(t('project.cta'))}</h2>
      <a class="btn" href="index.html#contact">${esc(t('hero.cta'))}</a>
      <div class="socials">${socialLinks()}</div>
    </aside>
  </article>`;
}

document.addEventListener('langchange', (e) => render(e.detail.lang));
initLang();
initFun();
