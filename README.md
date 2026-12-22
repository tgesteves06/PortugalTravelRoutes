# Portugal Travel Routes

Authentic road trips, scenic drives and hidden gems, created by Portuguese locals.

Static site (HTML, CSS, JavaScript). Open `index.html` in a browser.
Languages: English (default), Portuguese, Spanish, French.

## Pages for search engines

Each route has its own page in each language: `/route/<id>/` (English) and
`/pt/route/<id>/`, `/es/route/<id>/`, `/fr/route/<id>/`, plus the home pages `/pt/`, `/es/`, `/fr/`.
They are made from `index.html` and the data files, with their own title, description,
language alternates, social preview and structured data. The sitemap is made at the same time.

After changing `index.html`, a route, a place or a translation, run:

    node tools/build-pages.js

and commit the changed pages together with the change.

## Files

- `js/routes.js` – all routes (one block per route)
- `js/places-*.js` – the place cards (English and Portuguese texts)
- `js/content-es-*.js`, `js/content-fr-*.js` – Spanish and French texts of places, routes and legal pages,
  added by `js/content-merge.js`
- `tools/build-pages.js` – makes the pages per route and language and `sitemap.xml`
- `js/icons.js` – illustrated stop symbols (castle, belem, pastry, wine…)
- `js/i18n.js` – interface texts in the four languages
- `js/map-data.js` – district map of mainland Portugal
- `js/main.js` – map drawing, pages and interactions

## Adding a route

Copy a route block in `js/routes.js`:

- `type`: `getaway` (2 days, one base with activities around), `medium` (5 days) or `long` (7 days)
- `stops` in travel order (north to south), each one:
  - `kind: "main"` – a base where you sleep: `dayFrom`, `dayTo`, `district`, `overview`
  - `kind: "via"` – a must-see on the way: `category`, `text`
  - getaways: first stop `kind: "base"` (the hotel), then `kind: "activity"` stops around it
- optional `photo` (path to the main photo shown on the home page card)
  - `name`, `lat`, `lng`, `icon` (key from `js/icons.js`), optional `km`
- Texts are `{ en, pt, es, fr }`

## Credits

District boundaries: Direção-Geral do Território (DGT), ODbL 1.0, via geoBoundaries.
Spain outline: Natural Earth (public domain).

Photos: Wikimedia Commons, free licences (CC BY / CC BY-SA). Author and licence
are listed in `js/photos.js` and shown next to each photo on the site.

## Domain

The site is prepared for **portugaltravelroutes.com** (`CNAME`, canonical URL,
social preview tags, `robots.txt`, `sitemap.xml`). Nothing is published until
hosting is switched on and the domain's DNS points to it.

Photos are linked to places in `js/place-photos.js` (ids from `js/photos.js`).
To add your own photo: put the file in `images/`, add an entry to `js/photos.js`
with author and licence, and add its id to the place in `js/place-photos.js`.

## Settings before launch (`js/config.js`)

- `contactEmail` – shown in the footer ("Contact us", with a "Copy email" button) and in the privacy policy.
- `social` – links to the social network pages; only the ones filled in appear.
- `affiliates.booking` / `affiliates.activities` / `affiliates.carRental` – link formats from the partner programmes. While empty, the buttons stay hidden.

The site collects no personal data: no forms, accounts, newsletter, analytics or cookies.
Fonts are served from `fonts/` (SIL Open Font License) and a Content Security Policy only allows the site's own files.
