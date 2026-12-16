const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const mainScript = fs.readFileSync(path.join(__dirname, "..", "js", "main.js"), "utf8");
const configScript = fs.readFileSync(path.join(__dirname, "..", "js", "config.js"), "utf8");

test("branch links resolve from SITE without undeclared variables", () => {
  const context = {};
  vm.runInNewContext(`${configScript}\n;globalThis.__config = { SITE, BRANCHES };`, context);
  assert.equal(context.__config.SITE.branch1, "https://indigohatyai.com/index-hotel.html");
  assert.equal(context.__config.SITE.branch2, "https://italythanakorn.github.io/indigohotel-web/indigo2/index.html");
  assert.equal(context.__config.SITE.branch3, "");
  assert.equal(context.__config.SITE.branch4, "https://italythanakorn.github.io/indigohotel-web/indigopoolvilla1/index.html");
});

function loadBookingPage(now = "2026-12-15T17:00:00Z") {
  const listeners = {};
  const opened = [];
  const checkIn = { addEventListener() {} };
  const checkOut = { addEventListener() {} };
  const document = {
    addEventListener(name, listener) { listeners[name] = listener; },
    getElementById(id) { return id === "in" ? checkIn : id === "out" ? checkOut : null; },
    querySelectorAll() { return []; },
  };
  class FixedDate extends Date {
    constructor(...args) {
      super(...(args.length ? args : [now]));
    }
  }

  vm.runInNewContext(mainScript, {
    Date: FixedDate,
    document,
    FormData: class {
      constructor(form) { this.entries = form.entries; }
      [Symbol.iterator]() { return this.entries[Symbol.iterator](); }
    },
    LINKS: {
      isMobile: () => true,
      lineChat: message => `https://line.test/?text=${encodeURIComponent(message)}`,
      map: "",
    },
    esc: String,
    icon: () => "",
    i18n: { t: key => key === "form.intro" ? "Booking enquiry" : key, pick: value => value },
    location: { protocol: "file:" },
    window: { open: (...args) => opened.push(args) },
  });

  return { checkIn, checkOut, listeners, opened };
}

function getCheckInMin(now) {
  return loadBookingPage(now).checkIn.min;
}

test("check-in minimum follows Thailand's date across UTC midnight", () => {
  assert.equal(getCheckInMin("2026-12-15T16:59:59Z"), "2026-12-15");
  assert.equal(getCheckInMin("2026-12-15T17:00:00Z"), "2026-12-16");
});

test("booking enquiry formats dates as day/month/year for LINE", () => {
  const { listeners, opened } = loadBookingPage();
  const form = {
    entries: [["checkin", "2030-01-02"], ["checkout", "2030-01-04"]],
    elements: {
      checkin: { labels: [{ textContent: "วันเช็กอิน" }] },
      checkout: { labels: [{ textContent: "วันเช็กเอาต์" }] },
    },
    closest(selector) { return selector === "[data-line-form]" ? this : null; },
  };
  let prevented = false;

  listeners.submit({ target: form, preventDefault() { prevented = true; } });

  assert.equal(prevented, true);
  assert.equal(
    new URL(opened[0][0]).searchParams.get("text"),
    "Booking enquiry\nวันเช็กอิน: 02/01/2030\nวันเช็กเอาต์: 04/01/2030",
  );
});
