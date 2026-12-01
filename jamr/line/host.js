// JAMR host stand: the live line, call / seat / no-show, and walk-ins.
(function () {
  const B = window.JamrBackend, S = B.staff, I = window.JamrStaffI18n;
  const $ = (id) => document.getElementById(id);
  const body = document.body;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const T = {
    en: {
      seat: { any: "first free", inside: "inside", terrace: "terrace", grill: "by the grill" },
      guests: (n) => n === 1 ? "1 guest" : n + " guests", walkin: "walk-in", phone: "phone",
      waited: (m) => `waiting ${m} min`, quote: (m) => `~${m} min`, called: "called", omw: "on the way",
      late: "over 5 min", notify: "Call", seated: "Seated", noShow: "No-show", remove: "Remove", sure: "Sure?",
      sWaiting: (p, g) => [`${p}`, p === 1 ? "party waiting" : "parties waiting", `${g} guests`],
      sPace: (m) => [`${Math.round(m)} min`, "a table frees up every", "last 3 hours"],
      sSeated: (n) => [`${n}`, "seated today", ""], sLost: (n) => [`${n}`, "lost today", "left or no-show"],
      emptyWaiting: "Nobody waiting. Enjoy it while it lasts.", emptyCalled: "No one called right now.",
      needName: "Add a name so you can call them.", badLogin: "That email or password didn't work.", failed: "Couldn't save. Check the connection and try again."
    },
    ar: {
      seat: { any: "أول طاولة", inside: "الداخل", terrace: "التراس", grill: "بجانب الشواية" },
      guests: (n) => n === 1 ? "ضيف واحد" : n === 2 ? "ضيفان" : n + " ضيوف", walkin: "حاضر", phone: "هاتف",
      waited: (m) => `ينتظر منذ ${m} دقيقة`, quote: (m) => `~${m} دقيقة`, called: "تم النداء", omw: "في الطريق",
      late: "تجاوز 5 دقائق", notify: "نادِ", seated: "جلس", noShow: "لم يحضر", remove: "إزالة", sure: "متأكد؟",
      sWaiting: (p, g) => [`${p}`, "مجموعات بالانتظار", `${g} ضيوف`],
      sPace: (m) => [`${Math.round(m)} د`, "تفرغ طاولة كل", "آخر 3 ساعات"],
      sSeated: (n) => [`${n}`, "جلسوا اليوم", ""], sLost: (n) => [`${n}`, "خسرناهم اليوم", "غادروا أو لم يحضروا"],
      emptyWaiting: "لا أحد بالانتظار. استمتع بالهدوء.", emptyCalled: "لا أحد تم النداء عليه الآن.",
      needName: "أضف اسماً لتتمكن من النداء عليه.", badLogin: "البريد أو كلمة المرور غير صحيحة.", failed: "تعذّر الحفظ. تحقق من الاتصال وحاول مجدداً."
    }
  };
  const t = () => T[I.lang];
  let data = { rows: [], pace: 7 }, stop = () => {}, poll = 0, armed = null;

  function setState(s) { body.dataset.state = s; }

  // ---------- sign in ----------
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
    const err = $("login-error"); err.hidden = true;
    try {
      const s = await S.signIn($("s-email").value.trim(), $("s-pass").value);
      if (s && s.notStaff) return setState("denied");
      start();
    } catch (x) { err.textContent = t().badLogin; err.hidden = false; }
  });
  $("sign-out").addEventListener("click", async () => { stop(); clearInterval(poll); await S.signOut(); setState("login"); });

  // ---------- the line ----------
  async function refresh() {
    try { data = await S.line(); render(); } catch (e) { /* keep last view */ }
  }
  function start() {
    setState("ready");
    refresh();
    stop(); stop = S.listen(refresh);
    clearInterval(poll); poll = setInterval(refresh, B.live ? 10000 : 5000);
  }

  const mins = (iso) => Math.max(0, Math.floor((Date.now() - new Date(iso)) / 60000));
  function clock(iso) {
    const s = Math.max(0, Math.floor((Date.now() - new Date(iso)) / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  function stat([big, label, small]) {
    return `<div class="stat"><b>${esc(big)}</b><span>${esc(label)}</span>${small ? `<small>${esc(small)}</small>` : ""}</div>`;
  }

  function render() {
    const L = t(), rows = data.rows;
    const waiting = rows.filter((r) => r.status === "waiting");
    const called = rows.filter((r) => r.status === "notified").sort((a, b) => (a.notified_at || "").localeCompare(b.notified_at || ""));
    const today = new Date().toDateString();
    const isToday = (r) => r.closed_at && new Date(r.closed_at).toDateString() === today;
    const seated = rows.filter((r) => r.status === "seated" && isToday(r)).length;
    const lost = rows.filter((r) => (r.status === "left" || r.status === "no_show") && isToday(r)).length;
    $("stats").innerHTML = stat(L.sWaiting(waiting.length, waiting.reduce((a, r) => a + r.party_size, 0))) + stat(L.sPace(data.pace)) + stat(L.sSeated(seated)) + stat(L.sLost(lost));

    $("called-count").textContent = called.length;
    $("waiting-count").textContent = waiting.length;

    $("called").innerHTML = called.length ? called.map((r) => card(r, "called")).join("") : `<li class="empty">${esc(L.emptyCalled)}</li>`;
    $("waiting").innerHTML = waiting.length ? waiting.map((r, i) => card(r, "waiting", i)).join("") : `<li class="empty">${esc(L.emptyWaiting)}</li>`;
    tick();
  }

  function card(r, kind, ahead) {
    const L = t();
    const quote = kind === "waiting" ? Math.max(5, Math.ceil((ahead * data.pace + (r.party_size >= 5 ? 10 : 0)) / 5) * 5) : 0;
    const tags = [`<span class="tag">${esc(L.seat[r.seating] || L.seat.any)}</span>`, r.source === "walk-in" ? `<span class="tag">${esc(L.walkin)}</span>` : `<span class="tag">${esc(L.phone)}</span>`];
    if (kind === "called" && r.on_my_way) tags.push(`<span class="tag good">✓ ${esc(L.omw)}</span>`);
    const timer = kind === "called"
      ? `<span class="timer" data-since="${esc(r.notified_at)}" data-limit="300">${clock(r.notified_at)}</span>`
      : `<span class="waited" data-mins="${esc(r.created_at)}">${esc(L.waited(mins(r.created_at)))}</span> · <span class="quote">${esc(L.quote(quote))}</span>`;
    const actions = kind === "called"
      ? `<button class="btn btn-sm" data-act="seated" data-id="${esc(r.id)}">${esc(L.seated)}</button><button class="btn btn-sm btn-ghost" data-act="no_show" data-id="${esc(r.id)}">${esc(L.noShow)}</button>`
      : `<button class="btn btn-sm" data-act="notified" data-id="${esc(r.id)}">${esc(L.notify)}</button><button class="btn btn-sm btn-ghost" data-act="seated" data-id="${esc(r.id)}">${esc(L.seated)}</button><button class="text-btn" data-act="left" data-id="${esc(r.id)}">${esc(L.remove)}</button>`;
    return `<li class="guest ${kind}">
      <span class="no">${String(r.ticket_no).padStart(3, "0")}</span>
      <div class="who"><b class="name">${esc(r.name)}</b><span class="meta"><span class="party">${esc(L.guests(r.party_size))}</span>${tags.join("")}</span><span class="time">${timer}</span></div>
      <div class="acts">${actions}</div></li>`;
  }

  // keep timers ticking without re-drawing buttons
  function tick() {
    document.querySelectorAll(".timer").forEach((el) => {
      el.textContent = clock(el.dataset.since);
      const over = (Date.now() - new Date(el.dataset.since)) / 1000 > +el.dataset.limit;
      el.classList.toggle("over", over);
      el.title = over ? t().late : "";
    });
    document.querySelectorAll("[data-mins]").forEach((el) => { el.textContent = t().waited(mins(el.dataset.mins)); });
  }
  setInterval(tick, 1000);

  // actions (removing someone needs a second tap)
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    if (b.dataset.act === "left" && armed !== b.dataset.id) {
      armed = b.dataset.id; b.textContent = t().sure;
      setTimeout(() => { if (armed === b.dataset.id) { armed = null; b.textContent = t().remove; } }, 4000);
      return;
    }
    armed = null;
    b.disabled = true;
    try { await S.setStatus(b.dataset.id, b.dataset.act); await refresh(); }
    catch (x) { b.disabled = false; alertBar(t().failed); }
  });
  function alertBar(msg) { const e = $("walkin-error"); e.textContent = msg; e.hidden = false; $("walkin-form").hidden = false; }

  // ---------- walk-ins ----------
  let wParty = 2;
  const showParty = () => { $("w-party").textContent = wParty; $("w-minus").disabled = wParty <= 1; $("w-plus").disabled = wParty >= 20; };
  $("w-minus").addEventListener("click", () => { wParty = Math.max(1, wParty - 1); showParty(); });
  $("w-plus").addEventListener("click", () => { wParty = Math.min(20, wParty + 1); showParty(); });
  function toggleWalkin(open) {
    $("walkin-form").hidden = !open; $("walkin-open").setAttribute("aria-expanded", String(open));
    $("walkin-error").hidden = true;
    if (open) $("w-name").focus();
  }
  $("walkin-open").addEventListener("click", () => toggleWalkin($("walkin-form").hidden));
  $("walkin-cancel").addEventListener("click", () => toggleWalkin(false));
  $("walkin-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("w-name").value.trim();
    if (!name) { $("walkin-error").textContent = t().needName; $("walkin-error").hidden = false; return; }
    try {
      await S.addWalkIn(name, wParty, $("w-seat").value);
      $("w-name").value = ""; wParty = 2; showParty(); toggleWalkin(false); refresh();
    } catch (x) { $("walkin-error").textContent = t().failed; $("walkin-error").hidden = false; }
  });
  showParty();

  I.onChange(() => { if (body.dataset.state === "ready") render(); });
  boot();
})();
