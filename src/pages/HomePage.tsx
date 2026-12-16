import { ArrowRight, BookOpen, Code2, Lightbulb, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { Hero } from "../components/Hero";
import { scripts } from "../data/scripts";
import { tools } from "../data/tools";
import { tips } from "../data/tips";
import { awesomeLists, learnResourcesEnriched } from "../data/resources";
import { navRoutes, type RouteId } from "../routes";
import { usePage } from "../components/SiteLayout";

const iconFor: Record<RouteId, typeof Code2> = {
  home: Code2,
  scripts: Code2,
  tools: Wrench,
  tips: Lightbulb,
  security: ShieldCheck,
  learn: BookOpen,
  about: Sparkles,
};

const countFor: Partial<Record<RouteId, string>> = {
  scripts: `${scripts.length} ready-to-run scripts`,
  tools: `${tools.length} curated tools`,
  tips: `${tips.length} tips & tricks`,
  security: `${awesomeLists.length} awesome lists`,
  learn: `${learnResourcesEnriched.length} learning guides`,
  about: "The author",
};

const blurbFor: Record<string, string> = {
  scripts: "Complete, commented Python for files, automation, web, data, system and security tasks.",
  tools: "The open-source libraries, scanners and CLI tools professionals actually reach for.",
  tips: "Short, practical Python patterns — from one-line debugging to safer, faster code.",
  security: "The pentest workflow, a free DevSecOps pipeline and a directory of awesome lists.",
  learn: "A free path from zero to confident, plus the best labs, books and communities.",
  about: "Who builds PyToolbox, and the story behind the toolbox.",
};

export function HomePage() {
  const { openScript } = usePage();

  return (
    <>
      <Hero onBrowseScripts={() => (window.location.href = "scripts.html")} />

      <section className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="mb-10 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold tracking-wider text-brand uppercase">
              <Sparkles className="size-3.5" />
              Browse the toolbox
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              Everything is split into its own page
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              Pick a section from the navigation — each tab holds exactly one topic, so you land straight on what
              you came for.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {navRoutes.map((r) => {
              const Icon = iconFor[r.id];
              return (
                <a
                  key={r.id}
                  href={r.file}
                  className="card-hover group flex flex-col rounded-2xl border border-line bg-surface p-6"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:scale-110">
                      <Icon className="size-6" />
                    </span>
                    <ArrowRight className="size-5 text-muted transition group-hover:translate-x-1 group-hover:text-brand" />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight">{r.label}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{blurbFor[r.id]}</p>
                  {countFor[r.id] && (
                    <p className="mt-4 text-xs font-semibold tracking-wide text-brand uppercase">
                      {countFor[r.id]}
                    </p>
                  )}
                </a>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <h3 className="text-xl font-bold">Start with the most-used scripts</h3>
            <p className="mt-1 text-sm text-muted">
              A quick taste of the library — open the full library for all {scripts.length}.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {scripts.slice(0, 4).map((s) => (
                <button
                  key={s.id}
                  onClick={() => openScript(s.id)}
                  className="card-hover rounded-xl border border-line bg-bg p-4 text-left"
                >
                  <p className="font-bold tracking-tight">{s.title}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{s.description}</p>
                </button>
              ))}
            </div>
            <a
              href="scripts.html"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 dark:text-[#06101f]"
            >
              Browse all scripts <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
