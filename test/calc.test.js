// Run: node --test
const test = require("node:test");
const assert = require("node:assert");
const P = require("../calc.js");
const HYD = "Asia/Kolkata", DALLAS = "America/Chicago";
const has = (tz, day, id) => P.items(day, day, tz).some((x) => x.id === id && x.first <= day && x.last >= day);

test("every date in the family's handwritten Nov-Dec 2026 list is listed", () => {
  const list = {
    chitta: ["11-07", "12-05"], dhanishta: ["11-17", "12-14"], krittika: ["11-24", "12-22"], mrigashira: ["11-26", "12-23"],
    5: ["11-14", "11-29", "12-14", "12-28"], 6: ["11-15", "11-30", "12-15", "12-29"],
    8: ["11-17", "12-01", "12-17", "12-31"], 11: ["11-05", "11-20", "12-04", "12-20"], karthika: ["11-24"] };
  for (const [id, dates] of Object.entries(list)) for (const d of dates) assert.ok(has(HYD, "2026-" + d, id), `${id} on ${d}`);
});

test("weekly darshan falls on every Monday, Tuesday and Thursday", () => {
  const weekly = P.items("2027-01-01", "2027-01-31", HYD).filter((x) => x.kind === "weekly").map((x) => +x.first.slice(8));
  assert.deepEqual(weekly, [4, 5, 7, 11, 12, 14, 18, 19, 21, 25, 26, 28]);
});

test("Pushya Pournami falls twice in 2028 and not in 2029", () => {
  const pushya = P.items("2027-01-01", "2029-12-31", HYD).filter((x) => x.id === "pushya").map((x) => x.last);
  assert.deepEqual(pushya, ["2027-01-22", "2028-01-12", "2028-12-31"]);
});

test("each year from 2027 to 2029 has the other pournamis and a full set of tithis and nakshatras", () => {
  for (const y of [2027, 2028, 2029]) {
    const all = P.items(`${y}-01-01`, `${y}-12-31`, HYD), of = (kind) => all.filter((x) => x.kind === kind);
    assert.deepEqual(of("pournami").map((x) => x.id).filter((id) => id !== "pushya"), ["chaitra", "ashadha", "ashwayuja", "karthika"], String(y));
    for (const id of ["5", "6", "8", "11"]) assert.ok([24, 25, 26].includes(of("tithi").filter((x) => x.id === id).length), `${y} tithi ${id}`);
    for (const id of ["krittika", "mrigashira", "chitta", "dhanishta"]) assert.ok([13, 14, 15].includes(of("nakshatra").filter((x) => x.id === id).length), `${y} ${id}`);
    assert.equal(new Set(all.map((x) => x.key)).size, all.length, "keys are unique");
  }
});

test("adhika months do not repeat a pournami", () => {
  for (const y of [2026, 2027, 2028, 2029]) {
    const ids = P.events(new Date(Date.UTC(y, 2, 15)), new Date(Date.UTC(y + 1, 2, 10))).filter((e) => e.kind === "pournami").map((e) => e.id);
    assert.deepEqual(ids, ["chaitra", "ashadha", "ashwayuja", "karthika", "pushya"], String(y));
  }
});

test("a two-day item is one item touching both days, with the same key in another time zone", () => {
  const find = (tz, id) => P.items("2027-01-05", "2027-01-31", tz).find((x) => x.id === id);
  const a = find(HYD, "dhanishta");
  assert.deepEqual([a.first, a.last], ["2027-01-10", "2027-01-11"]);
  assert.equal(find(HYD, "chitta").first, "2027-01-27");
  assert.equal(find(HYD, "chitta").key, find(DALLAS, "chitta").key);
  assert.ok(has(HYD, "2027-01-29", "chitta") && !has(DALLAS, "2027-01-29", "chitta"));
});

test("the day to visit is the one with the most morning time", () => {
  const best = (id, first) => P.items("2026-12-01", "2026-12-31", HYD).find((x) => x.id === id && x.first === first).best;
  assert.equal(best("8", "2026-12-30"), "2026-12-31"); // 12:37 pm to 12:33 pm next day
  assert.equal(best("mrigashira", "2026-12-23"), "2026-12-23"); // 7:56 am to 4:52 am next day
  assert.equal(best("krittika", "2026-12-21"), "2026-12-22"); // 1:08 pm to 10:45 am next day
});

test("local midnight is right across a daylight-saving change", () => {
  assert.equal(P.midnight("2027-03-14", DALLAS).toISOString(), "2027-03-14T06:00:00.000Z");
  assert.equal(P.midnight("2027-03-15", DALLAS).toISOString(), "2027-03-15T05:00:00.000Z");
});
