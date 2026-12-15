/* A pair of eyes floating in the bottom corner that follow the cursor (or your finger)
   on every page. Self-contained: works as a plain <script> on any page. */
(function () {
  if (window.__koroEyes) return;
  window.__koroEyes = true;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css =
    '.koro-eyes{position:fixed;z-index:45;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));' +
    'display:flex;gap:6px;align-items:center;justify-content:center;width:76px;height:46px;padding:0 9px;border-radius:999px;' +
    'background:#fbf6ee;box-shadow:0 0 0 2px #6e1527,0 10px 22px -8px rgba(74,13,26,.45);cursor:pointer;-webkit-tap-highlight-color:transparent;' +
    'box-sizing:border-box}' +
    '.koro-eyes__eye{position:relative;flex:0 0 auto;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 2px #6e1527;' +
    'display:grid;place-items:center;overflow:hidden;transform-origin:50% 50%}' +
    '.koro-eyes__pupil{position:relative;width:12px;height:12px;border-radius:50%;background:#4a0d1a;will-change:transform}' +
    '.koro-eyes__pupil::after{content:"";position:absolute;top:2px;right:2px;width:3.5px;height:3.5px;border-radius:50%;background:#fbf6ee}' +
    '.koro-eyes.is-blinking .koro-eyes__eye{animation:koro-blink .28s ease-in-out}' +
    '@keyframes koro-blink{50%{transform:scaleY(.08)}}' +
    '@media (max-width:720px){.koro-eyes{width:64px;height:40px;padding:0 7px;gap:5px}.koro-eyes__eye{width:22px;height:22px}.koro-eyes__pupil{width:10px;height:10px}}' +
    '@media (prefers-reduced-motion:no-preference){' +
    '.koro-eyes{animation:koro-hover 3.2s ease-in-out infinite alternate}' +
    '.koro-eyes__pupil{transition:transform .12s linear}' +
    '@keyframes koro-hover{from{translate:0 0}to{translate:0 -7px}}}' +
    '@media print{.koro-eyes{display:none}}';

  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var box = document.createElement('div');
    box.className = 'koro-eyes';
    box.setAttribute('aria-hidden', 'true');
    var pupils = [];
    for (var i = 0; i < 2; i++) {
      var eye = document.createElement('span');
      eye.className = 'koro-eyes__eye';
      var p = document.createElement('span');
      p.className = 'koro-eyes__pupil';
      eye.appendChild(p);
      box.appendChild(eye);
      pupils.push(p);
    }
    document.body.appendChild(box);

    var px = innerWidth / 2, py = innerHeight / 2, raf = 0;
    function frame() {
      raf = 0;
      for (var i = 0; i < pupils.length; i++) {
        var r = pupils[i].parentNode.getBoundingClientRect();
        var dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height / 2);
        var d = Math.hypot(dx, dy) || 1, k = Math.min(r.width * 0.26, d / 10) / d;
        pupils[i].style.transform = 'translate(' + (dx * k).toFixed(2) + 'px,' + (dy * k).toFixed(2) + 'px)';
      }
    }
    function look(e) { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(frame); }
    addEventListener('pointermove', look, { passive: true });
    addEventListener('pointerdown', look, { passive: true });
    addEventListener('resize', function () { if (!raf) raf = requestAnimationFrame(frame); }, { passive: true });
    frame();

    function blink() {
      box.classList.remove('is-blinking'); void box.offsetWidth; box.classList.add('is-blinking');
    }
    box.addEventListener('click', blink);
    if (!reduce) (function loop() { setTimeout(function () { blink(); loop(); }, 3500 + Math.random() * 3500); })();
  }

  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
})();
