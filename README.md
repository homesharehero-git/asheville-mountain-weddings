# Asheville Mountain Weddings

Wedding and event site for two HomeShareHero estates near Asheville, NC: Winghaven Estate (Fletcher) and
Lake Drive Estate (Candler). Built with [Astro](https://astro.build), hosted on Netlify.

## Day to day

| Task | How |
| --- | --- |
| Run locally | `npm install`, then `npm run data && npm run dev` |
| Build | `npm run data && npm run build` (Netlify runs this) |
| Change fees or event rules | Edit `src/data/terms.json` |
| Change venue copy, spaces, or photo picks | Edit `src/data/venues.json` (`photo` numbers index into that venue's list in `photos.json`) |
| Refresh capacity, photos, or reviews | Ask Claude (Hospitable connector) to re-export `hospitable-properties.json`, `photos.json`, and `reviews.json` |
| Inquiry emails | Netlify → Site configuration → Notifications → Form submission notifications (form name `event-inquiry`) |

## Pages

`/`, `/venues/`, `/venues/winghaven-estate/`, `/venues/lake-drive-estate/`, `/weddings/`, `/elopements/`,
`/rehearsal-dinners/`, `/pricing/`, `/faq/`, `/inquire/`, `/thanks/`.

Lodging links go to the homes' direct-booking pages on homesharehero.com.
Branch and preview deploys send `X-Robots-Tag: noindex` so only production is indexed.
