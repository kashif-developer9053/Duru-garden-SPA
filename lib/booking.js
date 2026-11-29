// Frontend-only booking engine for the demo.
// Nothing here talks to a server: availability is simulated and confirmed
// reservations are stored only in the visitor's own browser (localStorage).

export const DEMO_MODE = true;

export const TIME_SLOTS = [
  { time: "10:00", period: "Sabah" },
  { time: "11:30", period: "Sabah" },
  { time: "13:00", period: "Öğleden sonra" },
  { time: "14:30", period: "Öğleden sonra" },
  { time: "16:00", period: "Öğleden sonra" },
  { time: "17:30", period: "Akşam" },
  { time: "19:00", period: "Akşam" },
];

const STORAGE_KEY = "duru-garden:demo-bookings";
const DAYS_AHEAD = 21;

const pad = (n) => String(n).padStart(2, "0");
export const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromKey = (key) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};

/** Monday = closed ("Bahçe dinleniyor") */
export const isClosed = (date) => date.getDay() === 1;

export function getUpcomingDays(now = new Date(), count = DAYS_AHEAD) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

// Deterministic pseudo-random so the same slot is always "taken" for a date.
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function slotStatus(date, time, now = new Date()) {
  if (isClosed(date)) return "closed";
  const [hh, mm] = time.split(":").map(Number);
  const slotDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hh, mm);
  if (slotDate.getTime() - now.getTime() < 60 * 60 * 1000) return "past";
  if (hash(`${toKey(date)}|${time}`) % 10 < 3) return "taken";
  if (isBookedLocally(toKey(date), time)) return "taken";
  return "open";
}

export function availableCount(date, now = new Date()) {
  return TIME_SLOTS.filter((s) => slotStatus(date, s.time, now) === "open").length;
}

// ── Formatting (Turkish locale) ─────────────────────────────
export const fmt = {
  weekdayShort: (d) => d.toLocaleDateString("tr-TR", { weekday: "short" }),
  weekday: (d) => d.toLocaleDateString("tr-TR", { weekday: "long" }),
  monthShort: (d) => d.toLocaleDateString("tr-TR", { month: "short" }),
  month: (d) => d.toLocaleDateString("tr-TR", { month: "long" }),
  long: (d) => d.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
};

// ── Validation ──────────────────────────────────────────────
export function validateDetails(v) {
  const errors = {};
  if (!v.name || v.name.trim().length < 3) errors.name = "Lütfen adınızı ve soyadınızı yazın.";
  const digits = (v.phone || "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) errors.phone = "Geçerli bir telefon numarası girin.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = "E-posta adresi geçersiz görünüyor.";
  if (!v.consent) errors.consent = "Devam etmek için onay vermeniz gerekiyor.";
  return errors;
}

// ── Local storage (demo persistence) ───────────────────────
export function loadBookings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function isBookedLocally(dateKey, time) {
  if (typeof window === "undefined") return false;
  return loadBookings().some((b) => b.date === dateKey && b.time === time);
}

export function saveBooking(booking) {
  try {
    const list = loadBookings();
    list.unshift(booking);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
  } catch {
    /* storage unavailable (private mode) — confirmation still shows */
  }
}

export function clearBookings() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function makeReference() {
  const alphabet = "ACDEFGHJKLMNPRTUVWXY34679";
  let s = "";
  for (let i = 0; i < 6; i++) s += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `DG-${s}`;
}

/** Simulates network latency — there is no backend. */
export const simulateSubmit = (ms = 1400) => new Promise((r) => setTimeout(r, ms));

// ── Calendar export (.ics) ─────────────────────────────────
export function downloadICS({ reference, service, date, time, address }) {
  const d = fromKey(date);
  const [hh, mm] = time.split(":").map(Number);
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hh, mm);
  const end = new Date(start.getTime() + service.duration * 60000);
  const stamp = (x) =>
    `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Duru Garden//Demo//TR",
    "BEGIN:VEVENT",
    `UID:${reference}@durugarden.demo`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:Duru Garden — ${service.title} (Demo)`,
    `LOCATION:${address.join(", ")}`,
    `DESCRIPTION:Demo rezervasyon ${reference}. Bu etkinlik gerçek bir randevu değildir.`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `duru-garden-${reference}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
