# Fieldline

A Next.js App Router site with React, TypeScript, Tailwind CSS, Framer Motion and a locally bundled Inter variable font.

## Run

Use Node.js 22 or 24 and npm. Run `npm ci`, then `npm run dev`. Visit http://localhost:3000. For the optimized version, run `npm run build` and `npm start`.

## Verify

With the server running locally, use `npm test`. The Playwright suite uses Chromium at `/usr/bin/chromium` if installed. Otherwise run `npx playwright install chromium` or set `CHROME_PATH`. Set `PORT` if the server uses a different port. Tests cover layout, navigation, the packing list, itinerary, pricing and request storage. The form test writes and removes its own test record.

## Design reference

The webpage in the uploaded video is approximately 528 × 300 pixels. The 21-second view sets the layout. The wordmark uses scalable custom outlines in `app/wordmark.tsx`. The reconstructed hero is based on the clearer scenery at 11.12 seconds. The skyline mask in `public/sky.svg` follows the ridgeline at the same 1672 × 941 coordinates as the photograph. Replace both together if changing the landscape. The scene and type move separately on scroll. Reduced-motion preferences disable parallax.

The palette comes from these sampled points in `public/bregaglia.webp`.

| Color | Sample (x, y) |
| --- | --- |
| Sky #5A96DA | 1600, 0 |
| Snow #FCF8F5 | 786, 447 |
| Gold #FEBA56 | 569, 905 |
| Charcoal #242424 | 809, 878 |
| Paper #F7F2E8 | 1070, 434 |
| Brown #7D5129 | 120, 604 |

## Content and enquiries

Trek 04, the eight remaining places, distance, climb, nights and starting price are static transcriptions from the recording. The small corner annotations use approximate location details. The photographs were generated for the recreation. The guide, journal entry, route narrative and summer 2027 departures are illustrative. Replace them with operator-approved content before publication. The packing checklist is stored in the visitor’s browser.

The POST endpoint at `/api/enquiries` validates the date, group size, name and email. It saves one JSON file per enquiry under `.data/enquiries/` on the server. The directory is private to the server and excluded from the source archive. This requires a writable Node.js environment with persistent storage. No email, payment, inventory or confirmed reservation service is connected. For a live launch, connect the operator's booking system, verify availability and prices, and set up a privacy notice, retention limits, abuse controls and secure staff access.
