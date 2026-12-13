import { getLang } from './i18n.js';

/* Soft decorative shapes the visitor can drag around the hero. */
const SHAPES = [
  { kind: 'circle',  tone: 'wine',  size: 130, x: 62, y: 9,  dur: 9 },
  { kind: 'blob',    tone: 'rose',  size: 96,  x: 80, y: 50, dur: 11 },
  { kind: 'ring',    tone: 'line',  size: 150, x: 54, y: 58, dur: 13 },
  { kind: 'diamond', tone: 'cream', size: 70,  x: 88, y: 14, dur: 8 },
  { kind: 'circle',  tone: 'sand',  size: 64,  x: 72, y: 82, dur: 10 },
  { kind: 'half',    tone: 'rose',  size: 84,  x: 46, y: 12, dur: 12 },
];

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function attachDrag(el, box) {
  let start, limits;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    el.classList.add('dragging');
    const ox = el._x || 0, oy = el._y || 0;
    const b = box.getBoundingClientRect(), r = el.getBoundingClientRect();
    const baseL = r.left - ox, baseT = r.top - oy;
    limits = { minX: b.left - baseL, maxX: b.right - r.width - baseL, minY: b.top - baseT, maxY: b.bottom - r.height - baseT };
    start = { px: e.clientX, py: e.clientY, ox, oy };
  });
  el.addEventListener('pointermove', (e) => {
    if (!el.hasPointerCapture(e.pointerId)) return;
    el._x = clamp(start.ox + e.clientX - start.px, limits.minX, limits.maxX);
    el._y = clamp(start.oy + e.clientY - start.py, limits.minY, limits.maxY);
    el.style.setProperty('--dx', `${el._x}px`);
    el.style.setProperty('--dy', `${el._y}px`);
  });
  const end = (e) => {
    el.classList.remove('dragging');
    if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

function buildShapes() {
  const box = document.getElementById('hero-shapes');
  if (!box || box.children.length) return;
  SHAPES.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = `shape shape--${s.kind} shape--${s.tone}`;
    el.style.cssText = `--s:${s.size}px;--dur:${s.dur}s;--delay:${-i * 1.7}s;inset-inline-start:${s.x}%;top:${s.y}%`;
    box.append(el);
    attachDrag(el, box);
  });
}

/* Hero headline: split into letters (English) or words (Arabic keeps its joined script),
   and nudge them away from the pointer. */
function splitTitle(title) {
  const text = title.textContent.replace(/\s+/g, ' ').trim();
  const arabic = getLang() === 'ar';
  title.setAttribute('aria-label', text);
  title.textContent = '';
  const frag = document.createDocumentFragment();
  const words = text.split(' ');
  words.forEach((word, i) => {
    const w = document.createElement('span');
    w.className = 'word';
    w.setAttribute('aria-hidden', 'true');
    if (arabic) {
      w.classList.add('char');
      w.textContent = word;
    } else {
      for (const ch of word) {
        const c = document.createElement('span');
        c.className = 'char';
        c.textContent = ch;
        w.append(c);
      }
    }
    frag.append(w);
    if (i < words.length - 1) frag.append(' ');
  });
  title.append(frag);
}

function initLetters(hero, title) {
  const RADIUS = 130, PUSH = 22;
  let chars = [], px = 0, py = 0, raf = 0;

  const reset = () => { chars.forEach((c) => { c.style.transform = ''; c._dx = c._dy = 0; }); };
  const frame = () => {
    raf = 0;
    for (const c of chars) {
      const r = c.getBoundingClientRect();
      const cx = r.left + r.width / 2 - (c._dx || 0), cy = r.top + r.height / 2 - (c._dy || 0);
      const dist = Math.hypot(cx - px, cy - py);
      if (dist < RADIUS) {
        const k = 1 - dist / RADIUS;
        const ux = dist ? (cx - px) / dist : 0, uy = dist ? (cy - py) / dist : -1;
        c._dx = ux * PUSH * k; c._dy = uy * PUSH * k;
        c.style.transform = `translate(${c._dx.toFixed(1)}px, ${c._dy.toFixed(1)}px) rotate(${(ux * 8 * k).toFixed(1)}deg)`;
      } else if (c._dx || c._dy) {
        c.style.transform = ''; c._dx = c._dy = 0;
      }
    }
  };
  const onMove = (e) => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(frame); };

  hero.addEventListener('pointermove', onMove);
  hero.addEventListener('pointerdown', onMove);
  hero.addEventListener('pointerleave', reset);
  hero.addEventListener('pointerup', (e) => { if (e.pointerType === 'touch') reset(); });

  return { resplit() { splitTitle(title); chars = [...title.querySelectorAll('.char')]; } };
}

/* On project cards the picture drifts inside its frame as the pointer moves (mouse only);
   the card itself stays put. */
function initArtParallax() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const grid = document.getElementById('work-grid');
  if (!grid) return;
  grid.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const media = e.target.closest('.project-card')?.querySelector('.project-media');
    if (!media) return;
    const r = media.getBoundingClientRect();
    const mx = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
    const my = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
    media.style.setProperty('--mx', mx.toFixed(3));
    media.style.setProperty('--my', my.toFixed(3));
  });
  grid.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.project-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const media = card.querySelector('.project-media');
    media.style.removeProperty('--mx');
    media.style.removeProperty('--my');
  });
}

/* Sections and cards fade up as they enter the screen. */
let io;
function observeReveals() {
  const els = [...document.querySelectorAll('.reveal:not(.is-visible)')];
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-visible')); return; }
  io ||= new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-visible');
    io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((el) => io.observe(el));
}

export function initInteractions({ reducedMotion }) {
  document.documentElement.classList.toggle('motion-ok', !reducedMotion);
  buildShapes();
  const hero = document.querySelector('.hero');
  const title = document.querySelector('.hero-title');
  const letters = !reducedMotion && hero && title ? initLetters(hero, title) : null;
  if (!reducedMotion) initArtParallax();
  document.addEventListener('langchange', () => {
    letters?.resplit();
    if (!reducedMotion) observeReveals();
  });
}
