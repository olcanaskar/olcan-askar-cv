# Olcan Askar — CV

A one-page CV with a small question-and-answer assistant. Plain HTML and CSS,
no build step, no frameworks, no external fonts, no analytics. The only image is
the GitHub avatar.

## Run it

Open `index.html` directly, or serve the folder:

```powershell
cd C:\Projects\olcan-askar-cv
python -m http.server 4173
```

Then visit <http://localhost:4173>.

## What to edit

Everything is in `index.html`, including the styles and the small script.

- **Name and title** — the `<h1>` and `.subtitle` in the header.
- **Email and GitHub** — the two links in `.contact-line` in the header. Search
  for `aabdullaholcan@gmail.com` and change both the link and the visible text.
- **Placeholders** — search for `[` in the file:
  - `[Your city]`
  - `[University name]`
  - `[Expected graduation year]`
- **Projects** — each project is an `<li>` in the Projects list. Change the
  title, description, tech line and links.
- **Avatar** — replace `assets/avatar.webp` with a square image (112×112 or
  larger). The current one comes from the GitHub profile.
- **Printing**: there is no print button on the page. The `@media print` block
  near the end of the style section still turns the browser's print command into
  a clean two-page A4 CV. Delete that block if you don't want it.

## The Ask panel

The Ask button fixed at the bottom right of the page opens a panel from the right. The
rest of the page becomes inert while it is open; close it with the Close link,
Escape, or a click on the dimmed background.

Inside is a small local assistant. It reads the same page you are looking at,
matches the question against project titles, tools and section text, and returns
a short answer with links. It does not call an API, send data anywhere, or use an
API key, so it also works on a static host.

Things to know:

- It only knows what is on this page. It does not browse the web and will say so
  when a question is outside the page.
- It is English-only, like the site.
- If you add a project, the assistant can find it by its title and by the tech
  words in its meta line. Special synonyms live in the `aliases` array in the
  chat script (for example `chinese` for HanyuPick). Add a new entry there if a
  project needs extra keywords.
- If you fill in the university and city placeholders, the assistant starts
  returning them automatically; the placeholders are handled explicitly today.
- A real LLM is not included. That would need a small server or serverless
  endpoint to keep the API key off the page, plus a provider account.

## Structure

```
index.html              content, styles and the small script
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
There are eight projects listed.

The previous, more heavily designed version is tagged `editorial-v1` in Git.
Use `git show editorial-v1:index.html` if you ever want to look at it.
