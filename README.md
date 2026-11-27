# Airdrie Children’s Festival

Single-page farewell site for the Airdrie Children’s Festival Society, built with Astro and deployed statically on Netlify.

**Stack:** Astro 7 · SCSS · GSAP · sitemap + Organization schema. No CMS or backend: all content is hardcoded.

Built from our Astro starter conventions, with the WordPress, React and contact form pieces removed.

## Setup

```sh
npm install
cp .env.example .env   # set PUBLIC_SITE_URL
npm run dev
```

Set `PUBLIC_SITE_URL` in Netlify too (Site configuration > Environment variables). It drives canonical tags, the sitemap, robots.txt and schema; without it they fall back to `https://example.com/`.

## Editing content

| What                                         | Where                       |
| -------------------------------------------- | --------------------------- |
| Board update copy, date, signature, page SEO | `src/data/home/homeData.js` |
| Site name, fallback description, schema      | `src/data/siteData.js`      |
| Logo / banner photo                          | `src/assets/`               |
| Favicon, social share image (1200×630)       | `public/`                   |
| Brand colours and fonts                      | `src/styles/abstracts/`     |

## Project structure

```text
src/
  assets/                       Logo and banner photo (optimized by astro:assets)
  components/
    common/                     Shared across every site
      shared/                   Button, Headline, Paragraph, Wrapper, Wysiwyg
      Logos/ NotFound/ Seo/
    Home/                       Home page sections: Farewell, KidsBanner
  data/                         siteData.js + home/homeData.js (page content)
  layouts/                      Layout (SEO head), Header (logo)
  pages/                        index, 404, robots.txt
  styles/                       abstracts (colors, fonts, breakpoints), global, utils (mixins)
  utils/                        GSAP scroll animations
```

## Styling conventions

- `html { font-size: 62.5% }`, so `1rem = 10px`.
- Component styles live beside the component (`farewell.scss` next to `Farewell.astro`) and `@use` the abstracts:
  `@use "../../../styles/abstracts/" as *;`
- Fluid type: `@include utils.font-sizer($minFont, $maxFont, $minScreen, $maxScreen, $mobileFont)`.
- Shared classes: `.hl-one`–`.hl-four`, `.p-one`–`.p-three`, `.btn-one`–`.btn-three`, `.wrap-stand` / `.wrap-med` / `.wrap-big`.

## Animations

Add `data-animate` to any element:

- `data-animate="fade-up"`: fades and rises in on scroll
- `data-animate="stagger"`: animates each child in turn
- `data-animate="focus"`: an image sharpens from a blur once loaded
- `data-animate-delay="0.2"`: optional delay in seconds

Content stays visible when JavaScript is off or the visitor prefers reduced motion.

## Commands

| Command           | Action                          |
| ----------------- | ------------------------------- |
| `npm run dev`     | Dev server at `localhost:4321`  |
| `npm run build`   | Build to `./dist/`              |
| `npm run preview` | Preview the build               |
| `npm run format`  | Format everything with Prettier |
