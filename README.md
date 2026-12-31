# RideSure website

Proof of concept for the new RideSure website. The homepage is Draft 2, based on the Framer design.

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
| The questions in the taxi quote form | `src/data/taxi-quote.ts` |
| How the quote form looks and works | `src/sections/QuoteForm.astro` and `src/components/form/` |
| The wording or layout of one section | its file in `src/sections/` |
| The curved transition between two sections | `src/components/Swell.astro`, placed in `src/pages/index.astro` |
| What each policy covers | `src/data/cover.ts` |
| Brand colours | the top of `src/styles/global.css` |
| Phone, email, address, legal text, menus and links | `src/data/site.ts` |
| Photos | `src/assets/` |

Built with [Astro](https://astro.build), which turns the sections into plain HTML pages.

## Publishing

Every push to `main` updates the GitHub Pages site, using `.github/workflows/pages.yml`. In the repository settings, Pages must have **GitHub Actions** as its source.

## Still to do

- **Taxi quote form:** it doesn't send or save anything yet. It needs a secure place to send details and files to, then remove the preview wording in `src/sections/QuoteForm.astro`. The current form also looks up the vehicle by registration and the address by Eircode; this one asks for them.
- **Form wording to confirm with RideSure:** some questions are shortened from the current form, including the consent to keep details for 12 months.
- **Pages:** only the homepage, the Taxi Insurance page and the taxi quote form exist. Links to other pages point to homepage sections until those pages are built (`links` in `src/data/site.ts`).
- **Online account:** "Access your policy online" (`src/sections/PolicyPhone.astro`) shows an online account and payments, which have not been built. Its copy is a draft and the phone shows example details.
- **Placeholders:** the three testimonials (`src/sections/Testimonials.astro`) and the three articles are sample content.
- **Cover to confirm with RideSure:** the "Ask us" values for delivery drivers in `src/data/cover.ts`.
- **Legal wording:** RideSure needs to approve the insurer statement in the footer.
- **Before launch:** remove the `noindex` line in `src/layouts/Base.astro`.
