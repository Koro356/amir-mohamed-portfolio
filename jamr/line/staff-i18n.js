// Shared language switch for the staff pages (host stand + owner's report).
window.JamrStaffI18n = (function () {
  const AR = {
    "host.sub": "مكتب الاستقبال", "report.sub": "تقرير المالك",
    "nav.host": "الدور", "nav.report": "تقرير اليوم", "nav.sign": "لافتة الباب",
    "signout": "تسجيل الخروج",
    "demo.banner": "وضع تجريبي: أمسية افتراضية في جمر محفوظة في هذا المتصفح. افتح صفحة الضيوف في نافذة أخرى لترى كيف يتواصلان.",
    "login.title": "دخول الموظفين", "login.email": "البريد الإلكتروني", "login.pass": "كلمة المرور",
    "login.btn": "افتح مكتب الاستقبال", "login.demo": "تجربة: أي بريد، وكلمة المرور <b>jamr</b>",
    "denied.title": "هذا الحساب ليس في قائمة الموظفين", "denied.body": "اطلب من المالك إضافة بريدك إلى جدول staff في Supabase، ثم سجّل الدخول مجدداً.",
    "walkin.open": "+ إضافة ضيف حاضر", "walkin.name": "الاسم", "walkin.party": "الضيوف", "walkin.seat": "الجلوس", "walkin.add": "أضف إلى الدور",
    "seat.any": "أول طاولة تفرغ", "seat.inside": "في الداخل", "seat.terrace": "التراس", "seat.grill": "بجانب الشواية",
    "cancel": "إلغاء", "live": "مباشر",
    "called.title": "تم النداء", "waiting.title": "بالانتظار",
    "report.title": "تقرير اليوم", "report.date": "اليوم", "report.print": "طباعة",
    "report.byhour": "المجموعات حسب ساعة الوصول", "report.byhourSub": "كم مجموعة انضمت للدور كل ساعة، وكم منها جلس أو ضاع.",
    "report.waits": "متوسط الانتظار حسب الساعة", "report.waitsSub": "بالدقائق، من الانضمام للدور حتى الجلوس.",
    "report.note": "ملاحظة اليوم", "report.table": "عرض الأرقام كجدول", "report.loss": "أين نخسر الضيوف"
  };
  const nodes = () => document.querySelectorAll("[data-i18n]");
  const EN = {};
  nodes().forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });
  let lang = "en";
  const listeners = [];
  function apply(next) {
    lang = next;
    const dict = lang === "ar" ? AR : EN;
    nodes().forEach((el) => { const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    const b = document.getElementById("lang-toggle");
    if (b) { b.textContent = lang === "ar" ? "English" : "عربي"; b.lang = lang === "ar" ? "en" : "ar"; b.setAttribute("aria-label", lang === "ar" ? "Read in English" : "اقرأ بالعربية"); }
    listeners.forEach((f) => f(lang));
  }
  const btn = document.getElementById("lang-toggle");
  if (btn) btn.addEventListener("click", () => { const n = lang === "ar" ? "en" : "ar"; window.JamrStore.set("jamr-staff-lang", n); apply(n); });
  return {
    start() { const s = window.JamrStore.get("jamr-staff-lang"); apply(s === "ar" || (!s && (navigator.language || "").startsWith("ar")) ? "ar" : "en"); },
    get lang() { return lang; },
    onChange(f) { listeners.push(f); }
  };
})();
