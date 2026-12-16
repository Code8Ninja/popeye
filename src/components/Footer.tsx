import { ArrowUp, ExternalLink, Heart, TerminalSquare } from "lucide-react";

const sources = [
  { name: "Awesome-Hacking", url: "https://github.com/hack-with-github/awesome-hacking" },
  { name: "HackerOne: 104 Hacking Tools & Resources", url: "https://www.hackerone.com/blog/104-hacking-tools-and-resources" },
  { name: "Wiz: Open-Source Code Security Tools", url: "https://www.wiz.io/academy/application-security/open-source-code-security-tools" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-brand text-white dark:text-[#06101f]">
                <TerminalSquare className="size-5" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                Py<span className="text-brand">Toolbox</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              A free, curated home for practical Python automation, developer tooling and security learning. Built
              to save people time.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold">Explore</h4>
            <ul className="space-y-2 text-sm text-muted">
              {[
                ["#about", "About me"],
                ["#scripts", "Python scripts"],
                ["#tools", "Tool directory"],
                ["#tips", "Tips & tricks"],
                ["#security", "Security Hub"],
                ["#awesome", "Awesome lists"],
                ["#learn", "Learning roadmap"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="transition hover:text-fg">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold">Inspired by</h4>
            <ul className="space-y-2 text-sm text-muted">
              {sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1.5 transition hover:text-fg"
                  >
                    {s.name} <ExternalLink className="mt-1 size-3 shrink-0" />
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
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 font-medium transition hover:text-fg"
          >
            Back to top <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
