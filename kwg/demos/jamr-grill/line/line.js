// JAMR waitlist — guest page ("the buzzer").
// Talks to Supabase through four database functions (see ../supabase/waitlist.sql).
// With no Supabase keys in config.js it runs a local demo instead.
(function () {
  const BACKEND = window.JamrBackend;
  const LIVE = BACKEND.live;
  const CLAIM_SECONDS = 300;
  const KEY = "jamr-ticket";

  // ---------- text ----------
  const AR = {
    "logo.sub": "مشاوي عائلية · منذ ١٩٩٨",
    "demo.banner": "وضع تجريبي: لا يُرسل شيء إلى المطعم.",
    "join.hello": "لا توجد طاولة بعد؟ لا مشكلة.",
    "join.title": "انضم إلى الدور",
    "join.intro": "اترك اسمك واذهب في نزهة قصيرة. سنُنبّه هاتفك عندما تجهز طاولتك.",
    "join.name": "اسمك", "join.party": "كم عددكم؟", "join.seat": "أين تحب أن تجلس؟",
    "seat.any": "أول طاولة تفرغ", "seat.inside": "في الداخل", "seat.terrace": "التراس", "seat.grill": "بجانب الشواية",
    "join.btn": "انضم إلى الدور",
    "wait.hi": "أهلاً", "wait.no": "رقم", "wait.youre": "ترتيبك", "wait.inline": "في الدور",
    "wait.about": "حوالي", "wait.min": "دقيقة",
    "wait.keep": "أبقِ هذه الصفحة مفتوحة. سنُنبّه هاتفك عندما تجهز طاولتك، وستبقى الشاشة مضاءة.",
    "wait.live": "● مباشر — ترتيبك يتحدث تلقائياً",
    "wait.menu": "اقرأ القائمة أثناء الانتظار", "wait.leave": "اترك الدور",
    "demo.call": "تجربة: نادِ على طاولتي",
    "ready.title": "طاولتك جاهزة!", "ready.come": "تفضل إلى مكتب الاستقبال.",
    "ready.left": "متبقٍ لاستلام طاولتك", "ready.omw": "أنا في الطريق",
    "ready.omwDone": "رائع — سنحافظ عليها دافئة لك.",
    "ready.here": "وصلت إلى طاولتي",
    "ready.buzzHint": "سيستمر هاتفك بالتنبيه حتى تضغط أحد الأزرار.",
    "done.again": "انضم إلى الدور مرة أخرى",
    "loading": "لحظة من فضلك…",
    "footer": "موقع من تصميم KWG."
  };
  const T = {
    en: {
      queue: (n) => n === 0 ? "No one is waiting right now — you'd be first." : n === 1 ? "<b>1 party</b> is waiting right now." : `<b>${n} parties</b> are waiting right now.`,
      next: "You're next!", party: (n, s) => `${n === 1 ? "1 guest" : n + " guests"} · ${s}`,
      seat: { any: "wherever's first", inside: "inside", terrace: "terrace", grill: "by the grill" },
      needName: "Please write your name so we know who to call.",
      failed: "We couldn't reach the restaurant. Check your signal and try again.",
      full: "The line is full right now. Please ask at the host stand.",
      leaveConfirm: "Tap again to leave", late: "We're holding your table a little longer — please come now.",
      seated: ["Enjoy your meal!", "You're seated. Sahtein — and tell Khalil if the kofta needs salt."],
      left: ["You've left the line", "No problem. Come back any time — the fire's always on."],
      noShow: ["We missed you", "Your table went to the next guest. Join again and we'll find you another."],
      lost: ["We can't find your ticket", "It may have expired. Join the line again."],
      title: "Get in line · JAMR", readyTitle: "🔔 Your table is ready!",
      toggle: "عربي", toggleLang: "ar", toggleLabel: "اقرأ بالعربية"
    },
    ar: {
      queue: (n) => n === 0 ? "لا أحد ينتظر الآن — ستكون الأول." : n === 1 ? "<b>مجموعة واحدة</b> تنتظر الآن." : `<b>${n} مجموعات</b> تنتظر الآن.`,
      next: "أنت التالي!", party: (n, s) => `${n === 1 ? "ضيف واحد" : n === 2 ? "ضيفان" : n + " ضيوف"} · ${s}`,
      seat: { any: "أول طاولة تفرغ", inside: "في الداخل", terrace: "التراس", grill: "بجانب الشواية" },
      needName: "من فضلك اكتب اسمك لنعرف من ننادي.",
      failed: "تعذّر الاتصال بالمطعم. تحقق من الإشارة وحاول مرة أخرى.",
      full: "الدور ممتلئ الآن. من فضلك اسأل في مكتب الاستقبال.",
      leaveConfirm: "اضغط مرة أخرى للمغادرة", late: "نحتفظ بطاولتك لوقت إضافي قليل — تفضل الآن من فضلك.",
      seated: ["بالهناء والشفاء!", "تم إجلاسكم. صحتين — وأخبروا خليل إن كانت الكفتة تحتاج ملحاً."],
      left: ["لقد غادرت الدور", "لا مشكلة. عد في أي وقت — النار مشتعلة دائماً."],
      noShow: ["افتقدناك", "ذهبت طاولتك للضيف التالي. انضم مجدداً وسنجد لك طاولة أخرى."],
      lost: ["لم نجد تذكرتك", "ربما انتهت صلاحيتها. انضم إلى الدور مرة أخرى."],
      title: "انضم إلى الدور · جمر", readyTitle: "🔔 طاولتك جاهزة!",
      toggle: "English", toggleLang: "en", toggleLabel: "Read in English"
    }
  };

  // ---------- backend (Supabase or the shared demo, see backend.js) ----------
  const store = window.JamrStore;
  const api = BACKEND.guest;

  // ---------- page ----------
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const body = document.body;
  const nodes = document.querySelectorAll("[data-i18n]");
  const EN = {};
  nodes.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });
  let lang = "en";
  let party = 2;
  let ticket = null;
  let stopListening = () => {};
  let pollTimer = 0, countTimer = 0, wakeLock = null, audio = null, leaveArmed = false;

  function setLang(next) {
    lang = next;
    const dict = lang === "ar" ? AR : EN;
    nodes.forEach((el) => { const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
    const t = T[lang];
    const btn = $("lang-toggle");
    btn.textContent = t.toggle; btn.lang = t.toggleLang; btn.setAttribute("aria-label", t.toggleLabel);
    document.title = body.dataset.state === "notified" ? t.readyTitle : t.title;
    renderParty();
    if (ticket) render(ticket);
    showQueue();
  }

  function renderParty() {
    const wrap = $("g-party");
    wrap.innerHTML = "";
    for (let n = 1; n <= 8; n++) {
      const b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", String(n === party));
      b.textContent = n === 8 ? "8+" : String(n);
      b.addEventListener("click", () => { party = n; renderParty(); });
      wrap.appendChild(b);
    }
  }

  async function showQueue() {
    const n = await api.waitingCount().catch(() => null);
    $("queue-now").innerHTML = n == null ? "" : T[lang].queue(n);
  }

  function ordinal(n) {
    if (lang === "ar") return "";
    const s = n % 100 >= 11 && n % 100 <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
    return s;
  }

  function setState(s) {
    body.dataset.state = s;
    document.title = s === "notified" ? T[lang].readyTitle : T[lang].title;
  }

  function render(t) {
    ticket = t;
    const L = T[lang];
    if (!t) { doneScreen(L.lost); return; }
    if (t.status === "waiting") {
      setState("waiting");
      $("w-name").textContent = t.name;
      $("w-no").textContent = String(t.ticket).padStart(3, "0");
      const place = t.ahead + 1;
      $("w-place").textContent = place;
      $("w-suffix").textContent = ordinal(place);
      $("w-place-label").textContent = place === 1 ? L.next : (lang === "ar" ? AR["wait.youre"] : EN["wait.youre"]);
      $("w-place-sub").hidden = place === 1;
      $("w-min").textContent = t.minutes;
      $("w-party").textContent = L.party(t.party, L.seat[t.seating] || L.seat.any);
      keepAwake();
    } else if (t.status === "notified") {
      const first = body.dataset.state !== "notified";
      setState("notified");
      $("r-no").textContent = String(t.ticket).padStart(3, "0");
      $("r-name").textContent = t.name;
      $("omw-btn").hidden = !!t.on_my_way;
      $("buzz-hint").hidden = !!t.on_my_way;
      $("omw-done").hidden = !t.on_my_way;
      startCountdown(t);
      if (first) startBuzzing();
      if (t.on_my_way) stopBuzzing();
      keepAwake();
    } else {
      releaseAwake();
      doneScreen(t.status === "seated" ? L.seated : t.status === "no_show" ? L.noShow : L.left);
    }
  }

  function doneScreen([title, text]) {
    setState("done");
    $("d-title").textContent = title;
    $("d-body").textContent = text;
    stopListening(); clearInterval(pollTimer); clearInterval(countTimer); stopBuzzing();
    store.del(KEY);
  }

  function startCountdown(t) {
    clearInterval(countTimer);
    const skew = Date.now() - new Date(t.now || Date.now()).getTime();
    const start = new Date(t.notified_at || Date.now()).getTime() + skew;
    const tick = () => {
      const left = Math.max(0, CLAIM_SECONDS - Math.floor((Date.now() - start) / 1000));
      $("r-count").textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      if (left === 0) $("r-count-label").textContent = T[lang].late;
    };
    tick();
    countTimer = setInterval(tick, 1000);
  }

  // The buzz: vibrate, three beeps, and a little shake.
  // Keep buzzing every 8 seconds until the guest answers (max 2 minutes).
  let buzzTimer = 0, buzzCount = 0;
  function startBuzzing() {
    stopBuzzing();
    buzzCount = 0;
    buzz();
    buzzTimer = setInterval(() => {
      if (body.dataset.state !== "notified" || ++buzzCount >= 15) return stopBuzzing();
      buzz();
    }, 8000);
  }
  function stopBuzzing() { clearInterval(buzzTimer); buzzTimer = 0; try { navigator.vibrate && navigator.vibrate(0); } catch (e) {} }

  function buzz() {
    try { navigator.vibrate && navigator.vibrate([400, 150, 400, 150, 800]); } catch (e) {}
    try {
      if (audio) {
        const now = audio.currentTime;
        [0, 0.35, 0.7].forEach((d) => {
          const o = audio.createOscillator(), g = audio.createGain();
          o.frequency.value = 880; o.connect(g); g.connect(audio.destination);
          g.gain.setValueAtTime(0.0001, now + d); g.gain.exponentialRampToValueAtTime(0.4, now + d + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, now + d + 0.28);
          o.start(now + d); o.stop(now + d + 0.3);
        });
      }
    } catch (e) {}
    const panel = document.querySelector(".ready");
    panel.classList.remove("ringing"); void panel.offsetWidth; panel.classList.add("ringing");
  }

  // A sleeping phone can't buzz: keep the screen on while waiting.
  async function keepAwake() {
    if (wakeLock || !("wakeLock" in navigator) || document.visibilityState !== "visible") return;
    try { wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; }); } catch (e) {}
  }
  function releaseAwake() { try { wakeLock && wakeLock.release(); } catch (e) {} wakeLock = null; }

  async function refresh() {
    if (!ticket) return;
    try { render(await api.get(ticket.id)); } catch (e) { /* keep showing the last known state */ }
  }

  function follow(t) {
    store.set(KEY, t.id);
    stopListening();
    stopListening = api.listen(t.id, refresh);
    clearInterval(pollTimer);
    pollTimer = setInterval(refresh, LIVE ? 15000 : 3000);
    render(t);
  }

  // ---------- events ----------
  $("join-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("join-error");
    const name = $("g-name").value.trim();
    if (!name) { err.textContent = T[lang].needName; err.hidden = false; $("g-name").focus(); return; }
    err.hidden = true;
    // Unlock sound now, while we have the tap; browsers block audio that starts on its own.
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (e2) {}
    const seat = (document.querySelector('input[name="seat"]:checked') || {}).value || "any";
    const btn = $("join-btn"); btn.disabled = true;
    try { follow(await api.join(name, party, seat, lang)); }
    catch (e2) { err.textContent = /line_full/.test(String(e2 && e2.message)) ? T[lang].full : T[lang].failed; err.hidden = false; }
    finally { btn.disabled = false; }
  });

  $("leave-btn").addEventListener("click", async () => {
    const b = $("leave-btn");
    if (!leaveArmed) { leaveArmed = true; b.textContent = T[lang].leaveConfirm; setTimeout(() => { leaveArmed = false; b.textContent = (lang === "ar" ? AR : EN)["wait.leave"]; }, 4000); return; }
    leaveArmed = false;
    try { render(await api.leave(ticket.id)); } catch (e) {}
  });

  $("omw-btn").addEventListener("click", async () => { stopBuzzing(); try { render(await api.onMyWay(ticket.id)); } catch (e) {} });
  // "I'm at my table": stops the timer and closes the ticket as seated.
  $("here-btn").addEventListener("click", async () => {
    stopBuzzing(); clearInterval(countTimer); $("here-btn").disabled = true;
    try { render(await api.arrived(ticket.id)); } catch (e) { $("here-btn").disabled = false; }
  });
  $("again-btn").addEventListener("click", () => { ticket = null; setState("join"); showQueue(); $("g-name").focus(); });
  $("lang-toggle").addEventListener("click", () => { const n = lang === "ar" ? "en" : "ar"; setLang(n); store.set("jamr-lang", n); });
  if (!LIVE) {
    $("demo-banner").hidden = false;
    $("demo-call").hidden = false;
    $("demo-call").addEventListener("click", async () => render(await api.call(ticket.id)));
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { refresh(); if (ticket && ticket.status !== "done") keepAwake(); } });

  // ---------- start ----------
  const initial = store.get("jamr-lang") || ((navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en");
  setLang(initial === "ar" ? "ar" : "en");
  const saved = store.get(KEY);
  if (saved) {
    api.get(saved).then((t) => { if (t && (t.status === "waiting" || t.status === "notified")) follow(t); else { store.del(KEY); setState("join"); } })
      .catch(() => setState("join"));
  } else {
    setState("join");
  }
})();
