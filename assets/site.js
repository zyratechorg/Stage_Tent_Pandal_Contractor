const root = document.documentElement;

const themeIcons = {
  sun: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
  moon: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
};

const envSpaces = {
  lawns: {
    title: "Lawns & garden estates",
    desc: "Levelled sub-flooring platforms protect turf while concealing cabling, anchors and perimeter drainage.",
    items: [
      [
        "Anchoring",
        "Weighted ballast blocks or ground stakes based on venue rules",
      ],
      ["Flooring", "Raised wooden decking with carpeted or vinyl finish"],
      ["Cover", "Clear-span canopies or traditional draped tents"],
    ],
  },
  grounds: {
    title: "Open exhibition grounds",
    desc: "Wide modular bays with unobstructed spans allow booth grids, heavy exhibits and visitor aisles to flow.",
    items: [
      [
        "Anchoring",
        "Ballast-anchored aluminum base plates for zero ground damage",
      ],
      ["Flooring", "Heavy-duty interlocking expo tiles with cable ramps"],
      ["Cover", "High-eave German hangars with side-wall bays"],
    ],
  },
  courtyards: {
    title: "Heritage courtyards & rooftops",
    desc: "Non-invasive frameworks engineered around existing stonework, heritage walls and tighter load-in corridors.",
    items: [
      ["Anchoring", "Rubber-padded ballast frames without drilling"],
      ["Flooring", "Low-profile modular panels around existing paving"],
      ["Cover", "Custom-fit canopy spans and open-sky lighting trusses"],
    ],
  },
  arenas: {
    title: "Stadiums & concert fields",
    desc: "High-load truss towers, FOH mix risers and backstage production compounds coordinated for live audiences.",
    items: [
      ["Anchoring", "Engineered outriggers and wind-braced ballast towers"],
      ["Flooring", "Turf protection mats and heavy staging decks"],
      ["Cover", "Hydraulic concert roofs and acoustic side wings"],
    ],
  },
};

const mapHubs = {
  delhi: {
    label: "Delhi NCR & North",
    coords: "77.05,28.45,77.35,28.75",
    note: "Site inspections and full hangar, mandap and stage builds across Delhi, Gurugram, Noida and surrounding estates.",
  },
  mumbai: {
    label: "Mumbai & West",
    coords: "72.75,18.88,73.02,19.22",
    note: "Coastal weather-conscious pavilions, hotel lawns and exhibition structures across Mumbai, Thane and Pune corridors.",
  },
  bengaluru: {
    label: "Bengaluru & South",
    coords: "77.48,12.86,77.72,13.08",
    note: "Tech summits, convention clear-spans and garden wedding canopies across Bengaluru and nearby venues.",
  },
  jaipur: {
    label: "Jaipur & Heritage",
    coords: "75.70,26.82,75.92,27.00",
    note: "Non-invasive ballast mandaps and palace courtyard setups tailored for heritage destinations.",
  },
  hyderabad: {
    label: "Hyderabad & Central",
    coords: "78.34,17.30,78.60,17.52",
    note: "Large-format exhibition hangars, concert stages and corporate hospitality enclosures.",
  },
};

let toastTimer;
function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.style.display = "none";
  }, 3200);
}

// Theme toggle
const themeBtn = document.getElementById("theme");
const savedTheme = localStorage.getItem("gala-theme") || "light";
root.dataset.theme = savedTheme;
if (themeBtn) {
  const syncTheme = () => {
    const isDark = root.dataset.theme === "dark";
    themeBtn.innerHTML = isDark ? themeIcons.moon : themeIcons.sun;
    themeBtn.setAttribute("aria-pressed", String(isDark));
  };
  syncTheme();
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("gala-theme", root.dataset.theme);
    syncTheme();
  });
}

// Text direction toggle (LTR / RTL)
const dirBtn = document.getElementById("direction");
const savedDir = localStorage.getItem("gala-dir") || "ltr";
root.dir = savedDir;
if (dirBtn) {
  const syncDir = () => {
    const isRtl = root.dir === "rtl";
    dirBtn.textContent = isRtl ? "LTR" : "RTL";
    dirBtn.setAttribute("aria-pressed", String(isRtl));
  };
  syncDir();
  dirBtn.addEventListener("click", () => {
    root.dir = root.dir === "rtl" ? "ltr" : "rtl";
    localStorage.setItem("gala-dir", root.dir);
    syncDir();
  });
}

// Mobile navigation
const menuBtn = document.getElementById("menu");
const mobileNav = document.getElementById("mobile");
if (menuBtn && mobileNav) {
  const setMenuOpen = (open) => {
    mobileNav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn.addEventListener("click", () => {
    setMenuOpen(!mobileNav.classList.contains("open"));
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNav.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Demo social links feedback
document.querySelectorAll(".demo-social").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    toast("Social channels can be linked to your official profiles.");
  });
});

// Newsletter form
const newsletterForm = document.getElementById("newsletter");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newsMsg = document.getElementById("newsmsg");
    if (newsMsg) {
      newsMsg.textContent = "Thanks — your interest has been recorded in this demo.";
    }
    toast("Subscribed to planning updates (demo).");
    e.target.reset();
  });
}

// Capacity calculator
const calcBtn = document.getElementById("calculate");
const guestsInput = document.getElementById("guests");
const kindInput = document.getElementById("kind");
const styleInput = document.getElementById("style");
if (calcBtn && guestsInput && kindInput && styleInput) {
  const updateEstimate = () => {
    const n = Math.max(50, Math.min(50000, Number(guestsInput.value) || 50));
    const kind = kindInput.value;
    const style = styleInput.value;
    const factor =
      { wedding: 1.5, expo: 2.1, concert: 1.1 }[kind] *
      { seated: 1, mixed: 0.82, standing: 0.62 }[style];
    const area = Math.round(n * factor);
    const seats =
      style === "standing"
        ? Math.round(n * 0.08)
        : style === "mixed"
          ? Math.round(n * 0.62)
          : n;
    const cool = Math.ceil(area / 30) * 1.5;
    const power = Math.ceil(
      n * { wedding: 0.12, expo: 0.18, concert: 0.22 }[kind],
    );

    document.getElementById("area").textContent = `${area.toLocaleString()} m²`;
    document.getElementById("summary").textContent =
      `Indicative footprint for ${n.toLocaleString()} guests. Actual space depends on stage, circulation, service and venue constraints.`;
    document.getElementById("seats").textContent = seats.toLocaleString();
    document.getElementById("cooling").textContent =
      `${Math.max(1, Math.round(cool * 0.8))}–${Math.round(cool * 1.2)} TR`;
    document.getElementById("power").textContent =
      `${Math.max(1, Math.round(power * 0.8))}–${Math.round(power * 1.2)} kVA`;
    document.getElementById("guestsout").textContent = n.toLocaleString();
  };

  calcBtn.addEventListener("click", updateEstimate);
  kindInput.addEventListener("change", updateEstimate);
  styleInput.addEventListener("change", updateEstimate);
  guestsInput.addEventListener("input", updateEstimate);
  updateEstimate();
}

// Enquiry form
const enquiryForm = document.getElementById("enquiryForm");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formMsg = document.getElementById("formmsg");
    if (formMsg) {
      formMsg.textContent =
        "Thank you. Your enquiry has been captured in this demo. Connect a backend to receive submissions.";
    }
    toast("Enquiry recorded (demo mode).");
    e.target.reset();
  });
}

// Venue environment tabs
const envPanel = document.getElementById("envPanel");
const envTabs = document.querySelectorAll("[data-env]");
if (envPanel && envTabs.length) {
  const renderEnv = (key) => {
    const data = envSpaces[key] || envSpaces.lawns;
    envPanel.innerHTML = `<div><h3>${data.title}</h3><p class="lead">${data.desc}</p></div><div class="env-items">${data.items
      .map(
        ([lbl, val]) =>
          `<div class="env-item"><strong>${lbl}</strong><span>${val}</span></div>`,
      )
      .join("")}</div>`;
  };

  envTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      envTabs.forEach((tab) => {
        tab.classList.remove("active");
        tab.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderEnv(btn.dataset.env);
    });
  });
}

// Setup category filter
const filterWrap = document.getElementById("setupFilters");
if (filterWrap) {
  const filterBtns = filterWrap.querySelectorAll("[data-cat]");
  const matrixItems = document.querySelectorAll("#setupMatrix .matrix-item");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      const cat = btn.dataset.cat;
      matrixItems.forEach((el) => {
        el.style.display = cat === "all" || el.dataset.cat === cat ? "block" : "none";
      });
    });
  });
}

// Back to top button
const backTop = document.getElementById("backTop");
if (backTop) {
  const toggleTop = () => {
    backTop.classList.toggle("show", (window.scrollY || root.scrollTop) > 220);
  };
  window.addEventListener("scroll", toggleTop, { passive: true });
  toggleTop();
  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Regional coverage map hubs
const hubsWrap = document.getElementById("mapHubs");
if (hubsWrap) {
  const hubBtns = hubsWrap.querySelectorAll("[data-hub]");
  hubBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      hubBtns.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      const hub = mapHubs[btn.dataset.hub];
      if (!hub) return;
      document.getElementById("hubTitle").textContent = hub.label;
      document.getElementById("hubNote").textContent = hub.note;
      document.getElementById("coverageMap").src =
        `https://www.openstreetmap.org/export/embed.html?bbox=${hub.coords}&layer=mapnik`;
    });
  });
}
