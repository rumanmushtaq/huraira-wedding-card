# Huraira & Mawra wedding invite (Next.js)

Animated, interactive wedding invitation: velvet book that opens on tap, falling petals,
pull-to-reveal date scroll, live countdown, swipeable function cards, main Barat and Walima
cards, and a map card for Royal Palace, Tandliawala.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build a static site

```bash
npm run build
```

The finished site is written to the `out/` folder. Upload that folder to Netlify
(app.netlify.com/drop), or push the project to GitHub and import it on Vercel.

## Where to edit

- `lib/markup.ts` — all text: names, dates, times, venue, map link
- `lib/invite.js` — animations, countdown target date, function cards (the `F` list)
- `app/globals.css` — colours, fonts and layout
# huraira-wedding-card
