import { useEffect, useMemo, useState } from "react";
import { Info, Lightbulb } from "lucide-react";
import { tipCategories, tips } from "../data/tips";
import { PythonCode } from "./PythonCode";
import { Badge, Chip, CopyButton, SectionHeader } from "./ui";
import { cn } from "../utils/cn";

const catColor: Record<string, string> = {
  Pythonic: "#3b82f6",
  Productivity: "#eab308",
  Performance: "#10b981",
  Debugging: "#f97316",
  Security: "#ef4444",
  Tooling: "#8b5cf6",
};

export function TipsSection({ focus, onFocusDone }: { focus: string | null; onFocusDone: () => void }) {
  const [cat, setCat] = useState<string>("all");
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    if (!focus) return;
    setCat("all");
    setFlash(focus);
    const t1 = window.setTimeout(() => {
      document.getElementById(`tip-${focus}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      /* Release the focus only after the scroll has run, otherwise the
         effect cleanup cancels the pending scroll. */
      onFocusDone();
    }, 80);
    const t2 = window.setTimeout(() => setFlash(null), 2200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [focus, onFocusDone]);

  const list = useMemo(() => tips.filter((t) => cat === "all" || t.category === cat), [cat]);

  return (
    <section id="tips" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        eyebrow="Tips & Tricks"
        icon={<Lightbulb className="size-3.5" />}
        title="Write better Python, faster"
        desc="Short, practical patterns that senior developers reach for every day: from one-line debugging to safer, faster and more secure code."
      />

      <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <Chip active={cat === "all"} onClick={() => setCat("all")} count={tips.length}>
          All
        </Chip>
        {tipCategories.map((c) => (
          <Chip
            key={c}
            active={cat === c}
            onClick={() => setCat(c)}
            count={tips.filter((t) => t.category === c).length}
            color={catColor[c]}
          >
            {c}
          </Chip>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {list.map((t) => (
          <article
            key={t.id}
            id={`tip-${t.id}`}
            className={cn(
              "flex flex-col overflow-hidden rounded-2xl border border-line bg-surface",
              flash === t.id && "flash"
            )}
          >
            <div className="p-5 pb-4">
              <Badge className="mb-3 bg-surface2">
                <span className="size-1.5 rounded-full" style={{ background: catColor[t.category] }} />
                <span className="text-muted">{t.category}</span>
              </Badge>
              <h3 className="text-lg font-bold tracking-tight">{t.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.body}</p>
            </div>
            <div className="relative mt-auto border-t border-white/10 bg-[#0b0e14]">
              <CopyButton text={t.code} iconOnly label="Copy snippet" className="absolute top-2.5 right-2.5 z-10" />
              <div className="overflow-x-auto">
                <PythonCode code={t.code} lineNumbers={false} />
              </div>
            </div>
            {t.notes && t.notes.length > 0 && (
              <div className="border-t border-line px-5 py-4">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted uppercase">
                  <Info className="size-3.5" /> How this works
                </p>
                <ul className="space-y-2">
                  {t.notes.map((n) => (
                    <li key={n} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
