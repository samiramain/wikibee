# WikiBee: maintenance guide

WikiBee is a static contributor hub for the Honeybee project (Outlier). No build step.

- Live site: https://samiramain.github.io/wikibee/ (GitHub Pages, branch `main`, folder `/`)
- Claude artifact copy: https://claude.ai/artifact/PMA3UFQwJWh8mgH1T55joo (shared as "anyone with the link")

The owner sends updates as pasted community posts, daily threads, PDFs, screenshots or videos. Turn them into hub content, check, then publish to both places.

## Files

| Path | What it holds |
|---|---|
| `content/status.js` | Quick status: `sxs` ("downtime" or "live"), `asOf`, `thread` (latest daily thread URL), `threadDate`, `updated` (top-bar date) |
| `content/sxs.js` | Honeybee SxS: overview, team updates, clarifications log, quick reference, guideline sections 1–19, Spark & Argon |
| `content/v2.js`, `content/agentic.js` | V2 and Agentic: the official "Honeybee V2 New Guidelines" (one guide for Default, V2 and Agentic; doc link in `v2.js`) plus team posts |
| `content/shared.js` | Account Hydration, Eval Sandbox, Writing Rubrics |
| `content/hub.js` | Home, The Hive (start, status, contact, help, subscriptions, recorder, troubleshooting, examples), Toolkit, Library (media, links, updates, sources) |
| `content/ai.js` | Shared AI layer: hub pages as a searchable knowledge base, Claude engines (the artifact `sample` capability in the Claude copy; an optional Anthropic API key elsewhere, SDK pinned at 1.12.0 from jsDelivr), file reading for any file type (text, PDF via pdf.js, JSON/trajectory.json, HTML/MHTML, Office and OpenDocument files, ZIP; images and video frames as images), safe Markdown |
| `content/ask.js` | Ask WikiBee (page `ask`) |
| `content/magic.js` | The private page `magic` (Toolkit), sealed with AES-GCM under a key derived from its PIN; the gate in `hub.js` opens it in the browser. Only the owner has the PIN. To change the page: `node tools/seal.mjs open <file outside the repo>`, edit, then `node tools/seal.mjs close <file>`. Never commit the plaintext or the PIN, and don't describe the page in the repo, on the site or in commit messages. Keep it out of search (`nosearch: true`) and Ask WikiBee. |
| `index.html` | Shell: styles, navigation, search, theme switch, bee animations, page registry |
| `img/`, `media/` | WebP screenshots and the walkthrough video |
| `tools/check.js` | Full site check (Playwright) |
| `tools/build_artifact.py` | Builds `.artifact/index.html` for the claude.ai copy |
| `tools/seal.mjs` | Opens and reseals `content/magic.js` (asks for the PIN) |

Pages are registered with `HB.add({ id, ws, group, title, nav, num, badge, lede, chips, src, srcNote, keywords, body, after })`. `ws` is `sxs`, `v2`, `agentic`, `shared` or `hub`; pages appear in the sidebar in registration order, grouped by `group`. `body` is an HTML string in a template literal. Ids are plain hash names (letters, digits, hyphens), linked as `href="#id"`.

## Routine updates

- **Downtime starts or ends:** edit `content/status.js` only. Text that depends on it lives in `data-when="downtime"` / `data-when="live"` blocks; dates fill from `data-status-text="asOf"` etc.; thread links with `data-thread` follow `thread`.
- **New daily thread:** set `thread` and `threadDate` (and `asOf`, `updated`) in `status.js`. Rewrite the notices table on the `status` page in `hub.js`. Add dated items to `sxs-updates` in `sxs.js` and to "Latest from the team" on the home page. Fold any changed rule into the page it affects.
- **New post, guide or rule:** update the affected pages. Mark team-post content with `<div class="co team">` and its date. Give new pages `badge: "new"`. Log the change on the `updates` page in `hub.js`.
- **Screenshots:** save as WebP in `img/` (max ~1600px wide). Black out email addresses, passwords and any real person's contact details first. Strip personal query parameters (such as `?u=`) from pasted community links.

## Content rules

- Restate sources faithfully. Never invent rules, hours, roles, links or numbers. When two sources disagree, say so on the page rather than picking one.
- Use the hub's existing components (`.co` callouts, `.fields`, `ol.steps`, `.tw` tables, `.chk` checklists, `.ex` examples). Before adding a CSS class, make sure the name is not already used: a generic name once turned every small button into a full-screen layer.
- Colors come from the theme tokens in `:root` so light and dark both work. Animations must respect `prefers-reduced-motion`.

## Check, then publish

1. `node tools/check.js` must print `ALL CHECKS PASSED`.
2. Commit, then `git push origin main`. GitHub Pages redeploys in one to two minutes.
3. Claude copy: run `python3 tools/build_artifact.py`, then publish `.artifact/index.html` with the Artifact tool, `url` set to the artifact link above, `root` set to the repository folder, and `files` listing the changed `content/`, `img/` or `media/` files. The copy declares `capabilities: {sample: {images: true}, downloads: true}` for Ask WikiBee and the private page (images: screenshots and video frames sent to Claude); leave `capabilities` out of routine publishes so the stored declaration carries forward.
