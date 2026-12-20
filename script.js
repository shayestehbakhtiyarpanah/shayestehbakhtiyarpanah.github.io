// ============================================
// 1. ALL TEXTS IN BOTH LANGUAGES
//    Each key (like "navAbout") matches a data-i18n="..." in index.html.
// ============================================
const texts = {
  fa: {
    navAbout: "درباره من",
    navSkills: "مهارت‌ها",
    navProjects: "پروژه‌ها",
    navEducation: "سوابق",
    navContact: "تماس",

    heroHello: "سلام، من",
    heroName: "شایسته بختیارپناه",
    heroTitle: "برنامه‌نویس فرانت‌اند جونیور · مهندس مواد",
    heroText: "مهندس مواد و متالورژی از دانشگاه علم و صنعت ایران که حالا با HTML، CSS و JavaScript رابط‌های کاربری تمیز و واکنش‌گرا می‌سازد.",
    heroContact: "تماس با من",

    aboutTitle: "درباره من",
    aboutText: "پیش‌زمینه‌ی من مهندسی است: سال‌ها روی پروژه‌های پژوهشی مواد کار کرده‌ام و به تحلیل داده، دقت و حل مسئله عادت دارم. حالا همین نگاه را به فرانت‌اند آورده‌ام. سابقه‌ی تدریس هم به من یاد داده که مفاهیم پیچیده را ساده توضیح بدهم و در تیم خوب ارتباط بگیرم.",

    skillsTitle: "مهارت‌ها",
    skillsFront: "فرانت‌اند",
    skillsProg: "برنامه‌نویسی",
    skillsTools: "نرم‌افزارها",

    projectsTitle: "پروژه‌ها",
    projFrontTitle: "پروژه‌های فرانت‌اند",
    statusDone: "تمام‌شده",
    statusWip: "در حال ساخت",
    proj1Name: "سایت رزومه‌ی دوزبانه",
    proj1Text: "همین سایت! فارسی و انگلیسی با یک دکمه، راست‌چین و چپ‌چین خودکار، سازگار با موبایل.",
    viewCode: "دیدن کد ←",
    proj2Name: "مقایسه‌گر مواد ترمیم دندان",
    proj2Text: "جدول تعاملی برای مقایسه‌ی خواص گلاس آینومر، آمالگام و کامپوزیت؛ برگرفته از پروژه‌ی پژوهشی خودم.",
    proj3Name: "ماشین‌حساب سلول خورشیدی",
    proj3Text: "کاربر مشخصات سلول را وارد می‌کند و بازده و توان خروجی را می‌بیند.",
    projResearchTitle: "پروژه‌های پژوهشی (مهندسی مواد)",
    res1: "جایگزینی گلاس آینومر به‌جای آمالگام در ترمیم دندان",
    res2: "احیای مواد دارای تغییر فاز در عملیات حرارتی پیش‌زینترینگ",
    res3: "ساخت سلول خورشیدی",

    langSticker: "زبان‌ها",
    langStickerForEnglish: "انگلیسی: عالی",
    langStickerForGerman: "آلمانی: مبتدی",

    eduTitle: "سوابق تحصیلی و کاری",
    edu1Date: "۱۴۰۲ – ۱۴۰۵",
    edu1Name: "کارشناسی ارشد مهندسی مواد و متالورژی",
    edu1Place: "دانشگاه علم و صنعت ایران، تهران",
    edu2Date: "۱۳۹۷ – ۱۴۰۲",
    edu2Name: "کارشناسی مهندسی مواد و متالورژی",
    edu2Place: "دانشگاه علم و صنعت ایران، تهران",
    job1Date: "۱۳۹۷ – ۱۴۰۰",
    job1Name: "تدریس خصوصی و مشاوره‌ی تحصیلی (مستقل)",
    job1Text: "طراحی برنامه‌ی آموزشی متناسب با هر دانش‌آموز و توضیح مفاهیم پیچیده به زبان ساده.",

    certTitle: "دوره‌ها و گواهینامه‌ها",
    cert1: "دوره‌ی برنامه‌نویسی فرانت‌اند — کوئرا",
    cert2: "مدرک تکنسین دندان‌سازی",
    honorsTitle: "افتخارات",
    honor1: "رتبه‌ی ۸۳ کنکور کارشناسی ارشد مهندسی مواد و رتبه‌ی ۱۹ نانومواد",
    honor2: "رتبه‌ی ۷۴۰ کنکور سراسری، گروه ریاضی و فیزیک",
    honor3: "رتبه‌ی برتر جشنواره‌ی نوجوان خوارزمی",

    contactTitle: "تماس با من",
    contactText: "برای همکاری یا هر سؤالی خوشحال می‌شوم پیام بدهید.",
    footer: "ساخته‌شده با HTML، CSS و JavaScript",
  },

  en: {
    navAbout: "About",
    navSkills: "Skills",
    navProjects: "Projects",
    navEducation: "Background",
    navContact: "Contact",

    heroHello: "Hi, I'm",
    heroName: "Shayesteh Bakhtiyarpanah",
    heroTitle: "Junior Frontend Developer · Materials Engineer",
    heroText: "A Materials & Metallurgical Engineer from Iran University of Science and Technology who now builds clean, responsive interfaces with HTML, CSS and JavaScript.",
    heroContact: "Contact me",

    aboutTitle: "About me",
    aboutText: "My background is in engineering: years of materials research taught me data analysis, precision and problem solving. Now I bring the same mindset to frontend development. Tutoring taught me to explain complex ideas simply and to communicate well in a team.",

    skillsTitle: "Skills",
    skillsFront: "Frontend",
    skillsProg: "Programming",
    skillsTools: "Software",

    projectsTitle: "Projects",
    projFrontTitle: "Frontend projects",
    statusDone: "Completed",
    statusWip: "In progress",
    proj1Name: "Bilingual resume website",
    proj1Text: "This website! Persian and English with one button, automatic right-to-left and left-to-right layout, mobile friendly.",
    viewCode: "View code →",
    proj2Name: "Dental restorative materials comparator",
    proj2Text: "An interactive table comparing glass ionomer, amalgam and composite, based on my own research project.",
    proj3Name: "Solar cell calculator",
    proj3Text: "Enter a cell's specifications and see its efficiency and output power.",
    projResearchTitle: "Research projects (Materials Engineering)",
    res1: "Replacing amalgam with glass ionomer in dental restoration",
    res2: "Reduction of phase-change materials in pre-sintering heat treatment",
    res3: "Solar cell fabrication",

    langSticker: "Languages",
    langStickerForEnglish: "English: Fluent",
    langStickerForGerman: "German: Beginner",

    eduTitle: "Education and experience",
    edu1Date: "2023 – 2026",
    edu1Name: "M.Sc. Materials & Metallurgical Engineering",
    edu1Place: "Iran University of Science and Technology, Tehran",
    edu2Date: "2018 – 2023",
    edu2Name: "B.Sc. Materials & Metallurgical Engineering",
    edu2Place: "Iran University of Science and Technology, Tehran",
    job1Date: "2018 – 2021",
    job1Name: "Private tutor and academic advisor (freelance)",
    job1Text: "Designed study plans tailored to each student and explained complex concepts in simple terms.",

    certTitle: "Courses and certificates",
    cert1: "Frontend development course — Quera",
    cert2: "Dental technician certificate",
    honorsTitle: "Honors",
    honor1: "Ranked 83rd nationally in the M.Sc. entrance exam (Materials Engineering) and 19th (Nanomaterials)",
    honor2: "Ranked 740th in the national university entrance exam (Mathematics and Physics)",
    honor3: "Top rank at the Kharazmi Youth Festival",

    contactTitle: "Contact me",
    contactText: "I'd be happy to hear from you about opportunities or any questions.",
    footer: "Built with HTML, CSS and JavaScript",
  },
};

// ============================================
// 2. THE FUNCTION THAT CHANGES THE LANGUAGE
// ============================================
const langButton = document.getElementById("lang-btn");

function setLanguage(lang) {
  // a) Tell the page which language and direction it is in
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";

  // b) Find every element with data-i18n and put the right text in it
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach(function (element) {
    const key = element.dataset.i18n;      // e.g. "navAbout"
    element.textContent = texts[lang][key];
  });

  // c) The button shows the OTHER language
  langButton.textContent = lang === "fa" ? "EN" : "فا";

  // d) Remember the choice for the next visit
  try {
    localStorage.setItem("lang", lang);
  } catch (error) {
    // Some browsers block storage. The site still works.
  }
}

// ============================================
// 3. WHEN THE BUTTON IS CLICKED, SWITCH LANGUAGE
// ============================================
langButton.addEventListener("click", function () {
  const current = document.documentElement.lang;
  setLanguage(current === "fa" ? "en" : "fa");
});

// ============================================
// 4. ON PAGE LOAD, USE THE SAVED LANGUAGE (default: Persian)
// ============================================
let savedLang = "fa";
try {
  savedLang = localStorage.getItem("lang") || "fa";
} catch (error) {}
setLanguage(savedLang);
