/**
 * Portfon-Inspired Portfolio — Interactive Logic & Dynamic Content Engine
 */

const ICONS = {
  arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,
  imageOff: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" ry="3"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`,
  plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
  quoteChat: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
  layers: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
  monitor: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`,
  grid: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
  briefcase: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`
};

const PARTNER_FALLBACK_ICONS = [
  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 22 12 12 22 2 12"></polygon></svg>`,
  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg>`,
  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 3 21 20 3 20"></polygon></svg>`,
  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="4" width="16" height="16" rx="4"></rect></svg>`,
  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z"></path></svg>`,
  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12a9 9 0 1 1-6.219-8.56"></path></svg>`
];

const OVERRIDE_STORAGE_KEY = "portfolio_site_content_override";

const TRANSLATIONS = {
  id: {
    "nav.about": "Tentang",
    "nav.services": "Layanan",
    "nav.portfolio": "Portofolio",
    "nav.blog": "Artikel",
    "nav.cta": "Hubungi Saya",
    "hero.eyebrowName": "Halo, Saya Supriatna S.Tr.Kom., M.M",
    "hero.role1": "Pemberdayaan UMKM",
    "hero.role2": "Kemitraan & Bisnis",
    "hero.title": "Bisnis<br>Konsultan",
    "metric.years": "Tahun Pengalaman Profesional",
    "metric.partners": "Kemitraan Klien Sukses",
    "metric.projects": "Proyek Selesai & Terukur",
    "metric.rating": "Skor Kepuasan Klien",
    "about.eyebrow": "Tentang Saya",
    "about.headline": "Profesional Program, Kemitraan & Pemberdayaan UMKM.",
    "about.statement": "Seorang profesional di bidang program dan kemitraan dengan pengalaman lebih dari 12 tahun, mencakup lebih dari 8 tahun dalam program pemberdayaan UMKM di ekosistem badan usaha milik negara (BUMN) serta 5 tahun dalam operasional ritel dan industri makanan & minuman. Ia memiliki rekam jejak yang terbukti dalam mengelola program pengembangan UMKM berskala nasional, kemitraan lintas sektor (pemerintah, akademisi, komunitas, perusahaan rintisan, media), dan kepemimpinan operasional. Ia telah menerima berbagai penghargaan nasional atas kinerja dan dampak dari program-program yang dikelolanya. Memiliki keahlian dalam manajemen pemangku kepentingan, pelaksanaan program, dan pengawasan tim.",
    "about.body": "Berpengalaman memimpin program pemberdayaan UMKM berskala nasional di ekosistem BUMN, membangun kemitraan lintas sektor (pemerintah, akademisi, komunitas, startup, dan media), serta mengoptimalkan operasional bisnis ritel dan F&B.",
    "about.skillsTitle": "Strategi Program, Kemitraan & Dampak Nyata.",
    "portfolio.eyebrow": "Portofolio Pilihan",
    "portfolio.title": "Proyek yang Memberikan Dampak Nyata",
    "portfolio.noPhoto": "Foto belum tersedia",
    "portfolio.explore": "Lihat Studi Kasus",
    "services.eyebrow": "Layanan Utama",
    "services.title": "Solusi Strategis untuk Pertumbuhan Bisnis",
    "partners.label": "Dipercaya Oleh Partner & Tim Inovatif Global",
    "impact.eyebrow": "Mari Berkolaborasi",
    "impact.title": "Mari Wujudkan Program & Pertumbuhan Bisnis yang Berdampak.",
    "impact.desc": "Siap mendampingi program pemberdayaan UMKM, membangun kemitraan strategis lintas sektor, dan mengoptimalkan operasional bisnis Anda.",
    "impact.cta": "Jadwalkan Diskusi",
    "testi.eyebrow": "Testimoni Klien",
    "testi.title": "Dipercaya tim ambisius di berbagai industri",
    "testi.empty": "Testimoni belum tersedia.",
    "faq.eyebrow": "Pertanyaan Umum",
    "faq.title": "Ada pertanyaan sebelum bekerja sama?",
    "faq.subtitle": "Transparansi alur kerja sama, pemetaan pemangku kepentingan, hingga pendampingan berkelanjutan agar kolaborasi berjalan optimal.",
    "blog.eyebrow": "Artikel Terbaru",
    "blog.title": "Wawasan Strategi & Pemberdayaan Bisnis",
    "blog.empty": "Artikel belum tersedia.",
    "blog.readMore": "Baca Selengkapnya",
    "footer.title": "Siap Memulai Sesuatu yang Hebat?",
    "footer.cta": "Diskusikan Proyek",
    "footer.copy": "© 2026 Supriatna S.Tr.Kom., M.M."
  },
  en: {
    "nav.about": "About",
    "nav.services": "Services",
    "nav.portfolio": "Portfolio",
    "nav.blog": "Blog",
    "nav.cta": "Get In Touch",
    "hero.eyebrowName": "Hello, I’m Supriatna S.Tr.Kom., M.M",
    "hero.role1": "MSME Empowerment",
    "hero.role2": "Business & Partnerships",
    "hero.title": "Business<br>Consultant",
    "metric.years": "Years of Experience",
    "metric.partners": "Successful Client Partnerships",
    "metric.projects": "Delivered Digital Projects",
    "metric.rating": "Client Satisfaction Score",
    "about.eyebrow": "About Me",
    "about.headline": "Program, Partnership & MSME Empowerment Professional.",
    "about.statement": "A program and partnership professional with over 12 years of experience, including more than 8 years in MSME empowerment programs within the State-Owned Enterprise (BUMN) ecosystem and 5 years in retail and food & beverage operations. Proven track record in managing nationwide MSME development programs, cross-sector partnerships (government, academia, communities, startups, and media), and operational leadership. Recipient of multiple national awards for program performance and impact, with strong expertise in stakeholder management, program execution, and team supervision.",
    "about.body": "Experienced in leading nationwide MSME empowerment programs within the BUMN ecosystem, building cross-sector partnerships (government, academia, communities, startups, and media), and optimizing retail and F&B operations.",
    "about.skillsTitle": "Strategic Programs, Partnerships & Measurable Impact.",
    "portfolio.eyebrow": "My Portfolio",
    "portfolio.title": "Projects That Delivered Real Impact",
    "portfolio.noPhoto": "Photo not available yet",
    "portfolio.explore": "Explore Project",
    "services.eyebrow": "Core Services",
    "services.title": "Strategic Solutions for Business Growth",
    "partners.label": "Trusted By Global Partners",
    "impact.eyebrow": "Let’s Collaborate",
    "impact.title": "Let’s Build Impactful Programs & Sustainable Growth.",
    "impact.desc": "Ready to drive MSME empowerment programs, build cross-sector partnerships, and optimize your business operations.",
    "impact.cta": "Schedule A Discussion",
    "testi.eyebrow": "Client Feedback",
    "testi.title": "Trusted by ambitious teams worldwide",
    "testi.empty": "Testimonials not available yet.",
    "faq.eyebrow": "FAQ Questions",
    "faq.title": "Got questions about working together?",
    "faq.subtitle": "Transparent collaboration workflow, stakeholder alignment, and continuous follow-up support.",
    "blog.eyebrow": "Latest Articles",
    "blog.title": "Strategic & Business Empowerment Insights",
    "blog.empty": "Articles not available yet.",
    "blog.readMore": "Read Article",
    "footer.title": "Ready To Start Something Great?",
    "footer.cta": "Get In Touch",
    "footer.copy": "© 2026 Supriatna S.Tr.Kom., M.M."
  }
};

const escapeHtml = (val) =>
  String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

document.addEventListener("DOMContentLoaded", () => {
  let currentLang = "id";
  let liveSiteContent = null;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const headerBar = document.getElementById("headerBar");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  // 0. Lenis Smooth Scroll + GSAP ScrollTrigger Sync
  let lenis = null;
  if (!prefersReducedMotion && typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      anchors: {
        offset: -96
      },
      autoRaf: true
    });
  }

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    lenis?.on("scroll", ScrollTrigger.update);
  }

  // 1. Sticky Header Scroll Effect & Active Link Highlight
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const updateHeaderOnScroll = () => {
    headerBar.classList.toggle("is-scrolled", window.scrollY > 24);

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (window.scrollY >= top) currentId = sec.getAttribute("id");
    });

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
  lenis?.on("scroll", updateHeaderOnScroll);
  updateHeaderOnScroll();

  // 2. Mobile Drawer Toggle
  mobileMenuBtn?.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  let refreshPortfolioWordTrigger = () => {};
  let renderDynamicSectionsForLang = () => {};

  // 3. Language Switcher (ID / EN)
  const applyLanguage = (lang) => {
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        if (dict[key].includes("<") || dict[key].includes("&amp;")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
    document.documentElement.lang = lang;
    renderDynamicSectionsForLang();
    refreshPortfolioWordTrigger();
  };

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // 4. Scroll Reveal & Animated Counters
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // 4b. Portfolio Scroll-Triggered Linear Blue Aura (Smooth Scrub + Lerp)
  const portfolioSection = document.getElementById("portfolio");
  let setupPortfolioGsapTitle = () => {};
  let bindPortfolioCardMotion = () => {};

  if (portfolioSection) {
    let currentGlow = 0;
    let targetGlow = 0;
    let rafId = null;

    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const smoothstep = (t) => t * t * (3 - 2 * t);

    const computeTargetGlow = () => {
      const rect = portfolioSection.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const enter = clamp01((vh * 0.94 - rect.top) / (vh * 0.56));
      const exit = clamp01(rect.bottom / (vh * 0.28));
      return smoothstep(Math.min(enter, exit));
    };

    const tickGlow = () => {
      rafId = null;
      if (prefersReducedMotion) {
        currentGlow = targetGlow > 0.1 ? 1 : 0;
      } else {
        currentGlow += (targetGlow - currentGlow) * 0.1;
        if (Math.abs(targetGlow - currentGlow) < 0.0015) {
          currentGlow = targetGlow;
        }
      }

      portfolioSection.style.setProperty("--glow-progress", currentGlow.toFixed(4));
      portfolioSection.classList.toggle("is-glow-active", currentGlow > 0.22);

      if (Math.abs(targetGlow - currentGlow) >= 0.0015 && !prefersReducedMotion) {
        rafId = requestAnimationFrame(tickGlow);
      }
    };

    const onPortfolioScroll = () => {
      targetGlow = computeTargetGlow();
      if (!rafId) {
        rafId = requestAnimationFrame(tickGlow);
      }
    };

    window.addEventListener("scroll", onPortfolioScroll, { passive: true });
    lenis?.on("scroll", onPortfolioScroll);
    window.addEventListener("resize", onPortfolioScroll, { passive: true });
    targetGlow = computeTargetGlow();
    currentGlow = targetGlow;
    portfolioSection.style.setProperty("--glow-progress", currentGlow.toFixed(4));
    portfolioSection.classList.toggle("is-glow-active", currentGlow > 0.22);

    // 4c. Portfolio GSAP + ScrollTrigger (Word-by-Word Title) & Motion (Card Entrance + Hover)
    const headerCopy = portfolioSection.querySelector(".section-header-copy");
    const portfolioEyebrow = portfolioSection.querySelector(".eyebrow-pill");
    const portfolioHeading = portfolioSection.querySelector(".display-lg");

    let portfolioWordTween = null;
    let portfolioEyebrowTween = null;

    const splitWordsIntoSpans = (headingEl) => {
      if (!headingEl) return [];
      const rawText = (headingEl.textContent || "").trim().replace(/\s+/g, " ");
      if (!rawText) return [];

      headingEl.textContent = "";
      const words = rawText.split(" ");
      const items = [];

      words.forEach((word, index) => {
        const mask = document.createElement("span");
        mask.className = "word-mask";

        const item = document.createElement("span");
        item.className = "word-item";
        item.textContent = word;

        mask.appendChild(item);
        headingEl.appendChild(mask);
        items.push(item);

        if (index < words.length - 1) {
          headingEl.appendChild(document.createTextNode(" "));
        }
      });

      return items;
    };

    setupPortfolioGsapTitle = () => {
      if (!portfolioHeading || !headerCopy) return;

      portfolioWordTween?.scrollTrigger?.kill();
      portfolioWordTween?.kill();
      portfolioEyebrowTween?.scrollTrigger?.kill();
      portfolioEyebrowTween?.kill();

      const wordItems = splitWordsIntoSpans(portfolioHeading);
      if (prefersReducedMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
        return;
      }

      if (portfolioEyebrow) {
        portfolioEyebrowTween = gsap.fromTo(
          portfolioEyebrow,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerCopy,
              start: "top 86%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }

      if (wordItems.length > 0) {
        portfolioWordTween = gsap.fromTo(
          wordItems,
          { yPercent: 115, opacity: 0, filter: "blur(6px)" },
          {
            yPercent: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerCopy,
              start: "top 84%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    };

    setupPortfolioGsapTitle();
    refreshPortfolioWordTrigger = () => {
      setupPortfolioGsapTitle();
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    };

    bindPortfolioCardMotion = () => {
      const portfolioCards = [...portfolioSection.querySelectorAll(".project-card")];
      if (prefersReducedMotion || typeof Motion === "undefined" || portfolioCards.length === 0) return;

      portfolioCards.forEach((card, idx) => {
        Motion.animate(card, { opacity: 0, y: 38, scale: 0.96 }, { duration: 0 });

        Motion.inView(
          card,
          () => {
            Motion.animate(
              card,
              { opacity: 1, y: 0, scale: 1 },
              {
                duration: 0.72,
                delay: (idx % 2) * 0.12,
                ease: [0.22, 1, 0.36, 1]
              }
            );
          },
          { amount: 0.16 }
        );

        const iconBox = card.querySelector(".project-media-placeholder__icon");
        const numBadge = card.querySelector(".project-card__number");

        Motion.hover(card, () => {
          Motion.animate(card, { y: -8, scale: 1.015 }, { type: "spring", stiffness: 320, damping: 24 });
          if (iconBox) {
            Motion.animate(iconBox, { y: -4, scale: 1.1 }, { type: "spring", stiffness: 360, damping: 22 });
          }
          if (numBadge) {
            Motion.animate(numBadge, { y: -2, scale: 1.08 }, { type: "spring", stiffness: 360, damping: 22 });
          }

          return () => {
            Motion.animate(card, { y: 0, scale: 1 }, { type: "spring", stiffness: 300, damping: 26 });
            if (iconBox) {
              Motion.animate(iconBox, { y: 0, scale: 1 }, { type: "spring", stiffness: 300, damping: 24 });
            }
            if (numBadge) {
              Motion.animate(numBadge, { y: 0, scale: 1 }, { type: "spring", stiffness: 300, damping: 24 });
            }
          };
        });

        Motion.press(card, () => {
          Motion.animate(card, { scale: 0.985 }, { duration: 0.12 });
          return () => {
            Motion.animate(card, { scale: 1.015 }, { type: "spring", stiffness: 340, damping: 22 });
          };
        });
      });
    };

    bindPortfolioCardMotion();
  }

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target);
    if (Number.isNaN(target)) return;
    const suffix = el.dataset.suffix || "";
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = (target * eased).toFixed(decimals);
      el.textContent = `${val}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  document.querySelectorAll("[data-counter]").forEach((el) => counterObserver.observe(el));

  // 5. Testimonial Highlight Slider
  let activeTesti = 0;
  const updateTestiHighlight = (idx) => {
    const cards = [...document.querySelectorAll(".testimonial-card")];
    if (cards.length === 0) return;
    activeTesti = (idx + cards.length) % cards.length;
    cards.forEach((c, i) => c.classList.toggle("is-highlighted", i === activeTesti));
  };

  document.getElementById("prevTesti")?.addEventListener("click", () => updateTestiHighlight(activeTesti - 1));
  document.getElementById("nextTesti")?.addEventListener("click", () => updateTestiHighlight(activeTesti + 1));

  // 7. FAQ Accordion (Event Delegation for Dynamic FAQs)
  const faqListEl = document.querySelector(".faq-list");
  faqListEl?.addEventListener("click", (e) => {
    const trigger = e.target.closest(".faq-trigger");
    if (!trigger) return;
    const item = trigger.closest(".faq-item");
    if (!item) return;

    const allItems = faqListEl.querySelectorAll(".faq-item");
    const wasOpen = item.classList.contains("is-open");
    allItems.forEach((other) => {
      other.classList.remove("is-open");
      other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });

  // 8. Modal Engine (Projects, Articles, Contact Form)
  const openModal = (html) => {
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lenis?.stop();
  };

  const closeModal = () => {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lenis?.start();
  };

  modalCloseBtn?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) closeModal();
  });

  const openProjectModal = (item) => {
    const isId = currentLang === "id";
    const title = (isId ? item.titleId : item.titleEn) || item.titleId || item.titleEn || `Proyek ${item.number || ""}`;
    const cat = (isId ? item.categoryId : item.categoryEn) || item.categoryId || item.categoryEn || "";
    const summary = (isId ? item.summaryId : item.summaryEn) || item.summaryId || item.summaryEn || "";

    openModal(`
      ${cat ? `<span class="eyebrow-pill">${escapeHtml(cat)}</span>` : ""}
      <h2 class="display-md" style="margin-top:12px;">${escapeHtml(title)}</h2>
      ${item.year ? `<p style="color:var(--ink-muted);font-size:14px;margin-top:4px;">${escapeHtml(item.year)}</p>` : ""}
      ${
        item.image
          ? `<img class="modal-hero-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(title)}">`
          : `<div class="modal-hero-placeholder">${ICONS.imageOff}<span>${escapeHtml(TRANSLATIONS[currentLang]["portfolio.noPhoto"])}</span></div>`
      }
      ${summary ? `<p style="color:var(--ink-secondary);line-height:1.75;">${escapeHtml(summary).replace(/\n/g, "<br>")}</p>` : ""}
      ${
        item.link
          ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill--blue" style="margin-top:20px;"><span>${isId ? "Kunjungi Tautan Proyek" : "Visit Project Link"}</span><span class="btn-pill__icon" aria-hidden="true">${ICONS.arrowUpRight}</span></a>`
          : ""
      }
    `);
  };

  const openArticleModal = (item) => {
    const isId = currentLang === "id";
    const title = (isId ? item.titleId : item.titleEn) || item.titleId || item.titleEn || "";
    const badge = (isId ? item.badgeId : item.badgeEn) || item.badgeId || item.badgeEn || "";
    const excerpt = (isId ? item.excerptId : item.excerptEn) || item.excerptId || item.excerptEn || "";
    const content = (isId ? item.contentId : item.contentEn) || item.contentId || item.contentEn || excerpt;

    openModal(`
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        ${badge ? `<span class="blog-badge">${escapeHtml(badge)}</span>` : ""}
        ${item.date ? `<span style="font-size:13px;color:var(--ink-muted);">${escapeHtml(item.date)}</span>` : ""}
      </div>
      <h2 class="display-md" style="margin-top:14px;">${escapeHtml(title)}</h2>
      ${item.image ? `<img class="modal-hero-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(title)}">` : ""}
      <div style="color:var(--ink-secondary);line-height:1.8;margin-top:14px;">${escapeHtml(content).replace(/\n/g, "<br><br>")}</div>
    `);
  };

  // Open Contact Modal
  const openContactModal = (presetTopic = "") => {
    const isId = currentLang === "id";
    openModal(`
      <span class="eyebrow-pill eyebrow-pill--dot">${isId ? "Konsultasi Gratis" : "Free Discovery Call"}</span>
      <h2 class="display-md" style="margin-top:14px;">${isId ? "Ceritakan Proyek Anda" : "Tell Me About Your Project"}</h2>
      <p style="color:var(--ink-secondary);margin-top:8px;">${isId ? "Isi detail singkat di bawah, dan saya akan merespons dalam waktu kurang dari 24 jam." : "Share a few details below and I will get back to you within 24 hours."}</p>
      <form class="contact-form" id="contactInquiryForm">
        <div class="form-row">
          <div class="form-field">
            <label for="clientName">${isId ? "Nama Lengkap" : "Full Name"}</label>
            <input id="clientName" type="text" required placeholder="e.g. Nadia Kusuma">
          </div>
          <div class="form-field">
            <label for="clientEmail">Email</label>
            <input id="clientEmail" type="email" required placeholder="nadia@company.com">
          </div>
        </div>
        <div class="form-field">
          <label for="projectScope">${isId ? "Topik Kolaborasi" : "Collaboration Topic"}</label>
          <select id="projectScope">
            <option value="Pemberdayaan UMKM & Program Nasional">${isId ? "Pemberdayaan UMKM & Program Nasional" : "MSME Empowerment & National Programs"}</option>
            <option value="Kemitraan Lintas Sektor">${isId ? "Kemitraan Lintas Sektor" : "Cross-Sector Partnerships"}</option>
            <option value="Konsultasi Operasional Ritel & F&B">${isId ? "Konsultasi Operasional Ritel & F&B" : "Retail & F&B Operational Consulting"}</option>
            <option value="Kolaborasi Strategis Lainnya" ${presetTopic ? "selected" : ""}>${isId ? "Kolaborasi Strategis Lainnya" : "Other Strategic Collaboration"}</option>
          </select>
        </div>
        <div class="form-field">
          <label for="projectBrief">${isId ? "Ringkasan Kebutuhan" : "Project Brief"}</label>
          <textarea id="projectBrief" rows="4" required placeholder="${isId ? "Ceritakan target produk, timeline, atau tantangan saat ini..." : "Tell me about your goals, timeline, or current challenges..."}">${presetTopic ? `Tertarik membahas: ${presetTopic}` : ""}</textarea>
        </div>
        <button type="submit" class="btn-pill btn-pill--blue" style="justify-self:start;">
          <span>${isId ? "Kirim Pesan" : "Send Inquiry"}</span>
          <span class="btn-pill__icon" aria-hidden="true">${ICONS.arrowUpRight}</span>
        </button>
      </form>
      <div id="contactSuccessBox" class="form-success" hidden></div>
    `);

    const form = document.getElementById("contactInquiryForm");
    const successBox = document.getElementById("contactSuccessBox");

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const scope = document.getElementById("projectScope").value;
      form.hidden = true;
      successBox.hidden = false;
      successBox.innerHTML = isId
        ? `<strong>Terima kasih, ${escapeHtml(name)}!</strong><br>Permintaan untuk <em>${escapeHtml(scope)}</em> telah diterima. Saya akan menghubungi Anda melalui email dalam 1x24 jam.`
        : `<strong>Thank you, ${escapeHtml(name)}!</strong><br>Your inquiry for <em>${escapeHtml(scope)}</em> has been received. I will reach out via email within 24 hours.`;
    });
  };

  document.querySelectorAll("[data-open-contact]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openContactModal(btn.dataset.preset || "");
    });
  });

  // 9. Dynamic Content Hydration from data/site-content.json (+ Browser Preview Override)
  const renderDynamicSections = () => {
    if (!liveSiteContent) return;
    const isId = currentLang === "id";
    const data = liveSiteContent;

    // About Skills
    const skillTagsEl = document.querySelector(".skill-tags");
    if (skillTagsEl && Array.isArray(data.about?.skills)) {
      skillTagsEl.innerHTML = data.about.skills
        .map((skill) => {
          const text = typeof skill === "string" ? skill : (isId ? skill.id : skill.en) || skill.id || skill.en || "";
          return `<span class="skill-tag">${escapeHtml(text)}</span>`;
        })
        .join("");
    }

    // Portfolio Cards
    const portfolioGrid = document.querySelector(".portfolio-grid");
    if (portfolioGrid && Array.isArray(data.portfolio?.items)) {
      const noPhotoText = TRANSLATIONS[currentLang]["portfolio.noPhoto"] || "Foto belum tersedia";
      const exploreText = TRANSLATIONS[currentLang]["portfolio.explore"] || "Lihat Studi Kasus";

      portfolioGrid.innerHTML = data.portfolio.items
        .map((item, idx) => {
          const num = item.number || String(idx + 1).padStart(2, "0");
          const title = (isId ? item.titleId : item.titleEn) || item.titleId || item.titleEn || "";
          const cat = (isId ? item.categoryId : item.categoryEn) || item.categoryId || item.categoryEn || "";
          const summary = (isId ? item.summaryId : item.summaryEn) || item.summaryId || item.summaryEn || "";
          const hasBody = Boolean(title || cat || summary);
          const clickable = Boolean(hasBody || item.image || item.link);

          return `
            <article class="project-card${clickable ? " project-card--interactive" : ""}" data-project-idx="${idx}">
              <div class="project-card__media">
                <span class="project-card__number">${escapeHtml(num)}</span>
                ${
                  item.image
                    ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(title || `Portofolio ${num}`)}" loading="lazy">`
                    : `<div class="project-media-placeholder">
                        <div class="project-media-placeholder__icon" aria-hidden="true">${ICONS.imageOff}</div>
                        <span>${escapeHtml(noPhotoText)}</span>
                      </div>`
                }
              </div>
              ${
                hasBody
                  ? `<div class="project-card__body">
                      ${
                        cat || item.year
                          ? `<div class="project-card__meta">
                              <span class="project-card__category">${escapeHtml(cat)}</span>
                              ${item.year ? `<span class="project-card__year">${escapeHtml(item.year)}</span>` : ""}
                            </div>`
                          : ""
                      }
                      ${title ? `<h3 class="project-card__title">${escapeHtml(title)}</h3>` : ""}
                      ${summary ? `<p class="project-card__summary">${escapeHtml(summary)}</p>` : ""}
                      ${
                        clickable
                          ? `<span class="blog-read-more" style="margin-top:auto;padding-top:14px;">${escapeHtml(exploreText)} ${ICONS.arrowUpRight}</span>`
                          : ""
                      }
                    </div>`
                  : ""
              }
            </article>
          `;
        })
        .join("");

      portfolioGrid.querySelectorAll(".project-card--interactive").forEach((card) => {
        card.addEventListener("click", () => {
          const item = data.portfolio.items[Number(card.dataset.projectIdx)];
          if (item) openProjectModal(item);
        });
      });

      bindPortfolioCardMotion();
    }

    // Services
    const servicesGrid = document.querySelector(".services-grid");
    if (servicesGrid && Array.isArray(data.services?.items)) {
      servicesGrid.innerHTML = data.services.items
        .map((svc) => {
          const iconSvg = ICONS[svc.icon] || ICONS.layers;
          const title = (isId ? svc.titleId : svc.titleEn) || svc.titleId || svc.titleEn || "";
          const desc = (isId ? svc.descId : svc.descEn) || svc.descId || svc.descEn || "";
          const pills = (isId ? svc.pillsId : svc.pillsEn) || svc.pillsId || svc.pillsEn || [];

          return `
            <div class="service-card reveal is-visible">
              <div class="service-card__icon" aria-hidden="true">${iconSvg}</div>
              <h3>${escapeHtml(title)}</h3>
              <p>${escapeHtml(desc)}</p>
              <div class="service-pills">
                ${pills.map((p) => `<span class="service-pill">${escapeHtml(p)}</span>`).join("")}
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Partners Marquee
    const partnersTrack = document.querySelector(".partners-track");
    if (partnersTrack && Array.isArray(data.partners?.items) && data.partners.items.length > 0) {
      const renderPartnersSet = () =>
        data.partners.items
          .map((p, i) => {
            const icon = p.logo
              ? `<img class="partner-badge__logo" src="${escapeHtml(p.logo)}" alt="${escapeHtml(p.name || "Partner")}">`
              : PARTNER_FALLBACK_ICONS[i % PARTNER_FALLBACK_ICONS.length];
            const label = p.name ? escapeHtml(p.name) : "";
            return `<span class="partner-badge">${icon}${label}</span>`;
          })
          .join("");

      partnersTrack.innerHTML = renderPartnersSet() + renderPartnersSet();
    }

    // Testimonials
    const testimonialTrack = document.querySelector(".testimonial-track");
    if (testimonialTrack && Array.isArray(data.testimonials?.items)) {
      const emptyTestiText = TRANSLATIONS[currentLang]["testi.empty"] || "Testimoni belum tersedia.";
      testimonialTrack.innerHTML = data.testimonials.items
        .map((t, idx) => {
          const quote = (isId ? t.quoteId : t.quoteEn) || t.quoteId || t.quoteEn || "";
          const hasQuote = Boolean(quote.trim());
          const name = t.authorName || "-";
          const role = t.authorRole || "-";
          const initials =
            name && name !== "-"
              ? name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w) => w[0]?.toUpperCase() || "")
                  .join("")
              : "-";

          return `
            <article class="testimonial-card${idx === activeTesti ? " is-highlighted" : ""}">
              <div>
                <div class="testimonial-empty-icon" aria-hidden="true">${ICONS.quoteChat}</div>
                <p class="testimonial-quote${hasQuote ? "" : " testimonial-quote--empty"}">
                  ${escapeHtml(hasQuote ? quote : emptyTestiText)}
                </p>
              </div>
              <div class="testimonial-author">
                <div class="author-avatar${t.avatar || (name && name !== "-") ? "" : " author-avatar--empty"}">
                  ${t.avatar ? `<img src="${escapeHtml(t.avatar)}" alt="${escapeHtml(name)}">` : escapeHtml(initials)}
                </div>
                <div>
                  <div class="author-name">${escapeHtml(name)}</div>
                  <div class="author-role">${escapeHtml(role)}</div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // FAQs
    if (faqListEl && Array.isArray(data.faqs?.items)) {
      faqListEl.innerHTML = data.faqs.items
        .map((faq, idx) => {
          const q = (isId ? faq.qId : faq.qEn) || faq.qId || faq.qEn || "";
          const a = (isId ? faq.aId : faq.aEn) || faq.aId || faq.aEn || "";
          const isOpen = idx === 0;
          return `
            <div class="faq-item${isOpen ? " is-open" : ""}">
              <button type="button" class="faq-trigger" aria-expanded="${isOpen ? "true" : "false"}">
                <span>${escapeHtml(q)}</span>
                <span class="faq-icon" aria-hidden="true">${ICONS.plus}</span>
              </button>
              <div class="faq-panel">
                <div class="faq-panel__inner">
                  <p class="faq-answer">${escapeHtml(a)}</p>
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Articles / Blog
    const blogGrid = document.querySelector(".blog-grid");
    if (blogGrid && Array.isArray(data.articles?.items)) {
      const noPhotoText = TRANSLATIONS[currentLang]["portfolio.noPhoto"] || "Foto belum tersedia";
      const emptyBlogText = TRANSLATIONS[currentLang]["blog.empty"] || "Artikel belum tersedia.";
      const readMoreText = TRANSLATIONS[currentLang]["blog.readMore"] || "Baca Selengkapnya";

      blogGrid.innerHTML = data.articles.items
        .map((art, idx) => {
          const title = (isId ? art.titleId : art.titleEn) || art.titleId || art.titleEn || "-";
          const excerpt = (isId ? art.excerptId : art.excerptEn) || art.excerptId || art.excerptEn || "";
          const badge = (isId ? art.badgeId : art.badgeEn) || art.badgeId || art.badgeEn || "";
          const isFilled = Boolean((title && title !== "-") || excerpt || art.contentId || art.contentEn);

          return `
            <article class="blog-card reveal is-visible" ${isFilled ? `style="cursor:pointer;" data-article-idx="${idx}"` : ""}>
              <div class="blog-card__thumb">
                ${
                  art.image
                    ? `<img src="${escapeHtml(art.image)}" alt="${escapeHtml(title)}" loading="lazy">`
                    : `<div class="project-media-placeholder">
                        <div class="project-media-placeholder__icon" aria-hidden="true">${ICONS.imageOff}</div>
                        <span>${escapeHtml(noPhotoText)}</span>
                      </div>`
                }
              </div>
              <div class="blog-card__body">
                ${
                  badge || art.date
                    ? `<div class="blog-card__top">
                        ${badge ? `<span class="blog-badge">${escapeHtml(badge)}</span>` : "<span></span>"}
                        ${art.date ? `<span style="font-size:12px;color:var(--ink-muted);">${escapeHtml(art.date)}</span>` : ""}
                      </div>`
                    : ""
                }
                <h3 class="blog-card__title" ${!isFilled ? 'style="color:var(--ink-muted);"' : ""}>${escapeHtml(title)}</h3>
                <p class="blog-card__excerpt">${escapeHtml(excerpt || emptyBlogText)}</p>
                ${
                  isFilled
                    ? `<span class="blog-read-more">${escapeHtml(readMoreText)} ${ICONS.arrowUpRight}</span>`
                    : ""
                }
              </div>
            </article>
          `;
        })
        .join("");

      blogGrid.querySelectorAll("[data-article-idx]").forEach((card) => {
        card.addEventListener("click", () => {
          const item = data.articles.items[Number(card.dataset.articleIdx)];
          if (item) openArticleModal(item);
        });
      });
    }
  };

  const applySiteContent = (data) => {
    if (!data || typeof data !== "object") return;
    liveSiteContent = data;

    // Merge bilingual translation dictionaries
    if (data.translations?.id) Object.assign(TRANSLATIONS.id, data.translations.id);
    if (data.translations?.en) Object.assign(TRANSLATIONS.en, data.translations.en);

    // Brand identity
    if (data.brand) {
      if (data.brand.pageTitle) document.title = data.brand.pageTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && data.brand.metaDescription) metaDesc.setAttribute("content", data.brand.metaDescription);

      const markEl = document.querySelector(".brand-mark");
      if (markEl && data.brand.mark) markEl.textContent = data.brand.mark;

      const brandNameEl = document.querySelector(".brand-logo span:last-child");
      if (brandNameEl && data.brand.name) brandNameEl.textContent = data.brand.name;

      const footerEmailEl = document.querySelector(".footer-bottom span:last-child");
      if (footerEmailEl && data.brand.email) footerEmailEl.textContent = data.brand.email;
    }

    // Hero assets & metrics
    if (data.hero) {
      const backdropWordEl = document.querySelector(".hero-backdrop-word");
      if (backdropWordEl && data.hero.backdropWord) backdropWordEl.textContent = data.hero.backdropWord;

      const heroImgEl = document.querySelector(".hero-arch-wrap img");
      if (heroImgEl && data.hero.photo) heroImgEl.src = data.hero.photo;

      const heroStatValues = document.querySelectorAll(".hero-glass-stat__value");
      if (heroStatValues[0] && data.hero.statYearsValue !== undefined) {
        const val = String(data.hero.statYearsValue);
        const suffix = data.hero.statYearsSuffix ?? "+";
        const numeric = parseFloat(val);
        if (!Number.isNaN(numeric)) {
          heroStatValues[0].dataset.target = String(numeric);
          heroStatValues[0].dataset.suffix = suffix;
          heroStatValues[0].textContent = `${numeric}${suffix}`;
        } else {
          heroStatValues[0].removeAttribute("data-counter");
          heroStatValues[0].textContent = val || "-";
        }
      }
      if (heroStatValues[1] && data.hero.statPartnersValue !== undefined) {
        heroStatValues[1].textContent = data.hero.statPartnersValue || "-";
      }
    }

    // About assets & metrics
    if (data.about) {
      const aboutImgEl = document.querySelector(".about-photo-box img");
      if (aboutImgEl && data.about.photo) aboutImgEl.src = data.about.photo;

      const miniStatValues = document.querySelectorAll(".about-mini-stats .mini-stat-box__value");
      if (miniStatValues[0] && data.about.statProjectsValue !== undefined) {
        miniStatValues[0].textContent = data.about.statProjectsValue || "-";
      }
      if (miniStatValues[1] && data.about.statRatingValue !== undefined) {
        const ratingSpan = miniStatValues[1].querySelector("span:first-child");
        if (ratingSpan) ratingSpan.textContent = data.about.statRatingValue || "-";
      }
    }

    // Social links
    if (data.socials) {
      const li = document.querySelector('.social-links a[aria-label="LinkedIn"]');
      const wa = document.querySelector('.social-links a[aria-label="WhatsApp"]');
      const ig = document.querySelector('.social-links a[aria-label="Instagram"]');
      if (li && data.socials.linkedin) li.href = data.socials.linkedin;
      if (wa && data.socials.whatsapp) wa.href = data.socials.whatsapp;
      if (ig && data.socials.instagram) ig.href = data.socials.instagram;
    }

    renderDynamicSectionsForLang = renderDynamicSections;
    applyLanguage(currentLang);
  };

  const loadSiteContent = async () => {
    try {
      const sb = window.createPortfolioSupabaseClient?.();
      if (sb && window.SUPABASE_CONFIG) {
        const { data: row, error } = await sb
          .from(window.SUPABASE_CONFIG.table || "site_settings")
          .select("content")
          .eq("id", window.SUPABASE_CONFIG.rowId || "main")
          .maybeSingle();

        if (!error && row?.content && typeof row.content === "object") {
          applySiteContent(row.content);
          return;
        }
      }
    } catch {
      // Fallback to local override / static JSON
    }

    try {
      const overrideRaw = localStorage.getItem(OVERRIDE_STORAGE_KEY);
      if (overrideRaw) {
        const parsedOverride = JSON.parse(overrideRaw);
        if (parsedOverride && typeof parsedOverride === "object") {
          applySiteContent(parsedOverride);
          return;
        }
      }
    } catch {
      // Ignore malformed localStorage override
    }

    try {
      const res = await fetch("data/site-content.json", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      applySiteContent(json);
    } catch {
      // Fallback to built-in HTML/TRANSLATIONS when opened without server
    }
  };

  loadSiteContent();
});
