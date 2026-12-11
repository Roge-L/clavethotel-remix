# Clavet Motor Inn

Marketing and booking site for [Clavet Motor Inn](https://www.clavethotel.com) —
motel, café and bar in Clavet, Saskatchewan.

Built with [React Router 7](https://reactrouter.com) (framework mode) and
deployed to Cloudflare Pages.

## Development

```sh
npm install
npm run dev
```

Booking notification emails go through Resend, which reads its key from a
Cloudflare binding. For local development, copy `.dev.vars.example` to
`.dev.vars` and fill it in.

```sh
npm run typecheck   # react-router typegen && tsc
npm run lint        # eslint (flat config)
npm run build
npm run preview     # build, then serve with wrangler
```

## Deployment

```sh
npm run deploy      # build + wrangler pages deploy
```

## Sale pages

`/for-sale` and `/for-sale/teaser` (print it to PDF) market the business.
Chinese is the same under `/zh`. They have their own header and footer.

- **Text:** `app/for-sale/content/`, one file per language. To add a language,
  add a file and list it in `index.ts`.
- **Photos:** `app/for-sale/photos.ts`. Missing photos show as marked spots in
  `npm run dev` only.
- **Pictures with text in them:** `public/sale/og-*.jpg` and `share-*.jpg`. If
  the price or headline changes, these need to be remade too.

### Where inquiries go

Each one is saved to a Cloudflare D1 database, then emailed to
`management@clavethotel.com` with a blind copy to a private inbox. Before the
first deploy:

1. Follow the D1 steps in `wrangler.toml`.
2. Add the private inbox:
   `npx wrangler pages secret put SALE_INQUIRY_BCC --project-name <project>`

Without step 1 no copy is kept; without step 2 only management@ gets the email.
To see every inquiry (`emailed = 0` means the email failed):

```sh
npx wrangler d1 execute clavet-inquiries --remote --command "SELECT * FROM sale_inquiries"
```

## Pages

`/` · `/dining` · `/events` · `/book` (plus `/book/success`) · `/for-sale`. Room rates render
on both the home page and `/book` from the same data.

## SEO

Business facts live in one place, [`app/data/site.ts`](app/data/site.ts) — name,
address, phone, hours, amenities and the room rate card. Both the rendered pages
and the Schema.org JSON-LD are generated from it, so structured data can't drift
from what's actually on the page (Google treats schema describing absent content
as spam).

- `app/lib/seo.ts` — `buildMeta()` builds title, description, canonical, Open
  Graph and Twitter tags for every route.
- `app/lib/structured-data.ts` — the Schema.org graph: `Hotel`/`LodgingBusiness`
  with per-room `HotelRoom` offers, plus `Restaurant`, `BarOrPub`, `WebSite`
  and `BreadcrumbList`.
- `app/routes/robots[.]txt.ts` and `app/routes/sitemap[.]xml.ts` are generated
  at request time from the same constants.

The site-wide JSON-LD graph is rendered directly in `root.tsx`'s `Layout`, not
via a `meta` export: a leaf route's `meta` **replaces** the root's rather than
merging, so anything that must appear on every page belongs in `Layout`.

### After deploying

1. Submit `https://www.clavethotel.com/sitemap.xml` in Google Search Console.
2. Validate a few pages with the
   [Rich Results Test](https://search.google.com/test/rich-results).
3. Keep the Google Business Profile's name, address, phone and hours identical
   to `app/data/site.ts` — inconsistent NAP data hurts local ranking.
