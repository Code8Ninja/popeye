import { useEffect, useMemo, useRef } from "react";
import { AlertTriangle, ArrowUpRight, Download, Heart, PackageOpen, Play, X } from "lucide-react";
import type { PyScript } from "../data/types";
import { categoryMeta, scripts } from "../data/scripts";
import { PythonCode } from "./PythonCode";
import { Badge, CopyButton, difficultyStyle } from "./ui";
import { cn } from "../utils/cn";

function download(script: PyScript) {
  const blob = new Blob([script.code], { type: "text/x-python" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = script.id.replace(/-/g, "_") + ".py";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function ScriptModal({
  script,
  onClose,
  onOpen,
  favorite,
  onToggleFavorite,
}: {
  script: PyScript;
  onClose: () => void;
  onOpen: (id: string) => void;
  favorite: boolean;
  onToggleFavorite: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const meta = categoryMeta[script.category];
  const Icon = meta.icon;
  const lines = script.code.split("\n").length;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    panel.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  useEffect(() => {
    panel.current?.scrollTo({ top: 0 });
  }, [script.id]);

  const related = useMemo(
    () => scripts.filter((s) => s.category === script.category && s.id !== script.id).slice(0, 3),
    [script]
  );

  const install = script.deps.length
    ? `pip install ${script.deps.map((d) => (d.includes("[") ? `"${d}"` : d)).join(" ")}`
    : "";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={script.title}
    >
      <div
        ref={panel}
        tabIndex={-1}
        className="animate-pop flex max-h-[94vh] w-full max-w-4xl flex-col overflow-y-auto rounded-t-3xl border border-line bg-bg shadow-2xl focus:outline-none sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-start gap-4 border-b border-line bg-bg/90 p-5 backdrop-blur-xl sm:p-6">
          <span
            className="grid size-12 shrink-0 place-items-center rounded-2xl"
            style={{ background: `${meta.hue}22`, color: meta.hue }}
          >
            <Icon className="size-6" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <Badge className="bg-surface2 text-muted">{meta.label}</Badge>
              <Badge className={difficultyStyle[script.difficulty]}>{script.difficulty}</Badge>
              <Badge className="bg-surface2 text-muted">{lines} lines</Badge>
            </div>
            <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">{script.title}</h3>
          </div>
          <button
            onClick={onToggleFavorite}
            aria-pressed={favorite}
            aria-label={favorite ? "Remove from saved" : "Save script"}
            className={cn(
              "grid size-10 place-items-center rounded-xl border border-line bg-surface transition hover:border-rose-400/60",
              favorite ? "text-rose-500" : "text-muted"
            )}
          >
            <Heart className={cn("size-4", favorite && "fill-current")} />
          </button>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-muted hover:text-fg"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          <p className="text-base leading-relaxed text-muted">{script.description}</p>

          {script.ethical && (
            <div className="flex gap-3 rounded-xl border border-warn/40 bg-warn/10 p-4 text-sm text-fg">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-warn" />
              <p>
                <strong className="font-semibold">Authorised use only.</strong> Run this against systems you own or
                have explicit written permission to test. Unauthorised scanning may be illegal in your country.
              </p>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-muted uppercase">
                <PackageOpen className="size-3.5" /> Requirements
              </div>
              {install ? (
                <div className="flex items-center justify-between gap-2 rounded-lg bg-[#0b0e14] py-2 pr-2 pl-3">
                  <code className="truncate font-mono text-xs text-emerald-300">{install}</code>
                  <CopyButton text={install} iconOnly label="Copy install command" />
                </div>
              ) : (
                <p className="text-sm text-ok">Standard library only. Nothing to install.</p>
              )}
            </div>
            <div className="rounded-xl border border-line bg-surface p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-muted uppercase">
                <Play className="size-3.5" /> Usage
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg bg-[#0b0e14] py-2 pr-2 pl-3">
                <code className="truncate font-mono text-xs text-sky-300">{script.usage}</code>
                <CopyButton text={script.usage} iconOnly label="Copy usage command" />
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e14]">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
              <span className="font-mono text-xs text-slate-400">{script.id.replace(/-/g, "_")}.py</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => download(script)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 active:scale-95"
                >
                  <Download className="size-3.5" /> Download .py
                </button>
                <CopyButton text={script.code} label="Copy code" />
              </div>
            </div>
            <div className="max-h-[48vh] overflow-auto">
              <PythonCode code={script.code} />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {script.tags.map((t) => (
              <span key={t} className="rounded-full bg-surface2 px-3 py-1 text-xs text-muted">
                #{t}
              </span>
            ))}
          </div>

          {related.length > 0 && (
            <div className="border-t border-line pt-5">
              <h4 className="mb-3 text-sm font-semibold">More in {meta.label}</h4>
              <div className="grid gap-3 sm:grid-cols-3">
                {related.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => onOpen(r.id)}
                    className="group flex items-start justify-between gap-2 rounded-xl border border-line bg-surface p-3.5 text-left transition hover:border-brand/50"
                  >
                    <span className="text-sm font-medium">{r.title}</span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted transition group-hover:text-brand" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
