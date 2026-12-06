# Asheville Mountain Weddings website: working notes

Astro static site for ashevillemountainweddings.com, hosted on Netlify. Sister site to homesharehero.com
(repo homesharehero-git/homesharehero-website), which handles direct booking for lodging.

## Publishing
- Do new work on a branch and show the owner a private Netlify draft preview (branch deploy).
- Merge to `main` (production) only when the owner says "Publish".
- `src/data/terms.json` has `"status": "proposed"` until the owner approves fees and rules. While it's proposed,
  every page shows a red "Preview only" banner. Set it to `"approved"` only on the owner's word.

## Facts
- Never invent facts: capacity, event rules, pricing, distances, amenities, or claims. Ask the owner.
- Overnight capacity, bedrooms, baths, beds, and check-in times come from `src/data/hospitable-properties.json`
  (Hospitable snapshot), never typed by hand. Venue copy in `src/data/venues.json` may only state what the
  Hospitable listing, its photo captions, or public guest reviews support.
- Event fees, guest limits, and rules live only in `src/data/terms.json`. They were proposed by Claude at the
  owner's request and need the owner's approval.
- Winghaven has a new hot tub (owner confirmed, December 2026). A November 2025 review says there was none at the time.
- Event fees are starting prices. The owner quotes every event individually, so never present a fee as fixed.
- Lake Drive Estate is not part of the Biltmore Estate or the Biltmore Lake community, and the lake is private. Keep that note.

## Writing style
- Use the Oxford comma in every list of three or more. Code that joins lists uses `list()` in `src/lib/util.js`.
- Plain, warm, specific copy. Short sentences. No hype words ("nestled", "boasts", "unparalleled", "breathtaking").
- Quote guest reviews word for word from the public review text only. Never use private feedback or guest names.
- Don't copy the Hospitable listing descriptions wholesale (homesharehero.com already shows them; duplicate text hurts SEO).
