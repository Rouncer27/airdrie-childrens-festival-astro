## Project

Static single-page Astro site deployed to Netlify. There is no CMS or backend: all content is hardcoded. See README.md for structure.

- Page copy lives in `src/data/home/homeData.js` and is passed to section components as a `data` prop. Edit content there, not in the components.
- Images live in `src/assets/` and render through `astro:assets` (`<Picture>`), never as raw `<img>` tags pointing at `public/`.
- Styles are SCSS. Each component has its own `.scss` beside it, using `src/styles/abstracts` for colours, fonts and breakpoints. `1rem = 10px`.
- No React or other UI framework. Add one only if an interactive island is genuinely needed.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
