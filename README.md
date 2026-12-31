# Ridesure website

Proof of concept for the new Ridesure website. The homepage is Draft 2, based on the Framer design.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or later.

```sh
npm install
npm run dev
```

Then open http://localhost:4321/ridesure-poc. `npm run build` makes the finished site in `dist/`.

## Where things are

| To change | Edit |
| --- | --- |
| Which homepage sections show, and their order | `src/pages/index.astro` |
| The same for the Taxi Insurance page | `src/pages/taxi-insurance.astro` |
| The wording or layout of one section | its file in `src/sections/` |
| The curved transition between two sections | `src/components/Swell.astro`, placed between sections in `src/pages/`. Its `from` and `to` are the backgrounds of the sections above and below |
| What each policy covers | `src/data/cover.ts` |
| Brand colours | the top of `src/styles/global.css` |
| Phone, email, address, legal text, menus and links | `src/data/site.ts` |
| Photos | `src/assets/` |

Built with [Astro](https://astro.build), which turns the sections into plain HTML pages.

## Publishing

Every push to `main` updates the GitHub Pages site, using `.github/workflows/pages.yml`. In the repository settings, Pages must have **GitHub Actions** as its source.

## Still to do

- **Pages:** only the homepage and the Taxi Insurance page exist. Links to other pages point to homepage sections until those pages are built (`links` in `src/data/site.ts`).
- **Placeholders:** the three testimonials (`src/sections/Testimonials.astro`) and the three articles are sample content.
- **Cover to confirm with Ridesure:** the "Ask us" values for delivery drivers in `src/data/cover.ts`.
- **Legal wording:** Ridesure needs to approve the insurer statement in the footer.
- **Before launch:** remove the `noindex` line in `src/layouts/Base.astro`.
