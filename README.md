# 🧭 TravelMate

Everything you need to know before you go — in one screen. Search a city, pick
your travel dates, and get the weather, places to visit, a packing list, areas to
avoid, emergency contacts, and good-to-know tips.

Built with **React + TypeScript + Vite + Tailwind CSS**. Runs in any modern
browser.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173 (or :5174 if busy)
```

Other scripts: `npm run build` (production build), `npm run preview`,
`npm run lint`.

## How it works

| Section | Source | API key |
|---|---|---|
| City search / autocomplete | [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) | none |
| Weather (forecast ≤16 days, else last-year seasonal estimate) | [Open-Meteo](https://open-meteo.com/) | none |
| City hero photo | [Wikipedia REST API](https://en.wikipedia.org/api/rest_v1/) | none |
| Emergency contacts | Bundled dataset (`src/data/emergency.ts`) | none |
| Places / Pack / Avoid / Tips | Curated data for demo cities (`src/data/cityContent.ts`) | none in v1 |

**v1 is completely key-less.** The four content tabs ship with curated data for
demo cities (Tokyo, Paris, New York, London, Rome) and show an "AI coming soon"
placeholder for other cities. `getCityContent()` is the single swap-point: replace
it with a Claude API call (behind a serverless proxy) to generate those sections
for any city — no UI changes needed.

## Project structure

```
src/
  App.tsx                # shell: planner <-> briefing
  types.ts               # shared types
  lib/
    geocoding.ts         # city search (Open-Meteo)
    weather.ts           # forecast + seasonal fallback
    photo.ts             # Wikipedia hero photo
    weatherCodes.ts      # WMO code -> label + emoji
    format.ts            # date / label helpers
  data/
    emergency.ts         # emergency numbers by country
    cityContent.ts       # curated tab content (Claude-ready)
  components/
    TripPlanner.tsx      # start screen (search + dates)
    SearchBar.tsx        # debounced autocomplete
    HeroBanner.tsx       # photo + city + dates
    Tabs.tsx             # tab bar
    Briefing.tsx         # results view, orchestrates tabs
    tabs/                # WeatherTab, EmergencyTab, ListTab
docs/                    # deliverable doc, wireframes, screenshots
scripts/build_docx.py    # generates the deliverable .docx (needs python-docx)
```

See [`docs/DELIVERABLE.md`](docs/DELIVERABLE.md) for the full project write-up.
