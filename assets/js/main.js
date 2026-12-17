/**
 * Portfon-Inspired Portfolio — Interactive Logic & Content Engine
 */

const ICONS = {
  arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,
  imageOff: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" ry="3"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`
};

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
    "about.skill1": "Pemberdayaan UMKM",
    "about.skill2": "Kemitraan Lintas Sektor",
    "about.skill3": "Manajemen Pemangku Kepentingan",
    "about.skill4": "Pelaksanaan Program",
    "about.skill5": "Kepemimpinan Operasional",
    "about.skill6": "Pengawasan Tim",
    "about.stat1": "Peluncuran Produk",
    "about.stat2": "Klien Kembali",
    "portfolio.eyebrow": "Portofolio Pilihan",
    "portfolio.title": "Proyek yang Memberikan Dampak Nyata",
    "portfolio.filterAll": "Semua",
    "portfolio.noPhoto": "Foto belum tersedia",
    "portfolio.explore": "Lihat Studi Kasus",
    "services.eyebrow": "Layanan Utama",
    "services.title": "Solusi Strategis untuk Pertumbuhan Bisnis",
    "services.s1Title": "Pemberdayaan & Pendampingan UMKM",
    "services.s1Desc": "Perancangan dan eksekusi program pengembangan UMKM berskala nasional, pembinaan ekosistem BUMN, serta pendampingan pelaku usaha.",
    "services.s1p1": "Program Nasional",
    "services.s1p2": "Pendampingan UMKM",
    "services.s1p3": "Kurasi & Inkubasi",
    "services.s1p4": "Digitalisasi Usaha",
    "services.s1p5": "Narasumber & Pelatihan",
    "services.s2Title": "Kemitraan & Business Development",
    "services.s2Desc": "Membangun kolaborasi strategis lintas sektor antara pemerintah, BUMN, akademisi, komunitas, startup, dan media untuk pertumbuhan bisnis digital.",
    "services.s2p1": "Business Development",
    "services.s2p2": "Kemitraan Lintas Sektor",
    "services.s2p3": "Manajemen Stakeholder",
    "services.s2p4": "Ekspansi Ekosistem",
    "services.s3Title": "Konsultasi Bisnis & Operasional",
    "services.s3Desc": "Optimalisasi operasional ritel dan industri makanan & minuman (F&B), tata kelola pelaksanaan program, serta pengawasan kinerja tim.",
    "services.s3p1": "Konsultasi Bisnis",
    "services.s3p2": "Operasional Ritel & F&B",
    "services.s3p3": "Eksekusi Program",
    "services.s3p4": "Pengawasan Tim",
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
    "faq.q1": "Program atau bentuk kerja sama apa saja yang dapat ditangani?",
    "faq.a1": "Saya menangani perancangan dan pelaksanaan program pemberdayaan UMKM berskala nasional, pembinaan ekosistem BUMN, kemitraan lintas sektor (pemerintah, akademisi, komunitas, startup, dan media), serta konsultasi bisnis dan operasional ritel maupun F&B.",
    "faq.q2": "Bagaimana alur pendampingan atau konsultasi bisnis berjalan?",
    "faq.a2": "Kolaborasi dimulai dari pemetaan kebutuhan dan audit kondisi bisnis atau program saat ini, dilanjutkan penyusunan peta jalan strategis, koordinasi pemangku kepentingan, pelaksanaan di lapangan, hingga evaluasi dampak secara berkala.",
    "faq.q3": "Apakah tersedia dukungan untuk seminar, pelatihan, atau narasumber UMKM?",
    "faq.a3": "Ya. Saya terbuka untuk menjadi narasumber, mentor, maupun fasilitator pada seminar nasional, lokakarya kewirausahaan, program inkubasi UMKM, serta pelatihan kepemimpinan operasional dan pengembangan bisnis.",
    "faq.q4": "Bagaimana mekanisme evaluasi dan pendampingan pasca-program?",
    "faq.a4": "Setiap program dan sesi konsultasi dilengkapi laporan capaian terukur serta sesi tindak lanjut bersama tim atau mitra terkait guna memastikan keberlanjutan dampak jangka panjang.",
    "blog.eyebrow": "Artikel Terbaru",
    "blog.title": "Wawasan Strategi & Pemberdayaan Bisnis",
    "blog.empty": "Artikel belum tersedia.",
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
    "about.skill1": "MSME Empowerment",
    "about.skill2": "Cross-Sector Partnerships",
    "about.skill3": "Stakeholder Management",
    "about.skill4": "Program Execution",
    "about.skill5": "Operational Leadership",
    "about.skill6": "Team Supervision",
    "about.stat1": "Product Launches",
    "about.stat2": "Returning Clients",
    "portfolio.eyebrow": "My Portfolio",
    "portfolio.title": "Projects That Delivered Real Impact",
    "portfolio.filterAll": "All",
    "portfolio.noPhoto": "Photo not available yet",
    "portfolio.explore": "Explore Project",
    "services.eyebrow": "Core Services",
    "services.title": "Strategic Solutions for Business Growth",
    "services.s1Title": "MSME Empowerment & Mentoring",
    "services.s1Desc": "Designing and executing nationwide MSME development programs, BUMN ecosystem mentoring, and business scale-up initiatives.",
    "services.s1p1": "National Programs",
    "services.s1p2": "MSME Mentoring",
    "services.s1p3": "Curation & Incubation",
    "services.s1p4": "Business Digitalization",
    "services.s1p5": "Speaker & Training",
    "services.s2Title": "Partnerships & Business Development",
    "services.s2Desc": "Building strategic cross-sector alliances across government, state-owned enterprises, academia, communities, startups, and media.",
    "services.s2p1": "Business Development",
    "services.s2p2": "Cross-Sector Alliances",
    "services.s2p3": "Stakeholder Management",
    "services.s2p4": "Ecosystem Expansion",
    "services.s3Title": "Business Consulting & Operations",
    "services.s3Desc": "Optimizing retail and food & beverage (F&B) business operations, program execution governance, and team performance supervision.",
    "services.s3p1": "Business Consulting",
    "services.s3p2": "Retail & F&B Operations",
    "services.s3p3": "Program Execution",
    "services.s3p4": "Team Supervision",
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
    "faq.q1": "What types of programs or collaborations can you handle?",
    "faq.a1": "I handle the design and execution of nationwide MSME empowerment programs, BUMN ecosystem mentoring, cross-sector partnerships (government, academia, communities, startups, and media), as well as retail and F&B business and operations consulting.",
    "faq.q2": "How does the mentoring or business consulting workflow run?",
    "faq.a2": "Collaboration begins with needs mapping and an operational audit, followed by strategic roadmap planning, stakeholder coordination, field execution, and periodic impact evaluation.",
    "faq.q3": "Are you available as a speaker, trainer, or MSME mentor?",
    "faq.a3": "Yes. I am available as a keynote speaker, mentor, and facilitator for national seminars, entrepreneurship workshops, MSME incubation programs, and operational leadership training.",
    "faq.q4": "How do post-program evaluation and follow-up support work?",
    "faq.a4": "Each program and consulting engagement includes measurable outcome reporting and structured follow-up sessions with your team or partners to ensure lasting long-term impact.",
    "blog.eyebrow": "Latest Articles",
    "blog.title": "Strategic & Business Empowerment Insights",
    "blog.empty": "Articles not available yet.",
    "footer.title": "Ready To Start Something Great?",
    "footer.cta": "Get In Touch",
    "footer.copy": "© 2026 Supriatna S.Tr.Kom., M.M."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  let currentLang = "id";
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
    const portfolioGrid = portfolioSection.querySelector(".portfolio-grid");
    const portfolioCards = [...portfolioSection.querySelectorAll(".project-card")];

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

    const setupPortfolioGsapTitle = () => {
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

    if (!prefersReducedMotion && typeof Motion !== "undefined" && portfolioGrid && portfolioCards.length > 0) {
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
      });

      portfolioCards.forEach((card) => {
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
    }
  }

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target);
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
  const testiCards = [...document.querySelectorAll(".testimonial-card")];
  let activeTesti = 0;

  const updateTestiHighlight = (idx) => {
    activeTesti = (idx + testiCards.length) % testiCards.length;
    testiCards.forEach((c, i) => c.classList.toggle("is-highlighted", i === activeTesti));
  };

  document.getElementById("prevTesti")?.addEventListener("click", () => updateTestiHighlight(activeTesti - 1));
  document.getElementById("nextTesti")?.addEventListener("click", () => updateTestiHighlight(activeTesti + 1));

  // 7. FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger?.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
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
        ? `<strong>Terima kasih, ${name}!</strong><br>Permintaan untuk <em>${scope}</em> telah diterima. Saya akan menghubungi Anda melalui email dalam 1x24 jam.`
        : `<strong>Thank you, ${name}!</strong><br>Your inquiry for <em>${scope}</em> has been received. I will reach out via email within 24 hours.`;
    });
  };

  document.querySelectorAll("[data-open-contact]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openContactModal(btn.dataset.preset || "");
    });
  });
});
