# ahmedsaakr2007-arch.github.io

The portfolio site of Ahmed Sakr, served by GitHub Pages at https://ahmedsaakr2007-arch.github.io/.

One static page: `index.html` holds the markup, the styles and the script. No build step, no server.

## What is in it

- The hero: portrait, availability badge, four counters (25 Python projects, 5 C++ tools, 9 other projects, 39 in all) and the social links.
- About, the tech stack with its category filter, the featured project cards, the full projects table, the services, the experience cards and the contact section.
- `assets/img/` the images the page uses (WebP), `share.jpg` the link preview image, `robots.txt` and `sitemap.xml` for search engines.
- `v1/` the earlier version of the page, kept as it was.

## Running it locally

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server

## Notes

- The counters and the sentences that count projects are part of the page; when a project is added or removed they are updated with it.
- The page works without JavaScript: the sections are visible and the counters show their real numbers. It also honours the reduced-motion setting.
- Each card and each table row links to the project's source repository, and to the live demo where there is one.

## Licence

MIT, in [LICENSE](LICENSE). The portrait is Ahmed Sakr's own, and the project screenshots are of his own projects.
