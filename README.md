# Olcan Askar — CV site

A single-page CV and project portfolio built from the public GitHub profile
[github.com/olcanaskar](https://github.com/olcanaskar). Warm editorial layout,
real project screenshots, filtering, dark/light screenshot swap, copy-email,
a mobile menu, and a print stylesheet for saving a clean PDF CV.

No build step and no JavaScript dependencies. Just HTML, CSS and vanilla JS.

## Run it

Open `index.html` directly, or serve the folder:

```powershell
cd C:\Projects\olcan-askar-cv
python -m http.server 4173
```

Then visit <http://localhost:4173>.

The fonts (Instrument Serif, Inter Tight, JetBrains Mono) load from Google
Fonts. Without a connection the site falls back to system serif, sans and mono
faces; everything else works offline.

## Fill in the placeholders

Search `index.html` for `[` — there are three intentional placeholders:

| Placeholder | Where | Suggested value |
| --- | --- | --- |
| `[Your city]` | Hero profile card, **Based in** | e.g. `Istanbul, Türkiye` |
| `[University name]` | About → Education | Your university |
| `[Expected graduation year]` | About → Education | e.g. `2028` |

Once those are filled, the page is complete. To change the email address,
search `index.html` for `aabdullaholcan@gmail.com` and change every occurrence:
the profile card, the mobile menu, the contact section and the JSON-LD block.
Copy buttons read their address from the `data-copy-email` attribute; mail links
use the `mailto:` href. Update the email in this README too.

## Editing projects

Each project is an `<article>` with `data-project` and a category:

```html
<article class="project-card" data-project data-category="apps">
```

Categories used by the filter buttons:

- `apps` — HanyuPick, My Library, Cipher Translator
- `extensions` — Translate Selection
- `backend` — Tasks API
- `devtools` — the three OpenCode / Antigravity / Telegram plugins

If you add or remove a project, also update:

- the filter button counts (`All 8`, `Apps 3`, …),
- the “eight public projects” line in the Selected work intro,
- the stats strip (projects, platforms, ciphers, tests),
- the language mix percentages.

Rows for the two coursework entries are plain links in the Coursework section;
they are not affected by the project filters.

## Data snapshot

The site content reflects the public GitHub profile and repositories as of
**26 November 2026**:

- 11 public repositories, 10 of them original (the `opencode` fork excluded)
- Selected work: 8 projects
- Stats: 4 platforms, 13 cipher/codec modes, 69 API tests
- Language mix: GitHub Linguist byte counts across the 10 original repos
  (TypeScript 70.7%, JavaScript 15.6%, CSS 6.2%, HTML 3.4%, Python 2.0%,
  TeX 1.4%, other 0.7%)

If the repositories change, update the text and numbers manually. The site
deliberately avoids the GitHub API at runtime, so it cannot hit a rate limit
and works offline.

## Assets

All screenshots come from the projects' own repositories and were converted to
WebP (720–1280 px wide) for fast loading:

- `hanyupick-raw-*.webp` — HanyuPick `docs/screenshots/raw`
- `translate-selection*.webp` — Translate Selection `assets`
- `my-library-desktop.webp` — My Library `docs`
- `cipher-*.webp` — Cipher Translator `docs/screenshots`
- `antigravity-panel.webp` — Antigravity Usage Meter `assets`

The two developer-tool cards without suitable screenshots (OpenCode Usage
Meter and Telegram Notify) use small HTML/CSS mockups based on their READMEs.

## Print / PDF CV

Click **Print CV** in the header, the contact section, or the mobile menu. The
print stylesheet hides navigation, filters, screenshot frames and buttons,
turns the contact section white, and lays the CV out in a compact, readable
format — typically three A4 pages. In Chrome or Edge choose **Save as PDF**.

## Deploy (when ready)

The site has no build step and uses relative paths, so any static host works.
The folder is already a Git repository with an initial commit. To publish it on
GitHub Pages:

```powershell
cd C:\Projects\olcan-askar-cv
gh repo create olcan-askar-cv --public --source=. --remote=origin --push
```

Then open **Settings → Pages** on GitHub, choose **Deploy from a branch**,
`main` / `/ (root)`, and save. The site will be available at
`https://olcanaskar.github.io/olcan-askar-cv/`.

## Structure

```
index.html              all content and project cards
assets/css/styles.css   design system, layout, responsive, print
assets/js/main.js       menu, filters, reveal, copy, print, nav state
assets/img/             WebP screenshots used on the page
assets/favicon.svg      OA favicon
```
