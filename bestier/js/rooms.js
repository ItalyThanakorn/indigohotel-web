/* Room data and rendering shared by home, rooms and room-detail pages. */
const ROOMS = [
  { id: "superior-twin", size: 24, name: { th: "ซูพีเรีย ทวิน", en: "Superior Twin" }, guests: 2,
    description: { th: "ห้องพักขนาด 24 ตร.ม. พร้อมเตียงเดี่ยว 2 เตียง", en: "A 24 m² room with two single beds." },
    beds: { th: "เตียงเดี่ยว 2 เตียง (3.5 ฟุต)", en: "2 single beds (3.5 ft)" },
    images: ["assets/images/superiortwin.jpg", "assets/images/superiortwin2.jpg", "assets/images/superiortwin3.jpg"] },
  { id: "superior-king", size: 24, name: { th: "ซูพีเรีย คิง", en: "Superior King" }, guests: 2,
    description: { th: "ห้องพักขนาด 24 ตร.ม. พร้อมเตียงคิงไซซ์", en: "A 24 m² room with a king bed." },
    beds: { th: "เตียงเดี่ยว 1 เตียง (6 ฟุต)", en: "1 king bed (6 ft)" },
    images: ["assets/images/superiorking.jpg", "assets/images/superiorking2.jpg", "assets/images/superiorking4.jpg"] },
  { id: "business", size: 26, name: { th: "บิสซิเนส", en: "Business" }, guests: 2,
    description: { th: "ห้องพักขนาด 26 ตร.ม. พร้อมเตียงคิงไซซ์", en: "A 26 m² room with a king bed." },
    beds: { th: "เตียงเดี่ยว 1 เตียง (6 ฟุต)", en: "1 king bed (6 ft)" },
    images: ["assets/images/business.jpg", "assets/images/business4.jpg", "assets/images/business5.jpg"] },
  { id: "triple", size: 26, name: { th: "ทริปเปิล", en: "Triple" }, guests: 3,
    description: { th: "ห้องพักขนาด 26 ตร.ม. พักได้ 3 ท่าน พร้อมเตียงคิงไซซ์และเตียงเดี่ยว", en: "A 26 m² room for three guests, with a king bed and a single bed." },
    beds: { th: "เตียงเดี่ยว 1 เตียง (6 ฟุต) และเตียงเดี่ยว 1 เตียง (3.5 ฟุต)", en: "1 king bed (6 ft) and 1 single bed (3.5 ft)" },
    images: ["assets/images/triple.jpg", "assets/images/triple2.jpg", "assets/images/triple3.jpg"] },
  { id: "deluxe", size: 28, name: { th: "ดีลักซ์", en: "Deluxe" }, guests: 2,
    description: { th: "ห้องพักขนาด 28 ตร.ม. พร้อมเตียงคิงไซซ์", en: "A 28 m² room with a king bed." },
    beds: { th: "เตียงเดี่ยว 1 เตียง (6 ฟุต)", en: "1 king bed (6 ft)" },
    images: ["assets/images/deluxe.jpg", "assets/images/deluxe2.jpg", "assets/images/deluxe3.jpg"] },
];

(() => {
  const { t, pick } = i18n;
  const money = amount => `฿${Number(amount).toLocaleString()}`;
  const roomName = room => pick(room.name);
  const image = (src, alt) => src
    ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`
    : `<div class="ph" role="img" aria-label="${esc(alt)}"></div>`;
  const facts = room => `<div class="meta"><span>${room.size} ${t("common.sqm")}</span><span>${esc(pick(room.beds))}</span><span>${room.guests} ${t("common.guests")}</span></div>`;
  const price = (room, detailed = false) => {
    const rates = ROOM_PRICING.rates[room.id];
    if (!rates) return `<p class="room-price room-price--ask">${t("rooms.askPrice")}</p>`;
    const hasPromotion = Number.isFinite(rates.weekdays) && Number.isFinite(rates.weekends);
    const regular = hasPromotion
      ? `<div class="room-price__regular"><span>${esc(pick(ROOM_PRICING.labels.regular))}</span><del>${money(rates.regular)}</del></div>`
      : "";
    const rows = hasPromotion
      ? [
          [ROOM_PRICING.labels.weekdays, rates.weekdays],
          [ROOM_PRICING.labels.weekends, rates.weekends],
        ].map(([label, amount]) => `<div class="room-price__row"><span>${esc(pick(label))}</span><strong>${money(amount)} <small>${esc(pick(ROOM_PRICING.labels.perNight))}</small></strong></div>`).join("")
      : `<div class="room-price__row"><span>${esc(pick(ROOM_PRICING.labels.everyDayRegular))}</span><strong>${money(rates.regular)} <small>${esc(pick(ROOM_PRICING.labels.perNight))}</small></strong></div>`;
    const notes = detailed
      ? `<div class="room-price__notes"><p>${esc(pick(ROOM_PRICING.notes.noBreakfast))}</p>${hasPromotion ? `<p>${esc(pick(ROOM_PRICING.notes.promotionExclusions))}</p>` : ""}</div>`
      : "";
    return `<div class="room-price${detailed ? " room-price--detail" : ""}">${regular}<div class="room-price__rows">${rows}</div>${notes}</div>`;
  };
  const renderPriceNotes = el => {
    el.innerHTML = `<p>${esc(pick(ROOM_PRICING.notes.noBreakfast))}</p><p>${esc(pick(ROOM_PRICING.notes.promotionExclusions))}</p>`;
  };
  const card = room => `<a class="room-card" href="room-detail.html?id=${esc(room.id)}"><div class="media">${image(room.images[0], roomName(room))}</div><h3>${esc(roomName(room))}</h3>${facts(room)}${price(room)}<span class="room-card__cta">${t("rooms.details")} <span aria-hidden="true">→</span></span></a>`;
  const amenityList = room => IN_ROOM
    .filter(group => !group.roomIds || group.roomIds.includes(room.id))
    .flatMap(group => group.items)
    .map(item => `<li>${icon(item.icon, "amenity-icon")}<span>${esc(pick(item))}</span></li>`)
    .join("");

  function renderDetail(box) {
    const roomId = new URLSearchParams(location.search).get("id");
    const room = ROOMS.find(item => item.id === roomId);
    if (!room) {
      const message = t("rooms.notFound");
      document.title = `${message} | ${SITE.name} Hotel Hat Yai`;
      document.querySelector('meta[name="description"]')?.setAttribute("content", message);
      document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
      document.querySelector('meta[property="og:description"]')?.setAttribute("content", message);
      document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", document.title);
      document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", message);
      document.querySelector("[data-room-title]").textContent = message;
      box.innerHTML = `<p>${esc(t("rooms.notFound.text"))} <a class="btn btn--line" href="rooms.html">${esc(t("rooms.title"))}</a></p>`;
      return;
    }
    const name = roomName(room);
    const description = `${SITE.name} ${name}: ${pick(room.description)} ${pick(room.beds)}`;
    const inquiry = LINKS.lineChat(`${t("form.intro")}\n${t("form.room")}: ${name}`);
    document.title = `${name} | ${SITE.name} Hotel Hat Yai`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const canonicalUrl = new URL("/bestier/room-detail.html", "https://indigohatyai.com");
      canonicalUrl.searchParams.set("id", room.id);
      canonical.href = canonicalUrl.href;
      document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl.href);
    }
    document.querySelectorAll("[data-room-title]").forEach(el => el.textContent = name);
    box.innerHTML = `<div class="detail"><aside class="booking-box"><h2>${esc(name)}</h2>${price(room, true)}${facts(room)}<a class="btn btn--chat" href="${esc(inquiry)}" target="_blank" rel="noopener">${t("rooms.inquire")}</a></aside><div class="detail__content"><div class="gallery">${room.images.map(src => image(src, name)).join("")}</div><p>${esc(pick(room.description))}</p><h3>${t("common.amenities")}</h3><ul class="amenities">${amenityList(room)}</ul></div></div>`;
  }

  function render() {
    document.querySelectorAll("[data-rooms]").forEach(el => {
      const limit = Number(el.dataset.limit);
      el.innerHTML = (limit > 0 ? ROOMS.slice(0, limit) : ROOMS).map(card).join("");
    });
    document.querySelectorAll("[data-room-price-note]").forEach(renderPriceNotes);
    const detail = document.getElementById("room-detail");
    if (detail) renderDetail(detail);
  }
  render();
  document.addEventListener("langchange", render);
})();
