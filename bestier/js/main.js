/* ส่วนประกอบที่สร้างจากข้อมูลใน config.js / rooms.js
   ใส่ data-render="ชื่อ" ที่ element แล้วเพิ่ม renderer ใน RENDER — ทุก renderer ถูกเรียกใหม่เมื่อสลับภาษา */
(() => {
  const { t, pick } = i18n;
  const ext = 'target="_blank" rel="noopener"';
  const photo = (src, alt, cls = "") => src
    ? `<img${cls && ` class="${cls}"`} src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`
    : `<div class="ph${cls && ` ${cls}`}" role="img" aria-label="${esc(alt)}"></div>`;

  /* ---------- สไลด์โปรโมชัน (CSS scroll-snap + ปุ่มเลื่อน) ---------- */
  function wireSlider(root) {
    const track = root.querySelector(".slider__track");
    const [prev, next] = root.querySelectorAll(".slider__btn");
    const dotContainer = root.querySelector(".slider__dots");
    let dots = [];
    const slides = [...track.children];
    const firstSlide = track.firstElementChild;
    if (!firstSlide) return;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const step = firstSlide.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
      const pageCount = step ? Math.ceil(max / step) + 1 : 1;
      if (dots.length !== pageCount) {
        dotContainer.innerHTML = Array.from({ length: pageCount }, (_, index) =>
          `<button type="button" data-slide-index="${index}" aria-label="${esc(t("promo.slide"))} ${index + 1}" aria-current="${index ? "false" : "true"}"></button>`).join("");
        dots = [...dotContainer.querySelectorAll("[data-slide-index]")];
      }
      const current = step ? Math.min(pageCount - 1, Math.round(track.scrollLeft / step)) : 0;
      root.classList.toggle("is-static", max < 2);
      prev.disabled = track.scrollLeft < 2;
      next.disabled = track.scrollLeft > max - 2;
      dots.forEach((dot, index) => {
        const active = index === current;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
      slides.forEach((slide, index) => slide.classList.toggle("is-active", index === current));
    };
    root.addEventListener("click", e => {
      const btn = e.target.closest("[data-dir]");
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (btn) {
        const step = firstSlide.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
        track.scrollBy({ left: step * Number(btn.dataset.dir), behavior: reduce ? "auto" : "smooth" });
        return;
      }
      const dot = e.target.closest("[data-slide-index]");
      if (dot) {
        const step = firstSlide.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
        track.scrollTo({ left: step * Number(dot.dataset.slideIndex), behavior: reduce ? "auto" : "smooth" });
      }
    });
    track.addEventListener("scroll", update, { passive: true });
    new ResizeObserver(update).observe(track);
    update();
  }

  /* ---------- Lightbox (<dialog>) สำหรับหน้า gallery ---------- */
  const lightbox = (() => {
    let dialog, image, caption, counter, items = [], at = 0, pointerStart;
    const show = n => {
      at = (n + items.length) % items.length;
      image.src = items[at].src;
      image.alt = caption.textContent = pick(items[at].alt);
      counter.textContent = `${at + 1} / ${items.length}`;
    };
    const build = () => {
      dialog = document.createElement("dialog");
      dialog.className = "lightbox";
      dialog.setAttribute("data-i18n-label", "gal.title");
      dialog.innerHTML = `
        <button type="button" class="lightbox__btn lightbox__close" data-act="close" data-i18n-label="lb.close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
        <button type="button" class="lightbox__btn lightbox__prev" data-act="-1" data-i18n-label="lb.prev"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
        <button type="button" class="lightbox__btn lightbox__next" data-act="1" data-i18n-label="lb.next"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
        <figure><img alt=""><figcaption><span class="lightbox__caption"></span><span class="lightbox__counter" aria-live="polite"></span></figcaption></figure>`;
      image = dialog.querySelector("img");
      caption = dialog.querySelector(".lightbox__caption");
      counter = dialog.querySelector(".lightbox__counter");
      dialog.addEventListener("click", e => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (act === "close" || e.target === dialog) dialog.close();
        else if (act) show(at + Number(act));
      });
      dialog.addEventListener("keydown", e => {
        if (e.key === "Escape") dialog.close();
        if (e.key === "ArrowLeft") { e.preventDefault(); show(at - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); show(at + 1); }
      });
      dialog.addEventListener("pointerdown", e => {
        if (e.pointerType === "touch") pointerStart = { x: e.clientX, y: e.clientY };
      });
      dialog.addEventListener("pointerup", e => {
        if (!pointerStart || e.pointerType !== "touch") return;
        const dx = e.clientX - pointerStart.x;
        const dy = e.clientY - pointerStart.y;
        pointerStart = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) show(at + (dx < 0 ? 1 : -1));
      });
      document.body.append(dialog);
      i18n.apply();
    };
    return { open(list, n) { if (!dialog) build(); items = list; show(n); dialog.showModal(); } };
  })();

  const RENDER = {
    contact: el => {
      const rows = [
        `<li>${esc(pick(SITE.address))}</li>`,
        `<li><a href="${LINKS.tel}">${esc(pick(SITE.phone.label))}</a></li>`,
        `<li>LINE <a href="${esc(LINKS.lineChat())}" ${ext}>${esc(SITE.line)}</a></li>`,
        `<li>WhatsApp <a href="${LINKS.whatsapp}" ${ext}>${esc(SITE.whatsapp)}</a></li>`,
        SITE.facebook && `<li><a href="${esc(SITE.facebook)}" ${ext}>Facebook</a></li>`,
      ];
      el.innerHTML = rows.filter(Boolean).join("");
    },
    address: el => (el.textContent = pick(SITE.address)),
    ota: el => {
      const items = SITE.ota.filter(o => o.url);
      el.hidden = !items.length;
      el.innerHTML = items.length
        ? `<span>${t("rooms.ota")}</span>${items.map(o => `<a href="${esc(o.url)}" ${ext}>${esc(o.name)}</a>`).join("")}` : "";
    },
    highlights: el => {
      el.innerHTML = HIGHLIGHTS.map(h =>
        `<li>${icon(h.icon, "feature-icon")}<h3>${esc(pick(h.title))}</h3><p>${esc(pick(h.text))}</p></li>`).join("");
    },
    promotions: el => {
      const section = el.closest("section");
      const promotions = PROMOTIONS.filter(p => !p.endsAt || new Date(`${p.endsAt}T23:59:59+07:00`) >= new Date());
      if (section) section.hidden = !promotions.length;
      if (!promotions.length) { el.replaceChildren(); return; }
      const slides = promotions.map(p => {
        const picture = photo(p.image, pick(p.alt));
        const imageContent = p.url
          ? `<a class="slide__poster" href="${esc(p.url)}" ${ext}>${picture}</a>`
          : `<div class="slide__poster">${picture}</div>`;
        return `<li class="slide"><article class="slide__card">${imageContent}<a class="slide__cta" href="${esc(LINKS.lineChat(t("promo.ask")))}" ${ext}><i class="fa-brands fa-line" aria-hidden="true"></i><span>${t("promo.ask")}</span></a></article></li>`;
      }).join("");
      el.innerHTML = `
        <div class="slider" role="region" aria-roledescription="carousel" aria-label="${esc(t("promo.title"))}">
          <ul class="slider__track" tabindex="0">${slides}</ul>
          <button type="button" class="slider__btn slider__btn--prev" data-dir="-1" aria-label="${esc(t("promo.prev"))}"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
          <button type="button" class="slider__btn slider__btn--next" data-dir="1" aria-label="${esc(t("promo.next"))}"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
          <div class="slider__dots" role="group" aria-label="${esc(t("promo.nav"))}"></div>
        </div>`;
      wireSlider(el.firstElementChild);
    },
    facilities: el => {
      el.innerHTML = FACILITIES.slice(0, Number(el.dataset.limit) || undefined).map(f =>
        `<li>${icon(f.icon, "feature-icon")}<h3>${esc(pick(f.name))}</h3>${f.desc ? `<p>${esc(pick(f.desc))}</p>` : ""}</li>`).join("");
    },
    inroom: el => {
      el.innerHTML = IN_ROOM.map(g => `
        <div class="amenity-group"><h3>${esc(pick(g.title))}</h3>
          <ul class="amenities">${g.items.map(i => `<li>${icon(i.icon, "amenity-icon")}<span>${esc(pick(i))}</span></li>`).join("")}</ul>
        </div>`).join("");
    },
    tuktuk: el => {
      el.innerHTML = `<div><h2>${t("tk.title")}</h2><p>${t("tk.text")}</p></div>
        <div><ul class="hours">${TUKTUK_HOURS.map(h => `<li><span>${esc(pick(h.days))}</span><strong>${esc(h.time)}</strong></li>`).join("")}</ul>
        <a class="btn btn--chat" data-line-cta target="_blank" rel="noopener">${t("tk.contact")}</a></div>`;
    },
    organic: el => {
      el.classList.add("organic-section");
      el.innerHTML = `${photo(ORGANIC.image, t("org.alt"))}<div><h2>${t("org.title")}</h2><p>${t("org.text")}</p></div>`;
    },
    nearby: el => (el.innerHTML = NEARBY.map(n => `<li>${esc(pick(n))}</li>`).join("")),
    map: el => {
      el.innerHTML = `<iframe class="map" src="${esc(LINKS.mapEmbed)}" title="${esc(t("loc.map"))}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
    },
    branches: el => {
      el.innerHTML = BRANCHES.map(b => {
        const body = `${b.image ? photo(b.image, pick(b.name)) : ""}<div class="branch__body"><h3>${esc(pick(b.name))}</h3><p>${esc(pick(b.note))}</p></div>`;
        return b.url ? `<a class="branch" href="${esc(b.url)}" ${ext}>${body}</a>` : `<div class="branch">${body}</div>`;
      }).join("");
    },
    policies: el => {
      el.innerHTML = POLICIES.map(p =>
        `<div class="policy"><h3>${esc(pick(p.title))}</h3><ul>${p.items.map(i => `<li>${esc(pick(i)).replace(/(?:\d[\d,]*\s?(?:บาท|ริงกิต)|(?:THB|MYR)\s?\d[\d,]*)/g, "<strong>$&</strong>")}</li>`).join("")}</ul></div>`).join("");
    },
    /* data-limit="8" = แสดงตัวอย่างบนหน้าแรก (ไม่มีแท็บ/lightbox); ไม่ใส่ = หน้า gallery เต็ม */
    gallery: el => {
      const limit = Number(el.dataset.limit);
      const preview = limit > 0;
      const active = el.dataset.active || "all";
      const list = preview ? GALLERY.items.slice(0, limit) : GALLERY.items.filter(i => active === "all" || i.cat === active);
      const tabs = [{ id: "all", label: t("gal.all") }, ...GALLERY.categories.map(c => ({ id: c.id, label: pick(c.label) }))];
      const cell = (item, n) => {
        const img = photo(item.src, pick(item.alt));
        return preview ? img : `<button type="button" class="gallery-item" data-i="${n}" aria-label="${esc(pick(item.alt))}"><figure>${img}<figcaption>${esc(pick(item.alt))}</figcaption></figure></button>`;
      };
      el.innerHTML = `
        ${preview ? "" : `<div class="tabs">${tabs.map(tab => `<button type="button" data-filter="${tab.id}" aria-pressed="${tab.id === active}">${esc(tab.label)}</button>`).join("")}</div>`}
        <div class="gallery-grid">${list.map(cell).join("")}</div>`;
      el._list = list;
      if (preview || el.dataset.bound) return;
      el.dataset.bound = "1";
      el.addEventListener("click", e => {
        const tab = e.target.closest("[data-filter]");
        const item = e.target.closest("[data-i]");
        if (tab) {
          const filter = tab.dataset.filter;
          el.dataset.active = filter;
          RENDER.gallery(el);
          [...el.querySelectorAll("[data-filter]")].find(button => button.dataset.filter === filter)?.focus();
        }
        else if (item) lightbox.open(el._list, Number(item.dataset.i));
      });
    },
  };

  function render() {
    document.querySelectorAll("[data-render]").forEach(el => RENDER[el.dataset.render]?.(el));
    document.querySelectorAll("[data-line-cta]").forEach(a => (a.href = LINKS.lineChat(t("form.intro"))));
    document.querySelectorAll("[data-map-link]").forEach(a => (a.href = LINKS.map));
  }
  render();
  document.addEventListener("langchange", render);

  /* ฟอร์มทั้งหมด (data-line-form): รวมค่าที่กรอกเป็นข้อความ แล้วเปิดแชท LINE OA — ไม่ต้องมี backend */
  document.addEventListener("submit", e => {
    const form = e.target.closest?.("[data-line-form]");
    if (!form) return;
    e.preventDefault();
    const lines = [...new FormData(form)]
      .filter(([, value]) => String(value).trim())
      .map(([name, value]) => `${form.elements[name].labels?.[0]?.textContent ?? name}: ${value}`);
    window.open(LINKS.lineChat([t("form.intro"), ...lines].join("\n")), "_blank", "noopener");
  });

  /* วันที่ขั้นต่ำของฟอร์มสอบถาม (เวลาไทย, เช็กเอาต์ต้องหลังเช็กอินอย่างน้อย 1 วัน) */
  const ymd = d => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok" }).format(d);
  const addDays = (iso, n) => {
    const d = new Date(`${iso}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  };
  const checkIn = document.getElementById("in"), checkOut = document.getElementById("out");
  if (checkIn && checkOut) {
    checkIn.min = ymd(new Date());
    checkOut.min = addDays(checkIn.min, 1);
    checkIn.addEventListener("change", () => {
      checkOut.min = addDays(checkIn.value || checkIn.min, 1);
      if (checkOut.value && checkOut.value < checkOut.min) checkOut.value = checkOut.min;
    });
  }

  /* Structured data (Hotel) สำหรับ Google */
  if (/^https?:$/.test(location.protocol)) {
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "Hotel", name: SITE.name, url: location.origin,
      telephone: SITE.phone.tel.split(",")[0],
      address: { "@type": "PostalAddress", streetAddress: SITE.address.en, addressCountry: "TH" },
    });
    document.head.append(ld);
  }
})();
