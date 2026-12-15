// Ferien-Countdown für Brandenburg: Tage bis zu den nächsten Schulferien.
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const share = (part, whole) => (!(whole > 0) || !(part > 0) ? 0 : part >= whole ? 100 : Math.min(Math.max(Math.round(part / whole * 100), 1), 99));

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };

// Farben der Comenius-Schule: Blau als Fläche, Hellblau als Kalenderkopf, Rot nur für "Ferien!".
const P = (light, dark) => ({ light, dark }), LEFT = { maxWidth: "infinity", frameAlign: "leading" }, INK = "#FFFFFF", BLUE = "#235789", LIGHT = "#B9D6F2", RED = "#C8102E";
const { t, second, hero, pair, chip, box, well, root: base } = system({ ground: P(BLUE, "#163A5E"), well: P("#1A4570", "#0F2944"), ink: INK, gray: "#FFFFFFC2", accent: INK });
const LOC = "de-DE";

// Schulferien Land Brandenburg (KMK-Übersicht) und gesetzliche Feiertage.
const d = s => dayOf(s);
const FERIEN = [
  ["Herbstferien", "Herbst", "2026-10-19", "2026-10-31"],
  ["Weihnachtsferien", "Weihnachten", "2026-12-23", "2027-01-02"],
  ["Winterferien", "Winter", "2027-02-01", "2027-02-06"],
  ["Osterferien", "Ostern", "2027-03-22", "2027-04-03"],
  ["Ferientag", "Ferientag", "2027-05-07", "2027-05-07"],
  ["Sommerferien", "Sommer", "2027-07-01", "2027-08-14"],
  ["Herbstferien", "Herbst", "2027-10-11", "2027-10-23"],
  ["Weihnachtsferien", "Weihnachten", "2027-12-23", "2027-12-31"],
].map(([name, short, a, b]) => ({ name, short, a: d(a), b: d(b) }));
const FEIERTAGE = ["2026-10-03", "2026-10-31", "2026-12-25", "2026-12-26", "2027-01-01", "2027-03-26", "2027-03-29", "2027-05-01", "2027-05-06", "2027-05-17", "2027-10-03", "2027-10-31", "2027-12-25", "2027-12-26"].map(d);
const frei = day => FERIEN.some(h => day >= h.a && day <= h.b) || FEIERTAGE.includes(day);
const schultage = (from, to) => { let n = 0; for (let x = from; x < to; x++) { const w = partsOf(x).weekday; if (w && w < 6 && !frei(x)) n++; } return n; };
const tage = n => n + (n === 1 ? " Tag" : " Tage");
const date = (day, o = { weekday: "short", day: "numeric", month: "short" }) => sayDay(day, LOC, o);
const kurz = day => date(day, { day: "numeric", month: "numeric" });

const plan = ctx => {
  const today = dayOf(ctx.now, ctx.timeZone);
  const cur = FERIEN.find(h => today >= h.a && today <= h.b);
  const rest = FERIEN.filter(h => h.a > today).map(h => ({ ...h, left: h.a - today }));
  let back = cur ? cur.b + 1 : 0; while (cur && (partsOf(back).weekday % 6 === 0 || frei(back))) back++;
  const prev = [...FERIEN].reverse().find(h => h.b < today);
  return { today, cur, rest, back, prev, next: rest[0] };
};

// Das Motiv: ein Abreißkalenderblatt, hellblauer Kopf über weißem Blatt.
const leaf = (head, o, ...page) => VStack({ spacing: 0, background: INK, cornerRadius: 16, ...o }, t(head, 15, "bold", { color: BLUE, height: 30, maxWidth: "infinity", background: LIGHT }), VStack({ spacing: 2, ...FULL }, page));
const on = { color: BLUE, minScale: 0.8 };

widget = {
  layout: 2,
  initialState: {}, refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, xl = f === "extraLarge", num = { monospacedDigit: true };
    const p = plan(ctx), { cur, rest, next, today } = p;
    const root = { ...base, spacing: 0, align: "leading", padding: 0 };
    const lists = (title, font, rows) => List({ id: "ferien", spacing: 0 }, Header({ height: 32, padding: { leading: f === "medium" ? 0 : 4 } }, t(title, font, "semibold", { ...LEFT, minScale: 0.8 })), rows);
    const stamp = (text, font, o) => chip(text, font, { color: INK, background: well, padding: 0, ...o });
    const none = VStack({ ...root, spacing: 6, padding: 20, frameAlign: "leading" }, t("Ferien", 17, "semibold"), second("Neue Termine nötig", 15, { lineLimit: 3 }));
    if (!cur && !next) return none;
    // Das Blatt: vor den Ferien die Tage bis dahin, in den Ferien die freien Tage, die noch bleiben.
    const nowLeaf = o => cur
      ? leaf("Ferien!", o, second("noch frei", 15, { color: BLUE + "B3" }), t(tage(cur.b - today + 1), 28, "bold", { ...on, contentTransition: "numericText" }))
      : leaf(date(next.a), o, second(next.short, 15, { color: BLUE + "B3", minScale: 0.85 }), t(tage(next.left), 28, "bold", { ...on, contentTransition: "numericText" }));
    const cardOf = h => leaf(date(h.a), { height: H - 64 }, second(h.short, 15, { color: BLUE + "B3", minScale: 0.85 }), t(tage(h.left), 28, "bold", { ...on, contentTransition: "numericText" }));
    if (f === "small") return VStack(root, lists(cur ? "Ferien!" : "Ferien", 15, [cur ? nowLeaf({ height: H - 64 }) : null, ...rest.map(cardOf)].filter(Boolean)));
    const later = cur ? rest : rest.slice(1);
    if (f === "medium")
      return HStack({ ...root, spacing: 14, align: "top" }, VStack({ spacing: 0, width: 130 }, Spacer({ minLength: 32, maxHeight: 32 }), nowLeaf({ width: 130 })),
        lists("Danach", 15, later.map(h => HStack({ spacing: 10, height: (H - 64) / 2, frameAlign: "bottom" }, stamp(kurz(h.a), 13, { width: 46, height: 42, textAlign: "center" }), pair(h.short, tage(h.left), 13, num)))));
    // Large und extraLarge: das Blatt mit dem Datum, daneben Name und Tage; darunter die weiteren Ferien.
    const span = h => h.a === h.b ? date(h.a, { weekday: "short", day: "numeric", month: "short" }) : kurz(h.a) + " – " + kurz(h.b);
    const head = cur ? cur.name + ", noch frei" : next.name, big = cur ? tage(cur.b - today + 1) : tage(next.left);
    const sub = cur ? "Schule ab " + date(p.back) : span(next) + " · " + schultage(today, next.a) + " Schultage";
    const leafDay = cur ? cur.b : next.a;
    const top = 108, room0 = xl ? 96 : 0, room = H - 32 - top - room0 - 32, rh = room / Math.min(7, Math.floor(room / 36));
    const row = h => HStack({ spacing: 12, height: rh, frameAlign: "bottom", padding: { trailing: 4 } }, stamp(kurz(h.a), 15, { width: 60, height: 30 }), t(h.name, 15, "semibold", LEFT), t(tage(h.left), 15, "semibold", num));
    // extraLarge: wie viel der Schulzeit seit den letzten Ferien schon geschafft ist.
    const from = p.prev ? p.prev.b + 1 : today, whole = cur ? 1 : next.a - from, done = cur ? 1 : today - from, pct = share(done, whole);
    const bar = box({ spacing: 8, height: room0 - 8, maxWidth: "infinity", margin: { bottom: 8 } },
      HStack(second(cur ? "Ferien" : "Schulzeit", 15, LEFT), t(pct + " % geschafft", 15, "semibold", num)),
      ZStack({ align: "leading", height: 10, maxWidth: "infinity" }, Capsule({ fill: { color: INK, opacity: 0.2 }, height: 10 }), Capsule({ fill: LIGHT, height: 10, width: Math.max(10, (W - 56) * pct / 100) })));
    return VStack(root,
      HStack({ spacing: 16, height: top, frameAlign: "top" },
        leaf(date(leafDay, { month: "short" }), { width: 96, height: 96 }, t(partsOf(leafDay).n, 34, "bold", on)),
        VStack({ align: "leading", spacing: 6, ...LEFT }, hero(head, big), second(sub, 15, { minScale: 0.85 }))),
      xl ? bar : null,
      lists("Danach, in Tagen", 17, later.map(row)));
  },
  lockScreen: {
    circular: ctx => { const { cur, next, today } = plan(ctx); const n = cur ? cur.b - today + 1 : next ? next.left : null;
      return VStack({ spacing: 0 }, Text(cur ? "frei" : "Ferien", { font: 12, color: "secondary", lineLimit: 1 }), Text(n == null ? "–" : String(n), { font: 24, weight: "bold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const { cur, next, today } = plan(ctx);
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
        Text(cur ? cur.name : next ? next.name : "Ferien", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 }),
        Text(cur ? "noch " + tage(cur.b - today + 1) + " frei" : next ? "in " + tage(next.left) : "keine Termine", { font: 15, lineLimit: 1, minScale: 0.6 }),
        Text(cur ? "" : next ? schultage(today, next.a) + " Schultage" : "", { font: 15, color: "secondary", lineLimit: 1, minScale: 0.6 })); },
    inline: ctx => { const { cur, next, today } = plan(ctx);
      return Text(cur ? "Ferien: noch " + tage(cur.b - today + 1) : next ? "Ferien in " + tage(next.left) : "Ferien"); },
  },
};
