export type RouteId = "home" | "scripts" | "tools" | "tips" | "security" | "learn" | "about";

export interface RouteDef {
  id: RouteId;
  /** label shown in the navigation */
  label: string;
  /** short label used in tight spaces (footer, cards) */
  short: string;
  /** file name of the page inside the site root */
  file: string;
  /** document title */
  title: string;
  /** meta description */
  description: string;
}

export const routes: RouteDef[] = [
  {
    id: "home",
    label: "Home",
    short: "Home",
    file: "index.html",
    title: "PyToolbox — Python Scripts, Tools & Security Resources for Everyday Work",
    description:
      "A curated collection of ready-to-run Python scripts for daily tasks, plus hand-picked developer and security tools, tips & tricks, and learning resources.",
  },
  {
    id: "scripts",
    label: "Scripts",
    short: "Python scripts",
    file: "scripts.html",
    title: "Python Scripts — PyToolbox",
    description:
      "Ready-to-run Python scripts for files, automation, web, data, system, security, productivity and media tasks. Copy them or download the .py file.",
  },
  {
    id: "tools",
    label: "Tools",
    short: "Tool directory",
    file: "tools.html",
    title: "Tool Directory — PyToolbox",
    description:
      "A hand-picked directory of open-source developer and security tools: Python libraries, recon suites, scanners, SAST, secrets and cloud tooling.",
  },
  {
    id: "tips",
    label: "Tips & Tricks",
    short: "Tips & tricks",
    file: "tips.html",
    title: "Tips & Tricks — PyToolbox",
    description:
      "Short, practical Python patterns senior developers reach for every day — from one-line debugging to safer, faster and more secure code.",
  },
  {
    id: "security",
    label: "Security Hub",
    short: "Security Hub",
    file: "security.html",
    title: "Security Hub — PyToolbox",
    description:
      "A practical security hub: the pentest workflow, a free DevSecOps pipeline, how to choose a scanner, and a directory of community awesome lists.",
  },
  {
    id: "learn",
    label: "Learn",
    short: "Learning roadmap",
    file: "learn.html",
    title: "Learn Python & Security — PyToolbox",
    description:
      "A free learning path from zero to confident, plus the best labs, books, courses and communities for Python and security.",
  },
  {
    id: "about",
    label: "About Me",
    short: "About me",
    file: "about.html",
    title: "About Me — PyToolbox",
    description:
      "Meet the author of PyToolbox: a Malaysia-based independent developer and researcher focused on Solana, on-chain markets and Web3 security.",
  },
];

/** Navigation tabs — "About Me" is deliberately the last one. */
export const navRoutes = routes.filter((r) => r.id !== "home");

export function routeById(id: RouteId): RouteDef {
  return routes.find((r) => r.id === id) ?? routes[0];
}
