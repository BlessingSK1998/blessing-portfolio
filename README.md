# Blessing Sekeramavi — Portfolio

Personal portfolio site for Blessing Sekeramavi, Data Scientist in Bremen, Germany.
Built with React, Vite and Tailwind CSS.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build     # outputs a static site to dist/
npm run preview   # serves dist/ locally to check the build
```

`dist/` is plain static files and can be hosted on GitHub Pages, Netlify, Vercel or any static host.

## Edit the content

Nearly everything lives in one file: **`src/data/projects.js`**.

| What | Where in `projects.js` |
|---|---|
| Name, headline, location, email, GitHub, interests, education | `profile` |
| Project cards | `projects` (the comment at the top explains every field) |
| Filter buttons | `FILTERS` |
| Skill groups | `skillGroups` |

### Add or change a project

1. Add an entry to `projects`. Set `kind` to `'product'` for a deployed tool or `'analysis'` for an analytical/research project. That controls the badge on the card.
2. Add one or more `categories` from `FILTERS`. Filters with no matching projects are hidden automatically.
3. Add images (see below), or set `image: null` to show a clearly labelled illustrative preview.
4. The grid shows at most eight projects (`MAX_PROJECTS` in `src/components/Projects.jsx`).

### Project images

Images live in `public/projects/` as WebP in two widths: `<name>-1280.webp` and `<name>-640.webp`.
Set `image.source` honestly. It sets the caption under the preview:

- `live`: a screenshot of the live app
- `repo`: a figure committed in the project repository
- `notebook`: a figure produced by the project notebook

One way to convert a PNG screenshot (Python + Pillow):

```python
from PIL import Image
im = Image.open('shot.png').convert('RGB')
for w in (1280, 640):
    im.resize((w, round(im.height * w / im.width))).save(f'public/projects/name-{w}.webp', quality=80)
```

### Page text

- Hero introduction: `src/components/Hero.jsx`
- About section: `src/components/About.jsx`
- Contact section: `src/components/Contact.jsx`
- Page title and SEO metadata: `index.html`

## Where the current images come from

| Project | Image |
|---|---|
| CiteOrchard, ModelMatch, DataCheck, UniversityScope, ApexLab | Screenshots of the live apps, taken October 2026 |
| ResilienceAfrica | `reports/overview.png` from the repository |
| Football Vision AI, OceanScope AI | Figures produced by each project's notebook |

The UniversityScope live demo runs on fictional demonstration data, and its card says so.

## Accessibility and motion

- Skip link, semantic landmarks, labelled navigation and visible keyboard focus
- Filter buttons use `aria-pressed`; result counts are announced to screen readers
- Scroll and hover animations are switched off when the visitor's system asks for reduced motion
