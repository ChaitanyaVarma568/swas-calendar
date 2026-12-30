const CITIES = [
  ["hyderabad", "Hyderabad", "Asia/Kolkata", 17.385, 78.4867], ["bengaluru", "Bengaluru", "Asia/Kolkata", 12.9716, 77.5946],
  ["chennai", "Chennai", "Asia/Kolkata", 13.0827, 80.2707], ["mumbai", "Mumbai", "Asia/Kolkata", 19.076, 72.8777],
  ["delhi", "Delhi", "Asia/Kolkata", 28.6139, 77.209], ["vijayawada", "Vijayawada", "Asia/Kolkata", 16.5062, 80.648],
  ["visakhapatnam", "Visakhapatnam", "Asia/Kolkata", 17.6868, 83.2185], ["dubai", "Dubai", "Asia/Dubai", 25.2048, 55.2708],
  ["singapore", "Singapore", "Asia/Singapore", 1.3521, 103.8198], ["sydney", "Sydney", "Australia/Sydney", -33.8688, 151.2093],
  ["melbourne", "Melbourne", "Australia/Melbourne", -37.8136, 144.9631], ["london", "London", "Europe/London", 51.5074, -0.1278],
  ["dublin", "Dublin", "Europe/Dublin", 53.3498, -6.2603], ["berlin", "Berlin", "Europe/Berlin", 52.52, 13.405],
  ["newyork", "New York / New Jersey", "America/New_York", 40.7128, -74.006], ["atlanta", "Atlanta", "America/New_York", 33.749, -84.388],
  ["toronto", "Toronto", "America/Toronto", 43.6532, -79.3832], ["chicago", "Chicago", "America/Chicago", 41.8781, -87.6298],
  ["dallas", "Dallas", "America/Chicago", 32.7767, -96.797], ["denver", "Denver", "America/Denver", 39.7392, -104.9903],
  ["seattle", "Seattle", "America/Los_Angeles", 47.6062, -122.3321], ["bayarea", "San Francisco Bay Area", "America/Los_Angeles", 37.7749, -122.4194],
].map(([id, name, tz, lat, lon]) => ({ id, name, tz, lat, lon }));

const TEXT = {
  en: {
    title: "SWAS Calendar", city: "City", other: "తెలుగు", today: "Today", nextUp: "Next", none: "Nothing on the list today.",
    nakshatra: "Puja nakshatra", tithi: "Temple visit tithi", pournami: "Pournami worship", pournamis: "Pournami worship, next 12 months",
    weekday: "Temple visit weekday", prev: "Previous month", next: "Next month", allDay: "All day", past: "Earlier this month",
    from: (a) => `From ${a}`, until: (b) => `Until ${b}`, range: (a, b) => `${a} to ${b}`, sunrise: "running at sunrise",
    note: "Times are calculated from the positions of the Sun and Moon (Lahiri ayanamsa) and shown in the selected city's local time. A printed panchangam can differ by a few hours.",
    shukla: "Shukla", bahula: "Bahula", 5: "Panchami", 6: "Shashti", 8: "Ashtami", 11: "Ekadashi",
    krittika: "Krittika", mrigashira: "Mrigashira", chitta: "Chitta", dhanishta: "Dhanishta",
    chaitra: "Chaitra Pournami: Ammavaru (Durga or Lalitha)", ashadha: "Ashadha Pournami: Guru", ashwayuja: "Ashwayuja Pournami: Durga",
    karthika: "Karthika Pournami: Subramanya", pushya: "Pushya Pournami: Subramanya",
  },
  te: {
    title: "SWAS క్యాలెండర్", city: "నగరం", other: "English", today: "ఈ రోజు", nextUp: "తదుపరి", none: "ఈ రోజు జాబితాలో ఏమీ లేదు.",
    nakshatra: "పూజ నక్షత్రం", tithi: "దైవ దర్శన తిథి", pournami: "పౌర్ణమి ఆరాధన", pournamis: "పౌర్ణమి ఆరాధనలు, రాబోయే 12 నెలలు",
    weekday: "దైవ దర్శన వారం", prev: "గత నెల", next: "వచ్చే నెల", allDay: "రోజంతా", past: "ఈ నెల గడిచిన రోజులు",
    from: (a) => `${a} నుండి`, until: (b) => `${b} వరకు`, range: (a, b) => `${a} నుండి ${b} వరకు`, sunrise: "సూర్యోదయానికి ఉంది",
    note: "సమయాలు సూర్యచంద్రుల స్థానాల ఆధారంగా (లాహిరి అయనాంశ) లెక్కించి, ఎంచుకున్న నగర స్థానిక సమయంలో చూపబడ్డాయి. ముద్రిత పంచాంగంతో కొన్ని గంటల తేడా ఉండవచ్చు.",
    shukla: "శుక్ల", bahula: "బహుళ", 5: "పంచమి", 6: "షష్ఠి", 8: "అష్టమి", 11: "ఏకాదశి",
    krittika: "కృత్తిక", mrigashira: "మృగశిర", chitta: "చిత్త", dhanishta: "ధనిష్ఠ",
    chaitra: "చైత్ర పౌర్ణమి: అమ్మవారు (దుర్గ లేదా లలిత) ఆరాధన", ashadha: "ఆషాఢ పౌర్ణమి: గురు ఆరాధన", ashwayuja: "ఆశ్వయుజ పౌర్ణమి: దుర్గ ఆరాధన",
    karthika: "కార్తీక పౌర్ణమి: సుబ్రహ్మణ్య ఆరాధన", pushya: "పుష్య పౌర్ణమి: సుబ్రహ్మణ్య ఆరాధన",
  },
};

const P = window.Panchang, $ = (id) => document.getElementById(id);
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const findCity = (id) => CITIES.find((c) => c.id === id);
let city = findCity(new URLSearchParams(location.search).get("city")) || findCity(store.get("city")) || CITIES[0];
let lang = store.get("lang") === "te" ? "te" : "en";
let month = P.dayKey(new Date(), city.tz).slice(0, 7);

const locale = () => (lang === "te" ? "te-IN" : "en-IN");
const time = (d) => new Intl.DateTimeFormat("en-IN", { timeZone: city.tz, hour: "numeric", minute: "2-digit", hour12: true }).format(d);
const date = (key, opts) => new Intl.DateTimeFormat(locale(), { timeZone: "UTC", ...opts }).format(new Date(key + "T00:00Z"));
const longDate = (key) => date(key, { weekday: "long", day: "numeric", month: "long" });

function eventHtml(x) {
  const t = TEXT[lang], e = x.event;
  const name = e.kind === "tithi" ? `${t[e.paksha]} ${t[e.id]}` : t[e.id];
  const when = x.startsToday && x.endsToday ? t.range(time(e.start), time(e.end))
    : x.startsToday ? t.from(time(e.start)) : x.endsToday ? t.until(time(e.end)) : t.allDay;
  const label = e.kind === "pournami" ? "" : `${t[e.kind]} · `;
  return `<div class="ev ${e.kind}"><b>${name}</b><small>${label}${when}${x.atSunrise ? " · " + t.sunrise : ""}</small></div>`;
}
const weekdayHtml = (key) => P.TEMPLE_WEEKDAYS.includes(P.weekday(key)) ? `<span class="soft">${TEXT[lang].weekday}</span>` : "";

function render() {
  const t = TEXT[lang], today = P.dayKey(new Date(), city.tz);
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t[el.dataset.t]));
  $("lang").textContent = t.other;
  $("lang").lang = lang === "te" ? "en" : "te";
  $("prev").setAttribute("aria-label", t.prev);
  $("next").setAttribute("aria-label", t.next);

  const soon = P.days(today, P.addDays(today, 14), city);
  const nextKey = Object.keys(soon).sort().find((k) => k > today);
  $("today").innerHTML = `<h2>${t.today}: ${longDate(today)}</h2>${weekdayHtml(today)}` +
    (soon[today] ? soon[today].map(eventHtml).join("") : `<p>${t.none}</p>`) +
    (nextKey ? `<h2 style="margin-top:14px">${t.nextUp}: ${longDate(nextKey)}</h2>${soon[nextKey].map(eventHtml).join("")}` : "");

  const first = month + "-01", last = P.addDays(P.addDays(first, 31).slice(0, 7) + "-01", -1);
  const days = P.days(first, last, city);
  $("month").textContent = date(first, { month: "long", year: "numeric" });
  let grid = "";
  for (let i = 0; i < 7; i++) grid += `<div class="wd">${date(P.addDays("2023-01-01", i), { weekday: "short" })}</div>`;
  for (let i = 0; i < P.weekday(first); i++) grid += "<div></div>";
  let list = "", past = "";
  for (let k = first; k <= last; k = P.addDays(k, 1)) {
    const now = k === today ? " now" : "", n = +k.slice(8);
    if (!days[k]) { grid += `<span class="d${now}">${n}</span>`; continue; }
    const kinds = [...new Set(days[k].map((x) => x.event.kind))];
    grid += `<a class="d${now}" href="#d${k}" aria-label="${longDate(k)}">${n}<span class="dots">${kinds.map((c) => `<i class="${c}"></i>`).join("")}</span></a>`;
    const card = `<article class="day" id="d${k}"><h3>${longDate(k)}</h3>${weekdayHtml(k)}${days[k].map(eventHtml).join("")}</article>`;
    if (k < today && month === today.slice(0, 7)) past += card; else list += card;
  }
  $("grid").innerHTML = grid;
  $("list").innerHTML = (past ? `<details><summary>${t.past}</summary>${past}</details>` : "") + list;

  const now = new Date();
  $("pournamis").innerHTML = P.events(now, new Date(+now + 365 * 864e5)).filter((e) => e.kind === "pournami").map((e) => {
    const stamp = (d) => `${date(P.dayKey(d, city.tz), { weekday: "short", day: "numeric", month: "short", year: "numeric" })}, ${time(d)}`;
    return `<div class="ev pournami"><b>${t[e.id]}</b><small>${t.range(stamp(e.start), stamp(e.end))}</small></div>`;
  }).join("");
}

function moveMonth(n) {
  const [y, m] = month.split("-").map(Number);
  month = new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
  render();
}
$("city").innerHTML = CITIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");
$("city").value = city.id;
$("city").onchange = (e) => {
  city = findCity(e.target.value);
  store.set("city", city.id);
  const url = new URL(location.href);
  if (url.searchParams.has("city")) { url.searchParams.set("city", city.id); history.replaceState(null, "", url); }
  render();
};
$("lang").onclick = () => { lang = lang === "te" ? "en" : "te"; store.set("lang", lang); render(); };
$("grid").onclick = (e) => { // open the folded past days before jumping to one
  const link = e.target.closest("a"), fold = link && $(link.hash.slice(1)).closest("details");
  if (fold) fold.open = true;
};
$("prev").onclick = () => moveMonth(-1);
$("next").onclick = () => moveMonth(1);
document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
render();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
