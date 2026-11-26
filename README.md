# Olcan Askar — CV

A one-page CV with a side Ask panel. Plain HTML and CSS. The panel can answer
with Gemini through a small Node server, or fall back to a local answer engine
when no key is configured. No frameworks, no external fonts, no analytics.

## Run it

### With Gemini (recommended)

Put your API key in `.env`:

```ini
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=4173
```

Then:

```powershell
cd C:\Projects\olcan-askar-cv
npm start
```

Open <http://127.0.0.1:4173>. There is nothing to install; the server uses only
Node's built-in modules. The key is read on the server, never sent to the browser,
and `.env` is ignored by Git.

The panel intro changes to “Powered by Gemini” once the key is available. If you
add or change the key while the server is running, reload the page; no restart is
needed. Changing `GEMINI_MODEL` or `PORT` needs a server restart.

### Static / no Gemini

Open `index.html` directly, or serve the folder with Python:

```powershell
python -m http.server 4173
```

In this mode there is no `/api`, so the panel uses the local answer engine and
nothing leaves the browser. This is also what happens on GitHub Pages.

## Gemini setup

- `GEMINI_API_KEY` — the key from Google AI Studio. Keep it in `.env` only.
- `GEMINI_MODEL` — default `gemini-3.5-flash-lite` (fast and cheap, stable as of
  November 2026). Alternatives: `gemini-3.8-flash` or `gemini-4-hydrogen`.
- `PORT` — default `4173`.
- `HOST` — default `127.0.0.1`; use `0.0.0.0` on a cloud host.

How it works:

- `server.js` serves `index.html` and `assets/avatar.webp`.
- `GET /api/health` tells the page whether Gemini is configured.
- `POST /api/chat` accepts `{ "question": "..." }` and calls Gemini with the CV
  text as context. The key stays on the server.
- The CV context is read from `index.html` between `<!-- CV CONTEXT START -->`
  and `<!-- CV CONTEXT END -->`. Edit the page and the model sees the new text
  after the file changes; no duplicate content file to maintain.
- The model is instructed to answer only from the CV, not to invent details, to
  treat `[bracketed]` values as unfilled, and to reply in the question's language.
- Questions are capped at 500 characters, responses at 300 output tokens, and the
  server allows 30 requests per 10 minutes per IP plus 200 requests per day
  globally (in memory; `GLOBAL_DAILY_LIMIT`).
- If Gemini is unavailable or the key is invalid, the panel falls back to the
  local answer engine. The server logs errors without logging the questions.
- When Gemini is enabled, the question and CV text are sent to Google. The site
  and server do not store them. The panel says this before you ask.

Do not put the key in `index.html`, browser JavaScript, a commit, or a message.
If a key is ever exposed, revoke it in Google AI Studio and create a new one.

## What to edit

Everything visible is in `index.html`, including the styles and the small script.

- **Name and title** — the `<h1>` and `.subtitle` in the header.
- **Email and GitHub** — the two links in `.contact-line`.
- **Placeholders** — search for `[` in the file:
  - `[Your city]`
  - `[University name]`
  - `[Expected graduation year]`
- **Projects** — each project is an `<li>` in the Projects list. Change the
  title, description, tech line and links.
- **Avatar** — replace `assets/avatar.webp` with a square image (112×112 or
  larger).
- **CV markers** — keep `<!-- CV CONTEXT START -->` and
  `<!-- CV CONTEXT END -->`; Gemini's context is extracted from between them.
- **Printing** — there is no print button. The `@media print` block still makes
  a clean two-page A4 CV if you use the browser's print command.

## The Ask panel

The dark Ask button fixed at the bottom right opens the panel. The rest of the
page becomes inert while it is open; close it with the Close link, Escape, or a
click on the dimmed background. The panel closes back to the button.

The panel uses Gemini when `/api/health` reports a key, and the local answer
engine otherwise. The local engine matches questions against project titles,
tools and section text; it only knows what is on the page.

## Structure

```
index.html              CV content, styles, panel markup and behaviour
server.js               static server, /api/health, /api/chat -> Gemini
package.json            npm start script
.env.example            template for the key and model
.env                    your key (ignored by Git)
render.yaml             Render Blueprint for the free Node service
assets/avatar.webp      GitHub avatar
README.md               this file
```

## Deploy

- **Static hosting (GitHub Pages, Netlify static, Vercel static):** deploy
  `index.html` and `assets/avatar.webp`. The panel works locally; no Gemini,
  because there is no server to keep the key.
- **With Gemini:** deploy the folder to a Node host such as Render, Railway, Fly
  or a VPS. Set `GEMINI_API_KEY` in the host's environment variables (or provide
  `.env`), set `HOST=0.0.0.0` if needed, and start with `npm start`. Never commit
  `.env`.

### Render free web service

`render.yaml` is ready. It creates one free Node web service, binds it to
`0.0.0.0`, sets the model and the 200/day cap, and asks for `GEMINI_API_KEY` as a
secret.

1. Push the repository to GitHub.
2. In the Render Dashboard: **New ? Blueprint**, connect the repository.
3. Render reads `render.yaml`; paste `GEMINI_API_KEY` when prompted, then deploy.
4. The site gets an `onrender.com` URL. The health check is `/api/health`.

Free-plan limits (checked November 2026):

- 0.1 CPU, 512 MB RAM, one instance.
- The service spins down after 15 minutes without traffic; the next request
  takes about a minute to wake it.
- 750 free instance hours per workspace per month; a single always-awake service
  would fit, but the free service normally sleeps and uses fewer.
- No persistent disk; this site has no database or uploads, so that is fine.
- Render may restart a free service at any time; the in-memory rate limits reset.

A first visit after a long idle period is the only real downside. For a CV, the
free plan is a reasonable fit. If you need instant response every time, the
smallest paid instance or a keep-alive ping is the alternative; the ping would
also use the monthly free hours.

If the service name `olcan-askar-cv` is taken, change `name` in `render.yaml`
before creating the Blueprint. Custom domains are supported on free web
services.

The project is already a Git repository. For GitHub Pages static hosting (no
Gemini):

```powershell
cd C:\Projects\olcan-askar-cv
gh repo create olcan-askar-cv --public --source=. --remote=origin --push
```

Then open **Settings → Pages**, choose **Deploy from a branch**, `main` /
`/ (root)`, and save. The site will be at
`https://olcanaskar.github.io/olcan-askar-cv/`.

## Content

The projects and descriptions are based on the public repositories at
[github.com/olcanaskar](https://github.com/olcanaskar) as of November 2026.
There are eight projects listed.

The previous, more heavily designed version is tagged `editorial-v1` in Git.
Use `git show editorial-v1:index.html` if you ever want to look at it.
