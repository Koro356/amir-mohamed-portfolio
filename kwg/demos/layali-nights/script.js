// LAYALI — language switch, countdown, line-up tabs, ticket builder, workshops, stalls, FAQ.
(function () {
  const WA = "971558910354"; // WhatsApp for tickets (digits only, with country code)
  const OPENS = new Date("2026-12-17T17:00:00+04:00");
  const ENDS = new Date("2026-12-20T01:00:00+04:00");

  const AR = {
    "skip": "تخطَّ إلى المحتوى",
    "nav.nights": "الليالي", "nav.tickets": "التذاكر", "nav.workshops": "الورش", "nav.makers": "الطعام والحِرف", "nav.visit": "الزيارة",
    "cta.tickets": "احصل على التذاكر",
    "hero.kicker": "سوق ليلي شتوي · خور دبي",
    "hero.t1": "ثلاث ليالٍ", "hero.t2": "تحت الفوانيس.",
    "hero.dates": "الخميس ١٧ – السبت ١٩ ديسمبر · من ٥ مساءً حتى وقت متأخر",
    "cd.days": "يوم", "cd.hours": "ساعة", "cd.min": "دقيقة", "cd.sec": "ثانية", "cd.label": "حتى تُضاء الفوانيس",
    "hero.lineup": "شاهد البرنامج",
    "nights.kicker": "البرنامج", "nights.title": "لكل ليلة <em>مزاجها.</em>",
    "tk.kicker": "التذاكر", "tk.title": "اختر لياليك. <em>وأحضر أحبابك.</em>",
    "tk.lead": "الأطفال دون ٤ سنوات مجاناً. كل تذكرة تشمل جميع العروض الموسيقية والسينما وسوق الحِرف.",
    "tk.order": "طلبك", "tk.which": "أي ليلة؟", "tk.adults": "بالغون", "tk.kids": "أطفال ٤–١٢", "tk.total": "المجموع",
    "tk.send": "احصل على التذاكر عبر واتساب",
    "tk.fine": "نرسل لك تذاكر QR ورابط الدفع. التذاكر غير قابلة للاسترداد، لكن يمكنك نقلها لليلة أخرى قبل ٢٤ ساعة.",
    "ws.kicker": "الورش", "ws.title": "اصنع شيئاً <em>تأخذه معك.</em>", "ws.lead": "مجموعات صغيرة كل ليلة، والمواد مشمولة. تحتاج أيضاً تذكرة دخول للسوق.",
    "mk.kicker": "الطعام والحِرف", "mk.title": "أربعون كشكاً. <em>تعال جائعاً.</em>",
    "vd.title": "لديك ما تبيعه؟", "vd.body": "يُغلق التقديم على الأكشاك في ٨ ديسمبر. نرحّب بشاحنات الطعام والحرفيين والعلامات الصغيرة.", "vd.cta": "قدّم على كشك",
    "v.kicker": "الزيارة", "v.title": "اتبع <em>الفوانيس.</em>",
    "v.whereL": "المكان", "v.where": "بستان الفوانيس، واجهة خور دبي، بجانب محطة العبرة",
    "v.whenL": "الموعد", "v.when": "١٧–١٩ ديسمبر · تفتح البوابات ٥ مساءً · آخر دخول ١١ مساءً · الإغلاق ١ بعد منتصف الليل",
    "v.getL": "الوصول", "v.get": "المترو حتى محطة الغبيبة ثم ٦ دقائق مشياً. مواقف مدفوعة في موقف الخور، وحافلة مجانية كل ١٥ دقيقة.",
    "v.waL": "واتساب",
    "footer": "موقع من تصميم KWG."
  };

  const NIGHTS = [
    { day: { en: "Thu 17", ar: "الخميس ١٧" }, theme: { en: "Oud & Embers", ar: "عود وجمر" }, date: { en: "Thursday 17 December", ar: "الخميس ١٧ ديسمبر" },
      intro: { en: "Opening night is slow and warm: strings, storytelling and the first lanterns going up over the water.", ar: "ليلة الافتتاح هادئة ودافئة: أوتار وحكايات وأول الفوانيس تُضاء فوق الماء." },
      slots: [["17:00", "Gates open · makers' souk", "تفتح البوابات · سوق الحِرف", "Whole market", "كل السوق"],
        ["18:30", "Hamdan Al Oud Trio", "ثلاثي حمدان للعود", "Lantern Stage", "مسرح الفانوس"],
        ["19:30", "Live calligraphy mural", "جدارية خط عربي مباشرة", "Ink Wall", "جدار الحبر", ""],
        ["20:30", "Sawt Al Bahr — Gulf sea songs", "صوت البحر — أغاني البحر الخليجية", "Lantern Stage", "مسرح الفانوس", "star"],
        ["22:00", "The lantern lighting", "إضاءة الفوانيس", "The waterfront", "الواجهة البحرية", "star"]] },
    { day: { en: "Fri 18", ar: "الجمعة ١٨" }, theme: { en: "Street Beats", ar: "إيقاعات الشارع" }, date: { en: "Friday 18 December", ar: "الجمعة ١٨ ديسمبر" },
      intro: { en: "The loud one. Family afternoon first, then dabke, electric oud and a DJ until late.", ar: "الليلة الصاخبة. عصرية عائلية أولاً، ثم دبكة وعود كهربائي ودي جي حتى وقت متأخر." },
      slots: [["16:00", "Family afternoon & kids' lantern corner", "عصرية عائلية وركن فوانيس الأطفال", "Kids' Courtyard", "ساحة الأطفال"],
        ["18:00", "DJ Noor — vinyl from the 70s Gulf", "دي جي نور — أسطوانات خليجية من السبعينات", "Courtyard", "الساحة"],
        ["20:00", "Dabke circle — everyone joins", "حلقة دبكة — الجميع يشارك", "Courtyard", "الساحة"],
        ["21:30", "Sami K — electric oud", "سامي ك — عود كهربائي", "Lantern Stage", "مسرح الفانوس", "star"],
        ["23:00", "Layla Rose — closing set", "ليلى روز — الختام", "Lantern Stage", "مسرح الفانوس"]] },
    { day: { en: "Sat 19", ar: "السبت ١٩" }, theme: { en: "Cinema & Stars", ar: "سينما ونجوم" }, date: { en: "Saturday 19 December", ar: "السبت ١٩ ديسمبر" },
      intro: { en: "Bring a blanket. Short films from the Gulf, a classic on the big screen, and a finale over the Creek.", ar: "أحضر بطانية. أفلام قصيرة من الخليج، وفيلم كلاسيكي على الشاشة الكبيرة، وختام فوق الخور." },
      slots: [["17:00", "Last night of the makers' souk", "الليلة الأخيرة لسوق الحِرف", "Whole market", "كل السوق"],
        ["19:00", "Short films from the Gulf", "أفلام قصيرة من الخليج", "Open-air cinema", "السينما المكشوفة"],
        ["20:30", "Classic Arabic film night", "ليلة الفيلم العربي الكلاسيكي", "Open-air cinema", "السينما المكشوفة", "star"],
        ["22:30", "Fireworks over the Creek", "ألعاب نارية فوق الخور", "The waterfront", "الواجهة البحرية", "star"]] }
  ];

  const PASSES = {
    night: { en: ["One night", "Any one of the three nights."], ar: ["ليلة واحدة", "أي ليلة من الليالي الثلاث."], adult: 45, kid: 20, perNight: true },
    pass: { en: ["3-night pass", "Come every night, skip the queue after night one."], ar: ["تذكرة ٣ ليالٍ", "تعال كل ليلة، وتخطَّ الطابور بعد الليلة الأولى."], adult: 110, kid: 50, perNight: false, badge: { en: "Best value", ar: "الأوفر" } },
    vip: { en: ["Majlis VIP", "A lounge seat by the stage, karak & dates, fast-lane entry."], ar: ["مجلس كبار الزوار", "مقعد في الصالة قرب المسرح، كرك وتمر، ودخول سريع."], adult: 295, kid: 150, perNight: true }
  };

  const WORKSHOPS = [
    { ico: '<svg viewBox="0 0 40 40"><path d="M8 32l6-2 16-16-4-4L10 26z"/><path d="M24 12l4 4M8 32l2-6"/></svg>', en: ["Arabic calligraphy", "Learn the reed pen and write your name in Thuluth."], ar: ["الخط العربي", "تعلّم القلم القصبي واكتب اسمك بخط الثلث."], price: 150, min: 90 },
    { ico: '<svg viewBox="0 0 40 40"><path d="M12 10h16M14 10c-6 6-6 14 0 20h12c6-6 6-14 0-20"/><path d="M8 34h24"/></svg>', en: ["Pottery wheel", "Throw a small bowl; we glaze and fire it for you to collect."], ar: ["عجلة الفخار", "اصنع وعاءً صغيراً، ونحن نلوّنه ونحرقه لتستلمه لاحقاً."], price: 180, min: 120 },
    { ico: '<svg viewBox="0 0 40 40"><path d="M17 6h6v5h-6z"/><path d="M15 11h10l3 6v15a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V17z"/><path d="M12 22h16"/></svg>', en: ["Oud & attar blending", "Mix your own perfume oil from oud, rose and amber."], ar: ["مزج العود والعطور", "امزج زيت عطرك الخاص من العود والورد والعنبر."], price: 220, min: 75 },
    { ico: '<svg viewBox="0 0 40 40"><path d="M20 4v4M15 8h10l3 5H12zM12 13h16v13a8 8 0 0 1-16 0zM17 34h6M20 32v4"/><path d="M12 19h16"/></svg>', en: ["Lantern making (kids)", "Paper lanterns for ages 5–12. Parents welcome to help."], ar: ["صناعة الفوانيس (للأطفال)", "فوانيس ورقية للأعمار ٥–١٢. يمكن للأهل المساعدة."], price: 80, min: 60 }
  ];

  const STALLS = [
    ["food", "🔥", "JAMR Grill", "جمر للمشاوي", "Charcoal skewers & saj bread", "أسياخ على الفحم وخبز صاج"],
    ["food", "🍯", "Luqaimat Lane", "درب اللقيمات", "Hot honey dumplings, made to order", "لقيمات ساخنة بالعسل عند الطلب"],
    ["food", "🧀", "Kunafa Cart", "عربة الكنافة", "Stretchy cheese kunafa, Nabulsi style", "كنافة بالجبن على الطريقة النابلسية"],
    ["food", "🌽", "Fire & Chestnuts", "نار وكستناء", "Roast chestnuts and grilled corn", "كستناء محمّصة وذرة مشوية"],
    ["drinks", "☕", "ROSÉ Café cart", "عربة مقهى روزيه", "Rosé lattes and hot chocolate", "روزيه لاتيه وشوكولاتة ساخنة"],
    ["drinks", "🫖", "Karak House", "بيت الكرك", "Karak, saffron milk and mint tea", "كرك وحليب بالزعفران وشاي بالنعناع"],
    ["makers", "🏺", "Turab Ceramics", "خزف تراب", "Handmade cups and plates", "أكواب وصحون مصنوعة يدوياً"],
    ["makers", "🌹", "Oud & Amber", "عود وعنبر", "Small-batch perfume oils", "زيوت عطرية بكميات صغيرة"],
    ["makers", "✒️", "Ink & Reed", "حبر وقصب", "Calligraphy prints and cards", "لوحات وبطاقات بالخط العربي"],
    ["makers", "🧵", "Sadu Threads", "خيوط السدو", "Woven bags, cushions and rugs", "حقائب ووسائد وسجاد منسوج"],
    ["makers", "📷", "Old Dubai Prints", "صور دبي القديمة", "Archive photos of the Creek", "صور أرشيفية للخور"],
    ["drinks", "🍹", "Squeeze", "عصّارة", "Fresh juice and lemon-mint", "عصائر طازجة وليمون بالنعناع"]
  ];
  const FILTERS = { all: { en: "All", ar: "الكل" }, food: { en: "Food", ar: "طعام" }, drinks: { en: "Drinks", ar: "مشروبات" }, makers: { en: "Makers", ar: "حِرف" } };

  const FAQ = [
    [["Can I bring the kids?", "Yes! Under-4s are free and Friday afternoon has a kids' lantern corner. Pushchairs are fine everywhere."], ["هل يمكنني إحضار الأطفال؟", "نعم! الأطفال دون ٤ سنوات مجاناً، وعصر الجمعة فيه ركن فوانيس للأطفال. عربات الأطفال مسموحة في كل مكان."]],
    [["Will it be cold?", "Evenings by the water can drop to 17°C. Bring a light jacket; there are heaters by the seating areas."], ["هل سيكون الجو بارداً؟", "قد تنخفض الحرارة مساءً قرب الماء إلى ١٧ درجة. أحضر جاكيت خفيفاً، وهناك دفايات قرب أماكن الجلوس."]],
    [["Do stalls take cards?", "Nearly all do. A few makers prefer cash, and there's an ATM at gate A."], ["هل تقبل الأكشاك البطاقات؟", "معظمها نعم. بعض الحرفيين يفضّلون النقد، ويوجد صراف آلي عند البوابة A."]],
    [["Can I leave and come back?", "Yes, on the same night. Keep your wristband on."], ["هل يمكنني الخروج والعودة؟", "نعم، في نفس الليلة. أبقِ السوار في يدك."]],
    [["Is it accessible?", "Paths are step-free, there are accessible toilets, and you can borrow a wheelchair at the info tent."], ["هل المكان مهيأ لأصحاب الهمم؟", "الممرات بدون درجات، وتوجد دورات مياه مهيأة، ويمكنك استعارة كرسي متحرك من خيمة المعلومات."]],
    [["Is there a prayer area?", "Yes, by gate B, with separate areas for men and women."], ["هل يوجد مصلّى؟", "نعم، قرب البوابة B، مع أماكن منفصلة للرجال والنساء."]],
    [["Can I bring my dog?", "Sorry, only service animals — it gets busy and loud."], ["هل يمكنني إحضار كلبي؟", "للأسف، فقط حيوانات الخدمة — المكان مزدحم وصاخب."]]
  ];

  const T = {
    en: {
      cur: "AED", perNight: "per adult / night", perPass: "per adult, 3 nights", kid: (p) => `kids AED ${p}`, all3: "All three nights",
      total: (n) => `AED ${n.toLocaleString("en")}`, spots: (n) => n <= 3 ? `only ${n} spots left` : `${n} spots left`, min: (m) => `${m} min`, book: "Book on WhatsApp",
      wsMsg: (w, d) => `Hi LAYALI! I'd like to book the ${w} workshop on ${d}.`,
      order: (o) => `Hi LAYALI! I'd like ${o.ad} adult${o.ad === 1 ? "" : "s"}${o.kid ? ` + ${o.kid} kid${o.kid === 1 ? "" : "s"}` : ""} · ${o.name} · ${o.when}. Total AED ${o.total}.`,
      needOne: "Add at least one adult or child.", live: "The market is open tonight!", over: "That's a wrap — see you next winter.",
      title: "LAYALI · Three nights under the lanterns", toggle: "عربي", toggleLang: "ar", label: "اقرأ بالعربية"
    },
    ar: {
      cur: "درهم", perNight: "للبالغ / لليلة", perPass: "للبالغ، ٣ ليالٍ", kid: (p) => `الأطفال ${p} درهم`, all3: "الليالي الثلاث",
      total: (n) => `${n.toLocaleString("en")} درهم`, spots: (n) => n <= 3 ? `بقي ${n} أماكن فقط` : `بقي ${n} أماكن`, min: (m) => `${m} دقيقة`, book: "احجز عبر واتساب",
      wsMsg: (w, d) => `مرحباً ليالي! أرغب في حجز ورشة ${w} يوم ${d}.`,
      order: (o) => `مرحباً ليالي! أرغب في ${o.ad} ${o.ad === 1 ? "تذكرة بالغ" : "تذاكر بالغين"}${o.kid ? ` و${o.kid} ${o.kid === 1 ? "تذكرة طفل" : "تذاكر أطفال"}` : ""} · ${o.name} · ${o.when}. المجموع ${o.total} درهم.`,
      needOne: "أضف بالغاً أو طفلاً واحداً على الأقل.", live: "السوق مفتوح الليلة!", over: "انتهت الليالي — نراكم الشتاء القادم.",
      title: "ليالي · ثلاث ليالٍ تحت الفوانيس", toggle: "English", toggleLang: "en", label: "Read in English"
    }
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wa = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
  const nodes = document.querySelectorAll("[data-i18n]");
  const EN = {};
  nodes.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  let lang = "en", night = 0, pass = "night", orderNight = 0, ad = 2, kid = 0, filter = "all";
  const L = () => T[lang];

  // ---------- countdown ----------
  const pad = (n) => String(n).padStart(2, "0");
  function tickCountdown() {
    const now = Date.now(), cd = $("countdown"), label = $("cd-label");
    if (now >= ENDS) { cd.hidden = true; label.textContent = L().over; return; }
    if (now >= OPENS) { cd.hidden = true; label.textContent = L().live; return; }
    let s = Math.floor((OPENS - now) / 1000);
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    $("cd-d").textContent = pad(d); $("cd-h").textContent = pad(h); $("cd-m").textContent = pad(m); $("cd-s").textContent = pad(s);
  }

  // ---------- nights ----------
  function renderNights() {
    $("night-tabs").innerHTML = NIGHTS.map((n, i) =>
      `<button class="night-tab" type="button" role="tab" id="nt-${i}" aria-controls="night-panel" aria-selected="${i === night}" data-night="${i}"><b>${esc(n.day[lang])}</b><span>${esc(n.theme[lang])}</span></button>`).join("");
    const n = NIGHTS[night];
    $("night-panel").setAttribute("aria-labelledby", "nt-" + night);
    $("night-panel").innerHTML = `<p class="night-intro">${esc(n.intro[lang])}</p><ol class="slots">` + n.slots.map(([time, en, ar, wEn, wAr, star]) =>
      `<li class="slot${star ? " star" : ""}"><time>${time}</time><span class="act">${esc(lang === "ar" ? ar : en)}</span><span class="where">${esc(lang === "ar" ? wAr : wEn)}</span></li>`).join("") + `</ol>`;
  }
  $("night-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-night]"); if (b) { night = +b.dataset.night; renderNights(); } });

  // ---------- tickets ----------
  function renderPasses() {
    $("passes").innerHTML = Object.entries(PASSES).map(([k, p]) =>
      `<button class="pass" type="button" role="radio" aria-checked="${k === pass}" data-pass="${k}">
        ${p.badge ? `<span class="badge">${esc(p.badge[lang])}</span>` : ""}
        <span class="name">${esc(p[lang][0])}</span><span class="desc">${esc(p[lang][1])}</span>
        <span class="price"><b>${p.adult}</b><small>${esc(L().cur)} ${esc(p.perNight ? L().perNight : L().perPass)}</small><br><small>${esc(L().kid(p.kid))}</small></span></button>`).join("");
    const p = PASSES[pass];
    $("night-row").hidden = !p.perNight;
    $("night-chips").innerHTML = NIGHTS.map((n, i) => `<button class="chip" type="button" role="radio" aria-checked="${i === orderNight}" data-on="${i}">${esc(n.day[lang])}</button>`).join("");
    updateOrder();
  }
  function updateOrder() {
    const p = PASSES[pass];
    const total = ad * p.adult + kid * p.kid;
    $("ad").textContent = ad; $("kid").textContent = kid;
    document.querySelector('[data-step="ad,-1"]').disabled = ad <= 0;
    document.querySelector('[data-step="kid,-1"]').disabled = kid <= 0;
    document.querySelectorAll('[data-step$=",1"]').forEach((b) => { b.disabled = ad + kid >= 20; });
    $("total").textContent = L().total(total);
    const send = $("order-send");
    if (ad + kid === 0) { $("order-msg").textContent = L().needOne; send.setAttribute("aria-disabled", "true"); send.removeAttribute("href"); return; }
    const msg = L().order({ ad, kid, total, name: p[lang][0], when: p.perNight ? NIGHTS[orderNight].date[lang] : L().all3 });
    $("order-msg").textContent = msg;
    send.removeAttribute("aria-disabled");
    send.href = wa(msg);
  }
  $("passes").addEventListener("click", (e) => { const b = e.target.closest("[data-pass]"); if (b) { pass = b.dataset.pass; renderPasses(); } });
  $("night-chips").addEventListener("click", (e) => { const b = e.target.closest("[data-on]"); if (b) { orderNight = +b.dataset.on; renderPasses(); } });
  document.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => {
    const [who, d] = b.dataset.step.split(",");
    if (who === "ad") ad = Math.max(0, ad + +d); else kid = Math.max(0, kid + +d);
    updateOrder();
  }));
  $("order").addEventListener("submit", (e) => e.preventDefault());

  // ---------- workshops ----------
  function renderWorkshops() {
    const day = NIGHTS[night].date[lang];
    $("ws-grid").innerHTML = WORKSHOPS.map((w, i) => {
      const left = [6, 3, 8, 2, 9, 5, 4, 7, 1, 6, 3, 5][(i * 3 + night) % 12];
      return `<article class="ws"><span class="ico" aria-hidden="true">${w.ico}</span><h3>${esc(w[lang][0])}</h3><p>${esc(w[lang][1])}</p>
        <p class="meta"><b>${lang === "ar" ? w.price + " درهم" : "AED " + w.price}</b><span>${esc(L().min(w.min))}</span><span class="spots${left <= 3 ? " low" : ""}">${esc(L().spots(left))}</span></p>
        <a class="btn" href="${wa(L().wsMsg(w[lang][0], day))}" target="_blank" rel="noopener">${esc(L().book)}</a></article>`;
    }).join("");
  }

  // ---------- stalls ----------
  function renderStalls() {
    $("mk-filters").innerHTML = Object.entries(FILTERS).map(([k, f]) => `<button type="button" aria-pressed="${k === filter}" data-f="${k}">${esc(f[lang])}</button>`).join("");
    $("stalls").innerHTML = STALLS.filter((s) => filter === "all" || s[0] === filter).map(([cat, emo, en, ar, dEn, dAr]) =>
      `<li class="stall ${cat}"><span class="mono" aria-hidden="true">${esc((lang === "ar" ? ar : en).replace(/^(The|ال)\s*/, "").charAt(0))}</span><b>${esc(lang === "ar" ? ar : en)}</b><span>${esc(lang === "ar" ? dAr : dEn)}</span><span class="tag">${esc(FILTERS[cat][lang])}</span></li>`).join("");
  }
  $("mk-filters").addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (b) { filter = b.dataset.f; renderStalls(); } });

  // ---------- FAQ ----------
  function renderFaq() {
    $("faq").innerHTML = FAQ.map((q) => { const [qq, a] = lang === "ar" ? q[1] : q[0]; return `<details><summary>${esc(qq)}</summary><p>${esc(a)}</p></details>`; }).join("");
  }

  // ---------- language ----------
  function setLang(next) {
    lang = next;
    const dict = lang === "ar" ? AR : EN;
    nodes.forEach((el) => { const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = L().title;
    const b = $("lang-toggle"); b.textContent = L().toggle; b.lang = L().toggleLang; b.setAttribute("aria-label", L().label);
    renderNights(); renderPasses(); renderWorkshops(); renderStalls(); renderFaq(); tickCountdown();
  }
  $("lang-toggle").addEventListener("click", () => { const n = lang === "ar" ? "en" : "ar"; setLang(n); store.set("layali-lang", n); });
  $("night-tabs").addEventListener("click", renderWorkshops);

  const saved = store.get("layali-lang");
  setLang(saved === "ar" || (!saved && (navigator.language || "").toLowerCase().startsWith("ar")) ? "ar" : "en");
  setInterval(tickCountdown, 1000);
})();
