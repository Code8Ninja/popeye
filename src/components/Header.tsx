import { useEffect, useState } from "react";
import { Command, Menu, Moon, Search, Sun, TerminalSquare, X } from "lucide-react";
import { cn } from "../utils/cn";
import { navRoutes, type RouteId } from "../routes";

export function Header({
  page,
  theme,
  onToggleTheme,
  onOpenSearch,
}: {
  page: RouteId;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (id: RouteId) =>
    cn(
      "rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-surface2 hover:text-fg",
      page === id ? "bg-surface2 text-fg" : "text-muted"
    );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-bg/80 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <a href="index.html" className="group flex items-center gap-2.5" aria-label="PyToolbox home">
          <span className="grid size-9 place-items-center rounded-xl bg-brand text-white shadow-lg shadow-brand/30 transition group-hover:rotate-[-6deg] dark:text-[#06101f]">
            <TerminalSquare className="size-5" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            Py<span className="text-brand">Toolbox</span>
          </span>
        </a>

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navRoutes.map((l) => (
            <a
              key={l.id}
              href={l.file}
              className={linkClass(l.id)}
              aria-current={page === l.id ? "page" : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            className="hidden items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm text-muted transition hover:border-brand/50 hover:text-fg sm:flex sm:w-56"
            aria-label="Search everything"
          >
            <Search className="size-4" />
            <span className="flex-1 text-left">Search everything…</span>
            <kbd className="inline-flex items-center gap-0.5 rounded-md border border-line bg-surface2 px-1.5 py-0.5 font-mono text-[10px]">
              <Command className="size-2.5" />K
            </kbd>
          </button>
          <button
            onClick={onOpenSearch}
            className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-muted hover:text-fg sm:hidden"
            aria-label="Search"
          >
            <Search className="size-4" />
          </button>
          <button
            onClick={onToggleTheme}
            className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-muted transition hover:text-fg"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-muted lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="animate-pop border-t border-line bg-bg px-4 py-3 lg:hidden" aria-label="Mobile">
          {navRoutes.map((l) => (
            <a
              key={l.id}
              href={l.file}
              onClick={() => setOpen(false)}
              aria-current={page === l.id ? "page" : undefined}
              className={cn(
                "block rounded-lg px-3 py-3 text-base font-medium hover:bg-surface2",
                page === l.id ? "bg-surface2 text-fg" : "text-fg"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}

      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-brand via-cyan-400 to-spark transition-[width] duration-100"
        style={{ width: `${progress}%` }}
        aria-hidden
      />
    </header>
  );
}
