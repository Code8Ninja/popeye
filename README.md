# popeye

**PyToolbox** — a curated, single-page resource hub for Python automation, developer tooling, security learning and hands-on tips.

Built with React 19, TypeScript, Vite and Tailwind CSS v4, and shipped as a fully self-contained single HTML file (`vite-plugin-singlefile`).

## Sections

| Section | What it covers |
| --- | --- |
| **Hero** | Value proposition, live terminal demo and headline stats |
| **About Me** | Author profile, photo, background, current focus and toolkit |
| **Scripts** | Ready-to-run Python scripts with a detail modal, copy/download and favourites |
| **Tools** | Curated developer & security tool directory with search and filters |
| **Tips & Tricks** | Short Python patterns with inline snippets |
| **Security Hub** | Pentest workflow, DevSecOps pipeline and awesome-list directory |
| **Learn** | A suggested learning roadmap plus free labs, books and communities |

The **About Me** section lives in [`src/components/AboutSection.tsx`](src/components/AboutSection.tsx) and uses the
author photo at [`src/assets/profile.jpg`](src/assets/profile.jpg).

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # build to a single-file dist/index.html
npm run preview  # preview the production build
```

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl` / `⌘` + `K` | Open the command palette |
| `/` | Open the command palette |
| `Esc` | Close the palette or an open script |

## Theme

Light and dark themes are supported. The preference is stored in `localStorage`
under `pytoolbox:theme` and applied before first paint to avoid a flash.

## Disclaimer

Scripts and tools are provided for educational and lawful use, "as is" and without warranty.
Review code before running it, test on non-critical data first, and only assess systems you own
or have written permission to test.
