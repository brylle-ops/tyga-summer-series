# How to bring the singlet back

On 3 Dec 2026 the $15 singlet was switched **off** because the series is free to join and the singlet may not be
ready in time. Nothing was deleted. The shop, checkout, Square payment code, admin orders and database tables are all
still in the project. A single switch hides them.

## The switch

`lib/features.ts`:

```ts
export const SINGLET_ENABLED = false;   // change to true to bring the singlet back
```

## To restore (about 10 minutes)

1. Open `lib/features.ts` and change `false` to `true`.
2. Run `npm test && npm run build` (both must pass).
3. Push: `git add . && git commit -m "Bring the singlet back" && git push`. Vercel deploys automatically.
4. Put the two weekly missions back (Supabase → SQL Editor):
   ```sql
   update missions set title='Collect your singlet', detail='Pick it up at The Yard' where title='Invite a friend to the Series';
   update missions set title='Wear your singlet to training', detail='Show it off' where title='Plan your Week 3 sessions';
   ```
   (Only needed if you ran `supabase/migrations/0015_free_join_missions.sql`.)
5. Check Square is still correct (Vercel → Environment Variables): `SQUARE_ENVIRONMENT=production`, `SQUARE_ACCESS_TOKEN`,
   `SQUARE_LOCATION_ID`, `SQUARE_WEBHOOK_SIGNATURE_KEY`, `SQUARE_WEBHOOK_URL`. They were left in place.
6. Click through once: Welcome → Shop → pick singlet → checkout. Buy and refund one $15 singlet to test.

## What comes back when the switch is `true`

- Welcome page "Shop the Summer Series" button, Home promo card, "Shop" row in More, Series page singlet photo + button.
- `/shop`, `/join/singlet`, `/join/checkout`, `/join/confirmed` (order page).
- "Exclusive singlet" row in the Series Overview, and the singlet / payment lines in the Privacy page.
- Admin: "Orders & shirts" tile, "Orders" tab, "singlets paid" count on Members. Supplier CSV is at `/admin/singlets.csv`.

## What was left alone (so nothing needs restoring)

- Square webhook `/api/square/webhook`, payment tables and registrations table.
- `lib/singlet.ts`, `lib/checkout.ts`, `lib/square.ts`, `scripts/square-setup.mjs`, singlet tests.
- Anyone who already paid keeps their order page. Staff can still open `/admin/orders` by typing the address.

## Safety net: the exact version from before

Git tag `before-singlet-removal` points at the last version with the singlet fully on (commit `174ac1b`).

- Look at it: `git checkout before-singlet-removal` (then `git checkout main` to come back).
- Copy one file back from it: `git checkout before-singlet-removal -- path/to/file`
- A zip of that exact version (no node_modules, no secrets): `Downloads\tyga-summer-series-backup-singlet-on\tyga-summer-series-singlet-on.zip`.
- The tag is also on GitHub: https://github.com/brylle-ops/tyga-summer-series/tags
