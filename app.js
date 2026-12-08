(() => {
  "use strict";

  /* Spectral divider-board palette matching fore-edge tab order */
  const BOARD_MAP = {
    karya: "#E6B830",
    grafis: "#E27532",
    "3d": "#3B7E3A",
    video: "#0F7B82",
    sertifikat: "#234DA0",
    tentang: "#6143A0",
    kontak: "#8C472B",
  };

  const MILK_RGB = [242, 242, 238];
  const TARGET_LUMINANCE = 0.845;

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }

  function channelToLinear(c) {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  }

  function relativeLuminance(rgb) {
    return (
      0.2126 * channelToLinear(rgb[0]) +
      0.7152 * channelToLinear(rgb[1]) +
      0.0722 * channelToLinear(rgb[2])
    );
  }

  function compositeOver(fg, bg, alpha) {
    return [
      Math.round(fg[0] * alpha + bg[0] * (1 - alpha)),
      Math.round(fg[1] * alpha + bg[1] * (1 - alpha)),
      Math.round(fg[2] * alpha + bg[2] * (1 - alpha)),
    ];
  }

  /* Binary-search milk-acetate opacity so reading leaf stays in a fixed luminance band */
  function solveMilkAcetate(boardHex) {
    const bg = hexToRgb(boardHex);
    let lo = 0.78;
    let hi = 0.96;
    for (let i = 0; i < 18; i += 1) {
      const mid = (lo + hi) / 2;
      const lum = relativeLuminance(compositeOver(MILK_RGB, bg, mid));
      if (lum < TARGET_LUMINANCE) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    const alpha = Number(((lo + hi) / 2).toFixed(4));
    const composited = compositeOver(MILK_RGB, bg, alpha);
    const solidHex =
      "#" + composited.map((v) => v.toString(16).padStart(2, "0")).join("");
    return { alpha, solidHex };
  }

  /* Strictly synchronized with DOM display order 01..10 in #karya */
  const WORKS = [
    {
      id: "delicyo-banner",
      code: "01",
      disciplineCode: "GR-01",
      title: "Delicyo Banner",
      category: "grafis",
      categoryLabel: "Desain Grafis",
      medium: "Poster Promosi",
      software: "Adobe Photoshop",
      context: "Delicyo French Fries",
      image: "assets/media/delicyo-banner.webp",
      alt: "Poster promosi Delicyo French Fries Cheddar Cheese Up Your Mood",
      desc: "Desain poster promosi makanan ringan Delicyo French Fries rasa Cheddar Cheese bergaya playful untuk kampanye e-commerce.",
    },
    {
      id: "gofress-confidence",
      code: "02",
      disciplineCode: "GR-02",
      title: "Gofress Confidence",
      category: "grafis",
      categoryLabel: "Desain Grafis",
      medium: "Konten Media Sosial",
      software: "Adobe Photoshop",
      context: "Gofress",
      image: "assets/media/gofress-confidence.webp",
      alt: "Desain konten media sosial Gofress bertema self-confidence",
      desc: "Desain visual konten interaktif untuk media sosial Gofress yang mengusung tema percaya diri sehari-hari.",
    },
    {
      id: "coyo-dessert",
      code: "03",
      disciplineCode: "VD-01",
      title: "Coyo Dessert",
      category: "video",
      categoryLabel: "Video & Motion",
      medium: "Motion Graphics 9:16",
      software: "Adobe After Effects",
      context: "Coyo Coconut Dessert",
      duration: "00:10",
      image: "assets/media/poster-coyo.webp",
      video: "image/Eat%20Clean.%20Live%20Well..mp4",
      alt: "Poster video promosi vertikal Eat Clean Live Well untuk Coyo Coconut Dessert",
      desc: "Motion graphics dan penyuntingan video promosi vertikal (9:16) bertajuk 'Eat Clean. Live Well.' untuk produk Coyo Coconut Dessert.",
    },
    {
      id: "pedezilla-hero",
      code: "04",
      disciplineCode: "GR-03",
      title: "Pedezilla Hero",
      category: "grafis",
      categoryLabel: "Desain Grafis",
      medium: "Katalog Varian Produk",
      software: "Adobe Photoshop",
      context: "Gofress Lite",
      image: "assets/media/pedezilla-hero.webp",
      alt: "Desain katalog tiga varian rasa Gofress Lite Meet Your Pedezilla Hero",
      desc: "Desain katalog produk Gofress Lite yang memperkenalkan tiga varian rasa (Mango Breeze, Icy Melon, Minty Peach) dengan komposisi ceria.",
    },
    {
      id: "surya-kencana",
      code: "05",
      disciplineCode: "VD-02",
      title: "Doc: Surya Kencana",
      category: "video",
      categoryLabel: "Video & Motion",
      medium: "Video Dokumenter",
      software: "Adobe Premiere Pro",
      context: "Gema Merah di Jantung Kota",
      duration: "06:32",
      image: "assets/media/poster-surya-kencana.webp",
      video: "image/surya_kencana.mp4",
      alt: "Cuplikan judul dokumenter Gema Merah di Jantung Kota kawasan Surya Kencana",
      desc: "Penyuntingan video dokumenter berjudul 'Gema Merah di Jantung Kota' yang menyorot kekayaan budaya kawasan Surya Kencana, Bogor.",
    },
    {
      id: "gofress-lite",
      code: "06",
      disciplineCode: "GR-04",
      title: "Gofress Just Lite & Lit!",
      category: "grafis",
      categoryLabel: "Desain Grafis",
      medium: "Ilustrasi & Promosi",
      software: "Adobe Photoshop",
      context: "Gofress Lite",
      image: "assets/media/gofress-lite.webp",
      alt: "Desain ilustrasi karakter dan promosi Gofress Just Lite & Lit!",
      desc: "Desain visual dan ilustrasi karakter bergaya trendi untuk materi promosi produk Gofress Just Lite & Lit!.",
    },
    {
      id: "quizpy-time",
      code: "07",
      disciplineCode: "GR-05",
      title: "Quizpy Time!",
      category: "grafis",
      categoryLabel: "Desain Grafis",
      medium: "Konten Media Sosial",
      software: "Adobe Photoshop",
      context: "Delicyo Gurizpy",
      image: "assets/media/quizpy-time.webp",
      alt: "Desain interaktif tebak potongan gambar Quizpy Time untuk Delicyo Gurizpy",
      desc: "Desain visual bergaya gamifikasi tebak potongan gambar untuk mendorong interaksi audiens pada promosi produk Delicyo Gurizpy.",
    },
    {
      id: "remote-epson",
      code: "08",
      disciplineCode: "3D-01",
      title: "Remote Epson",
      category: "3d",
      categoryLabel: "3D Blender",
      medium: "Hard-Surface 3D",
      software: "3D Blender",
      context: "Produk Elektronik",
      image: "assets/media/remote-epson.webp",
      alt: "Render 3D Blender produk remote proyektor Epson berwarna putih",
      desc: "Model 3D produk elektronik dengan fokus pada presisi geometri tombol, lekuk bodi, dan material plastik matte.",
    },
    {
      id: "cupcake-3d",
      code: "09",
      disciplineCode: "3D-02",
      title: "Cupcake 3D",
      category: "3d",
      categoryLabel: "3D Blender",
      medium: "3D Product Render",
      software: "3D Blender",
      context: "Eksplorasi Produk",
      image: "assets/media/cupcake-3d.webp",
      alt: "Render 3D Blender objek cupcake merah muda di atas meja bundar ungu",
      desc: "Pemodelan objek 3D, texturing krim dan wadah, penataan lighting studio, serta rendering visual produk makanan manis.",
    },
    {
      id: "sepeda-kota",
      code: "10",
      disciplineCode: "3D-03",
      title: "Sepeda Kota",
      category: "3d",
      categoryLabel: "3D Blender",
      medium: "Hard-Surface 3D",
      software: "3D Blender",
      context: "Pemodelan Kendaraan",
      image: "assets/media/sepeda-kota.webp",
      alt: "Render 3D Blender sepeda gunung merah di atas jalan aspal",
      desc: "Pemodelan 3D hard-surface berupa sepeda lengkap dengan detail rangka, rem cakram, suspensi, dan environment jalan raya.",
    },
  ];

  const CERTS = [
    {
      id: "cert-pkl-naco",
      code: "C1",
      title: "Praktik Kerja Lapangan (PKL 6 Bulan)",
      categoryLabel: "Sertifikat Industri",
      medium: "Pengalaman Agensi",
      software: "PT Rumah Karya Kreasindo (NACO)",
      context: "Jakarta · 24 Desember 2025",
      image: "assets/media/cert-pkl-naco.webp",
      alt: "Sertifikat kelulusan PKL 6 bulan Raihan Alzahran di PT Rumah Karya Kreasindo NACO Indonesia",
      desc: "Menyelesaikan Praktik Kerja Lapangan selama 6 bulan di PT Rumah Karya Kreasindo (NACO Indonesia), Jakarta.",
    },
    {
      id: "cert-wadhwani",
      code: "C2",
      title: "JobReady: Employability Skills",
      categoryLabel: "Sertifikat Pelatihan",
      medium: "79 Jam Pelatihan",
      software: "Wadhwani Foundation",
      context: "SMK Wikrama · 30 Januari 2026",
      image: "assets/media/cert-wadhwani.webp",
      alt: "Sertifikat Wadhwani Foundation JobReady Employability Skills Basic Level Raihan Alzahran",
      desc: "Menyelesaikan 79 jam pelatihan kesiapan kerja JobReady: Employability Skills (Tingkat Dasar) dari Wadhwani Foundation.",
    },
    {
      id: "cert-domestika-blender",
      code: "C3",
      title: "Fantastic 3D Illustration with Blender",
      categoryLabel: "Sertifikat Kursus",
      medium: "Online Course",
      software: "Domestika · Matías Vivanco",
      context: "17 Maret 2026",
      image: "assets/media/cert-domestika-blender.webp",
      alt: "Sertifikat Domestika Fantastic 3D illustration with Blender atas nama Raihan Alzahran",
      desc: "Menyelesaikan kursus ilustrasi 3D menggunakan Blender bersama Matías Vivanco Brellenthin di Domestika.",
    },
    {
      id: "cert-domestika-ae",
      code: "C4",
      title: "Fundamentals of Animation in After Effects",
      categoryLabel: "Sertifikat Kursus",
      medium: "Online Course",
      software: "Domestika · Michael Tierney",
      context: "17 Maret 2026",
      image: "assets/media/cert-domestika-ae.webp",
      alt: "Sertifikat Domestika Fundamentals of Animation in After Effects atas nama Raihan Alzahran",
      desc: "Menyelesaikan kursus dasar animasi dan motion design di Adobe After Effects bersama Michael Tierney di Domestika.",
    },
  ];

  const root = document.documentElement;
  const binderLeaf = document.querySelector(".binder-leaf");
  const edgeTabs = Array.from(document.querySelectorAll(".edge-tab"));
  const mobileTabs = Array.from(document.querySelectorAll(".mobile-tab"));
  const navLinks = Array.from(document.querySelectorAll(".masthead-nav a"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const workPlates = Array.from(document.querySelectorAll(".work-plate"));
  const worksGrid = document.querySelector(".works-grid");
  const archiveStatus = document.getElementById("archive-status");

  let activeFilter = "semua";
  let activeTab = "karya";

  function triggerLeafHinge() {
    if (!binderLeaf) return;
    binderLeaf.classList.remove("is-hinging");
    void binderLeaf.offsetWidth;
    binderLeaf.classList.add("is-hinging");
  }

  function applyBoardTheme(tabId, animateHinge = false) {
    const boardHex = BOARD_MAP[tabId] || BOARD_MAP.karya;
    const { alpha, solidHex } = solveMilkAcetate(boardHex);
    const changed = tabId !== activeTab;
    activeTab = tabId;

    root.style.setProperty("--board-active", boardHex);
    root.style.setProperty("--leaf-alpha", String(alpha));
    root.style.setProperty("--leaf-solid", solidHex);

    if (animateHinge && changed) {
      triggerLeafHinge();
    }

    edgeTabs.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle("is-active", isMatch);
      if (isMatch) {
        btn.setAttribute("aria-current", "true");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    mobileTabs.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    const sectionKey =
      tabId === "grafis" || tabId === "3d" || tabId === "video" ? "karya" : tabId;
    navLinks.forEach((link) => {
      const target = link.getAttribute("href").replace("#", "");
      if (target === sectionKey) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function applyWorkFilter(filterKey, syncTheme) {
    activeFilter = filterKey;
    let visibleCount = 0;

    if (worksGrid) {
      worksGrid.dataset.filterView = filterKey;
    }

    workPlates.forEach((plate) => {
      const matches = filterKey === "semua" || plate.dataset.category === filterKey;
      plate.classList.toggle("is-hidden", !matches);
      if (matches) visibleCount += 1;
    });

    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.filter === filterKey;
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    if (archiveStatus) {
      const labels = {
        semua: "Menampilkan seluruh 10 karya lintas disiplin",
        grafis: `Menampilkan ${visibleCount} karya Desain Grafis & Kampanye Media Sosial`,
        "3d": `Menampilkan ${visibleCount} karya Pemodelan & Render 3D Blender`,
        video: `Menampilkan ${visibleCount} karya Motion Graphics & Video Dokumenter`,
      };
      archiveStatus.textContent = labels[filterKey] || `Menampilkan ${visibleCount} karya`;
    }

    if (syncTheme) {
      const tabMap = { semua: "karya", grafis: "grafis", "3d": "3d", video: "video" };
      applyBoardTheme(tabMap[filterKey] || "karya", true);
    }
  }

  function handleTabSelection(tabId) {
    applyBoardTheme(tabId, true);
    if (tabId === "karya") {
      applyWorkFilter("semua", false);
      document.getElementById("karya")?.scrollIntoView({ behavior: "smooth" });
    } else if (tabId === "grafis" || tabId === "3d" || tabId === "video") {
      applyWorkFilter(tabId, false);
      document.getElementById("karya")?.scrollIntoView({ behavior: "smooth" });
    } else {
      document.getElementById(tabId)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  edgeTabs.forEach((btn) => {
    btn.addEventListener("click", () => handleTabSelection(btn.dataset.tab));
  });

  mobileTabs.forEach((btn) => {
    btn.addEventListener("click", () => handleTabSelection(btn.dataset.tab));
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyWorkFilter(btn.dataset.filter, true));
  });

  /* Bottom-aware scroll spy ensures #kontak always activates cleanly at page end */
  const trackedSections = ["karya", "sertifikat", "tentang", "kontak"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let scrollTicking = false;
  function updateActiveSectionFromScroll() {
    scrollTicking = false;
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 48;

    let nextSection = "karya";
    if (atBottom) {
      nextSection = "kontak";
    } else {
      const probeY = window.scrollY + window.innerHeight * 0.34;
      for (const sec of trackedSections) {
        if (sec.offsetTop <= probeY) {
          nextSection = sec.id;
        }
      }
    }

    const desiredTab =
      nextSection === "karya"
        ? activeFilter === "semua"
          ? "karya"
          : activeFilter
        : nextSection;

    if (desiredTab !== activeTab) {
      applyBoardTheme(desiredTab, false);
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateActiveSectionFromScroll);
      }
    },
    { passive: true }
  );

  /* Mobile Drawer Navigation */
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const next = !mobileDrawer.classList.contains("is-open");
      setDrawerOpen(next);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && mobileDrawer.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });
  }

  /* Copy Email Utility */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    const emailAddress = "raihanalzahran02@gmail.com";
    let resetTimer = null;
    copyEmailBtn.addEventListener("click", async () => {
      const labelEl = copyEmailBtn.querySelector("[data-copy-label]");
      try {
        await navigator.clipboard.writeText(emailAddress);
      } catch {
        const area = document.createElement("textarea");
        area.value = emailAddress;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      if (labelEl) labelEl.textContent = "Tersalin";
      copyEmailBtn.setAttribute("aria-label", "Alamat email tersalin");
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        if (labelEl) labelEl.textContent = "Salin";
        copyEmailBtn.setAttribute("aria-label", "Salin alamat email");
      }, 2200);
    });
  }

  /* Accessible Lightbox Specimen Viewer with Tab Focus Trap */
  const lightbox = document.getElementById("lightbox");
  const lbDialog = lightbox?.querySelector(".lightbox-dialog");
  const lbStage = document.getElementById("lightbox-stage");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbTitle = document.getElementById("lightbox-title");
  const lbDesc = document.getElementById("lightbox-desc");
  const lbSpecs = document.getElementById("lightbox-specs");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  let lbCollection = [];
  let lbIndex = 0;
  let lastTrigger = null;

  function renderLightboxItem() {
    const item = lbCollection[lbIndex];
    if (!item || !lbStage) return;

    lbStage.innerHTML = "";

    if (item.video) {
      const video = document.createElement("video");
      video.src = item.video;
      video.poster = item.image;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.setAttribute("aria-label", item.alt);
      lbStage.appendChild(video);
      video.play().catch(() => {});
    } else {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.alt;
      img.decoding = "sync";
      lbStage.appendChild(img);
    }

    const pos = String(lbIndex + 1).padStart(2, "0");
    const total = String(lbCollection.length).padStart(2, "0");
    const codeLabel = item.disciplineCode ? `${item.disciplineCode} · ` : "";
    if (lbCounter) lbCounter.textContent = `${codeLabel}${pos} / ${total}`;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbDesc) lbDesc.textContent = item.desc;

    if (lbSpecs) {
      const rows = [
        ["Kategori", item.categoryLabel],
        ["Medium", item.medium],
        ["Software / Penerbit", item.software],
        ["Konteks", item.context],
      ];
      if (item.duration) rows.push(["Durasi", item.duration]);
      lbSpecs.innerHTML = rows
        .map(
          ([k, v]) =>
            `<div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`
        )
        .join("");
    }
  }

  function openLightbox(type, itemId, triggerEl) {
    lastTrigger = triggerEl || document.activeElement;
    if (type === "cert") {
      lbCollection = CERTS;
    } else {
      const filtered =
        activeFilter === "semua"
          ? WORKS
          : WORKS.filter((w) => w.category === activeFilter);
      const existsInFiltered = filtered.some((w) => w.id === itemId);
      lbCollection = existsInFiltered ? filtered : WORKS;
    }

    const foundIdx = lbCollection.findIndex((entry) => entry.id === itemId);
    lbIndex = foundIdx >= 0 ? foundIdx : 0;

    renderLightboxItem();
    if (lightbox) {
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lbClose?.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    const playingVideo = lbStage?.querySelector("video");
    if (playingVideo) {
      playingVideo.pause();
      playingVideo.removeAttribute("src");
      playingVideo.load();
    }
    if (lbStage) lbStage.innerHTML = "";
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function stepLightbox(delta) {
    if (!lbCollection.length) return;
    const playingVideo = lbStage?.querySelector("video");
    if (playingVideo) playingVideo.pause();
    lbIndex = (lbIndex + delta + lbCollection.length) % lbCollection.length;
    renderLightboxItem();
  }

  function trapFocusInsideLightbox(e) {
    if (!lbDialog) return;
    const focusables = Array.from(
      lbDialog.querySelectorAll(
        'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])'
      )
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  document.querySelectorAll("[data-open-work]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox("work", el.dataset.openWork, el);
    });
  });

  document.querySelectorAll("[data-open-cert]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox("cert", el.dataset.openCert, el);
    });
  });

  lbClose?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", () => stepLightbox(-1));
  lbNext?.addEventListener("click", () => stepLightbox(1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox && !lightbox.hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === "Tab") {
        trapFocusInsideLightbox(e);
      }
      return;
    }

    if (e.key === "Escape" && mobileDrawer?.classList.contains("is-open")) {
      setDrawerOpen(false);
      menuToggle?.focus();
    }
  });

  /* Initial luminance solve & default state */
  applyBoardTheme("karya", false);
  applyWorkFilter("semua", false);
})();
