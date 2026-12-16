# Kaustubh Lole — Engineering Portfolio

A self-contained, zero-dependency portfolio site (HTML + CSS + vanilla JS). It is
designed to **replace the Wix portfolio** — all content is editable in one file
(`js/data.js`) and images live in `assets/images/`.

## Project structure

```
index.html          → home page skeleton (nav, hero, sections)
project.html        → project case-study page (renders from ?slug=)
css/styles.css      → all styling (charcoal, olive, volt accent)
js/data.js          → ⭐ ALL your content lives here
js/common.js        → shared helpers (esc, icons, image slots)
js/main.js          → renders the home page
js/project.js       → renders project detail pages
assets/images/      → project photos
README.md           → this file
```

## How to view it

Just open `index.html` in a browser. No server, no build, no dependencies.

## Project pages (case studies)

Each project card on the home page links to its own **case-study page**
(`project.html?slug=...`) — like the Wix portfolio, but self-hosted. Every page
uses the same five numbered sections: Problem & Requirements, Design &
Iteration, Analysis & Prototyping, Testing & Results, and What I'd Improve
Next. Each page has a hero image and prev/next navigation.

All of it is edited in `js/data.js`, inside each project's `detail` object:

```js
detail: {
  meta: [ { label: "Role", value: "..." }, ... ],
  problem: {
    text: "2–3 sentences",
    constraints: [ { label: "...", text: "..." } ],
  },
  design: {
    text: "...",
    builds: [ { ratio: "10:1", title: "...", use: "...", text: "..." } ],
    figures: [ { imageKey: "gearboxConcept", caption: "..." } ],
    decisions: [ { title: "...", text: "...", rejected: "...", tradeoff: "..." } ],
  },
  analysis: {
    text: "...",
    tables: [ { title: "...", columns: ["Check", "Load case", "Result"], align: ["left", "right", "left"], rows: [["...", "...", "..."]], caption: "..." } ],
    figures: [ { imageKey: "gearboxFabrication", caption: "..." } ],
  },
  testing: {
    text: "...",
    tables: [ { title: "...", columns: ["Component", "Old", "New", "Change"], align: ["left", "right", "right", "right"], strongRows: [0], rows: [["...", "...", "...", { text: "-10%", tone: "down" }]], caption: "..." } ],
    figures: [ { imageKey: "gearboxBench", caption: "..." } ],
    results: [ { value: "10:1", label: "..." } ],
  },
  improve: "One concrete change for v2 (2 sentences).",
}
```

To add a project, copy an existing entry, give it a unique `slug`, and it gets
its own page automatically — the home card links to it.

`tables` is optional in the `analysis` and `testing` sections. Use it to show a
calculation or mass table as live text instead of a photo of paper. `align`
sets each column to `"left"` or `"right"` (default: first left, rest right).
`strongRows` lists row indexes to bold as totals; the first one gets a heavier
top rule. A cell can be a string, or `{ text, tone }` with `tone` set to
`"down"` (accent color) or `"up"` (muted).

## Editing content

Everything (name, tagline, skills, experience, projects, education, awards,
contact links) is in **`js/data.js`**. Edit it, save, refresh.

- Add a project: copy an existing entry in the `projects` array, update fields,
  and add an `imageKey`.
- Add an experience: copy an entry in the `experience` array (most recent first).
- Change contact links: `email`, `phone`, `linkedin` at the top.

## Deploying (replacing the Wix site)

You'll need a new home for the site. Free options, best first:

**Option A — Cloudflare Pages (recommended — unlimited bandwidth, free SSL,
works with a private repo, auto-deploys on every push)**
1. The site lives at github.com/klol3/portfolio (already pushed).
2. dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git** →
   pick the `portfolio` repo.
3. Framework preset: **None** — leave **Build command** and **Build output
   directory** empty. Your site is plain static HTML with no build step.
4. Deploy. You get a `*.pages.dev` URL and automatic redeploys on every `git push`.

**Option B — Netlify Drop (easiest, no account needed)**
1. Go to https://app.netlify.com/drop
2. Drag this entire folder in. Done — you get a live URL instantly.
3. To use a custom domain, add it under **Domain settings**.

**Option C — GitHub Pages (free, permanent URL like `kaustubh.github.io`)**
1. Create a repo (e.g. `kaustubh.github.io`) and push these files.
2. Repo → **Settings → Pages → Deploy from a branch** → `main` / root.
3. Your site is live at `https://<username>.github.io`.

Then update your LinkedIn, email signature, etc. with the new URL and take the
Wix site down (or redirect it) once you're happy with this one.

## Notes

- The legacy Wix URL is kept as a comment in `js/data.js` for reference — it is
  intentionally not linked anywhere in the UI.
- Want a downloadable résumé button? Drop your PDF at `assets/resume.pdf` and
  ask — I'll wire up a "Download Résumé" button for you.
