import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy, Search, X } from "lucide-react";
import { cn } from "../utils/cn";

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

export function CopyButton({
  text,
  label = "Copy",
  className,
  iconOnly = false,
}: {
  text: string;
  label?: string;
  className?: string;
  iconOnly?: boolean;
}) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      aria-label={done ? "Copied" : label}
      title={label}
      onClick={async (e) => {
        e.stopPropagation();
        if (await copyText(text)) {
          setDone(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setDone(false), 1800);
        }
      }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 active:scale-95",
        done && "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
        className
      )}
    >
      {done ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {!iconOnly && <span>{done ? "Copied!" : label}</span>}
    </button>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  desc,
  icon,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  desc: string;
  icon?: ReactNode;
}) {
  return (
    <div id={id} className="mb-10 max-w-3xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold tracking-wider text-brand uppercase">
        {icon}
        {eyebrow}
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{title}</h2>
      <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{desc}</p>
    </div>
  );
}

export function Chip({
  active,
  onClick,
  children,
  count,
  color,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  count?: number;
  color?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition active:scale-95",
        active
          ? "border-brand bg-brand text-white shadow-lg shadow-brand/25 dark:text-[#06101f]"
          : "border-line bg-surface text-muted hover:border-brand/50 hover:text-fg"
      )}
    >
      {color && !active && <span className="size-2 rounded-full" style={{ background: color }} />}
      {children}
      {count !== undefined && (
        <span
          className={cn(
            "rounded-full px-1.5 text-[11px] tabular-nums",
            active ? "bg-black/15" : "bg-surface2 text-muted"
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}

export function SearchBox({
  value,
  onChange,
  placeholder,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-xl border border-line bg-surface py-2.5 pr-9 pl-10 text-sm text-fg placeholder:text-muted/80 transition focus:border-brand focus:ring-4 focus:ring-brand/15 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-2.5 grid size-6 -translate-y-1/2 place-items-center rounded-md text-muted hover:bg-surface2 hover:text-fg"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title, hint, onReset }: { title: string; hint: string; onReset?: () => void }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-line bg-surface/50 px-6 py-16 text-center">
      <div className="mb-3 grid size-12 place-items-center rounded-full bg-surface2 text-muted">
        <Search className="size-5" />
      </div>
      <p className="text-lg font-semibold">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted">{hint}</p>
      {onReset && (
        <button
          onClick={onReset}
          className="mt-5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white dark:text-[#06101f]"
        >
          Reset filters
        </button>
      )}
    </div>
  );
}

export const difficultyStyle: Record<string, string> = {
  Beginner: "bg-ok/12 text-ok",
  Intermediate: "bg-spark/15 text-warn dark:text-spark",
  Advanced: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
};

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold tracking-wide",
        className
      )}
    >
      {children}
    </span>
  );
}
