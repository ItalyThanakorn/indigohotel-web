/* สลับภาษา TH / EN
   - ข้อความคงที่: ใส่ data-i18n="key" ที่ element แล้วเพิ่ม key ใน DICT
   - data-i18n-label → aria-label,  data-i18n-alt → alt
   - ข้อมูลหลายภาษาใน config.js/rooms.js ใช้ i18n.pick({ th, en })
   - เพิ่มภาษาใหม่: เพิ่ม object ใน DICT + ปุ่มใน navigation.js */
(() => {
  const DICT = {
    th: {
      "nav.home": "หน้าแรก", "nav.rooms": "ห้องพัก", "nav.facilities": "สิ่งอำนวยความสะดวก", "nav.contact": "ติดต่อเรา",
      "cta.book": "จองผ่าน LINE", "cta.rooms": "ดูห้องพัก",
      "hero.title": "โรงแรม\nIndigo Hatyai Hotel 4",
      "hero.text": "โรงแรมใจกลางหาดใหญ่ ใกล้โรงเรียนหาดใหญ่วิทยาลัย พร้อมห้องพักที่ตกแต่งอย่างสวยงาม จองตรงกับโรงแรมผ่าน LINE",
      "book.in": "วันเช็กอิน", "book.out": "วันเช็กเอาต์", "book.rooms": "จำนวนห้องพัก", "book.guests": "จำนวนผู้เข้าพัก", "book.contact": "เบอร์โทรศัพท์ / LINE ID", "book.search": "สอบถามห้องว่างทาง LINE",
      "form.intro": "สวัสดีครับ/ค่ะ สนใจสอบถามห้องพัก Indigo Hatyai Hotel 4", "form.room": "ประเภทห้อง",
      "about.title": "เกี่ยวกับ Indigo Hatyai Hotel 4", "about.alt": "พื้นที่ส่วนกลางของโรงแรม Indigo Hatyai Hotel 4",
      "about.p1": "Indigo Hatyai Hotel 4 ตั้งอยู่ใจกลางหาดใหญ่ ด้านหลังธนาคารแห่งประเทศไทย และใกล้โรงเรียนหาดใหญ่วิทยาลัย มีห้องพัก 40 ห้อง แบ่งเป็น 5 ประเภท ตกแต่งอย่างทันสมัยและมีสไตล์",
      "about.p2": "จองห้องพักโดยตรงกับโรงแรมผ่าน LINE, WhatsApp หรือ Facebook เพื่อสอบถามราคาและโปรโมชัน",
      "rooms.title": "ห้องพักของเรา", "rooms.from": "เริ่มต้น", "rooms.askPrice": "สอบถามราคาและโปรโมชันผ่าน LINE",
      "rooms.ota": "จองผ่านตัวแทน", "rooms.inquire": "สอบถามห้องนี้ผ่าน LINE", "rooms.details": "ดูรายละเอียดห้องพัก",
      "rooms.stylesAvailable": "เลือกได้ 2 สไตล์", "rooms.chooseStyle": "เลือกสไตล์การตกแต่ง", "rooms.style": "สไตล์",
      "loc.title": "ทำเลที่ตั้ง", "loc.open": "เปิดใน Google Maps", "loc.map": "แผนที่โรงแรม Indigo Hatyai Hotel 4",
      "loc.text": "ตั้งอยู่ใจกลางหาดใหญ่ เดินทางสะดวก ใกล้ร้านอาหารและสถานที่สำคัญ",
      "fac.title": "สิ่งอำนวยความสะดวก", "fac.more": "ดูทั้งหมด",
      "gal.title": "ภาพบรรยากาศโรงแรม", "gal.all": "ทั้งหมด",
      "br.title": "สาขาในเครือ",
      "cta.title": "จองห้องพักโดยตรงกับโรงแรม", "cta.text": "ติดต่อเราทาง LINE เพื่อสอบถามห้องว่าง ราคา และโปรโมชัน",
      "common.guests": "ท่าน", "common.night": "คืน", "common.back": "กลับไปดูห้องพัก", "common.amenities": "สิ่งอำนวยความสะดวกในห้อง", "common.skip": "ข้ามไปยังเนื้อหา",
      "quick.label": "ติดต่อด่วน", "quick.line": "LINE", "quick.call": "โทร", "quick.wa": "WhatsApp", "quick.fb": "Facebook",
      "contact.title": "ติดต่อเรา", "contact.official": "ติดต่อหรือจองห้องพักผ่านช่องทางทางการของโรงแรม เพื่อความปลอดภัย",
      "contact.name": "ชื่อ-นามสกุล", "contact.phone": "เบอร์โทรศัพท์ / LINE ID", "contact.message": "ข้อความ", "contact.send": "ส่งข้อความผ่าน LINE",
      "policy.title": "ข้อมูลและเงื่อนไขการเข้าพัก", "footer.contact": "ติดต่อ", "footer.rights": "สงวนลิขสิทธิ์",
      "nav.gallery": "แกลเลอรี", "promo.title": "โปรโมชัน", "promo.prev": "ก่อนหน้า", "promo.ask": "สอบถามโปรโมชันทาง LINE", "promo.nav": "เลือกโปรโมชัน", "promo.slide": "โปรโมชัน",
      "promo.next": "ถัดไป", "common.sqm": "ตร.ม.", "gal.viewAll": "ดูแกลเลอรีทั้งหมด",
      "promo.ends": "หมดเขต", "nav.main": "เมนูหลัก", "nav.language": "เลือกภาษา", "nav.menu": "เปิดเมนู",
      "rooms.notFound": "ไม่พบห้องพัก", "rooms.notFound.text": "ไม่พบประเภทห้องพักที่เลือก กรุณากลับไปดูห้องพักทั้งหมด",
      "line.copy.title": "คัดลอกข้อความเพื่อส่งทาง LINE", "line.copy.instructions": "LINE เปิดหน้า QR บนคอมพิวเตอร์แล้ว คัดลอกข้อความนี้และส่งในแชท LINE หลังสแกน QR",
      "line.copy.label": "ข้อความสอบถาม", "line.copy.button": "คัดลอกข้อความ", "line.copy.copied": "คัดลอกข้อความแล้ว",
      "line.copy.manual": "เลือกข้อความไว้แล้ว กรุณาคัดลอกด้วยตนเอง",
      "lb.close": "ปิด", "lb.prev": "ภาพก่อนหน้า", "lb.next": "ภาพถัดไป",
      "fac.inroom": "สิ่งอำนวยความสะดวกภายในห้องพัก", "tk.title": "รถตุ๊กตุ๊กฟรี", "tk.text": "ให้บริการฟรีในระยะ 1 กิโลเมตร เช่น 7-Eleven คาเฟ่ และร้านอาหารใกล้โรงแรม", "tk.contact": "ติดต่อเรียกรถตุ๊กตุ๊ก",
    },
    en: {
      "nav.home": "Home", "nav.rooms": "Rooms", "nav.facilities": "Facilities", "nav.contact": "Contact",
      "cta.book": "Book via LINE", "cta.rooms": "View rooms",
      "hero.title": "Welcome to\nINDIGO HATYAI HOTEL 4",
      "hero.text": "A stylish hotel in central Hat Yai, near Hatyai Wittayalai School. Contact us on LINE to book directly.",
      "book.in": "Check-in date", "book.out": "Check-out date", "book.rooms": "Number of rooms", "book.guests": "Guests", "book.contact": "Phone number / LINE ID", "book.search": "Check availability on LINE",
      "form.intro": "Hello, I'm interested in booking a room at Indigo Hatyai Hotel 4.", "form.room": "Room type",
      "about.title": "About Indigo Hatyai Hotel 4", "about.alt": "Common area at Indigo Hatyai Hotel 4",
      "about.p1": "Indigo Hatyai Hotel 4 is in central Hat Yai, behind the Bank of Thailand and near Hatyai Wittayalai School. The hotel has 40 rooms across five room types, with modern interiors.",
      "about.p2": "Book directly with the hotel through LINE, WhatsApp or Facebook to ask about rates and promotions.",
      "rooms.title": "Our rooms", "rooms.from": "From", "rooms.askPrice": "Ask about rates and promotions on LINE",
      "rooms.ota": "Also available on", "rooms.inquire": "Enquire about this room on LINE", "rooms.details": "View room details",
      "rooms.stylesAvailable": "Choose from 2 styles", "rooms.chooseStyle": "Choose an interior style", "rooms.style": "Style",
      "loc.title": "Location", "loc.open": "Open in Google Maps", "loc.map": "Map of Indigo Hatyai Hotel 4",
      "loc.text": "Conveniently located in central Hat Yai, close to restaurants and local attractions.",
      "fac.title": "Facilities", "fac.more": "View all",
      "gal.title": "Hotel Gallery", "gal.all": "All",
      "br.title": "Our other branches",
      "cta.title": "Book directly with the hotel", "cta.text": "Contact us on LINE to check room availability, rates and promotions.",
      "common.guests": "guests", "common.night": "night", "common.back": "View rooms", "common.amenities": "Room amenities", "common.skip": "Skip to content",
      "quick.label": "Quick contact", "quick.line": "LINE", "quick.call": "Call", "quick.wa": "WhatsApp", "quick.fb": "Facebook",
      "contact.title": "Contact us", "contact.official": "For your safety, please contact or book through the hotel’s official channels.",
      "contact.name": "Full name", "contact.phone": "Phone number / LINE ID", "contact.message": "Message", "contact.send": "Send via LINE",
      "policy.title": "Guest information & policies", "footer.contact": "Contact", "footer.rights": "All rights reserved.",
      "nav.gallery": "Gallery", "promo.title": "Promotions", "promo.prev": "Previous", "promo.ask": "Ask about this offer", "promo.nav": "Choose a promotion", "promo.slide": "Promotion",
      "promo.next": "Next", "common.sqm": "m²", "gal.viewAll": "View full gallery",
      "promo.ends": "Ends", "nav.main": "Main navigation", "nav.language": "Choose language", "nav.menu": "Open menu",
      "rooms.notFound": "Room not found", "rooms.notFound.text": "The selected room type could not be found. Please return to all rooms.",
      "line.copy.title": "Copy this message to send on LINE", "line.copy.instructions": "LINE has opened its QR page on your computer. Copy this message and send it in LINE after scanning the QR code.",
      "line.copy.label": "Enquiry message", "line.copy.button": "Copy message", "line.copy.copied": "Message copied",
      "line.copy.manual": "The message is selected. Please copy it manually.",
      "lb.close": "Close", "lb.prev": "Previous photo", "lb.next": "Next photo",
      "fac.inroom": "Room amenities", "tk.title": "Free tuk-tuk", "tk.text": "Complimentary rides within 1 km, including 7-Eleven, cafés and nearby restaurants.", "tk.contact": "Contact us to request a ride",
    },
  };
  const KEY = "hotel-lang";
  let lang = document.documentElement.lang || "th";
  try { lang = localStorage.getItem(KEY) || lang; } catch (e) {}
  if (!DICT[lang]) lang = "th";

  const t = key => DICT[lang][key] ?? DICT.th[key] ?? key;
  const pick = value => (typeof value === "string" ? value : value?.[lang] ?? value?.th ?? "");

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => (el.textContent = t(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-label]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));
    document.querySelectorAll("[data-i18n-alt]").forEach(el => (el.alt = t(el.dataset.i18nAlt)));
    document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("is-active", b.dataset.lang === lang));
  }
  function set(next) {
    if (!DICT[next]) return;
    lang = next;
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent("langchange", { detail: next }));
  }
  document.addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b) set(b.dataset.lang); });
  window.i18n = { t, pick, set, apply, get lang() { return lang; } };
  apply();
})();
