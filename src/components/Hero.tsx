import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Code2, Library, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { scripts } from "../data/scripts";
import { tools } from "../data/tools";
import { tips } from "../data/tips";
import { awesomeLists, learnResourcesEnriched } from "../data/resources";

const session: { kind: "cmd" | "out" | "ok"; text: string }[] = [
  { kind: "cmd", text: "python organizer.py ~/Downloads --dry-run" },
  { kind: "out", text: "report_Q3.pdf        -> Documents/" },
  { kind: "out", text: "holiday_001.heic     -> Images/" },
  { kind: "out", text: "setup_v2.dmg         -> Installers/" },
  { kind: "ok", text: "128 files sorted in 0.4s" },
  { kind: "cmd", text: "python headers.py https://mysite.dev" },
  { kind: "out", text: "PASS  Strict-Transport-Security" },
  { kind: "out", text: "MISS  Content-Security-Policy" },
  { kind: "ok", text: "Score: 6/7  — one fix away" },
];

function Terminal() {
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(session.length);
      setTyped(999);
      return;
    }
    let cancelled = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      while (!cancelled) {
        setShown(0);
        setTyped(0);
        for (let i = 0; i < session.length && !cancelled; i++) {
          setShown(i + 1);
          setTyped(0);
          if (session[i].kind === "cmd") {
            for (let c = 1; c <= session[i].text.length && !cancelled; c++) {
              setTyped(c);
              await wait(28);
            }
            await wait(350);
          } else {
            setTyped(999);
            await wait(260);
          }
        }
        await wait(3200);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e14] shadow-2xl shadow-brand/20">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-slate-500">~/pytoolbox — zsh</span>
      </div>
      <div className="h-[310px] space-y-1.5 p-5 font-mono text-[13px] leading-relaxed" aria-hidden>
        {session.slice(0, shown).map((l, i) => {
          const isLast = i === shown - 1;
          if (l.kind === "cmd")
            return (
              <div key={i} className={`text-slate-100 ${isLast ? "caret" : ""}`}>
                <span className="text-emerald-400">$ </span>
                {isLast ? l.text.slice(0, typed) : l.text}
              </div>
            );
          return (
            <div
              key={i}
              className={l.kind === "ok" ? "pb-2 font-semibold text-emerald-400" : "text-slate-400"}
            >
              {l.kind === "ok" ? "✔ " : "  "}
              {l.text}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Hero({ onBrowseScripts }: { onBrowseScripts?: () => void }) {
  const stats = [
    { icon: Code2, value: scripts.length, label: "Ready-to-run scripts" },
    { icon: Wrench, value: tools.length, label: "Curated tools" },
    { icon: Sparkles, value: tips.length, label: "Tips & tricks" },
    { icon: Library, value: awesomeLists.length + learnResourcesEnriched.length, label: "Guides & resources" },
  ];

  return (
    <section id="top" className="relative isolate overflow-hidden pt-20 pb-20 sm:pt-24">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <div
        className="absolute top-[-10%] left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-40 blur-[110px]"
        style={{ background: "radial-gradient(closest-side, var(--brand), transparent)" }}
        aria-hidden
      />
      <div
        className="absolute top-[20%] right-[-8%] -z-10 hidden size-[340px] animate-float rounded-full opacity-25 blur-[90px] lg:block"
        style={{ background: "var(--spark)" }}
        aria-hidden
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-up">
          <a
            href="security.html"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 py-1.5 pr-4 pl-2 text-sm text-muted backdrop-blur transition hover:border-brand/50"
          >
            <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white dark:text-[#06101f]">NEW</span>
            Security Hub with {awesomeLists.length}+ awesome lists
            <ArrowRight className="size-3.5" />
          </a>

          <h1 className="text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl">
            Python scripts that make
            <span className="gradient-text"> every day easier.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Copy-paste-ready automation, a hand-picked toolbox for developers and security
            practitioners, battle-tested tips, and a free learning path — all in one searchable place.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="scripts.html"
              onClick={onBrowseScripts ? (e) => { e.preventDefault(); onBrowseScripts(); } : undefined}
              className="group inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[15px] font-semibold text-white shadow-xl shadow-brand/30 transition hover:-translate-y-0.5 hover:brightness-110 dark:text-[#06101f]"
            >
              Browse scripts
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="security.html"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3.5 text-[15px] font-semibold transition hover:-translate-y-0.5 hover:border-brand/50"
            >
              <ShieldCheck className="size-4 text-brand" />
              Security Hub
            </a>
            <a
              href="learn.html"
              className="inline-flex items-center gap-2 px-3 py-3.5 text-[15px] font-semibold text-muted transition hover:text-fg"
            >
              <BookOpen className="size-4" />
              Start learning
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {["100% free & open", "Copy, download or save favourites", "Mostly standard library"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-ok" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up [animation-delay:150ms]">
          <Terminal />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-4 bg-surface px-5 py-5 sm:px-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                <s.icon className="size-5" />
              </span>
              <div>
                <dd className="text-2xl font-extrabold tabular-nums sm:text-3xl">{s.value}</dd>
                <dt className="text-xs text-muted sm:text-sm">{s.label}</dt>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
