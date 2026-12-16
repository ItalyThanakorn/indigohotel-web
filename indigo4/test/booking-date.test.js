const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const mainScript = fs.readFileSync(path.join(__dirname, "..", "js", "main.js"), "utf8");

function getCheckInMin(now) {
  const checkIn = { addEventListener() {} };
  const checkOut = { addEventListener() {} };
  const document = {
    addEventListener() {},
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
    LINKS: { lineChat: () => "", map: "" },
    esc: String,
    icon: () => "",
    i18n: { t: key => key, pick: value => value },
    location: { protocol: "file:" },
  });

  return checkIn.min;
}

test("check-in minimum follows Thailand's date across UTC midnight", () => {
  assert.equal(getCheckInMin("2026-12-15T16:59:59Z"), "2026-12-15");
  assert.equal(getCheckInMin("2026-12-15T17:00:00Z"), "2026-12-16");
});
