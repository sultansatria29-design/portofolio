/**
 * Simple Admin Dashboard for Landing Page Content & Media Management
 * Supports Local File Persistence (/api/content, /api/upload) + Static Browser Preview/Export
 */

(() => {
  const OVERRIDE_KEY = "portfolio_site_content_override";
  const SESSION_KEY = "portfolio_admin_session";
  const supabaseClient = window.createPortfolioSupabaseClient?.() || null;
  const isSupabaseMode = Boolean(supabaseClient);

  let isLocalServer = false;
  let siteContent = null;
  let activeTab = "hero";

  const loginView = document.getElementById("loginView");
  const dashboardView = document.getElementById("dashboardView");
  const loginForm = document.getElementById("loginForm");
  const loginEmail = document.getElementById("loginEmail");
  const loginPassword = document.getElementById("loginPassword");
  const togglePasswordBtn = document.getElementById("togglePasswordBtn");
  const rememberMe = document.getElementById("rememberMe");
  const loginError = document.getElementById("loginError");
  const modeBadge = document.getElementById("modeBadge");
  const adminMain = document.getElementById("adminMain");
  const toastBox = document.getElementById("toastBox");
  const saveAllBtn = document.getElementById("saveAllBtn");
  const exportJsonBtn = document.getElementById("exportJsonBtn");
  const importJsonInput = document.getElementById("importJsonInput");
  const logoutBtn = document.getElementById("logoutBtn");

  let toastTimer = null;
  const showToast = (msg, isError = false) => {
    toastBox.textContent = msg;
    toastBox.classList.toggle("is-error", isError);
    toastBox.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBox.hidden = true;
    }, 3400);
  };

  const escapeHtml = (val) =>
    String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // Pure-JS SHA-256 fallback (used only when crypto.subtle is unavailable on non-HTTPS origin)
  const sha256Fallback = (ascii) => {
    const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let result = "";
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};

    for (let candidate = 2; primeCounter < 64; candidate += 1) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
        primeCounter += 1;
      }
    }

    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i += 1) {
      const j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;

    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i += 1) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash.pop();
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (let i = 0; i < 8; i += 1) hash[i] = (hash[i] + oldHash[i]) | 0;
    }

    for (let i = 0; i < 8; i += 1) {
      for (let j = 3; j + 1; j -= 1) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  };

  const hashPassword = async (text) => {
    const utf8 = unescape(encodeURIComponent(text));
    if (window.crypto?.subtle) {
      const buf = new TextEncoder().encode(text);
      const digest = await crypto.subtle.digest("SHA-256", buf);
      return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    return sha256Fallback(utf8);
  };

  const detectEnvironment = async () => {
    if (isSupabaseMode) {
      modeBadge.textContent = "Mode Online Supabase (Realtime ke Semua Pengunjung)";
      modeBadge.classList.add("is-local");
      modeBadge.classList.remove("is-browser");
      return;
    }

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1200);
      const res = await fetch("/api/health", { cache: "no-store", signal: controller.signal });
      clearTimeout(timer);
      if (res.ok) {
        const json = await res.json();
        isLocalServer = Boolean(json?.ok && json?.mode === "local");
      }
    } catch {
      isLocalServer = false;
    }

    modeBadge.textContent = isLocalServer
      ? "Mode Lokal (Simpan Permanen ke File)"
      : "Mode Browser (Preview Lokal + Export JSON)";
    modeBadge.classList.toggle("is-local", isLocalServer);
    modeBadge.classList.toggle("is-browser", !isLocalServer);
  };

  const loadContent = async () => {
    if (isSupabaseMode) {
      const baseRes = await fetch("data/site-content.json", { cache: "no-store" });
      if (!baseRes.ok) throw new Error("Gagal memuat data/site-content.json");
      const baseJson = await baseRes.json();

      try {
        const cfg = window.SUPABASE_CONFIG;
        const { data: row, error } = await supabaseClient
          .from(cfg.table || "site_settings")
          .select("content")
          .eq("id", cfg.rowId || "main")
          .maybeSingle();

        if (!error && row?.content && typeof row.content === "object") {
          siteContent = { ...baseJson, ...row.content, adminAuth: baseJson.adminAuth };
          return;
        }
      } catch {
        // Fallback to default JSON if table empty before first save
      }

      siteContent = baseJson;
      return;
    }

    if (!isLocalServer) {
      try {
        const overrideRaw = localStorage.getItem(OVERRIDE_KEY);
        if (overrideRaw) {
          const parsed = JSON.parse(overrideRaw);
          if (parsed && parsed.brand && parsed.translations) {
            siteContent = parsed;
            return;
          }
        }
      } catch {
        // Fallback to JSON file
      }
    }

    const endpoint = isLocalServer ? "/api/content" : "data/site-content.json";
    const res = await fetch(endpoint, { cache: "no-store" });
    if (!res.ok) throw new Error("Gagal memuat data/site-content.json");
    siteContent = await res.json();
  };

  const saveContent = async () => {
    if (!siteContent) return false;

    if (isSupabaseMode) {
      const cfg = window.SUPABASE_CONFIG;
      const { adminAuth, ...publicPayload } = siteContent;
      const { error } = await supabaseClient.from(cfg.table || "site_settings").upsert(
        {
          id: cfg.rowId || "main",
          content: publicPayload,
          updated_at: new Date().toISOString()
        },
        { onConflict: "id" }
      );
      if (error) {
        throw new Error(`Supabase error: ${error.message}. Pastikan supabase-setup.sql sudah dijalankan.`);
      }
      localStorage.removeItem(OVERRIDE_KEY);
      showToast("Tersimpan ke Supabase! Landing page langsung ter-update untuk semua orang.");
      return true;
    }

    if (isLocalServer) {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteContent)
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Gagal menyimpan file");
      localStorage.removeItem(OVERRIDE_KEY);
      showToast("Berhasil disimpan ke data/site-content.json!");
      return true;
    }

    try {
      localStorage.setItem(OVERRIDE_KEY, JSON.stringify(siteContent));
      showToast("Preview tersimpan di browser! Klik Export JSON untuk simpan ke repo.");
      return true;
    } catch {
      showToast("Ukuran gambar terlalu besar untuk browser storage. Gunakan Export JSON.", true);
      return false;
    }
  };

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Gagal membaca file gambar"));
      reader.readAsDataURL(file);
    });

  const compressImageForBrowser = (dataUrl, maxWidth = 1200) =>
    new Promise((resolve) => {
      if (dataUrl.startsWith("data:image/svg+xml")) return resolve(dataUrl);
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const isPng = dataUrl.startsWith("data:image/png");
        resolve(canvas.toDataURL(isPng ? "image/png" : "image/jpeg", 0.85));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });

  const uploadImage = async (file) => {
    if (isSupabaseMode) {
      const cfg = window.SUPABASE_CONFIG;
      const bucket = cfg.bucket || "portfolio-media";
      const extMatch = (file.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "");
      const ext = extMatch || "png";
      const baseSlug = file.name
        .replace(/\.[^.]+$/, "")
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40) || "media";
      const objectPath = `uploads/${Date.now()}-${baseSlug}.${ext}`;

      const { error: uploadErr } = await supabaseClient.storage
        .from(bucket)
        .upload(objectPath, file, { cacheControl: "3600", upsert: true });

      if (uploadErr) {
        throw new Error(`Upload Supabase gagal: ${uploadErr.message}`);
      }

      const { data: pubData } = supabaseClient.storage.from(bucket).getPublicUrl(objectPath);
      showToast("Foto berhasil diupload ke Supabase Storage!");
      return pubData.publicUrl;
    }

    const rawDataUrl = await readFileAsDataUrl(file);
    if (isLocalServer) {
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename: file.name, dataUrl: rawDataUrl })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Upload gagal");
      showToast(`Foto diupload ke ${json.url}`);
      return json.url;
    }
    const compressed = await compressImageForBrowser(rawDataUrl);
    showToast("Foto dimuat untuk preview browser (jangan lupa Export JSON).");
    return compressed;
  };

  // Path helper for nested dot paths like "translations.id.hero.title" -> note translation keys themselves contain dots!
  const getTranslation = (lang, key) => siteContent?.translations?.[lang]?.[key] ?? "";
  const setTranslation = (lang, key, val) => {
    siteContent.translations[lang][key] = val;
  };

  const renderUploadControl = ({ id, label, value, allowClear = true, fallbackHint = "Belum ada gambar" }) => `
    <div class="field">
      <label>${escapeHtml(label)}</label>
      <div class="upload-box">
        <div class="upload-preview">
          ${value ? `<img src="${escapeHtml(value)}" alt="Preview">` : `<span>Kosong</span>`}
        </div>
        <div class="upload-actions">
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            <span>Upload / Ganti Foto</span>
            <input type="file" accept="image/*" data-upload-id="${escapeHtml(id)}" hidden>
          </label>
          ${
            allowClear && value
              ? `<button type="button" class="btn btn-danger-soft btn-sm" data-clear-id="${escapeHtml(id)}">Hapus Foto</button>`
              : ""
          }
          <div class="upload-path">${value ? escapeHtml(value.startsWith("data:") ? "Gambar tersimpan (Base64 Preview)" : value) : escapeHtml(fallbackHint)}</div>
        </div>
      </div>
    </div>
  `;

  // Tab Renderers
  const renderHeroTab = () => `
    <div class="panel-header">
      <div>
        <h2>Identitas Brand &amp; Hero</h2>
        <p>Ubah nama, logo inisial, foto utama hero, kata belakang, label, dan statistik atas.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Identitas Website &amp; Navbar</h3></div>
      <div class="grid-3">
        <div class="field">
          <label>Inisial Logo</label>
          <input type="text" maxlength="3" data-path="brand.mark" value="${escapeHtml(siteContent.brand.mark)}">
        </div>
        <div class="field">
          <label>Nama Lengkap / Brand</label>
          <input type="text" data-path="brand.name" value="${escapeHtml(siteContent.brand.name)}">
        </div>
        <div class="field">
          <label>Email Kontak (Footer)</label>
          <input type="email" data-path="brand.email" value="${escapeHtml(siteContent.brand.email)}">
        </div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Judul Tab Browser (&lt;title&gt;)</label>
          <input type="text" data-path="brand.pageTitle" value="${escapeHtml(siteContent.brand.pageTitle)}">
        </div>
        <div class="field">
          <label>Teks Backdrop Hero (Besar di Belakang Foto)</label>
          <input type="text" data-path="hero.backdropWord" value="${escapeHtml(siteContent.hero.backdropWord)}">
        </div>
      </div>
      <div class="field">
        <label>Meta Deskripsi SEO</label>
        <input type="text" data-path="brand.metaDescription" value="${escapeHtml(siteContent.brand.metaDescription)}">
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Foto Hero &amp; Statistik Utama</h3></div>
      ${renderUploadControl({
        id: "hero-photo",
        label: "Foto Profil Hero (Disarankan PNG transparan)",
        value: siteContent.hero.photo,
        allowClear: false
      })}
      <div class="grid-2">
        <div class="field">
          <label>Sapaan Hero (ID)</label>
          <input type="text" data-i18n-key="hero.eyebrowName" data-lang="id" value="${escapeHtml(getTranslation("id", "hero.eyebrowName"))}">
        </div>
        <div class="field">
          <label>Sapaan Hero (EN)</label>
          <input type="text" data-i18n-key="hero.eyebrowName" data-lang="en" value="${escapeHtml(getTranslation("en", "hero.eyebrowName"))}">
        </div>
        <div class="field">
          <label>Judul Utama Hero (ID — boleh pakai &lt;br&gt; untuk baris baru)</label>
          <input type="text" data-i18n-key="hero.title" data-lang="id" value="${escapeHtml(getTranslation("id", "hero.title"))}">
        </div>
        <div class="field">
          <label>Judul Utama Hero (EN)</label>
          <input type="text" data-i18n-key="hero.title" data-lang="en" value="${escapeHtml(getTranslation("en", "hero.title"))}">
        </div>
        <div class="field">
          <label>Pill Mengambang Kiri (ID)</label>
          <input type="text" data-i18n-key="hero.role1" data-lang="id" value="${escapeHtml(getTranslation("id", "hero.role1"))}">
        </div>
        <div class="field">
          <label>Pill Mengambang Kiri (EN)</label>
          <input type="text" data-i18n-key="hero.role1" data-lang="en" value="${escapeHtml(getTranslation("en", "hero.role1"))}">
        </div>
        <div class="field">
          <label>Pill Mengambang Kanan (ID)</label>
          <input type="text" data-i18n-key="hero.role2" data-lang="id" value="${escapeHtml(getTranslation("id", "hero.role2"))}">
        </div>
        <div class="field">
          <label>Pill Mengambang Kanan (EN)</label>
          <input type="text" data-i18n-key="hero.role2" data-lang="en" value="${escapeHtml(getTranslation("en", "hero.role2"))}">
        </div>
      </div>

      <div class="grid-3">
        <div class="field">
          <label>Angka Pengalaman</label>
          <input type="text" data-path="hero.statYearsValue" value="${escapeHtml(siteContent.hero.statYearsValue)}">
        </div>
        <div class="field">
          <label>Akhiran Pengalaman (misal +)</label>
          <input type="text" data-path="hero.statYearsSuffix" value="${escapeHtml(siteContent.hero.statYearsSuffix)}">
        </div>
        <div class="field">
          <label>Angka Kemitraan Klien Sukses</label>
          <input type="text" data-path="hero.statPartnersValue" value="${escapeHtml(siteContent.hero.statPartnersValue)}">
        </div>
      </div>
    </div>
  `;

  const renderAboutTab = () => `
    <div class="panel-header">
      <div>
        <h2>Tentang Saya (About)</h2>
        <p>Edit foto profil kedua, narasi bio lengkap, statistik mini, dan daftar keahlian.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Foto &amp; Narasi Utama</h3></div>
      ${renderUploadControl({
        id: "about-photo",
        label: "Foto Profil Bagian Tentang Saya",
        value: siteContent.about.photo,
        allowClear: false
      })}
      <div class="grid-2">
        <div class="field">
          <label>Eyebrow (ID)</label>
          <input type="text" data-i18n-key="about.eyebrow" data-lang="id" value="${escapeHtml(getTranslation("id", "about.eyebrow"))}">
        </div>
        <div class="field">
          <label>Eyebrow (EN)</label>
          <input type="text" data-i18n-key="about.eyebrow" data-lang="en" value="${escapeHtml(getTranslation("en", "about.eyebrow"))}">
        </div>
        <div class="field">
          <label>Headline Tentang Saya (ID)</label>
          <input type="text" data-i18n-key="about.headline" data-lang="id" value="${escapeHtml(getTranslation("id", "about.headline"))}">
        </div>
        <div class="field">
          <label>Headline Tentang Saya (EN)</label>
          <input type="text" data-i18n-key="about.headline" data-lang="en" value="${escapeHtml(getTranslation("en", "about.headline"))}">
        </div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Paragraf Bio Lengkap (ID)</label>
          <textarea rows="5" data-i18n-key="about.statement" data-lang="id">${escapeHtml(getTranslation("id", "about.statement"))}</textarea>
        </div>
        <div class="field">
          <label>Paragraf Bio Lengkap (EN)</label>
          <textarea rows="5" data-i18n-key="about.statement" data-lang="en">${escapeHtml(getTranslation("en", "about.statement"))}</textarea>
        </div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Judul Kartu Keahlian (ID)</label>
          <input type="text" data-i18n-key="about.skillsTitle" data-lang="id" value="${escapeHtml(getTranslation("id", "about.skillsTitle"))}">
        </div>
        <div class="field">
          <label>Judul Kartu Keahlian (EN)</label>
          <input type="text" data-i18n-key="about.skillsTitle" data-lang="en" value="${escapeHtml(getTranslation("en", "about.skillsTitle"))}">
        </div>
        <div class="field">
          <label>Ringkasan Keahlian (ID)</label>
          <textarea rows="3" data-i18n-key="about.body" data-lang="id">${escapeHtml(getTranslation("id", "about.body"))}</textarea>
        </div>
        <div class="field">
          <label>Ringkasan Keahlian (EN)</label>
          <textarea rows="3" data-i18n-key="about.body" data-lang="en">${escapeHtml(getTranslation("en", "about.body"))}</textarea>
        </div>
      </div>

      <div class="grid-2">
        <div class="field">
          <label>Angka Proyek Selesai &amp; Terukur</label>
          <input type="text" data-path="about.statProjectsValue" value="${escapeHtml(siteContent.about.statProjectsValue)}">
        </div>
        <div class="field">
          <label>Skor Kepuasan Klien</label>
          <input type="text" data-path="about.statRatingValue" value="${escapeHtml(siteContent.about.statRatingValue)}">
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <h3>Daftar Keahlian (Skill Tags)</h3>
        <button type="button" class="btn btn-outline btn-sm" id="addSkillBtn">+ Tambah Skill</button>
      </div>
      <div class="repeater-list">
        ${siteContent.about.skills
          .map(
            (skill, i) => `
          <div class="item-box">
            <div class="item-box__top">
              <span class="item-box__title">Skill #${i + 1}</span>
              <button type="button" class="btn btn-danger-soft btn-sm" data-del-skill="${i}">Hapus</button>
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Label (ID)</label>
                <input type="text" data-skill-idx="${i}" data-skill-lang="id" value="${escapeHtml(skill.id)}">
              </div>
              <div class="field">
                <label>Label (EN)</label>
                <input type="text" data-skill-idx="${i}" data-skill-lang="en" value="${escapeHtml(skill.en)}">
              </div>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>
  `;

  const renderPortfolioTab = () => `
    <div class="panel-header">
      <div>
        <h2>Portofolio Pilihan</h2>
        <p>Upload foto proyek, tambahkan studi kasus baru, atau edit/hapus card portofolio.</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" id="addPortfolioBtn">+ Tambah Portofolio</button>
    </div>

    <div class="card">
      <div class="card-head"><h3>Judul Bagian Portofolio</h3></div>
      <div class="grid-2">
        <div class="field">
          <label>Eyebrow (ID)</label>
          <input type="text" data-i18n-key="portfolio.eyebrow" data-lang="id" value="${escapeHtml(getTranslation("id", "portfolio.eyebrow"))}">
        </div>
        <div class="field">
          <label>Eyebrow (EN)</label>
          <input type="text" data-i18n-key="portfolio.eyebrow" data-lang="en" value="${escapeHtml(getTranslation("en", "portfolio.eyebrow"))}">
        </div>
        <div class="field">
          <label>Judul Utama (ID)</label>
          <input type="text" data-i18n-key="portfolio.title" data-lang="id" value="${escapeHtml(getTranslation("id", "portfolio.title"))}">
        </div>
        <div class="field">
          <label>Judul Utama (EN)</label>
          <input type="text" data-i18n-key="portfolio.title" data-lang="en" value="${escapeHtml(getTranslation("en", "portfolio.title"))}">
        </div>
      </div>
    </div>

    <div class="repeater-list">
      ${siteContent.portfolio.items
        .map(
          (item, i) => `
        <div class="card">
          <div class="card-head">
            <h3>Card Portofolio #${escapeHtml(item.number || String(i + 1).padStart(2, "0"))}</h3>
            <button type="button" class="btn btn-danger-soft btn-sm" data-del-portfolio="${i}">Hapus Card</button>
          </div>
          ${renderUploadControl({
            id: `portfolio-${i}`,
            label: "Foto Proyek (kosongkan jika belum tersedia)",
            value: item.image,
            allowClear: true,
            fallbackHint: 'Saat kosong, card menampilkan "Foto belum tersedia".'
          })}
          <div class="grid-3">
            <div class="field">
              <label>Nomor Card</label>
              <input type="text" data-port-idx="${i}" data-port-field="number" value="${escapeHtml(item.number)}">
            </div>
            <div class="field">
              <label>Tahun (opsional)</label>
              <input type="text" data-port-idx="${i}" data-port-field="year" value="${escapeHtml(item.year)}" placeholder="misal 2025">
            </div>
            <div class="field">
              <label>Tautan Proyek (opsional)</label>
              <input type="url" data-port-idx="${i}" data-port-field="link" value="${escapeHtml(item.link)}" placeholder="https://...">
            </div>
          </div>
          <div class="grid-2">
            <div class="field">
              <label>Judul Proyek (ID — opsional)</label>
              <input type="text" data-port-idx="${i}" data-port-field="titleId" value="${escapeHtml(item.titleId)}">
            </div>
            <div class="field">
              <label>Judul Proyek (EN — opsional)</label>
              <input type="text" data-port-idx="${i}" data-port-field="titleEn" value="${escapeHtml(item.titleEn)}">
            </div>
            <div class="field">
              <label>Kategori (ID — opsional)</label>
              <input type="text" data-port-idx="${i}" data-port-field="categoryId" value="${escapeHtml(item.categoryId)}">
            </div>
            <div class="field">
              <label>Kategori (EN — opsional)</label>
              <input type="text" data-port-idx="${i}" data-port-field="categoryEn" value="${escapeHtml(item.categoryEn)}">
            </div>
            <div class="field">
              <label>Ringkasan Singkat (ID — opsional)</label>
              <textarea rows="3" data-port-idx="${i}" data-port-field="summaryId">${escapeHtml(item.summaryId)}</textarea>
            </div>
            <div class="field">
              <label>Ringkasan Singkat (EN — opsional)</label>
              <textarea rows="3" data-port-idx="${i}" data-port-field="summaryEn">${escapeHtml(item.summaryEn)}</textarea>
            </div>
          </div>
        </div>`
        )
        .join("")}
    </div>
  `;

  const renderServicesTab = () => `
    <div class="panel-header">
      <div>
        <h2>Layanan Utama &amp; Slider Partner</h2>
        <p>Kelola daftar layanan konsultasi serta upload logo atau nama partner di slider marquee.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <h3>Judul Layanan &amp; Daftar Layanan</h3>
        <button type="button" class="btn btn-outline btn-sm" id="addServiceBtn">+ Tambah Layanan</button>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Eyebrow Layanan (ID)</label>
          <input type="text" data-i18n-key="services.eyebrow" data-lang="id" value="${escapeHtml(getTranslation("id", "services.eyebrow"))}">
        </div>
        <div class="field">
          <label>Eyebrow Layanan (EN)</label>
          <input type="text" data-i18n-key="services.eyebrow" data-lang="en" value="${escapeHtml(getTranslation("en", "services.eyebrow"))}">
        </div>
        <div class="field">
          <label>Judul Layanan (ID)</label>
          <input type="text" data-i18n-key="services.title" data-lang="id" value="${escapeHtml(getTranslation("id", "services.title"))}">
        </div>
        <div class="field">
          <label>Judul Layanan (EN)</label>
          <input type="text" data-i18n-key="services.title" data-lang="en" value="${escapeHtml(getTranslation("en", "services.title"))}">
        </div>
      </div>

      <div class="repeater-list">
        ${siteContent.services.items
          .map(
            (svc, i) => `
          <div class="item-box">
            <div class="item-box__top">
              <span class="item-box__title">Layanan #${i + 1}</span>
              <button type="button" class="btn btn-danger-soft btn-sm" data-del-service="${i}">Hapus</button>
            </div>
            <div class="field">
              <label>Ikon Card</label>
              <select data-svc-idx="${i}" data-svc-field="icon">
                <option value="layers" ${svc.icon === "layers" ? "selected" : ""}>Komunitas / UMKM</option>
                <option value="monitor" ${svc.icon === "monitor" ? "selected" : ""}>Jaringan / Kemitraan</option>
                <option value="grid" ${svc.icon === "grid" ? "selected" : ""}>Grafik / Operasional</option>
                <option value="briefcase" ${svc.icon === "briefcase" ? "selected" : ""}>Bisnis / Konsultasi</option>
              </select>
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Judul Layanan (ID)</label>
                <input type="text" data-svc-idx="${i}" data-svc-field="titleId" value="${escapeHtml(svc.titleId)}">
              </div>
              <div class="field">
                <label>Judul Layanan (EN)</label>
                <input type="text" data-svc-idx="${i}" data-svc-field="titleEn" value="${escapeHtml(svc.titleEn)}">
              </div>
              <div class="field">
                <label>Deskripsi (ID)</label>
                <textarea rows="2" data-svc-idx="${i}" data-svc-field="descId">${escapeHtml(svc.descId)}</textarea>
              </div>
              <div class="field">
                <label>Deskripsi (EN)</label>
                <textarea rows="2" data-svc-idx="${i}" data-svc-field="descEn">${escapeHtml(svc.descEn)}</textarea>
              </div>
              <div class="field">
                <label>Tag Pill (ID — pisahkan dengan koma)</label>
                <input type="text" data-svc-idx="${i}" data-svc-field="pillsId" value="${escapeHtml((svc.pillsId || []).join(", "))}">
              </div>
              <div class="field">
                <label>Tag Pill (EN — pisahkan dengan koma)</label>
                <input type="text" data-svc-idx="${i}" data-svc-field="pillsEn" value="${escapeHtml((svc.pillsEn || []).join(", "))}">
              </div>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <h3>Slider Partner (Marquee)</h3>
        <button type="button" class="btn btn-outline btn-sm" id="addPartnerBtn">+ Tambah Partner</button>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Label Atas Slider (ID)</label>
          <input type="text" data-i18n-key="partners.label" data-lang="id" value="${escapeHtml(getTranslation("id", "partners.label"))}">
        </div>
        <div class="field">
          <label>Label Atas Slider (EN)</label>
          <input type="text" data-i18n-key="partners.label" data-lang="en" value="${escapeHtml(getTranslation("en", "partners.label"))}">
        </div>
      </div>
      <div class="repeater-list">
        ${siteContent.partners.items
          .map(
            (p, i) => `
          <div class="item-box">
            <div class="item-box__top">
              <span class="item-box__title">Partner #${i + 1}</span>
              <button type="button" class="btn btn-danger-soft btn-sm" data-del-partner="${i}">Hapus</button>
            </div>
            <div class="field">
              <label>Nama / Teks Partner</label>
              <input type="text" data-partner-idx="${i}" value="${escapeHtml(p.name)}" placeholder="Logo">
            </div>
            ${renderUploadControl({
              id: `partner-${i}`,
              label: "Logo Gambar Partner (opsional)",
              value: p.logo,
              allowClear: true,
              fallbackHint: "Jika kosong, tampil ikon vektor default."
            })}
          </div>`
          )
          .join("")}
      </div>
    </div>
  `;

  const renderTestimonialsTab = () => `
    <div class="panel-header">
      <div>
        <h2>Testimoni Klien &amp; FAQ</h2>
        <p>Isi atau edit ulasan klien serta daftar pertanyaan yang sering diajukan.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <h3>Testimoni Klien</h3>
        <button type="button" class="btn btn-outline btn-sm" id="addTestiBtn">+ Tambah Testimoni</button>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Eyebrow Testimoni (ID)</label>
          <input type="text" data-i18n-key="testi.eyebrow" data-lang="id" value="${escapeHtml(getTranslation("id", "testi.eyebrow"))}">
        </div>
        <div class="field">
          <label>Eyebrow Testimoni (EN)</label>
          <input type="text" data-i18n-key="testi.eyebrow" data-lang="en" value="${escapeHtml(getTranslation("en", "testi.eyebrow"))}">
        </div>
        <div class="field">
          <label>Judul Testimoni (ID)</label>
          <input type="text" data-i18n-key="testi.title" data-lang="id" value="${escapeHtml(getTranslation("id", "testi.title"))}">
        </div>
        <div class="field">
          <label>Judul Testimoni (EN)</label>
          <input type="text" data-i18n-key="testi.title" data-lang="en" value="${escapeHtml(getTranslation("en", "testi.title"))}">
        </div>
      </div>

      <div class="repeater-list">
        ${siteContent.testimonials.items
          .map(
            (t, i) => `
          <div class="item-box">
            <div class="item-box__top">
              <span class="item-box__title">Testimoni #${i + 1}</span>
              <button type="button" class="btn btn-danger-soft btn-sm" data-del-testi="${i}">Hapus</button>
            </div>
            ${renderUploadControl({
              id: `testi-${i}`,
              label: "Foto Klien (opsional)",
              value: t.avatar,
              allowClear: true,
              fallbackHint: "Jika kosong, menampilkan inisial nama."
            })}
            <div class="grid-2">
              <div class="field">
                <label>Nama Klien</label>
                <input type="text" data-testi-idx="${i}" data-testi-field="authorName" value="${escapeHtml(t.authorName)}">
              </div>
              <div class="field">
                <label>Jabatan / Perusahaan</label>
                <input type="text" data-testi-idx="${i}" data-testi-field="authorRole" value="${escapeHtml(t.authorRole)}">
              </div>
              <div class="field">
                <label>Kutipan Testimoni (ID — kosongkan jika belum ada)</label>
                <textarea rows="2" data-testi-idx="${i}" data-testi-field="quoteId">${escapeHtml(t.quoteId)}</textarea>
              </div>
              <div class="field">
                <label>Kutipan Testimoni (EN — kosongkan jika belum ada)</label>
                <textarea rows="2" data-testi-idx="${i}" data-testi-field="quoteEn">${escapeHtml(t.quoteEn)}</textarea>
              </div>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <h3>Pertanyaan Umum (FAQ)</h3>
        <button type="button" class="btn btn-outline btn-sm" id="addFaqBtn">+ Tambah FAQ</button>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Eyebrow FAQ (ID)</label>
          <input type="text" data-i18n-key="faq.eyebrow" data-lang="id" value="${escapeHtml(getTranslation("id", "faq.eyebrow"))}">
        </div>
        <div class="field">
          <label>Eyebrow FAQ (EN)</label>
          <input type="text" data-i18n-key="faq.eyebrow" data-lang="en" value="${escapeHtml(getTranslation("en", "faq.eyebrow"))}">
        </div>
        <div class="field">
          <label>Judul FAQ (ID)</label>
          <input type="text" data-i18n-key="faq.title" data-lang="id" value="${escapeHtml(getTranslation("id", "faq.title"))}">
        </div>
        <div class="field">
          <label>Judul FAQ (EN)</label>
          <input type="text" data-i18n-key="faq.title" data-lang="en" value="${escapeHtml(getTranslation("en", "faq.title"))}">
        </div>
        <div class="field">
          <label>Subjudul FAQ (ID)</label>
          <textarea rows="2" data-i18n-key="faq.subtitle" data-lang="id">${escapeHtml(getTranslation("id", "faq.subtitle"))}</textarea>
        </div>
        <div class="field">
          <label>Subjudul FAQ (EN)</label>
          <textarea rows="2" data-i18n-key="faq.subtitle" data-lang="en">${escapeHtml(getTranslation("en", "faq.subtitle"))}</textarea>
        </div>
      </div>

      <div class="repeater-list">
        ${siteContent.faqs.items
          .map(
            (faq, i) => `
          <div class="item-box">
            <div class="item-box__top">
              <span class="item-box__title">FAQ #${i + 1}</span>
              <button type="button" class="btn btn-danger-soft btn-sm" data-del-faq="${i}">Hapus</button>
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Pertanyaan (ID)</label>
                <input type="text" data-faq-idx="${i}" data-faq-field="qId" value="${escapeHtml(faq.qId)}">
              </div>
              <div class="field">
                <label>Pertanyaan (EN)</label>
                <input type="text" data-faq-idx="${i}" data-faq-field="qEn" value="${escapeHtml(faq.qEn)}">
              </div>
              <div class="field">
                <label>Jawaban (ID)</label>
                <textarea rows="3" data-faq-idx="${i}" data-faq-field="aId">${escapeHtml(faq.aId)}</textarea>
              </div>
              <div class="field">
                <label>Jawaban (EN)</label>
                <textarea rows="3" data-faq-idx="${i}" data-faq-field="aEn">${escapeHtml(faq.aEn)}</textarea>
              </div>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>
  `;

  const renderArticlesTab = () => `
    <div class="panel-header">
      <div>
        <h2>Artikel / Blog</h2>
        <p>Upload thumbnail, tulis wawasan baru, atau edit/hapus card artikel.</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" id="addArticleBtn">+ Tambah Artikel</button>
    </div>

    <div class="card">
      <div class="card-head"><h3>Judul Bagian Artikel</h3></div>
      <div class="grid-2">
        <div class="field">
          <label>Eyebrow (ID)</label>
          <input type="text" data-i18n-key="blog.eyebrow" data-lang="id" value="${escapeHtml(getTranslation("id", "blog.eyebrow"))}">
        </div>
        <div class="field">
          <label>Eyebrow (EN)</label>
          <input type="text" data-i18n-key="blog.eyebrow" data-lang="en" value="${escapeHtml(getTranslation("en", "blog.eyebrow"))}">
        </div>
        <div class="field">
          <label>Judul Utama (ID)</label>
          <input type="text" data-i18n-key="blog.title" data-lang="id" value="${escapeHtml(getTranslation("id", "blog.title"))}">
        </div>
        <div class="field">
          <label>Judul Utama (EN)</label>
          <input type="text" data-i18n-key="blog.title" data-lang="en" value="${escapeHtml(getTranslation("en", "blog.title"))}">
        </div>
      </div>
    </div>

    <div class="repeater-list">
      ${siteContent.articles.items
        .map(
          (art, i) => `
        <div class="card">
          <div class="card-head">
            <h3>Artikel #${i + 1}</h3>
            <button type="button" class="btn btn-danger-soft btn-sm" data-del-article="${i}">Hapus Artikel</button>
          </div>
          ${renderUploadControl({
            id: `article-${i}`,
            label: "Thumbnail Artikel (kosongkan jika belum ada)",
            value: art.image,
            allowClear: true,
            fallbackHint: 'Saat kosong, tampil "Foto belum tersedia".'
          })}
          <div class="grid-3">
            <div class="field">
              <label>Label / Kategori (ID)</label>
              <input type="text" data-art-idx="${i}" data-art-field="badgeId" value="${escapeHtml(art.badgeId)}">
            </div>
            <div class="field">
              <label>Label / Kategori (EN)</label>
              <input type="text" data-art-idx="${i}" data-art-field="badgeEn" value="${escapeHtml(art.badgeEn)}">
            </div>
            <div class="field">
              <label>Tanggal (opsional)</label>
              <input type="text" data-art-idx="${i}" data-art-field="date" value="${escapeHtml(art.date)}" placeholder="22 Des 2026">
            </div>
          </div>
          <div class="grid-2">
            <div class="field">
              <label>Judul Artikel (ID)</label>
              <input type="text" data-art-idx="${i}" data-art-field="titleId" value="${escapeHtml(art.titleId)}">
            </div>
            <div class="field">
              <label>Judul Artikel (EN)</label>
              <input type="text" data-art-idx="${i}" data-art-field="titleEn" value="${escapeHtml(art.titleEn)}">
            </div>
            <div class="field">
              <label>Ringkasan (ID — kosongkan jika belum tersedia)</label>
              <textarea rows="2" data-art-idx="${i}" data-art-field="excerptId">${escapeHtml(art.excerptId)}</textarea>
            </div>
            <div class="field">
              <label>Ringkasan (EN — kosongkan jika belum tersedia)</label>
              <textarea rows="2" data-art-idx="${i}" data-art-field="excerptEn">${escapeHtml(art.excerptEn)}</textarea>
            </div>
            <div class="field">
              <label>Isi Artikel Lengkap (ID — muncul saat card diklik)</label>
              <textarea rows="4" data-art-idx="${i}" data-art-field="contentId">${escapeHtml(art.contentId)}</textarea>
            </div>
            <div class="field">
              <label>Isi Artikel Lengkap (EN — muncul saat card diklik)</label>
              <textarea rows="4" data-art-idx="${i}" data-art-field="contentEn">${escapeHtml(art.contentEn)}</textarea>
            </div>
          </div>
        </div>`
        )
        .join("")}
    </div>
  `;

  const renderFooterTab = () => `
    <div class="panel-header">
      <div>
        <h2>Banner CTA, Footer &amp; Media Sosial</h2>
        <p>Edit teks ajakan kolaborasi, label menu navigasi, copyright, dan tautan sosial media.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Banner CTA Biru (Mari Berkolaborasi)</h3></div>
      <div class="grid-2">
        <div class="field">
          <label>Eyebrow Banner (ID)</label>
          <input type="text" data-i18n-key="impact.eyebrow" data-lang="id" value="${escapeHtml(getTranslation("id", "impact.eyebrow"))}">
        </div>
        <div class="field">
          <label>Eyebrow Banner (EN)</label>
          <input type="text" data-i18n-key="impact.eyebrow" data-lang="en" value="${escapeHtml(getTranslation("en", "impact.eyebrow"))}">
        </div>
        <div class="field">
          <label>Judul Banner (ID)</label>
          <input type="text" data-i18n-key="impact.title" data-lang="id" value="${escapeHtml(getTranslation("id", "impact.title"))}">
        </div>
        <div class="field">
          <label>Judul Banner (EN)</label>
          <input type="text" data-i18n-key="impact.title" data-lang="en" value="${escapeHtml(getTranslation("en", "impact.title"))}">
        </div>
        <div class="field">
          <label>Deskripsi Banner (ID)</label>
          <textarea rows="2" data-i18n-key="impact.desc" data-lang="id">${escapeHtml(getTranslation("id", "impact.desc"))}</textarea>
        </div>
        <div class="field">
          <label>Deskripsi Banner (EN)</label>
          <textarea rows="2" data-i18n-key="impact.desc" data-lang="en">${escapeHtml(getTranslation("en", "impact.desc"))}</textarea>
        </div>
        <div class="field">
          <label>Tombol Banner (ID)</label>
          <input type="text" data-i18n-key="impact.cta" data-lang="id" value="${escapeHtml(getTranslation("id", "impact.cta"))}">
        </div>
        <div class="field">
          <label>Tombol Banner (EN)</label>
          <input type="text" data-i18n-key="impact.cta" data-lang="en" value="${escapeHtml(getTranslation("en", "impact.cta"))}">
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Footer &amp; Tautan Sosial Media</h3></div>
      <div class="grid-3">
        <div class="field">
          <label>URL LinkedIn</label>
          <input type="url" data-path="socials.linkedin" value="${escapeHtml(siteContent.socials.linkedin)}">
        </div>
        <div class="field">
          <label>URL WhatsApp (wa.me/...)</label>
          <input type="url" data-path="socials.whatsapp" value="${escapeHtml(siteContent.socials.whatsapp)}">
        </div>
        <div class="field">
          <label>URL Instagram</label>
          <input type="url" data-path="socials.instagram" value="${escapeHtml(siteContent.socials.instagram)}">
        </div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Judul Footer (ID)</label>
          <input type="text" data-i18n-key="footer.title" data-lang="id" value="${escapeHtml(getTranslation("id", "footer.title"))}">
        </div>
        <div class="field">
          <label>Judul Footer (EN)</label>
          <input type="text" data-i18n-key="footer.title" data-lang="en" value="${escapeHtml(getTranslation("en", "footer.title"))}">
        </div>
        <div class="field">
          <label>Tombol Footer (ID)</label>
          <input type="text" data-i18n-key="footer.cta" data-lang="id" value="${escapeHtml(getTranslation("id", "footer.cta"))}">
        </div>
        <div class="field">
          <label>Tombol Footer (EN)</label>
          <input type="text" data-i18n-key="footer.cta" data-lang="en" value="${escapeHtml(getTranslation("en", "footer.cta"))}">
        </div>
        <div class="field">
          <label>Copyright (ID)</label>
          <input type="text" data-i18n-key="footer.copy" data-lang="id" value="${escapeHtml(getTranslation("id", "footer.copy"))}">
        </div>
        <div class="field">
          <label>Copyright (EN)</label>
          <input type="text" data-i18n-key="footer.copy" data-lang="en" value="${escapeHtml(getTranslation("en", "footer.copy"))}">
        </div>
      </div>
    </div>
  `;

  const renderAccountTab = () => {
    if (isSupabaseMode) {
      return `
        <div class="panel-header">
          <div>
            <h2>Akun Login Supabase &amp; Backup Data</h2>
            <p>Ubah password akun admin Supabase langsung atau backup/import data JSON.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h3>Ubah Password Login Supabase</h3></div>
          <form id="changeSupabasePassForm" class="grid-2">
            <div class="field">
              <label>Password Baru (minimal 6 karakter)</label>
              <input id="newSbPass" type="password" minlength="6" required placeholder="Masukkan password baru">
            </div>
            <div class="field" style="align-self:end;">
              <button type="submit" class="btn btn-primary">Perbarui Password</button>
            </div>
          </form>
        </div>

        <div class="card">
          <div class="card-head"><h3>Status Koneksi Supabase &amp; Backup</h3></div>
          <div class="notice-box">
            <strong>Terhubung ke Supabase Online:</strong><br>
            1. Setiap klik <strong>Simpan Perubahan</strong> langsung menyimpan ke tabel <code>site_settings</code> di Supabase dan seketika tampil di link Vercel untuk semua pengunjung.<br>
            2. Setiap upload foto langsung disimpan ke Storage bucket <code>portfolio-media</code>.<br>
            3. Gunakan tombol di bawah jika ingin download/restore backup <code>site-content.json</code>.
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button type="button" class="btn btn-outline" id="importJsonBtn">Import site-content.json</button>
            <button type="button" class="btn btn-outline" id="exportJsonBtnInline">Download site-content.json</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="panel-header">
        <div>
          <h2>Akun Login Admin &amp; Backup Data</h2>
          <p>Ubah email atau password login tanpa verifikasi email, serta import/export file konten.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><h3>Ubah Email &amp; Password Login</h3></div>
        <form id="changeAuthForm" class="grid-2">
          <div class="field">
            <label>Email Admin Baru</label>
            <input id="newAdminEmail" type="email" required value="${escapeHtml(siteContent.adminAuth?.email || "admin@supriatna.id")}">
          </div>
          <div class="field">
            <label>Password Saat Ini (wajib untuk konfirmasi)</label>
            <input id="currentAdminPass" type="password" required placeholder="Masukkan password lama">
          </div>
          <div class="field">
            <label>Password Baru (minimal 6 karakter)</label>
            <input id="newAdminPass" type="password" minlength="6" placeholder="Kosongkan jika hanya ubah email">
          </div>
          <div class="field" style="align-self:end;">
            <button type="submit" class="btn btn-primary">Perbarui Akun &amp; Simpan</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="card-head"><h3>Backup &amp; Sinkronisasi Vercel</h3></div>
        <div class="notice-box">
          <strong>Catatan Mode Lokal/Browser:</strong><br>
          Isi <code>anonKey</code> di <code>assets/js/supabase-config.js</code> untuk mengaktifkan Mode Online Supabase secara penuh.<br>
          Saat belum memakai Supabase, perubahan di localhost tersimpan ke <code>data/site-content.json</code> untuk di-push ke GitHub.
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" class="btn btn-outline" id="importJsonBtn">Import site-content.json</button>
          <button type="button" class="btn btn-outline" id="exportJsonBtnInline">Download site-content.json</button>
          <button type="button" class="btn btn-danger-soft" id="clearOverrideBtn">Hapus Draft Preview Browser</button>
        </div>
      </div>
    `;
  };

  const renderActiveTab = () => {
    const renderers = {
      hero: renderHeroTab,
      about: renderAboutTab,
      portfolio: renderPortfolioTab,
      services: renderServicesTab,
      testimonials: renderTestimonialsTab,
      articles: renderArticlesTab,
      footer: renderFooterTab,
      account: renderAccountTab
    };

    adminMain.innerHTML = (renderers[activeTab] || renderHeroTab)();
    bindTabEvents();
  };

  const setByDotPath = (obj, dotPath, value) => {
    const parts = dotPath.split(".");
    let ref = obj;
    for (let i = 0; i < parts.length - 1; i += 1) {
      if (!ref[parts[i]]) ref[parts[i]] = {};
      ref = ref[parts[i]];
    }
    ref[parts[parts.length - 1]] = value;
  };

  const applyUploadUrlById = (id, url) => {
    if (id === "hero-photo") siteContent.hero.photo = url;
    else if (id === "about-photo") siteContent.about.photo = url;
    else if (id.startsWith("portfolio-")) {
      const idx = Number(id.split("-")[1]);
      if (siteContent.portfolio.items[idx]) siteContent.portfolio.items[idx].image = url;
    } else if (id.startsWith("partner-")) {
      const idx = Number(id.split("-")[1]);
      if (siteContent.partners.items[idx]) siteContent.partners.items[idx].logo = url;
    } else if (id.startsWith("testi-")) {
      const idx = Number(id.split("-")[1]);
      if (siteContent.testimonials.items[idx]) siteContent.testimonials.items[idx].avatar = url;
    } else if (id.startsWith("article-")) {
      const idx = Number(id.split("-")[1]);
      if (siteContent.articles.items[idx]) siteContent.articles.items[idx].image = url;
    }
    renderActiveTab();
  };

  const bindTabEvents = () => {
    // Dot-path inputs
    adminMain.querySelectorAll("[data-path]").forEach((el) => {
      el.addEventListener("input", () => setByDotPath(siteContent, el.dataset.path, el.value));
    });

    // Bilingual translation keys
    adminMain.querySelectorAll("[data-i18n-key]").forEach((el) => {
      el.addEventListener("input", () => setTranslation(el.dataset.lang, el.dataset.i18nKey, el.value));
    });

    // Skills
    adminMain.querySelectorAll("[data-skill-idx]").forEach((el) => {
      el.addEventListener("input", () => {
        const idx = Number(el.dataset.skillIdx);
        siteContent.about.skills[idx][el.dataset.skillLang] = el.value;
      });
    });
    document.getElementById("addSkillBtn")?.addEventListener("click", () => {
      siteContent.about.skills.push({ id: "Keahlian Baru", en: "New Skill" });
      renderActiveTab();
    });
    adminMain.querySelectorAll("[data-del-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        siteContent.about.skills.splice(Number(btn.dataset.delSkill), 1);
        renderActiveTab();
      });
    });

    // Portfolio items
    adminMain.querySelectorAll("[data-port-idx]").forEach((el) => {
      el.addEventListener("input", () => {
        siteContent.portfolio.items[Number(el.dataset.portIdx)][el.dataset.portField] = el.value;
      });
    });
    document.getElementById("addPortfolioBtn")?.addEventListener("click", () => {
      const nextNum = String(siteContent.portfolio.items.length + 1).padStart(2, "0");
      siteContent.portfolio.items.push({
        number: nextNum,
        image: "",
        categoryId: "",
        categoryEn: "",
        titleId: "",
        titleEn: "",
        summaryId: "",
        summaryEn: "",
        year: "",
        link: ""
      });
      renderActiveTab();
    });
    adminMain.querySelectorAll("[data-del-portfolio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        siteContent.portfolio.items.splice(Number(btn.dataset.delPortfolio), 1);
        renderActiveTab();
      });
    });

    // Services
    adminMain.querySelectorAll("[data-svc-idx]").forEach((el) => {
      const ev = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(ev, () => {
        const item = siteContent.services.items[Number(el.dataset.svcIdx)];
        const field = el.dataset.svcField;
        if (field === "pillsId" || field === "pillsEn") {
          item[field] = el.value
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        } else {
          item[field] = el.value;
        }
      });
    });
    document.getElementById("addServiceBtn")?.addEventListener("click", () => {
      siteContent.services.items.push({
        icon: "briefcase",
        titleId: "Layanan Baru",
        titleEn: "New Service",
        descId: "Deskripsi layanan...",
        descEn: "Service description...",
        pillsId: ["Konsultasi"],
        pillsEn: ["Consulting"]
      });
      renderActiveTab();
    });
    adminMain.querySelectorAll("[data-del-service]").forEach((btn) => {
      btn.addEventListener("click", () => {
        siteContent.services.items.splice(Number(btn.dataset.delService), 1);
        renderActiveTab();
      });
    });

    // Partners
    adminMain.querySelectorAll("[data-partner-idx]").forEach((el) => {
      el.addEventListener("input", () => {
        siteContent.partners.items[Number(el.dataset.partnerIdx)].name = el.value;
      });
    });
    document.getElementById("addPartnerBtn")?.addEventListener("click", () => {
      siteContent.partners.items.push({ name: "Logo", logo: "" });
      renderActiveTab();
    });
    adminMain.querySelectorAll("[data-del-partner]").forEach((btn) => {
      btn.addEventListener("click", () => {
        siteContent.partners.items.splice(Number(btn.dataset.delPartner), 1);
        renderActiveTab();
      });
    });

    // Testimonials
    adminMain.querySelectorAll("[data-testi-idx]").forEach((el) => {
      el.addEventListener("input", () => {
        siteContent.testimonials.items[Number(el.dataset.testiIdx)][el.dataset.testiField] = el.value;
      });
    });
    document.getElementById("addTestiBtn")?.addEventListener("click", () => {
      siteContent.testimonials.items.push({ quoteId: "", quoteEn: "", authorName: "-", authorRole: "-", avatar: "" });
      renderActiveTab();
    });
    adminMain.querySelectorAll("[data-del-testi]").forEach((btn) => {
      btn.addEventListener("click", () => {
        siteContent.testimonials.items.splice(Number(btn.dataset.delTesti), 1);
        renderActiveTab();
      });
    });

    // FAQs
    adminMain.querySelectorAll("[data-faq-idx]").forEach((el) => {
      el.addEventListener("input", () => {
        siteContent.faqs.items[Number(el.dataset.faqIdx)][el.dataset.faqField] = el.value;
      });
    });
    document.getElementById("addFaqBtn")?.addEventListener("click", () => {
      siteContent.faqs.items.push({
        qId: "Pertanyaan baru?",
        qEn: "New question?",
        aId: "Jawaban...",
        aEn: "Answer..."
      });
      renderActiveTab();
    });
    adminMain.querySelectorAll("[data-del-faq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        siteContent.faqs.items.splice(Number(btn.dataset.delFaq), 1);
        renderActiveTab();
      });
    });

    // Articles
    adminMain.querySelectorAll("[data-art-idx]").forEach((el) => {
      el.addEventListener("input", () => {
        siteContent.articles.items[Number(el.dataset.artIdx)][el.dataset.artField] = el.value;
      });
    });
    document.getElementById("addArticleBtn")?.addEventListener("click", () => {
      siteContent.articles.items.push({
        image: "",
        badgeId: "",
        badgeEn: "",
        date: "",
        titleId: "-",
        titleEn: "-",
        excerptId: "",
        excerptEn: "",
        contentId: "",
        contentEn: ""
      });
      renderActiveTab();
    });
    adminMain.querySelectorAll("[data-del-article]").forEach((btn) => {
      btn.addEventListener("click", () => {
        siteContent.articles.items.splice(Number(btn.dataset.delArticle), 1);
        renderActiveTab();
      });
    });

    // Image Uploads & Clears
    adminMain.querySelectorAll("[data-upload-id]").forEach((input) => {
      input.addEventListener("change", async () => {
        const file = input.files?.[0];
        if (!file) return;
        try {
          const url = await uploadImage(file);
          applyUploadUrlById(input.dataset.uploadId, url);
        } catch (err) {
          showToast(err.message || "Gagal mengupload gambar", true);
        }
      });
    });
    adminMain.querySelectorAll("[data-clear-id]").forEach((btn) => {
      btn.addEventListener("click", () => applyUploadUrlById(btn.dataset.clearId, ""));
    });

    // Account change form (no email verification)
    document.getElementById("changeSupabasePassForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const newPassword = document.getElementById("newSbPass").value;
      const { error } = await supabaseClient.auth.updateUser({ password: newPassword });
      if (error) {
        showToast(`Gagal mengubah password: ${error.message}`, true);
        return;
      }
      document.getElementById("newSbPass").value = "";
      showToast("Password akun Supabase berhasil diperbarui!");
    });

    document.getElementById("changeAuthForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("newAdminEmail").value.trim().toLowerCase();
      const currPass = document.getElementById("currentAdminPass").value;
      const newPass = document.getElementById("newAdminPass").value;

      const currHash = await hashPassword(currPass);
      if (currHash !== siteContent.adminAuth?.passwordHash) {
        showToast("Password saat ini tidak sesuai.", true);
        return;
      }

      siteContent.adminAuth.email = email;
      if (newPass) {
        siteContent.adminAuth.passwordHash = await hashPassword(newPass);
      }

      try {
        await saveContent();
        if (localStorage.getItem(SESSION_KEY)) localStorage.setItem(SESSION_KEY, siteContent.adminAuth.passwordHash);
        sessionStorage.setItem(SESSION_KEY, siteContent.adminAuth.passwordHash);
        renderActiveTab();
      } catch (err) {
        showToast(err.message || "Gagal memperbarui akun", true);
      }
    });

    document.getElementById("importJsonBtn")?.addEventListener("click", () => importJsonInput.click());
    document.getElementById("exportJsonBtnInline")?.addEventListener("click", triggerExportJson);
    document.getElementById("clearOverrideBtn")?.addEventListener("click", async () => {
      localStorage.removeItem(OVERRIDE_KEY);
      await loadContent();
      renderActiveTab();
      showToast("Draft browser dihapus. Data dimuat ulang dari site-content.json.");
    });
  };

  const triggerExportJson = () => {
    const blob = new Blob([JSON.stringify(siteContent, null, 2) + "\n"], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "site-content.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("File site-content.json berhasil didownload.");
  };

  // Mobile Side Navigation Reveal Drawer
  const adminMenuBtn = document.getElementById("adminMenuBtn");
  const adminMenuCloseBtn = document.getElementById("adminMenuCloseBtn");
  const adminSidebar = document.getElementById("adminSidebar");
  const adminDrawerBackdrop = document.getElementById("adminDrawerBackdrop");

  const setAdminDrawerOpen = (isOpen) => {
    adminSidebar?.classList.toggle("is-open", isOpen);
    adminDrawerBackdrop?.classList.toggle("is-open", isOpen);
    adminDrawerBackdrop?.setAttribute("aria-hidden", String(!isOpen));
    adminMenuBtn?.setAttribute("aria-expanded", String(isOpen));
  };

  adminMenuBtn?.addEventListener("click", () => {
    const isOpen = !adminSidebar?.classList.contains("is-open");
    setAdminDrawerOpen(isOpen);
  });

  adminMenuCloseBtn?.addEventListener("click", () => setAdminDrawerOpen(false));
  adminDrawerBackdrop?.addEventListener("click", () => setAdminDrawerOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && adminSidebar?.classList.contains("is-open")) {
      setAdminDrawerOpen(false);
    }
  });

  // Navigation Tabs
  document.querySelectorAll(".nav-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      activeTab = tabBtn.dataset.tab;
      document.querySelectorAll(".nav-tab").forEach((b) => b.classList.toggle("is-active", b === tabBtn));
      renderActiveTab();
      setAdminDrawerOpen(false);
    });
  });

  saveAllBtn.addEventListener("click", async () => {
    try {
      await saveContent();
    } catch (err) {
      showToast(err.message || "Gagal menyimpan perubahan", true);
    }
  });

  exportJsonBtn.addEventListener("click", triggerExportJson);

  importJsonInput.addEventListener("change", async () => {
    const file = importJsonInput.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed.brand || !parsed.translations) throw new Error("Format JSON tidak valid");
      siteContent = parsed;
      await saveContent();
      renderActiveTab();
    } catch (err) {
      showToast(err.message || "Gagal import JSON", true);
    } finally {
      importJsonInput.value = "";
    }
  });

  // Auth Flow
  const showDashboard = () => {
    loginView.hidden = true;
    dashboardView.hidden = false;
    renderActiveTab();
  };

  const showLogin = () => {
    dashboardView.hidden = true;
    loginView.hidden = false;
  };

  togglePasswordBtn?.addEventListener("click", () => {
    loginPassword.type = loginPassword.type === "password" ? "text" : "password";
  });

  loginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.hidden = true;
    const email = loginEmail.value.trim().toLowerCase();
    const pass = loginPassword.value;

    if (isSupabaseMode) {
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password: pass });
      if (error) {
        loginError.textContent = `Login gagal: ${error.message}`;
        loginError.hidden = false;
        return;
      }
      await loadContent();
      showDashboard();
      return;
    }

    const passHash = await hashPassword(pass);
    const expectedEmail = (siteContent.adminAuth?.email || "").trim().toLowerCase();
    const expectedHash = siteContent.adminAuth?.passwordHash || "";

    if (email !== expectedEmail || passHash !== expectedHash) {
      loginError.textContent = "Email atau password admin salah.";
      loginError.hidden = false;
      return;
    }

    sessionStorage.setItem(SESSION_KEY, expectedHash);
    if (rememberMe.checked) {
      localStorage.setItem(SESSION_KEY, expectedHash);
    } else {
      localStorage.removeItem(SESSION_KEY);
    }

    showDashboard();
  });

  logoutBtn?.addEventListener("click", async () => {
    if (isSupabaseMode) {
      await supabaseClient.auth.signOut();
    }
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
    loginPassword.value = "";
    showLogin();
  });

  // Bootstrap Admin App
  const init = async () => {
    try {
      await detectEnvironment();
      await loadContent();

      if (isSupabaseMode) {
        const { data } = await supabaseClient.auth.getSession();
        if (data?.session) {
          showDashboard();
        } else {
          showLogin();
        }
        return;
      }

      const savedToken = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
      if (savedToken && savedToken === siteContent.adminAuth?.passwordHash) {
        showDashboard();
      } else {
        showLogin();
      }
    } catch (err) {
      showLogin();
      loginError.textContent = err.message || "Gagal memuat konfigurasi konten.";
      loginError.hidden = false;
    }
  };

  init();
})();
