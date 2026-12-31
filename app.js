const PEOPLE = [{ id: "chaitanya", en: "Chaitanya", te: "చైతన్య" }, { id: "ajay", en: "Ajay", te: "అజయ్" }];
const YEARS = [2027, 2028, 2029];
const FIRST_MONTH = "2026-12", LAST_MONTH = "2029-12";
const KINDS = ["weekly", "tithi", "nakshatra", "pournami"];

const CITIES = Object.entries({
  Hyderabad: "Asia/Kolkata", Bengaluru: "Asia/Kolkata", Chennai: "Asia/Kolkata", Mumbai: "Asia/Kolkata", Delhi: "Asia/Kolkata",
  Vijayawada: "Asia/Kolkata", Visakhapatnam: "Asia/Kolkata", Dubai: "Asia/Dubai", Singapore: "Asia/Singapore",
  Sydney: "Australia/Sydney", Melbourne: "Australia/Melbourne", London: "Europe/London", Dublin: "Europe/Dublin", Berlin: "Europe/Berlin",
  "New York / New Jersey": "America/New_York", Atlanta: "America/New_York", Toronto: "America/Toronto", Chicago: "America/Chicago",
  Dallas: "America/Chicago", Denver: "America/Denver", Seattle: "America/Los_Angeles", "San Francisco Bay Area": "America/Los_Angeles",
}).map(([name, tz]) => ({ name, tz }));

const TEXT = {
  en: {
    title: "SWAS Calendar", other: "తెలుగు", person: "Person", views: "Views", year: "Year", city: "City",
    calendar: "Calendar", progress: "Progress", prev: "Previous month", next: "Next month", today: "Today", goToday: "Go to today",
    weekly: "Weekly darshan", tithi: "Tithi darshan", nakshatra: "Nakshatra puja", pournami: "Pournami aradhana",
    range: (a, b) => `${a} to ${b}`, doneOn: (d) => `Done on ${d}`, otherDone: (n) => `${n} has done this`,
    empty: "Nothing to do on this day.", notYet: "You can tick these off once the day arrives.",
    score: (d, m, n) => `${d} done, ${m} missed, ${n} in the year`, showAll: (n) => `Show all ${n} dates`,
    todo: "To visit", done: "Visited", missed: "Missed", morning: (d) => `Best morning: ${d}`,
    none: "None this year. It falls on 31 December 2028 and then in January 2030.",
    signIn: "Sign in with Google", signOut: "Sign out", account: (e) => `Signed in as ${e}.`,
    signedOut: "Sign in to see your dates and tick off your visits. Only Chaitanya and Ajay have access.",
    loading: "Opening your calendar…", denied: (e) => `${e} doesn't have access. Sign in with the account that was given access.`,
    offline: "Couldn't reach the saved ticks. Check your internet connection, then reload the page.",
    signInFailed: "Sign-in didn't finish. Try again, and allow pop-ups if your browser asks.",
    saveFailed: "A change couldn't be saved. Reload the page and try again.",
    viewOnly: (n) => `You're viewing ${n}'s list. Only ${n} can change it.`,
    pending: "Some changes haven't been sent yet. They'll go when you're online.",
    timeNote: "Times are calculated from the positions of the Sun and Moon (Lahiri ayanamsa), in the selected city's local time. A printed panchangam can differ by a few hours.",
    5: "Panchami", 6: "Shashti", 8: "Ashtami", 11: "Ekadashi", shukla: "Shukla", bahula: "Bahula",
    krittika: "Krittika", mrigashira: "Mrigashira", chitta: "Chitta", dhanishta: "Dhanishta",
    chaitra: "Chaitra Pournami: Ammavaru (Durga or Lalitha)", ashadha: "Ashadha Pournami: Guru", ashwayuja: "Ashwayuja Pournami: Durga",
    karthika: "Karthika Pournami: Subramanya", pushya: "Pushya Pournami: Subramanya",
  },
  te: {
    title: "SWAS క్యాలెండర్", other: "English", person: "వ్యక్తి", views: "విభాగాలు", year: "సంవత్సరం", city: "నగరం",
    calendar: "క్యాలెండర్", progress: "పురోగతి", prev: "గత నెల", next: "వచ్చే నెల", today: "ఈ రోజు", goToday: "ఈ రోజుకు వెళ్ళండి",
    weekly: "వార దర్శనం", tithi: "తిథి దర్శనం", nakshatra: "నక్షత్ర పూజ", pournami: "పౌర్ణమి ఆరాధన",
    range: (a, b) => `${a} నుండి ${b} వరకు`, doneOn: (d) => `${d} న పూర్తయింది`, otherDone: (n) => `${n} పూర్తి చేశారు`,
    empty: "ఈ రోజు చేయవలసినవి ఏమీ లేవు.", notYet: "ఆ రోజు వచ్చాక వీటిని టిక్ చేయవచ్చు.",
    score: (d, m, n) => `${d} పూర్తి, ${m} తప్పినవి, ఏడాదిలో ${n}`, showAll: (n) => `మొత్తం ${n} తేదీలు చూపించు`,
    todo: "వెళ్ళవలసినవి", done: "పూర్తయినవి", missed: "తప్పినవి", morning: (d) => `అనువైన ఉదయం: ${d}`,
    none: "ఈ సంవత్సరం లేదు. 31 డిసెంబర్ 2028న, ఆ తర్వాత జనవరి 2030లో వస్తుంది.",
    signIn: "Googleతో సైన్ ఇన్ చేయండి", signOut: "సైన్ అవుట్", account: (e) => `${e}తో సైన్ ఇన్ అయ్యారు.`,
    signedOut: "మీ తేదీలు చూడడానికి, టిక్ చేయడానికి సైన్ ఇన్ చేయండి. చైతన్య, అజయ్‌లకు మాత్రమే అనుమతి ఉంది.",
    loading: "మీ క్యాలెండర్ తెరుచుకుంటోంది…", denied: (e) => `${e}కు అనుమతి లేదు. అనుమతి ఉన్న ఖాతాతో సైన్ ఇన్ చేయండి.`,
    offline: "సేవ్ చేసిన టిక్‌లు అందలేదు. ఇంటర్నెట్ కనెక్షన్ చూసి, పేజీని మళ్ళీ తెరవండి.",
    signInFailed: "సైన్ ఇన్ పూర్తి కాలేదు. మళ్ళీ ప్రయత్నించండి. బ్రౌజర్ అడిగితే పాప్-అప్‌లను అనుమతించండి.",
    saveFailed: "ఒక మార్పు సేవ్ కాలేదు. పేజీని మళ్ళీ తెరిచి ప్రయత్నించండి.",
    viewOnly: (n) => `మీరు చూస్తున్నది ${n} జాబితా. దీన్ని ${n} మాత్రమే మార్చగలరు.`,
    pending: "కొన్ని మార్పులు ఇంకా పంపబడలేదు. ఇంటర్నెట్ వచ్చాక పంపబడతాయి.",
    timeNote: "సమయాలు సూర్యచంద్రుల స్థానాల ఆధారంగా (లాహిరి అయనాంశ) లెక్కించి, ఎంచుకున్న నగర స్థానిక సమయంలో చూపబడ్డాయి. ముద్రిత పంచాంగంతో కొన్ని గంటల తేడా ఉండవచ్చు.",
    5: "పంచమి", 6: "షష్ఠి", 8: "అష్టమి", 11: "ఏకాదశి", shukla: "శుక్ల", bahula: "బహుళ",
    krittika: "కృత్తిక", mrigashira: "మృగశిర", chitta: "చిత్త", dhanishta: "ధనిష్ఠ",
    chaitra: "చైత్ర పౌర్ణమి: అమ్మవారు (దుర్గ లేదా లలిత)", ashadha: "ఆషాఢ పౌర్ణమి: గురువు", ashwayuja: "ఆశ్వయుజ పౌర్ణమి: దుర్గ",
    karthika: "కార్తీక పౌర్ణమి: సుబ్రహ్మణ్య", pushya: "పుష్య పౌర్ణమి: సుబ్రహ్మణ్య",
  },
};

// Diya, crescent, star, full moon.
const SHAPES = {
  weekly: "M10 0c2.500 3 3.200 4.700 3.200 6.300a3.200 3.200 0 0 1-6.400 0C6.800 4.700 7.500 3 10 0zM.5 11h19c-.5 5-4 8-9.500 8S1 16 .5 11z",
  tithi: "M13 1a9 9 0 1 0 6 13A8 8 0 0 1 13 1z",
  nakshatra: "M10 0l3 7 7 .6-5.400 4.800L16.200 20 10 16l-6.200 4 1.600-7.600L0 7.600 7 7z",
  pournami: "M10 1a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
};
const icon = (kind, cls = "") => `<svg class="icon ${cls}" viewBox="0 0 20 20" aria-hidden="true"><path d="${SHAPES[kind]}"/></svg>`;
const PEN = `<svg class="pen" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13c2 2 3 4 4.500 6C11 13 15 7 21 3"/></svg>`;

// Only the language is kept per device. Ticks and cities are shared through cloud.js.
const store = {
  load(name, fallback) {
    try { return JSON.parse(localStorage.getItem("swas-" + name)) || fallback; } catch { return fallback; }
  },
  save(name, value) {
    try { localStorage.setItem("swas-" + name, JSON.stringify(value)); } catch { /* storage is blocked */ }
  },
};

const P = window.Panchang, $ = (id) => document.getElementById(id);
let cloud = null; // the cloud.js module, once it has loaded
let session = { state: "loading", me: "", email: "", // me: the person who is signed in; `person` is whose list is showing
 pending: false, problem: "" };
let person = PEOPLE[0].id;
let cities = {}; // { person: city name }
let ticks = {}; // { person: { itemKey: "YYYY-MM-DD" it was done } }
let lang = store.load("lang", "en");
let view = "calendar";

const tzOf = (id) => (CITIES.find((c) => c.name === cities[id]) || CITIES[0]).tz;
const todayFor = (id) => P.dayKey(new Date(), tzOf(id));
const doneOn = (id, key) => (ticks[id] || {})[key];
const statusOf = (id, item) => (doneOn(id, item.key) ? "done" : item.last < todayFor(id) ? "missed" : "todo");
// The one date an item colours: the day it was done, or else the best morning for it.
const markedDay = (id, item) => doneOn(id, item.key) || item.best;
let selected = todayFor(person), month = selected.slice(0, 7), lastToday = selected;
let year = Math.min(Math.max(+selected.slice(0, 4), YEARS[0]), YEARS[YEARS.length - 1]);

// What the shared database starts with, used once per person: the ticks made in this browser before there
// was a database, or else everything before tracking began, marked as visited.
const TRACKING_FROM = "2026-12-30";
function starting(id) {
  if (!store.load("history-filled", false)) return history();
  return { city: store.load("cities", {})[id] || CITIES[0].name, done: store.load("ticks", {})[id] || {} };
}
function history() {
  const past = P.items(FIRST_MONTH + "-01", TRACKING_FROM, "Asia/Kolkata").filter((x) => x.best < TRACKING_FROM);
  return { city: CITIES[0].name, done: Object.fromEntries(past.map((x) => [x.key, x.best])) };
}

const cache = {};
function itemsFor(from, to, tz) {
  const k = from + to + tz;
  return cache[k] || (cache[k] = P.items(from, to, tz));
}
const formats = {};
function format(locale, opts, d) {
  const k = locale + JSON.stringify(opts);
  return (formats[k] || (formats[k] = new Intl.DateTimeFormat(locale, opts))).format(d);
}
const date = (key, opts) => format(lang === "te" ? "te-IN" : "en-IN", { timeZone: "UTC", ...opts }, new Date(key + "T00:00Z"));
const longDate = (key) => date(key, { weekday: "long", day: "numeric", month: "long" });
const shortDate = (key) => date(key, { weekday: "short", day: "numeric", month: "short" });
const time = (d) => format("en-IN", { timeZone: tzOf(person), hour: "numeric", minute: "2-digit", hour12: true }, d);
const personName = (id) => PEOPLE.find((p) => p.id === id)[lang];

function when(item, withDate) {
  const t = TEXT[lang];
  if (!item.start) return withDate ? shortDate(item.first) : "";
  if (item.first !== item.last) return t.range(`${shortDate(item.first)}, ${time(item.start)}`, `${shortDate(item.last)}, ${time(item.end)}`);
  return (withDate ? shortDate(item.first) + ", " : "") + t.range(time(item.start), time(item.end));
}
function itemName(item) {
  const t = TEXT[lang];
  if (item.kind === "weekly") return date(item.first, { weekday: "long" });
  return item.kind === "tithi" ? `${t[item.paksha]} ${t[item.id]}` : t[item.id];
}

// One tickable row. `day` is the date to record if it is ticked now.
function taskHtml(item, day, inYear) {
  const t = TEXT[lang], done = doneOn(person, item.key), today = todayFor(person);
  const others = PEOPLE.filter((p) => p.id !== person && doneOn(p.id, item.key)).map((p) => t.otherDone(personName(p.id)));
  const status = statusOf(person, item);
  const state = { done: `<span class="state">${done && t.doneOn(shortDate(done))}</span>`, missed: `<span class="state missed">${t.missed}</span>`, todo: "" }[status];
  const lines = [inYear ? "" : t[item.kind], when(item, inYear), item.first !== item.last && !done ? t.morning(shortDate(item.best)) : "", ...others].filter(Boolean).map((x) => `<span>${x}</span>`).join("");
  return `<li><button type="button" class="task" data-key="${item.key}" data-day="${day}" aria-pressed="${!!done}"${person !== session.me || (day > today && !done) ? " disabled" : ""}>
    <span class="box">${PEN}</span>
    <span class="what"><b>${icon(item.kind)}${itemName(item)}</b>${lines}${state}</span></button></li>`;
}

const monthRange = (m) => [m + "-01", P.addDays(P.addDays(m + "-01", 31).slice(0, 7) + "-01", -1)];
const itemsOn = (day) => itemsFor(...monthRange(day.slice(0, 7)), tzOf(person)).filter((x) => x.first <= day && x.last >= day)
  .sort((a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind));

function monthHtml(m, chosen) {
  const t = TEXT[lang], today = todayFor(person), [first, last] = monthRange(m), on = itemsOn;
  let grid = "";
  for (let k = first; k <= last; k = P.addDays(k, 1)) {
    const list = on(k), marked = list.filter((x) => markedDay(person, x) === k), states = marked.map((x) => statusOf(person, x));
    // Red if anything was missed, blue while something is left, green once everything is done.
    const status = ["missed", "todo", "done"].find((s) => states.includes(s)) || "";
    const cls = ["cell", status, k === today ? "today" : ""].join(" ");
    const label = [longDate(k), k === today ? t.today : "", status && t[status], ...list.map((x) => `${t[x.kind]}: ${itemName(x)}`)].filter(Boolean).join(", ");
    grid += `<button type="button" class="${cls}" data-day="${k}" aria-pressed="${k === chosen}" aria-label="${label}"${k === first ? ` style="grid-column-start:${P.weekday(k) + 1}"` : ""}>
      <b>${+k.slice(8)}</b><span class="marks">${list.map((x) => icon(x.kind, marked.includes(x) ? "" : "other")).join("")}</span>${status === "done" ? PEN : ""}</button>`;
  }
  return grid;
}

// The months either side sit beside the current one, ready to be dragged in. Working out a new month takes
// a moment, so that waits until any slide has finished, unless a drag needs it now.
let sidesTimer = 0;
function renderSides(now) {
  clearTimeout(sidesTimer);
  for (const [id, n] of [["before", -1], ["after", 1]]) {
    const m = addMonths(month, n), exists = m >= FIRST_MONTH && m <= LAST_MONTH;
    const ready = now || cache[monthRange(m).join("") + tzOf(person)];
    $(id).innerHTML = exists && ready ? monthHtml(m, landingDay(m)) : "";
    if (exists && !ready) sidesTimer = setTimeout(() => renderSides(true), 450);
  }
}

function renderCalendar() {
  const t = TEXT[lang], today = todayFor(person);
  $("month").textContent = date(month + "-01", { month: "long", year: "numeric" });
  $("prev").disabled = month <= FIRST_MONTH;
  $("next").disabled = month >= LAST_MONTH;
  $("weekdays").innerHTML = Array.from({ length: 7 }, (_, i) => `<div class="wd${i ? "" : " sun"}">${date(P.addDays("2023-01-01", i), { weekday: "short" })}</div>`).join("");
  $("grid").innerHTML = monthHtml(month, selected);
  renderSides();
  $("colours").innerHTML = ["todo", "done", "missed", "today"].map((s) => `<li><i class="${s}"></i>${t[s]}</li>`).join("");
  $("symbols").innerHTML = KINDS.map((k) => `<li>${icon(k)}${t[k]}</li>`).join("");

  const list = itemsOn(selected);
  $("day").innerHTML = `<h2>${selected === today ? t.today + ", " : ""}${longDate(selected)}</h2>` +
    (list.length ? `<ul class="tasks">${list.map((x) => taskHtml(x, selected)).join("")}</ul>` : `<p class="empty">${t.empty}</p>`) +
    (list.length && selected > today && person === session.me ? `<p class="empty">${t.notYet}</p>` : "") +
    (selected !== today ? `<button type="button" class="link" id="go-today">${t.goToday}</button>` : "");
}

function renderProgress() {
  const t = TEXT[lang], open = [...document.querySelectorAll("#categories details[open]")].map((d) => d.dataset.kind);
  $("years").innerHTML = YEARS.map((y) => `<button type="button" data-year="${y}" aria-pressed="${y === year}">${y}</button>`).join("");
  const yearItems = (id) => itemsFor(`${year}-01-01`, `${year}-12-31`, tzOf(id));
  $("categories").innerHTML = KINDS.map((kind) => {
    const mine = yearItems(person).filter((x) => x.kind === kind);
    const scores = PEOPLE.map((p) => {
      const list = yearItems(p.id).filter((x) => x.kind === kind), today = todayFor(p.id);
      const done = list.filter((x) => doneOn(p.id, x.key)).length;
      const missed = list.filter((x) => x.last < today && !doneOn(p.id, x.key)).length;
      return `<div class="score"><b>${p[lang]}</b><progress max="${list.length}" value="${done}" aria-label="${p[lang]}, ${t[kind]}"></progress><span>${t.score(done, missed, list.length)}</span></div>`;
    }).join("");
    const noPushya = kind === "pournami" && !mine.some((x) => x.id === "pushya") ? `<p class="empty">${t.pushya}. ${t.none}</p>` : "";
    return `<section class="category"><h3>${icon(kind)}${t[kind]}</h3>${scores}
      <details data-kind="${kind}"${open.includes(kind) ? " open" : ""}><summary>${t.showAll(mine.length)}</summary><ul class="tasks"></ul>${noPushya}</details></section>`;
  }).join("");
  const fill = (d) => {
    const today = todayFor(person);
    if (d.open) d.querySelector("ul").innerHTML = yearItems(person).filter((x) => x.kind === d.dataset.kind)
      .map((x) => taskHtml(x, x.first > today ? x.first : x.last < today ? x.best : today, true)).join("");
  };
  document.querySelectorAll("#categories details").forEach((d) => { fill(d); d.ontoggle = () => { if (!d.querySelector("li")) fill(d); }; });
}

function render() {
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t[el.dataset.t]));
  document.querySelectorAll("[data-label]").forEach((el) => el.setAttribute("aria-label", t[el.dataset.label]));
  $("lang").textContent = t.other;
  $("lang").lang = lang === "te" ? "en" : "te";
  $("prev").setAttribute("aria-label", t.prev);
  $("next").setAttribute("aria-label", t.next);
  $("people").innerHTML = PEOPLE.map((p) => `<button type="button" data-person="${p.id}" aria-pressed="${p.id === person}">${p[lang]}</button>`).join("");
  $("city").value = cities[person] || CITIES[0].name;
  const { state, me, email, pending, problem } = session, ready = state === "ready";
  $("city").disabled = person !== me;
  $("view-only").hidden = !ready || person === me;
  $("view-only").textContent = t.viewOnly(personName(person));
  $("warning").hidden = !problem;
  $("warning").textContent = problem && t[problem];
  document.querySelectorAll("[data-ready]").forEach((el) => (el.hidden = !ready));
  $("gate").hidden = ready;
  $("gate-text").textContent = ready ? "" : state === "denied" ? t.denied(email) : t[state];
  $("sign-in").hidden = state !== "signedOut" && state !== "denied";
  $("account").textContent = t.account(email);
  $("sync").textContent = pending ? t.pending : "";
  $("sign-out").disabled = pending; // signing out would lose changes that are still waiting
  if (!ready) { $("calendar").hidden = $("progress").hidden = true; return; }
  document.querySelectorAll("nav button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
  $("calendar").hidden = view !== "calendar";
  $("progress").hidden = view !== "progress";
  if (view === "calendar") renderCalendar(); else renderProgress();
}

// Redraw, then put keyboard focus back on the same control.
function update(selector) {
  render();
  const el = selector && document.querySelector(selector);
  if (el) el.focus({ preventScroll: true });
}
function selectDay(day) { selected = day; month = day.slice(0, 7); }
function addMonths(from, n) {
  const [y, m] = from.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
}
// The day chosen on arriving at a month: the one left chosen there before, or today, or the 1st.
let left = {};
function landingDay(m) {
  const today = todayFor(person);
  return left[m] || (today.startsWith(m) ? today : m + "-01");
}
function moveMonth(n) {
  left[month] = selected;
  month = addMonths(month, n);
  selected = landingDay(month);
  render();
}
const setSession = (change) => { session = { ...session, ...change }; render(); };
const saveFailed = () => setSession({ problem: "saveFailed" });
// Shows the change at once; the database then confirms it, or saveFailed says it was refused.
function toggle(key, day) {
  const mine = { ...ticks[person] }, value = mine[key] ? null : day;
  if (value) mine[key] = value; else delete mine[key];
  ticks = { ...ticks, [person]: mine };
  cloud.saveTick(person, key, value).catch(saveFailed);
}
function signIn() {
  setSession({ problem: "" });
  cloud.signIn().catch((e) => { if (e.code !== "auth/cancelled-popup-request") setSession({ problem: "signInFailed" }); });
}
// New data from the database, made on this device or another. Keeps keyboard focus where it was.
function onData({ docs, me, email, pending }) {
  const lists = PEOPLE.map((p) => [p.id, docs[p.id] || history()]); // someone who hasn't signed in yet has no document
  ticks = Object.fromEntries(lists.map(([id, list]) => [id, list.done || {}]));
  cities = Object.fromEntries(lists.map(([id, list]) => [id, list.city]));
  if (session.state !== "ready") {
    person = me;
    lastToday = todayFor(me);
    selectDay(lastToday);
  }
  session = { ...session, state: "ready", me, email, pending };
  const [name, value] = Object.entries(document.activeElement.dataset)[0] || [];
  update(name && `button[data-${name}="${value}"]`);
}

$("city").innerHTML = CITIES.map((c) => `<option>${c.name}</option>`).join("");
$("city").onchange = (e) => {
  cities = { ...cities, [person]: e.target.value };
  cloud.saveCity(person, e.target.value).catch(saveFailed);
  render();
};
$("sign-in").onclick = signIn;
$("sign-out").onclick = () => cloud.signOut();
$("lang").onclick = () => { lang = lang === "te" ? "en" : "te"; store.save("lang", lang); render(); };
$("prev").onclick = () => slideMonth(-1);
$("next").onclick = () => slideMonth(1);

// Drag the month sideways to change it. Up and down still scrolls the page.
const sheet = document.querySelector(".sheet"), track = $("track");
let drag = null, dragged = false;
const offset = () => new DOMMatrix(getComputedStyle(track).transform).m41; // where the months are now, even mid-slide
const place = (x) => { track.style.transform = x ? `translateX(${x}px)` : ""; };
const stopSlide = () => [track, $("months")].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
function glide(el, frames) {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) el.animate(frames, { duration: 380, easing: "cubic-bezier(.2, .8, .3, 1)" });
}
// Changes the month by n (0 to settle back) and glides from wherever the months were. The month being left
// becomes a neighbour in the same place on screen, so nothing jumps.
function slideMonth(n) {
  const from = offset(), height = $("months").offsetHeight;
  stopSlide();
  place(0);
  if (n) moveMonth(n);
  const start = from + n * $("after").offsetLeft, newHeight = $("months").offsetHeight;
  if (start) glide(track, [{ transform: `translateX(${start}px)` }, { transform: "translateX(0)" }]);
  if (newHeight !== height) glide($("months"), [{ height: height + "px" }, { height: newHeight + "px" }]);
}
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const { moving, dx, speed, time } = drag, n = dx < 0 ? 1 : -1;
  drag = null;
  if (!moving) return;
  const flick = Math.abs(speed) > .3 && Math.sign(speed) === Math.sign(dx) && e.timeStamp - time < 80;
  const go = e.type === "pointerup" && !$(n > 0 ? "next" : "prev").disabled && (flick || Math.abs(dx) > sheet.clientWidth / 3);
  slideMonth(go ? n : 0);
}
sheet.addEventListener("pointerdown", (e) => {
  dragged = false;
  if (e.isPrimary && e.button === 0) drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moving: false };
});
sheet.addEventListener("pointermove", (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.moving) {
    const x = e.clientX - drag.x, y = e.clientY - drag.y;
    if (Math.hypot(x, y) < 8) return;
    if (Math.abs(y) > Math.abs(x)) { drag = null; return; }
    const from = offset(); // not 0 if the last slide was caught before it finished
    stopSlide();
    renderSides(true);
    dragged = true;
    drag = { id: e.pointerId, moving: true, x: e.clientX - from, dx: from, speed: 0, time: e.timeStamp };
    sheet.setPointerCapture(e.pointerId);
  }
  const dx = e.clientX - drag.x, ms = e.timeStamp - drag.time;
  if (ms > 0) drag.speed = .6 * (dx - drag.dx) / ms + .4 * drag.speed; // pixels per ms, smoothed
  drag.dx = dx;
  drag.time = e.timeStamp;
  place($(dx < 0 ? "next" : "prev").disabled ? dx / 4 : dx);
});
sheet.addEventListener("pointerup", endDrag);
sheet.addEventListener("pointercancel", endDrag);
// Letting go over a date must not select it. Keyboard presses have detail 0 and are never blocked.
sheet.addEventListener("click", (e) => { if (dragged && e.detail) e.stopPropagation(); dragged = false; }, true);

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.person) { person = b.dataset.person; update(`[data-person="${person}"]`); }
  else if (b.dataset.view) { view = b.dataset.view; update(); }
  else if (b.dataset.year) { year = +b.dataset.year; update(`[data-year="${year}"]`); }
  else if (b.dataset.key) { toggle(b.dataset.key, b.dataset.day); update(`[data-key="${b.dataset.key}"]`); }
  else if (b.dataset.day) { selectDay(b.dataset.day); update(`.cell[data-day="${selected}"]`); }
  else if (b.id === "go-today") { selectDay(todayFor(person)); update(`.cell[data-day="${selected}"]`); }
});
// Pick up a new day when the page is opened again.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return;
  const today = todayFor(person);
  if (today !== lastToday) left = {};
  if (today !== lastToday && selected === lastToday) selectDay(today);
  lastToday = today;
  render();
});

render();
import("./cloud.js").then((module) => {
  cloud = module;
  cloud.connect({
    people: PEOPLE.map((p) => p.id), starting, onData, onError: saveFailed,
    onState: (state, email = "") => setSession({ state, email }),
  });
}).catch(() => setSession({ state: "offline" }));
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
