# Albania Beaches

Live beach conditions for Albania, in the spirit of [beaches.mt](https://www.beaches.mt/): sea and air temperature, waves and wind for 41 beaches from Velipojë to Ksamil, plus Lake Ohrid.

- **Home**: every beach grouped by region, with a "Top beaches" row and a swimming status for each.
- **Beach pages** (`/beaches/dhermi`): current readings, the next 24 hours, how to get there, directions.
- **Map** (`/map`): every beach as a coloured pin (Leaflet + OpenStreetMap). `/map?beach=ksamil` zooms to one.
- °C / °F toggle, remembered per browser.

## How it works

- Beach data lives in [`src/data/beaches.ts`](src/data/beaches.ts): name, region, type, coordinates, description, access notes.
- Conditions come from [Open-Meteo](https://open-meteo.com/), free and without an API key:
  the Marine API for waves and sea temperature, the Forecast API for air, wind and sky.
  All beaches are fetched in two batched requests and cached for 30 minutes (Next.js ISR).
- The marine model works on a grid of a few kilometres, so neighbouring beaches often share a reading, as on beaches.mt.
- The status (Calm / Swimming conditions / Medium hazard / High hazard) is a rough rule on wave height and wind speed in
  [`src/lib/conditions.ts`](src/lib/conditions.ts). It is guidance, not an official flag.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests
npm run typecheck
npm run build
```

No environment variables are needed. Deploys to Vercel as-is.

## Next steps

- Check each beach's coordinates on the map and fix any that are off (they are approximate).
- Add photos (e.g. Cloudinary or `public/beaches/<slug>.jpg`) and show them on the cards.
- Albanian and Italian translations.
- Guides pages (best beaches for families, boat-only coves, how to get to Gjipe…).
- Blue Flag beaches and official water-quality results from the National Environment Agency.
