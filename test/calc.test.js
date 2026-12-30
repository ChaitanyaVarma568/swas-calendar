// Run: node --test
const test = require("node:test");
const assert = require("node:assert");
const P = require("../calc.js");
const HYD = { tz: "Asia/Kolkata", lat: 17.385, lon: 78.4867 };
const DALLAS = { tz: "America/Chicago", lat: 32.7767, lon: -96.797 };

test("every date in the family's handwritten Nov-Dec 2026 list is listed", () => {
  const list = {
    chitta: ["11-07", "12-05"], dhanishta: ["11-17", "12-14"], krittika: ["11-24", "12-22"], mrigashira: ["11-26", "12-23"],
    5: ["11-14", "11-29", "12-14", "12-28"], 6: ["11-15", "11-30", "12-15", "12-29"],
    8: ["11-17", "12-01", "12-17", "12-31"], 11: ["11-05", "11-20", "12-04", "12-20"], karthika: ["11-24"] };
  const days = P.days("2026-11-01", "2026-12-31", HYD);
  for (const [id, dates] of Object.entries(list)) for (const d of dates)
    assert.ok((days["2026-" + d] || []).some((x) => x.event.id === id), `${id} on ${d}`);
});

test("January 2027 full moon is Pushya; the December 2026 one is not on the list", () => {
  const e = P.events(new Date("2027-01-20T00:00Z"), new Date("2027-01-24T00:00Z")).find((x) => x.kind === "pournami");
  assert.equal(e.id, "pushya");
  assert.ok(!P.events(new Date("2026-12-22T00:00Z"), new Date("2026-12-26T00:00Z")).some((x) => x.kind === "pournami"));
});

test("the five pournamis each occur once a year, skipping adhika months", () => {
  for (const y of [2026, 2027, 2028, 2029]) {
    const ids = P.events(new Date(Date.UTC(y, 2, 15)), new Date(Date.UTC(y + 1, 2, 10))).filter((e) => e.kind === "pournami").map((e) => e.id);
    assert.deepEqual(ids, ["chaitra", "ashadha", "ashwayuja", "karthika", "pushya"], String(y));
  }
});

test("a two-day event is on both days, and dates shift in another time zone", () => {
  const has = (city, d, id) => (P.days(d, d, city)[d] || []).some((x) => x.event.id === id);
  assert.ok(has(HYD, "2027-01-10", "dhanishta") && has(HYD, "2027-01-11", "dhanishta"));
  assert.ok(!has(HYD, "2027-01-27", "krittika"));
  assert.ok(has(HYD, "2027-01-28", "chitta") && !has(HYD, "2027-01-26", "chitta"));
  assert.ok(has(DALLAS, "2027-01-27", "chitta") && !has(DALLAS, "2027-01-29", "chitta"));
});

test("local midnight is right across a daylight-saving change", () => {
  assert.equal(P.midnight("2027-03-14", "America/Chicago").toISOString(), "2027-03-14T06:00:00.000Z");
  assert.equal(P.midnight("2027-03-15", "America/Chicago").toISOString(), "2027-03-15T05:00:00.000Z");
});
