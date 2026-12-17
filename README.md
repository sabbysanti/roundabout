# Roundabout

A daily trivia game: five categories (Ballpark, Where & When, Wordplay, Pecking Order, Wild Card), a random game type in each round, a daily puzzle and an endless mode.

It runs on Cloudflare's free plan as one Worker with static assets and a D1 database.

- `public/` is the game page. Static files are served free and without limit.
- `src/index.js` routes `/api/*` to the backend; everything else is a static file.
- `src/api/`:
  - `GET /api/daily?date=YYYY-MM-DD` returns that day's five rounds. Only dates around "today" are served, so future puzzles stay hidden.
  - `GET /api/endless` returns one random round.
  - `POST /api/result` stores a daily score and returns the player's percentile.
  - `GET|POST /api/vote` serves and stores the daily opinion question. Once a question has 200 votes, Majority Rules uses the live split.
- `src/lib/data.js` is the puzzle bank. It is bundled into the Worker and never served as a file.
- `schema.sql` creates the database tables (already applied to the `roundabout` D1 database).

## Free-plan limits

100,000 API requests a day, 5 million database rows read and 100,000 written a day. Static files don't count.

## Local development

```
npm install
npm run db:init:local
npm run dev
```

## Deploy

`npx wrangler deploy` (after `npx wrangler login`), or ask Claude to deploy through the Cloudflare connector.

## Content to-do before launch

- Majority Rules: replace the sample percentages in `src/lib/data.js` with real YouGov or Pew results, and set `src` on each question so the credit line shows. Keep the game ad-free while any poll data is used.
- Replace generated sounds with recorded clips (CC0 / CC BY from Freesound, or the Sonniss GDC bundle) and add a credits page.
- Grow the puzzle bank to about 30 days per category.
