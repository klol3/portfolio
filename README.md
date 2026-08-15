# Kaustubh Lole — Engineering Portfolio

A self-contained, zero-dependency portfolio site (HTML + CSS + vanilla JS). It is
designed to **replace the Wix portfolio** — everything is editable in one file,
and images are added by dropping files into a folder.

## Project structure

```
index.html          → home page skeleton (nav, hero, sections)
project.html        → project case-study page (renders from ?slug=)
css/styles.css      → all styling (dark engineering theme)
js/data.js          → ⭐ ALL your content lives here
js/common.js        → shared helpers (esc, icons, image slots)
js/main.js          → renders the home page
js/project.js       → renders project detail pages
assets/images/      → drop your photos here
README.md           → this file
```

## How to view it

Just open `index.html` in a browser. No server, no build, no dependencies.

## Project pages (case studies)

Each project card on the home page links to its own **case-study page**
(`project.html?slug=...`) — like the Wix portfolio, but self-hosted. Each page
has a hero photo slot plus a **"From Ideation to Product"** pipeline with four
labeled image slots (concept → design → fabrication → final), an overview,
highlights, and prev/next navigation between projects.

All of it is edited in `js/data.js`, inside each project's `detail` object:

```js
detail: {
  overview: "...",
  meta: [ { label: "Role", value: "..." }, ... ],
  process: [
    { step: "Ideation", text: "...", imageKey: "armConcept" },
    { step: "CAD & Design", text: "...", imageKey: "armCad" },
    ...
  ],
}
```

To add a project, copy an existing entry, give it a unique `slug`, and it gets
its own page automatically — the home card links to it.

## Adding your images

Every image slot shows a dashed **"Drop your image here"** placeholder that tells
you the exact filename to use. To fill one in:

1. Put your photo into `assets/images/` — for example `assets/images/portrait.jpg`.
2. Open `js/data.js` and find the matching key inside `images: { ... }`:
   ```js
   images: {
     portrait: "",        // ← change to  "assets/images/portrait.jpg"
     ...
   }
   ```
3. Refresh the page. If a path is set but the file is missing, the slot
   automatically falls back to the placeholder — no broken images.

Image keys and suggested files:

| Key            | Suggested file                    | Slot                    |
| -------------- | --------------------------------- | ----------------------- |
| `portrait`     | `assets/images/portrait.jpg`      | Hero portrait (4:5)     |
| `about`        | `assets/images/about.jpg`         | About section (16:10)   |
| `wearableArm`  | `assets/images/wearable-arm.jpg`  | Wearable Robotic Arm    |
| `cfLinkages`   | `assets/images/cf-linkages.jpg`   | CF Suspension Linkages  |
| `asdrpDrones`  | `assets/images/asdrp-drones.jpg`  | Search & Rescue Drones  |
| `avbotzAuv`    | `assets/images/avbotz-auv.jpg`    | AUV Mission Mechanisms  |

> Tip: drop the file in the folder **first** (or alongside), then set the path.
> JPG, PNG, and WebP all work.

The `images` object in `js/data.js` also lists every pipeline slot key (e.g.
`armConcept`, `cfCad`, `droneFabrication`, `auvFinal`) with its suggested
filename — the placeholder on each page shows the exact path to use.

## Editing content

Everything (name, tagline, skills, experience, projects, education, awards,
contact links, terminal text) is in **`js/data.js`**. Edit it, save, refresh.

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
