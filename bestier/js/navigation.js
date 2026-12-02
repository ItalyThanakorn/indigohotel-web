/* Header, Footer และปุ่มติดต่อด่วน — ใช้ร่วมทุกหน้า สร้างจากข้อมูลใน config.js
   แก้ที่นี่ที่เดียว ทุกหน้าอัปเดตตาม (ทำงานได้แม้เปิดไฟล์ตรงๆ ไม่ต้องมี server) */
(() => {
  const NAV = [
    ["index.html", "nav.home"], ["rooms.html", "nav.rooms"],
    ["facilities.html", "nav.facilities"], ["gallery.html", "nav.gallery"], ["contact.html", "nav.contact"],
  ];
  const page = location.pathname.split("/").pop() || "index.html";
  const isActive = href => href === page || (href === "rooms.html" && page === "room-detail.html");
  const navLink = ([href, key]) =>
    `<a href="${href}" data-i18n="${key}"${isActive(href) ? ' class="is-active" aria-current="page"' : ""}></a>`;

  const logo = `<a class="logo" href="index.html" aria-label="${esc(SITE.name)}">${
    SITE.logo ? `<img class="header-logo" src="${esc(SITE.logo)}" alt="${esc(SITE.name)}">` : esc(SITE.name)}</a>`;

  /* ---------- Header ---------- */
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="container header-inner">
        ${logo}
        <nav class="nav" id="nav" data-i18n-label="nav.main">${NAV.map(navLink).join("")}</nav>
        <div class="header-actions">
          <div class="lang" role="group" data-i18n-label="nav.language">
            <button type="button" data-lang="th">TH</button><button type="button" data-lang="en">EN</button>
          </div>
          <a class="btn btn--sm" data-line-cta target="_blank" rel="noopener" data-i18n="cta.book"></a>
          <button class="menu-toggle" type="button" data-i18n-label="nav.menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
        </div>
      </div>`;
    const toggle = header.querySelector(".menu-toggle");
    const setOpen = open => {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open);
    };
    toggle.addEventListener("click", () => setOpen(!header.classList.contains("is-open")));
    document.addEventListener("click", e => { if (!header.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
    const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Footer ---------- */
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>${logo}</div>
          <div><h4 data-i18n="footer.contact"></h4><ul data-render="contact"></ul></div>
        </div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${esc(SITE.name)} <span data-i18n="footer.rights"></span></span></div>
      </div>`;
  }

  /* ---------- ปุ่มติดต่อด่วน (ลอยตลอดการเลื่อน) ---------- */
  const quick = [
    { id: "line", href: LINKS.lineChat(), icon: "fa-brands fa-line" },
    { id: "call", href: LINKS.tel, icon: "fa-solid fa-phone" },
    { id: "wa", href: LINKS.whatsapp, icon: "fa-brands fa-whatsapp" },
    SITE.facebook && { id: "fb", href: SITE.facebook, icon: "fa-brands fa-facebook-f" },
  ].filter(Boolean);
  const bar = document.createElement("nav");
  bar.className = "quick";
  bar.setAttribute("data-i18n-label", "quick.label");
  bar.innerHTML = `
    <div class="quick__list" id="quick-list">${quick.map(q =>
      `<a class="quick__btn quick__btn--${q.id}" href="${esc(q.href)}"${q.id === "call" ? "" : ' target="_blank" rel="noopener"'}>${icon(q.icon)}<span data-i18n="quick.${q.id}"></span></a>`).join("")}</div>
    <button type="button" class="quick__toggle" aria-expanded="false" aria-controls="quick-list" data-i18n-label="quick.label">
      <i class="fa-solid fa-comments" aria-hidden="true"></i><i class="fa-solid fa-xmark" aria-hidden="true"></i>
    </button>`;
  document.body.append(bar);

  // มือถือ/แท็บเล็ต: ปุ่มกลมมุมขวาล่าง กดแล้วเมนูเด้งขึ้นด้านบน (บนคอมพิวเตอร์ซ่อนปุ่มนี้ด้วย CSS)
  const quickToggle = bar.querySelector(".quick__toggle");
  const setQuick = open => {
    bar.classList.toggle("is-open", open);
    quickToggle.setAttribute("aria-expanded", open);
  };
  quickToggle.addEventListener("click", () => setQuick(!bar.classList.contains("is-open")));
  document.addEventListener("click", e => { if (!bar.contains(e.target)) setQuick(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setQuick(false); });
  const forms = [...document.querySelectorAll(".booking,.form")];
  if ("IntersectionObserver" in window && forms.length) {
    const visibleForms = new Set();
    const formObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visibleForms.add(entry.target);
        else visibleForms.delete(entry.target);
      });
      bar.hidden = visibleForms.size > 0;
    }, { threshold: 0.1 });
    forms.forEach(form => formObserver.observe(form));
  }

  if (document.fonts?.load) {
    Promise.all([
      document.fonts.load('900 16px "Font Awesome 6 Free"'),
      document.fonts.load('400 16px "Font Awesome 6 Brands"'),
    ]).then(fonts => {
      if (fonts.some(faces => !faces.length || faces.some(face => face.status !== "loaded"))) {
        document.documentElement.classList.add("icons-unavailable");
      }
    }).catch(() => document.documentElement.classList.add("icons-unavailable"));
  } else {
    document.documentElement.classList.add("icons-unavailable");
  }

  i18n.apply(); // header/footer เพิ่งถูกสร้าง ต้องใส่ข้อความตามภาษาอีกรอบ
})();
