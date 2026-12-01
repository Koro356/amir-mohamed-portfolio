// JAMR owner's report: one day of the waitlist, two charts and a note written from the numbers.
(function () {
  const B = window.JamrBackend, S = B.staff, I = window.JamrStaffI18n;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const C = { seated: "#1F6FA8", lost: "#C8402A", wait: "#5B4E44", grid: "#E4D8C2", text: "#5B4E44", surface: "#FBF7EF" };

  const T = {
    en: {
      tiles: (d) => [[d.joined, "parties joined", `${d.guests} guests`], [d.seated, "seated", d.joined ? `${Math.round(d.seated / d.joined * 100)}% of the line` : ""],
        [d.avg == null ? "—" : `${d.avg} min`, "average wait", d.max ? `longest ${d.max} min` : ""], [d.lost, "lost", `${d.left} walked away · ${d.noShow} no-show`]],
      seated: "Seated", lost: "Lost (walked away or no-show)", hour: "Hour", joined: "Joined", avgWait: "Avg wait (min)",
      hourLabel: (h) => `${((h + 11) % 12) + 1}${h < 12 || h === 24 ? "am" : "pm"}`, range: (h) => `${T.en.hourLabel(h)}–${T.en.hourLabel(h + 1)}`,
      tipJoin: (h, s, l) => `${T.en.range(h)}: ${s + l} joined · ${s} seated · ${l} lost`, tipWait: (h, w) => `${T.en.range(h)}: ${w} min average`,
      noteTitle: "Note for the day", empty: "No one used the line on this day.",
      p1: (d, day) => `${day}: ${d.joined} ${d.joined === 1 ? "party" : "parties"} (${d.guests} guests) joined the line. ${d.seated} ${d.seated === 1 ? "was" : "were"} seated${d.avg != null ? ` after an average wait of ${d.avg} minutes; the longest was ${d.max}` : ""}.`,
      p2: (bh, bn, wh, w) => `Busiest hour: ${T.en.range(bh)}, with ${bn} ${bn === 1 ? "party" : "parties"}.` + (wh != null ? ` Waits were longest around ${T.en.range(wh)}, about ${w} minutes.` : ""),
      p3: (d, big) => d.lost ? `We lost ${d.lost} ${d.lost === 1 ? "party" : "parties"} (${d.left} walked away, ${d.noShow} didn't come when called)${big ? ` — ${big}% of them were groups of 5 or more` : ""}.` : "Nobody gave up waiting today. 👏",
      tips: { big: (h) => `Quote groups of 5+ a longer wait up front, or hold one big table back around ${h}.`, noShow: "For no-shows: when a called guest passes 5 minutes, call the next party straight away.",
        long: (h) => `Waits ran long around ${h}. An extra pair of hands, or clearing tables faster then, would help.`, walk: (p) => `${p}% of the line were walk-ins. Point them to the QR sign so they can wait outside instead of at the door.`,
        fine: "A smooth day. Keep doing what you did." },
      next: "What to try next time"
    },
    ar: {
      tiles: (d) => [[d.joined, "مجموعات انضمت", `${d.guests} ضيوف`], [d.seated, "جلسوا", d.joined ? `${Math.round(d.seated / d.joined * 100)}٪ من الدور` : ""],
        [d.avg == null ? "—" : `${d.avg} د`, "متوسط الانتظار", d.max ? `الأطول ${d.max} د` : ""], [d.lost, "خسرناهم", `${d.left} غادروا · ${d.noShow} لم يحضروا`]],
      seated: "جلسوا", lost: "خسرناهم (غادروا أو لم يحضروا)", hour: "الساعة", joined: "انضموا", avgWait: "متوسط الانتظار (د)",
      hourLabel: (h) => `${((h + 11) % 12) + 1}${h < 12 || h === 24 ? "ص" : "م"}`, range: (h) => `${T.ar.hourLabel(h)}–${T.ar.hourLabel(h + 1)}`,
      tipJoin: (h, s, l) => `${T.ar.range(h)}: ${s + l} انضموا · ${s} جلسوا · ${l} خسرناهم`, tipWait: (h, w) => `${T.ar.range(h)}: ${w} دقيقة في المتوسط`,
      noteTitle: "ملاحظة عن اليوم", empty: "لم يستخدم أحد الدور في هذا اليوم.",
      p1: (d, day) => `${day}: انضمت ${d.joined} مجموعات (${d.guests} ضيوف) إلى الدور. جلس ${d.seated} منها${d.avg != null ? ` بعد انتظار متوسطه ${d.avg} دقيقة، وأطول انتظار ${d.max} دقيقة` : ""}.`,
      p2: (bh, bn, wh, w) => `أكثر ساعة ازدحاماً: ${T.ar.range(bh)} بـ${bn} مجموعات.` + (wh != null ? ` كان الانتظار أطول حوالي ${T.ar.range(wh)}، نحو ${w} دقيقة.` : ""),
      p3: (d, big) => d.lost ? `خسرنا ${d.lost} مجموعات (${d.left} غادروا، و${d.noShow} لم يحضروا عند النداء)${big ? ` — ${big}٪ منها مجموعات من 5 أشخاص أو أكثر` : ""}.` : "لم يستسلم أحد من الانتظار اليوم. 👏",
      tips: { big: (h) => `أعطِ المجموعات من 5 فأكثر وقت انتظار أطول من البداية، أو احجز طاولة كبيرة حوالي ${h}.`, noShow: "لعدم الحضور: عندما يتجاوز الضيف المنادى 5 دقائق، نادِ المجموعة التالية فوراً.",
        long: (h) => `طال الانتظار حوالي ${h}. يد إضافية أو تجهيز الطاولات أسرع في هذا الوقت سيساعد.`, walk: (p) => `${p}٪ من الدور كانوا حاضرين. وجّههم إلى لافتة QR لينتظروا في الخارج بدل الباب.`,
        fine: "يوم هادئ. استمروا على ما فعلتموه." },
      next: "ما نجرّبه في المرة القادمة"
    }
  };
  const t = () => T[I.lang];
  let rows = [], stop = () => {};

  // ---------- numbers ----------
  function crunch(list) {
    const mins = (a, b) => Math.round((new Date(b) - new Date(a)) / 60000);
    const seated = list.filter((r) => r.status === "seated" && r.closed_at);
    const waits = seated.map((r) => mins(r.created_at, r.closed_at));
    const left = list.filter((r) => r.status === "left").length, noShow = list.filter((r) => r.status === "no_show").length;
    const hours = {};
    list.forEach((r) => {
      const h = new Date(r.created_at).getHours();
      const b = hours[h] || (hours[h] = { seated: 0, lost: 0, waits: [], big: 0, bigLost: 0 });
      if (r.status === "seated") { b.seated++; if (r.closed_at) b.waits.push(mins(r.created_at, r.closed_at)); }
      if (r.status === "left" || r.status === "no_show") { b.lost++; if (r.party_size >= 5) b.bigLost++; }
    });
    const lostRows = list.filter((r) => r.status === "left" || r.status === "no_show");
    return {
      joined: list.length, guests: list.reduce((a, r) => a + r.party_size, 0), seated: seated.length,
      avg: waits.length ? Math.round(waits.reduce((a, b) => a + b, 0) / waits.length) : null, max: waits.length ? Math.max(...waits) : 0,
      left, noShow, lost: left + noShow, hours,
      bigLostShare: lostRows.length ? Math.round(lostRows.filter((r) => r.party_size >= 5).length / lostRows.length * 100) : 0,
      walkShare: list.length ? Math.round(list.filter((r) => r.source === "walk-in").length / list.length * 100) : 0
    };
  }

  // ---------- drawing ----------
  const W = 720, H = 260, P = { l: 40, r: 12, t: 16, b: 34 };
  const stepFor = (v) => (v <= 5 ? 1 : v <= 20 ? 5 : v <= 50 ? 10 : 20);
  function niceMax(v) { const s = stepFor(v); return Math.max(5, Math.ceil(v / s) * s); }
  function topRounded(x, y, w, h, r) { // 4px rounded data-end, square at the baseline
    if (h <= 0) return "";
    r = Math.min(r, h, w / 2);
    return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
  }
  function frame(max, hoursList, label) {
    const plotW = W - P.l - P.r, plotH = H - P.t - P.b, band = plotW / hoursList.length;
    const y = (v) => P.t + plotH - (v / max) * plotH;
    let g = "";
    const s = stepFor(max), ticks = [];
    for (let v = 0; v <= max; v += s) ticks.push(v);
    (ticks.length > 5 ? ticks.filter((_, i) => i % 2 === 0) : ticks).forEach((v) => { g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" stroke="${C.grid}" stroke-width="1"/><text x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="${C.text}">${Math.round(v)}</text>`; });
    hoursList.forEach((h, i) => { g += `<text x="${P.l + band * i + band / 2}" y="${H - 12}" text-anchor="middle" font-size="11" fill="${C.text}">${esc(label(h))}</text>`; });
    return { g, y, band, plotH };
  }
  function hourRange(d) {
    const hs = Object.keys(d.hours).map(Number);
    const lo = Math.min(12, ...hs), hi = Math.max(23, ...hs);
    return Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  }

  function chartJoins(d) {
    const L = t(), hs = hourRange(d);
    const max = niceMax(Math.max(1, ...hs.map((h) => (d.hours[h] ? d.hours[h].seated + d.hours[h].lost : 0))));
    const f = frame(max, hs, L.hourLabel);
    const bw = Math.min(24, f.band * .6);
    let bars = "";
    hs.forEach((h, i) => {
      const b = d.hours[h] || { seated: 0, lost: 0 };
      const x = P.l + f.band * i + (f.band - bw) / 2, base = f.y(0);
      const sh = base - f.y(b.seated), lh = base - f.y(b.lost);
      const gap = sh > 0 && lh > 0 ? 2 : 0;
      const seatedPath = lh > 0 ? `M${x},${base}V${base - sh}H${x + bw}V${base}Z` : topRounded(x, base - sh, bw, sh, 4);
      bars += `<g class="col" data-tip="${esc(L.tipJoin(h, b.seated, b.lost))}">
        <rect class="hit" x="${P.l + f.band * i}" y="${P.t}" width="${f.band}" height="${f.plotH}"/>
        ${sh > 0 ? `<path d="${seatedPath}" fill="${C.seated}"/>` : ""}
        ${lh > 0 ? `<path d="${topRounded(x, base - sh - gap - lh, bw, lh, 4)}" fill="${C.lost}"/>` : ""}</g>`;
    });
    $("r-chart1").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(L.joined)}">${f.g}${bars}</svg><div class="tip" hidden></div>`;
    $("r-legend").innerHTML = `<span><i style="background:${C.seated}"></i>${esc(L.seated)}</span><span><i style="background:${C.lost}"></i>${esc(L.lost)}</span>`;
    $("r-table").innerHTML = `<table><thead><tr><th>${esc(L.hour)}</th><th>${esc(L.joined)}</th><th>${esc(L.seated)}</th><th>${esc(L.lost)}</th><th>${esc(L.avgWait)}</th></tr></thead><tbody>` +
      hs.filter((h) => d.hours[h]).map((h) => { const b = d.hours[h]; const w = b.waits.length ? Math.round(b.waits.reduce((a, c) => a + c, 0) / b.waits.length) : "—";
        return `<tr><td>${esc(L.range(h))}</td><td>${b.seated + b.lost}</td><td>${b.seated}</td><td>${b.lost}</td><td>${w}</td></tr>`; }).join("") + `</tbody></table>`;
    hover($("r-chart1"));
  }

  function chartWaits(d) {
    const L = t(), hs = hourRange(d);
    const avg = (h) => { const b = d.hours[h]; return b && b.waits.length ? Math.round(b.waits.reduce((a, c) => a + c, 0) / b.waits.length) : 0; };
    const peak = Math.max(0, ...hs.map(avg));
    const max = niceMax(Math.max(10, peak));
    const f = frame(max, hs, L.hourLabel);
    const bw = Math.min(24, f.band * .6);
    let bars = "";
    hs.forEach((h, i) => {
      const v = avg(h); if (!v) return;
      const x = P.l + f.band * i + (f.band - bw) / 2, top = f.y(v);
      bars += `<g class="col" data-tip="${esc(L.tipWait(h, v))}"><rect class="hit" x="${P.l + f.band * i}" y="${P.t}" width="${f.band}" height="${f.plotH}"/>
        <path d="${topRounded(x, top, bw, f.y(0) - top, 4)}" fill="${C.wait}"/>
        ${v === peak ? `<text x="${x + bw / 2}" y="${top - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="${C.text}">${v}</text>` : ""}</g>`;
    });
    $("r-chart2").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(L.avgWait)}">${f.g}${bars}</svg><div class="tip" hidden></div>`;
    hover($("r-chart2"));
  }

  function hover(box) {
    const tip = box.querySelector(".tip");
    box.querySelectorAll(".col").forEach((g) => {
      g.addEventListener("pointerenter", () => {
        const r = g.querySelector(".hit").getBoundingClientRect(), b = box.getBoundingClientRect();
        tip.textContent = g.dataset.tip; tip.hidden = false;
        tip.style.left = (r.left - b.left + box.scrollLeft + r.width / 2) + "px"; tip.style.top = (r.top - b.top + 30) + "px";
        g.querySelectorAll("path").forEach((p) => p.style.opacity = "1");
      });
      g.addEventListener("pointerleave", () => { tip.hidden = true; });
    });
  }

  // ---------- the note ----------
  function note(d, dateStr) {
    const L = t();
    if (!d.joined) return `<h2>${esc(L.noteTitle)}</h2><p>${esc(L.empty)}</p>`;
    const day = new Date(dateStr + "T12:00:00").toLocaleDateString(I.lang === "ar" ? "ar-AE" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
    const hs = Object.keys(d.hours).map(Number);
    const busiest = hs.reduce((a, h) => (d.hours[h].seated + d.hours[h].lost > d.hours[a].seated + d.hours[a].lost ? h : a), hs[0]);
    const avgOf = (h) => { const w = d.hours[h].waits; return w.length ? Math.round(w.reduce((a, c) => a + c, 0) / w.length) : 0; };
    const longest = hs.filter((h) => avgOf(h)).reduce((a, h) => (a == null || avgOf(h) > avgOf(a) ? h : a), null);
    const lossPeak = hs.reduce((a, h) => (d.hours[h].lost > (a == null ? 0 : d.hours[a].lost) ? h : a), null);
    const tips = [];
    if (d.lost >= 2 && d.bigLostShare >= 40) tips.push(L.tips.big(L.range(lossPeak != null ? lossPeak : busiest)));
    if (d.noShow >= 2) tips.push(L.tips.noShow);
    if (d.avg != null && longest != null && avgOf(longest) >= 25) tips.push(L.tips.long(L.range(longest)));
    if (d.walkShare >= 25) tips.push(L.tips.walk(d.walkShare));
    if (!tips.length) tips.push(L.tips.fine);
    return `<h2>${esc(L.noteTitle)}</h2>
      <p>${esc(L.p1(d, day))}</p>
      <p>${esc(L.p2(busiest, d.hours[busiest].seated + d.hours[busiest].lost, longest, longest != null ? avgOf(longest) : 0))}</p>
      <p>${esc(L.p3(d, d.lost >= 2 ? d.bigLostShare : 0))}</p>
      <p><b>${esc(L.next)}</b></p><ul>${tips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  }

  function render() {
    const d = crunch(rows), L = t();
    const ds = $("r-date").value, isToday = ds === $("r-date").max;
    document.querySelector(".report-head h1").textContent = isToday ? (I.lang === "ar" ? "تقرير اليوم" : "Today's report")
      : new Date(ds + "T12:00:00").toLocaleDateString(I.lang === "ar" ? "ar-AE" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
    $("r-stats").innerHTML = L.tiles(d).map(([big, label, small]) => `<div class="stat"><b>${esc(big)}</b><span>${esc(label)}</span>${small ? `<small>${esc(small)}</small>` : ""}</div>`).join("");
    $("r-note").innerHTML = note(d, $("r-date").value);
    chartJoins(d); chartWaits(d);
  }

  async function load() {
    try { rows = await S.day($("r-date").value); render(); } catch (e) { rows = []; render(); }
  }

  // ---------- sign in (same as the host stand) ----------
  const body = document.body;
  const setState = (s) => { body.dataset.state = s; };
  const pad = (n) => String(n).padStart(2, "0");
  const now = new Date();
  $("r-date").value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  $("r-date").max = $("r-date").value;
  $("r-date").addEventListener("change", load);

  async function start() {
    setState("ready");
    // Demo early in the day: open on last night so there's an evening to look at.
    if (!B.live) { const today = await S.day($("r-date").value); if (today.filter((r) => r.closed_at).length < 10) { const y = new Date(Date.now() - 86400e3); $("r-date").value = `${y.getFullYear()}-${pad(y.getMonth() + 1)}-${pad(y.getDate())}`; } }
    load(); stop(); stop = S.listen(() => { if ($("r-date").value === $("r-date").max) load(); }); }
  async function boot() {
    I.start();
    if (!B.live) { $("demo-banner").hidden = false; $("demo-hint").hidden = false; }
    const s = await S.session().catch(() => null);
    if (!s) return setState("login");
    if (s.notStaff) return setState("denied");
    start();
  }
  $("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    $("login-error").hidden = true;
    try { const s = await S.signIn($("s-email").value.trim(), $("s-pass").value); if (s && s.notStaff) return setState("denied"); start(); }
    catch (x) { $("login-error").textContent = I.lang === "ar" ? "البريد أو كلمة المرور غير صحيحة." : "That email or password didn't work."; $("login-error").hidden = false; }
  });
  $("sign-out").addEventListener("click", async () => { stop(); await S.signOut(); setState("login"); });
  I.onChange(() => { if (body.dataset.state === "ready") render(); });
  boot();
})();
