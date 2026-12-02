
const config = window.MKNET_CONFIG || {};

const translations = {
  ar: {
    navHome:"الرئيسية",navDownloads:"التحميلات",navUpdates:"التحديثات",navAbout:"عن المطور",navContact:"تواصل معنا",getApp:"احصل على التطبيق",
    eyebrow:"منظومة MK-NET الرسمية",heroTitle:"اتصال أذكى.<br><em>وتجربة أسهل.</em>",
    heroText:"اكتشف تطبيقات MK-NET المصممة لتقديم تجربة تقنية عملية وسلسة عبر أجهزتك. اختر نظامك، وتعرّف على النسخة المناسبة لك.",
    explore:"استكشف التحميلات",learn:"تعرّف على MK-NET",multi:"دعم عدة أنظمة",official:"مصدر التحميل الرسمي",ready:"جاهز للاتصال",
    strip1:"منصة واحدة",strip2:"أنظمة وأجهزة",strip3:"تطوير مستمر",
    downloadEyebrow:"مركز التحميل",downloadTitle:"اختر نسختك",
    downloadText:"حمّل النسخة المتوافقة مع جهازك. اختر نظامك للوصول إلى رابط التحميل الرسمي.",
    searchPlaceholder:"ابحث عن نظام...",all:"الكل",mobile:"موبايل",desktop:"كمبيوتر",mobileTag:"موبايل",desktopTag:"كمبيوتر",
    version:"الإصدار",format:"الصيغة",size:"الحجم",notReady:"الملف غير مضاف بعد",
    androidDesc:"نسخة أندرويد بصيغة APK للهواتف والأجهزة اللوحية المتوافقة.",
    windowsDesc:"نسخة ويندوز لأجهزة الكمبيوتر واللابتوب.",
    macDesc:"نسخة أجهزة Mac. أضف ملف DMG أو PKG داخل مجلد التحميلات.",
    iosDesc:"نسخة أجهزة Apple عبر App Store أو TestFlight حسب طريقة النشر المتاحة.",
    planned:"قيد التجهيز",coming:"سيتم إضافة الرابط لاحقاً",
    downloadNote:"ملاحظة: لا ترفع ملفات iOS كملفات تحميل عادية؛ استخدم رابط App Store أو TestFlight بعد تجهيز التوزيع.",
    whyEyebrow:"لماذا MK-NET؟",whyTitle:"كل ما تحتاجه، <em>بتجربة واضحة.</em>",
    f1Title:"تجربة بسيطة",f1Text:"واجهة واضحة تساعدك على الوصول لما تحتاجه بدون تعقيد.",
    f2Title:"أكثر من منصة",f2Text:"مساحة موحدة للتعريف بإصدارات التطبيق على الأنظمة المختلفة.",
    f3Title:"تحديثات واضحة",f3Text:"تابع سجل الإصدارات واعرف الجديد في كل تحديث.",
    updatesEyebrow:"ابقَ على اطلاع",updatesTitle:"كل جديد في MK-NET.",
    updatesText:"تابع أخبار الإصدارات والتحسينات والإصلاحات من قناة التطوير الرسمية.",
    telegram:"قناة تيليجرام للتحديثات",firstRelease:"سجل التحديثات جاهز",
    firstReleaseText:"سيتم نشر تفاصيل الإصدارات هنا عند إضافتها إلى ملف بيانات الموقع.",
    soon:"قريباً",founderEyebrow:"وراء الفكرة",
    founderTitle:"محمد خميس<br><em>مؤسس ومطور MK-NET</em>",
    founderText:"محمد خميس مؤسس ومطور MK-NET، شغوف بالتكنولوجيا والبرمجة وبناء الحلول الرقمية. يعمل على تطوير تجربة تقنية تجمع بين الابتكار وسهولة الاستخدام، ويطمح إلى تقديم أدوات وتطبيقات عملية تساعد المستخدمين على الاستفادة من التكنولوجيا بصورة أفضل.",
    contactEyebrow:"ابقَ قريباً",contactTitle:"تابع MK-NET.",
    contactText:"للدعم والتحديثات ومتابعة أعمال المطور، تواصل عبر القنوات الرسمية.",
    copyright:"© 2026 MK-NET. جميع الحقوق محفوظة.",backTop:"العودة للأعلى ↑"
  },
  en: {
    navHome:"Home",navDownloads:"Downloads",navUpdates:"Updates",navAbout:"About",navContact:"Contact",getApp:"Get the app",
    eyebrow:"THE OFFICIAL MK-NET PLATFORM",heroTitle:"Smarter connection.<br><em>Simpler experience.</em>",
    heroText:"Discover MK-NET apps, designed to deliver a practical and seamless technology experience across your devices. Choose your platform and find the right version.",
    explore:"Explore downloads",learn:"Discover MK-NET",multi:"Multi-platform support",official:"Official download source",ready:"Ready to connect",
    strip1:"One platform",strip2:"Platforms & devices",strip3:"Always evolving",
    downloadEyebrow:"DOWNLOAD CENTER",downloadTitle:"Choose your version",
    downloadText:"Get the version compatible with your device. Choose your platform to access the official download.",
    searchPlaceholder:"Search platforms...",all:"All",mobile:"Mobile",desktop:"Desktop",mobileTag:"MOBILE",desktopTag:"DESKTOP",
    version:"VERSION",format:"FORMAT",size:"SIZE",notReady:"File not added yet",
    androidDesc:"Android APK build for compatible phones and tablets.",
    windowsDesc:"Windows build for desktop and laptop computers.",
    macDesc:"Build for Mac devices. Add a DMG or PKG file to the downloads folder.",
    iosDesc:"Apple devices build via the App Store or TestFlight, depending on distribution.",
    planned:"In preparation",coming:"Link will be added later",
    downloadNote:"Note: iOS apps are not distributed as ordinary download files. Use an App Store or TestFlight link once distribution is ready.",
    whyEyebrow:"WHY MK-NET",whyTitle:"What you need, <em>made clear.</em>",
    f1Title:"Simple experience",f1Text:"A clear interface that helps you find what you need without complexity.",
    f2Title:"Multiple platforms",f2Text:"One place to discover app releases across supported platforms.",
    f3Title:"Clear updates",f3Text:"Follow the release history and see what's new in every update.",
    updatesEyebrow:"STAY INFORMED",updatesTitle:"What's new at MK-NET.",
    updatesText:"Follow release news, improvements and fixes through the official development channel.",
    telegram:"Telegram updates channel",firstRelease:"Release history is ready",
    firstReleaseText:"Release details will appear here when added to the site data file.",
    soon:"COMING SOON",founderEyebrow:"THE PERSON BEHIND IT",
    founderTitle:"Mohamed Khamis<br><em>Founder & Developer of MK-NET</em>",
    founderText:"Mohamed Khamis is the founder and developer of MK-NET, passionate about technology, programming and building digital solutions. His goal is to create a technology experience that combines innovation with ease of use, delivering practical tools and applications that help people make better use of technology.",
    contactEyebrow:"STAY CONNECTED",contactTitle:"Follow MK-NET.",
    contactText:"For support, updates and the developer's work, connect through the official channels.",
    copyright:"© 2026 MK-NET. All rights reserved.",backTop:"Back to top ↑"
  }
};

let lang = "ar";
let filter = "all";
const $ = s => document.querySelector(s);

function applyLang() {
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.dir = document.documentElement.dir;

  document.querySelectorAll("[data-i]").forEach(el => {
    const k = el.dataset.i;
    if (t[k] !== undefined) el.innerHTML = t[k];
  });

  document.querySelectorAll("[data-i-placeholder]").forEach(el => {
    el.placeholder = t[el.dataset.iPlaceholder];
  });

  $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
  renderDownloads();
  checkFiles();
}

$("#langBtn").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  applyLang();
});

$("#menuBtn").addEventListener("click", () => {
  $("#nav").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(a => {
  a.addEventListener("click", () => $("#nav").classList.remove("open"));
});

function renderDownloads() {
  let count = 0;
  document.querySelectorAll(".download-card").forEach(card => {
    const match =
      (filter === "all" || card.dataset.type === filter) &&
      card.dataset.name.toLowerCase().includes($("#searchInput").value.toLowerCase());

    card.hidden = !match;
    if (match) count++;
  });

  $("#resultCount").textContent =
    lang === "ar" ? `${count} أنظمة` : `${count} platforms`;
}

document.querySelectorAll(".filter").forEach(b => {
  b.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    filter = b.dataset.filter;
    renderDownloads();
  });
});

$("#searchInput").addEventListener("input", renderDownloads);

function setDownloadState(key, filename, comingSoon = false) {
  const a = document.querySelector(`[data-download="${key}"]`);
  if (!a) return;

  if (comingSoon || !filename) {
    a.href = "#";
    a.removeAttribute("download");
    a.classList.add("unavailable");
    a.setAttribute("aria-disabled", "true");
    a.querySelector("span").textContent = lang === "ar" ? "قريباً" : "Coming soon";
    a.onclick = event => event.preventDefault();
    return;
  }

  // يقبل رابط GitHub مباشر أو اسم ملف محلي
  const isExternal = /^https?:\/\//i.test(filename);
  a.href = isExternal ? filename : `downloads/${filename}`;

  if (isExternal) {
    a.removeAttribute("download");
    a.target = "_self";
  } else {
    a.setAttribute("download", filename);
    a.removeAttribute("target");
  }

  a.classList.remove("unavailable");
  a.removeAttribute("aria-disabled");
  a.onclick = null;
  a.querySelector("span").textContent = lang === "ar" ? "تحميل الآن" : "Download now";
}

function checkFiles() {
  const c = window.MKNET_CONFIG || {};

  setDownloadState("android", c.androidFile || "MK-net.apk", !!c.androidComingSoon);

  setDownloadState(
    "windows",
    c.windowsFile || "MK-net.exe",
    !!c.windowsComingSoon
  );

  setDownloadState("mac", c.macFile || "MK-net.dmg", !!c.macComingSoon);
}

function applyConfig() {
  if (!config.versions) return;

  Object.entries(config.versions).forEach(([key, v]) => {
    const el = document.querySelector(`[data-version="${key}"]`);
    if (el && v) el.textContent = v;
  });

  // تحديث حجم Windows الظاهر في بطاقة التحميل إذا كان محدداً
  if (config.windowsSize) {
    const sizeEl = document.querySelector('[data-size="windows"]');
    if (sizeEl) sizeEl.textContent = config.windowsSize;
  }
}

applyConfig();
applyLang();
checkFiles();
