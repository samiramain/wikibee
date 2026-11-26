# WikiBee

Contributor hub for the Honeybee project: guidelines, checklists, tools and walkthroughs for Honeybee SxS, V2 and Agentic tasks.

Live site: https://samiramain.github.io/wikibee/

## How it works

A static site with no build step. `index.html` holds the layout, styles and app code; it loads its pages from `content/`, screenshots from `img/` and the walkthrough video from `media/`. Pages are addressed by hash, for example `#contact` or `#sxs-checklist`.

GitHub Pages publishes it from the `main` branch, root folder. `robots.txt` and a `noindex` tag keep it out of search engines; anyone with the link can still open it.

## Updating

Edit the page files in `content/` and push to `main`. Pages redeploys within a minute or two.
