# Olcan Askar — CV

A one-page CV in a single 640px column. Plain HTML and CSS, no build step, no
frameworks, no external fonts, no analytics. The only image is the GitHub avatar.

## Run it

Open `index.html` directly, or serve the folder:

```powershell
cd C:\Projects\olcan-askar-cv
python -m http.server 4173
```

Then visit <http://localhost:4173>.

## What to edit

Everything is in `index.html`, including the styles.

- **Name and title** — the `<h1>` and `.subtitle` in the header.
- **Email** — search for `aabdullaholcan@gmail.com`; it appears in the header and
  in the Contact section, in both the visible text and the `mailto:` link.
- **Placeholders** — search for `[` in the file:
  - `[Your city]`
  - `[University name]`
  - `[Expected graduation year]`
- **Projects** — each project is an `<li>` in the Projects list. Change the
  title, description, tech line and links.
- **Avatar** — replace `assets/avatar.webp` with a square image (112×112 or
  larger). The current one comes from the GitHub profile.
- **Print CV** — the link at the bottom of the Contact section calls the
  browser's print dialog. The print styles are the `@media print` block at the
  end of the style section. The current layout prints as two A4 pages.

## Structure

```
index.html              content, styles and the small print script
assets/avatar.webp      GitHub avatar
README.md               this file
```

## Deploy

The folder is already a Git repository. To publish it on GitHub Pages:

```powershell
cd C:\Projects\olcan-askar-cv
gh repo create olcan-askar-cv --public --source=. --remote=origin --push
```

Then open **Settings → Pages**, choose **Deploy from a branch**, `main` /
`/ (root)`, and save. The site will be available at
`https://olcanaskar.github.io/olcan-askar-cv/`.

## Content

The projects and descriptions are based on the public repositories at
[github.com/olcanaskar](https://github.com/olcanaskar) as of November 2026.
There are eight projects listed, plus the two coursework links under Education.

The previous, more heavily designed version is tagged `editorial-v1` in Git.
Use `git show editorial-v1:index.html` if you ever want to look at it.
