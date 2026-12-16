/* =====================================================================
   ข้อมูลเว็บไซต์ทั้งหมดอยู่ที่ไฟล์นี้ — แก้ที่นี่ที่เดียว ทุกหน้าอัปเดตตาม
   ข้อความ 2 ภาษาเขียนเป็น { th: "...", en: "..." }   (ข้อมูลห้องพักอยู่ที่ rooms.js)
   ===================================================================== */

const SITE = {
  name: "Indigo Hatyai Hotel 4",
  logo: "assets/images/indigo-logo.png", // เว้นว่าง = แสดงชื่อเป็นตัวอักษร
  address: {
    th: "116 ถนนนิพัทธ์สงเคราะห์ 4 ต.หาดใหญ่ อ.หาดใหญ่ จ.สงขลา 90110",
    en: "116 Nipat Songkhro 4 Rd., Hat Yai, Songkhla 90110",
  },
  phone: { label: { th: "074-813-380 ต่อ 4", en: "074-813-380 ext. 4" }, tel: "+6674813380,4" },
  postalAddress: {
    streetAddress: "116 Nipat Songkhro 4 Rd.",
    addressLocality: "Hat Yai",
    addressRegion: "Songkhla",
    postalCode: "90110",
    addressCountry: "TH",
  },
  whatsapp: "+66 92 150 0002",
  line: "@Indigohotel4",      // ชื่อที่แสดงบนเว็บ
  lineId: "@324nksyd",   // LINE OA ID ที่ใช้สร้างลิงก์แชท
  facebook: "https://www.facebook.com/Indigohotel4/",   // เว้นว่าง = ซ่อนปุ่ม
  // แผนที่: ค่าเริ่มต้นค้นหาจากข้อความนี้ — ถ้าต้องการปักหมุดเป๊ะ ให้ใส่ลิงก์ embed จาก Google Maps (แชร์ > ฝังแผนที่) ที่ mapEmbed
  mapQuery: "Bestier",
  mapEmbed: "https://www.google.com/maps?q=Bestier&output=embed",
  ota: [                        // ลิงก์จองผ่านตัวแทน (เว้นว่าง url = ซ่อน)
    { name: "Agoda", url: "" },
    { name: "Booking.com", url: "" },
    { name: "Trip.com", url: "" },
  ],
  branch1: "https://indigohatyai.com/index-hotel.html",  // ลิงก์สาขาเพชรเกษม
  branch2: "https://italythanakorn.github.io/indigohotel-web/indigo2/index.html",  // ลิงก์สาขาเขต 8
  branch3: "",  // ลิงก์สาขาลีการ์เดนส์
  branch4: "https://italythanakorn.github.io/indigohotel-web/indigopoolvilla1/index.html",  // ลิงก์สาขาลีการ์เดนส์
};

const LINKS = {
  isMobile: () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent),
  lineChat: (text = "") => {
    const lineId = encodeURIComponent(SITE.lineId);

    if (LINKS.isMobile()) {
      const base = `https://line.me/R/oaMessage/${lineId}`;

      return text
        ? `${base}/?text=${encodeURIComponent(text)}`
        : base;
    }

    return `https://line.me/R/ti/p/${lineId}`;
  },
  tel: `tel:${SITE.phone.tel}`,
  whatsapp: `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}`,
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`,
  mapEmbed: SITE.mapEmbed || `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`,
};

/* จุดเด่น (แถบใต้ hero) — icon = class ของ Font Awesome */
const HIGHLIGHTS = [
  { icon: "fa-solid fa-location-dot", title: { th: "ใจกลางเมืองหาดใหญ่", en: "Central Hat Yai" },
    text: { th: "ใกล้โรงเรียนหาดใหญ่วิทยาลัย เดินทางสะดวก", en: "Near Hatyai Wittayalai School, with convenient access around town" } },
  { icon: "fa-solid fa-comments", title: { th: "ติดต่อโรงแรมได้สะดวก", en: "Get in touch" },
    text: { th: "สอบถามห้องพักผ่าน LINE, WhatsApp หรือ Facebook", en: "Ask us about rooms via LINE, WhatsApp or Facebook" } },
  { icon: "fa-solid fa-gem", title: { th: "ห้องพักตกแต่งอย่างมีสไตล์", en: "Stylish rooms" },
    text: { th: "ตกแต่งอย่างสวยงาม พร้อมของใช้ในห้องพักครบครัน", en: "Thoughtfully designed, with useful in-room amenities" } },
  { icon: "fa-solid fa-route", title: { th: "รถตุ๊กตุ๊กฟรี", en: "Free tuk-tuk" },
    text: { th: "ให้บริการฟรีในระยะ 1 กิโลเมตร", en: "Free rides within 1 km" } },
];

/* โปรโมชัน (สไลด์) — ต้องระบุ endsAt และ conditions ก่อนแสดงผล
   endsAt: "YYYY-MM-DD", conditions: { th: "...", en: "..." }
   โปรโมชันที่ไม่มีวันสิ้นสุดหรือเงื่อนไขจะไม่แสดง
   image: เว้นว่าง = แสดงกล่องสีแทนรูป   url: ลิงก์เมื่อกดรูป (เช่น โพสต์ Facebook) เว้นว่างได้
   ไม่มีรายการเลย ([]) = ซ่อนส่วนโปรโมชันทั้งส่วน   สัดส่วนรูปปรับที่ --promo-ratio ใน style.css */
const PROMOTIONS = [
  { image: "assets/images/promo-1.jpg", alt: { th: "โปรโมชันห้อง Superior King ราคา 990 บาท", en: "Superior King promotion at THB 990" }, url: "", endsAt: "2026-12-31", conditions: { th: "จองล่วงหน้า 2 วันขึ้นไป", en: "Book at least 2 days in advance" } },
  { image: "assets/images/promo-2.jpg", alt: { th: "โปรโมชันห้อง Business ราคา 1,290 บาท", en: "Business Room promotion at THB 1,290" }, url: "", endsAt: "2026-12-31", conditions: { th: "จองล่วงหน้า 2 วันขึ้นไป", en: "Book at least 2 days in advance" } },
  { image: "assets/images/promo-3.jpg", alt: { th: "โปรโมชันห้อง Superior Twin ราคา 990 บาท", en: "Superior Twin promotion at THB 990" }, url: "", endsAt: "2026-12-31", conditions: { th: "จองล่วงหน้า 2 วันขึ้นไป", en: "Book at least 2 days in advance" } },
];

/* ราคาห้องพัก — แก้ราคาได้ที่นี่; weekday/weekend คือราคาโปรรายวัน, regular คือราคาเต็ม */
const ROOM_PRICING = {
  labels: {
    regular: { th: "ราคาเต็ม", en: "Regular price" },
    weekdays: { th: "จ.–พฤ.", en: "Mon–Thu" },
    weekends: { th: "ศ.–อา.", en: "Fri–Sun" },
    everyDayRegular: { th: "ราคาปกติ · ทุกวัน", en: "Regular price · Every day" },
    perNight: { th: "/ คืน", en: "/ night" },
  },
  notes: {
    noBreakfast: { th: "ไม่รวมอาหารเช้า", en: "Breakfast not included" },
    promotionExclusions: {
      th: "ราคาโปรโมชั่นไม่รวมวันหยุดและวันนักขัตฤกษ์",
      en: "Promotional rates exclude holidays and public holidays",
    },
  },
  rates: {
    "superior-king": { regular: 1290, weekdays: 990, weekends: 1090 },
    "superior-twin": { regular: 1290, weekdays: 990, weekends: 1090 },
    business: { regular: 1690, weekdays: 1400, weekends: 1500 },
    deluxe: { regular: 1890, weekdays: 1500, weekends: 1600 },
    triple: { regular: 1590 },
  },
};

/* บริการและสิ่งอำนวยความสะดวกของโรงแรม — แสดงเป็นตาราง 3 คอลัมน์ (หน้าแรกแสดง 3 รายการแรก) */
const FACILITIES = [
  { icon: "fa-solid fa-route", name: { th: "รถตุ๊กตุ๊กฟรี", en: "Free tuk-tuk" },
    desc: { th: "ให้บริการฟรีในระยะ 1 กิโลเมตร เช่น 7-Eleven คาเฟ่ และร้านอาหารใกล้โรงแรม", en: "Free rides within 1 km to places such as 7-Eleven, cafés and nearby restaurants." } },
  { icon: "fa-solid fa-square-parking", name: { th: "ที่จอดรถ", en: "Parking" },
    desc: { th: "มีที่จอดรถบริเวณโรงแรม", en: "Parking is available at the hotel." } },
  { icon: "fa-solid fa-elevator", name: { th: "ลิฟต์", en: "Lift" },
    desc: { th: "มีลิฟต์สำหรับผู้เข้าพัก", en: "A lift is available for guests." } },
  { icon: "fa-solid fa-champagne-glasses", name: { th: "จัดตกแต่งเตียงวันพิเศษ", en: "Special-occasion bed decoration" },
    desc: { th: "ราคาเริ่มต้น 400 บาท สามารถติดต่อสอบถามผ่าน LINE", en: "From THB 400. Contact us on LINE for details." } },
];

/* สิ่งอำนวยความสะดวกในห้องพัก (หน้า facilities) — แบ่งเป็นกลุ่ม แต่ละรายการมีไอคอน Font Awesome */
const IN_ROOM = [
  { title: { th: "ทุกห้องมี", en: "Every room has" }, items: [
    { icon: "fa-solid fa-martini-glass", th: "มินิบาร์ฟรี", en: "Free minibar" },
    { icon: "fa-solid fa-mug-hot", th: "กาต้มน้ำร้อน", en: "Kettle" },
    { icon: "fa-solid fa-shirt", th: "เตารีดและที่รองรีด", en: "Iron and ironing board" },
    { icon: "fa-solid fa-vault", th: "ตู้เซฟ", en: "In-room safe" },
    { icon: "fa-solid fa-shower", th: "เครื่องทำน้ำอุ่น", en: "Shower water heater" },
    { icon: "fa-solid fa-plug", th: "อุปกรณ์ชาร์จโทรศัพท์", en: "Digital phone charger" },
    { icon: "fa-solid fa-tv", th: "สมาร์ททีวี 55 นิ้ว รองรับ Netflix บัญชีลูกค้า", en: '55" smart TV Netflix use your account' },
    { icon: "fa-solid fa-lightbulb", th: "ไฟฉาย", en: "Flashlight" },
  ] },
  { title: { th: "มีเฉพาะห้อง Superior Twin และ Superior King", en: "Superior Twin and Superior King rooms only" }, roomIds: ["superior-twin", "superior-king"], hideFromFacilities: true, items: [
    { icon: "fa-solid fa-wind", th: "ไดร์เป่าผม", en: "Hair dryer" },
  ] },
  { title: { th: "มีเฉพาะห้อง Triple, Business และ Deluxe", en: "Triple, Business and Deluxe rooms only" }, roomIds: ["triple", "business", "deluxe"], items: [
    { icon: "fa-solid fa-mug-saucer", th: "กาแฟแคปซูลพร้อมชุดกาแฟ", en: "Complimentary capsule coffee set" },
    { icon: "fa-solid fa-wind", th: "ไดร์เป่าผม Dyson", en: "Dyson hair dryer" },
  ] },
  { title: { th: "ของใช้ภายในห้อง", en: "In-room supplies" }, items: [
    { icon: "fa-solid fa-umbrella", th: "ร่ม", en: "Umbrella" },
    { icon: "fa-solid fa-shirt", th: "ไม้แขวนเสื้อ", en: "Clothes hangers" },
    { icon: "fa-solid fa-tooth", th: "ชุดแปรงสีฟันและยาสีฟัน", en: "Toothbrush and toothpaste set" },
    { icon: "fa-solid fa-pump-soap", th: "แชมพู", en: "Shampoo" },
    { icon: "fa-solid fa-bottle-droplet", th: "ครีมนวด", en: "Conditioner" },
    { icon: "fa-solid fa-hand-holding-droplet", th: "โลชั่น", en: "Body lotion" },
    { icon: "fa-solid fa-soap", th: "สบู่เหลว", en: "Liquid soap" },
    { icon: "fa-solid fa-seedling", th: "คอตตอนบัด", en: "Cotton buds" },
    { icon: "fa-solid fa-scissors", th: "หวี", en: "Comb" },
    { icon: "fa-solid fa-cloud-showers-water", th: "หมวกคลุมอาบน้ำ", en: "Shower cap" },
    { icon: "fa-solid fa-bath", th: "เสื้อคลุมอาบน้ำ", en: "Bathrobe" },
    { icon: "fa-solid fa-bag-shopping", th: "ถุงใส่ผ้าสำหรับส่งซัก", en: "Laundry bag" },
    { icon: "fa-solid fa-shoe-prints", th: "รองเท้าแตะ", en: "Slippers" },
    { icon: "fa-solid fa-weight-scale", th: "เครื่องชั่งน้ำหนัก", en: "Weighing scale" },
    { icon: "fa-solid fa-folder-open", th: "แฟ้มกระดาษ", en: "Paper folder" },
    { icon: "fa-solid fa-pencil", th: "ดินสอ", en: "Pencil" },
  ] },
];

/* เวลาให้บริการรถตุ๊กตุ๊กฟรี — ส่วนพื้นสีเข้ม */
const TUKTUK_HOURS = [
  { days: { th: "วันอังคาร–วันอาทิตย์", en: "Tuesday–Sunday" }, time: "09:00–20:00" },
  { days: { th: "วันจันทร์", en: "Monday" }, time: "11:00–20:00" },
];

const ORGANIC = {
  image: "assets/images/products.jpg",
  alt: { th: "ผลิตภัณฑ์ดูแลผิวและเส้นผม Real Natural by Bestier", en: "Real Natural by Bestier skin and hair care products" },
  title: { th: "ผลิตภัณฑ์ดูแลผิวและเส้นผม Real Natural", en: "Real Natural Skin and Hair Care" },
  intro: {
    th: "ดูแลผิวและเส้นผมด้วยผลิตภัณฑ์ที่โรงแรมผลิตเอง ภายใต้แบรนด์ Real Natural by Bestier (Indigo 4) ออกแบบมาเพื่อการดูแลอย่างอ่อนโยนในทุกวัน",
    en: "Discover skin and hair care products made by the hotel under the Real Natural by Bestier (Indigo 4) brand, created for gentle everyday care.",
  },
  cta: { th: "สอบถามผลิตภัณฑ์ผ่าน LINE", en: "Ask us about the products on LINE" },
  message: { th: "สนใจสอบถามผลิตภัณฑ์ Real Natural", en: "I'm interested in the Real Natural products." },
  products: [
    {
      name: { th: "สบู่เหลวออร์แกนิก (Organic Liquid Soap)", en: "Organic Liquid Soap" },
      description: {
        th: "ทำความสะอาดผิวด้วยสารทำความสะอาดสูตรอ่อนโยน พร้อมบำรุงให้ผิวดูสดใส ชุ่มชื้น กระชับ และเรียบเนียน",
        en: "Gently cleanses while helping skin feel moisturized, smooth, and refreshed.",
      },
      price: { th: "350 บาท", en: "THB 350" },
    },
    {
      name: { th: "โลชั่นบำรุงผิวออร์แกนิก (Organic Body Lotion)", en: "Organic Body Lotion" },
      description: {
        th: "ผสานวิตามินและการบำรุงจากธรรมชาติ ช่วยเติมความชุ่มชื้นและดูแลผิวแห้งกร้าน ให้ผิวสัมผัสนุ่มละมุน",
        en: "Enriched with vitamins and naturally derived care to hydrate dry skin and leave it feeling soft.",
      },
      price: { th: "350 บาท", en: "THB 350" },
    },
    {
      name: { th: "แชมพูออร์แกนิก (Organic Shampoo)", en: "Organic Shampoo" },
      description: {
        th: "มีส่วนผสมจากธรรมชาติเป็นหลัก ดูแลหนังศีรษะอย่างอ่อนโยน เหมาะสำหรับผู้ที่มีหนังศีรษะแพ้ง่ายหรือผมแห้งเสีย พร้อมช่วยดูแลปัญหาผมร่วง",
        en: "Made primarily with natural ingredients, this gentle shampoo cares for the scalp and dry or sensitive hair, and helps address hair fall.",
      },
      price: { th: "350 บาท", en: "THB 350" },
    },
    {
      name: { th: "ครีมนวดผมออร์แกนิก (Organic Conditioner)", en: "Organic Conditioner" },
      description: {
        th: "ช่วยเติมความชุ่มชื้นและบำรุงเส้นผมให้ดูมีน้ำหนัก นุ่มสลวย และเรียบลื่น พร้อมช่วยดูแลปัญหาผมหลุดร่วง",
        en: "Helps moisturize and nourish hair, leaving it softer, smoother, and fuller-looking while helping care for hair fall.",
      },
      price: { th: "350 บาท", en: "THB 350" },
    },
    {
      name: { th: "เซรั่มน้ำมันมะพร้าว (Coconut Oil Serum)", en: "Coconut Oil Serum" },
      description: {
        th: "บำรุงผิวแห้งให้ชุ่มชื้นและดูสุขภาพดี พร้อมช่วยดูแลเกราะปกป้องผิว ใช้ได้กับผิวกายทุกส่วน",
        en: "Helps replenish moisture, care for dry skin, and support the skin’s protective barrier. Suitable for use all over the body.",
      },
      price: { th: "250 บาท", en: "THB 250" },
    },
  ],
};

const NEARBY = [
  { th: "โรงเรียนหาดใหญ่วิทยาลัย (ญ.ว.)", en: "Hatyai Wittayalai School" },
  { th: "ใจกลางเมืองหาดใหญ่", en: "Hat Yai city centre" },
  { th: "ตั้งอยู่ด้านหลังธนาคารแห่งประเทศไทย", en: "Behind the Bank of Thailand" },
  { th: "7-Eleven คาเฟ่ และร้านอาหารใกล้โรงแรม", en: "7-Eleven, cafés and nearby restaurants" },
];

/* สาขาในเครือ — url ใส่ได้เมื่อมี (เว้นว่าง = ไม่มีลิงก์) */
const BRANCHES = [
  { name: { th: "โรงแรมอินดิโก้ สาขาเพชรเกษม", en: "Indigo Hotel Phetkasem Road" }, note: { th: "ตรงข้าม Big C Extra\n1.4 กม. จาก Indigo Hatyai Hotel 4", en: "Opposite Big C Extra\n1.4 km from Indigo Hotel 4" }, url: SITE.branch1, image: "assets/images/indigo1.jpg" },
  { name: { th: "โรงแรมอินดิโก้ 2 สาขาเขต 8", en: "Indigo Hotel 2 Khet 8" }, note: { th: "หาดใหญ่\n2.4 กม. จาก Indigo Hatyai Hotel 4", en: "Hat Yai\n2.4 km from Indigo Hotel 4" }, url: SITE.branch2, image: "assets/images/indigo2.jpg" },
  { name: { th: "โรงแรมอินดิโก้ 3 สาขาลีการ์เดนส์ (เร็ว ๆ นี้)", en: "Indigo Hotel 3 Lee Gardens Opening soon" }, note: { th: "บริเวณลีการ์เดนส์", en: "Lee Gardens area" }, url: SITE.branch3, image: "assets/images/indigo3.jpg" },
  { name: { th: "อินดิโก้ บีชฟรอนท์ พูลวิลล่า สาขาทะเลม่วงงาม", en: "Indigo Beachfront Pool Villa" }, note: { th: "สิงหนคร\n50.4 กม. จาก Indigo Hatyai Hotel 4", en: "Singhanakhon\n50.4 km from Indigo Hotel 4" }, url: SITE.branch4, image: "assets/images/poolvilla1.jpg" },
];

/* แกลเลอรี — cat ต้องตรงกับ id ใน categories; src ที่ไม่มีไฟล์จะแสดงเป็นรูปแตก ให้ตรวจชื่อไฟล์ */
const GALLERY = {
  categories: [
    { id: "rooms", label: { th: "ห้องพัก", en: "Rooms" } },
    { id: "common", label: { th: "พื้นที่ส่วนกลาง", en: "Common areas" } },
    { id: "details", label: { th: "รายละเอียด", en: "Details" } },
  ],
  items: [
    { cat: "common", src: "assets/images/front.jpg", alt: { th: "ด้านหน้าโรงแรม", en: "Hotel front" } },
    { cat: "common", src: "assets/images/breakspace.jpg", alt: { th: "พื้นที่ต้อนรับ", en: "Lobby" } },
    { cat: "common", src: "assets/images/center.jpg", alt: { th: "มุมนั่งพักผ่อน", en: "Lounge garden" } },
    { cat: "common", src: "assets/images/counter.jpg", alt: { th: "เคาน์เตอร์ต้อนรับ", en: "Front desk" } },
    { cat: "common", src: "assets/images/hallway.jpg", alt: { th: "ทางเดินชั้นห้องพัก", en: "Corridor" } },
    { cat: "common", src: "assets/images/stair.jpg", alt: { th: "บันได", en: "Stairs" } },
    { cat: "common", src: "assets/images/view.jpg", alt: { th: "บรรยากาศ", en: "Scenic view" } },
    { cat: "rooms", src: "assets/images/superiorking.jpg", alt: { th: "Superior King", en: "Superior King" } },
    { cat: "rooms", src: "assets/images/superiorking2.jpg", alt: { th: "Superior King", en: "Superior King" } },
    { cat: "rooms", src: "assets/images/superiorking3.jpg", alt: { th: "Superior King", en: "Superior King" } },
    { cat: "rooms", src: "assets/images/superiorking4.jpg", alt: { th: "Superior King", en: "Superior King" } },
    { cat: "rooms", src: "assets/images/superiorking5.jpg", alt: { th: "Superior King", en: "Superior King" } },
    { cat: "rooms", src: "assets/images/superiortwin.jpg", alt: { th: "Superior Twin", en: "Superior Twin" } },
    { cat: "rooms", src: "assets/images/superiortwin2.jpg", alt: { th: "Superior Twin", en: "Superior Twin" } },
    { cat: "rooms", src: "assets/images/superiortwin3.jpg", alt: { th: "Superior Twin", en: "Superior Twin" } },
    { cat: "rooms", src: "assets/images/business.jpg", alt: { th: "Business", en: "Business" } },
    { cat: "rooms", src: "assets/images/business2.jpg", alt: { th: "Business", en: "Business" } },
    { cat: "rooms", src: "assets/images/business3.jpg", alt: { th: "Business", en: "Business" } },
    { cat: "rooms", src: "assets/images/business4.jpg", alt: { th: "Business", en: "Business" } },
    { cat: "rooms", src: "assets/images/business5.jpg", alt: { th: "Business", en: "Business" } },
    { cat: "rooms", src: "assets/images/business6.jpg", alt: { th: "Business", en: "Business" } },
    { cat: "rooms", src: "assets/images/business7.jpg", alt: { th: "Business", en: "Business" } },
    { cat: "rooms", src: "assets/images/deluxe.jpg", alt: { th: "Deluxe", en: "Deluxe" } },
    { cat: "rooms", src: "assets/images/deluxe2.jpg", alt: { th: "Deluxe", en: "Deluxe" } },
    { cat: "rooms", src: "assets/images/deluxe3.jpg", alt: { th: "Deluxe", en: "Deluxe" } },
    { cat: "rooms", src: "assets/images/deluxe4.jpg", alt: { th: "Deluxe", en: "Deluxe" } },
    { cat: "rooms", src: "assets/images/deluxe5.jpg", alt: { th: "Deluxe", en: "Deluxe" } },
    { cat: "rooms", src: "assets/images/deluxe6.jpg", alt: { th: "Deluxe", en: "Deluxe" } },
    { cat: "rooms", src: "assets/images/deluxe7.jpg", alt: { th: "Deluxe", en: "Deluxe" } },
    { cat: "rooms", src: "assets/images/triple.jpg", alt: { th: "Triple", en: "Triple" } },
    { cat: "rooms", src: "assets/images/triple2.jpg", alt: { th: "Triple", en: "Triple" } },
    { cat: "details", src: "assets/images/bathroom.jpg", alt: { th: "ห้องน้ำ", en: "Bathroom" } },
    { cat: "details", src: "assets/images/minibar.jpg", alt: { th: "มินิบาร์", en: "Minibar" } },
    { cat: "details", src: "assets/images/dyson.jpg", alt: { th: "ไดร์เป่าผม Dyson", en: "Dyson hair dryer" } },
    { cat: "details", src: "assets/images/amenities.jpg", alt: { th: "ชุดของใช้ในห้องพัก", en: "Amenities" } },
    { cat: "details", src: "assets/images/amenities2.jpg", alt: { th: "ชุดของใช้ในห้องพัก", en: "Amenities" } },
    { cat: "details", src: "assets/images/amenities3.jpg", alt: { th: "ชุดของใช้ในห้องพัก", en: "Amenities" } },
    { cat: "details", src: "assets/images/amenities5.jpg", alt: { th: "ชุดของใช้ในห้องพัก", en: "Amenities" } },
    { cat: "details", src: "assets/images/amenities6.jpg", alt: { th: "ชุดของใช้ในห้องพัก", en: "Amenities" } },
    { cat: "details", src: "assets/images/tuktuk.jpg", alt: { th: "รถตุ๊กตุ๊กฟรี", en: "Free tuk-tuk" } },
  ],
};

/* นโยบายการเข้าพัก (หน้า contact) */
const POLICIES = [
  { title: { th: "เช็กอินและเช็กเอาต์", en: "Check-in & check-out" }, items: [
    { th: "เช็กอินตั้งแต่ 14:00 น. เช็กเอาต์ภายใน 12:00 น.", en: "Check-in from 14:00; check-out by 12:00." },
    { th: "เช็กอินก่อนเวลา คิดค่าบริการชั่วโมงละ 200 บาท", en: "Early check-in is charged at THB 200 per hour." },
    { th: "เช็กเอาต์ล่าช้า คิดค่าบริการชั่วโมงละ 200 บาท หากเช็กเอาต์ตั้งแต่ 15:00 น. เป็นต้นไป คิดค่าห้องพักเต็มวัน", en: "Late check-out is THB 200 per hour. Check-out from 15:00 onward is charged as a full day." },
    { th: "แจ้งชื่อ-นามสกุล แสดงบัตรประชาชน ใบขับขี่ หรือหนังสือเดินทาง และแจ้งทะเบียนรถ", en: "Please give your full name, show an ID card, driver's licence or passport, and provide your vehicle registration." },
  ] },
  { title: { th: "เงินมัดจำคีย์การ์ด", en: "Key card deposit" }, items: [
    { th: "มัดจำห้องละ 500 บาท หรือ 50 ริงกิต ชำระเป็นเงินสดตอนเช็กอิน", en: "A deposit of THB 500 or MYR 50 per room, paid in cash at check-in." },
    { th: "รับเงินมัดจำคืนจากพนักงานต้อนรับเมื่อคืนห้องและส่งคืนกุญแจ โดยคืนให้เฉพาะผู้ที่ลงทะเบียนเข้าพัก", en: "Refunded by the front desk when you return the room and key, to the registered guest only." },
  ] },
  { title: { th: "ข้อปฏิบัติ", en: "House rules" }, items: [
    { th: "ห้ามสูบบุหรี่ บุหรี่ไฟฟ้า หรือกัญชาภายในห้องพัก หากฝ่าฝืนมีค่าปรับ 5,000 บาท", en: "No smoking, vaping or cannabis in the rooms. A fine of THB 5,000 applies." },
    { th: "งดทำสีผมภายในห้องพัก หากผ้าเช็ดตัว ผ้าปูที่นอน หรืออุปกรณ์ของโรงแรมเสียหาย ผู้เข้าพักต้องรับผิดชอบค่าเสียหาย", en: "Please do not dye hair in the rooms. Guests are responsible for damage to towels, linen or hotel equipment." },
    { th: "ห้ามนำทุเรียน มังคุด และสัตว์เลี้ยงเข้ามาภายในโรงแรม", en: "Durian, mangosteen and pets are not allowed in the hotel." },
  ] },
];

/* helper สำหรับ renderer ต่างๆ (กัน HTML แทรกจากข้อมูล) */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ไอคอน Font Awesome (โหลดผ่าน <link> ใน <head> ของทุกหน้า) — cls เช่น "fa-solid fa-wifi" */
const icon = (cls, extra = "") => `<i class="${esc(cls)} ${extra}" aria-hidden="true"></i>`;
