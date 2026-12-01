/* Room data and rendering shared by home, rooms and room-detail pages. */
const AMENITIES = {
  minibar: { th: "มินิบาร์ฟรี", en: "Complimentary minibar", icon: "fa-solid fa-mug-hot" },
  kettle: { th: "กาต้มน้ำร้อน", en: "Electric kettle", icon: "fa-solid fa-mug-saucer" },
  iron: { th: "เตารีดและที่รองรีด", en: "Iron and ironing board", icon: "fa-solid fa-shirt" },
  safe: { th: "ตู้เซฟ", en: "In-room safe", icon: "fa-solid fa-lock" },
  heater: { th: "เครื่องทำน้ำอุ่น", en: "Hot-water shower", icon: "fa-solid fa-shower" },
  charger: { th: "อุปกรณ์ชาร์จโทรศัพท์", en: "Phone charging device", icon: "fa-solid fa-plug" },
  dryer: { th: "ไดร์เป่าผม", en: "Hair dryer", icon: "fa-solid fa-wind" },
  dyson: { th: "ไดร์เป่าผม Dyson", en: "Dyson hair dryer", icon: "fa-solid fa-wind" },
  tv: { th: "สมาร์ททีวี 55 นิ้ว รองรับ Netflix", en: '55-inch Smart TV with Netflix', icon: "fa-solid fa-tv" },
  toiletries: { th: "ของใช้ในห้องพัก เสื้อคลุมอาบน้ำ และรองเท้าแตะ", en: "Toiletries, bathrobe and slippers", icon: "fa-solid fa-bath" },
  coffee: { th: "ชุดกาแฟแคปซูลฟรี", en: "Complimentary capsule coffee", icon: "fa-solid fa-mug-hot" },
};

const ROOM_AMENITIES = {
  standard: ["minibar", "kettle", "iron", "safe", "heater", "charger", "dryer", "tv", "toiletries"],
  premium: ["minibar", "kettle", "iron", "safe", "heater", "charger", "dyson", "tv", "toiletries", "coffee"],
};

const ROOMS = [
  { id: "superior-twin", size: 24, name: { th: "ซูพีเรีย ทวิน", en: "Superior Twin" }, guests: 2, price: 1290,
    description: { th: "ห้องพักขนาด 24 ตร.ม. พร้อมเตียงเดี่ยว 2 เตียง", en: "A 24 m² room with two single beds." },
    beds: { th: "เตียงเดี่ยว 2 เตียง (3.5 ฟุต)", en: "2 single beds (3.5 ft)" },
    images: ["assets/images/superiortwin.jpg", "assets/images/superiortwin2.jpg", "assets/images/superiortwin3.jpg"], amenities: ROOM_AMENITIES.standard },
  { id: "superior-king", size: 24, name: { th: "ซูพีเรีย คิง", en: "Superior King" }, guests: 2, price: 1290,
    description: { th: "ห้องพักขนาด 24 ตร.ม. พร้อมเตียงคิงไซซ์", en: "A 24 m² room with a king bed." },
    beds: { th: "เตียงเดี่ยว 1 เตียง (6 ฟุต)", en: "1 king bed (6 ft)" },
    images: ["assets/images/superiorking.jpg", "assets/images/superiorking2.jpg", "assets/images/superiorking4.jpg"], amenities: ROOM_AMENITIES.standard },
  { id: "business", size: 26, name: { th: "บิสซิเนส", en: "Business" }, guests: 2, price: 1690,
    description: { th: "ห้องพักขนาด 26 ตร.ม. พร้อมเตียงคิงไซซ์", en: "A 26 m² room with a king bed." },
    beds: { th: "เตียงเดี่ยว 1 เตียง (6 ฟุต)", en: "1 king bed (6 ft)" },
    images: ["assets/images/business.jpg", "assets/images/business4.jpg", "assets/images/business5.jpg"], amenities: ROOM_AMENITIES.premium },
  { id: "triple", size: 26, name: { th: "ทริปเปิล", en: "Triple" }, guests: 3, price: 1590,
    description: { th: "ห้องพักขนาด 26 ตร.ม. พักได้ 3 ท่าน พร้อมเตียงคิงไซซ์และเตียงเดี่ยว", en: "A 26 m² room for three guests, with a king bed and a single bed." },
    beds: { th: "เตียงเดี่ยว 1 เตียง (6 ฟุต) และเตียงเดี่ยว 1 เตียง (3.5 ฟุต)", en: "1 king bed (6 ft) and 1 single bed (3.5 ft)" },
    images: ["assets/images/triple.jpg", "assets/images/triple2.jpg", "assets/images/triple3.jpg"], amenities: ROOM_AMENITIES.premium },
  { id: "deluxe", size: 28, name: { th: "ดีลักซ์", en: "Deluxe" }, guests: 2, price: 1890,
    description: { th: "ห้องพักขนาด 28 ตร.ม. พร้อมเตียงคิงไซซ์", en: "A 28 m² room with a king bed." },
    beds: { th: "เตียงเดี่ยว 1 เตียง (6 ฟุต)", en: "1 king bed (6 ft)" },
    images: ["assets/images/deluxe.jpg", "assets/images/deluxe2.jpg", "assets/images/deluxe3.jpg"], amenities: ROOM_AMENITIES.premium },
];

(() => {
  const { t, pick } = i18n;
  const money = amount => `฿${Number(amount).toLocaleString()}`;
  const roomName = room => pick(room.name);
  const image = (src, alt) => src
    ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`
    : `<div class="ph" role="img" aria-label="${esc(alt)}"></div>`;
  const facts = room => `<div class="meta"><span>${room.size} ${t("common.sqm")}</span><span>${esc(pick(room.beds))}</span><span>${room.guests} ${t("common.guests")}</span></div>`;
  const price = room => room.price > 0
    ? `<p class="price"><small>${t("rooms.from")}</small> ${money(room.price)} <small>/ ${t("common.night")}</small></p>`
    : `<p class="price price--ask">${t("rooms.askPrice")}</p>`;
  const card = room => `<a class="room-card" href="room-detail.html?id=${esc(room.id)}"><div class="media">${image(room.images[0], roomName(room))}</div><h3>${esc(roomName(room))}</h3>${facts(room)}${price(room)}<span class="room-card__cta">${t("rooms.details")} <span aria-hidden="true">→</span></span></a>`;
  const amenityList = ids => ids.map(id => {
    const amenity = AMENITIES[id];
    return amenity ? `<li>${icon(amenity.icon, "amenity-icon")}<span>${esc(pick(amenity))}</span></li>` : "";
  }).join("");

  function renderDetail(box) {
    const roomId = new URLSearchParams(location.search).get("id");
    const room = ROOMS.find(item => item.id === roomId) || ROOMS[0];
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
    box.innerHTML = `<div class="detail"><aside class="booking-box"><h2>${esc(name)}</h2>${price(room)}${facts(room)}<a class="btn btn--chat" href="${esc(inquiry)}" target="_blank" rel="noopener">${t("rooms.inquire")}</a></aside><div class="detail__content"><div class="gallery">${room.images.map(src => image(src, name)).join("")}</div><p>${esc(pick(room.description))}</p><h3>${t("common.amenities")}</h3><ul class="amenities">${amenityList(room.amenities)}</ul></div></div>`;
  }

  function render() {
    document.querySelectorAll("[data-rooms]").forEach(el => {
      const limit = Number(el.dataset.limit);
      el.innerHTML = (limit > 0 ? ROOMS.slice(0, limit) : ROOMS).map(card).join("");
    });
    const detail = document.getElementById("room-detail");
    if (detail) renderDetail(detail);
  }
  render();
  document.addEventListener("langchange", render);
})();
