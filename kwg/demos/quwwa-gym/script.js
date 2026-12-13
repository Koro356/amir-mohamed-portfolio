// QUWWA Gym — language switch, timetable, WhatsApp booking, coach tilt
(function () {
  const WA = "971558910354"; // WhatsApp number for bookings (digits only, with country code)

  const AR = {
    "skip": "تخطَّ إلى المحتوى",
    "nav.classes": "الحصص", "nav.plans": "الباقات", "nav.coaches": "المدربون", "nav.visit": "زورونا", "nav.cta": "تجربة مجانية",
    "hero.ghost": "قوّة",
    "hero.kicker": "دبي · القوة واللياقة البدنية",
    "hero.title": "القوّة<br><span class=\"hl\">تُبنى هنا.</span>",
    "hero.lead": "حصص جماعية صغيرة بإشراف مدرب لكل المستويات. لم ترفع وزناً من قبل؟ ممتاز. مدربك يعرف اسمك وأرقامك وخطوتك التالية.",
    "hero.cta1": "ابدأ تجربتك المجانية ٧ أيام",
    "hero.cta2": "شاهد جدول الحصص",
    "stat.1l": "مفتوح", "stat.1": "٦ص–١١م", "stat.2l": "حصة يومياً", "stat.3l": "الحد الأقصى للحصة",
    "hero.tag": "الحصة الأولى مجاناً. بدون عقد.",
    "m.1": "القوة", "m.2": "HIIT", "m.3": "الملاكمة", "m.4": "المرونة", "m.5": "التدريب الشخصي",
    "types.kicker": "٠١ · ماذا ندرّب",
    "types.title": "أربع طرق لتصبح أقوى",
    "t.strength": "القوة", "t.strengthD": "سكوات وضغط ورفعة مميتة. تقنية بإشراف مدرب وبرنامج يتابع أرقامك.",
    "t.hiit": "HIIT", "t.hiitD": "فترات قصيرة وقوية على الدراجات والزلاجات وآلات التجديف. ستتعرّق، وستبتسم بعدها.",
    "t.boxing": "الملاكمة", "t.boxingD": "قفازات وأكياس وحركة قدمين. تعلّم تركيبات لكمات حقيقية دون أن تتلقى ضربة.",
    "t.m60": "٦٠ دقيقة", "t.m45": "٤٥ دقيقة", "t.m50": "٥٠ دقيقة",
    "t.mobility": "المرونة", "t.mobilityD": "تمارين إطالة ومفاصل لتتحرك أفضل وتتعافى أسرع وترفع أكثر.",
    "tt.kicker": "٠٢ · جدول الحصص",
    "tt.title": "اختر حصتك. واحجزها عبر واتساب.",
    "plans.kicker": "٠٣ · الباقات",
    "plans.title": "أسعار بسيطة. بدون رسوم تسجيل.",
    "p.trial": "تجربة مجانية", "p.trialU": "درهم · ٧ أيام",
    "p.trial1": "أي حصة طوال الأسبوع", "p.trial2": "جلسة تعارف مع مدرب", "p.trial3": "بدون بطاقة دفع",
    "p.cta": "احجز عبر واتساب",
    "p.starter": "البداية", "p.month": "درهم / شهرياً",
    "p.starter1": "٨ حصص شهرياً", "p.starter2": "تقييم للتقدم كل ٤ أسابيع", "p.starter3": "صالة مفتوحة في عطلة نهاية الأسبوع",
    "p.popular": "الأكثر طلباً", "p.unlimited": "غير محدودة",
    "p.unl1": "حصص غير محدودة", "p.unl2": "برنامج شخصي في التطبيق", "p.unl3": "صالة مفتوحة يومياً", "p.unl4": "جلسة تدريب شخصي مجانية شهرياً",
    "p.pt": "تدريب شخصي", "p.from": "يبدأ من", "p.session": "درهم / الجلسة",
    "p.pt1": "تدريب فردي، ٦٠ دقيقة", "p.pt2": "باقة ١٠ جلسات بـ ٢٬٢٠٠ درهم", "p.pt3": "إرشادات غذائية مشمولة",
    "plans.note": "الأسعار بالدرهم الإماراتي وتشمل ضريبة القيمة المضافة. يمكنك تجميد اشتراكك في أي وقت أثناء السفر.",
    "co.kicker": "٠٤ · المدربون",
    "co.title": "الفريق الذي يقف في صفّك",
    "co.1": "عمر حداد", "co.1d": "المدرب الرئيسي · القوة ورفع الأثقال",
    "co.2": "سارة المنصوري", "co.2d": "HIIT واللياقة",
    "co.3": "يوسف كريم", "co.3d": "الملاكمة",
    "co.4": "لينا فرح", "co.4d": "المرونة والتعافي",
    "r.kicker": "٠٥ · النتائج",
    "r.title": "خطوات صغيرة. أرقام كبيرة.",
    "r.note": "قصص أعضاء افتراضية لهذا الموقع التجريبي.",
    "r.1": "«اثنا عشر أسبوعاً مع باقة البداية. أخيراً صرت أحب الصباح.» <b>— هنا، ٢٩</b>",
    "r.2": "«رفعتي المميتة ارتفعت من ٦٠ إلى ١٠٠ كغ خلال ستة أشهر.» <b>— فيصل، ٣٤</b>",
    "r.3": "«أول ٥ كم ركض دون توقف، بعد HIIT مرتين أسبوعياً.» <b>— مايا، ٤١</b>",
    "v.kicker": "٠٦ · زورونا",
    "v.title": "أسبوعك الأول علينا.",
    "v.addrL": "موقعنا", "v.addr": "مستودع ١٢، القوز الصناعية ٣، دبي",
    "v.hoursL": "الأوقات", "v.hours": "الاثنين–السبت ٦ص–١١م · الأحد ٨ص–٨م",
    "v.waL": "واتساب",
    "v.parkL": "المواقف", "v.park": "مجانية أمام الباب مباشرة",
    "footer": "موقع من تصميم KWG."
  };

  // ---- Timetable data ----
  const CLASSES = {
    strength: { en: "Strength", ar: "القوة", coach: { en: "Omar", ar: "عمر" }, min: 60, level: "all" },
    hiit:     { en: "HIIT", ar: "HIIT", coach: { en: "Sara", ar: "سارة" }, min: 45, level: "all" },
    boxing:   { en: "Boxing", ar: "الملاكمة", coach: { en: "Yousef", ar: "يوسف" }, min: 50, level: "mid" },
    mobility: { en: "Mobility", ar: "المرونة", coach: { en: "Lina", ar: "لينا" }, min: 45, level: "all" }
  };
  const A = [["06:00","hiit"],["07:15","strength"],["09:00","mobility"],["12:30","hiit"],["17:30","strength"],["18:45","boxing"],["20:00","hiit"],["21:00","mobility"]];
  const B = [["06:00","strength"],["07:15","boxing"],["12:30","strength"],["17:30","hiit"],["18:45","strength"],["20:00","boxing"],["21:00","mobility"]];
  const SAT = [["08:00","strength"],["09:15","hiit"],["10:30","boxing"],["12:00","mobility"],["17:00","hiit"]];
  const SUN = [["09:00","mobility"],["10:15","strength"],["11:30","hiit"],["17:00","boxing"]];
  const WEEK = [A, B, A, B, A, SAT, SUN]; // Mon..Sun
  const DAYS = {
    en: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    enLong: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    ar: ["الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت","الأحد"]
  };
  const UI = {
    en: { all: "All levels", mid: "Intermediate", min: "min", left: (n) => n === 1 ? "1 spot left" : n + " spots left", book: "Book" },
    ar: { all: "كل المستويات", mid: "مستوى متوسط", min: "دقيقة", left: (n) => n === 1 ? "باقي مكان واحد" : "باقي " + n + " أماكن", book: "احجز" }
  };
  const MSG = {
    en: {
      trial: "Hi QUWWA! I'd like to start the 7-day free trial.",
      starter: "Hi QUWWA! I'd like to join the Starter plan (AED 450/month).",
      unlimited: "Hi QUWWA! I'd like to join the Unlimited plan (AED 650/month).",
      pt: "Hi QUWWA! I'd like to book a personal training session.",
      cls: (c, coach, day, time) => `Hi QUWWA! I'd like to book ${c} with ${coach} on ${day} at ${time}.`
    },
    ar: {
      trial: "مرحباً قوّة! أرغب في بدء التجربة المجانية لمدة ٧ أيام.",
      starter: "مرحباً قوّة! أرغب في الاشتراك في باقة البداية (٤٥٠ درهم شهرياً).",
      unlimited: "مرحباً قوّة! أرغب في الاشتراك في الباقة غير المحدودة (٦٥٠ درهم شهرياً).",
      pt: "مرحباً قوّة! أرغب في حجز جلسة تدريب شخصي.",
      cls: (c, coach, day, time) => `مرحباً قوّة! أرغب في حجز حصة ${c} مع ${coach} يوم ${day} الساعة ${time}.`
    }
  };
  const waUrl = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

  // ---- i18n ----
  const root = document.documentElement;
  root.classList.add("js");
  const nodes = document.querySelectorAll("[data-i18n]");
  const EN = {};
  nodes.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });
  const toggle = document.getElementById("lang-toggle");
  const META = {
    en: { title: document.title, toggle: "عربي", toggleLang: "ar", label: "اقرأ بالعربية" },
    ar: { title: "قوّة · القوة تُبنى هنا", toggle: "English", toggleLang: "en", label: "Read in English" }
  };
  let lang = "en";
  let day = (new Date().getDay() + 6) % 7; // today, Mon = 0

  function store(v) { try { localStorage.setItem("quwwa-lang", v); } catch (e) {} }
  function stored() { try { return localStorage.getItem("quwwa-lang"); } catch (e) { return null; } }

  function setLang(next) {
    lang = next;
    const dict = lang === "ar" ? AR : EN;
    nodes.forEach((el) => { const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    const m = META[lang];
    document.title = m.title;
    toggle.textContent = m.toggle;
    toggle.lang = m.toggleLang;
    toggle.setAttribute("aria-label", m.label);
    document.querySelectorAll(".wa-link").forEach((a) => { a.href = waUrl(MSG[lang][a.dataset.wa]); });
    renderDays();
    renderSlots();
  }

  // ---- Timetable ----
  const daysEl = document.getElementById("days");
  const slotsEl = document.getElementById("slots");

  function renderDays() {
    daysEl.innerHTML = "";
    DAYS.en.forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "day";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(i === day));
      b.innerHTML = `${lang === "ar" ? DAYS.ar[i] : DAYS.en[i]}<small>${WEEK[i].length} ${lang === "ar" ? "حصص" : "classes"}</small>`;
      b.addEventListener("click", () => { day = i; renderDays(); renderSlots(); });
      daysEl.appendChild(b);
    });
  }

  function renderSlots() {
    const ui = UI[lang];
    slotsEl.innerHTML = "";
    WEEK[day].forEach(([time, key], i) => {
      const c = CLASSES[key];
      const left = ((i * 5 + day * 3 + 2) % 11) + 1;
      const name = c[lang];
      const coach = c.coach[lang];
      const dayName = lang === "ar" ? DAYS.ar[day] : DAYS.enLong[day];
      const li = document.createElement("li");
      li.className = "slot";
      li.innerHTML =
        `<span class="slot-time">${time}</span>` +
        `<span class="slot-name">${name}</span>` +
        `<span class="slot-info"><span>${coach}</span><span>${c.min} ${ui.min}</span><span>${ui[c.level]}</span><span class="spots${left <= 3 ? " low" : ""}">${ui.left(left)}</span></span>` +
        `<a class="btn btn-lime btn-sm" href="${waUrl(MSG[lang].cls(name, coach, dayName, time))}" target="_blank" rel="noopener">${ui.book}</a>`;
      slotsEl.appendChild(li);
    });
  }

  toggle.addEventListener("click", () => { const n = lang === "ar" ? "en" : "ar"; setLang(n); store(n); });
  const initial = stored() || ((navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en");
  setLang(initial === "ar" ? "ar" : "en");

  // ---- Scroll reveal ----
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // ---- Coach card tilt (mouse only, respects reduced motion) ----
  const fine = window.matchMedia("(pointer: fine)").matches;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (fine && !still) {
    document.querySelectorAll(".coach").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }
})();
