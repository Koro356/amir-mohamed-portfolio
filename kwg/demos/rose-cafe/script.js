// ROSÉ Café — language switch + scroll reveal
(function () {
  const AR = {
    "skip": "تخطَّ إلى المحتوى",
    "nav.menu": "القائمة",
    "nav.story": "قصتنا",
    "nav.visit": "زورونا",
    "hero.eyebrow": "قهوة مختصة · مخبوزات · حلويات",
    "hero.title": "حيث يلتقي المذاق الرائع بالتصميم الجميل.",
    "hero.lead": "قهوة مُحضَّرة بعناية، وماتشا ناعمة، وكيك يُخبز كل صباح، في مقهى صُمِّم للحظات هادئة وجميلة.",
    "hero.cta1": "تصفّح القائمة",
    "hero.cta2": "زورونا",
    "hero.note": "روزيه لاتيه · مشروبنا المميز",
    "menu.eyebrow": "يُحضَّر عند الطلب",
    "menu.title": "قائمتنا",
    "menu.lead": "كميات صغيرة، وحبوب موسمية، وكل مخبوزاتنا من مطبخنا.",
    "c.coffee": "القهوة",
    "c.iced": "المشروبات المثلجة",
    "c.matcha": "الماتشا",
    "c.sweet": "المخبوزات والكيك",
    "i.13": "إسبريسو",
    "i.13d": "من مصدر واحد، حلو وكثيف القوام.",
    "i.14": "كابتشينو",
    "i.14d": "إسبريسو وحليب مبخَّر وطبقة كثيفة من الرغوة.",
    "i.2": "فلات وايت",
    "i.2d": "جرعتا ريستريتو مع رغوة حليب مخملية.",
    "i.3": "سبانش لاتيه",
    "i.3d": "حليب مكثَّف محلّى مع إسبريسو قوي.",
    "i.1": "روزيه لاتيه",
    "i.1d": "إسبريسو وحليب مبخَّر ولمسة من الورد.",
    "i.15": "آيس أمريكانو",
    "i.15d": "إسبريسو مع الماء البارد والثلج.",
    "i.6": "كولد برو",
    "i.6d": "منقوع ١٨ ساعة، ناعم ومنعش.",
    "i.16": "آيس سبانش لاتيه",
    "i.16d": "حليب مكثَّف وحليب بارد وإسبريسو.",
    "i.5": "آيس كراميل ماكياتو",
    "i.5d": "حليب بالفانيليا وإسبريسو وصوص الكراميل.",
    "i.4": "آيس روز لاتيه",
    "i.4d": "مشروبنا المميز، على الثلج.",
    "i.7": "ماتشا لاتيه",
    "i.7d": "ماتشا يابانية مطحونة بالحجر مع حليب الشوفان.",
    "i.17": "آيس ماتشا لاتيه",
    "i.17d": "ماتشا فاخرة مخفوقة على الثلج.",
    "i.18": "ماتشا بالورد",
    "i.18d": "ماتشا مع شراب الورد الخاص بنا والحليب.",
    "i.8": "ماتشا بالفراولة",
    "i.8d": "هريس فراولة طازج تحت ماتشا مثلجة.",
    "i.9": "ماتشا كلاود",
    "i.9d": "حليب مثلج تعلوه رغوة ماتشا مخفوقة.",
    "i.10": "كرواسون بالزبدة",
    "i.10d": "هش وذهبي، يُخبز مع الفجر.",
    "i.19": "كرواسون باللوز",
    "i.19d": "مخبوز مرتين مع كريمة اللوز.",
    "i.20": "كرواسون الفستق والكنافة",
    "i.20d": "كريمة الفستق مع الكنافة المقرمشة.",
    "i.12": "تشيز كيك التوت",
    "i.12d": "تشيز كيك بالفانيليا مع صوص التوت.",
    "i.11": "كيك الفستق والورد",
    "i.11d": "كيك الفستق مع كريمة الورد وبتلات مجففة.",
    "menu.note": "الأسعار بالدرهم الإماراتي وتشمل ضريبة القيمة المضافة. حليب الشوفان أو اللوز أو جوز الهند +٣.",
    "sig.eyebrow": "توقيعنا الخاص",
    "sig.title": "روزيه لاتيه",
    "sig.body": "جرعتان من الإسبريسو، وشراب الورد الخاص بنا، وحليب ناعم، مع رسمة لاتيه وبتلة ورد مجففة. المشروب الذي يطلبه زبائننا مرتين.",
    "sig.quote": "«جميل بما يكفي لتصويره، ولذيذ بما يكفي لتنسى هاتفك.»",
    "story.eyebrow": "منذ اليوم الأول",
    "story.title": "قصتنا",
    "story.body": "بدأ روزيه بفكرة بسيطة: أن يكون المقهى جميلاً بقدر ما تكون قهوته لذيذة. نتعامل مع محامص مختصة، ونخبز بكميات صغيرة كل صباح، وملأنا المكان بإضاءة ناعمة وكراسٍ مخملية وورود طازجة، لتبقى معنا وقتاً أطول.",
    "v.1": "حبوب مختصة",
    "v.1d": "محاصيل موسمية من مصدر واحد، محمَّصة لتُبرز حلاوتها.",
    "v.2": "مخبوزات كل صباح",
    "v.2d": "كرواسون وكيك نحضّرها بأنفسنا يومياً.",
    "v.3": "مكان للاسترخاء",
    "v.3d": "زوايا هادئة للدراسة أو الاجتماع أو مجرد الاستمتاع بالوقت.",
    "visit.eyebrow": "مفتوح يومياً",
    "visit.hours": "٧ صباحاً – ١١ مساءً",
    "visit.note": "المخبوزات الطازجة حتى نفادها.",
    "visit.title": "زورونا",
    "visit.addrL": "موقعنا",
    "visit.addr": "١٢ شارع الأزهار، وسط المدينة",
    "visit.orderL": "اطلب مسبقاً",
    "visit.order": "أرسل لنا رسالة واتساب على <a class=\"wa\" href=\"https://wa.me/971558910354\" target=\"_blank\" rel=\"noopener\"><bdi dir=\"ltr\">+971 55 891 0354</bdi></a> وسيكون طلبك جاهزاً عند وصولك.",
    "visit.eventsL": "المناسبات الخاصة",
    "visit.events": "أعياد الميلاد وحفلات العرائس والتجمعات الصغيرة، حتى ٣٠ ضيفاً.",
    "visit.cta": "تابعونا على إنستغرام",
    "footer": "موقع من تصميم KWG."
  };
  const META = {
    en: { title: document.title, toggle: "عربي", toggleLang: "ar", toggleLabel: "اقرأ بالعربية" },
    ar: { title: "مقهى روزيه · قهوة مختصة وحلويات", toggle: "English", toggleLang: "en", toggleLabel: "Read in English" }
  };

  const root = document.documentElement;
  root.classList.add("js");
  const nodes = document.querySelectorAll("[data-i18n]");
  const EN = {};
  nodes.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });
  const toggle = document.getElementById("lang-toggle");

  function store(lang) { try { localStorage.setItem("rose-lang", lang); } catch (e) {} }
  function stored() { try { return localStorage.getItem("rose-lang"); } catch (e) { return null; } }

  function setLang(lang) {
    const dict = lang === "ar" ? AR : EN;
    nodes.forEach((el) => {
      const v = dict[el.dataset.i18n];
      if (v != null) el.innerHTML = v;
    });
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    const m = META[lang];
    document.title = m.title;
    toggle.textContent = m.toggle;
    toggle.lang = m.toggleLang;
    toggle.setAttribute("aria-label", m.toggleLabel);
  }

  toggle.addEventListener("click", () => {
    const next = root.lang === "ar" ? "en" : "ar";
    setLang(next);
    store(next);
  });

  const initial = stored() || ((navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en");
  if (initial === "ar") setLang("ar");

  // Scroll reveal
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }
})();
