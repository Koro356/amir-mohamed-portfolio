// JAMR — language switch, printed menu, WhatsApp booking ticket
(function () {
  const WA = "971558910354"; // WhatsApp number for bookings (digits only, with country code)

  const AR = {
    "skip": "تخطَّ إلى المحتوى",
    "logo.sub": "مشاوي عائلية · منذ ١٩٩٨",
    "nav.menu": "القائمة", "nav.book": "احجز", "nav.visit": "موقعنا",
    "hero.hello": "أهلاً! تعال جائعاً.",
    "hero.title": "فحم، وخبز، وطاولة طويلة.",
    "hero.lead": "نحن مطعم مشاوي عائلي في جميرا. خليل على النار، وأخته رنا تخبز الخبز، وأمهما ما زالت تتذوق الحمص كل صباح.",
    "hero.cta1": "احجز طاولة",
    "hero.cta2": "أو اقرأ القائمة ↓",
    "hero.line": "وصلت؟ انضم إلى الدور ←",
    "pol.1": "الشواية، ٧ مساءً", "pol.2": "صاج رنا", "pol.3": "الجمعة، طاولة ٤",
    "hero.note": "نار حقيقية، لا غاز. وعد.",
    "letter.body": "«كان أبي يشوي على سطح بيتنا كل جمعة، ونصف الحارة يأتي ومعه الخبز والحكايات. جمر هو ذلك السطح، لكن بكراسٍ أكثر. اجلسوا طويلاً، وتشاركوا كل شيء، وقولوا لي إن كانت الكفتة تحتاج ملحاً.»",
    "letter.sign": "— خليل، الواقف عند النار",
    "menu.title": "قائمة اليوم",
    "menu.hint": "كل شيء للمشاركة ↓",
    "menu.note": "الأسعار بالدرهم الإماراتي وتشمل الضريبة · (نباتي) · (حار) · أخبرونا عن أي حساسية وسنهتم بكم.",
    "pl.kicker": "إذا احترت…",
    "pl.title": "الصينية الكبيرة",
    "pl.body": "ريش غنم وشيش طاووق وكفتة وحلوم من على الجمر، فوق خضار مشوية مع كومة من خبز الصاج والثومية وشطة خليل. تكفي أربعة. بصراحة، تكفي خمسة.",
    "pl.unit": "درهم",
    "book.title": "احجز لنا مكاناً",
    "book.lead": "املأ هذه البطاقة وستتحول إلى رسالة واتساب لنا. رنا ترد على الهاتف، وستؤكد حجزك خلال نصف ساعة.",
    "book.tip": "نصيحة: اطلب الطاولة بجانب الشواية. دافئة.",
    "book.ticket": "حجز طاولة",
    "book.date": "التاريخ", "book.time": "الوقت", "book.guests": "كم عددكم؟", "book.seat": "أين تحب أن تجلس؟",
    "book.inside": "في الداخل", "book.terrace": "التراس", "book.grill": "بجانب الشواية",
    "book.occasion": "مناسبة خاصة؟",
    "occ.none": "عشاء فقط", "occ.birthday": "عيد ميلاد", "occ.anniversary": "ذكرى سنوية", "occ.family": "سهرة عائلية كبيرة", "occ.business": "عشاء عمل",
    "book.preview": "ستصلنا هذه الرسالة:",
    "book.send": "أرسل عبر واتساب",
    "book.stamp": "نراكم قريباً",
    "pd.title": "الغرفة الخلفية",
    "pd.body": "نسميها المجلس. وسائد، وطاولة طويلة واحدة تتسع لـ٢٤ شخصاً، وشواية صغيرة خاصة بها. الخطوبات، والتخرّج، وحين يجتمع كل أبناء العم في المدينة — هنا يحدث كل ذلك.",
    "pd.s1": "قائمة العائلة", "pd.s1d": "مقبلات ومشاوي مشكّلة وحلويات", "pd.s1p": "١٨٥ / للشخص",
    "pd.s2": "قائمة الوليمة", "pd.s2d": "تضيف ريش الغنم وسمك الدنيس والكنافة", "pd.s2p": "٢٤٥ / للشخص",
    "pd.s3": "خروف أوزي كامل", "pd.s3d": "مطهو ببطء، أعطونا ٤٨ ساعة", "pd.s3p": "من ١٬٤٥٠",
    "v.title": "كيف تصلون إلينا",
    "v.addrL": "أين", "v.addr": "فيلا ٢٧، شارع الوصل، جميرا ١ — البيت الأبيض الذي يخرج منه الدخان.",
    "v.hoursL": "متى", "v.hours": "كل يوم من ١٢ ظهراً حتى ١ بعد منتصف الليل. نشعل الشواية في ٦ مساءً.",
    "v.waL": "واتساب",
    "v.parkL": "المواقف", "v.park": "خدمة صف السيارات مجاناً مساءً. أو تعالوا مشياً — ستحتاجون المشي بعد العشاء.",
    "footer.bye": "شكراً لزيارتكم. أحضروا أصدقاءكم.",
    "footer": "موقع من تصميم KWG."
  };
  const MAP = { en: { road: "Al Wasl Rd", street: "Street 19", sea: "the sea →", pin: "JAMR!" }, ar: { road: "شارع الوصل", street: "شارع ١٩", sea: "← البحر", pin: "جمر!" } };

  // ---- Menu: [en, en desc, ar, ar desc, price, tags, extra] (extra: "pick" or a margin-note key) ----
  const MENU = [
    { en: "Mezze", ar: "المقبلات", items: [
      ["Hummus", "Smooth tahini hummus, smoky chickpeas, olive oil.", "حمص", "حمص بالطحينة مع حمص مدخّن وزيت زيتون.", 26, ["v"]],
      ["Moutabal", "Fire-roasted aubergine, tahini, pomegranate.", "متبل", "باذنجان مشوي على النار وطحينة ورمان.", 28, ["v"]],
      ["Muhammara", "Roasted red pepper, walnut, Aleppo chilli.", "محمّرة", "فلفل أحمر مشوي وجوز وفلفل حلبي.", 30, ["v", "hot"]],
      ["Fattoush", "Crisp leaves, sumac, toasted saj chips.", "فتوش", "خضار مقرمشة وسماق وخبز صاج محمّص.", 32, ["v"]],
      ["Grilled halloumi", "Halloumi off the grill, honey, za'atar.", "حلوم مشوي", "حلوم من على الشواية مع عسل وزعتر.", 38, ["v"]],
      ["Kibbeh", "Crisp lamb and bulgur shells, pine nuts.", "كبة", "كبة مقرمشة باللحم والبرغل والصنوبر.", 36, []]
    ]},
    { en: "From the fire", ar: "من على النار", items: [
      ["Shish tawook", "Chicken in garlic, yoghurt and lemon, with toum.", "شيش طاووق", "دجاج متبّل بالثوم واللبن والليمون مع الثومية.", 62, [], "toum"],
      ["Lamb kofta", "Hand-minced lamb, parsley, onion, sumac.", "كفتة لحم", "لحم ضأن مفروم يدوياً مع بقدونس وبصل وسماق.", 68, []],
      ["Mixed grill", "Tawook, kofta and lamb tikka for one.", "مشاوي مشكّلة", "طاووق وكفتة وتكة لحم لشخص واحد.", 95, [], "pick"],
      ["Lamb chops", "Four chops, charred and pink, with grilled tomato.", "ريش غنم", "أربع قطع ريش مشوية مع طماطم مشوية.", 115, []],
      ["Whole sea bream", "Grilled over coals with lemon and herbs.", "سمك دنيس كامل", "مشوي على الفحم مع الليمون والأعشاب.", 120, []],
      ["Charred cauliflower", "Whole head, tahini, chilli, crispy onion.", "قرنبيط مشوي", "رأس كامل مع طحينة وفلفل حار وبصل مقرمش.", 48, ["v", "hot"]]
    ]},
    { en: "Bread & sides", ar: "الخبز والأطباق الجانبية", items: [
      ["Saj bread", "Baked to order on Rana's dome.", "خبز صاج", "يُخبز عند الطلب على صاج رنا.", 12, ["v"], "bread"],
      ["Batata harra", "Crispy potatoes, coriander, garlic, chilli.", "بطاطا حارة", "بطاطا مقرمشة مع كزبرة وثوم وفلفل حار.", 24, ["v", "hot"]],
      ["Smoked freekeh", "Green wheat, roasted nuts, onion.", "فريكة مدخّنة", "قمح أخضر مع مكسرات محمّصة وبصل.", 26, ["v"]],
      ["Grilled vegetables", "Peppers, onions, tomato, aubergine.", "خضار مشوية", "فلفل وبصل وطماطم وباذنجان.", 28, ["v"]]
    ]},
    { en: "Sweets", ar: "الحلويات", items: [
      ["Kunafa", "Warm cheese, crisp kataifi, rose syrup.", "كنافة", "جبنة دافئة وكنافة مقرمشة وقطر بماء الورد.", 38, [], "pick"],
      ["Umm Ali", "Baked pastry pudding, nuts, cream.", "أم علي", "حلوى معجنات بالحليب والمكسرات والقشطة.", 34, []],
      ["Mouhalabieh", "Milk pudding, orange blossom, pistachio.", "مهلبية", "مهلبية بماء الزهر والفستق.", 28, ["v"]],
      ["Saffron ice cream", "Stretchy booza with saffron and mastic.", "بوظة الزعفران", "بوظة مطاطة بالزعفران والمستكة.", 26, ["v"]]
    ]}
  ];
  const TAGS = { en: { v: "v", hot: "hot" }, ar: { v: "نباتي", hot: "حار" } };
  const NOTES = {
    en: { toum: "ask for extra toum!", bread: "refills are on us", pick: "Khalil's pick" },
    ar: { toum: "اطلب ثومية إضافية!", bread: "الخبز الإضافي علينا", pick: "اختيار خليل" }
  };

  // ---- Booking text ----
  const TIMES = ["12:30", "13:30", "14:30", "18:00", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "23:00"];
  const SEAT = { en: { inside: "inside", terrace: "on the terrace", grill: "by the grill" }, ar: { inside: "في الداخل", terrace: "على التراس", grill: "بجانب الشواية" } };
  const OCC = {
    en: { birthday: " It's a birthday!", anniversary: " It's our anniversary.", family: " It's a big family night.", business: " It's a work dinner." },
    ar: { birthday: " عندنا عيد ميلاد!", anniversary: " إنها ذكرى سنوية.", family: " سهرة عائلية كبيرة.", business: " عشاء عمل." }
  };
  const guestsText = {
    en: (n) => n === 1 ? "just me" : n + " of us",
    ar: (n) => n === 1 ? "لشخص واحد" : n === 2 ? "لشخصين" : "لـ" + n + " أشخاص"
  };
  const STEP = { en: ["One fewer guest", "One more guest"], ar: ["ضيف أقل", "ضيف إضافي"] };

  // ---- i18n ----
  const root = document.documentElement;
  const nodes = document.querySelectorAll("[data-i18n]");
  const EN = {};
  nodes.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });
  const toggle = document.getElementById("lang-toggle");
  const META = {
    en: { title: document.title, toggle: "عربي", toggleLang: "ar", label: "اقرأ بالعربية" },
    ar: { title: "جمر · مشاوي عائلية، دبي", toggle: "English", toggleLang: "en", label: "Read in English" }
  };
  let lang = "en";
  let guests = 2;

  function store(v) { try { localStorage.setItem("jamr-lang", v); } catch (e) {} }
  function stored() { try { return localStorage.getItem("jamr-lang"); } catch (e) { return null; } }

  // ---- Menu ----
  const cols = document.getElementById("menu-cols");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function renderMenu() {
    const ar = lang === "ar";
    const course = (c) => `<div class="course"><h3>${esc(c[lang])}</h3>` + c.items.map(([en, enD, arN, arD, price, tags, extra]) => {
      const tagText = tags.length ? `<span class="dish-tags">(${tags.map((t) => `<span class="${t}">${TAGS[lang][t]}</span>`).join(", ")})</span>` : "";
      const note = extra ? `<span class="hand margin-note">${esc(NOTES[lang][extra])}</span>` : "";
      return `<div class="dish${extra === "pick" ? " pick" : ""}"><div class="dish-row"><span class="dish-name">${esc(ar ? arN : en)}</span>${tagText}<span class="leader"></span><span class="dish-price">${price}</span></div><p>${esc(ar ? arD : enD)}</p>${note}</div>`;
    }).join("") + `</div>`;
    cols.innerHTML = `<div>${course(MENU[0])}${course(MENU[2])}</div><div>${course(MENU[1])}${course(MENU[3])}</div>`;
  }

  // ---- Booking ----
  const dateEl = document.getElementById("b-date");
  const timeEl = document.getElementById("b-time");
  const occEl = document.getElementById("b-occasion");
  const out = document.getElementById("b-guests");
  const minus = document.getElementById("b-minus");
  const plus = document.getElementById("b-plus");
  const preview = document.getElementById("b-preview");
  const send = document.getElementById("b-send");

  const pad = (n) => String(n).padStart(2, "0");
  const now = new Date();
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  dateEl.min = today;
  dateEl.value = today;
  TIMES.forEach((t) => { const o = document.createElement("option"); o.value = t; o.textContent = t; timeEl.appendChild(o); });
  timeEl.value = "20:00";

  function prettyDate(v) {
    if (!v) return lang === "ar" ? "(اختر التاريخ)" : "(pick a date)";
    const [y, mo, d] = v.split("-").map(Number);
    return new Date(y, mo - 1, d).toLocaleDateString(lang === "ar" ? "ar-AE" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
  }
  function updateBooking() {
    const seat = (document.querySelector('input[name="seat"]:checked') || {}).value || "inside";
    const occ = occEl.value ? OCC[lang][occEl.value] : "";
    const date = prettyDate(dateEl.value);
    const msg = lang === "ar"
      ? `مرحباً جمر! أريد حجز طاولة ${guestsText.ar(guests)} يوم ${date} الساعة ${timeEl.value}، ${SEAT.ar[seat]}.${occ}`
      : `Hi JAMR! Table for ${guestsText.en(guests)} on ${date} at ${timeEl.value}, ${SEAT.en[seat]} please.${occ}`;
    out.textContent = guests;
    preview.textContent = msg;
    send.href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    minus.disabled = guests <= 1;
    plus.disabled = guests >= 20;
  }
  minus.addEventListener("click", () => { guests = Math.max(1, guests - 1); updateBooking(); });
  plus.addEventListener("click", () => { guests = Math.min(20, guests + 1); updateBooking(); });
  const form = document.getElementById("book-form");
  form.addEventListener("input", updateBooking);
  form.addEventListener("change", updateBooking);
  form.addEventListener("submit", (e) => e.preventDefault());

  function setLang(next) {
    lang = next;
    const dict = lang === "ar" ? AR : EN;
    nodes.forEach((el) => { const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    document.querySelectorAll("[data-map]").forEach((el) => { el.textContent = MAP[lang][el.dataset.map]; });
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    const m = META[lang];
    document.title = m.title;
    toggle.textContent = m.toggle;
    toggle.lang = m.toggleLang;
    toggle.setAttribute("aria-label", m.label);
    minus.setAttribute("aria-label", STEP[lang][0]);
    plus.setAttribute("aria-label", STEP[lang][1]);
    renderMenu();
    updateBooking();
  }

  toggle.addEventListener("click", () => { const n = lang === "ar" ? "en" : "ar"; setLang(n); store(n); });
  const initial = stored() || ((navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en");
  setLang(initial === "ar" ? "ar" : "en");
})();
