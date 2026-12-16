import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, CornerDownLeft, ExternalLink, FileCode2, Lightbulb, Search, Wrench, GitFork } from "lucide-react";
import { scripts } from "../data/scripts";
import { tools } from "../data/tools";
import { tips } from "../data/tips";
import { awesomeLists, learnResourcesEnriched } from "../data/resources";
import { cn } from "../utils/cn";

type Item = {
  key: string;
  kind: "Script" | "Tool" | "Tip" | "List" | "Learn";
  title: string;
  sub: string;
  haystack: string;
  action: { type: "script" | "tip" | "url" | "page"; value: string };
};

const icons = { Script: FileCode2, Tool: Wrench, Tip: Lightbulb, List: GitFork, Learn: BookOpen };

const all: Item[] = [
  ...scripts.map<Item>((s) => ({
    key: "s-" + s.id,
    kind: "Script",
    title: s.title,
    sub: s.description,
    haystack: `${s.title} ${s.description} ${s.tags.join(" ")} ${s.deps.join(" ")}`.toLowerCase(),
    action: { type: "script", value: s.id },
  })),
  ...tools.map<Item>((t) => ({
    key: "t-" + t.name,
    kind: "Tool",
    title: t.name,
    sub: t.description,
    haystack: `${t.name} ${t.description} ${t.tags.join(" ")} ${t.category}`.toLowerCase(),
    action: { type: "url", value: t.url },
  })),
  ...tips.map<Item>((t) => ({
    key: "p-" + t.id,
    kind: "Tip",
    title: t.title,
    sub: t.body,
    haystack: `${t.title} ${t.body} ${t.category}`.toLowerCase(),
    action: { type: "tip", value: t.id },
  })),
  ...awesomeLists.map<Item>((l) => ({
    key: "l-" + l.name,
    kind: "List",
    title: l.name,
    sub: l.description,
    haystack: `${l.name} ${l.description} ${l.group} awesome collection`.toLowerCase(),
    action: { type: "page", value: "security.html#awesome" },
  })),
  ...learnResourcesEnriched.map<Item>((r) => ({
    key: "r-" + r.name,
    kind: "Learn",
    title: r.name,
    sub: r.outcome ?? r.description,
    haystack: `${r.name} ${r.description} ${r.type} ${r.outcome ?? ""}`.toLowerCase(),
    action: { type: "page", value: "learn.html" },
  })),
];

function rank(item: Item, terms: string[]): number {
  const title = item.title.toLowerCase();
  let score = 0;
  for (const t of terms) {
    if (!item.haystack.includes(t)) return -1;
    score += title.startsWith(t) ? 6 : title.includes(t) ? 3 : 1;
  }
  return score;
}

export function CommandPalette({
  open,
  onClose,
  onScript,
  onTip,
}: {
  open: boolean;
  onClose: () => void;
  onScript: (id: string) => void;
  onTip: (id: string) => void;
}) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      setTimeout(() => input.current?.focus(), 20);
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) {
      return [
        ...scripts.slice(0, 4).map((s) => all.find((i) => i.key === "s-" + s.id)!),
        ...all.filter((i) => i.kind === "Tool").slice(0, 3),
        ...all.filter((i) => i.kind === "Tip").slice(0, 2),
      ];
    }
    return all
      .map((i) => ({ i, s: rank(i, terms) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 30)
      .map((x) => x.i);
  }, [q]);

  useEffect(() => setIdx(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-i="${idx}"]`)?.scrollIntoView({ block: "nearest" });
  }, [idx]);

  const run = (item?: Item) => {
    if (!item) return;
    onClose();
    if (item.action.type === "script") onScript(item.action.value);
    else if (item.action.type === "tip") onTip(item.action.value);
    else if (item.action.type === "page") window.location.href = item.action.value;
    else window.open(item.action.value, "_blank", "noopener,noreferrer");
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div
        className="animate-pop w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          else if (e.key === "ArrowDown") {
            e.preventDefault();
            setIdx((i) => Math.min(i + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setIdx((i) => Math.max(i - 1, 0));
          } else if (e.key === "Enter") {
            e.preventDefault();
            run(results[idx]);
          }
        }}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-5 text-muted" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search scripts, tools, tips, resources…"
            aria-label="Search everything"
            className="h-14 flex-1 bg-transparent text-base text-fg placeholder:text-muted focus:outline-none"
          />
          <kbd className="rounded-md border border-line bg-surface2 px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
        </div>

        <ul ref={listRef} className="max-h-[52vh] overflow-y-auto p-2" role="listbox">
          {results.length === 0 && (
            <li className="px-4 py-12 text-center text-sm text-muted">
              Nothing found for “{q}”. Try “backup”, “nmap” or “logging”.
            </li>
          )}
          {!q && <li className="px-3 pt-1 pb-2 text-[11px] font-semibold tracking-wider text-muted uppercase">Suggestions</li>}
          {results.map((r, i) => {
            const Icon = icons[r.kind];
            const ext = r.action.type === "url";
            return (
              <li key={r.key} role="option" aria-selected={i === idx} data-i={i}>
                <button
                  onMouseMove={() => setIdx(i)}
                  onClick={() => run(r)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                    i === idx ? "bg-brand/10" : ""
                  )}
                >
                  <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg", i === idx ? "bg-brand text-white dark:text-[#06101f]" : "bg-surface2 text-muted")}>
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{r.title}</span>
                    <span className="block truncate text-xs text-muted">{r.sub}</span>
                  </span>
                  <span className="shrink-0 rounded-md bg-surface2 px-2 py-0.5 text-[10px] font-semibold text-muted uppercase">{r.kind}</span>
                  {ext && <ExternalLink className="size-3.5 shrink-0 text-muted" />}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4 border-t border-line bg-surface2/50 px-4 py-2.5 text-xs text-muted">
          <span className="inline-flex items-center gap-1"><kbd className="font-mono">↑↓</kbd> navigate</span>
          <span className="inline-flex items-center gap-1"><CornerDownLeft className="size-3" /> open</span>
          <span className="ml-auto">{all.length} items indexed</span>
        </div>
      </div>
    </div>
  );
}
