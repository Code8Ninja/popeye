import { useMemo, useState } from "react";
import { ArrowRight, Code2, Heart, Package } from "lucide-react";
import { categoryMeta, scriptCategories, scripts } from "../data/scripts";
import type { Difficulty, PyScript, ScriptCategory } from "../data/types";
import { Badge, Chip, EmptyState, SearchBox, SectionHeader, difficultyStyle } from "./ui";
import { cn } from "../utils/cn";

function ScriptCard({
  script,
  onOpen,
  favorite,
  onToggleFavorite,
}: {
  script: PyScript;
  onOpen: () => void;
  favorite: boolean;
  onToggleFavorite: () => void;
}) {
  const meta = categoryMeta[script.category];
  const Icon = meta.icon;
  return (
    <article
      className="card-hover group relative flex cursor-pointer flex-col rounded-2xl border border-line bg-surface p-5"
    >
      <div className="mb-4 flex items-start justify-between">
        <span
          className="grid size-11 place-items-center rounded-xl transition group-hover:scale-110"
          style={{ background: `${meta.hue}20`, color: meta.hue }}
        >
          <Icon className="size-5" />
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          aria-pressed={favorite}
          aria-label={favorite ? `Remove ${script.title} from saved` : `Save ${script.title}`}
          className={cn(
            "relative z-10 grid size-8 place-items-center rounded-lg transition hover:bg-surface2",
            favorite ? "text-rose-500" : "text-muted/70 hover:text-fg"
          )}
        >
          <Heart className={cn("size-4", favorite && "fill-current")} />
        </button>
      </div>

      <h3 className="text-[17px] leading-snug font-bold tracking-tight">
        <button onClick={onOpen} className="text-left after:absolute after:inset-0 after:content-['']">
          {script.title}
        </button>
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{script.description}</p>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <Badge className={difficultyStyle[script.difficulty]}>{script.difficulty}</Badge>
        {script.deps.length === 0 ? (
          <Badge className="bg-brand/10 text-brand">
            <Package className="size-3" /> stdlib
          </Badge>
        ) : (
          <Badge className="bg-surface2 text-muted">pip: {script.deps[0].split("[")[0]}{script.deps.length > 1 ? ` +${script.deps.length - 1}` : ""}</Badge>
        )}
        {script.ethical && <Badge className="bg-warn/12 text-warn">ethical use</Badge>}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
        <span className="font-medium">{meta.label}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-brand opacity-0 transition group-hover:opacity-100 max-sm:opacity-100">
          View code <ArrowRight className="size-3.5" />
        </span>
      </div>
    </article>
  );
}

export function ScriptsSection({
  onOpen,
  favorites,
  onToggleFavorite,
}: {
  onOpen: (id: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}) {
  const [cat, setCat] = useState<ScriptCategory | "all" | "saved">("all");
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<Difficulty | "all">("all");
  const [stdlib, setStdlib] = useState(false);
  const [visible, setVisible] = useState(12);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: scripts.length, saved: favorites.length };
    scriptCategories.forEach((k) => (c[k] = scripts.filter((s) => s.category === k).length));
    return c;
  }, [favorites.length]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scripts.filter((s) => {
      if (cat === "saved" ? !favorites.includes(s.id) : cat !== "all" && s.category !== cat) return false;
      if (level !== "all" && s.difficulty !== level) return false;
      if (stdlib && s.deps.length) return false;
      if (!q) return true;
      return `${s.title} ${s.description} ${s.tags.join(" ")} ${s.deps.join(" ")}`.toLowerCase().includes(q);
    });
  }, [cat, query, level, stdlib, favorites]);

  const reset = () => {
    setCat("all");
    setQuery("");
    setLevel("all");
    setStdlib(false);
  };
  const shown = filtered.slice(0, visible);

  return (
    <section id="scripts" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        eyebrow="Script Library"
        icon={<Code2 className="size-3.5" />}
        title="Automate the boring stuff in minutes"
        desc="Every script is complete, commented and runnable. Copy it, download it as a .py file, or learn from it. Most use only Python's standard library."
      />

      <div className="mb-6 flex flex-col gap-4">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <Chip active={cat === "all"} onClick={() => setCat("all")} count={counts.all}>
            All
          </Chip>
          {scriptCategories.map((k) => (
            <Chip
              key={k}
              active={cat === k}
              onClick={() => {
                setCat(k);
                setVisible(12);
              }}
              count={counts[k]}
              color={categoryMeta[k].hue}
            >
              {categoryMeta[k].label}
            </Chip>
          ))}
          <Chip active={cat === "saved"} onClick={() => setCat("saved")} count={counts.saved}>
            <Heart className="size-3.5" /> Saved
          </Chip>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <SearchBox
            value={query}
            onChange={setQuery}
            placeholder="Search scripts, e.g. backup, pdf, ssl, scrape…"
            className="md:max-w-md md:flex-1"
          />
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as Difficulty | "all")}
              aria-label="Filter by difficulty"
              className="rounded-xl border border-line bg-surface px-3 py-2.5 text-sm text-fg focus:border-brand focus:outline-none"
            >
              <option value="all">Any difficulty</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5 text-sm select-none">
              <input
                type="checkbox"
                checked={stdlib}
                onChange={(e) => setStdlib(e.target.checked)}
                className="size-4 accent-[var(--brand)]"
              />
              No installs needed
            </label>
            <span className="ml-1 text-sm text-muted" aria-live="polite">
              {filtered.length} result{filtered.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={cat === "saved" && favorites.length === 0 ? "No saved scripts yet" : "No scripts match your filters"}
          hint={
            cat === "saved" && favorites.length === 0
              ? "Tap the heart on any script to keep it here for later."
              : "Try a different keyword or clear the filters."
          }
          onReset={reset}
        />
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((s) => (
              <ScriptCard
                key={s.id}
                script={s}
                onOpen={() => onOpen(s.id)}
                favorite={favorites.includes(s.id)}
                onToggleFavorite={() => onToggleFavorite(s.id)}
              />
            ))}
          </div>
          {filtered.length > visible && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setVisible((v) => v + 12)}
                className="rounded-xl border border-line bg-surface px-6 py-3 text-sm font-semibold transition hover:border-brand/50"
              >
                Show more ({filtered.length - visible} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
