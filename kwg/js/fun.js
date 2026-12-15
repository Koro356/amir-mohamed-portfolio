/* Playful touches: the arch logo writes itself, eyes that follow the pointer,
   and a little archer who shoots an arrow at whatever you hover or tap.
   Plain SVG + Web Animations, no libraries. */

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const NS = 'http://www.w3.org/2000/svg';

/* ---------- 1. The K-in-arch logo draws itself ---------- */
const ARCH_D = 'M0 156V60a60 60 0 0 1 120 0V156Z';
const K_D = 'M40.3 118.4V63.8Q40.3 60.4 39.7 58.7Q39.2 57 37.2 56.3Q35.3 55.7 31.4 55.7Q31.1 55.7 31.1 55Q31.1 54.2 31.4 54.2Q34.4 54.2 38.1 54.4Q41.8 54.6 45.9 54.6Q50.4 54.6 54 54.4Q57.7 54.2 60.5 54.2Q60.9 54.2 60.9 55Q60.9 55.7 60.5 55.7Q56.7 55.7 54.8 56.4Q53 57.1 52.3 58.9Q51.5 60.6 51.5 64V118.4Q51.5 121.9 52.2 123.6Q52.8 125.4 54.7 126Q56.6 126.6 60.5 126.6Q61 126.6 61 127.3Q61 128 60.5 128Q57.6 128 54 127.9Q50.4 127.8 45.9 127.8Q41.8 127.8 38 127.9Q34.2 128 31.2 128Q31 128 31 127.3Q31 126.6 31.2 126.6Q35.1 126.6 37.1 126Q39 125.4 39.7 123.6Q40.3 121.9 40.3 118.4ZM71 110.9 53.9 88.5 62.2 80.9 79.9 104.4Q84.7 111 88.1 115.2Q91.5 119.4 93.8 121.8Q96 124.2 97.8 125.2Q99.6 126.2 101.2 126.4Q102.9 126.6 104.9 126.6Q105.2 126.6 105.2 127.3Q105.2 128 104.9 128Q99.7 128 96.5 128Q93.3 128 91.7 128Q90.1 128 89.1 128.1Q88 128.2 87.2 128.2Q85.5 128.2 84.4 127.6Q83.3 127.1 81.8 125.3Q80.3 123.5 77.8 120.1Q75.3 116.7 71 110.9ZM44.3 96.4 74.8 65.5Q79.2 61.1 78.2 58.4Q77.3 55.7 71.3 55.7Q71 55.7 71 55Q71 54.2 71.3 54.2Q74.4 54.2 77.6 54.4Q80.8 54.6 86 54.6Q91.3 54.6 94.4 54.4Q97.4 54.2 100.4 54.2Q100.8 54.2 100.8 55Q100.8 55.7 100.4 55.7Q95.3 55.7 89.2 58.4Q83.1 61.1 77.7 66.2L47.5 96.6Z';

function inlineLogo(img) {
  const label = img.getAttribute('alt');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 132 168');
  svg.setAttribute('width', '132');
  svg.setAttribute('height', '168');
  svg.setAttribute('class', `${img.className} logo-draw`);
  if (label) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label); }
  else svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML =
    `<path class="logo-arch" pathLength="1" transform="translate(9 9) scale(0.95 0.9615384615384616)" d="${ARCH_D}"/>` +
    `<path class="logo-k" pathLength="1" d="${K_D}"/>`;
  img.replaceWith(svg);
  return svg;
}

function replay(svg) {
  svg.classList.remove('is-drawing');
  void svg.getBoundingClientRect(); // restart the CSS animation
  svg.classList.add('is-drawing');
}

function initLogos() {
  const head = document.querySelector('.site-header img.logo-mark');
  const foot = document.querySelector('.site-footer img.logo-mark');
  if (head) {
    const svg = inlineLogo(head);
    if (!reduced) {
      replay(svg);
      let last = Date.now();
      svg.closest('.brand')?.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || Date.now() - last < 2500) return;
        last = Date.now(); replay(svg);
      });
    }
  }
  if (foot) {
    const svg = inlineLogo(foot);
    svg.classList.add('logo-foot');
    if (!reduced && 'IntersectionObserver' in window) {
      svg.classList.add('is-waiting');
      const io = new IntersectionObserver(([en]) => {
        if (!en.isIntersecting) return;
        svg.classList.remove('is-waiting'); replay(svg); io.disconnect();
      }, { threshold: 0.6 });
      io.observe(svg);
    }
  }
}

/* ---------- 2. Eyes that follow the pointer (or your finger) ---------- */
const pupils = [];
let px = innerWidth / 2, py = innerHeight / 3, raf = 0;

function lookFrame() {
  raf = 0;
  for (const p of pupils) {
    if (!p.isConnected) continue;
    const r = p.parentElement.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy) || 1;
    const max = r.width * (p.dataset.range ? +p.dataset.range : 0.24);
    const k = Math.min(max, d / 8) / d;
    p.style.transform = `translate(${(dx * k).toFixed(2)}px, ${(dy * k).toFixed(2)}px)`;
  }
}
const look = () => { if (!raf) raf = requestAnimationFrame(lookFrame); };

function makeEyes() {
  const wrap = document.createElement('span');
  wrap.className = 'eyes';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.style.setProperty('--blink-delay', `${(Math.random() * 4).toFixed(2)}s`);
  for (let i = 0; i < 2; i++) {
    const eye = document.createElement('span');
    eye.className = 'eye';
    const pupil = document.createElement('span');
    pupil.className = 'pupil';
    eye.append(pupil);
    wrap.append(eye);
    pupils.push(pupil);
  }
  return wrap;
}

function initEyes() {
  // Give the big wine circle in the hero a pair of eyes.
  const host = document.querySelector('.shape--circle.shape--wine');
  if (host) host.append(makeEyes());
  addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; look(); }, { passive: true });
  addEventListener('pointerdown', (e) => { px = e.clientX; py = e.clientY; look(); }, { passive: true });
  addEventListener('scroll', look, { passive: true });
  addEventListener('resize', look, { passive: true });
  look();
}

/* ---------- 3. The archer ---------- */
const ARCHER_SVG = `
<svg viewBox="0 0 90 100" aria-hidden="true">
  <ellipse class="a-shadow" cx="40" cy="96" rx="22" ry="3.5"/>
  <path class="a-leg" d="M35 76 31 94M45 76 49 94"/>
  <path class="a-body" d="M28 50Q28 42 40 42Q52 42 52 50V78H28Z"/>
  <path class="a-belt" d="M28 66H52"/>
  <g class="a-head">
    <circle class="a-face" cx="40" cy="27" r="13"/>
    <path class="a-hat" d="M25 24Q30 6 52 12Q47 15 54 22Q40 18 25 24Z"/>
    <path class="a-feather" d="M48 13Q58 2 64 6Q57 9 50 15Z"/>
  </g>
  <g class="a-arm">
    <path class="a-bow" d="M56 22Q74 41 56 60"/>
    <path class="a-string" d="M56 22L50 41L56 60"/>
    <g class="a-nocked"><path class="a-shaft" d="M50 41H72"/><path class="a-tip" d="M72 37.5 78 41 72 44.5Z"/><path class="a-fletch" d="M50 41 46 37.5M50 41 46 44.5"/></g>
    <path class="a-hand" d="M40 47Q47 43 57 41"/>
  </g>
</svg>`;

const TARGETS = 'a, button, input, textarea, select, label, img, h1, h2, h3, .project-card, .service, .shape, .filter, .btn, .hero-eyebrow, .eyes';

function initArcher() {
  const archer = document.createElement('div');
  archer.className = 'archer';
  archer.setAttribute('aria-hidden', 'true');
  archer.innerHTML = ARCHER_SVG;
  // Real eyes for the archer, placed over his face.
  const face = makeEyes();
  face.classList.add('archer-eyes');
  archer.append(face);
  face.querySelectorAll('.pupil').forEach((p) => { p.dataset.range = '0.22'; });
  document.body.append(archer);

  const arm = archer.querySelector('.a-arm');
  const SHOULDER = { x: 40, y: 45 }; // in the 90x100 viewBox
  let lastShot = 0, lastTarget = null, inFlight = 0, facing = 1;

  const bowPoint = () => {
    const r = archer.getBoundingClientRect();
    const s = r.width / 90;
    return { x: r.left + (facing === 1 ? SHOULDER.x : 90 - SHOULDER.x) * s, y: r.top + SHOULDER.y * s, s };
  };

  function aim(x, y) {
    const b = bowPoint();
    const dx = x - b.x, dy = y - b.y;
    facing = dx < 0 ? -1 : 1;
    archer.classList.toggle('is-left', facing === -1);
    const ang = Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI;
    arm.style.transform = `rotate(${Math.max(-80, Math.min(60, ang)).toFixed(1)}deg)`;
    return bowPoint();
  }

  function shoot(x, y) {
    const now = performance.now();
    if (now - lastShot < 450 || inFlight > 3) return;
    lastShot = now;
    const start = aim(x, y);
    archer.classList.remove('is-shooting'); void archer.offsetWidth; archer.classList.add('is-shooting');

    const arrow = document.createElement('div');
    arrow.className = 'flying-arrow';
    arrow.innerHTML = '<svg viewBox="0 0 40 10" aria-hidden="true"><path class="f-shaft" d="M2 5H33"/><path class="f-tip" d="M31 1.5 39 5 31 8.5Z"/><path class="f-fletch" d="M2 5 0 1.5M6 5 4 1.5M2 5 0 8.5M6 5 4 8.5"/></svg>';
    document.body.append(arrow);
    inFlight++;

    // A gentle arc from the bow to the target.
    const sx = start.x, sy = start.y, ex = x, ey = y;
    const dist = Math.hypot(ex - sx, ey - sy);
    const lift = Math.min(140, dist * 0.22);
    const cx = (sx + ex) / 2, cy = (sy + ey) / 2 - lift;
    const pt = (t) => ({ x: (1 - t) ** 2 * sx + 2 * (1 - t) * t * cx + t * t * ex, y: (1 - t) ** 2 * sy + 2 * (1 - t) * t * cy + t * t * ey });
    const ang = (t) => Math.atan2(2 * (1 - t) * (cy - sy) + 2 * t * (ey - cy), 2 * (1 - t) * (cx - sx) + 2 * t * (ex - cx)) * 180 / Math.PI;
    const frames = [];
    const N = 14;
    for (let i = 0; i <= N; i++) {
      const t = i / N, p = pt(t);
      // The arrow's tip (x=39 of 40) should land on the target.
      frames.push({ transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${ang(t).toFixed(1)}deg) translate(-39px, -5px)`, opacity: i === 0 ? 0 : 1 });
    }
    const dur = Math.min(720, 260 + dist * 0.45);
    const fly = arrow.animate(frames, { duration: dur, easing: 'linear', fill: 'forwards' });
    fly.onfinish = () => {
      inFlight--;
      burst(ex, ey);
      const endT = frames[N].transform;
      const a = ang(1);
      arrow.animate([
        { transform: endT },
        { transform: endT.replace(`rotate(${a.toFixed(1)}deg)`, `rotate(${(a - 5).toFixed(1)}deg)`) },
        { transform: endT.replace(`rotate(${a.toFixed(1)}deg)`, `rotate(${(a + 3).toFixed(1)}deg)`) },
        { transform: endT },
      ], { duration: 320, easing: 'ease-out' });
      arrow.animate([{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 1300, fill: 'forwards' }).onfinish = () => arrow.remove();
    };
  }

  function burst(x, y) {
    const b = document.createElement('div');
    b.className = 'arrow-burst';
    b.style.left = `${x}px`; b.style.top = `${y}px`;
    b.innerHTML = '<i></i><i></i><i></i><i></i><i></i><i></i>';
    document.body.append(b);
    setTimeout(() => b.remove(), 600);
  }

  const targetOf = (el) => (el instanceof Element ? el.closest(TARGETS) : null);

  // Mouse: shoot at each new thing the pointer moves onto.
  if (finePointer) {
    addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse' || archer.contains(e.target)) return;
      const t = targetOf(e.target);
      if (!t || t === lastTarget) return;
      lastTarget = t;
      shoot(e.clientX, e.clientY);
    }, { passive: true });
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') aimSoon(e.clientX, e.clientY); }, { passive: true });
  }
  // Touch and pen: a quick tap (not a scroll) anywhere fires at that spot.
  let down = null;
  addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || archer.contains(e.target)) return;
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
  }, { passive: true });
  addEventListener('pointerup', (e) => {
    if (!down || e.pointerType === 'mouse') return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    if (moved < 12 && performance.now() - down.t < 600) shoot(e.clientX, e.clientY);
    down = null;
  }, { passive: true });
  addEventListener('pointercancel', () => { down = null; }, { passive: true });

  // Between shots he keeps his bow pointed at the cursor.
  let aimRaf = 0, ax = 0, ay = 0;
  function aimSoon(x, y) { ax = x; ay = y; if (!aimRaf) aimRaf = requestAnimationFrame(() => { aimRaf = 0; aim(ax, ay); }); }

  // Tapping the archer makes him hop.
  archer.addEventListener('click', () => { archer.classList.remove('is-hopping'); void archer.offsetWidth; archer.classList.add('is-hopping'); });
}

export function initFun() {
  initLogos();
  initEyes();
  if (!reduced) initArcher();
}
