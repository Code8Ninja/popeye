import { useMemo, useState } from "react";
import { AlertTriangle, ExternalLink, Star, Terminal, Wrench } from "lucide-react";
import { toolCategories, tools } from "../data/tools";
import { Badge, Chip, EmptyState, SearchBox, SectionHeader } from "./ui";

const catColor: Record<string, string> = {
  "Python Libraries": "#3b82f6",
  "Dev Productivity": "#8b5cf6",
  "Recon & OSINT": "#06b6d4",
  "Web App Security": "#f97316",
  "Network & Traffic": "#10b981",
  "Exploitation & Red Team": "#ef4444",
  "Password & Crypto": "#eab308",
  "Reverse Engineering & Forensics": "#ec4899",
  "SAST / SCA / Secrets": "#6366f1",
  "Cloud, Container & IaC": "#14b8a6",
};

function ToolDetailPanel({ tool }: { tool: (typeof tools)[number] }) {
  return (
    <div className="space-y-5">
      {tool.install && (
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-muted uppercase">
            <Terminal className="size-3.5" /> Install
          </p>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0b0e14] px-4 py-3 font-mono text-[13px] leading-relaxed text-emerald-300">
            {tool.install}
          </pre>
        </div>
      )}

      {tool.usage && (
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-muted uppercase">
            <Wrench className="size-3.5" /> Example
          </p>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0b0e14] px-4 py-3 font-mono text-[13px] leading-relaxed text-sky-200">
            {tool.usage}
          </pre>
        </div>
      )}

      {tool.pitfalls && tool.pitfalls.length > 0 && (
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-muted uppercase">
            <AlertTriangle className="size-3.5 text-warn" /> Common pitfalls
          </p>
          <ul className="space-y-2">
            {tool.pitfalls.map((p) => (
              <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-warn" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function ToolsSection() {
  const [cat, setCat] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [featured, setFeatured] = useState(false);
  const [visible, setVisible] = useState(18);
  const [open, setOpen] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      if (cat !== "all" && t.category !== cat) return false;
      if (featured && !t.featured) return false;
      if (!q) return true;
      return `${t.name} ${t.description} ${t.tags.join(" ")} ${t.lang ?? ""} ${t.category}`.toLowerCase().includes(q);
    });
  }, [cat, query, featured]);

  const active = open ? tools.find((t) => t.name === open) : null;

  return (
    <section id="tools" className="border-y border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeader
          eyebrow="Tool Directory"
          icon={<Wrench className="size-3.5" />}
          title="The toolbox professionals actually use"
          desc={`${tools.length} open-source and free tools, each with install instructions, a working example and the pitfalls that catch people out. Everything you need to try it is right here.`}
        />

        <div className="mb-6 flex flex-col gap-4">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            <Chip active={cat === "all"} onClick={() => setCat("all")} count={tools.length}>
              All
            </Chip>
            {toolCategories.map((c) => (
              <Chip
                key={c}
                active={cat === c}
                onClick={() => {
                  setCat(c);
                  setVisible(18);
                }}
                count={tools.filter((t) => t.category === c).length}
                color={catColor[c]}
              >
                {c}
              </Chip>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <SearchBox
              value={query}
              onChange={setQuery}
              placeholder="Search tools: nmap, sast, secrets, fuzzing…"
              className="sm:max-w-md sm:flex-1"
            />
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5 text-sm select-none">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="size-4 accent-[var(--brand)]"
              />
              <Star className="size-3.5 text-spark" /> Editor's picks
            </label>
            <span className="text-sm text-muted" aria-live="polite">
              {filtered.length} tools
            </span>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No tools found"
            hint="Try another keyword or category."
            onReset={() => {
              setCat("all");
              setQuery("");
              setFeatured(false);
            }}
          />
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.slice(0, visible).map((t) => (
                <button
                  key={t.name}
                  onClick={() => setOpen(t.name)}
                  className="card-hover group flex flex-col rounded-2xl border border-line bg-surface p-5 text-left"
                >
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-base font-bold tracking-tight">
                      {t.name}
                      {t.featured && <Star className="size-3.5 fill-spark text-spark" aria-label="Editor's pick" />}
                    </h3>
                    <span className="shrink-0 text-xs font-semibold text-brand opacity-0 transition group-hover:opacity-100">
                      Details →
                    </span>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted">{t.description}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    <Badge className="bg-surface2 text-[10.5px]">
                      <span className="size-1.5 rounded-full" style={{ background: catColor[t.category] }} />
                      <span className="text-muted">{t.category}</span>
                    </Badge>
                    {t.lang && <Badge className="bg-surface2 text-muted">{t.lang}</Badge>}
                    {!t.free && <Badge className="bg-spark/15 text-warn dark:text-spark">freemium</Badge>}
                  </div>
                </button>
              ))}
            </div>
            {filtered.length > visible && (
              <div className="mt-10 text-center">
                <button
                  onClick={() => setVisible((v) => v + 18)}
                  className="rounded-xl border border-line bg-surface px-6 py-3 text-sm font-semibold transition hover:border-brand/50"
                >
                  Show more ({filtered.length - visible} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Detail dialog */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.name}
        >
          <div className="animate-pop flex max-h-[92vh] w-full max-w-3xl flex-col overflow-y-auto rounded-t-3xl border border-line bg-bg shadow-2xl sm:rounded-3xl">
            <div className="sticky top-0 z-10 border-b border-line bg-bg/90 p-5 backdrop-blur-xl sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-surface2 text-muted">{active.category}</Badge>
                {active.lang && <Badge className="bg-surface2 text-muted">{active.lang}</Badge>}
                {active.featured && <Badge className="bg-spark/15 text-warn dark:text-spark">Editor's pick</Badge>}
              </div>
              <h3 className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">{active.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{active.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {active.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-surface2 px-2.5 py-0.5 text-xs text-muted">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <ToolDetailPanel tool={active} />
            </div>

            <div className="border-t border-line p-5 sm:p-6">
              <p className="mb-3 text-xs leading-relaxed text-muted">
                The tool itself is software you have to install, so the download link is the one place we
                send you off-site.
              </p>
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold transition hover:border-brand/50"
              >
                <ExternalLink className="size-4" /> Official download &amp; docs
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
