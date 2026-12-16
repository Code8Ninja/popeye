import { ArrowUp, Heart, TerminalSquare } from "lucide-react";
import { navRoutes, type RouteId } from "../routes";

export function Footer({ page }: { page: RouteId }) {
  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <a href="index.html" className="inline-flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-brand text-white dark:text-[#06101f]">
                <TerminalSquare className="size-5" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                Py<span className="text-brand">Toolbox</span>
              </span>
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              A free, curated home for practical Python automation, developer tooling and security learning.
              The scripts, tools, tips and guides live here — install what you need, read what you need, and
              keep going without leaving the page.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold">Explore</h4>
            <ul className="space-y-2 text-sm text-muted">
              {navRoutes.map((r) => (
                <li key={r.id}>
                  <a
                    href={r.file}
                    aria-current={page === r.id ? "page" : undefined}
                    className="transition hover:text-fg"
                  >
                    {r.short}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
          <strong className="text-fg">Disclaimer:</strong> Scripts and tools are provided for educational and lawful
          use, "as is" and without warranty. Review code before running it, test on non-critical data first, and only
          assess systems you own or have written permission to test. Third-party names belong to their respective
          owners.
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <p className="flex items-center gap-1.5">
            Made with <Heart className="size-3.5 fill-rose-500 text-rose-500" /> for the Python community · {new Date().getFullYear()}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 font-medium transition hover:text-fg"
          >
            Back to top <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
