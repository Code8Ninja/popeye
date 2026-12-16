# popeye

**PyToolbox** — a curated, multi-page resource hub for Python automation, developer tooling, security learning and hands-on tips.

Built with React 19, TypeScript, Vite and Tailwind CSS v4. Each page is compiled to a fully
self-contained HTML file (JS + CSS inlined), so any page can be opened directly from disk or
hosted as a plain static file.

## Pages

Each navigation tab is a **separate page** holding exactly one section — no page shows everything.

| Page | File | What it covers |
| --- | --- | --- |
| **Home** | `index.html` | Hero, headline stats and a grid linking to every section |
| **Scripts** | `scripts.html` | Ready-to-run Python scripts with a detail modal, copy/download and favourites |
| **Tools** | `tools.html` | Curated developer & security tool directory with search and filters |
| **Tips & Tricks** | `tips.html` | Short Python patterns with inline snippets |
| **Security Hub** | `security.html` | Pentest workflow, DevSecOps pipeline and awesome-list directory |
| **Learn** | `learn.html` | A suggested learning roadmap plus free labs, books and communities |
| **About Me** | `about.html` | Author profile, photo, background, current focus and toolkit |

"About Me" is deliberately the **last** tab in the navigation.

### Adding a page

1. Add a route to [`src/routes.ts`](src/routes.ts) — id, label, file name, title and description.
2. Create `src/pages/<Name>Page.tsx` with the page content.
3. Create `src/entries/<name>.tsx` that mounts it inside `<SiteLayout page="<name>">`.
4. Run `npm run build:html` to generate the matching HTML shell.

The build script, the header nav, the footer links and the command palette all read from
`src/routes.ts`, so a new route wires itself in everywhere.

## Getting started

```bash
npm install
npm run dev          # start the dev server
npm run build        # build every page into dist/
npm run build:html   # regenerate the HTML shells from src/routes.ts
npm run preview      # preview the production build
```

`npm run build` runs Vite once per page so each output file ends up fully inlined.

## In-house content

Tools, Learn and Security Hub are written to be self-sufficient: the explanation lives on the
page, so a visitor never has to bounce to somebody else's website to get the answer.

| Data file | What it holds |
| --- | --- |
| `src/data/toolsDetail.ts` | Per-tool cheat sheet: `install`, `usage` (a runnable example) and `pitfalls`, for all 92 tools |
| `src/data/learnDetail.ts` | Per-resource `outcome`, `exercise`, `stuck` and `notes`, plus the download/lab link policy sets |
| `src/data/awesomeDetail.ts` | Per-collection `contents` and `howto` summaries for all 45 curated collections |

These are merged into the catalogue in `src/data/tools.ts` and `src/data/resources.ts`, so the
components stay declarative.

### Link policy

Outbound links are kept **only where something actually has to be fetched**:

- **Tools** — every tool is software you install, so the tool modal has one "Official download &
  docs" link. Nothing else in the tool card links out.
- **Learn** — a resource gets a link only if it is software to download (`downloadResources`) or
  a hosted lab the hands-on exercise has to run inside (`labResources`). Pure-reading resources
  such as the Python tutorial, the OWASP Top 10 or MITRE ATT&CK have **no** link — their content
  is written on the page instead.
- **Security Hub** — each curated collection links to the collection itself, but every card also
  carries a first-party summary of what is inside it and how to mine it.

Two helper scripts keep this honest:

```bash
node scripts/check-coverage.mjs   # every tool / resource / collection has its detail entry
node scripts/audit-links.mjs      # outbound link inventory by host
```

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl` / `⌘` + `K` | Open the command palette |
| `/` | Open the command palette |
| `Esc` | Close the palette or an open script |

## Deep links

| URL | Result |
| --- | --- |
| `scripts.html?script=<id>` | Opens the script detail modal directly |
| `tips.html?tip=<id>` | Scrolls to and highlights that tip |

The command palette uses these when jumping between pages.

## Theme

Light and dark themes are supported. The preference is stored in `localStorage`
under `pytoolbox:theme` and applied before first paint to avoid a flash. Saved scripts live
under `pytoolbox:favorites` and persist across pages.

## Deploying to Vercel

The project is a static site: every page is a fully inlined HTML file, so there is no server to
run. [`vercel.json`](vercel.json) pins the whole thing down:

```jsonc
{
  "framework": null,                            // treated as a static "Other" project
  "buildCommand": "npm run build:html && npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm ci"
}
```

`npm run build:html` regenerates the seven HTML shells from `src/routes.ts`, and
`npm run build` compiles each one with its own isolated Vite build so the output is fully inlined.
Node 22 is required (see `engines` in `package.json`) because the build scripts use
`--experimental-strip-types`.

### Option A — GitHub integration (recommended)

1. Go to [vercel.com/new](https://vercel.com/new) → **Import Project** → pick `Code8Ninja/popeye`.
2. Vercel reads `vercel.json` and builds automatically — no settings to change.
3. Deploy. Every later push to `main` redeploys on its own.

### Option B — CLI

```bash
npx vercel login
npx vercel --prod
```

### Option C — GitHub Actions (already in this repo)

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) deploys to Vercel production on
every push to `main`. It runs on GitHub's own infrastructure, installs with `npm ci`, builds all
seven pages, then hands the source to Vercel, which builds it from `vercel.json`.

It needs three repository secrets (**Settings → Secrets and variables → Actions**):

| Secret | Where to find it |
| --- | --- |
| `VERCEL_TOKEN` | [vercel.com/account/tokens](https://vercel.com/account/tokens) → Create Token |
| `VERCEL_ORG_ID` | Vercel → your team → Settings → General → **Team ID** |
| `VERCEL_PROJECT_ID` | Vercel → the project → Settings → General → **Project ID** |

Until those are set the job skips itself with a notice instead of failing, so pushing to `main`
never breaks. You can also trigger it by hand with **Actions → Deploy to Vercel → Run workflow**.

### URLs

Because the pages are plain files, the deployed URLs keep their extension:
`/` , `/scripts.html`, `/tools.html`, `/tips.html`, `/security.html`, `/learn.html`, `/about.html`.
The relative `.html` links mean the same build also works from a local folder or straight off disk.

## Disclaimer

Scripts and tools are provided for educational and lawful use, "as is" and without warranty.
Review code before running it, test on non-critical data first, and only assess systems you own
or have written permission to test.
