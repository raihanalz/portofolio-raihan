/* Studio Spec Binder controller + dynamic Three.js 3D turntable & lightbox */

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

/* Strictly synchronized 1:1 with DOM display order 01..16 in #karya */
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
    id: "temple-workshop",
    code: "04",
    disciplineCode: "3D-01",
    title: "Temple Workshop",
    category: "3d",
    categoryLabel: "3D Blender · Interaktif",
    medium: "Arsitektur 3D & Interior",
    software: "Blender 5.3",
    context: "Bengkel 2 Lantai + Helipad",
    image: "assets/media/3d-temple-workshop.webp",
    glb: "assets/models/temple-workshop.glb",
    polys: "12.552 poly",
    dims: "24,9 × 16,4 × 12,4 m",
    sizeLabel: "728 KB GLB",
    typeLabel: "Eksterior & Interior",
    interior: false,
    camera: { azimuth: 38, elevation: 22, distFactor: 1.32, targetOffset: [0, -0.04, 0] },
    alt: "Model 3D Blender bangunan Temple Workshop 2 lantai dengan balkon kaca dan helipad",
    desc: "Pemodelan arsitektur 3D bengkel 2 lantai lengkap dengan area garasi, balkon, lounge bar lantai dua, tangga internal, serta helipad atap.",
  },
  {
    id: "lspd-vinewood",
    code: "05",
    disciplineCode: "3D-02",
    title: "LSPD Vinewood HQ",
    category: "3d",
    categoryLabel: "3D Blender · Interaktif",
    medium: "Arsitektur 3D Eksterior",
    software: "Blender 5.3",
    context: "Gedung Markas + Motor Pool",
    image: "assets/media/3d-lspd-vinewood.webp",
    glb: "assets/models/lspd-vinewood.glb",
    polys: "13.072 poly",
    dims: "65,1 × 24,9 × 41,1 m",
    sizeLabel: "2,3 MB GLB",
    typeLabel: "Arsitektur Eksterior",
    interior: false,
    camera: { azimuth: 28, elevation: 18, distFactor: 1.28, targetOffset: [0, 0.04, 0] },
    alt: "Model 3D Blender gedung Los Santos Police Department Vinewood dengan menara jam dan motor pool",
    desc: "Pemodelan arsitektur gedung markas kepolisian bergaya bata klasik lengkap dengan menara jam, menara radio, kolom depan, dan area motor pool.",
  },
  {
    id: "pedezilla-hero",
    code: "06",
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
    code: "07",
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
    code: "08",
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
    code: "09",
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
    id: "street-ped",
    code: "10",
    disciplineCode: "3D-03",
    title: "Street Ped Character",
    category: "3d",
    categoryLabel: "3D Blender · Interaktif",
    medium: "Karakter 3D Low-Poly",
    software: "Blender 5.3",
    context: "Game-Ready Character",
    image: "assets/media/3d-street-ped.webp",
    glb: "assets/models/street-ped.glb",
    polys: "2.712 poly",
    dims: "1,67 × 0,37 × 1,77 m",
    sizeLabel: "331 KB GLB",
    typeLabel: "Karakter 3D",
    interior: false,
    camera: { azimuth: 24, elevation: 10, distFactor: 1.48, targetOffset: [0, 0.03, 0] },
    alt: "Model karakter 3D low-poly bergaya streetwear hoodie hijau, kacamata, dan sneakers",
    desc: "Pemodelan karakter 3D game-ready bergaya streetwear lengkap dengan topi, kacamata, hoodie hijau beraksen emas, celana kargo, dan sneakers.",
  },
  {
    id: "corporate-hq",
    code: "11",
    disciplineCode: "3D-04",
    title: "Corporate HQ Atrium",
    category: "3d",
    categoryLabel: "3D Blender · Interaktif",
    medium: "Arsitektur Interior 3D",
    software: "Blender 5.3",
    context: "Atrium Marmer & Mezzanine",
    image: "assets/media/3d-corporate-hq.webp",
    glb: "assets/models/corporate-hq.glb",
    polys: "14.208 poly",
    dims: "32,7 × 24,7 × 10,3 m",
    sizeLabel: "1,6 MB GLB",
    typeLabel: "Interior 3D (360° Dalam)",
    interior: true,
    camera: {
      interior: true,
      fov: 56,
      pos: [0.0, 2.55, 9.6],
      target: [0.0, 3.2, -1.8],
      minDistance: 1.6,
      maxDistance: 11.4,
    },
    alt: "Model 3D Blender interior Corporate HQ dengan meja resepsionis, kayu walnut, dan mezzanine",
    desc: "Interior kantor korporat 2 lantai dengan material lantai marmer, panel kisi walnut, aksen kuningan, meja resepsionis, boardroom, dan mezzanine.",
  },
  {
    id: "city-hall",
    code: "12",
    disciplineCode: "3D-05",
    title: "Los Santos City Hall",
    category: "3d",
    categoryLabel: "3D Blender · Interaktif",
    medium: "Arsitektur Interior 3D",
    software: "Blender 5.3",
    context: "Atrium Balai Kota Klasik",
    image: "assets/media/3d-city-hall.webp",
    glb: "assets/models/city-hall.glb",
    polys: "13.848 poly",
    dims: "32,7 × 24,7 × 10,5 m",
    sizeLabel: "1,5 MB GLB",
    typeLabel: "Interior 3D (360° Dalam)",
    interior: true,
    camera: {
      interior: true,
      fov: 56,
      pos: [0.0, 2.65, 9.6],
      target: [0.0, 3.3, -1.6],
      minDistance: 1.6,
      maxDistance: 11.4,
    },
    alt: "Model 3D Blender interior Los Santos City Hall dengan kolom marmer, karpet merah, dan lambang kota",
    desc: "Interior balai kota klasik berkonsep atrium dua lantai dengan pilar marmer, aksen kayu mahoni, karpet merah tangga utama, serta lambang kota.",
  },
  {
    id: "takeaway-bags",
    code: "13",
    disciplineCode: "3D-06",
    title: "Takeaway Packaging Bags",
    category: "3d",
    categoryLabel: "3D Blender · Interaktif",
    medium: "3D Packaging Produk",
    software: "Blender 5.3",
    context: "Search Roleplay F&B",
    image: "assets/media/3d-takeaway-bags.webp",
    glb: "assets/models/takeaway-bags.glb",
    polys: "928 poly",
    dims: "0,71 × 0,25 × 0,43 m",
    sizeLabel: "200 KB GLB",
    typeLabel: "Kemasan Produk 3D",
    interior: false,
    camera: { azimuth: 20, elevation: 14, distFactor: 1.45, targetOffset: [0, 0.02, 0] },
    alt: "Model 3D Blender sepasang kemasan kantong makanan takeaway merah dan hitam dengan struk",
    desc: "Pemodelan dan UV texturing sepasang kemasan kertas makanan F&B (Takeaway Express & Signature Meal) lengkap dengan segel dan detail struk.",
  },
  {
    id: "sepeda-kota",
    code: "14",
    disciplineCode: "3D-07",
    title: "Sepeda Kota",
    category: "3d",
    categoryLabel: "3D Blender",
    medium: "Hard-Surface 3D",
    software: "3D Blender",
    context: "Pemodelan Kendaraan",
    image: "assets/media/sepeda-kota.webp",
    alt: "Render 3D Blender sepeda gunung merah di atas jalan aspal",
    desc: "Pemodelan 3D hard-surface berupa sepeda gunung lengkap dengan detail rangka, rem cakram, suspensi, dan environment jalan raya.",
  },
  {
    id: "cupcake-3d",
    code: "15",
    disciplineCode: "3D-08",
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
    id: "remote-epson",
    code: "16",
    disciplineCode: "3D-09",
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
];

const INTERACTIVE_MODELS = WORKS.filter((w) => Boolean(w.glb));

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
const filterButtons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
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

  const navSectionKey =
    tabId === "3d"
      ? "studio-3d"
      : tabId === "grafis" || tabId === "video"
        ? "karya"
        : tabId;

  navLinks.forEach((link) => {
    const target = link.getAttribute("href").replace("#", "");
    if (target === navSectionKey) {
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
      semua: "Menampilkan seluruh 16 karya lintas disiplin (termasuk 6 model 3D interaktif)",
      grafis: `Menampilkan ${visibleCount} karya Desain Grafis & Kampanye Media Sosial`,
      "3d": `Menampilkan ${visibleCount} karya 3D Blender (6 model interaktif 360° + 3 render studio)`,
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
  } else if (tabId === "grafis" || tabId === "video") {
    applyWorkFilter(tabId, false);
    document.getElementById("karya")?.scrollIntoView({ behavior: "smooth" });
  } else if (tabId === "3d") {
    applyWorkFilter("3d", false);
    document.getElementById("studio-3d")?.scrollIntoView({ behavior: "smooth" });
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

/* Bottom-aware scroll spy ensures #studio-3d and #kontak always activate cleanly */
const trackedSections = ["karya", "studio-3d", "sertifikat", "tentang", "kontak"]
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

  let desiredTab = nextSection;
  if (nextSection === "karya") {
    desiredTab = activeFilter === "semua" ? "karya" : activeFilter;
  } else if (nextSection === "studio-3d") {
    desiredTab = "3d";
  }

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
    setDrawerOpen(!mobileDrawer.classList.contains("is-open"));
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

/* ==========================================================================
   INTERACTIVE 3D STUDIO TURNTABLE WORKBENCH (LAZY DYNAMIC MODULE)
   ========================================================================== */

let viewerModulePromise = null;
function loadViewerModule() {
  if (!viewerModulePromise) {
    viewerModulePromise = import("./viewer3d.js");
  }
  return viewerModulePromise;
}

const studioStage = document.getElementById("studio3d-stage");
const studioPoster = document.getElementById("studio3d-poster");
const studioOverlay = document.getElementById("studio3d-overlay");
const studioProgressBar = document.getElementById("studio3d-progress-bar");
const studioStatusText = document.getElementById("studio3d-status-text");
const studioFallbackNote = document.getElementById("studio3d-fallback-note");
const studioActivateBtn = document.getElementById("studio3d-activate-btn");
const studioAutoRotateBtn = document.getElementById("studio3d-autorotate");
const studioWireframeBtn = document.getElementById("studio3d-wireframe");
const studioResetBtn = document.getElementById("studio3d-reset");
const studioFullscreenBtn = document.getElementById("studio3d-fullscreen");
const studioActiveDesc = document.getElementById("studio3d-active-desc");
const studioSpecLedger = document.getElementById("studio3d-spec-ledger");
const modelSelectorButtons = Array.from(
  document.querySelectorAll(".model-selector-btn")
);

let studioViewer = null;
let studioBooted = false;
let currentStudioModel = INTERACTIVE_MODELS[0];

function renderStudioMetadata(model) {
  if (!model) return;
  if (studioPoster) {
    studioPoster.src = model.image;
    studioPoster.alt = model.alt;
  }
  if (studioActiveDesc) {
    studioActiveDesc.textContent = model.desc;
  }
  if (studioSpecLedger) {
    const rows = [
      ["Tipe", model.typeLabel],
      ["Poligon", model.polys],
      ["Dimensi", model.dims],
      ["Ukuran GLB", model.sizeLabel],
      ["Software", model.software],
    ];
    studioSpecLedger.innerHTML = rows
      .map(
        ([k, v]) =>
          `<div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`
      )
      .join("");
  }
  modelSelectorButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.studioModel === model.id));
  });
}

async function mountStudioModel(model) {
  if (!model || !studioStage) return;
  currentStudioModel = model;
  renderStudioMetadata(model);

  if (studioOverlay) studioOverlay.hidden = false;
  if (studioFallbackNote) studioFallbackNote.hidden = true;
  if (studioActivateBtn) studioActivateBtn.hidden = true;
  if (studioProgressBar) studioProgressBar.style.width = "12%";
  if (studioStatusText) {
    studioStatusText.hidden = false;
    studioStatusText.textContent = `Memuat ${model.title}...`;
  }

  try {
    const { StudioViewer3D } = await loadViewerModule();
    if (!studioViewer) {
      studioViewer = new StudioViewer3D(studioStage);
    }
    studioBooted = true;
    await studioViewer.loadModel(model, (pct) => {
      if (studioProgressBar) studioProgressBar.style.width = `${Math.max(12, pct)}%`;
      if (studioStatusText) {
        studioStatusText.textContent = `Memuat ${model.title}... ${pct}%`;
      }
    });

    if (studioPoster) studioPoster.classList.add("is-hidden");
    if (studioOverlay) studioOverlay.hidden = true;
    if (studioAutoRotateBtn) {
      studioAutoRotateBtn.setAttribute("aria-pressed", String(studioViewer.isAutoRotate));
    }
    if (studioWireframeBtn) {
      studioWireframeBtn.setAttribute("aria-pressed", String(studioViewer.isWireframe));
    }
  } catch (err) {
    if (studioPoster) studioPoster.classList.remove("is-hidden");
    if (studioOverlay) studioOverlay.hidden = false;
    if (studioStatusText) studioStatusText.hidden = true;
    if (studioFallbackNote) {
      studioFallbackNote.hidden = false;
      studioFallbackNote.textContent =
        err && err.message === "FILE_PROTOCOL"
          ? "Preview 3D interaktif membutuhkan web server lokal (npx serve .) atau URL live portofolio.reyhanzz.xyz karena pembatasan CORS file:// di browser."
          : "Gagal memuat viewport WebGL 3D. Periksa koneksi internet untuk memuat Three.js atau coba pilih ulang model.";
    }
  }
}

modelSelectorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = INTERACTIVE_MODELS.find((m) => m.id === btn.dataset.studioModel);
    if (target) mountStudioModel(target);
  });
});

studioActivateBtn?.addEventListener("click", () => {
  mountStudioModel(currentStudioModel);
});

studioAutoRotateBtn?.addEventListener("click", () => {
  if (!studioViewer) return;
  const next = !studioViewer.isAutoRotate;
  studioViewer.setAutoRotate(next);
  studioAutoRotateBtn.setAttribute("aria-pressed", String(next));
});

studioWireframeBtn?.addEventListener("click", () => {
  if (!studioViewer) return;
  const next = !studioViewer.isWireframe;
  studioViewer.setWireframe(next);
  studioWireframeBtn.setAttribute("aria-pressed", String(next));
});

studioResetBtn?.addEventListener("click", () => {
  studioViewer?.resetCamera();
});

studioFullscreenBtn?.addEventListener("click", () => {
  if (currentStudioModel) {
    openLightbox("work", currentStudioModel.id, studioFullscreenBtn);
  }
});

/* Support deep-linking ?model=<id> and eager boot on #studio-3d */
const urlModelParam = new URLSearchParams(window.location.search).get("model");
if (urlModelParam) {
  const matchedModel = INTERACTIVE_MODELS.find((m) => m.id === urlModelParam);
  if (matchedModel) currentStudioModel = matchedModel;
}

/* Lazy-boot embedded 3D workbench when scrolled near viewport on HTTP/HTTPS */
if (studioStage && window.location.protocol !== "file:") {
  if (window.location.hash === "#studio-3d" || urlModelParam) {
    mountStudioModel(currentStudioModel);
  } else if ("IntersectionObserver" in window) {
    const studioObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !studioBooted) {
            studioObserver.disconnect();
            mountStudioModel(currentStudioModel);
          }
        });
      },
      { rootMargin: "180px 0px" }
    );
    studioObserver.observe(studioStage);
  }
}

/* ==========================================================================
   ACCESSIBLE LIGHTBOX SPECIMEN VIEWER (IMAGES + ON-DEMAND VIDEO + LIVE 3D GLB)
   ========================================================================== */

const lightbox = document.getElementById("lightbox");
const lbDialog = lightbox?.querySelector(".lightbox-dialog");
const lbStage = document.getElementById("lightbox-stage");
const lbCounter = document.getElementById("lightbox-counter");
const lbTitle = document.getElementById("lightbox-title");
const lbDesc = document.getElementById("lightbox-desc");
const lbSpecs = document.getElementById("lightbox-specs");
const lb3dControls = document.getElementById("lightbox-3d-controls");
const lb3dAutoBtn = document.getElementById("lb-3d-autorotate");
const lb3dWireBtn = document.getElementById("lb-3d-wireframe");
const lb3dResetBtn = document.getElementById("lb-3d-reset");
const lbClose = document.getElementById("lightbox-close");
const lbPrev = document.getElementById("lightbox-prev");
const lbNext = document.getElementById("lightbox-next");

let lbCollection = [];
let lbIndex = 0;
let lastTrigger = null;
let lbViewer = null;
let lbRenderToken = 0;

function cleanupLightboxMedia() {
  if (lbViewer) {
    lbViewer.dispose();
    lbViewer = null;
  }
  const playingVideo = lbStage?.querySelector("video");
  if (playingVideo) {
    playingVideo.pause();
    playingVideo.removeAttribute("src");
    playingVideo.load();
  }
  if (lbStage) {
    lbStage.innerHTML = "";
    lbStage.classList.remove("lightbox-stage--3d");
  }
  if (lb3dControls) lb3dControls.hidden = true;
}

async function renderLightboxItem() {
  const token = ++lbRenderToken;
  const item = lbCollection[lbIndex];
  if (!item || !lbStage) return;

  cleanupLightboxMedia();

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
    if (item.polys) rows.push(["Poligon", item.polys]);
    if (item.dims) rows.push(["Dimensi", item.dims]);
    if (item.duration) rows.push(["Durasi", item.duration]);
    lbSpecs.innerHTML = rows
      .map(
        ([k, v]) =>
          `<div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`
      )
      .join("");
  }

  if (item.glb) {
    lbStage.classList.add("lightbox-stage--3d");
    if (lb3dControls) lb3dControls.hidden = false;

    const poster = document.createElement("img");
    poster.src = item.image;
    poster.alt = item.alt;
    poster.className = "viewer3d-poster";
    lbStage.appendChild(poster);

    const overlay = document.createElement("div");
    overlay.className = "viewer3d-overlay";
    overlay.innerHTML = `
      <span class="viewer3d-status-text">Memuat ${item.title}...</span>
      <div class="viewer3d-progress-track"><div class="viewer3d-progress-bar" style="width:14%"></div></div>
    `;
    lbStage.appendChild(overlay);

    const hint = document.createElement("span");
    hint.className = "viewer3d-hint";
    hint.textContent = "Drag: Putar 360° · Scroll: Zoom · Klik Kanan: Geser";
    lbStage.appendChild(hint);

    const statusEl = overlay.querySelector(".viewer3d-status-text");
    const barEl = overlay.querySelector(".viewer3d-progress-bar");

    try {
      const { StudioViewer3D } = await loadViewerModule();
      if (token !== lbRenderToken || lightbox?.hidden) return;
      const viewer = new StudioViewer3D(lbStage);
      lbViewer = viewer;
      await viewer.loadModel(item, (pct) => {
        if (token !== lbRenderToken) return;
        if (barEl) barEl.style.width = `${Math.max(14, pct)}%`;
        if (statusEl) statusEl.textContent = `Memuat ${item.title}... ${pct}%`;
      });
      if (token !== lbRenderToken) {
        viewer.dispose();
        return;
      }
      poster.classList.add("is-hidden");
      overlay.hidden = true;
      lb3dAutoBtn?.setAttribute("aria-pressed", String(viewer.isAutoRotate));
      lb3dWireBtn?.setAttribute("aria-pressed", String(viewer.isWireframe));
    } catch (err) {
      if (token !== lbRenderToken) return;
      overlay.innerHTML = `<p class="viewer3d-fallback-note">${
        err && err.message === "FILE_PROTOCOL"
          ? "Buka portofolio lewat web server lokal (npx serve .) atau URL live portofolio.reyhanzz.xyz untuk memutar model 3D WebGL secara interaktif."
          : "Gagal memuat viewport WebGL 3D. Menampilkan render studio."
      }</p>`;
    }
  } else if (item.video) {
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

  studioViewer?.setPaused(true);

  if (lightbox) {
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    renderLightboxItem();
    lbClose?.focus();
  }
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lbRenderToken += 1;
  cleanupLightboxMedia();
  lightbox.hidden = true;
  document.body.style.overflow = "";
  studioViewer?.setPaused(false);
  if (lastTrigger && typeof lastTrigger.focus === "function") {
    lastTrigger.focus();
  }
}

function stepLightbox(delta) {
  if (!lbCollection.length) return;
  lbIndex = (lbIndex + delta + lbCollection.length) % lbCollection.length;
  renderLightboxItem();
}

function trapFocusInsideLightbox(e) {
  if (!lbDialog) return;
  const focusables = Array.from(
    lbDialog.querySelectorAll(
      'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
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

lb3dAutoBtn?.addEventListener("click", () => {
  if (!lbViewer) return;
  const next = !lbViewer.isAutoRotate;
  lbViewer.setAutoRotate(next);
  lb3dAutoBtn.setAttribute("aria-pressed", String(next));
});

lb3dWireBtn?.addEventListener("click", () => {
  if (!lbViewer) return;
  const next = !lbViewer.isWireframe;
  lbViewer.setWireframe(next);
  lb3dWireBtn.setAttribute("aria-pressed", String(next));
});

lb3dResetBtn?.addEventListener("click", () => {
  lbViewer?.resetCamera();
});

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

/* Initial luminance solve, metadata hydration, & default state */
applyBoardTheme("karya", false);
applyWorkFilter("semua", false);
renderStudioMetadata(currentStudioModel);
