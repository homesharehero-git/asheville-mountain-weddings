// Merges the Hospitable snapshot, photos, reviews, venue copy, and event terms into src/data/built.json.
// Capacity, bedrooms, baths, and check-in times always come from Hospitable, never from hand-typed copy.
import { readFileSync, writeFileSync } from "node:fs";
const dir = new URL("../src/data/", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, dir), "utf8"));
const hosp = read("hospitable-properties.json").data;
const photos = read("photos.json");
const reviews = read("reviews.json");
const { venues } = read("venues.json");
const terms = read("terms.json");

const time = (t) => { const [h, m] = t.split(":").map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
const out = venues.map((v) => {
  const p = hosp.find((x) => x.id === v.id);
  if (!p) throw new Error(`No Hospitable data for ${v.name} (${v.id})`);
  if (!p.house_rules?.events_allowed) throw new Error(`${v.name} does not allow events in Hospitable. Fix the listing or remove the venue.`);
  const t = terms.venues[v.key];
  if (!t) throw new Error(`No event terms for ${v.key} in terms.json`);
  const beds = (p.room_details || []).flatMap((r) => r.beds || []);
  const count = (type) => beds.filter((b) => b.type === type).reduce((n, b) => n + (b.quantity || 1), 0);
  return {
    ...v,
    overnightGuests: p.capacity.max, bedrooms: p.capacity.bedrooms, bathrooms: p.capacity.bathrooms,
    beds: beds.reduce((n, b) => n + (b.quantity || 1), 0), kingBeds: count("king_bed"),
    checkin: time(p.checkin), checkout: time(p.checkout), pets: !!p.house_rules.pets_allowed,
    photos: photos[v.id] || [], reviews: reviews[v.id] || null, terms: t,
  };
});
writeFileSync(new URL("built.json", dir), JSON.stringify(out, null, 1));
console.log(out.map((v) => `${v.name}: sleeps ${v.overnightGuests}, ${v.bedrooms} BR, ${v.bathrooms} BA, ${v.photos.length} photos, ${v.reviews?.featured.length} reviews, events up to ${v.terms.maxEventGuests}`).join("\n"));
console.log(`terms status: ${terms.status}`);
