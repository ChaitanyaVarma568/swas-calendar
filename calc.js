// Panchang calculations (drik / Lahiri ayanamsa). No page code here, so Node can test it.
(function (root) {
  const A = root.Astronomy || require("./vendor/astronomy.browser.min.js");
  const HOUR = 36e5, DAY = 864e5;
  const mod = (x, n) => ((x % n) + n) % n;

  const TITHIS = [5, 6, 8, 11];
  const NAKSHATRAS = { 2: "krittika", 4: "mrigashira", 13: "chitta", 22: "dhanishta" };
  const MASAS = { 0: "chaitra", 3: "ashadha", 6: "ashwayuja", 7: "karthika", 9: "pushya" };
  const TEMPLE_WEEKDAYS = [1, 2, 4]; // Monday, Tuesday, Thursday

  function ayanamsa(date) {
    const T = (date - Date.UTC(2000, 0, 1, 12)) / DAY / 36525;
    return 23.857092 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
  }
  const tithiAt = (d) => Math.floor(mod(A.MoonPhase(d), 360) / 12); // 0-29
  const nakshatraAt = (d) => Math.floor(mod(A.EclipticGeoMoon(d).lon - ayanamsa(d), 360) / (360 / 27)); // 0-26
  const sunSign = (d) => Math.floor(mod(A.SunPosition(d).elon - ayanamsa(d), 360) / 30);

  // Every complete period of fn that overlaps [from, to], accurate to a second.
  function periods(fn, from, to) {
    const out = [];
    let t = +from - 2 * DAY, value = fn(new Date(t)), start = null;
    while (true) {
      const next = t + 3 * HOUR, v = fn(new Date(next));
      if (v !== value) {
        let a = t, b = next;
        while (b - a > 1000) {
          const mid = (a + b) / 2;
          if (fn(new Date(mid)) === value) a = mid; else b = mid;
        }
        if (start !== null && b > +from && start < +to) out.push({ value, start: new Date(start), end: new Date(b) });
        start = b; value = v;
        if (b >= +to) return out;
      }
      t = next;
    }
  }

  // Lunar month at a full moon, named by the Sun's sign at the new moons on either side (amanta, as in Telugu calendars).
  function masaAt(date) {
    const before = A.SearchMoonPhase(0, date, -20).date, after = A.SearchMoonPhase(0, date, 20).date;
    const s = sunSign(before);
    return { index: (s + 1) % 12, adhika: s === sunSign(after) };
  }

  function events(from, to) {
    const out = [];
    for (const p of periods(tithiAt, from, to)) {
      const n = (p.value % 15) + 1;
      if (TITHIS.includes(n)) out.push({ kind: "tithi", id: String(n), paksha: p.value < 15 ? "shukla" : "bahula", start: p.start, end: p.end });
      if (p.value === 14) {
        const m = masaAt(new Date((+p.start + +p.end) / 2));
        if (!m.adhika && MASAS[m.index]) out.push({ kind: "pournami", id: MASAS[m.index], start: p.start, end: p.end });
      }
    }
    for (const p of periods(nakshatraAt, from, to))
      if (NAKSHATRAS[p.value]) out.push({ kind: "nakshatra", id: NAKSHATRAS[p.value], start: p.start, end: p.end });
    return out.sort((a, b) => a.start - b.start);
  }

  // ---- Local dates. A day is a "YYYY-MM-DD" string in the chosen time zone. ----
  const formats = {};
  function parts(date, tz) {
    const f = formats[tz] || (formats[tz] = new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    const o = {};
    for (const p of f.formatToParts(date)) o[p.type] = p.value;
    return o;
  }
  const dayKey = (date, tz) => { const p = parts(date, tz); return `${p.year}-${p.month}-${p.day}`; };
  const addDays = (key, n) => new Date(Date.parse(key + "T00:00Z") + n * DAY).toISOString().slice(0, 10);
  const weekday = (key) => new Date(key + "T00:00Z").getUTCDay();
  function midnight(key, tz) {
    const want = Date.parse(key + "T00:00:00Z");
    let t = want;
    for (let i = 0; i < 3; i++) {
      const p = parts(new Date(t), tz);
      t += want - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    }
    return new Date(t);
  }

  // Visits are mostly in the morning, so the day to go is the one where the event covers most of 5 am to noon.
  function bestMorning(e, first, last, tz) {
    let best = first, most = -1;
    for (let k = first; k <= last; k = addDays(k, 1)) {
      const day = +midnight(k, tz);
      const cover = Math.max(0, Math.min(+e.end, day + 12 * HOUR) - Math.max(+e.start, day + 5 * HOUR));
      if (cover > most) { best = k; most = cover; }
    }
    return best;
  }

  // Everything to do between two local dates. `first` and `last` are the local days an item touches;
  // an item over two days is still one item, so one tick completes it. `key` is the same in every time zone
  // (weekly visits use the plain date), which is what ticks are saved against. `best` is the day to visit.
  function items(fromKey, toKey, tz) {
    const out = [];
    for (let k = fromKey; k <= toKey; k = addDays(k, 1))
      if (TEMPLE_WEEKDAYS.includes(weekday(k))) out.push({ key: `weekly-${k}`, kind: "weekly", id: String(weekday(k)), first: k, last: k, best: k });
    for (const e of events(midnight(fromKey, tz), midnight(addDays(toKey, 1), tz))) {
      const first = dayKey(e.start, tz), last = dayKey(new Date(+e.end - 1000), tz);
      out.push({ ...e, key: `${e.kind}-${e.id}-${e.start.toISOString().slice(0, 10)}`, first, last, best: bestMorning(e, first, last, tz) });
    }
    return out.sort((a, b) => (a.first < b.first ? -1 : a.first > b.first ? 1 : 0));
  }

  const api = { events, items, dayKey, addDays, weekday, midnight };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Panchang = api;
})(typeof window !== "undefined" ? window : globalThis);
