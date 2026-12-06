import venues from "../data/built.json";
import terms from "../data/terms.json";
export { venues, terms };

export const money = (n) => `$${n.toLocaleString("en-US")}`;
// Oxford comma for every list of three or more.
export const list = (items, word = "and") =>
  items.length < 3 ? items.join(` ${word} `) : `${items.slice(0, -1).join(", ")}, ${word} ${items.at(-1)}`;
export const baths = (n) => `${n} ${n === 1 ? "bath" : "baths"}`;
export const approved = terms.status === "approved";
export const quoteNote = "Every event is different, so we quote each one individually. These are starting prices.";

export const eventTypes = [
  { key: "wedding", slug: "weddings", name: "Weddings", single: "Wedding", blurb: "Ceremony, reception, or both, with your wedding party staying on site." },
  { key: "elopement", slug: "elopements", name: "Elopements and micro-weddings", single: "Elopement or micro-wedding", blurb: "A small ceremony for you and your closest people. Vow renewals too." },
  { key: "rehearsal", slug: "rehearsal-dinners", name: "Rehearsal dinners and welcome parties", single: "Rehearsal dinner or welcome party", blurb: "Gather everyone the night before, whether or not you marry here." },
];

// Fee lines for one venue and one event type, in plain words.
export function feeLines(v, key) {
  const f = v.terms.fees[key];
  if (!f) return [];
  const rows = Array.isArray(f) ? f : [f];
  return rows.map((r) => ({ guests: r.min ? `${r.min} to ${r.max} guests` : `Up to ${r.max} guests`, fee: `From ${money(r.fee)}`, raw: r.fee }));
}
export const fromFee = (key) => money(Math.min(...venues.flatMap((v) => feeLines(v, key).map((l) => l.raw))));
