import { useMemo, useState } from "react";
import { ExternalLink, Star, Wrench } from "lucide-react";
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

export function ToolsSection() {
  const [cat, setCat] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [featured, setFeatured] = useState(false);
  const [visible, setVisible] = useState(18);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      if (cat !== "all" && t.category !== cat) return false;
      if (featured && !t.featured) return false;
      if (!q) return true;
      return `${t.name} ${t.description} ${t.tags.join(" ")} ${t.lang ?? ""} ${t.category}`.toLowerCase().includes(q);
    });
  }, [cat, query, featured]);

  return (
    <section id="tools" className="border-y border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeader
          eyebrow="Tool Directory"
          icon={<Wrench className="size-3.5" />}
          title="The toolbox professionals actually use"
          desc={`${tools.length} open-source and free tools, from Python libraries that speed you up to the security scanners recommended by HackerOne, Wiz and the awesome-hacking community.`}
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
                <a
                  key={t.name}
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-hover group flex flex-col rounded-2xl border border-line bg-surface p-5"
                >
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-base font-bold tracking-tight">
                      {t.name}
                      {t.featured && <Star className="size-3.5 fill-spark text-spark" aria-label="Editor's pick" />}
                    </h3>
                    <ExternalLink className="size-4 shrink-0 text-muted transition group-hover:text-brand" />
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
                </a>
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
    </section>
  );
}
