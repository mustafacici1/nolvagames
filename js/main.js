/* ==========================================================================
   YÜKSEL KARCI — Interactive UI, Bilingual TR/EN Engine, Slider, Smooth TOC & Lightbox
   ========================================================================== */

(function () {
  const I18N = {
    tr: {
      nav_games: "Oyunlarımız",
      nav_craft: "Yaklaşım",
      nav_privacy: "Gizlilik",
      nav_terms: "Koşullar",
      nav_cta: "İletişime Geç",

      hero_badge: "Bağımsız Mobil Oyun Geliştiricisi • iOS & Android",
      hero_h1_1: "Karanlıkta parlayan,",
      hero_h1_2: "unutulmaz mobil dünyalar.",
      hero_desc:
        "Sıkı oynanış mekaniklerini, atmosferik sanat yönetimini ve yüksek mobil performansı tek bir yaratıcı akışta birleştirerek iOS ve Android için özgün oyunlar geliştiriyoruz.",
      hero_btn_games: "Oyunları Keşfet",
      hero_btn_privacy: "Gizlilik Politikası",

      tile_nb_badge: "2.5D Aksiyon RPG",
      tile_nb_sub: "Gece Paris'inde alev kılıcı, 1v1 boss düelloları ve 27 eşsiz ekipman.",
      tile_lr_badge: "Taktiksel Bulmaca",
      tile_lr_sub: "Son alevi taşı. Karanlık kaleye giden güvenli yolu stratejiyle çöz.",

      showcase_eyebrow: "PORTFÖY & VİTRİN",
      showcase_title: "Nitelikli oyunlar, özenli deneyim.",
      showcase_lead:
        "Her projemizde önce oynanış hissini kusursuzlaştırıyor, ardından dünyasını özgün bir görsel dille inşa ediyoruz.",

      nb_num: "OYUN 01 • AKSİYON",
      nb_tag1: "2.5D Beat-'em-Up",
      nb_tag2: "Paris 2121",
      nb_tag3: "4 Dil Desteği",
      nb_privacy_btn: "Gizlilik Politikası",
      nb_story:
        "Yağmurlu 2121 Paris sokaklarında alevli katananla düşman dalgalarına karşı hayatta kal. Gelen alev toplarını kalkanınla düşmana sektir, 27 farklı kılıç, alev büyüsü ve tılsımı Lv.5'e yükselterek 1v1 Boss düellolarında efsane ol.",
      nb_f1_t: "Hızlı Kombo & Sektirme Sistemi",
      nb_f1_d: "3'lü kılıç kombosu, kalkanla mermi sektirme ve özelleştirilebilir dokunmatik HUD.",
      nb_f2_t: "27 Yükseltilebilir Ekipman",
      nb_f2_d: "9 kılıç, 9 alev büyüsü ve 9 tılsım ile kendi dövüş tarzını oluştur.",
      nb_f3_t: "Destansı 1v1 Boss Düelloları",
      nb_f3_d: "Her 100 öldürmede özel saldırı desenlerine sahip Boss'larla yüzleş.",
      nb_cap_1: "Destansı Boss Savaşları",
      nb_cap_2: "Kendi Tarzınla Sınırsız Aksiyon",
      nb_cap_3: "Bol Altın & 27 Eşsiz Eşya",
      nb_cap_4: "Gece Paris'inde Efsane Ol",

      lr_num: "OYUN 02 • BULMACA & STRATEJİ",
      lr_tag1: "İzometrik Bulmaca",
      lr_tag2: "Karanlık Fantezi",
      lr_tag3: "Tek Oyunculu",
      lr_story:
        "Karanlık çöktü ve son ateş senin ellerinde. Fenerinin sıcak ışığıyla sisli taş köprüleri aş, devriye gezen iskelet nöbetçilerin hareketlerini önceden hesapla ve tek bir yanlış adım atmadan kalenin fener kulesine ulaş.",
      lr_f1_t: "Stratejik Adım & Ritim Bulmacaları",
      lr_f1_d: "Her hamle önemli: düşman devriyelerini oku, tuzaklardan sıyrıl ve en az adımda bitir.",
      lr_f2_t: "Sıcak & Gizemli Low-Poly 3D Dünya",
      lr_f2_d: "Ay ışığı altındaki kaleler, fener parıltıları ve elle tasarlanmış atmosferik bölümler.",
      lr_f3_t: "Tek Elle Rahat Mobil Oynanış",
      lr_f3_d: "Dikey ekran tasarımı ve akıllı ipucu sistemiyle her yerde keyifle oyna.",

      craft_eyebrow: "GELİŞTİRME YAKLAŞIMI",
      craft_title: "Oyunlarımızı büyüten dört temel ilke.",
      craft_lead:
        "Bağımsız ve çevik bir üretim anlayışıyla; yüksek görsel kaliteyi, hızlı yinelemeyi ve detay özenini birleştiriyoruz.",
      p1_t: "Oyun Tasarımı",
      p1_d: "İlk 10 saniyede kavranan, ustalaşması saatler süren tatmin edici temel döngüler.",
      p2_t: "Sanat & Atmosfer",
      p2_d: "Piksel sanattan stilize low-poly 3D'ye kadar her oyuna özel, akılda kalıcı görsel kimlik.",
      p3_t: "Mobil Performans",
      p3_d: "Android ve iOS cihazlarda kararlı 60 FPS, düşük pil tüketimi ve ergonomik kontroller.",
      p4_t: "Adil Yayın Modeli",
      p4_d: "Oyuncuyu boğmayan reklam dengesi, şeffaf gizlilik politikası ve düzenli içerik güncellemeleri.",

      man_eyebrow: "UÇTAN UCA ÜRETİM",
      man_title: "Fikirden mağazaya tek akışta üretim.",
      man_lead:
        "Prototipten mağaza optimizasyonuna kadar tüm süreçleri doğrudan oyuncu geri bildirimleriyle geliştiriyoruz.",
      s1_t: "Oynanabilir Prototip",
      s1_d: "Önce eğlenceyi ve kontrol hissini test ederiz; çalışmayan fikirleri erken eleriz.",
      s2_t: "Özgün Sanat & Ses Tasarımı",
      s2_d: "Görsel stil, vuruş hissi, müzik ve ses efektlerini tek bir atmosferde birleştiririz.",
      s3_t: "Cihaz & Mağaza Optimizasyonu",
      s3_d: "Farklı ekran oranları, çoklu dil desteği ve yüksek kare hızı için titiz optimizasyon.",
      s4_t: "Küresel Yayın & Destek",
      s4_d: "Google Play ve App Store standartlarına tam uyum, güvenli ödeme ve sürekli destek.",

      stat1_l: "Yayına Hazır & Aktif Mobil Oyun",
      stat2_l: "Hedef Mobil Kare Hızı Akıcılığı",
      stat3_l: "Desteklenen Oyun İçi Dil (TR / EN / DE / ZH)",
      stat4_l: "Çapraz Platform — Google Play & App Store",

      f_cta_title: "Sorularınız, destek talepleriniz veya geri bildiriminiz için buradayız.",
      f_cta_sub:
        "Oyunlarımız hakkında geri bildirim paylaşmak, teknik destek almak veya veri talebinde bulunmak için bize doğrudan ulaşabilirsiniz.",
      f_cta_mail: "E-posta Gönder",
      f_cta_copy: "Adresi Kopyala",
      f_brand_p:
        "iOS ve Android için atmosferik mobil aksiyon ve bulmaca oyunları.",
      f_col_games: "Oyunlar",
      f_col_legal: "Yasal & Gizlilik",
      f_col_support: "İletişim",
      f_link_terms: "Kullanım Koşulları",
      f_link_support: "Oyuncu Desteği",
      f_rights: "Tüm hakları saklıdır.",
      f_controller: "Veri sorumlusu: Yüksel Karcı",
      toast_copied: "info@takdir.tr kopyalandı!",

      /* Legal Pages UI */
      pp_badge: "Yasal Uyumluluk • Google Play & App Store",
      pp_title: "Genel Gizlilik Politikası",
      pp_sub:
        "Yüksel Karcı tarafından yayınlanan tüm mobil oyunlar (Nocturne Blade ve Lantern Road / Fener Yolu dahil) için geçerli genel gizlilik ve veri koruma politikası.",
      pp_nb_title: "Nocturne Blade — Gizlilik Politikası",
      pp_nb_sub:
        "NOCTURNE BLADE (com.nocturneblade.paris) mobil oyunu için Google Play ve Apple App Store kurallarına tam uyumlu özel gizlilik politikası.",
      pp_lr_title: "Lantern Road (Fener Yolu) — Gizlilik Politikası",
      pp_lr_sub:
        "Lantern Road (Fener Yolu) mobil oyunu için özel gizlilik politikası sayfası.",
      terms_title: "Kullanım Koşulları",
      terms_sub:
        "Yüksel Karcı tarafından Google Play ve Apple App Store'da yayınlanan Nocturne Blade, Lantern Road (Fener Yolu) ve diğer mobil oyunların kullanım şartları.",
      pp_updated: "Son Güncelleme: 27 Kasım 2026",
      pp_back: "Ana Sayfaya Dön",
      pp_tab_all: "Genel Gizlilik",
      pp_tab_terms: "Kullanım Koşulları",
      pp_toc_title: "Bölümler",

      toc_1: "1. Kapsam & Uygulama",
      toc_2: "2. Toplanmayan Veriler",
      toc_3: "3. Reklamlar (AdMob)",
      toc_4: "4. Uygulama İçi Satın Alma",
      toc_5: "5. Yerel Kayıt Verileri",
      toc_6: "6. Çocukların Gizliliği",
      toc_7: "7. Haklarınız (KVKK m. 11)",
      toc_8: "8. İletişim & Veri Sorumlusu",

      ttoc_1: "1. Bu Koşullar Hakkında",
      ttoc_2: "2. Lisans ve Kullanım Kapsamı",
      ttoc_3: "3. Uygulama İçi Satın Alımlar",
      ttoc_4: "4. Reklamlar ve Ödüller",
      ttoc_5: "5. Fikri Mülkiyet Hakları",
      ttoc_6: "6. Sorumluluğun Sınırlandırılması",
      ttoc_7: "7. Uygulanacak Hukuk",
      ttoc_8: "8. İletişim & Veri Sorumlusu"
    },
    en: {
      nav_games: "Games",
      nav_craft: "Craft",
      nav_privacy: "Privacy",
      nav_terms: "Terms",
      nav_cta: "Get in Touch",

      hero_badge: "Independent Mobile Game Developer • iOS & Android",
      hero_h1_1: "Atmospheric worlds,",
      hero_h1_2: "built to shine in the dark.",
      hero_desc:
        "Uniting tight gameplay feel, distinctive art direction, and rock-solid mobile performance to craft memorable games for iOS and Android.",
      hero_btn_games: "Explore Games",
      hero_btn_privacy: "Privacy Policy",

      tile_nb_badge: "2.5D Action RPG",
      tile_nb_sub: "Flaming katana combat in midnight Paris, 1v1 boss duels, and 27 upgradeable items.",
      tile_lr_badge: "Tactical Puzzle",
      tile_lr_sub: "Carry the last flame. Outsmart skeleton patrols and light the moonlit tower.",

      showcase_eyebrow: "PORTFOLIO & SHOWCASE",
      showcase_title: "Crafted games, memorable worlds.",
      showcase_lead:
        "Every title begins with responsive game feel first, then wraps it in a distinctive atmosphere built specifically for mobile.",

      nb_num: "GAME 01 • ACTION",
      nb_tag1: "2.5D Beat-'em-Up",
      nb_tag2: "Paris 2121",
      nb_tag3: "4 Languages",
      nb_privacy_btn: "Privacy Policy",
      nb_story:
        "Survive neon-lit midnight Paris 2121 with a blazing katana. Deflect incoming fireballs right back at enemies, upgrade 27 unique blades, flame spells, and charms up to Lv.5, and conquer relentless 1v1 Boss duels.",
      nb_f1_t: "Fluid Combos & Fireball Deflect",
      nb_f1_d: "3-hit melee combos, shield parry/deflect, and a customizable touch HUD layout editor.",
      nb_f2_t: "27 Upgradeable Items",
      nb_f2_d: "9 blades, 9 flame spells, and 9 tactical charms to shape your own combat style.",
      nb_f3_t: "Epic 1v1 Boss Duels",
      nb_f3_d: "Face lethal bosses every 100 kills with telegraph-driven counterplay.",
      nb_cap_1: "Epic Boss Duels",
      nb_cap_2: "Fast & Deadly Endless Action",
      nb_cap_3: "Rich Loot & 27 Unique Gear",
      nb_cap_4: "Become a Legend in Midnight Paris",

      lr_num: "GAME 02 • PUZZLE & STRATEGY",
      lr_tag1: "Isometric Puzzle",
      lr_tag2: "Dark Fantasy",
      lr_tag3: "Single Player",
      lr_story:
        "Darkness has fallen, and the last flame rests in your lantern. Navigate mist-covered stone bridges, read skeleton guard patrol patterns ahead of time, and reach the fortress beacon without a single misstep.",
      lr_f1_t: "Tactical Step-by-Step Puzzles",
      lr_f1_d: "Every move counts: study enemy routes, avoid traps, and clear stages with precision.",
      lr_f2_t: "Warm & Mysterious Low-Poly 3D",
      lr_f2_d: "Moonlit keeps, glowing lantern light, and handcrafted atmospheric stages.",
      lr_f3_t: "Effortless One-Hand Portrait Play",
      lr_f3_d: "Vertical mobile design paired with a smart hint system for smooth play anywhere.",

      craft_eyebrow: "OUR APPROACH",
      craft_title: "Four pillars behind every release.",
      craft_lead:
        "Combining agile independent development with high visual polish, fast iteration, and relentless attention to gameplay feel.",
      p1_t: "Game Design",
      p1_d: "Core loops you understand in 10 seconds and enjoy mastering for hours.",
      p2_t: "Art & Atmosphere",
      p2_d: "From crisp pixel art to stylized low-poly 3D, each world carries its own visual voice.",
      p3_t: "Mobile Performance",
      p3_d: "Smooth 60 FPS across Android & iOS, battery-conscious rendering, and ergonomic controls.",
      p4_t: "Fair Publishing",
      p4_d: "Player-respecting ad pacing, transparent privacy practices, and steady post-launch updates.",

      man_eyebrow: "END-TO-END PRODUCTION",
      man_title: "From first prototype to global store launch.",
      man_lead:
        "Design, engineering, art direction, and store publishing handled directly — guided by player feedback.",
      s1_t: "Playable Prototype",
      s1_d: "We test game feel and controls first, cutting ideas that don't feel great in hand.",
      s2_t: "Cohesive Art & Audio",
      s2_d: "Visual identity, hit-feedback, music, and sound design crafted as one atmosphere.",
      s3_t: "Device Optimization",
      s3_d: "Careful tuning for aspect ratios, localization, and consistent frame pacing.",
      s4_t: "Global Store Launch",
      s4_d: "Full Google Play & App Store compliance, secure billing, and responsive player support.",

      stat1_l: "Published & Launch-Ready Mobile Games",
      stat2_l: "Target Smooth Mobile Frame Rate",
      stat3_l: "Supported In-Game Languages (EN / TR / DE / ZH)",
      stat4_l: "Cross-Platform — Google Play & App Store",

      f_cta_title: "Questions, player support, or feedback?",
      f_cta_sub:
        "Reach out directly for technical support, privacy requests, or feedback on Nocturne Blade and Lantern Road.",
      f_cta_mail: "Send Email",
      f_cta_copy: "Copy Address",
      f_brand_p:
        "Atmospheric mobile action and puzzle adventures for iOS & Android.",
      f_col_games: "Games",
      f_col_legal: "Legal & Privacy",
      f_col_support: "Contact",
      f_link_terms: "Terms of Use",
      f_link_support: "Player Support",
      f_rights: "All rights reserved.",
      f_controller: "Data Controller: Yüksel Karcı",
      toast_copied: "info@takdir.tr copied!",

      /* Legal Pages UI */
      pp_badge: "Store Compliance • Google Play & App Store",
      pp_title: "General Privacy Policy",
      pp_sub:
        "General privacy and data protection policy covering all mobile games published by Yüksel Karcı, including Nocturne Blade and Lantern Road (Fener Yolu).",
      pp_nb_title: "Nocturne Blade — Privacy Policy",
      pp_nb_sub:
        "Dedicated Privacy Policy for NOCTURNE BLADE (com.nocturneblade.paris), fully compliant with Google Play and Apple App Store requirements.",
      pp_lr_title: "Lantern Road (Fener Yolu) — Privacy Policy",
      pp_lr_sub:
        "Dedicated Privacy Policy page for Lantern Road (Fener Yolu).",
      terms_title: "Terms of Use",
      terms_sub:
        "Official Terms of Use for Nocturne Blade, Lantern Road (Fener Yolu), and all mobile games published by Yüksel Karcı on Google Play and the Apple App Store.",
      pp_updated: "Last Updated: November 27, 2026",
      pp_back: "Back to Home",
      pp_tab_all: "General Privacy",
      pp_tab_terms: "Terms of Use",
      pp_toc_title: "Sections",

      toc_1: "1. Scope & Application",
      toc_2: "2. Data Not Collected",
      toc_3: "3. Advertising (AdMob)",
      toc_4: "4. In-App Purchases",
      toc_5: "5. Local Save Data",
      toc_6: "6. Children's Privacy",
      toc_7: "7. Your Rights (KVKK / GDPR)",
      toc_8: "8. Contact & Data Controller",

      ttoc_1: "1. About These Terms",
      ttoc_2: "2. License & Scope of Use",
      ttoc_3: "3. In-App Purchases & Refunds",
      ttoc_4: "4. Advertisements & Rewards",
      ttoc_5: "5. Intellectual Property",
      ttoc_6: "6. Limitation of Liability",
      ttoc_7: "7. Governing Law",
      ttoc_8: "8. Contact & Data Controller"
    }
  };

  /* ------------------------------------------------------------------------
     1. Language Engine (TR / EN synced across all pages)
     ------------------------------------------------------------------------ */
  const defaultLang = document.documentElement.dataset.defaultLang || "tr";
  let currentLang = localStorage.getItem("site_lang_yk") || defaultLang;
  if (!I18N[currentLang]) currentLang = "tr";

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("site_lang_yk", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang] && I18N[lang][key]) {
        el.textContent = I18N[lang][key];
      }
    });

    document.querySelectorAll("[data-lang-block]").forEach((el) => {
      el.classList.toggle("is-hidden", el.getAttribute("data-lang-block") !== lang);
    });

    document.querySelectorAll(".lang_btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    updateSliderCaption();
  }

  document.querySelectorAll(".lang_btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     2. Navbar Scroll State & Mobile Menu
     ------------------------------------------------------------------------ */
  function onScroll() {
    document.body.setAttribute("data-scrolling-started", window.scrollY > 24 ? "true" : "false");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  if (burger && mobileMenu) {
    burger.addEventListener("click", () => mobileMenu.classList.toggle("is-open"));
    mobileMenu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => mobileMenu.classList.remove("is-open"))
    );
  }

  /* ------------------------------------------------------------------------
     3. Smooth Animated Anchor Scroll + Active TOC Scroll-Spy
     ------------------------------------------------------------------------ */
  const tocLinks = Array.from(document.querySelectorAll(".policy_toc a[href^='#']"));

  function smoothScrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const navOffset = 108;
    const top = target.getBoundingClientRect().top + window.pageYOffset - navOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  document.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        smoothScrollToId(id);
        if (history.pushState) history.pushState(null, "", `#${id}`);
        if (link.closest(".policy_toc")) {
          tocLinks.forEach((l) => l.classList.toggle("is-active", l === link));
        }
      }
    });
  });

  if (tocLinks.length > 0) {
    const sections = tocLinks
      .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
      .filter(Boolean);

    const updateActiveToc = () => {
      const scrollPos = window.scrollY + 160;
      let activeId = sections[0] ? sections[0].id : "";
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) activeId = sec.id;
      }
      tocLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === `#${activeId}`);
      });
    };

    window.addEventListener("scroll", updateActiveToc, { passive: true });
    updateActiveToc();
  }

  /* ------------------------------------------------------------------------
     4. Nocturne Blade Interactive Screenshot Carousel
     ------------------------------------------------------------------------ */
  const nbSlides = [
    { src: "assets/nocturne/shot-1.jpg", capKey: "nb_cap_1" },
    { src: "assets/nocturne/shot-2.jpg", capKey: "nb_cap_2" },
    { src: "assets/nocturne/shot-3.jpg", capKey: "nb_cap_3" },
    { src: "assets/nocturne/shot-4.jpg", capKey: "nb_cap_4" }
  ];
  let nbIdx = 0;

  const sliderImg = document.getElementById("nbSliderImg");
  const sliderCap = document.getElementById("nbSliderCaption");
  const thumbs = document.querySelectorAll(".thumb_btn");

  function updateSliderCaption() {
    if (!sliderCap) return;
    const key = nbSlides[nbIdx].capKey;
    sliderCap.textContent = (I18N[currentLang] && I18N[currentLang][key]) || "";
  }

  function setNbSlide(index) {
    if (!sliderImg) return;
    nbIdx = (index + nbSlides.length) % nbSlides.length;
    sliderImg.style.opacity = "0.25";
    setTimeout(() => {
      sliderImg.src = nbSlides[nbIdx].src;
      sliderImg.dataset.lightboxSrc = nbSlides[nbIdx].src;
      sliderImg.style.opacity = "1";
    }, 110);
    thumbs.forEach((t, i) => t.classList.toggle("is-active", i === nbIdx));
    updateSliderCaption();
  }

  const prevBtn = document.getElementById("nbPrev");
  const nextBtn = document.getElementById("nbNext");
  if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); setNbSlide(nbIdx - 1); });
  if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); setNbSlide(nbIdx + 1); });
  thumbs.forEach((btn, i) => btn.addEventListener("click", () => setNbSlide(i)));

  /* ------------------------------------------------------------------------
     5. Fullscreen Image Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      const targetImg = el.querySelector("img");
      const src = (targetImg && (targetImg.dataset.lightboxSrc || targetImg.getAttribute("src"))) || el.dataset.lightbox;
      if (src) openLightbox(src);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ------------------------------------------------------------------------
     6. Copy Email Button + Toast
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  if (copyBtn && toast) {
    copyBtn.addEventListener("click", () => {
      const email = copyBtn.dataset.email || "info@takdir.tr";
      if (navigator.clipboard) navigator.clipboard.writeText(email).catch(() => {});
      toast.textContent = I18N[currentLang].toast_copied;
      toast.classList.add("is-visible");
      setTimeout(() => toast.classList.remove("is-visible"), 2400);
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  applyLanguage(currentLang);
})();
