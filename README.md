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

## Disclaimer

Scripts and tools are provided for educational and lawful use, "as is" and without warranty.
Review code before running it, test on non-critical data first, and only assess systems you own
or have written permission to test.
